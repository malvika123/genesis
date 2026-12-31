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
test('a tool brings roots up and leaves them lying: none made, none lost, and at the pace in use', () => {
  const st0 = st(), i = E.idx(a.x, a.y), was = st0.ROOT[i], m = E.young().mouthOf(a); st0.ROOT[i] = 0.4; Q.DUG[i] = 0;
  Q.digUp(a, i, 1); assert.ok(Q.DUG[i] > 0 && Math.abs(st0.ROOT[i] + Q.DUG[i] - 0.4) < 1e-6, 'roots made or lost');
  const kcal = Q.DUG[i] * E.soc().rootVal * E.meal(a) * E.kcalOfStore(a), sub = Q.rootSub(i), net = sub.name === 'sedgeCorm' ? E.soc().sedgeRate : E.soc().rateRoot, mins = 15 + kcal / (Q.chewPace(sub) * m);
  assert.ok(Math.abs(kcal / mins / m - net) < 0.05, sub.name + ' pays ' + kcal / mins / m + ' not ' + net); st0.ROOT[i] = was; Q.DUG[i] = 0;
});
test('bare hands at the roots are paid steadily, never a day of food at once', () => {
  const E2 = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E2.setSeed(11);
  E2.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  globalThis.__LED = 1; const pays = [], L2 = E2.state().ag.filter((q) => q.sp === 0 && q.age > 15 * E2.TY), kc = (q) => ((q._kc && q._kc.root) || 0) * E2.kcalOfStore(q);
  for (let s = 0; s < 96 * 5; s++) { E2.forest().fruit.fill(0); const b = L2.map(kc); E2.sim(); L2.forEach((q, n) => { const d = kc(q) - b[n]; if (d > 0.5) pays.push(d); }); }
  globalThis.__LED = undefined; const max = Math.max(...pays); console.log('   meals of roots', pays.length, ', the largest quarter hour', Math.round(max), 'kcal');
  assert.ok(pays.length > 50); assert.ok(max < 15 * 20 * 1.4, 'a quarter hour paid ' + max); // corms 14-20 kcal a minute (Macho 2014), in the biggest mouth
});
test('digging costs what digging costs, and chewing is not charged as digging', () => { // entry 513
  const e0 = a.e = 60, kg = E.body(a).kg; Q.digPay(a, 1);
  assert.ok(Math.abs((e0 - a.e) * E.kcalOfStore(a) - 4.54 * kg * 0.25) < 1e-6);
  const E2 = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E2.setSeed(11);
  E2.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  globalThis.__EL = {}; for (let s = 0; s < 96 * 5; s++) { E2.forest().fruit.fill(0); E2.sim(); }
  const spent = -globalThis.__EL.L1326, got = globalThis.__EL.L1336; globalThis.__EL = undefined;
  console.log('   digging took', Math.round((100 * spent) / got), '% of what the roots gave');
  assert.ok(spent > 0 && spent < 0.4 * got, 'digging took ' + spent / got); // it was over half (Nioa, entry 513)
});
