// Entry 465: every step of the last two days of each ape of 4 or over that dies of thirst. Small world, seed 11, no hunters.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const N='NESW....'.split('').map((_,i)=>'go').concat(['stay','eat','drink','sleep','mate','attack','give','take','drop','strike','climb']),H=new Map();
for(let s=0;s<96*(+process.argv[2]||262);s++){const w=E.state().ag.filter(a=>a.sp===0&&!a.dead);const pre=new Map(w.map(a=>[a,a.w]));E.sim();const now=new Set(E.state().ag);
 for(const a of w){const h=H.get(a)||[];H.set(a,h);if(a.age>=4*E.TY){let b=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const X2=a.x+x,Y2=a.y+y;if(X2>=0&&X2<100&&Y2>=0&&Y2<120&&E.drinkable(Y2*100+X2))b=1}
  h.push([a.asleep?'SLEEP':N[a.act]+(a.up?'^':''),a.w.toFixed(0),a.e.toFixed(0),(a.sl||0).toFixed(2),a.mw?Math.max(Math.abs(a.mw.x-a.x),Math.abs(a.mw.y-a.y)):'?',b,(a.fear||0).toFixed(1),a.hp.toFixed(0),(a.painA||0).toFixed(1),(a.w-pre.get(a)).toFixed(1),(s%96)/4,a.diar>0?1:0,E.body(a).kg.toFixed(0)]);if(h.length>192)h.shift()}
  if((a.dead||!now.has(a))&&a.cause==='thirst'&&a.age>=4*E.TY){console.log('\n###',a.name,(a.age/E.TY).toFixed(1),a.sex?'F':'M','day',Math.floor(s/96),'kg',h.at(-1)[12]);console.log('clock: doing water energy sleepiness squares-to-remembered beside fear health pain change diarrhoea');
   for(let i=0;i<h.length;i+=3){const r=h[i];console.log(String(r[10]).padEnd(6),r[0].padEnd(7),r.slice(1,10).join(' '),r[11])}
   const c={};h.forEach(r=>c[r[0]]=(c[r[0]]||0)+1);console.log('steps',JSON.stringify(c),'beside water',h.filter(r=>r[5]).length,'exhausted (1 or more)',h.filter(r=>r[3]>=1).length)}}
}
