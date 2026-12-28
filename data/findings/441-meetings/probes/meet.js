// Entry 441 probe: what happens when a hunter meets a hominin (within 1 square, 250-375 m). Run world (R.RUN_WORLD) after entry 440.
// A meeting is a hunter-hominin pair within 1 square on consecutive steps (a gap of 1 step joins them). For each: how many steps it lasts,
// whether the hunter was hungry (energy under 50), whether it chose to attack (any try at that hominin, the __ENC 'chose' count, i.e. after
// the hunter picked it among the prey in reach and before the pass-by rules), whether a try went ahead (__ENC 'tried'), and whether it killed.
// Also, each step of a meeting, how many grown-ups were awake within 1 square of the hominin. Args: seed days.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 60);
globalThis.__ENC = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const open = new Map(), done = [];
let tick = 0, humDays = 0;
for (let s = 0; s < DAYS * E.DAY; s++) {
  E.sim(); tick++;
  const ag = E.state().ag, hum = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone), hun = ag.filter((a) => a.sp === 2 && !a.dead && !a.gone && !a.asleep);
  if (!hum.length) break;
  humDays += hum.length / E.DAY;
  const night = E.isNightAt(hum[0].x) ? 1 : 0;
  for (const h of hun) for (const o of hum) {
    if (Math.max(Math.abs(E.dxw(h.x - o.x)), Math.abs(h.y - o.y)) > 1) continue;
    const k = h.id + ':' + o.id; let m = open.get(k);
    if (!m || tick - m.last > 2) { if (m) done.push(m); m = { hunter: h.S.n, hom: o.id, adult: o.age >= o.S.mat ? 1 : 0, start: tick, last: tick, steps: 0, hungry: 0, night: 0, asleep: 0, up: 0, company: 0, days: new Set() }; open.set(k, m); }
    m.last = tick; m.steps++; if (h.e < 50) m.hungry++; m.night += night; if (o.asleep) m.asleep++; if (o.up) m.up++; m.days.add((tick / E.DAY) | 0);
    let c = 0; for (const p of hum) if (p !== o && !p.asleep && p.age >= p.S.mat && Math.max(Math.abs(E.dxw(p.x - o.x)), Math.abs(p.y - o.y)) <= 1) c++;
    m.company += c;
    m.hid = h.id;
  }
}
for (const m of open.values()) done.push(m);
for (const m of done) {
  m.chose = 0; m.tried = 0; m.killed = 0;
  for (const d of m.days) { const e = globalThis.__ENC[m.hid + ':' + m.hom + ':' + d]; if (e) { m.chose += e.chose || 0; m.tried += e.tried || 0; m.killed = m.killed || e.killed; } }
  m.days = m.days.size;
}
const sum = (L) => ({ n: L.length, meanSteps: +(L.reduce((a, m) => a + m.steps, 0) / (L.length || 1)).toFixed(1), chose: L.filter((m) => m.chose).length, tried: L.filter((m) => m.tried).length,
  killed: L.filter((m) => m.killed).length, triesPerTried: +(L.reduce((a, m) => a + m.tried, 0) / (L.filter((m) => m.tried).length || 1)).toFixed(2),
  hungryShare: +(L.reduce((a, m) => a + m.hungry, 0) / (L.reduce((a, m) => a + m.steps, 0) || 1)).toFixed(2), withCompany: L.filter((m) => m.company > 0).length,
  triedWithCompany: L.filter((m) => m.company > 0 && m.tried).length, triedAlone: L.filter((m) => m.company === 0 && m.tried).length, alone: L.filter((m) => m.company === 0).length });
const by = {}; for (const m of done) (by[m.hunter] = by[m.hunter] || []).push(m);
const out = { seed: SEED, days: +(tick / E.DAY).toFixed(1), homininDays: +humDays.toFixed(0), all: sum(done), adults: sum(done.filter((m) => m.adult)), byHunter: Object.fromEntries(Object.entries(by).map(([k, L]) => [k, sum(L)])) };
fs.writeFileSync(__dirname + '/../meet-seed' + SEED + '.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
