// --roost-hunt (entry 523): by day, or on the ground, a stalker that is seen gives up. Up a tree in the dark its prey cannot get away, so it stays and goes on trying (Busse 1980):
// one that has only now found out moves first; one that knew and still sits within reach can be struck; one out on a thin limb cannot.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
// a leopard is set down hungry at the tree of an ape for `hold` steps in a row; `out`: the ape is out on its limb as far as it holds, or in the crotch;
// (--hom-avoid, by which a leopard passes some apes by for a day, is off here: it is another rule)
// `sleep`: it is asleep when the leopard comes ('light', 'deep'), else awake; after that it is kept awake and where it is
function siege(on, hour, hold, out, sleep = null, rounds = 14) {
  globalThis.__USED = {}; globalThis.__PK = []; globalThis.__TREES = {};
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'hom-avoid': false, 'roost-hunt': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 60; s++) E.sim(); // three in the morning: most are up
  const st = E.state(), L = st.ag.find((a) => a.sp === 2 && a.S.n === 'Leopard' && a.age >= a.S.mat), up = st.ag.filter((a) => a.sp === 0 && a.up && a.inTree && a.age > a.S.mat && !a.kid);
  assert.ok(up.length > 2, 'apes in trees: ' + up.length);
  for (const o of st.ag) if (o.sp === 2 && o !== L) o.gone = o.dead = true;
  const lure = E.IB + 13, w = L.lw[lure], at = up.map((T) => ({ T, x: T.x, y: T.y, tree: T.inTree }));
  let dayLong = 0, left = 0, n = 0, beyond = 0, beyondStruck = 0;
  for (let r = 0; r < rounds; r++) {
    const { T, x, y, tree } = at[r % at.length]; if (T.dead) continue;
    T.sawH = undefined; L.kcd = L.homCd = 0; L.spotT = undefined; n++;
    for (let s = 0; s < hold; s++) {
      if (s === 0) { const t = E.state().tick; E.setTick(t - (t % 96) + ((hour + 12) % 24) * 4); } // each round begins at the same hour
      T.x = x; T.y = y; T.up = true; T.inTree = tree; T.outM = 0; if (out) E.trees().goOutOnLimb(T, E.body(T).kg); T.asleep = !!sleep && s === 0; T.sl = T.asleep ? 0.8 : 0; if (T.asleep) T.sleptAt = E.state().tick - (sleep === 'deep' ? 4 : 1); T.fear = 0; T.hp = 100; T.e = T.w = 90;
      L.x = x; L.y = y; L.asleep = false; L.sl = 0; L.e = 30; L.w = 90; L.gut = 0; L.hp = 100; L.fear = 0; L.threat = 0; L.lw[lure] = w + 60;
      const limb = T.outM, safe = out && !E.trees().treeReach(L, E.body(L).kg, T, E.body(T).kg).reach, was = globalThis.__PK.length;
      E.sim();
      if (safe && T.outM === limb) { beyond++; if (globalThis.__PK.slice(was).some((k) => k.name === T.name)) beyondStruck++; } // out of reach, and it did not move back to the trunk by its own choice
      if (T.dead) break;
    }
    if (L.homCd > E.state().tick + 8) dayLong++;
    if (L.spotT !== undefined && (L.spotK ?? 1) >= 0.5) left++;
  }
  const P = globalThis.__PK.filter((k) => k.hunter === 'Leopard' && k.up && !k.asleep);
  return { n, struck: P.length, beyond, beyondStruck, dayLong, left, warned: globalThis.__TREES.warned || 0, tries: globalThis.__TREES.tries || 0 };
}
test('in the dark a light sleeper woken by the leopard in its tree moves first; if it knew and is still within reach, it can be struck', () => {
  const woken = siege(true, 3, 1, false, 'light'); assert.ok(woken.warned > 3, JSON.stringify(woken)); assert.equal(woken.struck, 0, 'struck before it could move'); assert.equal(woken.left, 0, 'being seen does not send the leopard away');
  const held = siege(true, 3, 4, false); assert.ok(held.struck > 0, JSON.stringify(held));
  if (process.env.SAY) console.log('woken', JSON.stringify(woken), 'held', JSON.stringify(held));
});
test('out on a limb too thin for the leopard it is not struck, and the leopard may try again in an hour, not in a day', () => {
  const r = siege(true, 3, 4, true); assert.ok(r.tries > 3 && r.beyond > 5, JSON.stringify(r)); assert.equal(r.beyondStruck, 0, JSON.stringify(r)); assert.equal(r.dayLong, 0);
  if (process.env.SAY) console.log('woken? out on a limb', JSON.stringify(r));
});
test('by day, or with the switch off, a leopard that is seen gives up, as before', () => {
  for (const [on, hour] of [[true, 12], [false, 3]]) { const r = siege(on, hour, 4, false); assert.equal(r.struck, 0, JSON.stringify(r)); assert.ok(r.left > 0, 'on ' + on + ' at ' + hour + ': ' + JSON.stringify(r)); }
});
