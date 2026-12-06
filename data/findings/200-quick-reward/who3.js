// Entry 200: does the mate action get a quick reward? Every 4th step, each awake person in the window: its action, the reward it just received (a.rk: channel 5 = the mate drive, channel 7 = loneliness/social, and the sum), its loneliness (a.lo), whether it was ready (a.rd), and how many others of its kind stood in its square. Grouped by action: mate, eat, move, stand, other. Standard settings, normal supply, lust at default (2).
const H = process.env.HOME + '/genesis/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97;
const S = X.fromArgs(f), W = 200, HH = 240, DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  const E = createEngine({ valley: { W, H: HH, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  const G = {};
  const cls = (a) => (a.act === 12 ? 'mate' : a.act === 9 ? 'eat' : a.act >= 0 && a.act <= 7 ? 'move' : a.act === 8 ? 'stand' : 'other');
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    if (t % 4) continue;
    const ag = E.state().ag, sq = new Map();
    for (const a of ag) if (a.sp === 0 && !a.dead && !a.gone) { const k = Math.round(a.y) * W + Math.round(a.x); sq.set(k, (sq.get(k) || 0) + 1); }
    for (const a of ag) {
      if (a.sp !== 0 || a.dead || a.gone || a.asleep || a.x < 0 || a.x >= W || a.y < 0 || a.y >= HH || !a.rk) continue;
      const c = cls(a), o = G[c] || (G[c] = { n: 0, r: 0, r5: 0, r7: 0, lo: 0, rd: 0, comp: 0, adult: 0 });
      o.n++; o.r += a.rk.reduce((x, y) => x + y, 0); o.r5 += a.rk[5] || 0; o.r7 += a.rk[7] || 0; o.lo += a.lo || 0; o.rd += a.rd ? 1 : 0; o.comp += (sq.get(Math.round(a.y) * W + Math.round(a.x)) || 1) - 1 > 0 ? 1 : 0;
    }
  }
  const out = {};
  for (const c in G) { const o = G[c]; out[c] = { steps: o.n, meanReward: +(o.r / o.n).toFixed(4), mateChannel: +(o.r5 / o.n).toFixed(4), socialChannel: +(o.r7 / o.n).toFixed(4), meanLoneliness: +(o.lo / o.n).toFixed(3), shareReady: +(o.rd / o.n).toFixed(3), shareWithCompany: +(o.comp / o.n).toFixed(3) }; }
  console.log(JSON.stringify({ seed, days: DAYS, byAction: out }));
}
