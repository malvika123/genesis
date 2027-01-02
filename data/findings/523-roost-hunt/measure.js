// How long does a hunter stay by sleeping apes or baboons at night? A visit = the same hunter in the same square (250 m) as at least one grown one asleep or up a tree,
// night steps (18:00-05:45) in a row; the record counts 15-min positions within 160 m (Bidner et al. 2018). node stay.js <repo> <days> <warm 0|1> [flags JSON]
const root=process.argv[2],days=+process.argv[3]||30,warm=process.argv[4]==='1',extra=JSON.parse(process.argv[5]||'{}');
const R=require(root+'/tools/real-world.js'),X=require(root+'/tools/experiment-core.js'),{createEngine}=require(root+'/tools/engine.js');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);globalThis.__USED={};globalThis.__PK=[];globalThis.__SW=[];globalThis.__TREES={};globalThis.__FC=[];const asks=[],done=[];
const t0=Date.now();E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true,bands:2,...extra}).cfg,valley:true,openValley:true,people:25,...(warm?{}:{spinupDays:0})});
const warmS=((Date.now()-t0)/1000).toFixed(0),open=new Map(),V={ape:[],baboon:[]},near={ape:0,baboon:0},kinds={};let nights=0,bandNights=0;
for(let s=0;s<days*96;s++){E.sim();const S=E.state(),h=(S.tick/4+12)%24,night=h>=18||h<5.75;
 { // what becomes of one that asked who is there
  const A=S.ag.filter(a=>a.sp===0&&!a.dead&&!a.gone&&a.age>=a.S.mat),near=(a)=>{let d=99,w=null;for(const o of A)if(o!==a){const k=Math.hypot(o.x-a.x,o.y-a.y)/4;if(k<d){d=k;w=o;}}return[d,w];};
  for(const c of globalThis.__FC.splice(0)){if(c.a.age<c.a.S.mat||c.a.dead)continue;const[d,w]=near(c.a);asks.push({t:S.tick,h:Math.floor(h),a:c.a,d0:d,dark:night,up:!!c.a.up,near:w&&{asleep:!!w.asleep,up:!!w.up},out:+(c.a.outFor||0).toFixed(1),acts:[],toward:0,knew:0,x0:c.a.x,y0:c.a.y});}
  for(let i=asks.length-1;i>=0;i--){const q=asks[i],a=q.a,dt=S.tick-q.t;if(a.dead||a.gone){asks.splice(i,1);continue;}
   if(dt>0){q.acts.push(a.asleep?'sleep':a.act);if(a.vcT!==undefined)q.knew++;if(a.goVoice===S.tick)q.toward++;}
   if(!q.ans&&A.some(o=>o!==a&&o.ansT!==undefined&&o.ansT>=q.t&&o.askedT>=q.t))q.ans=dt;
   const[d]=near(a);if(q.j===undefined&&d<=.36)q.j=dt;
   if(dt===2)q.d30=d;if(dt>=8){q.d2h=d;q.moved=Math.hypot(a.x-q.x0,a.y-q.y0)/4;delete q.a;done.push(q);asks.splice(i,1);}}
 }if(h===0){nights++;}
 const at={ape:new Map(),baboon:new Map()};
 if(night)for(const a of S.ag){if(a.dead||a.gone||!(a.asleep||a.up)||a.age<a.S.mat)continue;const k=a.sp===0?'ape':/papio|baboon/i.test(a.S.n)?'baboon':null;if(!k)continue;const i=a.x+a.y*1000;at[k].set(i,(at[k].get(i)||0)+1);}
 for(const k of ['ape','baboon'])near[k]+=at[k].size;
 const seen=new Set();
 if(night)for(const c of S.ag){if(c.sp!==2||c.dead||c.gone||c.asleep)continue;for(const k of ['ape','baboon']){const i=c.x+c.y*1000;if(!at[k].has(i))continue;const key=c.id+k+i;seen.add(key);const v=open.get(key)||{who:c.S.n,k,n:0,t:S.tick,most:0};v.n++;v.most=Math.max(v.most,at[k].get(i));open.set(key,v);}}
 for(const[key,v]of open)if(!seen.has(key)){V[v.k].push(v);open.delete(key);}}
const med=(L)=>{if(!L.length)return'-';const q=[...L].sort((a,b)=>a-b);return q[q.length>>1];};
console.log('flags',JSON.stringify(extra),'| warm-up',warm?warmS+' s':'none','|',days,'days in',((Date.now()-t0)/1000-warmS).toFixed(0),'s');
for(const k of ['ape','baboon']){const L=V[k],W={};for(const v of L)(W[v.who]=W[v.who]||[]).push(v.n*15);console.log(k,': sleeping squares a night step',(near[k]/(days*47)).toFixed(1),'| visits',L.length,'=',(L.length/days).toFixed(1),'a night | by kind:',Object.entries(W).map(([n,q])=>n+' '+q.length+' visits, median '+med(q)+' min, longest '+Math.max(...q)+', over an hour '+Math.round(100*q.filter(x=>x>60).length/q.length)+'%').join('; '));}
const P=globalThis.__PK.filter(p=>p);console.log('attacks on apes',P.length,'| fields',Object.keys(P[0]||{}).join(','));console.log('up a tree',P.filter(p=>p.up).length,'asleep',P.filter(p=>p.asleep).length,'killed',P.filter(p=>p.killed||p.hit).length);
const Q={};for(const w of globalThis.__SW){const k=(w.a.sp===0?'ape':w.a.S.n)+' by '+w.by;Q[k]=(Q[k]||0)+1;}console.log('woken by sound:',Object.entries(Q).sort((a,b)=>b[1]-a[1]).slice(0,14).map(([k,n])=>k+' '+n).join(', '));
console.log('trees',JSON.stringify(globalThis.__TREES));console.log('alive',E.state().ag.filter(a=>a.sp===0&&!a.dead).length);

{const pc=(n,d)=>d?Math.round(100*n/d)+'%':'-',mean=(L,f)=>L.length?(L.reduce((t,q)=>t+f(q),0)/L.length).toFixed(2):'-';
 const show=(n,L)=>{const acts={};for(const q of L)for(const k of q.acts){const w=k==='sleep'?'asleep':k<8?'walking':'act '+k;acts[w]=(acts[w]||0)+1;}const T=Object.values(acts).reduce((t,v)=>t+v,0);
  console.log(n,': asked',L.length,'| nearest then',mean(L,q=>q.d0),'km, already within 360 m',pc(L.filter(q=>q.d0<=.36).length,L.length),'| nearest was asleep',pc(L.filter(q=>q.near&&q.near.asleep).length,L.length),'| answered in 45 min',pc(L.filter(q=>q.ans!==undefined&&q.ans<=3).length,L.length),'| knew where a voice was',pc(L.filter(q=>q.knew).length,L.length),'| drawn to it',pc(L.filter(q=>q.toward).length,L.length),'| together in 30 min',pc(L.filter(q=>q.j!==undefined&&q.j<=2).length,L.length),'in 2 h',pc(L.filter(q=>q.j!==undefined&&q.j<=8).length,L.length),'| nearest after 2 h',mean(L,q=>q.d2h),'km, moved',mean(L,q=>q.moved),'km | next 2 h:',Object.entries(acts).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>k+' '+pc(v,T)).join(', '));};
 show('all',done);show('in the dark',done.filter(q=>q.dark));show('by day',done.filter(q=>!q.dark));show('by day, apart over 360 m',done.filter(q=>!q.dark&&q.d0>.36));show('by day, answered',done.filter(q=>!q.dark&&q.d0>.36&&q.ans!==undefined));
 const H=Array(24).fill(0);for(const q of done)H[q.h]++;console.log('asked by hour:',H.map((v,i)=>i+'h '+v).join(' '));
 const J=done.map(q=>+q.d0.toFixed(1)).sort((a,b)=>a-b);console.log('nearest when asking, km, tenths of the list:',[0,.1,.25,.5,.75,.9,1].map(f=>J[Math.min(J.length-1,Math.floor(f*J.length))]).join(' '));}
