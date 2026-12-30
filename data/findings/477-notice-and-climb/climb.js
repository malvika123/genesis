// Entry 477: an awake ape on the ground by day where a climbable tree stands, a hunter within 3 squares: does it notice, and does it climb? Against the same with no hunter within 8 squares. Small world, hunters, seed 11.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const D=+process.argv[2]||30,T=0.3,B={},pend=[];const tree=()=>{const s=E.state();return s.tree||(E.tree&&E.tree())};let has=!!tree(),notice={};
for(let s=0;s<96*D;s++){E.sim();const A=E.state().ag,hu=A.filter(a=>a.sp===2&&!a.dead),tr=tree(),hr=((s%96)/96*24+12)%24;
 for(let i=pend.length-1;i>=0;i--){const p=pend[i],o=B[p.k];if(p.a.dead||p.a.gone){o.dead++;pend.splice(i,1);continue}if(p.a.up){o.up[s-p.s<=1?0:1]++;pend.splice(i,1);continue}if(s-p.s>=4)pend.splice(i,1)}
 if(hr<6||hr>=18)continue;
 for(const a of A){if(a.sp!==0||a.dead||a.asleep||a.up||a.age<5*E.TY)continue;let d=99,h=null;for(const q of hu){const e=Math.max(Math.abs(q.x-a.x),Math.abs(q.y-a.y));if(e<d){d=e;h=q}}
  const saw=a.sawH!==undefined&&s-a.sawH<=0;if(d<=3){const k=(h.asleep?'asleep':'awake')+' hunter at '+d,n=notice[k]||(notice[k]=[0,0]);n[0]++;if(saw)n[1]++}
  if(has&&!(tr[a.y*100+a.x]>=T))continue;const k=d<=1?(saw?'1 hunter within 250 m, seen':'2 hunter within 250 m, not seen'):d>8?'3 none within 2 km':null;if(!k||pend.some(p=>p.a===a))continue;const o=B[k]||(B[k]={n:0,up:[0,0],dead:0});o.n++;pend.push({a,s,k})}}
console.log(has?'only squares with climbable trees':'(tree map not exposed: every square counted)');
for(const k of Object.keys(notice).sort())console.log('noticed',k.padEnd(24),notice[k][0],(notice[k][1]/notice[k][0]).toFixed(2));
for(const k of Object.keys(B).sort()){const o=B[k];console.log(k.padEnd(34),'n',o.n,'| up the tree within 15 min',(o.up[0]/o.n).toFixed(2),'| within the hour',((o.up[0]+o.up[1])/o.n).toFixed(2),'| dead in the hour',o.dead)}
