// Entry 458: --stay-by-kill 0 and 3 (hunters-walk-in, night wakings and dark-sight on in both), and what a hunted grown-up was doing. Args: seed maxDays arm (off / on: --stay-by-kill 0 / 3).
// For every grown-up, each step: asleep or not. A sleep period runs from falling asleep to the last sleep before two hours awake.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 120), ARM = process.argv[4] || 'off';
globalThis.__PK = []; globalThis.__USED = {}; globalThis.__NW = {}; const seen = new Map(), byCause = {}; let apeDays = 0;
const note = (a) => { if (!a._noted) { a._noted = 1; byCause[a.cause] = (byCause[a.cause] || 0) + 1; } };
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'stay-by-kill': ARM === 'on' ? 3 : 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const L = E.laws().sleepStage, C = L.cycleMin.v, stepMin = 1440 / E.DAY, GAP = 120 / stepMin;
const stage = (a, tick) => { const p = (((tick - a.sleptAt + 0.5) * stepMin) % C) / C; return p >= 1 - L.remShare.v ? 'rem' : p >= 1 - L.remShare.v - L.deepShare.v ? 'deep' : 'light'; };
const T = { asleep: 0, wakings: 0, periodSteps: 0, periodAsleep: 0, periods: 0, bouts: [], adultDays: 0, steps: 0, companyAsleep: 0, companyAwake: 0, alone: 0 };
const S = new Map(); // id -> { on, start, last, slept, wakes, boutStart }
const close = (s) => { if (s.last === undefined) return; T.periods++; T.periodSteps += s.last - s.start + 1; T.periodAsleep += s.slept; T.wakings += s.wakes; };
const HU = {}; E.startLog();
let day = 0, prev = new Map(), pkSeen = 0; const tries = [];
for (; day < DAYS; day++) {
  for (let q = 0; q < E.DAY; q++) {
    const HB4 = E.state().ag.filter((a) => a.sp === 2 && !a.dead);
    E.sim();
    for (const a of HB4) { const k = a.S.n, o = HU[k] || (HU[k] = { steps: 0, deaths: {} }); if (a.dead) o.deaths[a.cause] = (o.deaths[a.cause] || 0) + 1; else o.steps++; }
    const st = E.state(), tick = st.tick, now = new Set();
    for (const a of st.ag) if (a.sp === 0) { now.add(a); seen.set(a.id, a); if (a.dead) note(a); }
    for (const a of seen.values()) if (!now.has(a) && (a.dead || a.cause)) note(a);
    for (; pkSeen < globalThis.__PK.length; pkSeen++) { const p = globalThis.__PK[pkSeen]; if (p.victimAge >= 12) tries.push({ localHour: p.localHour, night: p.night, up: p.up, near1: p.awakeAdultsNear1, within3: p.adultsWithin3, hp: p.victimHp, fear: p.fear, pc: p.pc, day, asleep: !!p.asleep, act: p.act, res: p.res, hunter: p.hunter, stage: p.asleep ? prev.get(p.name) || null : null }); }
    const apes = st.ag.filter((a) => a.sp === 0 && !a.dead && !a.gone); prev = new Map();
    for (const a of apes) {
      if (a.asleep) prev.set(a.name, stage(a, tick + 1));
      if (a.age < a.S.mat) continue;
      T.steps++;
      let s = S.get(a.id); if (!s) S.set(a.id, (s = { on: false }));
      if (a.asleep) {
        T.asleep++;
        if (s.last === undefined || tick - s.last > GAP) { close(s); s = { on: false, start: tick, slept: 0, wakes: 0 }; S.set(a.id, s); }
        else if (!s.on) s.wakes++;
        if (!s.on) s.boutStart = tick;
        s.slept++; s.last = tick; s.on = true;
        const near = apes.filter((o) => o !== a && Math.hypot(o.x - a.x, o.y - a.y) <= 0.5);
        if (!near.length) T.alone++; else if (near.some((o) => !o.asleep)) T.companyAwake++; else T.companyAsleep++;
      } else { if (s.on) T.bouts.push(tick - s.boutStart); s.on = false; }
    }
  }
  apeDays += E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length;
  if (!E.state().ag.some((a) => a.sp === 0 && !a.dead && !a.gone)) break;
}
for (const s of S.values()) close(s);
const h = (n) => (n * stepMin) / 60, killed = tries.filter((t) => t.res !== 'missed'), b = T.bouts.sort((p, q) => p - q);
let hunters = 0; for (const a of E.state().ag) if (a.sp === 2 && !a.dead && !a.gone) hunters++;
for (const k in HU) { const o = HU[k], y = o.steps / E.DAY / 365, L = E.huntLog().filter((h) => h.k === k); o.years = +y.toFixed(1); delete o.steps; o.killsPerYear = Math.round(L.filter((h) => h.hit || h.wound).length / y); o.triesPerYear = Math.round(L.length / y); }
const out = { huntersByKind: HU, fought: globalThis.__CF || {}, used: Object.fromEntries(Object.entries(globalThis.__USED).filter(([k]) => /mob|confront|chargeRetreat|hurtRetreat|surprise|darkSight|alarmCall|helpCry|stayByKill|WalkIn/.test(k))), huntersAtEnd: hunters, seed: SEED, arm: ARM, apeYears: +(apeDays / 365).toFixed(2), byCause, wakings: globalThis.__NW, endedDay: day, hoursAsleepPerDay: +((24 * T.asleep) / T.steps).toFixed(2), wakingsPerHourAsleep: +(T.wakings / h(T.asleep)).toFixed(3), shareOfPeriodAsleep: +(T.periodAsleep / T.periodSteps).toFixed(3), periods: T.periods,
  boutHours: { median: h(b[b.length >> 1] || 0), p90: h(b[Math.floor(b.length * 0.9)] || 0), max: h(b[b.length - 1] || 0) }, sleepingWith: { alone: T.alone, allAsleep: T.companyAsleep, someoneAwake: T.companyAwake },
  tries: tries.length, triesAsleep: tries.filter((t) => t.asleep).length, killed: killed.length, killedAsleep: killed.filter((t) => t.asleep).length, triesByStage: tries.filter((t) => t.asleep).reduce((o, t) => ((o[t.stage] = (o[t.stage] || 0) + 1), o), {}), list: tries, samplePK: globalThis.__PK[0] };
fs.writeFileSync(__dirname + '/result-seed' + SEED + '-' + ARM + '.json', JSON.stringify(out, null, 1));
delete out.list; process.stdout.write(JSON.stringify(out) + '\n');
