// --dark-sight (entry 456): how far an eye sees follows the light and the size of the thing, by one law for every kind.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(on) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dark-sight': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
}
test('the law: a tank by starlight at about 200 m, more light and more size reach farther, a cat farther than an ape', () => {
  const E = world(true), ag = E.state().ag, hom = ag.find((a) => a.sp === 0), leo = ag.find((a) => a.S.n === 'Leopard'), mon = ag.find((a) => a.S.family === 'Primate' && a.sp === 1), L = E.laws().light;
  const m = (a, size, lux) => E.darkReach(a.S, size, lux) * 250;
  assert.ok(Math.abs(m(hom, 2.5, L.nightLux.v) - 200) < 1, 'the tank: ' + m(hom, 2.5, L.nightLux.v));
  assert.ok(Math.abs(m(hom, 1, L.fullMoonLux.v) - L.moonReach.v) < 1);
  const star = m(hom, E.lookSizeM(leo), L.nightLux.v);
  assert.ok(star > 20 && star < 100, 'a leopard by starlight, in metres: ' + star);
  assert.ok(m(hom, 0.7, 0.01) > m(hom, 0.7, 0.001) && m(hom, 1.4, 0.01) > m(hom, 0.7, 0.01));
  assert.ok(m(leo, 0.7, 0.001) > m(hom, 0.7, 0.001), 'the cat sees farther');
  if (mon) assert.strictEqual(m(mon, 0.7, 0.001), m(hom, 0.7, 0.001), 'a monkey sees as an ape does');
  assert.ok(m(hom, 0.7, 500) > 1750, 'by sunset light it no longer limits the daylight range: ' + m(hom, 0.7, 500));
});
test('in the world: in the dark a hominin does not see a hunter a square away; by day it does; without the switch it does in the dark too', () => {
  const see = (on, dark) => {
    const E = world(on), S = E.state(), hom = S.ag.find((a) => a.sp === 0 && a.age >= a.S.mat), leo = S.ag.find((a) => a.S.n === 'Leopard');
    for (const a of S.ag) if (a !== hom && a !== leo) a.dead = true; // only the two of them
    const F = E.forest().tree; let spot = null;
    for (let y = 5; y < 235 && !spot; y++) for (let x = 5; x < 190 && !spot; x++) { let ok = true; for (let q = -1; q <= 2; q++) if (F[E.idx(x + q, y)] > 0.3 || S.water[E.idx(x + q, y)]) ok = false; if (ok) spot = [x, y]; }
    hom.x = spot[0]; hom.y = spot[1]; leo.x = spot[0] + 1; leo.y = spot[1]; hom.up = false; hom.asleep = false; hom.raw = false; hom.per = null; hom.hd = 0; hom.act = E.A_STAY; hom.hand = 0;
    leo.act = 0; leo.hd = 0; leo._px = leo.x; leo._py = leo.y;
    // midnight and noon of the same world: the valley clock starts at noon; the darkest hour of the month is taken
    let best = 0, lx = dark ? 1e9 : -1;
    for (let t = 0; t < 30 * E.DAY; t += 4) { E.setTick(t); const l = E.lightAt(hom.x, hom.y); if (dark ? l < lx : l > lx) { lx = l; best = t; } }
    E.setTick(best);
    return { E, hom, leo, lx };
  };
  // the grid of who stands where is rebuilt at each step, so one step is run and what it sensed is read
  const run = (on, dark) => { const w = see(on, dark); const x0 = w.hom.x, y0 = w.hom.y; w.E.sim(); let v = 0; for (let s = 0; s < 8; s++) v = Math.max(v, w.hom.xi[s * w.E.NCH + 5]); return { v, lx: w.lx, x0, y0 }; };
  const darkOn = run(true, true), darkOff = run(false, true), dayOn = run(true, false);
  assert.ok(darkOn.lx < 0.01, 'dark: ' + darkOn.lx);
  assert.strictEqual(darkOn.v, 0, 'not seen in the dark');
  assert.ok(darkOff.v > 0, 'the old law saw it: ' + darkOff.v);
  assert.ok(dayOn.v > 0, 'seen by day: ' + dayOn.v);
});
