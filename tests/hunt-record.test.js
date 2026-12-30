// --hunt-record (entry 494): a hunter pays for the ground it covers and for its chases, wins fewer of its tries at prey, and has less wish to attack
// when its body has enough laid by. Off: all as before.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const run = (on, steps) => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'hunt-record': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  E.startLog();
  for (let s = 0; s < steps; s++) E.sim();
  const log = E.huntLog().filter((h) => h.prey !== 'Hominin' && h.prey !== 'Fish'), cats = E.state().ag.filter((a) => a.sp === 2 && !a.dead);
  return { tries: log.length, won: log.filter((h) => h.hit).length / log.length, store: cats.reduce((t, a) => t + a.e, 0) / cats.length };
};
test('hunts fail more often, and a hunter has less laid by', () => {
  const off = run(false, 96 * 4), on = run(true, 96 * 4);
  assert.ok(off.tries > 100 && on.tries > 100, off.tries + ' ' + on.tries);
  assert.ok(off.won > 0.4, 'the old share won: ' + off.won);
  assert.ok(on.won > 0.08 && on.won < 0.31, 'the share won: ' + on.won);
  assert.ok(on.store < off.store - 2, on.store + ' against ' + off.store);
});
