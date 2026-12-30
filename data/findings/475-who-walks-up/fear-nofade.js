// Entry 475: an awake ape on the ground with a hunter 2-8 squares off: how strong is the 'hunter' sense, its fear, and how much of its time is it by water anyway? Small world, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true,'fear-fades':false}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const D=+process.argv[2]||20,B={};let w=0,n=0,cells=0,wc=0,fearAll=0;const wat=(x,y)=>{for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const X2=x+c,Y2=y+b;if(X2>=0&&X2<100&&Y2>=0&&Y2<120&&E.drinkable(Y2*100+X2))return 1}return 0};
for(let s=0;s<96*D;s++){E.sim();const A=E.state().ag,hu=A.filter(a=>a.sp===2&&!a.dead);if(s===0)for(let y=0;y<120;y++)for(let x=0;x<100;x++){cells++;wc+=wat(x,y)}
 const hr=((s%96)/96*24+12)%24,day=hr>=6&&hr<18;
 for(const a of A){if(a.sp!==0||a.dead||a.asleep||a.up||a.age<5*E.TY)continue;n++;w+=wat(a.x,a.y);fearAll+=a.fear||0;let d=99;for(const h of hu)d=Math.min(d,Math.max(Math.abs(h.x-a.x),Math.abs(h.y-a.y)));if(d>8)continue;const k=(day?'day   ':'night ')+(d<=1?'0-1':d<=3?'2-3':d<=5?'4-5':'6-8'),o=B[k]||(B[k]={n:0,saw:0,fear:0,fs:0});o.n++;const sw=a.sawH!==undefined&&s-a.sawH<=1;o.fear+=a.fear||0;if(sw){o.saw++;o.fs+=a.fear||0}}}
console.log('awake apes on the ground: share of time within a square of water',(w/n).toFixed(2),'| of all land',(wc/cells).toFixed(2),'| mean fear',(fearAll/n).toFixed(2));
for(const k of Object.keys(B).sort()){const o=B[k];console.log(k,'squares: n',o.n,'saw a hunter',(o.saw/o.n).toFixed(2),'| fear',(o.fear/o.n).toFixed(2),'| fear when seen',(o.fs/(o.saw||1)).toFixed(2))}
