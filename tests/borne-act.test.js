// Entry 489: a carried young one learns nothing from walking or climbing its own body did not do, and gets no joy of play from it; on its own feet it does.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
test('no credit for steps never taken', () => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let borne = 0, own = 0;
  for (let s = 0; s < 96; s++) {
    E.sim();
    for (const a of E.state().ag) {
      if (a.sp !== 0 || a.dead) continue;
      if (a.borneAct) { borne++; assert.ok(a.act < 8 || a.act === E.A_CLIMB); assert.ok(a.play !== 1, a.name + ' enjoyed a step never taken'); assert.ok(!(a.path || []).some((m) => m.x === a.xi)); }
      else if (a.act < 8) own++;
      if (a.age < 2 * E.TY && a.mem) for (const m of a.mem) assert.ok(!(m.act < 8 || m.act === E.A_CLIMB), a.name + ' dreams of walking it never did');
    }
  }
  assert.ok(borne > 50 && own > 50, borne + ' ' + own);
});
// 31 Dec 2026 (found in entry 504): a newborn that had only ever been carried has no path of its own; a good surprise then crashed the world
test('a baby with nothing of its own to look back on can still be glad', () => {
  const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const B = E.state().ag.filter((a) => a.sp === 0 && a.mom && E.carried(a)); let glad = 0;
  for (let k = 0; k < 150; k++) { for (const a of B) { a.path = undefined; if (k % 10 === 5) a.e = 30; } E.sim(); if (k % 10 === 5) for (const a of B) { a.e = 100; glad++; } }
  assert.ok(B.length && glad);
});
