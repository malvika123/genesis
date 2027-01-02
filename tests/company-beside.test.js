// BUG FIXED, 1 Jan 2027 (entry 521): the eye's list of squares starts at the next one, so one of its own kind in an animal's OWN 250 m square was
// not company at all. Two apes side by side each grew lonelier, a mother felt the nearness of her child only when it was 250 m off, and a sleepy
// ape was drawn away from those beside it. This sets animals side by side by hand, with everybody else far away, and reads what they feel.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const MATE = (a) => a.S.mat;
function world() {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 100; s++) E.sim(); // one in the afternoon of the second day
  return E;
}
// hold p, and q `gap` squares from it, with all others 45 squares off, for some steps by day; what changed in p
function hold(E, p, q, gap, steps, before) {
  const cx = 30, cy = 40, out = { lo: [], sees: 0, beside: 0, family: 0 };
  for (let k = 0; k < steps; k++) {
    for (const o of E.state().ag) if (o !== p && o !== q && o.sp === p.sp) { o.x = o._px = 75; o.y = o._py = 100; }
    p.x = cx; p.y = cy; if (q) { q.x = cx + gap; q.y = cy; }
    for (const o of [p, q]) if (o) { o.asleep = false; o.sl = 0; o.e = o.w = 90; o.up = false; }
    if (before) before(p);
    const was = p.lo; E.sim(); out.lo.push(p.lo - was);
    if (p.besideOwn) out.beside++; if (p.besideFam) out.family++;
  }
  return out;
}
test('one of its own kind beside it is company: loneliness falls, as it does with one 250 m off, and rises when truly alone', () => {
  const E = world(), G = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.age >= MATE(a) && !a.kid), [p, q] = G, lone = (a) => { a.lo = 0.5; a.bond = 1; };
  const near = hold(E, p, q, 0, 6, lone), next = hold(E, p, q, 1, 6, lone), alone = hold(E, p, null, 0, 6, lone);
  assert.ok(near.lo.every((d) => d < 0), 'beside: ' + near.lo); assert.ok(next.lo.every((d) => d < 0), 'one square off: ' + next.lo);
  assert.ok(alone.lo.every((d) => d > 0), 'alone: ' + alone.lo); assert.equal(near.beside, 6); assert.equal(alone.beside, 0);
});
test('an infant is family but not company: its mother feels it near in her own square, and is still lonely with nobody else', () => {
  const E = world(), m = E.state().ag.find((a) => a.sp === 0 && !a.dead && a.sex && a.kid && !a.kid.dead && a.kid.age < a.S.mat * a.S.wn); assert.ok(m, 'a mother with an infant');
  const r = hold(E, m, m.kid, 0, 6, (a) => { a.lo = 0.5; a.bond = 1; });
  assert.equal(r.family, 6); assert.equal(r.beside, 0); assert.ok(r.lo.every((d) => d > 0), 'loneliness: ' + r.lo);
});
test('the other animals too: a monkey beside one of its own kind is not alone', () => {
  const E = world(), M = E.state().ag.filter((a) => a.sp === 1 && !a.dead && a.S.family === 'Primate' && a.age >= MATE(a)), p = M[0], q = M.find((o) => o !== p && o.k === p.k);
  assert.ok(p && q, 'two monkeys of a kind: ' + M.length);
  const r = hold(E, p, q, 0, 6, (a) => { a.lo = 0.5; a.bond = 1; });
  assert.ok(r.lo.every((d) => d < 0), 'beside: ' + r.lo);
});
// Those born here see with raw eyes: nothing labelled reached the feeling, so the wish for company (a.bond, which starts at 0) could never begin.
test('one born here, with raw eyes, comes to want company, feels it near, and feels its mother near', () => {
  const E = world(), G = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.age >= MATE(a) && !a.kid), [p, q] = G;
  p.raw = 1; p.bond = 0; hold(E, p, q, 0, 8);
  assert.ok(p.bond > 0.02, 'the wish for company begins: ' + p.bond);
  for (const gap of [0, 1, 2]) { const r = hold(E, p, q, gap, 5, (a) => { a.lo = 0.5; a.bond = 1; }); assert.ok(r.lo.every((d) => d < 0), gap + ' squares off: ' + r.lo); }
  const far = hold(E, p, q, 9, 5, (a) => { a.lo = 0.5; a.bond = 1; }); assert.ok(far.lo.every((d) => d > 0), 'nine squares off it is alone: ' + far.lo);
  assert.ok(p.xi.slice(0, 128).every((v) => v === 0), 'and no label reaches its brain');
});
