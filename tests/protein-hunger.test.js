// entry 511: a body short of protein feels it, and turns to the foods that give it protein
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const make = (o) => { const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, ...o }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); return E; };
const E = make({}); E.sim(); const Q = E.eating(), S = E.laws().subst, a = E.state().ag.find((q) => q.sp === 0 && q.age > 15 * E.TY);
const fed = (share) => { a.ledDays = 9; a.protKg = (share * Q.proteinAim(a)) / E.body(a).kg; };
test('the aim is a chimpanzee share for its size', () => { const g = Q.proteinAim(a); assert.ok(g > 40 && g < 75, g + ' g a day'); });
test('a full body feels no lack; a short one does; a stranger to the ledger does not', () => { fed(1.2); assert.strictEqual(Q.proteinLack(a), 0); fed(0.3); assert.ok(Math.abs(Q.proteinLack(a) - 0.7) < 1e-9); a.ledDays = 1; assert.strictEqual(Q.proteinLack(a), 0); });
test('short of protein, leaves come before figs; with enough, figs come first', () => {
  a.like = { fig: 1, leaf: 0.64 }; const pick = () => Q.worthOf(a, 'leaf', S.leaf) > Q.worthOf(a, 'fruit', S.fig); fed(1.1); assert.strictEqual(pick(), false); fed(0.2); assert.strictEqual(pick(), true);
});
test('a food it has never been fed by is not wanted for its protein: nothing is told to it', () => { fed(0.1); a.like = {}; const w0 = Q.worthOf(a, 'insect', S.insect); fed(1.1); const w1 = Q.worthOf(a, 'insect', S.insect); assert.ok(w0 - w1 <= E.laws().liking.taste.v * S.insect.umami.v + 1e-9); });
// Both without --empty-belly: since entry 512 apes that feel an empty stomach eat enough to get their protein anyway (51 g a day feeling the lack, 54 not feeling it), so here the sense is looked at alone
test('over twelve days the band finds more protein than one that cannot feel the lack', () => {
  const run = (o) => { const W = make(o); for (let s = 0; s < 96 * 12; s++) W.sim(); const L = W.state().ag.filter((q) => q.sp === 0 && !q.dead && q.age > 15 * W.TY); return L.reduce((t, q) => t + (q.ledProt / q.ledDays) * W.body(q).kg, 0) / L.length; };
  const on = run({ 'empty-belly': false }), off = run({ 'empty-belly': false, 'protein-hunger': false }); console.log('   grams a day: feeling it', Math.round(on), ', not feeling it', Math.round(off)); assert.ok(on > off * 1.1);
});
