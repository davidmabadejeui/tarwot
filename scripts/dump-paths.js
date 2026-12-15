const fs=require('fs');
const d=JSON.parse(fs.readFileSync('design-specs/figma-all.json','utf8'));
const items=d.items||d;
const want=[[222.5,80.5],[236,1557],[315,494],[454.5,93.5],[578.5,93.5],[736.5,80.5],[806.5,93.5],[506.6,1186.5],[507.5,1400.5],[59,1574],[153.5,1223.5],[461,1158],[414,476],[819,106],[951,501.3],[614,106]];
for(const i of items){
  const key = want.find(([y,x]) => Math.abs(i.y-y)<0.6 && Math.abs(i.x-x)<0.6);
  if(!key) continue;
  console.log(JSON.stringify({x:i.x,y:i.y,w:i.w,h:i.h,fill:i.fill,stroke:i.stroke,sw:i.sw,rx:i.rx,d:(i.d||'').slice(0,260)}));
}
