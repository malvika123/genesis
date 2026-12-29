// Entry 457: do as many hunters walk out over each side as walk in? Crossings by side, moves at the edge by direction. Arg: days.
const G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const W = 200, H = 240, E = createEngine({ valley: { W, H, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0, huntersWalkIn: true });
const M = 12, side = (x, y) => (x <= M ? 'west' : x >= W - 1 - M ? 'east' : y <= M ? 'north' : y >= H - 1 - M ? 'south' : null), inn = {}, out = {}, seen = new Set(), prev = new Map(), mv = [0, 0, 0, 0], died = {};
let steps = 0, moved = 0; for (const a of E.state().ag) if (a.sp === 2) seen.add(a);
const n0 = seen.size;
for (let s = 0; s < 96 * +process.argv[2]; s++) { E.sim(); const now = E.state().ag;
  for (const a of now) if (a.sp === 2) { if (!seen.has(a)) { seen.add(a); const k = side(a.x, a.y) || 'moved on from edge'; inn[k] = (inn[k] || 0) + 1; }
    const p = prev.get(a); if (p) { steps++; const dx = a.x - p[0], dy = a.y - p[1]; if (dx || dy) moved++; if (dx < 0) mv[0]++; if (dx > 0) mv[1]++; if (dy < 0) mv[2]++; if (dy > 0) mv[3]++; } prev.set(a, [a.x, a.y]);
    if (a.crossed && !a._c) { a._c = 1; const k = side(a.x, a.y); out[k] = (out[k] || 0) + 1; } if (a.dead && !a._d) { a._d = 1; died[a.cause] = (died[a.cause] || 0) + 1; } } }
const l = E.state().ag.filter((a) => a.sp === 2 && !a.dead), band = [0, 1, 2, 3, 5, 10, 20, 40].map((d) => d + ':' + l.filter((a) => Math.min(a.x, W - 1 - a.x, a.y, H - 1 - a.y) === d + M).length);
console.log(JSON.stringify({ n0, now: l.length, inn, out, died, movesPerStep: +(moved / steps).toFixed(3), perStep: { west: mv[0] / steps, east: mv[1] / steps, north: mv[2] / steps, south: mv[3] / steps }, countAtDistanceFromEdge: band }, null, 1));
