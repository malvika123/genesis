// Entry 409 (from 406's probe): the existing inborn pull toward others (--follow) at 0, 0.5 and 3, in the fixed predator zone. Every predator try at a hominin, with its circumstances (recording only: globalThis.__PK in src/sim.js draws no random
// numbers, so this world must repeat entry 404's arm B exactly - died out day 344, 16 predator deaths - or the probe changed something).
// Seed 11 only (the owner, 27 Dec 2026: "go on in one seed"). Also counts the EXPOSURE: how much of their time the adults spent at
// night, asleep, up a tree, or with no awake adult beside them, so a kill share can be compared with the time share.
const G = '/Users/malvikasen/genesis-arch2';
const fs = require('fs');
globalThis.__PK = [];
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), MAX_DAYS = +(process.argv[3] || 1825);
const FOL = +(process.argv[4] || 0), SET = { 'hunger-law': true, 'dig-net': true, 'give-up': true, ...(FOL ? { follow: FOL } : {}) };
const OUT = __dirname + '/result-seed' + SEED + '-follow' + FOL + '.json';
const E = createEngine({ valley: V, yearDays: 365 }); // REAL year, always
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const t0 = Date.now();
const EXP = { steps: 0, night: 0, asleep: 0, up: 0, alone: 0, nightAsleepGround: 0 };
const st0 = E.state(), hunters = {};
for (const a of st0.ag) if (a.sp === 2 && !a.dead) hunters[a.S.n] = (hunters[a.S.n] || 0) + 1;
let day = 0;
const dxw = E.dxw;
while (day < MAX_DAYS) {
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    const ag = E.state().ag, hs = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
    for (const a of hs) {
      if (a.age < a.S.mat) continue;
      EXP.steps++;
      const nt = E.isNightAt ? E.isNightAt(a.x) : null;
      if (nt) EXP.night++;
      if (a.asleep) EXP.asleep++;
      if (a.up) EXP.up++;
      if (nt && a.asleep && !a.up) EXP.nightAsleepGround++;
      let near = 0;
      for (const o of hs) if (o !== a && !o.asleep && o.age >= o.S.mat && Math.abs(dxw(o.x - a.x)) <= 1 && Math.abs(o.y - a.y) <= 1) near++;
      if (!near) EXP.alone++;
    }
  }
  day++;
  const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (day % 30 === 0) process.stderr.write('day ' + day + ' alive ' + alive.length + ' tries ' + globalThis.__PK.length + ' (' + Math.round((Date.now() - t0) / 60000) + ' min)\n');
  if (!alive.length) break;
}
const st = E.state(), deaths = {};
for (const k of Object.keys(st.deaths || {})) if (/^Person: /.test(k)) deaths[k.slice(8)] = st.deaths[k];
fs.writeFileSync(OUT, JSON.stringify({ seed: SEED, settings: SET, endedDay: day, deaths, huntersAtStart: hunters, exposure: EXP, tries: globalThis.__PK }, null, 1));
process.stderr.write('406 seed ' + SEED + ' done: day ' + day + ', tries ' + globalThis.__PK.length + '\n');
