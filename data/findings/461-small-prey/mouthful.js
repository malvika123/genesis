// Entry 461 follow-up: what does a step of eating give the hungry, by what is on their square? Small world, seed 11, no hunters.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,'small-game':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const T={},per=new Map(),day={};
for(let d=0;d<90;d++)for(let q=0;q<96;q++){const S=E.state(),was=S.ag.filter(a=>a.sp===0&&!a.dead).map(a=>({a,e:a.e,i:a.y*100+a.x,f:S.fruit[a.y*100+a.x],r:S.ROOT[a.y*100+a.x],l:S.food[a.y*100+a.x],s:a.asleep}));E.sim();
 for(const o of was){const a=o.a,Y=a.age/E.TY;if(Y<5)continue;const k=(o.e<25?'hungry':o.e>60?'fed':'mid');
  const D=day[a.name]||(day[a.name]={years:+Y.toFixed(0),eatSteps:0,gain:0,steps:0,lossOther:0});if(o.e<40){D.steps++;if(a.act===9&&!o.s){D.eatSteps++;D.gain+=a.e-o.e}else D.lossOther+=a.e-o.e}
  if(o.s||a.act!==9)continue;const c=k+' | '+(a.up?'up ':'')+(o.f>0.05?'fruit ':'')+(o.r>0.05?'root ':'')+(o.l>0.05?'leaf':'');const t=T[c]||(T[c]={n:0,de:0,zero:0,f:0});t.n++;t.de+=a.e-o.e;t.zero+=a.e-o.e<=0;t.f+=o.f}}
for(const c of Object.keys(T).sort()){const t=T[c];if(t.n>150)console.log(c.padEnd(32),'steps',t.n,'energy a step',(t.de/t.n).toFixed(3),'gave nothing',Math.round(100*t.zero/t.n)+'%','fruit',(t.f/t.n).toFixed(2))}
for(const n in day){const D=day[n];if(D.steps>200)console.log(n,D.years,'y steps under 40:',D.steps,'eating',Math.round(100*D.eatSteps/D.steps)+'%','gain/eat',(D.gain/Math.max(1,D.eatSteps)).toFixed(3),'other/step',(D.lossOther/Math.max(1,D.steps-D.eatSteps)).toFixed(3))}
