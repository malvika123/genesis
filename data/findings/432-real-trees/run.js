// Entry 432: --real-trees off (0) and on (1) in entry 426's world. Args: seed maxDays on(0|1). Records every hunter's attack on a hominin
// up a tree and how the tree resolved it (__TREES: tries, asleep, woke, out of reach, detected, reached), deaths by cause, and how long
// the band lasts. A young one's death is recorded by age.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), MAX_DAYS = +(process.argv[3] || 120), ON = process.argv[4] !== '0';
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': 0, 'alarm-call': true, 'alarm-pull': 3, 'contact-call': true, 'loss-stress': true, 'real-trees': ON };
const LAWSET = (process.argv[5] || '').split(',').filter(Boolean).map((kv) => kv.split('=')); // e.g. safety=1,strikeM=0.5 (LAWS.inTree, within each range)
const OUT = __dirname + '/result-seed' + SEED + (ON ? '-on' : '-off') + (LAWSET.length ? '-' + LAWSET.map(([k, v]) => k + v).join('-') : '') + '.json';
globalThis.__USED = {}; globalThis.__TREES = {};
const E = createEngine({ valley: V, yearDays: 365 }); E.setSeed(SEED);
for (const [k, v] of LAWSET) { const L = E.laws().inTree[k]; if (!L || +v < L.lo || +v > L.hi) throw new Error('inTree.' + k + ' = ' + v + ' is outside its range'); L.v = +v; }
E.reset({ ...X.fromArgs({ ...R.ON, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const LIVING = new Set(), KID = [], UP = { steps: 0, hM: 0, outM: 0 };
let prevD = {}, day = 0, upAttacks = 0, upKilled = 0;
const personDeaths = () => { const d = {}; for (const [k, v] of Object.entries(E.state().deaths || {})) if (k.startsWith('Person: ')) d[k.slice(8)] = v; return d; };
const t0 = Date.now();
while (day < MAX_DAYS) {
  for (let s = 0; s < E.DAY; s++) {
    const before = new Map(); for (const a of E.state().ag) if (a.sp === 0 && !a.dead) before.set(a, { up: a.up, hp: a.hp });
    E.sim();
    const st = E.state(), D = personDeaths(), causes = [];
    for (const k of Object.keys(D)) for (let i = 0; i < D[k] - (prevD[k] || 0); i++) causes.push(k);
    prevD = D;
    const now = new Set(st.ag);
    for (const [a, b] of before) {
      const gone = a.dead || !now.has(a);
      if (b.up && (gone || a.hp < b.hp - 5) && (a.cause || '').includes('predator')) { upAttacks++; if (gone) upKilled++; }
      if (gone && !a._rec && a.age < a.S.mat) { a._rec = 1; KID.push({ day, ageY: +(a.age / (365 * E.DAY)).toFixed(2), cause: a.cause || causes[0] || '?' }); }
    }
    for (const a of st.ag) if (a.sp === 0 && a.up && !a.dead && a.hM) { UP.steps++; UP.hM += a.hM; UP.outM += a.outM || 0; }
  }
  day++;
  const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (day % 30 === 0) process.stderr.write('day ' + day + ' alive ' + alive.length + ' (' + Math.round((Date.now() - t0) / 60000) + ' min)\n');
  if (!alive.length) break;
}
const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length;
fs.writeFileSync(OUT, JSON.stringify({ seed: SEED, on: ON, inTree: Object.fromEntries(Object.entries(E.laws().inTree).map(([k, l]) => [k, l.v])), endedDay: day, alive, deaths: personDeaths(), kidDeaths: KID, trees: globalThis.__TREES, upKilledOrBitten: { attacks: upAttacks, killed: upKilled },
  sitting: UP.steps ? { meanHeightM: +(UP.hM / UP.steps).toFixed(1), meanOutM: +(UP.outM / UP.steps).toFixed(2) } : null, used: Object.fromEntries(Object.entries(globalThis.__USED).filter(([k]) => /realTrees|surprise/.test(k))) }, null, 1));
process.stderr.write('432 real-trees ' + (ON ? 'on' : 'off') + ' seed ' + SEED + ' done: day ' + day + '\n');
