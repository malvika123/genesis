// Entry 480: --hunter-heat, --thirst-draws, --see-herds, --rest-own-kind. Hunters gathered by the water because each fault drew them there or to each other.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(flags = {}) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, ...flags }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
}
const cats = (E) => E.state().ag.filter((a) => a.sp === 2 && !a.dead && a.age >= a.S.smat);
const readyShare = (flags) => {
  const E = world(flags);
  let r = 0, n = 0;
  for (let s = 0; s < 96 * 3; s++) { E.sim(); if (s % 8 === 0) for (const a of cats(E)) if (a.sex && !a.asleep) { n++; if (a.rd) r++; } }
  return r / n;
};
test('--hunter-heat: a female is ready to mate now and then, not nearly always', () => {
  const on = readyShare({}), off = readyShare({ 'hunter-heat': false });
  assert.ok(on < 0.15, 'on: ' + on);
  assert.ok(off > 0.6, 'off: ' + off);
});
test('--thirst-draws: water in sight calls a dry hunter more than a watered one', () => {
  for (const on of [true, false]) {
    const E = world({ 'thirst-draws': on });
    for (let s = 0; s < 8; s++) E.sim(); // by day
    let wet = 0, dry = 0;
    const a = cats(E)[0], shore = [];
    for (let i = 1000; i < 11000; i++) if (i % 100 > 5 && i % 100 < 94 && E.drinkable(i) && !E.drinkable(i + 1)) shore.push(i);
    for (const i of shore.slice(0, 200)) {
      a.x = (i % 100) + 1; a.y = (i / 100) | 0; // on land, the square next to water
      const at = (w) => { a.w = w; a.asleep = false; a.act = 8; a.xi.fill(0); E.sense(a, a.xi, false); let p = 0; for (let q = 0; q < 8; q++) p += a.xi[q * E.NCH]; return p; };
      wet += at(100); dry += at(20);
    }
    assert.ok(dry > 0, 'no water in view of any');
    if (on) assert.ok(dry > 3 * wet, dry + ' against ' + wet); else assert.ok(Math.abs(dry - wet) < 1e-6);
  }
});
test('--see-herds: a hunter sees prey standing where nobody is near to have it drawn', () => {
  const seen = (on) => {
    const E = world({ 'see-herds': on });
    for (let s = 0; s < 4; s++) E.sim();
    const L = cats(E); let k = 0;
    const G = E.grid();
    for (let i = 0; i < G.length; i++) if (G[i]) for (const o of G[i]) if (o.sp === 1) o.dead = true; // only the undrawn are left
    for (const a of L) { a.asleep = false; a.act = 8; a.xi.fill(0); E.sense(a, a.xi, false); for (let q = 0; q < 8; q++) if (a.xi[q * E.NCH + 3] > 0) { k++; break; } }
    return k / L.length;
  };
  assert.ok(seen(true) > 0.5);
  assert.equal(seen(false), 0);
});
