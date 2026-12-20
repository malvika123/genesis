// The drives still work (entry 311). Written after a bug of mine (entry 310) survived every check we had.
//
// What happened: a change meant to add taste made the pull to eat proportional to how sweet the food was, so on sparse food - which is
// most food - it was 5-8 times weaker. The two checks we always ran both passed: with the laws off the result was byte-identical, and a
// 5-day world ran with everyone alive. Neither could catch it. Five days is far too short for starving to show, and neither check looks
// at the SIZE of a drive at all. The bug then invalidated three tests, about forty world-years of running.
//
// So this test watches what the body actually achieves over a month, with the laws on, and compares it with the laws off. It does not
// care how a drive is written, only that eating, drinking and sleeping still happen at about the same rate. Any future change that
// quietly weakens a core drive fails here in a couple of minutes instead of after a night of running.
//
// Copyright (c) 2026 Malvika Sen. MIT License.

const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');

const DAYS = 30;

function measure(extra) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'fire-clock': true, 'env-clock': true, 'leaf-cal': true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(11);
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  globalThis.__FOOD = { units: 0 };
  let ate = 0, drank = 0, slept = 0, steps = 0;
  for (let t = 0; t < DAYS * 96; t++) {
    E.sim();
    for (const a of E.state().ag) {
      if (a.sp !== 0 || a.dead) continue;
      steps++;
      if (a.act === E.A_EAT) ate++;
      if (a.act === 10) drank++; // A_DRINK (config.js)
      if (a.asleep) slept++;
    }
  }
  const ag = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
  return {
    eat: ate / steps, drink: drank / steps, sleep: slept / steps,
    // what the body actually TOOK IN, not how often it tried: the bug of entry 310 left the eating rate almost unchanged (7%) while
    // cutting the food actually eaten by about six times, so effort is not a safe measure - intake is
    foodIn: (globalThis.__FOOD.units || 0) / (steps || 1),
    energy: ag.reduce((s, a) => s + a.e, 0) / (ag.length || 1),
    water: ag.reduce((s, a) => s + a.w, 0) / (ag.length || 1),
    alive: ag.length,
  };
}

test('with the laws on, the body still eats, drinks and sleeps at about the same rate as with them off', () => {
  const off = measure({}), on = measure({ laws: true });
  const near = (what, a, b, tol) => {
    const rel = Math.abs(a - b) / Math.max(a, b, 1e-9);
    assert.ok(rel <= tol, `${what} changed by ${(100 * rel).toFixed(0)}% with the laws on (off ${a.toFixed(4)}, on ${b.toFixed(4)}); the laws should change HOW the body works, not whether a drive still fires`);
  };
  // the laws do change real things (a different water budget, different food energy), so these are wide bands meant to catch a drive
  // that has stopped working, not small differences
  near('time spent eating', off.eat, on.eat, 0.5);
  near('the food energy actually taken in', off.foodIn, on.foodIn, 0.4);
  near('time spent drinking', off.drink, on.drink, 0.6);
  near('time spent asleep', off.sleep, on.sleep, 0.25);
  near('the energy they hold', off.energy, on.energy, 0.35);
  near('the water they hold', off.water, on.water, 0.35);
  assert.ok(on.alive >= 0.7 * off.alive, `only ${on.alive} alive after ${DAYS} days with the laws on against ${off.alive} with them off`);
});

test('nobody is quietly starving a month in', () => {
  for (const arm of [{}, { laws: true }]) {
    const m = measure(arm);
    assert.ok(m.energy > 25, `mean energy is only ${m.energy.toFixed(1)} after ${DAYS} days (${JSON.stringify(arm)}): a drive or a food is broken`);
    assert.ok(m.eat > 0.01, `they spend almost no time eating (${(100 * m.eat).toFixed(2)}% of steps, ${JSON.stringify(arm)})`);
    assert.ok(m.foodIn > 0.02, `almost no food energy is reaching the body (${m.foodIn.toFixed(4)} a step, ${JSON.stringify(arm)}): they are going through the motions of eating without getting fed`);
  }
});
