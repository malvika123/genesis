// The plant growth law: one approach-to-target law at each part's own pace in real days; the paces reproduce the old per-step rates.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { DAY: 96, globalThis: {}, module: undefined };
vm.createContext(ctx);
for (const f of ['laws', 'plants']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f + '.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const R = (k) => vm.runInContext(`LAWS.rate.${k}.v`, ctx), step = (d, n) => vm.runInContext(`plantStep(${d}, ${n})`, ctx);
const TY = 365 * 96;
test('trees: the law gives the old rate (0.003 a step in a 288-step year, every 8 steps)', () => {
  assert.ok(Math.abs(step(R('treeRiseDays'), 8) / (0.003 * 288 / TY) - 1) < 0.01);
  assert.ok(Math.abs(step(R('treeFallDays'), 8) / (0.006 * 288 / TY) - 1) < 0.01);
});
test('roots regrow fully in about two years, as the old rate', () => {
  assert.ok(Math.abs(1 / (R('rootRegrowDays') * 96) / (0.0016 * 288 / TY) - 1) < 0.01);
});
test('grass spreads at the old pace (0.006 a step / 17)', () => {
  assert.ok(Math.abs(R('grassGrowPerDay') / 96 / 0.006 - 1 / 17) < 0.001);
});
test('every plant pace is slower than a day and the trees slowest', () => {
  for (const k of ['leafRiseDays', 'leafFallDays', 'rootRegrowDays']) assert.ok(R(k) > 1 && R(k) < R('treeRiseDays'));
});
