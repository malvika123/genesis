// Entry 478 follow-up: how crowded with hunters is the waterside where the apes live? Hunters per km2 by distance to water, and how close hunters of one kind live to each other. Small world, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const D=30,K={},Z=['within 250 m of water','250 m-2 km','over 2 km'],ar=[0,0,0],ct=[0,0,0],lp=[0,0,0];let m=0;
for(let s=0;s<96*D;s++){E.sim();if(s<96*5||s%16)continue;m++;const d=new Uint8Array(12000).fill(99);for(let i=0;i<12000;i++)if(E.drinkable(i)){const x=i%100,y=(i/100)|0;for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++){const X2=x+c,Y2=y+b;if(X2<0||X2>99||Y2<0||Y2>119)continue;const q=Math.max(Math.abs(b),Math.abs(c)),k=Y2*100+X2;if(q<d[k])d[k]=q}}
 const z=v=>v<=1?0:v<=8?1:2;for(let i=0;i<12000;i++)ar[z(d[i])]+=.0625;const H=E.state().ag.filter(a=>a.sp===2&&!a.dead&&a.age>=a.S.mat);for(const h of H){const q=z(d[h.y*100+h.x]);ct[q]++;if(h.S.n==='Leopard')lp[q]++;const o=K[h.S.n]||(K[h.S.n]=[0,0,0]);o[0]++;let nn=0;for(const g of H)if(g!==h&&g.S.n===h.S.n&&Math.hypot(g.x-h.x,g.y-h.y)<=4)nn++;o[1]+=nn;if(nn)o[2]++}}
Z.forEach((n,i)=>console.log(n.padEnd(24),'land',(ar[i]/m).toFixed(0),'km2 | hunters per 100 km2',(100*ct[i]/ar[i]).toFixed(0),'| leopards per 100 km2',(100*lp[i]/ar[i]).toFixed(1)));
for(const k in K)console.log(k.padEnd(12),'others of its kind within 1 km, on average',(K[k][1]/K[k][0]).toFixed(2),'| share of time with at least one',(K[k][2]/K[k][0]).toFixed(2));
