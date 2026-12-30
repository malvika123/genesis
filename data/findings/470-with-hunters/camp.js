// Entry 470 follow-up: why do hyenas stay beside the band? Adult hyenas near an ape (within 2 squares) against the rest: what they do, what else is there. Small world, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const D=+process.argv[2]||40,Z={near:{},far:{}},day=[],W=100;
const inc=(o,k,v=1)=>o[k]=(o[k]||0)+v;
for(let s=0;s<96*D;s++){E.sim();if(s%8)continue;const S=E.state().ag,P=S.filter(a=>a.sp===0&&!a.dead),pr=S.filter(a=>a.sp===1&&!a.dead),dead=S.filter(a=>a.dead&&a.sp!==0),hy=S.filter(a=>a.sp===2&&!a.dead&&a.S.n==='Hyena');let c=0;
 for(const h of hy){const is=(o,r)=>Math.abs(o.x-h.x)<=r&&Math.abs(o.y-h.y)<=r,z=P.some(p=>is(p,2))?(c++,Z.near):Z.far;inc(z,'n');if(h.asleep)inc(z,'asleep');else inc(z,'act'+h.act);
  if(pr.some(p=>is(p,2)))inc(z,'prey near');if(dead.some(p=>is(p,2)))inc(z,'body near');let w=0;for(let y=-2;y<=2&&!w;y++)for(let x=-2;x<=2;x++){const X2=h.x+x,Y2=h.y+y;if(X2>=0&&X2<W&&Y2>=0&&Y2<120&&E.drinkable(Y2*W+X2)){w=1;break}}if(w)inc(z,'water near');
  if(hy.some(o=>o!==h&&is(o,2)))inc(z,'clan near');inc(z,'gut',E.gutFill(h));inc(z,'energy',h.e);if(h.mf&&Math.abs(h.mf.x-h.x)<=2&&Math.abs(h.mf.y-h.y)<=2)inc(z,'at remembered meal')}
 const d=(s/96)|0;(day[d]||(day[d]=[])).push(c)}
for(const k of ['near','far']){const z=Z[k];console.log(k==='near'?'BESIDE THE BAND':'ELSEWHERE     ',z.n,Object.entries(z).filter(([q])=>q!=='n').sort((a,b)=>b[1]-a[1]).map(([q,v])=>q+' '+(v/z.n).toFixed(2)).join(' | '))}
console.log('mean hyenas beside the band, by day:',day.map(v=>(v.reduce((a,b)=>a+b,0)/v.length).toFixed(0)).join(' '));
