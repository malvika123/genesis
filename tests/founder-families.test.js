// A founding mother's children are as far apart as births can be (fix, entry 439): before, seed 12 had a mother with children of 2.1 and
// 1.8 and seed 11 one with 8.1 and 7.8 - closer than a pregnancy.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
test('no founding mother has two children closer than a pregnancy and a nursing time', () => {
  for (const seed of [11, 12, 13, 14]) {
    const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(seed);
    E.reset({ ...X.fromArgs({ ...R.ON }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
    const hum = E.state().ag.filter((a) => a.sp === 0), S = hum[0].S, gap = S.gest + S.cd;
    let mothers = 0;
    for (const m of hum) {
      const k = hum.filter((o) => o.mom === m).map((o) => o.age).sort((a, b) => a - b);
      if (k.length) mothers++;
      for (let i = 1; i < k.length; i++) assert.ok(k[i] - k[i - 1] >= gap, 'seed ' + seed + ': children ' + (k[i] - k[i - 1]) / (365 * E.DAY) + ' years apart');
    }
    assert.ok(mothers >= 4, 'seed ' + seed + ' still has mothers');
  }
});
