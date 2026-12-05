// Entry 195: in worlds with the plant supply doubled, who starves? For every person: share of sampled awake steps moving (act 0-7), standing (8), eating (9), other; mean plant food (food+fruit+ROOT) in the person's own square; days lived. Compared between those who die of hunger and those alive at the end.
// node who.js SEEDS DAYS   (settings as entry 194: fidelity 3, berry-aversion 30, gam 0.97, year-mean 2)
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97; f['year-mean'] = +(process.env.YM || 2);
const S = X.fromArgs(f), W = 200, HH = 240, DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  const E = createEngine({ valley: { W, H: HH, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  const rec = new Map(), seen = new Set(), cause = new Map();
  const R = (a) => rec.get(a) || (rec.set(a, { n: 0, mv: 0, st: 0, ea: 0, ot: 0, fd: 0, born: E.state().tick }), rec.get(a));
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    if (t % 4) continue;
    const st = E.state();
    for (const a of st.ag) {
      if (a.sp !== 0 || a.dead || a.gone || a.asleep || a.x < 0 || a.x >= W || a.y < 0 || a.y >= HH) continue;
      const r = R(a), i = Math.round(a.y) * W + Math.round(a.x); r.n++;
      if (a.act >= 0 && a.act <= 7) r.mv++; else if (a.act === 8) r.st++; else if (a.act === 9) r.ea++; else r.ot++;
      r.fd += (st.food[i] || 0) + (st.fruit[i] || 0) + (st.ROOT[i] || 0);
    }
    for (const a of rec.keys()) if ((a.dead || a.gone) && !seen.has(a)) { seen.add(a); cause.set(a, a.dead ? a.cause || 'unknown' : a.hp <= 0 ? 'wounds' : a.w <= 0 ? 'thirst' : a.e <= 0 ? 'hunger' : 'other'); }
  }
  const grp = {};
  for (const [a, r] of rec) {
    if (r.n < 20) continue;
    const g = seen.has(a) ? cause.get(a) : 'alive'; if (g !== 'hunger' && g !== 'alive' && g !== 'killed by a predator') continue;
    const o = grp[g] || (grp[g] = { people: 0, steps: 0, mv: 0, st: 0, ea: 0, fd: 0, adult: 0 }); o.people++; o.steps += r.n; o.mv += r.mv; o.st += r.st; o.ea += r.ea; o.fd += r.fd;
  }
  for (const g in grp) { const o = grp[g]; grp[g] = { people: o.people, moving: +(o.mv / o.steps).toFixed(3), standing: +(o.st / o.steps).toFixed(3), eating: +(o.ea / o.steps).toFixed(3), foodHere: +(o.fd / o.steps).toFixed(3) }; }
  console.log(JSON.stringify({ seed, days: DAYS, alive: E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length, grp }));
}
