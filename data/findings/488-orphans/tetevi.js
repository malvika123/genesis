// Entry 488: entry 486's year replayed to day 293; Tetevi (2.2) hour by hour from day 285, before and after her mother Sorami was killed (day 289): water, food, act, the way to water, who was near.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
globalThis.__PK = [];
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'thirst-journey': true, 'clean-miss': true, 'sight-frightens': true, 'life-first': true, 'own-square': true, 'hunter-heat': true, 'thirst-draws': true, 'see-herds': true, 'rest-own-kind': true, 'herds-spread': true, 'come-down': true, 'birth-biology': true, 'founder-mix': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const by = (n) => E.state().ag.find((a) => a.name === n && a.sp === 0), T = by('Tetevi'), M = by('Sorami');
const NM = ['stay', 'eat', 'drink', 'sleep', 'mate', 'attack', 'give', 'take', 'drop', 'strike', 'climb'], nm = (k) => (k < 8 ? 'walk' : NM[k - 8]);
const waterKm = (a) => { for (let r = 0; r < 60; r++) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.max(Math.abs(x), Math.abs(y)) !== r) continue; const X2 = a.x + x, Y2 = a.y + y; if (X2 >= 0 && X2 < 100 && Y2 >= 0 && Y2 < 120 && E.drinkable(Y2 * 100 + X2)) return r / 4; } return 99; };
console.log('begins: Tetevi', (T.age / E.TY).toFixed(2), 'mother', T.mom && T.mom.name, 'weaned at', ((T.S.mat * T.S.wn) / E.TY).toFixed(1));
for (let s = 0; s < 96 * 293; s++) {
  E.sim();
  if (s < 96 * 285 || s % 4 || T.gone) continue;
  const near = E.state().ag.filter((b) => b !== T && b.sp === 0 && !b.dead).map((b) => [b.name + ' ' + (b.age / E.TY).toFixed(0) + (b.sex ? 'F' : 'M'), Math.max(Math.abs(b.x - T.x), Math.abs(b.y - T.y)) / 4]).filter((q) => q[1] <= 1.5).sort((p, q) => p[1] - q[1]);
  console.log('day', (s / 96).toFixed(2), T.dead ? 'DEAD ' + T.cause : T.asleep ? 'asleep' : nm(T.act), 'water', Math.round(T.w), 'food', Math.round(T.e), 'fear', (T.fear || 0).toFixed(2), 'up', T.up ? 1 : 0, 'at', T.x + ',' + T.y, '| mother', M.dead || M.gone ? 'dead' : Math.max(Math.abs(M.x - T.x), Math.abs(M.y - T.y)) / 4 + ' km', '| to water', waterKm(T), 'km, knows water', T.mw ? (Math.hypot(T.mw.x - T.x, T.mw.y - T.y) / 4).toFixed(1) + ' km' : 'no', '| near', near.map((q) => q[0] + ' ' + q[1]).join(', '));
  if (T.dead) break;
}
