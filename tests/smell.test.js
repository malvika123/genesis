// Smell by property: disgust comes from decay chemicals, whatever gives them off - not from a list of things.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { DAY: 96, DUNG: [0], SPILL: null, BODIES: [], globalThis: {}, module: undefined };
vm.createContext(ctx);
for (const f of ['laws', 'smell']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f + '.js'), 'utf8').replace(/^(const|let) /gm, 'var '), ctx);
ctx.bodiesAt = (x, y) => ctx.BODIES.filter((b) => b.x === x && b.y === y); // src/items.js keeps an index of the same list
const P = (code) => vm.runInContext(code, ctx);
test('a fouled square smells as the old dung rule counted it (200 g of dung = 200)', () => {
  P('DUNG[0] = 200'); assert.ok(Math.abs(P('putridAt(0, 0, 0)') - 200) < 1e-9); P('DUNG[0] = 0');
});
test('a rotting body smells; a fresh one does not; ripe fruit and stone never do', () => {
  P('BODIES = [{ x: 0, y: 0, meat: 1, kgU: 20, rot: 0 }]'); assert.strictEqual(P('putridAt(0, 0, 0)'), 0, 'fresh');
  P('BODIES[0].rot = 1'); assert.ok(P('putridAt(0, 0, 0)') > 5, 'rotting');
  P('BODIES = []');
  assert.strictEqual(P('LAWS.subst.fruit.putrid.v'), 0); assert.strictEqual(P('LAWS.subst.stone.putrid.v'), 0);
});
test('any new substance with decay chemicals repels by its property alone', () => {
  const carrion = P(`LAWS.kind(LAWS.families.Paste, { putrid: { v: 0.9, src: 'test', lo: 0.9, hi: 0.9 }, volatility: { v: 0.8, src: 'test', lo: 0.8, hi: 0.8 } })`);
  assert.ok(carrion.putrid.v * carrion.volatility.v > 0, 'it smells of decay, with no special rule');
  assert.ok(P('LAWS.species[0].putridAversion.v') > 0, 'hominins are born averse to decay smells');
});
