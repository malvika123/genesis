// Entry 457: what becomes of the hunters across the land, and how a leopard feeds. Measuring only. Args: days.
const fs = require('fs'), G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); E.startLog();
const D = +process.argv[2], live = new Map(), died = {}, days = [], life = {}, eaten = {}, en = {}, kills = new Map(), KN = 7;
for (let s = 0; s < D * E.DAY; s++) {
  const L0 = E.huntLog().length, was = E.state().ag.filter((a) => a.sp === 2);
  const g0 = new Map(was.map((a) => [a, a.gut || 0]));
  E.sim();
  for (const a of was) { const k = a.S.n; if (a.dead) died[k + ': ' + a.cause] = (died[k + ': ' + a.cause] || 0) + 1; else { life[k] = (life[k] || 0) + 1; (en[k] || (en[k] = [0, 0, 0]))[0] += a.e; if (a.e < 30) en[k][1]++; const d = (a.gut || 0) - g0.get(a); if (d > 0) eaten[k] = (eaten[k] || 0) + d; } }
  if (s % (5 * E.DAY) === 0) { const n = {}; for (const a of E.state().ag) if (a.sp === 2 && !a.dead) n[a.S.n] = (n[a.S.n] || 0) + 1; const C = E.state().CROSSED, sum = (v) => v.reduce((p, q) => p + (q || 0), 0); days.push({ d: s / E.DAY, n, in: sum(C.in), out: sum(C.out), apes: E.state().ag.filter((a) => a.sp === 0 && !a.dead).length }); }
}
const out = { days, died, kinds: {} };
for (const k in life) { const y = life[k] / E.DAY / 365, L = E.huntLog().filter((h) => h.k === k), K = L.filter((h) => h.hit || h.wound), med = (v) => { v = v.sort((p, q) => p - q); return +(v[v.length >> 1] || 0).toFixed(1); };
  out.kinds[k] = { hunterYears: +y.toFixed(1), killsPerYear: Math.round(K.length / y), triesPerYear: Math.round(L.length / y), kgKilledPerDay: +(K.reduce((t, h) => t + h.kg, 0) / y / 365).toFixed(1), kgEatenPerDay: +(eaten[k] / y / 365).toFixed(1), meanEnergy: +(en[k][0] / life[k]).toFixed(0), shareHungry: +(en[k][1] / life[k]).toFixed(2), energyAtKill: med(K.map((h) => h.hungry)), hoursSinceMealAtKill: med(K.filter((h) => h.sinceGulp !== null).map((h) => h.sinceGulp)), killsWithFood: +(K.filter((h) => h.gut > 0.05).length / K.length).toFixed(2) }; }
fs.writeFileSync(__dirname + '/fate-seed11.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
