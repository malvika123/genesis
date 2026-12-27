// Entry 419 probe: what pulls the band apart? The 25 founders start within about 1.5 km (12 squares) and are 3-4 km apart within weeks
// (entry 417). Seed 11, entry 416's K = 0 world (+ optional settings as JSON in argv[4]), DAYS days. Each day: spread of grown founders.
// Each time a grown awake ape goes from having a grown companion within 1 square to having none, record what it did, what it needed,
// and what the companions it left were doing. Diagnostics only. Copyright (c) 2026 Malvika Sen. MIT License.
const fs = require('fs'), path = require('path');
const G = path.resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 15);
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, ...(process.argv[4] ? JSON.parse(process.argv[4]) : {}) };
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
const cfg = X.fromArgs({ ...R.ON, ...SET }).cfg;
E.reset({ ...cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const ACT = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE', 'stay', 'eat', 'drink', 'sleep', 'mate', 'attack', 'give', 'take', 'drop', 'strike', 'climb'];
const d8 = (a, o) => Math.max(Math.abs(E.dxw(o.x - a.x)), Math.abs(o.y - a.y));
const had = new Map(), EV = [], DAILY = [];
const g = (A, f) => { const o = {}; for (const t of A) { const k = f(t); o[k] = (o[k] || 0) + 1; } return JSON.stringify(o); };
for (let s = 0; s < DAYS * E.DAY; s++) {
  E.sim();
  const hs = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone && a.age >= a.S.mat);
  if (s % E.DAY === 0) {
    const nn = hs.map((a) => Math.min(99, ...hs.filter((o) => o !== a).map((o) => d8(a, o)))).sort((p, q) => p - q);
    const xs = hs.map((a) => a.x), ys = hs.map((a) => a.y);
    DAILY.push({ day: s / E.DAY, n: hs.length, nnMedian: nn[nn.length >> 1], alone1: nn.filter((v) => v > 1).length, spanX: Math.max(...xs) - Math.min(...xs), spanY: Math.max(...ys) - Math.min(...ys) });
  }
  for (const a of hs) {
    const near = hs.filter((o) => o !== a && d8(a, o) <= 1);
    const was = had.get(a.id);
    if (was && was.n > 0 && near.length === 0 && !a.asleep) {
      const left = was.who.map((id) => hs.find((o) => o.id === id)).filter(Boolean);
      EV.push({ day: (s / E.DAY) | 0, act: ACT[a.act] ?? a.act, prevAct: ACT[was.act] ?? was.act, e: Math.round(a.e), w: Math.round(a.w), fear: +(a.fear || 0).toFixed(2), up: !!a.up, night: E.isNightAt(a.x),
        leftN: left.length, leftAsleep: left.filter((o) => o.asleep).length, leftUp: left.filter((o) => o.up).length, iMoved: a.x !== was.x || a.y !== was.y, theyMoved: left.filter((o) => o.x !== was.ox[o.id] || o.y !== was.oy[o.id]).length });
    }
    const ox = {}, oy = {};
    for (const o of near) { ox[o.id] = o.x; oy[o.id] = o.y; }
    had.set(a.id, { n: near.length, who: near.map((o) => o.id), act: a.act, x: a.x, y: a.y, ox, oy });
  }
}
const tag = process.argv[4] ? '-' + Object.keys(JSON.parse(process.argv[4])).join('+') : '';
fs.writeFileSync(__dirname + '/probe-seed' + SEED + tag + '.json', JSON.stringify({ DAILY, EV }));
console.log('daily (day n nnMedian alone1 span):', DAILY.map((d) => [d.day, d.n, d.nnMedian, d.alone1, d.spanX + 'x' + d.spanY].join(' ')).join(' | '));
console.log('separations', EV.length, 'who moved:', g(EV, (t) => (t.iMoved ? 'I' : '-') + (t.theyMoved ? 'they' : '-')), 'night', g(EV, (t) => t.night));
console.log('its act:', g(EV, (t) => (+t.act === +t.act ? 'move' : /^[NSEW]+$/.test(t.act) ? 'move' : t.act)), 'prev act:', g(EV, (t) => (/^[NSEW]+$/.test(t.prevAct) ? 'move' : t.prevAct)));
console.log('need: e<50', g(EV, (t) => t.e < 50), 'w<50', g(EV, (t) => t.w < 50), 'fear>0.3', g(EV, (t) => t.fear > 0.3), 'up', g(EV, (t) => t.up));
console.log('the ones left: asleep', g(EV, (t) => t.leftAsleep + '/' + t.leftN), 'up', g(EV, (t) => t.leftUp + '/' + t.leftN));
