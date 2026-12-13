// Tally runner outputs (byClass, deathsBy30Days) by arm over seeds: node tally-runs.js <dir> [<dir>...]
const fs = require('fs'), path = require('path');
for (const dir of process.argv.slice(2)) {
  const arms = {};
  for (const f of fs.readdirSync(dir).filter((x) => /^[A-Za-z0-9]+_\d+\.out$/.test(x))) {
    const arm = f.split('_')[0], t = fs.readFileSync(path.join(dir, f), 'utf8'), i = t.indexOf('{');
    if (i < 0) continue;
    let j; try { j = JSON.parse(t.slice(i, t.lastIndexOf('}') + 1)); } catch (e) { continue; }
    const A = arms[arm] || (arms[arm] = { worlds: 0, people: 0, alive: 0, hunger: 0, hunger04: 0, thirst: 0, predator: 0, heat: 0, other: 0 });
    A.worlds++;
    for (const c of Object.values(j.byClass)) { A.people += c.people; A.alive += c.alive; }
    for (const [k, v] of Object.entries(j.deathsBy30Days)) { const [m, c] = k.split(/:(.*)/); if (c === 'hunger') { A.hunger += v; if (+m <= 3) A.hunger04 += v; } else if (c === 'thirst') A.thirst += v; else if (c === 'killed by a predator') A.predator += v; else if (c === 'heatstroke') A.heat += v; else A.other += v; }
  }
  console.log('== ' + dir);
  for (const [a, A] of Object.entries(arms)) console.log(a.padEnd(5), 'worlds', A.worlds, 'people', A.people, 'alive', A.alive, 'hunger', A.hunger, '(months 1-4:', A.hunger04 + ')', 'thirst', A.thirst, 'predator', A.predator, 'heatstroke', A.heat, 'other', A.other);
}
