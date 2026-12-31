// Entry 515: who attacks the band, and why then? Every hunter that comes within 5 km of the band: how fed it is, how long it stays; and what else there is for it to eat.
const G = process.env.GEN || require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }), DAYS = +(process.env.DAYS || 110); E.setSeed(11); globalThis.__PK = [];
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, ...(process.env.ARGS ? JSON.parse(process.env.ARGS) : {}) }).cfg, valley: true, openValley: true, people: 25 });
const med = (L) => (L.length ? [...L].sort((x, y) => x - y)[L.length >> 1] : 0), kg = (o) => (o.S.mass || 0); let N = {}, seen = 0, near = {}, prey = { near: 0, all: 0, n: 0 }, K0 = JSON.stringify(E.state().killKg);
for (let s = 0; s < 96 * DAYS; s++) {
  E.sim(); const H = E.state().ag, P = H.filter((a) => a.sp === 0 && !a.dead && !a.gone), mx = med(P.map((a) => a.x)), my = med(P.map((a) => a.y));
  for (; seen < globalThis.__PK.length; seen++) { const k = globalThis.__PK[seen], h = H.find((o) => o.sp === 2 && o.S.n === k.hunter && Math.hypot(o.x - k.x, o.y - k.y) < 3); console.log('try day', Math.floor(s / 96) + 1, 'local hour', k.localHour, k.hunter, h ? '#' + h.id + ' store ' + h.e.toFixed(0) + ' stomach kg ' + (h.gut || 0).toFixed(1) + ' hurt ' + (100 - h.hp).toFixed(0) : '?', 'on', k.name, k.up ? 'in a tree' : 'on the ground', k.asleep ? 'asleep' : 'awake', k.res); }
  if (s % 4 === 0) { for (const o of H) if (o.sp === 2 && !o.dead && Math.hypot(o.x - mx, o.y - my) <= 20) { const q = near[o.id] || (near[o.id] = { n: o.S.n, h: 0, e: 0, g: 0 }); q.h++; q.e += o.e; q.g += o.gut || 0; } }
  if (s % 96 === 48) for (const o of H) if (o.sp === 1 && !o.dead) { const m = (o.herd ? o.herd.n || o.count || 1 : 1); prey.all += m; if (Math.hypot(o.x - mx, o.y - my) <= 20) prey.near += m; prey.n++; }
  if (s % 960 === 959) { const all = {}; for (const o of H) if (o.sp === 2 && !o.dead) all[o.S.n] = (all[o.S.n] || 0) + 1;
    console.log(JSON.stringify({ day: (s + 1) / 96, apes: P.length, huntersInValley: all, within5km: Object.entries(near).map(([id, q]) => q.n + '#' + id + ' ' + (q.h / 10).toFixed(0) + 'h/day store ' + (q.e / q.h).toFixed(0) + ' stomach ' + (q.g / q.h).toFixed(1)).join('; '), herdsNearADay: +(prey.near / 10).toFixed(1), herdsAllADay: +(prey.all / 10).toFixed(1) })); near = {}; prey = { near: 0, all: 0, n: 0 }; }
}
console.log('killed, kg', JSON.stringify(E.state().killKg)); console.log('eaten, kg', JSON.stringify(E.state().eatKg));
