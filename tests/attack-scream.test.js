// Seized or bitten, a creature calls at the top of its voice (--attack-scream; entry 410).
//
// The owner, 27 Dec 2026: "on top of their lungs they must call if they are being attacked". Mammal calls are innate patterns gated by the
// midbrain's periaqueductal grey (Juergens 1994, 2002), so the scream is not weighed by the brain: every hunter strike at a hominin that lands
// (a kill or a bite) makes the victim scream in that same step. Before, 15 of 16 hominin kills in entry 406 were silent, and the noise of a
// kill came only from a victim that died of its bites later - so that bug is checked here too.
//
// Every world here runs on the real year (yearDays: 365), never the 3-day year. Each check runs with the switch OFF as well.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

const VALLEY = { W: 100, H: 120, lat: -0.122 }; // the valley every run uses (31 Dec 2026: on one four times as big this took over an hour)

function run(on, days) {
  globalThis.__PK = [];
  globalThis.__SCR = { 0: 0, 1: 0 };
  globalThis.__SS = {};
  const E = createEngine({ valley: VALLEY, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, 'attack-scream': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < days * E.DAY; s++) {
    // the test brings the leopards to the apes, or it could wait weeks for one to come by; what they do there is their own choice
    if (s % 4 === 0) { const L = E.state().ag.filter((a) => a.sp === 2 && !a.dead && a.S.n === 'Leopard').slice(0, 6), P = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone); L.forEach((c, k) => { const p = P[(s / 4 + k) % P.length]; if (p) { c.x = p.x; c.y = p.y; c.e = 30; c.gut = 0; } }); }
    E.sim();
  }
  const r = { tries: globalThis.__PK.filter((t) => t.res !== 'missed, unhurt').length, // --clean-miss (entry 474): an attack that never touched it seizes nothing
     outright: globalThis.__PK.filter((t) => t.res === 'killed outright').length, scr: { ...globalThis.__SCR }, killNoise: globalThis.__SS.killMade || 0 };
  delete globalThis.__PK; delete globalThis.__SCR; delete globalThis.__SS;
  return r;
}

test('switch on: every hunter strike at a hominin makes it scream; an outright kill is heard', () => {
  const r = run(true, 5);
  assert.ok(r.tries > 0, 'some hunter tried for a hominin');
  assert.ok(r.scr[0] >= r.tries, r.scr[0] + ' hominin screams for ' + r.tries + ' strikes');
  assert.ok(r.killNoise >= r.outright, r.killNoise + ' kill noises for ' + r.outright + ' outright kills');
});

test('switch off: no seized screams at all (the kill noise stays: it is a bug fix, not the switch)', () => {
  const r = run(false, 5);
  assert.strictEqual(r.scr[0] + r.scr[1], 0);
  assert.ok(r.killNoise >= r.outright, r.killNoise + ' kill noises for ' + r.outright + ' outright kills');
});
