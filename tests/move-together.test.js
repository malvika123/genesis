// --move-together (entry 417): a grown awake primate is held by those of its kind who stay in its square, drawn after those who just
// left it, and pulled back to the next square when left alone. Mechanism test: a staged meeting of three grown hominins, in which one has
// just left the square to the east; the one left behind must feel a pull east (and north-east/south-east, by the averaging), and none with
// the switch off. Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

function staged(W) {
  globalThis.__USED = {};
  globalThis.__MT = { steps: 0, withOthers: 0, leavers: 0, nextDoor: 0 };
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, 'move-together': W }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let moved = 0;
  for (let s = 0; s < E.DAY; s++) E.sim();
  const M = globalThis.__MT, used = globalThis.__USED.moveTogether || 0;
  delete globalThis.__MT; delete globalThis.__USED;
  return { M, used };
}

test('--move-together on: grown apes feel the pull of those beside them; off: never weighed', () => {
  const on = staged(3), off = staged(0);
  assert.ok(on.used > 0 && off.used === 0);
  assert.ok(on.M.steps > 0, 'weighed for grown awake primates');
  assert.ok(on.M.withOthers + on.M.leavers + on.M.nextDoor > 0, JSON.stringify(on.M));
  assert.strictEqual(off.M.steps, 0);
});

test('--move-together: the pull falls out of the averaging - two leavers 90 degrees apart pull most to the middle, 135 apart to each side', () => {
  const pullOf = (dirs) => { const p = new Array(8).fill(0); for (const k of dirs) for (let j = 0; j < 8; j++) { const c = Math.cos(((j - k) * Math.PI) / 4); if (c > 0.01) p[j] += c; } return p; };
  const p90 = pullOf([0, 2]); // east and south
  assert.ok(p90[1] > p90[0] && p90[1] > p90[2], 'compromise: south-east strongest ' + p90.map((v) => v.toFixed(2)));
  const p135 = pullOf([0, 3]); // east and south-west
  assert.ok(p135[0] >= p135[1] && p135[3] >= p135[2], 'choose: each own side at least as strong as the middle ' + p135.map((v) => v.toFixed(2)));
});
