const h=(id,c)=>{let h=(Math.imul(id,2654435761)^Math.imul(c+1,2246822519))>>>0;h=Math.imul(h^(h>>>15),2246822507)>>>0;h=(h^(h>>>13))>>>0;return h/4294967296;};
const G=process.env.G,{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true,'hunt-record':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const F=E.state().ag.filter(a=>a.sp===0&&a.sex&&a.age>=a.S.smat),CY=36*96,was=new Set();E.sim();
for(const f of F)console.log(f.name,'id',f.id,'cycle day at start',(f.cyc/96).toFixed(1),'pause',(f.cd/96).toFixed(0),'cycles that can conceive:',[0,1,2,3,4,5,6,7,8,9].map(c=>h(f.id,c)<0.2?1:0).join(''));
for(let d=0;d<14;d++){for(let q=0;q<96;q++)E.sim();for(const f of F)if(f.preg&&!was.has(f)){was.add(f);console.log('day',d+1,f.name,'conceived; father',f.preg.dad&&f.preg.dad.name,'cycle day',((E.state().tick+f.cyc)%CY/96).toFixed(1));}}
