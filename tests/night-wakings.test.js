// --night-wakings (entry 455): a sleep cycle ends in a brief waking; the sleeper looks and listens, and sleeps on unless alarmed.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(on, days) {
  globalThis.__USED = {}; globalThis.__NW = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'night-wakings': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < days * E.DAY; s++) E.sim();
  return { E, U: { ...globalThis.__USED }, NW: { ...globalThis.__NW } };
}
test('on: sleepers stir at the end of a cycle and most sleep on; off: none of it runs', () => {
  const { U, NW } = world(true, 6);
  assert.ok(U['nightWakings:weighed'] && U.nightWakings && NW.stirs > 20, 'they stir: ' + JSON.stringify(NW));
  assert.ok((NW.alarmed || 0) < NW.stirs, 'not every waking is an alarm');
  const off = world(false, 3);
  assert.ok(!off.U.nightWakings && !off.U['nightWakings:weighed'] && !off.NW.stirs, 'off: unused');
});
test('a waking comes once a cycle, by how long it has slept, never at the moment of falling asleep', () => {
  const { E } = world(true, 0), T = E.trees(), a = E.state().ag.find((o) => o.sp === 0), t0 = E.state().tick, C = E.laws().sleepStage.cycleMin.v;
  a.asleep = true;
  const at = [];
  for (let n = 0; n <= 40; n++) { a.sleptAt = t0 - n; if (T.cycleEnded(a)) at.push(n * 15); }
  assert.strictEqual(at.length, Math.floor(600 / C), 'one a cycle in ten hours: ' + at);
  at.forEach((m, k) => assert.ok(m >= C * (k + 1) && m < C * (k + 1) + 15, 'in the first step after the cycle: ' + m));
  a.asleep = false; assert.ok(!T.cycleEnded(a), 'not when awake');
});
