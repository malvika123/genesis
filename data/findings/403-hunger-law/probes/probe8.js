// Probe 8 (recording only), seed 11, --hunger-law on: who dies of hunger, and what were they doing in their last two days?
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 100), HL = process.argv[4] !== 'off', EXTRA = process.argv[5] ? JSON.parse(process.argv[5]) : {};
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true, 'hunger-law': HL, ...EXTRA }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
globalThis.__LED = true;
const names = ['N0','N1','N2','N3','N4','N5','N6','N7','STAY','EAT','DRINK','SLEEP','MATE','ATK','GIVE','TAKE','DROP','STRIKE','CLIMB'];
const hist = new Map(), kc = (a) => { let t = 0; for (const k in a._kc || {}) t += a._kc[k]; return t; };
const W = 192; // two days of steps
for (let day = 1; day <= DAYS; day++) {
  for (let s = 0; s < E.DAY; s++) {
    const pre = new Map(); for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone) pre.set(a, kc(a));
    E.sim();
    const night = E.isNightAt(100, 120);
    for (const [a, k0] of pre) {
      let h = hist.get(a); if (!h) { h = []; hist.set(a, h); }
      const i = E.idx(Math.round(a.x), Math.round(a.y)), st = E.state(), F = E.wx().FALLEN;
      h.push({ act: names[a.act], night, e: a.e, res: a.res, fill: Math.min(1, (a.gk || 0) / (0.05 * E.body(a).kg)), felt: (a.dead || a.gone) ? 0 : E.feltHunger(a), fruit: st.fruit[i] > 0.05 || (F && F[i] > 0.05), root: st.ROOT[i] > 0.05, sw: kc(a) - k0, hp: a.hp, w: a.w, up: !!a.up, asleep: !!a.asleep });
      if (h.length > W) h.shift();
      if ((a.dead || a.gone) && !h.reported) {
        h.reported = true;
        const cause = a.cause || '';
        const n = h.length, cnt = (f) => h.filter(f).length, day_ = h.filter((r) => !r.night);
        const acts = {}; for (const r of day_) acts[r.act] = (acts[r.act] || 0) + 1;
        let near = 99; const st2 = E.state(), F2 = E.wx().FALLEN, X0 = Math.round(a.x), Y0 = Math.round(a.y);
        for (let r = 0; r <= 60 && near === 99; r++) for (let dx = -r; dx <= r && near === 99; dx++) for (let dy = -r; dy <= r; dy++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const xx = X0 + dx, yy = Y0 + dy; if (xx < 0 || yy < 0 || xx >= E.W || yy >= E.H) continue; const j = E.idx(xx, yy); if (st2.fruit[j] > 0.05 || (F2 && F2[j] > 0.05)) { near = r; break; } }
        let tot = 0, sq = 0; for (let j = 0; j < st2.fruit.length; j++) { tot += st2.fruit[j] + (F2 ? F2[j] : 0); if (st2.fruit[j] > 0.05) sq++; }
        const soil = E.wx().MOIST[E.idx(X0, Y0)];
        console.log(JSON.stringify({ nearFruitSq: near, valleyFruit: +tot.toFixed(0), fruitSquares: sq, soilMoist: +soil.toFixed(2), day, age: +(a.age / E.TY).toFixed(1), sex: a.sex ? 'F' : 'M', found: !!a.found, cause: cause.slice(0, 70),
          storeStart: +h[0].e.toFixed(1), reserveStart: h[0].res !== undefined ? +h[0].res.toFixed(1) : null, waterStart: +h[0].w.toFixed(0), hpStart: +h[0].hp.toFixed(0),
          daySteps: day_.length, dayEatSteps: acts.EAT || 0, unitsSwallowed2d: +h.reduce((t, r) => t + r.sw, 0).toFixed(2),
          dayOnFruit: cnt((r) => !r.night && r.fruit), dayOnRoot: cnt((r) => !r.night && r.root), medianFelt: +day_.map((r) => r.felt).sort((x, y) => x - y)[day_.length >> 1]?.toFixed(2),
          medianFill: +day_.map((r) => r.fill).sort((x, y) => x - y)[day_.length >> 1]?.toFixed(2), dayActs: acts }));
      }
    }
  }
}
const d = E.state().deaths, D = {}; for (const k in d) if (/^Person: /.test(k)) D[k.slice(8)] = d[k];
console.log('END day', DAYS, 'alive', E.state().ag.filter((a) => a.sp === 0 && !a.dead).length, JSON.stringify(D));
