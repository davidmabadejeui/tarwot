const fs=require('fs');
const d=JSON.parse(fs.readFileSync('design-specs/figma-all.json','utf8'));
const items=d.items||d;
const rows=[];
for(const i of items){
  const f=(i.fill||'').replace(/\s/g,'');
  if(!/^(rgb\(255,255,255\)|rgb\(250,250,250\)|rgb\(232,232,232\)|rgb\(243,244,246\)|rgb\(230,255,255\)|rgb\(253,237,232\)|rgb\(255,234,234\)|rgb\(237,248,236\)|rgb\(230,242,246\)|rgb\(0,123,167\)|rgb\(75,181,67\)|rgb\(0,4,13\)|rgb\(0,107,107\))$/.test(f)) continue;
  if(i.w<8||i.h<3) continue;
  rows.push(i);
}
rows.sort((a,b)=>a.y-b.y||a.x-b.x);
for(const i of rows){
  const dd=(i.d||'').slice(0,90);
  console.log([i.y,i.x,i.w,i.h,f2(i.fill),dd].join('\t'));
}
function f2(s){return (s||'').replace(/\s/g,'');}
