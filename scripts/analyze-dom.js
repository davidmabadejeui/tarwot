// Prints an outline of the Figma SVG DOM dump (design-specs/figma-dom.json).
// usage: node scripts/analyze-dom.js [--all] [--root <id>] [--maxdepth n] [--grep text]
const fs = require("fs");
const path = require("path");

const file = path.resolve(__dirname, "..", "design-specs", "figma-dom.json");
const data = JSON.parse(fs.readFileSync(file, "utf8"));
const items = data.items;
const kids = new Map();
for (const i of items) {
  const k = i.parentId || "__svg__";
  if (!kids.has(k)) kids.set(k, []);
  kids.get(k).push(i);
}

const args = process.argv.slice(2);
const opt = { all: args.includes("--all"), root: null, maxdepth: 99, grep: null };
const ri = args.indexOf("--root");
if (ri >= 0) opt.root = args[ri + 1];
const mi = args.indexOf("--maxdepth");
if (mi >= 0) opt.maxdepth = Number(args[mi + 1]);
const gi = args.indexOf("--grep");
if (gi >= 0) opt.grep = new RegExp(args[gi + 1], "i");

const NOISE = /^(clip|mask|path-\d+-inside|filter|pattern|image\d)/i;

function fmt(i) {
  const bits = [`#${i.id}`, i.tag];
  bits.push(`${i.x},${i.y} ${i.w}x${i.h}`);
  if (i.rx) bits.push(`r=${i.rx}`);
  if (i.fill && i.fill !== "none") bits.push(i.fill);
  if (i.stroke && i.stroke !== "none") bits.push(`stroke ${i.stroke} ${i.strokeWidth}`);
  if (i.opacity && i.opacity !== "1") bits.push(`op ${i.opacity}`);
  return bits.join("  ");
}

const out = [];
function walk(id, depth) {
  if (depth > opt.maxdepth) return;
  for (const i of kids.get(id) || []) {
    if (!opt.all && NOISE.test(i.id) && !kids.has(i.id)) continue;
    if (!opt.all && i.tag === "mask") continue;
    const line = `${"  ".repeat(depth)}${depth === 0 ? "" : "- "}${fmt(i)}`;
    if (!opt.grep) out.push(line);
    walk(i.id, depth + 1);
  }
}
if (opt.root) walk(opt.root, 0);
else walk("__svg__", 0);

if (opt.grep) {
  for (const i of items) {
    if (opt.grep.test(i.id)) out.push(fmt(i));
  }
}
console.log(out.join("\n"));
console.log(`\n${items.length} nodes / ${data.frame.w}x${data.frame.h}`);
