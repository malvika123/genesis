const H='/Users/malvikasen/genesis/',X=require(H+'tools/experiment-core'),{createEngine}=require(H+'tools/engine');
const fc=+process.argv[2];const f=fc?{'fertile-by-energy':fc,'thin-birth':4}:{};const S=X.fromArgs(f);
const E=createEngine({valley:{W:200,H:240,lat:-0.122},yearDays:365,gam:0.97});E.setSeed(1);E.reset({...S.cfg,valley:true,openValley:true});
let conc=0,low=0;
for(let t=1;t<=E.DAY*150;t++){E.sim();if(t%4===0)for(const a of E.state().ag)if(a.sp===0&&a.sex&&a.rd&&a.cond!==undefined&&a.cond<75)low++;}
const ag=E.state().ag.filter(a=>a.sp===0&&!a.dead&&!a.gone);console.log('fc',fc,'people',ag.length,'preg',ag.filter(a=>a.preg).length,'kids<mat',ag.filter(a=>a.age<a.S.mat).length,'readyAndCondBelow75',low);
