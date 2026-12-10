// Entry 205: who dies of hunger, by sex, age and nursing? Each person is classed by the last state seen (every 4th step): juvenile (below maturity), adult male, adult female pregnant, adult female nursing (a.milk with milk left), adult female other, elder (age past 0.8 of lifespan). For each class: people, hunger deaths, predator deaths, alive at the end. Standard settings, normal supply, mating reward as default.
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97;
if (process.env.FC) f['fertile-by-energy'] = +process.env.FC; if (process.env.TB) f['thin-birth'] = +process.env.TB; if (process.env.FT) f['fat-f'] = +process.env.FT; if (process.env.HM) f['hunger-mate'] = +process.env.HM; if (process.env.FA) f['feed-adult'] = +process.env.FA; if (process.env.EE) f['empty-eat'] = +process.env.EE; 
if (process.env.MB) f['mate-bonus'] = +process.env.MB;
if (process.env.MB) f['mate-bonus'] = +process.env.MB;
const S = X.fromArgs(f), DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  globalThis.__LED = true; const cls = new Map(), seen = new Set(), cause = new Map(), first = new Map(), last = new Map(), e0 = new Map(), e1 = new Map();
  const classOf = (a) => (a.age < a.S.mat ? 'juvenile' : a.age > 0.8 * a.lf ? 'elder' : !a.sex ? 'adultMale' : a.preg ? 'femalePregnant' : a.milk && a.milk.left > 0 ? 'femaleNursing' : 'femaleOther');
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    if (t % 4) continue;
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone) { cls.set(a, classOf(a)); if (!first.has(a)) { first.set(a, t); e0.set(a, a.e); } last.set(a, t); e1.set(a, a.e); }
    for (const a of cls.keys()) if ((a.dead || a.gone) && !seen.has(a)) { seen.add(a); cause.set(a, a.dead ? a.cause || 'unknown' : a.hp <= 0 ? 'wounds' : a.w <= 0 ? 'thirst' : a.e <= 0 ? 'hunger' : 'other'); }
  }
  const out = {};
  for (const [a, c] of cls) {
    if (a.age < a.S.mat) continue; // grown people only
    const gain = Object.values(a._kc || {}).reduce((x, y) => x + y, 0), fate = !seen.has(a) ? 'alive' : cause.get(a) === 'hunger' ? 'starved' : 'otherDeath', key = (a.sex ? 'F' : 'M') + '_' + fate, o = out[key] || (out[key] = { n: 0, days: 0, kc: {} });
    o.n++; o.ot = o.ot || {}; for (const [k, v] of Object.entries(a._ot || {})) o.ot[k] = (o.ot[k] || 0) + v; o.gain = (o.gain || 0) + gain; o.base = (o.base || 0) + (a._bb || 0); o.work = (o.work || 0) + (a._wk || 0); o.dE = (o.dE || 0) + (e1.get(a) - e0.get(a)); o.days += (last.get(a) - first.get(a)) / E.DAY; for (const [k, v] of Object.entries(a._kc || {})) o.kc[k] = (o.kc[k] || 0) + v;
  }
  console.log(JSON.stringify({ seed, days: DAYS, births: (E.state().births ?? null), energy: out }));
}
