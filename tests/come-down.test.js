// --come-down (entry 485): what lies on the ground is used on the ground; what the tree holds is taken where it sits.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const N = { 9: 'eat', 10: 'drink', 13: 'attack' };
function count(on) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'come-down': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const c = { eat: 0, drink: 0, attack: 0, down: 0 };
  for (let s = 0; s < 96 * 2; s++) {
    const b = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.up).map((a) => [a, a.kcd, a.w, a.e]);
    E.sim();
    for (const [a, k, w, e] of b) {
      const n = N[a.act];
      if (!n || a.dead) continue;
      const did = n === 'attack' ? a.kcd > k : n === 'drink' ? a.w > w : a.e > e;
      if (!did) continue;
      if (a.up) c[n]++; else c.down++;
    }
  }
  return c;
}
test('on: no strike at the ground from a tree, meals in the tree still work, and some climb down; off: they reach the ground from the treetop', () => {
  const on = count(true), off = count(false);
  assert.equal(on.attack, 0); assert.ok(on.drink <= 2, 'only from hollows: ' + on.drink); assert.ok(on.eat > 0, 'fruit and leaves up the tree'); assert.ok(on.down > 0);
  assert.ok(off.drink > 10 && off.attack > 5, JSON.stringify(off));
});
