// Entry 496: the claws and the shaking that wake a light sleeper are felt by an ape already awake in that tree; the leopard, seen, gives up.
// A fault before: it was told to sleepers only, and an ape wide awake up its tree was the easiest to take.
const G = process.env.GEN || '..', test = require('node:test'), assert = require('node:assert');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
test('a leopard that climbs to an ape awake in its tree is noticed, and leaves it', () => {
  globalThis.__USED = {}; globalThis.__PK = []; globalThis.__TREES = {};
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 60; s++) E.sim(); // the first night, when most are up
  const st = E.state(), L = st.ag.find((a) => a.sp === 2 && a.S.n === 'Leopard' && a.age >= a.S.mat), up = st.ag.filter((a) => a.sp === 0 && a.up && a.inTree && a.age > a.S.mat);
  assert.ok(up.length > 2, 'apes in trees: ' + up.length);
  for (const o of st.ag) if (o.sp === 2 && o !== L) o.gone = o.dead = true;
  const lure = E.IB + 13, w = L.lw[lure];
  for (let s = 0; s < 80; s++) {
    const T = up[s % up.length]; if (T.dead || !T.up || !T.inTree) continue;
    T.asleep = false; T.sl = 0; T.fear = 0; L.x = T.x; L.y = T.y; L.asleep = false; L.sl = 0; L.e = 30; L.w = 90; L.gut = 0; L.hp = 100; L.fear = 0; L.kcd = 0; L.homCd = 0; L.spotT = undefined; L.threat = 0; L.lw[lure] = w + 60;
    E.sim();
  }
  const T = globalThis.__TREES, bad = globalThis.__PK.filter((k) => k.hunter === 'Leopard' && k.up && !k.asleep);
  console.log('climbs', T.tries, 'felt', T.felt, 'gave up', T.detected, 'struck awake in a tree', bad.length);
  assert.ok(T.tries > 3, 'the leopard climbed ' + T.tries); assert.equal(bad.length, 0, 'struck ' + bad.length + ' awake in a tree');
});
