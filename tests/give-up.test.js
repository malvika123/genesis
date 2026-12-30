// --give-up (27 Dec 2026, entry 404): an ape leaves a spot whose food has stopped paying against what foraging usually pays it
// (Charnov 1976). The sense of the spot comes from its own meals; this checks how fast it grows fed up, at both ends of its numbers.
const test = require('node:test'), assert = require('node:assert');
const { createEngine, readLaws } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

// --empty-patch (entry 466) calls a spot that brings in nothing empty at once, so it is off here; it has its own test.
function ape(on, laws) {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, ...(laws ? { laws } : {}) });
  E.setSeed(1);
  globalThis.__USED = {};
  E.reset({ ...X.fromArgs({ ...R.ON, 'give-up': on, 'empty-patch': false }).cfg, valley: true, openValley: true, people: 3, spinupDays: 0 });
  const a = E.state().ag.find((b) => b.sp === 0);
  // feed it a run of eating steps on one spot, each bringing in `got` units, after a usual rate of 1 a step; returns the fed-up level after each
  return (gots) => {
    a.fgAll = 1; a.fgSq = E.idx(a.x, a.y); a.fgHere = 1; a.fgN = 0;
    return gots.map((g) => { a.act = E.A_EAT; a._got = g; return +E.giveUpOf(a).toFixed(3); });
  };
}

test('the laws carry their reasons and ranges', () => {
  const F = readLaws().forage;
  for (const k of ['habitatDays', 'hereSteps', 'giveUpPull']) assert.ok(/ASSUMPTION/.test(F[k].src) && F[k].lo < F[k].v && F[k].v < F[k].hi, k);
});

test('off: nothing, and its code does not run', () => {
  const f = ape(false);
  assert.deepStrictEqual(f([0, 0, 0, 0, 0, 0]), [0, 0, 0, 0, 0, 0]);
  assert.ok(!globalThis.__USED.giveUp);
});

test('on: a spot paying as usual is not left; one paying nothing grows fed up after an hour', () => {
  const f = ape(true);
  assert.deepStrictEqual(f([1, 1, 1, 1, 1, 1]), [0, 0, 0, 0, 0, 0]);
  const z = f([0, 0, 0, 0, 0, 0, 0, 0]);
  console.log('   fed up, spot paying nothing, by 15-minute step:', z.join(' '));
  assert.strictEqual(z[2], 0, 'not judged before hereSteps (4) eating steps');
  assert.ok(z[3] > 0.6 && z[7] > z[3], 'nothing here: fed up and growing');
  const h = f([0.5, 0.5, 0.5, 0.5, 0.5, 0.5]);
  assert.ok(h[5] > 0.2 && h[5] < 0.5, 'half the usual: partly fed up ' + h[5]);
  assert.ok(globalThis.__USED.giveUp > 0);
});

test('both ends of hereSteps: judged after 30 minutes, or after 3 hours', () => {
  const quick = ape(true, { 'forage.hereSteps': 2 })(Array(12).fill(0)), slow = ape(true, { 'forage.hereSteps': 12 })(Array(12).fill(0));
  console.log('   hereSteps 2:', quick.join(' '), '\n   hereSteps 12:', slow.join(' '));
  assert.ok(quick[1] > 0.7 && slow[10] === 0 && slow[11] > 0.6);
});
