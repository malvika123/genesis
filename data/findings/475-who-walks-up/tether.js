// Entry 475: what keeps the apes beside water? Share of awake ground time within 1 / 4 / 8 squares of water, by day, no hunters, small world, seed 11; and where the food is. Args: days, then switches to turn off.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const D=+process.argv[2]||12,off=process.argv.slice(3),E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true,...Object.fromEntries(off.map(k=>[k,false]))}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const near=(r)=>{const w=[];for(let i=0;i<12000;i++)if(E.drinkable(i))w.push(i);const d=new Uint8Array(12000).fill(99);for(const i of w){const x=i%100,y=(i/100)|0;for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++){const X2=x+c,Y2=y+b;if(X2<0||X2>99||Y2<0||Y2>119)continue;const q=Math.max(Math.abs(b),Math.abs(c)),k=Y2*100+X2;if(q<d[k])d[k]=q}}return d};
// the map slides with the band, so the water map is taken afresh each hour (the first version used day 0's: wrong)
let L=near(),land=[0,0,0],n=0,c=[0,0,0],e=0,wa=0,ln=0,act={};const f=[0,0],m=[0,0];
for(let s=0;s<96*D;s++){E.sim();if(s%4)continue;L=near();const st=E.state(),fr=st.fruit;ln++;for(let i=0;i<12000;i++){land[0]+=L[i]<=1;land[1]+=L[i]<=4;land[2]+=L[i]<=8;if(fr&&s%96===0){const k=L[i]<=1?0:1;f[k]+=fr[i];m[k]++}}
 for(const a of st.ag){if(a.sp!==0||a.dead||a.age<5*E.TY||a.asleep||a.up)continue;n++;const d=L[a.y*100+a.x];c[0]+=d<=1;c[1]+=d<=4;c[2]+=d<=8;e+=a.e;wa+=a.w}}
console.log((off.join('+')||'all rules').padEnd(30),'within 1/4/8 squares of water:',c.map(v=>(v/n).toFixed(2)).join(' '),'(land',land.map(v=>(v/ln/12000).toFixed(2)).join(' ')+') | energy',(e/n).toFixed(0),'water',(wa/n).toFixed(0),'| fruit a square: beside water',m[0]?(f[0]/m[0]).toFixed(2):'?','elsewhere',m[1]?(f[1]/m[1]).toFixed(2):'?');
