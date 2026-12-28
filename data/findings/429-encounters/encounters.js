// Entry 429: how often does a hunter come close to the band? Measured as Isbell et al. 2018 did (J Hum Evol 118, pp. 2-5): an encounter is a
// leopard within 160 m of a group, consecutive 15-minute fixes counted as one encounter, reported per leopard per 100 days. Here a square is
// 250 m, so "close" is the same square (0-250 m apart; an upper bound on 160 m) and, as a wider check, within one square (to ~375 m).
// Two ways to stand for "the group": (a) any living hominin; (b) one tracked hominin (the oldest living founder), like one collared animal.
// Args: seed days. World: entry 426's real world (contact call and loss stress on).
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 60);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': 0, 'alarm-call': true, 'alarm-pull': 3 };
E.reset({ ...X.fromArgs({ ...R.ON, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const K = {}; // per hunter kind: hunter-steps present, and encounter episodes for each measure
const open = new Map(); // key hunter.id+measure -> was close last step
const M = ['anySame', 'anyNear', 'oneSame', 'oneNear'];
let tracked = null, steps = 0;
for (let s = 0; s < DAYS * E.DAY; s++) {
  E.sim(); steps++;
  const ag = E.state().ag, hum = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (!hum.length) break;
  if (!tracked || tracked.dead || tracked.gone) tracked = hum.filter((a) => a.age >= a.S.mat).sort((a, b) => b.age - a.age)[0] || hum[0];
  const night = E.isNightAt(tracked.x) ? 'night' : 'day';
  for (const h of ag) {
    if (h.sp !== 2 || h.dead || h.gone || h.herd) continue;
    const n = h.S.n, k = K[n] || (K[n] = { steps: 0 });
    k.steps++;
    let anySame = false, anyNear = false;
    for (const a of hum) { const dx = Math.abs(E.dxw(a.x - h.x)), dy = Math.abs(a.y - h.y); if (!dx && !dy) anySame = true; if (dx <= 1 && dy <= 1) anyNear = true; }
    const dx = Math.abs(E.dxw(tracked.x - h.x)), dy = Math.abs(tracked.y - h.y);
    const now = { anySame, anyNear, oneSame: !dx && !dy, oneNear: dx <= 1 && dy <= 1 };
    for (const m of M) {
      const key = h.id + m, was = open.get(key);
      if (now[m] && !was) { k[m] = (k[m] || 0) + 1; k[m + '_' + night] = (k[m + '_' + night] || 0) + 1; }
      if (now[m]) k[m + 'Steps'] = (k[m + 'Steps'] || 0) + 1;
      open.set(key, now[m]);
    }
  }
}
const DAYSTEPS = E.DAY;
console.log('seed', SEED, 'days run', (steps / DAYSTEPS).toFixed(0));
for (const [n, k] of Object.entries(K)) {
  const hd = k.steps / DAYSTEPS; // hunter-days present
  const per = (m) => (100 * (k[m] || 0) / hd).toFixed(1);
  console.log(n.padEnd(12), 'hunter-days', hd.toFixed(0).padStart(5), ' encounters per hunter per 100 days: one hominin same sq', per('oneSame'), '(day', per('oneSame_day'), 'night', per('oneSame_night') + ')', ' within 1 sq', per('oneNear'), ' | any hominin same sq', per('anySame'), ' within 1 sq', per('anyNear'), ' | mean minutes per close spell (one, same sq)', k.oneSame ? (15 * (k.oneSameSteps || 0) / k.oneSame).toFixed(0) : '-');
}
