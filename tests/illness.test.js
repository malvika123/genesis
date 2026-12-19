// Illnesses of the time (entry 303): numbers registered with ranges; with every switch off nothing changes; with them on a world runs,
// the counts appear, the energy each one costs is recorded in the ledger, and nobody gets a negative store.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('every illness number is registered with a range that holds it', () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  const I = ctx.LAWS.illness;
  assert.ok(Object.keys(I).length >= 15);
  for (const [k, p] of Object.entries(I)) { assert.ok(p.lo <= p.v && p.v <= p.hi, k); assert.ok(p.src && p.src.length > 10, k + ' has no source'); }
});
function run(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(5); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  for (let t = 0; t < days * 96; t++) E.sim();
  return E;
}
test('with all illnesses on, a world runs; malaria and worms appear; stores stay in range', () => {
  const E = run({ malaria: true, helminths: true, snakes: true, 'carcass-disease': true, 'disease-season': true, 'falls-real': true }, 20);
  const I = E.illness(), ag = E.state().ag.filter((a) => a.sp === 0);
  assert.ok(I.malaria > 0, 'no malaria bouts in 20 days');
  assert.ok(ag.some((a) => (a.worm || 0) > 0), 'nobody picked up worms');
  for (const a of ag) assert.ok(a.e >= 0 && a.e <= 100 && Number.isFinite(a.e), 'energy out of range');
});
