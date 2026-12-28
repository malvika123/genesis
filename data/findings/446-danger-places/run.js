// Entry 446: --danger-places off (0) and on (1), run world. Every hunter try at a
// hominin (__PK), ape-days lived, deaths by cause and by killer. Args: seed maxDays on(0/1).
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 120), MUL = +(process.argv[4] || 1);
globalThis.__PK = []; globalThis.__USED = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'danger-places': MUL === 1 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
let mem30 = null, day = 0, apeDays = 0, adultDays = 0;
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
  if (day === 30) { const gr = hum.filter((a) => a.age >= a.S.mat); mem30 = { grownUps: gr.length, withMemory: gr.filter((a) => a.td && a.td.length).length }; }
  if (!hum.length) break;
}
const P = globalThis.__PK, ad = P.filter((p) => p.victimAge >= 12);
fs.writeFileSync(__dirname + '/result-seed' + SEED + '-on' + MUL + '.json', JSON.stringify({ seed: SEED, on: MUL, mem30, endedDay: day, alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length,
  apeYears: +(apeDays / 365).toFixed(2), adultYears: +(adultDays / 365).toFixed(2), byCause, byKiller, tries: P.length, adultTries: ad.length, adultKilled: ad.filter((p) => p.res !== 'missed').length,
  triesByHunter: P.reduce((o, p) => ((o[p.hunter] = (o[p.hunter] || 0) + 1), o), {}), census, usedDanger: !!globalThis.__USED.dangerPlaces, usedShy: !!globalThis.__USED['dangerPlaces:shy'] }, null, 1));
process.stderr.write('446 seed ' + SEED + ' on ' + MUL + ' done day ' + day + '\n');
