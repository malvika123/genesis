// Entry 494: how the hunters live here, against the field: tries and kills a day, share of tries that kill, kg eaten a day, km walked, how full, how long between meals, and what they try for.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, ...(process.env.ARGS ? JSON.parse(process.env.ARGS) : {}) }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const DAYS = +(process.env.DAYS || 20), FROM = 3, K = {}; let ape = 0;
const g = (n) => K[n] || (K[n] = { steps: 0, km: 0, gut: 0, empty: 0, e: 0, low: 0, tries: 0, kills: 0, kg: 0, prey: {}, hung: 0, n: new Set() });
for (let s = 0; s < 96 * DAYS; s++) {
  if (s === 96 * FROM) { E.startLog(); globalThis.__MARK = E.state().eatKg ? JSON.parse(JSON.stringify(E.state().eatKg)) : {}; }
  const at = new Map(); if (s >= 96 * FROM) for (const a of E.state().ag) if (a.sp === 2) at.set(a, [a.x, a.y]);
  E.sim(); if (s < 96 * FROM) continue;
  for (const a of E.state().ag) { if (a.sp === 0 && !a.dead) ape++; if (a.sp !== 2 || a.dead || !at.has(a)) continue; const k = g(a.S.n), p = at.get(a); k.steps++; k.n.add(a.id); const d = Math.hypot(a.x - p[0], a.y - p[1]); if (d < 3) k.km += d / 4; const f = a.gutE ? 1 : 0; const gu = E.gutFill ? E.gutFill(a) : 0; k.gut += gu; if (gu < 0.1) k.empty++; k.e += a.e; if (a.e < 50) k.low++; }
}
for (const h of E.huntLog()) { const k = g(h.k); k.tries++; const won = h.res === 'killed' || h.hit || h.killed || /kill/.test(String(h.res || h.out || '')); if (won) { k.kills++; k.kg += h.kg || 0; } const p = k.prey[h.prey] || (k.prey[h.prey] = [0, 0]); p[0]++; if (won) p[1]++; }
if (E.huntLog()[0]) console.log('a record:', JSON.stringify(E.huntLog()[0]));
const eat = E.state().eatKg || {};
for (const [n, k] of Object.entries(K)) { const d = k.steps / 96; if (d < 5) continue; console.log(n, '| at once', (d / (DAYS - FROM)).toFixed(0), 'seen', k.n.size, '| tries a day', (k.tries / d).toFixed(2), 'kills', (k.kills / d).toFixed(3), 'share', (100 * k.kills / Math.max(1, k.tries)).toFixed(0) + '%', '| kg killed a day', (k.kg / d).toFixed(1), '| km a day', (k.km / d).toFixed(1), '| stomach empty', (100 * k.empty / k.steps).toFixed(0) + '%', 'energy', (k.e / k.steps).toFixed(0), 'under 50', (100 * k.low / k.steps).toFixed(0) + '%', '|', Object.entries(k.prey).map(([p, v]) => p + ' ' + v[1] + '/' + v[0]).join(', ')); }
console.log('eaten', JSON.stringify(eat), 'ape-days', ape / 96);
// when do they strike? by how full the stomach is, how full the body's store, and hours since they last ate
const T = {}; for (const h of E.huntLog()) { const k = T[h.k] || (T[h.k] = { n: 0, gutFull: 0, gutHalf: 0, storeFull: 0, soon: 0, kills: 0, killsFull: 0, kg: {} }); k.n++; if (h.gut > 0.8) k.gutFull++; else if (h.gut > 0.3) k.gutHalf++; if (h.hungry > 90) k.storeFull++; if (h.sinceGulp !== null && h.sinceGulp < 24) k.soon++; if (h.hit) { k.kills++; if (h.hungry > 90) k.killsFull++; const b = h.kg < 10 ? '<10' : h.kg < 25 ? '10-25' : h.kg < 60 ? '25-60' : '60+'; k.kg[b] = (k.kg[b] || 0) + 1; } }
for (const [n, k] of Object.entries(T)) console.log(n, 'strikes', k.n, '| stomach over 80% full', (100 * k.gutFull / k.n).toFixed(0) + '%', '30-80%', (100 * k.gutHalf / k.n).toFixed(0) + '%', '| body store over 90', (100 * k.storeFull / k.n).toFixed(0) + '%', '| ate within a day', (100 * k.soon / k.n).toFixed(0) + '%', '| kills by kg', JSON.stringify(k.kg));
