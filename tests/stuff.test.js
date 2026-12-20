// What there is, and what it is made of (entry 317; the owner: the laws act on properties, not per entity). The point of this registry is
// that a process never names a thing: it sweeps whatever the world holds and acts on its properties. So the tests here are about the
// SHAPE of the world, not about fruit or wood: everything registered must declare a real substance, and anything that states how long it
// takes to break down must actually break down when it lies on the ground - without any process naming it.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function world(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true, 'fallen-fruit': true, termites: true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  globalThis.__PL = {}; // the books must be open, or nothing is recorded
  E.setSeed(7); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < days * 96; t++) E.sim();
  return E;
}
test('everything the world holds declares what it is made of', () => {
  const E = world({}, 1), things = E.stuff();
  assert.ok(things.length >= 8, 'only ' + things.length + ' kinds of stuff are registered');
  for (const t of things) {
    assert.ok(t.sub && t.sub.name, t.name + ' has no substance');
    assert.ok(typeof t.onGround === 'boolean', t.name + ' does not say whether it lies on the ground');
  }
});
test('what lies on the ground and can break down, does - with no process naming it', () => {
  const E = world({ 'one-decay': true }, 20), things = E.stuff();
  const ground = things.filter((t) => t.onGround && t.sub.decayDaysAt20);
  assert.ok(ground.length >= 3, 'fewer than three kinds of stuff on the ground can rot');
  const books = (E.plantBooks() || {});
  const rotted = Object.values(books).filter((b) => b && b.rotted < 0).length;
  assert.ok(rotted > 0, 'nothing was recorded as rotting in 20 days: ' + JSON.stringify(Object.keys(books)));
});
