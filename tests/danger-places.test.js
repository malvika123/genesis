// --danger-places (entry 446): a hominin remembers where it was frightened, feels it there, and shies from it as from a hunter in sight.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(on, days) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'danger-places': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < days * E.DAY; s++) E.sim();
  return E;
}
test('on: frightened apes keep places, the memory is weighed and fades; off: nothing', () => {
  const E = world(true, 12);
  const kept = E.state().ag.filter((a) => a.sp === 0 && a.td && a.td.length);
  assert.ok(globalThis.__USED['dangerPlaces:weighed'], 'the rule was consulted');
  assert.ok(globalThis.__USED.dangerPlaces && kept.length > 0, 'some ape remembers a frightening place: ' + kept.length);
  for (const a of kept) for (const o of a.td) assert.ok(o.s >= 0.03 && o.s <= 1, 'strength in range');
  const D = E.danger();
  const a = kept[0], o = a.td[0];
  assert.ok(D.dangerAt(a, o.x, o.y) >= o.s, 'felt at the place itself');
  assert.equal(D.dangerAt(a, o.x + 10, o.y + 10) > 0 && !a.td.some((p) => Math.hypot(p.x - o.x - 10, p.y - o.y - 10) <= 1.5), false, 'not felt far away');
  world(false, 4);
  assert.ok(!globalThis.__USED.dangerPlaces && !globalThis.__USED['dangerPlaces:weighed'], 'off: unused');
});
test('a remembered place fades with the same time constant as a food trace', () => {
  const E = world(true, 0);
  const a = E.state().ag.find((x) => x.sp === 0 && !x.dead);
  a.td = [{ x: a.x + 3, y: a.y, s: 1 }];
  // one day of the real world: the daily fade comes once
  let n = 0;
  const T0 = E.state().tick;
  for (let s = 0; n < 1 && s < E.DAY; s++) { E.sim(); if (a.td.length && a.td[0].s < 1) n++; }
  const s1 = a.td.length ? a.td[0].s : 0;
  assert.ok(s1 < 1 && s1 > 0.98, 'one day fades it by exp(-1/120): ' + s1 + ' after ' + (E.state().tick - T0) + ' steps');
});
