// Genesis — Trees as things (docs/design/real-trees.md, step 1; the owner, 28 Dec 2026).
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// One source for every tree. Until now the simulation held only a tree cover per 250 m square and a flag "up", while the 3D page drew
// trees of its own that the simulation never knew (the owner: "why simulation is different from ui? it shouldn't be"). From here the
// page draws the trees this file gives, and the simulation's climbers will use the same trees (steps 2-4).
//
// What a tree is, from measurements (each an assumption where the source is not Pliocene Hadar, which none can be):
//  - where and how many: a square's cover is the share of its ground under crowns; it is divided into 10 m patches (25 a side, the page's
//    grid), and a patch holds a tree with chance cover x 100 m2 / the mean crown area, so the crowns add up to the cover.
//  - crown diameter: Kenyan trees outside forests, 8.1 +/- 3.7 m along the long axis and 7.2 +/- 3.4 m across (Alimo et al. 2026, ESSD
//    preprint essd-2026-756, Table 4 p. 17); drawn lognormal, mean 7.65 m, sd 3.5 m, kept within the measured 1.2-27 m.
//  - trunk diameter from the crown: DBH (cm) = 2.654 x crown area (m2)^0.530 at Turkana EPZ, the driest Acacia site in that dataset (Table 5
//    p. 19, R2 0.72); the Kenya-wide fit is 4.3136 x CA^0.4596 (Table 6). Real trunks scatter round the fit: its error, RMSE 28.8%, is
//    added as a lognormal spread (without it, trunk followed crown with r 0.96 against the measured 0.74).
//  - height: 8.8 +/- 3.6 m (Kenya, Table 4), lognormal, 1.5-27 m, tied to the crown with the Kenyan correlation of crown area with height,
//    r = 0.37 (Fig. 5 p. 15; a Pearson r on the raw numbers, used here on the logs - an approximation). Drawn independently, tall poles with
//    small tops came out that the data do not show so often.
//  - the dataset is trees outside forests on restoration land (farms and planted trees among them), not wild savanna: its sizes stand in for
//    Hadar's trees, which no measurement can give.
//  - first branch: 0.46 of the height - the ratio in savanna chimpanzees' nesting trees, 8.11 m of 17.69 m (Hernandez-Aguilar, Moore &
//    Stanford 2013, Table I p. 983). Those are trees chosen for sleeping, so this is an assumption for all trees.
//  - main limbs: an acacia forks into 3, a round-crowned tree into 4 (the page's drawing; no source). Leonardo's rule - the cross-section is
//    kept at a fork, roughly, with scattered data (Eloy 2011, Phys Rev Lett 107:258101) - gives each limb's base diameter DBH / sqrt(n).
//    Each limb reaches out to the crown's edge.
//  - which kind: acacia on the open floor, round-crowned trees by rivers and on the plateau and one in four elsewhere (Hadar pollen has both;
//    Bonnefille et al. 2004). The share is the page's drawing choice, kept.
// A tree is fixed by its absolute place (the open valley's OX, OY), so it stands in the same spot whatever window is watched.

const TREES = {
  patchM: 10, // the page's tree patches, m
  minCover: 0.02, // below this cover a square holds no tree here (about 20 trees per square at 2%)
  perSide: 25, // patches per 250 m square side
  crownMeanM: 7.65,
  crownSdM: 3.5,
  crownMinM: 1.2,
  crownMaxM: 27,
  heightMeanM: 8.8,
  heightSdM: 3.6,
  heightMinM: 1.5,
  heightMaxM: 27,
  heightCrownR: 0.37, // Kenya, Fig. 5
  dbhA: 2.654, // cm per (m2)^b, Turkana EPZ
  dbhB: 0.53,
  dbhScatter: 0.288, // Turkana EPZ RMSE%
  firstBranchShare: 0.46,
  limbs: { acacia: 3, round: 4 },
};
// the mean crown area of the lognormal crown diameter: E[pi d^2 / 4] = pi / 4 (mean^2 + sd^2)
const TREE_CROWN_AREA = (Math.PI / 4) * (TREES.crownMeanM ** 2 + TREES.crownSdM ** 2);

// the page's patch hash (ui/valley3d.js fh), kept so the trees stand where they stood
const treeHash = (a, b, s) => {
  let h = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(s, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
// a standard normal number from two of the place's own numbers (Box-Muller), and a lognormal of a given mean and sd from it
const treeZ = (u1, u2) => Math.sqrt(-2 * Math.log(Math.max(1e-12, u1))) * Math.cos(2 * Math.PI * u2);
function treeLogn(mean, sd, z, lo, hi) {
  const s2 = Math.log(1 + (sd * sd) / (mean * mean)),
    mu = Math.log(mean) - s2 / 2;
  return Math.min(hi, Math.max(lo, Math.exp(mu + Math.sqrt(s2) * z)));
}

// The tree in one 10 m patch, or null. i: the window square; gxA, gzA: the patch's absolute coordinates (square x 25 + patch).
function treeAt(i, gxA, gzA) {
  if (typeof tree === 'undefined' || !tree || water[i]) return null;
  const cover = tree[i];
  if (cover < TREES.minCover) return null;
  const p = Math.min(0.95, (cover * TREES.patchM * TREES.patchM) / TREE_CROWN_AREA);
  if (treeHash(gxA, gzA, 1) >= p) return null;
  const zc = treeZ(treeHash(gxA, gzA, 21), treeHash(gxA, gzA, 22)),
    r = TREES.heightCrownR,
    zh = r * zc + Math.sqrt(1 - r * r) * treeZ(treeHash(gxA, gzA, 23), treeHash(gxA, gzA, 24)),
    cd = treeLogn(TREES.crownMeanM, TREES.crownSdM, zc, TREES.crownMinM, TREES.crownMaxM),
    h = treeLogn(TREES.heightMeanM, TREES.heightSdM, zh, TREES.heightMinM, TREES.heightMaxM),
    ca = (Math.PI / 4) * cd * cd,
    sc = TREES.dbhScatter,
    dbh = (TREES.dbhA * Math.pow(ca, TREES.dbhB) * Math.exp(sc * treeZ(treeHash(gxA, gzA, 25), treeHash(gxA, gzA, 26)) - (sc * sc) / 2)) / 100, // m
    x = i % W,
    y = (i / W) | 0,
    plateau = alt[i] > 1.2,
    nearRiver = river[i] || (x > 0 && river[i - 1]) || (x < W - 1 && river[i + 1]),
    kind = !nearRiver && !plateau && treeHash(gxA, gzA, 7) < 0.75 ? 'acacia' : 'round',
    n = TREES.limbs[kind];
  return {
    kind,
    u: (gxA - Math.floor(gxA / TREES.perSide) * TREES.perSide + 0.2 + 0.6 * treeHash(gxA, gzA, 2)) / TREES.perSide, // place in the square, 0-1
    v: (gzA - Math.floor(gzA / TREES.perSide) * TREES.perSide + 0.2 + 0.6 * treeHash(gxA, gzA, 3)) / TREES.perSide,
    heightM: h,
    crownM: cd,
    dbhM: dbh,
    firstBranchM: TREES.firstBranchShare * h,
    limbs: n,
    limbBaseM: dbh / Math.sqrt(n), // Leonardo's rule at the first fork
    limbReachM: cd / 2,
    yaw: treeHash(gxA, gzA, 5) * 6.283,
    tint: 0.85 + 0.3 * treeHash(gxA, gzA, 6),
  };
}
// all trees of a window square (x, y), as the page and the simulation see them
function treesIn(x, y) {
  const i = y * W + x,
    out = [],
    ax = (typeof OX !== 'undefined' ? OX : 0) + x,
    az = (typeof OY !== 'undefined' ? OY : 0) + y;
  for (let v = 0; v < TREES.perSide; v++)
    for (let u = 0; u < TREES.perSide; u++) {
      const t = treeAt(i, ax * TREES.perSide + u, az * TREES.perSide + v);
      if (t) out.push(t);
    }
  return out;
}

// The bending law for a limb (step 3 will use it): a round limb of diameter d (m) holds a weight of kg at x m from where it joins only while
// the bending moment kg g x stays below the wood's strength times its section, MOR x pi d^3 / 32 (beam bending). MOR is the one wood law,
// LAWS.woodGreen (Wood Handbook Table 5-11a: green wood, its range spanning softwood and hardwood), at G from wood's declared density
// (LAWS.subst.wood, derived from its recipe). Returns how many times over the limb is loaded (under 1: it holds).
function limbLoad(dM, xM, kg) {
  const WG = LAWS.woodGreen,
    G = LV(LAWS.subst.wood.density) / 1000,
    morPa = LV(WG.morKPaPerG) * 1000 * Math.pow(G, LV(WG.morExp)),
    strengthNm = (morPa * Math.PI * dM * dM * dM) / 32;
  return (kg * 9.81 * xM) / strengthNm;
}

// ---------------------------------------------------------------------------------------------------------------------------------
// A body in a tree (--real-trees, entry 432). Steps 2-4 of docs/design/real-trees.md: where an ape is in its tree, and whether a
// climbing hunter can get to it. Laws in LAWS.inTree; every number there has its source or is marked an assumption.

// A limb's diameter at p m out from the fork: it thins as (length left to a virtual tip)^k (McMahon & Kronauer 1976), from its base
// diameter at the fork to a twig of tipM at the crown's edge.
function limbDiam(t, p) {
  const I = LAWS.inTree,
    k = LV(I.taperExp),
    d0 = t.limbBaseM,
    tip = Math.min(LV(I.tipM), d0 * 0.99),
    L = t.limbReachM,
    L0 = (L * Math.pow(tip / d0, 1 / k)) / (1 - Math.pow(tip / d0, 1 / k)); // the virtual tip beyond the real one
  return d0 * Math.pow((L + L0 - Math.min(p, L)) / (L + L0), k);
}
// How many times over the limb is loaded at its weakest point by bodies [[kg, x m out], ...]: at each point p the bending moment of every
// body beyond p (kg g (x - p)) against the wood's strength there (MOR pi d(p)^3 / 32, the one wood law). Under 1: it holds.
function limbRatio(t, loads) {
  const WG = LAWS.woodGreen,
    G = LV(LAWS.subst.wood.density) / 1000,
    mor = LV(WG.morKPaPerG) * 1000 * Math.pow(G, LV(WG.morExp));
  let worst = 0;
  const far = Math.max(...loads.map((l) => l[1]));
  for (let p = 0; p < far; p += 0.05) {
    let M = 0;
    for (const [kg, x] of loads) if (x > p) M += kg * 9.81 * (x - p);
    const d = limbDiam(t, p),
      r = M / ((mor * Math.PI * d * d * d) / 32);
    if (r > worst) worst = r;
  }
  return worst;
}
// The farthest out a body of kg can go on this limb, with others already on it, keeping the limb within its safety (LAWS.inTree.safety).
function farthestOut(t, kg, others) {
  const lim = 1 / LV(LAWS.inTree.safety);
  let best = 0;
  for (let x = 0.1; x <= t.limbReachM + 1e-9; x += 0.1) {
    if (limbRatio(t, [...(others || []), [kg, x]]) > lim) break;
    best = x;
  }
  return best;
}
// The tree an ape is in, from its absolute patch (kept on the ape as a.inTree = [gxA, gzA], so it is the same tree whatever window is watched)
function treeOf(a) {
  if (!a.inTree) return null;
  const x = Math.floor(a.inTree[0] / TREES.perSide) - (typeof OX !== 'undefined' ? OX : 0),
    y = Math.floor(a.inTree[1] / TREES.perSide) - (typeof OY !== 'undefined' ? OY : 0);
  if (x < 0 || y < 0 || x >= W || y >= H) return null;
  return treeAt(y * W + x, a.inTree[0], a.inTree[1]);
}
// An ape climbs: it looks at a few of the trees about it (LAWS.inTree.treesSeen) and takes the tallest, climbs to nest height, and goes
// out along a limb as far as the wood holds it and whatever it carries. Sets a.inTree, a.hM (m up), a.outM (m out along the limb), a.limb.
function climbInto(a, kg) {
  const ox = typeof OX !== 'undefined' ? OX : 0,
    oy = typeof OY !== 'undefined' ? OY : 0,
    i = a.y * W + a.x,
    n = Math.round(LV(LAWS.inTree.treesSeen));
  let best = null,
    at = null;
  for (let tries = 0, seen = 0; tries < 200 && seen < n; tries++) {
    const u = (rnd() * TREES.perSide) | 0,
      v = (rnd() * TREES.perSide) | 0,
      gx = (ox + a.x) * TREES.perSide + u,
      gz = (oy + a.y) * TREES.perSide + v,
      t = treeAt(i, gx, gz);
    if (!t) continue;
    seen++;
    if (!best || t.heightM > best.heightM) ((best = t), (at = [gx, gz]));
  }
  if (!best) return false;
  a.inTree = at;
  a.limb = (rnd() * best.limbs) | 0;
  a.hM = Math.max(best.firstBranchM, LV(LAWS.inTree.nestHeightShare) * best.heightM);
  a.outM = farthestOut(best, kg, []);
  return true;
}
// SLEEP STAGES AND FALLS (--falls-caused, 28 Dec 2026; the owner: "I don't want chance; everything has a cause"). Where a sleeper is in its
// sleep follows from how long it has slept (LAWS.sleepStage): each cycle runs light, then deep, then dreaming (REM) sleep, when the muscles
// go slack. The stage of a step is the stage at its middle; a REM window (about 20 minutes) is longer than a step (15), so every cycle has one.
// Returns 'light', 'deep' or 'rem', or null if not asleep.
function sleepStageOf(a) {
  if (!a.asleep || a.sleptAt === undefined) return null;
  const L = LAWS.sleepStage, C = LV(L.cycleMin), stepMin = 1440 / DAY,
    p = ((((tick - a.sleptAt) + 0.5) * stepMin) % C) / C;
  return p >= 1 - LV(L.remShare) ? 'rem' : p >= 1 - LV(L.remShare) - LV(L.deepShare) ? 'deep' : 'light';
}
// --night-wakings (entry 455): has a sleep cycle just ended for this sleeper? In several mammals, the rhesus monkey among them, dreaming (REM)
// sleep is followed by a brief waking (Snyder 1966). The cycle is the one already in the world (LAWS.sleepStage.cycleMin): no new number.
function cycleEnded(a) {
  if (!a.asleep || a.sleptAt === undefined) return false;
  const C = LV(LAWS.sleepStage.cycleMin), stepMin = 1440 / DAY, n = tick - a.sleptAt;
  return n > 0 && Math.floor((n * stepMin) / C) > Math.floor(((n - 1) * stepMin) / C);
}
// A slack body is held only where it rests against two things: in the crotch, back to the trunk and seat in the angle of the limb
// (within LAWS.inTree.forkM of the trunk). Out on a single limb nothing holds a body whose muscles have let go.
function heldWhenSlack(a) { return (a.outM || 0) <= LV(LAWS.inTree.forkM); }
// In the crotch, where the limb meets the trunk: where a climber arrives up the trunk, and where it comes back to from the limb (its choice: sim.js).
function settleInFork(a) {
  const t = treeOf(a);
  if (!t) return false;
  a.outM = 0;
  a.hM = t.firstBranchM;
  return true;
}
// Out along its limb, by its own choice, as far as the wood holds it and what it carries.
function goOutOnLimb(a, kg) {
  const t = treeOf(a);
  if (!t) return false;
  a.outM = farthestOut(t, kg, []);
  a.hM = Math.max(t.firstBranchM, LV(LAWS.inTree.nestHeightShare) * t.heightM);
  return true;
}
// How much of a body's health a fall from h metres takes: in a straight line with the height, as the energy of the fall (m g h) per kg.
function fallHurt(hM) { return (100 * hM) / LV(LAWS.inTree.fallLethalM); }
// --slip-catch (entry 460): does a sleeper that slips hold on? It drops for as long as its grip takes to close (g t^2 / 2), and stopping it over
// the give of its arms takes its weight times (1 + drop / give). Its two hands hold with the grip its own muscle has (gripForceN, items.js),
// less as it is hurt or worn (hp, energy under a fifth, pain). No dice: the same body in the same state always holds or always falls. The feet are left
// out (how well a foot of 2.5 Ma gripped is contested). Known for the body asked about, with what clings to it (kg).
function slipLoadN(kg) {
  const I = LAWS.inTree, drop = (9.81 * LV(I.slipGripS) ** 2) / 2;
  return kg * 9.81 * (1 + drop / LV(I.catchStretchM));
}
const slipGripN = (a) => 2 * gripForceN(a) * clamp(a.hp / 100, 0, 1) * clamp(a.e / 20, 0, 1) * (1 - 0.5 * clamp(a.painA || 0, 0, 1));
const holdsSlip = (a, kg) => slipGripN(a) >= slipLoadN(kg);
// Can a climbing hunter (h, of kg hkg) get to an ape (o, with its carried young: okg) in its tree? It climbs the trunk and goes out along
// the same limb as far as the limb holds both (the same safety as the ape keeps), and seizes it if the ape is within a strike of there.
// The climb can wake a sleeper (LAWS.inTree.wake): awake, it has seen the hunter, and the --surprise law then tells a stalker it is detected.
// Returns { reach, hx, ox } or null if the ape is not in a known tree.
function treeReach(h, hkg, o, okg) {
  const t = treeOf(o);
  if (!t) return null;
  const hx = farthestOut(t, hkg, [[okg, o.outM || 0]]),
    reach = hx + LV(LAWS.inTree.strikeM) >= (o.outM || 0);
  return { reach, hx, ox: o.outM || 0, t };
}
