// --clear-line (entry 524): plants stand in the way of every line of sight, for every eye. Where another animal is, is known only if it is seen, heard, was just beside it, or is remembered.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(on) {
  globalThis.__USED = {}; globalThis.__PK = [];
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'hom-avoid': false, 'clear-line': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 2; s++) E.sim();
  return E;
}
// flat dry land, nine squares across, all of it under the same cover
function plain(E, cover) {
  const Q = E.sight(), st = E.state(), alt = E.alt(), W = 100;
  Q.tree.fill(cover); if (Q.stick) Q.stick.fill(0);
  for (let y = 20; y < 100; y++) for (let x = 20; x < 80; x++) {
    let ok = true;
    for (let dy = -4; dy <= 4 && ok; dy++) for (let dx = -4; dx <= 4 && ok; dx++) { const i = (y + dy) * W + x + dx; ok = !st.water[i] && !st.rock[i] && !st.cave[i] && Math.abs(alt[i] - alt[y * W + x]) < 0.02; }
    if (ok) return { Q, x, y };
  }
  assert.fail('no flat land found');
}
// move an animal, and let the world's index of who stands where know of it (the eye goes by that index)
function put(E, a, x, y) {
  const G = E.grid(), from = a.y * 100 + a.x, to = y * 100 + x;
  if (G[from]) G[from] = G[from].filter((o) => o !== a);
  a.x = x; a.y = y; (G[to] || (G[to] = [])).push(a);
}
const offset = (Q, dx, dy) => Q.OFF.findIndex((o) => o[0] === dx && o[1] === dy);
const noon = (E) => { const t = E.state().tick; E.setTick(t - (t % 96) + 4); }; // 13:00 by the valley's clock
const look = (E, a) => E.sense(a, new Float32Array(a.xi.length), false);
// two grown apes, awake and on the move, nobody else about
function pair(E) { const A = E.state().ag.filter((a) => a.sp === 0 && a.age > a.S.mat && !a.kid).slice(0, 2); for (const a of A) { a.asleep = false; a.up = false; a.act = 0; a.raw = 0; } return A; }

test('the chance of a clear line falls exponentially with distance, faster under more cover; open ground hides nobody', () => {
  const E = world(true), { Q, x, y } = plain(E, 0.35), p = (d) => Q.clearChance(x, y, offset(Q, d, 0));
  assert.ok(Math.abs(p(1) - Math.exp(-2.5)) < 1e-3 && Math.abs(p(2) - Math.exp(-5)) < 1e-3, p(1) + ' ' + p(2)); // a mean clear distance of 100 m, over 250 and 500 m
  const here = Q.clearHere(y * 100 + x); assert.ok(here > 0.25 && here < 0.5, 'in its own square ' + here);
  plain(E, 0.05); assert.ok(p(1) > 0.7 && p(1) < 0.78 && p(4) > 0.25 && p(4) < 0.35, 'thin cover ' + p(1) + ' ' + p(4));
  plain(E, 0.8); assert.ok(p(1) < 1e-3 && Q.clearHere(y * 100 + x) < 0.1, 'forest ' + p(1));
  plain(E, 0); assert.ok(p(4) === 1 && Math.abs(Q.clearHere(y * 100 + x) - 1) < 0.01, 'bare ground');
});

test('a line is clear both ways or neither, stays as it is while nobody stirs, and 250 m off through a third of cover most looks find nobody', () => {
  const E = world(true), { Q, x, y } = plain(E, 0.35), [A, B] = pair(E); noon(E);
  const t0 = E.state().tick; let seen = 0, n = 600;
  const glance = (t) => { E.setTick(t0 + t * 96); // the same hour, day after day
    A.ntc = B.ntc = undefined; put(E, A, x, y); put(E, B, x + 1, y); look(E, A); look(E, B); return [Q.noticed(A, B), Q.noticed(B, A)]; };
  const ids = [A.id, B.id];
  for (let k = 0; k < n; k++) { A.id = ids[0] + 1000 * k; const [ab, ba] = glance(k); assert.equal(ab, ba, 'one sees and the other does not'); if (ab) seen++; }
  A.id = ids[0];
  // one stands and the other walks: still one line for both, whichever looks first
  A.act = E.A_STAY; A.stT = t0 - 5; for (let k = 0; k < 40; k++) { const [ab, ba] = glance(n + k); assert.equal(ab, ba, 'one stands, one walks: one sees and the other does not'); }
  assert.ok(seen / n > 0.05 && seen / n < 0.12, 'seen in ' + seen + ' of ' + n); // exp(-2.5) is 0.082
  A.act = B.act = E.A_STAY; A.stT = B.stT = t0; const first = glance(n + 50)[0]; for (let k = 1; k < 40; k++) assert.equal(glance(n + 50 + k)[0], first, 'the plants between two that stand still do not change');
  const F = world(false), o = plain(F, 0.35), [C, D] = pair(F); noon(F); put(F, C, o.x, o.y); put(F, D, o.x + 1, o.y); const xi = new Float32Array(C.xi.length); F.sense(C, xi, false);
  let own = 0; for (let s = 0; s < 8; s++) own = Math.max(own, xi[s * F.NCH + 4]); assert.ok(own > 0, 'with the switch off it sees through, as before');
});

test('one that walks off is seen to go; two squares on it is lost; what is left is the place, until that is found empty', () => {
  const E = world(true), { Q, x, y } = plain(E, 0.9), [A, B] = pair(E); noon(E);
  const t0 = E.state().tick, at = (t, bx) => { E.setTick(t0 + t); put(E, A, x, y); put(E, B, bx, y); look(E, A); return Q.noticed(A, B); };
  B.mom = A; // kin: the place is kept
  assert.ok(at(0, x), 'beside it'); assert.ok(at(1, x + 1), 'seen to go'); assert.ok(at(2, x + 2), 'and a little farther'); assert.ok(!at(3, x + 3), 'then the forest closes'); assert.ok(!at(4, x + 1), 'come nearer unseen, it is not known');
  const p = Q.lastKnown(A, B); assert.ok(p && p.x === x + 2 && p.y === y, 'she goes by the place she last saw it at, not by where it is: ' + (p && [p.x - x, p.y - y]));
  A.x = x + 2; assert.equal(Q.lastKnown(A, B), null, 'nobody there: she knows no place any more');
  A.asleep = true; assert.ok(!at(5, x + 1), 'asleep it sees nobody next door'); A.asleep = false;
});

test('a child goes by what it sees now, not by where its mother\'s voice came from a moment ago; out of sight, it goes by the voice', () => {
  const E = world(true), { Q, x, y } = plain(E, 0), [A, M] = pair(E); noon(E); A.mom = M;
  const t0 = E.state().tick, run = (cover, step) => { // she calls from three squares off, and by the next step she stands beside the next square
    Q.tree.fill(cover); E.setTick(t0 + step * 96); put(E, A, x, y); put(E, M, x + 3, y); A.ntc = A.knw = undefined; M.raw = 0;
    E.call(M, 1); E.passCalls(); put(E, M, x, y + 1); if (cover) put(E, M, x + 4, y); look(E, A); return { seen: Q.noticed(A, M), at: A.knw && A.knw.get(M.id) };
  };
  const clear = run(0, 0); assert.ok(clear.seen && clear.at.x === x && clear.at.y === y + 1, 'seen now: ' + JSON.stringify([clear.seen, clear.at && [clear.at.x - x, clear.at.y - y]]));
  const bush = run(0.9, 1); assert.ok(!bush.seen && bush.at && bush.at.x > x + 0.5 && Math.abs(bush.at.y - y) < 1, 'only heard: ' + JSON.stringify([bush.seen, bush.at && [bush.at.x - x, bush.at.y - y]]));
});

test('a hunter strikes only at what it has noticed', () => {
  const run = (on) => {
    const E = world(on), { Q, x, y } = plain(E, 0.6), [T] = pair(E), st = E.state(), L = st.ag.find((a) => a.sp === 2 && a.S.n === 'Leopard' && a.age >= a.S.mat);
    for (const o of st.ag) if (o !== L && o !== T && (o.sp === 2 || Math.abs(o.x - x) + Math.abs(o.y - y) < 8)) o.gone = o.dead = true;
    const lure = E.IB + 13, w = L.lw[lure]; let struck = 0, blind = 0;
    for (let s = 0; s < 90 && !T.dead; s++) {
      noon(E); E.setTick(E.state().tick + 8 + (s % 8));
      T.x = x; T.y = y; T.up = false; T.asleep = true; T.sl = 0.8; T.hp = 100; T.e = T.w = 90; T.sawH = undefined;
      L.x = x + 1; L.y = y; L.asleep = false; L.sl = 0; L.e = 30; L.w = 90; L.gut = 0; L.hp = 100; L.fear = L.threat = L.kcd = L.homCd = 0; L.spotT = undefined; L.lw[lure] = w + 60; L.ntc = undefined; L.act = 0;
      const was = globalThis.__PK.length; E.sim();
      if (globalThis.__PK.slice(was).some((k) => k.name === T.name)) { struck++; if (on && !(L.ntc && L.ntc.has(T.id))) blind++; }
    }
    return { struck, blind, used: !!globalThis.__USED['clearLine:unnoticed'] };
  };
  const on = run(true), off = run(false);
  if (process.env.SAY) console.log('on', JSON.stringify(on), 'off', JSON.stringify(off));
  assert.equal(on.blind, 0, JSON.stringify(on)); assert.ok(on.used, 'it lets one pass that it has not noticed'); assert.ok(off.struck > on.struck, JSON.stringify({ on, off }));
});
