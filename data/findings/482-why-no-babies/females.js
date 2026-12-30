// Entry 482: why does nobody conceive? For every grown female, each awake daytime step: what stands between her and a pregnancy, in order. And matings, on fertile days, conceptions. Entry 481's world, seed 11, hunters on.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);globalThis.__MATE={};
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const F=new Map(),D=+process.argv[2]||200;
for(let s=0;s<96*D;s++){E.sim();const L=E.state().ag.filter(a=>a.sp===0&&!a.dead),M=L.filter(a=>!a.sex&&a.age>=a.S.smat);if(s%4)continue;for(const a of L){if(!a.sex||a.age<a.S.smat)continue;const o=F.get(a)||{name:a.name,age:(a.age/E.TY).toFixed(1),n:0,k:{},near:0,swollen:0,kids:L.filter(b=>b.mom===a).map(b=>(b.age/E.TY).toFixed(1)),e:0,cond:0,cd0:Math.round(a.cd/96)};F.set(a,o);o.n++;o.e+=a.e;o.cond+=a.cond??a.e;
 const k=a.preg?'pregnant':a.cd>0?'nursing or waiting':a.age>=Math.min(a.lf*a.S.fert,a.S.fertMax??Infinity)?'too old':a.e<=45?'too thin':a.w<=40?'too dry':a.asleep?'(asleep, able)':!a.rd?'not in swelling':'ready';o.k[k]=(o.k[k]||0)+1;
 if(k==='ready'){o.swollen++;const d=Math.min(...M.map(m=>Math.hypot(m.x-a.x,m.y-a.y)));if(d<=1.5)o.near++;const r=M.filter(m=>m.rd&&Math.hypot(m.x-a.x,m.y-a.y)<=1.5).length;if(r)o.rdm=(o.rdm||0)+1}}
 if(s%(96*50)===96*50-4)console.log('day',(s/96)|0,'grown males',M.length,'females',L.filter(a=>a.sex&&a.age>=a.S.smat).length,JSON.stringify(globalThis.__MATE))}
for(const o of F.values())console.log(o.name,o.age,'kids',o.kids.join(','),'| wait at start (days)',o.cd0,'| days seen',(o.n/24).toFixed(0),'mean energy',(o.e/o.n).toFixed(0),'condition',(o.cond/o.n).toFixed(0),'|',Object.entries(o.k).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+(v/o.n).toFixed(2)).join(', '),'| hours ready',o.swollen,'with a male beside',o.near,'a ready one',o.rdm||0);
console.log(JSON.stringify(globalThis.__MATE));
