// What did this world do differently (entry 308): the tool must describe a run by what its people DID, as rates that do not depend on
// how big the band was or how long the run lasted, and must not confuse "most survivors" with "most unlike the rest".
const test = require('node:test'), assert = require('node:assert');
const { traits } = require('../tools/diversity');
const run = (people, days, extra) => ({ days, byClass: { a: { people, alive: 1 } }, diet: { fruit: 0.5, meat: 0.5 }, ...extra });
test('counts become rates, so band size and length do not change the description', () => {
  const small = traits(run(20, 100, { ws: { drinks: 20 * 100 * 0.3 } })), big = traits(run(200, 365, { ws: { drinks: 200 * 365 * 0.3 } }));
  assert.ok(Math.abs(small.drinks - big.drinks) < 1e-9, 'the same habit looks different at a different size');
});
test('what killed them is a shape, not a size', () => {
  const few = traits(run(60, 365, { deathsBy30Days: { '1:hunger': 2, '2:thirst': 2 } })),
    many = traits(run(60, 365, { deathsBy30Days: { '1:hunger': 20, '2:thirst': 20 } }));
  assert.strictEqual(few.died_hunger, 0.5);
  assert.strictEqual(few.died_hunger, many.died_hunger, 'the same shape of dying should read the same');
});
test('a missing record reads as zero, not as a crash', () => {
  const t = traits(run(60, 365, {}));
  assert.strictEqual(t.fights, 0); assert.strictEqual(t.shade, 0);
});
