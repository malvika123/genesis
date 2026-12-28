// Trees as things (src/trees.js, docs/design/real-trees.md step 1): one source of trees for the simulation and the page.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine');
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ valley: true, openValley: true, people: 25, spinupDays: 0 });
const T = E.trees(), { tree } = E.forest();
test('a tree stands where it stood: the same place gives the same tree', () => {
  for (const [i, u, v] of [[100 * 200 + 100, 2500, 2500], [50 * 200 + 20, 520, 1260]]) assert.deepStrictEqual(T.treeAt(i, u, v), T.treeAt(i, u, v));
});
test('crowns add up to the square\'s tree cover', () => {
  let cover = 0, crowns = 0, n = 0;
  for (let y = 0; y < 240; y += 11) for (let x = 0; x < 200; x += 11) {
    const i = y * 200 + x; if (tree[i] < 0.05 || tree[i] > 0.4) continue; // where the 0.95 cap per patch does not bite
    cover += tree[i]; n++; for (const t of T.treesIn(x, y)) crowns += (Math.PI / 4) * t.crownM ** 2;
  }
  const share = crowns / (n * 62500);
  assert.ok(Math.abs(share - cover / n) < 0.15 * (cover / n), 'crown share ' + share + ' cover ' + cover / n);
});
test('sizes sit near the measured Kenyan trees (Alimo et al. 2026, Table 4)', () => {
  const H = [], C = [];
  for (let y = 0; y < 240; y += 13) for (let x = 0; x < 200; x += 13) for (const t of T.treesIn(x, y)) { H.push(t.heightM); C.push(t.crownM); }
  const m = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  assert.ok(H.length > 1000);
  assert.ok(Math.abs(m(H) - 8.8) < 0.8, 'height ' + m(H)); assert.ok(Math.abs(m(C) - 7.65) < 0.8, 'crown ' + m(C));
});
test('the limb law: thicker holds more, farther out holds less', () => {
  assert.ok(T.limbLoad(0.12, 1, 35) < 1, 'a 12 cm limb holds an ape near the trunk');
  assert.ok(T.limbLoad(0.03, 3, 35) > 1, 'a 3 cm twig 3 m out does not');
  assert.ok(T.limbLoad(0.05, 3, 45) > T.limbLoad(0.05, 1, 45));
  assert.ok(T.limbLoad(0.05, 2, 149) > T.limbLoad(0.05, 2, 45));
});
