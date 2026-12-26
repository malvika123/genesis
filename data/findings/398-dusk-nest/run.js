// Entry 398: nesting at dusk. Six arms, one at a time, real year. Prediction: prediction-written-before.txt
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core');
const R = require(G + '/tools/real-world'); // the real world is { ...R.ON }: the flag 'real-world' does not exist (entry 399)
const V = { W: 200, H: 240, lat: -0.122 }, DAYS = 60, SEED = 11;
const ARMS = [
  { id: 'A', dusk: false, tm: 0.4, laws: null },
  { id: 'B', dusk: true, tm: 0.4, laws: null },
  { id: 'C', dusk: true, tm: 0.1, laws: null },
  { id: 'D', dusk: true, tm: 0.4, laws: { 'nest.pull': 1.65 } },
  { id: 'E', dusk: true, tm: 0.4, laws: { 'nest.pull': 6.6 } },
  { id: 'F', dusk: true, tm: 0.4, laws: { 'nest.hungerYield': 0 } },
];
const only = process.argv[2] ? process.argv[2].split(',') : null, out = [];
for (const arm of ARMS) {
  if (only && !only.includes(arm.id)) continue;
  const E = createEngine({ valley: V, yearDays: 365, ...(arm.laws ? { laws: arm.laws } : {}) }); // REAL year, always
  E.setSeed(SEED);
  globalThis.__USED = {};
  E.reset({ ...X.fromArgs({ ...R.ON, 'tree-min': arm.tm, 'dusk-nest': arm.dusk }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  let sleep = 0, sleepUp = 0, night = 0, nightUp = 0;
  const t0 = Date.now();
  for (let d = 0; d < DAYS; d++) {
    for (let s = 0; s < E.DAY; s++) {
      E.sim();
      const p = (((E.state().tick % E.DAY) / E.DAY + 0.5) % 1), isN = p >= 0.75 || p < 0.25;
      for (const a of E.state().ag) {
        if (a.dead || a.sp !== 0) continue;
        if (a.asleep) { sleep++; if (a.up) sleepUp++; }
        if (isN) { night++; if (a.up) nightUp++; }
      }
    }
    if (d % 15 === 14) process.stderr.write('arm ' + arm.id + ' day ' + (d + 1) + ' (' + Math.round((Date.now() - t0) / 1000) + ' s)\n');
  }
  const st = E.state(), deaths = {};
  for (const k of Object.keys(st.deaths || {})) if (/^Person: /.test(k)) deaths[k.slice(8)] = st.deaths[k];
  const U = globalThis.__USED;
  out.push({ arm: arm.id, duskNest: arm.dusk, treeMin: arm.tm, laws: arm.laws, sleepUpPct: +(100 * sleepUp / Math.max(1, sleep)).toFixed(1),
    nightUpPct: +(100 * nightUp / Math.max(1, night)).toFixed(1), alive: st.ag.filter((a) => !a.dead && a.sp === 0).length,
    deaths, used: { duskNest: U.duskNest || 0, duskNestClimb: U.duskNestClimb || 0, duskNestStay: U.duskNestStay || 0 } });
  console.log(JSON.stringify(out[out.length - 1]));
}
