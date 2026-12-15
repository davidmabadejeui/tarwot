const fs = require('fs');
const src = JSON.parse(fs.readFileSync('design-specs/figma-dom.json','utf8'));
const items = src.items || src;
const skip = /^(icon|Logo|Vector|Lock|Ellipse|path-|close|minimize|fullscreen|Toolbar|Frame|Group|Rectangle|span|div|section|button|input|Container|Text|Core|[A-Z]_?\d+$|local_fire_department|verified)/;
const out = [];
for (const i of items) {
  const id = i.id || '';
  if (i.tag !== 'path') continue;
  if (!/[a-z]{3,}/i.test(id)) continue;
  if (skip.test(id)) continue;
  out.push({ id, x: i.x, y: i.y, w: i.w, h: i.h, fill: i.fill });
}
fs.writeFileSync('design-specs/text-nodes.json', JSON.stringify(out, null, 1));
console.log(out.length);
