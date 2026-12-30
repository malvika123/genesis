// Entry 461 follow-up: a hungry ape's energy, by what gave it and what took it (units a day of the store of 100). Small world, seed 11, no hunters.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,'small-game':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const B={},EL=globalThis.__EL={};
const band=a=>a.e<25?'hungry':a.e>60?'fed':'mid';
for(let d=0;d<85;d++)for(let q=0;q<96;q++){const was=E.state().ag.filter(a=>a.sp===0&&!a.dead&&a.age>8*E.TY).map(a=>[a,a.e,a.gutE||0,a.gk||0,band(a)]);E.sim();for(const [a,e,g,k,b] of was){const t=B[b]||(B[b]={n:0,de:0,g:0,k:0,out:0,asleep:0,stuck:0});t.n++;t.de+=a.e-e;t.g+=g;t.k+=k;t.out+=g>(a.gutE||0)?g-a.gutE:0;t.stuck+=k>0.5&&g<0.5}}
for(const b in B){const t=B[b];console.log(b,'steps',t.n,'| energy change a day',(96*t.de/t.n).toFixed(1),'| left the stomach a day',(96*t.out/t.n).toFixed(1),'| waiting in stomach: units',(t.g/t.n).toFixed(1),'kg',(t.k/t.n).toFixed(2),'| heavy but empty of energy',Math.round(100*t.stuck/t.n)+'%')}
console.log(JSON.stringify(EL).slice(0,1500));
