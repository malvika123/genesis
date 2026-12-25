// Paired, single-process probe for the survival effect of learning danger from others.
// Usage: node tools/analysis/vicarious-measure.js [--seeds 1-3] [--days 20] [--valley] [other experiment switches]
// Run only when the machine is free. Both arms use the same seed, but the learned policy can change later RNG consumption.
const { createEngine } = require('../engine');
const X = require('../experiment-core');

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const k = process.argv[i].replace(/^--/, ''), v = process.argv[i + 1];
  if (v !== undefined && !v.startsWith('--')) (args[k] = v), i++;
  else args[k] = true;
}
const seeds = X.seedList(String(args.seeds || '1-3')), days = +(args.days || 20), valley = !!args.valley;
if (!Number.isFinite(days) || days < 1) throw new Error('--days must be a positive number');
const common = { ...args };
delete common.seeds; delete common.days; delete common.valley; delete common['no-vicar'];
const arms = [
  { label: 'vicar-on', cfg: X.fromArgs(common).cfg },
  { label: 'vicar-off', cfg: X.fromArgs({ ...common, 'no-vicar': true }).cfg }
];
const makeEngine = () => createEngine(valley ? { valley: { W: 200, H: 240, lat: -0.122 } } : {});
function measure(seed, arm) {
  globalThis.__VIC = {};
  const E = makeEngine();
  E.setSeed(seed);
  E.reset({ ...arm.cfg, ...(valley ? { valley: true } : {}) });
  let homininYears = 0, steps = 0, births = 0, peakPopulation = 0;
  const ageExposureYears = { '0-4': 0, '5-13': 0, '14-39': 0, '40+': 0 };
  const seenIds = new Set(E.state().ag.filter((a) => a.sp === 0).map((a) => a.id));
  const founders = seenIds.size;
  for (; steps < days * E.DAY; steps++) {
    const people = E.state().ag.filter((a) => a.sp === 0);
    homininYears += people.length / E.TY;
    for (const a of people) {
      const years = (a.age + 1) / E.TY, band = years < 5 ? '0-4' : years < 14 ? '5-13' : years < 40 ? '14-39' : '40+';
      ageExposureYears[band] += 1 / E.TY;
    }
    E.sim();
    const after = E.state().ag.filter((a) => a.sp === 0);
    for (const a of after) if (!seenIds.has(a.id)) { seenIds.add(a.id); births++; }
    peakPopulation = Math.max(peakPopulation, after.length);
  }
  const endingPopulation = E.state().ag.filter((a) => a.sp === 0).length;
  const d = globalThis.__VIC;
  const deathsByCause = d.deathsByCause || {}, deathsByAgeCause = d.deathsByAgeCause || {};
  const rate = (n, exposure = homininYears) => +(100 * n / Math.max(exposure, 1e-9)).toFixed(2);
  const ageSpecificRates = Object.fromEntries(Object.entries(ageExposureYears).map(([band, exposure]) => {
    const causes = Object.fromEntries(Object.entries(deathsByAgeCause).filter(([key]) => key.startsWith(band + '|')).map(([key, n]) => [key.slice(band.length + 1), n]));
    return [band, { personYears: +exposure.toFixed(3), deathsByCause: causes,
      deathsPer100PersonYears: Object.fromEntries(Object.entries(causes).map(([cause, n]) => [cause, rate(n, exposure)])) }];
  }));
  return {
    seed, arm: arm.label, days, valley, TY, DAY: E.DAY, modelDaysPerYear: +(TY / E.DAY).toFixed(2), founders, births, peakPopulation, endingPopulation, homininYears: +homininYears.toFixed(2),
    deathsByCause, deathsPer100HomininYears: Object.fromEntries(Object.entries(deathsByCause).map(([k, n]) => [k, rate(n)])),\n    ageSpecificRates,
    awakeSteps: d.awakeSteps || 0,
    eatPerAwake: +((d.eatSteps || 0) / Math.max(1, d.awakeSteps || 0)).toFixed(4),
    movePerAwake: +((d.moveChoiceSteps || 0) / Math.max(1, d.awakeSteps || 0)).toFixed(4),
    lowEnergyEat: d.lowEnergyEatSteps || 0, lowEnergyMove: d.lowEnergyMoveSteps || 0, giveSteps: d.giveSteps || 0,
    hunterSeenSteps: d.hunterSeenSteps || 0, fearWithHunterSteps: d.fearWithHunterSteps || 0,
    fearEatSteps: d.fearEatSteps || 0, fearMoveSteps: d.fearMoveSteps || 0, fearClimbSteps: d.fearClimbSteps || 0,
    flightEligibleSteps: d.flightEligibleSteps || 0, flightBiasedMoveSteps: d.flightBiasedMoveSteps || 0,
    flightPullChosenSum: +(d.flightPullChosenSum || 0).toFixed(4),
    meanFear: +((d.fearSum || 0) / Math.max(1, d.awakeSteps || 0)).toFixed(4),
    observedEvents: d.observedEvents || 0, penaltyEvents: d.penaltyEvents || 0, penaltyMagnitude: +(d.penaltyMagnitude || 0).toFixed(4), penaltyByVictimAction: d.penaltyByVictimAction || {}, hurtSum: +(d.hurtSum || 0).toFixed(4), fearAdded: +(d.fearAdded || 0).toFixed(4)
  };
}
for (const seed of seeds) {
  const on = measure(seed, arms[0]), off = measure(seed, arms[1]);
  console.log(JSON.stringify({ seed, on, off,
    deltaDeathsPer100HY: Object.fromEntries([...new Set([...Object.keys(on.deathsPer100HomininYears), ...Object.keys(off.deathsPer100HomininYears)])]
      .map((cause) => [cause, +((on.deathsPer100HomininYears[cause] || 0) - (off.deathsPer100HomininYears[cause] || 0)).toFixed(2)]))
  }));
}
