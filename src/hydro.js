// Genesis — Water on the land under one law (entry 288, with --laws): potential evaporation from the weather (temperature and humidity
// at the square), acting on every store - soil, pans, sand beds, tree holes - by how exposed each is; and seepage by the store's floor.
// Copyright (c) 2026 Malvika Sen. MIT License.
// mm a step of potential evaporation at square i
let PETC = null; // the law's constants, looked up once (speed, entry 297; the same arithmetic)
function petStep(i) {
  const R = LAWS.rate;
  if (!PETC) PETC = { ref: LV(R.petRefMmDay), rhRef: LV(R.petRefRH), k: LV(R.petPerDegree), tRef: LV(R.petRefT) };
  const C = PETC, T = cellT(i), rh = typeof HUM !== 'undefined' && HUM ? clamp(HUM[i] / capacity(T), 0.05, 1) : C.rhRef;
  return (C.ref / DAY) * clamp((1 - rh) / (1 - C.rhRef), 0, 3) * Math.exp(C.k * (T - C.tRef));
}
