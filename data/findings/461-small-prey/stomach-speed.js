// Entry 461 follow-up, a diagnosis only: the same small world with the stomach letting food through at another speed. Args: kcal a minute at 70 kg, days.
// The laws are frozen at start, so the number is changed in the text as the engine reads it (this script only; nothing on disk changes).
const fs=require('fs'),K=+process.argv[2]||2.5,read=fs.readFileSync;let hit=0;fs.readFileSync=(f,...r)=>{const t=read(f,...r);if(!String(f).endsWith('src/laws.js'))return t;hit++;return String(t).replace('gastricKcalPerMin: v(2.5,','gastricKcalPerMin: v('+K+',')};
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const DAYS=+process.argv[3]||120,E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
const L=E.LAWS||(typeof E.laws==='function'?E.laws():E.laws);if(!L||!L.phys)throw Error('no laws reachable: '+Object.keys(E).join(' '));
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,'small-game':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
if(!hit||L.phys.gastricKcalPerMin.v!==K)throw Error('the change did not take');{const a=E.state().ag.find(a=>a.sp===0&&a.age>20*E.TY),S=E.config?E.config():0;}const c={},rows=[];
for(let d=0;d<DAYS;d++){for(let q=0;q<96;q++){const was=E.state().ag.filter(a=>a.sp===0&&!a.dead);E.sim();const now=new Set(E.state().ag);for(const a of was)if(a.dead||!now.has(a))c[a.cause]=(c[a.cause]||0)+1}
 if(d%30===29){const h=E.state().ag.filter(a=>a.sp===0&&!a.dead);rows.push(`day ${d+1}: ${h.length} alive, energy ${(h.reduce((t,a)=>t+a.e,0)/h.length).toFixed(0)}, pregnant ${h.filter(a=>a.preg).length}`)}}
console.log(K,'kcal/min |',rows.join(' | '),'|',JSON.stringify(c));
