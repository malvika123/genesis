// Entry 461 follow-up: what was round the hungry ones, and what did they do? Small world, seed 11, no hunters.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,'small-game':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const T={hungry:{n:0,acts:{},food:{}},fed:{n:0,acts:{},food:{}}},land=[],keys=Object.keys(E.state()).join(' ');
for(let d=0;d<100;d++){for(let q=0;q<96;q++){E.sim();const S=E.state(),W=100;
 for(const a of S.ag){if(a.sp!==0||a.dead||a.asleep||a.age<5*E.TY)continue;const t=a.e<25?T.hungry:a.e>60?T.fed:null;if(!t)continue;t.n++;t.acts[a.act]=(t.acts[a.act]||0)+1;
  for(const k of ['fruit','ROOT','food','nut','TERM','YL','SEDGE','FALLEN']){const L=S[k];if(!L)continue;let here=L[a.y*W+a.x],near=0;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const i=(a.y+y)*W+a.x+x;if(i>=0&&i<L.length)near=Math.max(near,L[i])}const f=t.food[k]||(t.food[k]=[0,0]);f[0]+=here>0.05;f[1]+=near>0.05}}}
 if(d%20===0){const S=E.state();land.push({d,...Object.fromEntries(['fruit','ROOT','food','TERM','YL','FALLEN'].filter(k=>S[k]).map(k=>[k,+(S[k].reduce((t,q)=>t+q,0)/S[k].length).toFixed(3)]))})}}
for(const k in T){const t=T[k];for(const o of [t.acts])for(const q in o)o[q]=+(100*o[q]/t.n).toFixed(1);for(const q in t.food)t.food[q]=t.food[q].map(v=>Math.round(100*v/t.n)+'%')}
console.log(JSON.stringify(T,null,0));console.log(JSON.stringify(land));console.log(keys);
