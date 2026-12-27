// probe: how often is an awake hunter within one square of a hominin, against a baboon, gelada, colobus or antelope, per head? seed argv, 20 days.
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 14);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const M = {};
const kindOf = (o) => (o.sp === 0 ? 'Hominin' : o.S.n);
for (let s = 0; s < 20 * E.DAY; s++) {
  E.sim();
  if (s % 4) continue; // every hour
  const ag = E.state().ag;
  const live = ag.filter((o) => !o.dead && !o.gone && (o.sp === 0 || o.sp === 1) && o.age >= o.S.mat);
  const H = ag.filter((h) => h.sp === 2 && !h.dead && !h.gone && !h.herd && !h.asleep);
  for (const o of live) {
    const k = kindOf(o), heads = o.herd ? o.head || 1 : 1;
    const m = M[k] || (M[k] = { headHours: 0, near: 0, nearNight: 0, up: 0 });
    m.headHours += heads;
    if (o.up) m.up += heads;
    const n = H.filter((h) => Math.abs(h.x - o.x) <= 1 && Math.abs(h.y - o.y) <= 1).length;
    if (n) { m.near += heads; if (E.isNightAt(o.x)) m.nightNear = (m.nightNear || 0) + heads; }
  }
}
for (const [k, m] of Object.entries(M).sort((a, b) => b[1].near / b[1].headHours - a[1].near / a[1].headHours))
  console.log('seed', SEED, k.padEnd(14), 'head-hours', m.headHours, 'hunter within 1 sq', (100 * m.near / m.headHours).toFixed(2) + '%', 'of it at night', m.near ? (100 * (m.nightNear || 0) / m.near).toFixed(0) + '%' : '-', 'up a tree', (100 * m.up / m.headHours).toFixed(0) + '%');
