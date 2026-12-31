// --leaf-litter (entry 450): leaves a canopy sheds land on the ground under it and lie there until they rot; the leaf books balance.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(on, days) {
  globalThis.__USED = {}; globalThis.__LIT = {}; globalThis.__PL = {};
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'leaf-litter': on }).cfg, valley: true, openValley: true, people: 4, spinupDays: 0 });
  for (let s = 0; s < days * E.DAY; s++) E.sim();
  return E;
}
test('on: shed leaves lie on the ground, only under trees, and what fell = what lies + what rotted', () => {
  const E = world(true, 6);
  const L = E.wx().LITTER, T = E.forest().tree;
  let lying = 0, bare = 0;
  for (let i = 0; i < L.length; i++) { lying += L[i]; if (L[i] > 0 && T[i] <= 0.05) bare++; }
  const moved = (globalThis.__PL.leaf || {}).beyondTheWindow || 0, shed = globalThis.__LIT.shed || 0, rotted = -((globalThis.__PL.leaf || {}).rotted || 0);
  assert.ok(globalThis.__USED.leafLitter && shed > 0, 'leaves were shed: ' + shed);
  assert.equal(bare, 0, 'no litter where there are no trees');
  assert.ok(Math.abs(shed + moved - rotted - lying) <= 1e-3 * shed + 1e-6, 'books: shed ' + shed + ' rotted ' + rotted + ' lying ' + lying);
});
test('off: no litter and the rule is not consulted', () => {
  const E = world(false, 2);
  assert.ok(!globalThis.__USED.leafLitter && !globalThis.__USED['leafLitter:weighed'], 'unused');
  assert.equal(E.wx().LITTER.reduce((a, b) => a + b, 0), 0);
});
test('a handful of fallen leaves picked up takes its own weight off the ground and is booked', () => {
  const E = world(true, 0), H = E.hands();
  const a = E.state().ag.find((x) => x.sp === 0 && !x.dead), i = E.idx(a.x, a.y), L = E.wx().LITTER;
  for (const t of H.graspableHere(i)) if (t.store) t.store[i] = 0; // only the leaves are left to take
  L[i] = 0.1; // 100 g a m2: 6.25 tonnes over the square
  const before = L[i];
  globalThis.__PL = {};
  a.hand = 0; a.asleep = false;
  H.pickUp(a);
  assert.equal(a.heldLoad && a.heldLoad.sub, 'leaf', 'it took leaves');
  const tookKg = (before - L[i]) * 250 * 250;
  assert.ok(tookKg > 0 && tookKg < 5, 'a handful weighs grams to a kilo; it took ' + tookKg.toFixed(1) + ' kg (the old fixed share was 625 kg)');
  const booked = -(((globalThis.__PL.leaf || {})['carried off']) || 0);
  assert.ok(Math.abs(booked - (before - L[i])) <= 0.02 * booked, 'booked as carried off: ' + booked + ' against ' + (before - L[i]) + ' (the store keeps 32-bit numbers)');
});
test('when the valley window moves, fallen leaves move with the land and the change is booked', () => {
  const E = world(true, 0), L = () => E.wx().LITTER;
  const N = L().length, W = E.W || 200;
  for (let i = 0; i < N; i++) L()[i] = (i % 7) * 0.001; // a pattern to follow
  globalThis.__PL = {};
  const sum = () => L().reduce((a, b) => a + b, 0), before = sum(), mark = L()[E.idx(50, 60)];
  E.shiftWindow(5, 0);
  assert.ok(Math.abs(L()[E.idx(45, 60)] - mark) < 1e-9, 'the leaves at a place are still at that place after the move');
  const booked = ((globalThis.__PL.leaf || {}).beyondTheWindow) || 0;
  assert.ok(Math.abs(sum() - before - booked) < 1e-3, 'the change is booked: ' + (sum() - before) + ' against ' + booked);
});
