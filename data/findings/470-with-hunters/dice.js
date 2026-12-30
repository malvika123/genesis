// Entry 470 follow-up: how many times does each hunter decide about an ape (the pass-it-by dice), and how long do the same hunters stay near the band? Small world, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
globalThis.__ENC={};globalThis.__PK=[];const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const D=+process.argv[2]||40,near={},all={};let m=0;
for(let s=0;s<96*D;s++){E.sim();if(s%4)continue;m++;const S=E.state().ag,P=S.filter(a=>a.sp===0&&!a.dead);for(const h of S)if(h.sp===2&&!h.dead){const k=h.S.n;all[k]=(all[k]||0)+1;if(P.some(p=>Math.abs(p.x-h.x)<=2&&Math.abs(p.y-h.y)<=2)){const q=near[k]||(near[k]={});q[h.id]=(q[h.id]||0)+1}}}
const V=Object.values(globalThis.__ENC),K={};for(const e of V){const q=K[e.hunter]||(K[e.hunter]={meet:0,chose:0,tried:0});q.meet++;q.chose+=e.chose||0;q.tried+=e.tried||0}
for(const k in K){const q=K[k],n=Object.values(near[k]||{}).sort((a,b)=>b-a),t=n.reduce((a,b)=>a+b,0);console.log(k.padEnd(12),'meetings (hunter, ape, day)',q.meet,'| decisions to go',q.chose,'| went ahead',q.tried,'| hours near the band',t,'by',n.length,'hunters, top five',n.slice(0,5).join(' '),'| mean number near',(t/m).toFixed(2),'of',(all[k]/m).toFixed(1))}
