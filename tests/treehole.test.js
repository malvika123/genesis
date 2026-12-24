// A tree hole holds water for as long as its depth and the weather allow (entry 347; the owner, 23 Dec 2026: "so build them if they are
// not there"). They WERE there. What was not there was a reason: how long a hole held water was a hand-set count of days on one side of a
// fork and a derivation on the other, which is a quantity with two answers. Only the derivation remains.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const RW = require('../tools/real-world'), X = require('../tools/experiment-core');
const laws = () => { const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), c); return c.LAWS; };

test('the depth of a tree hole is measured, not assumed', () => {
  const d = laws().rate.holeDepthMm;
  assert.match(d.src, /MEASURED|3-32 cm/, 'holeDepthMm is back to being an assumption');
  assert.strictEqual(d.lo, 30, 'the low end no longer matches the surveyed 3 cm');
  assert.strictEqual(d.hi, 320, 'the high end no longer matches the surveyed 32 cm');
  assert.ok(d.lo <= d.v && d.v <= d.hi, 'the default sits outside its own range');
});

test('how long a hole holds water is derived, and the hand-set day count is gone', () => {
  const w = fs.readFileSync(path.join(ROOT, 'src', 'weather.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!/SOC\.treeHoles \* DAY/.test(w), 'the hand-set count of days is back: a hole again has two answers for how long it holds water');
  assert.match(w, /pet \* LV\(LAWS\.rate\.holeShade\)\) \/ LV\(LAWS\.rate\.holeDepthMm\)/,
    'the water no longer leaves a hole by the evaporation law over its own depth');
});

test('the derivation reaches a dry season at the sheltered end, without being fitted to it', () => {
  const L = laws().rate, V = (o) => o.v;
  const days = (depth, shade) => depth / (V(L.petRefMmDay) * V(L.openWaterFactor) * shade);
  // the tree-hole review reports that holes "sometimes sustain water throughout dry seasons"; "sometimes" should be the extreme of the
  // ranges, not the middle of them
  assert.ok(days(L.holeDepthMm.hi, L.holeShade.lo) > 100, 'the deepest, most sheltered hole no longer lasts a dry season');
  assert.ok(days(L.holeDepthMm.v, V(L.holeShade)) < 60, 'a typical hole now lasts a dry season too, so "sometimes" has become "usually"');
  assert.ok(days(L.holeDepthMm.lo, L.holeShade.hi) < 15, 'the shallowest hole in the open no longer dries within a fortnight');
});

test('tree holes are off in the real world, and the reason is written down', () => {
  // Entry 348: they were switched ON and the run was unsound. tree-hole-litres was unset, so the code drawing a hole down as people drink
  // never ran: a hollow refilled with rain, emptied only by evaporation, and any number of people drank without the level moving. Off is
  // the safer wrong - a world missing a real thing, rather than one where water comes from nowhere.
  assert.ok(!RW.ON['tree-holes'], 'tree holes are on again; check tree-hole-litres is set, or the hollows are bottomless');
  assert.ok('tree-hole-litres' in RW.NEEDS_A_VALUE, 'the missing capacity is no longer recorded as the reason they are off');
  assert.match(String(RW.NEEDS_A_VALUE['tree-hole-litres']), /per hectare|holes per/i,
    'the gap no longer says WHICH number is missing (litres per hole are known; holes per hectare are not)');
  let reg = []; for (const v of Object.values(X)) if (Array.isArray(v) && v.length > 20 && v[0] && v[0].flag) reg = v;
  const d = reg.find((x) => x.flag === 'tree-holes');
  assert.strictEqual(d.max, 1, 'tree-holes can be set above 1 again, which reads as a number of days');
  assert.match(String(d.label), /NO LONGER A COUNT OF DAYS/, 'the registration no longer warns that this is not a duration');
});

test('with a capacity, drinking really draws a hole down', () => {
  // The values here are a TEST ARM, not a claim about the world: the real capacity is an open gap. What is being tested is that the
  // depletion code runs at all, which is the exact thing that was dead in entry 348.
  const { createEngine } = require('../tools/engine');
  const cfg = X.fromArgs({ ...RW.ON, 'tree-holes': 1, 'tree-hole-litres': 20 }).cfg;
  assert.ok(cfg.treeHoleLitres > 0, 'the litre capacity did not reach the config, so this test proves nothing');
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(15);
  globalThis.__USED = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 365 });
  for (let t = 0; t < 20 * 96; t++) E.sim();
  assert.ok(globalThis.__USED.treeHole > 0, 'nobody drank from a hollow in 20 days with tree holes on: the feature is on but asleep');
  const w = fs.readFileSync(path.join(ROOT, 'src', 'sim.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  assert.match(w, /if \(only && SOC\.treeHoleL > 0\)/, 'the drawing-down of a hole by drinking is gone from the eating code');
});
