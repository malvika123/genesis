// Entry 441 probe 3: a hunter's day here - the share of its steps asleep, awake and still, awake and moving - by hour of the local day.
// Run world, seed 11, 20 days.
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(+(process.argv[2] || 11));
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const last = new Map(), B = {};
for (let s = 0; s < 20 * E.DAY; s++) {
  E.sim();
  const hour = Math.floor((((s / E.DAY) + 0.5) % 1) * 24);
  for (const a of E.state().ag) {
    if (a.dead || a.gone || (a.sp !== 2 && a.sp !== 0)) continue;
    const n = a.sp === 0 ? 'Hominin' : a.S.n, p = last.get(a), b = B[n] || (B[n] = { asleep: 0, still: 0, moving: 0, byHour: Array.from({ length: 24 }, () => [0, 0]) });
    if (p) { const st = a.asleep ? 'asleep' : (a.x !== p.x || a.y !== p.y) ? 'moving' : 'still'; b[st]++; b.byHour[hour][0]++; if (st === 'moving') b.byHour[hour][1]++; }
    last.set(a, { x: a.x, y: a.y });
  }
}
for (const [n, b] of Object.entries(B)) { const t = b.asleep + b.still + b.moving; console.log(n.padEnd(12), 'asleep', (100 * b.asleep / t).toFixed(0) + '%', ' awake still', (100 * b.still / t).toFixed(0) + '%', ' moving', (100 * b.moving / t).toFixed(0) + '%', ' moving by hour:', b.byHour.map(([n, m]) => n ? Math.round(100 * m / n) : '-').join(' ')); }
