// Entry 470 follow-up: how do the hunters get them? Every hunter try at an ape, seed 11, small world, today's fixes. Args: days.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
globalThis.__PK=[];const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
let apeSteps=0,night=0,up=0,upNight=0,asleep=0;for(let s=0;s<96*(+process.argv[2]||75);s++){E.sim();const h=((s%96)/96+.5)%1*24,n=h<6||h>=18;for(const a of E.state().ag)if(a.sp===0&&!a.dead){apeSteps++;if(n){night++;if(a.up)upNight++}if(a.up)up++}}
const P=globalThis.__PK,g=(f)=>{const o={};for(const p of P){const k=f(p);o[k]=o[k]||[0,0];o[k][0]++;if(/killed|death/.test(p.res))o[k][1]++}return Object.entries(o).sort((a,b)=>b[1][0]-a[1][0]).map(([k,v])=>k+': '+v[0]+' tries, '+v[1]+' killed').join(' | ')};
console.log('apes: share of time up a tree, day',((up-upNight)/(apeSteps-night)).toFixed(2),'night',(upNight/night).toFixed(2),'| ape-years',(apeSteps/35040).toFixed(2));
console.log('by hunter   ',g(p=>p.hunter));console.log('time        ',g(p=>p.localHour<6||p.localHour>=18?'night':'day'));console.log('where       ',g(p=>(p.up?'up a tree':'on the ground')+(p.asleep?', asleep':', awake')));
console.log('company     ',g(p=>p.awakeAdultsNear1?'awake adult within 250 m':p.adultsWithin3?'adult within 750 m':'alone'));console.log('age         ',g(p=>p.victimAge<4?'under 4':p.victimAge<14?'4-13':'14 and over'));console.log('pack        ',g(p=>p.pack?'with helpers':'single hunter'));
console.log('strength    ',g(p=>p.victimHp<50?'badly hurt already':'sound'));
