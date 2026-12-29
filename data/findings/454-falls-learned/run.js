// Entry 454: does a fall teach? For every ape, each time it falls asleep up a tree, where it sits (in the crotch, held when slack, or out on
// a limb), before and after its own first fall. Diagnostics only; the run world. Args: seed maxDays.
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 120);
globalThis.__FALLS = []; globalThis.__USED = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const T = E.trees(), forkM = E.laws().inTree.forkM.v;
const per = new Map(), was = new Map(); // id -> { before: {crotch, limb}, after: {...}, falls, name, age, found }
let day = 0;
for (; day < DAYS; day++) {
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    const fell = new Set(globalThis.__FALLS.map((f) => f.id));
    for (const a of E.state().ag) {
      if (a.sp !== 0 || a.dead) continue;
      const asleepUp = a.asleep && a.up && a.inTree;
      if (asleepUp && !was.get(a.id)) {
        let p = per.get(a.id); if (!p) per.set(a.id, (p = { name: a.name, age: +(a.age / E.TY).toFixed(1), found: !!a.found, before: { crotch: 0, limb: 0 }, after: { crotch: 0, limb: 0 } }));
        (fell.has(a.id) ? p.after : p.before)[(a.outM || 0) <= forkM ? 'crotch' : 'limb']++;
      }
      was.set(a.id, asleepUp);
    }
  }
  if (!E.state().ag.some((a) => a.sp === 0 && !a.dead && !a.gone)) break;
}
const falls = {}; for (const f of globalThis.__FALLS) falls[f.id] = (falls[f.id] || 0) + 1;
for (const [id, p] of per) p.falls = falls[id] || 0;
const fallers = [...per.values()].filter((p) => p.falls), sum = (k, w) => fallers.reduce((t, p) => t + p[k][w], 0);
const out = { seed: SEED, endedDay: day, falls: globalThis.__FALLS.length, fallers: fallers.length, fallersBefore: { crotch: sum('before', 'crotch'), limb: sum('before', 'limb') }, fallersAfter: { crotch: sum('after', 'crotch'), limb: sum('after', 'limb') },
  others: [...per.values()].filter((p) => !p.falls).reduce((t, p) => ({ crotch: t.crotch + p.before.crotch, limb: t.limb + p.before.limb }), { crotch: 0, limb: 0 }), perApe: [...per.values()], fallList: globalThis.__FALLS };
fs.writeFileSync(__dirname + '/result-seed' + SEED + '.json', JSON.stringify(out, null, 1));
process.stderr.write('454 seed ' + SEED + ' done day ' + day + ': falls ' + out.falls + ', fallers before ' + JSON.stringify(out.fallersBefore) + ' after ' + JSON.stringify(out.fallersAfter) + '\n');
