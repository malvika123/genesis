// Genesis — The coat: what is on a body's skin and hair, and the processes that move it. One set of laws for every substance
// (src/laws.js): what sticks, what water loosens, what dries, what soaks it up. Water, urine and sweat behave alike because they
// are mostly water; dung clings and comes off slowly because it is a sticky paste; mud rinses off fast because clay disperses.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// Used only with --laws (entry 279, off by default). Design: docs/design/world-architecture.md.

function coatOf(a) {
  return a.coat || (a.coat = {});
}
// put an amount (grams or mL) of a substance on the coat
function coatAdd(a, s, amount) {
  if (!(amount > 0) || !LAWS.subst[s]) return;
  const c = coatOf(a);
  c[s] = (c[s] || 0) + amount;
  ml(s, amount, 'onCoat');
}
// how soiled, 0-1, by the stuck pastes (for the page and for old readers of a.dirt)
function coatDirt(a) {
  const c = a.coat;
  if (!c) return 0;
  let g = 0;
  for (const s in c) if (LAWS.subst[s].state === 'paste') g += c[s];
  return Math.min(1, g / LV(LAWS.rate.heavyGrams));
}
// one step of the laws acting on the coat
function coatStep(a) {
  const c = a.coat;
  if (!c) return;
  const i = idx(a.x, a.y),
    R = LAWS.rate,
    inWater = liquid(i) || (PUD && PUD[i] === 1 && a.act === A_DRINK),
    rain = RAIN[i] > 0.002,
    wash = inWater ? halfStep(LV(R.washImmersedHalfMin)) : rain ? halfStep(LV(R.washRainHalfMin)) : 0,
    // drying: liquids lose their water by evaporation, faster in warm dry air (humidity from the weather; half-life in hours)
    rh = typeof HUM !== 'undefined' && HUM ? clamp(HUM[i] / capacity(cellT(i)), 0.05, 1) : 0.5,
    dry = inWater || rain ? 0 : halfStep(LV(R.dryHalfMin) * (0.5 + rh)),
    still = a.act === A_STAY && !a.asleep;
  let pain = 0, germ = 0;
  for (const s in c) {
    const P = LAWS.subst[s];
    let m = c[s], m1;
    // water carries off what it loosens and what does not cling: the same law for every substance
    if (wash > 0) { m1 = m * (1 - wash * LV(P.loosen) * (1 - 0.5 * LV(P.stick))); ml(s, m1 - m, 'washed'); m = m1; }
    // liquids dry: their water evaporates (urine and sweat leave a little residue: not tracked)
    if (P.state === 'liquid') { m1 = m * (1 - dry * LV(P.water)); ml(s, m1 - m, 'dried'); m = m1; }
    if (still) { m1 = m * (1 - halfStep(LV(R.selfPickHalfMin)) * LV(P.stick)); ml(s, m1 - m, 'picked'); m = m1; }
    if (m < 0.01) ml(s, -m, 'lost-trace');
    c[s] = m < 0.01 ? 0 : m;
    if (!c[s]) delete c[s];
    else {
      pain += (c[s] / LV(R.heavyGrams)) * LV(P.irritant);
      germ += (c[s] / LV(R.heavyGrams)) * LV(P.pathogen);
    }
  }
  if (inWater && !a.coat.water) coatAdd(a, 'water', 50); // a wet coat after wading: about 50 mL held in hair (assumption)
  a.painA = Math.min(1, a.painA + perStep(LV(R.irritantPainPerHour)) * Math.min(1, pain));
  if (globalThis.__UPS && a.sp === 0 && a.act === A_EAT) globalThis.__UPS.hands += perStep(LV(R.eatInfectPerHour)) * Math.min(1, germ); // diagnostics only
  if (a.act === A_EAT && !(a.diar > 0) && rnd() < perStep(LV(R.eatInfectPerHour)) * Math.min(1, germ)) {
    a.diar = Math.round(LV(LAWS.illness.upsetDays) * DAY);
    if (globalThis.__SO) globalThis.__SO.sick = (globalThis.__SO.sick || 0) + 1;
  }
  a.dirt = coatDirt(a);
}
// another's hands pick at the coat: what clings is picked out by how firmly it clings
function coatGroom(t) {
  const c = t.coat;
  if (!c) return;
  for (const s in c) { const m1 = c[s] * (1 - halfStep(LV(LAWS.rate.groomHalfMin)) * LV(LAWS.subst[s].stick)); ml(s, m1 - c[s], 'groomed'); c[s] = m1; }
  t.dirt = coatDirt(t);
}
// a held handful of a soaking substance rubbed on the coat takes up liquids and loosened paste, up to what it can hold
function coatWipe(a, holdSub, grams) {
  const c = a.coat;
  if (!c) return 0;
  let cap = grams * LV(LAWS.subst[holdSub].absorb), took = 0;
  for (const s in c) {
    if (cap <= 0) break;
    const P = LAWS.subst[s], can = c[s] * (P.state === 'liquid' ? 1 : 1 - 0.5 * LV(P.stick)), t = Math.min(can, cap);
    c[s] -= t;
    ml(s, -t, 'wiped');
    cap -= t;
    took += t;
    if (c[s] < 0.01) { ml(s, -c[s], 'lost-trace'); delete c[s]; }
  }
  a.dirt = coatDirt(a);
  return took;
}
