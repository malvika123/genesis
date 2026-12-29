// Entry 451: on the valley's real year the rain is the Pliocene Hadar total (800-1,200 mm a year, Bonnefille et al. 2004), not the globe
// model's 288-step record replayed raw (about 50,000-90,000 mm a year; 2,492 mm fell in ten days). Fails on the old default (0).
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('with --weather-year and no rain total given, a month of rain is a month of real rain', () => {
  globalThis.__LW = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'weather-year': true }).cfg, valley: true, openValley: true, people: 2, spinupDays: 0 });
  for (let s = 0; s < 30 * E.DAY; s++) E.sim();
  const mm = globalThis.__LW.rainFromOutside || 0;
  assert.ok(mm < 400, 'rain in 30 days: ' + mm.toFixed(0) + ' mm (the wettest real month at 1,200 a year is well under 400)');
});
