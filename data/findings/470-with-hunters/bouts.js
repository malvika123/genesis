// Entry 470 follow-up: are the tries separate attacks, or one hunter trying the same band over and over? A bout = one hunter's tries with under 24 h between them.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
globalThis.__PK=[];const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const near={};let ape=0,nearApe=0;const D=+process.argv[2]||60,B=[],last={};let seen=0;
for(let s=0;s<96*D;s++){E.sim();const A=E.state().ag,P=A.filter(a=>a.sp===0&&!a.dead),H=A.filter(a=>a.sp===2&&!a.dead);ape+=P.length;
 for(const p of P){let n=0;for(const h of H){const d=Math.max(Math.abs(h.x-p.x),Math.abs(h.y-p.y));if(d<=2){n=1;const k=h.S.n;near[k]=(near[k]||0)+1;if(!h.asleep)near[k+' awake']=(near[k+' awake']||0)+1}}nearApe+=n}
 while(seen<globalThis.__PK.length){const p=globalThis.__PK[seen++],c=H.filter(h=>h.S.n===p.hunter).sort((u,v)=>Math.hypot(u.x-p.x,u.y-p.y)-Math.hypot(v.x-p.x,v.y-p.y))[0],id=c?c.id:p.hunter;const b=last[id];if(b&&s-b.end<96){b.end=s;b.n++;b.v.add(p.name);if(/kill/.test(p.res))b.k++}else{const q={h:p.hunter,start:s,end:s,n:1,v:new Set([p.name]),k:/kill/.test(p.res)?1:0,full:c?Math.round(c.e):null};last[id]=q;B.push(q)}}}
const y=ape/35040;console.log('ape-years',y.toFixed(2),'tries',seen,'bouts',B.length,'| bouts per ape-year',(B.length/y).toFixed(1),'| share of ape time with a hunter within 500 m',(nearApe/ape).toFixed(3));
console.log('hunter-near steps',JSON.stringify(near));for(const b of B)console.log('day',(b.start/96).toFixed(1),b.h,'tries',b.n,'apes',b.v.size,'killed',b.k,'lasted h',((b.end-b.start)/4),'energy',b.full);
