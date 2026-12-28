// A hunter cannot pick a carried infant off its mother (fix, entry 439): before, 10 of 11 tries at children under 4 on seed 11 in 25
// days were at infants being carried (data/findings/438-how-children-die/carried-seed11.txt).
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
test('no hunter try is ever at an infant being carried', () => {
  globalThis.__PK = [];
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 25 * E.DAY; s++) E.sim();
  const P = globalThis.__PK; globalThis.__PK = undefined;
  assert.ok(P.length > 0, 'hunters tried hominins');
  assert.strictEqual(P.filter((p) => p.carried).length, 0);
});
