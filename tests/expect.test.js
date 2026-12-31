// --expect (entry 492): each brain learns what usually follows from what it does, and is puzzled when that fails.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function day(on) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, expect: on, 'walk-out': false /* a wall is needed here: with it the ape just leaves the land */ }).cfg, valley: true, openValley: false, people: 25, spinupDays: 0 });
  let n = 0, often = 0;
  for (let s = 0; s < 96; s++) { E.sim(); for (const a of E.state().ag) if (a.sp === 0 && !a.asleep) { n++; if (a.puz > 0.3) often++; } }
  // one ape with a strong habit of walking east, against the end of the land, with a life of walking behind it
  const T = E.state().ag.find((a) => a.sp === 0 && a.age > a.S.mat && !a.kid), o = E.IB + 11, w = T.lw[o];
  if (T.exN) T.exN[0] = 400;
  T.x = 99; T.up = false; T.asleep = false; let east = 0, awake = 0, top = 0; const e0 = T.e;
  for (let s = 0; s < 60; s++) { T.lw[o] = w + 12; T.sl = Math.min(T.sl, 0.4); T.w = Math.max(T.w, 60); T.e = 80; E.sim(); if (T.asleep) continue; awake++; if (T.act === 0) east++; top = Math.max(top, T.puz || 0); }
  return { ordinary: often / n, east: east / awake, top };
}
test('at a wall it grows puzzled and tries other things; in ordinary life it seldom is; off: it pushes on', () => {
  const on = day(true), off = day(false);
  assert.equal(off.top, 0);
  assert.ok(on.top > 0.4, 'puzzled at the wall: ' + on.top);
  assert.ok(on.east < off.east - 0.2, 'keeps pushing ' + on.east.toFixed(2) + ' against ' + off.east.toFixed(2));
  assert.ok(on.ordinary < 0.1, 'puzzled in ordinary life: ' + on.ordinary.toFixed(3));
});
