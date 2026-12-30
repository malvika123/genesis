// Entry 486: entry 484's world to day 75, following Kana (nursing Oea), who starved on day 72, beside the other grown females: hours by act, meals, energy, food underfoot.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
globalThis.__PK = [];
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const F = E.state().ag.filter((a) => a.sp === 0 && a.sex && a.age >= a.S.smat), N = (k) => (k < 8 ? 'walk' : ['stay', 'eat', 'drink', 'sleep', 'mate', 'attack', 'give', 'take', 'drop', 'strike', 'climb'][k - 8]);
let W = new Map(F.map((a) => [a, { act: {}, meals: 0, got: 0, hungrySteps: 0, hungryEat: 0, up: 0, n: 0 }]));
for (let s = 0; s < 96 * 75; s++) {
  const e0 = new Map(F.map((a) => [a, a.e])); E.sim();
  for (const a of F) { if (a.dead) continue; const o = W.get(a), k = a.asleep ? 'sleep' : N(a.act); o.n++; o.act[k] = (o.act[k] || 0) + 1; o.up += a.up ? 1 : 0; if (e0.get(a) < 30) { o.hungrySteps++; if (k === 'eat') o.hungryEat++; } if (k === 'eat' && a.e > e0.get(a)) { o.meals++; o.got += a.e - e0.get(a); } }
  if (s % 960 === 959) { console.log('to day ' + (s + 1) / 96); for (const a of F) { const o = W.get(a); if (!o.n) continue; console.log('  ' + a.name.padEnd(8), 'energy', Math.round(a.e), a.dead ? 'DEAD' : '', '| hours a day', Object.entries(o.act).sort((p, q) => q[1] - p[1]).map(([k, v]) => k + ' ' + ((24 * v) / o.n).toFixed(1)).join(', '), '| meals a day', ((96 * o.meals) / o.n).toFixed(1), 'energy eaten a day', ((96 * o.got) / o.n).toFixed(0), '| up', (o.up / o.n).toFixed(2), '| hungry steps', o.hungrySteps, 'of them eating', o.hungryEat); W.set(a, { act: {}, meals: 0, got: 0, hungrySteps: 0, hungryEat: 0, up: 0, n: 0 }); } }
}
