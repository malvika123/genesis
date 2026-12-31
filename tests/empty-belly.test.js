// entry 512: an empty stomach is felt as hunger even in a body that lacks nothing, and a full one still ends the meal
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const make = (o) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, ...o }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
const E = make({}), a = E.state().ag.find((q) => q.sp === 0 && q.age > 15 * E.TY), cap = E.soc().homGutShare * E.body(a).kg, felt = (e, fill) => { a.e = e; a.gk = fill * cap; return E.feltHunger(a); };
test('a fat ape with an empty stomach is hungry; with a full one it is not', () => { assert.ok(Math.abs(felt(100, 0) - 0.58) < 1e-9); assert.strictEqual(felt(100, 1), 0); assert.ok(felt(80, 1) < 0.15); });
test('the emptier, the hungrier; the thinner, the hungrier; never past 1', () => { assert.ok(felt(80, 0) > felt(80, 0.15) && felt(80, 0.15) > felt(80, 0.3)); assert.ok(felt(20, 0) > felt(80, 0)); assert.ok(felt(0, 0) <= 1); });
test('without the switch hunger is the store alone', () => { const F = make({ 'empty-belly': false }), b = F.state().ag.find((q) => q.sp === 0 && q.age > 15 * F.TY); b.e = 80; b.gk = 0; assert.ok(Math.abs(F.feltHunger(b) - 0.2) < 1e-9); });
test('a well-fed band eats on its first two days', () => { const L = E.state().ag.filter((q) => q.sp === 0 && q.age > 5 * E.TY), kc = (q) => Object.values(q._kc || {}).reduce((t, v) => t + v, 0) * E.kcalOfStore(q); globalThis.__LED = 1; a.e = 80; a.gk = 0; for (let s = 0; s < 192; s++) E.sim(); globalThis.__LED = undefined; const m = L.reduce((t, q) => t + kc(q), 0) / L.length / 2; console.log('   kcal a day', Math.round(m)); assert.ok(m > 500); });
test('milk fills a baby: at the breast it is not hungry, and hours after it is', () => { // entry 513
  const F = make({}), b = F.state().ag.find((q) => q.sp === 0 && q.age < 0.5 * F.TY); let n = 0;
  for (let s = 0; s < 96; s++) { F.sim(); assert.ok(Number.isFinite(b.e) && Number.isFinite(b.w), 'a baby whose store is not a number'); if (b.mom && b.mom.x === b.x && b.mom.y === b.y) { n++; b.e = 90; b.gk = 0; assert.ok(F.feltHunger(b) < 0.25, 'hungry at the breast: ' + F.feltHunger(b)); } }
  assert.ok(n > 48); b.e = 90; b.gk = 0; b.milkT = F.state().tick - 24; assert.ok(F.feltHunger(b) > 0.5);
});
