// --sound-wakes (entry 522): a sound loud enough at its ear wakes a sleeper, whoever made it. Before, no voice ever did: a scream beside them left every sleeper asleep.
// Each creature is laid down asleep at a chosen point of its sleep cycle, a sound is made, and one step later we look who woke.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const LIGHT = 1, DEEP = 4; // steps after falling asleep: 15-30 min into an 86-min cycle is light sleep, 60-75 min is deep
function world(on) {
  globalThis.__USED = {}; globalThis.__SW = [];
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'sound-wakes': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 44; s++) E.sim(); // eleven at night
  const G = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.age >= a.S.mat && !a.kid);
  return { E, G };
}
const away = (E, keep) => { for (const o of E.state().ag) if (!keep.includes(o)) { o.x = o._px = 90; o.y = o._py = 115; } };
// does `s`, asleep since `since` steps, wake within the step after `by` calls with voice k from `gap` squares away?
function wakes(E, s, by, k, gap, since, opts = {}) {
  away(E, [s, by]); s.x = s._px = 30; s.y = s._py = 40; by.x = by._px = 30 + gap; by.y = by._py = 40;
  for (const o of [s, by]) { o.e = o.w = 90; o.painA = o.painW = 0; o.hp = 100; o.fear = 0; o.up = !!opts.up; }
  s.asleep = true; s.sl = 0.8; s.sleptAt = E.state().tick - since; s.wokeT = undefined; by.asleep = false; by.sl = 0;
  E.call(by, k); E.sim();
  return s.wokeT === E.state().tick || s.wokeT === E.state().tick - 1 ? s.wokeBy : null;
}
test('a scream in the same square wakes a grown ape from light and from deep sleep, and it stays awake; 1 km away it wakes nobody; off, nobody ever wakes', () => {
  for (const on of [true, false]) {
    const { E, G: [s, by] } = world(on);
    for (const since of [LIGHT, DEEP]) {
      const w = wakes(E, s, by, 1, 0, since);
      assert.equal(w, on ? 'scream' : null, 'on ' + on + ', asleep for ' + since + ' steps');
      if (on) assert.equal(s.asleep, false, 'it heard a scream: it stays awake, and what it does is its own choice');
    }
    assert.equal(wakes(E, s, by, 1, 4, LIGHT), null, 'a kilometre off it is too faint to wake anyone');
  }
});
test('a voice close by wakes a light sleeper, which then sinks back to sleep; a child sleeps through a scream that wakes the grown', () => {
  const { E, G: [s, by] } = world(true);
  assert.equal(wakes(E, s, by, 2, 0, LIGHT), 'voice'); assert.equal(s.asleep, true, 'nothing alarming: back to sleep');
  const kid = E.state().ag.find((a) => a.sp === 0 && !a.dead && a.age > 4 * E.TY && a.age < a.S.mat);
  assert.ok(kid); assert.equal(wakes(E, kid, by, 1, 0, LIGHT), null, 'a child sleeps deeper than any grown one');
});
test('a baby crying in her arms wakes its mother from deep sleep; the same law holds for the other animals', () => {
  const { E } = world(true), S = E.state();
  const mum = S.ag.find((a) => a.sp === 0 && !a.dead && a.kid && !a.kid.dead && a.kid.age < 2 * E.TY);
  assert.ok(mum); assert.equal(wakes(E, mum, mum.kid, 0, 0, DEEP), 'cry');
  const m = S.ag.find((a) => a.sp === 1 && !a.dead && a.age >= a.S.mat), n = S.ag.find((a) => a.sp === 0 && !a.dead && a.age >= a.S.mat && !a.kid);
  assert.equal(wakes(E, m, n, 1, 0, LIGHT), 'scream', m.S.n);
});
