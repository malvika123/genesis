// Poison is a property, and one sickening meal teaches (entry 343; the owner, 23 Dec 2026: "fix it, no lable").
//
// Entry 342's autopsy found five of 25 hominin deaths came from eating poisonous berries, counted in the engine's books under "its wounds".
// Underneath were three faults, none of them about labels:
//
//   1. Nothing in the laws said the berry was poisonous. The poison was a flat `a.hp -= 22` inside the eating code — a rule wearing a law's
//      clothes, in the one place CLAUDE.md names: "Laws act on properties, not on named things."
//   2. The harm did not follow the DOSE. A nibble cost exactly what a mouthful cost.
//   3. The lesson was slower than the killing. About five mouthfuls end a life; the sight-lesson was a flat 0.15, and the one-trial
//      mechanism that exists for this — conditioned taste aversion, the textbook single-trial learning — was switched off, in a preset that
//      described the setting in its own notes and never set it.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

const laws = () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  return ctx.LAWS;
};

test('being poisonous is a property every substance has, and only the poisonous one claims it', () => {
  const S = laws().subst;
  assert.ok(S.berry.toxicity && S.berry.toxicity.v > 0, 'the poisonous berry does not declare that it is poisonous');
  // inherited by everything, which is the point: a new poisonous thing needs data, not a line of code
  for (const n of ['fig', 'water', 'grewiaBerry']) {
    assert.ok(S[n].toxicity, n + ' did not inherit toxicity from the base, so the eating law cannot ask it');
    assert.strictEqual(S[n].toxicity.v, 0, n + ' is poisonous, which it should not be');
  }
  const t = S.berry.toxicity;
  assert.ok(t.lo <= t.v && t.v <= t.hi, 'berry toxicity sits outside its own range');
  assert.ok(/not measured|NOT measured/.test(t.src), 'an anchored number must say that it is not a measurement');
});

test('the harm follows the dose, and the usual mouthful still costs what it used to', () => {
  const tox = laws().subst.berry.toxicity.v;
  const harm = (b) => tox * b * 100;
  // the mouthful a person actually takes is 0.3 of a square's worth, and it cost a hand-typed 22 before the migration
  assert.ok(Math.abs(harm(0.3) - 22) < 1, 'the migration moved the world: a mouthful now costs ' + harm(0.3).toFixed(1) + ' where it cost 22');
  // and the thing that was wrong: a nibble must cost less than a mouthful
  assert.ok(harm(0.03) < harm(0.3) / 5, 'a nibble costs the same as a mouthful: the harm does not follow the dose');
  // five mouthfuls still end a life, which is why the lesson has to be fast
  assert.ok(Math.ceil(100 / harm(0.3)) <= 5, 'it no longer takes about five mouthfuls to kill, so this test is measuring the wrong world');
});

test('what it learns from the sight is as large as what the poison did to it', () => {
  // Comments are stripped first. The comment beside the fix QUOTES the old line to say what it replaced, and a guard that reads prose
  // rather than code fails on its own explanation — the same shape as the stale anchor in tests/vectors.test.js (entry 339).
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'sim.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!/learnSight\(a, 9, 0\.15\)/.test(src), 'the lesson is a flat 0.15 again, slower than the poison that teaches it');
  assert.ok(/learnSight\(a, 9, harm \/ 100\)/.test(src), 'the lesson no longer scales with the harm done');
  assert.ok(!/a\.hp -= 22/.test(src), 'the poison is hand-typed into the eating code again instead of being read from the substance');
});

test('the real world switches on one-trial taste aversion, which it used only to describe', () => {
  assert.ok(R.ON['berry-aversion'] > 0, 'the real-world preset still describes berry-aversion in its notes without setting it');
  // and the flag really reaches the code: the setting is berryAversion, the engine reads SOC.aversionDays
  const w = fs.readFileSync(path.join(__dirname, '..', 'src', 'world.js'), 'utf8');
  assert.match(w, /SOC\.aversionDays = cfg\.berryAversion/, 'the switch no longer reaches the rule it is supposed to turn on');
});

test('a person who was made ill refuses that food afterwards, and the refusal really happens', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, 'berry-aversion': 90, 'berry-pull': 1 }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(5);
  globalThis.__USED = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  for (let t = 0; t < 40 * 96; t++) E.sim();
  const ag = E.state().ag.filter((a) => a.sp === 0);
  const sickened = ag.filter((a) => a.poisonT !== undefined).length;
  assert.ok(sickened > 0, 'nobody ate a poisonous berry in 40 days, so this proves nothing');
  assert.ok(globalThis.__USED.toxicity > 0, 'the poison never acted through the substance property');
  assert.ok(globalThis.__USED.berryAversion > 0,
    sickened + ' people were made ill and not one of them ever refused those berries again: the one-trial aversion is switched on but asleep');
});
