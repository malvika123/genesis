// Entry 197: where the time and the energy go. Per person (sampled every 4th awake step): the share of steps in EVERY action; kcal eaten per day and effort kcal per day (the body ledger: kcalLast, effLast); diet by food class (protBy). Groups: died of hunger, alive, killed by a predator.
// node who.js SEEDS DAYS   (settings as entry 194: fidelity 3, berry-aversion 30, gam 0.97, year-mean 2)
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97; f['year-mean'] = +(process.env.YM || 2); if (process.env.LUST !== undefined) f.lust = +process.env.LUST; if (process.env.MB !== undefined) f['mate-bonus'] = +process.env.MB;
const S = X.fromArgs(f), W = 200, HH = 240, DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  const E = createEngine({ valley: { W, H: HH, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  const rec = new Map(), seen = new Set(), cause = new Map(); let births = 0; const bornSet = new Set(E.state().ag.filter((a) => a.sp === 0));
  const R = (a) => rec.get(a) || (rec.set(a, { n: 0, acts: {}, days: 0, kin: 0, eff: 0, ld: -1 }), rec.get(a));
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0 && !bornSet.has(a)) { bornSet.add(a); births++; }
    if (t % 4) continue;
    const st = E.state();
    for (const a of st.ag) {
      if (a.sp !== 0 || a.dead || a.gone || a.asleep || a.x < 0 || a.x >= W || a.y < 0 || a.y >= HH) continue;
      const r = R(a), i = Math.round(a.y) * W + Math.round(a.x); r.n++;
      const k = a.act >= 0 && a.act <= 7 ? 'move' : a.act; r.acts[k] = (r.acts[k] || 0) + 1;
      if (a.ledDays !== undefined && a.ledDays !== r.ld) { r.ld = a.ledDays; r.days++; r.kin += a.kcalLast || 0; r.eff += a.effLast || 0; }
    }
    for (const a of rec.keys()) if ((a.dead || a.gone) && !seen.has(a)) { seen.add(a); cause.set(a, a.dead ? a.cause || 'unknown' : a.hp <= 0 ? 'wounds' : a.w <= 0 ? 'thirst' : a.e <= 0 ? 'hunger' : 'other'); }
  }
  const grp = {}, PROT = { fruit: 1.4, leaf: 6.2, root: 1.2, nut: 2.7, meat: 17.5, marrow: 1.0, insect: 10 };
  for (const [a, r] of rec) {
    if (r.n < 20 || r.days < 3) continue;
    const g = seen.has(a) ? cause.get(a) : 'alive'; if (g !== 'hunger' && g !== 'alive' && g !== 'killed by a predator') continue;
    const o = grp[g] || (grp[g] = { people: 0, steps: 0, acts: {}, days: 0, kin: 0, eff: 0, diet: {} }); o.people++; o.steps += r.n; o.days += r.days; o.kin += r.kin; o.eff += r.eff;
    for (const k in r.acts) o.acts[k] = (o.acts[k] || 0) + r.acts[k];
    for (const c in a.protBy || {}) o.diet[c] = (o.diet[c] || 0) + (a.protBy[c] * 100) / PROT[c];
  }
  for (const g in grp) { const o = grp[g], sh = {}; for (const k in o.acts) sh[k] = +(o.acts[k] / o.steps).toFixed(3); const dt = Object.values(o.diet).reduce((x, y) => x + y, 0) || 1, dd = {}; for (const c in o.diet) dd[c] = +(o.diet[c] / dt).toFixed(3);
    grp[g] = { people: o.people, kcalInPerDay: Math.round(o.kin / o.days), effortKcalPerDay: Math.round(o.eff / o.days), actionShare: sh, dietShareOfKcal: dd }; }
  console.log(JSON.stringify({ seed, days: DAYS, births, alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length, grp }));
}
