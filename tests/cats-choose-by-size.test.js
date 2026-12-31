// entry 503: the big extinct cats pass up hominins as the living cat of their size, the lion, passes up baboons; the leopard as leopards do
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
test('a cat of a lion\'s size takes apes at the lion\'s share, not the leopard\'s', () => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const seen = {};
  for (const a of E.state().ag) if (a.sp === 2 && a.S.look === 'Big cat') seen[a.S.n] = a.S;
  assert.ok(seen.Homotherium && seen.Leopard, Object.keys(seen).join());
  for (const n in seen) assert.equal(seen[n].homAvoid, seen[n].mass > 75 ? 0.3 : 0.55, n);
});
