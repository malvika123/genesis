// Entry 453: footsteps heard. Arm 'off' = --footsteps off; arms 10, 20, 35 = the unknown bare-soil footstep level (dB at 1 m) at the low end,
// the default and the high end of its own range. Run world otherwise. Every hunter try at a
// hominin (__PK), ape-days lived, deaths by cause and by killer. Args: seed maxDays arm.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 120), ARM = process.argv[4] || '1000', MUL = ARM;
globalThis.__PK = []; globalThis.__USED = {}; globalThis.__LW = {};
globalThis.__FS = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, ...(ARM === 'off' ? {} : { laws: { 'rate.stepSoilDb': +ARM } }) }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, ...(ARM === 'off' ? { footsteps: false } : {}) }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
let soilWetDays = 0, day = 0, apeDays = 0, adultDays = 0;
const census = {}, seen = new Map(), byCause = {}, byKiller = {};
const note = (a) => { if (a._noted) return; a._noted = 1; byCause[a.cause] = (byCause[a.cause] || 0) + 1; if (a.killedBy) byKiller[a.killedBy] = (byKiller[a.killedBy] || 0) + 1; };
for (; day < DAYS; day++) {
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    const now = new Set(); for (const a of E.state().ag) if (a.sp === 0) { now.add(a); seen.set(a.id, a); if (a.dead) note(a); }
    for (const a of seen.values()) if (!now.has(a) && (a.dead || a.cause)) note(a);
  }
  const ag = E.state().ag, hum = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  apeDays += hum.length; adultDays += hum.filter((a) => a.age >= a.S.mat).length;
  if (day % 10 === 0) { const c = {}; for (const a of ag) if (a.sp === 2 && !a.dead && !a.gone) c[a.S.n] = (c[a.S.n] || 0) + 1; census[day] = c; }
  { const M = E.wx().MOIST, T = E.forest().tree; let n = 0, w = 0; for (let i = 0; i < M.length; i++) if (T[i] > 0.05) { n++; if (M[i] > 0.95) w++; } if (w / n > 0.5) soilWetDays++; }
  if (!hum.length) break;
}
const P = globalThis.__PK, ad = P.filter((p) => p.victimAge >= 12);
fs.writeFileSync(__dirname + '/result-seed' + SEED + '-' + ARM + '.json', JSON.stringify({ seed: SEED, arm: ARM, rainMm: +((globalThis.__LW.rainFromOutside || 0).toFixed(0)), soilWetDays,  endedDay: day, alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length,
  apeYears: +(apeDays / 365).toFixed(2), adultYears: +(adultDays / 365).toFixed(2), byCause, byKiller, tries: P.length, adultTries: ad.length, adultKilled: ad.filter((p) => p.res !== 'missed').length,
  footsteps: globalThis.__FS, killedDoing: ad.filter((p) => p.res !== 'missed').map((p) => p.act + (p.asleep ? 's' : '')), triesByHunter: P.reduce((o, p) => ((o[p.hunter] = (o[p.hunter] || 0) + 1), o), {}), census }, null, 1));
process.stderr.write('453 seed ' + SEED + ' arm ' + MUL + ' done day ' + day + '\n');
