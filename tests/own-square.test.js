// --own-square (entry 479): a hunter in an ape's own square is sensed; not when asleep, not a gelada a founder knows, not with the switch off.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function strongest(on, kind, asleep = false) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'own-square': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 4; s++) E.sim();
  const ag = E.state().ag, G = E.grid(), ape = ag.find((a) => a.sp === 0 && a.age > 20 * E.TY), other = ag.find((a) => !a.dead && kind(a));
  for (const a of ag) if (a !== ape && a !== other && a.sp !== 0) a.dead = true; // nothing else to see
  other.x = other._px = ape.x; other.y = other._py = ape.y; other.act = 0;
  (G[ape.y * 100 + ape.x] || (G[ape.y * 100 + ape.x] = [])).push(other);
  ape.asleep = asleep; ape.act = 8; ape.per.fill(1);
  ape.xi.fill(0);
  E.sense(ape, ape.xi, false);
  let p = 0;
  for (let q = 0; q < 8; q++) p = Math.max(p, ape.xi[q * E.NCH + 5]);
  return p;
}
const leopard = (a) => a.S.n === 'Leopard', gelada = (a) => a.S.n === 'Theropithecus';
test('a leopard in its own square is seen', () => assert.ok(strongest(true, leopard) > 0.25));
test('not asleep, not a harmless kind it knows, not with the switch off', () => {
  assert.equal(strongest(true, leopard, true), 0);
  assert.equal(strongest(true, gelada), 0);
  assert.equal(strongest(false, leopard), 0);
});
