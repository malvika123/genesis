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
  const sex = new Map(), seen = new Set(), dday = new Map(), mon = {};
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    if (t % 4) continue;
    const m = Math.floor(t / E.DAY / 30);
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone && a.age >= a.S.mat) {
      sex.set(a, a.sex ? 'F' : 'M'); const k = (a.sex ? 'F' : 'M') + m; const o = mon[k] || (mon[k] = { n: 0, e: 0 }); o.n++; o.e += a.e;
    }
    for (const a of sex.keys()) if ((a.dead || a.gone) && !seen.has(a)) { seen.add(a); if (a.dead ? (a.cause === 'hunger') : (a.e <= 0 && a.hp > 0)) dday.set(a, Math.floor(t / E.DAY)); }
  }
  const dd = { F: [], M: [] }; for (const [a, d] of dday) dd[sex.get(a)].push(d);
  const em = {}; for (const k in mon) em[k] = +(mon[k].e / mon[k].n).toFixed(1);
  console.log(JSON.stringify({ seed, days: DAYS, hungerDeathDays: dd, meanEnergyByMonth: em }));
}
