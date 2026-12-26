// Probe 6 (recording only): hungry (store < 50), awake, daylight, fruit under foot. How strong is the inborn pull to eat, what does the
// brain add, and what is the chance it eats? The choice is softmax(brain + pulls); brain part = log z - pull (up to a shared constant).
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 20);
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
globalThis.__RFDBG = true;
const names = ['N0','N1','N2','N3','N4','N5','N6','N7','STAY','EAT','DRINK','SLEEP','MATE','ATK','GIVE','TAKE','DROP','STRIKE','CLIMB'];
const rows = [];
for (let day = 1; day <= DAYS; day++) for (let s = 0; s < E.DAY; s++) {
  const pre = new Map();
  for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.asleep && a.e < 50 && a.age > 8 * E.TY) { const i = E.idx(Math.round(a.x), Math.round(a.y)); if (E.state().fruit[i] > 0.05) pre.set(a, a.e); }
  E.sim();
  if (E.isNightAt(100, 120)) continue;
  for (const [a] of pre) {
    if (a.dead || !a.rfd || !a.z) continue;
    const rf = Array.from(a.rfd), z = Array.from(a.z), br = z.map((p, k) => Math.log(Math.max(p, 1e-12)) - rf[k]);
    const brMean = br.reduce((t, v) => t + v, 0) / br.length;
    const fill = Math.min(1, (a.gk || 0) / (0.05 * E.body(a).kg)); rows.push({ fill, felt: (1 - a.e / 100) * (1 - fill), bit: a._bitter || 0, found: !!a.found, pEat: z[9], rfEat: rf[9], brEat: br[9] - brMean, act: names[a.act], hu: (1 - a.e / 100),
      topRF: names[rf.indexOf(Math.max(...rf))], topRFv: Math.max(...rf), topBr: names[br.indexOf(Math.max(...br))], topBrV: Math.max(...br) - brMean, sl: a.sl });
  }
}
const med = (v) => { v = v.slice().sort((x, y) => x - y); return v.length ? +v[v.length >> 1].toFixed(2) : null; };
const cnt = (arr, f) => { const c = {}; for (const r of arr) c[f(r)] = (c[f(r)] || 0) + 1; return Object.fromEntries(Object.entries(c).sort((x, y) => y[1] - x[1]).slice(0, 8)); };
console.log('n', rows.length, 'founders share', med(rows.map((r) => +r.found)));
console.log('median chance it eats', med(rows.map((r) => r.pEat)), ' share that ate', +(rows.filter((r) => r.act === 'EAT').length / rows.length).toFixed(2));
console.log('median inborn pull to eat', med(rows.map((r) => r.rfEat)), ' median brain push on eating (vs its average choice)', med(rows.map((r) => r.brEat)));
console.log('strongest inborn pull:', JSON.stringify(cnt(rows, (r) => r.topRF)), 'median size', med(rows.map((r) => r.topRFv)));
console.log('strongest brain push:', JSON.stringify(cnt(rows, (r) => r.topBr)), 'median size', med(rows.map((r) => r.topBrV)));
console.log('what it did:', JSON.stringify(cnt(rows, (r) => r.act)));
console.log('median felt-hunger-by-store', med(rows.map((r) => r.hu)), 'median sleepiness', med(rows.map((r) => r.sl)));
console.log('median stomach fill', med(rows.map((r) => r.fill)), 'median FELT hunger', med(rows.map((r) => r.felt)), 'median bitterness tasted', med(rows.map((r) => r.bit)), 'share with bitterness > 0.2', +(rows.filter((r) => r.bit > 0.2).length / rows.length).toFixed(2));
console.log('expected pull from felt hunger alone (8 x felt)', med(rows.map((r) => 8 * r.felt)), ' minus bitter caution (3 x bitter)', med(rows.map((r) => 3 * r.bit)));
