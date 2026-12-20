// Fallen fruit (entry 313; the owner asked whether ripe fruit falls and goes bad - it did neither). Ripe fruit leaving the tree used to
// vanish as a number. At Gombe chimpanzees move to the ground in the dry season to eat fallen fruit, and its density on the ground is used
// to measure food availability, so it is both real and abundant. Now a share of what leaves the tree lands here, can be eaten by anyone
// without climbing, and goes bad over days.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('its two numbers are registered with sources and ranges', () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  for (const k of ['fruitFallShare', 'fruitFallenDays']) { const p = ctx.LAWS.illness[k]; assert.ok(p.lo < p.hi && p.lo <= p.v && p.v <= p.hi, k); assert.ok(/assumption/.test(p.src), k + ' must be marked an assumption'); }
});
function run(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(7); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < days * 96; t++) E.sim();
  return E;
}
test('with the switch off nothing falls', () => {
  const F = run({}, 10).wx().FALLEN;
  if (F) for (let i = 0; i < F.length; i++) assert.strictEqual(F[i], 0, 'fruit fell with the switch off');
});
test('fruit reaches the ground over the month, and never piles up impossibly', () => {
  // fallen fruit goes bad in about four days, so little is lying about at any one moment: what matters is how much reached the ground
  // over the whole month, which the books record, not how much happens to be there at the end.
  globalThis.__PL = {};
  const E = run({ 'fallen-fruit': true }, 30), F = E.wx().FALLEN, tree = E.forest().tree;
  for (let i = 0; i < F.length; i++) { assert.ok(F[i] >= 0 && F[i] <= 1.5, 'an impossible heap of fallen fruit'); assert.ok(!(F[i] > 0.02 && tree[i] <= 0), 'fruit lies where there are no trees'); }
  const b = (E.plantBooks() || {}).fruit || {};
  assert.ok((b.onTheGround || 0) > 0, 'no fruit reached the ground in 30 days');
  assert.ok((b.rotted || 0) < 0, 'nothing on the ground went bad in 30 days');
  console.log('   over the month: ' + (b.onTheGround || 0).toFixed(0) + ' reached the ground, ' + (-(b.rotted || 0)).toFixed(0) + ' went bad');
});
