const H=process.env.HOME+'/genesis/';const { createEngine } = require(H+'tools/engine'), X = require(H+'tools/experiment-core');
const YD=+process.argv[2], seeds=process.argv[3].split(',').map(Number), DAYS=+process.argv[4]; const f={}; const toks='--more-hunters --giant-hyena --african-megantereon --more-herds --real-densities --dens-zone 18 --body-model --young-leaves --termites --hom-avoid --no-big-attacks --valley-prey-scale --people 60 --hom-try 0.01 --pass-cd 96'.split(/\s+/);
for(let i=0;i<toks.length;i++){ if(!toks[i].startsWith('--'))continue; const k=toks[i].slice(2); f[k]=(i+1<toks.length&&!toks[i+1].startsWith('--'))?+toks[i+1]:true; }
f['valley-speed']=1; f['berry-aversion']=+(process.env.BA||0); f['dens-tau']=1; f['body-ledger']=true; const S=X.fromArgs(f);
for (const seed of seeds) {
 const E=createEngine({valley:{W:200,H:240,lat:-0.122},yearDays:YD,gam:(process.env.GAM?+process.env.GAM:undefined)});E.setSeed(seed);E.reset({...S.cfg,valley:true,openValley:true});
 const seen=new Set(),track=new Set(),born=new Set(); const dead={};const blocks=[];const PR={fruit:1.4,leaf:6.2,root:1.2,nut:2.7,meat:17.5,marrow:1.0,insect:10};const W=200,HH=240;
let B=null;function newB(){return {pd:0,sd:0,rootNear:0,fruitNear:0,nNear:0,rootTot:0,days:0,eat:0,move:0,stay:0,sleep:0,other:0,steps:0,onR:0,onREat:0,onRz:0};}B=newB();
function bites(){let b=0,k=0;for(const a of track){if(a.feedN)for(const c in a.feedN)b+=a.feedN[c];if(a.protBy)for(const c in a.protBy)k+=a.protBy[c]*100/PR[c];}return [b,k];}let lb=0,lk=0; let pd=0,births=0; for(const a of E.state().ag) if(a.sp===0){track.add(a);born.add(a);}
 const t0=Date.now();
 for(let t=1;t<=E.DAY*DAYS;t++){ E.sim(); const ag=E.state().ag; const hom=ag.filter(a=>a.sp===0&&!a.dead&&!a.gone); pd+=hom.length/E.DAY; B.pd+=hom.length/E.DAY;
  { const st=E.state(); for(const a of hom){ B.steps++; if(a.asleep)B.sleep++; else if(a.act===9)B.eat++; else if(a.act<8)B.move++; else if(a.act===8)B.stay++; else B.other++;
    if(!a.asleep&&a.e<60&&a.x>=0&&a.x<W&&a.y>=0&&a.y<HH){const i=a.y*W+a.x; if(st.ROOT[i]>0.05&&!(st.fruit[i]>0.05)&&!st.water[i]){B.onR++; if(a.act===9)B.onREat++; if(a.z)B.onRz+=a.z[9];}} }
   if(t%E.DAY===0){ B.days++; let rn=0,fn=0,n=0; for(const a of hom){ if(a.x<0||a.x>=W||a.y<0||a.y>=HH)continue; n++; for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){const X=a.x+dx,Y=a.y+dy; if(X<0||X>=W||Y<0||Y>=HH)continue; const i=Y*W+X; rn+=st.ROOT[i]; fn+=st.fruit[i];} } if(n){B.rootNear+=rn/n;B.fruitNear+=fn/n;B.nNear++;} let rt=0; for(let i=0;i<W*HH;i++) rt+=st.ROOT[i]; B.rootTot+=rt; } }
  if(t%(E.DAY*55)===0){ const [b,k]=bites(); B.bites=b-lb; B.kcal=k-lk; lb=b; lk=k; blocks.push(B); B=newB(); }
  for(const a of ag) if(a.sp===0&&!track.has(a)){track.add(a); if(!born.has(a)){born.add(a);births++;}}
  for(const a of track){ if((a.dead||a.gone)&&!seen.has(a)){ seen.add(a); const c=a.dead?(a.cause||'unknown'):(a.hp<=0?'wounds':a.w<=0?'thirst':a.e<=0?'hunger':a.age>a.lf?'old age':'other'); dead[c]=(dead[c]||0)+1; } } }
 const R=blocks.map(b=>({pd:Math.round(b.pd),rootNear:+(b.rootNear/b.nNear).toFixed(2),fruitNear:+(b.fruitNear/b.nNear).toFixed(2),rootValley:Math.round(b.rootTot/b.days),bitesPD:+(b.bites/b.pd).toFixed(1),kcalBite:+(b.kcal/b.bites).toFixed(1),kcalPD:Math.round(b.kcal/b.pd),pEat:+(b.eat/b.steps).toFixed(3),pMove:+(b.move/b.steps).toFixed(3),pStay:+(b.stay/b.steps).toFixed(3),pSleep:+(b.sleep/b.steps).toFixed(3),onRoots:b.onR,onRootsEatRate:+(b.onREat/b.onR).toFixed(3),onRootsZeat:+(b.onRz/b.onR).toFixed(3)}));console.log(JSON.stringify({blocks:R,yearDays:YD,seed,TY:E.TY,personDays:+pd.toFixed(0),dead,births,alive:E.state().ag.filter(a=>a.sp===0&&!a.dead&&!a.gone).length,secs:Math.round((Date.now()-t0)/1000)}));
}
