// Entry 472 follow-up: how does each attack on an ape end here? Small world, seed 11, today's rules, hunters on. Args: days.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
globalThis.__PK=[];const D=+process.argv[2]||60;let y=0;const all=[],after=[];
for(const seed of [11]){const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(seed);globalThis.__PK.length=0;
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const bit=new Map();let seen=0;for(let s=0;s<96*D;s++){const hp=new Map();for(const a of E.state().ag)if(a.sp===0)hp.set(a.name+a.sex,[a,a.hp]);E.sim();
 for(const [,[a]] of hp)if(!a.dead&&!a.gone)y++;
 while(seen<globalThis.__PK.length){const p=globalThis.__PK[seen++],h=[...hp.values()].find(([a])=>a.name===p.name&&(a.sex?1:0)===p.fem);p.lost=h?Math.round(h[1]-h[0].hp):null;all.push(p);if(p.res==='missed'&&h)after.push({n:p.name,t:s,hunter:p.hunter,a:h[0],hp:Math.round(h[0].hp)})}
 for(const q of after){if(q.end)continue;if(q.a.dead||q.a.gone)q.end='dead after '+((s-q.t)/96).toFixed(1)+' d, '+q.a.cause;else if(!q.heal&&q.a.hp>90)q.heal=((s-q.t)/96).toFixed(1)}}}
const c={};for(const p of all){c[p.res]=(c[p.res]||0)+1}console.log('ape-years',(y/35040).toFixed(2),'attacks',all.length,JSON.stringify(c));console.log('health lost in each failed one:',all.filter(p=>p.res==='missed').map(p=>p.lost).join(' '));
for(const q of after)console.log(q.n,q.hunter,'health after',q.hp,'| back over 90 after days:',q.heal||'never','|',q.end||'alive at the end');
