// --thirst-journey (entry 465): thirsty apes that remember water reach it more often with the switch than without. Same world, same start.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function reached(on) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'thirst-journey': on, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 96 * 5; s++) E.sim(); // they learn where water is
  const t = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.age > 8 * E.TY && a.mw), got = new Set();
  for (const a of t) { a.w = 45; a.e = 80; a.sl = 1; a.asleep = false; }
  for (let s = 0; s < 24; s++) { E.sim(); for (const a of t) if (a.w > 55) got.add(a); }
  return got.size / t.length;
}
test('in six hours more of them have drunk', () => {
  const on = reached(true), off = reached(false);
  assert.ok(on > off, 'with ' + on + ', without ' + off);
});
