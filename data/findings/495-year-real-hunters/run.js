// Entry 495: a year of the same band twice, differing only in --hunt-record (entry 494): 'real' = hunts fail and cost as in the field, 'old' = as before.
// GEN: a copy of the code at the commit named in README.md, so the source can be worked on meanwhile.
const fs = require('fs'), G = process.env.GEN || require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const DAYS = +(process.argv[2] || 300), ARM = process.argv[3] || 'real';
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
globalThis.__PK = []; let apeDays = 0, upN = 0, groundN = 0;
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'hunt-record': ARM === 'real' }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const diary = require(G + '/tools/diary'), DD = diary(E, diary.pair(E)), hunt = {}; let catDays = 0; E.startLog();
const Y = (a) => +(a.age / E.TY).toFixed(1), out = { arm: ARM, deaths: [], births: [], preg: [], every: [] }, seen = new Set(E.state().ag.filter((a) => a.sp === 0)), hist = new Map(), pg = new Map();
const waterKm = (S, a) => { for (let r = 0; r < 60; r++) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.max(Math.abs(x), Math.abs(y)) !== r) continue; const X2 = a.x + x, Y2 = a.y + y; if (X2 >= 0 && X2 < 100 && Y2 >= 0 && Y2 < 120 && S.water[Y2 * 100 + X2] && !S.salt[Y2 * 100 + X2]) return r * 0.25; } return null; };
for (let d = 0; d < DAYS; d++) {
  for (let q = 0; q < E.DAY; q++) {
    const was = E.state().ag.filter((a) => a.sp === 0 && !a.dead); const cats = E.state().ag.filter((a) => a.sp === 2); E.sim(); DD.step(); catDays += cats.length / E.DAY; for (const c of cats) if (c.dead) { const H = out.hunterDeaths || (out.hunterDeaths = {}); H[c.cause] = (H[c.cause] || 0) + 1; } { const hr = ((q / E.DAY) * 24 + 12) % 24; for (const a of was) { apeDays += 1 / E.DAY; if (hr >= 6 && hr < 18 && a.age > 5 * E.TY) a.up ? upN++ : groundN++; } } const S = E.state(), now = new Set(S.ag);
    for (const a of S.ag) if (a.sp === 0 && !seen.has(a)) { seen.add(a); out.births.push({ day: d, name: a.name, mother: a.mom && a.mom.name }); }
    for (const a of was) {
      const h = hist.get(a) || []; hist.set(a, h);
      if (a.w < 40 && (d * E.DAY + q) % 8 === 0) { h.push({ d, w: Math.round(a.w), act: a.act, asleep: a.asleep ? 1 : 0, up: a.up ? 1 : 0, km: waterKm(S, a), knows: a.mw ? +(Math.hypot(a.mw.x - a.x, a.mw.y - a.y) / 4).toFixed(1) : null, hp: Math.round(a.hp), diar: a.diar > 0 ? 1 : 0, momKm: a.mom && !a.mom.dead && !a.mom.gone ? +(Math.hypot(a.mom.x - a.x, a.mom.y - a.y) / 4).toFixed(1) : null }); if (h.length > 24) h.shift(); }
      if (a.preg && !pg.has(a)) pg.set(a, d); else if (!a.preg && pg.has(a)) { out.preg.push({ name: a.name, from: pg.get(a), to: d, energy: Math.round(a.e), alive: !a.dead && now.has(a) }); pg.delete(a); }
      if (a.dead || !now.has(a)) out.deaths.push({ day: d, name: a.name, years: Y(a), sex: a.sex ? 'F' : 'M', killer: a.killedBy || (a.killer && a.killer.S && a.killer.S.n) || undefined, cause: a.cause, energy: Math.round(a.e), water: Math.round(a.w), ...(a.cause === 'thirst' ? { before: h.slice(-24) } : {}) });
    }
  }
  const h = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
  for (const k of E.huntLog()) { const o = hunt[k.k] || (hunt[k.k] = { tries: 0, kills: 0, atApes: [] }); o.tries++; if (k.hit) o.kills++; if (k.prey === 'Hominin') o.atApes.push([d, Math.round(k.hungry), +k.gut.toFixed(2), k.hit ? 1 : k.wound ? 2 : 0]); }
  E.startLog(); out.hunt = hunt; out.catDays = Math.round(catDays); out.eatKg = E.state().eatKg; out.left = E.state().LEFT;
  for (const b of h) if (!b.found) { const L = (out.babies || (out.babies = {}))[b.name] || (out.babies[b.name] = []); if (d % 30 === 0) L.push({ act: b.asleep ? 'sleep' : b.act, did: (b.ev || []).filter(Boolean).slice(0, 4), d, days: Math.round(b.age / E.DAY), e: Math.round(b.e), w: Math.round(b.w), kg: +E.body(b).kg.toFixed(1), fear: +(b.fear || 0).toFixed(1), withMother: b.mom && !b.mom.dead && !b.mom.gone && b.mom.x === b.x && b.mom.y === b.y ? 1 : 0, wary: Object.keys(b.fam || {}).filter((k) => b.fam[k] < 0.5) }); }
  if (d % 10 === 9 || !h.length) { out.every.push({ day: d + 1, alive: h.length, energy: +(h.reduce((t, a) => t + a.e, 0) / Math.max(1, h.length)).toFixed(0), hunters: E.state().ag.filter((a) => a.sp === 2 && !a.dead).length, hunterEnergy: Math.round(E.state().ag.filter((a) => a.sp === 2 && !a.dead).reduce((t, a, i, L) => t + a.e / L.length, 0)), hunterDeaths: Object.values(out.hunterDeaths || {}).reduce((t, v) => t + v, 0), pregnant: h.filter((a) => a.preg).length, born: out.births.length }); console.log(JSON.stringify(out.every.at(-1))); const yrs = apeDays / 365, K = globalThis.__PK, kd = out.deaths.filter((d) => /predator|wounds/.test(d.cause)).length;
out.rates = { apeYears: +yrs.toFixed(2), attacksPerApeYear: +(K.length / yrs).toFixed(1), hunterDeathsPerApeYear: +(kd / yrs).toFixed(2), leopardAttacks: +(K.filter((k) => k.hunter === 'Leopard').length / yrs).toFixed(1), upByDay: +(upN / (upN + groundN)).toFixed(2), attacks: K.map((k) => [k.day, k.hunter, k.up, k.asleep, k.res]) };
fs.writeFileSync(__dirname + '/result-' + ARM + '.json', JSON.stringify(out)); DD.save(__dirname + '/diary-' + ARM, { seed: 11, arm: ARM, day: d + 1 }); }
  if (!h.length) break;
}
