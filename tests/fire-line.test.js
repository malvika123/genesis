// entry 507: a grass fire is a thin line that passes a spot once. Awake: step aside. Up a tree: above it. Deep asleep on the ground: burned.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
// every grown ape stands in burning grass for 5 hours, held in one state
function inFire(on, state) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'fire-line': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const A = E.state().ag.filter((a) => a.sp === 0 && a.age > 15 * E.TY), F = E.fire().FIRE;
  for (let s = 0; s < 20; s++) {
    F.fill(0.8);
    for (const a of A) if (!a.dead) { a.up = state === 'up'; a.hM = state === 'up' ? 12 : 0; if (state !== 'up') a.inTree = null; a.asleep = state === 'deep'; a.sl = state === 'deep' ? 0.9 : 0; if (state === 'deep') { const t = E.state().tick; for (let b = 1; b < 12; b++) { a.sleptAt = t - b; if (E.trees().sleepStageOf(a) === 'deep') { a.sleptAt++; break; } } } /* deep in the step about to run */ }
    E.sim();
  }
  return { burned: A.filter((a) => a.dead && a.cause === 'burned').length, hurt: A.filter((a) => a.dead || a.hp < 60).length, n: A.length };
}
test('the old rule burned everyone in the square', () => { const r = inFire(false, 'awake'); assert.ok(r.burned > r.n / 2, JSON.stringify(r)); });
test('awake apes step out of the way', () => { const r = inFire(true, 'awake'); assert.strictEqual(r.burned, 0, JSON.stringify(r)); });
test('high in a tree the flames pass below', () => { const r = inFire(true, 'up'); assert.strictEqual(r.burned, 0, JSON.stringify(r)); });
test('deep asleep on the ground, the fire runs over them', () => { const r = inFire(true, 'deep'); assert.ok(r.burned > r.n / 3, JSON.stringify(r)); });
