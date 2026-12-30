// Entry 492: a grown ape with a learned habit of walking east (its strength B, in the brain's own units) stands against the end of the land for a day. How puzzled is it, and does it try anything else?
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
for (const B of (process.env.B || '8,16,40').split(',').map(Number)) for (const on of [false, true]) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, expect: on }).cfg, valley: true, openValley: false, people: 25, spinupDays: 0 });
  const T = E.state().ag.find((a) => a.sp === 0 && a.age > a.S.mat && !a.kid);
  for (let s = 0; s < 96; s++) E.sim(); // a day of ordinary life first
  if (T.exN) T.exN[0] = 400; // a life of walking behind it, not one day
  const o = 0 * E.NI + E.IB + 11; const w0 = T.lw[o];
  T.x = 99; T.up = false; T.asleep = false; let n = 0, east = 0, puz = [], tries = 0, top = 0, away = -1;
  for (let s = 0; s < 96 && !T.dead; s++) { T.sl = Math.min(T.sl, 0.4); T.e = Math.max(T.e, 60); T.w = Math.max(T.w, 60); T.lw[o] = w0 + B; /* held: learning would cut one connection back to 6 */ E.sim(); if (T.asleep) continue; top = Math.max(top, T.puz || 0); n++; if (T.act === 0) east++; else if (T.act < 8) tries++; if (s % 12 === 11) puz.push((T.puz || 0).toFixed(1)); if (away < 0 && T.x < 97) away = s; }
  console.log('habit', B, on ? 'WITH  expectation' : 'without          ', 'walks east', (100 * east / n).toFixed(0) + '%', 'other ways', (100 * tries / n).toFixed(0) + '%', 'left the edge after', away < 0 ? 'never' : (away / 4).toFixed(1) + ' h', '| most puzzled', top.toFixed(1), '| over the day', puz.join(' '), T.dead ? 'DEAD ' + T.cause : '');
}
