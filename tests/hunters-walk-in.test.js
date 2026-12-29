// --hunters-walk-in (entry 457; the owner, 30 Dec 2026: "I don't want the animals to just appear"). No hunter may turn up anywhere but at the
// land's edge, or on land the moving window has just uncovered; one that walks over the edge is gone; a dead one is not replaced by a count.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const W = 200, H = 240, IN = 12;
function world(on, extra = {}) {
  const E = createEngine({ valley: { W, H, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0, huntersWalkIn: on, ...extra });
  return E;
}
const hunters = (E) => E.state().ag.filter((a) => a.sp === 2 && !a.dead);
const fromEdge = (a) => Math.min(a.x - IN, W - 1 - IN - a.x, a.y - IN, H - 1 - IN - a.y);

test('the land has its hunters from the first moment, and later ones come in only over its edge', () => {
  const E = world(true, { densMul: 0.3 }), known = new Set(hunters(E)); // a third of the density keeps the test short
  assert.ok(known.size > 60, 'hunters across the land at the start: ' + known.size);
  let came = 0;
  for (let s = 0; s < 100; s++) {
    E.sim();
    for (const a of hunters(E)) if (!known.has(a)) { known.add(a); came++; assert.ok(fromEdge(a) <= 1, 'one appeared ' + fromEdge(a) + ' squares inside the edge'); }
  }
  assert.ok(came > 0, 'some walked in');
  assert.ok(hunters(E).every((a) => a.crossed || fromEdge(a) >= 0), 'none is kept beyond the edge');
});

test('hunters that die are not made good: kill nine in ten and the land stays short of them', () => {
  const E = world(true, { densMul: 0.3 }), h = hunters(E), n0 = h.length;
  h.forEach((a, i) => { if (i % 10) { a.dead = true; a.cause = 'test'; } });
  for (let s = 0; s < 100; s++) E.sim();
  assert.ok(hunters(E).length < n0 * 0.6, hunters(E).length + ' of ' + n0 + ' a day later');
});

test('off, the old rule still puts newcomers down inside the land (the fault this guards against)', () => {
  const E = world(false), known = new Set(hunters(E));
  let inside = 0;
  for (let s = 0; s < 100; s++) { E.sim(); for (const a of hunters(E)) if (!known.has(a)) { known.add(a); if (fromEdge(a) > 1) inside++; } }
  assert.ok(inside > 0, 'none appeared inside');
});
