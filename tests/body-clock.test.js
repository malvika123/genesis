// --body-clock (entry 519): an inner clock holds sleep through the dark; by day a nap ends with its sleep cycle. Off: tiredness alone ends a sleep.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function days(on, n) { // share of grown apes asleep at 3-5 in the morning, share of all sleep that falls by day, and the longest day nap in steps
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'body-clock': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let early = [0, 0], day = 0, all = 0;
  for (let s = 0; s < n * 96; s++) {
    E.sim();
    if (s < 96 * 3) continue;
    const h = (s / 4 + 12) % 24;
    for (const a of E.state().ag) {
      if (a.sp !== 0 || a.dead || a.age < a.S.mat) continue;
      if (h >= 3 && h < 5) { early[1]++; if (a.asleep) early[0]++; }
      if (a.asleep) { all++; if (h >= 8 && h < 17) day++; }
    }
  }
  return { early: early[0] / early[1], day: day / all, used: { ...globalThis.__USED } };
}
test('on: nearly all sleep until light and little by day; off: many are up in the small hours and sleep by day', () => {
  const on = days(true, 9), off = days(false, 9);
  assert.ok(on.early > 0.9, 'asleep at 3-5: ' + on.early); assert.ok(off.early < 0.75, 'off: ' + off.early);
  assert.ok(on.day < 0.1, 'sleep by day: ' + on.day); assert.ok(off.day > on.day, 'off: ' + off.day);
  assert.ok(on.used.bodyClock > 0 && !off.used['bodyClock:weighed']);
});
test('the clock does not hold a body in pain or parched', () => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 62; s++) E.sim(); // about half past three in the morning
  const S = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.asleep && a.age > a.S.mat).slice(0, 12); assert.ok(S.length >= 8, 'sleepers: ' + S.length);
  S.forEach((a, i) => { a.sl = 0.02; if (i % 2) a.w = 10; });
  E.sim();
  const up = (k) => S.filter((a, i) => i % 2 === k && !a.asleep).length;
  assert.equal(up(0), 0, 'rested and well: sleeps on'); assert.ok(up(1) >= 3, 'parched: wakes (' + up(1) + ')');
});
