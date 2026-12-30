// Who among the founders can conceive, and when: age, unweaned young, days still held back by nursing. And what that makes a year.
const G = process.env.GEN || require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
for (let s = 0; s < 4; s++) E.sim();
const A = E.state().ag.filter((a) => a.sp === 0), S = A[0].S, yr = (v) => (v / E.TY).toFixed(2);
console.log('pregnancy', yr(S.gest), 'y, pause after a birth', yr(S.cd), 'y, grown at', yr(S.mat), 'mates from', yr(S.smat), 'life', yr(S.life));
for (const a of A.filter((a) => a.sex).sort((p, q) => q.age - p.age)) console.log(a.name.padEnd(8), 'age', yr(a.age).padStart(6), '| pause left', yr(Math.max(0, a.cd || 0)), '| ready', !!a.rd, '| pregnant', !!a.preg, '| food', a.e.toFixed(0), '| kids', A.filter((k) => k.mom === a).map((k) => k.name + ' ' + yr(k.age)).join(', '));
console.log('males', A.filter((a) => !a.sex).map((a) => yr(a.age)).join(' '));
