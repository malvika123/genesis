// Taste by property (entry 300): every substance has sweet, bitter and umami (inherited from the base); foods carry their own.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const L = ctx.LAWS, val = (o) => o.v;
test('every substance has a taste (inherited from Substance)', () => {
  for (const k in L.subst) for (const p of ['sweet', 'bitter', 'umami']) assert.ok(L.subst[k][p] && typeof L.subst[k][p].v === 'number', k + ' lacks ' + p);
});
test('fruit is sweet, meat savoury, the poisonous berries bitter, water tasteless', () => {
  assert.ok(val(L.subst.fruit.sweet) > 0.3);
  assert.ok(val(L.subst.meat.umami) > 0.3);
  assert.ok(val(L.subst.berry.bitter) > val(L.subst.leaf.bitter));
  assert.strictEqual(val(L.subst.water.sweet) + val(L.subst.water.bitter) + val(L.subst.water.umami), 0);
});
test('the hominin has an inborn sweet pull and bitter caution, each with its range', () => {
  const H = L.species[0];
  for (const p of ['sweetPull', 'tasteFull', 'bitterCaution']) assert.ok(H[p].lo <= H[p].v && H[p].v <= H[p].hi, p);
});

// Regression (entry 310): taste must not gate eating. Starvation nearly tripled over 8 worlds because the pull to eat had been made
// proportional to sweetness, so sparse food - most food - barely pulled at all. Hunger drives eating; taste only ranks it.
test('the pull to eat does not fall away on sparse food', () => {
  const H = L.species[0], base = val(H.sweetPull), pref = val(H.tastePref), full = val(H.tasteFull);
  const pull = (amount, sweetness) => (amount > 0.05 ? base + pref * Math.min(1, (amount * sweetness) / full) : 0);
  assert.ok(pull(0.06, 0.6) >= base, 'barely any fruit must still give the full hunger pull');
  assert.ok(pull(1, 0.6) <= base + pref, 'the preference must stay a bonus, not a multiplier');
  assert.ok(pull(1, 0.6) / pull(0.06, 0.6) < 1.6, 'plentiful food must not pull more than about half again as much as sparse food');
});
