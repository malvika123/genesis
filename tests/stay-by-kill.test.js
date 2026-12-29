// --stay-by-kill (entry 458): a fed hunter with meat left on its kill keeps to it and eats again; with none left it goes.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function share(K) { // of the first leopard kills of 2 days, how many leopards are within a square of theirs 12 hours on
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'stay-by-kill': K }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0, densMul: 0.4 });
  const T = new Map(); let known = new Set(E.items().bodies), near = 0, n = 0;
  for (let s = 0; s < 144; s++) {
    E.sim();
    const now = E.items().bodies, t = E.state().tick;
    for (const b of now) if (!known.has(b) && b.owner && b.owner.S.n === 'Leopard' && b.meat * b.kgU > 3) T.set(b, t);
    known = new Set(now);
    for (const [b, t0] of T) if (t - t0 === 48 && !b.owner.dead) { n++; if (Math.max(Math.abs(E.dxw(b.owner.x - b.x)), Math.abs(b.owner.y - b.y)) <= 1) near++; }
  }
  return { near, n };
}
test('more leopards are still beside a kill with meat on it half a day later', () => {
  const off = share(0), on = share(3);
  assert.ok(off.n >= 8 && on.n >= 8, 'kills followed: ' + off.n + ', ' + on.n);
  assert.ok(on.near / on.n > off.near / off.n + 0.2, 'near: off ' + off.near + '/' + off.n + ', on ' + on.near + '/' + on.n);
});
