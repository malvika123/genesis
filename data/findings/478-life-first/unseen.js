// Entry 478 follow-up: why is a hunter close by not noticed? For an awake ape on the ground by day with an awake hunter within 1 square: is the hunter behind it, in cover, lying still, or a kind it sees weakly? Small world, seed 11, 20 days.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const O={},add=(k,p)=>{const o=O[k]||(O[k]=[0,0,0]);o[0]++;o[1]+=p>.1;o[2]+=p};
for(let s=0;s<96*(+process.argv[2]||20);s++){const pos=new Map();for(const a of E.state().ag)pos.set(a,[a.x,a.y,a.act,a.asleep,a.up]);E.sim();const hr=((s%96)/96*24+12)%24;if(hr<7||hr>=17)continue;const L=[...pos].filter(([a,p])=>a.sp===2&&!p[3]);
 for(const [a,p] of pos){if(a.sp!==0||p[3]||p[4]||a.dead||a.age<5*E.TY)continue;const n=L.filter(([h,q])=>Math.max(Math.abs(q[0]-p[0]),Math.abs(q[1]-p[1]))<=1);if(n.length!==1)continue;const [h,q]=n[0];let v=0;for(let i=0;i<8;i++)v=Math.max(v,a.xi[i*E.NCH+5]);
  add('all',v);add('kind: '+h.S.n,v);add('ape was: '+(p[2]===9||p[2]===10?'eating or drinking (head down)':p[2]<8?'walking':'other'),v);add('hunter: '+(q[2]<8||q[2]===13||q[2]===18?'moving':'still'),v);add('same square: '+(q[0]===p[0]&&q[1]===p[1]?'yes':'no'),v)}}
for(const k of Object.keys(O).sort())console.log(k.padEnd(44),'n',O[k][0],'| noticed',(O[k][1]/O[k][0]).toFixed(2),'| mean strength',(O[k][2]/O[k][0]).toFixed(2));
