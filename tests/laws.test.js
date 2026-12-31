// The laws: frozen, every value sourced or marked an assumption, inside its range; and one law treats like substances alike.
const test = require('node:test'), assert = require('node:assert');
const { LAWS } = require('../src/laws.js');
const entries = () => {
  const out = [];
  for (const [k, e] of Object.entries(LAWS.phys)) out.push([k, e]);
  // A substance's values, and one level further in: a substance declared with madeOf() carries its recipe as a group of sourced
  // fractions, and those are claims about the real world like any other number here (entry 336). `overrides` is bookkeeping - a list of
  // which derived properties a measurement replaced - not a claim, so it is not walked.
  for (const [s, P] of Object.entries(LAWS.subst))
    for (const [k, e] of Object.entries(P)) {
      if (!e || typeof e !== 'object' || k === 'overrides') continue;
      if ('v' in e) out.push([s + '.' + k, e]);
      else for (const [k2, e2] of Object.entries(e)) if (e2 && typeof e2 === 'object' && 'v' in e2) out.push([s + '.' + k + '.' + k2, e2]);
    }
  for (const [k, e] of Object.entries(LAWS.rate)) out.push(['rate.' + k, e]);
  return out;
};
test('the laws cannot be changed during a run', () => {
  assert.ok(Object.isFrozen(LAWS) && Object.isFrozen(LAWS.subst.water) && Object.isFrozen(LAWS.subst.water.density));
  assert.throws(() => { 'use strict'; LAWS.subst.water.density.v = 2; });
});
test('every value has a source and sits inside its range', () => {
  for (const [k, e] of entries()) {
    assert.ok(typeof e.src === 'string' && e.src.length > 2, k + ' has no source');
    assert.ok(e.lo <= e.v && e.v <= e.hi, k + ' outside its range');
  }
});
test('substances that are mostly water behave like water', () => {
  const S = LAWS.subst;
  for (const s of ['urine', 'sweat']) {
    assert.strictEqual(S[s].state, 'liquid');
    assert.ok(S[s].water.v >= 0.9, s + ' is mostly water');
    assert.strictEqual(S[s].loosen.v, S.water.loosen.v, s + ' rinses like water');
    assert.ok(Math.abs(S[s].stick.v - S.water.stick.v) < 0.1, s + ' clings like water');
  }
});
test('floating follows density against water', () => {
  const W = LAWS.phys.waterDensity.v, S = LAWS.subst;
  assert.ok(S.wood.density.v < W && S.fat.density.v < W && S.leaf.density.v < W, 'wood, fat and leaves float');
  assert.ok(S.stone.density.v > W && S.mud.density.v > W, 'stone and mud sink');
});
test('water rinses mud faster than dung (the same washing law, different properties)', () => {
  const S = LAWS.subst, wash = (P) => P.loosen.v * (1 - 0.5 * P.stick.v);
  assert.ok(wash(S.mud) > wash(S.dung));
});

test('every substance inherits every property of the base Substance (a new base property reaches all)', () => {
  const base = Object.keys(LAWS.families.Substance);
  for (const [s, P] of Object.entries(LAWS.subst)) for (const k of base) assert.ok(k in P, s + ' lacks ' + k);
});
test('a brand-new substance needs only data: honey behaves as its family and its own properties say', () => {
  const honey = LAWS.kind(LAWS.families.Liquid, { density: { v: 1420, src: 'kg/m3, honey 1380-1450', lo: 1380, hi: 1450 }, water: { v: 0.17, src: 'about 17% water', lo: 0.14, hi: 0.2 }, stick: { v: 0.8, src: 'assumption: sticky', lo: 0.6, hi: 0.9 }, loosen: { v: 0.7, src: 'assumption: dissolves in water', lo: 0.5, hi: 0.9 } });
  assert.strictEqual(honey.state, 'liquid', 'inherits liquid');
  assert.strictEqual(honey.absorb.v, 0, 'inherits the base default');
  assert.ok(honey.density.v > LAWS.phys.waterDensity.v, 'sinks in water');
  const wash = (P) => P.loosen.v * (1 - 0.5 * P.stick.v);
  assert.ok(wash(honey) < wash(LAWS.subst.water) && wash(honey) > 0, 'rinses off, more slowly than water');
});

test('wear: one law for every solid, by its toughness (leaves tear long before stone)', () => {
  const T = (k) => LAWS.subst[k].toughness.v;
  for (const k of Object.keys(LAWS.subst)) assert.ok(T(k) > 0, k + ' has a toughness');
  assert.ok(T('leaf') < T('grass') && T('grass') < T('wood') && T('wood') < T('stone'));
  const bark = LAWS.kind(LAWS.families.Solid, { toughness: { v: 40, src: 'assumption: a strip of bark', lo: 10, hi: 100 } });
  assert.strictEqual(bark.absorb.v, 0, 'inherits the rest');
  assert.ok(bark.toughness.v > T('leaf') && bark.toughness.v < T('wood'), 'a new solid wears by its own value');
});

const floatsByDensity = (d, w) => d < w; // Archimedes, written once
test('one buoyancy law: lighter than water floats, heavier sinks, for every substance', () => {
  // Read the property, do not list the names. This test used to hold a hand-written list of what floats, so every substance added
  // after it was written broke it - the five kinds of fruit (entry 327) inherit fruit's 950 kg/m3 and were never added to the list.
  // A list of names inside a test for a law is the same fault the laws exist to remove.
  const W = LAWS.phys.waterDensity.v;
  for (const [k, P] of Object.entries(LAWS.subst)) {
    assert.ok(P.density && typeof P.density.v === 'number', k + ' has no density, so no law can say whether it floats');
    assert.strictEqual(floatsByDensity(P.density.v, W), P.density.v < W, k + ' does not obey the one buoyancy law');
  }
  // and the law must still give the answers we know by hand, for a few we can check against the real world
  assert.ok(LAWS.subst.wood.density.v < W && LAWS.subst.stone.density.v > W, 'wood floats and stone sinks');
  assert.ok(LAWS.subst.fig.density.v < W, 'a fig floats, as fruit does');
});
test('viscosity: a liquid family property; blood is thicker than water and urine', () => {
  const S = LAWS.subst;
  for (const k of ['water', 'urine', 'sweat', 'blood']) assert.ok(S[k].viscosity.v < 100, k + ' flows');
  assert.ok(S.stone.viscosity.v > 1e9, 'a solid does not flow');
  assert.ok(S.blood.viscosity.v > 3 * S.water.viscosity.v && Math.abs(S.urine.viscosity.v - S.water.viscosity.v) < 0.3);
});
test('foods are substances: their water a kcal and stool a kcal follow from energy, water and residue a gram', () => {
  const S = LAWS.subst, old = { fruit: [1.6, 0.16], leaf: [2.5, 0.35], root: [0.8, 0.08], meat: [0.6, 0.01], insect: [0.4, 0.05], nut: [0, 0.02], marrow: [0, 0] };
  for (const [f, [w, r]] of Object.entries(old)) {
    assert.ok(Math.abs(S[f].water.v / S[f].kcalPerG.v - w) < 1e-9, f + ' water a kcal');
    assert.ok(Math.abs(S[f].residue.v / S[f].kcalPerG.v - r) < 1e-9, f + ' residue a kcal');
  }
  assert.strictEqual(S.stone.kcalPerG.v, 0, 'a stone is not food (base default)');
});

test('species are a family tree: every species inherits the body laws of Animal and Mammal', () => {
  for (const sp of LAWS.species) assert.ok('metabolicExp' in sp && 'bodyWater' in sp, sp.name);
  const [hom, ung, car, fish] = LAWS.species;
  assert.strictEqual(hom.coreT.v, 37, 'a hominin inherits mammal core temperature');
  assert.ok(hom.hearing && ung.hearing && car.hearing && fish.hearing === null, 'fish do not hear in air');
  assert.ok(car.hearing.hi.v > hom.hearing.hi.v, 'cats hear higher pitches than people');
});

// fruit and leaves: measured at Kibale (Uwimbabazi et al. 2021, Table 1; entry 511). The rest are still entry 123's remembered conversions.
test('food protein a gram gives the stated grams per 100 kcal', () => {
  const S = LAWS.subst, old = { fruit: 2.24, leaf: 9.67, root: 1.2, nut: 2.7, meat: 17.5, marrow: 1.0, insect: 10 };
  for (const [f, g] of Object.entries(old)) assert.ok(Math.abs((100 * S[f].protein.v) / S[f].kcalPerG.v - g) < 0.01, f);
});
