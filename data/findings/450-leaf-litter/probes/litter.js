// Entry 450 probe: the leaves the canopy sheds, by month, against the savanna leaf-fall record (1,500-3,000 kg a hectare a year).
// Run world (R.RUN_WORLD, which has --leaf-litter). Args: seed days.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 365);
globalThis.__LIT = {}; globalThis.__PL = {}; globalThis.__USED = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const N = E.forest().tree.length, M2 = 250 * 250;
const tree = () => E.forest().tree, lit = () => E.wx().LITTER;
let crown = 0; for (let i = 0; i < N; i++) crown += tree()[i]; // m2 of crown, in squares
const months = [];
let last = 0;
for (let d = 0; d < DAYS; d++) {
  for (let s = 0; s < E.DAY; s++) E.sim();
  if ((d + 1) % 30 === 0) {
    const shed = globalThis.__LIT.shed || 0, L = lit(); let lying = 0; for (let i = 0; i < N; i++) lying += L[i];
    months.push({ day: d + 1, shedKgPerHaCrown: +(((shed - last) * M2) / (crown * M2) * 10000).toFixed(0), lyingGPerM2: +(1000 * lying / N).toFixed(1) });
    last = shed;
  }
}
const shed = globalThis.__LIT.shed || 0, L = lit(); let lying = 0; for (let i = 0; i < N; i++) lying += L[i];
const Q = globalThis.__PL.leaf || {}, rotted = -(Q.rotted || 0), moved = (Q.beyondTheWindow || 0) + (Q['carried off'] || 0);
const out = { seed: SEED, days: DAYS, meanTreeCover: +(crown / N).toFixed(3),
  shedKgPerHaCrownYear: +((shed / crown) * 10000 * (365 / DAYS)).toFixed(0), shedKgPerHaGroundYear: +((shed / N) * 10000 * (365 / DAYS)).toFixed(0),
  books: { shed: +shed.toFixed(2), rotted: +rotted.toFixed(2), movedOrCarried: +moved.toFixed(2), lying: +lying.toFixed(2), gapShare: +(Math.abs(shed - rotted + moved - lying) / Math.max(1e-9, shed)).toFixed(4) },
  months, usedLitter: !!globalThis.__USED.leafLitter };
fs.writeFileSync(__dirname + '/../litter-seed' + SEED + '.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
