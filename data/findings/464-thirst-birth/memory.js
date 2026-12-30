// Entry 464 follow-up: is there water where they remember it? Small world, seed 11, no hunters, 60 days. Counts, at each noon, grown and young apes' water memories.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
let shifts=0,off=0,moves=0,shared=0;const T={ok:0,near:0,gone:0},ex=[];
const wet=(S,x,y,r)=>{for(let b=-r;b<=r;b++)for(let c=-r;c<=r;c++){const X2=x+c,Y2=y+b;if(X2<0||X2>99||Y2<0||Y2>119)continue;const i=Y2*100+X2;if(E.drinkable(i))return true}return false};
let was=new Map();
for(let s=0;s<96*60;s++){const b=E.state().ag.filter(a=>a.sp===0&&!a.dead).map(a=>[a,a.x,a.y,a.mw,a.mw&&a.mw.x,a.mw&&a.mw.y]);E.sim();const S=E.state();
 const jumps=b.map(([a,x])=>a.x-x).filter(d=>Math.abs(d)>3).sort((p,q)=>p-q),jy=b.map(([a,x,y])=>a.y-y).filter(d=>Math.abs(d)>3).sort((p,q)=>p-q);
 if(jumps.length>b.length/2||jy.length>b.length/2){shifts++;const mx=jumps[jumps.length>>1]||0,my=jy[jy.length>>1]||0;for(const [a,x,y,m,ox,oy] of b)if(m&&a.mw===m){moves++;if(Math.abs((m.x-ox)-mx)>2||Math.abs((m.y-oy)-my)>2){off++;if(ex.length<4)ex.push([a.name,'land moved',mx,my,'memory moved',m.x-ox,m.y-oy])}}}
 if(s%96===48)for(const a of S.ag){if(a.sp!==0||a.dead||!a.mw)continue;if([...(a.wp||[]),...(a.tr||[]),a.mf,a.hf].includes(a.mw))shared++;T[wet(S,a.mw.x,a.mw.y,1)?'ok':wet(S,a.mw.x,a.mw.y,3)?'near':'gone']++}}
console.log('window moves',shifts,'| memories moved',moves,'wrongly',off,'| same object twice',shared,'| water at the remembered place',JSON.stringify(T));console.log(JSON.stringify(ex));
