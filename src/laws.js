// Genesis — The laws: constants of physics and the properties of substances. They are above time: nothing in a run
// changes them. Every number carries its source (src) or is marked an assumption (src begins 'assumption'), with the range
// the evidence allows (lo-hi). docs/LAWS.md is generated from this file (tools/gen-laws.js), so the two cannot disagree.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// Design: docs/design/world-architecture.md. Substances are the "classes" of stuff; processes (coat.js and later others) apply
// the same law to every substance by its properties, so water, urine and sweat behave alike because they are mostly water.

const LAWS = (() => {
  const v = (val, src, lo, hi) => ({ v: val, src, lo: lo ?? val, hi: hi ?? val });
  const phys = {
    g: v(9.81, 'standard gravity, m/s2'),
    waterDensity: v(1000, 'kg/m3 at about 4-25 C'),
    latentHeatWater: v(2.45e6, 'J/kg, evaporation of water at about 20-30 C'),
    soundSpeed: v(343, 'm/s in air at 20 C (331 + 0.6 x C)'),
    bodyWaterShare: v(0.6, 'share of body weight that is water, adult mammals (about 55-65%)', 0.55, 0.65),
  };
  // Substances, as a family tree (classes): Substance -> Liquid / Paste / Solid -> each substance. Every property lives on the
  // base with a default; a family sets what is true of the family; a substance sets only what is special about it, and inherits the
  // rest. A property added to the base reaches every family and every substance at once (with the default until a better value is
  // known). Properties: density kg/m3; water (share of mass); stick 0-1 (clings to skin and hair); loosen 0-1 (water loosens it);
  // absorb mL a gram it soaks up; irritant 0-1 (on skin); pathogen 0-1 (carries gut infection); hard 0-1 (Mohs-like / 10).
  // toughness: how many standard uses (a rub, a blow, a dig of one 15-minute step) a piece takes before it tears, dulls or breaks.
  // edgeLife: standard uses (15-minute steps of cutting) a sharp edge of this substance stays sharp.
  // viscosity: mPa.s at body or air temperature; it slows flowing and soaking into soil (both go as 1 / viscosity: Darcy's law).
  const Substance = { viscosity: v(1e12, 'base default: a solid does not flow'), edgeLife: v(0, 'base default: holds no edge'), toughness: v(1000, 'base default: effectively lasting'), state: 'solid', density: v(1000, 'base default'), water: v(0, 'base default'), stick: v(0, 'base default'), loosen: v(0, 'base default'), absorb: v(0, 'base default'), irritant: v(0, 'base default'), pathogen: v(0, 'base default'), hard: v(0, 'base default') };
  const kind = (parent, own) => Object.assign(Object.create(null), parent, own, { parent: own.name || parent.name });
  const Liquid = kind(Substance, { name: 'Liquid', state: 'liquid', viscosity: v(1, 'family default: like water'), stick: v(0.05, 'assumption: liquids leave a thin film on skin and hair', 0, 0.2), loosen: v(1, 'a liquid mixes with water') });
  const Paste = kind(Substance, { name: 'Paste', state: 'paste', stick: v(0.5, 'assumption: a paste clings to hair', 0.3, 0.9) });
  const Solid = kind(Substance, { name: 'Solid', state: 'solid' });
  const subst = {
    water: kind(Liquid, { viscosity: v(0.9, 'mPa.s, water at 25 C (1.0 at 20 C, 0.7 at 37 C)', 0.7, 1.0), density: v(1000, 'kg/m3'), water: v(1, 'pure') }),
    urine: kind(Liquid, { viscosity: v(1, 'mPa.s, close to water (urine about 0.8-1.1: Inman et al. 2013)', 0.8, 1.1), density: v(1020, 'kg/m3, specific gravity 1.005-1.030 (clinical urinalysis)', 1005, 1030), water: v(0.95, 'about 95% water (urinalysis references)', 0.91, 0.97), irritant: v(0.2, 'assumption: urea breaks down to ammonia on skin (diaper dermatitis literature)', 0, 0.5), pathogen: v(0.05, 'assumption: fresh urine nearly sterile', 0, 0.2) }),
    sweat: kind(Liquid, { density: v(1000, 'kg/m3'), water: v(0.99, 'about 99% water (sweat composition reviews)'), irritant: v(0.05, 'assumption: salt as it dries', 0, 0.2) }),
    blood: kind(Liquid, { viscosity: v(4, 'mPa.s, whole blood at 37 C about 3-5.5 (haematology references)', 3, 5.5), density: v(1060, 'kg/m3 (whole blood 1043-1060)', 1043, 1060), water: v(0.8, 'about 80% water (whole blood)', 0.78, 0.83), stick: v(0.6, 'assumption: clots and dries onto hair', 0.4, 0.8), loosen: v(0.6, 'assumption: fresh blood rinses, dried less', 0.3, 0.9), irritant: v(0.05, 'assumption', 0, 0.2), pathogen: v(0.2, 'assumption: carcass blood carries microbes', 0, 0.5) }),
    dung: kind(Paste, { density: v(1060, 'assumption: about the density of soft tissue; stool both floats and sinks', 1000, 1100), water: v(0.7, 'wild chimpanzee scats 26-35% dry matter (Phillips et al. 2017)', 0.65, 0.74), stick: v(0.7, 'assumption: a fibrous paste that clings to hair', 0.5, 0.9), loosen: v(0.5, 'assumption: fibre and mucus soften in water slowly', 0.3, 0.8), irritant: v(0.5, 'assumption: smell and skin irritation', 0.3, 0.8), pathogen: v(1, 'faecal-oral route: the reference substance') }),
    mud: kind(Paste, { density: v(1700, 'kg/m3, wet clay-silt mud (1500-1900)', 1500, 1900), water: v(0.35, 'assumption: wet mud', 0.25, 0.5), loosen: v(0.9, 'clay and silt disperse in water', 0.7, 1), irritant: v(0.05, 'assumption', 0, 0.2), pathogen: v(0.1, 'assumption', 0, 0.3) }),
    fat: kind(Paste, { density: v(900, 'kg/m3, animal fat floats', 880, 920), water: v(0.1, 'adipose tissue about 10-20% water', 0.05, 0.2), stick: v(0.6, 'assumption: greasy', 0.4, 0.8), loosen: v(0.2, 'grease resists plain water', 0.1, 0.3), pathogen: v(0.1, 'assumption', 0, 0.3) }),
    leaf: kind(Solid, { toughness: v(3, 'assumption: a crumpled handful of leaves tears apart after a few rubs', 1, 10), density: v(600, 'assumption: fresh leaves with air spaces float', 400, 900), water: v(0.7, 'fresh leaves about 60-85% water (see leaf-season, entry 272)', 0.45, 0.85), absorb: v(0.6, 'assumption: a crumpled handful soaks up about 30 mL per 50 g; chimpanzee leaf sponges', 0.3, 1.5), hard: v(0.05, 'soft') }),
    grass: kind(Solid, { toughness: v(5, 'assumption: a grass wad frays after a few rubs', 2, 15), density: v(500, 'assumption: dry grass floats', 300, 800), water: v(0.4, 'assumption: from dry to green', 0.1, 0.8), absorb: v(0.4, 'assumption: about 20 mL per 50 g', 0.2, 1), hard: v(0.1, 'soft') }),
    wood: kind(Solid, { toughness: v(200, 'assumption: a digging stick frays and splinters over days of use', 50, 1000), density: v(700, 'kg/m3, savanna hardwoods about 500-1000 (green wood heavier)', 500, 1000), water: v(0.4, 'assumption: fallen branch', 0.1, 0.6), absorb: v(0.05, 'assumption', 0, 0.2), hard: v(0.5, 'assumption: wood about Mohs 2-3 scaled', 0.3, 0.6) }),
    stone: kind(Solid, { edgeLife: v(12, 'assumption: a basalt or quartz flake edge dulls after about 3 hours of cutting (use-wear on Oldowan flakes is common; no measured duration found)', 4, 40), toughness: v(5000, 'assumption: a hammerstone lasts very long but can crack', 1000, 20000), density: v(2700, 'kg/m3, basalt and quartz 2600-3000', 2600, 3000), hard: v(0.65, 'Mohs about 6-7 (quartz 7, basalt 6) / 10', 0.6, 0.7) }),
    pyrite: kind(Solid, { density: v(5000, 'kg/m3, pyrite 4,950-5,100', 4950, 5100), hard: v(0.63, 'Mohs 6-6.5 / 10', 0.6, 0.65), toughness: v(3000, 'assumption: brittle but heavy', 1000, 10000) }),
  };
  for (const k in subst) subst[k].name = k;
  // Process rates (one number each, used for every substance; the substance's own properties do the rest)
  // Process rates, in real time (half-lives in minutes), never per model step: a process converts them with the step length
  // (halfStep below), so changing the step length cannot change the physics. One number each, used for every substance.
  const rate = {
    washImmersedHalfMin: v(15, 'assumption: wading or swimming carries off half of the loosenable, unstuck part of what is on the coat in about 15 minutes', 5, 60),
    washRainHalfMin: v(100, 'assumption: rain does about a seventh of what immersion does', 30, 600),
    dryHalfMin: v(30, 'assumption: a wet coat loses half its water in about 30 minutes in warm dry air; slower in humid air', 10, 120),
    groomHalfMin: v(200, 'assumption: a groomer picks out half of what clings in the hair in about 3 hours of grooming', 60, 600),
    selfPickHalfMin: v(2000, 'assumption: picking at oneself, far less well (two-handed social grooming cleans better: Zamma 2011)', 500, 10000),
    irritantPainPerHour: v(0.012, 'assumption: discomfort an hour at a heavy coating of a full irritant', 0.004, 0.04),
    heavyGrams: v(30, 'assumption: grams of paste that make a heavy soiling of the coat', 10, 100),
    eatInfectPerHour: v(0.002, 'assumption: chance an hour of eating with a heavy pathogen load on the coat that a gut upset follows', 0.0004, 0.008),
    // Tool laws (entry 280): the chance a 15-minute step of digging loosens roots is the bare-handed chance plus what the tool's
    // properties add: prying, by length (above a hand's span) times stiffness; cutting soil and roots, by a sharp edge; breaking the
    // crust, by a heavy hard mass. The three coefficients are set so the registered tool chances come out for the four kinds already in
    // the world (bare 0.15, stick 0.55, flake 0.40, stone 0.30: docs/ASSUMPTIONS.md); any new tool then follows from its properties.
    digPry: v(0.4, 'from the registered stick chance (0.55 - 0.15 bare)', 0.2, 0.6),
    digEdge: v(0.25, 'from the registered flake chance (0.40 - 0.15)', 0.1, 0.4),
    digMass: v(0.15, 'from the registered stone chance (0.30 - 0.15)', 0.05, 0.3),
    // Liquids spilled on the ground (spills.js): a small spill soaks into dry soil and dries in the air; at 250 m squares a spill of
    // litres does not run to the next square, so only soaking and drying act on it. Both read the liquid's own properties.
    soakWaterHalfMin: v(10, 'assumption: a small spill of water soaks into dry savanna soil in minutes (infiltration of sandy loam about 10-30 mm an hour)', 3, 60),
    groundDryHalfMin: v(120, 'assumption: what stays on the surface dries in a couple of hours in warm air', 30, 600),
    bloodShed: v(0.012, 'assumption: share of body weight shed as blood on the ground at a kill (blood is about 7% of body weight; part spills)', 0.005, 0.03),
    // The body's water budget (entry 286): the steady losses and the water made by burning food, for a 70 kg body at rest, scaled to
    // other bodies by metabolic rate (kg^0.75) and by how hard the body is running (sleep lowers it). Sweat to shed heat is separate:
    // it comes from the heat balance and the latent heat of water (bodyHeat). At 40 kg these give a net 0.72 L a day without drinking,
    // the same as the 5-day thirst limit they replace (Tipton 2025: about 3 days in heat, a week in comfort).
    insensibleL70: v(0.8, 'L a day through breath and skin at 70 kg (US National Academies DRI: insensible loss about 0.7-0.9 L)', 0.6, 1.0),
    urineMinL70: v(0.5, 'L a day, the least urine that carries off the day\'s wastes at 70 kg (Brandis, Fluid Physiology; DRI)', 0.4, 0.6),
    stoolWaterL70: v(0.15, 'L a day of water in stool at 70 kg (DRI: 100-200 mL)', 0.1, 0.2),
    metabolicWaterPerKcal: v(0.12, 'mL of water made a kcal burned (oxidation of a mixed diet: about 0.11-0.13)', 0.11, 0.13),
    milkWater: v(0.87, 'share of water in primate milk (great ape milk about 87-89% water: Milligan 2008; human 87%)', 0.85, 0.9),
  };
  const deep = (o) => { Object.values(o).forEach((x) => x && typeof x === 'object' && deep(x)); return Object.freeze(o); };
  return deep({ phys, families: { Substance, Liquid, Paste, Solid }, subst, rate, kind });
})();
const LV = (o) => o.v; // the value of a law entry
const STEP_MIN = () => (24 * 60) / DAY; // minutes in one model step
const halfStep = (halfMin) => 1 - Math.pow(0.5, STEP_MIN() / halfMin); // share removed in one step, from a half-life in minutes
// the wear law, the same for every solid: each use wears a piece by 1 / toughness; at 1 it has torn, dulled or broken
const wearOf = (sub, uses) => Math.min(1, uses / LV(LAWS.subst[sub].toughness));
// the buoyancy law, the same for every substance: lighter than water floats, heavier sinks (Archimedes)
const floats = (sub) => LV(LAWS.subst[sub].density) < LV(LAWS.phys.waterDensity);
const perStep = (perHour) => (perHour * STEP_MIN()) / 60; // an amount or chance per step, from one per hour
if (typeof module === 'object' && module.exports) module.exports = { LAWS };
