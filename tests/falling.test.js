// Why anything falls (entry 315; the owner, 20 Dec 2026: "we need gravity, like it works, physics, equal everywhere, depending on mass").
// One law for fruit, leaves and branches: a thing holds while what attaches it is stronger than its own weight plus the wind's push. The
// force is m g + half rho Cd A v squared (the standard drag formula); the hold is the substance's attachment strength, weakened as the
// thing ripens, dries or dies. These tests fix the guarantees that make it a law rather than a set of rules: it depends only on mass,
// substance, weakening and wind, and it behaves the same way everywhere.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { clamp: (v, a, b) => Math.max(a, Math.min(b, v)), DAY: 96 }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const L = ctx.LAWS, share = (m, sub, weak, wind) => ctx.fallShare(m, sub, weak, wind);

test('its numbers are registered with sources and ranges', () => {
  for (const k of ['weibullK', 'refFallPerHour']) { const p = L.fall[k]; assert.ok(p.lo < p.hi && p.lo <= p.v && p.v <= p.hi, k); assert.ok(p.src.length > 20, k + ' has no source'); }
  for (const k of ['leaf', 'wood', 'fruit']) assert.ok(L.subst[k].holdN, k + ' has no attachment strength');
  assert.ok(L.phys.airDensity && L.phys.dragCoef, 'the drag formula has no air');
});
test('heavier things fall more, for the same substance and hold', () => {
  assert.ok(share(0.2, L.subst.fruit, 0.5, 0) > share(0.02, L.subst.fruit, 0.5, 0), 'mass does not matter');
});
test('wind brings things down, and more of them the harder it blows', () => {
  const calm = share(0.001, L.subst.leaf, 0.9, 0), breeze = share(0.001, L.subst.leaf, 0.9, 5), gale = share(0.001, L.subst.leaf, 0.9, 12);
  assert.ok(calm < breeze && breeze < gale, 'wind does nothing');
  assert.ok(gale > 10 * calm, 'a gale should strip a dried leaf, not nudge it');
});
test('a sound attachment holds; a weakened one lets go (abscission)', () => {
  assert.ok(share(0.05, L.subst.fruit, 0, 0) < share(0.05, L.subst.fruit, 0.8, 0) / 10, 'ripening makes no difference');
});
test('a thin sheet catches more wind than a compact lump of the same weight', () => {
  // leaves are stated by their area a kilogram (the specific leaf area, a real plant trait); without it a leaf would be nearly windproof
  const leafArea = 0.001 * L.subst.leaf.areaPerKg.v, lumpArea = Math.pow(0.001 / L.subst.wood.density.v, 2 / 3);
  assert.ok(leafArea > 20 * lumpArea, 'a leaf is being treated as a lump');
});
test('nothing falls with no mass, and the share is always a share', () => {
  assert.strictEqual(share(0, L.subst.fruit, 1, 50), 0);
  for (const m of [0.0001, 0.05, 2, 50]) for (const w of [0, 0.5, 1]) for (const v of [0, 5, 30]) {
    const f = share(m, L.subst.wood, w, v);
    assert.ok(f >= 0 && f <= 1 && Number.isFinite(f), 'an impossible share: ' + f);
  }
});

// How anything rots (entry 316): one law, not a rule per thing. Warmth doubles the rate every 10 C (the Q10 rule the carcass rule already
// used) and breakdown needs water, so dry things keep. Each substance states only how long it takes at 20 C when wet.
test('rotting is one law: warmer is faster, drier is slower, frozen stops', () => {
  const d = (sub, T, wet) => ctx.decayShare(L.subst[sub], T, wet, 96);
  assert.ok(d('fruit', 30, 1) > 2 * d('fruit', 10, 1), 'warmth does not speed rotting as the Q10 rule says');
  assert.ok(d('fruit', 30, 0) < d('fruit', 30, 1) / 3, 'dry things rot as fast as wet ones');
  assert.strictEqual(d('fruit', -5, 1), 0, 'things rot while frozen');
  assert.ok(d('meat', 25, 1) > d('leaf', 25, 1) && d('leaf', 25, 1) > d('wood', 25, 1), 'flesh, leaves and wood rot at the same pace');
  for (const sub of ['meat', 'fruit', 'leaf', 'nut', 'wood', 'dung']) assert.ok(L.subst[sub].decayDaysAt20, sub + ' has no rotting time');
});
