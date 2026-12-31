// entry 509: each ape picks among the foods where it stands, by its own tongue and by what each food has given it
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (o) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, ...o }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
const E = world({}), Q = E.eating(), S = E.laws().subst, A = E.state().ag.filter((a) => a.sp === 0 && a.age > 15 * E.TY);
test('founders know their foods; a newborn knows none', () => {
  assert.ok(A.every((a) => a.like.fig === 1 && a.like.root > 0.3 && a.like.root < 0.7));
  assert.ok(E.state().ag.filter((a) => a.sp === 0 && a.age < 0.5 * E.TY).every((a) => !a.like));
});
test('apes are born with different tongues', () => { const t = A.map((a) => a.g.ts), b = A.map((a) => a.g.tb); assert.ok(Math.max(...t) - Math.min(...t) > 0.3 && Math.max(...b) - Math.min(...b) > 0.3); });
test('a food that pays is liked more, one that gives nothing is liked less, and the choice follows', () => {
  E.sim(); // the trees get their kinds in the world's first step
  const a = A[0], i = E.idx(a.x, a.y), F = E.forest(), st = E.state(); a.gk = 0; a.gkE = 0; F.fruit[i] = 0.5; st.ROOT[i] = 0.5;
  assert.strictEqual(Q.bestFood(a, i, false).kind, 'fruit');
  const fr = Q.foodsHere(a, i, false).find((k) => k[0] === 'fruit'), rt = Q.foodsHere(a, i, false).find((k) => k[0] === 'root'), pace = 12.2 * 15 / E.kcalOfStore(a);
  a.digN = 0; for (let n = 0; n < 25; n++) { Q.likeLearn(a, { kind: 'fruit', sub: fr[1] }, 0); Q.likeLearn(a, { kind: 'root', sub: rt[1] }, pace); }
  assert.strictEqual(Q.bestFood(a, i, false).kind, 'root');
});
test('poison berries are not taken before fruit, but they are not refused by name', () => {
  const a = A[1], i = E.idx(a.x, a.y), F = E.forest(), st = E.state(); F.fruit[i] = 0.5; st.poison[i] = 1; st.food[i] = 0.5;
  assert.strictEqual(Q.bestFood(a, i, false).kind, 'fruit'); assert.ok(Q.foodsHere(a, i, false).some((k) => k[0] === 'berry'));
});
test('termites do get eaten now, and by some apes', () => {
  const E2 = world({}); globalThis.__LED = 1; for (let s = 0; s < 96 * 6; s++) { for (const a of E2.state().ag) if (a.sp === 0) { const i = E2.idx(a.x, a.y); E2.state().TERM[i] = 0.5; if (a.like) a.like.insect = Math.max(a.like.insect || 0, 1.2); } E2.sim(); }
  globalThis.__LED = undefined; assert.ok(E2.state().ag.some((a) => a.sp === 0 && a._kc && a._kc.insect > 0));
});
