// entry 502: an ape holds many feeding places; an empty visit is remembered for days and does not rub the place out; founders know their woods, the born-here do not
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (o) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, ...o }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
const grown = (E) => E.state().ag.filter((a) => a.sp === 0 && a.age > 8 * E.TY);
test('founders know woods on their own ground, sucklings and the old way none', () => {
  const E = world({}), A = E.state().ag.filter((a) => a.sp === 0), cx = A.reduce((t, a) => t + a.x, 0) / A.length, cy = A.reduce((t, a) => t + a.y, 0) / A.length, f = E.forest();
  for (const a of grown(E)) { assert.ok(a.tr.length > 40, a.name + ' ' + a.tr.length); for (const p of a.tr) { assert.ok(Math.hypot(p.x - cx, p.y - cy) < 20); assert.ok(f.tcap[p.y * 100 + p.x] > 0.05); } }
  for (const a of A) if (a.age < a.S.mat * a.S.wn) assert.ok(!a.tr || !a.tr.length, a.name);
  assert.ok(world({ 'founders-range': false }).state().ag.every((a) => a.sp !== 0 || !a.tr || !a.tr.length));
});
test('an empty visit is remembered for days, and the place stays known', () => {
  for (const on of [true, false]) {
    const E = world({ 'ape-memory': on, 'founders-range': false }), a = grown(E)[0], S = E.state(), D = 96;
    const M = E.memory(), x = Math.round(a.x), y = Math.round(a.y), i = y * 100 + x;
    a.x = x; a.y = y; a.tr = [{ x, y, s: 0.8 }]; a.asleep = false;
    for (const L of [M.ROOT, M.fruit, M.TERM, M.FALLEN]) if (L) L[i] = 0; // nothing left here
    for (let t = 1; t <= 24; t++) { E.setTick(S.tick + t); M.traceStep(a); }
    if (on) { assert.equal(a.tr.length, 1); assert.ok(a.tr[0].s > 0.79, 'still known: ' + a.tr[0].s); assert.ok(M.nothingThere(a.tr[0]) > 0.99); }
    else assert.ok(a.tr[0].s < 0.3, 'the old way rubs it out: ' + a.tr[0].s);
  }
});
test('it can hold more than six', () => {
  const E = world({ 'founders-range': false }), a = grown(E)[0], x = a.x; a.tr = [];
  for (let k = 0; k < 20; k++) { a.x = 5 + 4 * k; E.memory().traceGain(a, 3); } a.x = x;
  assert.equal(a.tr.length, 20);
});
