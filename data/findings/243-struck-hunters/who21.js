// Entry 205: who dies of hunger, by sex, age and nursing? Each person is classed by the last state seen (every 4th step): juvenile (below maturity), adult male, adult female pregnant, adult female nursing (a.milk with milk left), adult female other, elder (age past 0.8 of lifespan). For each class: people, hunger deaths, predator deaths, alive at the end. Standard settings, normal supply, mating reward as default.
const H = (process.env.GEN || process.env.HOME + '/genesis') + '/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97;
if (process.env.PD) f['practice-days'] = +process.env.PD; if (process.env.WH) f['work-heat'] = +process.env.WH; if (process.env.CF) f['confront'] = true; if (process.env.PN) f['pans'] = true; if (process.env.IR) f['intake-rate'] = true; if (process.env.SS) f['sound-square'] = true; if (process.env.TD) f['thirst-days'] = +process.env.TD; if (process.env.CPH) f['climb-physics'] = true; if (process.env.NW) f['need-wakes'] = true; if (process.env.PR) f['preg-real'] = +process.env.PR; if (process.env.WS) f['walk-square'] = true; if (process.env.VS) f['valley-speed'] = +process.env.VS; if (process.env.SU) f['spinup-days'] = +process.env.SU; if (process.env.LC) f['leaf-cal'] = true; if (process.env.GF) f['give-fair'] = true; if (process.env.CAP) f['soil-cap-mm'] = +process.env.CAP; if (process.env.FH) f['fixed-habit-probe'] = true; if (process.env.FC) f['fertile-by-energy'] = +process.env.FC; if (process.env.TB) f['thin-birth'] = +process.env.TB; if (process.env.FT) f['fat-f'] = +process.env.FT; if (process.env.HM) f['hunger-mate'] = +process.env.HM; if (process.env.FA) f['feed-adult'] = +process.env.FA; if (process.env.WY) f['weather-year'] = true; if (process.env.FCK) f['fire-clock'] = true; if (process.env.EC) f['env-clock'] = true; if (process.env.WC) f['wean-care'] = true; if (process.env.CR) f['clock-roots'] = true; if (process.env.CG) f['clock-grass'] = true; if (process.env.CL) f['clock-leaves'] = true; if (process.env.RMM) f['valley-rain-mm'] = +process.env.RMM; if (process.env.DS) f['dig-soil'] = +process.env.DS; if (process.env.DB) f['dig-bare'] = +process.env.DB; if (process.env.EE) f['empty-eat'] = +process.env.EE; 
if (process.env.MB) f['mate-bonus'] = +process.env.MB;
if (process.env.MB) f['mate-bonus'] = +process.env.MB;
if (process.env.VS) f['valley-speed'] = +process.env.VS;
const S = X.fromArgs(f), DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  globalThis.__HUN = {}; globalThis.__MO = []; const dday = new Map(); const cls = new Map(), seen = new Set(), cause = new Map();
  const classOf = (a) => (a.age < a.S.mat ? 'juvenile' : a.age > 0.8 * a.lf ? 'elder' : !a.sex ? 'adultMale' : a.preg ? 'femalePregnant' : a.milk && a.milk.left > 0 ? 'femaleNursing' : 'femaleOther');
  const FOL = [], LAST = new Map();
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    { // entry 243: does a hunter that was gone at leave? Struck (cfT this step) against hunters beside an awake grown hominin that were not; one sample per hunter per day; followed 4 and 16 steps
      const st = E.state(), tk = st.tick, ag = st.ag;
      const near = (h) => ag.some((o) => o.sp === 0 && !o.dead && !o.gone && Math.abs(o.x - h.x) <= 1 && Math.abs(o.y - h.y) <= 1);
      for (const f2 of FOL) if (!f2.done) { const dt = tk - f2.t0; if (dt === 4) f2.n4 = !f2.h.dead && near(f2.h); if (dt === 16) { f2.n16 = !f2.h.dead && near(f2.h); f2.done = true; } }
      for (const h of ag) {
        if (h.sp !== 2 || h.dead || h.asleep) continue;
        if (h.cfT === tk) { LAST.set(h, tk); FOL.push({ h, t0: tk, struck: true }); continue; }
        if ((LAST.get(h) ?? -1e9) > tk - 96 || (h.cfT ?? -1e9) > tk - 96) continue;
        if (!ag.some((o) => o.sp === 0 && !o.dead && !o.gone && !o.asleep && o.age >= o.S.mat && Math.abs(o.x - h.x) <= 1 && Math.abs(o.y - h.y) <= 1)) continue;
        LAST.set(h, tk); FOL.push({ h, t0: tk, struck: false });
      }
    }
    if (t % 4) continue;
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone) cls.set(a, classOf(a));
    for (const a of cls.keys()) if ((a.dead || a.gone) && !seen.has(a)) { seen.add(a); dday.set(a, Math.floor(t / E.DAY)); cause.set(a, a.dead ? a.cause || 'unknown' : a.hp <= 0 ? 'wounds' : a.w <= 0 ? 'thirst' : a.e <= 0 ? 'hunger' : 'other'); }
  }
  const out = {};
  for (const [a, c] of cls) { const o = out[c] || (out[c] = { people: 0, hunger: 0, predator: 0, other: 0, alive: 0 }); o.people++; if (!seen.has(a)) o.alive++; else { const ca = cause.get(a); if (ca === 'hunger') o.hunger++; else if (ca === 'killed by a predator') o.predator++; else o.other++; } }
  const bins = {}; for (const [a, d] of dday) { const k = Math.floor(d / 30) + ':' + cause.get(a); bins[k] = (bins[k] || 0) + 1; }
  console.log(JSON.stringify({ seed, days: DAYS, byClass: out, deathsBy30Days: bins, env: globalThis.__MO, hun: globalThis.__HUN, confronts: globalThis.__CONF || 0, cf: globalThis.__CF || {}, follow: ['struck', 'not'].map((w) => { const L = FOL.filter((f2) => f2.done && f2.struck === (w === 'struck')); return { w, n: L.length, near4: L.filter((f2) => f2.n4).length, near16: L.filter((f2) => f2.n16).length }; }) }));
}
