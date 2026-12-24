// Entry 330: how many hours a day do they feed, how much energy do they take in, and does a calorie-paced stomach
// bring either near a real chimpanzee's day (314 min, about 2,433 kcal at Kanyawara)?
// Arms: off = laws off, no stomach | laws = laws, no stomach | gut6 = laws + stomach 6 h | kcal = laws + stomach 6 h + gut-kcal.
const { createEngine } = require('/Users/malvikasen/genesis-arch2/tools/engine'); const X = require('/Users/malvikasen/genesis-arch2/tools/experiment-core');
const arg = process.argv[2], seed = +(process.argv[3] || 11);
const full = { 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'fire-clock': true, 'env-clock': true, 'leaf-cal': true,
  follow: 3, 'water-places': 12, 'water-recall': 2.5, 'water-memory': 1095, 'sand-streams': 12, 'dig-act': true,
  feces: 36, 'feces-net': true, soiling: true, materials: true, urine: true, parasites: true, 'food-cap': 75, 'seed-rain': 17 };
const extra = { off: {}, laws: { laws: true }, gut6: { laws: true, 'hom-gut': 6 }, kcal: { laws: true, 'hom-gut': 6, 'gut-kcal': true } }[arg];
if (!extra) { console.error('arm must be off | laws | gut6 | kcal'); process.exit(2); }
const cfg = X.fromArgs({ ...full, ...extra }).cfg;
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
E.setSeed(seed); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 365 });
globalThis.__FOOD = { units: 0 };
globalThis.__USED = {}; // the honesty mark: a switch on while its code sleeps makes any result from it a false positive
let steps = 0, ate = 0, kcal = 0;
// What one store unit is worth in kcal, derived from the body's own numbers instead of guessed. The first version used
// 86 x mass^0.792 / 100 = about 16 kcal a unit, which made a whole day of living (dE: 7 units) come to 112 kcal and
// reported intakes of 139-193 kcal a day - a 13-fold 'shortfall' that was entirely this line (entry 330, read 22 Dec).
// A unit is a fraction of a day's energy: dE units cover one day, so one unit is a real day's energy divided by dE.
const KCAL_A_DAY = 2350; // a 40 kg hominin's day, the same figure the target uses
const kcalPerUnit = (a, dE) => KCAL_A_DAY / (dE || 7);
for (let d = 0; d < 40; d++) for (let t = 0; t < 96; t++) {
  const before = globalThis.__FOOD.units;
  E.sim();
  const got = globalThis.__FOOD.units - before;
  for (const a of E.state().ag) { if (a.sp !== 0 || a.dead) continue; steps++; if (a.act === 9) ate++; }
  if (got > 0) kcal += got;
}
const st = E.state(), ag = st.ag.filter((a) => a.sp === 0 && !a.dead);
const people = steps / (40 * 96) || 1; // mean living hominins over the run
const hours = 24 * ate / steps;
const unitKcal = kcalPerUnit(ag[0], ag[0] && ag[0].S ? ag[0].S.dE : 7);
console.log(JSON.stringify({
  arm: arg, seed, hours: +hours.toFixed(2), target_hours: 5.2,
  kcalPerDay: +((kcal / people / 40) * unitKcal).toFixed(0), target_kcal: 2350,
  alive: ag.length, meanStore: +(ag.reduce((s, a) => s + a.e, 0) / (ag.length || 1)).toFixed(1),
  deaths: st.deaths, unitsPerPersonStep: +(globalThis.__FOOD.units / steps).toFixed(5),
  gutKcalMark: globalThis.__USED.gutKcal || 0,
}));
