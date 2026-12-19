// Felt distress of a cared-for one (entry 307): only what is HEARD, only from someone cared for, only when that one is badly off.
// Great apes console a distressed group member, mainly those socially close (Romero, Castellanos & de Waal 2010, PNAS).
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('its numbers are registered with ranges', () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  for (const k of ['kinDistressWeight', 'kinDistressFloor']) { const p = ctx.LAWS.illness[k]; assert.ok(p && p.lo < p.hi && p.lo <= p.v && p.v <= p.hi, k); }
});
function run(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, ears: true, noises: true, 'ears-all': true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(6); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  for (let t = 0; t < days * 96; t++) E.sim();
  return E.state().ag.filter((a) => a.sp === 0);
}
test('with the switch off nobody feels it; with it on it stays within its weight', () => {
  for (const a of run({}, 5)) assert.ok(!(a.kinD > 0), 'felt distress with the switch off');
  const ag = run({ 'kin-distress': true }, 5);
  assert.ok(ag.length > 0);
  for (const a of ag) assert.ok((a.kinD || 0) >= 0 && (a.kinD || 0) <= 1.2, 'felt distress out of range: ' + a.kinD);
});
