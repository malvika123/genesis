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
