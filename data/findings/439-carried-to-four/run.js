// Entry 439: after the fix (no hunter picks a carried infant), carrying to 2 years against a longer age (arg 4: years). How far children are from their mother and any grown-up, all the time and when they die; deaths by cause.
// Real-world settings with entry 434's additions. Args: seed maxDays.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), MAX_DAYS = +(process.argv[3] || 120), CA = +(process.argv[4] || 2);
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': 0, 'alarm-call': true, 'alarm-pull': 3, 'contact-call': true, 'loss-stress': true, 'real-trees': true, 'falls-caused': true, 'child-trees': true, 'carry-age': CA };
globalThis.__USED = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const TY = 365 * E.DAY, band = (y) => (y < 2 ? '0-2' : y < 5 ? '2-5' : y < 8 ? '5-8' : '8-12');
const ALL = {}, DEATH = [];
const dist = (a, o) => Math.max(Math.abs(o.x - a.x), Math.abs(o.y - a.y)); // squares (250 m), the larger of the two offsets
function where(a, ag) {
  const m = a.mom && !a.mom.dead && !a.mom.gone ? a.mom : null;
  let adult = 99;
  for (const o of ag) if (o.sp === 0 && !o.dead && !o.gone && o !== a && o.age >= o.S.mat) adult = Math.min(adult, dist(a, o));
  return { mom: m ? dist(a, m) : null, adult };
}
let day = 0;
while (day < MAX_DAYS) {
  for (let s = 0; s < E.DAY; s++) {
    const ag0 = E.state().ag, kids = ag0.filter((a) => a.sp === 0 && !a.dead && !a.gone && a.age < 12 * TY), was = new Map();
    for (const a of kids) was.set(a, { ...where(a, ag0), y: a.age / TY, up: !!a.up, night: E.darkness ? undefined : undefined });
    E.sim();
    const now = new Set(E.state().ag);
    for (const [a, w] of was) {
      const b = band(w.y), A = ALL[b] || (ALL[b] = { steps: 0, momSame: 0, momNear: 0, momFar: 0, noMom: 0, adultSame: 0, alone: 0 });
      A.steps++;
      if (w.mom === null) A.noMom++; else if (w.mom === 0) A.momSame++; else if (w.mom <= 2) A.momNear++; else A.momFar++;
      if (w.adult === 0) A.adultSame++; if (w.adult > 2) A.alone++;
      if ((a.dead || !now.has(a)) && !a._rec) { a._rec = 1; DEATH.push({ day, ageY: +w.y.toFixed(1), cause: a.cause, momSq: w.mom, adultSq: w.adult, up: w.up }); }
    }
  }
  day++;
  if (!E.state().ag.some((a) => a.sp === 0 && !a.dead && !a.gone)) break;
}
fs.writeFileSync(__dirname + '/result-seed' + SEED + '-carry' + CA + '.json', JSON.stringify({ seed: SEED, carryAge: CA, endedDay: day, alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length, deathsAll: Object.fromEntries(Object.entries(E.state().deaths || {}).filter(([k]) => k.startsWith('Person: ')).map(([k, v]) => [k.slice(8), v])), byAge: ALL, deaths: DEATH, used: Object.fromEntries(Object.entries(globalThis.__USED).filter(([k]) => /keepClose/.test(k))) }, null, 1));
process.stderr.write('439 carry ' + CA + ' seed ' + SEED + ' done: day ' + day + '\n');
