const fs = require('fs');
const s = fs.readFileSync('design-specs/home-dashboard-desktop.svg', 'utf8');
const keys = process.argv.slice(2);
for (const k of keys) {
  const needle = k.startsWith('id=') || k.startsWith('<') ? k : 'id="' + k + '"';
  const i = s.indexOf(needle);
  console.log('--- ' + needle + ' @ ' + i);
  if (i >= 0) console.log(s.slice(Math.max(0, i - 80), i + 900));
}
