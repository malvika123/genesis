// Entry 470 follow-up: how often do the hunters attack and kill anything, and how full are they when they do? Small world, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const N={},D=+process.argv[2]||40;for(let s=0;s<96*5;s++)E.sim();E.startLog();
for(let s=0;s<96*D;s++){E.sim();if(s%24===0)for(const a of E.state().ag)if(a.sp===2&&!a.dead&&a.age>=a.S.mat)N[a.S.n]=(N[a.S.n]||0)+1/4}
const L=E.huntLog().filter(h=>h.adult);const m=(A,f)=>A.length?(A.reduce((s,h)=>s+f(h),0)/A.length):0;
for(const k in N){const A=L.filter(h=>h.k===k),K=A.filter(h=>h.hit),P={};for(const h of A){const q=P[h.prey]||(P[h.prey]=[0,0]);q[0]++;if(h.hit)q[1]++}
 console.log(k.padEnd(12),'adult-days',N[k].toFixed(0),'| attacks a day',(A.length/N[k]).toFixed(2),'| days per kill',(N[k]/K.length).toFixed(1),'| success',(K.length/A.length).toFixed(2),'| kg killed a day',(K.reduce((s,h)=>s+h.kg,0)/N[k]).toFixed(1),'| stomach fill at attack',m(A,h=>h.gut).toFixed(2),'share over half full',m(A,h=>h.gut>.5?1:0).toFixed(2));
 console.log('    ',Object.entries(P).sort((a,b)=>b[1][0]-a[1][0]).slice(0,9).map(([p,q])=>p+' '+q[0]+'/'+q[1]).join(', '))}
const H=L.filter(h=>h.prey==='Hominin');console.log('at apes:',H.length,'stomach',m(H,h=>h.gut).toFixed(2),'over half full',m(H,h=>h.gut>.5?1:0).toFixed(2),'| energy',m(H,h=>h.hungry).toFixed(0));
