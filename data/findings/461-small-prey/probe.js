const G=require('path').resolve(__dirname, '../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:200,H:240,lat:-0.122},yearDays:365});E.setSeed(11);E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const n0={};for(const a of E.state().ag){const k=a.S.n;n0[k]=n0[k]||{n:0,kg:a.S.mass,sp:a.sp};n0[k].n++}
let near={},steps=0,caught={};
for(let s=0;s<12*96;s++){const alive=E.state().ag.filter(a=>a.sp===1&&!a.dead);E.sim();
 for(const a of alive)if(a.dead&&/person/.test(a.cause||''))caught[a.S.n]=(caught[a.S.n]||0)+1;
 if(s%8===0){const S=E.state().ag,h=S.filter(a=>a.sp===0&&!a.dead&&!a.asleep);for(const p of h){steps++;const seen=new Set();for(const o of S)if(o.sp===1&&!o.dead&&Math.abs(o.x-p.x)<=1&&Math.abs(o.y-p.y)<=1&&(o.herd||o.S.mass<=15))seen.add(o.S.n);for(const k of seen)near[k]=(near[k]||0)+1}}}
const S=E.state();for(const k in near)near[k]=(100*near[k]/steps).toFixed(1)+'%';
console.log('animals at start',JSON.stringify(n0));console.log('awake ape has beside it',JSON.stringify(near));console.log('caught by apes in 12 days',JSON.stringify(caught),'eaten kg',JSON.stringify(S.eatKg));console.log('deaths',JSON.stringify(S.deaths));
