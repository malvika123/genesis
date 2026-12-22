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
    q10: v(2, 'how much faster living processes run for each 10 C of warmth: decay roughly doubles (the Q10 rule; the carcass rule in items.js already uses 2)', 1.5, 3),
        aromaCarryKm: v(0.25, 'assumption: how far a strongly scented ripe fruit tree can be smelled downwind, in km. No figure found for fruit; fruit bats and monkeys are thought to find ripe figs partly by scent, and scent carries much further downwind than across it', 0.05, 1),
    gastricKcalPerMin: v(2.5, 'kcal a minute that a 70 kg body lets out of the stomach into the gut. The stomach empties on a kilocalorie-per-minute basis, about 2-3 kcal/min or 200 kcal an hour, held there by the gut sensing what arrives (PMC1330851; calorie density is linearly related to emptying time, PMC1159224). The kind of calorie matters far less than the number (PMC1774690), though fat is the strongest brake. Scaled to body size by metabolic mass', 2, 3),
    airDensity: v(1.2, 'kg/m3, air at about 20 C at sea level'),
    dragCoef: v(0.8, 'drag coefficient of a blunt body such as a leaf, fruit or branch (a sphere is 0.47, a flat plate about 1.2)', 0.4, 1.3),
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
  // kcalPerG: food energy a gram as eaten; residue: undigested dry matter a gram (what becomes stool). Not food: 0.
  // burns: heat of combustion, MJ a kg dry (0 = does not burn).
  // protein: g a gram as eaten.
  // smell and taste (entry 295): putrid = decay chemicals (cadaverine, putrescine, skatole, indole, sulphur compounds); volatility = how
  // readily it gives off its smell; sweet and bitter = taste. Animals sense these properties, not named things.
  const Substance = { name: 'Substance', putrid: v(0, 'base default: no decay chemicals'), volatility: v(0, 'base default: gives off no smell'), sweet: v(0, 'base default'), bitter: v(0, 'base default'), umami: v(0, 'base default: not savoury'), sour: v(0, 'base default: not sharp'), colour: v(0, 'base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves'), aroma: v(0, 'base default: gives off no scent of its own, apart from decay'), protein: v(0, 'base default: no protein'), heatMJkg: v(0, 'base default: does not burn'), kcalPerG: v(0, 'base default: not food'), residue: v(0, 'base default: nothing left undigested'), viscosity: v(1e12, 'base default: a solid does not flow'), edgeLife: v(0, 'base default: holds no edge'), toughness: v(1000, 'base default: effectively lasting'), state: 'solid', density: v(1000, 'base default'), water: v(0, 'base default'), stick: v(0, 'base default'), loosen: v(0, 'base default'), absorb: v(0, 'base default'), irritant: v(0, 'base default'), pathogen: v(0, 'base default'), hard: v(0, 'base default: nothing resists a blow or an edge until a substance says otherwise') };
  const kind = (parent, own) => Object.assign(Object.create(null), parent, own, { parent: parent.name || 'Substance' });
  const Liquid = kind(Substance, { name: 'Liquid', state: 'liquid', viscosity: v(1, 'family default: like water'), stick: v(0.05, 'assumption: liquids leave a thin film on skin and hair', 0, 0.2), loosen: v(1, 'a liquid mixes with water') });
  const Paste = kind(Substance, { name: 'Paste', state: 'paste', stick: v(0.5, 'assumption: a paste clings to hair', 0.3, 0.9) });
  const Solid = kind(Substance, { name: 'Solid', state: 'solid' });
  const subst = {
    water: kind(Liquid, { viscosity: v(0.9, 'mPa.s, water at 25 C (1.0 at 20 C, 0.7 at 37 C)', 0.7, 1.0), density: v(1000, 'kg/m3: the density of fresh water, which is what a kilogram was defined by'), water: v(1, 'water is all water, by definition') }),
    urine: kind(Liquid, { putrid: v(0.1, 'assumption: stale urine gives off ammonia, faintly decay-like', 0, 0.3), volatility: v(0.5, 'assumption', 0.2, 1), viscosity: v(1, 'mPa.s, close to water (urine about 0.8-1.1: Inman et al. 2013)', 0.8, 1.1), density: v(1020, 'kg/m3, specific gravity 1.005-1.030 (clinical urinalysis)', 1005, 1030), water: v(0.95, 'about 95% water (urinalysis references)', 0.91, 0.97), irritant: v(0.2, 'assumption: urea breaks down to ammonia on skin (diaper dermatitis literature)', 0, 0.5), pathogen: v(0.05, 'assumption: fresh urine nearly sterile', 0, 0.2) }),
    sweat: kind(Liquid, { density: v(1000, 'kg/m3: sweat is about 99% water, so it is water\'s density to the precision that matters here'), water: v(0.99, 'about 99% water (sweat composition reviews)'), irritant: v(0.05, 'assumption: salt as it dries', 0, 0.2) }),
    blood: kind(Liquid, { putrid: v(0.3, 'assumption: spilled blood soon smells of decay (bacterial breakdown)', 0.1, 0.6), volatility: v(0.5, 'assumption', 0.2, 1), viscosity: v(4, 'mPa.s, whole blood at 37 C about 3-5.5 (haematology references)', 3, 5.5), density: v(1060, 'kg/m3 (whole blood 1043-1060)', 1043, 1060), water: v(0.8, 'about 80% water (whole blood)', 0.78, 0.83), stick: v(0.6, 'assumption: clots and dries onto hair', 0.4, 0.8), loosen: v(0.6, 'assumption: fresh blood rinses, dried less', 0.3, 0.9), irritant: v(0.05, 'assumption', 0, 0.2), pathogen: v(0.2, 'assumption: carcass blood carries microbes', 0, 0.5) }),
    dung: kind(Paste, { decayDaysAt20: v(30, 'assumption: dung beetles and rain break a pat down in about a month (entry 266 used its own rate)'),  putrid: v(1, 'faeces carry skatole, indole and sulphur compounds: the reference decay smell'), volatility: v(0.5, 'assumption: a paste gives off smell for days', 0.2, 1), density: v(1060, 'assumption: about the density of soft tissue; stool both floats and sinks', 1000, 1100), water: v(0.7, 'wild chimpanzee scats 26-35% dry matter (Phillips et al. 2017)', 0.65, 0.74), stick: v(0.7, 'assumption: a fibrous paste that clings to hair', 0.5, 0.9), loosen: v(0.5, 'assumption: fibre and mucus soften in water slowly', 0.3, 0.8), irritant: v(0.5, 'assumption: smell and skin irritation', 0.3, 0.8), pathogen: v(1, 'faecal-oral route: the reference substance') }),
    mud: kind(Paste, { density: v(1700, 'kg/m3, wet clay-silt mud (1500-1900)', 1500, 1900), water: v(0.35, 'assumption: wet mud', 0.25, 0.5), loosen: v(0.9, 'clay and silt disperse in water', 0.7, 1), irritant: v(0.05, 'assumption', 0, 0.2), pathogen: v(0.1, 'assumption', 0, 0.3) }),
    fat: kind(Paste, { density: v(900, 'kg/m3, animal fat floats', 880, 920), water: v(0.1, 'adipose tissue about 10-20% water', 0.05, 0.2), stick: v(0.6, 'assumption: greasy', 0.4, 0.8), loosen: v(0.2, 'grease resists plain water', 0.1, 0.3), pathogen: v(0.1, 'assumption', 0, 0.3) }),
    leaf: kind(Solid, { decayDaysAt20: v(60, 'assumption: fallen leaves break down over a couple of months in a warm wet season, far slower when dry'),  areaPerKg: v(10, 'm2 of leaf a kg of leaf: the specific leaf area, a standard plant trait, about 5-20 m2/kg in savanna trees. Needed because a leaf is a thin sheet, not a compact lump: taking its area from mass and density would make it almost immune to wind', 5, 20),
      holdN: v(0.6, 'assumption: newtons needed to tear a leaf from its stalk while it is healthy; it falls to near nothing as the leaf dries and the plant cuts it loose (abscission). No measured figure found; set with the others so that leaf fall comes out near the savanna record of about 1,500-3,000 kg a hectare a year', 0.1, 3), bitter: v(0.3, 'leaves carry bitter tannins and alkaloids (newborns reject bitter innately: Steiner 1979)', 0.1, 0.6), protein: v(0.0186, 'g a gram: about 2% (young leaves 15-25% of dry weight: entry 123)', 0.01, 0.035), heatMJkg: v(18, 'MJ/kg dry leaves (about 17-19)', 16, 20), kcalPerG: v(0.3, 'kcal a gram of young leaves as eaten (assumption from food composition; entry 263)', 0.2, 0.6), residue: v(0.105, 'g undigested dry matter a gram (0.35 g a kcal; entry 266, assumption)', 0.05, 0.2), toughness: v(3, 'assumption: a crumpled handful of leaves tears apart after a few rubs', 1, 10), density: v(600, 'assumption: fresh leaves with air spaces float', 400, 900), water: v(0.75, 'fresh young leaves about 75-80% water; older and drier leaves down to about 45% (entry 272)', 0.45, 0.85), absorb: v(0.6, 'assumption: a crumpled handful soaks up about 30 mL per 50 g; chimpanzee leaf sponges', 0.3, 1.5), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    grass: kind(Solid, { heatMJkg: v(18, 'MJ/kg dry grass (savanna grasses about 17-19)', 16, 20), toughness: v(5, 'assumption: a grass wad frays after a few rubs', 2, 15), density: v(500, 'assumption: dry grass floats', 300, 800), water: v(0.4, 'assumption: from dry to green', 0.1, 0.8), absorb: v(0.4, 'assumption: about 20 mL per 50 g', 0.2, 1), hard: v(0.1, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    wood: kind(Solid, { decayDaysAt20: v(1500, 'assumption: a fallen branch takes a few years to rot away'),  holdN: v(400, 'assumption: newtons needed to break a living branch from a tree; a dead or rotten one holds far less. Set so that branch fall comes out near the savanna record of about 285-1,400 kg a hectare a year', 50, 2000), heatMJkg: v(19, 'MJ/kg dry wood (about 18-20)', 18, 20), toughness: v(200, 'assumption: a digging stick frays and splinters over days of use', 50, 1000), density: v(700, 'kg/m3, savanna hardwoods about 500-1000 (green wood heavier)', 500, 1000), water: v(0.4, 'assumption: fallen branch', 0.1, 0.6), absorb: v(0.05, 'assumption', 0, 0.2), hard: v(0.5, 'assumption: wood about Mohs 2-3 scaled', 0.3, 0.6) }),
    stone: kind(Solid, { edgeLife: v(12, 'assumption: a basalt or quartz flake edge dulls after about 3 hours of cutting (use-wear on Oldowan flakes is common; no measured duration found)', 4, 40), toughness: v(5000, 'assumption: a hammerstone lasts very long but can crack', 1000, 20000), density: v(2700, 'kg/m3, basalt and quartz 2600-3000', 2600, 3000), hard: v(0.65, 'Mohs about 6-7 (quartz 7, basalt 6) / 10', 0.6, 0.7) }),
    // Foods (entry 287): energy a gram, water share and undigested residue as eaten. The water a kcal (food water, entry 263), the
    // stomach's kg of a meal (entry 264) and the stool a kcal (entry 266) all follow from these three numbers.
    fruit: kind(Solid, { decayDaysAt20: v(4, 'assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313)'),  holdN: v(1.5, 'assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found', 0.2, 8),
      sweet: v(0.6, 'ripe fruit sugars (newborns prefer sweet innately: Steiner 1979)', 0.3, 0.9), protein: v(0.007, 'g a gram: about 0.7% (fruit 3-8% of dry weight: entry 123, remembered conversions)', 0.003, 0.015), kcalPerG: v(0.5, 'kcal a gram of wild fruit (high fibre; wild fruit about 0.4-0.9)', 0.4, 0.9), water: v(0.8, 'wild fruit about 75-85% water', 0.7, 0.88), residue: v(0.08, 'g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption)', 0.04, 0.15), density: v(950, 'assumption: fresh fruit near water', 800, 1100), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    root: kind(Solid, { bitter: v(0.1, 'assumption: wild tubers are mostly bland, some faintly bitter', 0, 0.4), protein: v(0.0108, 'g a gram: about 1% (wild tubers: entry 123)', 0.005, 0.025), kcalPerG: v(0.9, 'kcal a gram of wild tubers and corms (about 0.7-1.2)', 0.7, 1.2), water: v(0.72, 'wild tubers about 65-80% water', 0.6, 0.8), residue: v(0.072, 'g a gram (0.08 g a kcal: entry 266, assumption)', 0.03, 0.15), density: v(1050, 'assumption: tubers sink', 1000, 1150), hard: v(0.15, 'firm for a plant food but soft against stone: a tuber takes some force to break but blunts nothing (Mohs-like, out of 10)') }),
    meat: kind(Solid, { decayDaysAt20: v(2, 'flesh goes off in about two days at 20 C (the carcass rule already in the model, entry 80)'),  umami: v(0.6, 'savoury: free glutamate and nucleotides in flesh (newborns accept umami innately: Steiner 1987)', 0.3, 0.9), putrid: v(1, 'rotting flesh gives off cadaverine and putrescine (the death smell; innate aversion in fish and mice: Hussain et al. 2013); scaled by how far it has rotted', 0.8, 1), volatility: v(0.7, 'assumption: a carcass smells from far off', 0.4, 1), protein: v(0.1995, 'g a gram: about 20% (lean meat 19-23%)', 0.18, 0.23), kcalPerG: v(1.14, 'kcal a gram of lean wild ungulate meat (USDA game meats about 1.1-1.5)', 1.0, 1.5), water: v(0.684, 'lean meat about 68-75% water', 0.65, 0.76), residue: v(0.0114, 'g a gram (0.01 g a kcal: entry 266)', 0, 0.03), density: v(1050, 'muscle about 1,060 kg/m3', 1040, 1090), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    marrow: kind(Solid, { umami: v(0.4, 'assumption: fatty, savoury', 0.2, 0.7), protein: v(0.079, 'g a gram: about 8% (marrow is mostly fat: entry 123)', 0.03, 0.12), kcalPerG: v(7.9, 'kcal a gram (USDA raw caribou marrow 786 kcal per 100 g; entry 79)', 7.0, 8.5), water: v(0, 'mostly fat (water a few %: taken as none)'), residue: v(0, 'all digested'), density: v(920, 'fatty: floats', 900, 950) }),
    nut: kind(Solid, { decayDaysAt20: v(400, 'assumption: a hard shell protects the kernel for many months'),  umami: v(0.3, 'assumption: roasted kernels taste savoury (Maillard products)', 0.1, 0.5), protein: v(0.162, 'g a gram: about 16% (nut kernels 10-25%: entry 123)', 0.1, 0.25), kcalPerG: v(6, 'kcal a gram of nut kernel (about 5.5-6.5)', 5.5, 6.5), water: v(0, 'dry (a few %: taken as none)'), residue: v(0.12, 'g a gram (0.02 g a kcal: entry 266)', 0.05, 0.2), density: v(1050, 'assumption', 900, 1200), hard: v(0.3, 'the kernel; the shell is far harder') }),
    insect: kind(Solid, { protein: v(0.15, 'g a gram: about 15% fresh (termites 50-60% of dry weight)', 0.1, 0.2), kcalPerG: v(1.5, 'kcal a gram of termites as eaten (about 1.1-1.9)', 1.1, 1.9), water: v(0.6, 'termites about 55-70% water', 0.5, 0.7), residue: v(0.075, 'g a gram (chitin; 0.05 g a kcal: entry 266)', 0.03, 0.12), density: v(1050, 'assumption'), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    // Kinds of fruit (entry 327; the owner, 21 Dec 2026: "like how mango tastes different from banana"). Children of `fruit`: each inherits
    // everything and states only what is its own. Real East African savanna and woodland trees, not modern cultivars. No fossil list from
    // Gona names these, but plant taxa changed little over the last 7 million years in Africa, and reconstructing hominin plant foods from
    // modern analogues in the same habitats is the standard method (Copeland's mapping of the Olduvai landscape; Sept). Every number below is
    // an assumption from the modern plant, with its reason; the point is that the kinds DIFFER, so that knowing which is which is worth
    // something. A fruit kind added here is tasted, seen and smelled by the laws already written, with no further code.
    fig: ({ sweet: v(0.7, 'assumption: figs (Ficus) are sweet and very watery; a staple of chimpanzees wherever they grow'), water: v(0.84, 'assumption: figs are among the wettest fruit', 0.75, 0.9), kcalPerG: v(0.43, 'assumption: fresh figs about 0.4-0.5 kcal a gram', 0.35, 0.55), colour: v(0.4, 'assumption: figs ripen dull purple-brown, less showy than a berry'), aroma: v(0.6, 'assumption: ripe figs smell strongly and carry on the air, which is how fruit bats and monkeys find them'), season: v(0.0, 'assumption: figs fruit out of step with the rains, which is why they matter in the lean months (asynchronous fruiting in Ficus)') }),
    grewiaBerry: ({ sweet: v(0.65, 'assumption: Grewia berries are sweet and slightly sharp; eaten across the African savanna'), sour: v(0.3, 'assumption: the sharpness that goes with the sweetness'), water: v(0.7, 'assumption', 0.6, 0.8), kcalPerG: v(0.6, 'assumption: small dense berries', 0.45, 0.8), colour: v(0.9, 'assumption: ripens bright red-orange, which is what a three-cone eye picks out against green'), aroma: v(0.2, 'assumption: little scent; found by eye, not by nose'), season: v(0.35, 'assumption: ripens after the rains') }),
    marula: ({ sweet: v(0.55, 'assumption: Sclerocarya birrea, juicy and sweet-sharp'), sour: v(0.5, 'assumption: markedly sharp, and rich in vitamin C'), water: v(0.85, 'assumption: very juicy', 0.75, 0.92), kcalPerG: v(0.4, 'assumption', 0.3, 0.55), colour: v(0.8, 'assumption: ripens yellow and falls to the ground, where it ferments'), aroma: v(0.8, 'assumption: windfall marula smells strongly as it ferments, which draws elephants and much else'), season: v(0.5, 'assumption: fruits at the end of the wet season') }),
    desertDate: ({ sweet: v(0.3, 'assumption: Balanites aegyptiaca, faintly sweet flesh over a hard oily kernel'), bitter: v(0.5, 'assumption: the flesh is bitter with saponins, which is why it is a famine food rather than a favourite'), water: v(0.55, 'assumption: drier than most', 0.4, 0.7), kcalPerG: v(0.9, 'assumption: flesh plus an oil-rich kernel', 0.6, 1.4), colour: v(0.7, 'assumption: ripens yellow'), aroma: v(0.3, 'assumption'), season: v(0.75, 'assumption: holds its fruit deep into the dry season, which is what makes it worth knowing') }),
    baobabPulp: ({ sweet: v(0.2, 'assumption: Adansonia pulp is barely sweet'), sour: v(0.8, 'assumption: sharply sour, and among the richest known sources of vitamin C'), water: v(0.08, 'assumption: the pulp is dry and powdery in the pod, which is why it keeps for months', 0.05, 0.15), kcalPerG: v(2.4, 'assumption: dry pulp is energy-dense by weight for the same reason', 1.8, 3.0), colour: v(0.3, 'assumption: the pod is dull; it is known by the tree, not the colour'), aroma: v(0.1, 'assumption: little scent'), season: v(0.8, 'assumption: pods hang through the dry season and keep') }),
    // Vernonia amygdalina (entry 329; the owner asked whether any plant heals). At Mahale an ailing chimpanzee chewed its bitter pith and
    // recovered within a day; the behaviour is tied to nematode worm infection and rises in the rainy season as parasite loads climb
    // (Huffman & Seifu 1989, Primates 30:51-63; CHIMPP). The bitterness is real - vernonioside steroid glucosides - and is why it is
    // chewed when ill rather than eaten for food. It is bitter and the good it does comes days later, which is why it is a likely thing to
    // be copied rather than discovered alone.
    bitterPith: kind(Solid, { bitter: v(0.9, 'the pith is strongly bitter with vernonioside steroid glucosides, which is why it is not a food (Huffman & Seifu 1989)', 0.7, 1), kcalPerG: v(0.1, 'assumption: pith is chewed and the juice swallowed, so it feeds almost nothing', 0, 0.3), water: v(0.8, 'assumption: a green pith'), wormCure: v(0.45, 'assumption: the share of the worm load a day of chewing clears. Huffman and Seifu recorded recovery within about a day and a fall in the worm count, but no measured share; to be tested at both ends', 0.15, 0.8), decayDaysAt20: v(5, 'assumption: cut pith wilts in days') }),
    berry: kind(Solid, { bitter: v(0.6, 'assumption: the poisonous berries taste bitter; toxicity and bitterness correlate only loosely (Glendinning 1994)', 0, 0.9) }),
    pyrite: kind(Solid, { density: v(5000, 'kg/m3, pyrite 4,950-5,100', 4950, 5100), hard: v(0.63, 'Mohs 6-6.5 / 10', 0.6, 0.65), toughness: v(3000, 'assumption: brittle but heavy', 1000, 10000) }),
  };
  // the fruit kinds above are declared with no parent, then made children of `fruit` here, once it exists: they inherit everything it has
  // (protein, residue, decay, holdN, putrid...) and keep only what each stated for itself
  const FRUITKINDS = ['fig', 'grewiaBerry', 'marula', 'desertDate', 'baobabPulp'];
  for (const k of FRUITKINDS) { subst[k] = kind(subst.fruit, subst[k]); subst[k].parent = 'fruit'; }
  // season (0-1 of the year when this kind is at its best) is a property of a fruit kind only; the base fruit has none
  if (!subst.fruit.season) subst.fruit.season = v(0.4, 'assumption: the generic fruit of the old world ripened with the rains');
  for (const k in subst) subst[k].name = k;
  // Process rates (one number each, used for every substance; the substance's own properties do the rest)
  // Process rates, in real time (half-lives in minutes), never per model step: a process converts them with the step length
  // (halfStep below), so changing the step length cannot change the physics. One number each, used for every substance.
  // Why anything falls (entry 315; the owner, 20 Dec 2026: "we need gravity, like it works, physics, equal everywhere, depending on mass").
  // One law for fruit, leaves and branches alike: a thing stays attached while what holds it is stronger than the force on it. The force is
  // its own weight (m g) plus the wind pushing on it (half rho Cd A v squared, the standard drag formula), where the area A is taken from
  // its mass and the density of its substance. What holds it is its substance's attachment strength, weakened as it ripens, dries or dies -
  // plants actively cut ripe fruit and dry leaves loose (abscission), which is why they come down without a gale.
  // Because we cannot follow single fruits and twigs, the share that comes down in a step follows the weakest-link rule used for materials:
  // strength varies between items, so at any load some have already given way. fallShare below is that share.
  const fall = {
    deadBranchKg: v(2, 'assumption: the weight of one fallen branch a hominin could pick up and use. No figure found; set with the strengths so that branch fall comes out near the savanna record of about 285-1,400 kg a hectare a year (Nigeria: 1,391; a dry-hot valley savanna: 285)', 0.5, 8),
    branchDeadShare: v(0.02, 'assumption: the share of a tree\'s branches that are dead or rotten at any time, and so barely held; this is what comes down rather than live wood', 0.005, 0.06),
    weibullK: v(3, 'how sharply things give way as the load approaches what holds them (the Weibull modulus used for brittle materials, usually 2-10; a low value means a wide spread of strengths)', 2, 10),
    refFallPerHour: v(0.02, 'assumption: the share of items at the point of giving way that actually come down in an hour; set with the strengths above so that leaf and branch fall come out near the savanna records', 0.005, 0.1),
  };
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
    // The body's heat balance (bodyHeat, entry 248): dry heat exchange, skin temperature, shade, the most a haired body can sweat, and
    // where heat harms and kills. Sweat's water cost comes from the latent heat of water (phys.latentHeatWater).
    heatH: v(9, 'W/m2 a degree, combined convection and radiation (textbook)', 6, 12),
    heatSkin: v(35, 'C, skin temperature'),
    heatShadeCut: v(0.6, 'share of the sun\'s heating cut by tree cover (canopies cut sunlight 45-80%)', 0.45, 0.8),
    heatEMax: v(130, 'W, the most a haired body sheds by sweating and panting (107-160: Ruxton & Wilkinson, re-run by David-Barrett & Dunbar 2016)', 107, 160),
    heatLethal: v(42.5, 'C core, heatstroke death (people about 41.6-42; monkeys all died at 43.8)', 41.6, 43.8),
    heatHarm: v(40, 'C core, damage begins'),
    apeTurnoverMlPerKcal: v(2.8, 'mL of water turned over a kcal spent, great apes (Pontzer et al. 2021: about 2.79)', 2.6, 3.0),
    // Water on the land (hydro.js, entry 288): one evaporation law for every open or near-surface store, driven by the weather; one
    // seepage law by what the store's floor is made of. Potential evaporation rises about 6% a degree (the saturation vapour pressure,
    // Clausius-Clapeyron) and with dry air; its reference is the Afar's about 2,000 mm a year.
    petRefMmDay: v(5.5, 'mm a day potential evaporation at the reference (central Afar about 2,000 mm a year: Copernicus 2024)', 4, 7),
    petRefT: v(27, 'C, the valley\'s mean air temperature (model climate, entry 248)', 25, 29),
    petRefRH: v(0.5, 'relative humidity at the reference'),
    petPerDegree: v(0.06, 'share a degree (saturation vapour pressure rises about 6-7% a degree)', 0.05, 0.07),
    openWaterFactor: v(1, 'open water evaporates about as fast as the reference (pan and lake coefficients 0.7-1.3)', 0.7, 1.3),
    sandShield: v(0.1, 'assumption: a dry sand surface cuts evaporation from water beneath by about 90% (water lies protected in sand: Tsavo Trust)', 0.03, 0.3),
    seepClayMmDay: v(4.5, 'assumption: seepage through a clay pan floor (1-10 mm a day)', 1, 10),
    seepSandMmDay: v(2, 'assumption: water drains along a sand bed (downstream) a day', 0.5, 5),
    panCatch: v(10, 'squares of land whose run-off a pan collects (entry 240: an assumption; low spots gather the run-off around them)', 3, 30),
    panMaxMm: v(1000, 'mm, the deepest pans (entry 240: up to about 1 m; seasonal pans and waterholes)', 300, 2000),
    sandCatch: v(15, 'assumption: a sand bed takes the run-off of about 15 times its own area (so about 20 mm of rain fills it)', 5, 40),
    holeCatch: v(15, 'assumption: a tree hole takes the rain running down about 15 times its opening (stemflow; about 10 mm fills it)', 5, 40),
    sandStoreMm: v(300, 'assumption: water a full sand bed holds (porosity about 0.3 over about 1 m)', 100, 600),
    holeDepthMm: v(150, 'assumption: water depth of a full tree hole', 50, 400),
    holeShade: v(0.9, 'assumption: a hole in a trunk is a little shaded', 0.5, 1),
    // Plants (entry 289): every plant part moves toward what soil water and warmth allow, by one growth law (plants.js), at its own pace
    // given in real days (the environment clocks of entry 233; docs/design/environment-timescales.md).
    treeRiseDays: v(3380, 'days for woody cover to close most of the way to what the soil allows (years: savanna woody cover changes over decades)', 1500, 8000),
    treeFallDays: v(1690, 'days for woody cover to thin toward a drier capacity', 700, 5000),
    leafRiseDays: v(30, 'days for young leaves to flush after the rains begin (weeks; entry 233)', 10, 60),
    leafFallDays: v(15, 'days for young leaves to harden or drop as the soil dries', 5, 40),
    rootRegrowDays: v(792, 'days for a dug-out patch of roots and tubers to regrow fully (about 2 years; entry 233)', 365, 1500),
    grassGrowPerDay: v(0.0339, 'share a day grass spreads from what is left, in full growing weather (about 12 weeks to recover: entry 233)', 0.015, 0.06),
    // Fire (entry 290; fire.js with --fire-clock): how much a square's grass, trees and sticks carry a fire, how fast each burns, and how
    // readily a burning square lights its neighbours. Same values as the --fire-clock rules (entry 232), now in one place.
    lightIgnition: v(0.01, 'chance one ground strike lights fully dry fuel (no per-strike figure for African savanna found; lightning lights about a third of southern African wildfires today, where people light the rest; lightning fires come when the lightning peak meets dry fuel: Nature Geoscience 2023)', 0.002, 0.05),
    topSoilMm: v(50, 'assumption: plant-available water in the top 30 cm where most grass roots are (about 40-60 mm in sandy loam)', 25, 100),
    cureBelow: v(0.3, 'assumption: below this share of the top soil store the grass stops growing and cures', 0.15, 0.45),
    greenAbove: v(0.6, 'assumption: above this share the grass greens up again', 0.4, 0.8),
    cureHalfDays: v(14, 'half of the green grass cures in about 2 weeks of dry top soil, so it is nearly all cured in 6-10 weeks (CFA grassland curing guide: 6-10 weeks)', 7, 28),
    greenHalfDays: v(4, 'assumption: after soaking rain half the grass is green again in about 4 days (savanna green flush within 1-2 weeks of the first rains)', 2, 10),
    fireMx: v(0.25, 'moisture of extinction of tall grass fuel (Rothermel 1972 fuel model 3: 25%; short grass 12%, some savanna grasses up to 40%)', 0.12, 0.4),
    liveGrassMoisture: v(1.5, 'moisture content of green grass, g water a g dry (live herbaceous fuel about 100-250%)', 1, 2.5),
    fireGrassLoad: v(0.7, 'fire a full grass cover carries (grass carries savanna surface fires)', 0.5, 1),
    fireTreeLoad: v(0.2, 'fire full tree cover adds (crown fires are rare in savanna: entry 232)', 0.05, 0.5),
    fireStickLoad: v(0.08, 'fire a fallen branch adds'),
    fireGrassBurn: v(0.5, 'share of grass burned a step at full fire (a 250 m square burns out in about two steps; spread 0.12-0.14 m/s, Lamto)', 0.3, 0.8),
    fireTreeBurn: v(0.005, 'share of tree cover lost a step at full fire (most savanna trees survive a grass fire: Laikipia)', 0.001, 0.02),
    fireFollow: v(0.7, 'share of the gap to what its fuel can carry a square\'s fire closes in a step', 0.5, 0.9),
    fireSpread: v(0.25, 'chance a step a full fire lights a full, dry neighbour (before wind and slope)', 0.1, 0.4),
    // Sound (entries 238, 265, 270): background levels, the startle threshold and thunder.
    ambientQuietDb: v(25, 'dB, background of quiet wild country (rural night about 20-30 dB)', 20, 35),
    ambientRainAddDb: v(15, 'dB added by rain on vegetation (rain noise about 40-50 dB)', 10, 25),
    startleDb: v(85, 'dB at the ear that startles (humans about 80-90 dB: Davis 1984)', 80, 90),
    unseenSense: v(0.5, 'assumption: how strongly an unseen creature in the same square is noticed by sound and smell, against seeing it (no measured figure; detection of stalking predators is mostly visual and short-range: Isbell et al. 2018)', 0.2, 0.8),
    fireCrackleDb1m: v(95, 'assumption: a burning patch of grass and wood crackles loudly at about 95 dB at 1 m (no measured grassfire level found); animals react to fire crackle (reed frogs flee: Grafe et al. 2002; bats wake from torpor; fence lizards: Alvarez-Ruiz et al. 2023)', 80, 110),
    fireCrackleHz: v(1000, 'assumption: broadband crackle, taken at 1 kHz', 300, 3000),
    thunderDb1m: v(160, 'dB at 1 m equivalent (about 120 dB at 100 m; 165-180 dB near the channel)', 150, 170),
    thunderDayKm: v(16, 'km, thunder heard by day before the acoustic shadow (NOAA: usually about 16 km)', 10, 20),
    thunderNightKm: v(25, 'km on a still night (rarely beyond 20-25 km: Met Office)', 20, 30),
    milkWater: v(0.87, 'share of water in primate milk (great ape milk about 87-89% water: Milligan 2008; human 87%)', 0.85, 0.9),
  };
  const deep = (o) => { Object.values(o).forEach((x) => x && typeof x === 'object' && deep(x)); return Object.freeze(o); };
  // Species as a family tree (entry 291): body laws shared by a family live on it; a species inherits the rest. Hearing curves (entry 270):
  // the lowest and highest pitch heard at 60 dB and the best pitch with its threshold.
  const hear = (lo, hi, fb, tb, src) => ({ lo: v(lo, src), hi: v(hi, src), fb: v(fb, src), tb: v(tb, src) });
  const Animal = { name: 'Animal', metabolicExp: v(0.75, 'Kleiber: metabolic rate scales as body mass^0.75'), bodyWater: v(0.6, 'share of body weight that is water, mammals about 55-65%', 0.55, 0.65), hearing: null };
  const Mammal = kind(Animal, { name: 'Mammal', coreT: v(37, 'C, typical mammal core temperature', 36, 39) });
  const Primate = kind(Mammal, { name: 'Primate', eyesForward: v(1, 'primates have front-facing eyes (stereoscopic vision)') });
  const Hominin = kind(Primate, { name: 'Hominin', sweetPull: v(8, 'the pull to eat when food that can be eaten is in reach, scaled by hunger (the long-standing value; hunger is what drives eating)', 4, 12), tastePref: v(2, 'assumption: how much more a sweet or savoury food pulls than a bland one, on top of the hunger pull (newborns prefer sweet and accept savoury innately: Steiner 1979, 1987). A preference, NOT a gate: a hungry animal eats what is there whatever it tastes like', 0, 4), tasteFull: v(0.3, 'assumption: a taste this strong (sweetness or savouriness x amount) gives the full pull', 0.1, 0.6), bitterCaution: v(3, 'assumption: bitter makes the mouth cautious, not refusing (bitterness signals caution: Glendinning 1994; newborns grimace at bitter: Steiner 1979)', 1, 6), putridAversion: v(3, 'inborn aversion to decay smells (pathogen avoidance; innate in fish and mice: Hussain et al. 2013; chimpanzees and bonobos avoid faeces: Sarabian et al. 2017); strength as entry 266 (an assumption)', 1, 6), hearing: hear(31, 17600, 4000, -10, 'human hearing: Heffner 2004; chimpanzee close (Sci Rep 2023)') });
  const Herbivore = kind(Mammal, { name: 'Herbivore', eyesForward: v(0, 'grazers and browsers have eyes on the sides of the head (wide view for watching)'), hearing: hear(23, 35000, 8000, 0, 'plant-eaters, from cattle 23 Hz-35 kHz at 60 dB (Heffner & Heffner 1983); best level an assumption; a hare would hear higher (rabbits about 96 Hz-49 kHz), not yet split') });
  const Carnivore = kind(Mammal, { name: 'Carnivore', eyesForward: v(1, 'hunters have front-facing eyes (judging distance to prey)'), hearing: hear(48, 40000, 4000, -5, 'cat low limit 48 Hz (Heffner & Heffner 1985); top lowered as in tigers; best level an assumption') });
  const Fish = kind(Animal, { name: 'Fish', hearing: null, eyesForward: v(0, 'eyes on the sides') });
  const species = [Hominin, Herbivore, Carnivore, Fish]; // by role: 0 hominins, 1 grazers, 2 hunters, 3 fish
  // Every animal kind of the hominin world (config.js HKINDS, HOMININ) joins the tree under its family and inherits the family's laws;
  // its own numbers (body size, life history, comfort range) come with it, sourced in config.js.
  const kinds = {};
  const yr = typeof TY !== 'undefined' ? TY : 1, own = (K) => {
    const o = { name: K.n || 'Hominin' };
    for (const [k, src] of [['mass', 'kg'], ['mat', 'years to maturity'], ['life', 'years lifespan'], ['gest', 'years gestation'], ['cold', 'C, feels cold below'], ['hot', 'C, overheats above']])
      if (typeof K[k] === 'number') o[k] = v(['mat', 'life', 'gest'].includes(k) ? +(K[k] / yr).toFixed(3) : K[k], src + ' (config.js, sources there)');
    return o;
  };
  if (typeof HKINDS !== 'undefined') for (const K of Object.values(HKINDS)) if (K && K.n) kinds[K.n] = kind(species[K.sp] || Animal, own(K));
  if (typeof HOMININ !== 'undefined') kinds.Hominin = kind(Hominin, own(HOMININ));
  // Illnesses of the time (entry 303, illness.js), each behind its own switch
  const illness = {
    malariaDaily: v(0.03, 'assumption: daily chance of a new bout at the warmth optimum, wet ground, no immunity; gives about 30-50% of the young infected at a time with 30-day bouts (wild chimpanzees 30-50% infected: faecal surveys, PMC9515101)', 0.01, 0.08),
    malariaDays: v(30, 'assumption: a bout lasts about a month (chronic, low-grade in apes)', 10, 90),
    malariaOptT: v(24.5, 'C: infection probability in wild chimpanzees peaks near 24.5 C (Nature Comms Biol 2022, s42003-022-03962-0)', 23, 26),
    malariaWidthT: v(5, 'assumption: C either side of the optimum where transmission falls to about a third', 3, 8),
    malariaImmuneBouts: v(3, 'assumption: after a few bouts adults are largely protected (Taï: detection falls with age, adults immune)', 1, 6),
    malariaCost: v(0.08, 'assumption: a fever adds about 8% to the day\'s energy use (human fever: about 10-13% a degree C; ape malaria is mild)', 0.02, 0.2),
    wormHalfDays: v(180, 'assumption: half the worm load is lost in about 6 months without new infection (nodular worms live months to years)', 60, 400),
    wormUptakePerHour: v(0.004, 'assumption: load picked up an hour of eating where dung lies, in wet weather', 0.001, 0.02),
    wormCost: v(0.05, 'assumption: a full worm load costs about 5% of the day\'s energy (hosts reallocate energy to fight helminths: baboons, PMC7540947)', 0.01, 0.15),
    biteRatePerYear: v(0.0044, 'snakebites a person a year on the ground: Samburu nomads, Kenya, 2.2% bitten in 5 years (research.rug.nl, snakebite prevalence)', 0.002, 0.02),
    biteDeath: v(0.1, 'assumption: share of untreated bites that kill (Samburu with some treatment: about 6% of bites; untreated puff adder and cobra bites more)', 0.05, 0.25),
    carcassShare: v(0.05, 'assumption: share of plant-eaters dying of something other than hunters whose carcass carries a deadly germ (anthrax kills grazers in savannas, mostly late in the dry season; no share found)', 0.01, 0.2),
    carcassCatch: v(0.3, 'assumption: chance that eating from such a carcass makes one ill', 0.1, 0.8),
    carcassDays: v(4, 'assumption: days from the meal to the crisis', 2, 7),
    carcassDeath: v(0.4, 'assumption: share of the ill who die (untreated gut anthrax in people is often fatal; uncertain)', 0.2, 0.7),
    outbreakWetFactor: v(2, 'assumption: outbreaks start this many times more often in the rains than in the dry months, the same number a year (illness and some gut parasites rise in wet seasons in chimpanzees; not all studies agree: PMC6053983)', 1, 4),
    fruitFallShare: v(0.5, 'assumption: the share of ripe fruit leaving the tree that reaches the ground still edible, the rest being eaten in the canopy by birds and monkeys or spoiling there. No measured share found; fallen fruit is abundant enough that its density on the ground is used to measure food availability in chimpanzee studies (Kibale transects)', 0.2, 0.8),
    fruitFallenDays: v(4, 'assumption: days fallen fruit stays worth eating in tropical heat before insects, rot and other animals take it. No figure found; it ferments rather than simply vanishing (overripe fallen fruit in African ape ancestry: Bioscience 2025)', 2, 10),
    orbitalPeriodYears: v(21000, 'years in the slow climate cycle that drives East African wet and dry phases. Our period is one of the named episodes of precessionally forced extreme variability (2.7-2.5 Ma, with 1.9-1.7 and 1.1-0.9 Ma: Trauth et al. 2007); the Barsemoi diatomites show an extensive lake cycling with precession between 2.70 and 2.55 Ma (Wilson et al. 2014, Geology). Precession is about 21,000 years; one central Kenya record instead finds obliquity, about 41,000 years (Wilson et al.), so the range covers both and both are to be tested', 19000, 41000),
    orbitalAmplitude: v(0.4, 'assumption: how far the rain swings either side of the station record across that cycle (0.4 = 40% wetter at the peak, 40% drier at the trough). No amplitude figure found; the Barsemoi record swings between a deep lake and no lake, so it is large', 0.2, 0.8),
    orbitalFastYears: v(1500, 'years over which a wet or dry phase can turn (the lake transitions show millennial cyclicity of about 1,400-1,700 years, like Dansgaard-Oeschger events: Wilson et al. 2014)', 1400, 1700),
    waterCampPull: v(0, 'CONTESTED, so it starts at nothing and must be tested both ways. For: primates in dry habitats frequently sleep close to drinking water, and savanna chimpanzees sleep in valley forests where water pools in the dry season (Kyoto, s10329-013-0400-4). Against: predators gather at water in droughts because prey do (PMC9774585), lions\' preferred prey avoid risky waterholes, lemurs treat waterholes as a predation cue and avoid them at times, and one Guinea baboon study puts riverside sleeping down to tall trees and shade rather than water. A negative value means they keep away from water at night, which the evidence allows', -3, 5),
    dryTetherPull: v(1.5, 'assumption (the better supported half): the pull back toward a remembered water place when the land is dry, before thirst has set in. In dry periods chimpanzee ranges contract around a fallback water source and every core area held one (Kent dissertation). A pull, not a leash: the brain can override it. Note against it: in droughts predators gather where the prey do, so staying near water carries its own risk - which is why this is a pull on the RANGE and not a pull to sit at the water', 0.3, 4),
    dryTetherSoil: v(0.35, 'assumption: the soil wetness (0-1) below which the land counts as dry and the tether begins to pull', 0.2, 0.5),
    kinDistressWeight: v(0.5, 'assumption: how heavily the heard distress of someone close weighs in the hearer\'s own discomfort, beside grief (0.8) and missing someone (0.5); no figure exists, and it is scaled by closeness and by the hearer\'s inborn feeling for others', 0.1, 1.2),
    kinDistressFloor: v(0.5, 'assumption: how bad hunger, thirst or pain must be (0-1) before a call carries distress a hearer can feel', 0.3, 0.8),
    wellSlumpDays: v(3, 'assumption: days for a scoop hole dug in a dry sand bed to slump back in (no figure found; chimpanzees and elephants reuse wells for days)', 1, 10),
    shellKeepDays: v(2, 'assumption: days a struck, cracked nut stays cracked where it lies before it is eaten, taken or rots', 0.5, 7),
    loosenKeepDays: v(2, 'assumption: days loosened soil at a dig stays loose before rain and drying pack it again', 0.5, 7),
    cancerYearlyAt40: v(0.004, 'assumption: chance a year that a cancer starts in a 40-year-old; no incidence figure for wild apes or foragers exists. Set so that cancer is virtually absent before 40, as among wild Ache (cancer is virtually unknown in non-elderly subjects; only older individuals die of it: PubMed 24228924), and kills a few percent of the few who grow old', 0.001, 0.02),
    cancerAgePower: v(5, 'cancer incidence rises steeply with age, roughly as the fifth power (the Armitage-Doll multistage model, a textbook result; cited from knowledge, not from a page read here)', 3, 6),
    cancerMonths: v(6, 'assumption: months from a cancer starting to death, with wasting throughout (no figure for untreated wild animals)', 2, 18),
    cancerWasting: v(0.25, 'assumption: share added to the day\'s energy use at the end of that course (wasting)', 0.1, 0.5),
    heatPullStart: v(0.3, 'assumption: felt heat (0-1) above which the inborn pull to cool shade begins; moving to a comfortable temperature is an innate behaviour in warm-blooded animals (PMC5503995), and the heat-sensing cells are responsive from birth (PMC1280572), but no threshold figure exists', 0.15, 0.5),
    heatPullStrength: v(3, 'assumption: how strongly that pull weighs against hunger, thirst and fear (the old, unregistered value); tested at both ends', 1, 6),
    fallPerNight: v(0.0003, 'assumption: chance a night of a fall from the sleeping tree: about one in 9 years (Taï: 12 falls observed in 17 years in one community, an undercount; Kibale: 10% of found corpses died of falls: PMC10550937)', 0.0001, 0.002),
  };
  return deep({ phys, fall, fruitKinds: FRUITKINDS, families: { Substance, Liquid, Paste, Solid, Animal, Mammal, Primate }, subst, rate, kind, species, kinds, illness });
})();
const LV = (o) => o.v; // the value of a law entry
// which areas run under the laws (--laws, and --laws-mask to switch areas one at a time for attribution tests): body 1, food 2,
// water on the land 4, plants 8, fire 16, tools 32, coat and spills 64, sound 128, senses 256, perception 512 (default 1023: all)
const LAWBITS = { body: 1, food: 2, hydro: 4, plants: 8, fire: 16, tools: 32, coat: 64, sound: 128, senses: 256, perceive: 512 };
// Is this area of the laws in force? (entry 325) It also records every area that is actually ASKED FOR and GRANTED, so a test can insist that
// with the laws on, every area really runs. Entry 288 found the fire and sound areas byte-identical to the laws being off: those laws never
// acted at all, and nothing noticed for days. An area that sleeps while its switch is on makes any comparison a false positive.
const LW = (part) => {
  const on = !!SOC.laws && ((SOC.lawsMask ?? 1023) & LAWBITS[part]) !== 0;
  if (on && globalThis.__USED) globalThis.__USED['law:' + part] = (globalThis.__USED['law:' + part] || 0) + 1;
  return on;
};
const STEP_MIN = () => (24 * 60) / DAY; // minutes in one model step
// How anything rots (entry 316; one law, not a rule per thing). Living breakdown runs faster when it is warm - about twice as fast for each
// 10 C, the Q10 rule the carcass rule already used - and needs water: a bone-dry thing barely rots at all. So each substance states only how
// long it takes at 20 C when wet, and this returns the share that breaks down in one step. Before this, meat followed the real law while
// nuts, fallen fruit and branches each had a flat rate that ignored the weather entirely.
function decayShare(sub, tempC, wet, steps = 1) {
  const days = sub && sub.decayDaysAt20 ? LV(sub.decayDaysAt20) : 0;
  if (!(days > 0)) return 0;
  const warmth = Math.pow(LV(LAWS.phys.q10), ((tempC ?? 20) - 20) / 10),
    water = 0.1 + 0.9 * clamp(wet ?? 1, 0, 1); // dry things still break down slowly: sun, insects and wear
  if (tempC !== undefined && tempC <= 0) return 0; // frozen: nothing rots
  return 1 - Math.pow(0.5, (steps * STEP_MIN()) / (days * 24 * 60) * warmth * water);
}
// Why anything falls (entry 315). Given one item's mass in kg, the substance that holds it, how far that hold has been weakened (0 = sound,
// 1 = cut loose), and the wind in m/s, this returns the share of such items that come down in one step of the model.
//   force on it   = m g (its weight) + 0.5 rho Cd A v^2 (the wind), with A taken from mass and density: A = (m / density)^(2/3)
//   what holds it = the substance's attachment strength x (1 - weakened)
// The share that gives way follows the weakest-link rule for materials (a Weibull form): items vary in strength, so the closer the force
// comes to the hold, the greater the share already past it. Equal everywhere, and it depends only on mass, substance, wind and weakening.
function fallShare(massKg, sub, weakened, windMs, steps = 1) {
  const P = LAWS.phys, F = LAWS.fall;
  if (!(massKg > 0)) return 0;
  const dens = sub && sub.density ? LV(sub.density) : 700,
    // a thin sheet catches far more wind than a compact lump of the same weight, so a substance may state its own area a kilogram
    // (for leaves, the specific leaf area: a standard plant trait). Otherwise the area is taken from mass and density.
    area = sub && sub.areaPerKg ? massKg * LV(sub.areaPerKg) : Math.pow(massKg / dens, 2 / 3),
    force = massKg * LV(P.g) + 0.5 * LV(P.airDensity) * LV(P.dragCoef) * area * (windMs || 0) * (windMs || 0),
    hold = Math.max(1e-6, (sub && sub.holdN ? LV(sub.holdN) : 1) * Math.max(0, 1 - clamp(weakened, 0, 1)));
  const ratio = force / hold,
    perHour = LV(F.refFallPerHour) * Math.pow(ratio, LV(F.weibullK));
  return 1 - Math.pow(1 - clamp(perHour, 0, 1), (steps * STEP_MIN()) / 60);
}
const halfStep = (halfMin) => 1 - Math.pow(0.5, STEP_MIN() / halfMin); // share removed in one step, from a half-life in minutes
// the wear law, the same for every solid: each use wears a piece by 1 / toughness; at 1 it has torn, dulled or broken
const wearOf = (sub, uses) => Math.min(1, uses / LV(LAWS.subst[sub].toughness));
// the buoyancy law, the same for every substance: lighter than water floats, heavier sinks (Archimedes)
const floats = (sub) => LV(LAWS.subst[sub].density) < LV(LAWS.phys.waterDensity);
// food, from its substance: water a kcal (mL), kg of a meal a kcal-unit, undigested dry matter a kcal (g)
const foodWaterPerKcal = (f) => (LAWS.subst[f] && LV(LAWS.subst[f].kcalPerG) > 0 ? LV(LAWS.subst[f].water) / LV(LAWS.subst[f].kcalPerG) : 0);
const foodResiduePerKcal = (f) => (LAWS.subst[f] && LV(LAWS.subst[f].kcalPerG) > 0 ? LV(LAWS.subst[f].residue) / LV(LAWS.subst[f].kcalPerG) : 0);
const foodProteinPer100Kcal = (f) => (LAWS.subst[f] && LV(LAWS.subst[f].kcalPerG) > 0 ? (100 * LV(LAWS.subst[f].protein)) / LV(LAWS.subst[f].kcalPerG) : 0);
const perStep = (perHour) => (perHour * STEP_MIN()) / 60; // an amount or chance per step, from one per hour
if (typeof module === 'object' && module.exports) module.exports = { LAWS };
