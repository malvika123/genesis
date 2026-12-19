// The slow climate cycle (entry 309): over one year it is almost flat, so short runs keep their character; over thousands of years it
// swings the rain by its registered amount, and the swing averages out over a whole cycle (it moves the rain about, it does not add any).
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { SOC: { orbital: true }, TY: 365 * 96, tick: 0 }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const K = (yearsIn) => { ctx.tick = yearsIn * ctx.TY; return vm.runInContext('1 + ' + ctx.LAWS.illness.orbitalAmplitude.v + ' * Math.sin(2 * Math.PI * (tick / TY) / ' + ctx.LAWS.illness.orbitalPeriodYears.v + ')', ctx); };
test('its numbers are registered, and the period covers both precession and obliquity', () => {
  const I = ctx.LAWS.illness;
  assert.ok(I.orbitalPeriodYears.lo <= 21000 && I.orbitalPeriodYears.hi >= 41000, 'the range must allow both hypotheses');
  for (const k of ['orbitalPeriodYears', 'orbitalAmplitude', 'orbitalFastYears']) assert.ok(I[k].src.length > 20, k + ' has no source');
});
test('over one year the cycle hardly moves', () => {
  assert.ok(Math.abs(K(1) - K(0)) < 0.01, 'a single year already shifts the rain by ' + Math.abs(K(1) - K(0)).toFixed(3));
});
test('over the cycle it swings the full amount and averages back to the record', () => {
  const P = ctx.LAWS.illness.orbitalPeriodYears.v, A = ctx.LAWS.illness.orbitalAmplitude.v;
  assert.ok(Math.abs(K(P / 4) - (1 + A)) < 1e-6, 'the wet peak is not the registered swing');
  assert.ok(Math.abs(K((3 * P) / 4) - (1 - A)) < 1e-6, 'the dry trough is not the registered swing');
  let s = 0; for (let y = 0; y < P; y += P / 2000) s += K(y);
  assert.ok(Math.abs(s / 2000 - 1) < 0.01, 'the cycle adds or removes rain overall: mean ' + (s / 2000).toFixed(3));
});
