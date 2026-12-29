// Entry 458: what becomes of a leopard's kill and where the leopard goes. Measuring only. Args: seed days.
const fs = require('fs'), G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 15);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const T = new Map(), BOD = () => E.items().bodies, AT = [24, 48, 96, 192]; // steps: 6, 12, 24, 48 hours
let known = new Set(BOD());
for (let s = 0; s < DAYS * E.DAY; s++) {
  const L = E.state().ag.filter((a) => a.sp === 2 && !a.dead), g0 = new Map(L.map((a) => [a, a.gut || 0])), m0 = new Map([...T.keys()].map((b) => [b, b.meat]));
  E.sim();
  const now = new Set(BOD()), tick = E.state().tick;
  for (const b of now) if (!known.has(b)) { const k = b.owner; if (k && k.S && k.S.n === 'Leopard' && b.kgU && b.sp !== 0) T.set(b, { k, t0: tick, kg0: b.kgU * b.meat0, killer: b.kgU * Math.max(0, b.meat0 - b.meat), /* its first meal, as it killed */ others: 0, wasted: 0, left: false, back: false, e0: k.e, dist: {} }); }
  known = now;
  for (const [b, r] of T) {
    if (!m0.has(b) || r.ended !== undefined) continue;
    let gone = ((now.has(b) ? m0.get(b) - Math.max(0, b.meat) : m0.get(b)) || 0) * b.kgU;
    const here = L.filter((a) => a.x === b.x && a.y === b.y);
    for (const a of here) { const g = Math.min(gone, Math.max(0, (a.gut || 0) - g0.get(a))); if (g <= 0) continue; gone -= g; if (a === r.k) { r.killer += g; if (r.left) r.back = true; } else r.others += g; }
    r.wasted += Math.max(0, gone);
    const d = Math.max(Math.abs(E.dxw(r.k.x - b.x)), Math.abs(r.k.y - b.y));
    if (d > 0) r.left = true;
    const h = tick - r.t0; if (AT.includes(h)) r.dist[h / 4] = r.k.dead ? 'dead' : d;
    if (!now.has(b)) r.ended = h / 4;
  }
}
const V = [...T.values()].filter((r) => r.dist[48] !== undefined), sum = (k) => V.reduce((t, r) => t + r[k], 0), near = (h) => { const q = V.filter((r) => r.dist[h] !== 'dead'); return +(q.filter((r) => r.dist[h] <= 1).length / q.length).toFixed(2); };
const kg0 = sum('kg0'), out = { seed: SEED, days: DAYS, killsFollowed48h: V.length, edibleKgPerKill: +(kg0 / V.length).toFixed(1), toKiller: +(sum('killer') / kg0).toFixed(2), toOtherHunters: +(sum('others') / kg0).toFixed(2), rotBirdsAndOthers: +(sum('wasted') / kg0).toFixed(2), killerNear: { h6: near(6), h12: near(12), h24: near(24), h48: near(48) }, cameBackToEat: +(V.filter((r) => r.back).length / V.length).toFixed(2), goneWithin48h: +(V.filter((r) => r.ended <= 48).length / V.length).toFixed(2) };
fs.writeFileSync(__dirname + '/result-seed' + SEED + '.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
