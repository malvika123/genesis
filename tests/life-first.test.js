// --life-first (entry 478): awake on the ground under a climbable tree with a hunter clearly in view, most climb with the switch and few without; with none in view the switch sends no more of them up.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const CLIMB = 18;
function share(on) {
  globalThis.__RFDBG = 1;
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'life-first': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const seen = [0, 0], none = [0, 0];
  for (let s = 0; s < 96 * 5; s++) {
    const down = E.state().ag.filter((a) => a.sp === 0 && !a.up && !a.asleep && a.age > a.S.mat /* the young take their fear from their mother (--looks-to-mother) */);
    E.sim();
    for (const a of down) {
      if (a.dead || !a.rfd || a.rfd[CLIMB] <= -30) continue;
      let p = 0;
      for (let q = 0; q < 8; q++) p = Math.max(p, a.xi[q * E.NCH + 5]);
      const o = p >= 0.25 ? seen : p <= 0.1 ? none : null;
      if (o) { o[0]++; if (a.act === CLIMB) o[1]++; }
    }
  }
  delete globalThis.__RFDBG;
  return { n: seen[0], seen: seen[1] / seen[0], none: none[1] / none[0] };
}
test('a hunter in clear view sends them up the tree', () => {
  const on = share(true), off = share(false);
  assert.ok(on.n >= 20 && off.n >= 20, 'too few cases: ' + on.n + ', ' + off.n);
  assert.ok(on.seen > 0.5, 'with: ' + on.seen); // most: 68% and 77% on seeds 11 and 12 (1 Jan 2027); the rest mostly walk off or go on eating, by their own choice
  assert.ok(off.seen < 0.3, 'without: ' + off.seen);
  assert.ok(on.none - off.none < 0.1, /* it must not send them up for nothing; climbing less is no fault */ 'none in view: ' + on.none + ', ' + off.none);
});
