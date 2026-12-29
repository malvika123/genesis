// Genesis — Weather: the water cycle.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
//   evaporation → the wind carries the moisture → it cools and condenses into clouds → rain or snow
//   → wet soil and puddles → grass grows (or doesn't, in a drought) → water evaporates again.
//
// Everything lives on the same grid as the land. Units are loose but the shape follows the real
// thing: warm air holds far more water than cold air (roughly Clausius–Clapeyron), and the
// prevailing winds change with latitude like Earth's trade winds, westerlies and polar easterlies,
// so the tropics end up rainy and the belts around 30° drier.

let HUM, // water vapour in the air
  CLD, // cloud water
  RAIN, // what fell on each cell this step (rain, or snow where it is freezing)
  MOIST, // soil moisture on land, 0 (parched) … 1 (soaked)
  PUD, // a puddle after heavy rain: drinkable, shallow, dries up again
  PW, // how much water is standing in that puddle
  SPRING = null, // --springs (entry 261): a spring or seep on this square (permanent; groundwater)
  SAND = null, // --sand-streams (entry 276): 1 on a seasonal sandy stream bed
  SUB = null, // water held in the sand of a stream bed, 0-1
  SEEP = null, // steps left of a dug scoop hole holding water
  PITH = null, // --medicine (entry 329): bitter pith (Vernonia) growing on this square
  MOSQ = null, // entry 332: biting female mosquitoes on this square, raised by water that stands here or nearby
  MOSQE = null, // of those, the ones carrying a parasite that has not ripened yet (degree-days still to go)
  MOSQI = null, // of those, the ones whose parasite has ripened: only these can pass it on
  SNAKE = null, // entry 332: an adder lies in ambush on this square (days at a time)
  SNAKET = null, // when it settled there
  FRKIND = null, // --fruit-kinds (entry 327): which kind of fruit tree grows on this square (an index into LAWS.fruitKinds; 255 = none)
  LITTER = null, // --leaf-litter (entry 450): dry leaves lying on the ground here, kg a m2
  FALLEN = null, FALLENT = null, // --fallen-fruit (entry 313): ripe fruit that fell to the ground here, and when it last fell
  WDEEP = null, WDEEPT = null, // --effort-counts (entry 306): how deep a scoop hole has been dug in a sand bed, and when it was last worked
  SHELL = null, SHELLT = null, // damage to the nuts lying here, and when last struck
  LOOSE = null, LOOSET = null, // how far the soil here has been broken for roots, and when last dug
  TOPS = null, // --laws fire (entry 302): water in the top soil where grass roots are (0 … 1 of its own small store)
  CURE = null, // share of the grass that is cured (dead and dry), 0 … 1
  TH = null, // --tree-holes (entry 261): rainwater held in tree holes on this square (0 … 1)
  CONV, // convection: warm, moist air rising off sun-heated ground (0 … 1.5)
  THUNDER; // a thunderstorm overhead
// recent lightning strikes, for the creatures nearby and for drawing: { x, y, t }
let STRIKES = [];
let TMP1 = null,
  TMP2 = null;

// how much water the air can hold at a temperature (°C); a lookup table because it is used a lot
const CAP = new Float32Array(1201);
for (let k = 0; k <= 1200; k++) CAP[k] = 0.25 * Math.exp(0.065 * (k / 10 - 70));
const capacity = (T) => CAP[T <= -70 ? 0 : T >= 50 ? 1200 : ((T + 70) * 10) | 0];

// prevailing wind at a row, in cells per step: [east–west, north–south] (positive = east, south)
function windAt(y) {
  const deg = latOfRow(y),
    a = Math.abs(deg),
    towardEquator = deg > 0 ? 1 : -1; // north half: equator is south (+y)
  if (a < 30) return [-0.22, 0.06 * towardEquator]; // trade winds: blow west, converge at the equator
  if (a < 60) return [0.25, -0.04 * towardEquator]; // westerlies: blow east, drift poleward
  return [-0.15, 0.04 * towardEquator]; // polar easterlies
}
// latitude in degrees for a row: +80 at the top, −80 at the bottom (matches the globe)
const latOfRow = (y) => 80 * (1 - (2 * (y + 0.5)) / H);
// Rising air cools, and that is what really makes rain. Where the trade winds meet at the equator,
// and where cold polar air meets the westerlies around 60°, air is pushed up and its water condenses.
// Around 30° the air sinks and warms, so those belts are dry: the world's great deserts.
// The tropical rain belt follows the sun: a little north in northern summer, south in southern summer.
function lift(y) {
  const d = latOfRow(y),
    a = Math.abs(d),
    bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
  return 16 * bump(d, 8 * season(), 8) + 4 * bump(a, 60, 9) - 6 * bump(a, 28, 8);
}
const LIFT = new Float32Array(H);
// Mountains: wind blowing up a slope rises and rains on that side; coming down the far side it
// warms and dries out, leaving a "rain shadow". Worked out once per world from the wind and the land.
let OLIFT = new Float32Array(0);
function orographic() {
  OLIFT = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    const [u] = windAt(y),
      st = u > 0 ? -2 : 2; // two cells upwind
    for (let x = 0; x < W; x++) {
      const i = y * W + x,
        up = Math.max(0, alt[i]) - Math.max(0, alt[idx(x + st, y)]);
      OLIFT[i] = clamp(9 * up, -5, 12);
    }
  }
}

function initWeather() {
  const n = W * H;
  STORMS = [];
  PATCH = null;
  SRAIN = null;
  SRK = 1;
  SLIFT.fill(0);
  orographic();
  HUM = new Float32Array(n);
  CLD = new Float32Array(n);
  RAIN = new Float32Array(n);
  MOIST = new Float32Array(n);
  PUD = new Uint8Array(n);
  PW = new Float32Array(n);
  CONV = new Float32Array(n);
  THUNDER = new Uint8Array(n);
  STRIKES = [];
  TMP1 = new Float32Array(n);
  TMP2 = new Float32Array(n);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      HUM[i] = capacity(cellT(i)) * 0.6;
      MOIST[i] = water[i] ? 1 : 0.45 + 0.1 * rnd();
    }
}

// move a field with the wind (simple upwind scheme; wraps east–west, closed at the poles)
function advect(F, out) {
  for (let y = 0; y < H; y++) {
    const [u, v] = windAt(y);
    for (let x = 0; x < W; x++) {
      const i = y * W + x,
        xu = u > 0 ? (x - 1 + W) % W : (x + 1) % W,
        yu = v > 0 ? y - 1 : y + 1,
        fu = F[y * W + xu],
        fv = yu >= 0 && yu < H ? F[yu * W + x] : F[i];
      out[i] = F[i] - Math.abs(u) * (F[i] - fu) - Math.abs(v) * (F[i] - fv);
    }
  }
  F.set(out);
}
// a little mixing with neighbours, so weather spreads instead of staying in stripes
function diffuse(F, out, k) {
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x,
        n = y > 0 ? F[i - W] : F[i],
        s = y < H - 1 ? F[i + W] : F[i],
        e = F[y * W + ((x + 1) % W)],
        w = F[y * W + ((x - 1 + W) % W)];
      out[i] = F[i] + k * ((n + s + e + w) / 4 - F[i]);
    }
  F.set(out);
}

// Storms: drifting areas of low pressure where air rises, so clouds and rain come in patches that
// travel with the wind, grow, and die out, instead of sitting in even stripes.
let STORMS = [];
const SLIFT = new Float32Array(W * H);
function moveStorms() {
  if (STORMS.length < 9 && rnd() < 0.02) {
    const band = rnd(),
      deg = band < 0.4 ? (rnd() - 0.5) * 30 : (rnd() < 0.5 ? 1 : -1) * (40 + rnd() * 25),
      y = clamp(Math.round(((80 - deg) / 160) * H - 0.5), 1, H - 2);
    STORMS.push({
      x: rnd() * W,
      y,
      r: 2.5 + rnd() * 3,
      age: 0,
      life: DAY * (0.6 + rnd() * 1.5),
      k: 6 + rnd() * 8,
    });
  }
  SLIFT.fill(0);
  for (const st of STORMS) {
    const [u, v] = windAt(Math.round(st.y));
    st.x = (st.x + u * 0.8 + W) % W;
    st.y = clamp(st.y + v * 0.5, 1, H - 2);
    st.age++;
    const grow = Math.sin((Math.PI * st.age) / st.life),
      R = Math.ceil(st.r * 2);
    for (let dy = -R; dy <= R; dy++)
      for (let dx = -R; dx <= R; dx++) {
        const y = Math.round(st.y) + dy;
        if (y < 0 || y >= H) continue;
        SLIFT[idx(Math.round(st.x) + dx, y)] += st.k * grow * Math.exp(-(dx * dx + dy * dy) / (st.r * st.r));
      }
  }
  STORMS = STORMS.filter((st) => st.age < st.life);
}

const NIGHT = new Uint8Array(W);
let PATCH = null;
// entry 229 (--weather-year, off = 0): the recorded Gona weather is 288 steps to the globe's year; the valley's year is TY steps (35,040 at 365 days), so replaying it one step per step squeezed a year of seasons into three days. On: the record is stretched to the valley's own year.
// entry 229: with --valley-rain-mm R the record's rain is scaled so a valley year gets R millimetres: one unit of soil moisture is SOC.soilCapMm millimetres of plant-available water in the root zone (an assumption, about 120 for a metre of loamy soil) and rain adds 1.2 times its value to the moisture (the existing rule), so a year needs R / (soilCapMm x 1.2) units of rain spread over TY steps in the record's own seasonal shape.
let VFK = null;
let VLT = null; // --ears: the rain record's mean, for lightning
function vfRainK(rec) {
  if (!(SOC.weatherYear && SOC.valleyRainMm > 0)) return 1;
  if (!VFK || VFK.rec !== rec || VFK.mm !== SOC.valleyRainMm || VFK.cap !== SOC.soilCapMm || VFK.ty !== TY) {
    let m = 0;
    for (const v of rec.rain) m += v;
    m /= rec.rain.length;
    VFK = { rec, mm: SOC.valleyRainMm, cap: SOC.soilCapMm, ty: TY, k: m > 0 ? SOC.valleyRainMm / (SOC.soilCapMm * 1.2) / (m * TY) : 1 };
  }
  return VFK.k;
}
// --orbital (entry 309): the slow climate cycle. East Africa's wet and dry phases at 2.7-2.5 Ma were driven by the Earth's orbit, and our
// period is one of the named episodes of extreme variability. Over a long run the rain record is multiplied by a slow swing of this period
// and amplitude; over a single year it is almost flat, so a one-year run is unchanged in character. Nothing else is touched: the shape of
// the seasons, the storms and the soil all follow from the rain as before.
function orbitalK() {
  if (!SOC.orbital) return 1;
  used('orbital');
  const yrs = tick / TY, P = SOC.orbitalPeriod || LV(LAWS.illness.orbitalPeriodYears), A = SOC.orbitalAmp || LV(LAWS.illness.orbitalAmplitude);
  return 1 + A * Math.sin((2 * Math.PI * (yrs + (SOC.orbitalPhase || 0) * P)) / P);
}
function vfIdx(len) {
  return SOC.weatherYear ? Math.floor((tick * 288) / TY) % len : tick % len;
}
// --pans (entry 240, off; valley with --weather-year): without it, rain that a full soil cannot take pools on EVERY square and drains at
// about 70 mm a day, so in the wet months the whole valley was one sheet of drinkable water and in the dry months there was none away
// from the river. Real savanna water stands in scattered pans and hollows and lasts weeks to months after the rains. Here the pans are
// the SOC.panShare of land squares lowest against the land around them (within 2 squares); recomputed daily because the open valley's
// window moves. Each pan's greatest depth scales with how low it lies (deepest SOC.panMaxMm), so shallow pans dry early in the dry
// season and deep ones last (KAZA: ephemeral water shrinks about 62% from the wettest time to the driest).
let PANS = null, PANSON = false, PANT = -1;
function updatePans() {
  PANSON = !!(SOC.pans && SOC.valley && SOC.weatherYear);
  if (!PANSON || (PANS && tick - PANT < DAY)) return;
  PANT = tick;
  const n = W * H;
  if (!PANS || PANS.length !== n) PANS = new Uint8Array(n);
  const rel = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (water[i] || rock[i]) continue;
      let s = 0, c = 0;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const Y = y + dy, X = x + dx;
          if (Y < 0 || Y >= H || X < 0 || X >= W) continue;
          s += alt[Y * W + X]; c++;
        }
      rel.push([s / c - alt[i], i]);
    }
  rel.sort((a, b) => b[0] - a[0]);
  PANS.fill(0);
  const k = Math.round(rel.length * SOC.panShare);
  for (let j = 0; j < k; j++) PANS[rel[j][1]] = 1 + Math.floor(254 * (1 - j / k)); // depth class: the lowest spots hold the deepest water (1-255)
}
// --patchy-rain (off; the valley with the Gona record). The valley's rain was spatially uniform: the record's total fell on all 48,000
// squares at once (`if (SOC.valley) r = VRAIN`), so there was no storm anywhere in particular and lightning could only be placed at random
// (docs/CAUSE-AUDIT.md, fault 2: the two are one fault, not two). Rain in East Africa falls from convective cells a few kilometres across:
// in a six-year satellite climatology of East African convective systems most covered under 400 km2 - about 20 km across - and most lasted
// under an hour (Hill et al. 2023, Q J R Meteorol Soc 149, "Convective systems and rainfall in East Africa"). Radar in a dry climate gives
// cells averaging about 90 km2, roughly 10 km across, moving about 13 m/s and living about 18 minutes (Dead Sea region, Belachsen et al.
// 2017, Hydrol Earth Syst Sci 21, 5165-5180). Daily gauge rainfall in the semi-arid interior of southern Africa can be carried only about
// 10 km from the gauge for isolated summer convection (Sharon 1987, Agric For Meteorol 39); a dense gauge network in south-west Niger takes
// the convective scale to be 7.5-15 km. The valley window is 50 km across, so one weather system covering all of it is wrong by a factor of
// several in each direction.
//
// So the day's recorded rain is shared out over moving cells INSTEAD of falling everywhere: the field is normalised to a mean of exactly 1
// and multiplies VRAIN, so the area-average - which is the station record and is not ours to change - is preserved at every step
// (tests/patchy-rain.test.js proves it). Nothing is created: what a square gains another loses in the same step.
//
// The pattern is the drifting one the model already has for rising air (PATCH below): the same two sines, the same 3:2 wavenumbers, the same
// tilt down the rows, at the storm's own scale and speed rather than PATCH's fixed three cycles across the world. PATCH itself is untouched,
// so no existing run changes. The two components drift against each other, so cells build and fade rather than merely translating, which is
// what the short observed lifetimes describe. Their direction is the prevailing wind the model already computes (windAt), not a new choice:
// in the valley that is easterly, and cells travel west.
//
// THE THREE NUMBERS. The cell's width and speed are set from the measurements above and are ASSUMPTIONS at Gona 2.5 Ma, where no rain was
// ever measured: all that can be said is that convection then was convection now. The share of ground under a cell and the rain between
// cells are MEASURED for the tropics as a whole: over 20 N - 20 S the TRMM radar found stratiform rain covering 73% of the rain-covered area
// (so convective cores 27%) and the convective rain rate 4.1 times the stratiform one, i.e. 0.24 (Schumacher & Houze 2003, J Climate 16,
// 1739-1756). Those two were not fitted to each other and they agree with a third figure from the same study that was not used here:
// 0.27 x 1 against 0.73 x 0.244 puts 40% of the rain in the stratiform part, which is what it measured. What is assumed, and is the same
// assumption the uniform rain made, is that the whole 50 km window is under the system at all when the record says rain fell; relaxing that
// needs a third, dry zone, for which no measurement was found. --storm-bg 0 is that end of it: bare ground between the cells.
let SRAIN = null, SRK = 1, SRX1 = null, SRX2 = null, SRY1 = null, SRY2 = null, SRHIST = null;
function stormRainField() {
  if (!(SOC.patchyRain && SOC.valley)) { SRAIN = null; SRK = 1; return; }
  used('patchyRain');
  const n = W * H, cyc = (W * 0.25) / Math.max(0.25, SOC.stormCellKm); // cells across the valley: a valley square is 250 m
  if (!SRAIN || SRAIN.length !== n) { SRAIN = new Float32Array(n); SRX1 = new Float64Array(W); SRX2 = new Float64Array(W); SRY1 = new Float64Array(H); SRY2 = new Float64Array(H); SRHIST = new Int32Array(256); }
  const sh = (windAt(0)[0] < 0 ? -1 : 1) * ((SOC.stormSpeedMs * 900) / 250) * tick, // squares the cells have travelled, at 15 minutes a step
    kA = (6.283 * cyc) / W, kB = (6.283 * cyc * 2) / (3 * W), ky = 0.4 * (cyc / 3);
  for (let x = 0; x < W; x++) { const a = kA * (x - sh), b = Math.sin(kB * (x + sh)); SRX1[x] = Math.sin(a) * b; SRX2[x] = Math.cos(a) * b; }
  for (let y = 0; y < H; y++) { SRY1[y] = Math.cos(ky * y); SRY2[y] = Math.sin(ky * y); }
  SRHIST.fill(0);
  for (let y = 0; y < H; y++) {
    const c = SRY1[y], s = SRY2[y];
    for (let x = 0; x < W; x++) {
      const p = 0.5 + 0.5 * (SRX1[x] * c + SRX2[x] * s); // sin(kA(x - sh) + ky*y) * sin(kB(x + sh)), written out so it costs no trigonometry per square
      SRAIN[y * W + x] = p;
      SRHIST[p <= 0 ? 0 : p >= 1 ? 255 : (p * 256) | 0]++;
    }
  }
  // the level that puts SOC.stormCover of the valley under a cell, read off the field's own distribution this step
  const want = Math.round(n * clamp(SOC.stormCover, 0, 1));
  let bin = 256, acc = 0;
  while (bin > 0 && acc < want) acc += SRHIST[--bin];
  const thr = bin / 256, bg = clamp(SOC.stormBg, 0, 1);
  let sum = 0;
  for (let i = 0; i < n; i++) { SRAIN[i] = SRAIN[i] >= thr ? 1 : bg; sum += SRAIN[i]; } // read back from the store, so the sum is of the numbers the field really holds
  if (!(sum > 0)) { SRAIN = null; SRK = 1; return; } // no cells and no rain between them: nothing to share out, so the rain stays as recorded
  SRK = n / sum; // the whole field now averages exactly 1: the recorded total is redistributed, not changed
}
function updateWeather() {
  updatePans();
  const n = W * H;
  for (let y = 0; y < H; y++) LIFT[y] = lift(y);
  for (let x = 0; x < W; x++) NIGHT[x] = isNightAt(x) ? 1 : 0;
  const VRAIN = SOC.valley ? (() => { const rec = VALLEY_FORCE[SOC.valleySeed % VALLEY_FORCE.length]; return rec.rain[vfIdx(rec.rain.length)] * SOC.valleyRainScale * vfRainK(rec) * orbitalK(); })() : 0;
  stormRainField(); // --patchy-rain: where the cells are this step (the area-average is untouched)
  // --ears (entry 270): in the valley the rain comes from a station record, and the model's own storm clouds almost never form there, so
  // it rained without thunder (entry 265: no lightning at all in 60 days). Rain in East Africa falls mostly in thunderstorms, and thunder
  // days follow the rainy seasons (Kenya 1987-2017: many in March-May and October-December, very few in June-August). So here lightning
  // follows the rain: cloud-to-ground strikes spread over the year in proportion to the rain falling, SOC.cgDensity strikes a km2 a year
  // (2: an assumption; satellite counts give about 10-30 flashes a km2 a year over much of East Africa, over 150 at the rift lakes, with
  // about a quarter reaching the ground; NASA LIS; Albrecht et al. 2016). Sound only: these strikes do not hurt or start fires (not yet tested).
  // --laws fire (entry 298): lightning is part of the weather, heard or not: before people, lightning lit the savanna's fires (natural fire
  // regime), mostly where the first storms meet dry grass. So with the fire laws on, strikes happen in the valley (also during the settling
  // year: the landscape's past fires), hit the ground (harm and fire by the strike rules) and are heard only with --ears.
  const lwF = LW('fire'), spinning = typeof SPINUP !== 'undefined' && SPINUP;
  if ((SOC.ears || lwF) && SOC.valley && VRAIN > 0 && typeof STRIKESND !== 'undefined' && (!spinning || lwF)) {
    const rec = VALLEY_FORCE[SOC.valleySeed % VALLEY_FORCE.length];
    if (!VLT || VLT.rec !== rec) { let m = 0; for (const v of rec.rain) m += v; VLT = { rec, m: m / rec.rain.length }; }
    let lam = (SOC.cgDensity * W * H * 0.0625 * VRAIN) / (VLT.m * SOC.valleyRainScale * vfRainK(rec) * orbitalK() * TY); // the strike count follows the rain, so the slow cycle must divide out here too
    for (; lam > 0; lam -= 1)
      if (lam >= 1 || rnd() < lam) {
        let sx = (rnd() * W) | 0, sy = (rnd() * H) | 0;
        // --patchy-rain: the strike falls where the storm is. How many strikes fall already follows the rain (above); where each one falls
        // was drawn flat over the whole valley, which was only possible because the rain was flat too (docs/CAUSE-AUDIT.md, fault 2). With
        // the cells there is something to draw from: the place is drawn in proportion to the rain on each square, by rejection against the
        // field's top value of 1. Cells take most of the strikes, and the ground between them still takes some - dry lightning striking away
        // from the rain is real and common, and it is where the first fires of a season start.
        if (SRAIN) { used('patchyLightning'); for (let k = 0; k < 64 && rnd() >= SRAIN[sy * W + sx]; k++) { sx = (rnd() * W) | 0; sy = (rnd() * H) | 0; } }
        if (SOC.ears && !spinning) STRIKESND.push({ x: sx, y: sy, a: null, L: LW('sound') ? LV(LAWS.rate.thunderDb1m) : 160, f: 100, k: 'thunder' });
        if (SOC.lightningReal || lwF) STRIKES.push({ x: sx, y: sy, t: tick, real: true }); // --lightning-real (entry 272) or the fire laws: it hits the ground
        if (globalThis.__SS) globalThis.__SS.lightning = (globalThis.__SS.lightning || 0) + 1;
      }
  }
  // rising air is patchy along each belt, and the patches drift over the days (refreshed now and then)
  if (!PATCH || tick % 8 === 0) {
    if (!PATCH) PATCH = new Float32Array(n);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++)
        PATCH[y * W + x] =
          0.5 +
          0.5 *
            Math.sin((6.283 * 3 * x) / W + tick / 70 + y * 0.4) *
            Math.sin((6.283 * 2 * x) / W - tick / 110);
  }
  const lwF2 = LW('fire') && SOC.valley && SOC.weatherYear; // entry 302: grass curing from the top soil
  if (lwF2 && (!TOPS || TOPS.length !== n)) { TOPS = new Float32Array(n); CURE = new Float32Array(n); for (let i = 0; i < n; i++) { TOPS[i] = MOIST[i]; CURE[i] = MOIST[i] < 0.42 ? 0.5 : 0; } }
  const topK = lwF2 ? SOC.soilCapMm / LV(LAWS.rate.topSoilMm) : 0, cureUp = lwF2 ? halfStep(LV(LAWS.rate.cureHalfDays) * 24 * 60) : 0, greenUp = lwF2 ? halfStep(LV(LAWS.rate.greenHalfDays) * 24 * 60) : 0;
  const lwH = LW('hydro'); // the water law's switch, the same for every square: once a step (speed, entry 297)
  for (let i = 0; i < n; i++) {
    const y = (i / W) | 0,
      night = NIGHT[i % W],
      T = cellT(i) - (night ? 4 : 0),
      patch = PATCH[i],
      // Convection: by day the sun heats the ground, the ground heats the air above it, and warm air
      // that is also moist is buoyant and rises fast — thunderstorms build on hot, humid afternoons.
      conv =
        night || water[i]
          ? 0
          : clamp((cellTemp(i, false) - 24) / 8, 0, 1.5) * clamp((HUM[i] / capacity(T) - 0.5) * 2, 0, 1),
      cap = capacity(T - LIFT[y] * (LIFT[y] > 0 ? 0.35 + 1.1 * patch : 1) - SLIFT[i] - OLIFT[i] - 18 * conv),
      warm = clamp(T / 30, 0, 1.2),
      dry = Math.max(0, 1 - HUM[i] / capacity(T));
    // evaporation: from open water, and from wet ground and plants
    if (liquid(i)) HUM[i] += 0.011 * warm * dry;
    else if (!water[i] && MOIST[i] > 0) {
      // shade under trees keeps the soil from drying out as fast
      const e = Math.min(MOIST[i], 0.004 * MOIST[i] * warm * dry * (1 - 0.4 * (tree ? tree[i] : 0)));
      HUM[i] += e;
      if (!(SOC.valley && SOC.weatherYear)) MOIST[i] -= e * 0.8; // --weather-year: the soil's water has its own balance below (entry 229)
    }
    // condensation: air holding more than it can makes cloud; clouds slowly vanish in dry air
    if (HUM[i] > cap) {
      const c = (HUM[i] - cap) * 0.3;
      HUM[i] -= c;
      CLD[i] += c;
    } else if (CLD[i] > 0) {
      const back = Math.min(CLD[i], (cap - HUM[i]) * 0.04);
      CLD[i] -= back;
      HUM[i] += back;
    }
    // rain (or snow) from heavy clouds
    let r = 0;
    // the valley: the globe's rain at Gona, times SOC.valleyRainScale (an assumption). Without --patchy-rain the same everywhere (50 km
    // under one weather system); with it, shared out over the moving cells, whose field averages exactly 1, so the recorded total is unchanged
    if (SOC.valley) r = SRAIN ? VRAIN * SRAIN[i] * SRK : VRAIN;
    else if (CLD[i] > 0.12) {
      r = (CLD[i] - 0.12) * 0.12;
      CLD[i] -= r;
    }
    RAIN[i] = r;
    CONV[i] = conv;
    // A thunderstorm: a towering cloud built by strong convection. Lightning comes from it.
    THUNDER[i] = conv > 0.25 && CLD[i] > 0.05 ? 1 : 0;
    // lightning reaches the ground anywhere under and around the storm, often kilometres from its core
    if (THUNDER[i] && rnd() < 0.015 * conv) {
      const sy = clamp(y + Math.round((rnd() * 2 - 1) * 1.5), 0, H - 1);
      STRIKES.push({ x: wx((i % W) + Math.round((rnd() * 2 - 1) * 1.5)), y: sy, t: tick });
      // --noises (entry 266): thunder. Simple spreading over-predicts how far it carries (thunder bends up and away), so its level is set
      // so that the sound physics gives the observed range: usually heard to about 15 km, up to about 25 km on a still night, rarely beyond
      // 20 km (Bureau of Meteorology; WMO cloud atlas): 110 dB at 1 m, 100 Hz.
      if (globalThis.__SS && !(typeof SPINUP !== "undefined" && SPINUP)) globalThis.__SS.lightning = (globalThis.__SS.lightning || 0) + 1; // diagnostics only
      if (SOC.noises && typeof STRIKESND !== 'undefined' && !(SOC.ears && typeof SPINUP !== "undefined" && SPINUP)) { const st = STRIKES[STRIKES.length - 1]; STRIKESND.push({ x: st.x, y: st.y, a: null, L: SOC.ears ? 160 : 110, f: 100, k: 'thunder' }); } // --ears: 160 dB at 1 m, about 120 dB at 100 m (near the channel 165-180 dB: Wikipedia, Thunder); its reach is cut by the shadow, not by a weak source
    }
    if (!water[i]) {
      // rain soaks in; water also slowly drains away deeper into the ground
      // --weather-year (entry 229): the old loss (0.0006 plus the evaporation above, set for a 288-step year) took about 21 times the soil's whole store a year at 35,040 steps, so rain could never build up. Now a bucket in real units: potential evaporation SOC.petMm a year (central Afar about 2000 mm, Copernicus 2024) taken from the store in proportion to how full it is, less under trees (0.4, as before); the store is SOC.soilCapMm mm; drainage only above 0.8 full, 20% of the excess a day (an assumption).
      const pet = lwH ? petStep(i) : 0; // --laws (entry 288): the weather's evaporation, the same for every store (hydro.js)
      const loss = lwH && SOC.valley && SOC.weatherYear ? (pet / SOC.soilCapMm) * MOIST[i] * (1 - 0.4 * (tree ? tree[i] : 0)) + (0.2 / DAY) * Math.max(0, MOIST[i] - 0.8) : SOC.valley && SOC.weatherYear ? (SOC.petMm / (SOC.soilCapMm * TY)) * MOIST[i] * (1 - 0.4 * (tree ? tree[i] : 0)) + (0.2 / DAY) * Math.max(0, MOIST[i] - 0.8) : 0.0006;
      const m = MOIST[i] + r * 1.2 - loss;
      // entry 319, the land's water books: rain comes in from outside the valley (the Gona record), and what the soil cannot hold runs off
      // or drains away. Every millimetre is recorded against where it came from or went, in millimetres over the whole valley.
      if (globalThis.__LW) {
        const cap = SOC.soilCapMm / (W * H);
        landWater('rainFromOutside', r * 1.2 * cap);
        landWater('evaporatedAndDrained', -Math.min(MOIST[i], loss) * cap);
        if (m > 1) landWater('ranOffTheSoil', -(m - 1) * cap);
        if (m < 0) landWater('soilWentDry', -m * cap); // the soil cannot go below empty: what the sums asked for was not there
      }
      MOIST[i] = clamp(m, 0, 1);
      if (lwF2) {
        // --laws fire (entry 302): the grass's own top soil (a small store: the same rain, the weather's evaporation) and its curing: dry top
        // soil and the grass cures toward fully dead over weeks (6-10 weeks from seed set to fully cured: CFA grassland curing guide); soaked
        // top soil and it greens up again within days. Fire reads the cured share (fire.js), not the deep root-zone store.
        TOPS[i] = clamp(TOPS[i] + r * 1.2 * topK - (lwH ? pet : SOC.petMm / TY) / LV(LAWS.rate.topSoilMm) * TOPS[i], 0, 1);
        const tgt = TOPS[i] < LV(LAWS.rate.cureBelow) ? 1 : TOPS[i] > LV(LAWS.rate.greenAbove) ? 0 : CURE[i];
        CURE[i] += (tgt - CURE[i]) * (tgt > CURE[i] ? cureUp : greenUp);
      }
      // rain that the soaked ground can't take pools into a puddle, which seeps away and evaporates
      if (!rock[i] && !pit[i]) {
        if (PANSON) {
          // --pans (entry 240): only low spots hold water; each takes the run-off of SOC.panCatch squares around it, and loses
          // SOC.panLossMm a day (open-water evaporation about 5.5 mm a day at a potential evaporation of 2000 mm a year, plus seepage:
          // an assumption) up to SOC.panMaxMm deep
          PW[i] = PANS[i] ? clamp(PW[i] + Math.max(0, m - 1) * (lwH ? LV(LAWS.rate.panCatch) : SOC.panCatch) - (lwH ? (pet * LV(LAWS.rate.openWaterFactor) + LV(LAWS.rate.seepClayMmDay) / DAY) / SOC.soilCapMm : SOC.panLossMm / SOC.soilCapMm / DAY), 0, ((lwH ? LV(LAWS.rate.panMaxMm) : SOC.panMaxMm) * PANS[i]) / 255 / SOC.soilCapMm) : 0; // deepest pans up to SOC.panMaxMm, the shallowest a few mm
        } else PW[i] = Math.max(0, PW[i] + Math.max(0, m - 1) - 0.006 - 0.008 * warm);
        PUD[i] = PW[i] > 0.1 ? 1 : 0;
      }
      // --tree-holes D (entry 261, off = 0): hollows in trees catch rain and hold it for weeks; chimpanzees at Tongo (no surface water)
      // drink from them with moss sponges (Lapuente et al. 2018 cite it). Squares with tree cover over 0.3 have holes; a soaking rain fills
      // them (about 10 mm of rain fills one) and a full hole lasts SOC.treeHoles days without rain (an assumption: no measured rate found).
      // --sand-streams (entry 276): a seasonal sandy stream bed fills from the rain its catchment sheds (about 20 mm of rain fills it, an
      // assumption) and its sand holds the water, emptying over SOC.sandDays days (seasonal rivers flow a few weeks a year but water seeps
      // through the sand well into the dry season: Sheldrick Trust, Tiva River; Tsavo Trust; no measured duration found)
      if (SAND !== null && SAND[i]) SUB[i] = clamp(SUB[i] + (r * 1.2 * SOC.soilCapMm) * (lwH ? LV(LAWS.rate.sandCatch) / LV(LAWS.rate.sandStoreMm) : 1 / 20) - (lwH ? (pet * LV(LAWS.rate.sandShield) + LV(LAWS.rate.seepSandMmDay) / DAY) / LV(LAWS.rate.sandStoreMm) : 1 / (SOC.sandDays * DAY)), 0, 1);
      if (SEEP !== null && SEEP[i] > 0) SEEP[i]--;
      // Entry 347 (the owner, 23 Dec 2026: "so build them if they are not there"): the fork here is RETIRED. How long a hole holds water was
      // a hand-set count of days on the old side (1 / (SOC.treeHoles * DAY)) and a derivation on the laws side; a quantity with two answers.
      // Only the derivation remains: the water leaves by the same evaporation law as every other open store, over the hole's own measured
      // depth. SOC.treeHoles now only says WHETHER a square has holes, not how long they last. holeDepthMm carries the measurement (3-32 cm
      // surveyed) and holeShade the shelter; at the sheltered end of both a deep hole lasts about 116 days, which is the "sometimes sustain
      // water throughout dry seasons" the tree-hole literature reports, reached without being fitted to it.
      if (TH !== null && tree && tree[i] > 0.3) TH[i] = clamp(TH[i] + (r * 1.2 * SOC.soilCapMm) * (LV(LAWS.rate.holeCatch) / LV(LAWS.rate.holeDepthMm)) - (pet * LV(LAWS.rate.holeShade)) / LV(LAWS.rate.holeDepthMm), 0, 1);
    }
  }
  STRIKES = STRIKES.filter((b) => tick - b.t < 6);
  if (SOC.valley) return valleyForce(); // entry 117: a 50 km valley lies under one weather system: its air is the globe's air at Gona, relaxed toward it every step (no drifting storms, advection or mixing)
  moveStorms();
  advect(HUM, TMP1);
  advect(CLD, TMP1);
  diffuse(HUM, TMP1, 0.08);
  diffuse(CLD, TMP2, 0.05);
}

// what the weather is doing at a cell, for people watching
const raining = (i) => RAIN[i] > 0.002;
const snowing = (i) => raining(i) && cellT(i) < 0;
const stormy = (i) => THUNDER && THUNDER[i] === 1;
// how well plants grow with this much water in the ground
const wetness = (i) => (water[i] ? 1 : clamp(0.5 + MOIST[i] * 1.25, 0, 1));
// drinkable water at a cell: open (unfrozen) water, or a puddle
const drinkable = (i) => (liquid(i) && !salt[i]) || PUD[i] === 1 || (SPRING !== null && SPRING[i] === 1) || (TH !== null && TH[i] > 0.05) || (SAND !== null && (SUB[i] > 0.9 || SEEP[i] > 0)); // --sand-streams: flowing after rain, or a dug scoop hole
// a drink from a tree hole only (no open water, pan or spring within reach): sponged up a little at a time
const treeHoleOnly = (i) => TH !== null && TH[i] > 0.05 && !((liquid(i) && !salt[i]) || PUD[i] === 1 || (SPRING !== null && SPRING[i] === 1));

// The valley's weather (entry 117, docs/design/valley-spec.md; V1b): humidity and cloud relax toward the globe's recorded values at the square that holds Gona (src/valleyforce.js, made by
// tools/analysis/record-gona-weather.js); what makes one place wetter than another is local: the river and wet ground evaporate, shade, slopes lift (the code above), and then the air relaxes back.
// The relaxation rate (SOC.valleyRelax, 0.2 a step: an assumption, nothing sourced) decides how far local evaporation can raise the humidity above the forcing.
function valleyForce() {
  const rec = VALLEY_FORCE[SOC.valleySeed % VALLEY_FORCE.length],
    t = vfIdx(rec.hum.length),
    h = rec.hum[t],
    c = rec.cld[t],
    k = SOC.valleyRelax,
    n = W * H;
  for (let i = 0; i < n; i++) {
    HUM[i] += k * (h - HUM[i]);
    CLD[i] += k * (c - CLD[i]);
  }
}
