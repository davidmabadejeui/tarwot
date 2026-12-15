// Reports every path/rect/image bbox with fill, including id-less nodes.
// Usage: node scripts/svg-shapes.js <svg> [minArea]
const fs = require('fs');

const svgPath = process.argv[2];
const minArea = Number(process.argv[3] || 3000);
if (!svgPath) { console.error('usage: node scripts/svg-shapes.js <svg> [minArea]'); process.exit(1); }
const src = fs.readFileSync(svgPath, 'utf8');

const tagRe = /<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g;
const stack = [];
const root = { tag: 'root', attrs: {}, id: null, children: [], parent: null };
stack.push(root);

function parseAttrs(s) {
  const out = {};
  const re = /([\w:-]+)\s*=\s*"([^"]*)"/g;
  let a;
  while ((a = re.exec(s))) out[a[1]] = a[2];
  return out;
}
function decode(s) {
  return s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

let m;
while ((m = tagRe.exec(src))) {
  const [, close, tag, attrStr, selfClose] = m;
  if (close) { if (stack.length > 1) stack.pop(); continue; }
  const attrs = parseAttrs(attrStr);
  const node = { tag: tag.toLowerCase(), attrs, id: attrs.id ? decode(attrs.id) : null, children: [], parent: stack[stack.length - 1] };
  node.parent.children.push(node);
  if (!selfClose) stack.push(node);
}

function parseTransform(s) {
  let mat = [1, 0, 0, 1, 0, 0];
  if (!s) return mat;
  const re = /(\w+)\s*\(([^)]*)\)/g;
  let t;
  while ((t = re.exec(s))) {
    const fn = t[1];
    const nums = t[2].split(/[\s,]+/).map(Number).filter((n) => !isNaN(n));
    let mm = null;
    if (fn === 'translate') mm = [1, 0, 0, 1, nums[0] || 0, nums[1] || 0];
    else if (fn === 'scale') mm = [nums[0] ?? 1, 0, 0, nums[1] ?? nums[0] ?? 1, 0, 0];
    else if (fn === 'matrix') mm = nums.slice(0, 6);
    else if (fn === 'rotate') {
      const a = (nums[0] || 0) * Math.PI / 180;
      mm = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0];
    }
    if (mm) {
      const [a1, b1, c1, d1, e1, f1] = mat;
      const [a2, b2, c2, d2, e2, f2] = mm;
      mat = [a1 * a2 + c1 * b2, b1 * a2 + d1 * b2, a1 * c2 + c1 * d2, b1 * c2 + d1 * d2, a1 * e2 + c1 * f2 + e1, b1 * e2 + d1 * f2 + f1];
    }
  }
  return mat;
}
function apply(m, p) { return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]; }
function compose(parent, child) {
  const [a1, b1, c1, d1, e1, f1] = parent;
  const [a2, b2, c2, d2, e2, f2] = child;
  return [a1 * a2 + c1 * b2, b1 * a2 + d1 * b2, a1 * c2 + c1 * d2, b1 * c2 + d1 * d2, a1 * e2 + c1 * f2 + e1, b1 * e2 + d1 * f2 + f1];
}
function pathBBox(d) {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || [];
  let i = 0, cx = 0, cy = 0, sx = 0, sy = 0;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const add = (x, y) => { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; };
  const num = () => +tokens[i++];
  let cmd = '';
  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) cmd = tokens[i++];
    if (!cmd) break;
    const C = cmd.toUpperCase();
    if (C === 'M') {
      cx = num(); cy = num(); sx = cx; sy = cy; add(cx, cy);
      cmd = cmd === 'm' ? 'l' : 'L';
    } else if (C === 'L') {
      cx = num(); cy = num(); add(cx, cy);
    } else if (C === 'H') {
      cx = num(); add(cx, cy);
    } else if (C === 'V') {
      cy = num(); add(cx, cy);
    } else if (C === 'C') {
      const x1 = num(), y1 = num(), x2 = num(), y2 = num(); cx = num(); cy = num();
      add(x1, y1); add(x2, y2); add(cx, cy);
    } else if (C === 'S' || C === 'Q') {
      const x1 = num(), y1 = num(); cx = num(); cy = num();
      add(x1, y1); add(cx, cy);
    } else if (C === 'T') {
      cx = num(); cy = num(); add(cx, cy);
    } else if (C === 'A') {
      num(); num(); num(); num(); num(); cx = num(); cy = num(); add(cx, cy);
    } else if (C === 'Z') {
      cx = sx; cy = sy;
      if (i < tokens.length && !/^[a-zA-Z]$/.test(tokens[i])) cmd = '';
      else cmd = '';
    } else {
      i++;
    }
  }
  if (!isFinite(minX)) return null;
  return [minX, minY, maxX, maxY];
}
function localBBox(node) {
  const a = node.attrs;
  if (node.tag === 'path' && a.d) {
    return pathBBox(a.d);
  }
  if (node.tag === 'rect') {
    const x = +a.x || 0, y = +a.y || 0, w = +a.width || 0, h = +a.height || 0;
    return [x, y, x + w, y + h];
  }
  if (node.tag === 'image') {
    const x = +a.x || 0, y = +a.y || 0, w = +a.width || 0, h = +a.height || 0;
    return [x, y, x + w, y + h];
  }
  return null;
}

const out = [];
function walk(node, parentMat) {
  const mat = compose(parentMat, parseTransform(node.attrs.transform));
  const a = node.attrs;
  const box = localBBox(node);
  if (box && (node.tag === 'path' || node.tag === 'rect') && (a.fill || a.stroke)) {
    const corners = [
      apply(mat, [box[0], box[1]]), apply(mat, [box[2], box[1]]),
      apply(mat, [box[0], box[3]]), apply(mat, [box[2], box[3]]),
    ];
    const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    if (w * h >= minArea && w > 8 && h > 8) {
      out.push({ x: +x.toFixed(1), y: +y.toFixed(1), w: +w.toFixed(1), h: +h.toFixed(1), tag: node.tag, fill: a.fill || null, stroke: a.stroke || null, opacity: a.opacity || a['fill-opacity'] || null, id: node.id || null });
    }
  }
  for (const c of node.children) walk(c, mat);
}
walk(root, [1, 0, 0, 1, 0, 0]);

out.sort((p, q) => (p.y - q.y) || (p.x - q.x));
const json = JSON.stringify(out, null, 1);
if (process.argv[4]) fs.writeFileSync(process.argv[4], json);
else console.log(json);
