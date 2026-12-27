// --alarm-call (entry 421): an inborn pull to scream at a hunter in sight (Crockford et al. 2012), and a stalking cat called at from
// close by gives up there (Zuberbuhler, Jenny & Bshary 1999). ON: apes call at hunters and some stalkers are deterred; OFF: no alarm calls.
// Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

function world(on) {
  globalThis.__USED = {};
  globalThis.__ALM = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, 'alarm-call': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 3 * E.DAY; s++) E.sim();
  const U = globalThis.__USED;
  const r = { pull: U.alarmCall || 0, weighed: U['alarmCall:weighed'] || 0, deterred: U['alarmCall:deterred'] || 0 };
  delete globalThis.__USED; delete globalThis.__ALM;
  return r;
}

test('--alarm-call on: apes are pulled to call at hunters and stalkers weigh the calls; off: never', () => {
  const on = world(true), off = world(false);
  assert.ok(on.pull > 0, 'the pull acted: ' + JSON.stringify(on));
  assert.ok(on.weighed > 0, 'awake stalkers weighed the calls');
  assert.strictEqual(off.pull + off.weighed + off.deterred, 0);
});
