// the real function's hash, over many females and cycles; and how often a real start of the band has k conceptive cycles early
const h=(id,c)=>{let h=(Math.imul(id,2654435761)^Math.imul(c+1,2246822519))>>>0;h=Math.imul(h^(h>>>15),2246822507)>>>0;h=(h^(h>>>13))>>>0;return h/4294967296;};
let n=0,k=0;for(let i=1;i<4000;i++)for(let c=0;c<40;c++){n++;if(h(i,c)<0.2)k++;}console.log('share of cycles that can conceive',(k/n).toFixed(3));
const by=[];for(let c=0;c<6;c++){let q=0;for(let i=1;i<4000;i++)if(h(i,c)<0.2)q++;by.push((q/3999).toFixed(3));}console.log('by cycle number',by.join(' '));
const G=process.env.G||'/Users/malvikasen/genesis-wt/small-game',{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});let free=0,nurse=0,inf=0,N=0,early=0;const CY=36*96;
for(let s=1;s<=150;s++){E.setSeed(s);E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true,'founders-expecting':false}).cfg,valley:true,openValley:true,people:25,spinupDays:0});const on=E.state().ag.filter(a=>a.sp===0),S=on[0].S;N++;inf+=on.filter(a=>a.age<4*E.TY).length;for(const f of on){if(!f.sex||f.age<S.smat)continue;if(f.cd>0)nurse++;else free++;}}
console.log('per band: grown females',((free+nurse)/N).toFixed(1),'nursing',(nurse/N).toFixed(1),'free',(free/N).toFixed(1),'children under 4',(inf/N).toFixed(1));
console.log('steady state: nursing',(4/(4+.62+.493)).toFixed(2),'of females');
