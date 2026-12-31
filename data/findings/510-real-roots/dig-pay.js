// Entry 510: what does bare-handed digging really pay? Average kcal a minute over all the digging, against the rate it is meant to average (SOC.rateRoot, 6; corms 14).
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }), DAYS = +(process.env.DAYS || 12); E.setSeed(11); globalThis.__LED = 1;
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'dens-mul': 0, ...(process.env.ARGS ? JSON.parse(process.env.ARGS) : {}) }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const T = {}, A = E.state().ag.filter((a) => a.sp === 0 && a.age > 12 * E.TY);
for (let s = 0; s < 96 * DAYS; s++) {
  const F = E.forest(); F.fruit.fill(0); if (F.YL) F.YL.fill(0); // roots only
  const M = E.wx().MOIST, P = A.filter((a) => !a.dead).map((a) => { const i = E.idx(a.x, a.y), st = E.state(); return { a, i, r: st.ROOT[i], d: E.eating().DUG[i], k: (a._kc && a._kc.root) || 0, gk: a.gk || 0, m: M[i] }; });
  E.sim();
  for (const p of P) { const a = p.a; if (a.act !== E.A_EAT || a.asleep || !(p.r > 0.05 || p.d > 0.002)) continue;
    const c = (E.eating().rootSub(p.i).name === 'sedgeCorm' ? 'corm' : 'dry ground') + (p.m < 0.4 ? ', dry soil' : ', wet soil') , o = T[c] || (T[c] = { tries: 0, paid: 0, kcal: 0, full: 0 }), kc = (((a._kc && a._kc.root) || 0) - p.k) * E.kcalOfStore(a);
    o.tries++; o.kcal += kc; if (kc > 0.5) o.paid++; if (p.gk > 0.8 * E.soc().homGutShare * E.body(a).kg) o.full++; }
}
for (const c in T) { const o = T[c]; console.log(c.padEnd(24), 'quarter hours', o.tries, '| paid in', Math.round((100 * o.paid) / o.tries) + '%', '| kcal a pay', o.paid ? Math.round(o.kcal / o.paid) : 0, '| kcal a minute over all', (o.kcal / o.tries / 15).toFixed(1), '| stomach nearly full', Math.round((100 * o.full) / o.tries) + '%'); }
