// Entry 426: --loss-stress off (0) and on (1) in entry 425's world (contact call on). Args: seed maxDays loss(0|1). Built from entry 425's run.js.
// Records: how children die (age, cause), births, and every 'missing' episode of a young one (mother out of sight for over half a day):
// did it cry, and did it end in finding her again or in death.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), MAX_DAYS = +(process.argv[3] || 365), ON = process.argv[4] !== '0';
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': 0, 'alarm-call': true, 'alarm-pull': 3, 'contact-call': true, 'loss-stress': ON };
const OUT = __dirname + '/result-seed' + SEED + (ON ? '-on' : '-off') + '.json';
globalThis.__USED = {};
const E = createEngine({ valley: V, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const STR = { steps: 0, over: 0, sum: 0, grieving: 0, grievingOver: 0 }, LIVING = new Set(), ep = new Map(), EPS = [], KIDDEATHS = [], seen = new Set();
let births = 0, cries = { youngMissing: 0, youngAll: 0, momMissing: 0 }, steps = { youngMissing: 0, youngAll: 0 };
let prevD = {};
const personDeaths = () => { const d = {}; for (const [k, v] of Object.entries(E.state().deaths || {})) if (k.startsWith('Person: ')) d[k.slice(8)] = v; return d; };
const t0 = Date.now(); let day = 0;
while (day < MAX_DAYS) {
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    const st = E.state(), tk = st.tick, D = personDeaths(), causes = [];
    for (const k of Object.keys(D)) for (let i = 0; i < D[k] - (prevD[k] || 0); i++) causes.push(k);
    prevD = D;
    let ci = 0;
    // the dead leave the list in the step they die: check last step's living by reference (the first version missed every death)
    const now = new Set(st.ag);
    for (const a of LIVING) if (!now.has(a) && !a._rec) { a.gone = true; }
    const pool = [...new Set([...LIVING, ...st.ag])];
    LIVING.clear();
    for (const a of pool) {
      if (a.sp !== 0) continue;
      if (!seen.has(a.id)) { seen.add(a.id); if (!a.found && day > 0) births++; }
      const young = a.age < a.S.mat;
      if (a.dead || a.gone) {
        if (!a._rec) { a._rec = 1; if (young) KIDDEATHS.push({ day, ageY: +(a.age / (365 * E.DAY)).toFixed(2), born: a.found ? 0 : 1, cause: causes[ci] || causes[0] || '?', momAlive: a.mom && !a.mom.dead && !a.mom.gone ? 1 : 0, missing: +(a.miss || 0).toFixed(2) }); ci++;
          const e = ep.get(a.id); if (e) { e.end = 'died'; e.days = +((tk - e.t) / E.DAY).toFixed(2); EPS.push(e); ep.delete(a.id); } }
        continue;
      }
      LIVING.add(a);
      STR.steps++; STR.sum += a.stress || 0; if ((a.stress || 0) > 0.5) STR.over++; if ((a.grief || 0) > 0.2 || (a.miss || 0) > 0.2) { STR.grieving++; if ((a.stress || 0) > 0.5) STR.grievingOver++; }
      const cried = a.saidT === tk && a.said === 0;
      if (young && !a.asleep) { steps.youngAll++; if (cried) cries.youngAll++; }
      if (!young && cried && (a.miss || 0) > 0.05) cries.momMissing++;
      if (!young || !a.mom) continue;
      const m = a.miss || 0, e = ep.get(a.id);
      if (m > 0.05) {
        if (!a.asleep) { steps.youngMissing++; if (cried) cries.youngMissing++; }
        if (!e) ep.set(a.id, { id: a.id, t: tk, ageY: +(a.age / (365 * E.DAY)).toFixed(2), cried: 0 });
        else if (cried) e.cried++;
      } else if (e) { e.end = a.mom.dead || a.mom.gone ? 'mother gone' : 'found'; e.days = +((tk - e.t) / E.DAY).toFixed(2); EPS.push(e); ep.delete(a.id); }
    }
  }
  day++;
  const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (day % 30 === 0) process.stderr.write('day ' + day + ' alive ' + alive.length + ' (' + Math.round((Date.now() - t0) / 60000) + ' min)\n');
  if (!alive.length) break;
}
for (const e of ep.values()) { e.end = 'open'; EPS.push(e); }
fs.writeFileSync(OUT, JSON.stringify({ seed: SEED, settings: SET, endedDay: day, births, deaths: personDeaths(), kidDeaths: KIDDEATHS, cries, steps, episodes: EPS, used: (globalThis.__USED || {}).lossStress || 0, stressed: STR }, null, 1));
process.stderr.write('426 loss-stress ' + (ON ? 'on' : 'off') + ' seed ' + SEED + ' done: day ' + day + '\n');
