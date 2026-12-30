// Entry 461: do they hunt small animals once there are some? A small world (100 x 120 squares, 750 km2), no hunters, seed 11. Args: days arm (off / on).
const fs = require('fs'), G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const DAYS = +(process.argv[2] || 120), ARM = process.argv[3] || 'on';
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'no-big-attacks': true, 'small-game': ARM === 'on' }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const out = { arm: ARM, deaths: [], births: 0, every: [], who: {} }, seen = new Set(E.state().ag.filter((a) => a.sp === 0)); let apeDays = 0;
for (let d = 0; d < DAYS; d++) {
  for (let q = 0; q < E.DAY; q++) {
    const was = E.state().ag.filter((a) => a.sp === 0 && !a.dead); apeDays += was.length / E.DAY;
    const ev = new Map(was.map((a) => [a, a.ev && a.ev[2]]));
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0 && !seen.has(a)) { seen.add(a); out.births++; }
    const now = new Set(E.state().ag);
    for (const a of was) {
      if (a.ev && a.ev[2] !== ev.get(a) && /it caught a/.test(a.ev[2] || '')) { const w = out.who[a.name] || (out.who[a.name] = { years: +(a.age / E.TY).toFixed(1), sex: a.sex ? 'F' : 'M', caught: 0 }); w.caught++; }
      if (a.dead || !now.has(a)) out.deaths.push({ day: d, name: a.name, years: +(a.age / E.TY).toFixed(1), cause: a.cause });
    }
  }
  const S = E.state(), h = S.ag.filter((a) => a.sp === 0 && !a.dead), g = E.smallGame().SMALLSTAT;
  if (d % 10 === 9 || !h.length) { out.every.push({ day: d + 1, alive: h.length, energy: +(h.reduce((t, a) => t + a.e, 0) / Math.max(1, h.length)).toFixed(0), apeDays: +apeDays.toFixed(0), meatKg: +((S.eatKg && S.eatKg.Person) || 0).toFixed(2), ...(ARM === 'on' ? { met: g.met, tried: g.tried, caught: g.caught } : {}) }); console.log(JSON.stringify(out.every.at(-1))); fs.writeFileSync(__dirname + '/result-' + ARM + '.json', JSON.stringify(out, null, 1)); }
  if (!h.length) break;
}
