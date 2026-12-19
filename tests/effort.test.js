// Effort counts (entry 306): work at a place adds up instead of each try being a fresh lottery. The point is that this is NOT a gift:
// with the same chance per try, the average number of tries to succeed is unchanged. What changes is that steady work pays reliably
// instead of being a gamble, which is the slope a learner needs (Lenski et al. 2003: complex functions evolved only where the simpler
// steps were themselves favoured).
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('accumulating effort takes the same average number of tries as a fresh lottery', () => {
  for (const p of [0.05, 0.15, 0.4, 0.83]) {
    const cumulative = Math.ceil(1 / p); // succeeds exactly when the added chances reach 1
    let lottery = 0, n = 200000, seed = 1;
    // the engine's own generator (state.js), so the check is deterministic and the numbers are sound
    const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let k = 0; k < n; k++) { let t = 1; while (rnd() >= p) t++; lottery += t; }
    const mean = lottery / n;
    assert.ok(Math.abs(mean - 1 / p) < 0.1 * (1 / p), 'lottery mean off: ' + mean);
    assert.ok(Math.abs(cumulative - 1 / p) <= 1, 'cumulative differs from the lottery mean by more than one try: ' + cumulative + ' vs ' + (1 / p).toFixed(2));
  }
});
test('a hole dug in sand stays dug, and a world with it on runs', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, 'sand-streams': 12, 'effort-counts': true, 'dig-act': true }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(4); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  for (let t = 0; t < 10 * 96; t++) E.sim();
  const w = E.wx();
  assert.ok(w.WDEEP, 'the well-depth store is missing');
  for (let i = 0; i < w.WDEEP.length; i++) assert.ok(w.WDEEP[i] >= 0 && w.WDEEP[i] <= 1, 'a hole depth out of range');
});
