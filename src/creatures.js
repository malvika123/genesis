// Genesis — Bodies and genes: creating creatures, personality, and how children inherit from their parents.
// Copyright (c) 2026 Malvika Sen. MIT License.

// ---------- creatures ----------
const gene = (sp, inst) => ({
  s: 0.8 + rnd() * 0.5,
  v: 4 + rnd() * 3,
  m: 0.8 + rnd() * 0.5,
  c: 0.2 + rnd() * 0.6,
  b: 0.6 + rnd() * 0.8,
  so: 0.5 + rnd(),
  bs: sp === 0 && ERA === 'hominin' ? 0.27 + rnd() * 0.09 : 0.75 + rnd() * 0.25, // how big a brain it can grow (inherited; early hominins about a third of a person's)
  lr: 0.8 + rnd() * 0.4, // how quickly it learns (inherited)
  im: 0.1 + rnd() * 1.6, // how much it learns from others: copying them (inherited); feeling their pain and fear is vf (below) unless --one-social-gene
  vl: rnd() * 0.3, // vocal control and learning: low, as in our ape-like ancestors (voice.js)
  pg: rnd() * 0.3, // the urge to point
  sh: rnd() * 0.3, // the pleasure of sharing attention
  al: 0.2 + rnd() * 0.6, // how much it cares for others' young (inherited; family is cared for regardless)
  pb: rnd(), // whom it copies: 0 anyone, 1 strongly prefers those doing well (inherited)
  cf: rnd(), // how much it goes with what most others are doing (inherited)
  w: newW(sp, inst),
  ...laterTraits(),
  nm: rnd3(), // the neutral marker (entry 86): inherited and mutated like the other 0-1 traits, read by nothing; its own stream
  // --body-model (entry 125): inherited potential for adult size (sz) and for muscle (st), around 1, from the separate stream rnd2 so worlds are unchanged with the switch off; a spread of SOC.bodySpread either way (an assumption: 0 = everyone the same)
  ...(SOC.bodyModel && sp === 0 ? { sz: 1 + (rnd2() * 2 - 1) * SOC.bodySpread, st: 1 + (rnd2() * 2 - 1) * SOC.bodySpread * 2 } : {}),
  // --dexterity (entry 135): inherited precision of the hand (thumb and finger), 1 = as the old rates assumed, around SOC.dexMean; own random stream (rnd2), only when on
  ...(SOC.bodyHeat && sp === 0 ? { sw: 1 + (rnd2() * 2 - 1) * 0.1 } : {}), // --body-heat (entry 248): inherited sweating ability, founders about ape-like (1), own random stream
  ...(SOC.dexterity && sp === 0 ? { dx: Math.min(1.2, SOC.dexMean * (1 + (rnd2() * 2 - 1) * 0.1)) } : {}),
});
// Traits added later, drawn from their own random stream (state.js: rnd2) so worlds stay the same without them.
// tm: timidity — how strongly fear rises and pulls away from danger; inborn temperament differs and is partly inherited
// (rhesus monkeys: freezing under threat about 30–40% heritable, Kalin lab). pc: parental care — how strongly its own
// young's hunger moves it to share food; mothers differ in consistent styles (rhesus: Fairbanks). Both 0.4–1.6 around 1:
// the spread is an assumption.
// vf: how strongly it feels others' pain and fear (vicarious fear and pain), split from im (copying) on 12 Nov 2026:
// observational fear learning uses its own brain systems (Olsson & Phelps 2007), and attention to threat and to others
// are separate, weakly heritable traits in rhesus monkeys (8–14% and 10%); no study shows they are inherited apart, so the
// split is a way to measure which one selection acts on (`--one-social-gene`: one gene for both, the old rule).
const laterTraits = () => ({ tm: 0.4 + rnd2() * 1.2, pc: 0.4 + rnd2() * 1.2, ...(SOC.vicarGene ? { vf: 0.1 + rnd2() * 1.6 } : {}), ...(SOC.foodChoice ? { ts: 1 + LV(LAWS.liking.tongueSpread) * (2 * rnd2() - 1), tb: 1 + LV(LAWS.liking.tongueSpread) * (2 * rnd2() - 1) } : {}) }); // ts, tb: how strongly it tastes sweet and bitter
const mut2 = (v, lo, hi) => clamp(rnd2() < SOC.mutP ? v + (rnd2() - 0.5) * SOC.mutStep * v : v, lo, hi);
function mk(sp, x, y, sex, g, gen, age, k = KDEF[sp]) {
  const a = {
    id: NID++,
    sp,
    k, // which kind of animal (see KINDS)
    S: KBIO[k], // its biology
    x,
    y,
    sex,
    age,
    g,
    gen,
    lw: Float32Array.from(g.w),
    eP: new Float32Array(g.w.length),
    eV: new Float32Array(g.w.length),
    xi: new Float32Array(NI),
    h: new Float32Array(hOf(g.w)),
    cm: null, // which senses → thinking-unit connections exist (regions, then pruning)
    nh: 0, // thinking units grown so far
    pruned: 0,
    stress: 0,
    da: 0, // the last dopamine-like signal: better (+) or worse (−) than expected
    mod: 1, // how strongly the mood chemicals are turning its learning up or down
    z: new Float32Array(NA),
    zv: new Float32Array(NV), // the voice's options this moment
    voice: 0, // 0 silent, 1 crying, 2 screaming, 3 speaking (the word itself is in .word)
    e: 80,
    w: 85,
    hp: 100,
    painA: 0,
    painW: 0,
    sl: rnd() * 0.6,
    asleep: false,
    acc: 0,
    cd: 0,
    kcd: 0,
    fd: 0,
    rd: false,
    fear: 0,
    lo: 0,
    pr: 0,
    V: 0,
    Vp: 0,
    has: false,
    act: A_STAY,
    wasW: false,
    Dp: new Float32Array(9),
    bonus: new Float32Array(9),
    rk: new Float32Array(9),
    cz: new Float32Array(9),
    ev: new Array(9).fill(null),
    cold: 0,
    lg: {},
    les: [],
    mom: null,
    kid: null,
    dead: false,
    gone: false,
    found: false,
    learn: 0,
    lf: Math.max(KBIO[k].mat * 2, KBIO[k].life * clamp(0.72 + gauss() * 0.2, 0.45, 1)),
    vis: new Uint8Array((W >> 2) * (H >> 2)),
    mw: null,
    mf: null,
    mwT: 0,
    mfT: 0,
    vc: 0,
    th: 'Just born.',
    cause: '',
    name: sp === 0 ? nameIt() : '',
    bond: 0,
    metAny: false,
    cuX: 1,
    cuT: 0,
    mate: null,
    trap: 0,
    wh: null,
    hunch: null,
    whO: null,
    ts: [],
    lu: 0,
    shared: 0,
    hd: (rnd() * 8) | 0, // which way it faces (one of the eight directions)
    hm: new Float32Array(NM), // what it was just thinking: its brain's last state, fed back in
    xl: new Float32Array(NI), // what it sensed at its last choice
    mem: [], // striking moments, replayed in sleep
    dream: null,
    hand: 0,
    heat: 0,
    grief: 0, // after the death of its partner, child or mother
    rage: 0, // after being attacked
    bored: 0, // grows while nothing new happens
    play: 0, // what it is holding: 0 nothing, 1 stone, 2 stick, 3 sharp stone
    nuts: 0,
  };
  // its brain's wiring: region units only connect to their region's senses
  const units = a.h.length;
  a.cm = new Uint8Array(units * NI);
  const lay = layOf(g, units);
  for (let j = 0; j < units; j++) for (let i = 0; i < NI; i++) a.cm[j * NI + i] = wiredL(lay, j, i) ? 1 : 0;
  a.nh = grownUnits(a);
  if (sp === 0) genRecord(a);
  a.per = sp === 0 ? newPerception(a) : null;
  a.p0 = PR.map((_, k) => probe(a.lw, k));
  return a;
}
// for traits that run from 0 to 1, a mutation is a small step either way (a share of 0 can still change)
// The mutation rule (registered in docs/ASSUMPTIONS.md, entry 86): at each birth each inherited trait changes with chance SOC.mutP,
// by a step drawn evenly within ±SOC.mutStep/2 (of its value; for 0–1 traits, absolute); each inborn wire with chance SOC.wireMutP,
// by a bell-shaped step of SOC.wireMutSd. An assumption: real mutational variance is far smaller per generation (Houle et al. 1996).
function mutA(v, lo, hi) {
  return clamp(rnd() < SOC.mutP ? v + (rnd() - 0.5) * SOC.mutStep : v, lo, hi);
}
function mut(v, lo, hi) {
  return clamp(rnd() < SOC.mutP ? v + (rnd() - 0.5) * SOC.mutStep * v : v, lo, hi);
}
// the neutral marker mutates by the same rule, on its own stream
const mut3 = (v) => clamp(rnd3() < SOC.mutP ? v + (rnd3() - 0.5) * SOC.mutStep : v, 0, 1);
// A child gets a random mix of both parents' inborn wiring. Only habits a parent learned strongly (well-worn, repeated) can pass on, each with a 50% chance and only partly.
function child(p, q) {
  const w = new Float32Array(p.g.w.length);
  for (let i = 0; i < w.length; i++) {
    // only the inborn wiring is inherited — what a parent learned in its life is not (it can pass on
    // only by the child watching and copying)
    let v = rnd() < 0.5 ? p.g.w[i] : q.g.w[i];
    if (rnd() < SOC.wireMutP) v += gauss() * SOC.wireMutSd;
    w[i] = clamp(v, -6, 6);
  }
  // region units stay wired only to their own senses
  const units = hOf(w),
    lay = childLayout(p.g, q.g, units);
  for (let j = 0; j < units; j++) for (let i = 0; i < NI; i++) if (!wiredL(lay, j, i)) w[OI + j * NI + i] = 0;
  const pk = (k) => (rnd() < 0.5 ? p.g[k] : q.g[k]);
  return {
    s: mut(pk('s'), 0.4, 2),
    v: mut(pk('v'), 2, 10),
    m: mut(pk('m'), 0.4, 2),
    c: mut(pk('c'), 0.05, 1),
    b: mut(pk('b'), 0.3, 1.8),
    so: mut(pk('so'), 0.2, 2),
    bs: mut(pk('bs') ?? 0.9, ERA === 'hominin' ? 0.2 : 0.5, 1), // can evolve larger, up to a modern brain
    lr: mut(pk('lr') ?? 1, 0.4, 2),
    lay,
    im: mut(pk('im') ?? 1, 0.05, 3),
    vl: mutA(pk('vl') ?? 1, 0, 1),
    pg: mutA(pk('pg') ?? 1, 0, 1),
    sh: mutA(pk('sh') ?? 1, 0, 1),
    al: mutA(pk('al') ?? 0.5, 0, 1),
    pb: mutA(pk('pb') ?? 0.5, 0, 1),
    cf: mutA(pk('cf') ?? 0.3, 0, 1),
    tm: mut2((rnd2() < 0.5 ? p.g.tm : q.g.tm) ?? 1, 0.3, 1.8),
    pc: mut2((rnd2() < 0.5 ? p.g.pc : q.g.pc) ?? 1, 0.3, 1.8),
    ...(SOC.foodChoice ? { ts: mut2((rnd2() < 0.5 ? p.g.ts : q.g.ts) ?? 1, 0.1, 2), tb: mut2((rnd2() < 0.5 ? p.g.tb : q.g.tb) ?? 1, 0.1, 2) } : {}),
    ...(SOC.vicarGene ? { vf: mut2((rnd2() < 0.5 ? p.g.vf : q.g.vf) ?? 1, 0.05, 3) } : {}),
    nm: mut3((rnd3() < 0.5 ? p.g.nm : q.g.nm) ?? 0.5),
    ...(SOC.bodyHeat && p.g.sw !== undefined ? { sw: mut2((rnd2() < 0.5 ? p.g.sw : q.g.sw) ?? 1, 0.5, 5) } : {}),
    ...(SOC.dexterity && p.g.dx !== undefined ? { dx: mut2((rnd2() < 0.5 ? p.g.dx : q.g.dx) ?? SOC.dexMean, 0.2, 1.2) } : {}),
    ...(SOC.bodyModel && p.g.sz !== undefined ? { sz: mut2((rnd2() < 0.5 ? p.g.sz : q.g.sz) ?? 1, 0.6, 1.5), st: mut2((rnd2() < 0.5 ? p.g.st : q.g.st) ?? 1, 0.4, 2) } : {}),
    w,
  };
}
// Where the first creatures are born. Fish anywhere in the water. People start together as a small
// band in one warm, low-lying region near fresh water, as early humans lived. Each kind of animal starts where it would live — bison on open grassland, deer at
// the woodland edge, big cats in warm lands, bears in cool forests — in herds, a pack, or pairs.
function spawn(sp, n, inst) {
  const kinds = KINDS.map((k, i) => i).filter((i) => KINDS[i].sp === sp && !KINDS[i].extra); // extra kinds are added on top, below
  // share the starting number between the kinds, at least one pair of each when there are enough
  const counts = kinds.map((k) => Math.round(n * KINDS[k].share));
  if (n >= 2 * kinds.length) counts.forEach((c, j) => (counts[j] = Math.max(2, c)));
  // then trim from (or add to) the most numerous kind until the total is right
  let extra = counts.reduce((t, c) => t + c, 0) - n;
  while (extra > 0) {
    const j = counts.indexOf(Math.max(...counts));
    counts[j]--;
    extra--;
  }
  for (let j = 0; extra < 0; j = (j + 1) % counts.length) (counts[j]++, extra++);
  // with the prey map, antelope and buffalo are herds that appear near hominins and hunters (preymap.js), not founders
  kinds.forEach((k, j) => !(SOC.preyMap && PREYK.includes(k)) && spawnKind(sp, k, counts[j], inst));
  // K.startN (24 Dec 2026): how many of this kind start, as a PROPERTY OF THE KIND, falling back to the shared "a pair" default. Added because
  // Theropithecus - the most abundant primate in the African fossil record - was starting as 2 animals like every other extra, which is the opposite
  // of dominant and is no social unit for a band-living monkey (the owner: "fix the pair thing, monkeys should be a proper band").
  KINDS.forEach((K, k) => K.extra && K.sp === sp && spawnKind(sp, k, K.startN ?? (sp === 1 ? SOC.extraHerdN : SOC.extraN), inst)); // the extra kinds, on top of the base numbers (entries 127, 128)
}
function spawnKind(sp, k, n, inst) {
  const K = KINDS[k],
    land = (i) => !water[i] && !rock[i] && !pit[i] && alt[i] < 1.5;
  const freshNear = (x, y) => {
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        if (!inb(x, y + dy)) continue;
        const j = idx(x + dx, y + dy);
        if (water[j] && !salt[j]) return true;
      }
    return false;
  };
  const suits = (i, x, y, t) => {
    if (!land(i) || alt[i] > 0.8) return false;
    if (sp === 0) return Math.abs(lat(y)) <= 0.45 && (t > 3000 || freshNear(x, y));
    // a hunting group starts at least a home range away from the band's camp (lion and wolf territories
    // span roughly 20–1,000 km²): they meet the band later, by roaming, not by being placed beside it
    if (sp === 2 && SOC.home && BANDAT && t < 4000 && wrapDist(x, y, BANDAT[0], BANDAT[1]) < 10) return false;
    // and where its prey lives: carnivores live where their prey is — their numbers follow prey biomass (Carbone &
    // Gittleman 2002); no leopard population lives hundreds of kilometres from any antelope. A hunter starts (and a
    // newcomer arrives) only with plant-eaters within 8 squares (an assumption: about the spread of a hunting group; tested at 8 and 4, `--prey-radius`).
    // Without this, big cats started far from every herd and starved (research log entry 40). --hunters-anywhere: the old rule.
    if (sp === 2 && SOC.nearPrey && t < 4500 && SOC.preyMap && !preyNear(x, y, SOC.preyRadius)) return false;
    if (sp === 2 && SOC.nearPrey && t < 4500 && !SOC.preyMap && !ag.some((o) => o.sp === 1 && !o.dead && wrapDist(x, y, o.x, o.y) <= SOC.preyRadius)) return false;
    const h = K.hab;
    if (!h) return true;
    const T = meanTemp(i),
      loose = t > 2500 ? 6 : 0;
    return (
      T >= h.t[0] - loose &&
      T <= h.t[1] + loose &&
      tree[i] >= h.tree[0] - loose / 20 &&
      tree[i] <= h.tree[1] + loose / 20 &&
      (sp !== 1 || t > 3000 || freshNear(x, y))
    );
  };
  // Where our own species lived for most of its first 250,000 years: tropical Africa's mosaic of
  // grassland and open woodland, close to lakes, rivers and springs — warm, but not desert (fossil and
  // archaeological sites from Jebel Irhoud to Omo, Olorgesailie and the Kalahari margins; foragers camp
  // within a few kilometres of fresh water). Every cell of the world is checked, and the band starts at
  // one of those that fit, picked at random.
  const near = (x, y, r, f) => {
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r; dx <= r; dx++) if (inb(x, y + dy) && f(idx(x + dx, y + dy))) return true;
    return false;
  };
  const homeland = (i, x, y, strict) =>
    land(i) &&
    Math.abs(lat(y)) * 80 <= 25 &&
    (!SOC.earth || (lonOf(x) > -18 && lonOf(x) < 52)) && // on the real Earth: in Africa
    ter[i] !== 1 &&
    meanTemp(i) >= 18 &&
    meanTemp(i) <= 27 &&
    (typeof MOIST === 'undefined' || !MOIST || MOIST[i] >= 0.35) &&
    near(x, y, 3, (j) => water[j] && !salt[j]) &&
    // grassland and woodland side by side
    (!strict || (near(x, y, 2, (j) => !water[j] && tree[j] < 0.2) && near(x, y, 2, (j) => tree[j] > 0.35)));
  const homeSite = () => {
    for (const strict of [true, false]) {
      const c = [];
      for (let y = SOC.valley ? 30 : 0; y < (SOC.valley ? H - 30 : H); y++) for (let x = SOC.valley ? 30 : 0; x < (SOC.valley ? W - 30 : W); x++) if (homeland(idx(x, y), x, y, strict)) c.push([x, y]); // the valley: not within 30 squares (7.5 km) of its walls
      if (c.length) return c[(rnd() * c.length) | 0];
    }
    return null;
  };
  let cx = -1,
    cy = -1;
  const centre = () => {
    cx = cy = -1;
    if (sp === 0 && SOC.home) {
      const h = homeSite();
      if (h) {
        [cx, cy] = h;
        return;
      }
    }
    for (let t = 0; t < 5000; t++) {
      const x = (rnd() * W) | 0,
        y = (rnd() * H) | 0;
      if (!suits(idx(x, y), x, y, t)) continue;
      cx = x;
      cy = y;
      break;
    }
  };
  // herds of about five, a single pack of wolves, pairs of solitary hunters, one group of people
  // K.band (24 Dec 2026): a kind that lives in one large group says so itself, instead of being broken into the default fives. Gelada bands
  // average 45.0 +/- 2.53 in one Ethiopian population and are the only analogue for Theropithecus, so its band arrives as a band.
  const group = K.band ?? (sp === 1 ? 5 : sp === 2 ? (K.pack ? 99 : 2) : 99);
  if (sp !== 3) centre();
  if (sp === 0) BANDAT = cx >= 0 ? [cx, cy] : null;
  for (let j = 0; j < n; j++) {
    if (sp !== 3 && j > 0 && j % group === 0) centre();
    let x,
      y,
      t = 0;
    do {
      x = (rnd() * W) | 0;
      y = (rnd() * H) | 0;
      if (cx >= 0 && t < 3000) {
        const r = K.band ? Math.max(4, Math.round(Math.sqrt(K.band))) : sp === 0 ? 3 : sp === 1 ? 4 : K.pack ? 5 : 8; // people start together, as a band; a declared band spreads with its own size, so 45 monkeys are not stacked on 81 squares
        x = wx(cx + Math.round((rnd() * 2 - 1) * r));
        y = clamp(cy + Math.round((rnd() * 2 - 1) * r), 0, H - 1);
      }
      t++;
    } while (
      t < 6000 &&
      ((sp === 3 ? !water[idx(x, y)] : !land(idx(x, y))) ||
        // every hunter of a group, not only where the group is centred, starts away from the band's camp (bug B28: a pair's second
        // animal could start beside the camp; --old-hunter-placement: the old rule)
        (sp === 2 && SOC.campFix && SOC.home && BANDAT && t < 3000 && wrapDist(x, y, BANDAT[0], BANDAT[1]) < 10))
    );
    // the first of every kind start as young adults: grown bodies, blank minds
    const c = mk(sp, x, y, j % 2, gene(sp, inst), 0, (KBIO[k].smat * (1 + rnd() * 0.3)) | 0, k);
    c.found = true;
    if (c.per) c.per = newPerception(c); // founders see like grown-ups
    ag.push(c);
  }
}

// Animals cross into this window from the land around it (entry 332, cause audit). The rescue effect is real ecology - a small local
// population persists because animals keep arriving from outside (Brown & Kodric-Brown 1977; one marten a year cut a population's
// 100-year extinction risk below 1%, Wisconsin, J. Wildl. Manage. 2019) - and one simulated valley holds a few hunters where the real
// landscape held thousands (Serengeti leopards about 5.5 per 100 km2: Allen et al. 2020).
//
// But the way it was done read the world from outside it: `rescue()` counted how many of a kind were left and, if fewer than four,
// made one appear. A leopard walking into a valley does not know the local leopard count. That trigger was removed on 22 Dec 2026
// (docs/CAUSE-AUDIT.md, fault 3); animals now enter only through the density of the land around the window, below.
//
// What is still not honest here, and is written down rather than hidden: the replacement also reads a count. It works out how many of
// a kind the zone WOULD hold at the real density and tops up the difference, so the number inside is still steered toward a target
// instead of following from animals moving. The honest form is a flux across the window's edge in both directions, set by the density
// on each side and by how fast the kind travels, with nothing aimed at a number. That is the next build.
//
// --hunters-walk-in (entry 457; the owner, 30 Dec 2026: "I don't want the animals to just appear, there should always be a cause"): that
// build. Every hunter lives somewhere on the watched land from the world's first moment (huntersOfTheLand, the same standing as the founders
// and the trees), leaves by walking over the edge of it (the walking step, sim.js), and others come in only over that edge (edgeHunters).
// Nothing counts how many are left inside and nothing aims at a number: a hunter that dies or is driven off is gone until another happens by.
let EDGEK = [], // by kind: how many of its hunters have walked off this land, and over how many hunter-steps, in each step of the last day (a day, so that night and day both count)
  EDGESQ = null, // the land squares along the edge
  EDGELAND = []; // by kind: how many squares of this land suit it
// The edge lies EDGEIN squares (3 km) inside the window's own, so that an animal walking up to it sees, smells and hears ordinary land
// ahead. At the window's very edge there is nothing to sense, and hunters turned back from it as from a wall: twice as many came in as went out.
const EDGEIN = 12,
  offLand = (x, y) => x < EDGEIN || x >= W - EDGEIN || y < EDGEIN || y >= H - EDGEIN;
const huntLand = (i) => !water[i] && !rock[i] && !pit[i] && alt[i] < 1.5,
  huntDens = (K) => (K.densGuess && SOC.guessDensMul !== 1 && used('guessDensMul'), K.dens * SOC.densMul * (K.densGuess ? SOC.guessDensMul : 1) * 0.0625) / 100, // hunters per valley square
  huntSuits = (K, i) => { const T = K.hab ? meanTemp(i) : 0; return !K.hab || (T >= K.hab.t[0] - 6 && T <= K.hab.t[1] + 6); };
function hunterAt(k, i) {
  const c = mk(2, i % W, (i / W) | 0, rnd() < 0.5 ? 1 : 0, gene(2, true), 0, (KBIO[k].smat * (1 + rnd() * 0.3)) | 0, k);
  if (c.per) c.per = newPerception(c);
  ag.push(c);
  return c;
}
// the hunters that live on these squares, at their real density: the whole land when the world begins, the new strip when the window moves
function huntersOfTheLand(sq) {
  const keep = USE2;
  USE2 = true;
  try {
    for (let k = 0; k < KINDS.length; k++) {
      const K = KINDS[k];
      if (K.sp !== 2 || !K.dens) continue;
      const L = sq.filter((i) => !offLand(i % W, (i / W) | 0) && huntLand(i) && huntSuits(K, i)), e = huntDens(K) * L.length, m = Math.floor(e) + (rnd() < e - Math.floor(e) ? 1 : 0);
      for (let q = 0; q < m; q++) hunterAt(k, L[(rnd() * L.length) | 0]).found = tick === 0;
    }
  } finally { USE2 = keep; }
}
// Each step: those that walked over the edge are off this land, and others walk in over it. How many: a hunter out there is as likely to
// step over the line as one of ours is, counted from what this kind has really done here; the land beyond holds the kind's real density. (Two
// earlier forms worked the rate out from density and pace as if hunters walked evenly in all directions; they do not near the edge, where the
// prey and the companions they can sense are all on this side, and over 5 days 478 came in against 325 out.)
function edgeHunters() {
  if (!EDGESQ) {
    EDGESQ = [];
    for (let i = 0; i < W * H; i++) { const x = i % W, y = (i / W) | 0; if (!offLand(x, y) && (x === EDGEIN || x === W - 1 - EDGEIN || y === EDGEIN || y === H - 1 - EDGEIN) && huntLand(i)) EDGESQ.push(i); }
    EDGELAND = KINDS.map((K) => { let n = 0; if (K.sp === 2 && K.dens) for (let i = 0; i < W * H; i++) if (!offLand(i % W, (i / W) | 0) && huntLand(i) && huntSuits(K, i)) n++; return n; });
  }
  let out = false;
  for (const a of ag) if (a.crossed) { out = true; if (EDGEK[a.k]) EDGEK[a.k].outs[(tick + DAY - 1) % DAY]++; CROSSED.out[a.k] = (CROSSED.out[a.k] || 0) + 1; }
  if (out) ag = ag.filter((a) => !a.crossed);
  used('huntersWalkIn:weighed');
  const keep = USE2;
  USE2 = true;
  try {
    for (let k = 0; k < KINDS.length; k++) {
      const K = KINDS[k], P = EDGEK[k];
      if (K.sp !== 2 || !K.dens || !P || !EDGESQ.length) continue;
      let outs = 0, steps = 0;
      for (let t = 0; t < DAY; t++) { outs += P.outs[t]; steps += P.steps[t]; }
      P.outs[tick % DAY] = P.steps[tick % DAY] = 0; // this step's own count starts afresh
      if (!steps) continue;
      const e = huntDens(K) * EDGELAND[k] * (outs / steps), m = Math.floor(e) + (rnd() < e - Math.floor(e) ? 1 : 0);
      for (let q = 0; q < m; q++) {
        const i = EDGESQ[(rnd() * EDGESQ.length) | 0];
        if (!huntSuits(K, i)) continue;
        const like = ag.filter((o) => o.k === k && !o.dead), c = hunterAt(k, i);
        // it has been living out there as its kind lives here: as fed and watered as one of them, not with a stomach that has never held a meal
        if (like.length) { const o = like[(rnd() * like.length) | 0]; c.e = o.e; c.w = o.w; if (o.gut !== undefined) c.gut = o.gut; }
        c.hd = c.x === EDGEIN ? MV.findIndex((d) => d[0] === 1 && d[1] === 0) : c.x === W - 1 - EDGEIN ? MV.findIndex((d) => d[0] === -1 && d[1] === 0) : MV.findIndex((d) => d[0] === 0 && d[1] === (c.y === EDGEIN ? 1 : -1));
        c.acc = rnd(); // caught in mid-stride, not setting off from a standstill
        c.newcomer = true;
        c.cameT = tick;
        CROSSED.in[k] = (CROSSED.in[k] || 0) + 1;
        used('huntersWalkIn');
      }
    }
  } finally { USE2 = keep; }
}
function realDensities() {
  const hum = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (!hum.length) return;
  const R = SOC.densZone,
    land = (i) => !water[i] && !rock[i] && !pit[i] && alt[i] < 1.5,
    mark = (r) => {
      const m = new Uint8Array(W * H);
      for (const h of hum)
        for (let dy = -r; dy <= r; dy++)
          for (let dx = -r; dx <= r; dx++) if (inb(h.x, h.y + dy)) m[idx(wx(h.x + dx), h.y + dy)] = 1;
      return m;
    },
    inner = mark(R),
    outer = mark(R + Math.max(3, Math.ceil(R / 3))),
    near = mark(Math.floor(R * 0.6)); // newcomers never appear this close to a hominin (globe, 1 square: its own square only; valley, 18 squares: within 10 squares = 2.5 km)
  let Z = 0;
  const ring = [];
  for (let i = 0; i < W * H; i++)
    if (inner[i] && land(i)) {
      Z++;
      if (!near[i]) ring.push(i);
    }
  const n = [];
  let left = false;
  for (const a of ag) {
    if (a.sp !== 2 || a.dead || a.gone) continue;
    const i = idx(a.x, a.y);
    if (!outer[i]) {
      a.left = true;
      left = true;
      // Nothing leaves this model without a name (the owner's rule, 20 Dec 2026). It walked out of the window we are watching;
      // it is not dead, and the kg of it are no longer ours to account for.
      if (typeof CROSSED !== 'undefined') CROSSED.out[a.k] = (CROSSED.out[a.k] || 0) + 1;
    } else if (inner[i]) n[a.k] = (n[a.k] || 0) + 1;
  }
  if (left) ag = ag.filter((a) => !a.left || ((a.left = false), false));
  USE2 = true;
  try {
    for (let k = 0; k < KINDS.length; k++) {
      const K = KINDS[k];
      if (K.sp !== 2 || !K.dens || !ring.length) continue;
      // --guess-dens-mul (entry 443): the extinct kinds' densities (densGuess) are a stand-in, not a count - nothing measures them - so they
      // can be scaled on their own, to test that unknown at both ends; the measured kinds (leopard, spotted hyena) are untouched
      if (K.densGuess && SOC.guessDensMul !== 1) used('guessDensMul');
      const want = (K.dens * SOC.densMul * (K.densGuess ? SOC.guessDensMul : 1) * Z * (SOC.valley ? 0.0625 : SQKM)) / 100,
        gap = want - (n[k] || 0);
      if (gap <= 0) continue;
      const e = tick < DAY ? gap : gap / SOC.densTau,
        m = Math.floor(e) + (rnd() < e - Math.floor(e) ? 1 : 0);
      for (let q = 0; q < m; q++) {
        let i = -1;
        for (let t = 0; t < 40; t++) {
          const j = ring[(rnd() * ring.length) | 0],
            T = meanTemp(j);
          if (K.hab && (T < K.hab.t[0] - 6 || T > K.hab.t[1] + 6)) continue;
          i = j;
          break;
        }
        if (i < 0) continue;
        const c = mk(2, i % W, (i / W) | 0, rnd() < 0.5 ? 1 : 0, gene(2, true), 0, (KBIO[k].smat * (1 + rnd() * 0.3)) | 0, k);
        c.newcomer = true;
        if (typeof CROSSED !== 'undefined') CROSSED.in[k] = (CROSSED.in[k] || 0) + 1; // it crossed in from the land around: named, not conjured
        if (c.per) c.per = newPerception(c);
        ag.push(c);
      }
    }
  } finally {
    USE2 = false;
  }
}

// Disease: outbreaks of a contagious illness among hominins (research log entry 46). In wild chimpanzees illness is the leading
// cause of death — 58% of deaths with a known cause at Gombe, mostly in epidemics, mostly respiratory (Williams et al. 2008);
// at Kanyawara respiratory illness about 27% over 30 years. In an outbreak most of a community falls sick (87–100%) and about
// 2–18% of it dies: some outbreaks kill only infants and juveniles (Taï 2004: 8 deaths, all young), others adults (Taï 2006)
// (review, Primates 2020; Köndgen et al. 2008; Kanyawara 2013). Outbreaks came about once in 5–8 years at Gombe and Kanyawara —
// but many were human viruses brought by researchers and tourists, so outbreaks 2.5 million years ago were probably rarer:
// the rate is tested at once in 7 and once in 20 years. Illness spreads by being close (sharing space, not grooming, went with
// more parasites in wild chimpanzees: 2021). Rainy seasons and hunger make apes more vulnerable.
// Mechanism: an outbreak starts in one hominin; each sick one passes it, each step, to each well one within 2 squares with
// chance DIS.beta (set so that most of a band falls sick, as observed); the illness lasts DIS.days days (day clock); at its end
// the hominin dies with a chance by age (LAWS.illness.outbreakDie*; twice that when starving) or
// recovers and cannot catch that outbreak again. All of these are assumptions within the evidence. Drawn from the separate random
// stream, so with `--no-disease` worlds are exactly as before.
const DIS = { beta: 0.02, days: 1 },
  // the chance that a sick one dies, by age in years (entry 491): infants under 5 and those of 30 and over die most, 5-15 hardly at all
  outbreakDie = (age) => { const I = LAWS.illness; return LV(age < 5 ? I.outbreakDieInfant : age < 15 ? I.outbreakDieJuvenile : age < 30 ? I.outbreakDieAdult : I.outbreakDieOld); };
let OUTBREAK = 0, // number of the current outbreak (0: none)
  OUTBREAKS = 0;
function disease() {
  // with no outbreak nobody is sick, and a new one can only start at the turn of a day: nothing to do in between (same results)
  if (!OUTBREAK && tick % DAY !== 0) return;
  const H = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (!H.length) return;
  USE2 = true;
  try {
    const sick = H.filter((a) => a.sick > 0);
    if (!sick.length) {
      OUTBREAK = 0;
      // --disease-season (entry 303): more outbreaks start in the rains, the same number a year (the wet factor over the year's mean)
      let sf = 1;
      if (SOC.diseaseSeason && SOC.valley && typeof VALLEY_FORCE !== 'undefined') {
        const rec = VALLEY_FORCE[SOC.valleySeed % VALLEY_FORCE.length];
        let wetN = 0; for (const v of rec.rain) if (v > 0) wetN++;
        const wet = rec.rain[vfIdx(rec.rain.length)] > 0, K = LV(LAWS.illness.outbreakWetFactor), share = wetN / rec.rain.length;
        sf = (wet ? K : 1) / (share * K + (1 - share));
      }
      if (tick % DAY === 0 && rnd() < (SOC.diseaseRate * DAY * sf) / TY) {
        OUTBREAK = ++OUTBREAKS;
        // --outbreak-source (entry 318; the owner, 20 Dec 2026: nothing happens without a cause): an illness used to appear in a hominin
        // picked at random, out of nowhere. It has to come from somewhere a person could point at. The ones who have been exposed are
        // those who ate from a carcass or rotting meat, drank or fed where dung lies, or are already carrying a heavy worm load - the same
        // routes the other illnesses use. If anyone has been exposed, it starts in one of them, the most exposed first; the yearly rate is
        // unchanged, so this names the cause without making illness commoner or rarer.
        let p = null;
        if (SOC.outbreakSource) {
          let best = 0;
          for (const o2 of H) {
            const i2 = idx(o2.x, o2.y),
              dung = typeof DUNG !== 'undefined' && DUNG ? Math.min(1, DUNG[i2] / 200) : 0,
              exposure = Math.max(dung, o2.worm || 0, o2.carc > 0 ? 1 : 0, (o2.dirt || 0) > 0.5 ? 0.5 : 0);
            if (exposure > best) { best = exposure; p = o2; }
          }
          if (p) log('An illness has appeared among the hominins, in ' + (p.name || 'someone') + ', who had been exposed to it.');
        }
        if (!p) {
          // nobody has been exposed: with the switch on, the illness has no way in and does not start at all
          if (SOC.outbreakSource) { OUTBREAK = 0; OUTBREAKS--; return; }
          p = H[(rnd() * H.length) | 0];
          log('An illness has appeared among the hominins.');
        }
        p.sick = DIS.days * DAY;
        p.ill = OUTBREAK;
      }
      return;
    }
    // spread to those close by
    for (const s of sick)
      for (const o of H)
        if (o !== s && !(o.sick > 0) && o.ill !== OUTBREAK && Math.abs(dxw(o.x - s.x)) <= 2 && Math.abs(o.y - s.y) <= 2 && rnd() < DIS.beta) {
          o.sick = DIS.days * DAY;
          o.ill = OUTBREAK;
        }
    // the course of the illness, and its end
    for (const s of sick) {
      s.sick--;
      if (s.sick > 0) continue;
      const age = s.age / TY,
        c = outbreakDie(age);
      if (rnd() < c * (s.e < 30 ? 2 : 1)) {
        s.dead = true;
        s.cause = 'illness';
      }
    }
  } finally {
    USE2 = false;
  }
}
