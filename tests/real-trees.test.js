// --real-trees (entry 432): an ape sits on a real limb; a climbing hunter gets only as far as the limb holds both.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function world(on) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'real-trees': on, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 2 * E.DAY; s++) E.sim();
  return E;
}
test('with the switch, an ape that climbs is in a real tree, up and out on a limb', () => {
  const E = world(true), up = E.state().ag.filter((a) => a.sp === 0 && a.up && !a.dead && a.tr);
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
