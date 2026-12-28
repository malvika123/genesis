// Entry 448: no eye sees farther in the dark than in daylight. Big cats had a night share of 1.3 (hyenas 1.2), so at night they saw
// 20-30% farther than at noon. This fails on the old law.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
test('every kind sees at most as far at night as by day, and the cats still see better in the dark than hominins', () => {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < E.DAY / 2; s++) E.sim(); // the valley clock starts at noon: half a day on is midnight
  const kinds = new Map();
  for (const a of E.state().ag) if (!a.dead && !kinds.has(a.S.n)) kinds.set(a.S.n, a);
  let leo = null, hom = null;
  for (const [n, a] of kinds) {
    for (const night of [false, true]) {
      const k = E.sightShare(a.S, a.x, a.y, night);
      assert.ok(k <= 1 + 1e-9, n + ' sees ' + k + ' of its daylight range' + (night ? ' (night)' : ''));
    }
    if (n === 'Leopard') leo = a; if (a.sp === 0) hom = a;
  }
  assert.ok(leo && hom, 'leopard and hominin present');
  assert.ok(Math.min(1, leo.S.nv) > hom.S.nv, 'a cat still sees better in the dark than an ape');
});
