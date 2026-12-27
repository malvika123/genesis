// Entry 412, each switch checked ON and OFF so none can pass with the feature removed:
//   --help-cry      a grown hominin hearing a cry of pain from someone it cares for is drawn toward it (Boesch 1991)
//   --hurt-retreat  a hunter struck by a hominin backs away from where the blow came from
//   --solo-hunt     a leopard gets no 'pack' help from another leopard beside it
// Real year only (yearDays: 365).
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const VALLEY = { W: 200, H: 240, lat: -0.122 };

function run(over, days) {
  globalThis.__RSC = { pulled: 0, atk: 0 };
  globalThis.__PK = [];
  globalThis.__USED = {};
  const E = createEngine({ valley: VALLEY, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, ...over }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  // follow each struck hunter: where it was struck, and how far it is from there 4 steps later
  const moved = [];
  const watch = new Map();
  for (let s = 0; s < days * E.DAY; s++) {
    E.sim();
    const tick = E.state().tick;
    for (const a of E.state().ag) {
      if (a.sp !== 2 || a.dead) continue;
      if (a.hurtT === tick - 1 && !watch.has(a)) watch.set(a, { t: tick, x: a.hurtX, y: a.hurtY });
      const w = watch.get(a);
      if (w && tick - w.t === 4) { moved.push(Math.max(Math.abs(E.dxw(a.x - w.x)), Math.abs(a.y - w.y))); watch.delete(a); }
    }
  }
  const r = { rsc: { ...globalThis.__RSC }, pk: globalThis.__PK.slice(), used: { ...globalThis.__USED }, moved };
  delete globalThis.__RSC; delete globalThis.__PK; delete globalThis.__USED;
  return r;
}

test('--help-cry on: hominins are drawn toward a cared-for one in pain; off: never', () => {
  const on = run({ 'help-cry': true }, 4), off = run({ 'help-cry': false }, 4);
  assert.ok(on.rsc.pulled > 0, 'pulled toward a cry ' + on.rsc.pulled + ' times');
  assert.strictEqual(off.rsc.pulled + off.rsc.atk, 0);
  assert.ok(!off.used.helpCry && !off.used['helpCry:weighed']);
});

test('--solo-hunt on: no leopard attack counts another leopard as help', () => {
  const on = run({ 'solo-hunt': true }, 4);
  const leo = on.pk.filter((t) => t.hunter === 'Leopard');
  assert.ok(leo.every((t) => t.pack === 0), 'leopard tries with pack help: ' + leo.filter((t) => t.pack > 0).length);
});

// Struck hunters are rare in a few days, so the blow is staged: after a day, every awake hunter is given the state a blow leaves (pain 0.8,
// struck this step from the square to its west), and we see how far east it has gone an hour later.
test('--hurt-retreat on: a struck hunter moves away from where the blow came from; off: it does not', () => {
  const east = (on) => {
    globalThis.__USED = {};
    const E = createEngine({ valley: VALLEY, yearDays: 365 });
    E.setSeed(11);
    E.reset({ ...X.fromArgs({ ...R.ON, 'hurt-retreat': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
    for (let s = 0; s < E.DAY; s++) E.sim();
    const st = E.state(), hs = st.ag.filter((a) => a.sp === 2 && !a.dead && !a.asleep), x0 = new Map();
    for (const h of hs) { h.hurtT = st.tick; h.hurtX = h.x - 1; h.hurtY = h.y; h.painA = 0.8; x0.set(h, h.x); }
    for (let s = 0; s < 4; s++) E.sim();
    const d = hs.filter((h) => !h.dead).map((h) => E.dxw(h.x - x0.get(h)));
    const used = globalThis.__USED.hurtRetreat || 0;
    delete globalThis.__USED;
    return { n: d.length, mean: d.reduce((s, v) => s + v, 0) / d.length, used };
  };
  const on = east(true), off = east(false);
  assert.ok(on.n > 5, 'awake hunters: ' + on.n);
  assert.ok(on.used > 0 && off.used === 0);
  assert.ok(on.mean > off.mean + 0.5, 'squares moved away from the blow in an hour: on ' + on.mean.toFixed(2) + ', off ' + off.mean.toFixed(2));
});
