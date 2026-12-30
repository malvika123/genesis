// Entry 464 follow-up: step by step, what do thirsty apes do, by age, by whether water is beside them or remembered? Small world, seed 11, no hunters, 100 days.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const N=['move','move','move','move','move','move','move','move','stay','eat','drink','sleep','mate','attack','give','take','drop','strike','climb'],T={},log={};
const beside=(a)=>{let b='';for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const i=(a.y+y)*100+a.x+x;if(a.x+x<0||a.x+x>99||a.y+y<0||a.y+y>119||!E.drinkable(i))continue;const S=E.state();if(S.water[i])return'open water';b='hole, pan or spring'}return b};
for(let s=0;s<9600;s++){const p=E.state().ag.filter(a=>a.sp===0&&!a.dead&&a.w<40).map(a=>({a,w:a.w,b:beside(a),x:a.x,y:a.y,d:a.mw?Math.max(Math.abs(a.mw.x-a.x),Math.abs(a.mw.y-a.y)):null,sl:a.asleep}));E.sim();
 for(const o of p){const a=o.a,yr=a.age/E.TY,k=(yr<4?(a.mom&&!a.mom.dead&&!a.mom.gone?'infant with mother':'orphan under 4'):'4 and over')+' | '+(o.b?'beside '+o.b:o.d===null?'knows no water':'remembers water'),t=T[k]||(T[k]={n:0,acts:{},gain:0,dr:0,closer:0,mv:0});
  t.n++;const c=o.sl||a.asleep?'asleep':(a.up?'':'')+N[a.act];t.acts[c]=(t.acts[c]||0)+1;if(c==='drink'){t.dr++;t.gain+=a.w-o.w}
  if(c==='move'&&o.d!==null&&a.mw){t.mv++;t.closer+=Math.max(Math.abs(a.mw.x-a.x),Math.abs(a.mw.y-a.y))<o.d}}
 }
for(const k of Object.keys(T).sort()){const t=T[k];console.log(k.padEnd(50),'steps',String(t.n).padEnd(5),Object.entries(t.acts).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([c,n])=>c+' '+Math.round(100*n/t.n)+'%').join(', '),t.dr?'| a drink gives '+(t.gain/t.dr).toFixed(1):'',t.mv?'| moves that get closer '+Math.round(100*t.closer/t.mv)+'%':'')}
