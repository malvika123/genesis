// Entry 431 probe: why do leopards come so close (entry 429)? For each awake leopard each step: distance (squares, the larger of dx, dy)
// to the nearest hominin before and after the step. Within 12 squares (3 km): does it step closer more often than it steps away? And for
// each hominin: does it step toward the nearest leopard? Split by the leopard's energy (hungry under 50) and by night. Also the
// distances leopards keep from the band, against what a leopard placed at random in the zone would keep.
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 30);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': 0, 'alarm-call': true, 'alarm-pull': 3 };
E.reset({ ...X.fromArgs({ ...R.ON, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const near = (a, L) => { let b = 1e9; for (const o of L) { const d = Math.max(Math.abs(E.dxw(o.x - a.x)), Math.abs(o.y - a.y)); if (d < b) b = d; } return b; };
const C = {}; const add = (k, v) => { const c = C[k] || (C[k] = { closer: 0, away: 0, same: 0 }); c[v]++; };
const distHist = new Array(20).fill(0); let movedSq = 0, leoSteps = 0;
for (let s = 0; s < DAYS * E.DAY; s++) {
  const ag = E.state().ag, hum = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone), leo = ag.filter((a) => a.sp === 2 && a.S.n === 'Leopard' && !a.dead && !a.gone);
  if (!hum.length) break;
  const before = new Map();
  for (const l of leo) before.set(l, { x: l.x, y: l.y, d: near(l, hum), asleep: l.asleep, hungry: l.e < 50 });
  for (const h of hum) before.set(h, { x: h.x, y: h.y, d: near(h, leo) });
  const night = E.isNightAt(hum[0].x);
  E.sim();
  const hum2 = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  for (const l of leo) {
    const b = before.get(l); if (l.dead || l.gone || b.asleep) continue;
    leoSteps++; if (l.x !== b.x || l.y !== b.y) movedSq++;
    distHist[Math.min(19, b.d)]++;
    if (b.d > 12 || b.d === 0) continue;
    const d2 = near(l, hum2), v = d2 < b.d ? 'closer' : d2 > b.d ? 'away' : 'same';
    add('leopard ' + (b.hungry ? 'hungry' : 'fed') + ' ' + (night ? 'night' : 'day') + (b.d <= 3 ? ' <=3sq' : ' 4-12sq'), v);
  }
  for (const h of hum) {
    const b = before.get(h); if (h.dead || h.gone || h.asleep || b.d > 12 || b.d === 0) continue;
    const d2 = near(h, leo.filter((l) => !l.dead && !l.gone)), v = d2 < b.d ? 'closer' : d2 > b.d ? 'away' : 'same';
    add('hominin ' + (night ? 'night' : 'day') + (b.d <= 3 ? ' <=3sq' : ' 4-12sq'), v);
  }
}
console.log('seed', SEED, 'days', DAYS, ' leopard awake steps', leoSteps, ' share of steps it changed square', (movedSq / leoSteps).toFixed(2));
for (const [k, c] of Object.entries(C).sort()) { const n = c.closer + c.away + c.same; console.log(k.padEnd(30), 'n', String(n).padStart(6), ' closer', (c.closer / n).toFixed(2), ' away', (c.away / n).toFixed(2), ' bias (closer-away)/(closer+away)', ((c.closer - c.away) / Math.max(1, c.closer + c.away)).toFixed(2)); }
console.log('awake leopards by distance to nearest hominin (squares 0..19+):', distHist.map((v) => (100 * v / leoSteps).toFixed(1)).join(' '));
