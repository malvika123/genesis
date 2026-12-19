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
