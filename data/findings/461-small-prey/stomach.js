// Entry 461 follow-up: how full are hungry stomachs, and of what? Small world, seed 11, no hunters. Daily picture of the hungriest.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,'small-game':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const B={};for(let d=0;d<90;d++)for(let q=0;q<96;q++){E.sim();for(const a of E.state().ag){if(a.sp!==0||a.dead||a.age<5*E.TY)continue;const kg=E.body(a).kg,b=a.e<25?'hungry':a.e>60?'fed':'mid',t=B[b]||(B[b]={n:0,fill:0,kcal:0,full:0,perG:0,m:0,worms:0,ill:0,kg:0});t.n++;t.fill+=(a.gk||0)/(0.05*kg);t.kcal+=a.gkc||a.gE||0;t.full+=(a.gk||0)>0.045*kg;t.kg+=kg;t.worms+=a.worms||a.helm||0;t.ill+=a.ill||a.sick?1:0;
 if(b==='hungry'&&!B.ex){B.ex=Object.fromEntries(Object.entries(a).filter(([k,v])=>typeof v==='number'))}}}
for(const b of ['hungry','mid','fed']){const t=B[b];console.log(b,t.n,'stomach fill',(t.fill/t.n).toFixed(2),'full',Math.round(100*t.full/t.n)+'%','kcal',(t.kcal/t.n).toFixed(0),'kg',(t.kg/t.n).toFixed(0),'worms',(t.worms/t.n).toFixed(2),'ill',Math.round(100*t.ill/t.n)+'%')}
console.log(JSON.stringify(B.ex));
