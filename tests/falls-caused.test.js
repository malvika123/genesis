// --falls-caused (entry 433): no fall dice. Sleep runs in cycles (light, deep, dreaming); in dreaming sleep a slack body out on a single
// limb falls, hurt in line with the height; one who knows sleeps in the crotch; deep sleep does not wake to a climbing hunter.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function world(on, steps) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'real-trees': true, 'falls-caused': on, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < (steps || 60); s++) E.sim();
  return E;
}
test('the sleep clock: light, then deep, then dreaming, then a new cycle (86 min, 15 min steps)', () => {
  const E = world(true, 1), T = E.trees(), now = E.state().tick;
  const at = (k) => T.sleepStageOf({ asleep: true, sleptAt: now - k });
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(at), ['light', 'light', 'light', 'deep', 'rem', 'rem', 'light']);
  assert.equal(T.sleepStageOf({ asleep: false, sleptAt: now }), null);
  // every cycle has at least one dreaming step: count them over a 652-minute night (Freemon et al. 1971)
  let rem = 0, prev = null, periods = 0;
  for (let k = 0; k < 652 / 15; k++) { const s = at(k); if (s === 'rem') { rem++; if (prev !== 'rem') periods++; } prev = s; }
  assert.ok(periods >= 7 && periods <= 9, 'REM periods a night: ' + periods + ' (measured 7-9)');
});
test('the hurt grows with the height: a whole body at the lethal height', () => {
  const T = world(true, 1).trees();
  assert.equal(T.fallHurt(15), 100);
  assert.ok(Math.abs(T.fallHurt(4) - 26.67) < 0.01);
});
test('a climber arrives in the crotch and sits only there or out on its limb; forced out on a limb, a sleeper falls only in dreaming sleep', () => {
  const E = world(true, 60), T = E.trees(), now = E.state().tick;
  const up = E.state().ag.filter((a) => a.sp === 0 && a.up && a.asleep && !a.dead && a.inTree && a.age >= a.S.mat * a.S.wn);
  assert.ok(globalThis.__USED.fallsCaused, 'the rule weighed a sleeper');
  assert.ok(up.length > 0, 'someone asleep up a tree on the first night');
  assert.ok(globalThis.__USED['fallsCaused:arrive'], 'a climber arrived in the crotch');
  for (const a of up) { const t = T.treeOf(a); assert.ok(a.outM === 0 ? a.hM === t.firstBranchM : a.hM >= t.firstBranchM, a.name + ' seat'); }
  globalThis.__FALLS = [];
  for (const a of up) { T.goOutOnLimb(a, 40); assert.ok(!T.heldWhenSlack(a)); }
  for (let s = 0; s < 8; s++) {
    E.sim();
  }
  const F = globalThis.__FALLS; delete globalThis.__FALLS;
  assert.ok(F.length > 0, 'at least one forced sleeper fell within two cycles');
  for (const f of F) assert.ok(Math.abs(f.hurt - (100 * f.hM) / 15) < 1e-9 && f.outM > 0.5);
  for (const f of F) { const p = ((((f.tick - f.sleptAt) + 0.5) * 15) % 86) / 86; assert.ok(p >= 0.77, 'fell only in dreaming sleep: phase ' + p.toFixed(2)); }
  assert.ok(globalThis.__USED['fallsCaused:fell']);
});
test('without the switch, the sleep-stage rule does not run', () => { world(false, 60); assert.ok(!globalThis.__USED.fallsCaused); });
