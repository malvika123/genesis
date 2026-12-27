// probe: per hunter-step with prey of a kind within one square, how often is that kind attacked? seed argv, 20 days.
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 14);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const KINDS = ['Hominin', 'Papio', 'Theropithecus', 'Rhinocolobus', 'Antelope'];
const ONLY = { homBeside: 0, homOnly: 0 }, LAST = new Map();
const M = Object.fromEntries(KINDS.map((k) => [k, { adjSteps: 0, adjAsleep: 0, adjUp: 0, adjAwakeSaw: 0, atk: 0 }]));
const kindOf = (o) => (o.sp === 0 ? 'Hominin' : o.S.n);
E.startLog(); let seen = 0;
for (let s = 0; s < 20 * E.DAY; s++) {
  const ag = E.state().ag;
  const H = ag.filter((h) => h.sp === 2 && !h.dead && !h.gone && !h.herd && !h.asleep);
  LAST.clear();
  for (const h of H) {
    const got = {};
    for (const o of ag) {
      if (o.dead || o.gone || o === h) continue;
      const k = kindOf(o);
      if (!M[k] || got[k]) continue;
      if (Math.abs(o.x - h.x) <= 1 && Math.abs(o.y - h.y) <= 1) { got[k] = 1;  const m = M[k]; m.adjSteps++; if (o.asleep) m.adjAsleep++; if (o.up) m.adjUp++; }
    }
    if (got.Hominin) LAST.set(h, Object.keys(got).length);
  }
  E.sim();
  const L = E.huntLog() || [];
  for (; seen < L.length; seen++) { if (M[L[seen].prey]) M[L[seen].prey].atk++; }
  for (const [h, n] of LAST) { ONLY.homBeside++; if (n === 1) ONLY.homOnly++; }
}
for (const [k, m] of Object.entries(M))
  console.log('seed', SEED, k.padEnd(14), 'hunter-steps beside', m.adjSteps, 'attacks', m.atk, 'per 100 hunter-steps beside', (100 * m.atk / Math.max(1, m.adjSteps)).toFixed(2), 'beside one asleep', (100 * m.adjAsleep / Math.max(1, m.adjSteps)).toFixed(0) + '%', 'beside one up', (100 * m.adjUp / Math.max(1, m.adjSteps)).toFixed(0) + '%');
console.log('hunter-steps with a hominin beside', ONLY.homBeside, 'of them with no other prey agent beside', ONLY.homOnly, (100*ONLY.homOnly/Math.max(1,ONLY.homBeside)).toFixed(0)+'%');
