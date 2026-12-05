const H=process.env.HOME+'/genesis/';const { createEngine } = require(H+'tools/engine'), X = require(H+'tools/experiment-core');
const YD=+process.argv[2], seeds=process.argv[3].split(',').map(Number), DAYS=+process.argv[4]; const f={}; const toks='--more-hunters --giant-hyena --african-megantereon --more-herds --real-densities --dens-zone 18 --body-model --young-leaves --termites --hom-avoid --no-big-attacks --valley-prey-scale --people 60 --hom-try 0.01 --pass-cd 96'.split(/\s+/);
for(let i=0;i<toks.length;i++){ if(!toks[i].startsWith('--'))continue; const k=toks[i].slice(2); f[k]=(i+1<toks.length&&!toks[i+1].startsWith('--'))?+toks[i+1]:true; }
f['valley-speed']=1; f['berry-aversion']=+(process.env.BA||0); f['dens-tau']=1; if(process.env.FI) f['fidelity']=+process.env.FI; if(process.env.FT) f['hf-tau']=+process.env.FT; const S=X.fromArgs(f);
for (const seed of seeds) {
 const E=createEngine({valley:{W:200,H:240,lat:-0.122},yearDays:YD,gam:(process.env.GAM?+process.env.GAM:undefined)});E.setSeed(seed);E.reset({...S.cfg,valley:true,openValley:true});
 const seen=new Set(),track=new Set(),born=new Set(); const dead={};const POS=[];const W=200,HH=240;const mk=()=>({}); const S2={early:mk(),late:mk()}; const per={};
function add(ph,key,stay){const o=S2[ph];const r=o[key]||(o[key]={n:0,stay:0});r.n++;if(stay)r.stay++;} let pd=0,births=0; for(const a of E.state().ag) if(a.sp===0){track.add(a);born.add(a);}
 const t0=Date.now();
 for(let t=1;t<=E.DAY*DAYS;t++){ E.sim(); const ag=E.state().ag; const hom=ag.filter(a=>a.sp===0&&!a.dead&&!a.gone); pd+=hom.length/E.DAY; if(t%(E.DAY*55)===0){const xs=hom.map(a=>a.x).sort((p,q)=>p-q),ys=hom.map(a=>a.y).sort((p,q)=>p-q);const q=(v,f)=>v[Math.min(v.length-1,Math.floor(f*v.length))];POS.push({day:t/E.DAY,n:hom.length,x:[xs[0],q(xs,.1),q(xs,.5),q(xs,.9),xs[xs.length-1]],y:[ys[0],q(ys,.1),q(ys,.5),q(ys,.9),ys[ys.length-1]],left:hom.filter(a=>a.x<=5).length,right:hom.filter(a=>a.x>=194).length,top:hom.filter(a=>a.y<=5).length,bottom:hom.filter(a=>a.y>=234).length});}
  { const day=t/E.DAY; const ph=day<=110?'early':day>220?'late':null; if(ph){ for(const a of hom){ if(a.asleep||a.x<0||a.x>=W||a.y<0||a.y>=HH)continue; const de=Math.min(a.x,W-1-a.x,a.y,HH-1-a.y); const eb=de<=5?'e0-5':de<=15?'e5-15':de<=40?'e15-40':'e40+'; const nb=a.e<30?'en<30':a.e<60?'en30-60':'en60+'; const stay=a.act===8; add(ph,eb,stay); add(ph,nb,stay); add(ph,'all',stay); if(ph==='late'&&stay){per[a.id]=(per[a.id]||0)+1;} } } }
  for(const a of ag) if(a.sp===0&&!track.has(a)){track.add(a); if(!born.has(a)){born.add(a);births++;}}
  for(const a of track){ if((a.dead||a.gone)&&!seen.has(a)){ seen.add(a); const c=a.dead?(a.cause||'unknown'):(a.hp<=0?'wounds':a.w<=0?'thirst':a.e<=0?'hunger':a.age>a.lf?'old age':'other'); dead[c]=(dead[c]||0)+1; } } }
 const pv=Object.values(per).sort((x,y)=>y-x);const tot=pv.reduce((x,y)=>x+y,0);let c=0,k=0;for(const v of pv){c+=v;k++;if(c>=0.8*tot)break;}
for(const ph in S2)for(const k2 in S2[ph]){const r=S2[ph][k2];r.rate=+(r.stay/r.n).toFixed(3);}
console.log(JSON.stringify({POS,S2,lateStillPeople:pv.length,peopleFor80pct:k,yearDays:YD,seed,TY:E.TY,personDays:+pd.toFixed(0),dead,births,alive:E.state().ag.filter(a=>a.sp===0&&!a.dead&&!a.gone).length,secs:Math.round((Date.now()-t0)/1000)}));
}
