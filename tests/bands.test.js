// --bands (entry 500): a second band on ground of its own; the first band, the animals and the land are the same as with one. --fidelity (entry 499): apes keep to ground they know.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (n, more) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, bands: n, ...more }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
const apes = (E, b) => E.state().ag.filter((a) => a.sp === 0 && (b === undefined || a.band === b)), is = (a) => [a.name, a.age, a.sex, a.x, a.y].join(' ');
test('two bands: apart, each its own families, the first unchanged', () => {
  const one = world(1), two = world(2), A = apes(two, 0), B = apes(two, 1), mid = (L) => [L.reduce((t, a) => t + a.x, 0) / L.length, L.reduce((t, a) => t + a.y, 0) / L.length], p = mid(A), q = mid(B);
  assert.deepEqual(A.map(is), apes(one).map(is)); assert.equal(B.length, 25);
  assert.deepEqual(two.state().ag.filter((a) => a.sp !== 0).map((a) => a.S.n + a.x + ',' + a.y), one.state().ag.filter((a) => a.sp !== 0).map((a) => a.S.n + a.x + ',' + a.y));
  assert.ok(Math.hypot(p[0] - q[0], p[1] - q[1]) > 34, 'camps ' + p + ' and ' + q);
  for (const a of B) { assert.ok(!two.state().water[a.y * 100 + a.x] || a.mom); if (a.mom) assert.equal(a.mom.band, 1, a.name); if (a.age > a.S.mat) assert.ok(a.mw, a.name + ' knows no water'); }
  assert.equal(new Set(apes(two).map((a) => a.id)).size, 50);
  for (let s = 0; s < 96; s++) two.sim();
  assert.ok(apes(two, 1).length >= 23);
});
test('an ape far from the ground it knows is drawn toward it; with the pull off it is not', () => {
  const heading = (k) => { const E = world(1, { fidelity: k }); let t = 0, n = 0; for (let s = 0; s < 40; s++) { E.sim(); for (const a of apes(E)) if (a.age > a.S.mat) { if (s < 1) { a.hf = { x: a.x + 30, y: a.y }; a.x0 = a.x; } } } for (const a of apes(E)) if (a.x0 !== undefined) { t += a.x - a.x0; n++; } return t / n; };
  const on = heading(3), off = heading(0); console.log('moved toward home, squares: with', on.toFixed(1), 'without', off.toFixed(1)); assert.ok(on > off + 2);
});
