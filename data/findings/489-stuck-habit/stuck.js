// Entry 489: how strongly each brain is stuck on one choice, by age and kind, day by day. FIX=0 the old rules; FIX=1 no fun and no credit for a walk the body did not make (carried).
const G = process.env.GEN, { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
// FIX=2 a carried young one gets no fun, no credit and no replay for a walk or climb its own body did not make. SCALE: the share of what was learned that a night's sleep fades.
if (process.env.FIX === '2') globalThis.__FIXO = true;
if (process.env.SCALE) globalThis.__SCALE = +process.env.SCALE;
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'thirst-journey': true, 'clean-miss': true, 'sight-frightens': true, 'life-first': true, 'own-square': true, 'hunter-heat': true, 'thirst-draws': true, 'see-herds': true, 'rest-own-kind': true, 'herds-spread': true, 'come-down': true, 'birth-biology': true, 'founder-mix': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const NM = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE', 'stay', 'eat', 'drink', 'sleep', 'mate', 'attack', 'give', 'take', 'drop', 'strike', 'climb'];
let M = new Map(); globalThis.__SRCON = true; // for those under 4: which kind of learning pushed the leading choice (change in its log-odds, summed)
globalThis.__PROBE = (a, act, car) => {
  if (a.asleep) return;
  let m = M.get(a); if (!m) M.set(a, (m = { n: 0, car: 0, top: 0, stuck: 0, by: new Float64Array(19) }));
  let t = 0; for (let k = 1; k < 19; k++) if (a.z[k] > a.z[t]) t = k;
  m.n++; if (car) m.car++; m.top += a.z[t]; let rest = 0; for (let k = 0; k < 19; k++) if (k !== t) rest += a.z[k]; m.mar = Math.max(m.mar || 0, -Math.log(Math.max(1e-44, rest))); if (a.z[t] > 0.95) m.stuck++; for (let k = 0; k < 19; k++) m.by[k] += a.z[k];
};
const DAYS = +process.env.DAYS;
for (let s = 0; s < 96 * DAYS; s++) {
  E.sim();
  if (s > 96 * 288 && s % 24 === 0) { const l = E.state().ag.filter((a) => a.sp === 0 && !a.dead); console.log('  at', (s / 96).toFixed(2), l.map((a) => a.name + ' ' + a.x + ',' + a.y).join('; ')); }
  if ((s + 1) % 960) continue;
  const hx = E.state().ag.filter((a) => a.sp === 0 && !a.dead).map((a) => a.x); console.log('DAY', (s + 1) / 96, 'apes from x', Math.min(...hx), 'to', Math.max(...hx));
  const K = {};
  for (const [a, m] of M) {
    if (a.dead || m.n < 40) continue;
    let t = 0; for (let k = 1; k < 19; k++) if (m.by[k] > m.by[t]) t = k;
    if (a.sp === 0) console.log(' ', a.name.padEnd(8), (a.age / E.TY).toFixed(1).padStart(5), 'carried', (m.car / m.n).toFixed(2), 'mean top', (m.top / m.n).toFixed(2), 'stuck', (m.stuck / m.n).toFixed(2), 'surest', m.mar.toFixed(0), 'e', Math.round(a.e), 'w', Math.round(a.w), 'most', NM[t], (m.by[t] / m.n).toFixed(2), a._src ? '| pushed by ' + Object.entries(a._src).map(([k, v]) => k + ' ' + v[t].toFixed(0)).join(' ') : ''); a._src = null;
    const q = K[a.S.n] || (K[a.S.n] = [0, 0, 0, 0]); q[0]++; q[1] += m.top / m.n; q[2] += m.stuck / m.n; if (t < 8 && m.by[t] / m.n > 0.8) q[3]++;
  }
  console.log('  kinds:', Object.entries(K).map(([k, q]) => k + ' ' + q[0] + ' top ' + (q[1] / q[0]).toFixed(2) + ' stuck ' + (q[2] / q[0]).toFixed(2) + ' one-way ' + q[3]).join(' | '));
  M = new Map();
}
