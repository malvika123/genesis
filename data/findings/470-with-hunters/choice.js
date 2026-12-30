// Entry 470 follow-up: out of the prey there is, how often are apes picked? Prey counted as creatures in the sim and as real heads (a herd is one creature here). Small world, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const C={},Bs={},A={},D=+process.argv[2]||30;let m=0;E.startLog();const nm=p=>p.sp===0?'Hominin':p.S.n;
for(let s=0;s<96*D;s++){E.sim();if(s%8)continue;m++;const S=E.state().ag,at={};
 for(const p of S)if((p.sp===1||p.sp===0)&&!p.dead){const c=C[nm(p)]||(C[nm(p)]={n:0,herd:p.S.herd});c.n++;const k=p.x+','+p.y;(at[k]||(at[k]=[])).push(nm(p))}
 for(const h of S)if(h.sp===2&&!h.dead&&!h.asleep&&h.age>=h.S.mat&&E.gutFill(h)<.25){const u=new Set();for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)for(const q of at[(h.x+x)+','+(h.y+y)]||[])u.add(q);for(const q of u)Bs[q]=(Bs[q]||0)+2}}
for(const h of E.huntLog())if(h.adult)A[h.prey]=(A[h.prey]||0)+1;
for(const k in C)console.log(k.padEnd(16),'creatures',(C[k].n/m).toFixed(1).padStart(7),'| herd field',JSON.stringify(C[k].herd),'| attacks',A[k]||0,'| attacks per creature a year',((A[k]||0)/(C[k].n/m)/D*365).toFixed(1),'| per 100 h a hungry hunter is beside one',(100*(A[k]||0)/(Bs[k]||1)).toFixed(1));
