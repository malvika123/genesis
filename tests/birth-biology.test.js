// --birth-biology and --founder-mix (entry 484).
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(flags = {}) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, ...flags }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
}
const grown = (E) => E.state().ag.filter((a) => a.sp === 0 && a.age >= a.S.smat);
test('sex comes from the father\'s X or Y, evenly; twins come from two eggs or a split one, at the measured rates', () => {
  const E = world(), G = grown(E), f = G.find((a) => a.sex), m = G.find((a) => !a.sex);
  let births = 0, girls = 0, n = 0, two = 0, split = 0;
  for (let i = 0; i < 6000; i++) {
    const L = [];
    E.fertilise(f, m, 1, 9, L);
    births++;
    for (const y of L) { n++; girls += y.sex; assert.equal(y.sex, y.chr === 'XX' ? 1 : 0); }
    if (L.length > 1) {
      if (L[0].twin === 'one egg that split') { split++; assert.equal(L[0].sex, L[1].sex); assert.deepEqual(L[0].g.w, L[1].g.w); assert.notEqual(L[0].g.w, L[1].g.w); }
      else { two++; assert.notDeepEqual(L[0].g.w, L[1].g.w); }
    }
  }
  assert.ok(Math.abs(girls / n - 0.5) < 0.025, 'girls ' + girls / n);
  assert.ok(two / births > 0.016 && two / births < 0.032, 'two eggs ' + two / births);
  assert.ok(split / births > 0.001 && split / births < 0.009, 'split ' + split / births);
});
test('the founders: more grown females than males, every child with its sex chromosomes; off: as before', () => {
  const on = world(), G = grown(on), f = G.filter((a) => a.sex).length;
  assert.ok(f / G.length > 0.5 && f / G.length < 0.75, f + ' of ' + G.length);
  for (const a of on.state().ag) if (a.sp === 0) assert.equal(a.chr, a.sex ? 'XX' : 'XY');
  const H = grown(world({ 'founder-mix': false }));
  assert.ok(H.filter((a) => a.sex).length / H.length <= 0.5);
});
