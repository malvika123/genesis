// entry 466: weaned founders start knowing one real, lasting water; an ape chewing on nothing is pushed off even when nowhere has paid.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (o) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, ...o }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
test('founders know real water; without the switch they know none', () => {
  const on = world({ 'founders-water': true }), S = on.state(), g = S.ag.filter((a) => a.sp === 0 && a.age > 6 * on.TY);
  for (const a of g) assert.ok(a.mw && on.drinkable(a.mw.y * 100 + a.mw.x), a.name);
  for (let k = 0; k < 10; k++) on.sim();
  assert.ok(g.every((a) => a.mw), 'still remembered');
  assert.ok(world({ 'founders-water': false }).state().ag.every((a) => a.sp !== 0 || !a.mw));
});
test('an empty spot is left, with the switch only', () => {
  for (const on of [true, false]) {
    const E = world({ 'empty-patch': on }), a = E.state().ag.find((o) => o.sp === 0 && o.age > 20 * E.TY);
    a.act = 9; a.fgAll = 0;
    let g = 0;
    for (let k = 0; k < 8; k++) { a._got = 0; a.act = 9; g = E.giveUpOf(a); }
    assert.equal(g, on ? 1 : 0);
  }
});
