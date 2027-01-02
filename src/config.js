// Genesis — World size, time scale, the brain's layout (senses in, actions out) and each species' biology.
// Copyright (c) 2026 Malvika Sen. MIT License.

const W = 128,
  H = 80,
  C = 11,
  DAY = 96,
  TY = 288,
  TF = [1, 0, 0.15],
  HCAP = 1.6,
  HG = 5;
const MV = [
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
    [0, -1],
    [1, -1],
  ],
  CP = ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east'];
const NCH = 16, // per direction: water, food, danger, herbivore, person, predator, mate, family, fish, red berries, the sea, a steep climb, trees, loose stones or sticks, nuts, fire
  NS = 8 * NCH,
  HB = NS,
  IB = NS + 4,
  NM = 8, // short-term memory: this many of the brain's own units are fed back in at the next step
  HEAR = IB + 27 + NM, // hearing: the cry, the scream and speech, how loud and from which way (3 inputs each)
  NSAY = 3,
  SPEECH = HEAR + 3 * NSAY, // and what the loudest word heard sounded like (12 acoustic cues; see voice.js)
  FIREIN = SPEECH + 12, // the warmth of a fire close by
  RET = FIREIN + 1, // raw vision (the experiment): for each of NRAY rays, red, green, blue and nearness
  NRAY = 12,
  FOODIN = RET + 4 * NRAY, // underfoot, people: the leaves of root plants; meat on a body
  NAC = 4, // animals' inborn calls: a wolf's howl, a big cat's roar, an alarm call (a plant-eater's snort, an ape's bark), a seized animal's distress call
  ACALL = FOODIN + 2, // hearing them: for each, how loud and from which way (3 inputs each)
  SEEPT = ACALL + 3 * NAC, // seeing others: someone close pointing (how clearly, which way), and where they are looking
  TREEIN = SEEPT + 5, // touch and balance in a tree (--child-trees): off the ground, up a tree; on a single limb that sways under it
  DANGERIN = TREEIN + 2, // --danger-places: how strongly it remembers being frightened here (entry 446)
  PUZZLEIN = DANGERIN + 1, // --expect: how far what its body feels is from what it had learned to expect of what it does (entry 492)
  NI = TREEIN + 4, // IB + 18 cold; IB + 19 … 24 its hands and feet; IB + 25 heat; IB + 26 anger; memory; hearing
  NH = 64, // the most thinking units any brain can grow (see each kind's hmax)
  NA = 19, // what the body does
  NV = 43, // (34 for the voice, then 9 for pointing: not at all, or one of the eight ways)
  // and, at the same time, what the voice does: silent, cry, scream or speak, and how the mouth moves (voice.js)
  O3 = 0, // where the direct senses → choices connections start in a brain's array
  OI = NA * NI; // where the senses → thinking units connections start
const A_STAY = 8,
  A_EAT = 9,
  A_DRINK = 10,
  A_SLEEP = 11,
  A_MATE = 12,
  A_ATK = 13,
  A_GIVE = 14,
  A_TAKE = 15, // pick up a stone or stick from the ground
  A_DROP = 16, // put what is in the hand down
  A_STRIKE = 17, // hit something with what is in the hand
  A_CLIMB = 18, // climb a tree (or, up one, climb down): early hominins only
  GAM = 0.97,
  LAM = 0.8,
  AP = 0.01,
  AV = 0.03;
const SP = [
  {
    n: 'Person',
    fov: 200, // field of view in degrees (about 120° of it seen with both eyes)
    col: 3, // kinds of colour cone: people tell red from green
    cold: 14, // no fur: people feel cold below about 14 °C
    hot: 33, // and overheat above about 33 °C, though sweating lets them bear heat better than most
    nh: 16, // thinking units working at birth
    hmax: 64, // and the most it can grow by adulthood
    plast: 1.2,
    adl: 1,
    cur: 1.6,
    imit: 0.01,
    mem: 60,
    walk: 0.15,
    run: 0.15,
    dE: 7,
    dW: 4,
    mat: 12 * TY,
    smat: 16 * TY,
    circ: 1,
    life: 120 * TY,
    cd: 2.25 * TY, // after a birth: nursing (with a pregnancy of 0.75 years, births come about three years apart, as among foragers)
    gest: 0.75 * TY, // nine months
    lit: [1, 1],
    wn: 0.25,
    cap: 120,
    fert: 0.6,
    sleepH: 8,
    nv: 0.4,
    social: 0.3,
    fl: 0.8,
    leaf: 0, // leaves give modern people almost nothing (early hominins: HOMININ.leaf)
  },
  {
    n: 'Herbivore',
    fov: 310, // eyes on the sides of the head see almost all the way round
    col: 2, // red and green look alike
    cold: -10, // thick winter coat
    hot: 30,
    nh: 10,
    hmax: 16,
    plast: 1.2,
    adl: 0.5,
    cur: 0.3,
    imit: 0.004,
    mem: 4,
    walk: 0.06,
    run: 0.35,
    dE: 4,
    dW: 3,
    mat: 1.5 * TY,
    smat: 1.5 * TY,
    circ: 0.4,
    life: 12 * TY,
    cd: 0.45 * TY,
    gest: 0.55 * TY,
    lit: [3, 6],
    wn: 0.33,
    cap: 160,
    fert: 0.8,
    sleepH: 4,
    nv: 0.8,
    social: 0.15,
    fl: 1.5,
  },
  {
    n: 'Predator',
    fov: 250,
    col: 2,
    cold: -12, // thick fur
    hot: 28,
    nh: 12,
    hmax: 20,
    plast: 1.2,
    adl: 0.5,
    cur: 0.5,
    imit: 0.006,
    mem: 8,
    walk: 0.12,
    run: 0.45,
    dE: 3,
    dW: 3,
    mat: 4 * TY,
    smat: 4 * TY,
    circ: -0.6,
    life: 18 * TY,
    cd: 1.3 * TY,
    gest: 0.17 * TY, // about two months
    lit: [1, 4],
    wn: 0.4,
    cap: 24,
    fert: 0.9,
    sleepH: 11,
    nv: 1.1,
    social: 0.05,
    fl: 0,
  },
  {
    n: 'Fish',
    fov: 360,
    col: 4,
    cold: 0, // fish don't feel cold here
    hot: 99,
    nh: 6,
    hmax: 8,
    plast: 1,
    adl: 0.5,
    cur: 0.2,
    imit: 0,
    mem: 2,
    walk: 0.3,
    run: 0.6,
    dE: 4,
    dW: 0,
    mat: 0.5 * TY,
    smat: 0.8 * TY,
    circ: 0,
    life: 4 * TY,
    cd: 0.6 * TY,
    gest: 0.01 * TY, // eggs hatch within days
    yc: 1, // what each young costs its mother: an egg is cheap
    lit: [4, 10],
    wn: 0.2,
    cap: 140,
    fert: 0.9,
    sleepH: 6,
    nv: 0.7,
    social: 0.05,
    fl: 2,
  },
];

// Kinds of animal, each based on a real species that lived alongside early humans. A kind belongs to a
// role above (0 person, 1 plant-eater, 2 hunter, 3 fish) and changes that role's biology where the real
// animal differs. size: how big compared with a deer or a wolf (bigger prey is harder to bring down and
// feeds more). cap: how many the world can carry of it. share: its part of the starting numbers for its role. hab: where it starts — the range of
// yearly mean temperature (°C) and of tree cover it prefers.
const KINDS = [
  // pair: forms lasting pair bonds (people, and wolves, whose breeding pair stays together for years).
  // Deer, rabbits, bison, big cats and bears don't: their males leave after mating and don't raise young.
  { sp: 0, n: 'Person', share: 1, size: 1, pair: 1 },
  {
    sp: 1,
    n: 'Deer',
    mass: 70,
    cap: 60,
    swim: 0.9,
    share: 0.4,
    size: 1,
    lit: [1, 3],
    mat: 1.5 * TY,
    smat: 1.5 * TY,
    life: 14 * TY,
    cold: -15,
    browse: 1,
    hab: { t: [-8, 26], tree: [0.05, 0.7] },
  },
  {
    sp: 1,
    n: 'Rabbit',
    mass: 2,
    fov: 350,
    cap: 45,
    swim: 0.5,
    share: 0.25,
    size: 0.35,
    lit: [2, 5],
    mat: 0.5 * TY,
    smat: 0.5 * TY,
    life: 6 * TY,
    cd: 0.5 * TY,
    gest: 0.08 * TY, // about a month
    cold: -18,
    hot: 28,
    walk: 0.08,
    run: 0.5,
    hab: { t: [-10, 30], tree: [0, 0.4] },
  },
  {
    sp: 1,
    n: 'Bison',
    mass: 600,
    fov: 330,
    cap: 15,
    swim: 0.9,
    share: 0.35,
    size: 2.3,
    lit: [1, 1],
    mat: 3 * TY,
    smat: 3 * TY,
    life: 20 * TY,
    cd: 0.72 * TY,
    gest: 0.78 * TY, // about nine and a half months
    dW: 4,
    cold: -30,
    walk: 0.05,
    run: 0.3,
    hab: { t: [-15, 22], tree: [0, 0.2] },
  },
  {
    sp: 2,
    n: 'Wolf',
    cap: 10,
    swim: 0.9,
    share: 0.5,
    size: 1,
    lit: [3, 6],
    mat: 2 * TY,
    smat: 2 * TY,
    life: 13 * TY,
    cold: -30,
    pack: 1,
    pair: 1,
    hab: { t: [-20, 18], tree: [0, 1] },
  },
  {
    sp: 2,
    n: 'Big cat',
    fov: 200,
    nv: 1.3, // sees in light about six times dimmer than people need
    cap: 8,
    swim: 0.75,
    share: 0.3,
    size: 1.3,
    lit: [2, 3],
    mat: 3 * TY,
    smat: 3 * TY,
    life: 15 * TY,
    gest: 0.3 * TY, // about 110 days
    cold: 2,
    hot: 38, // big cats of warm lands bear heat well
    climb: 1,
    roar: 1,
    walk: 0.1,
    run: 0.55,
    hab: { t: [12, 32], tree: [0, 1] },
  },
  {
    sp: 2,
    n: 'Bear',
    fov: 210,
    cap: 6,
    swim: 0.95,
    share: 0.2,
    size: 2,
    lit: [1, 2],
    mat: 4 * TY,
    smat: 5 * TY,
    life: 25 * TY,
    gest: 0.6 * TY, // about seven months, born in the winter den
    cold: -35,
    hot: 25,
    omni: 1,
    climb: 1,
    dE: 3.5,
    run: 0.35,
    hab: { t: [-15, 15], tree: [0.25, 1] },
  },
  { sp: 3, n: 'Fish', share: 1, size: 1 },
];
// The biology of one kind: its role's, with the kind's own differences on top. For plant-eaters, how
// much they eat and how fast they burn their reserves follow body mass (Kleiber's law): food needed
// grows with mass^0.75, so a 600 kg bison eats far more grass than a deer and a 2 kg rabbit very
// little — but the rabbit's small body burns through its reserves faster (mass^-0.25 of its store a day).
function bioOf(k) {
  const b = Object.assign({}, SP[k.sp], k),
    r = (k.mass || 70) / 70; // compared with a deer
  b.hcap = HCAP; // grass it can eat in a day
  b.hg = HG; // energy (% of its store) from one unit of grass
  b.bite = 0.3; // grass in one bite
  if (k.sp === 1) {
    b.dE = SP[1].dE * r ** -0.25;
    b.hcap = HCAP * r ** 0.75;
    b.hg = HG / r;
    b.bite = 0.3 * r ** 0.75;
  }
  return b;
}
const KBIO = KINDS.map(bioOf);
const KDEF = [0, 1, 4, 7]; // the first kind of each role
const NBASE = KINDS.length; // the kinds every world has; extra kinds (EXTRA_HUNTERS) are added after them, only when switched on

// The animals of East Africa about 2.5 million years ago (patch 6 of docs/HOMININ-PLAN.md), each in the slot of the
// ice-age kind it replaces in the early-hominin world (world.js swaps them in). Life histories from the living
// species, or for the extinct sabre-tooth from a living cat of its size; docs/ASSUMPTIONS.md gives each source and
// range. look: whose drawing it borrows. climb: can climb a tree after a sleeper. roar: has a big cat's far-carrying
// call. allBreed: in a group that hunts together, every female breeds (hyena clans), not one (wolf packs).
const HKINDS = {
  // impala-like antelope (Aepyceros; bovids dominate the fossil sites): about 50 kg, one calf a year after about
  // 196–204 days, breeding from about 1.5, living to about 15
  1: { sp: 1, n: 'Antelope', look: 'Deer', mass: 50, cap: 60, swim: 0.9, share: 0.4, size: 0.85, lit: [1, 1], mat: 1.5 * TY, smat: 1.5 * TY, life: 15 * TY, gest: 0.55 * TY, cd: 0.45 * TY, cold: 5, hot: 38, browse: 1, hab: { t: [16, 32], tree: [0.05, 0.6] } },
  // scrub hare (Lepus saxatilis): about 2 kg, 1–3 young after about 42 days, two to four litters a year
  2: { sp: 1, n: 'Hare', look: 'Rabbit', mass: 2, fov: 350, cap: 45, swim: 0.5, share: 0.25, size: 0.35, lit: [1, 3], mat: 0.5 * TY, smat: 0.5 * TY, life: 5 * TY, gest: 0.115 * TY, cd: 0.2 * TY, cold: 0, hot: 36, walk: 0.08, run: 0.5, hab: { t: [12, 32], tree: [0, 0.4] } },
  // a buffalo-like large bovid (the Pelorovis–Syncerus lineage): about 600 kg, one calf after about 340 days,
  // first calving at about 5, calves about 13–18 months apart, living to about 20
  3: { sp: 1, n: 'Buffalo', look: 'Bison', mass: 600, fov: 330, cap: 15, swim: 0.9, share: 0.35, size: 2.3, lit: [1, 1], mat: 4 * TY, smat: 4 * TY, life: 20 * TY, gest: 0.93 * TY, cd: 0.4 * TY, dW: 4, cold: 0, hot: 34, walk: 0.05, run: 0.3, hab: { t: [15, 32], tree: [0, 0.45] } },
  // spotted hyena (Crocuta): hunts in clans and scavenges, cannot climb; about 110 days' pregnancy, usually twins,
  // first births at about 3–5, a litter every 11–21 months, living to about 20; every female breeds
  4: { sp: 2, n: 'Hyena', bone: 1, dens: 7, homAvoid: 0.03, look: 'Wolf', preyMax: 182, mass: 60, need: 3.9, cap: 10, swim: 0.85, share: 0.5, size: 1.1, lit: [1, 3], mat: 2 * TY, smat: 3.5 * TY, life: 20 * TY, gest: 0.3 * TY, cd: 1 * TY, nv: 1.2, cold: 0, hot: 40, pack: 1, allBreed: 1, hab: { t: [12, 32], tree: [0, 0.6] } },
  // leopard: climbs, and takes primates (the Swartkrans skull SK 54); about 90–106 days' pregnancy, 1–3 cubs,
  // first births at about 3, 15–24 months apart, living to about 15 in the wild
  // stalk: 1 - hunts by getting close unseen, so a spotted one gives up (--surprise, entry 420; FitzGibbon 1994). The leopard is a living
  // stalker; Megantereon (the sabre-tooth) had powerful, heavily muscled forequarters for grappling, the build of an ambusher; Dinofelis has no
  // known running build and follows the living cats. Homotherium ran at moderate speed more efficiently than the other sabre-cats (Schoningen
  // studies), and hyenas course their prey: both keep the old rule.
  5: { sp: 2, n: 'Leopard', solo: 1, stalk: 1, dens: 6.8, homAvoid: 0.55, look: 'Big cat', preyMax: 40, mass: 45, need: 4.2, fov: 200, nv: 1.3, cap: 8, swim: 0.75, share: 0.3, size: 1, lit: [1, 3], mat: 2 * TY, smat: 3 * TY, life: 15 * TY, gest: 0.27 * TY, cd: 1.3 * TY, cold: 2, hot: 38, walk: 0.1, run: 0.55, climb: 1, roar: 1, hab: { t: [10, 32], tree: [0, 1] } },
  // sabre-toothed cat (Megantereon, about 100 kg; in East Africa about 3.5–1.4 million years ago): extinct, so its
  // life history is a living cat's of its size (jaguar, lioness); probably a climber (an assumption)
  6: { sp: 2, n: 'Sabre-tooth', stalk: 1, climbUnknown: 1, dens: 1.4, densGuess: 1, homAvoid: 0.3, look: 'Big cat', preyMax: 350, mass: 110, fov: 200, nv: 1.3, cap: 6, swim: 0.75, share: 0.2, size: 1.8, lit: [1, 4], mat: 2.5 * TY, smat: 3.5 * TY, life: 15 * TY, gest: 0.3 * TY, cd: 1.7 * TY, cold: 2, hot: 38, walk: 0.1, run: 0.5, climb: 1, hab: { t: [12, 32], tree: [0.1, 1] } },
};

// More of the large carnivores of the time (entry 127; docs/design/world-cast-social-smell-flora.md): ADDED after the base kinds,
// only with --more-hunters / --giant-hyena, so every world without them is exactly as before. What is sourced (docs/reviews/
// 2026-11-24-large-carnivores-evidence.md, live-checked addendum): all three kinds are in the East African record of the time
// (Dinofelis cf. aronoki at Hadar Maka'amitalu about 2.35 Ma and cf. Dinofelis at Mille-Logya 2.9-2.4 Ma; Homotherium hadarensis at
// Hadar, about 3.45-2.95 Ma; Pachycrocuta in the Pliocene of East Africa, not found at the Awash: its own switch); masses: Dinofelis
// 149 kg (one study), Homotherium up to 200-250 kg, Pachycrocuta 100-110 kg on average. Everything else is a living cat's or
// hyena's of that size (an assumption, as for the sabre-tooth above): meat need by weight^0.75 from the leopard's or the hyena's (needKg in sim.js; across
// meat-eaters expenditure and intake both go by the three-fourths power of weight, Carbone et al. 2007; until entry 528 it was 0.075 of body mass), life history of a
// big cat or hyena, how many start (SOC.extraN, a pair) and prey size. climbUnknown marks a climber by assumption only (--ground-sabres tests
// the other end: no climbing; entry 422). Whether Dinofelis climbed, and whether Homotherium hunted
// in groups, are unknown (Dinofelis: climbs as an assumption; Homotherium: does not).
// homAvoid of the extinct cats: that of the living cat nearest in size. The lion's for Dinofelis (149 kg), Homotherium (200) and the 110 kg European sabre-tooth; the leopard's
// for the African sabre-tooth (66.6 kg; set in src/world.js with its weight). Baboons were 4.22% of the prey there and 1.25% of what lions killed
// (5 places; Hayward & Kerley 2005, Table 3, read), a share of 0.30, worked out as for the leopard (2.8% of 5.1%, 0.55), whose figure they had been given until entry 503.
// ASSUMPTION: that cats long gone chose like a lion, and saw an ape as a baboon. The paper's own index averaged over places (-0.89) would give about 0.06.
const EXTRA_HUNTERS = {
  dinofelis: { sp: 2, stalk: 1, climbUnknown: 1, dens: 1.4, densGuess: 1, n: 'Dinofelis', homAvoid: 0.3, look: 'Big cat', extra: 1, preyMax: 350, mass: 149, fov: 200, nv: 1.3, cap: 4, swim: 0.75, share: 0, size: 2, lit: [1, 3], mat: 2.5 * TY, smat: 3.5 * TY, life: 15 * TY, gest: 0.3 * TY, cd: 1.7 * TY, cold: 2, hot: 38, walk: 0.1, run: 0.5, climb: 1, hab: { t: [12, 32], tree: [0.1, 1] } },
  homotherium: { sp: 2, dens: 1.4, densGuess: 1, n: 'Homotherium', homAvoid: 0.3, look: 'Big cat', extra: 1, preyMax: 500, mass: 200, fov: 200, nv: 1.3, cap: 3, swim: 0.75, share: 0, size: 2.3, lit: [1, 4], mat: 2.5 * TY, smat: 3.5 * TY, life: 15 * TY, gest: 0.3 * TY, cd: 1.7 * TY, cold: 2, hot: 38, walk: 0.1, run: 0.55, hab: { t: [12, 32], tree: [0, 0.6] } },
  pachycrocuta: { sp: 2, bone: 1, dens: 3.6, densGuess: 1, n: 'Giant hyena', homAvoid: 0.03, look: 'Wolf', extra: 1, preyMax: 182, mass: 105, cap: 6, swim: 0.85, share: 0, size: 1.5, lit: [1, 3], mat: 2 * TY, smat: 3.5 * TY, life: 20 * TY, gest: 0.3 * TY, cd: 1 * TY, nv: 1.2, cold: 0, hot: 40, pack: 1, allBreed: 1, hab: { t: [12, 32], tree: [0, 0.6] } },
};

// More of the plant-eaters of the time (entry 128), ADDED after the base kinds only with --more-herds, as single animals (not herd
// classes: the prey map and its speed are untouched), a pair of each to start (SOC.extraHerdN). Present in the Afar record at
// 2.9-2.4 Ma (Mille-Logya, Alemseged 2020, Table 1, read in full): Elephas recki, a hippo (aff. H. protamphibius), Notochoerus and
// Kolpochoerus (pigs; Notochoerus the most common suid), Giraffa (not particularly large; a smaller G. cf. gracilis too),
// Ceratotherium and Diceros (rhinos, rare), Hipparionini (equids fragmentary but quite common). NO fossil body mass was found for any
// of them, so each mass and life history is that of a LIVING relative (opened pages, Wikipedia, wild values vary): giraffe
// 828-1,192 kg, gestation 400-460 days, first breeding 4 y, lifespan up to 38; hippo 1.37-1.48 t, 8 months, first breeding 5-6 y,
// 40-50 y; white rhino 1.6-2.3 t, 16 months, first calving 6-7 y, 40-50 y; African elephant females 2.6-3.5 t, 22 months, first
// breeding 10-12 y, wear-out at 40-60 y; plains zebra (for the hipparion horse) 175-322 kg, about a year, puberty before 3,
// about 25 y; warthog (for the pigs) 45-150 kg, 5-6 months, 2-4 young, 7-11 y. The birth interval (cd), habitat, what they browse
// and how many start are assumptions. Not simulated: aggression towards hominins (none of the plant-eaters hurts anyone in
// this world, buffalo included: the water-danger rule for hippo and crocodile is a later step), and the drawings are the nearest
// existing shapes (placeholders until the look of the world is built).
const EXTRA_HERBIVORES = {
  giraffe: { sp: 1, n: 'Giraffe', look: 'Deer', extra: 1, mass: 1000, fov: 330, cap: 6, swim: 0.3, share: 0, size: 2.2, lit: [1, 1], mat: 4 * TY, smat: 4 * TY, life: 25 * TY, gest: 1.18 * TY, cd: 0.5 * TY, cold: 5, hot: 40, browse: 1, hab: { t: [18, 32], tree: [0.1, 0.6] } },
  hipparion: { sp: 1, n: 'Hipparion', look: 'Deer', extra: 1, mass: 250, fov: 330, cap: 10, swim: 0.7, share: 0, size: 1.4, lit: [1, 1], mat: 3 * TY, smat: 3 * TY, life: 25 * TY, gest: 1 * TY, cd: 0.5 * TY, cold: 5, hot: 38, hab: { t: [16, 32], tree: [0, 0.4] } },
  pig: { sp: 1, n: 'Pig', look: 'Rabbit', extra: 1, mass: 100, fov: 300, cap: 12, swim: 0.7, share: 0, size: 0.8, lit: [2, 4], mat: 1.5 * TY, smat: 1.5 * TY, life: 9 * TY, gest: 0.46 * TY, cd: 0.54 * TY, cold: 5, hot: 38, hab: { t: [16, 34], tree: [0, 0.5] } },
  hippo: { sp: 1, n: 'Hippo', look: 'Bison', extra: 1, mass: 1400, fov: 300, cap: 6, swim: 1, share: 0, size: 2.6, lit: [1, 1], mat: 5.5 * TY, smat: 5.5 * TY, life: 45 * TY, gest: 0.67 * TY, cd: 1.3 * TY, cold: 8, hot: 38, hab: { t: [18, 34], tree: [0, 0.4] } },
  rhino: { sp: 1, n: 'Rhino', look: 'Bison', extra: 1, mass: 1900, fov: 200, cap: 4, swim: 0.6, share: 0, size: 2.8, lit: [1, 1], mat: 6.5 * TY, smat: 6.5 * TY, life: 45 * TY, gest: 1.33 * TY, cd: 1.2 * TY, cold: 5, hot: 38, hab: { t: [16, 32], tree: [0, 0.5] } },
  elephant: { sp: 1, n: 'Elephant', look: 'Bison', extra: 1, mass: 3000, fov: 200, cap: 6, swim: 0.8, share: 0, size: 3.2, lit: [1, 1], mat: 11 * TY, smat: 11 * TY, life: 50 * TY, gest: 1.83 * TY, cd: 2.2 * TY, cold: 5, hot: 40, hab: { t: [16, 34], tree: [0.05, 0.7] } },
};

// Theropithecus oswaldi oswaldi, the large terrestrial grass-eating monkey (added 24 Dec 2026, on the owner's instruction after the
// flag review found it missing: "there should Theropithecus like speces, so our homins have more species to learn from").
// WHY IT BELONGS HERE AT ALL: the closest assemblage in time and place, Maka'amitalu in the Hadar area at about 2.35 Ma, reports that
// "bovids, suids, and Theropithecus dominate" out of at least 20 large mammal taxa, and Jablonski & Frost 2010 state that "fossils of
// this genus occur more broadly and in larger numbers than any other primate in the African fossil record". At Koobi Fora its sample is
// "significantly larger (over 230 specimens) than that of any other taxon"; at Olduvai Bed I it is "by far the most abundant
// cercopithecid"; across East Africa there are at least 300 specimens against only 21 of Papio. For scale against our own subject,
// hominin relative abundance peaks at about 2% in Shungura Members D and F - this monkey was commoner in the record than the hominins.
// WHICH TAXON: T. o. oswaldi is "widespread across southern, eastern, and parts of northern Africa from ca. 2.5 to 1.4 Ma" - ours exactly.
// The earlier Hadar form is T. o. ecki (ca. 3.45-2.90 Ma), and 2.5 Ma sits on the transition, which Getahun, Delson & Seyoum 2023
// (J Hum Evol 180:103373) call "complex". A second large species, T. brumpti, also lives at 2.5 Ma in the Turkana Basin and is NOT
// included here: it is a distinct, more woodland-associated lineage, and adding it is a separate decision (docs/BACKLOG.md).
const EXTRA_PRIMATES = {
  // RHINOCOLOBUS TURKANAENSIS, the big tree-living leaf-eater (added 24 Dec 2026 at the owner's instruction, "add the colobines and papio too").
  // WHY IT BELONGS: colobines are in the record through the whole period. Rhinocolobus "lived in eastern Africa during the Plio-Pleistocene,
  // existing as recently as 1.5 million years ago", and colobine long bones are identified from the Shungura and Usno Formations across about
  // 3.3-1.1 Ma, which brackets 2.5 Ma. A Koobi Fora postcranial study separates the two large colobines by habit: Cercopithecoides williamsi is
  // "primarily terrestrial" while **Rhinocolobus turkanaensis is described as arboreal**. Rhinocolobus is the one taken here because the
  // arboreal leaf-eater is the niche the valley is missing - Theropithecus is a ground grazer and competes with the hominins; this one does not.
  rhinocolobus: {
    sp: 1,
    n: 'Rhinocolobus',
    family: 'Primate', // it IS a primate: front-facing eyes and the Old World monkey hearing curve, not the grazer's side-eyed view that sp 1 was handing it
    look: 'Herbivore', // PLACEHOLDER, same as Theropithecus: there is no monkey sprite. In docs/BACKLOG.md.
    extra: 1,
    // MASS: DECLARED ASSUMPTION inside a measured bracket, not a measured figure. No kg estimate for Rhinocolobus itself was found. A genus-level
    // review puts "many species of Paracolobus, Rhinocolobus and Cercopithecoides" at about 20-50 kg; Rhinocolobus is "larger than any living
    // colobus monkey" and sexually dimorphic (living Colobus guereza is about 10 kg); Paracolobus males approach 50 kg and Cercopithecoides
    // williamsi males are put at 30-40 kg. 25 is taken as a population mean of both sexes near the LOW end of the 20-50 bracket, because that
    // bracket's top is set by the two genera that are explicitly larger. RUN AT BOTH ENDS, 20 and 50.
    mass: 25,
    // FOV 200, TAKEN FROM THE PERSON'S FIGURE (corrected 24 Dec 2026, hours after it was written; the owner asked "front-facing eyes is what
    // monkeys have, they have neck too"). This was 300 - the grazer's 310, near enough - which is wrong for a forward-eyed primate and was a plain
    // mistake with no argument behind it. The evidence: Macaca mulatta's maximum BINOCULAR field alone is 140 degrees (Ross 2000), and chimpanzee
    // and baboon binocular overlap EXCEEDS human (125 vs 90 degrees), so a cercopithecine's eyes are more forward than ours, not less. NOT FOUND:
    // a total horizontal field of view for any monkey, so this is anchored to the person's 200 rather than invented.
    fov: 200,
    cap: 120,
    // GROUP SIZE: DECLARED ASSUMPTION. No fossil evidence gives colobine group size. Living black-and-white colobus "live in territorial groups
    // that vary in both size (3-15 individuals) and structure"; 9 is that range's midpoint. Three groups start, so 27 in total - fewer animals
    // than Theropithecus because a tree-living leaf-eater in a valley with little tree cover has far less habitat. RUN AT BOTH ENDS, 3 and 15.
    startN: 27,
    band: 9,
    swim: 0.1, // a tree animal, not a water one
    share: 0.3,
    size: 0.7,
    lit: [1, 1],
    mat: 5 * TY,
    smat: 5 * TY,
    life: 25 * TY,
    gest: 0.47 * TY, // colobine gestation is close to half a year; NO SOURCE FOUND for a measured figure, so this is a declared assumption
    cd: 1.7 * TY,
    cold: 0,
    hot: 35,
    // BROWSE 0.95: a folivore, the opposite of Theropithecus's 0.3. No isotope study for these colobines was found in the search, so the C3 leaf
    // diet rests on their being colobines - the family is defined by a sacculated stomach for fermenting leaves - rather than on a measurement here.
    browse: 0.95,
    // HABITAT: needs real tree cover, where Theropithecus wants open ground. This is what keeps the two out of each other's way, and what keeps
    // this one out of the hominins' way: it should sit in riparian woodland.
    hab: { t: [10, 34], tree: [0.3, 1] },
  },
  // PAPIO, the baboon. PRESENT BUT RARE, and the rarity is the point: about 21 specimens against at least 300 Theropithecus across East Africa,
  // and 60 molars against 154 in one Shungura microwear study. It starts as ONE troop where Theropithecus starts as three bands.
  papio: {
    sp: 1, // SP 1 IS WRONG IN ONE WAY AND RIGHT IN THE REST: a baboon is an omnivore that takes small prey, and sp 1 is the plant-eater class.
    // sp 2 (hunter) would be further off - a baboon does not live by hunting. Recorded rather than hidden: the model has no omnivore class.
    n: 'Papio',
    family: 'Primate', // it IS a primate: front-facing eyes and the Old World monkey hearing curve, not the grazer's side-eyed view that sp 1 was handing it
    look: 'Herbivore', // PLACEHOLDER
    extra: 1,
    // MASS: the best-supported of the three. Modern Papio mean body mass is 18.5 kg (Bettridge and Dunbar 2012), and the reconstructed Papio
    // ancestor is put at about 22 kg in males and 12 kg in females - a both-sex mean of about 17. Taken as 17.
    mass: 17,
    fov: 200, // 200, not 300: see the note on Rhinocolobus above - a forward-eyed primate, anchored to the person's figure
    cap: 120,
    // TROOP: baboon "group size is widely variable and ranges from 30 to 200", with "the most common troop size 30-40". 35 is the centre of that
    // commonest band. One troop only, because the record says rare. RUN AT BOTH ENDS, 30 and 200.
    startN: 35,
    band: 35,
    swim: 0.3,
    share: 0.4,
    size: 0.65,
    lit: [1, 1],
    mat: 5 * TY,
    smat: 5 * TY,
    life: 25 * TY,
    gest: 0.49 * TY, // modern baboon gestation is about six months; a declared assumption, no fossil figure exists
    cd: 1.6 * TY,
    cold: 0,
    hot: 35,
    browse: 0.6, // between the grazer and the folivore: a mixed feeder, which is what a baboon is
    hab: { t: [10, 34], tree: [0, 0.6] }, // tolerates both open ground and woodland, which is why baboons are everywhere today
  },
  theropithecus: {
    sp: 1,
    n: 'Theropithecus',
    family: 'Primate', // it IS a primate: front-facing eyes and the Old World monkey hearing curve, not the grazer's side-eyed view that sp 1 was handing it
    look: 'Herbivore', // PLACEHOLDER: there is no monkey sprite yet. Recorded in docs/BACKLOG.md - the owner's rule is that every new
    // mechanism gets its page view in the same step, and this one is owed one.
    extra: 1,
    // MASS. Male body mass at 2.5 Ma is about 42-50 kg (Delson et al. 2000, AMNH Anthropological Papers 83, via secondary citation;
    // species-wide range 24-89 kg). The famous giant figures - 85 kg, even "close to 100 kg" - belong to T. o. leakeyi at about 1 Ma,
    // because "tooth and body size increases steadily along this lineage"; using them here would be wrong by a million years.
    // FEMALE MASS IS NOT FOUND in any source. The genus is strongly dimorphic, so a gelada-like 1.8-2:1 ratio would give roughly
    // 22-27 kg - an INFERENCE, not a finding. This model carries one mass per kind, so 35 kg is used as the population mean of an
    // inferred 24 kg female and a sourced 45 kg male at an even sex ratio. The male figure is sourced; the mean is derived from an
    // inference and is registered as such.
    mass: 35,
    fov: 200, // 200, not 300: see the note on Rhinocolobus above - a forward-eyed primate, anchored to the person's figure
    // CAP. Abundance is the best-evidenced thing about this animal, and it was abundant: set near the antelope's 60 rather than the
    // 6-15 of the megaherbivores. Gelada social structure, the only analogue available, gives one-male units of 1 male plus 2-10
    // females, bands averaging 45.0 +/- 2.53 in one Ethiopian population, and herds up to about 1,200. 50 is a declared assumption:
    // no fossil evidence gives group size, and an animal two to three times gelada size need not keep gelada groups.
    // CAP 200 (raised from 50 via 90 on 24 Dec 2026): three starting bands of 45 is 135, so the ceiling must sit above that with room to grow.
    // THE COST IS REAL AND IS THE REASON IT IS NOT HIGHER: every animal costs run time on the owner's only laptop, and 135 monkeys roughly
    // doubles the valley's population on its own. Biology would allow more - this was the most abundant primate in Africa - but a 365-day run
    // already takes hours. 200 is a compromise between the record and the machine, and it is recorded as such rather than dressed as a finding.
    cap: 200,
    // startN / band (24 Dec 2026, the owner: "monkeys should be a proper band"): this kind starts as ONE band of 45, not as the shared default
    // pair, and not broken into the default herds of five. 45 is the MEASURED mean band size of one Ethiopian gelada population (45.0 +/- 2.53)
    // and the gelada is the only analogue available - Current Biology calls it "morphologically similar to its extinct relatives, making it a good
    // model for reconstructing the behavior and ecology of its fossil relatives", while noting T. oswaldi was "two to three times the size of
    // geladas". Below the band sit one-male units of 1 male plus 2-10 females; above it, herds of up to about 1,200.
    // REGISTERED AS AN ASSUMPTION, NOT A FINDING: no fossil evidence gives group size for any Theropithecus, and an animal two to three times
    // gelada size need not keep gelada group sizes - larger bodies usually mean smaller groups for the same food, while open-country grazing under
    // predation usually means larger ones. Both pulls are real and they point opposite ways. Run --theropithecus-n at both ends.
    // SEVERAL BANDS, not one (the owner, 24 Dec 2026: "several bands shoould be there no?"). Correct, and for the reason the record gives: this
    // was "more abundant than any other primate in the African fossil record", with over 230 specimens at Koobi Fora - more than any other taxon
    // there - and "by far the most abundant cercopithecid" at Olduvai Bed I. One band of 45 in a 3,000 km2 valley is not a dominant animal, and
    // it also meant the hominins never met one: 0 of 21 had a monkey within 5 squares on day 10.
    // startN is the TOTAL and `band` is the size of each, so spawnKind picks a fresh centre every 45 (creatures.js) and 135 arrives as THREE
    // separate bands in three places. HOW MANY BANDS IS NOT MEASURED: no density figure exists for any Theropithecus, so three is a declared
    // assumption, chosen as the smallest number that is honestly "several" and that the laptop can carry. Run 45, 135 and 270.
    startN: 135,
    band: 45,
    swim: 0.3, // terrestrial and not a swimmer
    share: 0.4, // highly gregarious, like the antelope it is set beside
    size: 0.8,
    lit: [1, 1], // single young, as in all large cercopithecids
    // LIFE HISTORY: no fossil evidence, so a gelada/baboon analogue, stretched slightly for a larger body.
    mat: 5 * TY,
    smat: 5 * TY,
    life: 25 * TY,
    gest: 0.5 * TY, // gelada gestation is about six months
    cd: 1.5 * TY, // interbirth interval about two years, less the pregnancy
    cold: 0, // geladas live in the Ethiopian highlands and tolerate cold well
    hot: 35,
    // DIET: the strongest-evidenced attribute. About 80% C4 - grass - with Koobi Fora enamel d13C averaging -0.7 +/- 1.5 permil (n=29),
    // and reconstructed as gelada-style plucking of the aerial parts of herbaceous monocots and dicots. So it is a GRAZER, and browse
    // is set low rather than to the antelope's 1: Swartkrans microwear suggests a somewhat more mixed diet than isotopes alone imply,
    // which 0.3 allows, but it should not live off leaves. Recorded limit from the literature: isotopes "cannot, by themselves, give an
    // indication of the relative importance of leaves, seeds, or underground storage organs".
    browse: 0.3,
    hab: { t: [10, 34], tree: [0, 0.4] }, // open country, little tree cover
  },
};

// Early hominins of about 2.5 million years ago (late australopiths and the earliest Homo): where their
// bodies and lives differ from modern people's (the default world; world.js applies it). From the evidence
// where there is some (docs/ASSUMPTIONS.md lists each number, its source or that it is our assumption):
// - body about 30–50 kg and 1.2–1.5 m (australopiths), the earliest Homo no bigger (Grabowski et al. 2015):
//   about three-quarters of a forager's size, which also makes them weaker against a hunter;
// - teeth grew at least as fast as a chimpanzee's (Kelley & Schwartz 2012; Smith et al. 2015), so growth,
//   weaning and births follow wild chimpanzees: pregnancy about 225–230 days, first births at about 14,
//   births about 4.6 years apart (Mahale), weaned at about 4, a shorter life (life expectancy at birth
//   about 33 even in the best-off community, Ngogo: Wood et al. 2017);
// - still hairy (hair loss is dated to about 1.2 million years ago from skin-colour genes, likely with Homo
//   erectus), so they feel the cold later and the heat sooner than people — the thresholds are assumptions;
// - the brain about a third of ours (420–550 cm³ against about 1,350), and smaller at birth (about 40% of
//   adult in chimpanzees, under 30% in people): how big is inherited and can evolve (creatures.js).
const HOMININ = {
  size: 0.75,
  // growth: [age in years, share of adult weight, ...] — the wild-chimpanzee shape (a stand-in; Pusey et al. 2005)
  growF: [0, 0.06, 5, 0.32, 10, 0.68, 13, 1],
  growM: [0, 0.05, 5, 0.26, 10, 0.62, 15, 1],
  cold: 9,
  hot: 31,
  mat: 10 * TY,
  smat: 14 * TY,
  life: 60 * TY,
  gest: 0.62 * TY,
  cd: 4 * TY,
  wn: 0.4,
  nh: 8,
  // Leaves: like chimpanzees, they can live on young leaves when fruit is short — less food a minute than
  // ripe fruit (Kibale chimpanzees: 7.8 against 12.2 kcal a minute, Uwimbabazi et al. 2016; 4.7 against 9.7
  // if fibre is not fermented, so 0.48–0.64). Modern people's shorter colon gets little from leaves.
  leaf: 0.64,
  // Fertility: wild chimpanzees have no menopause — fertility fades with the body's ageing, about half of
  // the females who live past 40 give birth again, the oldest known wild mother was about 55 (Emery Thompson
  // et al. 2007, six populations, 534 births). Fertility does fall from 25–35 and approaches zero at about 50,
  // but mostly through failing health (healthy females: about 20% fewer births after 35). So a hominin can
  // have young until the end of its own life, but not past about 50 (range 45–55; people: until about 60% of
  // life, around 50). Ill health stopping conception is partly here (a starving body does not conceive); the
  // 20% fall after 35 is not modelled.
  fert: 1,
  fertMax: 50 * TY,
};
