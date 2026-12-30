// entry 464. --viable-birth: a starving mother near her day bears a live young one; early on, or with the switch off, it is lost.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function starve(on, daysLeft) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'viable-birth': on, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const t = E.state().ag.filter((o) => o.sp === 0), f = t.find((o) => o.sex && o.age > 20 * E.TY), m = t.find((o) => !o.sex && o.age > 20 * E.TY), kids = [];
  f.e = 2;
  f.preg = { due: E.state().tick + daysLeft * 96, dad: m, gen: 1, young: [{ sex: 1, g: f.g }], cost: 22 };
  E.pregnancy(f, kids);
  return { kids, f };
}
test('one day before its day it is born and she still has something left; two months before, it is lost', () => {
  const r = starve(true, 1);
  assert.equal(r.kids.length, 1);
  assert.ok(r.f.e > 0, 'left ' + r.f.e);
  assert.equal(starve(true, 60).kids.length, 0);
  assert.equal(starve(false, 1).kids.length, 0);
});
