// The real-world valley must hold a real weight of hoofed prey (27 Dec 2026, entry 412). The prey map's level is kg per km2 (5,000 for
// open-country herds: Coe, Cumming & Phillipson 1976), and a valley square is 250 m = 0.0625 km2. Entry 148 found the map scaled a valley
// square as a 9 km2 globe square - 144 times too much prey - and built --valley-prey-scale, but the fix was never put in the real-world
// preset, so every real-world run since held about 600,000 kg of antelope and buffalo per km2. This test fails on that preset.
// Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

test('the real-world valley holds prey at the real level, not 144 times it', () => {
  const V = { W: 200, H: 240, lat: -0.122 };
  const cfg = X.fromArgs({ ...R.ON }).cfg;
  const E = createEngine({ valley: V, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const P = E.prey();
  assert.ok(P && P.PREY, 'the prey map is on in the real world');
  const kg = P.PREY[0].reduce((s, v) => s + v, 0) + P.PREY[1].reduce((s, v) => s + v, 0);
  const perKm2 = kg / (V.W * V.H * 0.0625);
  assert.ok(perKm2 <= 2 * cfg.preyLevel, 'hoofed prey ' + Math.round(perKm2) + ' kg per km2 against a level of ' + cfg.preyLevel);
  assert.ok(perKm2 >= 0.1 * cfg.preyLevel, 'and not almost none: ' + Math.round(perKm2));
});
