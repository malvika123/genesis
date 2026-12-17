// Genesis — Water on the land under one law (entry 288, with --laws): potential evaporation from the weather (temperature and humidity
// at the square), acting on every store - soil, pans, sand beds, tree holes - by how exposed each is; and seepage by the store's floor.
// Copyright (c) 2026 Malvika Sen. MIT License.
// mm a step of potential evaporation at square i
function petStep(i) {
  const R = LAWS.rate, T = cellT(i), rh = typeof HUM !== 'undefined' && HUM ? clamp(HUM[i] / capacity(T), 0.05, 1) : LV(R.petRefRH);
  return (LV(R.petRefMmDay) / DAY) * clamp((1 - rh) / (1 - LV(R.petRefRH)), 0, 3) * Math.exp(LV(R.petPerDegree) * (T - LV(R.petRefT)));
}
