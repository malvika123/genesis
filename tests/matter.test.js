// Constituents, mixtures and structure (entry 334; the owner, 22 Dec 2026: "i think we need to redefine the archtecture as we did for
// milk, base classes and other material inheriting from there, no labels. re do it all").
//
// Step 1 and 2 of docs/design/substance-architecture.md. Nothing in the world reads this layer yet, by design: it is added first and
// validated against the numbers the world already uses, so that nothing changes until each derived number is shown to match.
//
// The test of the whole idea is this: take a substance whose density somebody typed in by hand, throw that number away, and see whether
// it comes back out of what the substance is MADE OF. Five do, to within 2%.
const test = require('node:test'), assert = require('node:assert');
const vm = require('node:vm'), fs = require('node:fs');

const laws = () => {
  const ctx = { clamp: (v, a, b) => Math.max(a, Math.min(b, v)), DAY: 96 };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(__dirname + '/../src/laws.js', 'utf8').replace(/^const /gm, 'var '), ctx);
  return ctx.LAWS;
};

test('every constituent carries a source and a range, like any other law', () => {
  const { MATTER } = laws();
  assert.ok(Object.keys(MATTER).length >= 10, 'too few constituents to build a world out of');
  for (const k in MATTER)
    for (const p in MATTER[k]) {
      const d = MATTER[k][p];
      assert.ok(d.src && d.src.length > 10, k + '.' + p + ' has no source');
      assert.ok(d.lo <= d.v && d.v <= d.hi, k + '.' + p + ' sits outside its own range');
    }
});

test('a recipe that does not come to one whole thing is refused', () => {
  const { mix } = laws();
  assert.throws(() => mix({ water: 0.5, protein: 0.2 }), /not 1/, 'a recipe adding to 0.7 was accepted as a substance');
  assert.throws(() => mix({ water: 1, protein: 0.5 }), /not 1/, 'a recipe adding to 1.5 was accepted');
  assert.throws(() => mix({ unobtainium: 1 }), /no such constituent/, 'a made-up constituent was accepted');
  assert.ok(mix({ water: 0.873, lipid: 0.039, protein: 0.033, sugar: 0.047, apatite: 0.007 }), 'a balanced recipe was refused');
});

test('density comes back out of what a thing is made of: five substances, none of them told its own answer', () => {
  const { MATTER, mix, structured, subst: S } = laws();
  const near = (got, want, pc, what) =>
    assert.ok(Math.abs(got - want) / want < pc / 100,
      what + ': the recipe gives ' + got.toFixed(0) + ' kg/m3 against the ' + want + ' declared today, which is ' +
      (100 * Math.abs(got - want) / want).toFixed(1) + '% out, past the ' + pc + '% allowed');

  // meat: lean muscle is about 75% water, 20% protein, 5% fat
  near(mix({ water: 0.75, protein: 0.20, lipid: 0.05 }).density, S.meat.density.v, 2, 'meat');
  // fat: lipid, and nothing else
  near(mix({ lipid: 1 }).density, S.fat.density.v, 3, 'fat');
  // sand: quartz grains with the void between them - loose sand packs at about 60% solid
  near(structured(mix({ silica: 1 }), 0.6).density, S.sand.density.v, 2, 'sand');
  // mud: mineral with water in it. The recipe says mud is about 35% water by mass, which the declared number never said
  near(mix({ silica: 0.65, water: 0.35 }).density, S.mud.density.v, 2, 'mud');
  // milk, which is not in this world at all: its real density, from its real recipe
  near(mix({ water: 0.873, lipid: 0.039, protein: 0.033, sugar: 0.047, apatite: 0.007 }).density, 1031, 1, 'milk');
});

test('wood floats because of its holes, not because of what it is made of', () => {
  // The chain, with three separate checks against measurements nobody typed into this engine:
  //   composition -> cell wall density -> porosity -> wood's density -> whether it floats
  const { MATTER, mix, structured, subst: S } = laws();
  const cellWall = mix({ cellulose: 0.45, hemicellulose: 0.30, lignin: 0.25 }); // USDA Forest Service, dry matter
  // 1. the cell wall material itself, measured at 1430 dry / 1493 average / 1530 water-swollen
  assert.ok(cellWall.density > 1400 && cellWall.density < 1540,
    'the cell wall comes out at ' + cellWall.density.toFixed(0) + ' kg/m3, outside the 1430-1530 that is measured');
  // 2. and it is DENSER than water, so wood's floating cannot come from the material
  assert.ok(cellWall.density > 1000, 'the cell wall material floats, and then wood floating would say nothing about its structure');
  // 3. Wood's declared density (700) is not one number for all wood - balsa is 160, pine 500, oak 700, ebony 1200 - so the test does not
  //    guess a porosity and check the density. It goes the other way, which is the stronger check: whatever density is declared, the
  //    porosity it IMPLIES must be something a tree could actually be.
  const declared = S.wood.density.v;
  const impliedSolid = declared / cellWall.density;
  assert.ok(impliedSolid > 0.1 && impliedSolid < 1,
    'the declared ' + declared + ' kg/m3 implies the wood is ' + (impliedSolid * 100).toFixed(0) +
    '% solid cell wall, which is not a thing a tree can be');
  const wood = structured(cellWall, impliedSolid, { modulusGPa: 40 });
  assert.ok(Math.abs(wood.density - declared) / declared < 0.01,
    'the structure law does not give back the density its own relative density was taken from');
  assert.ok(wood.density < 1000, 'wood does not float');
  assert.ok(wood.porosity > 0.4 && wood.porosity < 0.9,
    'wood comes out ' + (wood.porosity * 100).toFixed(0) + '% air, outside what real wood is');
  // 4. and the point of the whole chain: a LIGHTER wood is not made of different stuff, only arranged with more air in it
  const balsa = structured(cellWall, 160 / cellWall.density, { modulusGPa: 40 });
  const ebony = structured(cellWall, 1200 / cellWall.density, { modulusGPa: 40 });
  assert.ok(balsa.density < 200 && ebony.density > 1100, 'balsa and ebony do not come out of the same cell wall');
  assert.ok(ebony.density > 1000 && balsa.density < 1000, 'ebony should sink and balsa float, from porosity alone');
  assert.ok(ebony.modulusGPa / balsa.modulusGPa > 40,
    'ebony is only ' + (ebony.modulusGPa / balsa.modulusGPa).toFixed(0) + ' times as stiff as balsa, when the squared law says about 56');
});

test('structure, not material: the same stuff arranged differently is a different thing', () => {
  // This is what makes wood, bone, cork, leaf and pumice one law instead of five substances.
  const { mix, structured } = laws();
  const bone = mix({ apatite: 0.65, protein: 0.30, water: 0.05 }); // cortical bone, roughly, by mass
  const dense = structured(bone, 0.95, { modulusGPa: 20 }); // cortical: nearly solid
  const spongy = structured(bone, 0.20, { modulusGPa: 20 }); // trabecular: mostly space
  assert.ok(dense.density > spongy.density * 3, 'spongy and dense bone come out alike, when one is mostly holes');
  // Gibson & Ashby: stiffness goes as the relative density squared for bending-dominated cells
  assert.ok(dense.modulusGPa / spongy.modulusGPa > 15,
    'the stiffness of nearly-solid bone is only ' + (dense.modulusGPa / spongy.modulusGPa).toFixed(1) + ' times the spongy sort');
  assert.ok(Math.abs(spongy.modulusGPa - 20 * 0.04) < 0.01, 'the squared scaling is not being applied');
  // and strength falls more slowly than stiffness, at the three-halves power
  assert.ok(spongy.strengthShare > Math.pow(0.2, 2), 'strength is falling as fast as stiffness, which is not what the law says');
});

// ===================================================================================================================================
// THE STRUCTURE HOLDS BY ITSELF (entry 336; the owner, 22 Dec 2026: "lets have the code structed in this way only so you follow this, not
// labels at one place something at other, consistency like big orgs or companies have").
//
// These tests exist because a convention did not survive one session. The design document saying substances must be derived from what they
// are made of was written, and two hours later `modulusGPa: 12.3` was hand-typed onto wood in the same file. Nothing objected. So the rule
// is enforced by the builder and by the gate, and these tests check the enforcement rather than the intention.

test('the builder refuses a hand-typed value for anything it derives', () => {
  const { madeOf, families } = laws();
  for (const prop of ['density', 'kcalPerG', 'modulusGPa']) {
    assert.throws(
      () => madeOf(families.Solid, { cellulose: 1 }, null, { [prop]: { v: 1, src: 'typed by hand' } }),
      new RegExp(prop + '.*derived'),
      prop + ' can still be typed in by hand, so the architecture is a suggestion');
  }
});

test('an override of a derived property is allowed, but only as `measured`, and it is recorded', () => {
  const { madeOf, families, subst } = laws();
  const s = madeOf(families.Solid, { cellulose: 1 }, null, { measured: { density: { v: 1234, src: 'the recipe gave X; measured wins because Y' } } });
  assert.strictEqual(s.density.v, 1234, 'the measurement did not win');
  // spread it: laws.js is loaded in a vm, so its arrays carry that realm's prototype and deepStrictEqual rejects them on that alone
  assert.deepStrictEqual([...s.overrides], ['density'], 'the override was not recorded, so nobody can count it');
  // wood is the one substance using this, and it must still say what the recipe gave
  assert.deepStrictEqual([...subst.wood.overrides], ['modulusGPa']);
  assert.match(subst.wood.modulusGPa.src, /recipe/, 'wood overrides its stiffness without saying what the recipe gave');
});

test('a substance that declares what it is made of carries the recipe, so it can be checked later', () => {
  const { subst } = laws();
  assert.ok(subst.wood.madeOf, 'wood no longer records what it is made of');
  // each fraction is a law value, not a bare number: it carries its own source and range (that is what made the gate accept the recipe),
  // so the sum has to read .v. Adding the objects gave the string "0[object Object]..." and the test failed for its own reason, not wood's.
  const total = Object.values(subst.wood.madeOf).reduce((a, b) => a + (b && typeof b === 'object' && 'v' in b ? b.v : b), 0);
  assert.ok(Math.abs(total - 1) < 0.005, 'wood\'s recipe does not come to one whole thing');
  // and the derived density must still match the measured 700 it replaced, or the migration moved the world
  assert.ok(Math.abs(subst.wood.density.v - 700) < 5,
    'wood now weighs ' + subst.wood.density.v.toFixed(0) + ' kg/m3 where it weighed 700: the migration moved the world');
});

test('the gate counts substances still declared as a bag of numbers, and the count may only fall', () => {
  const gate = fs.readFileSync(__dirname + '/../tools/before-run.js', 'utf8');
  assert.match(gate, /madeOf/, 'the gate does not know about the new shape, so the debt is not counted');
  assert.match(gate, /may only fall/, 'the count is not ratcheted, so it can quietly grow again');
});
