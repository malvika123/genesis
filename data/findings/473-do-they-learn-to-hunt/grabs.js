// Do hungry apes grab at small animals more, and does catching one teach them? (The owner: "so they eating the small animals?") Small world, no hunters, seed 11. Args: days.
const G=require('path').resolve(__dirname,'../../..'),{createEngine}=require(G+'/tools/engine'),X=require(G+'/tools/experiment-core'),R=require(G+'/tools/real-world');
const E=createEngine({valley:{W:100,H:120,lat:-0.122},yearDays:365});E.setSeed(11);
E.reset({...X.fromArgs({...R.RUN_WORLD,'dens-mul':0,'no-big-attacks':true}).cfg,valley:true,openValley:true,people:25,spinupDays:0});
const D=+process.argv[2]||100,M=[],caught=new Map(),tried=new Map();const st=()=>E.smallGame().SMALLSTAT;
globalThis.__SMT=[];
// A meeting and the grab at it fall in the same step; a grab clears the meeting, so: grabs come from the recorder, meetings let pass are those still standing after the step.
const rec=(a,s,o)=>M.push({e:a.e,age:a.age/E.TY,c:caught.get(a)||0,t:tried.get(a)||0,day:s/96,name:a.name,...o});
for(let s=0;s<96*D;s++){globalThis.__SMT.length=0;E.sim();
 for(const a of E.state().ag)if(a.sp===0&&!a.dead&&a.smet>=0)rec(a,s,{});
 for(const q of globalThis.__SMT){rec(q.a,s,{try:1,hit:q.hit});tried.set(q.a,(tried.get(q.a)||0)+1);if(q.hit)caught.set(q.a,(caught.get(q.a)||0)+1)}}
const g=(t,f)=>{const o={};for(const r of M){const k=f(r);o[k]=o[k]||[0,0,0];o[k][0]++;o[k][1]+=r.try||0;o[k][2]+=r.hit||0}console.log(t);for(const k of Object.keys(o).sort())console.log('   ',k.padEnd(26),'met',o[k][0],'grabbed',o[k][1],'('+(100*o[k][1]/o[k][0]).toFixed(1)+'%) caught',o[k][2])};
const S=st();console.log('check, the books: met',S.met,'tried',S.tried,'caught',S.caught,'| here: met',M.length,'tried',M.filter(r=>r.try).length,'caught',M.filter(r=>r.hit).length);
g('energy',r=>r.e<25?'a under 25 (starving)':r.e<50?'b 25-50':r.e<75?'c 50-75':'d over 75');
g('grown (14 and over), by catches so far',r=>r.age<14?'young':r.c===0?'a none':r.c===1?'b one':'c two or more');g('has missed before, never caught',r=>r.c?'has caught':r.t===0?'a never tried':'b tried and missed');g('by month',r=>'day '+String(30*((r.day/30)|0)).padStart(3));
const by={};for(const r of M){const q=by[r.name]||(by[r.name]=[0,0,0]);q[0]++;q[1]+=r.try||0;q[2]+=r.hit||0}console.log('each ape met/grabbed/caught:',Object.entries(by).map(([k,v])=>k+' '+v.join('/')).join(', '));
// The same apes before and after their own first catch (the catching grab itself left out), to set boldness apart from learning.
{const W={};for(const r of M)(W[r.name+(r.age<14?'*':'')]||(W[r.name+(r.age<14?'*':'')]=[])).push(r);let b=[0,0],f=[0,0],up=0,down=0,same=0;const mid=D/2,n1=[0,0],n2=[0,0];
for(const k in W){const L=W[k],i=L.findIndex(r=>r.hit);if(i<0){for(const r of L){const q=r.day<mid?n1:n2;q[0]++;q[1]+=r.try||0}continue}
 const B=L.slice(0,i),A=L.slice(i+1),R=z=>z.length?z.filter(r=>r.try).length/z.length:null;b[0]+=B.length;b[1]+=B.filter(r=>r.try).length;f[0]+=A.length;f[1]+=A.filter(r=>r.try).length;if(B.length>19&&A.length>19)R(A)>R(B)?up++:R(A)<R(B)?down++:same++}
console.log('same apes, before their first catch: met',b[0],'grabbed',b[1],(100*b[1]/b[0]).toFixed(1)+'% | after: met',f[0],'grabbed',f[1],(100*f[1]/f[0]).toFixed(1)+'% | apes grabbing more after',up,'less',down,'same',same);
console.log('apes that never caught: first half',n1.join('/'),(100*n1[1]/n1[0]).toFixed(1)+'% second half',n2.join('/'),(100*n2[1]/n2[0]).toFixed(1)+'%');}
