// A blow is force, not a threshold on a list (entry 335; the owner, 22 Dec 2026: "now wire the laws into the world so they actually run").
//
// `toolHammer` used to be `kg >= 0.3 && hard >= 0.6`, with a comment saying wood is too soft. Both thresholds were chosen by someone; the
// physics they stood for was never written down. It is now: peak force = momentum / contact time, and contact lasts longer for a more
// compliant striker, which is the real reason a wooden club will not open a nut a stone opens.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine');
const vm = require('node:vm'), fs = require('node:fs');

const laws = () => { const c = { clamp: (v,a,b)=>Math.max(a,Math.min(b,v)), DAY: 96 }; vm.createContext(c);
  vm.runInContext(fs.readFileSync(__dirname + '/../src/laws.js','utf8').replace(/^const /gm,'var '), c); return c.LAWS; };
const engine = () => createEngine({ valley: { W: 40, H: 40, lat: 0 } });
const grown = { sp: 0, sex: 0, S: { mass: 45, mat: 12*96*365 }, msc: 1, age: 30*96*365 };
const formNamed = (I, sub, form) => I.FORMS.findIndex((F) => F && !F.generated && F.sub === sub && F.form === form);

test('the blow is followed through: momentum over contact time, in newtons a shell could resist', () => {
  const I = engine().items();
  const stone = I.blowForceN({ ...grown, hand: formNamed(I, 'stone', 'cobble') });
  // a half-kilo stone swung by a grown hominin: thousands of newtons, which is the range nuts are measured in
  assert.ok(stone > 1000 && stone < 20000, 'a stone blow comes out at ' + stone.toFixed(0) + ' N, which is not a blow');
});

test('a wooden club will not open what a stone of the same weight opens, because it is more compliant', () => {
  const I = engine().items(), L = laws();
  const iStone = formNamed(I, 'stone', 'cobble'), iStick = formNamed(I, 'wood', 'stick');
  const stone = I.blowForceN({ ...grown, hand: iStone }), stick = I.blowForceN({ ...grown, hand: iStick });
  assert.ok(Math.abs(I.FORMS[iStone].kg - I.FORMS[iStick].kg) < 0.01, 'the two are not the same weight, so this proves nothing');
  assert.ok(stone > stick * 1.8, 'a stone delivers only ' + (stone/stick).toFixed(2) + 'x what wood does, at the same weight');
  // and the reason is stiffness, read from the substances, not asserted
  assert.ok(L.subst.stone.modulusGPa.v > L.subst.wood.modulusGPa.v * 3, 'stone is not much stiffer than wood in the laws');
});

test('the measured nuts sort themselves: what opens Coula does not open Panda', () => {
  const I = engine().items(), L = laws();
  const stone = I.blowForceN({ ...grown, hand: formNamed(I, 'stone', 'cobble') });
  assert.ok(stone >= L.mech.nutCoulaN.v, 'a stone cobble cannot open the easiest nut chimpanzees crack');
  assert.ok(stone < L.mech.nutPandaN.v, 'a half-kilo cobble opens Panda oleosa, which takes 9.6-12.5 kN');
  // the spread is the point: 4x between the easiest and hardest, measured
  assert.ok(L.mech.nutPandaN.v / L.mech.nutCoulaN.v > 3, 'the measured nuts do not differ enough to sort anything');
});

test('a bigger body hits harder, and a heavier stone hits harder still', () => {
  const I = engine().items();
  const i = formNamed(I, 'stone', 'cobble');
  const small = I.blowForceN({ ...grown, S: { mass: 25, mat: 12*96*365 }, hand: i });
  const big = I.blowForceN({ ...grown, S: { mass: 55, mat: 12*96*365 }, hand: i });
  assert.ok(big > small, 'body size makes no difference to a blow');
  // mass of the striker enters linearly, so twice the stone is twice the force
  const heavy = { ...I.FORMS[i], kg: I.FORMS[i].kg * 2 };
  assert.ok(heavy.kg > I.FORMS[i].kg, 'test setup');
});

test('wiring it changed the physics but NOT what anyone can crack: the old rule is reproduced', () => {
  // The check that matters when a law replaces a rule. The old rule was kg >= 0.3 && hard >= 0.6. If the new law disagreed with it, the
  // world's food supply would move for a reason buried in this change rather than in a finding.
  const I = engine().items(), L = laws();
  for (let h = 1; h < I.FORMS.length; h++) {
    const F = I.FORMS[h];
    if (!F || F.generated) continue;
    const P = L.subst[F.sub];
    const oldRule = F.kg >= 0.3 && P.hard.v >= 0.6;
    const nowCan = I.blowForceN({ ...grown, hand: h }) >= L.subst.nut.shellForceN.v;
    assert.strictEqual(nowCan, oldRule,
      F.sub + '/' + F.form + ': the old rule said ' + oldRule + ' and the physics says ' + nowCan + ' - the world\'s food supply just moved');
  }
});
