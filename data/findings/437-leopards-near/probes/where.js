// Entry 437 probe: why are awake leopards so near the band (entry 431: 29% within 1-2 squares)? Each hour, the distance (squares, larger
// of dx, dy) to the nearest hominin of: every awake leopard; every plant-eater; and random land squares drawn three ways from the zone the
// leopards are kept in (within densZone of a hominin): uniform; weighted to the leopard's own habitat (tree cover in its hab range);
// weighted to where plant-eaters are. Also each leopard's age since it crossed in, and whether newcomers start in the ring as planned.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 30);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const W = 200, H = 240, Z = E.soc().densZone;
const near = (x, y, L) => { let b = 99; for (const o of L) { const d = Math.max(Math.abs(o.x - x), Math.abs(o.y - y)); if (d < b) b = d; } return b; };
const hist = () => new Array(20).fill(0), Hs = { leopardAwake: hist(), leopardAll: hist(), plantEater: hist(), uniform: hist(), habitat: hist(), prey: hist() };
const put = (h, d) => h[Math.min(19, d)]++;
let firstSeen = [], newcomerStart = hist();
const seenIds = new Set();
for (let s = 0; s < DAYS * E.DAY; s++) {
  E.sim();
  const st = E.state(), ag = st.ag, hum = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (!hum.length) break;
  const leo = ag.filter((a) => a.sp === 2 && a.S.n === 'Leopard' && !a.dead && !a.gone), pe = ag.filter((a) => a.sp === 1 && !a.dead && !a.gone);
  for (const l of leo) if (!seenIds.has(l.id)) { seenIds.add(l.id); if (s > E.DAY) put(newcomerStart, near(l.x, l.y, hum)); }
  if (s % 4) continue;
  for (const l of leo) { const d = near(l.x, l.y, hum); put(Hs.leopardAll, d); if (!l.asleep) put(Hs.leopardAwake, d); }
  for (const p of pe) put(Hs.plantEater, near(p.x, p.y, hum));
  // random squares in the zone
  const tree = E.state().tree || globalThis.tree;
  for (let k = 0; k < 400; k++) {
    const h = hum[(Math.random() * hum.length) | 0], x = h.x + Math.round((Math.random() * 2 - 1) * Z), y = h.y + Math.round((Math.random() * 2 - 1) * Z);
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    put(Hs.uniform, near(x, y, hum));
    const p = pe[(Math.random() * pe.length) | 0]; if (p) put(Hs.prey, near(p.x + Math.round(Math.random() * 2 - 1), p.y + Math.round(Math.random() * 2 - 1), hum));
  }
}
const pct = (h) => { const n = h.reduce((a, b) => a + b, 0) || 1; return h.map((v) => +(100 * v / n).toFixed(1)); };
const out = Object.fromEntries(Object.entries(Hs).map(([k, h]) => [k, { n: h.reduce((a, b) => a + b, 0), within2: +(pct(h).slice(0, 3).reduce((a, b) => a + b, 0)).toFixed(1), pct: pct(h) }]));
out.newcomerStart = { n: newcomerStart.reduce((a, b) => a + b, 0), pct: pct(newcomerStart) };
fs.writeFileSync(__dirname + '/../where-seed' + SEED + '.json', JSON.stringify({ seed: SEED, days: DAYS, densZone: Z, ...out }, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(14), 'n', v.n, 'within 2 sq', v.within2 ?? '', v.pct.join(' '));
