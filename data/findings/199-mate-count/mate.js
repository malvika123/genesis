// Entry 199: how many of the mate-action steps are real matings? Counts (sim.js diagnostic hook, no effect on worlds): attempts by sex, attempts while not ready, matings that found a partner. Standard settings, normal plant supply.
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97;
const S = X.fromArgs(f), DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  globalThis.__MATE = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  let steps = 0, births = 0; const born = new Set(E.state().ag.filter((a) => a.sp === 0));
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone) { if (!born.has(a)) { born.add(a); births++; } if (!a.asleep) steps++; }
  }
  const M = globalThis.__MATE, att = (M.mAtt || 0) + (M.fAtt || 0);
  console.log(JSON.stringify({ seed, days: DAYS, awakePersonSteps: steps, attemptsMale: M.mAtt || 0, attemptsFemale: M.fAtt || 0, attemptShare: +(att / steps).toFixed(3), notReadyShareOfAttempts: +(((M.mNotReady || 0) + (M.fNotReady || 0)) / Math.max(1, att)).toFixed(3), matingsFound: M.ok || 0, births, alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length }));
}
