// Genesis — how far does a band range? (entry 114: sets the distance between camps, bandDist = about twice the range, a registered assumption.) Measuring only.
// For each world: every step, every hominin's square; per squeezed year (TY steps): the centroid of all hominins, the 50th/90th percentile distance of hominins from it, and the centroid's move from the year before.
// Usage: node tools/analysis/band-range.js SEEDS DAYS [switches]    (SEEDS like 1-6)
// Copyright (c) 2026 Malvika Sen. MIT License.
const { engineSource } = require('../engine'), X = require('../experiment-core');
const [seedArg, daysArg, ...rest] = process.argv.slice(2), flags = {};
for (let i = 0; i < rest.length; i++) { if (!rest[i].startsWith('--')) continue; const k = rest[i].slice(2); flags[k] = i + 1 < rest.length && !rest[i + 1].startsWith('--') ? (isNaN(+rest[i + 1]) ? rest[++i] : +rest[++i]) : true; }
const S = X.fromArgs(flags), seeds = X.seedList(seedArg), days = +daysArg;
const d50 = [], d90 = [], mv = [], span = [];
for (const seed of seeds) {
  const E = new Function(engineSource() + '\nreturn { setSeed, reset, sim, DAY, TY, ag: () => ag, W: () => W };')();
  E.setSeed(seed); E.reset(S.cfg);
  const W = E.W(); let pts = [], prev = null;
  for (let t = 1; t <= days * E.DAY; t++) {
    E.sim();
    if (t % 24 === 0) for (const a of E.ag()) if (a.sp === 0) pts.push([a.x, a.y]); // sampled every 6 hours
    if (t % E.TY === 0 && pts.length) {
      // circular mean in x (the map wraps east-west)
      let sx = 0, cx = 0, sy = 0;
      for (const [x, y] of pts) { sx += Math.sin((2 * Math.PI * x) / W); cx += Math.cos((2 * Math.PI * x) / W); sy += y; }
      const mx = ((Math.atan2(sx, cx) * W) / (2 * Math.PI) + W) % W, my = sy / pts.length;
      const dx = (x) => { let d = x - mx; if (d > W / 2) d -= W; if (d < -W / 2) d += W; return d; };
      const dist = pts.map(([x, y]) => Math.hypot(dx(x), y - my)).sort((a, b) => a - b);
      d50.push(dist[dist.length >> 1]); d90.push(dist[Math.floor(dist.length * 0.9)]);
      const xs = pts.map(([x]) => dx(x)), ys = pts.map(([, y]) => y);
      span.push(Math.max(...xs) - Math.min(...xs)), span.push(Math.max(...ys) - Math.min(...ys));
      if (prev) { let ddx = mx - prev[0]; if (ddx > W / 2) ddx -= W; if (ddx < -W / 2) ddx += W; mv.push(Math.hypot(ddx, my - prev[1])); }
      prev = [mx, my]; pts = [];
    }
    if (!E.ag().some((a) => a.sp === 0)) break;
  }
  console.log('world', seed, 'done');
}
const q = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * p))]; };
console.log(`band-years ${d50.length}; distance of a hominin from its band's centre in a year (squares): median ${q(d50, 0.5).toFixed(1)} (typical), 90th-percentile hominin ${q(d90, 0.5).toFixed(1)} (median year), ${q(d90, 0.9).toFixed(1)} (90th-percentile year)`);
console.log(`the band's centre moves between years: median ${q(mv, 0.5).toFixed(1)}, 90th ${q(mv, 0.9).toFixed(1)} squares; the band's extent in a year (width or height): median ${q(span, 0.5).toFixed(1)}, 90th ${q(span, 0.9).toFixed(1)} squares`);
