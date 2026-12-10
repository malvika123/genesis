// Entry 228: does the model's soil dry out? every 15 days: mean moisture on land, share of land under 0.2, and mean moisture on root squares.
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97;
if (process.env.WY) f['weather-year'] = true; if (process.env.RMM) f['valley-rain-mm'] = +process.env.RMM; if (process.env.CAP) f['soil-cap-mm'] = +process.env.CAP;
const S = X.fromArgs(f), seed = +process.argv[2], DAYS = +process.argv[3];
globalThis.__MO = [];
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
for (let t = 1; t <= E.DAY * DAYS; t++) E.sim();
console.log(JSON.stringify({ seed, moisture: globalThis.__MO }));
