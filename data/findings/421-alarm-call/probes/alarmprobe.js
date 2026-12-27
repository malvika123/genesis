// probe: do hunters move toward ape alarm calls? seed 11, 15 days, alarm on.
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const ON = process.argv[2] !== '0';
globalThis.__USED = {}; globalThis.__PK = [];
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.ON, 'alarm-call': ON, 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const st = () => E.state();
let closer = 0, farther = 0, same = 0, hunterNear = 0, screamSteps = 0;
for (let s = 0; s < 15 * E.DAY; s++) {
  const ag = st().ag, t = st().tick;
  // screamers this step (an ape with saidT this tick, said 1, not seized)
  E.sim();
  const t2 = st().tick;
  const scr = ag.filter((a) => a.sp === 0 && !a.dead && a.saidT === t2 && a.said === 1);
  screamSteps += scr.length;
  // record hunters within 6 squares of a screamer now, and their distance; check after the next step
  const H = ag.filter((h) => h.sp === 2 && !h.dead && !h.gone && !h.herd && !h.asleep);
  const pairs = [];
  for (const a of scr) for (const h of H) { const d = Math.max(Math.abs(h.x - a.x), Math.abs(h.y - a.y)); if (d <= 6 && d >= 2) pairs.push([h, a.x, a.y, d]); }
  E.sim();
  for (const [h, x, y, d] of pairs) { if (h.dead) continue; const d2 = Math.max(Math.abs(h.x - x), Math.abs(h.y - y)); hunterNear++; if (d2 < d) closer++; else if (d2 > d) farther++; else same++; }
}
const D = st().deaths;
console.log('alarm', ON, 'screams', screamSteps, 'hunter-scream pairs 2-6 sq', hunterNear, 'closer', closer, 'farther', farther, 'same', same, 'person deaths', JSON.stringify(Object.fromEntries(Object.entries(D).filter(([k]) => k.startsWith('Person')))));
