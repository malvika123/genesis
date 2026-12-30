// The owner, 30 Dec 2026: "if animals are full, they dont attack until provoked". Is that so here? Adult awake hunters by stomach fill: time spent, attacks, and hours from a big meal to a near-empty stomach.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const bin=f=>f<.05?'0 empty (<5%)':f<.25?'1 5-25%':f<.5?'2 25-50%':'3 over half',T={},B={},A={},peak={},em={};let n=0;E.startLog();const D=+process.argv[2]||25;
for(let s=0;s<96*D;s++){const pre=E.huntLog().length;const at={};for(const a of E.state().ag)if(a.sp===2)at[a.id]=1;E.sim();
 const S=E.state().ag,prey=new Set();for(const p of S)if((p.sp===1||p.sp===0)&&!p.dead)prey.add(p.x+','+p.y);
 for(const a of S){if(a.sp!==2||a.dead||a.age<a.S.mat)continue;const f=E.gutFill(a);
  if(!a.asleep){const k=bin(f);T[k]=(T[k]||0)+1;let b=0;for(let y=-1;y<=1&&!b;y++)for(let x=-1;x<=1;x++)if(prey.has((a.x+x)+','+(a.y+y))){b=1;break}if(b)B[k]=(B[k]||0)+1}
  if(f>.5)peak[a.id]=s;else if(f<.05&&peak[a.id]!==undefined){(em[a.S.n]||(em[a.S.n]=[])).push((s-peak[a.id])/4);delete peak[a.id]}}}
for(const h of E.huntLog())if(h.adult){const k=bin(h.gut);A[k]=(A[k]||0)+1}
for(const k of Object.keys(T).sort())console.log(k.padEnd(14),'awake hours',(T[k]/4).toFixed(0),'| with prey beside',((B[k]||0)/4).toFixed(0),'h | attacks',A[k]||0,'| attacks per 100 h beside prey',(100*(A[k]||0)/((B[k]||1)/4)).toFixed(1));
for(const k in em){const v=em[k].sort((a,b)=>a-b);console.log(k,'hours from over half full to empty: median',v[v.length>>1],'of',v.length,'meals')}
