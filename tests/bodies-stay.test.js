// A dead animal does not vanish because others died after it (entry 458). Until 30 Dec 2026 the list of bodies held 400 and dropped the oldest,
// meat and all; with hunters across the whole land that came within about 4 days.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

test('five hundred deaths leave five hundred bodies, and the first can still be found where it fell', () => {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const S = E.state(), h = S.ag.filter((a) => a.sp !== 0 && !a.dead && !S.water[a.y * 200 + a.x]).slice(0, 500), n0 = E.items().bodies.length;
  assert.strictEqual(h.length, 500, 'enough animals to test with');
  for (const a of h) { a.dead = true; a.cause = 'test'; }
  E.sim();
  const B = E.items().bodies;
  assert.ok(B.length - n0 >= 500, B.length - n0 + ' bodies from 500 deaths');
  const b = B.find((o) => o.meat > 0.05);
  assert.ok(E.items().meatAt(b.x, b.y), 'the first is still there to be eaten');
});
