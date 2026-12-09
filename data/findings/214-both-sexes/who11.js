// Entry 205: who dies of hunger, by sex, age and nursing? Each person is classed by the last state seen (every 4th step): juvenile (below maturity), adult male, adult female pregnant, adult female nursing (a.milk with milk left), adult female other, elder (age past 0.8 of lifespan). For each class: people, hunger deaths, predator deaths, alive at the end. Standard settings, normal supply, mating reward as default.
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97;
if (process.env.FA) f['feed-adult'] = +process.env.FA; if (process.env.MB) f['mate-bonus'] = +process.env.MB;
const S = X.fromArgs(f), DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  const info = new Map(), seen = new Set(), cause = new Map();
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    if (t % 4) continue;
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone && a.age >= a.S.mat) {
      let o = info.get(a);
      if (!o) { const g = {}; for (const k in a.g) if (typeof a.g[k] === 'number') g[k] = +a.g[k].toFixed(3); info.set(a, o = { g, ageFrac: +(a.age / a.lf).toFixed(2), momAlive: a.mom && !a.mom.dead && !a.mom.gone ? 1 : 0, x0: a.x, y0: a.y, bred: 0 }); }
      if (a.preg || (a.milk && a.milk.left > 0)) o.bred = 1;
    }
    for (const a of info.keys()) if ((a.dead || a.gone) && !seen.has(a)) { seen.add(a); cause.set(a, a.dead ? a.cause || 'unknown' : a.hp <= 0 ? 'wounds' : a.w <= 0 ? 'thirst' : a.e <= 0 ? 'hunger' : 'other'); }
  }
  const rows = []; for (const [a, o] of info) rows.push({ seed, sex: a.sex ? 'F' : 'M', died: seen.has(a) ? cause.get(a) : 'alive', ...o });
  console.log(JSON.stringify(rows));
}
