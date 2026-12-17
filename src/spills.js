// Genesis — Liquids spilled on the ground (entry 284, with --laws): urine, blood and any other liquid in the laws. One process for all:
// a spill soaks into the soil, slower the thicker the liquid (rate as 1 / viscosity, Darcy's law) and the wetter the soil; what stays on
// the surface dries by its water share, slower in humid air and in rain. Smell and sight of a spill come from what is left.
// Copyright (c) 2026 Malvika Sen. MIT License.
let SPILL = null, SPILLI = null; // SPILL[sub]: mL a square; SPILLI: the squares that hold anything (so a step visits only those)
function spillAdd(i, sub, mL) {
  if (!(mL > 0) || !LAWS.subst[sub] || LAWS.subst[sub].state !== 'liquid') return;
  if (!SPILL) { SPILL = {}; SPILLI = new Set(); }
  const L = SPILL[sub] || (SPILL[sub] = new Float32Array(W * H));
  L[i] += mL;
  ml(sub, mL, 'spilled');
  SPILLI.add(i);
}
function spillAt(i, sub) {
  return SPILL && SPILL[sub] ? SPILL[sub][i] : 0;
}
function spillStep() {
  if (!SPILL) return;
  const R = LAWS.rate;
  for (const i of SPILLI) {
    let any = false;
    const wet = typeof MOIST !== 'undefined' && MOIST ? clamp(MOIST[i], 0, 1) : 0.3,
      rain = RAIN[i] > 0.002,
      rh = typeof HUM !== 'undefined' && HUM ? clamp(HUM[i] / capacity(cellT(i)), 0.05, 1) : 0.5;
    for (const sub in SPILL) {
      const L = SPILL[sub];
      if (!(L[i] > 0)) continue;
      const P = LAWS.subst[sub],
        soak = water[i] ? 1 : halfStep(LV(R.soakWaterHalfMin) * LV(P.viscosity) / (1.001 - 0.8 * wet)), // into the soil (into water: mixed away)
        dry = rain ? 0 : halfStep(LV(R.groundDryHalfMin) * (0.5 + rh)) * LV(P.water);
      const m0 = L[i], m1 = m0 * (1 - soak), m2 = m1 * (1 - dry);
      ml(sub, m1 - m0, 'soaked'); ml(sub, m2 - m1, 'dried');
      L[i] = m2;
      if (L[i] < 0.5) { ml(sub, -L[i], 'lost-trace'); L[i] = 0; }
      else any = true;
    }
    if (!any) SPILLI.delete(i);
  }
}
