// --keep-close (entry 436): a mother keeps each of her dependent young (to 8) in her square, a child keeps to hers.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function world(on) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(12);
  E.reset({ ...X.fromArgs({ 'keep-close': on, 'band-infants': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let same = 0, n = 0;
  for (let s = 0; s < 3 * E.DAY; s++) {
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && a.mom && !a.mom.dead && a.age >= 4 * E.TY && a.age < 8 * E.TY) { n++; if (a.mom.x === a.x && a.mom.y === a.y) same++; }
  }
  return { E, share: n ? same / n : null, n };
}
test('with the switch, a mother is drawn to her young of 4-8 and they are in her square more often than without it', () => {
  const on = world(true);
  assert.ok(globalThis.__USED.keepClose && globalThis.__USED['keepClose:child'], 'the pulls acted');
  const off = world(false);
  assert.ok(!globalThis.__USED.keepClose, 'off: unused');
  assert.ok(on.n > 0 && on.share > off.share, 'children of 4-8 beside their mother: on ' + on.share + ' off ' + off.share);
});
