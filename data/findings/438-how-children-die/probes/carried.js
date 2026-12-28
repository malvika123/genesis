// Entry 438 follow-up: were the infants under 2 that hunters killed being carried by their mother at the time? Seed 11, 25 days.
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
globalThis.__PK = [];
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(+(process.argv[2] || 11));
E.reset({ ...X.fromArgs({ ...R.ON }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
for (let s = 0; s < 25 * E.DAY; s++) E.sim();
for (const p of globalThis.__PK) if (p.victimAge < 4) console.log(JSON.stringify({ day: p.day, hunter: p.hunter, age: p.victimAge, carried: p.carried, momAsleep: p.momAsleep, asleep: p.asleep, res: p.res }));
