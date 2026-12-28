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
  if (cover < 0.02) return null;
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
