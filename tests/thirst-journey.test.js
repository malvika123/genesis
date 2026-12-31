// --thirst-journey (entry 468): 1.2-3 km from water they remember, more thirsty apes have drunk after six hours with the switch than without.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function drunk(on, seed) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(seed);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'thirst-journey': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 96 * 6; s++) E.sim();
  const dry = (x, y) => { for (let b = -3; b <= 3; b++) for (let c = -3; c <= 3; c++) if (E.drinkable((y + b) * 100 + x + c)) return false; return true; };
  const put = [];
  for (const a of E.state().ag.filter((o) => o.sp === 0 && !o.dead && o.age > 8 * E.TY && o.mw)) {
    let spot = null;
    for (let y = 4; y < 116 && !spot; y++) for (let x = 4; x < 96; x++) { const d = Math.max(Math.abs(x - a.mw.x), Math.abs(y - a.mw.y)); if (d >= 5 && d <= 12 && dry(x, y)) { spot = [x, y]; break; } }
    if (!spot) continue;
    [a.x, a.y] = spot; a.up = a.asleep = false; a.w = 40; a.e = 70; a.sl = 0.1;
    put.push(a);
  }
  const got = new Set();
  for (let s = 0; s < 24; s++) { E.sim(); for (const a of put) if (a.w > 58) got.add(a); }
  return got.size / put.length;
}
test('more of them reach it in six hours', () => { // three worlds: one holds only 15-19 thirsty apes, and which way two of them turn decides it (five seeds, 1 Jan 2027: 0.69 with, 0.44 without)
  const mean = (o) => [11, 13, 15].reduce((t, k) => t + drunk(o, k), 0) / 3, on = mean(true), off = mean(false); assert.ok(on > off, 'with ' + on + ', without ' + off); });
