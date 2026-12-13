#!/usr/bin/env node
// The validation gate (docs/design/validation-gate.md): run seeded worlds of the standard setup and print, for each, the
// measures that have a real-record band, with pass/fail. Lines that cannot be measured yet are printed as "not measured".
//   node tools/validate.js SEEDS DAYS [--set key=value ...]   e.g.  node tools/validate.js 1,2,3 330 --set fidelity=3 --set berry-aversion=30
// Seeds: comma list or a-b. Extra options go to the experiment flags (the same names as on the command line, without --).
// Measures (per world): adult loss per year (deaths of people at or past maturity / adult person-years; adult days are summed per step then divided by the 365-day year), births, hunger and
// predator deaths, the band's spread (middle 80% of x and y, in km2 at 250 m a square, at each 55-day mark; worst mark),
// the share of awake steps within 5 squares of a window edge (late half). Bands are those of the gate: provisional until sourced.
const H = __dirname + '/../';
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
const args = process.argv.slice(2);
const sd = args[0].includes('-') ? (() => { const [a, b] = args[0].split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); })() : args[0].split(',').map(Number);
const DAYS = +args[1], YD = 365;
const bundle = '--more-hunters --giant-hyena --african-megantereon --more-herds --real-densities --dens-zone 18 --body-model --young-leaves --termites --hom-avoid --no-big-attacks --valley-prey-scale --people 60 --hom-try 0.01 --pass-cd 96'.split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? +bundle[i + 1] : true; }
f['dens-tau'] = 1; // valley speed: the world's default (12, the realistic valley, 13 Dec 2026)
for (let i = 2; i < args.length; i++) if (args[i] === '--set') { const [k, v] = args[++i].split('='); f[k] = v === undefined ? true : isNaN(+v) ? v : +v; }
const S = X.fromArgs(f), W = 200, HH = 240, KM2 = 0.0625;
const band = [
  ['A1 adult loss per year', 'adultLoss', 0.02, 0.08],
  ['B1 band area (middle 80%) km2, worst mark', 'areaKm2', 0, 100],
  ['B5 steps within 5 squares of an edge, late', 'edgeShare', 0, 0.05],
];
const rows = [];
for (const seed of sd) {
  const E = createEngine({ valley: { W, H: HH, lat: -0.122 }, yearDays: YD });
  E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  const track = new Set(), born = new Set(), seen = new Set(); const dead = {}; let births = 0, adultDeaths = 0, adultDays = 0, edgeN = 0, edgeAll = 0, worst = 0;
  for (const a of E.state().ag) if (a.sp === 0) { track.add(a); born.add(a); }
  const lastAge = new Map();
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim(); const ag = E.state().ag, hom = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
    for (const a of ag) if (a.sp === 0 && !track.has(a)) { track.add(a); if (!born.has(a)) { born.add(a); births++; } }
    for (const a of hom) { lastAge.set(a, a.age); if (a.age >= a.S.mat) adultDays += 1 / E.DAY; }
    for (const a of track) if ((a.dead || a.gone) && !seen.has(a)) {
      seen.add(a); const c = a.dead ? a.cause || 'unknown' : a.hp <= 0 ? 'wounds' : a.w <= 0 ? 'thirst' : a.e <= 0 ? 'hunger' : a.age > a.lf ? 'old age' : 'other';
      dead[c] = (dead[c] || 0) + 1; if ((lastAge.get(a) ?? a.age) >= a.S.mat) adultDeaths++;
    }
    if (t % (E.DAY * 55) === 0 && hom.length > 2) {
      const xs = hom.map((a) => a.x).sort((p, q) => p - q), ys = hom.map((a) => a.y).sort((p, q) => p - q), g = (v, p) => v[Math.min(v.length - 1, Math.floor(p * v.length))];
      worst = Math.max(worst, (g(xs, 0.9) - g(xs, 0.1)) * (g(ys, 0.9) - g(ys, 0.1)) * KM2);
    }
    if (t / E.DAY > DAYS / 2) for (const a of hom) { if (a.asleep || a.x < 0 || a.x >= W || a.y < 0 || a.y >= HH) continue; edgeAll++; if (Math.min(a.x, W - 1 - a.x, a.y, HH - 1 - a.y) <= 5) edgeN++; }
  }
  const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone).length;
  const r = { seed, days: DAYS, alive, births, dead, adultLoss: adultDays > 0 ? +(adultDeaths / (adultDays / YD)).toFixed(3) : null, areaKm2: Math.round(worst), edgeShare: edgeAll ? +(edgeN / edgeAll).toFixed(3) : null };
  if (S.cfg.yearSwing) { // the world's own yearly growth factors (same formula as src/climate.js yearFactor), for reading results against good and bad years
    const hs = (x, y, z) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1013904223); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
    const ov = E.ov().OVSEED, cv = S.cfg.yearSwing, sd = Math.sqrt(Math.log(1 + cv * cv));
    r.yearFactors = Array.from({ length: Math.max(1, Math.ceil(DAYS / YD)) }, (_, y) => { const u1 = Math.max(1e-9, hs(y, 11, ov + 101)), u2 = hs(y, 13, ov + 103); return +Math.exp(sd * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) - (sd * sd) / 2).toFixed(2); });
  }
  rows.push(r); console.log(JSON.stringify(r));
}
console.log('\nGATE (provisional bands; pass needs 18 of 24 worlds)');
for (const [name, key, lo, hi] of band) {
  const ok = rows.filter((r) => r[key] !== null && r[key] >= lo && r[key] <= hi).length;
  console.log(`${name}: ${ok} of ${rows.length} inside [${lo}, ${hi}]`);
}
console.log('not measured here: A2 first-year loss, A3 survival to 15, A4 age at first birth and interbirth interval, A5 births per adult female, A6 illness, B2 daily travel, B3 travel share, C1-C4 diet and energy');
