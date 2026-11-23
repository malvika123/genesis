// Genesis — attacks on hominins, split (entry 121; docs/design/attack-escape.md step 0). Measuring only: reads the attack record (HUNTLOG) and changes nothing.
// Usage: node tools/analysis/attack-measure.js SEEDS DAYS OUT_DIR [switches]      then      node tools/analysis/attack-measure.js --summary OUT_DIR
// Per attack on a hominin: hunter kind, victim asleep or awake, child (young: unweaned) or older, up a tree, adult or not, hunter in the victim's own square, awake adult hominins within one square, victim's action, hit (killed by the roll) or miss.
// Copyright (c) 2026 Malvika Sen. MIT License.
const fs = require('fs'), path = require('path');
if (process.argv[2] === '--summary') {
  const d = process.argv[3], W = fs.readdirSync(d).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')));
  const A = W.flatMap((w) => w.att), hy = W.reduce((t, w) => t + w.homininYears, 0), f = (x, n = 1) => (x === undefined || isNaN(x) ? '-' : x.toFixed(n));
  console.log(`${W.length} worlds, ${f(hy, 0)} hominin-years, ${A.length} attacks on hominins (${f((1000 * A.length) / hy)} per 1,000 hominin-years = ${f(A.length / hy, 3)} a year); killed by the roll ${A.filter((a) => a.hit).length} (${f((100 * A.filter((a) => a.hit).length) / A.length)}%), missed ${A.filter((a) => !a.hit).length}`);
  const rows = (name, fn, keys) => { console.log('\n' + name + ': attacks | killed by the roll %'); for (const k of keys) { const s = A.filter((a) => fn(a) === k); if (s.length) console.log(`  ${k}: ${s.length} | ${f((100 * s.filter((a) => a.hit).length) / s.length)}%`); } };
  rows('hunter kind', (a) => a.k, ['Hyena', 'Leopard', 'Sabre-tooth']);
  rows('victim', (a) => (a.asleep ? 'asleep' : a.young ? 'awake, unweaned child' : a.vAdult ? 'awake adult' : 'awake juvenile'), ['asleep', 'awake, unweaned child', 'awake juvenile', 'awake adult']);
  rows('up a tree', (a) => (a.up ? 'up a tree' : 'on the ground'), ['up a tree', 'on the ground']);
  rows('hunter in the victim\'s own square', (a) => (a.sameSq ? 'same square' : 'a neighbouring square'), ['same square', 'a neighbouring square']);
  rows('awake adult hominins within one square', (a) => (a.helpers === 0 ? 'none' : a.helpers <= 2 ? '1-2' : '3 or more'), ['none', '1-2', '3 or more']);
  rows('victim action (what it was doing)', (a) => 'act ' + a.vAct, [...new Set(A.map((a) => 'act ' + a.vAct))].sort());
  const kills = A.filter((a) => a.hit || a.wound).length, ss = A.filter((a) => a.seized).length, bb = A.filter((a) => a.broke).length;
  console.log(`\nkills (by the roll or later from wounds): ${kills} = ${f((1000 * kills) / hy)} per 1,000 hominin-years (${f((100 * kills) / hy / 1, 2)}% of hominins a year if 1 hominin-year each)`);
  if (ss + bb) {
    const awake = A.filter((a) => !a.asleep && !a.young), hits = awake.filter((a) => a.hit).length;
    console.log(`hold: seizures ${ss}, broke free ${bb}, kills by a press among awake weaned victims ${hits}; kills per seizure ${f((100 * hits) / Math.max(1, ss))}%; of all seizures broke free ${f((100 * bb) / Math.max(1, ss))}%`);
  }
  const hungry = A.map((a) => a.hungry).sort((x, y) => x - y); console.log(`\nhunter energy before the attack: median ${f(hungry[hungry.length >> 1])}, 10th ${f(hungry[Math.floor(hungry.length * 0.1)])}, 90th ${f(hungry[Math.floor(hungry.length * 0.9)])}`);
  process.exit(0);
}
const { engineSource } = require('../engine'), X = require('../experiment-core');
const [seedArg, daysArg, out, ...rest] = process.argv.slice(2), flags = {};
for (let i = 0; i < rest.length; i++) { if (!rest[i].startsWith('--')) continue; const k = rest[i].slice(2); flags[k] = i + 1 < rest.length && !rest[i + 1].startsWith('--') ? (isNaN(+rest[i + 1]) ? rest[++i] : +rest[++i]) : true; }
const S = X.fromArgs(flags), seeds = X.seedList(seedArg), days = +daysArg;
fs.mkdirSync(out, { recursive: true });
for (const seed of seeds) {
  const E = new Function(engineSource() + '\nreturn { setSeed, reset, sim, DAY, TY, ag: () => ag, startLog: () => { HUNTLOG = []; }, log: () => HUNTLOG };')();
  E.setSeed(seed); E.reset(S.cfg); E.startLog();
  let hy = 0, t = 0;
  for (t = 1; t <= days * E.DAY; t++) { E.sim(); const n = E.ag().filter((a) => a.sp === 0).length; hy += n / E.TY; if (!n) break; }
  const att = E.log().filter((r) => r.prey === 'Hominin').map((r) => ({ k: r.k, hit: !!r.hit, wound: !!r.wound, seized: !!r.seized, broke: !!r.broke, asleep: !!r.asleep, young: !!r.young, up: !!r.up, sameSq: !!r.sameSq, helpers: r.helpers, vAct: r.vAct, vAdult: !!r.vAdult, hungry: +(r.hungry ?? 0).toFixed(1) }));
  fs.writeFileSync(path.join(out, 'world-' + seed + '.json'), JSON.stringify({ seed, days, homininYears: hy, att }));
  console.log('world', seed, 'done: attacks', att.length, 'hominin-years', hy.toFixed(0));
}
