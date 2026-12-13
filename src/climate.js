// Genesis — Climate: temperature by latitude, seasons, frozen water, and how cold feels.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// The map is a band around a globe: the top row is near the north pole, the bottom row near the
// south pole, the middle is the equator. A year (TY steps) has one full cycle of seasons, and the two
// hemispheres have opposite seasons, like on Earth.

const RT = new Float32Array(H); // each row's daytime temperature this step (°C), filled by updateClimate()

const lat = (y) => ((y + 0.5) / H) * 2 - 1; // -1 north pole … 0 equator … +1 south pole
// +1 at northern midsummer, -1 at northern midwinter
const season = () => Math.sin((2 * Math.PI * (tick % TY)) / TY);
function tempAt(y, night) {
  const L = lat(y),
    a = Math.abs(L);
  return 28 - 40 * a ** 1.6 + 13 * a * season() * (L < 0 ? 1 : -1) - (night ? 4 : 0);
}
function updateClimate() {
  yearFactor();
  for (let y = 0; y < H; y++) RT[y] = tempAt(y, false);
  // each cell's daytime temperature, worked out once per step because it is used everywhere
  if (!CT || CT.length !== W * H) CT = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) CT[i] = RT[(i / W) | 0] - LAPSE * (alt ? Math.max(0, alt[i]) : 0);
}
// Air gets colder the higher you go: about 6.5 °C for every kilometre, as on Earth.
const LAPSE = 6.5;
const above = (i) => (alt ? Math.max(0, alt[i]) : 0);
// daytime temperature of one cell, including its height
let CT = null;
const cellT = (i) => CT[i];
// What a creature feels at one cell, by day or night. On top of the row's temperature, dry ground
// under a clear sky heats strongly in the sun and loses its heat fast at night — so deserts reach
// 40 °C and more by day and turn cold at night — while damp ground, cloud and water swing far less.
function cellTemp(i, night) {
  const base = tempAt((i / W) | 0, night) - LAPSE * above(i);
  if (water[i] || typeof MOIST === 'undefined' || !MOIST) return base;
  const dry = clamp((0.45 - MOIST[i]) / 0.2, 0, 1), // 1 in the driest land, 0 where the soil is moist
    clear = 1 - clamp(CLD[i] * 6, 0, 1);
  return night ? base - 8 * dry * clear : base + (3 + 14 * dry) * clear;
}
const FREEZE = -1;
// Water that is frozen over: you can walk on it, but not drink from it or drown in it.
const iced = (i) => water[i] === 1 && cellT(i) < FREEZE;
const liquid = (i) => water[i] === 1 && cellT(i) >= FREEZE;
// How well plants grow at this temperature: nothing below about 2 °C, normal growth at 15 °C,
// and lusher than that in the warm tropics.
const growth = (y) => clamp((RT[y] - 2) / 13, 0, 1.15);
// Year-to-year swing (--year-swing CV, off by default): every year the whole plant world (fruit, roots, nuts, grass) grows by one
// yearly factor with mean 1 and spread CV, drawn from the world's own number and the year (so each world has its own run of good and bad
// years, and nothing is drawn from the main random stream). Real years differ: fruit crops at Ngogo vary a great deal from year to year;
// the Indian Ocean Dipole and ENSO drive East African rainfall between years.
let YM = 1, YMY = -1;
function yearFactor() { // (--year-mean M scales every year by M: a test of how much the plant supply limits them)
  const y = Math.floor(tick / TY);
  if (y === YMY) return;
  YMY = y;
  const cv = SOC.yearSwing || 0;
  const mean = SOC.yearMean ?? 1;
  if (!cv) { YM = mean; return; }
  const u1 = Math.max(1e-9, hash2(y, 11, OVSEED + 101)), u2 = hash2(y, 13, OVSEED + 103);
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2), sd = Math.sqrt(Math.log(1 + cv * cv));
  YM = mean * Math.exp(sd * z - (sd * sd) / 2);
}
const growthAt = (i) => clamp((cellT(i) - 2) / 13, 0, 1.15) * YM;
// How cold a creature feels (0 = comfortable, 1 = freezing for its kind). Fish don't feel it.
function coldOf(a, night) {
  if (a.sp === 3) return 0;
  // rain on your skin or fur makes it feel about 5 °C colder; under trees you stay drier and out of
  // the wind
  const i = idx(a.x, a.y),
    shelter = typeof tree !== 'undefined' && tree ? cover(i) : 0,
    wet = typeof RAIN !== 'undefined' && RAIN && RAIN[i] > 0.002 && shelter < 0.4 ? 5 : 0;
  const fire =
    typeof FIRE !== 'undefined' && FIRE ? Math.min(1, fireNear(a.x, a.y) * 3 + (a.hand === 4 ? 0.3 : 0)) : 0;
  // a cave stays near the year's mean temperature, day and night
  const k = typeof cave !== 'undefined' && cave && cave[i] ? 0.55 : 0.35;
  return clamp((a.S.cold - cellTemp(i, night) + wet) / 20, 0, 1) * (1 - k * shelter) * (1 - fire);
}
// how much too hot it feels, 0 … 1: shade under trees is several degrees cooler, and standing in
// water cools the body
function heatOf(a, night, workC = 0) {
  if (a.sp === 3) return 0;
  const i = idx(a.x, a.y),
    shade = typeof tree !== 'undefined' && tree ? cover(i) : 0;
  // --sun-heat S (entry 246, off = 0): air temperature is a shade reading, so the honest term is extra heat in the open sun by day (globe
  // temperature in sun about 8 C above shade with the air within 1 C: PMC8807448; not savanna, range 5-10 an assumption), cut by cover;
  // off, the old rule: shade cools 4 C below the air. --water-cool C (entry 246): how much standing in water cools (old 6 C, no source found).
  const sun = SOC.sunHeat > 0 ? (night ? 0 : SOC.sunHeat * (1 - shade)) : -4 * shade;
  return clamp((cellTemp(i, night) + workC - a.S.hot + sun - (water[i] ? SOC.waterCool : 0)) / 12, 0, 1);
}
function seasonName(y) {
  const h = lat(y) < 0 ? 1 : -1,
    p = (2 * Math.PI * (tick % TY)) / TY,
    warmth = h * Math.sin(p),
    rising = h * Math.cos(p);
  return warmth > 0.5 ? 'summer' : warmth < -0.5 ? 'winter' : rising > 0 ? 'spring' : 'autumn';
}
