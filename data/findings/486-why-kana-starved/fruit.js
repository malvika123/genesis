// Entry 486: was there fruit near Kana on days 36-54? Every hour awake by day: distance (km) to the nearest square with fruit, and what she did; Sorami, also nursing, beside her.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const F = E.state().ag.filter((a) => ['Kana', 'Sorami'].includes(a.name)), near = (a, lim) => { const f = E.state().fruit; for (let r = 0; r < 40; r++) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.max(Math.abs(x), Math.abs(y)) !== r) continue; const X2 = a.x + x, Y2 = a.y + y; if (X2 >= 0 && X2 < 100 && Y2 >= 0 && Y2 < 120 && f[Y2 * 100 + X2] > lim) return r / 4; } return 99; };
for (let s = 0; s < 96 * 36; s++) E.sim();
const NM = ['walk', 'stay', 'eat', 'drink', 'sleep'], nm = (k) => (k < 8 ? 'walk' : NM[k - 7] || 'other');
let P = F.map(() => ({ n: 0, here: 0, km: 0, rich: 0, act: {}, comp: 0, kgWalk: 0, sq: new Set(), best: 0, seen: 0, chan: 0 }));
for (let s = 0; s < 96 * 18; s++) {
  E.sim();
  F.forEach((a, i) => { if (a.dead) return; const o = P[i]; o.sq.add(a.x + ',' + a.y); if (a.asleep || s % 4) return; const d = near(a, 0.05), r = near(a, 0.3); o.n++; o.km += d; o.rich += Math.min(20, r); if (d === 0) o.here++; const k = nm(a.act); o.act[k] = (o.act[k] || 0) + 1; o.comp += E.state().ag.filter((b) => b !== a && b.sp === 0 && !b.dead && Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) <= 4).length; });
  if (s % 288 === 287) { console.log('day', 36 + (s + 1) / 96); F.forEach((a, i) => { const o = P[i]; console.log('  ' + a.name.padEnd(7), 'energy', Math.round(a.e), '| at', a.x + ',' + a.y, '| nearest fruit', (o.km / o.n).toFixed(2), 'km, a good crop', (o.rich / o.n).toFixed(2), 'km | fruit in her own square', ((100 * o.here) / o.n).toFixed(0) + '% of hours awake | squares', o.sq.size, '| others within 1 km', (o.comp / o.n).toFixed(1), JSON.stringify(o.act), '| remembers food at', a.mf ? (Math.hypot(a.mf.x - a.x, a.mf.y - a.y) / 4).toFixed(1) + ' km' : 'none'); P[i] = { n: 0, here: 0, km: 0, rich: 0, act: {}, comp: 0, sq: new Set() }; }); }
}
