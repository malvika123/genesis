// A gut upset costs a body water by its size, and comes about as often as in wild chimpanzees (entry 526).
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world() {
  globalThis.__USED = {}; globalThis.__PK = [];
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
}
test('what it takes goes by the size of the body, as all the water of a body does', () => {
  const { upsetL } = world().gut(), perKg = (kg) => (1000 * upsetL(kg)) / kg;
  assert.ok(Math.abs(upsetL(70) - 0.5) < 1e-9); assert.ok(Math.abs(upsetL(12) / upsetL(36) - (1 / 3) ** 0.75) < 1e-9);
  assert.ok(perKg(12) > 8 && perKg(12) < 15, 'a child of 12 kg loses a mild 8-15 mL a kg a day, not 42: ' + perKg(12)); assert.ok(perKg(12) / perKg(35) < 1.5, 'little more, for its weight, than a grown one');
});
test('a sick child in the world loses that, and no more', () => {
  const E = world(), { upsetL } = E.gut(), k = E.state().ag.find((a) => a.sp === 0 && a.age > 5 * E.TY && a.age < 8 * E.TY), kg = E.body(k).kg;
  for (const a of E.state().ag) if (a.sp === 0) a.diar = 0;
  globalThis.__WL = {}; k.diar = 96 * 3; for (let s = 0; s < 8; s++) E.sim(); const lost = -(globalThis.__WL.diarrhoea || 0); delete globalThis.__WL;
  const expected = (8 / 96) * (upsetL(kg) / (0.0009 * kg)); assert.ok(Math.abs(lost - expected) < 0.05 * expected, 'lost ' + lost + ', by the law ' + expected);
});
test('how often, from fouled ground and from soiled hands together: between one in 25 years and two a year for each ape; it was six', () => {
  const E = world(); let days = 0; for (let s = 0; s < 192; s++) E.sim(); const U = (globalThis.__UPS = { ground: 0, hands: 0 });
  for (let s = 0; s < 192; s++) { E.sim(); for (const a of E.state().ag) if (a.sp === 0 && !a.dead) days += 1 / 96; }
  delete globalThis.__UPS; const g = (365 * U.ground) / days, h = (365 * U.hands) / days; if (process.env.SAY) console.log('upsets an ape-year: fouled ground', g.toFixed(2), 'soiled hands', h.toFixed(2));
  assert.ok(g > 0 && h > 0, 'both ways are there'); assert.ok(g + h > 0.04 && g + h < 2, g + h + ' an ape-year');
});
