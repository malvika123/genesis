// Kinds of fruit, each with its own taste, colour, scent and season (entry 327; the owner, 21 Dec 2026: "like how mango tastes different
// from banana"). Real East African trees, not modern cultivars: no fossil list from Gona names them, but plant taxa changed little over the
// last 7 million years in Africa and reconstructing hominin plant foods from modern analogues in the same habitats is the standard method.
// The point of the tests is the SHAPE: a kind is a child of fruit that inherits everything and states only what is its own, so a kind added
// to the laws is tasted, seen and smelled with no further code anywhere.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
const ctx = { clamp: (v, a, b) => Math.max(a, Math.min(b, v)), DAY: 96 }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const L = ctx.LAWS;

test('every kind is a child of fruit and inherits what it does not restate', () => {
  assert.ok(L.fruitKinds.length >= 5, 'fewer than five kinds of fruit');
  for (const k of L.fruitKinds) {
    const f = L.subst[k];
    assert.strictEqual(f.parent, 'fruit', k + ' is not a child of fruit');
    for (const p of ['protein', 'residue', 'decayDaysAt20', 'holdN']) assert.ok(f[p], k + ' lost the inherited property ' + p);
    for (const p of ['sweet', 'bitter', 'sour', 'colour', 'aroma', 'kcalPerG', 'water', 'season']) assert.ok(f[p] && typeof f[p].v === 'number', k + ' has no ' + p);
  }
});
test('the kinds really differ, or there is nothing to learn', () => {
  const vals = (p) => L.fruitKinds.map((k) => L.subst[k][p].v);
  for (const p of ['sweet', 'kcalPerG', 'water', 'colour', 'aroma', 'season']) {
    const v = vals(p);
    assert.ok(Math.max(...v) - Math.min(...v) > 0.1 * Math.max(...v.map(Math.abs), 0.1), 'every kind has nearly the same ' + p + ': ' + v.join(', '));
  }
  // and they must not all be the pleasant sort: a bitter one and a sour one are what make knowing which is which worth something
  assert.ok(vals('bitter').some((x) => x > 0.3), 'no kind is bitter');
  assert.ok(vals('sour').some((x) => x > 0.3), 'no kind is sharp');
});
test('the kinds stand where their living ones stand, and the world keeps running', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true, 'fruit-kinds': true, 'colour-eye': true }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(7); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < 5 * 96; t++) E.sim();
  const K = E.wx().FRKIND, tree = E.forest().tree, seen = {};
  assert.ok(K, 'no fruit kinds were placed at all');
  for (let i = 0; i < K.length; i++) if (K[i] !== 255) seen[K[i]] = (seen[K[i]] || 0) + 1;
  assert.ok(Object.keys(seen).length >= 3, 'only ' + Object.keys(seen).length + ' kind(s) of tree in the whole valley');
  console.log('   trees by kind: ' + Object.entries(seen).map(([k, n]) => L.fruitKinds[k] + ' ' + n).join(', '));
});

// Smell memory (entry 328; the owner: "when we smell something all the memories flood in") and medicine (entry 329). A scent on the wind
// brings back only what that kind did for this hominin before - nothing is told to it. The bitter pith clears worms, and nothing tells them
// to chew it either: it is bitter, so the taste law pushes them away, and the good comes a day later.
test('a scent means only what that kind did for this one before', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true,
    'fruit-kinds': true, 'smell-memory': true, 'colour-eye': true }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(7); globalThis.__USED = {}; E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < 20 * 96; t++) E.sim();
  assert.ok(globalThis.__USED.smellMemory, 'nobody ever smelled anything, so the memory can never form');
  const ag = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
  let withMem = 0;
  for (const a of ag) {
    for (const k in a.noseMem || {}) {
      assert.ok(L.fruitKinds.includes(k), 'a memory formed for something that is not a kind of fruit: ' + k);
      assert.ok(a.noseMem[k] >= -1 && a.noseMem[k] <= 1, 'a scent memory out of range');
      withMem++;
    }
  }
  console.log('   ' + withMem + ' scent memories across ' + ag.length + ' people after 20 days');
});
test('the bitter pith grows, clears worms, and nothing pushes them toward it', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true,
    medicine: true, helminths: true, laws: true, feces: 36 }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(7); globalThis.__USED = {}; E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < 20 * 96; t++) E.sim();
  const P = E.wx().PITH;
  assert.ok(P, 'the pith store does not exist');
  let grows = 0; for (let i = 0; i < P.length; i++) if (P[i] > 0.01) grows++;
  assert.ok(grows > 0, 'the bitter pith grows nowhere in the valley');
  // it must be bitter enough that the taste law pushes them off it: a medicine they are DRAWN to would be a gift.
  // Checking the NUMBER is not enough - a property nothing reads is worth nothing, which is how this very plant came to taste of
  // nothing while its bitterness sat in the laws unread. So check that someone standing on it actually tastes it.
  assert.ok(L.subst.bitterPith.bitter.v > L.subst.leaf.bitter.v, 'the pith is no more bitter than an ordinary leaf');
  assert.ok(L.subst.bitterPith.kcalPerG.v < 0.3, 'the pith feeds them, so chewing it would pay for itself and teach nothing');
  let tasted = 0, standing = 0;
  for (const a of E.state().ag) {
    if (a.sp !== 0 || a.dead) continue;
    if (!(P[E.idx(a.x, a.y)] > 0.05)) continue;
    standing++;
    if ((a._bitter || 0) > 0.1) tasted++;
  }
  assert.ok(standing === 0 || tasted > 0, 'hominins are standing on bitter pith and tasting nothing: the bitterness is a number nobody reads');
  console.log('   bitter pith grows on ' + grows + ' squares; chewed ' + (globalThis.__USED.medicine || 0) + ' times in 20 days');
});
