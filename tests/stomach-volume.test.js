// --stomach-volume (entry 463): a full stomach lets energy through faster than a nearly empty one, and never more than the day's ceiling.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function out(on, kg, steps) { // units let through by a resting grown ape whose stomach is kept at this many kg of fruit
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'stomach-volume': on, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const a = E.state().ag.find((o) => o.sp === 0 && o.age > 20 * E.TY), k = E.kcalOfStore(a);
  let t = 0;
  for (let s = 0; s < steps; s++) { a.asleep = true; a.sl = 1; a.e = 40; a.w = 90; a.hp = 100; a.gk = kg; const g = (a.gutE = (kg * 500) / k); E.sim(); t += Math.max(0, g - a.gutE); }
  return (t * k) / (70 * E.body(a).kg ** 0.75); // in times a day's resting need
}
test('fuller is faster, only with the switch', () => {
  const lo = out(true, 0.2, 4), hi = out(true, 1.4, 4);
  assert.ok(hi > lo * 1.5, hi + ' against ' + lo);
  assert.ok(Math.abs(out(false, 0.2, 4) - out(false, 1.4, 4)) < 0.01 * out(false, 1.4, 4));
});
test('over three days it takes in no more than the ceiling', () => {
  const day = out(true, 1.4, 288) / 3;
  assert.ok(day < 3.4 && day > 2, 'times rest a day: ' + day); // the first day starts empty, so it may run ahead
});
