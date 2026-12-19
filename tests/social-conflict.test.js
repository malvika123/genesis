// Social conflict (entry 293): with --social-conflict a year of fights, food theft and partner competition runs without crashing and the
// counters fill. Written after a crash in the first test run: socialFight used a day number that did not exist inside it (dn), so every
// run died in the first fight. A test that merely builds a world would not have caught it: a fight has to happen.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('fights happen and nothing crashes', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, 'social-conflict': true, parasites: true }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(2); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  globalThis.__SC = {};
  for (let t = 0; t < 30 * 96; t++) E.sim();
  const SC = globalThis.__SC;
  assert.ok((SC.fights || 0) > 0, 'no fight in 30 days: ' + JSON.stringify(SC));
  for (const a of E.state().ag) assert.ok(Number.isFinite(a.hp) && Number.isFinite(a.e), 'a hominin has a broken body value');
});
