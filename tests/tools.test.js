// Tools by property: the tool laws give the registered chances for the four tools in the world, and any new tool follows from
// its properties alone; edges dull with use; every tool wears by its toughness.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
// The body and the honesty mark are stubbed, not loaded: this file tests the TOOL, so the striker is a stated 40 kg adult and the mark
// goes nowhere. blowForceN (entry 335) reads both — bodyKg for the swing speed, used() for the honesty mark — and they live in sim.js and
// ledger.js, which this context deliberately does not load.
const ctx = { bodyKg: () => 40, used: () => {}, SOC: { digBare: 0.15 }, HAND: ['nothing', 'a stone', 'a stick', 'a sharp stone', 'a burning stick', 'a shiny yellow stone', 'a handful of leaves', 'a handful of grass', 'a blunt flake'], clamp: (x, a, b) => Math.min(b, Math.max(a, x)), globalThis: {}, module: undefined };
vm.createContext(ctx);
for (const f of ['laws', 'tools']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f + '.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const dig = (hand) => vm.runInContext(`toolDig({ hand: ${hand} })`, ctx);
test('the tool laws reproduce the registered digging chances', () => {
  assert.ok(Math.abs(dig(0) - 0.15) < 1e-9, 'bare');
  assert.ok(Math.abs(dig(2) - 0.55) < 1e-9, 'stick');
  assert.ok(Math.abs(dig(3) - 0.4) < 1e-9, 'flake');
  assert.ok(Math.abs(dig(1) - 0.3) < 1e-9, 'stone');
  assert.ok(Math.abs(dig(6) - 0.15) < 1e-9, 'leaves dig no better than a hand');
});
test('a new tool needs only data: a bone digs by its own properties', () => {
  const p = vm.runInContext(`FORMS.push({ sub: 'wood', form: 'bone-like', kg: 0.3, len: 0.6, edge: 0 }); toolDig({ hand: FORMS.length - 1 })`, ctx);
  assert.ok(p > 0.15 && p < 0.55, 'between a bare hand and a stick: ' + p);
});
test('an edge dulls with use, and a dull flake becomes a blunt flake of the same weight', () => {
  const r = vm.runInContext(`(() => { const a = { hand: 3, edgeU: 0, wearU: 0 }; const e0 = toolEdge(a); let n = 0; while (a.hand === 3 && n < 100) { toolUse(a, true); n++; } return [e0, a.hand, n]; })()`, ctx);
  assert.strictEqual(r[0], 1);
  assert.strictEqual(r[1], 8, 'became a blunt flake');
  assert.ok(!vm.runInContext('toolHammer({ hand: 8 })', ctx), 'too light to crack hard shells');
  assert.strictEqual(r[2], vm.runInContext('LAWS.subst.stone.edgeLife.v', ctx), 'after its edge life');
});
test('every tool wears by its toughness: leaves tear in a few uses, a stick lasts far longer', () => {
  const uses = (hand) => vm.runInContext(`(() => { const a = { hand: ${hand} }; let n = 0; while (a.hand === ${hand} && n < 100000) { toolUse(a, false); n++; } return n; })()`, ctx);
  assert.ok(uses(6) <= 10 && uses(2) > 50 && uses(2) < uses(1));
});
test('only a heavy hard hammer cracks hard shells', () => {
  const h = (hand) => vm.runInContext(`toolHammer({ hand: ${hand} })`, ctx);
  assert.ok(h(1) && h(5) && !h(2) && !h(3) && !h(6));
});
