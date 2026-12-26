// Probe 5 (recording only): hours asleep, asleep in daylight, eating, mean store, hunger deaths, with meal-sleep as given (2 = default, 0).
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 30), MS = +(process.argv[4] ?? 2);
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true, 'meal-sleep': MS }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
let n = 0, sl = 0, slDay = 0, eat = 0, eSum = 0, dayN = 0, pd = 0;
for (let day = 1; day <= DAYS; day++) {
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    const night = E.isNightAt(100, 120);
    for (const a of E.state().ag) { if (a.sp !== 0 || a.dead || a.age < 3 * E.TY) continue; n++; eSum += a.e; if (a.asleep) { sl++; if (!night) slDay++; } if (a.act === 9) eat++; if (!night) dayN++; }
  }
}
const d = E.state().deaths, D = {}; for (const k in d) if (/^Person: /.test(k)) D[k.slice(8)] = d[k];
const h = (v) => +(24 * v / n).toFixed(1);
console.log(JSON.stringify({ mealSleep: MS, seed: SEED, days: DAYS, alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead).length, hoursAsleep: h(sl), hoursAsleepInDaylight: h(slDay), daylightHours: h(dayN), hoursEating: h(eat), meanStore: +(eSum / n).toFixed(1), deaths: D }));
