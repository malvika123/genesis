// --sight-frightens (entry 475): fear rises to how strongly a hunter is seen, never falls by it; asleep, nothing in view, or off: no change.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const make = (on) => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'sight-frightens': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const see = (p, fear, more = {}) => { const xi = new Float32Array(400); xi[2 * E.NCH + 5] = p; const a = { sp: 0, xi, fear, age: 1, S: { mat: 0 }, ...more }; E.sightFright(a); return a.fear; };
  return see;
};
test('on: more fear the more strongly it is seen; already more afraid, it stays so; asleep or nothing seen, no change', () => {
  const see = make(true);
  assert.ok(Math.abs(see(0.8, 0.1) - 0.8) < 1e-6 && Math.abs(see(0.3, 0.1) - 0.3) < 1e-6);
  assert.equal(see(0.3, 0.9), 0.9);
  assert.equal(see(0.05, 0.02), 0.02);
  assert.equal(see(0.8, 0.1, { asleep: true }), 0.1);
  assert.equal(see(0.8, 0.1, { sp: 1 }), 0.1);
});
test('--looks-to-mother: beside its awake mother a young one takes her fear; alone, with her asleep or far off, or grown, its own', () => {
  const see = make(true), S = { mat: 100 }, sees = new Float32Array(400).fill(0.5), blind = new Float32Array(400), mom = (o) => ({ x: 5, y: 5, fear: 0.05, xi: sees, ...o }), kid = { age: 10, S, x: 5, y: 5 };
  const near = (v, w) => assert.ok(Math.abs(v - w) < 1e-6, v + ' not ' + w);
  near(see(0.8, 0, { ...kid, mom: mom({}) }), 0.05);
  near(see(0.3, 0, { ...kid, mom: mom({ fear: 0.9 }) }), 0.9);
  // she has not noticed the hunter: that is not calm about it, and the child's own alarm stands (before 1 Jan 2027 it felt nothing; found on Tomi, 8 years, seed 11)
  near(see(0.8, 0, { ...kid, mom: mom({ xi: blind }) }), 0.8);
  near(see(0.8, 0, { ...kid }), 0.8);
  near(see(0.8, 0, { ...kid, mom: mom({ asleep: true }) }), 0.8);
  near(see(0.8, 0, { ...kid, mom: mom({ x: 20 }) }), 0.8);
  near(see(0.8, 0, { ...kid, age: 200, mom: mom({}) }), 0.8);
});
test('off: no change', () => assert.equal(make(false)(0.8, 0.1), 0.1));
