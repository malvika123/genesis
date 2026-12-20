// Real people do not see labels (entry 312; the owner, 20 Dec 2026). The founders keep the labelled view - they stand for hominins raised
// by ape parents, whose childhood we do not simulate, so that knowledge is one they would really have had. Everyone BORN in this world gets
// only light and colour, plus what is within reach by touch, taste and smell. The labels become a scaffold that is taken away, and whether
// knowledge survives the handover is then something to measure.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
function world(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'band-infants': true, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(9); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  for (let t = 0; t < days * 96; t++) E.sim();
  return E;
}
test('with the switch off nobody is born blind to labels', () => {
  for (const a of world({}, 20).state().ag) assert.ok(!a.raw, 'someone has raw eyes with the switch off');
});
test('founders keep the labelled view and those born here do not', () => {
  const E = world({ 'learned-eyes': true }, 120), ag = E.state().ag.filter((a) => a.sp === 0);
  const founders = ag.filter((a) => a.found), born = ag.filter((a) => !a.found);
  assert.ok(founders.length > 0, 'no founders left to check');
  for (const a of founders) assert.ok(!a.raw, 'a founder lost its labelled view');
  for (const a of born) assert.ok(a.raw, 'someone born in this world was handed labels');
  // the point of the test is the handover, so say plainly whether anyone was born at all
  if (!born.length) console.log('(note: nobody was born in 120 days in this world, so only the founders were checked)');
});
test('a child born without labels can still eat and drink what is right under it', () => {
  // what is within reach must still reach the brain, or it would starve for want of a label, which is not what the change is about
  const E = world({ 'learned-eyes': true }, 30), ag = E.state().ag.filter((a) => a.sp === 0 && a.raw);
  for (const a of ag) { assert.ok(Number.isFinite(a.e) && a.e >= 0, 'a child has a broken energy store'); }
});

// The dream (entry 312, the owner's design): one continuous world. Founders keep labels and are never removed; everyone born here is raw.
test('after the dream the founders still alive keep labels, and everyone born here has raw senses', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'band-infants': true, 'dream-years': 2 }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(9); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  const ag = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
  for (const a of ag) assert.ok(a.found ? !a.raw : a.raw, (a.found ? 'a founder lost labels' : 'someone born here has labels'));
  for (const a of ag) assert.ok(!a.gone, 'someone was made to vanish');
});
