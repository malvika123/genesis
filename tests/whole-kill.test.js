// Entry 528 (--whole-kill): a hunter eats the organs, skin and thin bones of a kill as well as its flesh; and a kill on a river's bank is on the bank.
const test = require('node:test'), assert = require('node:assert'), { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const world = (on = true) => {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11); globalThis.__USED = {};
  const A = { ...R.RUN_WORLD, 'no-big-attacks': true, bands: 2 }; if (!on) delete A['whole-kill'];
  E.reset({ ...X.fromArgs(A).cfg, spinupDays: 0, valley: true, openValley: true, people: 25 }); return E;
};
const E = world(), OFF = world(false), F = E.feed(), F0 = OFF.feed(), one = (W, n) => W.state().ag.find((a) => a.sp === 2 && a.S.n === n),
  prey = (x, y) => ({ sp: 1, S: { n: 'Antelope', mass: 50, size: 0.9, mat: 0 }, x, y, age: 1, drawKg: 38, eaten: 0, name: '' });
let dry = 0; while (F.waterAt(dry)) dry++;

test('a leopard eats four fifths of a small body and less of a big one, as the big African hunters do; a hyena, which cracks bone, as much of any', () => {
  const cat = one(E, 'Leopard'), hy = one(E, 'Hyena');
  for (const [kg, want] of [[30, 0.8], [100, 0.75], [200, 0.7], [375, 0.65], [750, 0.6], [1500, 0.55]]) assert.ok(Math.abs(F.eatShare(cat, kg) - want) < 0.025, kg + ' kg: ' + F.eatShare(cat, kg).toFixed(3) + ', in the field ' + want);
  assert.ok(Math.abs(F.eatShare(hy, 30) - F.eatShare(hy, 1500)) < 1e-9 && F.eatShare(hy, 1500) > F.eatShare(cat, 1500) + 0.2);
  for (const kg of [30, 1500]) assert.strictEqual(F0.eatShare(one(OFF, 'Leopard'), kg), F0.eatShare(one(OFF, 'Hyena'), kg)); // off: the lean flesh alone, for all
  assert.ok(F.eatShare(E.state().ag.find((a) => a.sp === 0), 30) < 0.55, 'an ape gets the flesh, as before');
});

test('nobody eats more than the body weighs, and the same body feeds a leopard 1.6 times as long', () => {
  const cat = one(E, 'Leopard'), cat0 = one(OFF, 'Leopard'), pick = (W) => { const n = W.items().bodies.length, o = prey(dry % 100, (dry / 100) | 0); W.feed().leaveBody(o, 'a test'); return W.items().bodies[n]; };
  const b = pick(E), b0 = pick(OFF), all = b.meat * F.unitKg(cat, b), all0 = b0.meat * F0.unitKg(cat0, b0);
  assert.ok(Math.abs(all - 38 * 0.8) < 0.5, 'what it can eat of 38 kg: ' + all.toFixed(1)); assert.ok(Math.abs(all / all0 - 1.6) < 0.05, 'against ' + all0.toFixed(1) + ' kg before');
});

test('a body on a river square lies on the bank, in reach; one in open water does not', () => {
  const put = (i) => { const n = E.items().bodies.length; F.leaveBody(prey(i % 100, (i / 100) | 0), 'a test'); return E.items().bodies[n]; };
  let r = -1, l = -1; for (let i = 0; i < 100 * 120; i++) { if (F.waterAt(i) === 'river' && r < 0) r = i; if (F.waterAt(i) === 'open' && l < 0) l = i; }
  assert.ok(r >= 0, 'there is a river'); const a = put(r); assert.ok(!a.w && a.meat > 0, 'on the bank');
  if (l >= 0) { const b = put(l); assert.ok(b.w && b.meat === 0, 'in open water'); }
});

test('what a hunter needs a day goes by its weight to the power 0.75, for the extinct ones too', () => {
  const cat = one(E, 'Leopard'); for (const n of ['Sabre-tooth', 'Dinofelis', 'Homotherium']) { const a = one(E, n); assert.ok(a, n); assert.ok(Math.abs(F.needKg(a) / F.needKg(cat) - (a.S.mass / cat.S.mass) ** 0.75) < 1e-6, n + ' ' + F.needKg(a)); }
});
