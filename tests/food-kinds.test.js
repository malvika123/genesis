// entry 510: roots of four kinds, each food weighing in the stomach by its own measured value, and bare-handed digging as work, not a roll of the dice
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); E.sim();
const L = E.laws(), Q = E.eating(), st = () => E.state(), a = st().ag.find((q) => q.sp === 0 && q.age > 15 * E.TY);
test('the four kinds grow here by the shares in the laws, corms with the sedges', () => {
  const n = {}; let t = 0; for (let i = 0; i < st().ROOT.length; i++) if (st().ROOT[i] > 0) { const k = Q.rootSub(i).name; n[k] = (n[k] || 0) + 1; if (k !== 'sedgeCorm') t++; }
  console.log('   root squares by kind', JSON.stringify(n));
  for (const k of ['ekwa', 'makaritako', 'panjuko']) assert.ok(Math.abs(n[k] / t - L.subst[k].share.v) < 0.06, k + ' ' + n[k] / t); assert.ok(n.sedgeCorm > 0);
});
test('a stringy root fills the stomach more than a corm for the same food, and each fruit by its own weight', () => {
  const room = (kind, name, cls) => { a.pick = { kind, sub: L.subst[name] }; const v = Q.foodKcalPerG(Q.foodName(a, cls)); a.pick = null; return v; };
  assert.strictEqual(room('root', 'ekwa', 'root'), 0.33); assert.ok(room('root', 'sedgeCorm', 'root') > 4 * 0.33); assert.strictEqual(room('fallen', 'marula', 'fruit'), 0.39);
  for (const k of [...L.fruitKinds, ...L.rootKinds]) assert.strictEqual(room(L.rootKinds.includes(k) ? 'root' : 'fruit', k, L.rootKinds.includes(k) ? 'root' : 'fruit'), L.subst[k].kcalPerG.v, k + ' has a food value nobody reads');
});
test('a long dig is judged once the root is up: luck and order do not sway it', () => {
  const pick = { kind: 'root', sub: L.subst.ekwa }, pace = 12.2 * 15 / E.kcalOfStore(a); a.gk = 0; a.gkE = 0; a.digN = 0; a.like = { ekwa: 0.5 };
  for (let r = 0; r < 20; r++) for (let n = 1; n <= 7; n++) { Q.likeLearn(a, pick, n === 7 ? 7 * 0.5 * pace : 0); if (n < 7) assert.ok(a.like.ekwa > 0.4 && a.like.ekwa < 0.65); }
  for (let n = 0; n < 200; n++) Q.likeLearn(a, pick, 0); assert.ok(a.like.ekwa < 0.05, 'digging for nothing is learned to be worth nothing');
});
test('bare hands reach a root by digging down to it', () => {
  const E2 = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E2.setSeed(11);
  E2.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  globalThis.__LED = 1; let deep = 0; for (let s = 0; s < 96 * 6; s++) { for (const q of E2.state().ag) if (q.sp === 0) { const i = E2.idx(q.x, q.y); E2.forest().fruit[i] = 0; } E2.sim(); for (const q of E2.state().ag) if (q.sp === 0 && q.digN > 1) deep = Math.max(deep, q.digN); }
  globalThis.__LED = undefined; assert.ok(E2.state().ag.some((q) => q.sp === 0 && q._kc && q._kc.root > 0), 'nobody got a root'); console.log('   longest dig so far', deep, 'quarter hours'); assert.ok(deep >= 2 && deep <= 16);
});
