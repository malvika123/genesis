// Entry 408: where the hunters are, and why (recording only). Seed 11, the fixed predator zone (entry 407), 40 days.
// Each day, for every hunter: squares to the nearest ape, to the nearest water square, to the nearest plant-eater (herd animals and
// monkeys are agents here), and whether its square's tree cover and temperature sit inside its own kind's habitat (hab in
// src/config.js). The same is measured at the same number of random land squares inside the zone, so "near an ape" can be told apart
// from "near the water where apes also are".
const G = '/Users/malvikasen/genesis-arch2';
const fs = require('fs');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 40);
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const { tree } = E.forest(), water = E.state().water || null;
const W = V.W, H = V.H, cheb = (ax, ay, bx, by) => Math.max(Math.abs(E.dxw(ax - bx)), Math.abs(ay - by));
let rs = 12345; const rr = () => ((rs = (rs * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff); // own random numbers: never the world's
const rows = [];
for (let d = 1; d <= DAYS; d++) {
  for (let s = 0; s < E.DAY; s++) E.sim();
  const st = E.state(), ag = st.ag, hs = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone), hu = ag.filter((a) => a.sp === 2 && !a.dead && !a.gone);
  const pe = ag.filter((a) => a.sp === 1 && !a.dead && !a.gone);
  if (!hs.length) break;
  const W8 = st.water || E.wx && null;
  const wat = E.state().water;
  const nearW = (x, y) => { if (!wat) return null; for (let r = 0; r <= 40; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const yy = y + dy; if (yy < 0 || yy >= H) continue; const xx = ((x + dx) % W + W) % W; if (wat[yy * W + xx]) return r; } return 41; };
  const near = (x, y, L) => L.length ? Math.min(...L.map((o) => cheb(x, y, o.x, o.y))) : null;
  for (const h of hu) {
    const i = h.y * W + h.x, hab = h.S.hab, T = E.tempAt ? E.tempAt(i) : null;
    rows.push({ day: d, who: 'hunter', kind: h.S.n, ape: near(h.x, h.y, hs), water: nearW(h.x, h.y), plantEater: near(h.x, h.y, pe), tree: +tree[i].toFixed(2),
      treeFits: hab ? (tree[i] >= hab.tree[0] && tree[i] <= hab.tree[1] ? 1 : 0) : null, newcomer: h.newcomer ? 1 : 0 });
  }
  // the same number of random squares within 18 squares (the zone) of a random ape
  for (let q = 0; q < hu.length; q++) {
    const a = hs[(rr() * hs.length) | 0], x = ((a.x + Math.round((rr() * 2 - 1) * 18)) % W + W) % W, y = Math.max(0, Math.min(H - 1, a.y + Math.round((rr() * 2 - 1) * 18)));
    rows.push({ day: d, who: 'random', ape: near(x, y, hs), water: nearW(x, y), plantEater: near(x, y, pe), tree: +tree[y * W + x].toFixed(2) });
  }
  process.stderr.write('day ' + d + ' apes ' + hs.length + ' hunters ' + hu.length + '\n');
}
fs.writeFileSync(__dirname + '/result-seed' + SEED + '.json', JSON.stringify(rows));
process.stderr.write('408 done\n');
