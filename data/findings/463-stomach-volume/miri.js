// Entry 463 follow-up: Miri's last weeks of pregnancy, and what thirsty apes choose. Small world, seed 11, no hunters, new stomach.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const M=E.state().ag.find(a=>a.name==='Miri'&&a.age>14*E.TY),T={};let e0,stop=false;
for(let d=0;d<234&&!stop;d++){const D={eat:0,sleep:0,in:0,e:M.e};for(let q=0;q<96;q++){const p=!!M.preg,g=M.gutE||0,n=E.state().ag.length;
  E.sim();D.in+=Math.max(0,g-(M.gutE||0));D.eat+=M.act===9&&!M.asleep;D.sleep+=!!M.asleep;
  for(const a of E.state().ag){if(a.sp!==0||a.dead||a.asleep||a.age<4*E.TY)continue;const b=a.w<20?'under 20':a.w<40?'20-40':a.w<60?'40-60':'over 60',t=T[b]||(T[b]={n:0,drink:0,move:0,toward:0,eat:0,stay:0,up:0,at:0,rf:0,rfmax:0});t.n++;t.up+=!!a.up;t.drink+=a.act===10;t.eat+=a.act===9;t.stay+=a.act===8;if(a.act<8){t.move++;if(a.mw&&a._d0!==undefined&&Math.hypot(a.mw.x-a.x,a.mw.y-a.y)<a._d0)t.toward++}a._d0=a.mw?Math.hypot(a.mw.x-a.x,a.mw.y-a.y):undefined}
  if(p&&!M.preg){console.log('ended day',d,'step',q,'energy',M.e.toFixed(1),'hp',M.hp.toFixed(0),'creatures',n,'->',E.state().ag.length,'|',JSON.stringify(M.ev));stop=true;break}}
 if(d%20===0||d>214)console.log('day',d,'energy',M.e.toFixed(0),'took in',D.in.toFixed(1),'burned',(D.in-(M.e-D.e)).toFixed(1),'eating',D.eat,'sleep',D.sleep,'due in',M.preg?((M.preg.due-E.state().tick)/96).toFixed(1):'-')}
for(const b in T){const t=T[b];console.log(b.padEnd(9),'steps',t.n,...['drink','eat','stay','move','up'].map(k=>k+' '+Math.round(100*t[k]/t.n)+'%'),'| of moves, toward known water',Math.round(100*t.toward/Math.max(1,t.move))+'%')}
