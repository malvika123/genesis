// Probe 4 (recording only): hungry by store (e<50), daylight, fruit under foot, NOT eating: how full is the stomach, how hungry does it feel?
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 20);
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const names = ['N0','N1','N2','N3','N4','N5','N6','N7','STAY','EAT','DRINK','SLEEP','MATE','ATK','GIVE','TAKE','DROP','STRIKE','CLIMB'];
const bins = (v) => (v < 0.1 ? '0-10%' : v < 0.3 ? '10-30%' : v < 0.5 ? '30-50%' : v < 0.8 ? '50-80%' : '80-100%');
const B = { eat: {}, notEat: {} }, HF = { eat: [], notEat: [] }, ACT = {};
for (let day = 1; day <= DAYS; day++) for (let s = 0; s < E.DAY; s++) {
  const pre = new Map();
  for (const a of E.state().ag) if (a.sp === 0 && !a.dead && a.e < 50) {
    const i = E.idx(Math.round(a.x), Math.round(a.y)), f = E.wx().FALLEN;
    if (!(E.state().fruit[i] > 0.05)) continue;
    const fill = Math.min(1, (a.gk || 0) / (0.05 * E.body(a).kg));
    pre.set(a, { fill, felt: (1 - a.e / 100) * (1 - fill) });
  }
  E.sim();
  if (E.isNightAt(100, 120)) continue;
  for (const [a, p] of pre) {
    if (a.dead) continue;
    const k = names[a.act] === 'EAT' ? 'eat' : 'notEat';
    B[k][bins(p.fill)] = (B[k][bins(p.fill)] || 0) + 1; HF[k].push(p.felt);
    if (k === 'notEat') ACT[names[a.act]] = (ACT[names[a.act]] || 0) + 1;
  }
}
const med = (v) => { v = v.slice().sort((x, y) => x - y); return v.length ? v[v.length >> 1].toFixed(2) : '-'; };
console.log('stomach fill when it ATE:', JSON.stringify(B.eat), 'median felt hunger', med(HF.eat), 'n', HF.eat.length);
console.log('stomach fill when it did NOT eat:', JSON.stringify(B.notEat), 'median felt hunger', med(HF.notEat), 'n', HF.notEat.length);
console.log('what it did instead:', JSON.stringify(ACT));
