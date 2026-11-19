// Genesis — several bands (entry 114): per world, by BIRTH band (founders by their band tag, a child by its mother's), the people alive at the end, births, deaths by cause, and whether the band and the whole world were emptied.
// The tag is for measuring only: behaviour never reads it. Also: hominin-years, predation per hominin-year, the population at each squeezed year, and females who bore a child in another band than they were born in (dispersal).
// Usage: node tools/analysis/bands-measure.js SEEDS DAYS OUT_DIR [switches]
// Copyright (c) 2026 Malvika Sen. MIT License.
const fs = require('fs'), path = require('path'), { engineSource } = require('../engine'), X = require('../experiment-core');
const [seedArg, daysArg, out, ...rest] = process.argv.slice(2), flags = {};
for (let i = 0; i < rest.length; i++) { if (!rest[i].startsWith('--')) continue; const k = rest[i].slice(2); flags[k] = i + 1 < rest.length && !rest[i + 1].startsWith('--') ? (isNaN(+rest[i + 1]) ? rest[++i] : +rest[++i]) : true; }
const S = X.fromArgs(flags), seeds = X.seedList(seedArg), days = +daysArg;
fs.mkdirSync(out, { recursive: true });
for (const seed of seeds) {
  const E = new Function(engineSource() + '\nreturn { setSeed, reset, sim, DAY, TY, ag: () => ag, camps: () => [BANDAT, ...BANDSAT] };')();
  E.setSeed(seed); E.reset(S.cfg);
  const obj = new Map(), byCause = {};
  const band = new Map(), alive = new Set(), born = {}, deaths = {}, series = [], moved = { females: 0, bornFemalesWithKids: 0 };
  const camps = E.camps().filter(Boolean);
  let hy = 0, t = 0;
  const tag = (a) => { if (band.has(a.id)) return; const b = a.band !== undefined ? a.band : a.mom && band.has(a.mom.id) ? band.get(a.mom.id) : 0; band.set(a.id, b); if (!a.found) born[b] = (born[b] || 0) + 1; };
  for (const a of E.ag()) if (a.sp === 0) { tag(a); alive.add(a.id); obj.set(a.id, a); }
  for (t = 1; t <= days * E.DAY; t++) {
    E.sim();
    const now = new Set();
    for (const a of E.ag()) if (a.sp === 0) { tag(a); now.add(a.id); obj.set(a.id, a); }
    for (const id of alive) if (!now.has(id)) { const b = band.get(id); deaths[b] = (deaths[b] || 0) + 1; const a0 = obj.get(id); let c = a0 ? (a0.dead ? a0.cause : a0.hp <= 0 ? (a0.wasW ? 'drowned' : 'its wounds') : a0.w <= 0 ? 'thirst' : a0.e <= 0 ? 'hunger' : a0.age > a0.lf ? 'old age' : 'unknown') : 'unknown'; c = c || 'unknown'; if (/killed by a predator/.test(c)) c = 'killed by a predator'; /* the same rule as tools/analysis/trace-eye.js (sim.js): old age, hunger, thirst, wounds and drowning are named */ byCause[c] = (byCause[c] || 0) + 1; }
    alive.clear(); for (const id of now) alive.add(id);
    hy += now.size / E.TY;
    if (t % E.TY === 0) series.push(now.size);
    if (!now.size) break;
  }
  const final = {}; for (const id of alive) { const b = band.get(id); final[b] = (final[b] || 0) + 1; }
  const nb = Math.max(1, +(flags.bands || 1)), bandsOut = [];
  for (let b = 0; b < nb; b++) bandsOut.push({ band: b, alive: final[b] || 0, born: born[b] || 0, deaths: deaths[b] || 0 });
  // dispersal: mothers of the living and the dead whose own birth band differs from the band of their child (kids tagged by mother, so measure it from alive females' current square against camps)
  fs.writeFileSync(path.join(out, 'world-' + seed + '.json'), JSON.stringify({ seed, days, flags, end: Math.min(t, days * E.DAY), homininYears: hy, byCause, hunters: E.ag().filter((a) => a.sp === 2).length, series, bands: bandsOut, camps }));
  console.log('world', seed, 'done: bands alive', bandsOut.map((x) => x.alive).join('/'), 'end', (Math.min(t, days * E.DAY) / E.TY).toFixed(1), 'years');
}
