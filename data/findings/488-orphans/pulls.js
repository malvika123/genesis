// Entry 488, second replay: every push she felt (inborn RF, and the brain's own part = total minus inborn) from day 289.6.
// Entry 488: entry 486's year replayed to day 293; Tetevi (2.2) hour by hour from day 285, before and after her mother Sorami was killed (day 289): water, food, act, the way to water, who was near.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
globalThis.__PK = [];
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'thirst-journey': true, 'clean-miss': true, 'sight-frightens': true, 'life-first': true, 'own-square': true, 'hunter-heat': true, 'thirst-draws': true, 'see-herds': true, 'rest-own-kind': true, 'herds-spread': true, 'come-down': true, 'birth-biology': true, 'founder-mix': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const by = (n) => E.state().ag.find((a) => a.name === n && a.sp === 0), T = by('Tetevi'), M = by('Sorami');
const NM = ['stay', 'eat', 'drink', 'sleep', 'mate', 'attack', 'give', 'take', 'drop', 'strike', 'climb'], nm = (k) => (k < 8 ? 'walk' : NM[k - 8]);
const waterKm = (a) => { for (let r = 0; r < 60; r++) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.max(Math.abs(x), Math.abs(y)) !== r) continue; const X2 = a.x + x, Y2 = a.y + y; if (X2 >= 0 && X2 < 100 && Y2 >= 0 && Y2 < 120 && E.drinkable(Y2 * 100 + X2)) return r / 4; } return 99; };
console.log('begins: Tetevi', (T.age / E.TY).toFixed(2), 'mother', T.mom && T.mom.name, 'weaned at', ((T.S.mat * T.S.wn) / E.TY).toFixed(1));
const D8 = Array.from({ length: 8 }, (_, k) => 'd' + k), f2 = (v) => +(+v).toFixed(1);
for (let s = 0; s < 96 * 291; s++) {
  if (s === Math.round(96 * 289.55)) globalThis.__RFDBG = true;
  E.sim();
  if (s < 96 * 289.6 || T.dead) continue;
  if (s > 96 * 290.4 && s % 8) continue;
  const rf = Array.from(T.rfd || []), z = Array.from(T.z || []);
  const near = E.state().ag.filter((b) => b !== T && !b.dead && b.sp !== 3 && !b.herd).map((b) => [b.S.n + (b.name ? ' ' + b.name : ''), Math.max(Math.abs(b.x - T.x), Math.abs(b.y - T.y)) / 4]).filter((q) => q[1] <= 2).sort((p, q) => p[1] - q[1]).slice(0, 5);
  console.log('day', (s / 96).toFixed(2), 'at', T.x + ',' + T.y, 'act', T.act, 'fear', f2(T.fear), 'w', Math.round(T.w), '\n  inborn walk', rf.slice(0, 8).map(f2).join(' '), '| others', rf.slice(8).map(f2).join(' '), '\n  total walk', z.slice(0, 8).map(f2).join(' '), '| others', z.slice(8).map(f2).join(' '), '\n  near', near.map((q) => q[0] + ' ' + q[1]).join(', '), '| danger places', JSON.stringify((T.td || []).map((o) => [f2(o.x), f2(o.y), f2(o.s)])), '| food places', JSON.stringify((T.tr || []).map((o) => [f2(o.x), f2(o.y), f2(o.s)])));
  if (s % 48 === 0) console.log('  fields', JSON.stringify(Object.fromEntries(Object.entries(T).filter(([k, v]) => typeof v === 'number' || typeof v === 'boolean' || typeof v === 'string').map(([k, v]) => [k, typeof v === 'number' ? f2(v) : v]))).slice(0, 2600));
}
