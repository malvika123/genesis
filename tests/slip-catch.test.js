// --slip-catch (entry 460): a healthy sleeper that slips off its limb wakes and holds; a badly hurt one cannot, and falls. No dice.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function dream(on, hp) { // put a grown ape to sleep out on a limb and let it dream
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'slip-catch': on, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const T = E.trees(), S = E.state(), a = S.ag.find((o) => o.sp === 0 && o.age > 20 * E.TY && o.age < 35 * E.TY);
  let spot = null;
  for (let i = 0; i < 48000 && !spot; i++) { const x = i % 200, y = (i / 200) | 0; if (S.water[i] || x < 40 || x > 160 || y < 40 || y > 200) continue; a.x = x; a.y = y; a.up = true; if (T.climbInto(a, E.body(a).kg) && (T.goOutOnLimb(a, E.body(a).kg), a.outM > 1.5 && a.hM > 5)) spot = [x, y]; }
  assert.ok(spot, 'a limb to sleep on');
  for (let s = 0; s < 12; s++) { // hold it asleep out there until the first dream
    a.asleep = true; a.up = true; a.sl = 1.3; /* worn out: past 1 the body sleeps whatever hurts, so the dream does come */ a.e = 80; a.w = 95; a.gk = 0.8 * E.soc().homGutShare * E.body(a).kg; /* fed: an empty belly has the hurt one up and off to eat (entry 512) */ if (s === 0) a.sleptAt = E.state().tick;
    a.kcd = 9; a.hp = s >= 3 ? hp : 100; // hurt only by the time its first dream comes (step 3): a badly hurt body lies awake, and awake its brain may climb down
    E.sim();
    if (!a.up || /caught hold/.test(a.ev[1] || '')) break;
  }
  return { a, T, kg: E.body(a).kg };
}
test('the law: a sound grown ape can stop its own weight, one at a fifth of its health cannot', () => {
  const { a, T, kg } = dream(true, 100);
  a.painA = 0; a.e = 80;
  a.hp = 100; assert.ok(T.holdsSlip(a, kg), T.slipGripN(a) + ' N against ' + T.slipLoadN(kg));
  a.hp = 20; assert.ok(!T.holdsSlip(a, kg));
});
test('in the world: on, it wakes on its limb unhurt; off, or badly hurt, it falls', () => {
  const on = dream(true, 100).a, off = dream(false, 100).a, weak = dream(true, 20).a;
  assert.match(on.ev[1] || '', /caught hold of its limb/); assert.ok(on.hp > 90, 'unhurt: ' + on.hp);
  assert.match(off.ev[0] || '', /fell \d+ m out of a tree/); assert.ok(!/ 0\.0 m out/.test(off.ev[0]), off.ev[0]);
  assert.match(weak.ev[0] || '', /fell \d+ m out of a tree/);
});
