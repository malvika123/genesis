// --dusk-tree (entry 418): as the light falls, a grown ape on the ground with no climbable tree in its square is drawn to the nearest one
// within 1 km. ON: the pull is weighed at dusk; OFF: never. And it does what it is for: fewer grown apes are asleep on the ground at
// night in the first nights of seed 11. Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

function world(on, days) {
  globalThis.__USED = {};
  globalThis.__DT = { pulled: 0 };
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-tree': on, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let ground = 0;
  for (let s = 0; s < days * E.DAY; s++) {
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone && a.age >= a.S.mat && a.asleep && !a.up && E.isNightAt(a.x)) ground++;
  }
  const r = { pulled: globalThis.__DT.pulled, used: globalThis.__USED.duskTree || 0, ground };
  delete globalThis.__DT; delete globalThis.__USED;
  return r;
}

test('--dusk-tree on: grown apes are drawn to a tree at dusk and fewer sleep on the ground; off: never drawn', () => {
  const on = world(true, 4), off = world(false, 4);
  assert.ok(on.used > 0 && on.pulled > 0, 'weighed at dusk: ' + on.pulled);
  assert.strictEqual(off.pulled, 0);
  assert.ok(on.ground < off.ground, 'grown ape-steps asleep on the ground at night: on ' + on.ground + ', off ' + off.ground);
});
