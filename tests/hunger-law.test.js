// --hunger-law (27 Dec 2026, entry 403): a hominin's stomach damps hunger only once well filled, and less so when the store is low.
// The old rule, written for hunters (A30), halved hunger at a half-full stomach whatever the store, and apes starved among fruit.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

function felt(on, laws) {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, ...(laws ? { laws } : {}) });
  E.setSeed(1);
  globalThis.__USED = {};
  E.reset({ ...X.fromArgs({ ...R.ON, 'hunger-law': on, 'empty-belly': false /* the brake alone; the empty stomach's own hunger has its test in empty-belly.test.js */ }).cfg, valley: true, openValley: true, people: 3, spinupDays: 0 });
  const a = E.state().ag.find((b) => b.sp === 0), cap = 0.05 * E.body(a).kg;
  return (store, fill) => { a.e = store; a.gk = fill * cap; return E.feltHunger(a); };
}

test('the laws carry sources and ranges', () => {
  const { readLaws } = require('../tools/engine'), L = readLaws().hunger;
  assert.ok(/Geliebter 1988/.test(L.fullFrom.src) && L.fullFrom.lo === 0.2 && L.fullFrom.hi === 0.5);
  assert.ok(/ASSUMPTION/.test(L.deprivedDamp.src) && /Kentish et al\. 2012/.test(L.deprivedDamp.src) && L.deprivedDamp.lo === 0 && L.deprivedDamp.hi === 1);
});

test('off: the old rule, hunger times stomach emptiness', () => {
  const f = felt(false);
  assert.ok(Math.abs(f(44, 0.5) - 0.28) < 0.01);
  assert.ok(f(5, 1) < 0.001);
  assert.ok(!globalThis.__USED.hungerLaw, 'the switch is off, so its code must not run');
});

test('on: a stomach below fullFrom does not damp hunger; well fed stays not hungry', () => {
  const f = felt(true);
  assert.ok(Math.abs(f(44, 0) - 0.56) < 0.01 && Math.abs(f(44, 0.3) - 0.56) < 0.01);
  assert.ok(f(44, 0.5) > 0.4, 'a run-down ape with a half-full stomach still feels hungry: ' + f(44, 0.5));
  assert.ok(f(90, 0.5) < 0.12, 'a well-fed ape is not hungry whatever its stomach');
  assert.ok(f(44, 1) < f(44, 0.75) && f(44, 0.75) < f(44, 0.5), 'more in the stomach, less hunger');
  assert.ok(globalThis.__USED.hungerLaw > 0);
});

test('both ends of deprivedDamp: 0 lets a full stomach silence hunger; 1 leaves a starving body hungry when full', () => {
  const lo = felt(true, { 'hunger.deprivedDamp': 0 }), hi = felt(true, { 'hunger.deprivedDamp': 1 });
  assert.ok(lo(5, 1) < 0.001);
  assert.ok(hi(5, 1) > 0.85, 'starving with a full stomach still feels starving at the top end: ' + hi(5, 1));
  assert.ok(hi(90, 1) < 0.02, 'but a well-fed full stomach is not hungry at either end');
});

test('both ends of fullFrom: the stomach starts to damp at 20% or at 50% full', () => {
  const lo = felt(true, { 'hunger.fullFrom': 0.2 }), hi = felt(true, { 'hunger.fullFrom': 0.5 });
  assert.ok(lo(44, 0.4) < 0.56 - 0.05, 'at 0.2 a 40%-full stomach already damps');
  assert.ok(Math.abs(hi(44, 0.4) - 0.56) < 0.01, 'at 0.5 a 40%-full stomach does not');
});
