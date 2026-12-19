// Genesis — Fire: what burns, when it can catch, what starts it, how it spreads, and how it goes out.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// Fire needs three things — fuel, heat and oxygen (the fire triangle) — and in the open the air always
// supplies the oxygen. So here fire comes down to fuel, how dry that fuel is, and something hot enough
// to light it:
//
//   Fuel      grass (fine fuel, catches and burns fast), trees (burn slowly, for longer), fallen sticks.
//   Dryness   wet fuel will not catch. Dryness follows the soil moisture (drought), falls to nothing in
//             rain, and drops when the air is humid; frozen ground hardly burns.
//   Ignition  in nature mostly lightning — above all "dry lightning", from storms that bring little rain
//             over dry land. Only a small share of strikes light anything, and a strike can smoulder
//             for a day before it flares up. Very rarely, sparks from rocks falling on steep, dry slopes.
//             (This world has no volcanoes, so no volcanic fires.) Later, perhaps, people: sparks struck
//             from pyrite with a stone (the oldest evidence of fire-making, about 400,000 years old,
//             includes pyrite; flint struck on flint alone makes sparks too weak to light anything), or
//             long, patient rubbing of dry wood.
//   Spread    fastest with the wind and uphill, through dry, plentiful fuel; water and bare rock stop it;
//             rain puts it out.
//
// After a fire, the ground is burnt; grass grows back from its roots, trees take years. Nuts on the
// ground are roasted and an animal caught in the fire is cooked — food that early humans found
// after wildfires, long before they could make fire themselves.

let FIRE, // how fiercely each square is burning, 0 … 1
  SMOL, // steps a lightning strike will smoulder before it flares up or dies
  BURNT, // how freshly burnt the ground is, 1 … 0
  COOK, // food cooked by fire lying there: roasted nuts, a cooked carcass
  BURNING = []; // the squares on fire now
let fireStats = { lit: 0, burned: 0 };

function initFire() {
  const n = W * H;
  FIRE = new Float32Array(n);
  SMOL = new Uint16Array(n);
  BURNT = new Float32Array(n);
  COOK = new Float32Array(n);
  BURNING = [];
  fireStats = { lit: 0, burned: 0 };
}

// how much there is to burn in a square
const FL = (k, old) => (LW('fire') ? LV(LAWS.rate[k]) : old); // --laws (entry 290): fire's numbers from the laws
const fuelOf = (i) => (water[i] || rock[i] ? 0 : FL('fireGrassLoad', 0.7) * food[i] + (SOC.fireClock ? FL('fireTreeLoad', 0.2) : 1.2) * tree[i] + FL('fireStickLoad', 0.08) * stick[i]);
// how dry its grass and wood are, 0 (soaked) … 1 (tinder-dry)
// --laws (entry 293): fuel moisture and its damping of fire, by the standard fire physics. Dead grass settles toward an equilibrium moisture
// set by air humidity and temperature (Simard 1968, as in the US fire-danger rating system); the cured share of the grass rises as the soil
// dries; green blades hold far more water. Fire is damped as fuel moisture nears the moisture of extinction (Rothermel 1972:
// 1 - 2.59 r + 5.11 r^2 - 3.52 r^3, r = moisture / extinction moisture), and goes out at it.
function emcDead(rh, T) {
  const H = rh * 100;
  const e = H < 10 ? 0.03229 + 0.281073 * H - 0.000578 * H * T : H < 50 ? 2.22749 + 0.160107 * H - 0.01478 * T : 21.0606 + 0.005565 * H * H - 0.00035 * H * T - 0.483199 * H;
  return Math.max(0.01, e / 100);
}
function fuelDamp(i, struck) {
  if (water[i] || (RAIN[i] > 0.002 && !struck)) return 0; // entry 302: a lightning strike meets the fuel as it was before the shower (below)
  const T = cellT(i), rh = clamp(HUM[i] / capacity(T), 0, 1),
    cured = typeof CURE !== 'undefined' && CURE && SOC.valley && SOC.weatherYear ? CURE[i] : clamp((0.42 - MOIST[i]) / 0.22, 0, 1), // entry 302: the grass's own curing
    cc = typeof CURE !== 'undefined' && CURE && SOC.valley && SOC.weatherYear;
  if (cc) {
    // entry 302: the dead grass's moisture (Simard) damps it by Rothermel, and the cured share scales it by the grassland curing coefficient
    // fitted to field fires (Cruz et al. 2015: 1.036 / (1 + 103.99 exp(-0.0996 (C - 20))), C in %): almost no spread below about 30%
    // cured, about a sixth at 50%, most of it from about 80%. Averaging green and dead moisture by weight (below) left grass unburnable
    // until it was more than about 93% cured.
    const r = Math.min(1, emcDead(rh, T) / LV(LAWS.rate.fireMx)), C = cured * 100;
    return r >= 1 ? 0 : clamp(1 - 2.59 * r + 5.11 * r * r - 3.52 * r * r * r, 0, 1) * clamp(1.036 / (1 + 103.99 * Math.exp(-0.0996 * (C - 20))), 0, 1);
  }
  const m = cured * emcDead(rh, T) + (1 - cured) * LV(LAWS.rate.liveGrassMoisture),
    r = Math.min(1, m / LV(LAWS.rate.fireMx));
  return r >= 1 ? 0 : clamp(1 - 2.59 * r + 5.11 * r * r - 3.52 * r * r * r, 0, 1);
}
function dryness(i) {
  if (LW('fire')) return fuelDamp(i);
  if (water[i] || RAIN[i] > 0.002) return 0;
  let d = clamp((0.42 - MOIST[i]) / 0.22, 0, 1);
  const rh = HUM[i] / capacity(cellT(i));
  d *= clamp((0.95 - rh) / 0.5, 0, 1);
  if (cellT(i) < 0) d *= 0.3;
  return d;
}
// fallen sticks dry out within hours unless it is raining: a fire of sticks can burn on damp ground
// (entry 78, step 2) dead wood takes up and loses water with the air's humidity: dry in dry air, damp in humid air, wet in rain
// (equilibrium moisture of dead fuels follows relative humidity: Simard 1968; Wood Handbook). The same humidity response as dry grass
// (dryness, above), between 0.1 (wet) and 0.85 (dry). --fixed-stick-dryness: the old rule (0.85 unless it is raining)
const stickDry = (i) => {
  if (RAIN[i] > 0.002) return 0.1;
  if (!SOC.stickHumid) return 0.85;
  const rh = HUM[i] / capacity(cellT(i));
  return 0.1 + 0.75 * clamp((0.95 - rh) / 0.5, 0, 1);
};

function ignite(i, f = 0.12) {
  if (water[i] || rock[i] || fuelOf(i) < 0.04) return false;
  if (!FIRE[i]) {
    BURNING.push(i);
    fireStats.lit++;
  }
  FIRE[i] = Math.max(FIRE[i], f);
  return true;
}

function updateFire() {
  const n = W * H;
  // lightning: a strike on fuel may light it now if it is dry, or smoulder for a while
  for (const b of STRIKES) {
    if (b.t !== tick) continue;
    const i = b.y * W + b.x;
    if (fuelOf(i) < 0.06) continue;
    // each strike here stands for the many real flashes of a storm, so on dry fuel one often catches
    // --lightning-real (entry 272): one real strike, not a storm's worth: it lights dry fuel with chance SOC.lightIgn x dryness (0.01: an
    // assumption; no per-strike figure for African savanna found; lightning lights about a third of southern African wildfires, people
    // the rest today, and lightning fires come when the lightning peak meets dry fuel: Nature Geoscience 2023)
    // --laws fire (entry 302): in the valley the station's rain falls on every square at once, so every strike lands in rain and the rule
    // 'raining: nothing burns' let no strike ever catch. Storms are patchy and much lightning strikes outside the rain core; dead grass takes
    // up water over about an hour (1-hour fuels). So a strike meets the fuel as it was before the shower; rain still cuts the chance (x0.3)
    // and the smoulder rule below lets a damp strike flare up later in dry weather.
    const d = LW('fire') && b.real ? fuelDamp(i, true) : dryness(i),
      p = (b.real ? (LW('fire') ? LV(LAWS.rate.lightIgnition) : SOC.lightIgn) : 0.6) * d * (RAIN[i] > 0.008 ? 0.3 : 1);
    if (rnd() < p) {
      if (d > 0.4) ignite(i, 0.15);
      else SMOL[i] = DAY;
    }
  }
  // smouldering strikes flare up in dry, sunny weather, or die out in the rain
  if (tick % 4 === 0)
    for (let i = 0; i < n; i++) {
      if (!SMOL[i]) continue;
      SMOL[i] = Math.max(0, SMOL[i] - 4);
      if (RAIN[i] > 0.002) SMOL[i] = 0;
      else if (dryness(i) > 0.5 && rnd() < 0.06) {
        SMOL[i] = 0;
        ignite(i, 0.1);
      }
    }
  // very rarely, rocks tumbling down a steep, dry slope strike sparks into dry grass
  if (tick % 8 === 0)
    for (let k = 0; k < 4; k++) {
      const i = (rnd() * n) | 0,
        x = i % W,
        y = (i / W) | 0;
      let steep = 0;
      for (const [dx, dy] of MV)
        if (inb(x, y + dy)) steep = Math.max(steep, alt[idx(x + dx, y + dy)] - alt[i]);
      if (steep > 0.6 && dryness(i) > 0.7 && rnd() < 0.002) ignite(i, 0.1);
    }
  // burning: fire grows toward what its fuel and dryness allow, eats its fuel, and spreads
  const next = [],
    cur = BURNING;
  BURNING = []; // squares lit during this step gather here, and start burning next step
  for (const i of cur) {
    let f = FIRE[i];
    if (!f) continue;
    const fuel = SOC.fireClock ? FL('fireGrassLoad', 0.7) * food[i] + FL('fireStickLoad', 0.08) * stick[i] : fuelOf(i), // --fire-clock: a surface fire lives on grass and litter; with the grass gone a tree square does not smoulder on
      grassWood = FL('fireGrassLoad', 0.7) * food[i] + (SOC.fireClock ? FL('fireTreeLoad', 0.2) : 1.2) * tree[i], // --fire-clock: a savanna surface fire is carried by grass; trees add little fuel (crown fires are rare)
      d = dryness(i),
      // the fire a square's fuel can carry: grass and trees by how dry they are, sticks almost always
      can = Math.min(1, grassWood * d + FL('fireStickLoad', 0.08) * stick[i] * stickDry(i));
    f += (SOC.fireClock ? FL('fireFollow', 0.7) : 0.2) * (can - f); // --fire-clock (entry 232): a square's fire follows its fuel within a step or two, as a passing front does
    if (RAIN[i] > 0.004) f -= 0.4;
    else if (RAIN[i] > 0.002) f -= 0.15;
    // it burns what is there: grass fast, trees slowly, sticks one by one
    food[i] = Math.max(0, food[i] - (SOC.fireClock ? FL('fireGrassBurn', 0.5) : 0.08) * f); // --fire-clock: grass in a 250 m square burns out in about two 15-minute steps (spread 0.12-0.14 m/s: Lamto savanna, Ivory Coast)
    tree[i] = Math.max(0, tree[i] - (SOC.fireClock ? FL('fireTreeBurn', 0.005) : 0.02) * f); // --fire-clock: most savanna trees survive a grass fire: top-killed, then resprout (Laikipia, Kenya); the cover lost here is the smaller trees
    if (stick[i] && rnd() < 0.12 * f) stick[i]--;
    // fruit burns; nuts on the ground roast in it
    fruit[i] = 0;
    if (nut[i] > 0.02) {
      COOK[i] += nut[i] * 0.6;
      nut[i] = 0;
    }
    BURNT[i] = 1;
    if (f < 0.03 || fuel < 0.03) {
      FIRE[i] = 0;
      continue;
    }
    FIRE[i] = f;
    next.push(i);
    // --laws sound (entry 299): fire crackles; heard by every animal by its own ears (with --ears), louder the fiercer it burns
    if (SOC.ears && LW('sound') && typeof STRIKESND !== 'undefined' && !(typeof SPINUP !== 'undefined' && SPINUP)) STRIKESND.push({ x: i % W, y: (i / W) | 0, a: null, L: LV(LAWS.rate.fireCrackleDb1m) + 10 * Math.log10(Math.max(0.05, f)), f: LV(LAWS.rate.fireCrackleHz), k: 'fire' });
    // spreading to the squares around: with the wind and uphill, into dry fuel
    const x = i % W,
      y = (i / W) | 0,
      [u, v] = windAt(y),
      ws = Math.hypot(u, v) || 1;
    for (const [dx, dy] of MV) {
      const Y = y + dy;
      if (Y < 0 || Y >= H) continue;
      const j = idx(x + dx, Y);
      if (FIRE[j] || water[j] || rock[j]) continue;
      const fj = Math.min(1, FL('fireGrassLoad', 0.7) * food[j] + (SOC.fireClock ? FL('fireTreeLoad', 0.2) : 1.2) * tree[j]),
        L = Math.hypot(dx, dy),
        along = (u * dx + v * dy) / (ws * L), // +1 straight downwind
        windF = 1 + 2 * Math.max(-0.4, along) * Math.min(1, ws / 0.25),
        slopeF = 1 + clamp((alt[j] - alt[i]) * 3, -0.5, 1.5),
        p = (SOC.fireClock ? FL('fireSpread', 0.25) : 0.12) * f * fj * dryness(j) * windF * slopeF; // --fire-clock: with squares burning for two steps instead of thirty, the chance per step to light a neighbour is raised so the front still travels about half a square a step downwind
      if (rnd() < p) ignite(j, 0.1);
    }
  }
  // newly lit squares join the fire
  const lit = new Set(next);
  for (const i of BURNING) if (FIRE[i] && !lit.has(i)) next.push(i);
  BURNING = next;
  // burnt ground slowly greens again; cooked food rots or is carried off by scavengers
  if (tick % 4 === 0)
    for (let i = 0; i < n; i++) {
      if (BURNT[i]) BURNT[i] = BURNT[i] > 0.01 ? BURNT[i] * 0.99 : 0;
      if (COOK[i]) COOK[i] = COOK[i] > 0.01 ? COOK[i] * 0.98 : 0;
    }
  fireStats.burned += BURNING.length;
}

// the warmth (and light) of fire within reach of a square: its own fire, or one next to it
function fireNear(x, y) {
  let w = 0;
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      if (!inb(x, y + dy)) continue;
      const f = FIRE[idx(x + dx, y + dy)];
      if (f) w = Math.max(w, dx || dy ? f * 0.5 : f);
    }
  return w;
}
