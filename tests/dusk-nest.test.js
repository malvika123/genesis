// Nesting at dusk (--dusk-nest; BACKLOG entry 398; LAWS.nest).
//
// Before this, the only pull up a tree was TIREDNESS: an ape kept feeding after dark (the hunger reflex outranked the
// pull), and once worn out it fell asleep where it stood, tree or not. Measured 26 Dec 2026 (entry 397): with 99% of
// the valley climbable they still slept on the ground three nights in four.
//
// Wild chimpanzees answer to the light. At Fongoli, Senegal, nest building starts on average 27 minutes after sunset
// (from 53 min before to 195 min after); Goodall (1962) found it usually starts just before sunset; and savanna
// chimpanzees nest up trees every night as an anti-predator adaptation (Pruetz et al. 2008, Am J Primatol 70:393-401).
// The owner, 26 Dec 2026: "when its starts to get dark, animals goes in their hiding, not eating, cuz then
// eating<survival".
//
// Every world here runs on the real year (yearDays: 365: 96 fifteen-minute steps a day), never the 3-day year.
// Each behaviour is checked with the switch OFF as well, so none of these can pass with the feature removed.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');

const VALLEY = { W: 200, H: 240, lat: -0.122 };
// the valley's clock (tools/engine-api.js): local time = (tick % DAY) / DAY + 0.5, as minutes past midnight
const minuteOf = (E) => Math.round(((((E.state().tick % E.DAY) / E.DAY + 0.5) % 1) * 1440)) % 1440;

// one clear day (1 January, 11 N): the urge at each clock time, and the sun's height
function day(laws) {
  const E = createEngine({ valley: VALLEY, yearDays: 365, ...(laws ? { laws } : {}) });
  E.setSeed(1);
  E.reset({ valley: true, openValley: true, people: 0, spinupDays: 0 });
  const at = {}, sun = {};
  for (let s = 0; s < E.DAY; s++) { E.sim(); const m = minuteOf(E); at[m] = E.duskK({ x: 100, y: 120 }); sun[m] = E.sunElev(100, 120); }
  return { at, sun, E };
}
const hm = (h, m = 0) => h * 60 + m;

test('the switch is off unless asked for, and reaches the world both ways', () => {
  assert.strictEqual(X.fromArgs({}).cfg.duskNest, false, 'nothing may be gifted to a run that did not ask');
  assert.strictEqual(X.fromArgs({ 'dusk-nest': true }).cfg.duskNest, true);
});

test('the laws it reads are declared, sourced, and inside their own ranges', () => {
  const { LAWS } = require('../src/laws.js');
  for (const k of ['startLux', 'fullLux', 'cloudCounts', 'pull', 'hungerYield']) {
    const L = LAWS.nest[k];
    assert.ok(L, 'no such law: nest.' + k);
    assert.ok(L.lo <= L.v && L.v <= L.hi, k + ' sits outside the range it declares');
    assert.ok(/\d{4}/.test(L.src) || /^ASSUMPTION/.test(L.src), k + ' cites no dated source and is not marked as an assumption');
  }
});

test('the urge comes from the falling light of evening, and is gone once the sun is up', () => {
  const { at, sun } = day();
  assert.strictEqual(at[hm(12)], 0, 'no urge at midday');
  assert.strictEqual(at[hm(15)], 0, 'none in the afternoon sun');
  assert.ok(at[hm(17)] > 0 && at[hm(17)] < 1, 'it should be rising an hour before sunset: ' + at[hm(17)]);
  assert.ok(sun[hm(18)] < 0 && at[hm(18)] === 1, 'full once the sun is down');
  assert.strictEqual(at[hm(2)], 1, 'full all night');
  assert.strictEqual(at[hm(6)], 1, 'still full in the dawn twilight, so the nest is kept');
  assert.ok(sun[hm(7)] > 0 && at[hm(7)] === 0, 'gone once the sun is up: chimpanzees leave their nests around sunrise');
  // both ends of the thresholds: a higher start brings the urge earlier, a lower full point makes it full later
  const early = day({ 'nest.startLux': 30000 }).at, late = day({ 'nest.fullLux': 3 }).at;
  assert.ok(early[hm(16)] > 0, 'with startLux at its top end the urge should already be up at 16:00');
  assert.ok(late[hm(17, 30)] < 1, 'with fullLux at its bottom end the urge should not yet be full at 17:30');
});

// a clear world run to 16:30 on 1 January, the sun about 15 degrees up: just above where the urge starts on a clear sky
function at1630(laws) {
  const E = createEngine({ valley: VALLEY, yearDays: 365, ...(laws ? { laws } : {}) });
  E.setSeed(1);
  E.reset({ valley: true, openValley: true, people: 0, spinupDays: 0 });
  for (let s = 0; s < E.DAY && minuteOf(E) !== hm(16, 30); s++) E.sim();
  assert.strictEqual(minuteOf(E), hm(16, 30));
  return E;
}

test('clouds count as much as the contested law says, at both ends', () => {
  const a = { x: 100, y: 120 }, none = at1630({ 'nest.cloudCounts': 0 }), half = at1630(), all = at1630({ 'nest.cloudCounts': 1 });
  assert.strictEqual(half.duskK(a), 0, 'under a clear sky at 16:30 the urge has not begun');
  for (const E of [none, half, all]) E.wx().RAIN.fill(0.01); // rain over the whole valley: an overcast sky
  const kNone = none.duskK(a), kHalf = half.duskK(a), kAll = all.duskK(a);
  assert.strictEqual(kNone, 0, 'with clouds not counting, a storm must not bring the urge');
  assert.ok(kHalf > 0 && kAll > kHalf, 'the more clouds count, the earlier a storm brings the urge: ' + [kNone, kHalf, kAll].join(', '));
  // and the light itself: under rain a quarter gets through (Kasten & Czeplak 1980)
  assert.ok(Math.abs(half.lightAt(100, 120) / half.clearLux(100, 120) - 0.25) < 1e-9, 'overcast should let a quarter through');
});

// two populated days, real year, the same seed; counts what fired and where they slept
function twoDays(on) {
  globalThis.__USED = {};
  const E = createEngine({ valley: VALLEY, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ 'dusk-nest': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let asleep = 0, up = 0;
  for (let s = 0; s < 2 * E.DAY; s++) {
    E.sim();
    for (const a of E.state().ag) if (!a.dead && a.sp === 0 && a.asleep) { asleep++; if (a.up) up++; }
  }
  const U = globalThis.__USED;
  globalThis.__USED = undefined;
  return { asleep, up, share: asleep ? up / asleep : 0, n: U.duskNest || 0, climb: U.duskNestClimb || 0, stay: U.duskNestStay || 0 };
}

test('switched off it does nothing; switched on, more of their sleep is up a tree', () => {
  const off = twoDays(false), on = twoDays(true);
  assert.strictEqual(off.n, 0, 'the settling urge fired with the switch off');
  assert.strictEqual(off.climb, 0, 'the climb-before-sleep rule fired with the switch off');
  assert.strictEqual(off.stay, 0, 'the keep-the-nest rule fired with the switch off');
  assert.ok(on.n > 0, 'the settling urge never fired with the switch on');
  assert.ok(on.asleep > 0 && off.asleep > 0, 'nobody slept in two days');
  assert.ok(
    on.share > off.share,
    'sleep up a tree did not rise: off ' + (100 * off.share).toFixed(1) + '%, on ' + (100 * on.share).toFixed(1) + '%'
  );
});
