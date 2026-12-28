// Entry 441 probe 2: how far a hunter and a hominin travel in a day here (sum of square-to-square moves, 250 m each, diagonals 354 m),
// against collared leopards (typical means 2.3-4.2 km a day; GPS on Okavango males 11 km). Run world, seed 11, 20 days.
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(+(process.argv[2] || 11));
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const last = new Map(), km = new Map();
for (let s = 0; s < 20 * E.DAY; s++) {
  E.sim();
  const day = (s / E.DAY) | 0;
  for (const a of E.state().ag) {
    if (a.dead || a.gone || (a.sp !== 0 && a.sp !== 2)) continue;
    const p = last.get(a);
    if (p) { const dx = Math.abs(E.dxw(a.x - p.x)), dy = Math.abs(a.y - p.y); if (dx + dy > 0 && dx <= 2 && dy <= 2) { const k = (a.sp === 0 ? 'Hominin' : a.S.n) + ':' + a.id + ':' + day; km.set(k, (km.get(k) || 0) + 0.25 * Math.hypot(dx, dy)); } }
    last.set(a, { x: a.x, y: a.y });
    const k = (a.sp === 0 ? 'Hominin' : a.S.n) + ':' + a.id + ':' + day; if (!km.has(k)) km.set(k, 0);
  }
}
const by = {};
for (const [k, v] of km) { const n = k.split(':')[0], d = +k.split(':')[2]; if (d === 0 || d === 19) continue; (by[n] = by[n] || []).push(v); }
for (const [n, L] of Object.entries(by)) { L.sort((a, b) => a - b); console.log(n.padEnd(12), 'animal-days', L.length, ' km a day: mean', (L.reduce((a, b) => a + b, 0) / L.length).toFixed(1), ' median', L[L.length >> 1].toFixed(1), ' 90th', L[(L.length * 0.9) | 0].toFixed(1)); }
