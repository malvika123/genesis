// Entry 467 follow-up: thirsty, rested apes that remember water 5-12 squares (1.2-3 km) off: how long to drink, with and without --thirst-journey? Args: on|off.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const on=process.argv[2]==='on';let tot=0;const T={6:0,12:0,24:0,48:0},all=[];
for(const day of [6,14]){const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
 E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,'thirst-journey':on}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
 for(let s=0;s<96*day;s++)E.sim();
 const S=E.state(),dry=(x,y)=>{for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){const X2=x+c,Y2=y+b;if(X2<0||X2>99||Y2<0||Y2>119||E.drinkable(Y2*100+X2))return false}return true};
 const t=S.ag.filter(a=>a.sp===0&&!a.dead&&a.age>8*E.TY&&a.mw),got=new Map();let moved=0;
 for(const a of t){let best=null;for(let y=4;y<116&&!best;y++)for(let x=4;x<96;x++){const d=Math.max(Math.abs(x-a.mw.x),Math.abs(y-a.mw.y));if(d>=5&&d<=12&&dry(x,y)){best=[x,y];break}}
  if(!best)continue;a.x=best[0];a.y=best[1];a.up=false;a.w=40;a.e=70;a.sl=0.1;a.asleep=false;got.set(a,null);moved++}
 for(let s=1;s<=192;s++){E.sim();for(const [a,v] of got)if(v===null&&!a.dead&&a.w>58)got.set(a,s/4)}
 tot+=got.size;for(const v of got.values()){all.push(v);for(const h in T)if(v!==null&&v<=h)T[h]++}}
console.log(on?'with   ':'without',tot,'apes; drunk within',Object.entries(T).map(([h,n])=>h+'h: '+n).join(', '));
