// Probe 3 (recording only): when a hungry person in daylight does NOT eat, was food under its feet or near?
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 30);
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const names = ['N0','N1','N2','N3','N4','N5','N6','N7','STAY','EAT','DRINK','SLEEP','MATE','ATK','GIVE','TAKE','DROP','STRIKE','CLIMB'];
const C = {}; const inc = (k) => (C[k] = (C[k] || 0) + 1);
const st0 = E.state(), W = E.W, H = E.H;
const edible = (i) => { const s = E.state(), f = E.wx().FALLEN; return s.fruit[i] > 0.05 || (f && f[i] > 0.05); };
const dist = [];
for (let day = 1; day <= DAYS; day++) for (let s = 0; s < E.DAY; s++) {
  const pre = new Map(); for (const a of E.state().ag) if (a.sp === 0 && !a.dead) pre.set(a, a.e);
  E.sim();
  if (E.isNightAt(100, 120)) continue;
  for (const [a, e] of pre) {
    if (a.dead || e >= 50) continue;
    const x = Math.round(a.x), y = Math.round(a.y), act = names[a.act];
    let near = 99;
    for (let r = 0; r <= 6 && near === 99; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; if (edible(E.idx(xx, yy))) { near = r; } }
    const tag = act === 'EAT' ? 'EAT' : act === 'SLEEP' ? 'SLEEP' : /^N/.test(act) ? 'MOVE' : 'OTHER';
    inc(tag + '_fruit' + (near === 0 ? 'Underfoot' : near <= 2 ? 'Within2' : near <= 6 ? 'Within6' : 'None6'));
    inc('all');
    if (tag === 'SLEEP') inc('sleep_climbedUp_' + !!a.up);
  }
}
const o = {}; for (const k of Object.keys(C).sort()) o[k] = +(100 * C[k] / C.all).toFixed(1);
console.log('hungry daylight person-steps, percent:', JSON.stringify(o, null, 1));
