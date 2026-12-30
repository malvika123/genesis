// --walk-out (entry 493): an ape that walks beyond the land we watch has left it: not dead, not alive to us, and never held by a wall. And what it
// holds in mind moves with the land when the window moves.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (on) => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'walk-out': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
};
test('an ape walking on at the edge leaves, uncounted among the dead; off: it stands at the wall', () => {
  for (const on of [true, false]) {
    const E = world(on), T = E.state().ag.find((a) => a.sp === 0 && a.age > a.S.mat && !a.kid), o = E.IB + 11, w = T.lw[o];
    E.sim(); T.x = 99; T.up = false; T.asleep = false;
    for (let s = 0; s < 12; s++) { T.lw[o] = w + 60; T.sl = 0; T.e = T.w = 90; E.sim(); }
    const st = E.state(), here = st.ag.includes(T);
    if (on) { assert.ok(!here, 'still standing at the wall'); assert.ok(!T.dead); assert.equal(st.LEFT.length, 1); assert.equal(st.LEFT[0].name, T.name); }
    else { assert.ok(here && T.x === 99); assert.equal(st.LEFT.length, 0); }
  }
});
test('danger places, last company and all else held in mind move with the land', () => {
  const E = world(true), T = E.state().ag.find((a) => a.sp === 0 && a.age > a.S.mat);
  E.sim();
  T.td = [{ x: T.x + 3, y: T.y + 1, s: 0.8 }]; T.cx = T.x - 2; T.cy = T.y; T.mw = { x: T.x + 1, y: T.y };
  const x0 = T.x, y0 = T.y; E.shiftWindow(5, 3);
  assert.equal(T.x, x0 - 5); assert.equal(T.y, y0 - 3);
  assert.equal(T.td[0].x - T.x, 3); assert.equal(T.td[0].y - T.y, 1); assert.equal(T.cx - T.x, -2); assert.equal(T.mw.x - T.x, 1);
});
