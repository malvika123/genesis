// --surprise (entry 420): a stalking hunter does not go at prey that is awake and has seen a hunter in the last half hour, and moves
// elsewhere; coursers are unaffected (FitzGibbon 1994). ON: prey sightings are recorded and spotted stalkers turn away; OFF: never.
// Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

function world(on) {
  globalThis.__USED = {};
  globalThis.__SUR = {};
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, surprise: on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 3 * E.DAY; s++) E.sim();
  const r = { used: globalThis.__USED.surprise || 0, weighed: globalThis.__USED['surprise:weighed'] || 0, sur: globalThis.__SUR };
  delete globalThis.__USED; delete globalThis.__SUR;
  return r;
}

test('--surprise on: stalkers are turned away by prey that saw them; off: never', () => {
  const on = world(true), off = world(false);
  assert.ok(on.weighed > 0, 'weighed for awake stalkers');
  assert.ok(on.used > 0, 'a spotted stalker turned away at least once: ' + JSON.stringify(on.sur));
  assert.strictEqual(off.used + off.weighed, 0);
});

test('--surprise: only stalkers carry the mark - the leopard, the sabre-tooth and Dinofelis; not Homotherium nor hyenas', () => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  const S = E.SP || {};
  const kinds = Object.values(S).filter((k) => k && k.sp === 2);
  const stalk = kinds.filter((k) => k.stalk).map((k) => k.n).sort();
  if (kinds.length) {
    assert.deepStrictEqual(stalk.filter((n) => ['Leopard', 'Sabre-tooth', 'Dinofelis'].includes(n)).length, stalk.length);
    assert.ok(!stalk.includes('Homotherium') && !stalk.includes('Hyena'));
  }
});
