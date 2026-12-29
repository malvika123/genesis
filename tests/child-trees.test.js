// --child-trees (entry 434): a child learns the tree, nothing given. Only a clinging infant goes up with its mother without choosing;
// older ones climb by their own choice (to their mother's tree), climbing is play, a climb and its result can be seen, and the body
// feels being up a tree and a limb swaying under it.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function world(on, days, extra) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'real-trees': true, 'falls-caused': true, 'child-trees': on, 'dusk-nest': true, 'nest-share': true, 'band-infants': true, ...(extra || {}) }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (const a of E.state().ag) if (a.sp === 0 && a.age > 1.2 * E.TY && a.age < 2 * E.TY) a.age = 2.5 * E.TY; // seed 11 has no child of 2-4 at the start: make its 1.7-year-old 2.5
  const obs = { notPlaced: 0, joined: 0, joinedOther: 0 };
  for (let s = 0; s < days * E.DAY; s++) {
    E.sim();
    for (const a of E.state().ag) {
      if (a.sp !== 0 || a.dead || !a.mom || a.mom.dead) continue;
      const m = a.mom, baby = a.age < a.S.mat * a.S.wn, here = m.x === a.x && m.y === a.y;
      if (baby && here && !!m.up !== !!a.up && a.age >= 2 * E.TY) obs.notPlaced++; // a child of 2+ not simply put where she is
      if (a.up && m.up && here && a.inTree && m.inTree) { if (a.inTree === m.inTree) obs.joined++; else obs.joinedOther++; }
    }
  }
  return { E, obs };
}
test('with the switch: a child of 2 or more is not placed with its mother, it climbs by choice, and climbs her tree', () => {
  const { E, obs } = world(true, 4);
  assert.ok(globalThis.__USED.childTrees, 'a child old enough to choose was weighed');
  assert.ok(obs.notPlaced > 0, 'a child of 2+ was somewhere other than its mother at least once: ' + obs.notPlaced);
  assert.ok(globalThis.__USED['childTrees:mother'], 'a child climbed its mother\'s tree');
  assert.ok(obs.joined > 0 && obs.joined >= obs.joinedOther, 'up with its mother, mostly in her tree: ' + JSON.stringify(obs));
  assert.ok(E.VIS_ACT.has(E.A_CLIMB), 'a climb can be seen');
});
test('the body feels being up a tree, and a limb swaying under it, as raw senses', () => {
  const { E } = world(true, 1), T = E.trees(), x = new Float32Array(E.NI);
  // the senses are tested, not who climbs when: step on until someone is up a tree (29 Dec 2026, entry 452: the founders' new pairing
  // redrew the band, and at the end of day 1 on seed 11 nobody happened to be up)
  const isUp = (a) => a.sp === 0 && a.up && a.inTree && !a.dead;
  for (let s = 0; s < 2 * E.DAY && !E.state().ag.some(isUp); s++) E.sim();
  const up = E.state().ag.find(isUp);
  assert.ok(up, 'someone up a tree within three days');
  T.settleInFork(up); E.sense(up, x, false); assert.equal(x[E.TREEIN], 1); assert.equal(x[E.TREEIN + 1], 0);
  T.goOutOnLimb(up, 40); E.sense(up, x, false); assert.equal(x[E.TREEIN], 1); assert.equal(x[E.TREEIN + 1], 1);
  up.up = false; E.sense(up, x, false); assert.equal(x[E.TREEIN], 0);
});
test('without it, none of it runs', () => {
  const { E, obs } = world(false, 2);
  assert.ok(!globalThis.__USED.childTrees && !globalThis.__USED['childTrees:mother']);
  assert.ok(!E.VIS_ACT.has(E.A_CLIMB));
});
