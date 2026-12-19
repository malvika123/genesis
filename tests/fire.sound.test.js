// Fire crackles (entry 299): with the sound laws and ears on, a fire lit beside the band is heard as 'fire'; with the sound law off, it is silent.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function heardFire(extra) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, ears: true, noises: true, 'ears-all': true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(3); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  const ag = E.state().ag, a = ag[0], F = E.fire();
  let lit = 0;
  for (let r = 2; r < 12 && lit < 6; r++) for (let d = -r; d <= r && lit < 6; d++) { const x = a.x + d, y = a.y + r; if (x >= 0 && x < E.W && y >= 0 && y < E.H && F.ignite(E.idx(x, y), 0.5)) lit++; }
  let n = 0;
  for (let t = 0; t < 8; t++) { E.sim(); for (const b of E.state().ag) if (b.lastSnd && b.lastSnd.k === 'fire') n++; }
  return { lit, n };
}
test('a fire next to the band is heard crackling (laws on)', () => {
  const r = heardFire({ laws: true });
  assert.ok(r.lit > 0, 'no fire could be lit');
  assert.ok(r.n > 0, 'nobody heard the fire');
});
test('with the sound law off, fire is silent', () => {
  assert.strictEqual(heardFire({ laws: true, 'laws-mask': 1023 - 128 }).n, 0);
});
