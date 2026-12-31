// entry 514: termites live in mounds that stand on the ground, come up with the rains, and are reached with something long, or by hand when the winged ones fly
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const make = (o) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, ...o }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
const E = make({}), T = E.termites(), a = E.state().ag.find((q) => q.sp === 0 && q.age > 15 * E.TY);
test('as many mounds as the land has', () => { let n = 0, k = 0; for (let i = 0; i < T.MOUND.length; i++) if (T.TERMCAP[i] > 0 || T.MOUND[i] === 0) { n++; k += T.MOUND[i]; } const perKm2 = k / (n * 0.0625); console.log('   mounds a km2 over all squares', perKm2.toFixed(0)); assert.ok(perKm2 > 25 && perKm2 < 50); });
test('they come up as the rains add up, and go when the winged ones have flown', () => { assert.ok(T.termUp(0) <= 0.1 && T.termUp(100) === 0.5 && T.termUp(200) === 1 && T.termUp(300) === 0.5 && T.termUp(500) <= 0.1); });
test('a bare hand gets nothing from a shut mound, a stick does, and the winged ones come to any hand', () => {
  const T = E.termites(), i = E.idx(a.x, a.y); T.TERM[i] = 80; T.RAINT[i] = 5000; T.SEASMM[i] = 100; a.hand = 0; assert.ok(!T.termReach(a, i)); a.hand = 2; assert.ok(T.termReach(a, i)); a.hand = 0; T.RAINT[i] = 3; assert.ok(T.termReach(a, i)); T.SEASMM[i] = 10; assert.ok(!T.termReach(a, i)); });
test('grams eaten are grams gone', () => {
  globalThis.__LED = 1; const L = E.state().ag.filter((q) => q.sp === 0); let kcal = 0, gone = 0; // nothing else to eat, winged ones everywhere
  for (let s = 0; s < 96; s++) { const T = E.termites(), st = E.state(), F = E.forest(); F.fruit.fill(0); st.ROOT.fill(0); if (F.YL) F.YL.fill(0); T.SEASMM.fill(200); T.RAINT.fill(3); for (let i = 0; i < T.TERM.length; i++) T.TERM[i] = T.TERMCAP[i] = 50;
    const b = L.map((q) => (q._kc && q._kc.insect) || 0); E.sim(); const A = E.termites(); for (let i = 0; i < A.TERM.length; i++) { const top = A.TERMCAP[i] * A.termUp(A.SEASMM[i]); if (top - A.TERM[i] > 0.6) gone += top - A.TERM[i]; } L.forEach((q, n) => { kcal += (((q._kc && q._kc.insect) || 0) - b[n]) * E.kcalOfStore(q); }); }
  globalThis.__LED = undefined; console.log('   termites eaten', Math.round(gone), 'g,', Math.round(kcal), 'kcal'); assert.ok(gone > 20, 'nobody ate'); assert.ok(gone * 1.5 + 5 >= kcal && gone * 1.5 < kcal * 1.3, 'food from nowhere, or gone to nowhere');
});
test('off: the old world', () => { const F = make({ 'termite-mounds': false }); assert.ok(F.termites().MOUND.every((m) => m === 0)); });
