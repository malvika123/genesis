// --small-game (entry 461): small animals live on the land at counted densities, are met by walking, and none appears or vanishes unbooked.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (on) => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'small-game': on, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
};
const sum = (p) => p.reduce((t, q) => t + q, 0);
test('the land holds them at the counted densities, and off it holds none', () => {
  const g = world(true).smallGame(), n = g.SMALLCAP[1].filter((q) => q > 0).length * 0.0625;
  [1000, 16, 50].forEach((d, c) => assert.ok(Math.abs(sum(g.SMALL[c]) / n / d - 1) < 0.02, g.SMALLKINDS[c].n + ' ' + sum(g.SMALL[c]) / n));
  assert.equal(world(false).smallGame().SMALL, null);
});
test('one that stands still meets none; walking meets them; a caught one leaves the count and lies there as meat', () => {
  const E = world(true), g = E.smallGame(), S = E.state(), a = S.ag.find((o) => o.sp === 0 && o.age > 20 * E.TY);
  const met = () => sum(g.SMALLSTAT.met);
  for (const o of S.ag) if (o !== a) o.asleep = true;
  a.asleep = a.up = false;
  for (let k = 0; k < 50; k++) g.smallGameTick();
  assert.equal(met(), 0);
  const x0 = a.x, dry = (x) => !S.water[a.y * 100 + x];
  for (let k = 0; k < 400; k++) { a.x = a.x === x0 && dry(x0 + 1) ? x0 + 1 : a.x === x0 ? x0 - 1 : x0; g.smallGameTick(); }
  assert.ok(met() > 20, 'met ' + met());
  a.smet = 1;
  const before = sum(g.SMALL[1]), b0 = E.state().BODIES ? E.state().BODIES.length : null;
  let got = false;
  for (let k = 0; k < 200 && !got; k++) { a.smet = 1; got = g.smallTry(a); }
  assert.ok(got);
  assert.ok(Math.abs(before - sum(g.SMALL[1]) - 1) < 0.05, 'one hare fewer');
  if (b0 !== null) assert.equal(E.state().BODIES.length, b0 + 1);
});
test('the books balance over days and when the window moves with the band', () => {
  const E = world(true);
  const ok = () => { const g = E.smallGame(), s = g.SMALLSTAT; for (let c = 0; c < 3; c++) { const want = s.start[c] + s.grown[c] + s.window[c] - s.caught[c], is = sum(g.SMALL[c]); assert.ok(Math.abs(want - is) < Math.max(1, is * 1e-3), c + ': ' + want + ' against ' + is); } };
  for (let k = 0; k < 96; k++) E.sim();
  const met = sum(E.smallGame().SMALLSTAT.met);
  ok();
  assert.ok(E.smallGame().shiftWindow(3, 2) !== false, 'the window moved');
  assert.equal(sum(E.smallGame().SMALLSTAT.met), met, 'the tally is kept');
  ok();
});
