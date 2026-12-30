// --contact-call (entry 425): a young one missing its mother is pulled to cry; off, the pull is absent.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function cries(on) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'contact-call': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 4 * E.DAY; s++) {
    for (const a of E.state().ag) if (a.sp === 0 && a.mom && !a.dead && a.age < a.S.mat) { a.miss = 0.6; a.bseen = E.state().tick - 3 * E.DAY; }
    E.sim();
  }
  return !!globalThis.__USED.contactCall;
}
test('a young one missing its mother feels the pull to cry only with --contact-call', () => {
  assert.equal(cries(false), false);
  assert.equal(cries(true), true);
});

// Entry 490: the call used to stop the moment the mother died, though the child had not seen it: the program was telling it. Now it calls while it misses her,
// alive or dead, and is still only beside her body.
test('a child goes on calling for a mother who died out of its sight, and is quiet beside her body', () => {
  const calls = (atBody) => {
    globalThis.__USED = {};
    const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
    E.reset({ ...X.fromArgs({ 'contact-call': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
    const T = E.state().ag.find((a) => a.sp === 0 && a.mom && !a.mom.dead && a.age < a.S.mat && a.age > 3 * E.TY), M = T.mom;
    M.x = T.x; M.y = T.y < 60 ? T.y + 40 : T.y - 40; M.dead = true; M.cause = 'hunger';
    const bx = M.x, by = M.y;
    for (let s = 0; s < 30; s++) {
      if (s === 3) globalThis.__USED = {}; // her body lies in the world only from the end of the first step
      for (const a of E.state().ag) if (a.sp === 0) { a.miss = 0; a.bseen = E.state().tick; }
      T.miss = 0.6; T.bseen = E.state().tick - 5 * E.DAY; T.asleep = false; T.sl = 0; T.e = T.w = 100; T.up = false;
      if (atBody) { T.x = bx; T.y = by; }
      E.sim();
    }
    assert.ok(!T.dead, 'the child must outlive the test');
    return !!globalThis.__USED.contactCall;
  };
  assert.equal(calls(false), true, 'it stopped calling though it cannot know she is dead');
  assert.equal(calls(true), false, 'no pull to call beside the body');
});
