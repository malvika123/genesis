// Entries 511 and 512: one band with no other animals, after the warm-up year. Protein a day, food eaten, store, who eats termites, whether meals still stop, and what anyone died of.
const G = process.env.GEN || require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }), DAYS = +(process.env.DAYS || 100); E.setSeed(11); globalThis.__LED = 1; globalThis.__USED = {};
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'dens-mul': 0, ...(process.env.ARGS ? JSON.parse(process.env.ARGS) : {}) }).cfg, valley: true, openValley: true, people: 25 });
const A = E.state().ag.filter((a) => a.sp === 0 && a.age > 5 * E.TY), grown = A.filter((a) => a.age > 15 * E.TY), kcal = (a) => { const o = {}; for (const k in a._kc || {}) o[k] = a._kc[k] * E.kcalOfStore(a); return o; }, tot = (o) => Object.values(o).reduce((t, v) => t + v, 0);
const need = (a) => 86 * E.body(a).kg ** 0.792, mid = new Map(), told = new Set(); let last = new Map(A.map((a) => [a, kcal(a)]));
const mean = (L, f) => L.reduce((t, a) => t + f(a), 0) / (L.length || 1);
for (let d = 1; d <= DAYS; d++) {
  for (let s = 0; s < 96; s++) E.sim();
  for (const a of A) if ((a.dead || a.gone) && !told.has(a)) { told.add(a); console.log('  day', d, a.name, (a.age / E.TY).toFixed(0), a.crossed ? 'left the valley' : 'died: ' + a.cause, 'store', a.e.toFixed(0)); }
  if (d === 3 || d === 10 || d === 45 || d % 10 === 0) {
    const L = A.filter((a) => !a.dead && !a.gone), gr = grown.filter((a) => L.includes(a)), now = new Map(A.map((a) => [a, kcal(a)])), days = d - (last.day || 0), by = {};
    for (const a of L) for (const k in now.get(a)) by[k] = (by[k] || 0) + (now.get(a)[k] - (last.get(a)[k] || 0)) / days / L.length;
    if (d === 10 || d === 45) mid.set(d, now);
    console.log(JSON.stringify({ day: d, alive: L.length, store: Math.round(mean(L, (a) => a.e)), kcalADay: Math.round(tot(by)), proteinGrown: Math.round(mean(gr, (a) => (a.protKg || 0) * E.body(a).kg)), share: Object.fromEntries(Object.entries(by).map(([k, v]) => [k, Math.round((100 * v) / tot(by))])) }));
    last = now; last.day = d;
  }
}
if (mid.has(45)) console.log('eaten over need, days 10 to 45, grown, highest first:', grown.filter((a) => !a.dead && !a.gone).map((a) => +((tot(mid.get(45).get(a)) - tot(mid.get(10).get(a))) / 35 / need(a)).toFixed(2)).sort((x, y) => y - x).join(' '));
console.log('ate termites (over 1 kcal):', A.filter((a) => (kcal(a).insect || 0) > 1).length, 'of', A.length, '; most', Math.round(Math.max(...A.map((a) => kcal(a).insect || 0))), 'kcal');
{ const U = globalThis.__USED || {}, T = E.termites && E.termites(); console.log('quarter hours at termites:', U['termiteMounds'] || 0, ', winged by hand', U['termiteMounds:winged'] || 0, ', with a stick', U['termiteMounds:fished'] || 0); if (T && T.SEASMM) console.log('rain since the dry season, mm, middle of the valley, at the end:', Math.round(T.SEASMM[60 * 100 + 50])); }
