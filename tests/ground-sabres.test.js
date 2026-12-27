// --ground-sabres (entry 422, a test arm): Megantereon and Dinofelis, climbers only by assumption, do not climb. ON: no attack by them
// on an ape up a tree; OFF: they may climb, as before. Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

function world(on) {
  globalThis.__USED = {};
  globalThis.__PK = [];
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, 'ground-sabres': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 4 * E.DAY; s++) E.sim();
  const r = { weighed: globalThis.__USED['groundSabres:weighed'] || 0, upBySabre: globalThis.__PK.filter((t) => t.up && (t.hunter === 'Sabre-tooth' || t.hunter === 'Dinofelis')).length };
  delete globalThis.__USED; delete globalThis.__PK;
  return r;
}

test('--ground-sabres on: Megantereon and Dinofelis never attack an ape up a tree; off: no marks', () => {
  const on = world(true), off = world(false);
  assert.ok(on.weighed > 0, 'weighed for the two cats');
  assert.strictEqual(on.upBySabre, 0, 'no attack up a tree by them');
  assert.strictEqual(off.weighed, 0);
});
