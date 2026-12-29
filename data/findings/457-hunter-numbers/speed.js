// Entry 457: can the whole land hold its hunters from day 0? Time per day and numbers, zone rule against the whole window. Args: zone(squares) days.
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const z = +process.argv[2], D = +process.argv[3];
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0, ...(z ? { densZone: z } : { huntersWalkIn: true }) });
for (let d = 0; d < D; d++) { const t = Date.now(); for (let q = 0; q < E.DAY; q++) E.sim(); const S = E.state(), n = {}; let herds = 0, edge = 0;
  for (const a of S.ag) if (!a.dead) { if (a.sp === 2) { n[a.S.n] = (n[a.S.n] || 0) + 1; if (a.x < 2 || a.x > 197 || a.y < 2 || a.y > 237) edge++; } else if (a.sp === 1) herds++; }
  console.log('zone', z, 'day', d, ((Date.now() - t) / 1000).toFixed(1) + 's', JSON.stringify(n), 'herds', herds, 'at edge', edge, 'apes', S.ag.filter((a) => a.sp === 0 && !a.dead).length, 'mem', Math.round(process.memoryUsage().rss / 1e6) + 'MB'); }
