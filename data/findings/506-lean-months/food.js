// Entry 506: is there too little food, is it out of reach, or is it eaten too slowly? One band, seed 11. Every 10 days: food standing within 3 km of the band's middle and on the squares it used, against need; what was swallowed, by kind; and how the time went.
const G = process.env.GEN || require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }), DAYS = +(process.env.DAYS || 100); E.setSeed(11); globalThis.__LED = 1;
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, ...(process.env.ARGS ? JSON.parse(process.env.ARGS) : {}) }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const A = E.state().ag.filter((a) => a.sp === 0 && a.age > 5 * E.TY), S = E.soc(), M = A.find((a) => !a.sex && a.age > 15 * E.TY), k1 = E.kcalOfStore(M) / E.body(M).size;
let used = new Set(), T = { awake: 0, eat: 0, got: 0, up: 0, hungryIdle: 0 }, apeDays = 0, was = new Map(); const kc = {}, sum = (o) => Object.values(o || {}).reduce((t, v) => t + v, 0);
let F, W; const kcals = (i, st) => ({ fruit: F.fruit[i] * 70 * k1, fallen: (W.FALLEN ? W.FALLEN[i] : 0) * 70 * k1, root: st.ROOT[i] * S.rootVal * k1, leaf: F.YL && F.tree[i] > 0.3 ? F.YL[i] * 70 * M.S.leaf * k1 : 0, insect: st.TERM[i] * S.termVal * k1 });
const add = (L, st) => { const o = { fruit: 0, fallen: 0, root: 0, leaf: 0, insect: 0 }; for (const i of L) { const q = kcals(i, st); for (const k in o) o[k] += q[k] || 0; } return o; }, days = (o, need) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +(v / need).toFixed(1)]));
for (let s = 0; s < 96 * DAYS; s++) {
  E.sim(); const o = E.ov(), H = A.filter((a) => !a.dead && !a.gone);
  for (const a of H) { apeDays += 1 / 96; used.add(a.x + o.OX + ',' + (a.y + o.OY)); const g = sum(a._kc), d = g - (was.get(a) || 0); was.set(a, g); if (!a.asleep) { T.awake++; if (a.up) T.up++; if (a.act === E.A_EAT) { T.eat++; if (d > 0.001) T.got++; } else if (a.e < 50) T.hungryIdle++; }
    if (d > 0) for (const k in a._kc) { a._k0 = a._k0 || {}; const e = a._kc[k] - (a._k0[k] || 0); if (e > 0) { kc[k] = (kc[k] || 0) + e * E.kcalOfStore(a); a._k0[k] = a._kc[k]; } } }
  if (s % 960 === 959) { F = E.forest(); W = E.wx(); const st = E.state(), need = H.reduce((t, a) => t + S.pal * 70 * E.body(a).kg ** 0.75, 0), mx = H.reduce((t, a) => t + a.x, 0) / H.length, my = H.reduce((t, a) => t + a.y, 0) / H.length, near = [], own = [];
    for (let y = 0; y < 120; y++) for (let x = 0; x < 100; x++) { if (Math.hypot(x - mx, y - my) <= 12) near.push(E.idx(x, y)); if (used.has(x + o.OX + ',' + (y + o.OY))) own.push(E.idx(x, y)); }
    console.log(JSON.stringify({ day: (s + 1) / 96, alive: H.length, energy: Math.round(H.reduce((t, a) => t + a.e, 0) / H.length), needKcal: Math.round(need / H.length), ateKcal: Math.round(sum(kc) / apeDays), ate: Object.fromEntries(Object.entries(kc).map(([k, v]) => [k, Math.round(v / apeDays)])), hours: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, +(v / apeDays / 4).toFixed(1)])), squares: own.length, daysOfFoodOnTheirSquares: days(add(own, st), need), within3km: days(add(near, st), need) }));
    used = new Set(); apeDays = 0; for (const k in T) T[k] = 0; for (const k in kc) delete kc[k]; }
}
