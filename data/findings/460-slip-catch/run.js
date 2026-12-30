// Entry 460: the world without hunters (entry 459) with the slip reflex; arm 'prey' also has --no-big-attacks. A diagnosis. Args: seed days arm (slip / prey).
const fs = require('fs'), G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 1095), ARM = process.argv[4] || 'slip'; globalThis.__SLIPS = []; globalThis.__FALLS = [];
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0, 'slip-catch': true, 'no-big-attacks': ARM === 'prey' }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const ppl = new Map(), out = { seed: SEED, births: [], deaths: [], pregnancies: 0, every30: [] }, preg = new Set(), Y = (a) => +(a.age / E.TY).toFixed(1);
for (const a of E.state().ag) if (a.sp === 0) ppl.set(a, { founder: true });
out.women = [...ppl.keys()].filter((a) => a.sex && a.age >= 10 * E.TY).map((a) => ({ name: a.name, years: Y(a), nursingYearsLeft: +((a.cd || 0) / E.TY).toFixed(1) }));
let maxHunters = 0;
for (let d = 0; d < DAYS; d++) {
  for (let q = 0; q < E.DAY; q++) {
    const was = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
    E.sim();
    for (const a of E.state().ag) if (a.sp === 0 && !ppl.has(a)) { ppl.set(a, { founder: false }); out.births.push({ day: d, name: a.name, mother: a.mom && a.mom.name }); }
    const nowIn = new Set(E.state().ag);
    for (const a of was) {
      if (a.preg && !preg.has(a.preg)) { preg.add(a.preg); out.pregnancies++; }
      const o = ppl.get(a), lost = (o.hp ?? 100) - a.hp;
      if (lost > 4) (o.hurt || (o.hurt = [])).push({ day: d, lost: Math.round(lost), why: (a.ev && a.ev[0]) || '', w: Math.round(a.w), e: Math.round(a.e), heat: +(a.heat || 0).toFixed(2), cold: +(a.cold || 0).toFixed(2), asleep: !!a.asleep });
      o.hp = a.hp;
      // FIXED 30 Dec 2026: those who die of wounds, hunger or thirst are taken off the list in the same step, marked gone and not dead; the first run missed them
      if (a.dead || !nowIn.has(a)) out.deaths.push({ day: d, name: a.name, years: Y(a), sex: a.sex ? 'F' : 'M', born: o.founder ? 'founder' : 'here', cause: a.cause, energy: Math.round(a.e), water: Math.round(a.w), lastHurts: (o.hurt || []).slice(-4) });
    }
  }
  const S = E.state().ag, h = S.filter((a) => a.sp === 0 && !a.dead); maxHunters = Math.max(maxHunters, S.filter((a) => a.sp === 2 && !a.dead).length);
  if (d % 30 === 29 || !h.length) { out.every30.push({ day: d + 1, alive: h.length, bornHere: h.filter((a) => !ppl.get(a).founder).length, slips: globalThis.__SLIPS.length, falls: globalThis.__FALLS.length, water: +(h.reduce((t, a) => t + a.w, 0) / Math.max(1, h.length)).toFixed(0), pregnant: h.filter((a) => a.preg).length, energy: +(h.reduce((t, a) => t + a.e, 0) / Math.max(1, h.length)).toFixed(0) }); out.hunters = maxHunters; out.slipsHeld = globalThis.__SLIPS.length; out.falls = globalThis.__FALLS.length; fs.writeFileSync(__dirname + '/result-seed' + SEED + '-' + ARM + '.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out.every30.at(-1))); }
  if (!h.length) break;
}
console.log(JSON.stringify(out));
