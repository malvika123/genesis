// Genesis — Forests: where trees grow, how they spread and die back, and the fruit they bear.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// Trees need warmth and water over the long run. So forests grow thickest in the warm, rainy tropics
// (rainforest), as broadleaf woods in the mild middle latitudes, and as pine forest where it is cold —
// up to a treeline on the mountains, beyond which it is too cold for any tree. Deserts, beaches and
// bare rock stay open. Over years a forest thickens when the soil is moist and thins in a drought.
//
// For the creatures, trees give fruit (food for people), shelter from rain and wind, places to hide,
// and they shade out the grass below and slow you down.

let tree, // how thick the forest is in each cell, 0 … 1
  fruit, // ripe fruit on those trees
  tcap, // the most forest the climate there can carry
  fkind; // 0 none, 1 pine, 2 broadleaf, 3 rainforest
const FOREST = ['', 'pine forest', 'woods', 'rainforest'];

// average temperature over the year at a cell (no season, no night), °C
function meanTemp(i) {
  const L = lat((i / W) | 0),
    a = Math.abs(L);
  return 28 - 40 * a ** 1.6 - LAPSE * Math.max(0, alt[i]);
}

function initForest() {
  const n = W * H;
  tree = new Float32Array(n);
  fruit = new Float32Array(n);
  tcap = new Float32Array(n);
  fkind = new Uint8Array(n);
  const patch = SOC.valley && SOC.openValley ? ((f) => (x, y) => f(x + OX, y + OY))(ofractal(10, 2, 0.5, OVSEED + 55)) : fractal(10, 2, 0.5); // natural clearings and glades (the open valley: by position)
  if (SOC.valley) return valleyTrees(patch);
  for (let i = 0; i < n; i++) {
    if (water[i] || rock[i] || pit[i]) continue;
    const y = (i / W) | 0,
      T = meanTemp(i),
      warm = clamp((T + 3) / 12, 0, 1), // the treeline: no trees where the year averages below about −3 °C
      wet = clamp((rainGuess(y) + 0.35 * Math.max(0, alt[i]) - 0.25) / 0.55, 0, 1),
      ground = ter[i] === 1 ? 0.12 : ter[i] === 2 ? 0.45 : 1;
    tcap[i] = warm * wet * ground * (0.45 + 0.75 * patch(i % W, y));
    tcap[i] = Math.min(1, tcap[i]);
    fkind[i] = tcap[i] < 0.08 ? 0 : T < 6 ? 1 : T > 20 && wet > 0.6 ? 3 : 2;
    tree[i] = tcap[i] * (0.75 + 0.25 * rnd()) * (MOISTY ? clamp(0.3 + MOISTY[i] * 2.2, 0, 1) : 1);
    if (tree[i] < 0.05) tree[i] = 0;
  }
}

// --leaf-cal (entry 235, off): savanna trees put out new leaves on the season's calendar, in the late dry season about a month
// before the rains (Archibald & Scholes 2007, Kruger: tree green-up is best predicted by day length, 86% of events within a month;
// pre-rain green-up: Ryan et al. 2017), drawing on deep water, not on the topsoil. The cue is the record's own rain, averaged over
// its years, smoothed over 60 days, scaled to its peak and read 30 days ahead (the 30 and 60 days are my assumptions). Valley with
// --weather-year only.
let LEAFCUE = 0, LCC = null;
function leafCue() {
  if (!(SOC.leafCal && SOC.valley && SOC.weatherYear)) return 0;
  const rec = VALLEY_FORCE[SOC.valleySeed % VALLEY_FORCE.length];
  if (!LCC || LCC.rec !== rec) {
    const m = new Float64Array(288), n = new Float64Array(288);
    for (let i = 0; i < rec.rain.length; i++) { m[i % 288] += rec.rain[i]; n[i % 288]++; }
    for (let k = 0; k < 288; k++) m[k] /= n[k] || 1;
    const sm = new Float64Array(288), w = 24; // 60 days = about 47 record steps: +/- 24
    let mx = 0;
    for (let k = 0; k < 288; k++) { let s = 0; for (let d = -w; d <= w; d++) s += m[(k + d + 288) % 288]; sm[k] = s / (2 * w + 1); mx = Math.max(mx, sm[k]); }
    for (let k = 0; k < 288; k++) sm[k] = mx > 0 ? sm[k] / mx : 0;
    LCC = { rec, sm };
  }
  const k = (Math.floor((tick * 288) / TY) + 24) % 288; // 30 days ahead
  return LCC.sm[k];
}

function updateForest() {
  LEAFCUE = leafCue();
  const n = W * H;
  if (SOC.youngLeaves || SOC.termites) updateDiet();
  // slow change: every few steps, each forest moves toward what the climate and the soil allow
  if (tick % 8 === 0) {
    const lwP = LW('plants'), wyF = SOC.weatherYear ? 288 / TY : 1, // the same for every square: once (speed, entry 297)
      upT = lwP ? plantStep(LV(LAWS.rate.treeRiseDays), 8) : 0.003 * wyF, downT = lwP ? plantStep(LV(LAWS.rate.treeFallDays), 8) : 0.006 * wyF;
    for (let i = 0; i < n; i++) {
      if (!tcap[i]) continue;
      const target = tcap[i] * clamp(0.3 + MOIST[i] * 2.2, 0, 1);
      tree[i] += (target - tree[i]) * (target > tree[i] ? upT : downT); // --laws (entry 289): the plant growth law (plants.js) // --weather-year (entry 229): these rates were set for a 288-step year; in a 35,040-step year the same numbers made forest regrow in a month and thin in a fortnight
      if (tree[i] < 0.02) tree[i] = 0;
    }
  }
  // fruit ripens on trees in the warm, growing part of the year, and slowly rots away.
  // The fruit calendar (entry 89; --fruit-follows-warmth: the old rule): in savanna woodland, fruit is most plentiful when the rains
  // stop and scarcest late in the rains (Issa: Piel et al. 2017). Ripening follows the dryness of each month of a real station's year
  // (Uvinza, FRUITCAL), mirrored by hemisphere, on the life clock; ripe fruit hangs about SOC.fruitHang of a year; ripening is scaled
  // so that, uneaten, the year's mean standing fruit is as before (only its timing changes).
  const cal = SOC.fruitCal,
    keep = cal ? Math.exp(-1 / (SOC.fruitHang * TY)) : 0.9995,
    rip = cal ? (1 - keep) / (1 - 0.9995) : 1,
    mS = cal ? fruitMonth(false) : 0,
    mN = cal ? fruitMonth(true) : 0;
  for (let i = 0; i < n; i++) {
    if (tree[i] < (SOC.coverCut > 0 ? SOC.coverCut : 0.25) || water[i]) { // --valley-cover-cut (entry 250): the 0.25 was set for the globe's 3 km squares (a forest); in a 250 m square a few trees count
      // entry 314: this deleted the fruit standing there outright - the largest leak the plant books found (about 440 units a month).
      // A tree that dies or sheds drops its fruit; it does not take it away. So it goes to the ground, or is at least named as lost there.
      if (fruit[i] > 0) {
        if (SOC.fallenFruit && FALLEN && !water[i]) { FALLEN[i] += fruit[i] * LV(LAWS.illness.fruitFallShare); FALLENT[i] = tick; plantLog('fruit', -fruit[i], 'leftTheTree'); plantLog('fruit', fruit[i] * LV(LAWS.illness.fruitFallShare), 'onTheGround'); }
        else plantLog('fruit', -fruit[i], 'treeGoneOrFlooded');
      }
      fruit[i] = 0;
      continue;
    }
    const g = growthAt(i),
      c = cal ? rip * (SOC.fruitSeasons ? ripeningOf(i, latOfRow((i / W) | 0) >= 0 ? mN : mS) : FRUITCAL[latOfRow((i / W) | 0) >= 0 ? mN : mS]) : 1;
    const was = fruit[i], grew = 0.0012 * c * tree[i] * Math.max(0, g - 0.3), left = was * (1 - keep);
    fruit[i] = Math.min(tree[i] * 0.7, fruit[i] * keep + grew);
    // --fallen-fruit (entry 313): ripe fruit leaving the tree used to vanish as a number. Much of it really falls, and apes eat it off the
    // ground - at Gombe chimpanzees move to the ground in the dry season to feed on fallen fruit. A share lands here still worth eating.
    // entry 314, the plant books: every gram is recorded against where it came from or went, and nothing leaves without a name.
    // what the tree built this step. It can be negative when thinning cover lowers the cap and the tree can no longer hold what it has:
    // that fruit drops, and must be recorded, not discarded (a Math.max(0, ...) here hid about 440 units a month from the books).
    const net = fruit[i] - (was - left);
    if (net >= 0) plantLog('fruit', net, 'ripened');
    else { plantLog('fruit', net, 'coverThinned'); if (SOC.fallenFruit && FALLEN) { FALLEN[i] += -net * LV(LAWS.illness.fruitFallShare); FALLENT[i] = tick; plantLog('fruit', -net * LV(LAWS.illness.fruitFallShare), 'onTheGround'); } }
    plantLog('fruit', -left, 'leftTheTree');
    if (SOC.fallenFruit && FALLEN && left > 0) {
      used('fallenFruit');
      const share = LV(LAWS.illness.fruitFallShare);
      FALLEN[i] += left * share;
      FALLENT[i] = tick;
      plantLog('fruit', left * share, 'onTheGround'); // still in the world, now underfoot
      plantLog('fruit', 0, 'canopyAnimals'); // the rest went to birds, monkeys and insects: out of a world that has none of them
    }
  }
}

// Uvinza's year (data/reference/uvinza-rain.csv, 1973-1989; checked against the file by tests/seasons.test.js): each month's share
// of the year's rain, January first. Its dryness (1 - share / the wettest month's share), averaged to 1 over the year, sets how fast
// fruit ripens that month: a real station's year as a labelled stand-in for the hominins' home (the owner, 16 Nov 2026; entry 88).
const UVINZA = [0.1350, 0.1111, 0.1541, 0.1437, 0.0371, 0.0013, 0.0013, 0.0042, 0.0128, 0.0671, 0.1619, 0.1705],
  FRUITCAL = (() => {
    const mx = Math.max(...UVINZA),
      d = UVINZA.map((s) => 1 - s / mx),
      m = d.reduce((u, v) => u + v, 0) / 12;
    return d.map((v) => v / m);
  })();
// --fruit-seasons (entry 508): each kind of fruit in its own time. The laws gave every kind a season (entry 327) that nothing read, so all of them,
// figs too, failed together when the rains began. The year's ripening of a kind is the same as before (each calendar averages 1); only its timing is its own.
// crops: every tree has its own clock. afterRains: ripe so many months after the rains end (April in Uvinza's year). Neither stated: the shared calendar.
function ripeningOf(i, m) {
  const K = typeof FRKIND !== 'undefined' && FRKIND && FRKIND[i] !== 255 ? LAWS.subst[LAWS.fruitKinds[FRKIND[i]]] : null;
  if (K && K.crops) {
    used('fruitSeasons');
    return 1 + Math.cos(2 * Math.PI * ((LV(K.crops) * (tick % TY)) / TY + hash2((i % W) + (typeof OX !== 'undefined' ? OX : 0), ((i / W) | 0) + (typeof OY !== 'undefined' ? OY : 0), 9091)));
  }
  if (K && K.afterRains) {
    const w = LV(K.ripeMonths), from = 4 + LV(K.afterRains) - w / 2; // its season, in months of Uvinza's year
    let share = 0;
    for (const y of [-12, 0, 12]) share += Math.max(0, Math.min(m + 1 + y, from + w) - Math.max(m + y, from)); // how much of this month lies in it
    return (share * 12) / w;
  }
  return FRUITCAL[m];
}
// which month of Uvinza's (southern) year it is: the world's southern midsummer (season() lowest, three quarters through the year)
// is about 21 December; the north is six months apart
function fruitMonth(north) {
  const p = (tick % TY) / TY,
    m = (((11.67 + (p - 0.75) * 12) % 12) + 12 + (north ? 6 : 0)) % 12;
  return Math.floor(m);
}
// how thick the trees are where a creature stands (0 if it is in the water)
// trees give cover; a cave gives more
// Branches piled high in one place keep off wind and rain and hide whoever is inside, as a brush shelter
// or windbreak does; a few lying about do nothing. (Only the possibility is given: nothing tells anyone to
// build one. More branches than ever fall naturally in one place — four — have to be carried there.)
const brush = (i) => (typeof stick === 'undefined' || !stick || !SOC.shelter ? 0 : Math.max(0, Math.min(0.8, (stick[i] - 4) / 8)));
const cover = (i) => (water[i] ? 0 : Math.max(cave[i] ? Math.max(tree[i], 0.9) : tree[i], brush(i)));

// The realistic diet (23 Nov 2026; docs/design/realistic-diet.md, docs/design/colour-eye-and-curiosity.md): young leaves and termites as real, patchy, seasonal foods that can be eaten down.
// YL: young leaves per square (0..1), a flush that follows the rains (target = tree cover x (0.15 + 0.85 x soil moisture): an assumption: young leaves come with new growth after rain) and
// grows back toward it (SOC.ylRate a step: an assumption), eaten down by feeding. TERM: termites a hand can reach per square (0..1): mounds stay for years, the supply is used up by eating and comes back within hours
// (SOC.termRate); the cap scales with the mound density over the square's area (SOC.moundDens per km2, an assumption: none sourced; a globe square is 9 km2, a valley square 0.0625 km2).
let YL = null,
  TERM = null,
  TERMCAP = null,
  // --termite-mounds (entry 514): the mounds standing on each square, the rain since the last dry season (mm) and the time since it last rained (steps)
  MOUND = null, SEASMM = null, RAINT = null;
const mmOf = (r) => r * SOC.soilCapMm * 1.2; // a step's rain in mm
// how near the surface the termites are: they come up into the holes the winged ones leave by as the rains add up, and go down when those have flown
function termUp(mm) {
  const L = LAWS.termites, best = LV(L.bestMm), end = LV(L.endMm), off = LV(L.offSeason);
  return Math.max(off, mm <= best ? mm / best : clamp((end - mm) / (end - best), 0, 1));
}
const winged = (i) => RAINT[i] < DAY && SEASMM[i] >= LV(LAWS.termites.flightFromMm) && SEASMM[i] < LV(LAWS.termites.endMm); // the day after rain in that season the winged ones are out and can be picked up
// can this one get at termites here? The winged ones by hand; the rest live behind walls as hard as brick, and only something thin and long in the hand reaches them
function termReach(a, i) {
  if (!SOC.termites || !TERM) return false;
  if (!SOC.mounds) return TERM[i] > 0.05;
  return TERM[i] > 1 && (a.hand === 2 || winged(i));
}
function initDiet() {
  const n = W * H;
  YL = new Float32Array(n);
  TERM = new Float32Array(n);
  TERMCAP = new Float32Array(n);
  MOUND = new Float32Array(n); SEASMM = new Float32Array(n); RAINT = new Float32Array(n).fill(1e6);
  const km2 = SOC.valley ? 0.0625 : 9;
  for (let i = 0; i < n; i++) {
    if (water[i] || rock[i]) continue;
    if (SOC.youngLeaves) YL[i] = tree[i] * 0.5;
    if (SOC.termites && SOC.mounds && ter[i] !== 1) {
      // mounds stand where they stand, by chance over the land (Poisson); TERM and TERMCAP are then grams of termites
      const m = LV(LAWS.termites.moundsKm2) * km2; let k = 0, p = Math.exp(-m), F = p; const u = rnd(); while (u > F && k < 60) { k++; p *= m / k; F += p; }
      MOUND[i] = k; TERMCAP[i] = k * LV(LAWS.termites.gramsPerMound); TERM[i] = TERMCAP[i] * termUp(0);
    } else if (SOC.termites && ter[i] !== 1) {
      TERMCAP[i] = Math.min(1, SOC.moundDens * km2 * 0.1) * (tree[i] < 0.7 ? 1 : 0.5) * (0.5 + 0.5 * rnd());
      TERM[i] = TERMCAP[i];
    }
  }
}
function updateDiet() {
  const n = W * H,
    // the same for every square this step: worked out once (speed, entry 297; the numbers are exactly as before)
    doYL = !!(YL && SOC.youngLeaves), lw = LW('plants'), cal = SOC.leafCal,
    litOn = !!(SOC.leafLitter && LITTER), leafKgM2 = litOn ? LV(LAWS.rate.leafAreaCrown) / LV(LAWS.subst.leaf.areaPerKg) : 0,
    ageK = litOn ? plantStep(LV(LAWS.rate.leafLifeMonths) * 30.4) : 0,
    upK = lw ? plantStep(LV(LAWS.rate.leafRiseDays)) : SOC.clkLeaf ? 1 / (30 * DAY) : SOC.ylRate,
    downK = lw ? plantStep(LV(LAWS.rate.leafFallDays)) : SOC.clkLeaf ? 1 / (15 * DAY) : 0.05;
  const dryK = LV(LAWS.termites.dryDays) * DAY, fillK = 24 / LV(LAWS.termites.refillHours) / DAY;
  let litShed = 0;
  for (let i = 0; i < n; i++) {
    if (doYL && tree[i] > 0.05) {
      const target = tree[i] * (0.15 + 0.85 * (cal ? Math.max(clamp(MOIST[i], 0, 1), LEAFCUE) : clamp(MOIST[i], 0, 1)));
      const yl0 = YL[i];
      YL[i] += (target - YL[i]) * (target > YL[i] ? upK : downK); // --env-clock (entry 233): young leaves follow the rains over weeks (30 days to regrow, 15 to drop: my assumption, no figure found)
      // --leaf-litter (entry 450): leaves the canopy lets go land on the ground under it, by weight, and lie there until they rot
      // (rotEverything, by the leaf's own decay). Before, a canopy thinning in the dry season simply lost them: nothing fell anywhere.
      // ASSUMPTION: the rise and fall of the young-leaf store, which follows the rains, stands for the whole canopy's leafing and shedding
      // (savanna trees shed most of their leaves in the dry season; Acacia-Commiphora stands can stand leafless for up to nine months).
      if (litOn && YL[i] < yl0 && !water[i]) { const kg = (yl0 - YL[i]) * leafKgM2; LITTER[i] += kg; litShed += kg; }
      // and old leaves die of age and fall all year, replaced by new growth (LAWS.rate.leafLifeMonths): the evergreen part of leaf fall
      if (litOn && !water[i]) { const kg = YL[i] * leafKgM2 * ageK; LITTER[i] += kg; litShed += kg; }
    }
    if (SOC.mounds && MOUND) {
      if (RAIN[i] > 0.002) { RAINT[i] = 0; } else if (++RAINT[i] > dryK) SEASMM[i] = 0;
      SEASMM[i] += mmOf(RAIN[i]);
      if (MOUND[i] > 0) { const top = TERMCAP[i] * termUp(SEASMM[i]); TERM[i] = Math.min(top, TERM[i] + top * fillK); if (SEASMM[i] > 0) used('termiteMounds:weighed'); }
    } else if (TERM && SOC.termites && TERMCAP[i] > 0 && TERM[i] < TERMCAP[i]) TERM[i] = Math.min(TERMCAP[i], TERM[i] + SOC.termRate * TERMCAP[i]);
  }
  if (litOn) { used('leafLitter:weighed'); if (litShed > 0) { used('leafLitter'); plantLog('leaf', litShed, 'shedByTrees'); if (globalThis.__LIT) globalThis.__LIT.shed = (globalThis.__LIT.shed || 0) + litShed; } }
}
// The valley's woody cover (entry 117, docs/design/valley-spec.md; V1c): from the statistics of the Gona record, not from the globe's latitude guess. Woody cover on the floodplain is registered as a range
// (SOC.valleyWoody, default 0.35: Cerling et al. 2011 found most eastern African hominin sites under 40%; Gona's floodplain about 50% grass: Quade et al. 2004; tested at 0.30 and 0.50);
// a gallery woodland strip (Ficus, Tamarix) along the river (Hadar pollen: secondary), dense (about 0.85) within 0.5 km of it; open acacia/Commiphora steppe on the terraces and valley sides at 0.6 of the
// floodplain's cover (an assumption). Patchiness from the same noise as the globe's glades. The scale is set so that the mean woody cover of the floodplain's non-gallery land equals the registered value.
function valleyTrees(patch) {
  const n = W * H,
    SQ = 0.25;
  let nearRiver = new Float32Array(n).fill(1e9);
  const q = [];
  for (let i = 0; i < n; i++) if (river[i]) (nearRiver[i] = 0), q.push(i);
  for (let qi = 0; qi < q.length; qi++) {
    const i = q[qi], x = i % W, y = (i / W) | 0;
    for (const [dx, dy] of NB8.slice(0, 4)) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || nx >= W || ny < 0 || ny >= H) continue;
      const j = ny * W + nx;
      if (nearRiver[j] > nearRiver[i] + 1) (nearRiver[j] = nearRiver[i] + 1), q.push(j);
    }
  }
  const zone = (i) => (nearRiver[i] * SQ <= 0.5 ? 2 : nearRiver[i] * SQ <= 3 ? 1 : 0), // 2 gallery strip, 1 floodplain, 0 terraces and sides
    base = new Float32Array(n);
  let sum = 0, cnt = 0;
  for (let i = 0; i < n; i++) {
    if (water[i] || rock[i] || pit[i]) continue;
    const y = (i / W) | 0, z = zone(i), ground = ter[i] === 2 ? 0.45 : 1;
    base[i] = ground * (0.45 + 0.75 * patch(i % W, y));
    if (z === 1) (sum += base[i]), cnt++;
  }
  const s = cnt ? SOC.valleyWoody / (sum / cnt) : 1;
  for (let i = 0; i < n; i++) {
    if (water[i] || rock[i] || pit[i]) continue;
    const z = zone(i), y = (i / W) | 0;
    // the open valley's plateau (above 1.2 km): montane woodland, more woody cover than the floodplain's terraces (VALLEY.montaneWoody, an assumption)
    tcap[i] = Math.min(1, z === 2 ? 0.85 * (0.8 + 0.2 * base[i]) : z === 1 ? s * base[i] : 0.6 * s * base[i] * (SOC.openValley && alt[i] > 1.2 ? VALLEY.montaneWoody : 1));
    fkind[i] = tcap[i] < 0.08 ? 0 : 3; // warm savanna woodland: the same fruit kind as the globe's at Gona
    tree[i] = tcap[i] * (0.75 + 0.25 * (SOC.openValley ? hash2((i % W) + OX, y + OY, OVSEED + 9) : rnd()));
    if (tree[i] < 0.05) tree[i] = 0;
  }
}
