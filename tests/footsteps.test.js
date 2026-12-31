// --footsteps (entry 453): a stalker's last creep toward its prey can be heard. The loudness of a step comes from what lies underfoot
// (bare soil, grass, fallen leaves, dry or moist: Goerlitz et al. 2008) and whether it is heard from the same sound physics and ears as any
// call. Heard, an awake prey sees the hunter and a sleeper not in deep sleep wakes; a stalker that has been seen gives up (--surprise).
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const VALLEY = { W: 100, H: 120, lat: -0.122 };
function world(extra, days, laws) {
  globalThis.__USED = {}; globalThis.__FS = {};
  const E = createEngine({ valley: VALLEY, yearDays: 365, ...(laws ? { laws } : {}) }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, ...(extra || {}) }).cfg, valley: true, openValley: true, people: 25, spinupDays: days || 0 });
  return E;
}
// a dry, bare, grassless land square with no rain on it, to set what lies there by hand
function bareSquare(E) {
  const W = E.wx(), S = E.state();
  for (let i = 0; i < S.water.length; i++) if (!S.water[i] && !S.rock[i] && W.RAIN[i] <= 0.002) return i;
  return -1;
}
test('a step on dry fallen leaves is louder than on bare soil, and grass a little louder; wet ground is quieter', () => {
  const E = world({}), W = E.wx(), S = E.state(), L = E.laws().rate, i = bareSquare(E);
  assert.ok(i >= 0);
  S.food[i] = 0; W.LITTER[i] = 0;
  const soil = E.stepDbAt(i);
  W.LITTER[i] = 1; // kg/m2: many layers of leaves
  const leaves = E.stepDbAt(i);
  W.LITTER[i] = 0; S.food[i] = 1;
  const grass = E.stepDbAt(i);
  S.food[i] = 0; W.LITTER[i] = 1; W.RAIN[i] = 0.01;
  const wetLeaves = E.stepDbAt(i);
  assert.ok(Math.abs(soil - L.stepSoilDb.v) < 7.5, 'bare soil near its own level: ' + soil.toFixed(1)); // less any moisture in the air
  assert.ok(Math.abs(leaves - soil - L.stepLeafAddDb.v) < 1e-6 || leaves - soil > 10, 'leaves louder than soil: ' + (leaves - soil).toFixed(1) + ' dB');
  assert.ok(grass > soil && grass - soil < leaves - soil, 'grass between: ' + (grass - soil).toFixed(1) + ' dB');
  assert.ok(wetLeaves < leaves, 'rain on the leaves makes them quieter: ' + (leaves - wetLeaves).toFixed(1) + ' dB');
});
test('rain masks a step: the same step is farther under the hearing floor when it rains', () => {
  const E = world({}), W = E.wx(), i = bareSquare(E);
  const o = E.state().ag.find((a) => a.sp === 0 && !a.dead);
  o.x = i % VALLEY.W; o.y = (i / VALLEY.W) | 0;
  W.LITTER[i] = 1;
  const dry = E.stepOver(o);
  W.RAIN[i] = 0.01;
  const wet = E.stepOver(o);
  assert.ok(wet < dry - 10, 'rain noise and wet leaves: ' + dry.toFixed(1) + ' -> ' + wet.toFixed(1) + ' dB over the floor');
});
// the bare-soil level is unknown: the arms are the two ends of its own range (an arm may not leave it: tools/engine.js)
test('at the loud end of the unknown more steps are heard than at the quiet end, and every stalker heard gives up', () => {
  const run = (db) => {
    const E = world({}, 0, { 'rate.stepSoilDb': db });
    // a dry valley floor under fallen leaves, laid by the test: on this valley's bare soil and grass a stalker's step never rises over what an ape can hear, even at
    // the loud end (at most -2 dB on days 1-3, 1 Jan 2027), so there would be nothing to compare
    for (let s = 0; s < 6 * E.DAY; s++) { const w = E.wx(); for (let i = 0; i < w.LITTER.length; i++) { w.LITTER[i] = Math.max(w.LITTER[i], 0.3); w.HUM[i] *= 0.5; } E.sim(); }
    return { FS: { ...globalThis.__FS }, U: { ...globalThis.__USED } };
  };
  const quiet = run(10), loud = run(35);
  assert.ok(quiet.U['footsteps:weighed'] && quiet.FS.tries > 0, 'stalkers reached prey on the ground: ' + JSON.stringify(quiet.FS));
  assert.ok(loud.FS.over / loud.FS.tries > quiet.FS.over / quiet.FS.tries + 20, 'louder by the 25 dB between the ends: ' + JSON.stringify({ quiet: quiet.FS, loud: loud.FS }));
  assert.ok((loud.FS.heard || 0) > (quiet.FS.heard || 0), 'more heard at 35 dB than at 10: ' + JSON.stringify({ quiet: quiet.FS, loud: loud.FS }));
  assert.ok((loud.FS.gaveUp || 0) === (loud.FS.heard || 0), 'every stalker heard gave up (--surprise)');
  if (loud.FS.woke) assert.ok(loud.FS.woke <= loud.FS.asleep, 'only sleepers wake');
});
test('without it, none of it runs', () => {
  const E = world({ footsteps: false });
  for (let s = 0; s < 5 * E.DAY; s++) E.sim();
  assert.ok(!globalThis.__USED['footsteps:weighed'] && !globalThis.__FS.tries);
});
