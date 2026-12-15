// Parses a Figma SVG export and reports geometry per layer id.
// Usage: node scripts/svg-layout.js <svg> [outJson]
const fs = require("fs");
const path = require("path");

const svgPath = process.argv[2];
const outPath = process.argv[3];
if (!svgPath) { console.error("usage: node scripts/svg-layout.js <svg> [outJson]"); process.exit(1); }
const src = fs.readFileSync(svgPath, "utf8");

// --- tokenize tags (skip text content, there is none) ---
const tagRe = /<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g;
const stack = [];
const nodes = [];
let m;
const root = { tag: "root", attrs: {}, id: null, children: [], parent: null };
stack.push(root);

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

while ((m = tagRe.exec(src))) {
  const [, close, tag, attrStr, selfClose] = m;
  if (close) {
    if (stack.length > 1) stack.pop();
    continue;
  }
  const attrs = parseAttrs(attrStr);
  const node = {
    tag: tag.toLowerCase(),
    attrs,
    id: attrs.id ? decode(attrs.id) : null,
    children: [],
    parent: stack[stack.length - 1],
  };
  node.parent.children.push(node);
  nodes.push(node);
  if (!selfClose) stack.push(node);
}

// --- transforms ---
function parseTransform(s) {
  let mat = [1, 0, 0, 1, 0, 0]; // a b c d e f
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
        a1 * a2 + c1 * b2,
        b1 * a2 + d1 * b2,
        a1 * c2 + c1 * d2,
        b1 * c2 + d1 * d2,
        a1 * e2 + c1 * f2 + e1,
        b1 * e2 + d1 * f2 + f1,
      ];
    }
  }
  return mat;
}
function apply(m, p) {
  return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
}
function compose(parent, child) {
  const [a1, b1, c1, d1, e1, f1] = parent;
  const [a2, b2, c2, d2, e2, f2] = child;
  return [
    a1 * a2 + c1 * b2, b1 * a2 + d1 * b2,
    a1 * c2 + c1 * d2, b1 * c2 + d1 * d2,
    a1 * e2 + c1 * f2 + e1, b1 * e2 + d1 * f2 + f1,
  ];
}

// --- geometry from path data (all Figma export paths are absolute) ---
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
  if (node.tag === "rect") {
    const x = +a.x || 0, y = +a.y || 0, w = +a.width || 0, h = +a.height || 0;
    return [x, y, x + w, y + h];
  }
  if (node.tag === "image") {
    const x = +a.x || 0, y = +a.y || 0, w = +a.width || 0, h = +a.height || 0;
    return [x, y, x + w, y + h];
  }
  return null;
}

const results = [];
function walk(node, parentMat) {
  const mat = compose(parentMat, parseTransform(node.attrs.transform));
  let box = localBBox(node);
  // union children
  let childBox = null;
  for (const c of node.children) {
    const cb = walk(c, mat);
    if (cb) childBox = childBox ? [
      Math.min(childBox[0], cb[0]), Math.min(childBox[1], cb[1]),
      Math.max(childBox[2], cb[2]), Math.max(childBox[3], cb[3]),
    ] : cb;
  }
  if (!box) box = childBox;
  else if (childBox) box = [
    Math.min(box[0], childBox[0]), Math.min(box[1], childBox[1]),
    Math.max(box[2], childBox[2]), Math.max(box[3], childBox[3]),
  ];
  if (!box) return null;
  // transform corners
  const corners = [
    apply(mat, [box[0], box[1]]), apply(mat, [box[2], box[1]]),
    apply(mat, [box[0], box[3]]), apply(mat, [box[2], box[3]]),
  ];
  const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
  const bbox = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  if (node.id) {
    results.push({
      id: node.id,
      tag: node.tag,
      x: +bbox[0].toFixed(2), y: +bbox[1].toFixed(2),
      w: +(bbox[2] - bbox[0]).toFixed(2), h: +(bbox[3] - bbox[1]).toFixed(2),
      fill: node.attrs.fill || null,
      stroke: node.attrs.stroke || null,
      opacity: node.attrs.opacity || node.attrs["fill-opacity"] || null,
      radius: node.tag === "rect" ? node.attrs.rx || null : null,
      depth: (function () { let d = 0, p = node.parent; while (p && p.tag !== "root") { d++; p = p.parent; } return d; })(),
    });
  }
  return bbox;
}
walk(root, [1, 0, 0, 1, 0, 0]);

// sort by y then x for readability
results.sort((a, b) => (Math.round(a.y / 4) - Math.round(b.y / 4)) || (a.x - b.x));
const json = JSON.stringify(results, null, 1);
if (outPath) fs.writeFileSync(outPath, json);
else console.log(json);
