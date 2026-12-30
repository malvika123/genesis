// Entry 498 (two questions, one replay): where was the food while Nioa starved, days 60-93; and
// why did Tomi, 8, walk out of the valley alone on day 38 of entry 495's year ('real' arm)? The same world again, with the diary of Tomi and the mother, Ekate.
const G = process.env.GEN || require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world'), diary = require(G + '/tools/diary');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); globalThis.__PK = []; E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'hunt-record': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const by = (n) => E.state().ag.find((a) => a.sp === 0 && a.name === n), T = by('Tomi'), M = by('Ekate'), D = diary(E, [T, M]); E.startLog();
const km = (a, b) => +(Math.hypot(a.x - b.x, a.y - b.y) / 4).toFixed(1);
let tEnd = 0; globalThis.__LED = {};
const apes = E.state().ag.filter((a) => a.sp === 0), P = new Map(apes.map((a) => [a, { km: 0, awake: 0, eat: 0 }])); for (const a of apes) { a._kc = {}; a._ot = {}; }
// how much stands within r km of a place, and how far the nearest good crop (0.3 of a full one) is
const near = (m, x, y, r) => { let t = 0; const R4 = r * 4; for (let j = -R4; j <= R4; j++) for (let i = -R4; i <= R4; i++) { const X2 = x + i, Y2 = y + j; if (X2 >= 0 && X2 < 100 && Y2 >= 0 && Y2 < 120 && i * i + j * j <= R4 * R4) t += m[Y2 * 100 + X2]; } return +t.toFixed(1); };
const crop = (m, x, y, v) => { let b = 99; for (let j = 0; j < 120; j++) for (let i = 0; i < 100; i++) if (m[j * 100 + i] >= v) b = Math.min(b, Math.hypot(i - x, j - y) / 4); return +b.toFixed(1); };
function food(s) {
  const S = E.state(), live = apes.filter((a) => !a.dead && !a.gone); let f = 0, r = 0; for (let i = 0; i < 12000; i++) { f += S.fruit[i]; r += S.ROOT[i]; }
  console.log('FOOD day', (s + 1) / 96, '| whole window: fruit', f.toFixed(0), 'roots', r.toFixed(0));
  for (const a of live) { if (a.age < 5 * E.TY) continue; const q = P.get(a); console.log('  ' + a.name.padEnd(8), (a.age / E.TY).toFixed(0).padStart(2), a.sex ? 'F' : 'M', a.preg ? 'expecting' : a.milk && a.milk.left > 0 && a.kid && !a.kid.gone ? 'nursing' : '', 'at', a.x + ',' + a.y, 'food', a.e.toFixed(0), '| a day: eaten', Object.entries(a._kc).map(([k, v]) => k + ' ' + (v / 5).toFixed(1)).join(' ') || 'nothing', '| km', (q.km / 5).toFixed(1), 'awake h', (q.awake / 20).toFixed(0), 'eating h', (q.eat / 20).toFixed(1), '| fruit within 1, 3, 6 km', near(S.fruit, a.x, a.y, 1), near(S.fruit, a.x, a.y, 3), near(S.fruit, a.x, a.y, 6), 'good crop', crop(S.fruit, a.x, a.y, 0.3), 'km | roots 1, 3', near(S.ROOT, a.x, a.y, 1), near(S.ROOT, a.x, a.y, 3)); a._kc = {}; q.km = q.awake = q.eat = 0; }
}
for (let s = 0; s < 96 * +(process.env.DAYS || 94); s++) {
  E.sim(); D.step(); if (s % 96 === 0) E.startLog();
  if (s % (s < 96 * 20 ? 48 : 12) === 0 && !T.gone) { const o = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a !== T).map((a) => [a.name, km(a, T)]).sort((p, q) => p[1] - q[1]);
    console.log('day', (s / 96).toFixed(1), 'at', T.x, T.y, '| mother', km(M, T), 'km | nearest', o[0].join(' '), '| within 1 km', o.filter((q) => q[1] <= 1).length, '| food', T.e.toFixed(0), 'water', T.w.toFixed(0), 'fear', (T.fear || 0).toFixed(1), 'missing', (T.miss || 0).toFixed(1), 'alone', (T.lo || 0).toFixed(1), 'act', T.act, T.asleep ? 'asleep' : '', T.up ? 'up' : ''); }
  if ((T.gone || T.dead) && !tEnd) { tEnd = 1; console.log('TOMI ended on day', (s / 96).toFixed(1), T.dead ? T.cause : 'walked out'); }
  for (const a of apes) { const q = P.get(a); if (a.dead || a.gone) continue; q.km += q.x === undefined ? 0 : Math.min(3, Math.hypot(a.x - q.x, a.y - q.y)) / 4; q.x = a.x; q.y = a.y; if (!a.asleep) q.awake++; if (a.act === 9) q.eat++; }
  if ((s + 1) % (96 * 5) === 0) food(s);
}
D.save(__dirname + '/diary', { seed: 11, day: E.state().tick / 96 });
