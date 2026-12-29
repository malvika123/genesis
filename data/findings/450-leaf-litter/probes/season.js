// Entry 450 probe 2: why the canopy shed almost nothing for ten months. Every 15 days: mean young-leaf share of the crown (YL / tree),
// mean soil moisture under trees, the leaf calendar cue, and leaf shed so far. Run world, no hominins (plants only matter). Args: seed days.
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 365);
globalThis.__LIT = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const out = [];
for (let d = 0; d < DAYS; d++) {
  for (let s = 0; s < E.DAY; s++) E.sim();
  if (d % 15 === 14) {
    const T = E.forest().tree, Y = E.forest().YL, M = E.wx().MOIST;
    let n = 0, yl = 0, m = 0;
    for (let i = 0; i < T.length; i++) if (T[i] > 0.05) { n++; yl += Y ? Y[i] / T[i] : 0; m += M[i]; }
    out.push({ day: d + 1, leafShare: +(yl / n).toFixed(3), moistUnderTrees: +(m / n).toFixed(3), shedKg: +(globalThis.__LIT.shed || 0).toFixed(1) });
    console.log(JSON.stringify(out[out.length - 1]));
  }
}
require('fs').writeFileSync(__dirname + '/../season-seed' + SEED + '.json', JSON.stringify(out, null, 1));
