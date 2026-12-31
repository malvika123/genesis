// --clean-miss (entry 474): of failed attacks on hominins about a third wound; off, none are clean; other prey and other attackers are not touched by it.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (on) => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'clean-miss': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
};
const cat = { sp: 2 }, ape = { sp: 0 }, share = (E, a, t) => { let n = 0; for (let i = 0; i < 4000; i++) if (E.cleanMiss(a, t)) n++; return n / 4000; };
test('on: about two thirds of failed attacks on a hominin leave it untouched; antelope and hominin attackers are as before', () => {
  const E = world(true), s = share(E, cat, ape);
  assert.ok(Math.abs(s - 0.68) < 0.04, 'clean share ' + s);
  assert.equal(share(E, cat, { sp: 1 }), 0);
  assert.equal(share(E, ape, ape), 0);
});
test('off: none', () => assert.equal(share(world(false), cat, ape), 0));
test('a failed attack ends the meeting: that hunter tries no hominin again for a day', () => {
  globalThis.__PK = [];
  const E = world(true);
  let seen = 0, failed = 0;
  for (let s = 0; s < 96 * 5; s++) {
    // the test brings hungry leopards to the apes, or it could wait weeks for one; what they do there is their own choice
    if (s % 4 === 0) { const L = E.state().ag.filter((a) => a.sp === 2 && !a.dead && a.S.n === 'Leopard').slice(0, 8), P = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone); L.forEach((c, k) => { const p = P[(s / 4 + k) % P.length]; if (p) { c.x = p.x; c.y = p.y; c.e = 30; c.gut = 0; } }); }
    const cd = new Map(E.state().ag.filter((a) => a.sp === 2).map((a) => [a, a.homCd || 0]));
    E.sim();
    for (const [a, was] of cd) if ((a.homCd || 0) > was && was > s + 1) assert.fail('tried again ' + (was - s) + ' steps early');
    for (; seen < globalThis.__PK.length; seen++) if (/missed/.test(globalThis.__PK[seen].res)) failed++;
  }
  delete globalThis.__PK;
  assert.ok(failed > 0, 'no failed attack in 5 days');
});
