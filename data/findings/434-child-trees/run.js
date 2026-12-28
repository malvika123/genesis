// Entry 434: --child-trees off (0) and on (1), with --real-trees and --falls-caused on in both, in entry 432's world. Args: seed maxDays on(0|1) [law=value,...]
// (full law paths, e.g. sleepStage.deepShare=0.2, inTree.fallLethalM=12, each inside its range). Records every fall (__FALLS), every
// hunter's try at a hominin up a tree (__TREES), where sleepers up a tree sit (crotch or out on a limb), deaths by cause, children's deaths.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), MAX_DAYS = +(process.argv[3] || 120), ON = process.argv[4] !== '0';
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': 0, 'alarm-call': true, 'alarm-pull': 3, 'contact-call': true, 'loss-stress': true, 'real-trees': true, 'falls-caused': true, 'child-trees': ON };
const LAWSET = (process.argv[5] || '').split(',').filter(Boolean).map((kv) => kv.split('='));
const OUT = __dirname + '/result-seed' + SEED + (ON ? '-on' : '-off') + (LAWSET.length ? '-' + LAWSET.map(([k, v]) => k.split('.')[1] + v).join('-') : '') + '.json';
globalThis.__USED = {}; globalThis.__TREES = {}; globalThis.__FALLS = [];
globalThis.__LAWSET = Object.fromEntries(LAWSET.map(([k, v]) => [k, +v]));
const E = createEngine({ valley: V, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const T = E.trees(), KID = [], SLEEP = { steps: 0, fork: 0, hM: 0, light: 0, deep: 0, rem: 0 };
const YOUNG = { asleep: 0, up: 0, withMother: 0, ground: 0, climbs: 0, playClimbs: 0 }; // children under 8: where they sleep, and how often they choose to climb
let prevD = {}, day = 0;
const personDeaths = () => { const d = {}; for (const [k, v] of Object.entries(E.state().deaths || {})) if (k.startsWith('Person: ')) d[k.slice(8)] = v; return d; };
const t0 = Date.now();
while (day < MAX_DAYS) {
  for (let s = 0; s < E.DAY; s++) {
    const before = new Set(E.state().ag.filter((a) => a.sp === 0 && !a.dead));
    E.sim();
    const st = E.state(), D = personDeaths(), causes = [];
    for (const k of Object.keys(D)) for (let i = 0; i < D[k] - (prevD[k] || 0); i++) causes.push(k);
    prevD = D;
    const now = new Set(st.ag);
    for (const a of before) if ((a.dead || !now.has(a)) && !a._rec && a.age < a.S.mat) { a._rec = 1; KID.push({ day, ageY: +(a.age / (365 * E.DAY)).toFixed(2), cause: a.cause || causes[0] || '?' }); }
    for (const a of st.ag) if (a.sp === 0 && !a.dead && a.age < 8 * 365 * E.DAY) {
      if (a.act === E.A_CLIMB) YOUNG.climbs++;
      if (a.asleep) { YOUNG.asleep++; if (a.up) YOUNG.up++; else YOUNG.ground++; if (a.up && a.mom && a.mom.up && a.mom.inTree === a.inTree) YOUNG.withMother++; }
    }
    for (const a of st.ag) if (a.sp === 0 && a.up && a.asleep && !a.dead && a.inTree) {
      SLEEP.steps++; SLEEP.hM += a.hM || 0; if (T.heldWhenSlack(a)) SLEEP.fork++;
      const g = ON ? T.sleepStageOf(a) : null; if (g) SLEEP[g]++;
    }
  }
  day++;
  const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (day % 30 === 0) process.stderr.write('day ' + day + ' alive ' + alive.length + ' (' + Math.round((Date.now() - t0) / 60000) + ' min)\n');
  if (!alive.length) break;
}
const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length, F = globalThis.__FALLS;
fs.writeFileSync(OUT, JSON.stringify({ seed: SEED, on: ON, laws: Object.fromEntries(LAWSET), endedDay: day, alive, deaths: personDeaths(), kidDeaths: KID, trees: globalThis.__TREES,
  falls: { n: F.length, founders: F.filter((f) => f.found).length, withInfant: F.filter((f) => f.kid).length, meanHM: F.length ? +(F.reduce((s, f) => s + f.hM, 0) / F.length).toFixed(1) : null, list: F.slice(0, 40) },
  sleepingUp: SLEEP.steps ? { steps: SLEEP.steps, forkShare: +(SLEEP.fork / SLEEP.steps).toFixed(3), meanHeightM: +(SLEEP.hM / SLEEP.steps).toFixed(1), light: SLEEP.light, deep: SLEEP.deep, rem: SLEEP.rem } : null,
  young: YOUNG, used: Object.fromEntries(Object.entries(globalThis.__USED).filter(([k]) => /realTrees|surprise|falls|childTrees|nestShare/.test(k))) }, null, 1));
process.stderr.write('434 child-trees ' + (ON ? 'on' : 'off') + ' seed ' + SEED + ' done: day ' + day + '\n');
