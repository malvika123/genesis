// entry 504: a young one eats by the size of its mouth and its teeth, and goes alone only as far as its legs take it
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (o) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, ...o }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
const at = (E, years) => { const a = E.state().ag.find((o) => o.sp === 0 && o.sex); a.age = years * E.TY; a.gp = a.age; a.gk = 0; a.gkE = 0; return a; };
// store units of ripe fruit it can take in over a day of feeding as long as chimpanzees do (304 minutes, about 20 steps); it burns about dE a day
const day = (E, a) => 20 * E.young().eatCap(a, 1e9, 12.2, null);
test('a baby cannot eat its day\'s need, a grown ape can', () => {
  const E = world({}), Y = E.young();
  let a = at(E, 0.3); assert.equal(Y.mouthOf(a), 0);
  a = at(E, 0.5); const half = day(E, a);
  a = at(E, 1); const one = day(E, a);
  a = at(E, 25); const grown = day(E, a);
  assert.ok(half < 0.15 * grown, half + ' of ' + grown); assert.ok(one < 0.5 * grown && one > half);
  assert.ok(Y.mouthOf(a) > 0.7 && Y.mouthOf(a) < 1.2);
});
test('without the switch every mouth is a grown one', () => {
  const E = world({ 'young-body': false }); for (const y of [0.3, 1, 25]) assert.equal(E.young().mouthOf(at(E, y)), 1);
});
test('legs come with age', () => {
  const Y = world({}).young(), E = world({}); let last = -1;
  for (const y of [0.3, 0.5, 1, 3, 5]) { const l = E.young().legsOf(at(E, y)); assert.ok(l > last || l === 0); last = l; }
  assert.equal(E.young().legsOf(at(E, 0.3)), 0); assert.equal(last, 1);
});
