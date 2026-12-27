// probe: what do alarm screams do to the apes? seed from argv, 20 days, on vs off.
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const ON = process.argv[2] !== '0', SEED = +(process.argv[3] || 14);
globalThis.__USED = {}; globalThis.__PK = []; globalThis.__SS = {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'alarm-call': ON, 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const M = { steps: 0, night: 0, nightAwake: 0, nightGround: 0, nightGroundAwake: 0, fearSum: 0, hunt3: 0, eSum: 0 };
for (let s = 0; s < 20 * E.DAY; s++) {
  E.sim();
  const ag = E.state().ag;
  const H = ag.filter((h) => h.sp === 2 && !h.dead && !h.gone && !h.herd);
  for (const a of ag) {
    if (a.sp !== 0 || a.dead || a.gone || a.age < a.S.mat) continue;
    M.steps++; M.fearSum += a.fear || 0; M.eSum += a.e;
    if (H.some((h) => Math.abs(h.x - a.x) <= 3 && Math.abs(h.y - a.y) <= 3)) M.hunt3++;
    if (E.isNightAt(a.x)) { M.night++; if (!a.asleep) M.nightAwake++; if (!a.up) { M.nightGround++; if (!a.asleep) M.nightGroundAwake++; } }
  }
}
const S = globalThis.__SS, U = globalThis.__USED;
const p = (n, d) => (100 * n / Math.max(1, d)).toFixed(0) + '%';
console.log('seed', SEED, 'alarm', ON, 'grown steps', M.steps, 'mean fear', (M.fearSum / M.steps).toFixed(2), 'mean e', (M.eSum / M.steps).toFixed(0), 'hunter within 3 sq', p(M.hunt3, M.steps),
  'night awake', p(M.nightAwake, M.night), 'night on ground', p(M.nightGround, M.night), 'night ground awake', p(M.nightGroundAwake, M.night),
  'startles', S.startle || 0, 'tries', globalThis.__PK.length, 'deaths', JSON.stringify(Object.fromEntries(Object.entries(E.state().deaths).filter(([k]) => k.startsWith('Person')))));
