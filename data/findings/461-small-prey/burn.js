// Entry 463: what do grown apes burn and take in a day, in kcal? 45 days, small world, seed 11, no hunters.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,'small-game':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const Q=new Map(),EL=globalThis.__EL={};let preg=new Map();
for(let d=0;d<45;d++)for(let q=0;q<96;q++){const was=E.state().ag.filter(a=>a.sp===0&&!a.dead).map(a=>[a,a.e,a.gutE||0,a.asleep]);E.sim();const now=new Set(E.state().ag);
 for(const [a,e,g,s] of was){if(a.preg&&!preg.has(a)){preg.set(a,1);console.log('pregnant',a.name,'day',d,'due in days',((a.preg.due-E.state().tick)/96).toFixed(0))}else if(!a.preg&&preg.has(a)){preg.delete(a);console.log('no longer pregnant',a.name,'day',d,'alive',now.has(a)&&!a.dead,'energy',a.e.toFixed(0))}
  if(a.age<14*E.TY)continue;const t=Q.get(a)||{n:0,in:0,de:0,kg:0,u:0,empty:0,night:0};Q.set(a,t);const k=E.kcalOfStore?E.kcalOfStore(a):null,out=Math.max(0,g-(a.gutE||0));t.n++;t.in+=out;t.de+=a.e-e;t.kg+=E.body(a).kg;t.k=k;t.empty+=g<0.01;t.nursing=(a.cd||0)>0}}
for(const [a,t] of Q){const D=t.n/96,kg=t.kg/t.n,b=70*kg**.75;console.log(a.name.padEnd(8),a.sex?'F':'M',(a.age/E.TY).toFixed(0),kg.toFixed(0)+'kg','in',(t.in/D).toFixed(1),'burned',((t.in-t.de)/D).toFixed(1),'units/day | kcal a unit',t.k&&t.k.toFixed(0),'| burned kcal',t.k&&((t.in-t.de)/D*t.k).toFixed(0),'xBMR',t.k&&((t.in-t.de)/D*t.k/b).toFixed(2),'| stomach empty',Math.round(100*t.empty/t.n)+'%')}
