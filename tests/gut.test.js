// The stomach must not destroy food (entry 339; the owner, 22 Dec 2026: "hunger").
//
// Eleven of 25 hominins died of hunger in a 365-day real world while feeding 3.89 hours a day. The energy ledger (`src/ledger.js`, on when
// `globalThis.__EL` is set) named the reason in one line: after the resting burn, the largest entry in the whole budget was the stomach,
// taking 11.32 store units a person a day while only 7.60 came back out. The three lines in `ledgerEat` ran in this order:
//
//     a.e -= units;            // the FULL mouthful leaves the body's store
//     units *= fit;            // THEN it is capped by the room left in the stomach
//     a.gutE += units;         // only the capped amount arrives
//
// So whatever the stomach had no room for was taken off the square, debited from the body, and put nowhere: about 3.7 store units a person
// a day, roughly 1,000 kcal — half the resting requirement — destroyed every day while they starved. A full stomach should stop the meal,
// not burn the food. `eatCap` now refuses the mouthful before the food is taken, so it stays where it is.
//
// This test states the conservation directly, because that is the rule being broken: everything the stomach is given must either come back
// out or still be in there.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');

function run(days, extra) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, 'hom-gut': 24, 'intake-rate': true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(5);
  globalThis.__EL = {}; globalThis.__USED = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  const seen = new Map(); // every hominin that ever lived, kept so its stomach can be counted even after it dies
  for (let t = 0; t < days * 96; t++) {
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0) seen.set(a.id, a);
  }
  return { E, Q: globalThis.__EL, seen };
}

test('every unit the stomach is given comes back out or is still in it: nothing is destroyed', () => {
  const { Q, seen } = run(25);
  const given = -(Q.L2276 || 0); // debited from the store into the stomach (recorded negative)
  const back = Q.L216 || 0; // released from the stomach into the body
  assert.ok(given > 1, 'the stomach never took anything, so this test proves nothing: ' + given);
  let stillIn = 0;
  for (const a of seen.values()) stillIn += a.gutE || 0;
  const lost = given - back - stillIn;
  // The old code lost about a third of everything swallowed. Allow a little for rounding across hundreds of thousands of steps.
  assert.ok(Math.abs(lost) < 0.02 * given,
    lost.toFixed(1) + ' store units of ' + given.toFixed(1) + ' given to stomachs went nowhere (' + (100 * lost / given).toFixed(1) +
      '%): released ' + back.toFixed(1) + ', still in stomachs ' + stillIn.toFixed(1));
});

test('the energy ledger itself records every move, so a loss cannot hide outside it', () => {
  const { Q } = run(12);
  assert.strictEqual(Q.leakSteps || 0, 0, (Q.unrecorded || 0).toFixed(6) + ' units changed a store without being recorded, over ' + (Q.leakSteps || 0) + ' steps');
});

test('a stomach with no room stops the meal, and the food is left where it is', () => {
  // Run the world and watch the mark the cap makes. A mouthful refused for want of room is the whole point of the fix; if the cap never
  // acts the first test above would pass for the wrong reason.
  run(10);
  assert.ok(globalThis.__USED.gutRoom > 0, 'the stomach-room cap never ran, so nothing is actually limiting a mouthful');
});
