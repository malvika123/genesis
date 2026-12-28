// Entry 449 probe (from entry 444's): does --danger-places pull grown-ups apart? The same measures with the memory off and on.
// (Entry 444's own question:) are the grown-ups within earshot of each other as often as Taï chimpanzees? Eckhardt, Polansky & Boesch 2015 (as cited
// in PMC8532989): male chimpanzees out of sight of others almost half the time, but within auditory range (<1 km) 70% of the time.
// Each step, for each grown awake hominin: distance (squares of 250 m, the larger offset) to the nearest other grown hominin (awake or
// asleep). Shares: same square, within 1 km (4 squares), over 2 km (8 squares). By day and night. Run world, args: seed days on(0/1).
const fs = require('fs');
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 30), ON = +(process.argv[4] || 0) === 1;
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'danger-places': ON }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const C = { day: { n: 0, same: 0, km1: 0, far: 0 }, night: { n: 0, same: 0, km1: 0, far: 0 } }, byWeek = [];
for (let s = 0; s < DAYS * E.DAY; s++) {
  E.sim();
  const ad = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone && a.age >= a.S.mat);
  if (ad.length < 2) break;
  const k = E.isNightAt(ad[0].x) ? 'night' : 'day', w = (s / (7 * E.DAY)) | 0, B = byWeek[w] || (byWeek[w] = { n: 0, km1: 0, adults: 0 });
  for (const a of ad) {
    if (a.asleep) continue;
    let d = 99; for (const o of ad) if (o !== a) d = Math.min(d, Math.max(Math.abs(E.dxw(o.x - a.x)), Math.abs(o.y - a.y)));
    const c = C[k]; c.n++; if (d === 0) c.same++; if (d <= 4) c.km1++; if (d > 8) c.far++;
    B.n++; if (d <= 4) B.km1++;
  }
  B.adults = ad.length;
}
const pct = (c) => ({ n: c.n, same: +(100 * c.same / c.n).toFixed(0), within1km: +(100 * c.km1 / c.n).toFixed(0), over2km: +(100 * c.far / c.n).toFixed(0) });
const out = { seed: SEED, on: ON, day: pct(C.day), night: pct(C.night), byWeek: byWeek.map((b) => ({ adults: b.adults, within1km: +(100 * b.km1 / (b.n || 1)).toFixed(0) })) };
fs.writeFileSync(__dirname + '/../touch-seed' + SEED + '-on' + (+ON) + '.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
