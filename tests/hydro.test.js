// Water on the land under one law: evaporation from the weather; every store empties by it and by seepage through its floor.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { DAY: 96, T: 27, RHx: 0.5, cellT: () => ctx.T, capacity: () => 1, HUM: null, clamp: (x, a, b) => Math.min(b, Math.max(a, x)), globalThis: {}, module: undefined };
vm.createContext(ctx);
for (const f of ['laws', 'hydro']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f + '.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const pet = (T, rh) => { ctx.T = T; ctx.HUM = [rh]; return vm.runInContext('petStep(0) * DAY', ctx); };
const R = (k) => vm.runInContext(`LAWS.rate.${k}.v`, ctx);
test('evaporation at the reference weather is the reference (about 2,000 mm a year)', () => {
  assert.ok(Math.abs(pet(27, 0.5) - 5.5) < 1e-9);
});
test('evaporation rises with heat and falls with humid air', () => {
  assert.ok(pet(32, 0.5) > pet(27, 0.5) && pet(27, 0.8) < pet(27, 0.5) && pet(27, 1) === 0);
});
test('the stores empty at about the old rates at the reference weather', () => {
  const e = pet(27, 0.5);
  const sandDays = R('sandStoreMm') / (e * R('sandShield') + R('seepSandMmDay'));
  const holeDays = R('holeDepthMm') / (e * R('holeShade'));
  const panMm = e * R('openWaterFactor') + R('seepClayMmDay');
  assert.ok(Math.abs(sandDays - 120) < 10, 'sand ' + sandDays.toFixed(0) + ' days (old 120)');
  assert.ok(Math.abs(holeDays - 30) < 3, 'tree hole ' + holeDays.toFixed(0) + ' days (old 30)');
  assert.ok(Math.abs(panMm - 10) < 0.5, 'pan ' + panMm.toFixed(1) + ' mm a day (old 10)');
});

test('the stores fill by one rule: rain x catchment / depth (sand full after 20 mm, a tree hole after 10 mm, as before)', () => {
  assert.ok(Math.abs(R('sandStoreMm') / R('sandCatch') - 20) < 1e-9);
  assert.ok(Math.abs(R('holeDepthMm') / R('holeCatch') - 10) < 1e-9);
});
