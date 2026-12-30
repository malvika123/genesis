// Entry 470 follow-up: who are the hunters, how full are they when they try an ape, and what else do they catch? Small world, seed 11, 40 days.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
globalThis.__PK=[];const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const N={},D=+process.argv[2]||40;let steps=0;
for(let s=0;s<96*D;s++){E.sim();if(s%24)continue;steps++;for(const a of E.state().ag)if(a.sp===2&&!a.dead){const q=N[a.S.n]||(N[a.S.n]={n:0,e:0,low:0});q.n++;q.e+=a.e;if(a.e<40)q.low++}}
for(const k in N){const q=N[k],t=globalThis.__PK.filter(p=>p.hunter===k);console.log(k.padEnd(13),'mean number',(q.n/steps).toFixed(1),'| per 100 km2',(q.n/steps/7.5).toFixed(2),'| energy',(q.e/q.n).toFixed(0),'| share under 40',(q.low/q.n).toFixed(2),'| tries at apes',t.length,'| a hunter-year',(t.length/(q.n/steps*D/365)).toFixed(1))}
console.log('one record:',JSON.stringify(globalThis.__PK[0]));
