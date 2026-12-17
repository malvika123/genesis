// The body's water budget: its parts (breath and skin, least urine, stool water, water made by burning food) come from the laws and
// add up to the old 5-day drain at 40 kg; it scales with metabolic rate; sleep lowers it.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { DAY: 96, SOC: { pal: 1.7, feces: 0 }, bodyKg: (a) => a.kg, wl: () => {}, globalThis: {}, module: undefined };
vm.createContext(ctx);
for (const f of ['laws', 'body']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f + '.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const dayLossL = (kg, df = 1) => vm.runInContext(`(() => { const a = { kg: ${kg}, w: 100 }; for (let i = 0; i < DAY; i++) bodyWaterStep(a, ${df}); return (100 - a.w) * 0.0009 * ${kg}; })()`, ctx);
test('at 40 kg the parts add up to the old 5-day drain (0.72 L a day)', () => {
  const L = dayLossL(40);
  assert.ok(Math.abs(L - 0.72) < 0.03, 'net ' + L.toFixed(3) + ' L a day');
});
test('a bigger body loses more litres but a smaller share of its water (metabolic scaling)', () => {
  const small = dayLossL(20), big = dayLossL(60);
  assert.ok(big > small);
  assert.ok(big / (0.6 * 60) < small / (0.6 * 20), 'share of body water lost a day falls with size');
});
test('sleep lowers the losses (and the water made) in proportion', () => {
  assert.ok(Math.abs(dayLossL(40, 0.6) - 0.6 * dayLossL(40)) < 1e-9);
});
