// Entry 521: how far apart the apes live, how lonely they feel, how they call, before and after. node measure.js <days> <arm>; GEN = a copy of the code to run.
const fs = require('fs'), G = process.env.GEN || require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const DAYS = +(process.argv[2] || 90), ARM = process.argv[3] || 'after';
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
globalThis.__PK = []; globalThis.__FC = []; globalThis.__USED = {};
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, bands: 2 }).cfg, valley: true, openValley: true, people: 25 });
const grown = (S) => S.ag.filter((a) => a.sp === 0 && !a.dead && !a.gone && a.age >= a.S.mat), km = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) / 4;
const months = [], asks = [], deaths = [], alive0 = E.state().ag.filter((a) => a.sp === 0 && !a.dead).length, T0 = E.state().tick;
const blank = () => ({ midnight: { n: 0, alone1km: 0, alone250: 0, km: 0, party: 0 }, morning: { n: 0, alone1km: 0, alone250: 0, km: 0, party: 0 }, awake: { M: 0, F: 0 }, calls: { M: 0, F: 0 }, screams: { M: 0, F: 0 }, byHour: Array(24).fill(0), awakeByHour: Array(24).fill(0), lonely: 0, lonelyN: 0, asked: 0, answered: 0, joined30: 0, joined2h: 0 });
let m = null, known = new Set(E.state().ag.filter((a) => a.sp === 0));
for (let s = 0; s < DAYS * 96; s++) {
  if (s % (30 * 96) === 0) months.push((m = blank()));
  const was = E.state().ag.filter((a) => a.sp === 0 && !a.dead); E.sim();
  const S = E.state(), A = grown(S), h = Math.floor((S.tick / 4 + 12) % 24), now = new Set(S.ag);
  for (const a of was) if (a.dead || !now.has(a)) deaths.push({ day: Math.floor(s / 96), name: a.name, cause: a.crossed ? 'left the land' : a.cause, by: a.killedBy || null });
  for (const a of A) {
    const k = a.sex ? 'F' : 'M';
    if (!a.asleep) { m.awake[k]++; m.awakeByHour[h]++; if (a.saidT === S.tick || a.saidT === S.tick - 1 && a._sT !== a.saidT) { a._sT = a.saidT; if (a.said === 2) { m.calls[k]++; m.byHour[h]++; } else if (a.said === 1) m.screams[k]++; } }
    m.lonely += a.lo; m.lonelyN++;
  }
  const at = S.tick % 96 === 48 ? m.midnight : S.tick % 96 === 88 ? m.morning : null; // midnight; 10 in the morning
  if (at) for (const a of A) { const d = A.filter((o) => o !== a).map((o) => km(a, o)); const near = Math.min(50, ...d); at.n++; at.km += near; at.alone1km += near > 1; at.alone250 += near > 0.36; at.party += 1 + d.filter((v) => v <= 0.36).length; }
  for (const c of globalThis.__FC.splice(0)) { m.asked++; asks.push({ t: S.tick, a: c.a, m }); }
  for (let i = asks.length - 1; i >= 0; i--) {
    const q = asks[i], dt = S.tick - q.t;
    if (!q.ans && A.some((o) => o !== q.a && o.ansT !== undefined && o.ansT > q.t - 1 && o.askedT >= q.t)) { q.ans = 1; if (dt <= 3) q.m.answered++; }
    if (!q.j && !q.a.dead && A.some((o) => o !== q.a && km(o, q.a) <= 0.36)) { q.j = 1; if (dt <= 2) q.m.joined30++; if (dt <= 8) q.m.joined2h++; }
    if (dt > 8) asks.splice(i, 1);
  }
  if (s % 960 === 959) fs.writeFileSync(__dirname + '/result-' + ARM + '.json', JSON.stringify({ arm: ARM, days: (s + 1) / 96, alive0, alive: was.length, months, deaths, attacks: globalThis.__PK.length, used: Object.fromEntries(Object.entries(globalThis.__USED).filter(([k]) => /farCall|needCompany|contactCall|alarmCall/.test(k))) }));
}
const r = (v, n, d = 2) => (n ? (v / n).toFixed(d) : '-'), pc = (v, n) => (n ? Math.round((100 * v) / n) + '%' : '-');
console.log(ARM, '- alive', alive0, '->', E.state().ag.filter((a) => a.sp === 0 && !a.dead).length, '; attacks', globalThis.__PK.length, '; deaths', deaths.map((d) => d.day + ':' + d.name + ' ' + (d.by || d.cause)).join(', '));
months.forEach((o, i) => console.log('month', i + 1, '| midnight: nobody within 1 km', pc(o.midnight.alone1km, o.midnight.n), ', within a square', pc(o.midnight.alone250, o.midnight.n), ', nearest', r(o.midnight.km, o.midnight.n), 'km, together', r(o.midnight.party, o.midnight.n, 1),
  '| 10 am: nobody within 1 km', pc(o.morning.alone1km, o.morning.n), ', nearest', r(o.morning.km, o.morning.n), 'km, together', r(o.morning.party, o.morning.n, 1), '| lonely', r(o.lonely, o.lonelyN), '| loud calls an awake hour: M', r(4 * o.calls.M, o.awake.M), 'F', r(4 * o.calls.F, o.awake.F),
  'screams M', r(4 * o.screams.M, o.awake.M), 'F', r(4 * o.screams.F, o.awake.F), '| asked', o.asked, 'answered', pc(o.answered, o.asked), 'joined in 30 min', pc(o.joined30, o.asked), 'in 2 h', pc(o.joined2h, o.asked)));
const hh = Array(24).fill(0), hn = Array(24).fill(0); for (const o of months) for (let i = 0; i < 24; i++) { hh[i] += o.byHour[i]; hn[i] += o.awakeByHour[i]; }
console.log('loud calls an awake hour by hour of day:', hh.map((v, i) => (hn[i] > 200 ? i + 'h ' + ((4 * v) / hn[i]).toFixed(2) : '')).filter(Boolean).join(' '));
