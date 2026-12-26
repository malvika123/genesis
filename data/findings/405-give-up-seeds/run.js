// Entry 404: the real world with --dusk-nest plus the given settings, real year, until the hominins die out or MAX_YEARS pass (403's
// script). Args: seed maxYears maxHours settings-JSON [laws JSON]. One seed while fixing (the owner, 27 Dec 2026).
// One world, one process, niced (the owner is away: "dont break the laptop"). A line is written every 30 days, so a run cut short
// still says how far it got. Prediction: prediction-written-before.txt
const G = '/Users/malvikasen/genesis-arch2';
const fs = require('fs');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), MAX_YEARS = +(process.argv[3] || 60);
const MAX_HOURS = +(process.argv[4] || 12); // wall-clock cap
const SET = JSON.parse(process.argv[5] || '{}'), LAWS = process.argv[6] ? JSON.parse(process.argv[6]) : null;
const TAG = 'seed' + SEED + '-' + (Object.keys(SET).join('+') || 'base') + (LAWS ? '-' + Object.entries(LAWS).map(([k, v]) => k.split('.').pop() + v).join('-') : '');
const OUT = G + '/data/findings/405-give-up-seeds/result-' + TAG + '.jsonl';
const E = createEngine({ valley: V, yearDays: 365, ...(LAWS ? { laws: LAWS } : {}) }); // REAL year, always
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const seen = new Map(); // id -> { gen, born, died, age }
const t0 = Date.now();
fs.writeFileSync(OUT, '');
let day = 0, gone = false, eatN = 0, adultN = 0;
while (day < MAX_YEARS * 365 && (Date.now() - t0) / 3.6e6 < MAX_HOURS) {
  for (let s = 0; s < E.DAY; s++) { E.sim(); for (const a of E.state().ag) if (a.sp === 0 && !a.dead && a.age >= 8 * E.TY) { adultN++; if (a.act === E.A_EAT) eatN++; } }
  day++;
  const st = E.state();
  for (const a of st.ag) {
    if (a.sp !== 0) continue;
    let r = seen.get(a.id);
    if (!r) { r = { gen: a.gen || 0, born: a.found ? null : day, died: null }; seen.set(a.id, r); }
    if (a.dead && r.died === null) r.died = day;
    r.ageY = +(a.age / E.TY).toFixed(2);
  }
  const alive = st.ag.filter((a) => !a.dead && a.sp === 0);
  if (day % 30 === 0 || alive.length === 0) {
    const all = [...seen.values()], kids = all.filter((r) => r.gen > 0), deaths = {};
    for (const k of Object.keys(st.deaths || {})) if (/^Person: /.test(k)) deaths[k.slice(8)] = st.deaths[k];
    const line = { day, years: +(day / 365).toFixed(2), alive: alive.length, aliveFounders: alive.filter((a) => a.found).length,
      aliveBornHere: alive.filter((a) => !a.found).length, everBorn: kids.length, maxGen: Math.max(0, ...all.map((r) => r.gen)),
      maxGenAlive: Math.max(0, ...alive.map((a) => a.gen || 0)), oldestBornHereY: Math.max(0, ...alive.filter((a) => !a.found).map((a) => a.age / E.TY)).toFixed(2),
      bornHereReachedAdult: kids.filter((r) => r.ageY >= 13).length, eatHoursPerDay: adultN ? +(24 * eatN / adultN).toFixed(2) : null, deaths, wallMin: Math.round((Date.now() - t0) / 60000) };
    fs.appendFileSync(OUT, JSON.stringify(line) + '\n'); eatN = 0; adultN = 0;
    process.stderr.write('day ' + day + ' alive ' + alive.length + ' born ' + kids.length + ' (' + line.wallMin + ' min)\n');
  }
  if (alive.length === 0) { gone = true; break; }
}
fs.appendFileSync(OUT, JSON.stringify({ end: gone ? 'died out' : 'stopped alive', day, years: +(day / 365).toFixed(2) }) + '\n');
