// --guess-dens-mul scales only the extinct hunters' stand-in densities (entry 443); leopards and hyenas keep their measured ones.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const count = (mul) => {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'guess-dens-mul': mul }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 2 * E.DAY; s++) E.sim();
  const c = {}; for (const a of E.state().ag) if (a.sp === 2 && !a.dead && !a.gone) c[a.S.n] = (c[a.S.n] || 0) + 1;
  return { c, used: !!globalThis.__USED.guessDensMul };
};
test('only the guessed kinds are scaled', () => {
  const lo = count(0), hi = count(1);
  const ext = (o) => (o.c.Dinofelis || 0) + (o.c.Homotherium || 0) + (o.c['Sabre-tooth'] || 0);
  assert.ok(ext(hi) > 0, 'extinct cats present at 1');
  assert.strictEqual(ext(lo), 0, 'none at 0');
  assert.ok((lo.c.Leopard || 0) > 0 && (hi.c.Leopard || 0) > 0, 'leopards in both');
  assert.ok(lo.used && !hi.used);
});
