// Dumps an indented geometry tree for a Figma SVG export.
// Usage: node scripts/svg-tree.js <svg> <out.txt> [out.json]
const fs = require("fs");

const svgPath = process.argv[2];
const outTxt = process.argv[3];
const outJson = process.argv[4];
if (!svgPath) { console.error("usage: node scripts/svg-tree.js <svg> <out.txt> [out.json]"); process.exit(1); }
const src = fs.readFileSync(svgPath, "utf8");

const tagRe = /<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g;
const stack = [];
const root = { tag: "root", attrs: {}, id: null, children: [], parent: null };
stack.push(root);
const all = [];

function parseAttrs(s) {
  const out = {};
  const re = /([\w:-]+)\s*=\s*"([^"]*)"/g;
  let a;
  while ((a = re.exec(s))) out[a[1]] = a[2];
  return out;
}
function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

let m;
while ((m = tagRe.exec(src))) {
  const [, close, tag, attrStr, selfClose] = m;
  if (close) { if (stack.length > 1) stack.pop(); continue; }
  const attrs = parseAttrs(attrStr);
  const node = {
    tag: tag.toLowerCase(),
    attrs,
    id: attrs.id ? decode(attrs.id) : null,
    children: [],
    parent: stack[stack.length - 1],
  };
  node.parent.children.push(node);
  all.push(node);
  if (!selfClose) stack.push(node);
}

// ---- transforms (translate/scale/matrix) ----
function parseTransform(s) {
  let mat = [1, 0, 0, 1, 0, 0];
  if (!s) return mat;
  const re = /(\w+)\s*\(([^)]*)\)/g;
  let t;
  while ((t = re.exec(s))) {
    const fn = t[1];
    const nums = t[2].split(/[\s,]+/).map(Number).filter((n) => !isNaN(n));
    let mm = null;
    if (fn === "translate") mm = [1, 0, 0, 1, nums[0] || 0, nums[1] || 0];
    else if (fn === "scale") mm = [nums[0] ?? 1, 0, 0, nums[1] ?? nums[0] ?? 1, 0, 0];
    else if (fn === "matrix") mm = nums.slice(0, 6);
    if (mm) {
      const [a1, b1, c1, d1, e1, f1] = mat;
      const [a2, b2, c2, d2, e2, f2] = mm;
      mat = [
        a1 * a2 + c1 * b2, b1 * a2 + d1 * b2,
        a1 * c2 + c1 * d2, b1 * c2 + d1 * d2,
        a1 * e2 + c1 * f2 + e1, b1 * e2 + d1 * f2 + f1,
      ];
    }
  }
  return mat;
}
function apply(m, p) {
  return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
}
function compose(p, c) {
  const [a1, b1, c1, d1, e1, f1] = p;
  const [a2, b2, c2, d2, e2, f2] = c;
  return [
    a1 * a2 + c1 * b2, b1 * a2 + d1 * b2,
    a1 * c2 + c1 * d2, b1 * c2 + d1 * d2,
    a1 * e2 + c1 * f2 + e1, b1 * e2 + d1 * f2 + f1,
  ];
}

function pathPoints(d) {
  const nums = d.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi);
  if (!nums) return [];
  const pts = [];
  for (let i = 0; i + 1 < nums.length; i += 2) pts.push([+nums[i], +nums[i + 1]]);
  return pts;
}

function localBBox(node) {
  const a = node.attrs;
  if (node.tag === "path" && a.d) {
    const pts = pathPoints(a.d);
    if (!pts.length) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [x, y] of pts) {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    if (a.fill === "none" && a.stroke) {
      const w = +a["stroke-width"] || 0;
      minX -= w / 2; minY -= w / 2; maxX += w / 2; maxY += w / 2;
    }
    return [minX, minY, maxX, maxY];
  }
  if (node.tag === "rect" || node.tag === "image" || node.tag === "use") {
    const x = +a.x || 0, y = +a.y || 0, w = +a.width || 0, h = +a.height || 0;
    return [x, y, x + w, y + h];
  }
  return null;
}

function round(n) { return Math.round(n * 10) / 10; }

const records = [];
function walk(node, parentMat, depth) {
  const mat = compose(parentMat, parseTransform(node.attrs.transform));
  let own = localBBox(node);
  let box = own;
  for (const c of node.children) {
    const cb = walk(c, mat, depth + 1);
    if (cb) box = box ? [
      Math.min(box[0], cb[0]), Math.min(box[1], cb[1]),
      Math.max(box[2], cb[2]), Math.max(box[3], cb[3]),
    ] : cb;
  }
  if (!box) return null;
  const corners = [
    apply(mat, [box[0], box[1]]), apply(mat, [box[2], box[1]]),
    apply(mat, [box[0], box[3]]), apply(mat, [box[2], box[3]]),
  ];
  const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
  const bb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  if (node.id) {
    records.push({
      depth,
      id: node.id,
      tag: node.tag,
      x: round(bb[0]), y: round(bb[1]),
      w: round(bb[2] - bb[0]), h: round(bb[3] - bb[1]),
      hasOwnBox: !!own,
      fill: node.attrs.fill || null,
      stroke: node.attrs.stroke || null,
      strokeWidth: node.attrs["stroke-width"] || null,
      fillRule: node.attrs["fill-rule"] || null,
      rx: node.attrs.rx || null,
      ry: node.attrs.ry || null,
      d: node.attrs.d || null,
      clip: node.attrs["clip-path"] || null,
      opacity: node.attrs.opacity || null,
      fillOpacity: node.attrs["fill-opacity"] || null,
      strokeOpacity: node.attrs["stroke-opacity"] || null,
    });
  }
  return bb;
}
walk(root, [1, 0, 0, 1, 0, 0], 0);

const lines = [];
for (const r of records) {
  const pad = "  ".repeat(Math.min(r.depth, 12));
  const bits = [`${r.tag}`];
  if (r.tag === "rect") {
    bits.push(`${r.x},${r.y} ${r.w}x${r.h}`);
    if (r.rx) bits.push(`r=${r.rx}${r.ry && r.ry !== r.rx ? "/" + r.ry : ""}`);
  } else {
    bits.push(`(${r.x},${r.y} ${r.w}x${r.h})`);
  }
  if (r.fill && r.fill !== "none") bits.push(`fill=${r.fill}`);
  if (r.fillOpacity && r.fillOpacity !== "1") bits.push(`fo=${r.fillOpacity}`);
  if (r.stroke && r.stroke !== "none") bits.push(`stroke=${r.stroke}@${r.strokeWidth || 1}`);
  if (r.opacity && r.opacity !== "1") bits.push(`op=${r.opacity}`);
  if (r.tag === "path" && !r.hasOwnBox) bits.push(`[group]`);
  lines.push(`${pad}#${r.id} :: ${bits.join(" ")}`);
}
fs.writeFileSync(outTxt, lines.join("\n"));
if (outJson) fs.writeFileSync(outJson, JSON.stringify(records, null, 1));
console.log(`records: ${records.length}`);
