// Diagnostic probe 2 (recording only): what really happens on each eat step, and what hungry people do instead.
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 45);
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
globalThis.__LED = true; globalThis.__HUN = {};
const names = ['N0','N1','N2','N3','N4','N5','N6','N7','STAY','EAT','DRINK','SLEEP','MATE','ATK','GIVE','TAKE','DROP','STRIKE','CLIMB'];
const kcs = (a) => { let t = 0; for (const k in a._kc || {}) t += a._kc[k]; return t; };
let C = {}, need = 0, got = 0, pd = 0, byCls = {};
const inc = (k, n = 1) => (C[k] = (C[k] || 0) + n);
for (let day = 1; day <= DAYS; day++) {
  for (let s = 0; s < E.DAY; s++) {
    const pre = new Map();
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead) pre.set(a, { kc: kcs(a), gk: a.gk || 0, cap: 0.05 * E.body(a).kg, e: a.e, kc0: Object.assign({}, a._kc || {}) });
    E.sim();
    const night = E.isNightAt(100, 120);
    for (const [a, p] of pre) {
      if (a.dead) continue;
      const sw = kcs(a) - p.kc, kg = E.body(a).kg, perUnit = 1.7 * 70 * kg ** 0.75 / 7.0; // rough kcal a store unit (checked below)
      for (const k in a._kc || {}) { const d = a._kc[k] - (p.kc0[k] || 0); if (d > 0) byCls[k] = (byCls[k] || 0) + d; }
      const act = names[a.act] || String(a.act), full = p.gk >= 0.95 * p.cap, hungry = p.e < 50;
      inc('steps'); if (hungry) inc('hungrySteps');
      if (act === 'EAT') {
        if (sw > 0) inc('eat_got'); else if (full) inc('eat_stomachFull'); else inc('eat_nothing_' + (a._ty || '?'));
      } else if (hungry) {
        inc('hungry_' + (night ? 'night_' : 'day_') + act + (full ? '_fullStomach' : ''));
      }
      if (full) inc('stomachFullSteps');
    }
  }
  for (const a of E.state().ag) if (a.sp === 0 && !a.dead) { pd++; need += 1.7 * 70 * E.body(a).kg ** 0.75; }
}
const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
const out = {}; for (const k of Object.keys(C).sort((x, y) => C[y] - C[x])) out[k] = +(100 * C[k] / C.steps).toFixed(2);
console.log('alive at end', alive.length, 'person-days', pd);
console.log('percent of all person-steps:', JSON.stringify(out, null, 1));
console.log('store units swallowed per person-day by food:', JSON.stringify(Object.fromEntries(Object.entries(byCls).map(([k, v]) => [k, +(v / pd).toFixed(2)]))));
console.log('need kcal per person-day', (need / pd).toFixed(0));
const a0 = alive[0] || E.state().ag.find((a) => a.sp === 0);
console.log('dE', a0.S.dE, 'body kg', E.body(a0).kg.toFixed(1));
