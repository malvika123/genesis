// Entry 457, second probe: what the hunters kill, how full they were, and whether they had eaten since they came. Measuring only. Args: seed days.
const fs = require('fs'), G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(+(process.argv[2] || 11));
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); E.startLog();
const D = +(process.argv[3] || 40), life = {}, fresh = {}, stay = new Map();
for (let s = 0; s < D * E.DAY; s++) { E.sim(); for (const a of E.state().ag) if (a.sp === 2 && !a.dead) { life[a.S.n] = (life[a.S.n] || 0) + 1; if (a.gulpT === undefined) fresh[a.S.n] = (fresh[a.S.n] || 0) + 1; const v = stay.get(a.id) || { k: a.S.n, nc: !!a.newcomer, from: s }; v.to = s; stay.set(a.id, v); } }
const out = {};
for (const k in life) { const L = E.huntLog().filter((h) => h.k === k), K = L.filter((h) => h.hit || h.wound), y = life[k] / E.DAY / 365, m = (a) => { a = a.filter((v) => v !== undefined).sort((p, q) => p - q); return +(a[a.length >> 1] || 0).toFixed(2); }, prey = {};
  for (const h of K) { const p = prey[h.prey] || (prey[h.prey] = [0, 0]); p[0]++; p[1] += h.kg; }
  const S = [...stay.values()].filter((v) => v.k === k && v.nc).map((v) => (v.to - v.from) / E.DAY);
  out[k] = { hunterYears: +y.toFixed(2), killsPerYear: Math.round(K.length / y), kgKilledPerDay: +(K.reduce((t, h) => t + h.kg, 0) / (y * 365)).toFixed(1), shareOfTimeNeverFedHere: +((fresh[k] || 0) / life[k]).toFixed(2), killsBeforeFirstMeal: K.filter((h) => h.sinceGulp === null).length, kills: K.length, killsWithin24hOfMeal: K.filter((h) => h.sinceGulp !== null && h.sinceGulp < 24).length, medianGutAtTry: m(L.map((h) => h.gut)), medianEnergyAtTry: m(L.map((h) => h.hungry)),
    hominTries: L.filter((h) => h.prey === 'Hominin').length, hominTriesNeverFed: L.filter((h) => h.prey === 'Hominin' && h.sinceGulp === null).length, hominTriesWithin24h: L.filter((h) => h.prey === 'Hominin' && h.sinceGulp !== null && h.sinceGulp < 24).length, newcomers: S.length, medianStayDays: m(S), prey: Object.fromEntries(Object.entries(prey).sort((a, b) => b[1][0] - a[1][0]).slice(0, 7).map(([p, [n, kg]]) => [p, n + ' x ' + (kg / n).toFixed(0) + 'kg'])) }; }
fs.writeFileSync(__dirname + '/what-seed11.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
