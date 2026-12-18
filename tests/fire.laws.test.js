// Fire physics under the laws: dead grass moisture from humidity and temperature (Simard 1968); Rothermel moisture damping; green grass
// and fuel at or above the moisture of extinction do not burn.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { DAY: 96, SOC: { laws: true }, water: [0], RAIN: [0], MOIST: [0.1], HUM: [0.3], T: 30, cellT: () => ctx.T, capacity: () => 1, clamp: (x, a, b) => Math.min(b, Math.max(a, x)), globalThis: {}, module: undefined };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'fire.js'), 'utf8');
vm.runInContext(src.slice(src.indexOf('function emcDead'), src.indexOf('function dryness')).replace(/^const /gm, 'var '), ctx);
const damp = (moist, rh) => { ctx.MOIST[0] = moist; ctx.HUM[0] = rh; return vm.runInContext('fuelDamp(0)', ctx); };
test('dry, cured grass burns; the drier the air, the more', () => {
  assert.ok(damp(0.1, 0.15) > damp(0.1, 0.6) && damp(0.1, 0.6) > 0);
});
test('green grass in wet soil does not burn (live moisture far above extinction)', () => {
  assert.strictEqual(damp(0.6, 0.3), 0);
});
test('fuel at the moisture of extinction does not burn; rain stops it', () => {
  assert.strictEqual(damp(0.1, 1.0), 0);
  ctx.RAIN[0] = 0.01; assert.strictEqual(damp(0.1, 0.2), 0); ctx.RAIN[0] = 0;
});
