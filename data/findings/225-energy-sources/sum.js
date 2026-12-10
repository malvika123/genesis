const fs=require('fs');const pre=process.argv[2];const T={};let n=0;
for(let s=1;s<=4;s++){let l;try{l=fs.readFileSync(pre+'_'+s+'.out','utf8').trim().split('\n').pop();const j=JSON.parse(l);n++;for(const[c,o]of Object.entries(j.byClass)){const t=T[c]||(T[c]={people:0,hunger:0,predator:0,alive:0});for(const k in t)t[k]+=o[k];}}catch(e){}}
let H=0,P=0,A=0;console.log(pre,'worlds',n);for(const[c,o]of Object.entries(T)){console.log(' ',c,JSON.stringify(o));H+=o.hunger;P+=o.predator;A+=o.alive}console.log('  hunger',H,'pred',P,'alive',A);
