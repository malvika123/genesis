// The zone that holds hunters at their real density around the hominins is a DISTANCE (about 4.5 km: the globe's 3x3 squares, entry
// 133), so in the valley's 250 m squares it is 18 squares, not the globe's 1.
//
// The bug (found 27 Dec 2026, entry 407): SOC.densZone defaulted to 1 everywhere, and the real-world preset never set --dens-zone, so in
// the valley hunters were held within 250 m of each hominin, any hunter more than about 1 km from all of them was set aside, and newcomers
// walked in right beside them. Entry 406 measured 7.6 attacks per ape a year against a real 0.3-0.6 (Boesch 1991).
//
// What is checked: a newcomer never appears closer than 60% of the zone to a hominin (src/creatures.js realDensities: `near`), which in
// the valley is 10 squares = 2.5 km. With --dens-zone 1 typed (the old value) newcomers do appear within 2 squares, so this test fails
// on the old behaviour.
//
// Every world here runs on the real year (yearDays: 365), never the 3-day year.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

const VALLEY = { W: 100, H: 120, lat: -0.122 };

// the nearest hominin to each hunter newcomer at the step it first appears, in squares (Chebyshev, wrap-aware across x)
function newcomerGaps(extra, days) {
  const E = createEngine({ valley: VALLEY, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, 'hunters-walk-in': false, ...extra }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const seen = new Set(), gaps = [];
  for (const a of E.state().ag) seen.add(a.id);
  for (let s = 0; s < days * E.DAY; s++) {
    E.sim();
    const ag = E.state().ag, hs = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
    for (const a of ag) {
      if (seen.has(a.id)) continue;
      seen.add(a.id);
      if (a.sp !== 2 || !a.newcomer || !hs.length) continue;
      gaps.push(Math.min(...hs.map((h) => Math.max(Math.abs(E.dxw(h.x - a.x)), Math.abs(h.y - a.y)))));
    }
  }
  return gaps;
}

test('valley: hunter newcomers arrive at least 2.5 km (10 squares) from every hominin', () => {
  const g = newcomerGaps({}, 3);
  assert.ok(g.length > 0, 'some newcomers arrived');
  assert.ok(Math.min(...g) >= 10, 'nearest newcomer was ' + Math.min(...g) + ' squares from a hominin');
});

test('valley with the old --dens-zone 1: newcomers walk in beside the hominins (the bug this guards)', () => {
  const g = newcomerGaps({ 'dens-zone': 1, 'dens-mul': 20 }, 2); // so small a zone wants few hunters: twenty times the density, so some come; where they come in is what is tested
  assert.ok(g.length > 0, 'some newcomers arrived');
  assert.ok(Math.min(...g) <= 2, 'nearest newcomer was ' + Math.min(...g) + ' squares');
});
