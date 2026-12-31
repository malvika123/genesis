// entry 508: each kind of fruit ripens in its own time, and none gets more in a year than before
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 }); E.sim();
const K = E.laws().fruitKinds, KIND = E.wx().FRKIND, of = (k) => { const L = []; for (let i = 0; i < KIND.length; i++) if (KIND[i] !== 255 && K[KIND[i]] === k) L.push(i); return L; }, mean = (L) => L.reduce((t, v) => t + v, 0) / L.length;
test('desert date, Grewia and marula: a year of ripening adds up to the same', () => {
  for (const k of ['desertDate', 'grewiaBerry', 'marula']) { const i = of(k)[0]; assert.ok(i !== undefined, k + ' grows here'); assert.ok(Math.abs(mean([...Array(12).keys()].map((m) => E.ripening(i, m))) - 1) < 1e-9, k); }
  const d = of('desertDate')[0], L = E.laws().subst.desertDate, v0 = L.afterRains.v, w0 = L.ripeMonths.v;
  for (const [a, w] of [[3, 2], [4.3, 3.7], [7, 6]]) { L.afterRains.v = a; L.ripeMonths.v = w; assert.ok(Math.abs(mean([...Array(12).keys()].map((m) => E.ripening(d, m))) - 1) < 1e-9, a + ' ' + w); } L.afterRains.v = v0; L.ripeMonths.v = w0;
});
test('fig trees keep their own clocks: at any time some are ripening, and one tree\'s year averages 1', () => {
  const figs = of('fig'), t0 = E.state().tick, now = []; assert.ok(figs.length > 50);
  for (let q = 0; q < 24; q++) { E.setTick(t0 + Math.round((q * E.TY) / 24)); const r = figs.map((i) => E.ripening(i, 0)); assert.ok(mean(r) > 0.6 && mean(r) < 1.4, 'all together ' + mean(r)); now.push(r[0]); }
  assert.ok(Math.abs(mean(now) - 1) < 0.02); assert.ok(Math.max(...now) > 1.5 && Math.min(...now) < 0.5);
});
