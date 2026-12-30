// Entry 466 follow-up: what raises Miri's fear, in a world with no hunters? Every rise of 0.05 or more in days 18-21, with what is near and what she sensed.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const M=E.state().ag.find(a=>a.sp===0&&a.name==='Miri'&&a.age>14*E.TY);let n=0;
// catch every write to her fear, with the line of code that made it
let v=M.fear;const by={};let on=false;Object.defineProperty(M,'fear',{configurable:true,enumerable:true,get(){return v},set(q){if(on&&q>v+0.02){const l=(new Error().stack.split('\n')[2]||'').trim().slice(0,110);const k=l.replace(/^at /,'');by[k]=by[k]||{n:0,sum:0};by[k].n++;by[k].sum+=q-v}v=q}});
for(let s=0;s<96*21;s++){on=s>96*18.9;E.sim();if(on&&s%8===0&&n++<26){const S=E.state(),near={};for(const o of S.ag)if(o!==M&&!o.dead&&Math.max(Math.abs(o.x-M.x),Math.abs(o.y-M.y))<=4)near[o.sp===0?'ape':o.S.n]=(near[o.sp===0?'ape':o.S.n]||0)+1;
 console.log((s/96).toFixed(1),'fear',v.toFixed(2),'at',M.x,M.y,M.up?'up':'','near',JSON.stringify(near),'dreaded places',JSON.stringify((M.td||[]).map(o=>[o.x,o.y,+o.s.toFixed(2)])),'saw hunter',M.sawH===undefined?'-':((s-M.sawH)/96).toFixed(1)+'d ago')}}
console.log(by);console.log(JSON.stringify(M.ev));
