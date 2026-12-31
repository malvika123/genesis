// A hunter cannot pick a carried infant off its mother (fix, entry 439): before, 10 of 11 tries at children under 4 on seed 11 in 25
// days were at infants being carried (data/findings/438-how-children-die/carried-seed11.txt).
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
test('no hunter try is ever at an infant being carried', () => {
  globalThis.__PK = [];
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 6 * E.DAY; s++) {
    // the test brings the leopards to the apes (as in attack-scream.test.js), or it could wait weeks for one; what they do there is their own choice
    if (s % 4 === 0) { const L = E.state().ag.filter((a) => a.sp === 2 && !a.dead && a.S.n === 'Leopard').slice(0, 6), P = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone && a.kid && !a.kid.dead); L.forEach((c, k) => { const p = P[(s / 4 + k) % P.length]; if (p) { c.x = p.x; c.y = p.y; c.e = 30; c.gut = 0; } }); }
    E.sim();
  }
  const P = globalThis.__PK; globalThis.__PK = undefined;
  assert.ok(P.length > 0, 'hunters tried hominins');
  assert.strictEqual(P.filter((p) => p.carried).length, 0);
});

// Only a mother's latest young is carried (fix, entry 439): with carrying to 4 years an older child under 4 was held still but never moved
// with her, and children of 2 died of thirst 11 squares from their mother (data/findings/439-carried-to-four, seed 12).
test('an older child is not carried once a younger one is born, and every carried infant is with its mother', () => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(12);
  E.reset({ ...X.fromArgs({ ...R.ON, 'carry-age': 4 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const TY = 365 * E.DAY, hum = () => E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  // founding families are now spaced (entry 439), so the case is made by hand: a mother whose older child is 3 and younger 0.5
  const mom = hum().find((m) => m.kid && hum().some((o) => o.mom === m && o !== m.kid));
  assert.ok(mom, 'seed 12 has a mother with two young');
  const older = hum().find((o) => o.mom === mom && o !== mom.kid);
  older.age = 3 * TY; mom.kid.age = 0.5 * TY;
  assert.strictEqual(E.carried(mom.kid), true);
  assert.strictEqual(E.carried(older), false);
  for (let s = 0; s < 2 * E.DAY; s++) {
    E.sim();
    for (const a of hum()) if (E.carried(a)) assert.ok(a.x === a.mom.x && a.y === a.mom.y, 'a carried infant is where its mother is');
  }
});
