// --real-trees (entry 432): an ape sits on a real limb; a climbing hunter gets only as far as the limb holds both.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function world(on, steps) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'real-trees': on, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < (steps || 2 * E.DAY); s++) E.sim();
  return E;
}
test('with the switch, an ape that climbs is in a real tree, up and out on a limb', () => {
  const E = world(true, 60), up = E.state().ag.filter((a) => a.sp === 0 && a.up && !a.dead && a.inTree); // 60 steps in: the first night, when most are up
  assert.ok(globalThis.__USED.realTrees, 'climbInto ran');
  assert.ok(up.length > 0);
  for (const a of up) { const t = E.trees().treeOf(a); assert.ok(t); assert.ok(a.hM >= t.firstBranchM && a.hM <= t.heightM); assert.ok(a.outM >= 0 && a.outM <= t.limbReachM + 1e-9); }
});
test('without it, nothing of it runs', () => { world(false); assert.ok(!globalThis.__USED.realTrees); });
test('the limb law: a light body goes farther out; a heavy one stops short of it', () => {
  const E = world(true), T = E.trees(), t = { limbBaseM: 0.08, limbReachM: 4 };
  const child = T.farthestOut(t, 12, []), adult = T.farthestOut(t, 35, []), leopardBehindChild = T.farthestOut(t, 45, [[12, child]]);
  assert.ok(child > adult, 'child ' + child + ' adult ' + adult);
  assert.ok(leopardBehindChild < child, 'a 45 kg hunter cannot stand where a 12 kg child sits');
  assert.ok(T.limbDiam(t, 0) > T.limbDiam(t, 2) && T.limbDiam(t, 2) > T.limbDiam(t, 3.9), 'a limb thins outward');
  assert.ok(T.limbRatio(t, [[35, 1]]) < T.limbRatio(t, [[35, 2]]), 'farther out loads it more');
});
test('with real trees a square can be climbed wherever it holds a tree (the registry default must not pin it at 0.4)', () => {
  const E = world(true); assert.ok(E.soc().treeMin < 0.05, 'treeMin ' + E.soc().treeMin);
  const F = world(false); assert.equal(F.soc().treeMin, 0.4);
});
test('a sensitivity run can set an unknown inside its range before the laws freeze, and is refused outside it', () => {
  globalThis.__LAWSET = { 'inTree.wake': 0 };
  try {
    const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
    assert.equal(E.laws().inTree.wake.v, 0); assert.ok(Object.isFrozen(E.laws().inTree.wake));
    globalThis.__LAWSET = { 'inTree.wake': 2 };
    assert.throws(() => createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }), /outside its range/);
  } finally { delete globalThis.__LAWSET; }
});
test('the tree an ape is in and its remembered food places are kept apart (bug found 28 Dec 2026: both were a.tr)', () => {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'real-trees': true, 'dusk-nest': true, traces: true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let checked = 0;
  for (let s = 0; s < 2 * E.DAY; s++) {
    E.sim();
    for (const a of E.state().ag) {
      if (a.sp !== 0 || a.dead) continue;
      if (a.up && a.inTree) { assert.ok(E.trees().treeOf(a), a.name + ' up a tree that cannot be found'); checked++; }
      if (a.tr) for (const o of a.tr) assert.equal(typeof o, 'object', a.name + "'s place memory holds a non-place");
    }
  }
  assert.ok(checked > 100, 'apes were up trees long enough for the memory to tick: ' + checked);
});
