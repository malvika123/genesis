// Genesis — Things lying on the ground that hands can use: stones, sticks, sharp-edged flakes, and hard-shelled nuts.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// Nothing here tells a creature what to do. The world only has things in it, and things behave the way
// they do on Earth: a nut will not open in bare hands, but a stone hit hard against it breaks the shell
// (chimpanzees, capuchin monkeys and crows crack nuts with stones); two stones struck together can chip
// off a sharp edge (the oldest stone tools, about 3 million years old, were made this way); and a long
// stick reaches further than an arm. A creature has to stumble on each of these by itself.
//
// Simplifications, said honestly: a cell holds a count of stones, not individual stones; a hand holds one
// thing at a time; the nut meat is eaten the moment the shell is broken.

// Bodies of the dead. A body does not vanish: it lies where it fell, then wastes to bare bones over a
// couple of weeks (hunters, bears and people may eat its meat; insects, microbes and carrion birds take
// the rest, and what rots feeds the soil), and the bones lie for a long time.
let BODIES = [];
// How rich the soil is (1 = as the land would be anyway). Where a body rots, its nitrogen and
// phosphorus seep into the ground and the plants there grow lusher for a long time after (a
// "cadaver decomposition island": Carter et al. 2007); dung where herds graze enriches the ground too.
// Over time it settles back toward the land's usual richness (taken up by plants, washed away).
let soil;
// Roots and tubers: starchy food stored underground by many wild plants, most of all in grassland and
// open woodland with a dry season. A staple of early humans — but hidden, and hard to dig out with
// bare hands; a stick makes it much easier, as the Hadza still dig them today.
let ROOT, DUG; // DUG: roots dug up with a tool (entry 85)
let stone, // loose stones on the ground, a few in each cell
  stick, // fallen branches
  flake, // stones with a sharp edge
  nut, // nuts under the trees: energy-rich, but locked in a hard shell
  pyrite, // shiny, brassy stones (fool's gold) found in rocky hills: struck with a stone, they throw hot sparks
  SEDGE; // land at the edge of fresh water or along a river, where sedges grow (realism audit, gap 6)
const HAND = ['nothing', 'a stone', 'a stick', 'a sharp stone', 'a burning stick', 'a shiny yellow stone', 'a handful of leaves', 'a handful of grass', 'a blunt flake'];
// the generated handfuls name themselves from their substance, so nothing has to be added here by hand (entry 333)
const handName = (h) => HAND[h] || (FORMS[h] ? 'a handful of ' + FORMS[h].sub.replace(/([A-Z])/g, ' $1').toLowerCase() : 'nothing');
// --materials (entry 278, off): what a held thing is made of, by measured kinds of property rather than by name, so that what it can do
// follows from what it is: weight (kg), hardness (0-1), length (0-1, a stick's reach = 1), sharpness (0-1) and how much liquid it soaks
// up (mL). A handful of leaves or grass is soft and soaks up liquid (chimpanzees wipe dirt off with leaf napkins and sponge water with
// leaves: Goodall; Whiten et al. 1999); how much is an assumption (about 30 mL for leaves, 20 for grass). The hand feels a held thing by
// these properties (hard, long, sharp), not by its name.
const MAT = [
  { kg: 0, hard: 0, len: 0, sharp: 0, absorb: 0 },
  { kg: 0.5, hard: 1, len: 0.1, sharp: 0, absorb: 0 },
  { kg: 0.5, hard: 0.5, len: 1, sharp: 0, absorb: 0 },
  { kg: 0.2, hard: 1, len: 0.1, sharp: 1, absorb: 0 },
  { kg: 0.5, hard: 0.5, len: 1, sharp: 0, absorb: 0 },
  { kg: 0.5, hard: 1, len: 0.1, sharp: 0, absorb: 0 },
  { kg: 0.05, hard: 0.05, len: 0.2, sharp: 0, absorb: 30 },
  { kg: 0.05, hard: 0.1, len: 0.3, sharp: 0, absorb: 20 },
  { kg: 0.2, hard: 1, len: 0.1, sharp: 0, absorb: 0 }, // a flake worn blunt (--laws): still a small stone
];

function initItems() {
  BODIES = [];
  ROOT = new Float32Array(W * H);
  // Work done at a place (entry 306) and fruit on the ground (entry 313). These were first created inside the sand-stream block, so they
  // existed only when sand streams were switched on and the features silently did nothing otherwise. They belong here, with the other
  // per-square stores that every world has.
  WDEEP = new Float32Array(W * H); WDEEPT = new Int32Array(W * H);
  SHELL = new Float32Array(W * H); SHELLT = new Int32Array(W * H);
  LOOSE = new Float32Array(W * H); LOOSET = new Int32Array(W * H);
  FALLEN = new Float32Array(W * H); FALLENT = new Int32Array(W * H);
  LITTER = new Float32Array(W * H); // entry 450
  FRKIND = new Uint8Array(W * H).fill(255);
  PITH = new Float32Array(W * H);
  MOSQ = new Float32Array(W * H); MOSQE = new Float32Array(W * H); MOSQI = new Float32Array(W * H); // entry 332: the mosquitoes of a square
  SNAKE = new Uint8Array(W * H); SNAKET = new Int32Array(W * H); // entry 332: adders lying in ambush
  DUG = new Float32Array(W * H); // roots dug up with a tool, lying ready to eat (entry 85)
  soil = new Float32Array(W * H).fill(1);
  const n = W * H;
  stone = new Uint8Array(n);
  stick = new Uint8Array(n);
  flake = new Uint8Array(n);
  nut = new Float32Array(n);
  pyrite = new Uint8Array(n);
  // Sedges at the water's edge: tiger nuts and other sedge tubers grow thick on land beside fresh water and along rivers;
  // baboons in Amboseli dig them, and Paranthropus boisei may have lived largely on them (Macho 2014, PLoS ONE; C4 diets:
  // Cerling et al. 2011). Computed without random numbers, so worlds are otherwise unchanged.
  SEDGE = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (water[i] || rock[i]) continue;
    const x = i % W,
      y = (i / W) | 0;
    let wet = river[i] ? 1 : 0;
    for (let k = 0; k < 8 && !wet; k++) {
      const X = x + MV[k][0],
        Y = y + MV[k][1];
      if (inb(X, Y) && water[idx(X, Y)] && !salt[idx(X, Y)]) wet = 1;
    }
    SEDGE[i] = wet;
  }
  for (let i = 0; i < n; i++) {
    if (water[i] || rock[i] || pit[i]) continue;
    const x = i % W,
      y = (i / W) | 0;
    // stones lie everywhere, more on the mountains and along the water (gravel and shingle)
    let near = 0;
    for (let k = 0; k < 8 && !near; k++) {
      const X = x + MV[k][0],
        Y = y + MV[k][1];
      if (inb(X, Y) && water[idx(X, Y)]) near = 1;
    }
    const p = 0.1 + 0.25 * clamp(alt[i] / 1.5, 0, 1) + 0.25 * near;
    if (rnd() < p) stone[i] = 1 + (rnd() < 0.3) + (rnd() < 0.1);
    // fallen branches under the trees
    if (tree[i] > 0.2 && rnd() < tree[i] * 0.5) stick[i] = 1 + (rnd() < 0.4);
    nut[i] = nutCap(i) * rnd();
    ROOT[i] = rootCap(i) * (0.5 + 0.5 * rnd());
    // pyrite is rare, and found in rocky, hilly ground
    if (alt[i] > 0.6 && ter[i] === 2 && rnd() < 0.05) pyrite[i] = 1;
  }
}

// how many nuts the trees of a cell can carry: broadleaf woods most (oak, hazel, walnut), pine seeds
// in the cold, and some in the rainforest
function nutCap(i) {
  // among early hominins: hard-shelled fruits of warm, open woodland (today's East African nut trees, such as marula, as a
  // stand-in: Peters 1993 lists 37 East and southern African species), not the oak, hazel and walnut of the old rule
  // (realism audit, gap 6; --old-nuts). How many a cell carries is an assumption.
  if (ERA === 'hominin' && SOC.africanNuts)
    return water[i] || tree[i] < 0.15 || cellT(i) < 15 ? 0 : 0.5 * Math.min(1, tree[i] / 0.4) * (tree[i] > 0.7 ? 0.5 : 1);
  const k = fkind[i];
  return tree[i] < 0.25 || water[i] ? 0 : tree[i] * (k === 2 ? 0.7 : k === 1 ? 0.35 : k === 3 ? 0.4 : 0);
}

const rootCap = (i) =>
  water[i] || rock[i] || cellT(i) < -5
    ? 0
    : Math.max(
        ter[i] === 1 ? 0.12 : 0.5 * (1 - 0.7 * Math.min(1, tree[i])),
        // sedge tubers at the water's edge (SOC.sedgeCap; --no-sedges: none)
        ERA === 'hominin' && SOC.sedges && SEDGE && SEDGE[i] ? SOC.sedgeCap : 0
      );
function updateItems() {
  const n = W * H;
  for (let i = 0; i < n; i++) {
    // roots grow back slowly in the growing season
    if (tick % 4 === 0) {
      const rc = rootCap(i);
      ROOT[i] = Math.min(rc, ROOT[i] + (LW('plants') ? rc / (LV(LAWS.rate.rootRegrowDays) * DAY) : 0.0016 * rc * (SOC.clkRoot ? 288 / TY : 1)) * Math.max(0, growthAt(i))); // --laws: regrowth in real days (plants.js) // --env-clock (entry 233): set for a 288-step year; stretched to the valley year, regrowth after eating takes about two years (Cape geophytes: edible biomass fell only after three years of full harvest, Botha et al. 2022; Noongar tuber weight below pre-harvest after two years, Lullfitz et al. 2020)
    }
    // --fallen-fruit (entry 313): fallen fruit goes bad, and other animals take it (one decay covers both)
    if (SOC.fallenFruit && typeof FALLEN !== 'undefined' && FALLEN && FALLEN[i] > 0) {
      const b0 = FALLEN[i];
      // --one-decay (entry 316): one rotting law for everything - warmth doubles it every 10 C and it needs water (laws.js).
      // entry 317: with --one-decay the rotting is done by the one process that sweeps every substance (stuff.js), not named here
      if (!SOC.oneDecay) FALLEN[i] *= 1 - halfStep(LV(LAWS.illness.fruitFallenDays) * 24 * 60);
      plantLog('fruit', FALLEN[i] - b0, 'rotted'); // to insects, microbes and the soil: outside the valley's books, but named (entry 314)
      if (FALLEN[i] < 0.002) { plantLog('fruit', -FALLEN[i], 'rotted'); FALLEN[i] = 0; }
    }
    // --effort-counts (entry 306): part-done work at a place fades: a scoop hole slumps in, a cracked shell is eaten or rots, broken soil packs down
    if (SOC.effortCounts && typeof WDEEP !== 'undefined' && WDEEP) {
      if (WDEEP[i] > 0 && tick - WDEEPT[i] > LV(LAWS.illness.wellSlumpDays) * DAY) WDEEP[i] = 0;
      if (SHELL[i] > 0 && tick - SHELLT[i] > LV(LAWS.illness.shellKeepDays) * DAY) SHELL[i] = 0;
      if (LOOSE[i] > 0 && tick - LOOSET[i] > LV(LAWS.illness.loosenKeepDays) * DAY) LOOSE[i] = 0;
    }
    // --fruit-kinds (entry 327): which kind of tree stands here. Each kind sits where its living one does: figs along the water, marula in
    // woodland, Grewia in open bush, desert date out on the dry flats, baobab scattered and rare. Decided once when the world is built.
    // --medicine (entry 329): Vernonia grows as a shrub in disturbed and wooded ground; it regrows where it stands
    if (SOC.medicine && PITH) {
      const cap = tcap[i] > 0.15 && tcap[i] < 0.7 ? 0.3 : 0;
      if (cap > 0) PITH[i] = Math.min(cap, PITH[i] + 0.0004 * Math.max(0, growthAt(i)));
    }
    if (SOC.fruitKinds && FRKIND && FRKIND[i] === 255 && tcap[i] > 0.05) {
      const wet = typeof MOISTY !== 'undefined' && MOISTY ? MOISTY[i] : 0.4, nearW = river[i] || (typeof PUD !== 'undefined' && PUD && PUD[i]) ? 1 : 0, h = hash2(i % W, (i / W) | 0, 7717);
      FRKIND[i] = nearW || wet > 0.6 ? 0 : tcap[i] > 0.45 ? (h < 0.6 ? 2 : 0) : wet < 0.3 ? (h < 0.25 ? 4 : 3) : h < 0.7 ? 1 : 3;
    }
    const c = nutCap(i);
    if (!c) {
      nut[i] = 0;
      continue;
    }
    // nuts ripen in the growing season and slowly rot or are carried off
    // entry 316: nuts rot by the same law, so a hot wet month takes more of them than a cool dry one (it was a flat 0.9998 a step)
    nut[i] = Math.min(c, nut[i] * (1 - (SOC.oneDecay ? 0 : 0.0002)) + 0.0008 * tree[i] * Math.max(0, growthAt(i) - 0.3)); // entry 317: rotting is swept by substance in stuff.js
    // branches fall in the forest and slowly rot
    // --branch-fall (entry 315): branches come down by the falling law, not by a flat chance. A dead branch is barely held, so its own
    // weight and the wind decide: still days drop few, storms bring many down. The savanna record puts wood fall at about 285-1,400 kg a
    // hectare a year, with peaks in the rainy season when the storms are (Nigeria, Guinea savanna). --no-branch-fall keeps the old rule.
    if (SOC.branchFall) {
      used('branchFall:weighed');
      if (tree[i] > 0.3 && stick[i] < 4) {
        const wind = typeof windAt === 'function' ? (() => { const [u, v] = windAt((i / W) | 0); return Math.hypot(u, v) * 20; })() : 0,
          m = LV(LAWS.fall.deadBranchKg),
          p = fallShare(m, LAWS.subst.wood, 0.9, wind) * LV(LAWS.fall.branchDeadShare) * tree[i];
        if (rnd() < p) { used('branchFall'); stick[i]++; } // a branch really came down
      }
    } else if (tree[i] > 0.3 && stick[i] < 4 && rnd() < 0.0002 * tree[i]) stick[i]++;
    else if (!SOC.oneDecay && stick[i] && rnd() < (stick[i] > 4 ? 0.0003 : 0.00003)) stick[i]--; // entry 317: wood is swept by substance in stuff.js (a heap still settles faster: backlog): wood rots by the one law; a heap still settles and rots faster, so a shelter needs keeping up
  }
}

function leaveBody(a, cause) {
  if (a.sp === 3) return; // fish: not drawn lying about (they sink)
  const sz = a.S.size || 1,
    young = a.age < a.S.mat ? 0.4 : 1,
    // BUG FIXED 2 Jan 2027 (entry 528): a river square is mostly bank, and the living on it stand on the bank (sim.js, onW), but a body there was 'in the
    // water', out of everybody's reach: a fifth of the kills of the big cats were lost to them after the first stomachful. Out of reach is open water.
    sunk = !!water[idx(a.x, a.y)] && !river[idx(a.x, a.y)];
  BODIES.push({
    x: a.x,
    y: a.y,
    sp: a.sp,
    name: a.name || a.S.n,
    who: a, // so those bonded to it can recognise it when they come across it
    owner: a.killer && a.killer.sp === 2 ? a.killer : null, // the hunter that made the kill (A35)
    t: tick,
    cause,
    germ: typeof carcassGerm === 'function' ? carcassGerm(cause, a.sp) : false, // entry 303: --carcass-disease
    size: sz,
    w: sunk,
    // meat on it: what a hunter already ate is gone; bodies in the water are out of reach
    meat: sunk ? 0 : sz * young * (1 - (a.eaten || 0)),
    meat0: sunk ? 0 : sz * young, // the flesh it had at death (for drawing how much is left; changes nothing)
    // kg of meat in one unit of 'meat' above (for hunters' stomachs, A30)
    // only the edible flesh is meat (A42, entry 81): about half of an animal's weight (impala 54%, Thomson's gazelle 48%, wildebeest 44%,
    // hartebeest 58%: Blumenschine & Madrigal 1993 via Kuipers et al. 2010); --whole-body-meat: the old rule (the whole body)
    kgU: ((a.S.mass ? preyKg(a) : a.sp === 0 && typeof bodyKg === 'function' ? bodyKg(a) : 70 * sz) * (SOC.fleshOnly ? SOC.fleshShare : 1)) / (sz * young),
    // marrow sealed in the long bones of plant-eaters and hunters: only a stone opens it (SOC.marrowShare, an assumption)
    // in kg since entry 79 (SOC.marrowKg): about 0.25% of body weight (impala 154 g of 55 kg, wildebeest 365 g of 165 kg: Blumenschine &
    // Madrigal 1993, via Kuipers et al. 2010); --marrow-units: the old rule (0.15 of the meat, in units)
    marrow: sunk || a.sp === 0 || !SOC.marrow ? 0 : SOC.marrowKg && a.S.mass ? SOC.marrowFrac * preyKg(a) : sz * young * SOC.marrowShare,
    kg0: a.S.mass ? preyKg(a) : a.sp === 0 && typeof bodyKg === 'function' ? bodyKg(a) : 0, // the body's weight at death (A39)
    marrowKg0: SOC.marrowKg && a.S.mass ? SOC.marrowFrac * preyKg(a) : 0, // the carcass's marrow at death, kg (one long bone is an eighth)
  });
  // FIX 30 Dec 2026 (entry 458): the list held 400 bodies at most and the oldest vanished, meat and all, when one more died. With hunters across
  // the whole land (entry 457) that came within about 4 days. A body now goes only as it is eaten, rots and its bones weather (BODY_GONE).
}
// 0 = fresh body … 1 = bare bones; gone after bones have lain a long time
const BODY_BONES = 14 * 96,
  BODY_GONE = 120 * 96;
// someone big enough to keep birds off is at the carcass (or right beside it), awake
function guarded(b) {
  if (typeof G === 'undefined' || !G) return false;
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const l = G[idx(wx(b.x + dx), clamp(b.y + dy, 0, H - 1))];
      if (l) for (const o of l) if (!o.dead && !o.asleep && (o.sp === 2 || o.sp === 0)) return true;
    }
  // a hunter resting at its own kill (it made it, or has eaten from it) keeps the birds off even asleep (backlog A35, entry 70):
  // big cats do not let vultures feed while they feed (Attwell 1963), and leopards feed on a kill for days (Balme et al. 2017);
  // that a resting one deters them is an assumption. --unguarded-sleep: the old rule (only someone awake keeps them off)
  const w = b.owner;
  if (SOC.keepKill && w && !w.dead && !w.gone && w.x === b.x && w.y === b.y) return true;
  return false;
}
function updateBodies() {
  if (tick % 96 === 0) BODIES = BODIES.filter((b) => tick - b.t < BODY_GONE);
  if (tick % 4) return; // once an hour is plenty
  const dt = 4 / DAY; // days
  for (const b of BODIES) {
    if (!(b.meat > 0.001)) continue;
    const i = idx(b.x, b.y),
      night = isNightAt(b.x),
      T = cellTemp(i, night);
    // Insects (blowfly maggots, then beetles) and microbes eat a body from within. How fast depends on
    // warmth: in summer grassland a small carcass loses over 90% of its mass in about 20 days; it
    // roughly doubles with every 10 °C warmer, and stops when frozen.
    // bigger carcasses rot more slowly (A39, entry 80): small pigs (under 35 kg) decomposed 2.82 times faster than large ones (60–90 kg)
    // (Sutherland et al. 2013, Forensic Sci Int), about weight^-0.78 from 20 kg; applied only inside the studied 20–90 kg (smaller
    // bodies rot at the 20 kg rate, bigger at the 90 kg rate: no stretching a pig study to a buffalo). --one-rot-rate: the old rule
    const sizeF = SOC.rotBySize && b.kg0 > 0 ? (clamp(b.kg0, 20, 90) / 20) ** -0.78 : 1,
      q = T > 0 ? 0.12 * 2 ** ((T - 20) / 10) * sizeF : 0,
      bugs = b.meat * (1 - Math.exp(-q * dt));
    b.rot = (b.rot || 0) + (T > 0 ? (T / 20) * (dt / 2) : 0); // 1: going bad (about two days at 20 °C)
    if (q > 0.03) b.flyT = tick;
    // Carrion birds, as they behave on Earth (simplified: what they do, not creatures with minds):
    //  · they search by day, soaring on rising warm air, so they find carcasses on open ground and within
    //    a couple of hours, not under thick forest or at night;
    //  · vultures live where it is warm (Africa, southern Europe and Asia); where the year is cold,
    //    ravens and eagles take a smaller share, more slowly (Wilmers et al. 2003);
    //  · they wait their turn: lions, hyenas and wolves feed first and drive them off, and people can
    //    too, so while a meat-eater or a person is at the carcass the birds hold back.
    let birds = 0;
    if (!b.w && !night && T > 3 && cover(i) < 0.5 && tick - b.t > 8) {
      b.vul = meanTemp(i) > 8; // vultures here, or ravens and eagles
      if (guarded(b)) b.waitT = tick; // they gather and wait
      else {
        birds = (b.meat - bugs) * (1 - Math.exp(-(b.vul ? 1.2 : 0.3) * dt));
        b.birdT = tick;
      }
    }
    b.meat = Math.max(0, b.meat - bugs - birds);
    // what rots goes into the ground, most of it right there
    if (!b.w) {
      soil[i] = Math.min(4, soil[i] + 0.8 * bugs);
      for (const [dx, dy] of MV) {
        const j = idx(wx(b.x + dx), clamp(b.y + dy, 0, H - 1));
        if (!water[j]) soil[j] = Math.min(4, soil[j] + 0.05 * bugs);
      }
    }
  }
}
// a body with meat on it lying at (x, y), freshest first; b.rot >= 1 means it has gone bad
const rotten = (b) => (b.rot || 0) >= 1;
// the bodies lying on one square, in the order they fell; the index is made afresh whenever the list has changed (bodies do not move in it:
// when the window moves, the list is a new one)
let BODYIX = null, BODYIXOF = null, BODYIXN = -1;
const NOBODIES = [];
function bodiesAt(x, y) {
  if (BODYIXOF !== BODIES || BODYIXN !== BODIES.length) {
    BODYIX = new Map();
    for (const b of BODIES) { const k = b.y * W + b.x, l = BODYIX.get(k); if (l) l.push(b); else BODYIX.set(k, [b]); }
    BODYIXOF = BODIES;
    BODYIXN = BODIES.length;
  }
  return BODYIX.get(y * W + x) || NOBODIES;
}
function meatAt(x, y, notSp = -1) {
  let best = null;
  for (const b of bodiesAt(x, y))
    if (b.meat > 0.05 && b.sp !== notSp && (!best || b.t > best.t)) best = b;
  return best;
}
// the ground at a cell, as the hands meet it
const lying = (i) => stone[i] + stick[i] + flake[i] + pyrite[i];
// is there anything on this square a hand could pick up (for --groom-act: an empty-handed reach with nothing to take is toward a body)
const groundTake = (i) => pyrite[i] > 0 || stone[i] > 0 || stick[i] > 0 || flake[i] > 0 || (SOC.materials && ((tree && tree[i] > 0.2) || food[i] > 0.3));
// Taking something up is an ACTIVITY, not a list (entry 333; the owner, 22 Dec 2026: "just sand? fruit, stone, wood, animals, water?
// insects, i dont want a list, i want it to be an activity. how it works in real life. no only in hand, but by a stick, like a snake at
// the end, or by a leaf").
//
// Three things meet, and the laws read all three:
//
//   the body    - what force its muscle can put through a grip, and how much it can carry in one hand;
//   the means   - its bare hands, or whatever it is ALREADY HOLDING. A means has a length, so it can hold a thing away from the skin,
//                 and it soaks up liquid according to what it is made of. A leaf soaks (absorb 0.6 g a gram), wood barely (0.05), stone not
//                 at all. This is how water gets carried at all, and how an adder is lifted without being bitten;
//   the thing   - its own properties: the force holding it (holdN), what it weighs (density), how fine its pieces are (grainMm), whether
//                 it flows, whether it is alive, how far it can strike at whatever reaches for it.
//
// What comes of it follows. A liquid cannot be held in a bare hand at all, and can be soaked up in leaves. A living animal strikes at
// whatever comes inside its reach, so only a means longer than that reach can lift it and a bare hand is refused. Dry grains run through
// the fingers and wet ones hold.
// Nothing here names a thing; add a substance to the laws and every one of these questions already has an answer for it.
const gripForceN = (a) =>
  LV(LAWS.illness.gripNPerMuscle23) * Math.pow(Math.max(0.1, musKg(a)), 2 / 3) * (a.sp === 0 ? LV(LAWS.illness.apeMuscleFactor) : 1);
const oneHandLiftKg = (a) => LV(LAWS.illness.oneArmLiftShare) * (bodyKg(a) || 40);
const handLitres = (a) => LV(LAWS.illness.handVolumeL) * Math.pow((bodyKg(a) || 40) / 70, 1 / 3);
const handAreaM2 = (a) => LV(LAWS.illness.handAreaM2) * Math.pow((bodyKg(a) || 40) / 70, 2 / 3);
const armReachM = (a) => LV(LAWS.illness.armReachM) * Math.pow((bodyKg(a) || 40) / 40, 1 / 3);

// What this body has to work with: its own hands, and the thing already in them.
function meansOf(a) {
  // A cupped hand has a shape like anything else, and the same law reads it: a shallow hollow of about a hand's area. What it does not
  // have is a rim that holds - the fingers are the gaps - so what it contains leaks away as fast as it is poured in. Flat-handed, the
  // depth is zero and the law gives nothing without any special case at all.
  // A hand has a shape like anything else and the same law reads it: a hollow of about a palm's area when cupped, and a rim of that same
  // area for whatever will heap on the flat of it. What a hand also has is GAPS - between the fingers - so anything finer than those runs
  // out of the cup, which is why water and dry sand cannot be contained in one. A heap still stands on the flat of a hand, and that is how
  // dry sand gets carried at all.
  const out = [{
    name: 'its bare hands', away: 0, soaksKg: 0, bare: true,
    depthM: handLitres(a) * 0.001 / handAreaM2(a), // the cup: its volume spread over its area is its depth
    areaM2: handAreaM2(a),
    gapMm: LV(LAWS.illness.handGapMm),
    wallSeeps: true,
  }];
  const F = FORMS[a.hand];
  if (F && !F.burning) {
    const sub = LAWS.subst[F.sub];
    const absorb = sub && sub.absorb ? LV(sub.absorb) : 0;
    out.push({
      name: 'the ' + F.form + ' it was holding',
      away: F.len || 0, // how far from the skin the far end of it is
      soaksKg: absorb * (F.kg || 0), // what it can soak up, by what it is made of
      depthM: F.depthM || 0, // the depth of its hollow, if it has one. Flat is zero and contains nothing.
      areaM2: F.areaM2 || 0,
      gapMm: 0, // a solid thing has no gaps for its contents to run out of
      cavityL: cavityLitres(F.depthM, F.areaM2),
      wallSeeps: !wallHolds(sub), // whether the liquid would seep out through the wall: the wall's doing, not the shape's
      volL: 0,
      form: F,
    });
  }
  return out;
}

// Can this means take this thing? Everything is read off properties; nothing is named.
function takeBy(a, t, m, wet, force, lift) {
  const sub = t.sub;
  const flows = sub.viscosity && LV(sub.viscosity) < LV(LAWS.illness.flowsBelowViscosity);
  const alive = sub.alive && LV(sub.alive) === 1;
  const grain = sub.grainMm ? LV(sub.grainMm) : 0;
  const dens = sub.density ? LV(sub.density) : 1000;
  const hold = sub.holdN ? LV(sub.holdN) : 0;
  if (alive) {
    if (sub.escapes && LV(sub.escapes) === 1) return null; // it flies off before the hand closes
    const strike = sub.strikeReachM ? LV(sub.strikeReachM) : 0;
    const kg = t.unit > 0 ? t.unit : 0.5;
    if (kg > lift) return null;
    // It strikes at whatever comes inside its reach, so only a means LONGER than that reach can lift it: a stick keeps the hand outside,
    // a bare hand is already inside. A bare hand is therefore refused here, not offered-and-bitten. This is why: an ambushing adder is
    // camouflaged — that is its whole living — so nobody can CHOOSE to pick one up; what happens is a hand reaching into grass for
    // something else and closing on it, which is wired in pickUp below where the reach really happens. Offering the snake as a find on
    // every square that held one made hominins take adders bare-handed 26 times a person a year, which was 38 of 38 bites in a 30-day
    // world and most of entry 338's deaths. The registry already declared `onGround: false` for adders; only the rotting process read it.
    if (m.away <= strike && strike > 0) return null;
    return { kg, how: 'at the end of ' + m.name, bitten: false };
  }
  // Whatever is loose on the ground, by one law: what fits in the hollow, plus what will heap above its rim. The substance's own angle of
  // repose says how steep the heap stands, so a liquid (which lies flat) gets nothing from a flat surface and everything from a hollow,
  // and dry sand sits on the flat of a hand where water would run straight off. Nothing here is particular to water.
  if (force < hold) return null; // what holds it to the ground has to be beaten first, whatever is doing the taking
  // Finer than the gaps, so the hollow does not keep it. A liquid has no grains to measure and runs out of ANY gap, which is why a cupped
  // hand carries no water however tightly it is held. (Holding a mouthful long enough to drink from is a different act from carrying it
  // somewhere, and is not this one.)
  const tooFine = (m.gapMm || 0) > 0 && (flows || (grain > 0 && grain < m.gapMm));
  // A wall that soaks lets a LIQUID seep away through it, so the hollow does not keep that; the same wall holds grains perfectly well,
  // which is why a basket woven of leaves carries sand and not water.
  const seepsOut = flows && m.wallSeeps;
  const keeps = !tooFine && !seepsOut;
  const litres = (keeps ? cavityLitres(m.depthM, m.areaM2) : 0) + heapLitres(m.areaM2, reposeAt(sub, wet));
  // the other way a liquid is carried: taken up into the means itself, as a chewed leaf takes up water
  const soaked = flows && m.soaksKg > 0 ? m.soaksKg : 0;
  const byShape = litres * 0.001 * dens;
  // and the third way, which needs neither a hollow nor a heap: it sticks to whatever touched it. A film comes away on the surface, and
  // for something as viscous as honey the film is a millimetre thick and perfectly obvious. This is why sticky things are carried at all.
  const clung = clingKg(sub, m.areaM2);
  const kg = Math.min(Math.max(byShape, soaked) + clung, lift);
  if (!(kg > 0)) return null;
  const how = clung > Math.max(byShape, soaked) ? 'clinging to ' + m.name
    : soaked > byShape ? 'soaked up in ' + m.name
    : m.bare ? (keeps && cavityLitres(m.depthM, m.areaM2) > 0 ? 'a handful' : 'heaped on the flat of its hand')
    : 'carried in ' + m.name;
  return { kg, how, soaked: soaked > byShape, clung, contained: !m.bare && keeps && cavityLitres(m.depthM, m.areaM2) > 0 };
}

// Everything lying on this square that could be reached for, each with the substance it is made of.
// Read from the one registry (stuff.js), so a substance added there is reachable here with no further code.
function graspableHere(i) {
  const out = [];
  for (const t of stuffHere()) {
    if (!t.store || !(t.store[i] > 0)) continue;
    out.push({ name: t.name, store: t.store, sub: t.sub, subName: t.subName, unit: t.unit, onGround: t.onGround });
  }
  // liquid water is not a per-square store in the registry, but it is certainly here and certainly takeable with the right means
  if (typeof water !== 'undefined' && water && water[i] && LAWS.subst.water)
    out.push({ name: 'water', store: null, sub: LAWS.subst.water, subName: 'water', unit: 0, onGround: true });
  return out;
}

function pickUp(a) {
  const i = idx(a.x, a.y);
  const force = gripForceN(a), lift = oneHandLiftKg(a),
    wet = clamp(typeof MOIST !== 'undefined' && MOIST ? MOIST[i] : 0.5, 0, 1);
  const options = [];
  for (const m of meansOf(a)) {
    // a bare hand that is already full cannot take anything else; a thing being held can still be used on something
    if (m.bare && a.hand) continue;
    for (const t of graspableHere(i)) {
      const got = takeBy(a, t, m, wet, force, lift);
      if (!got) continue;
      const form = m.bare ? shapedFormFor(t, i) || handfulFor(t.subName) : a.hand;
      if (!form) continue;
      options.push({ ...got, thing: t, means: m, hand: form });
    }
  }
  if (!options.length) return 0;
  // Among what it CAN take: a whole object before a handful of loose stuff, and then the lightest.
  //
  // The first version of this sorted by weight alone, which looked neutral and was not: grass weighs less than a stone, grass grows almost
  // everywhere, so a hand reaching down took grass every time and A STONE COULD NEVER BE PICKED UP AT ALL. In a world whose only tools are
  // stones that quietly removes the technology - caught by tests/items.test.js, not by anything failing (entry 336).
  //
  // Preferring a whole object is not invented for the occasion: it is the inborn pull this engine already models two files away, where
  // src/brain.js biases A_TAKE from the senses of an object nearby because "small children are drawn to objects and bang whatever they
  // hold". That is the same evidence, applied to WHICH thing rather than WHETHER to reach.
  //
  // What is still uncaused is the choice BETWEEN objects - a stone or a stick, for cracking or for digging. The brain has one A_TAKE and no
  // way to name a target, so it cannot want one rather than the other, and this sort decides for it. That is open fault 11 in
  // docs/CAUSE-AUDIT.md and wants the brain, not a longer sort.
  const whole = (o) => (o.means.bare && shapedFormFor(o.thing, i) ? 0 : 1);
  options.sort((x, y) => (x.bitten ? 1 : 0) - (y.bitten ? 1 : 0) || whole(x) - whole(y) || x.kg - y.kg);
  const took = options[0];
  if (took.means.bare) { a.wearU = 0; a.edgeU = 0; a.hand = took.hand; }
  // what the means is now carrying, named and weighed: the laws of force read this, not a form's name
  a.heldLoad = { sub: took.thing.subName, kg: took.kg, how: took.how };
  if (took.thing.store) {
    const unit = took.thing.unit > 0 ? took.thing.unit : 0;
    const take = unit > 0 ? Math.min(took.thing.store[i], took.kg / unit) : Math.min(took.thing.store[i], took.thing.store[i] >= 1 ? 1 : 0.01);
    took.thing.store[i] -= take;
    // FIX 29 Dec 2026 (entry 450): what is carried off the ground leaves the books by name, and comes back to them when put down (below).
    // Before, a picked handful of fallen fruit simply left the ground with no record.
    // (in the store's own units, as the plant books keep them; stores counted one by one - stones, branches - keep no such book)
    if (typeof plantLog === 'function' && took.thing.store instanceof Float32Array) plantLog(took.thing.subName, -take, 'carried off');
  }
  // A bare hand reaching into grass for something else can close on an adder lying in it. Geometry again, not a guess: the hand goes to one
  // spot, and the share of the square where that spot is inside the snake's reach is a circle of that reach over the area of the square —
  // about eight millionths. A hand that actually closes on an adder is struck: that is not a near-pass a snake can ignore, it is a grab.
  if (took.means.bare && typeof SNAKE !== 'undefined' && SNAKE && SNAKE[i] && typeof snakeStrike === 'function') {
    const reach = LV(LAWS.subst.adder.strikeReachM), sqM = LV(LAWS.phys.squareM);
    if (rnd() < (Math.PI * reach * reach) / (sqM * sqM)) snakeStrike(a, 'adder', 'reached');
  }
  return a.hand;
}

// the shaped form a thing already has, if the ground holds it that way (a cobble, a branch, a flake) - read from FORMS, not named here
function shapedFormFor(t, i) {
  for (let h = 1; h < FORMS.length; h++) {
    const F = FORMS[h];
    if (!F || F.generated || F.burning || F.sub !== t.subName) continue;
    const store = F.sub === 'pyrite' ? pyrite : F.sub === 'wood' ? stick : F.edge ? flake : F.sub === 'stone' ? stone : null;
    if (store && store[i] > 0) return h;
  }
  return 0;
}

function putDown(a) {
  // --laws (entry 284): dropped into a river or lake, a thing floats away or sinks by its density (Archimedes, laws.js); what sinks lies
  // on the bed where it fell and can be picked up again; what floats is carried off
  if (LW('tools') && typeof FORMS !== 'undefined' && FORMS[a.hand] && water[idx(a.x, a.y)]) {
    const i = idx(a.x, a.y), F = FORMS[a.hand];
    if (!floats(F.sub)) { if (F.sub === 'stone') (F.edge ? flake : stone)[i] = Math.min(6, (F.edge ? flake : stone)[i] + 1); else if (F.sub === 'pyrite') pyrite[i] = Math.min(6, pyrite[i] + 1); }
    if (globalThis.__TL) globalThis.__TL[floats(F.sub) ? 'floatedAway' : 'sank'] = (globalThis.__TL[floats(F.sub) ? 'floatedAway' : 'sank'] || 0) + 1;
    a.hand = 0;
    return;
  }
  if (a.hand === 8) { const i = idx(a.x, a.y); if (!water[i]) stone[i] = Math.min(6, stone[i] + 1); a.hand = 0; return; } // a blunt flake lies as a small stone (the ground keeps counts only)
  if (a.hand >= 6) {
    // a handful goes back where it came from if the ground keeps that substance, and scatters if it does not (entry 333).
    // Nothing is destroyed by being put down: it is on the ground again, or named as scattered.
    const F2 = FORMS[a.hand], i2 = idx(a.x, a.y);
    if (F2 && F2.generated) {
      // (entry 450: to a store on the GROUND: a handful of leaves went back into the young leaves on the tree)
      const back = stuffHere().find((t) => t.subName === F2.sub && t.store && t.onGround);
      if (back) { const put = F2.kg > 0 && back.unit > 0 ? F2.kg / back.unit : 0.01; back.store[i2] += put; if (typeof plantLog === 'function' && back.store instanceof Float32Array) plantLog(F2.sub, put, 'carried off'); }
      else if (typeof plantLog === 'function') plantLog(F2.sub, -F2.kg, 'scattered on the ground');
    }
    a.hand = 0;
    a.heldKg = 0;
    return;
  } // leaves and grass just fall and scatter
  const i = idx(a.x, a.y),
    L = a.hand === 1 ? stone : a.hand === 2 || a.hand === 4 ? stick : a.hand === 5 ? pyrite : flake;
  // branches can be heaped up (a pile of them is a shelter: forest.js); other things only a few to a place
  if (a.hand && !water[i]) L[i] = Math.min(L === stick && SOC.shelter ? 16 : 6, L[i] + 1);
  a.hand = 0;
}
