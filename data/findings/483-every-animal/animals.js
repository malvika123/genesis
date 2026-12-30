// Entry 483: what each kind's life looks like over 4 days: sleep, fear, young, pregnancy. Small world, seed 11.
const G=require('path').resolve(__dirname,'../../..')+'/';const {createEngine}=require(G+'tools/engine'),X=require(G+'tools/experiment-core'),R=require(G+'tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const K={},born={};let seen=new Set(E.state().ag);
for(let s=0;s<96*4;s++){E.sim();for(const a of E.state().ag){const k=a.S.n+(a.herd?' (herd)':'');const o=K[k]||(K[k]={n:0,sleep:0,fear:0,pain:0,young:0,preg:0,brain:!!a.has,ids:new Set()});o.n++;o.sleep+=a.asleep?1:0;o.fear+=a.fear||0;o.young+=a.age<a.S.mat?1:0;o.preg+=a.preg?1:0;o.ids.add(a)}}
for(const k in K){const o=K[k];console.log(k.padEnd(22),'seen',o.ids.size,'| hours asleep a day',(24*o.sleep/o.n).toFixed(1),'| mean fear',(o.fear/o.n).toFixed(2),'| young share',(o.young/o.n).toFixed(2),'| pregnant',(o.preg/o.n).toFixed(2),'| brain',o.brain)}
