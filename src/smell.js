// Genesis — Smell by property (entry 295, with --laws): the putrid smell at a square, from every source by its substance's decay chemicals
// and volatility (laws.js): dung on the ground, urine and blood spilled, and bodies by how far they have rotted. In grams-equivalent of a
// fully putrid, fully volatile substance (the old dung rule's scale: 200 = a strongly fouled square).
// Copyright (c) 2026 Malvika Sen. MIT License.
function putridAt(i, x, y) {
  const S = LAWS.subst, P = (k) => LV(S[k].putrid) * LV(S[k].volatility) * 2; // x2: dung (1 x 0.5) counts as before
  let p = 0;
  if (typeof DUNG !== 'undefined' && DUNG) p += DUNG[i] * P('dung');
  if (typeof SPILL !== 'undefined' && SPILL) { if (SPILL.urine) p += SPILL.urine[i] * P('urine'); if (SPILL.blood) p += SPILL.blood[i] * P('blood'); }
  if (typeof BODIES !== 'undefined') for (const b of BODIES) if (b.x === x && b.y === y && b.meat > 0) p += Math.min(1, b.rot || 0) * b.meat * (b.kgU || 1) * 1000 * P('meat') * 0.01; // 1% of a rotting body's grams as gas-giving surface (an assumption)
  return p;
}
