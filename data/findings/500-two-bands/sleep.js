// Entry 501: where do they sleep? Share of sleeping steps on the ground, by local hour and age, and whether a climbable tree stood there; ground sleep at night by who.
const G = process.env.GEN || require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const H = Array.from({ length: 24 }, () => ({ n: 0, sl: 0, gr: 0 })), who = {}; let bouts = [], cur = new Map();
for (let s = 0; s < 96 * +(process.env.DAYS || 12); s++) { E.sim(); const st = E.state(), hr = Math.floor((((st.tick % 96) / 96 + 0.5) % 1) * 24);
  for (const a of st.ag) { if (a.sp !== 0 || a.dead) continue; const h = H[hr]; h.n++; const w = who[a.name] || (who[a.name] = { y: (a.age / E.TY).toFixed(0), night: 0, ng: 0, day: 0, dg: 0 }), night = hr >= 19 || hr < 6; if (a.asleep) { h.sl++; if (!a.up) h.gr++; if (night) { w.night++; if (!a.up) w.ng++; } else { w.day++; if (!a.up) w.dg++; } } } }
console.log(H.map((h, i) => i + 'h asleep ' + (100 * h.sl / h.n).toFixed(0) + '% of them on the ground ' + (100 * h.gr / Math.max(1, h.sl)).toFixed(0) + '%').join('\n'));
console.log(Object.entries(who).map(([n, w]) => n + ' ' + w.y + 'y night ' + (w.night / 48 / 1).toFixed(0) + ' ground ' + (100 * w.ng / Math.max(1, w.night)).toFixed(0) + '%, day ground ' + (100 * w.dg / Math.max(1, w.day)).toFixed(0) + '%').join('\n'));
