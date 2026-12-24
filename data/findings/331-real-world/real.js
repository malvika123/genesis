// Entry 331: run the world with every piece of reality on, and report what breaks.
const { createEngine } = require('/Users/malvikasen/genesis-arch2/tools/engine');
const X = require('/Users/malvikasen/genesis-arch2/tools/experiment-core');
const R = require('/Users/malvikasen/genesis-arch2/tools/real-world');
const seed = +(process.argv[2] || 11), days = +(process.argv[3] || 60);
const cfg = X.fromArgs(R.ON).cfg;
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
E.setSeed(seed);
globalThis.__USED = {};
globalThis.__FOOD = { units: 0 };
globalThis.__ML = {}; globalThis.__LED = {}; globalThis.__LW = {};
const out = { seed, days, onCount: Object.keys(R.ON).length };
let step = 0;
try {
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 365 });
  out.spinup = 'survived the spin-up year';
  let ate = 0, steps = 0;
  for (let d = 0; d < days; d++)
    for (let t = 0; t < 96; t++) {
      E.sim(); step++;
      for (const a of E.state().ag) { if (a.sp !== 0 || a.dead) continue; steps++; if (a.act === 9) ate++; }
    }
  const st = E.state(), ag = st.ag.filter((a) => a.sp === 0 && !a.dead);
  out.ran = true;
  out.alive = ag.length;
  out.feedingHours = +(24 * ate / (steps || 1)).toFixed(2);
  out.deaths = st.deaths;
  out.born = st.born ?? null;
} catch (e) {
  out.ran = false;
  out.threwAtStep = step;
  out.error = e && e.message;
  out.where = (e && e.stack || '').split('\n').slice(1, 4).map((s) => s.trim());
}
// which of them actually acted
const marks = globalThis.__USED || {};
out.marksMade = Object.keys(marks).length;
out.areasOfLaw = Object.keys(marks).filter((k) => k.startsWith('law:')).map((k) => k.slice(4));
const FEATUREMARK = { 'one-decay': 'oneDecay', 'branch-fall': 'branchFall', 'fallen-fruit': 'fallenFruit', malaria: 'malaria',
  helminths: 'helminths', snakes: 'snakes', 'carcass-disease': 'carcassDisease', cancer: 'cancer', 'kin-distress': 'kinDistress',
  'effort-counts': 'effortCounts', 'water-camp': 'waterCamp', orbital: 'orbital', 'gut-kcal': 'gutKcal', medicine: 'medicine',
  'smell-memory': 'smellMemory' };
out.switchedOnButAsleep = Object.entries(FEATUREMARK).filter(([f, m]) => R.ON[f] && !marks[m]).map(([f]) => f);
out.marks = Object.fromEntries(Object.entries(marks).filter(([k]) => !k.startsWith('law:')));
console.log(JSON.stringify(out, null, 1));
