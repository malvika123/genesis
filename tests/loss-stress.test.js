// --loss-stress (entry 426): with grief, stress builds only when the switch is on.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function stressAfterGrief(on) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'loss-stress': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const a = E.state().ag.find((h) => h.sp === 0 && h.age >= h.S.mat);
  for (let s = 0; s < E.DAY; s++) { a.grief = 1; a.fear = 0; a.painA = 0; a.e = Math.max(a.e, 60); a.w = Math.max(a.w, 60); E.sim(); }
  return { s: a.stress, used: !!globalThis.__USED.lossStress };
}
test('grief raises stress only with --loss-stress', () => {
  const off = stressAfterGrief(false), on = stressAfterGrief(true);
  assert.equal(off.used, false); assert.equal(on.used, true);
  assert.ok(on.s > off.s + 0.2, 'on ' + on.s + ' off ' + off.s);
});
