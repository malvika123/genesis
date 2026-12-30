// Entry 480: when a leopard walks, what lies the way it goes? For each input (16 a direction): its value in the chosen direction less the mean over all eight, against the same for the inborn pull (RF) and the brain's own score. Days 1-9, small world, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
globalThis.__RFDBG=1;const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const N=['water','food','deep/rock','prey','own kind','hunter','ready mate','family','fish','red','sea','steep','cover','stones','nuts','fire'],C=E.NCH,kind=process.argv[3]||'Leopard';
const lean=new Array(16).fill(0),pres=new Array(16).fill(0),leanRF=new Array(16).fill(0);let n=0,rf=0,z=0,stuck=0,acts={},net=0,path=0;const at0=new Map();
const inZ=new Array(16).fill(0);
for(let s=0;s<96*(+process.argv[2]||9);s++){const P=new Map();for(const a of E.state().ag)if(a.sp===2&&!a.dead&&a.S.n===kind)P.set(a,[a.x,a.y,a.asleep]);if(s%96===0){for(const [a,p] of at0)if(!a.dead&&P.has(a)){net+=Math.hypot(a.x-p[0],a.y-p[1]);path+=p[2]}at0.clear();for(const [a,p] of P)at0.set(a,[p[0],p[1],0])}
 E.sim();for(const [a,p] of P){if(p[2]||a.dead||!a.rfd)continue;const q=a.act<8?'walk':a.act;acts[q]=(acts[q]||0)+1;const m=Math.hypot(a.x-p[0],a.y-p[1]);if(at0.has(a))at0.get(a)[2]+=m;if(a.act>7)continue;n++;if(!m)stuck++;
  let r=0,zz=0,zb=-9e9,b=0;for(let d=0;d<8;d++){r+=a.rfd[d]/8;zz+=a.z[d]/8}rf+=a.rfd[a.act]-r;z+=a.z[a.act]-zz;
  for(let c=0;c<16;c++){let t=0;for(let d=0;d<8;d++)t+=a.xi[d*C+c]/8;if(t>0){pres[c]++;lean[c]+=a.xi[a.act*C+c]-t;let rr=0;for(let d=0;d<8;d++)rr+=(a.rfd[d]-r)*(a.xi[d*C+c]-t);leanRF[c]+=rr}}}}
console.log(kind,'walking steps',n,'| did not move',(stuck/n).toFixed(2),'| inborn pull the way it went, over the mean',(rf/n).toFixed(2),'| score',(z/n).toFixed(2),'| acts',JSON.stringify(acts),'| a day: path',(path/n).toFixed(2)*0||'', 'net/path',(net/path).toFixed(2));
N.forEach((k,c)=>pres[c]>50&&console.log(k.padEnd(12),'in view',(pres[c]/n).toFixed(2),'| more of it the way it went',(lean[c]/pres[c]).toFixed(3),'| inborn pull runs with it',(leanRF[c]/pres[c]).toFixed(3)));
