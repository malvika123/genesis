// Snakebite: the rate a world really produces, against the rate the real record gives (the owner, 22 Dec 2026: "snakes shouldn't be
// every where, no?").
//
// What was wrong. An adder lies in ambush on about a third of the valley's squares, and that is roughly right: the Lamto density is
// one adder per 13 hectares, and a square is 6.25 hectares, so a third of squares holding one is what that density means. What was
// wrong is that the code read "an adder is somewhere in these 62,500 square metres" as "an adder is at my feet", and gave a flat 2%
// chance of being struck every 15-minute step. Repeated 96 times a day it produced 142 bites a person a year against a real 0.0044 —
// 32,000 times too high — and it was nine of the 25 deaths in entry 338. The law's own note claimed the rate "is CHECKED against the
// real one". Nothing had ever checked it, which is what this file is for.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');

const laws = () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  return ctx.LAWS;
};

test('the flat per-step tread chance is gone and the strike share replaces it', () => {
  const L = laws();
  assert.ok(!('snakeTreadChance' in L.illness), 'snakeTreadChance is back: a flat chance per step per square is 96 chances a day over 6 hectares');
  const s = L.illness.snakeStrikeShare;
  assert.ok(s && s.lo <= s.v && s.v <= s.hi, 'snakeStrikeShare is missing or outside its own range');
  assert.ok(s.hi < 0.5, 'the evidence caps it well below a half: most prey entering strike range are never struck');
  assert.ok(/fit/i.test(s.src), 'a number tuned to a real-record target must say so in its own source');
});

test('how close a foot comes is geometry, from the strike reach and the size of a square', () => {
  const L = laws();
  const sqM = L.phys.squareM.v, reach = L.subst.adder.strikeReachM.v;
  assert.ok(sqM > 0 && reach > 0, 'the grid size and the adder\'s reach must both be laws');
  const withinReach = (sqM * 2 * reach) / (sqM * sqM);
  // crossing a 250 m square sweeps a corridor 0.8 m wide through 62,500 m2: about one square in 300
  assert.ok(withinReach > 0.002 && withinReach < 0.005, 'the swept share should be about 0.0032, got ' + withinReach);
  // and it is a law, not a constant: a bigger square hides the adder better, which is the whole point
  const coarser = (2 * sqM * 2 * reach) / (2 * sqM * (2 * sqM));
  assert.ok(coarser < withinReach / 1.9, 'doubling the square must roughly halve the chance of a close pass');
});

test('a world produces bites at something like the real rate, not hundreds a person a year', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, snakes: true, malaria: true }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(5); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  let personSteps = 0;
  const days = 30;
  for (let d = 0; d < days; d++)
    for (let t = 0; t < 96; t++) {
      E.sim();
      for (const a of E.state().ag) if (a.sp === 0 && !a.dead) personSteps++;
    }
  const I = E.illness(), personYears = personSteps / (96 * 365), bites = I.bites;
  assert.ok(personYears > 0.5, 'too few person-years lived to say anything: ' + personYears);
  const rate = bites / personYears;
  // At the real rate, a world of a couple of person-years should see no bite at all (0.0044 x 2 = one hundredth of one). The margin here is
  // deliberately loose — this is a count of rare events, not a rate measurement — but it is still decisive: the flat per-step chance gave
  // 142 a person a year, and offering the adder as a find for a bare hand gave 26.
  assert.ok(rate < 1, bites + ' bites in ' + personYears.toFixed(2) + ' person-years = ' + rate.toFixed(2) + ' a person a year, against a real 0.0044' +
    ' (trod ' + I.bitesTrod + ', grabbed ' + I.bitesReached + ')');
  // and the two causes are counted apart, which the code's own comment claimed before it was true
  assert.ok(I.bitesTrod !== undefined && I.bitesReached !== undefined, 'the two causes of a bite are not recorded apart');
  assert.strictEqual(I.bitesTrod + I.bitesReached, I.bites, 'the two causes do not add up to the bites');
});

test('an adder cannot strike somebody who crossed no ground', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'illness.js'), 'utf8');
  assert.ok(/_snakeSq/.test(src), 'the bite path no longer tracks whether the person crossed into a new square');
  assert.ok(/crossed &&/.test(src), 'the bite is not conditioned on crossing ground: an ambusher bites what comes to it');
});
