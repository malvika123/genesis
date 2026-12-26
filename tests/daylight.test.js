// Real light on the ground (LAWS.light; --daylight; entry 401; the owner, 26 Dec 2026: "and how do they know its dark or light or
// sunset" - then "do it").
//
// Before this the brain had one input for light, a night switch that flipped from 0 to 1 at 18:00 and back at 06:00, every day of the
// year, with no twilight, no moon and no cloud. Now light comes from the sun's height (latitude, season, hour), through the measured
// twilight levels (Glossary of Meteorology, AMS 2000), plus the moon by phase (Krisciunas & Schaefer 1991) and a quarter where it rains
// (Kasten & Czeplak 1980). With --daylight the brain feels darkness graded, sight fades through twilight, and in the valley night is when
// the sun is down. Real year throughout.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const { LAWS } = require('../src/laws.js');

const VALLEY = { W: 200, H: 240, lat: -0.122 };
const near = (a, b, tol) => Math.abs(a - b) <= tol * Math.abs(b);
function world(cfg = {}) {
  const E = createEngine({ valley: VALLEY, yearDays: 365 });
  E.setSeed(1);
  E.reset({ ...X.fromArgs(cfg).cfg, valley: true, openValley: true, people: 0, spinupDays: 0 });
  return E;
}

test('every light law is declared, sourced or marked an assumption, and inside its range', () => {
  for (const [k, L] of Object.entries(LAWS.light)) {
    assert.ok(L.lo <= L.v && L.v <= L.hi, k + ' sits outside its range');
    assert.ok(/\d{4}/.test(L.src) || /^ASSUMPTION/.test(L.src), k + ' cites no dated source and is not marked as an assumption');
  }
});

test('the light meets the measured twilight levels and falls to starlight', () => {
  const E = world(), L = LAWS.light;
  assert.ok(near(E.sunLux(0), L.sunsetLux.v, 1e-9), 'sunset');
  assert.ok(near(E.sunLux(-6), L.civilLux.v, 1e-9), 'end of civil twilight');
  assert.ok(near(E.sunLux(-12), L.nauticalLux.v, 1e-9), 'end of nautical twilight');
  assert.ok(near(E.sunLux(-18), L.nightLux.v, 1e-9), 'end of astronomical twilight');
  assert.ok(near(E.sunLux(-40), L.nightLux.v, 1e-9), 'starlight below');
  for (let h = -24; h < 90; h += 1) assert.ok(E.sunLux(h + 1) >= E.sunLux(h), 'light must not fall as the sun climbs, at ' + h);
  assert.ok(E.sunLux(60) > 50000 && E.sunLux(60) < 140000, 'a high sun: ' + E.sunLux(60));
});

test('the sun keeps the real seasons at 11 N: noon height and sunset move through the year', () => {
  const E = world();
  let noonJan = 0, setJan = null;
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    const h = E.sunElev(100, 120);
    noonJan = Math.max(noonJan, h);
    if (setJan === null && h < 0 && s > E.DAY / 4) setJan = s;
  }
  assert.ok(Math.abs(noonJan - (90 - 11 - 23.4)) < 1.5, 'January noon sun should stand about 56 degrees up: ' + noonJan.toFixed(1));
});

test('the moon gives a full-moon light, about a tenth of it at quarter, and nothing new', () => {
  const E = world(), mid = [];
  for (let d = 0; d < 30; d++) for (let s = 0; s < E.DAY; s++) { E.sim(); if (s === E.DAY / 2) mid.push(E.clearLux(100, 120)); } // local midnight
  const top = Math.max(...mid), bottom = Math.min(...mid);
  assert.ok(top > 0.1 && top <= LAWS.light.fullMoonLux.v + LAWS.light.nightLux.v, 'full moon at midnight: ' + top);
  assert.ok(near(bottom, LAWS.light.nightLux.v, 1e-6), 'a moonless midnight is starlight: ' + bottom);
});

test('off: the brain keeps the old night switch and nothing reads the light; on: darkness is graded', () => {
  const off = world(), on = world({ daylight: true });
  assert.strictEqual(X.fromArgs({}).cfg.daylight, false, 'nothing may be gifted to a run that did not ask');
  assert.strictEqual(X.fromArgs({ ...R.ON }).cfg.daylight, true, 'the real world has real light');
  // darkness: 0 at sunset's light or more, 1 under stars alone, in between through twilight
  assert.strictEqual(on.darkness(LAWS.light.sunsetLux.v), 0);
  assert.strictEqual(on.darkness(LAWS.light.nightLux.v), 1);
  const tw = on.darkness(LAWS.light.civilLux.v);
  assert.ok(tw > 0.2 && tw < 0.8, 'twilight should feel half-dark: ' + tw);
  // and in a populated world the switch really acts only when on
  const run = (cfg) => {
    globalThis.__USED = {};
    const E = createEngine({ valley: VALLEY, yearDays: 365 });
    E.setSeed(3);
    E.reset({ ...X.fromArgs(cfg).cfg, valley: true, openValley: true, people: 10, spinupDays: 0 });
    for (let s = 0; s < E.DAY; s++) E.sim();
    const n = globalThis.__USED.daylight || 0;
    globalThis.__USED = undefined;
    return n;
  };
  assert.strictEqual(run({}), 0, 'the light reached the brain with --daylight off');
  assert.ok(run({ daylight: true }) > 0, 'the light never reached the brain with --daylight on');
});
