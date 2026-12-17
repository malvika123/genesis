// Genesis — The body's steady water budget (entry 286, with --laws): breath and skin, the least urine, stool water and the water made by
// burning food, each from the laws (laws.js), scaled by metabolic rate (kg^0.75) and by how hard the body is running (df: sleep lowers
// it). It replaces the single 5-day thirst drain, and adds up to it at 40 kg. Sweat to shed heat comes from the heat balance (bodyHeat).
// Copyright (c) 2026 Malvika Sen. MIT License.
function bodyWaterStep(a, df) {
  const R = LAWS.rate, SP = LAWS.species[a.sp] || LAWS.species[0], ex = LV(SP.metabolicExp), kg = bodyKg(a) || 40,
    s = Math.pow(kg / 70, ex) * df / DAY, unit = (LV(SP.bodyWater) * 0.15 * kg) / 100; // 1 water unit = 1% of the 15% of body water lost at death
  const breath = LV(R.insensibleL70) * s,
    urine = LV(R.urineMinL70) * s,
    stool = SOC.feces > 0 ? 0 : LV(R.stoolWaterL70) * s, // with --feces, stool water leaves when stool is passed (bowel)
    made = (LV(R.metabolicWaterPerKcal) / 1000) * SOC.pal * 70 * Math.pow(kg, ex) * df / DAY;
  let w0 = a.w; a.w -= breath / unit; wl(a, a.w - w0, 'breathSkin');
  w0 = a.w; a.w -= urine / unit; wl(a, a.w - w0, 'urineMin');
  if (stool) { w0 = a.w; a.w -= stool / unit; wl(a, a.w - w0, 'stoolWater'); }
  w0 = a.w; a.w += made / unit; wl(a, a.w - w0, 'metabolic');
  a._urineStep = urine * 1000; // mL to the bladder this step (--urine)
}
