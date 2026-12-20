// The land's water books must balance (entry 319; the owner, 20 Dec 2026: "rain just can't happen, it happens because of the rain cycle").
// Rain enters the valley from outside, because a 50 km valley's weather is made by an atmosphere we do not simulate - it comes from the Gona
// record, and that is declared rather than hidden. But once it has fallen every millimetre is followed: into the soil, out by evaporation
// and drainage, off as run-off, or away with the window when the valley scrolls. The soil's store must equal what the books say.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('every millimetre that falls on the land is accounted for', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(7); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  const cap = 330 / (E.W * E.H), soilMm = () => { const M = E.wx().MOIST; let t = 0; for (let i = 0; i < M.length; i++) t += M[i] * cap; return t; };
  globalThis.__LW = { start: soilMm() };
  for (let t = 0; t < 1500; t++) E.sim();
  const gap = E.landWaterCheck(soilMm());
  assert.ok(Math.abs(gap) < 0.01, 'the land water books are out by ' + gap + ' mm: ' + JSON.stringify(globalThis.__LW));
  const b = globalThis.__LW;
  assert.ok(b.evaporatedAndDrained < 0, 'no water was recorded leaving the soil at all');
  console.log('   the land water books (mm over the valley): ' + Object.entries(b).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', '));
});
