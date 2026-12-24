// Entry 343: the same year, with phys.gastricKcalPerMin set to one end of its own declared range (argv[4]).
// Entry 340 was: one full year in the real world after the snakebite fix (entry 338, arm 2's runner, with the illness tally added).
// Was entry 338, arm 2: one full year in the real world, instrumented so a death has a reason and nothing is counted as lost
// that merely walked out of the window (the owner, 22 Dec 2026: "its bad that we have a window to observe when animals and
// hominins can go outside and we will count that as loss in pop" — true for animals; hominins cannot be lost that way,
// src/openvalley.js:158 refuses any shift that would push one out).
const { createEngine } = require('/Users/malvikasen/genesis-arch2/tools/engine');
const X = require('/Users/malvikasen/genesis-arch2/tools/experiment-core');
const R = require('/Users/malvikasen/genesis-arch2/tools/real-world');
const seed = +(process.argv[2] || 11), days = +(process.argv[3] || 365), gut = +(process.argv[4] || 2.5);
// Entry 354: the dream (entry 312, the owner's design of 20 Dec 2026), registered 1-40, NOT SET. A band with the labelled view lives
// this many years and has children; the real world then begins with those children, who have raw senses and no labels.
const dreamYears = +(process.argv[5] || 0);
const cfg = X.fromArgs({ ...R.ON, 'dream-years': dreamYears }).cfg;
if ((cfg.dreamYears ?? 0) !== dreamYears) throw new Error('the dream-years setting did not reach the config: asked ' + dreamYears + ', got ' + cfg.dreamYears);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97, laws: { 'phys.gastricKcalPerMin': gut } });
E.setSeed(seed);
globalThis.__USED = {}; globalThis.__FOOD = { units: 0 };
globalThis.__ML = {}; globalThis.__LED = {}; globalThis.__LW = {}; globalThis.__EL = {}; globalThis.__MATE = {}; // the energy ledger, so a run can say where the food went
const out = { seed, days, gastricKcalPerMin: gut, dreamYears, onCount: Object.keys(R.ON).length };
const NAME = ['hominin', 'herbivore', 'carnivore', 'fish'];
try {
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 365 });
  const st0 = E.state();
  out.startedWith = {};
  for (let sp = 0; sp < 4; sp++) out.startedWith[NAME[sp]] = st0.ag.filter((a) => a.sp === sp && !a.dead).length;
  // every hominin alive now; anyone who appears later was BORN (state() has no `born` field at all, which is why the
  // first run of this entry reported born: null and nobody could say whether a single child arrived in 365 days)
  const known = new Set(st0.ag.filter((a) => a.sp === 0).map((a) => a.id));
  const born = [], gone = [];
  let ate = 0, steps = 0, peakPop = known.size;
const ACTN = {};
  const alive0 = new Map(st0.ag.filter((a) => a.sp === 0).map((a) => [a.id, a]));
  for (let d = 0; d < days; d++) {
    for (let t = 0; t < 96; t++) {
      E.sim();
      for (const a of E.state().ag) {
        if (a.sp !== 0 || a.dead) continue;
        steps++; if (a.act === 9) ate++; ACTN[a.act] = (ACTN[a.act] || 0) + 1;
        if (!known.has(a.id)) { known.add(a.id); born.push({ day: d, id: a.id }); alive0.set(a.id, a); }
      }
    }
    // who died today, and why — the thing that was missing
    for (const [id, a] of alive0) {
      if ((a.dead || a.gone) && !a._logged) {
        a._logged = 1;
        gone.push({ day: d, age: +(a.age / (96 * 365)).toFixed(1), cause: a.cause || 'NOT RECORDED', wasBornHere: !alive0.has(id) ? 0 : (born.some((b) => b.id === id) ? 1 : 0) });
      }
    }
    const now = E.state().ag.filter((a) => a.sp === 0 && !a.dead).length;
    if (now > peakPop) peakPop = now;
    if (now === 0) { out.diedOutOnDay = d; break; }
  }
  const st = E.state();
  out.ran = true;
  out.feedingHours = +(24 * ate / (steps || 1)).toFixed(2);
  // The time budget, beside the feeding hours and INSIDE the try, which is where ACTN and steps are declared. Entry 342 put this after the
  // catch, where neither is in scope, and the whole run died on a ReferenceError after ten minutes of simulation.
  { const AN = { 8: 'stay', 9: 'eat', 10: 'drink', 11: 'sleep', 12: 'mate', 13: 'attack', 14: 'give', 15: 'take', 16: 'drop', 17: 'strike', 18: 'climb' };
    out.hoursPerDay = {};
    for (const [k, v] of Object.entries(ACTN)) { const n = AN[k] || 'walk'; out.hoursPerDay[n] = +((out.hoursPerDay[n] || 0) + (24 * v) / Math.max(1, steps)).toFixed(2); } }
  out.peakPopulation = peakPop;
  out.bornCount = born.length;
  out.bornDays = born.slice(0, 20).map((b) => b.day);
  out.homininDeaths = gone;
  out.deathsByCause = gone.reduce((m, g) => ((m[g.cause] = (m[g.cause] || 0) + 1), m), {});
  out.allDeaths = st.deaths;
  // in the window now, plus what walked out and what is parked: a population that balances
  out.inWindow = {};
  for (let sp = 0; sp < 4; sp++) out.inWindow[NAME[sp]] = st.ag.filter((a) => a.sp === sp && !a.dead).length;
  const C = st.CROSSED || { in: [], out: [] };
  out.crossedOut = (C.out || []).reduce((s, v) => s + (v || 0), 0);
  out.crossedIn = (C.in || []).reduce((s, v) => s + (v || 0), 0);
  out.parked = st.PARK && st.PARK.size !== undefined ? st.PARK.size : (globalThis.PARK && globalThis.PARK.size) || null;
  out.windowMoved = st.OX !== undefined ? { OX: st.OX, OY: st.OY } : 'not exposed';
  // do the books balance?
  out.ledger = {};
  try { out.ledger.plants = E.plantCheck ? E.plantCheck() : 'not callable'; } catch (e) { out.ledger.plants = 'threw: ' + e.message; }
  // the illness tally, which entry 338 never captured — so nobody could say how many bites there had been, only how many deaths
  try {
    const I = E.illness();
    out.illness = { ...I };
    out.personYears = +(steps / (96 * 365)).toFixed(3);
    out.bitesPerPersonYear = +((I.bites / Math.max(1e-9, steps / (96 * 365)))).toFixed(4);
    out.realBitesPerPersonYear = 0.0044;
  } catch (e) { out.illness = 'threw: ' + e.message; }
  // where the store went, by the source line that moved it (src/ledger.js). Entry 339 found the stomach destroying 1,000 kcal a person a
  // day here; this is now reported on every run so it cannot hide again.
  const Q = globalThis.__EL || {}, pd = Math.max(1e-9, steps / 96);
  out.energy = { perPersonDay: {}, unrecorded: +(Q.unrecorded || 0).toFixed(6), leakSteps: Q.leakSteps || 0 };
  for (const [k, v] of Object.entries(Q)) if (k[0] === 'L' && Math.abs(v / pd) >= 0.01) out.energy.perPersonDay[k] = +(v / pd).toFixed(2);
  out.energy.intoStomach = +(-(Q.L2276 || 0) / pd).toFixed(2);
  out.energy.outOfStomach = +((Q.L216 || 0) / pd).toFixed(2);
  out.energy.stillInStomachs = +[...alive0.values()].reduce((t, a) => t + (a.gutE || 0), 0).toFixed(2);
  try { out.ledger.landWater = E.landWaterCheck ? E.landWaterCheck() : 'not callable'; } catch (e) { out.ledger.landWater = 'threw: ' + e.message; }
} catch (e) {
  out.ran = false; out.error = e && e.message;
  out.where = (e && e.stack || '').split('\n').slice(1, 4).map((s) => s.trim());
}
const marks = globalThis.__USED || {};
out.poisonMarks = { toxicity: marks.toxicity || 0, berryAversion: marks.berryAversion || 0 };
out.dreamYears = dreamYears;
// THE QUESTION THIS RUN EXISTS TO ANSWER: did the labelled band raise any children at all? world.js sets DREAMKIDS at the
// handover to the number of surviving raw-sensed children. Zero children in every run of 22-24 December is why this is asked
// before any fifteen-year run is attempted.
out.dreamKids = (typeof E.dreamKids === 'function' ? E.dreamKids() : (globalThis.DREAMKIDS ?? null));
out.marksMade = Object.keys(marks).length;
const FM = { 'one-decay': 'oneDecay', 'branch-fall': 'branchFall', 'fallen-fruit': 'fallenFruit', malaria: 'malaria',
  helminths: 'helminths', snakes: 'snakes', 'carcass-disease': 'carcassDisease', cancer: 'cancer', 'kin-distress': 'kinDistress',
  'effort-counts': 'effortCounts', 'water-camp': 'waterCamp', orbital: 'orbital', 'gut-kcal': 'gutKcal', medicine: 'medicine',
  'smell-memory': 'smellMemory' };
out.switchedOnButAsleep = Object.entries(FM).filter(([f, m]) => R.ON[f] && !marks[m]).map(([f]) => f);
console.log(JSON.stringify(out, null, 1));
