// Entry 440 probe: how are the grown-ups killed? (the entry 438 probe, after entry 439's fixes, with every adult try kept) Every hunter try at a hominin (globalThis.__PK, the diagnostic of entries 406 and 410),
// real-world settings (entries 433-436 included). Args: seed maxDays.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 120);
globalThis.__PK = []; globalThis.__USED = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
let day = 0;
for (; day < DAYS; day++) { for (let s = 0; s < E.DAY; s++) E.sim(); if (!E.state().ag.some((a) => a.sp === 0 && !a.dead && !a.gone)) break; }
const P = globalThis.__PK, kid = P.filter((p) => p.victimAge < 12), adult = P.filter((p) => p.victimAge >= 12);
const sum = (L) => { const o = { tries: L.length, killedOutright: 0, bittenToDeath: 0, missed: 0, byHunter: {}, night: 0, asleep: 0, up: 0, withAwakeAdult: 0, act: {}, hour: new Array(24).fill(0) };
  for (const p of L) { if (p.res === 'killed outright') o.killedOutright++; else if (p.res === 'bitten to death') o.bittenToDeath++; else o.missed++;
    o.byHunter[p.hunter] = (o.byHunter[p.hunter] || 0) + 1; o.night += p.night; o.asleep += p.asleep; o.up += p.up; if (p.awakeAdultsNear1 > 0) o.withAwakeAdult++;
    o.act[p.act] = (o.act[p.act] || 0) + 1; o.hour[Math.floor(p.localHour) % 24]++; }
  return o; };
const killedKids = kid.filter((p) => p.res !== 'missed');
fs.writeFileSync(__dirname + '/../attacks-seed' + SEED + '.json', JSON.stringify({ seed: SEED, endedDay: day, children: sum(kid), childrenKilled: sum(killedKids), adults: sum(adult), childKills: killedKids, adultTries: adult }, null, 1));
process.stderr.write('440 seed ' + SEED + ' done day ' + day + '\n');
