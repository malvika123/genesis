// The plant books must balance (entry 314; the owner, 20 Dec 2026: "nothing just vanishes in this world, nothing ever gets created,
// nothing can be destroyed"). Water, energy and body matter were already kept to account; the plants were not - fruit ripened out of
// nothing and decayed into nothing. Fruit cannot all stay inside the valley, because fruit eaten by birds and insects really does leave
// a world with no birds in it, but nothing may leave WITHOUT A NAME. So every gram is recorded against where it came from or went, and
// the standing crop must equal what the books say.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function run(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(7);
  globalThis.__PL = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  // the books open with whatever the fresh world already holds
  const standing = () => { const f = E.forest().fruit, g = E.wx().FALLEN; let t = 0; for (let i = 0; i < f.length; i++) t += f[i] + (g ? g[i] : 0); return t; };
  globalThis.__PL = { _start_fruit: standing() };
  for (let t = 0; t < days * 96; t++) E.sim();
  return { E, gap: E.plantCheck({ fruit: standing() }).fruit, books: E.plantBooks() };
}
test('every gram of fruit is accounted for, with the fall switched off', () => {
  const r = run({}, 20);
  assert.ok(Math.abs(r.gap) < 0.5, 'the fruit books are out by ' + r.gap.toFixed(3) + ': ' + JSON.stringify(r.books.fruit));
});
test('every gram of fruit is accounted for, with the fall switched on', () => {
  const r = run({ 'fallen-fruit': true }, 20);
  assert.ok(Math.abs(r.gap) < 0.5, 'the fruit books are out by ' + r.gap.toFixed(3) + ': ' + JSON.stringify(r.books.fruit));
  const b = r.books.fruit;
  assert.ok(b.onTheGround > 0, 'no fruit was recorded as reaching the ground');
  assert.ok(b.rotted < 0, 'nothing was recorded as going bad on the ground');
  console.log('   the fruit books: ' + Object.entries(b).map(([k, v]) => k + ' ' + v.toFixed(1)).join(', '));
});
