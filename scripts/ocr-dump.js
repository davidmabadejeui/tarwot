const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'design-specs', 'renders');
const names = process.argv.slice(2);
const strip = (s) => s.replace(/^\uFEFF/, '');
for (const name of names) {
  const p = path.join(dir, name + '.ocr.json');
  const d = JSON.parse(strip(fs.readFileSync(p, 'utf8')));
  console.log('\n### ' + name + ' (' + d.width / 2 + 'x' + d.height / 2 + ')');
  for (const l of d.lines) {
    const x = Math.round(l.x / 2), y = Math.round(l.y / 2), w = Math.round((l.x2 - l.x) / 2), h = Math.round((l.y2 - l.y) / 2);
    console.log(`${x},${y} ${w}x${h}  ${l.text}`);
  }
}
