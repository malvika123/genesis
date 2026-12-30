// Entry 486: an ape remembers where it ate. With a stomach the energy comes hours after the meal, and the memory was read off the energy: almost nobody remembered any food place.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
test('in the real world, with stomachs, those who eat remember where, and are seen eating', () => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let meals = 0, seen = 0;
  for (let s = 0; s < 96 * 3; s++) {
    const t = E.state().tick;
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.asleep && a.act === 9 && a._got > 0) { meals++; if (a.ateT >= t) seen++; }
  }
  const P = E.state().ag.filter((a) => a.sp === 0 && !a.dead), with_ = P.filter((a) => (a.tr || []).length).length;
  assert.ok(meals > 50, 'meals ' + meals);
  assert.ok(seen / meals > 0.95, 'meals seen as meals: ' + seen + ' of ' + meals);
  assert.ok(with_ / P.length > 0.6, 'hold a food place: ' + with_ + ' of ' + P.length);
});
