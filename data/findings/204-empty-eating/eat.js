// Entry 204: how many eat-action steps actually raise energy? Counts (sim.js diagnostic hook, no effect on worlds): eat steps, eat steps that raised energy, energy gained. Normal supply, lust 2, mate bonus M from env MB (default 1).
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97; if (process.env.MB !== undefined) f['mate-bonus'] = +process.env.MB;
const S = X.fromArgs(f), DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  globalThis.__EAT = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  let steps = 0, pd = 0;
  for (let t = 1; t <= E.DAY * DAYS; t++) { E.sim(); let n = 0; for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone) { n++; if (!a.asleep) steps++; } pd += n / E.DAY; }
  const M = globalThis.__EAT;
  console.log(JSON.stringify({ seed, mateBonus: f['mate-bonus'] ?? 1, days: DAYS, awakePersonSteps: steps, eatSteps: M.att || 0, eatShare: +((M.att || 0) / steps).toFixed(3), eatStepsThatGained: M.ok || 0, shareOfEatStepsThatGained: +((M.ok || 0) / Math.max(1, M.att || 0)).toFixed(3), energyUnitsGained: +(M.gain || 0).toFixed(0), unitsPerEatStep: +((M.gain || 0) / Math.max(1, M.att || 0)).toFixed(3), unitsPerPersonDay: +((M.gain || 0) / pd).toFixed(2), alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length }));
}
