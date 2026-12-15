const fs = require('fs');
const s = fs.readFileSync('design-specs/home-dashboard-desktop.svg', 'utf8');
const matches = [...s.matchAll(/data:image\/(jpeg|png);base64,([^"']+)/g)];
const report = matches.map((m, i) => ({ i, type: m[1], bytes: Buffer.from(m[2], 'base64').length }));
matches.forEach((m, i) => {
  fs.writeFileSync('public/frame-image-' + i + '.' + (m[1] === 'jpeg' ? 'jpg' : 'png'), Buffer.from(m[2], 'base64'));
});
console.log(JSON.stringify(report));
