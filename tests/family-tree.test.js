// Every animal kind joins the family tree and inherits its family's body laws (the owner, 24 Dec 2026: "everything in homisim world need to
// follow the inheritance design"). WHY THIS TEST EXISTS: three Theropithecus/Rhinocolobus/Papio were added earlier the same day and every one of
// them got a GRAZER'S body laws - eyes on the sides of the head - because a kind inherited from `species[K.sp]`, the class the engine routes it
// by, and all three are filed sp 1 with the antelope. `Primate` was defined, exported, and used by nothing but the hominin. Nothing failed,
// because nothing checked. These tests check it.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { clamp: (x, a, b) => Math.min(b, Math.max(a, x)), globalThis: {}, module: undefined, console };
vm.createContext(ctx);
for (const f of ['config', 'laws']) vm.runInContext(fs.readFileSync(path.join(root, 'src', f + '.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const KINDS = vm.runInContext('LAWS.kinds', ctx);
const tables = ['HKINDS', 'EXTRA_HUNTERS', 'EXTRA_HERBIVORES', 'EXTRA_PRIMATES'];

test('every animal kind in every table is in the family tree', () => {
  const declared = [];
  for (const t of tables) for (const K of Object.values(vm.runInContext(t, ctx))) if (K && K.n) declared.push(K.n);
  declared.push('Hominin');
  for (const n of declared) assert.ok(KINDS[n], n + ' is a kind of this world and is not in LAWS.kinds, so its body laws come from nowhere');
  assert.strictEqual(Object.keys(KINDS).length, declared.length, 'the tree holds ' + Object.keys(KINDS).length + ' kinds and the tables declare ' + declared.length);
});

test('a kind that names a family gets that family, not the class the engine routes it by', () => {
  for (const t of tables)
    for (const K of Object.values(vm.runInContext(t, ctx)))
      if (K && K.n && K.family) assert.strictEqual(KINDS[K.n].parent, K.family, K.n + ' declares family ' + K.family + ' but sits under ' + KINDS[K.n].parent);
});

test('every kind in EXTRA_PRIMATES is a primate, declared or not', () => {
  // THIS TEST EXISTS BECAUSE THE ONE BELOW WAS VACUOUS. It checked only kinds that DECLARE family 'Primate', so deleting the declaration made it
  // skip them and pass - the exact regression it was written to catch. Verified by deleting Rhinocolobus's declaration: 5 of 5 still passed.
  // The table's own name is the ground truth. Anything in EXTRA_PRIMATES is a primate whether or not someone remembered to say so.
  for (const K of Object.values(vm.runInContext('EXTRA_PRIMATES', ctx)))
    if (K && K.n) {
      assert.strictEqual(K.family, 'Primate', K.n + ' is in EXTRA_PRIMATES and does not declare family Primate, so it silently inherits the class it is routed by - sp ' + K.sp + ', which is the grazers');
      assert.strictEqual(KINDS[K.n].parent, 'Primate', K.n + ' is in EXTRA_PRIMATES but sits under ' + KINDS[K.n].parent);
      assert.strictEqual(KINDS[K.n].eyesForward.v, 1, K.n + ' is a primate with eyes on the sides of its head');
    }
});

test('a primate has a primate\'s eyes, and is not deaf', () => {
  // The two faults this is built from. Front-facing eyes are what makes a primate a primate to the eye; and `Primate` used to inherit Animal's
  // `hearing: null`, the value Fish carries, which means DOES NOT HEAR IN AIR - so declaring a family would silently have made the monkeys deaf.
  for (const t of tables)
    for (const K of Object.values(vm.runInContext(t, ctx)))
      if (K && K.n && K.family === 'Primate') {
        const k = KINDS[K.n];
        assert.strictEqual(k.eyesForward.v, 1, K.n + ' is a primate with eyesForward ' + k.eyesForward.v + ': primates have front-facing eyes');
        assert.ok(k.hearing && k.hearing.lo && k.hearing.hi, K.n + ' is a primate that cannot hear in air');
      }
});

test('naming a family that does not exist is refused, not silently ignored', () => {
  const src = fs.readFileSync(path.join(root, 'src', 'laws.js'), 'utf8');
  assert.ok(/names family .* which is not a family/.test(src), 'laws.js must throw when a kind names an unknown family, or a typo becomes a silent fall back to the class');
});

test('what a creature LOOKS like to another reads the kind, not only its class', () => {
  // src/senses.js used LAWS.species[o.sp] to decide which sense channel a seen creature fills, so a monkey filled input 3, "a large animal with
  // eyes on the sides", exactly as an antelope does. That is the line that made the family tree invisible to perception.
  const s = fs.readFileSync(path.join(root, 'src', 'senses.js'), 'utf8');
  assert.ok(/SPo\s*=\s*\(o\.S && o\.S\.n && LAWS\.kinds/.test(s), 'senses.js must prefer the per-kind entry over the class when reading another creature');
});
