// --need-company and --far-call (entry 521). Off: loneliness takes a week, and nobody calls to find the others. On: it grows over waking hours, not in sleep; an ape out of
// touch may call and ask, one that hears may answer, and the voice draws it. Apes are set down by hand; what each does then is its own choice.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(flags, steps) {
  globalThis.__USED = {}; globalThis.__FC = [];
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'need-company': false, 'far-call': false, ...flags }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < steps; s++) E.sim();
  const G = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.age >= a.S.mat && !a.kid);
  return { E, p: G[0], q: G[1] };
}
// everybody but p (and q, `gap` squares to its east) is 45 squares off; both kept awake, fed and watered
function set(E, p, q, gap) {
  for (const o of E.state().ag) if (o !== p && o !== q && o.sp === 0) { o.x = o._px = 75; o.y = o._py = 100; }
  p.x = 30; p.y = 40; if (q) { q.x = 30 + gap; q.y = 40; }
  for (const o of [p, q]) if (o) { o.asleep = false; o.sl = 0; o.e = o.w = 90; o.up = false; o.fear = 0; }
}
test('--need-company: alone and awake, an ape is as lonely as it can be after about 27 hours; asleep it does not change; off, it takes a week', () => {
  for (const on of [true, false]) {
    const { E, p } = world({ 'need-company': on }, 100), d = [];
    for (let k = 0; k < 6; k++) { set(E, p, null); p.lo = 0.2; p.bond = 1; E.sim(); d.push(p.lo - 0.2); }
    const hoursToFull = 0.25 / (d.reduce((t, v) => t + v, 0) / d.length);
    if (on) assert.ok(hoursToFull > 26 && hoursToFull < 28, 'hours to the full: ' + hoursToFull); else assert.ok(hoursToFull > 160, 'off: ' + hoursToFull);
    for (const o of E.state().ag) if (o.sp === 0 && o !== p) { o.x = o._px = 75; o.y = o._py = 100; }
    p.asleep = true; p.sl = 0.9; p.sleptAt = E.state().tick; p.lo = 0.2; E.sim();
    assert.equal(p.lo > 0.2001, !on, 'asleep, on ' + on + ': ' + p.lo);
  }
});
test('--far-call: one out of touch calls to ask; with one of its kind beside it, or with the switch off, it does not', () => {
  const asks = (on, company) => {
    const { E, p, q } = world({ 'far-call': on }, 100); globalThis.__FC = [];
    for (let k = 0; k < 40; k++) { set(E, p, company ? q : null, 0); E.sim(); }
    return globalThis.__FC.filter((c) => c.a === p).length;
  };
  const alone = asks(true, false); assert.ok(alone >= 3, 'alone: ' + alone); assert.equal(asks(true, true), 0); assert.equal(asks(false, false), 0);
});
test('one that hears the asking may answer, and the one that asked knows which side the voice came from, and about how far off it was', () => {
  const { E, p, q } = world({ 'far-call': true }, 96 + 30); // half past seven in the evening: too dark to see a kilometre, and sound carries
  let right = 0, n = 0, far = 0;
  for (let k = 0; k < 64; k++) {
    const side = (k >> 3) % 2 ? 1 : -1;
    set(E, p, q, 4 * side); E.sim();
    if (k % 8 === 0) { p.vcT = p.askT = undefined; continue; } // it was set down elsewhere, and a call from the old side was still in the air
    if (p.vcT !== undefined) { n++; far += Math.hypot(p.vcX - 30, p.vcY - 40); if ((p.vcX - 30) * side > 0) right++; }
  }
  assert.ok(globalThis.__USED['farCall:answers'] > 0, 'answers'); assert.ok(n > 5 && right === n, 'which side: ' + right + ' of ' + n);
  assert.ok(far / n > 2 && far / n < 8, 'the other is 4 squares off; it took it to be ' + (far / n).toFixed(1));
});
test('the voice draws the one that asked: by day it walks toward it more than away; one content and in no need is not drawn', () => {
  const walk = (on, asked) => {
    const { E, p } = world({ 'far-call': on }, 96 * 2 - 8); let to = 0, away = 0;
    for (let k = 0; k < 80; k++) {
      const side = k % 2 ? 1 : -1; // now east, now west, so that whatever else lies on one side cancels out
      set(E, p, null); p.lo = 0; p.askedT = undefined; p.vcX = 30 + 4 * side; p.vcY = 40; p.vcT = E.state().tick; p.askT = asked ? E.state().tick : undefined; E.sim();
      if ((p.x - 30) * side > 0) to++; else if ((p.x - 30) * side < 0) away++;
    }
    return { to, away };
  };
  const A = walk(true, true), B = walk(true, false), C = walk(false, true), say = 'asked ' + A.to + ' to, ' + A.away + ' away; not asked ' + B.to + ', ' + B.away + '; off ' + C.to + ', ' + C.away;
  if (process.env.SAY) console.log(say);
  assert.ok(A.to >= 2 * A.away + 5, say); assert.ok(Math.abs(C.to - C.away) < (A.to - A.away) / 2, say); assert.ok(A.to - A.away > B.to - B.away, say);
});
test('the place a voice came from, and a call still in the air, move with the land when the view shifts', () => {
  const { E, p } = world({ 'far-call': true }, 100);
  p.vcX = 40; p.vcY = 50; p.vcT = E.state().tick;
  const y0 = p.y, x0 = p.x; assert.ok(E.shiftWindow(3, 2), 'the window moved');
  assert.deepEqual([p.vcX, p.vcY, p.x, p.y], [37, 48, x0 - 3, y0 - 2]);
});
