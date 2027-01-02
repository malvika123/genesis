// --need-pulls (entry 527): water, food and a mate in sight draw an ape as far as it needs them, and not while it has the same where it stands.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(on) {
  globalThis.__USED = {}; globalThis.__PK = [];
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'need-pulls': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
}
const grown = (E) => E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.age >= a.S.mat), MV = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];

// How much likelier a step towards the water is than one away from it, for a body with this much water in it: over many places where water is in sight on one side, none on the other and none underfoot
function drawn(E, w) {
  const G = E.state(), a = grown(E)[0], out = [], N = E.NCH;
  for (let y = 8; y < 112 && out.length < 24; y += 5) for (let x = 8; x < 92 && out.length < 24; x += 4) {
    if (G.water[y * 100 + x]) continue;
    Object.assign(a, { x, y, up: 0, asleep: false, sl: 0.05, w, e: 90, hp: 100, fear: 0, painA: 0, painW: 0, cold: 0, mw: null, act: -1, carry: null }); a.wp = []; a.kid = null;
    E.sense(a, a.xi); if (a.xi[E.HB + 1]) continue;
    let s = 0; for (let k = 1; k < 8; k++) if (a.xi[k * N] > a.xi[s * N]) s = k;
    const side = (c) => [7, 0, 1].reduce((t, k) => t + a.xi[((c + k) % 8) * N], 0); if (a.xi[s * N] < 0.1 || side(s + 4) > 0) continue;
    E.sim(); if (!a.z || a.dead) continue; const go = (c) => [7, 0, 1].reduce((t, k) => t + a.z[(c + k) % 8], 1e-6); out.push(Math.log(go(s) / go(s + 4)));
  }
  return { mean: out.reduce((p, q) => p + q, 0) / out.length, n: out.length };
}
test('water in sight draws a thirsty ape and leaves one that has drunk its fill alone', () => {
  const on = world(true); while (((on.state().tick / 4 + 12) % 24) < 9 || ((on.state().tick / 4 + 12) % 24) > 11) on.sim(); const full = drawn(on, 96), dry = drawn(on, 35);
  const off = world(false); while (((off.state().tick / 4 + 12) % 24) < 9 || ((off.state().tick / 4 + 12) % 24) > 11) off.sim(); const was = drawn(off, 96);
  if (process.env.SAY) console.log('log-odds of a step to the water: full', full.mean.toFixed(2), 'parched', dry.mean.toFixed(2), '| before, full', was.mean.toFixed(2), 'n', full.n, dry.n, was.n);
  assert.ok(full.n >= 12 && dry.n >= 12); assert.ok(Math.abs(full.mean) < 0.8, 'full: ' + full.mean); assert.ok(dry.mean > full.mean + 1.5, 'parched: ' + dry.mean); assert.ok(was.mean > full.mean + 0.5, 'before, it drew a full one too: ' + was.mean);
});

test('they no longer cross one line to and fro: two days with and without', () => {
  const walk = (on) => {
    const E = world(on), last = new Map(); let km = 0, back = 0, n = 0, e0 = 0, e1 = 0;
    for (const a of grown(E)) e0 += a.e;
    for (let s = 0; s < 192; s++) { E.sim(); for (const a of grown(E)) { n++; const q = last.get(a) || [], p = q[q.length - 1]; if (p && (a.x !== p[0] || a.y !== p[1])) { const d = Math.max(Math.abs(a.x - p[0]), Math.abs(a.y - p[1])) / 4; if (d < 2) { km += d; if (q.length > 1 && q[0][0] === a.x && q[0][1] === a.y) back += d; } } q.push([a.x, a.y]); if (q.length > 2) q.shift(); last.set(a, q); } }
    return { km: (96 * km) / n, back: back / km, used: { ...globalThis.__USED } };
  };
  const on = walk(true), off = walk(false);
  if (process.env.SAY) console.log('km a day and share straight back: on', on.km.toFixed(1), on.back.toFixed(2), 'off', off.km.toFixed(1), off.back.toFixed(2));
  assert.ok(on.back < 0.12, 'straight back ' + on.back); assert.ok(off.back > 0.25, 'off ' + off.back); assert.ok(on.km > 1 && on.km < 7, 'km a day ' + on.km + ' (chimpanzees 2.1-4.8 by site)');
  for (const k of ['needPulls:weighed', 'needPulls:atHand']) { assert.ok(on.used[k], k + ' never ran'); assert.ok(!off.used[k], k + ' ran with the switch off'); }
});
