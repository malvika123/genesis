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
    squareM: v(250, 'the side of one valley square, in metres. This is the model\'s grid, not a fact of nature, and it is declared here because it is load-bearing: several laws turn a density per hectare or per square metre into a count per square, and each had the 250 - or the 6.25 hectares it gives - typed into it separately. A square is 62,500 m2, which is why treating "somewhere in this square" as "here at my feet" is wrong (see illness.snakeStrikeShare)'),
    q10: v(2, 'how much faster living processes run for each 10 C of warmth: decay roughly doubles (the Q10 rule; the carcass rule in items.js already uses 2)', 1.5, 3),
        aromaCarryKm: v(0.25, 'assumption: how far a strongly scented ripe fruit tree can be smelled downwind, in km. No figure found for fruit; fruit bats and monkeys are thought to find ripe figs partly by scent, and scent carries much further downwind than across it', 0.05, 1),
    gastricKcalPerMin: v(2.5, 'kcal a minute that a 70 kg body lets out of the stomach into the gut. The stomach empties on a kilocalorie-per-minute basis, about 2-3 kcal/min or 200 kcal an hour, held there by the gut sensing what arrives (PMC1330851; calorie density is linearly related to emptying time, PMC1159224). The kind of calorie matters far less than the number (PMC1774690), though fat is the strongest brake. Scaled to body size by metabolic mass', 2, 3),
    // --stomach-volume (entry 463): a fuller stomach empties faster, up to what the gut can take in over a day
    gastricRefMl: v(300, 'ASSUMPTION: mL in a 70 kg stomach at which it lets out gastricKcalPerMin: the smaller meal of Hunt, Smith & Jiang 1985', 200, 600),
    gastricPerDoubling: v(0.72, 'kcal a minute more for each doubling of what is in the stomach: 300 to 600 mL gave a mean of 0.72 more (Hunt, Smith & Jiang 1985, Gastroenterology 89:1326-30, read as a search excerpt). ASSUMPTION: every further doubling adds the same; Stubbs 1977 (Gut 18:202-207, abstract) has emptying rise more steeply than that', 0.36, 1.44),
    gutCeilingBmr: v(2.5, 'most energy the gut takes in over a day, in times the resting rate (Thurber et al. 2019, Sci Adv 5:eaaw0341: a limit of about 2.5; sustained intake 2.36 +- 0.59 in endurance and overfeeding studies). Humans; ASSUMPTION for a hominin of 2.5 Ma', 1.77, 2.95),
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
  const Substance = { name: 'Substance', reposeDryDeg: v(0, 'base default: it lies flat and will not heap at all, which is what a liquid does. Anything that stands in a pile says so for itself'), putrid: v(0, 'base default: no decay chemicals'), volatility: v(0, 'base default: gives off no smell'), sweet: v(0, 'base default'), bitter: v(0, 'base default'), umami: v(0, 'base default: not savoury'), sour: v(0, 'base default: not sharp'), colour: v(0, 'base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves'), aroma: v(0, 'base default: gives off no scent of its own, apart from decay'), protein: v(0, 'base default: no protein'), heatMJkg: v(0, 'base default: does not burn'), kcalPerG: v(0, 'base default: not food'), residue: v(0, 'base default: nothing left undigested'), viscosity: v(1e12, 'base default: a solid does not flow'), edgeLife: v(0, 'base default: holds no edge'), toughness: v(1000, 'base default: effectively lasting'), state: 'solid', density: v(1000, 'base default'), water: v(0, 'base default'), stick: v(0, 'base default'), loosen: v(0, 'base default'), absorb: v(0, 'base default'), irritant: v(0, 'base default'), toxicity: v(0, 'base default: harmless to eat. Health lost per unit eaten, as a share of a whole body\'s health, so harm follows the DOSE: a mouthful is not a nibble. Anything poisonous says so here and the eating law reads it; nothing in the world names a poisonous thing'), pathogen: v(0, 'base default'), hard: v(0, 'base default: nothing resists a blow or an edge until a substance says otherwise') };
  const kind = (parent, own) => Object.assign(Object.create(null), parent, own, { parent: parent.name || 'Substance' });
  const Liquid = kind(Substance, { name: 'Liquid', state: 'liquid', viscosity: v(1, 'family default: like water'), stick: v(0.05, 'assumption: liquids leave a thin film on skin and hair', 0, 0.2), loosen: v(1, 'a liquid mixes with water') });
  const Paste = kind(Substance, { name: 'Paste', state: 'paste', stick: v(0.5, 'assumption: a paste clings to hair', 0.3, 0.9) });
  const Solid = kind(Substance, {
    reposeDryDeg: v(35, 'degrees: loose pieces of a solid stack in a heap. Most granular materials come out between 25 and 40 (Wikipedia angle-of-repose table; DoITPoMS), and irregular pieces sit at the steeper end. Substances measured for themselves, like sand, override this', 25, 45), name: 'Solid', state: 'solid' });
  // Read a law's base value. `LV` cannot be used in this block: these run while the substances are being DECLARED, which is before LV
  // exists, and before any configuration could override anything in any case.
  const bv = (d) => (d && typeof d === 'object' && 'v' in d ? d.v : d);
  const clampAtDecl = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  // ===========================================================================================================================
  // CONSTITUENTS: what everything here is made of (entry 334; the owner, 22 Dec 2026: "base classes and other material inheriting from
  // there, no labels"). Step 1 of docs/design/substance-architecture.md. These are the pure materials, each carrying MEASURED properties of
  // itself. Nothing in the world reads them yet: this layer is added first and changes nothing, so the world runs exactly as before.
  //
  // A substance is then one of three things, and never a label:
  //   pure       - one of these, on its own (water).
  //   a mixture  - a recipe of these by mass, which must sum to 1 (milk, mud, honey, blood).
  //   structured - a mixture arranged in space, chiefly with air in it (wood, bone, leaf, cork). Air is why wood floats: the cell wall
  //                material is DENSER than water, at about 1,490-1,530 kg/m3, and most of wood's volume is empty.
  const MATTER = {
    water: {
      density: v(1000, 'kg/m3, fresh water at 4 C', 995, 1000),
      kcalPerG: v(0, 'water carries no food energy'),
      viscosity: v(0.9, 'mPa.s at 25 C (1.0 at 20 C)', 0.7, 1.0),
    },
    cellulose: {
      density: v(1500, 'kg/m3: reported 1450-1590 across sources; crystalline alpha and beta polymorphs 1582 and 1599, microcrystalline 1512. The spread is real and method-dependent', 1450, 1599),
      kcalPerG: v(4.1, 'kcal/g gross energy of cellulose; a hominin gut cannot get at most of it, which is a property of the GUT and not of the cellulose', 4, 4.2),
      modulusGPa: v(100, 'GPa along the fibre for crystalline cellulose; the single stiffest thing in a plant', 50, 140),
    },
    hemicellulose: {
      density: v(1450, 'kg/m3: sources disagree badly - 1365 in a combustion table, 1520 calculated in situ, 1.5-1.8 g/cm3 elsewhere. Registered wide because the evidence is wide', 1365, 1800),
      kcalPerG: v(4.1, 'kcal/g, as for other carbohydrate polymers', 4, 4.2),
      modulusGPa: v(8, 'GPa, far more compliant than cellulose', 2, 20),
    },
    lignin: {
      density: v(1350, 'kg/m3: a measured 1397, against tables giving 1200-1250 and about 1.35 g/cm3 (Saranpaa 2003). Contested, so the range carries all of it', 1200, 1400),
      kcalPerG: v(6.3, 'kcal/g: lignin is the most energy-dense part of wood, which is why it matters for burning', 5.5, 6.7),
      modulusGPa: v(3, 'GPa: the matrix the fibres sit in', 2, 6),
    },
    lipid: {
      density: v(920, 'kg/m3, animal and plant fat: it floats on water', 900, 930),
      kcalPerG: v(9, 'kcal/g, the Atwater factor for fat', 8.8, 9.3),
    },
    protein: {
      density: v(1350, 'kg/m3, globular protein', 1300, 1400),
      kcalPerG: v(4, 'kcal/g, the Atwater factor for protein', 3.9, 4.2),
    },
    sugar: {
      density: v(1560, 'kg/m3: sucrose about 1590, lactose about 1540', 1530, 1600),
      kcalPerG: v(4, 'kcal/g, the Atwater factor for carbohydrate', 3.9, 4.1),
    },
    silica: {
      density: v(2650, 'kg/m3, quartz: what sand is', 2600, 2700),
      kcalPerG: v(0, 'rock carries no food energy'),
    },
    apatite: {
      density: v(3150, 'kg/m3, the mineral of bone', 3000, 3200),
      kcalPerG: v(0, 'bone mineral carries no food energy'),
    },
    air: {
      density: v(1.2, 'kg/m3 at sea level and 20 C', 1.1, 1.3),
      kcalPerG: v(0, 'air carries no food energy'),
    },
  };

  // ===========================================================================================================================
  // MECHANICS: the laws a person standing there could see, which this world had rates for instead of physics (entry 335; the owner,
  // 22 Dec 2026: "add genuinely missing pieces"). Before this, the world held about ten physical constants against seventy-one RATES -
  // and a rate is a law with the physics taken out. `digPry`, `digEdge` and `digMass` are three numbers standing where one lever law
  // belongs; fire-making had no friction law at all, which is part of why it has not worked since 14 November.
  const mech = {
    // FRICTION. Rubbing turns work into heat at the rubbing surface: power = (coefficient) x (push) x (sliding speed). This is the whole
    // of fire by friction, and of slipping, gripping and dragging.
    frictionWoodOnWood: v(0.35, 'coefficient of friction, dry wood on dry wood: 0.25-0.50 (Chemical Rubber Company handbook). The middle of the measured range, which is wide because it depends on the species and the grain direction - a drilling study found platane lowest, fir and pine higher', 0.25, 0.5),
    frictionStoneOnStone: v(0.6, 'assumption from the common engineering value for rock on rock, dry. No measurement found for the stones in this valley; registered as an assumption with the range the tables allow', 0.5, 0.7),
    frictionWet: v(0.5, 'assumption: how much of the dry coefficient survives when the surfaces are wet. Water between two surfaces carries them apart, which is why a wet rock is slippery and a damp drill will not light', 0.3, 0.8),

    // WHAT HEAT DOES TO WOOD, so that rubbing can be followed through to a coal.
    woodHeatCapacityA: v(0.1031, 'the constant term of the heat capacity of dry wood, kJ/kg/K: cp0 = 0.1031 + 0.003867 T, with T in kelvin (USDA Wood Handbook eqn 4-16a). At 20 C this gives 1,236 J/kg/K', 0.09, 0.12),
    woodHeatCapacityB: v(0.003867, 'the temperature term of the same equation, kJ/kg/K per kelvin. The Handbook notes the heat capacity of wood is "practically independent of density or species", so one law serves every wood here', 0.0035, 0.0042),
    woodConductivity: v(0.12, 'W/m/K, structural softwood at 12% moisture: the Handbook gives 0.10 to 0.14. Low, which is why a wooden drill keeps its heat at the tip instead of losing it up the shaft - the reason the method works at all', 0.10, 0.14),
    charGlowC: v(400, 'degrees C at which the ground char dust glows and becomes a coal. CONTESTED and left neutral: the figures found run 204, 371, 400 and 800 C, and all are from non-authoritative sources. The range carries all of them, and no run may be read as settling it until a real measurement is found', 200, 800),

    // IMPACT. A blow is kinetic energy meeting something that breaks at a stress: E = 1/2 m v^2. This is a hammerstone on a nut or a long
    // bone, which is where the densest food in this world is.
    // A blow does not deliver its energy all at once: the peak force is the momentum divided by how long the two surfaces are in contact,
    // F = m v / dt. That is why a wooden club will not crack a nut that a stone of the same weight opens easily - wood is compliant, so it
    // stays in contact longer and spreads the same momentum over more time, lowering the peak force. The old rule said "stone and pyrite,
    // wood is too soft" as a hard-coded list; this is the reason underneath it.
    impactContactMs: v(1, 'milliseconds of contact in a hard, blunt impact between two stiff bodies. Impact-mechanics figures for stone and metal strikes run a few tenths of a millisecond to a few milliseconds. An assumption at this precision, registered wide', 0.3, 3),
    contactStiffnessRefGPa: v(50, 'GPa: the stiffness against which contact time is scaled. Contact lasts longer for a more compliant striker (contact time taken to go as the inverse square root of stiffness), which is what makes a wooden hammer useless on a hard shell', 20, 90),
    swingSpeedMs: v(8, 'assumption: metres a second at the stone in a two-handed overhead blow by a 40 kg hominin. No measurement found for a hominin; registered wide', 4, 15),

    // WHAT IT TAKES TO BREAK A SHELL. Measured on the nuts wild chimpanzees actually crack, which is the closest real record there is to
    // what a hominin at 2.5 Ma was doing. The spread across species is 4.5-fold, and it decides which nuts are food and which are not.
    nutCoulaN: v(2720, 'newtons of peak force to break Coula edulis, the easiest of the nuts wild chimpanzees crack (2.72-2.8 kN across studies; Boesch & Boesch, and a 2008 comparison)', 2700, 2800),
    nutParinariN: v(8000, 'newtons for Parinari excelsa, the middle one (7.98-8.1 kN)', 7900, 8100),
    nutPandaN: v(11000, 'newtons for Panda oleosa, the hardest (9.57-12.5 kN across studies). Field observation agrees independently: a blow about five times stronger is needed for a Panda nut than a Coula, and 11,000/2,720 is 4.0', 9570, 12500),

    // LEVERS. Pure geometry, needing no measured constant at all: the force out is the force in times the ratio of the arms. A digging
    // stick pushed at its far end multiplies what the hands can do by how far down it is gripped.
    leverLossShare: v(0.15, 'assumption: the share of a lever\'s advantage lost to the tool flexing and the fulcrum sinking into soft ground', 0, 0.4),

    // THROWING. Range = v^2 sin(2 theta) / g, which needs only gravity, already here. What is NOT here is how fast a hominin can throw:
    // the human figure is far above any other ape, and that difference is exactly the kind of thing this world should decide rather than
    // be told. Left unregistered until a measurement is found, so that nothing is built on a number I reasoned out.
  };

  // HOW STRONG A PIECE OF WOOD IS, measured rather than modelled (entry 334). USDA Forest Products Laboratory, *Wood Handbook* (FPL-GTR-190,
  // 2010), Table 5-11a: functions relating the mechanical properties of clear, straight-grained GREEN wood to its specific gravity G.
  // These answer the owner's own words for picking things up - "more force it breaks" - with numbers nobody here chose.
  //
  // The exponents are the finding. Measured wood goes as G^0.76 for stiffness and G^1.01 (softwood) to G^1.16 (hardwood) for bending
  // strength. Gibson & Ashby give TWO laws for a cellular solid: bending-dominated open cells scale as the square of relative density, and
  // stretch-dominated ones as the first power. Wood's measured exponents sit at the stretch-dominated end, because wood along the grain is
  // a honeycomb loaded down its axis: the cell walls stretch rather than bend. Theory and measurement agree once the right cell mechanics
  // is chosen - which also means the squared law, the default for a foam, is the WRONG one for wood.
  const woodGreen = {
    morKPaPerG: v(109600, 'kPa of bending strength (modulus of rupture) at specific gravity 1, green softwood: MOR = 109,600 G^1.01 (Wood Handbook Table 5-11a). Hardwoods: 118,700 G^1.16', 100000, 120000),
    morExp: v(1.01, 'the exponent on specific gravity for bending strength, green softwood (hardwoods 1.16)', 1.0, 1.2),
    moeMPaPerG: v(16100, 'MPa of stiffness at specific gravity 1, green softwood: MOE = 16,100 G^0.76 (Wood Handbook Table 5-11a). Hardwoods: 13,900 G^0.72. At G = 0.5 this gives 9.5 GPa, against about 10 GPa measured for real wood', 13900, 16100),
    moeExp: v(0.76, 'the exponent on specific gravity for stiffness, green softwood (hardwoods 0.72). Near 1, which is the stretch-dominated cellular law, not the squared bending-dominated one', 0.72, 0.8),
    hardnessNPerG: v(6230, 'N of side hardness at specific gravity 1, green softwood: 6,230 G^1.41 (Wood Handbook Table 5-11a)', 6000, 6500),
    hardnessExp: v(1.41, 'the exponent on specific gravity for side hardness', 1.3, 1.5),
    fibreSaturationMC: v(0.30, 'the fibre saturation point: the moisture content above which wood\'s mechanical properties STOP changing with moisture. Averages about 30%, varying a few points by species and piece (Wood Handbook ch. 4). Below it, a wet branch and a dry one are different things to break', 0.26, 0.34),
  };

  // ===========================================================================================================================
  // HOW A SUBSTANCE IS DECLARED, and why it is a builder rather than a convention (entry 336; the owner, 22 Dec 2026: "lets have the code
  // structed in this way only so you follow this, not labels at one place something at other, consistency like big orgs or companies have").
  //
  // A convention is a thing people mean to follow. Within one session of writing this file I wrote a design document saying substances must
  // be derived from what they are made of, and then two hours later hand-typed `modulusGPa: 12.3` onto wood because I needed it. Nothing
  // stopped me. So the rule is not written in a document any more: it is written here, and it REFUSES.
  //
  //   madeOf(parent, recipe, structure, own)
  //
  // declares what a substance is made of. Density, energy and stiffness are then DERIVED and cannot be passed in `own` - the builder throws
  // if they are. Where a measurement disagrees with the derivation, the measurement wins (that is the rule in
  // docs/design/substance-architecture.md), but it must be passed as `measured` with a reason that says what the recipe gave and why it is
  // being overridden. Every such override is visible, countable, and counted by tools/before-run.js, which lets the number fall and never
  // rise - the same ratchet the LW() forks are under.
  const DERIVED_FROM_RECIPE = ['density', 'kcalPerG', 'modulusGPa'];
  function madeOf(parent, recipe, structure, own = {}) {
    for (const k of DERIVED_FROM_RECIPE)
      if (k in own)
        throw new Error('madeOf: `' + k + '` is derived from what the substance is made of. Remove it, or pass it as measured: { ' + k +
          ': ... } with a reason saying what the recipe gave and why the measurement overrides it.');
    const m = mix(recipe);
    let density = m.density, modulusGPa = 0;
    // stiffness of the parts, mixed by volume: along the fibres the parts strain together (Voigt). Checked against a directly measured
    // wood cell wall: the recipe gives 46.5 GPa against about 42 GPa measured at zero fibril angle.
    for (const k in recipe) modulusGPa += bv(recipe[k]) * (m.density / bv(MATTER[k].density)) * (MATTER[k].modulusGPa ? bv(MATTER[k].modulusGPa) : 0);
    if (structure) {
      const st = structured(m, structure.solid, { alongWalls: structure.alongWalls, modulusGPa });
      density = st.density;
      modulusGPa = st.modulusGPa;
      // fibres wound at an angle to the axis carry less of the load along it: a cos^4 falloff (Cave's micromechanical model). Mature wood
      // sits at 5-20 degrees; the effect is large - measured MOE rises about fourfold from 40 to 5 degrees (Evans & Ilic).
      if (structure.fibreAngleDeg) modulusGPa *= Math.pow(Math.cos((structure.fibreAngleDeg * Math.PI) / 180), 4);
    }
    const derived = { density: v(density, 'DERIVED from the recipe, not typed in'), kcalPerG: v(m.kcalPerG, 'DERIVED from the recipe') };
    if (modulusGPa > 0) derived.modulusGPa = v(modulusGPa, 'DERIVED from the recipe and the structure');
    const measured = own.measured || {};
    delete own.measured;
    for (const k in measured)
      if (!DERIVED_FROM_RECIPE.includes(k)) throw new Error('madeOf: `' + k + '` is not derived, so it is not an override - declare it normally');
    return kind(parent, { ...derived, ...own, ...measured, madeOf: recipe, overrides: Object.keys(measured) });
  }

  // A recipe: mass fractions over the constituents. They must sum to 1, or it is not a description of anything.
  // Density mixes BY VOLUME, which is the one rule that is exactly right: a kilogram of the mixture occupies the sum of the volumes its
  // parts occupy. Energy mixes by mass, which is also exact. Nothing else is averaged here, because nothing else mixes that simply.
  function mix(parts) {
    let w = 0;
    for (const k in parts) {
      if (!MATTER[k]) throw new Error('mix: no such constituent: ' + k);
      w += parts[k];
    }
    if (Math.abs(w - 1) > 0.005) throw new Error('mix: the fractions come to ' + w.toFixed(3) + ', not 1 - this is not a whole substance');
    let inv = 0, kcal = 0;
    for (const k in parts) {
      inv += bv(parts[k]) / bv(MATTER[k].density);
      kcal += bv(parts[k]) * bv(MATTER[k].kcalPerG);
    }
    return { parts, density: 1 / inv, kcalPerG: kcal };
  }

  // Arranged in space: the same material with air in it. `solid` is the fraction of the volume the material itself fills (the relative
  // density), so porosity is 1 - solid.
  //
  // HOW STIFF AND STRONG IT IS DOES NOT DEPEND ON WHAT IT IS MADE OF, BUT ON WHICH WAY THE LOAD MEETS THE CELL WALLS (entry 334).
  // Gibson & Ashby, *Cellular Solids* (2nd ed., 1997), ch. 11, state it plainly: stress applied normal to the cell plates "causes bending in
  // the plates", which gives a SQUARE dependence on density; stress applied parallel to them "loads the plates in their own plane, leading
  // to the usual linear dependence on density". Their cancellous bone chapter spells out both ends in one material: transverse strength,
  // "like that of honeycombs and of wood, is expected to vary as the second power of density", while longitudinal strength, "reflecting the
  // axial loading of the walls, should vary linearly".
  //
  // So the exponent is a property of the LOADING, not of the substance:
  //    load along the walls  -> they stretch   -> exponent 1
  //    load across the walls -> they bend      -> exponent 2
  // and that is why one law covers wood, bone, cork and a honeycomb. It is also the check on the measurements: the Wood Handbook's
  // exponents for wood loaded along the grain are 0.76 (stiffness) and 1.01 (strength) - the axial end - while randomly oriented cancellous
  // bone clusters on a line of slope 2 (Gibson & Ashby fig. 11.8; supported by the statistical analysis of Rice et al. 1988) - the bending
  // end. The first version of this function took a boolean called `stretchDominated`, which named a kind of material; that was wrong, and
  // reading ch. 11 is what showed it.
  const cellExponent = v(2, 'the power of relative density that STIFFNESS follows when the load BENDS the cell walls: 2 (Gibson & Ashby 1982, "The mechanics of three-dimensional cellular materials"; open cells loaded across the walls). Real foams scatter widely around the ideal - measured exponents run 1 to 4, and silica aerogels sit at 3 to 4 - so the exponent is the robust part and the prefactor is not', 1.5, 2.5);
  // STRENGTH is NOT stiffness, and this law said it was. Written first as "stiffness and strength follow" one exponent, which is wrong:
  // bending-dominated cells give n = 2 for the modulus and m = 3/2 for plastic collapse. A wall that bends to half the stiffness has not
  // lost half its strength. Caught by tests/matter.test.js, which asserted strength falls more slowly and was right (entry 336).
  const strengthExponent = v(1.5, 'the power of relative density that plastic collapse STRENGTH follows when the load bends the cell walls: 3/2 (Gibson & Ashby 1982; a review of bending-dominated architectures states n = 2 and m = 3/2 together)', 1.3, 1.7);
  const cellExponentAxial = v(1, 'the power when the load runs ALONG the walls and stretches them: 1 (Gibson & Ashby, "the usual linear dependence on density")', 0.7, 1.2);
  const toughnessExponent = v(1.5, 'fracture toughness of equiaxed foams goes as density to the three-halves (Gibson & Ashby eqn. 5.47; cancellous bone is expected to follow it)', 1.3, 1.7);

  // alongWalls: 0 = the load pushes across the cell walls and bends them; 1 = it runs along them and stretches them. Anything between is
  // a mixture of the two, which is what a real piece loaded off-axis is.
  function structured(mixture, solid, opts = {}) {
    const rd = clampAtDecl(solid, 0, 1),
      along = clampAtDecl(opts.alongWalls ?? 0, 0, 1),
      Es = opts.modulusGPa || 0,
      n = bv(cellExponent) + along * (bv(cellExponentAxial) - bv(cellExponent));
    return {
      ...mixture,
      density: mixture.density * rd + bv(MATTER.air.density) * (1 - rd),
      relativeDensity: rd,
      porosity: 1 - rd,
      loadExponent: n,
      modulusGPa: Es * Math.pow(rd, n),
      // strength follows its own exponent, 3/2 bending to 1 along the walls - not the stiffness exponent
      strengthShare: Math.pow(rd, bv(strengthExponent) + along * (bv(cellExponentAxial) - bv(strengthExponent))),
      toughnessShare: Math.pow(rd, bv(toughnessExponent)),
    };
  }

  const subst = {
    water: kind(Liquid, { viscosity: v(0.9, 'mPa.s, water at 25 C (1.0 at 20 C, 0.7 at 37 C)', 0.7, 1.0), density: v(1000, 'kg/m3: the density of fresh water, which is what a kilogram was defined by'), water: v(1, 'water is all water, by definition') }),
    urine: kind(Liquid, { putrid: v(0.1, 'assumption: stale urine gives off ammonia, faintly decay-like', 0, 0.3), volatility: v(0.5, 'assumption', 0.2, 1), viscosity: v(1, 'mPa.s, close to water (urine about 0.8-1.1: Inman et al. 2013)', 0.8, 1.1), density: v(1020, 'kg/m3, specific gravity 1.005-1.030 (clinical urinalysis)', 1005, 1030), water: v(0.95, 'about 95% water (urinalysis references)', 0.91, 0.97), irritant: v(0.2, 'assumption: urea breaks down to ammonia on skin (diaper dermatitis literature)', 0, 0.5), pathogen: v(0.05, 'assumption: fresh urine nearly sterile', 0, 0.2) }),
    sweat: kind(Liquid, { density: v(1000, 'kg/m3: sweat is about 99% water, so it is water\'s density to the precision that matters here'), water: v(0.99, 'about 99% water (sweat composition reviews)'), irritant: v(0.05, 'assumption: salt as it dries', 0, 0.2) }),
    blood: kind(Liquid, { putrid: v(0.3, 'assumption: spilled blood soon smells of decay (bacterial breakdown)', 0.1, 0.6), volatility: v(0.5, 'assumption', 0.2, 1), viscosity: v(4, 'mPa.s, whole blood at 37 C about 3-5.5 (haematology references)', 3, 5.5), density: v(1060, 'kg/m3 (whole blood 1043-1060)', 1043, 1060), water: v(0.8, 'about 80% water (whole blood)', 0.78, 0.83), stick: v(0.6, 'assumption: clots and dries onto hair', 0.4, 0.8), loosen: v(0.6, 'assumption: fresh blood rinses, dried less', 0.3, 0.9), irritant: v(0.05, 'assumption', 0, 0.2), pathogen: v(0.2, 'assumption: carcass blood carries microbes', 0, 0.5) }),
    dung: kind(Paste, { decayDaysAt20: v(30, 'assumption: dung beetles and rain break a pat down in about a month (entry 266 used its own rate)'),  putrid: v(1, 'faeces carry skatole, indole and sulphur compounds: the reference decay smell'), volatility: v(0.5, 'assumption: a paste gives off smell for days', 0.2, 1), density: v(1060, 'assumption: about the density of soft tissue; stool both floats and sinks', 1000, 1100), water: v(0.7, 'wild chimpanzee scats 26-35% dry matter (Phillips et al. 2017)', 0.65, 0.74), stick: v(0.7, 'assumption: a fibrous paste that clings to hair', 0.5, 0.9), loosen: v(0.5, 'assumption: fibre and mucus soften in water slowly', 0.3, 0.8), irritant: v(0.5, 'assumption: smell and skin irritation', 0.3, 0.8), pathogen: v(1, 'faecal-oral route: the reference substance') }),
    mud: kind(Paste, { density: v(1700, 'kg/m3, wet clay-silt mud (1500-1900)', 1500, 1900), water: v(0.35, 'assumption: wet mud', 0.25, 0.5), loosen: v(0.9, 'clay and silt disperse in water', 0.7, 1), irritant: v(0.05, 'assumption', 0, 0.2), pathogen: v(0.1, 'assumption', 0, 0.3) }),
    fat: kind(Paste, { density: v(900, 'kg/m3, animal fat floats', 880, 920), water: v(0.1, 'adipose tissue about 10-20% water', 0.05, 0.2), stick: v(0.6, 'assumption: greasy', 0.4, 0.8), loosen: v(0.2, 'grease resists plain water', 0.1, 0.3), pathogen: v(0.1, 'assumption', 0, 0.3) }),
    leaf: kind(Solid, { decayDaysAt20: v(60, 'assumption: fallen leaves break down over a couple of months in a warm wet season, far slower when dry'),  areaPerKg: v(10, 'm2 of leaf a kg of leaf: the specific leaf area, a standard plant trait, about 5-20 m2/kg in savanna trees. Needed because a leaf is a thin sheet, not a compact lump: taking its area from mass and density would make it almost immune to wind', 5, 20),
      holdN: v(0.6, 'assumption: newtons needed to tear a leaf from its stalk while it is healthy; it falls to near nothing as the leaf dries and the plant cuts it loose (abscission). No measured figure found; set with the others so that leaf fall comes out near the savanna record of about 1,500-3,000 kg a hectare a year', 0.1, 3), bitter: v(0.3, 'leaves carry bitter tannins and alkaloids (newborns reject bitter innately: Steiner 1979)', 0.1, 0.6), protein: v(0.029, '9.7 g per 100 kcal of young leaves (33.7 g protein, 32.4 sugar and starch, 49.4 fibre a day): Uwimbabazi et al. 2021, Table 1 (read), Kibale, at 0.3 kcal a gram', 0.018, 0.045), heatMJkg: v(18, 'MJ/kg dry leaves (about 17-19)', 16, 20), kcalPerG: v(0.3, 'kcal a gram of young leaves as eaten (assumption from food composition; entry 263)', 0.2, 0.6), residue: v(0.105, 'g undigested dry matter a gram (0.35 g a kcal; entry 266, assumption)', 0.05, 0.2), toughness: v(3, 'assumption: a crumpled handful of leaves tears apart after a few rubs', 1, 10), density: v(600, 'assumption: fresh leaves with air spaces float', 400, 900), water: v(0.75, 'fresh young leaves about 75-80% water; older and drier leaves down to about 45% (entry 272)', 0.45, 0.85), absorb: v(0.6, 'assumption: a crumpled handful soaks up about 30 mL per 50 g; chimpanzee leaf sponges', 0.3, 1.5), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    grass: kind(Solid, { heatMJkg: v(18, 'MJ/kg dry grass (savanna grasses about 17-19)', 16, 20), toughness: v(5, 'assumption: a grass wad frays after a few rubs', 2, 15), density: v(500, 'assumption: dry grass floats', 300, 800), water: v(0.4, 'assumption: from dry to green', 0.1, 0.8), absorb: v(0.4, 'assumption: about 20 mL per 50 g', 0.2, 1), hard: v(0.1, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    // WOOD, the first substance in this world declared by what it is made of (entry 336). Its density and its stiffness are no longer
    // typed here: they come out of the recipe and the structure, and `madeOf` throws if anyone types them back in.
    //   cellulose 45% / hemicellulose 30% / lignin 25% of dry matter   (USDA Forest Service, Cell Wall Chemistry)
    //   -> cell wall 1,445 kg/m3   against 1,430 dry / 1,493 average / 1,530 swollen, measured
    //   -> 48.4% solid             which is what a specific gravity of 0.70 means, and the rest is air: this is why wood floats
    //   -> density 699 kg/m3       against the 700 that was typed here before
    wood: madeOf(
      Solid,
      {
        cellulose: v(0.45, 'mass fraction of dry wood: cellulose is 40-45% (USDA Forest Service, Wood Handbook ch. 3, Cell Wall Chemistry)', 0.40, 0.45),
        hemicellulose: v(0.3, 'mass fraction of dry wood: hemicellulose 25-35% (same source)', 0.25, 0.35),
        lignin: v(0.25, 'mass fraction of dry wood: lignin 20-30% (same source). The three come to 1.00 at these values, which is what mix() requires', 0.20, 0.30),
      },
      { solid: 0.484, alongWalls: 1, fibreAngleDeg: 15 },
      {
        // The one override, and it has to say why. The recipe gives about 19 GPa at a 15-degree fibril angle, which is the middle of the
        // 5-20 degrees measured in mature wood. The Wood Handbook measures 12.3 GPa for GREEN wood tested in BENDING at G = 0.70 - a
        // different quantity from the axial stiffness of clear cell wall, and lower for two known reasons: a higher effective fibril
        // angle in real stems, and green wood being more compliant than dry. Where a derivation disagrees with a measurement the
        // measurement wins; the residual is recorded rather than fitted, and the fibril angle is NOT bent to close it.
        measured: {
          modulusGPa: v(12.3, 'GPa, measured: Wood Handbook MOE = 16,100 G^0.76 MPa at G = 0.70, green wood in bending. The recipe at a 15-degree fibril angle gives about 19 GPa; the gap is green-versus-dry and bending-versus-axial, both real, and is left as a residual rather than closed by moving the angle', 8, 16),
        },
        decayDaysAt20: v(1500, 'assumption: a fallen branch takes a few years to rot away'),  holdN: v(400, 'assumption: newtons needed to break a living branch from a tree; a dead or rotten one holds far less. Set so that branch fall comes out near the savanna record of about 285-1,400 kg a hectare a year', 50, 2000), heatMJkg: v(19, 'MJ/kg dry wood (about 18-20)', 18, 20), toughness: v(200, 'assumption: a digging stick frays and splinters over days of use', 50, 1000), water: v(0.4, 'assumption: fallen branch', 0.1, 0.6), absorb: v(0.05, 'assumption', 0, 0.2), hard: v(0.5, 'assumption: wood about Mohs 2-3 scaled', 0.3, 0.6),
      },
    ),
    // What a hand can close on is decided by the substance, not by a list (the owner, 22 Dec 2026: "fix pickUp to read properties, not a
    // list ... any thing can be picked, use law of force and weight, more force it breaks, less it doesnt go up"). Two properties do it:
    // `grainMm`, the size of the pieces a thing is made of - a mass of fine grains yields a handful where one lump has to be freed whole -
    // and `holdN`, the force that must be beaten to free a piece, which the falling law already reads.
    sand: kind(Solid, { reposeDryDeg: v(34, 'degrees: the steepest cone dry sand will stand in before it slides, measured (Wikipedia angle-of-repose table 34, Engineering Toolbox 35)', 30, 36), reposeDampDeg: v(40, 'degrees when damp: the water between the grains pulls them together, so a damp heap stands steeper (Engineering Toolbox, sand damp 40; Wikipedia, sand wet 45)', 36, 45), reposeSoakedDeg: v(22, 'degrees when water-filled: soaked sand slumps again, because the water now carries the grains apart instead of pulling them together (Wikipedia, sand water-filled 15-30)', 15, 30), density: v(1600, 'kg/m3 bulk, dry loose sand (1,400-1,700 depending on packing)', 1400, 1700), hard: v(0.02, 'assumption: a mass of loose grains offers almost nothing to a blow'), grainMm: v(0.5, 'mm: sand is 0.06-2 mm by the Wentworth scale, so half a millimetre is the middle of it', 0.06, 2), holdN: v(0, 'dry sand has no cohesion at all: the grains run through the fingers. Wet sand does hold, which the law reads from the ground\'s water, not from here'), decayDaysAt20: v(0, 'sand does not rot') }),
    soil: kind(Solid, { reposeDryDeg: v(32, 'degrees: a dry lump of clay-loam, 25-40 by the angle-of-repose table', 25, 40), reposeDampDeg: v(40, 'degrees when damp: cohesion holds it steeper, and a damp clay face can stand almost vertical (Dartmouth, Practical Field Methods)', 35, 50), reposeSoakedDeg: v(15, 'degrees when soaked: wet excavated clay slumps to about 15 (Wikipedia angle-of-repose table)', 10, 25), density: v(1300, 'kg/m3 bulk, loam (1,100-1,600)', 1100, 1600), hard: v(0.05, 'assumption: soft, crumbling'), grainMm: v(0.05, 'mm: loam is mostly silt and clay, well under a tenth of a millimetre', 0.002, 0.2), holdN: v(2, 'assumption: newtons to break a clod of moist loam free of the ground; it crumbles easily and falls to nothing when bone dry', 0.5, 10), decayDaysAt20: v(0, 'soil is what other things rot into') }),
    stone: kind(Solid, { modulusGPa: v(55, 'GPa, Young\'s modulus: basalt and granite run about 50-80, the common igneous rocks of the East African rift. This is what makes a stone hammer work - it barely deforms, so the blow is over quickly and the peak force is high', 40, 80), edgeLife: v(12, 'assumption: a basalt or quartz flake edge dulls after about 3 hours of cutting (use-wear on Oldowan flakes is common; no measured duration found)', 4, 40), toughness: v(5000, 'assumption: a hammerstone lasts very long but can crack', 1000, 20000), density: v(2700, 'kg/m3, basalt and quartz 2600-3000', 2600, 3000), hard: v(0.65, 'Mohs about 6-7 (quartz 7, basalt 6) / 10', 0.6, 0.7) }),
    // Foods (entry 287): energy a gram, water share and undigested residue as eaten. The water a kcal (food water, entry 263), the
    // stomach's kg of a meal (entry 264) and the stool a kcal (entry 266) all follow from these three numbers.
    fruit: kind(Solid, { decayDaysAt20: v(4, 'assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313)'),  holdN: v(1.5, 'assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found', 0.2, 8),
      sweet: v(0.6, 'ripe fruit sugars (newborns prefer sweet innately: Steiner 1979)', 0.3, 0.9), protein: v(0.0112, '2.2 g per 100 kcal of ripe drupes (19.8 g protein, 10.3 fat, 137 sugar and starch, 102 fibre a day): Uwimbabazi et al. 2021, Table 1 (read), Kibale, at 0.5 kcal a gram', 0.005, 0.018), kcalPerG: v(0.5, 'kcal a gram of wild fruit (high fibre; wild fruit about 0.4-0.9)', 0.4, 0.9), water: v(0.8, 'wild fruit about 75-85% water', 0.7, 0.88), residue: v(0.08, 'g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption)', 0.04, 0.15), density: v(950, 'assumption: fresh fruit near water', 800, 1100), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    root: kind(Solid, { bitter: v(0.1, 'assumption: wild tubers are mostly bland, some faintly bitter', 0, 0.4), protein: v(0.0108, 'g a gram: about 1% (wild tubers: entry 123)', 0.005, 0.025), kcalPerG: v(0.9, 'kcal a gram of wild tubers and corms (about 0.7-1.2)', 0.7, 1.2), water: v(0.72, 'wild tubers about 65-80% water', 0.6, 0.8), residue: v(0.072, 'g a gram (0.08 g a kcal: entry 266, assumption)', 0.03, 0.15), density: v(1050, 'assumption: tubers sink', 1000, 1150), hard: v(0.15, 'firm for a plant food but soft against stone: a tuber takes some force to break but blunts nothing (Mohs-like, out of 10)') }),
    meat: kind(Solid, { decayDaysAt20: v(2, 'flesh goes off in about two days at 20 C (the carcass rule already in the model, entry 80)'),  umami: v(0.6, 'savoury: free glutamate and nucleotides in flesh (newborns accept umami innately: Steiner 1987)', 0.3, 0.9), putrid: v(1, 'rotting flesh gives off cadaverine and putrescine (the death smell; innate aversion in fish and mice: Hussain et al. 2013); scaled by how far it has rotted', 0.8, 1), volatility: v(0.7, 'assumption: a carcass smells from far off', 0.4, 1), protein: v(0.1995, 'g a gram: about 20% (lean meat 19-23%)', 0.18, 0.23), kcalPerG: v(1.14, 'kcal a gram of lean wild ungulate meat (USDA game meats about 1.1-1.5)', 1.0, 1.5), water: v(0.684, 'lean meat about 68-75% water', 0.65, 0.76), residue: v(0.0114, 'g a gram (0.01 g a kcal: entry 266)', 0, 0.03), density: v(1050, 'muscle about 1,060 kg/m3', 1040, 1090), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    marrow: kind(Solid, { umami: v(0.4, 'assumption: fatty, savoury', 0.2, 0.7), protein: v(0.079, 'g a gram: about 8% (marrow is mostly fat: entry 123)', 0.03, 0.12), kcalPerG: v(7.9, 'kcal a gram (USDA raw caribou marrow 786 kcal per 100 g; entry 79)', 7.0, 8.5), water: v(0, 'mostly fat (water a few %: taken as none)'), residue: v(0, 'all digested'), density: v(920, 'fatty: floats', 900, 950) }),
    nut: kind(Solid, { shellForceN: v(2720, 'newtons of peak force this valley\'s nut needs to break. The species is NOT specified by the scenario, and the measured nuts chimpanzees crack span 2,720 to 12,500 N, so this takes the EASIEST measured value - the most generous assumption there is. No run may be read as showing that nuts are easy food: that is this number, not a finding. The range carries the whole span', 2720, 12500), decayDaysAt20: v(400, 'assumption: a hard shell protects the kernel for many months'),  umami: v(0.3, 'assumption: roasted kernels taste savoury (Maillard products)', 0.1, 0.5), protein: v(0.162, 'g a gram: about 16% (nut kernels 10-25%: entry 123)', 0.1, 0.25), kcalPerG: v(6, 'kcal a gram of nut kernel (about 5.5-6.5)', 5.5, 6.5), water: v(0, 'dry (a few %: taken as none)'), residue: v(0.12, 'g a gram (0.02 g a kcal: entry 266)', 0.05, 0.2), density: v(1050, 'assumption', 900, 1200), hard: v(0.3, 'the kernel; the shell is far harder') }),
    insect: kind(Solid, { protein: v(0.15, 'g a gram: about 15% fresh (termites 50-60% of dry weight)', 0.1, 0.2), kcalPerG: v(1.5, 'kcal a gram of termites as eaten (about 1.1-1.9)', 1.1, 1.9), water: v(0.6, 'termites about 55-70% water', 0.5, 0.7), residue: v(0.075, 'g a gram (chitin; 0.05 g a kcal: entry 266)', 0.03, 0.12), density: v(1050, 'assumption'), hard: v(0.05, 'soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10)') }),
    // The two living things that carry illness (entry 332). Neither is food and neither rots on the ground, so they state only what they
    // are: small animals with a place in the world. Their matter is not in the valley's books - a mosquito is raised by water, insects and
    // the warmth of a pool, below the level this model stops at, and it is eaten by birds and bats we do not simulate. Declared, not hidden.
    mosquito: kind(Solid, { // Solid, as the termites above are: the Animal family is declared further down this same block
       strikeReachM: v(0, 'a mosquito does not strike: it simply flies off'),
       escapes: v(1, 'it flies: a hand closing on a cloud of them comes away with nothing'),
       alive: v(1, 'a living animal: it is caught or killed, never taken up by the cupped handful'),
       density: v(1000, 'assumption: a small soft-bodied insect, about the density of water'), hard: v(0.01, 'assumption: no resistance at all to a blow'), matterInBooks: v(0, 'declared: mosquitoes are raised and taken by things below the level this model stops at') }),
    adder: kind(Solid, { strikeReachM: v(0.4, 'metres an adder can strike from where it lies: a puff adder strikes about a third to a half of its body length, and an adult is around a metre', 0.2, 0.7), alive: v(1, 'a living animal: it is caught or killed, never taken up by the cupped handful'), density: v(1050, 'assumption: a snake, about the density of flesh'), hard: v(0.1, 'assumption: soft-bodied'), matterInBooks: v(0, 'declared: the adders of a savanna live and die outside the valley\'s books') }),
    // Kinds of fruit (entry 327; the owner, 21 Dec 2026: "like how mango tastes different from banana"). Children of `fruit`: each inherits
    // everything and states only what is its own. Real East African savanna and woodland trees, not modern cultivars. No fossil list from
    // Gona names these, but plant taxa changed little over the last 7 million years in Africa, and reconstructing hominin plant foods from
    // modern analogues in the same habitats is the standard method (Copeland's mapping of the Olduvai landscape; Sept). Every number below is
    // an assumption from the modern plant, with its reason; the point is that the kinds DIFFER, so that knowing which is which is worth
    // something. A fruit kind added here is tasted, seen and smelled by the laws already written, with no further code.
    // ROOTS OF SEVERAL KINDS (entry 510, --food-kinds). One bland root stood for all of them. Sweetness, here and in the fruits, is the share of the dry food that is sugar: a thing that was weighed.
    // Kilocalories are for the fresh peeled root: energy per 100 g dry x the dry share. All three wild tubers come out at less than half of the 0.9 this file had assumed.
    ekwa: ({ protein: v(0.010, 'MEASURED: 4.5% of dry weight: Schoeninger et al. 2001, Table 4 (read)', 0.007, 0.016), share: v(0.6, 'ASSUMPTION: the share of root ground it holds; it is the one the Hadza eat most (Schoeninger et al. 2001)', 0.4, 0.8), sweet: v(0.06, 'MEASURED: Vigna frutescens, 6.2 g sugar per 100 g dry: Schoeninger et al. 2001, Table 4 (read)', 0.03, 0.11), water: v(0.78, 'MEASURED: 77.7%: Schoeninger et al. 2001, Table 4 (read)', 0.75, 0.83), kcalPerG: v(0.33, 'MEASURED: 146 kcal per 100 g dry (55 to 264 from root to root) at 77.7% water: Schoeninger et al. 2001, Table 4 (read)', 0.13, 0.6) }),
    makaritako: ({ protein: v(0.0139, 'MEASURED: 6.9% of dry weight: Schoeninger et al. 2001, Table 4 (read)', 0.009, 0.021), share: v(0.2, 'ASSUMPTION: no figure for how common it is', 0.1, 0.3), sweet: v(0.23, 'MEASURED: Eminia entennulifa, 23.2 g sugar per 100 g dry: Schoeninger et al. 2001, Table 4 (read)', 0.15, 0.3), water: v(0.8, 'MEASURED: 79.9%: Schoeninger et al. 2001, Table 4 (read)', 0.7, 0.85), kcalPerG: v(0.4, 'MEASURED: 199 kcal per 100 g dry at 79.9% water: Schoeninger et al. 2001, Table 4 (read)', 0.3, 0.55) }),
    panjuko: ({ protein: v(0.0032, 'MEASURED: 2.3% of dry weight: Schoeninger et al. 2001, Table 4 (read)', 0.002, 0.005), share: v(0.2, 'ASSUMPTION: no figure for how common it is', 0.1, 0.3), sweet: v(0.48, 'MEASURED: Ipomoea transvaalensis, 48.3 g sugar per 100 g dry: Schoeninger et al. 2001, Table 4 (read)', 0.4, 0.55), water: v(0.86, 'MEASURED: 85.9%: Schoeninger et al. 2001, Table 4 (read)', 0.8, 0.9), kcalPerG: v(0.42, 'MEASURED: 298 kcal per 100 g dry at 85.9% water: Schoeninger et al. 2001, Table 4 (read)', 0.35, 0.55) }),
    sedgeCorm: ({ protein: v(0.03, 'ASSUMPTION: about 6% of dry weight; none of the sources found gave it for wild corms', 0.015, 0.045), sweet: v(0.19, 'Cyperus esculentus: sucrose 18-20 g per 100 g of dried tubers (search excerpt); these are farmed kinds', 0.1, 0.25), water: v(0.5, 'ASSUMPTION: no figure found for fresh wild corms', 0.35, 0.7), kcalPerG: v(2.1, '400-450 kcal per 100 g dried (search excerpt), at half water, which is the ASSUMPTION', 1.2, 2.9) }),
    fig: ({ protein: v(0.0092, '2.15 g per 100 kcal of ripe figs (34 g protein, 20.8 fat, 207 sugar and starch, 270 fibre a day): Uwimbabazi et al. 2021, Table 1 (read), Kibale, at 0.43 kcal a gram', 0.006, 0.015), sweet: v(0.7, 'assumption: figs (Ficus) are sweet and very watery; a staple of chimpanzees wherever they grow'), water: v(0.84, 'assumption: figs are among the wettest fruit', 0.75, 0.9), kcalPerG: v(0.43, 'assumption: fresh figs about 0.4-0.5 kcal a gram', 0.35, 0.55), colour: v(0.4, 'assumption: figs ripen dull purple-brown, less showy than a berry'), aroma: v(0.6, 'assumption: ripe figs smell strongly and carry on the air, which is how fruit bats and monkeys find them'), season: v(0.0, 'out of step with the rains and with each other: see crops'), crops: v(3, 'crops one fig tree bears in a year, each tree in its own time: 1 to 5 in Budongo Forest, Uganda (search excerpt). ASSUMPTION: the middle, evenly spaced', 1, 5) }),
    grewiaBerry: ({ protein: v(0.036, 'the dry flesh is 7.1 and 12.0% protein: Murray et al. 2001, Table 1 (read); at 25% water and half the berry seed (ASSUMPTION, as for its energy)', 0.018, 0.075), sweet: v(0.69, 'MEASURED: sugars are 66% (G. bicolor) and 73% (G. villosa) of the dry flesh: Murray et al. 2001, Table 1 (read)', 0.6, 0.75), sour: v(0.3, 'assumption: the sharpness that goes with the sweetness'), water: v(0.25, 'MEASURED: 24 and 26%, eaten dry off the bush: Murray et al. 2001, Table 1 (read)', 0.2, 0.5), kcalPerG: v(1.2, 'the flesh is 2.5 (MEASURED: 330-337 kcal per 100 g dry at 25% water: Murray et al. 2001, Table 1 (read)), but the berries have little flesh and large seeds, not counted in that, which an ape swallows whole. ASSUMPTION: half the berry is seed', 0.6, 2.5), colour: v(0.9, 'assumption: ripens bright red-orange, which is what a three-cone eye picks out against green'), aroma: v(0.2, 'assumption: little scent; found by eye, not by nose'), season: v(0.35, 'assumption: ripens after the rains') }),
    marula: ({ protein: v(0.006, 'MEASURED: 3.6% of dry weight: Murray et al. 2001, Table 1 (read)', 0.004, 0.009), sweet: v(0.5, 'MEASURED: sugars are 50% of the dry flesh: Murray et al. 2001, Table 1 (read)', 0.4, 0.6), sour: v(0.5, 'assumption: markedly sharp, and rich in vitamin C'), water: v(0.83, 'MEASURED: Murray et al. 2001, Table 1 (read), stone taken out', 0.75, 0.92), kcalPerG: v(0.39, 'MEASURED: 232 kcal per 100 g dry at 83% water: Murray et al. 2001, Table 1 (read)', 0.3, 0.55), colour: v(0.8, 'assumption: ripens yellow and falls to the ground, where it ferments'), aroma: v(0.8, 'assumption: windfall marula smells strongly as it ferments, which draws elephants and much else'), season: v(0.5, 'assumption: fruits at the end of the wet season') }),
    desertDate: ({ protein: v(0.033, 'the flesh of the Sudan sample, 3.3% (search excerpt; others 1.2 to 9)', 0.01, 0.09), sweet: v(0.38, 'sugars are 35-37% of the flesh in one review and 41% in one Indian study (search excerpts)', 0.3, 0.45), bitter: v(0.5, 'assumption: the flesh is bitter with saponins, which is why it is a famine food rather than a favourite'), water: v(0.38, 'the flesh of one Sudan sample, 37.8%; others 9 to 60% (search excerpts)', 0.1, 0.6), kcalPerG: v(2.3, 'the same Sudan sample, 231 kcal per 100 g (search excerpt; others run to 347 and more)', 1.2, 3.5), colour: v(0.7, 'assumption: ripens yellow'), aroma: v(0.3, 'assumption'), season: v(0.75, 'deep in the dry season: see afterRains'), afterRains: v(4, 'months from the end of the rains to the middle of its season: December to March in one Ethiopian thesis, so the end of January, four months after rains that end with September; at the height of the dry season in the Sahel; but March to June in one survey (search excerpts)', 3, 7), ripeMonths: v(4, 'ASSUMPTION from the same: how many months the ripening is spread over', 2, 6) }),
    baobabPulp: ({ protein: v(0.024, 'MEASURED: 2.5% of dry weight: Murray et al. 2001, Table 1 (read)', 0.02, 0.03), sweet: v(0.36, 'MEASURED: sugars are 36% of the dry pulp: Murray et al. 2001, Table 1 (read)', 0.3, 0.45), sour: v(0.8, 'assumption: sharply sour, and among the richest known sources of vitamin C'), water: v(0.05, 'MEASURED: 4.7%: Murray et al. 2001, Table 1 (read)', 0.04, 0.2), kcalPerG: v(1.9, 'MEASURED: 203 kcal per 100 g dry: Murray et al. 2001, Table 1 (read); five other studies, which counted the fibre differently, gave 342-416', 1.8, 3.5), colour: v(0.3, 'assumption: the pod is dull; it is known by the tree, not the colour'), aroma: v(0.1, 'assumption: little scent'), season: v(0.8, 'assumption: pods hang through the dry season and keep') }),
    // Vernonia amygdalina (entry 329; the owner asked whether any plant heals). At Mahale an ailing chimpanzee chewed its bitter pith and
    // recovered within a day; the behaviour is tied to nematode worm infection and rises in the rainy season as parasite loads climb
    // (Huffman & Seifu 1989, Primates 30:51-63; CHIMPP). The bitterness is real - vernonioside steroid glucosides - and is why it is
    // chewed when ill rather than eaten for food. It is bitter and the good it does comes days later, which is why it is a likely thing to
    // be copied rather than discovered alone.
    bitterPith: kind(Solid, { bitter: v(0.9, 'the pith is strongly bitter with vernonioside steroid glucosides, which is why it is not a food (Huffman & Seifu 1989)', 0.7, 1), kcalPerG: v(0.1, 'assumption: pith is chewed and the juice swallowed, so it feeds almost nothing', 0, 0.3), water: v(0.8, 'assumption: a green pith'), wormCure: v(0.45, 'assumption: the share of the worm load a day of chewing clears. Huffman and Seifu recorded recovery within about a day and a fall in the worm count, but no measured share; to be tested at both ends', 0.15, 0.8), decayDaysAt20: v(5, 'assumption: cut pith wilts in days') }),
    berry: kind(Solid, { bitter: v(0.6, 'assumption: the poisonous berries taste bitter; toxicity and bitterness correlate only loosely (Glendinning 1994)', 0, 0.9), toxicity: v(0.73, 'assumption, anchored, NOT measured: no toxicity is published for the unnamed poisonous savanna berry this stands for. It is set so that the mouthful a person actually takes (0.3 of a square\'s worth) costs the 22 points of health the number cost when it was hand-typed into sim.js, so naming the property moves nothing in the world. What it DOES change, and should: the harm now follows the dose, where a nibble and a mouthful used to cost the same 22 - dose is the first fact of poisoning', 0.2, 2) }),
    pyrite: kind(Solid, { density: v(5000, 'kg/m3, pyrite 4,950-5,100', 4950, 5100), hard: v(0.63, 'Mohs 6-6.5 / 10', 0.6, 0.65), toughness: v(3000, 'assumption: brittle but heavy', 1000, 10000) }),
  };
  // the fruit kinds above are declared with no parent, then made children of `fruit` here, once it exists: they inherit everything it has
  // (protein, residue, decay, holdN, putrid...) and keep only what each stated for itself
  const FRUITKINDS = ['fig', 'grewiaBerry', 'marula', 'desertDate', 'baobabPulp'];
  for (const k of FRUITKINDS) { subst[k] = kind(subst.fruit, subst[k]); subst[k].parent = 'fruit'; }
  const ROOTKINDS = ['ekwa', 'makaritako', 'panjuko', 'sedgeCorm']; // the last grows where the sedges do; the others share the dry ground
  for (const k of ROOTKINDS) { subst[k] = kind(subst.root, subst[k]); subst[k].parent = 'root'; }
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
    // What one step of moderate physical work costs, as a share of the day's whole energy need (the owner, 23 Dec 2026: mating "needs
    // energy too"). A step is a quarter of an hour; moderate activity is about 3-6 METs against a resting 1 (the Compendium of Physical
    // Activities bands: digging about 5, sexual activity about 3-6), so a step of it costs roughly (4 - 1) x 0.25 h of resting need, which
    // is about an eighth of a day's resting burn over a 14-hour waking day. ASSUMPTION in its exact size, not in its existence: an act that
    // moves a body cannot be free. The digging, climbing and swimming costs in sim.js are still hand-typed (0.15, 0.2, 0.15) and should come
    // to read this instead - see docs/CAUSE-AUDIT.md.
    moderateWorkPerStep: v(0.15, 'assumption, anchored: the share of a day\'s energy need spent in one 15-minute step of moderate physical work. Moderate activity runs about 3-6 METs against a resting 1 (Compendium of Physical Activities: digging about 5, sexual activity about 3-6, walking about 3.5), so a quarter-hour of it costs about three times resting for that quarter-hour. It is set to the 0.15 that digging, climbing and swimming were already hand-typed at, so naming the law moves nothing in the world; the range is the MET band those activities span', 0.05, 0.4),
    // What one bout of hominin-on-hominin aggression costs the bodies in it (entry 381, --coercion). A charge, chase or beating is a
    // short burst of hard effort, not a sustained fight, so it is priced the same way a mating and a call are: METs above resting for the
    // seconds it lasts (see sim.js actCost and rate.moderateWorkPerStep). Both bodies pay — the one chasing and the one fleeing.
    coerceMets: v(7, 'assumption, anchored: how many times resting metabolism a charge or a chase costs, OVER resting. Running is about 8-11 METs and fast walking about 5 (Compendium of Physical Activities), so a burst of charging and fleeing is taken at about 8 times resting, which is 7 above it. The range spans fast walking to a hard run', 3, 12),
    coerceSecs: v(20, 'assumption: how many seconds one bout of aggression between two hominins lasts. No published duration was found for a chimpanzee male\'s attack on a female; the accounts describe brief charges, chases and beatings rather than sustained fights, so it is taken as a few tens of seconds. The range spans a display of a few seconds to a two-minute chase', 5, 120),
    washImmersedHalfMin: v(15, 'assumption: wading or swimming carries off half of the loosenable, unstuck part of what is on the coat in about 15 minutes', 5, 60),
    washRainHalfMin: v(100, 'assumption: rain does about a seventh of what immersion does', 30, 600),
    dryHalfMin: v(30, 'assumption: a wet coat loses half its water in about 30 minutes in warm dry air; slower in humid air', 10, 120),
    groomHalfMin: v(200, 'assumption: a groomer picks out half of what clings in the hair in about 3 hours of grooming', 60, 600),
    selfPickHalfMin: v(2000, 'assumption: picking at oneself, far less well (two-handed social grooming cleans better: Zamma 2011)', 500, 10000),
    irritantPainPerHour: v(0.012, 'assumption: discomfort an hour at a heavy coating of a full irritant', 0.004, 0.04),
    heavyGrams: v(30, 'assumption: grams of paste that make a heavy soiling of the coat', 10, 100),
    eatInfectPerHour: v(0.0003, 'assumption, set to the field record together with upsetPerMeal (fouled ground), about half each (entry 526): chance an hour of eating with a heavy pathogen load on the coat that a gut upset follows. It was 0.002, without a source, and alone gave about two upsets a year for each ape', 0.00005, 0.002),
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
    // DEHYDRATION WEAKENS THE BODY (entry 352; the owner, 24 Dec 2026: "like cough, no saliva, dry mouth, blurry vision and weakness").
    // The feeling of thirst was already built and already escalates - the drive vector carries 3 x thirst^2 plus a jolt of 1 below a tenth
    // of the store. What was missing is that the BODY never changed: a person felt steadily worse and stayed exactly as able, right up to
    // dying. These two laws put the measured part of that right, and only the measured part.
    dryLethalLoss: v(0.17, 'share of body mass lost as water at which a person dies of thirst, so the scale a.w runs down (death is usually put at 15-20% of body mass lost as water; the model\'s store runs 100 to 0 over thirstDays). Needed because the performance evidence is quoted in % of BODY MASS lost and the model counts a store from 100 to 0: without this the two cannot be compared', 0.15, 0.2),
    dryWorkStartLoss: v(0.02, 'MEASURED: share of body mass lost as water at which physical work capacity begins to fall. Endurance is impaired above about 2% body-mass loss, and the evidence is strongest IN HEAT (31-32 C, which is this valley): under 2% in temperate conditions and under 90 minutes there is little effect. Strength and power hold out longer, nearer 3%, but that comes from a secondary source and is not relied on here. NOT INCLUDED, deliberately: dim thinking and blurred sight. The 2018 meta-analysis in Medicine & Science in Sports & Exercise says in terms that "there is no clear threshold established" for cognitive impairment, its effect sizes are small (-0.28 above 2% against -0.14 below), and a review adds that under 3% without heat stress it is unlikely to show at all. The owner asked for blurry vision; the evidence does not carry it, so it is not built', 0.01, 0.04),
    dryWorkCostRise: v(0.3, 'assumption, the SIZE of the effect, not its existence: how much more a given piece of work costs a fully dehydrated body than a watered one. No study measured the energy cost of effort against water loss; what is measured is that endurance falls. This model has no separate stamina, so a loss of work capacity can only show as effort costing more. Both ends are to be run', 0.1, 0.8),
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
    holeDepthMm: v(175, 'MEASURED (entry 347, 23 Dec 2026, replacing an assumption of 150 mm over 50-400): surveyed tree-hole water depths run 3-32 cm, so 30-320 mm, and the default is the middle of that. Volumes reported alongside agree in scale: most natural holes hold under 1 litre and some large ones over 50 (Methods in Ecology, insect sampling in forest ecosystems; same range in the Megaloprepus literature), 0.05-0.6 L at Tripura, 10-2300 mL in an Indian survey. How long the water then LASTS is not a number anybody needs to look up: it follows from this depth, holeShade and the evaporation law above', 30, 320),
    holeShade: v(0.9, 'assumption: a hole in a trunk is a little shaded', 0.5, 1),
    // Plants (entry 289): every plant part moves toward what soil water and warmth allow, by one growth law (plants.js), at its own pace
    // given in real days (the environment clocks of entry 233; docs/design/environment-timescales.md).
    treeRiseDays: v(3380, 'days for woody cover to close most of the way to what the soil allows (years: savanna woody cover changes over decades)', 1500, 8000),
    treeFallDays: v(1690, 'days for woody cover to thin toward a drier capacity', 700, 5000),
    leafRiseDays: v(30, 'days for young leaves to flush after the rains begin (weeks; entry 233)', 10, 60),
    leafFallDays: v(15, 'days for young leaves to harden or drop as the soil dries', 5, 40),
    // --leaf-litter (entry 450): how much leaf a tree crown holds, to weigh what it sheds. Leaf area over the ground is the crown's leaf area
    // index times the woody cover; the mass is that area divided by the specific leaf area (LAWS.subst.leaf.areaPerKg, read there, not typed
    // twice). Checked, not fitted, against the leaf fall the savanna record gives: about 1,500-3,000 kg a hectare a year (Guinea savanna,
    // Nigeria: 2,387).
    leafLifeMonths: v(12, 'assumption: how long a leaf lives before it dies of age and falls, even on a tree that never sheds for drought. Among tropical tree species it ran from 4 months to over 26 (saplings), and varies more than 20-fold in evergreen forests; no figure found for the Ficus, Tamarix and acacias of Hadar. Entry 450: without it, trees on soil that stays wet dropped nothing for ten months', 4, 26),
    leafAreaCrown: v(2, 'assumption: leaf area (m2) per m2 of tree crown at full leaf. An Australian eucalypt savanna held a leaf area index of about 1.0 over the whole ground at the end of the wet season, falling 30-40% through the dry season, and within-crown leaf area stayed roughly constant along an aridity gradient as cover fell from 50% to 20%; with cover near a half that is about 2 within the crowns', 1, 4),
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
    // --footsteps (entry 453): a stalker's last creep toward its prey, heard or not (docs/design/footsteps.md, step 3)
    stepSoilDb: v(20, 'ASSUMPTION: dB at 1 m of a creeping hunter\'s footstep on bare dry soil. No mammal footstep level was found; a person walking on grass measured 28.5 dB(A) at the ear and on wood 48.6 (Fuda et al. 2015, binaural microphones in the walker\'s ears); a cat creeping on soft pads is quieter (twice the walking speed adds 3-8 dB: Goerlitz et al. 2008). Tested at both ends', 10, 35),
    stepLeafAddDb: v(18, 'dB louder walking on leaf litter than on bare soil (Goerlitz, Greif & Siemers 2008, J Exp Biol 211: about 18 dB)', 15, 20),
    stepGrassAddDb: v(4.5, 'dB louder on meadow grass than on bare soil: leaves were about 18 dB over soil and 12-15 dB over meadow (Goerlitz et al. 2008), so meadow is 3-6 dB over soil', 3, 6),
    stepWetDropDb: v(7, 'dB quieter on moist ground than on dry (Goerlitz et al. 2008: 6-8 dB)', 6, 8),
    stepDryEmc: v(0.05, 'ASSUMPTION: dead-leaf moisture (share of dry weight, Simard 1968 equilibrium) at and below which litter counts as fully dry; the moist end is stepWetEmc', 0.03, 0.08),
    stepWetEmc: v(0.3, 'ASSUMPTION: dead-leaf moisture at and above which litter counts as fully moist (about fibre saturation, 0.3 of dry weight)', 0.2, 0.35),
    stepPitchHz: v(4000, 'ASSUMPTION: the pitch the hearing law treats a rustle as (leaf rustling is broadband, much of it above 2 kHz: Goerlitz et al. 2008)', 2000, 8000),
    stalkCloseM: v(5, 'm, how close a stalking leopard creeps before its rush (Stander et al. 1997: approach to about 5 m, rush about 10 m)', 3, 10),
    startleDb: v(85, 'dB at the ear that startles (humans about 80-90 dB: Davis 1984)', 80, 90),
    stillSeen: v(0.5, 'assumption: how visible a creature that is not travelling is, against one on the move (predators find moving prey far more readily and prey freeze to avoid notice: Bedore et al. 2015; Web Ecology 2024; no measured figure for mammals at 250 m); both ends to be run', 0.2, 1),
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
  // PRIMATE now carries a hearing curve (24 Dec 2026). It had none, so it inherited Animal's `hearing: null` - the value Fish carries, meaning
  // DOES NOT HEAR IN AIR. That was harmless while only Hominin descended from it, because Hominin declares its own; it becomes a trap the moment
  // any other primate joins the tree. Figures are Old World monkey, since every primate in this world is a catarrhine:
  //   28 Hz - 34.5 kHz at 60 dB: the Japanese macaque, the widest 60 dB range of the 19 primates Heffner tested.
  //   CONFLICT RECORDED, NOT HIDDEN: NC3Rs puts the 60 dB upper limit for rhesus and long-tailed macaques at about 42 kHz, well above the 34.5 kHz
  //   measured for the Japanese macaque. Different species or different method; unresolved, so the measured Heffner figure is used and the higher
  //   one noted. Heffner 2004 also states that low-frequency testing was never carried far enough to establish a lower limit for the BABOON at all.
  //   Best frequency 8 kHz is INFERRED, not measured: no macaque best-frequency figure was found, and the anchor is Heffner's "Old World monkeys
  //   hear roughly an octave higher than humans at high frequencies" applied to the human 4 kHz on Hominin below. Threshold at best: NOT FOUND, 0.
  const Primate = kind(Mammal, {
    name: 'Primate',
    eyesForward: v(1, 'primates have front-facing eyes (stereoscopic vision)'),
    hearing: hear(28, 34500, 8000, 0, 'Old World monkey: Japanese macaque 28 Hz-34.5 kHz at 60 dB, the widest of 19 primates (Heffner 2004). the two sources disagree on the upper limit and the measured Heffner figure is the one used: NC3Rs puts rhesus and long-tailed macaques nearer 42 kHz. Heffner 2004 also never established a LOWER limit for the baboon, testing not having gone far enough. Best frequency INFERRED, not measured: an octave above the human 4 kHz, from Old World monkeys hearing about an octave higher than humans. Threshold at best: NOT FOUND, left at 0'),
  });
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
  // EVERY kind table joins the tree, not only HKINDS (24 Dec 2026; the owner: "everything in homisim world need to follow the inheritance
  // design"). Before this, 7 of 19 kinds were in it: the six in HKINDS plus Hominin. The three extra hunters, six extra herbivores and three
  // primates were outside it altogether, so their body laws came from nowhere and nothing could check them.
  // AND A KIND MAY NOW NAME ITS FAMILY. It used to inherit from `species[K.sp]`, which is the CLASS - how the engine routes the animal in code -
  // so a monkey filed as sp 1 was handed the Herbivore branch and its `eyesForward: 0`, eyes on the sides of the head. `Primate` was defined,
  // exported, and used by nothing but the hominin. `family` separates the two meanings: what an animal IS, from how the engine treats it.
  const FAMILIES = { Animal, Mammal, Primate, Hominin, Herbivore, Carnivore, Fish };
  for (const T of [typeof HKINDS !== 'undefined' ? HKINDS : null, typeof EXTRA_HUNTERS !== 'undefined' ? EXTRA_HUNTERS : null, typeof EXTRA_HERBIVORES !== 'undefined' ? EXTRA_HERBIVORES : null, typeof EXTRA_PRIMATES !== 'undefined' ? EXTRA_PRIMATES : null])
    if (T) for (const K of Object.values(T)) {
      if (!K || !K.n) continue;
      if (K.family && !FAMILIES[K.family]) throw new Error('kind ' + K.n + ' names family "' + K.family + '", which is not a family: ' + Object.keys(FAMILIES).join(', '));
      kinds[K.n] = kind(FAMILIES[K.family] || species[K.sp] || Animal, own(K));
    }
  if (typeof HOMININ !== 'undefined') kinds.Hominin = kind(Hominin, own(HOMININ));
  // Illnesses of the time (entry 303, illness.js), each behind its own switch
  const illness = {
    // Malaria has a cause, and the cause is a mosquito (the owner, 22 Dec 2026: "so they just getting malaria in thin air? there should
    // always be reason"). Before this, a bare daily chance read warmth and wet soil, so a hominin alone in a dry valley with no standing
    // water and nobody infected still came down with malaria. The chain now is: water stands -> larvae grow in it -> biting females emerge
    // -> one bites somebody who already carries the parasite -> it ripens inside her over a measured number of warm days -> she bites
    // somebody else. No water, no mosquitoes. Nobody infected, nothing to catch.
    mosqLarvalDaysAt28: v(9.5, 'days from egg to biting adult at 28 C, the optimum for larval growth: Craig et al. development model d(T) = 1/(0.00554T - 0.06737), which gives about 10 days at 28 C; water in a breeding pool runs 4-6 C warmer than the air above it (Kenya field study, PMC2912924)', 7, 14),
    mosqLarvalMinT: v(16, 'C: below this, larvae do not develop (the same lower threshold used for the parasite; An. gambiae larval growth ceases well below the 28 C optimum)', 14, 18),
    mosqWaterWarmerC: v(5, 'C that standing water runs above the air above it, which speeds larval growth more than air temperature suggests (4-6 C measured in Kenyan breeding habitats, PMC2912924)', 4, 6),
    mosqPerWaterSquare: v(40, 'assumption: biting females a night raised by one square (6.25 ha) of standing water at the growth optimum. No density per area of water was found; the figure is set so that a camp beside water meets a biting rate of the order measured in African villages (tens of bites a person a night) and is checked against the entomological inoculation rates below, not fitted to them', 5, 200),
    mosqDailySurvival: v(0.85, 'assumption: share of adult biting females that survive a day. No field value was found in the sources searched; classical transmission models use 0.8-0.9, and the parasite can only be passed on by a mosquito that survives its whole ripening period', 0.7, 0.93),
    mosqFlightSquares: v(2.4, 'squares (250 m each) that emerging females spread from their water: mean dispersal 654 m for An. arabiensis and 510 m for An. funestus by mark-release-recapture in Tanzania (PMC10516982), most within 0.5-1 km', 1, 6),
    mosqBitesPerNight: v(3, 'assumption: bites one person takes in a night from a square holding the reference mosquito density. Entomological inoculation rates across Africa run from 62 infective bites a person a year (Ghana) to 1,077 (Cameroon), which this and the infectious share together have to reproduce', 0.5, 20),
    parasiteDegreeDays: v(111, 'degree-days above the lower threshold that the parasite needs inside the mosquito before it can be passed on (the classical degree-day model for P. falciparum: D = 111, Tmin = 16 C). At 24.5 C that is about 13 days, and a mosquito that dies first passes on nothing', 100, 120),
    parasiteMinT: v(16, 'C: the lower temperature threshold for parasite development inside the mosquito (the classical degree-day model)', 14, 18),
    mosqPickUp: v(0.3, 'assumption: chance a mosquito biting an infected ape picks the parasite up. Gametocyte carriage varies widely and no ape figure was found', 0.1, 0.6),
    apeStartInfected: v(0.4, 'share of the founding band already carrying the parasite, standing for the ape childhood we do not simulate: wild chimpanzees run 30-50% infected on faecal surveys (PMC9515101), and infection is asymptomatic or at least non-lethal in them', 0.3, 0.5),
    malariaDaily: v(0.03, 'SUPERSEDED by the mosquito chain above; kept only so the old number is not lost from the record', 0.01, 0.08),
    malariaDays: v(30, 'assumption: a bout lasts about a month (chronic, low-grade in apes)', 10, 90),
    malariaOptT: v(24.5, 'C: infection probability in wild chimpanzees peaks near 24.5 C (Nature Comms Biol 2022, s42003-022-03962-0)', 23, 26),
    malariaWidthT: v(5, 'assumption: C either side of the optimum where transmission falls to about a third', 3, 8),
    malariaImmuneBouts: v(3, 'assumption: after a few bouts adults are largely protected (Taï: detection falls with age, adults immune)', 1, 6),
    malariaCost: v(0.08, 'assumption: a fever adds about 8% to the day\'s energy use (human fever: about 10-13% a degree C; ape malaria is mild)', 0.02, 0.2),
    wormHalfDays: v(180, 'assumption: half the worm load is lost in about 6 months without new infection (nodular worms live months to years)', 60, 400),
    wormUptakePerHour: v(0.004, 'assumption: load picked up an hour of eating where dung lies, in wet weather', 0.001, 0.02),
    wormCost: v(0.05, 'assumption: a full worm load costs about 5% of the day\'s energy (hosts reallocate energy to fight helminths: baboons, PMC7540947)', 0.01, 0.15),
    // A snakebite has a cause too, and the cause is a snake lying where somebody puts a foot. Before this, a flat yearly rate struck people
    // on grass with no snake anywhere in the world.
    snakePerHa: v(0.075, 'adult puff adders a hectare, from 75 g a hectare of Bitis arietans biomass across three habitats at Lamto savanna, Cote d\'Ivoire (core.ac.uk/download/199281411), at about 1 kg an adult. One 250 m square is 6.25 ha, so about one snake every other square', 0.02, 0.2),
    snakeNightShare: v(0.75, 'share of a puff adder\'s ambushes that happen at night: 18 of 24 recorded on video in the field', 0.6, 0.9),
    snakeAmbushDays: v(10, 'days a puff adder lies in one ambush before moving: field work reports waiting for extended periods, sometimes days or weeks', 3, 30),
    // What used to stand here was snakeTreadChance: a flat 0.02 chance, every 15-minute step, that a person sharing a square with an adder
    // came within its reach. That square is 62,500 m2 and the step repeats 96 times a day, so it gave 142 bites a person a year against a
    // real 0.0044 - 32,000 times too high - and it was never checked, though its own note claimed it had been. The chance of coming close is
    // no longer assumed: it is swept corridor over the area of the square, from subst.adder.strikeReachM and phys.squareM, and it is zero for
    // somebody who does not cross any ground. Only the share below is unknown.
    snakeStrikeShare: v(0.0033, 'share of close passes - a foot brought within an adder\'s strike reach - that end in a bite. Most passes end in nothing: videography of wild ambushers shows most prey entering strike range are never struck (Glaudas & Alexander; reviewed in Clark 2016), a puff adder trodden on will often remain motionless rather than strike (British Herpetological Society Bulletin 26, 1988, on why so many bites follow inadvertent treading), and snakes offered an escape take it (model-hand trials). No measured share exists for a large non-prey animal, so this is FITTED to the one real rate in the chain, 0.0044 bites a person a year (biteRatePerYear, Samburu), the geometry giving 1.33 close passes a person a year in this world: the owner\'s rule is that an unknown may be tuned to a real-record target written down first, and every fit is reported (docs/ASSUMPTIONS.md, "Numbers anchored or fitted to a real-record target"). It is an UPPER bound on the adder\'s own share, because the Samburu rate counts bites by every snake and this world has only adders. The range is ten-fold either way; the evidence caps it well below a half', 0.0003, 0.03),
    biteRatePerYear: v(0.0044, 'snakebites a person a year on the ground, from Samburu nomads, Kenya, 2.2% bitten in 5 years (research.rug.nl, snakebite prevalence). This is the real-record target that snakeStrikeShare is fitted to, so the model\'s bite rate agrees with it BY CONSTRUCTION and is no longer an independent check: what still checks the mechanism is the share of bites falling at night (snakeNightShare) and the share that kill (biteDeath) against the clinical record', 0.002, 0.02),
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
    rescueGroup: v(0.35, 'assumption: how close a grown hominin feels to a member of its community who is neither kin nor mate, for the pull to go to its cry (0.35 is the weight already used for others\' young; Tai rescuers were mothers and adult males of the community, Boesch 1991); no measured figure', 0.1, 0.6),
    kinDistressFloor: v(0.5, 'assumption: how bad hunger, thirst or pain must be (0-1) before a call carries distress a hearer can feel', 0.3, 0.8),
    wellSlumpDays: v(3, 'assumption: days for a scoop hole dug in a dry sand bed to slump back in (no figure found; chimpanzees and elephants reuse wells for days)', 1, 10),
    shellKeepDays: v(2, 'assumption: days a struck, cracked nut stays cracked where it lies before it is eaten, taken or rots', 0.5, 7),
    loosenKeepDays: v(2, 'assumption: days loosened soil at a dig stays loose before rain and drying pack it again', 0.5, 7),
    outbreakDieInfant: v(0.28, 'chance that a sick one under 5 dies. Ngogo 2017 outbreak, 25 of 205 chimpanzees dead: its own regression (Negrey et al. 2019, table S2) gives 25%, 1.6%, 6.3% and 20.5% of infants, juveniles, adults and those of 30 and over dying; turned into deaths per sick one (about 64% sick, an assumption) and scaled to the yearly level of Kanyawara, 11.6 per 1,000 (Emery Thompson et al. 2018)', 0.1, 0.63),
    outbreakDieJuvenile: v(0.018, 'the same for 5-15 years: at Kanyawara none of nine deaths at this age was respiratory, and over 14 lethal epidemics 6 of 72 dead were juveniles', 0.002, 0.15),
    outbreakDieAdult: v(0.07, 'the same for 15-30 years', 0.025, 0.18),
    outbreakDieOld: v(0.23, 'the same for 30 years and over', 0.08, 0.56),
    cancerYearlyAt40: v(0.004, 'assumption: chance a year that a cancer starts in a 40-year-old; no incidence figure for wild apes or foragers exists. Set so that cancer is virtually absent before 40, as among wild Ache (cancer is virtually unknown in non-elderly subjects; only older individuals die of it: PubMed 24228924), and kills a few percent of the few who grow old', 0.001, 0.02),
    cancerAgePower: v(5, 'cancer incidence rises steeply with age, roughly as the fifth power (the Armitage-Doll multistage model, a textbook result; cited from knowledge, not from a page read here)', 3, 6),
    cancerMonths: v(6, 'assumption: months from a cancer starting to death, with wasting throughout (no figure for untreated wild animals)', 2, 18),
    cancerWasting: v(0.25, 'assumption: share added to the day\'s energy use at the end of that course (wasting)', 0.1, 0.5),
    // A gut upset (entry 526). It took half a litre a day from every body, large or small, so a child of 12 kg lost two and a half times the share of its water a grown one did; and any dung in a square of
    // 62,500 m2 made every meal there a meal on fouled ground (91 in 100), so each ape had one six times a year.
    upsetL70: v(0.5, 'assumption: litres of water a day that a gut upset takes, beyond the usual, from a body of 70 kg. A smaller body loses by its weight to the power 0.75 (metabolicExp), as all its other water and its dung go (mountain gorillas: infants 435 g a day, juveniles 1,346, silverbacks 3,609; Sinayitutse et al. 2021, abstract): 0.13 L for a child of 12 kg, 11 mL a kg. A mild upset: children lose from about 5 mL a kg a day, near normal, to over 200 (CDC, MMWR 2003, known from an excerpt; the page refused the tool)', 0.25, 1.5),
    upsetDays: v(3, 'assumption: days a gut upset lasts (entry 266)', 1, 7),
    upsetPerMeal: v(0.00007, 'assumption, set to the field record together with eatInfectPerHour (soiled hands), about half each: the chance that a quarter of an hour of eating on ground with much dung brings a gut upset. Wild chimpanzees at Gombe: each sign of illness was seen in fewer than 10 in 100 of those observed in a month (Lonsdorf et al. 2016, abstract read; for watery dung 0 to 5.8 in 100 by a reading aid, not checked word for word); they are not seen every day, so the truth may be twice that, or about 0.7 a year for each ape. It was 0.002, without a source: 6 a year', 0.00001, 0.0006),
    upsetFullG: v(200, 'assumption: grams of dung in the 250 m square at which that chance is full (entry 266)', 50, 2000),
    heatPullStart: v(0.3, 'assumption: felt heat (0-1) above which the inborn pull to cool shade begins; moving to a comfortable temperature is an innate behaviour in warm-blooded animals (PMC5503995), and the heat-sensing cells are responsive from birth (PMC1280572), but no threshold figure exists', 0.15, 0.5),
    heatPullStrength: v(3, 'assumption: how strongly that pull weighs against hunger, thirst and fear (the old, unregistered value); tested at both ends', 1, 6),
    // What a hand and an arm can do (entry 333). Force comes from muscle, which the body model already tracks: a muscle's pull goes with
    // its cross-section, so with its mass to the power two-thirds. The anchor is a grown human hand, and ape muscle is stronger for its
    // size - chimpanzee muscle fibres give about 1.35 times the force of human ones, measured directly (UMass Amherst; the older claims of
    // a five-fold difference are discarded).
    flowsBelowViscosity: v(1000000, 'mPa.s below which a substance flows and will not hold a shape. Set at a million (1,000 Pa.s): far above anything that is plainly a liquid - water 0.9, blood 4, honey 14,095 (Anton Paar) - and far below the 1e12 that solids carry as a sentinel meaning "does not flow at all". Nothing in this world sits between the two, so where in that gap the line falls changes nothing today; it is written here so that honey, which does flow, is not mistaken for a solid', 10000, 1e9),
    wetGrainHoldN: v(3, 'assumption: newtons of cohesion a cupped handful of soaked grains gains from the water between them - the reason wet sand can be carried and dry sand cannot. No measured figure found; the range covers from barely holding to a firm clod', 0.5, 10),
    grainsHoldFromWet: v(0.25, 'assumption: how wet the ground must be, as a share of its store, before loose grains hold together in the hand at all', 0.1, 0.5),
    gripNPerMuscle23: v(52, 'assumption, anchored: newtons of one-handed grip per (kg of muscle)^(2/3). A muscle\'s pull goes with its cross-section, so with mass^(2/3); the constant is set so that a 70 kg adult carrying about 30% muscle (21 kg) comes out near 400 N, which is a grown man\'s grip. Whole-body muscle is a crude stand-in for the forearm that actually does the gripping, which is why this is an assumption with a wide range and not a measurement', 30, 80),
    apeMuscleFactor: v(1.35, 'chimpanzee muscle fibres produce about 1.35x the force and power of human fibres, measured at the fibre (UMass Amherst); early hominins sit at the ape end', 1.1, 1.6),
    oneArmLiftShare: v(0.35, 'assumption: share of its own body weight a primate can lift and carry in one hand, well below what it can hang from with both arms', 0.15, 0.6),
    // Containment (entry 333; the owner, 22 Dec 2026: "in future they made an enclosure to put water in, it should contain, like physics
    // of containment"). A hollow thing holds what is poured into it because of its SHAPE, and keeps it because of what its walls are made
    // of. Neither is a list: a form states the volume of its hollow, and the wall's own substance says whether the liquid seeps out. So
    // the day anything hollow comes to exist in this world - a gourd, a shell, a lined pit - it carries water with no further code.
    reposeDampAt: v(0.3, 'assumption: how wet the ground must be, as a share of its store, for grains to be at their steepest. Below this they are dry and slide at their own angle; above it they go on getting wetter until they are soaked and slump. The two ends are measured and the turn between them is not', 0.15, 0.5),
    wallSeepsAboveAbsorb: v(0.2, 'assumption: a wall whose substance soaks up more than this share of its own weight in water lets the liquid seep out through it rather than holding it. Stone (0) and a shell hold; wood (0.05) holds for a while; leaves (0.6) soak instead of containing', 0.05, 0.5),
    openVesselLossPerStep: v(0.02, 'assumption: share of an open vessel\'s liquid lost in a 15-minute step to spilling and slopping as it is carried, before any seeping through the wall', 0, 0.2),
    // What CLINGS (entry 333; the owner, 22 Dec 2026: "how about honey or stickyness to fingers"). A third way to carry something, needing
    // no hollow and no heap: it sticks to whatever touched it. Pull a surface out of a liquid and a film comes away on it, and the film is
    // thicker the more viscous the liquid - which is why honey comes away on a finger and water does not. The film grows as the two-thirds
    // power of viscosity (the Landau-Levich relation for a surface drawn out of a liquid, with the speed and the surface tension folded into
    // the anchor below). Anchored at one end only: honey leaves a film about a millimetre thick, which anybody can see. At the other end the
    // law was NOT fitted, and it gives water 1.6 micrometres - which is what a water film on skin really is. That agreement is the check.
    clingFilmMmAtHoney: v(1, 'millimetres of film left on a surface drawn out of honey. An assumption, anchored on something observable: honey visibly coats a finger about a millimetre deep. Honey itself is 7,400-14,100 mPa.s at 20 C (Anton Paar 14,095; a Peruvian study of industrialised honey 7,430; Yanniotis et al. 2006 range 421-23,405 across samples), so the anchor carries that spread', 0.3, 3),
    clingHoneyViscosity: v(14095, 'mPa.s: the viscosity the film above was measured against (Anton Paar, blended flower honey at 20 C). NCERT Class 11 Physics, table 9.2, uses honey as its own standing example of a viscous fluid', 7400, 23405),
    clingViscosityPower: v(0.667, 'the film drawn out of a liquid goes as the two-thirds power of the capillary number, and so as viscosity to the two-thirds at a fixed speed and surface tension (Landau-Levich). Not an assumption: a relation', 0.6, 0.7),
    handAreaM2: v(0.009, 'square metres of palm an adult hand offers, about 100 square centimetres, scaled by body size. This is the rim of the heap a flat hand can hold', 0.005, 0.015),
    handGapMm: v(2, 'assumption: millimetres of gap between closed fingers. Anything finer than this runs out of a cupped hand, which is why water and dry sand cannot be CONTAINED in one - though a heap still stands on the flat of it', 0.5, 5),
    armReachM: v(0.55, 'assumption: metres from shoulder to fingertip for a grown hominin of about 40 kg, scaled by body size. A bare hand reaches, but it also TOUCHES: the thing taken is against the skin, which is why a long means is different in kind and not only in degree', 0.4, 0.75),
    handVolumeL: v(0.08, 'litres a cupped grown hand holds (about 50-100 mL), scaled by body size', 0.04, 0.12),
    fallPerNight: v(0.0003, 'assumption: chance a night of a fall from the sleeping tree: about one in 9 years (Taï: 12 falls observed in 17 years in one community, an undercount; Kibale: 10% of found corpses died of falls: PMC10550937)', 0.0001, 0.002),
  };
  // ATTRACTION (--mate-choice, 25 Dec 2026, the owner: "dont they feel attraction or somethin"). Before this a mate was
  // chosen by bond alone (sim.js mateWeight), so a female went to whoever she had spent most time beside - which in a band
  // that grew up together is her own family. The rule actively steered her toward kin.
  //
  // THE EVIDENCE, and it gives the mechanism as well as the direction. Pusey 1980 (Anim Behav 28:543-552) found sexual
  // activity very infrequent between maternal siblings and between mothers and sons at Gombe, and females transferring
  // between communities because they were attracted to UNFAMILIAR males. Her conclusion is the mechanism we want: inbreeding
  // is avoided "as a consequence of reduced sexual attraction between individuals who were familiar with each other in
  // immaturity". No creature need understand kinship - growing up together is enough, which is why this is a law about
  // familiarity and not a taboo about relatives.
  const attract = {
    famAversion: v(
      0.7,
      'how much of a bond is cancelled as attraction when two grew up together through the whole of immaturity (Pusey 1980, Anim Behav 28:543-552: sexual activity between maternal siblings and between mother and son is "very infrequent", not absent, so the aversion is strong but not total). CONTESTED in strength, not in direction: Pusey reports frequencies, not a preference coefficient, and no study gives a number for how much attraction is lost, so the range spans from a mild discount to near-total avoidance and a run decides',
      0.3,
      1
    ),
    famYears: v(
      5,
      'years of growing up side by side that count as full familiarity. Pusey 1980 says "familiar with each other in immaturity" without a threshold; chimpanzee weaning is about 5 years (Gombe) and a sibling born after that shares little immaturity with an older one, so 5 years is the natural unit. An assumption in the exact figure: tested 2 to 10',
      2,
      10
    ),
    oldFemaleBonus: v(
      0.25,
      'how much more a male is drawn to an older female, as a share of a full bond, at the top of her fertile years against the bottom. Muller, Thompson & Wrangham 2006 (Curr Biol 16:2234-2238) found male chimpanzees prefer OLD females, the opposite of the human pattern, with male-male aggression in parties with oestrous females rising significantly with female age. CONTESTED in size: the study shows direction and a strong effect on competition, not a weight, so the range allows none to a large pull and a run decides',
      0,
      0.5
    )
  };
  // NESTING AT DUSK (--dusk-nest, 26 Dec 2026, the owner: "when its starts to get dark, animals goes in their hiding, not
  // eating, cuz then eating<survival"). Before this the only pull up a tree was TIREDNESS (sim.js, a.sl > 0.45): an ape kept
  // feeding after dark, the hunger reflex outranked the pull, and once worn out it fell asleep where it stood, tree or not.
  // Measured 26 Dec (BACKLOG 397): with 99% of the valley climbable they still slept on the ground three nights in four.
  // Wild chimpanzees answer to the light, not to tiredness: at Fongoli, Senegal, nest building starts on average 27 min
  // after sunset (range 53 min before to 195 min after); Goodall (1962) at Gombe found it usually starts just before
  // sunset; building takes 5-10 minutes; and savanna chimpanzees nest up trees every night as an anti-predator adaptation
  // (Pruetz et al. 2008, Am J Primatol 70:393-401).
  // DAYLIGHT (--daylight, 26 Dec 2026; the owner asked how they know it is dark, light or sunset). Light on the ground, in lux, from the
  // sun's height (latitude, season, hour), the moon (phase and height) and cloud. A law of the world, read by the dusk urge always and,
  // with --daylight, by the eyes and by the brain's sense of darkness in place of a night switch that flipped at 18:00.
  const light = {
    solarLux: v(
      133800,
      'the luminous solar constant: sunlight above the air, at the mean Earth-Sun distance (133.8 klux, yearly average: Darula, Kittler & Gueymard 2005, Sol Energy 79:559-565; Kittler & Darula). The range is the +-3% the Earth-Sun distance gives through the year',
      129800,
      137800
    ),
    clearTau: v(
      0.4,
      'ASSUMPTION (docs/ASSUMPTIONS.md, daylight): how much of the sunlight a clear tropical sky takes per air mass on the way down (direct beam = solarLux x sin(height) x exp(-clearTau x airmass), airmass by Kasten & Young 1989, Appl Opt 28:4735). Not looked up as a luminous value for East Africa; run at both ends',
      0.2,
      0.6
    ),
    sunsetLux: v(
      500,
      'light on the ground at sunset, from the open sky alone: 410-585 lux (Glossary of Meteorology, American Meteorological Society, 2nd ed. 2000, civil twilight). Above the horizon the sky keeps at least this, and the direct beam is added to it',
      410,
      585
    ),
    civilLux: v(
      2.7,
      'light with the sun 6 degrees below the horizon, the end of civil twilight: 2-3.5 lux (Glossary of Meteorology, American Meteorological Society, 2nd ed. 2000)',
      2,
      3.5
    ),
    nauticalLux: v(
      0.008,
      'light with the sun 12 degrees below, the end of nautical twilight: about 0.008 lux (Glossary of Meteorology, American Meteorological Society, 2nd ed. 2000). The range is the +-25% that "about" allows, an ASSUMPTION',
      0.006,
      0.01
    ),
    nightLux: v(
      0.0006,
      'light with the sun 18 degrees below or more - starlight and airglow, no moon: about 6 x 10^-4 lux (Glossary of Meteorology, American Meteorological Society, 2nd ed. 2000, astronomical twilight). The range is the +-33% that "about" allows, an ASSUMPTION',
      0.0004,
      0.0008
    ),
    fullMoonLux: v(
      0.25,
      'ASSUMPTION (docs/ASSUMPTIONS.md, daylight): light from a full moon high in a clear sky, the commonly given 0.1-0.3 lux. Its fall with phase is measured: the moon dims by 0.026 x a + 4e-9 x a^4 magnitudes at phase angle a degrees (Krisciunas & Schaefer 1991, PASP 103:1033), so a quarter moon gives about a tenth of a full one',
      0.1,
      0.32
    ),
    overcastK: v(
      0.25,
      'the share of light that gets through where it is raining (an overcast sky): 1 - 0.75 x (8/8)^3.4 = 0.25 for a fully overcast sky (Kasten & Czeplak 1980, Sol Energy 24:177-189, global radiation; the same share is assumed for light). The low end is an ASSUMPTION for thick storm cloud',
      0.1,
      0.4
    ),
    seeFullLux: v(
      10,
      'ASSUMPTION (docs/ASSUMPTIONS.md, daylight): light above which eyes work fully (cone vision); below seeDimLux only night vision is left (rods). Between them sight fades in log-light. The human mesopic range is about 0.005-5 cd/m2 (CIE 191:2010); converting luminance to light on the ground needs the ground\'s brightness, so these two are not measured',
      3,
      30
    ),
    seeDimLux: v(
      0.01,
      'ASSUMPTION (docs/ASSUMPTIONS.md, daylight): light below which only night vision is left (see seeFullLux)',
      0.003,
      0.03
    ),
    // --dark-sight (entry 456): how far off a thing can be made out grows with its size and with the light (one law for every eye)
    starReach: v(
      80,
      'metres of range per metre of size, for a human eye by starlight (nightLux): a tank (2.5 m) at about 200 m (Das & Singh 2007, Defence Science Journal 57:323-331, conclusion b; a photon-noise MODEL, not a field test). The range, 40-120, is an ASSUMPTION',
      40,
      120
    ),
    moonReach: v(
      500,
      'the same under a full moon (fullMoonLux): Das & Singh 2007 (as above) say a tank at about 1500 m with 50% probability in its text (600 per metre) but surely only up to about 500 m (200), so the two ends are its own. Between starlight and full moon, and on toward day, the range grows as a straight line in log-log: an ASSUMPTION',
      200,
      600
    ),
    nightEyeGain: v(
      5.5,
      'ASSUMPTION (no dated source read): how many times less light a cat needs than a person: 0.74 log units (secondary report of a cat-human comparison), about a sixth in popular sources. Given to every four-footed kind here, hunter or prey; hominins and monkeys, which have no mirror behind the eye, get 1. Giving hyenas and grazers the cat figure is a further assumption',
      3,
      8
    ),
    sizePerKg: v(
      0.2,
      'ASSUMPTION, one body shape for all: metres across per cube root of kg, the size the eye has to go on: a 45 kg leopard 0.71 m (about 0.6-0.7 m at the shoulder)',
      0.16,
      0.25
    ),
    landmarkM: v(5, 'ASSUMPTION: the size of what is seen of the land (a tree crown, a bank, a sheet of water), the low end of the valley trees', 3, 15)
  };
  // --hunger-law (27 Dec 2026; the owner: "if food is there, i keep on stuffing"): how a hominin FEELS hunger from two signals, the
  // body's store running down and the stomach stretching. The old rule multiplied them, (1 - store) x (1 - fill), which was written for
  // hunters that gorge on a kill (A30) and was inherited by the hominin stomach: a half-full stomach halved hunger at any store, so an ape
  // with a week of energy left and some fruit inside barely felt hungry, never reached the hunger-first boost, and starved among fruit
  // (probes, 27 Dec 2026: felt hunger 0.28 at store 44%, stomach half full). Measured instead: stretch only cuts eating once the stomach is
  // well filled, and going short of food dulls the stretch signal itself.
  // What a brain makes of its own doings (entry 492, --expect). No measured figure for wild apes: all three are assumptions with a range.
  const hunt = {
    // What of a body goes down a hunter's throat (entry 528, --whole-kill). Field studies of what hunters need a day count everything eaten, not the lean flesh alone.
    eatShare: v(0.8, 'share of the live weight of prey up to 50 kg that the big African hunters eat: 80% (Viljoen 1993, as used by Rodriguez et al. 2023, Scientific Reports, open access). By parts an impala is about 48% flesh, 5% organs, 5% skin, 10% bones in the trunk and limbs, 6.5% head, 3% feet and 19% full gut (Needham et al. 2022, table 4)', 0.65, 0.87),
    eatShareFall: v(0.069, 'how much of that share is lost for each natural logarithm of weight above 40 kg: the same source gives 75% at 50-150 kg, 70% at 151-250, 65% at 251-500, 60% at 500-1,000 and 55% above; a straight line through the steps is never more than 2 points off', 0.04, 0.1),
    boneShare: v(0.8, 'ASSUMPTION from the parts: a bone-cracking hunter (hyenas) leaves what is in the gut (an eighth to a fifth of the body), hair, horns and hooves, whatever the size of the prey; spotted hyenas eat skin and bone, 2 kg a night each when the flesh is gone (Namib study, 1988, abstract)', 0.7, 0.87),
    winStalk: v(0.38, 'share of its old chance that a hunter which stalks keeps against prey (not hominins), set so that leopards win about 8-28% of their tries: Kalahari leopards won 8% (males) and 28% (mothers) of chases, and killed 12% and 23% of prey contacted (Bothma & le Riche 1984); the old rule gave 45%. Extinct cats follow the leopard: an assumption', 0.18, 0.62),
    winPack: v(0.4, 'the same for hyenas: 15% alone, 23% in pairs, 31% in threes and more on wildebeest calves (review: Hayward 2006), and 4.9% of 143 chases of all kinds at Kruger (Henschel thesis); the old rule gave 61%', 0.08, 0.5),
    reserveFrom: v(85, 'assumption: the store (0-100) above which the body begins to say enough; 100 to 85 is about five days of need, about what the flesh of one antelope lasts a leopard. Direction: body fat damps appetite in mammals through leptin (reviews, search excerpts; none on hunters). Checked against leopards: 47,470 kJ spent between kills at 20,029 kJ a day, about 2.4 days (Wilmers et al. 2017, read)', 70, 95),
    chaseKm: v(0.3, 'assumption: km run at a strike, there and back; half of hyena chases at Kruger ended within 100 m and 9% passed 1 km (Henschel thesis); leopards rush far less', 0.05, 1),
    fleshMJ: v(4.8, 'MJ in a kg of raw game flesh (1,140 kcal, as for hominins: entry A37)', 4, 6)
  };
  // Choosing what to eat (entry 509, --food-choice): a tongue it was born with, and what each food has done for it
  const liking = {
    learn: v(0.15, 'ASSUMPTION: how far one quarter hour of eating a food moves what the ape expects of it. Rats came to prefer a flavour that fed them by the second test (search excerpt), so it is quick; no figure for apes', 0.05, 0.4),
    taste: v(0.3, 'ASSUMPTION: how much taste weighs against food value (1 = the pace of ripe fruit). Sugar predicts what monkeys choose in some studies, energy in others (search excerpts)', 0, 1),
    digKcalPerKgHour: v(4.54, 'kcal an hour a kg of body, over resting, while digging roots up with a stick: adults of three peoples (Hadza, Tsimane, Bwindi), Kraft et al. 2021 Table S6 as given by Mateos et al. 2022 (read), who measured 4.01 (3.55-4.35 by age) in 40 youngsters of 8 to 14, about 5.7 times resting. That hands cost an ape the same: ASSUMPTION', 3.55, 6),
    mouthDryGramsMin: v(4.5, 'grams of dry matter an ape chews through in a minute: 12.2 kcal a minute of ripe fruit at Kibale (Uwimbabazi et al.) over 0.5 kcal a gram, of which a little under a fifth is dry. ASSUMPTION that roots go down at the same pace by dry weight', 2.5, 8),
    proteinShare: v(0.15, 'the share of the day\'s energy that came as protein in wild chimpanzee mothers, held steady (355 kcal; 327 to 395 between days of different foods) while the rest moved from 1,795 to 2,384: Uwimbabazi et al. 2021 (read). It is what the body aims at', 0.1, 0.2),
    feedMinutes: v(304, 'minutes a day wild chimpanzees feed, over which the day\'s protein is found (Uwimbabazi et al., Kibale)', 240, 420),
    proteinPull: v(1, 'ASSUMPTION: a body with no protein at all values a quarter hour that gives a full share of protein as much as one that gives ripe fruit\'s energy. That a body short of protein turns to protein-rich food is shown in rats and mice (search excerpts); how strongly, in apes, is not', 0.3, 2),
    tongueSpread: v(0.6, 'ASSUMPTION: how far apes differ from birth in how strongly they taste sweet and bitter (1 +/- this). That they differ in bitter, by an inherited gene (TAS2R38), is measured in chimpanzees (Wooding et al. 2006, abstract); the size is not', 0.2, 0.8)
  };
  // A grass fire is a line, not a carpet (entry 507, --fire-line): the flames pass any one spot once, quickly, at less than a walk
  const fireLine = {
    speedMs: v(0.13, 'm/s, how fast the line of flame moves: 0.14 mid-season, 0.12 late (nine plots, Lamto savanna, Ivory Coast: N\'Dri et al. 2018, search excerpt)', 0.05, 0.3),
    flameM: v(1.5, 'm, how high the flames stand: 0.7-1.4 m measured in one grassland (Seger et al., search excerpt). ASSUMPTION: that tall savanna grass gives a little more; nothing here reaches a sleeping nest', 0.7, 3),
    stepMs: v(1, 'm/s, a walk: whatever walks faster than the line can step out of its way (wild chimpanzees watch it come and move off, without fear: Pruetz & LaDuke 2010, search excerpt)', 0.6, 1.4),
    burnHp: v(60, 'ASSUMPTION: health lost by a body the flames run over, at full fire (100 = all of it). No figure found for apes or other animals', 30, 100)
  };
  // The body of a young one (entry 504, --young-body): why it cannot live without milk. Nothing says 'needs milk': its mouth, teeth and legs are what they are.
  const young = {
    mouthPower: v(0.71, 'how fast a mouth of any size takes in food: weight to this power (39 observations on mammalian plant-eaters; bite size 0.72, chewing 0.70: Shipley et al. 1994, abstract). Young chimpanzees ate ripe fruit clearly more slowly than adults until about 5 (Bray et al. 2017, search excerpt)', 0.6, 0.8),
    mouthKg: v(37, 'assumption: weight of the grown chimpanzees whose feeding rates we use (Kibale), kg', 30, 43),
    firstFood: v(0.42, 'years at which it can first take solid food: about 5 months (Badescu et al. 2022, read; 4 months at Mahale, 6 at Tai and Kanyawara)', 0.33, 0.5),
    grinders: v(3.3, 'years at which it chews as well as its size allows: the first grown-up grinding tooth is through by 3.3 at Kanyawara (Smith et al. 2013, search excerpt). ASSUMPTION: that chewing improves evenly from its first food until then, as the milk teeth come and the skill with them', 1.2, 5),
    firstSteps: v(0.4, 'years at which it first moves by itself: 4-5 months in African apes (Saers 2023, read); never leaves its mother until 3-5 months (Gombe, Tai)', 0.25, 0.5),
    ownLegs: v(5, 'years at which it travels wholly by itself (Sarringhaus et al. 2014, abstract); it begins at about 3 (Gombe). ASSUMPTION: an even rise in between, for walking and for climbing alone', 4, 6),
    paceBySize: v(1 / 6, 'how a small body walks: pace goes as weight to this power. Bodies of one shape move alike at the same Froude number, speed squared over (gravity x leg length) (Alexander 1989, through Lacquaniti et al. 2017, read), so pace goes with the square root of leg length, and length with the cube root of weight. ASSUMPTION: a young one has the shape of a grown one', 0.14, 0.2)
  };
  // Memory of places that fed it (entry 502, --ape-memory). The shape is published, not ours: a slow memory that draws an animal back to good ground and a quick one
  // that keeps it off ground it has just found used up (Van Moorter et al. 2009, Oikos; Bracis et al. 2015, PLoS ONE; fitted to roe deer: Ranc et al. 2022, Ecology Letters).
  const memory = {
    places: v(400, 'how many feeding places it can hold: two Tai chimpanzee females fed in 391 and 506 different trees while followed for up to 28 days (Normand, Ban & Boesch 2009, read). ASSUMPTION: that one of our places, about 750 m across, counts as one tree; a band range of 45-63 km2 holds only about 100-140 such places, so this limit is hardly ever met', 100, 1000),
    keepDays: v(1095, 'days over which a place that fed it fades from mind (to about a third): the memory window needed to watch over fruit trees as Tai chimpanzees did ran from two months to three years (Janmaat, Ban & Boesch 2013; from the press release). The long end, as for water', 60, 1095),
    againDays: v(5.37, 'days over which "there was nothing there" wears off: Tai chimpanzees came back to a tree within 5.37 days on average (Normand et al. 2009, read). ASSUMPTION: that the time to come back stands for how long the finding holds; roe deer lost theirs within hours (Ranc et al.)', 0.25, 24)
  };
  const mind = {
    expectSlow: v(200, 'assumption: how many times it does a thing before a new way of its turning out has become the usual (about two waking days of one act)', 50, 1000),
    expectQuick: v(4, 'assumption: over how many tries it feels how a thing is going just now (four 15-minute steps, an hour)', 2, 12),
    puzzleLoosens: v(3, 'assumption: how much a full puzzle loosens its choices (3 = decides four times less sharply). Direction from rats, whose choices turn variable when noradrenaline in the anterior cingulate signals that their model has failed (Tervo et al. 2014, Cell); the size is not known', 1, 10)
  };
  const strike = {
    contactShare: v(0.32, 'Of the sure leopard-chimpanzee meetings at Tai that did not kill at once, the share that left wounds: 22 meetings, 3 killed at once, 6 wounded (one died of it two months later), 13 unhurt: 6 of 19 (Boesch 1991, pp. 224-228, read). ASSUMPTION: that each meeting stands for one try; some may have been no more than a leopard seen, so the true share may be higher; other hunters taken as the leopard', 0.15, 0.7),
  };
  // --herds-spread (entry 481): how far a hoofed animal on ground too crowded to feed it walks on in a day
  const herds = { dayKm: v(3, 'impala in Kruger moved about 3 km a day, over about 1 km2 (African Zoology record, search excerpt); buffalo take the same (ASSUMPTION); that a crowded one walks on to emptier ground is an ASSUMPTION', 1, 6) };
  // --hunter-heat (entry 480): how often a female hunter is ready to mate. Leopard figures; the hyena and the extinct cats use them as a stand-in (ASSUMPTION)
  const hunterHeat = {
    heatDays: v(7, 'leopard: in oestrus about 7 days (Animal Diversity Web; SANBI: one week; Delhi zoo: 4-13 days), search excerpts', 4, 13),
    cycleDays: v(46, 'leopard: a cycle of about 46 days (Animal Diversity Web; SANBI), search excerpts', 40, 52),
    betweenLitters: v(566, 'leopard: days between litters, 25 months after a litter that lived (n 55) and 11 after one that did not (n 46), weighted 18.6 months (long wild study, Oxford record, search excerpt)', 335, 760),
    cycles: v(3, 'ASSUMPTION: cycles before she conceives (no figure found)', 1, 6),
  };
  const fright = {
    defend: v(8, 'Set against the record, not against how many live: green monkeys shown a leopard model always climbed over 2 m up a tree (Price & Fischer 2013, search excerpt); a pull of 8 beats the usual wants (1-2 each) by enough to make that near certain. ASSUMPTION: the size in this scale; extreme thirst or hunger (up to 5-6) can still weigh against it, and defence over other wants by the nearness of danger is Fanselow & Lester 1988', 4, 12),
    alarmed: v(0.25, 'ASSUMPTION: the fear (0-1) from which the pull to safety is full; below it, in step (the same mark at which --flight already began)', 0.1, 0.5),
    sight: v(1, 'ASSUMPTION: fear (0-1) at a hunter filling the view, falling in step with how strongly it is seen (nearness, cover, light). That the sight alone frightens is seen: bonnet macaques that had never met a leopard ran from a model of one (Coss & Ramakrishnan 2000, Behaviour 137:315-335, search excerpt); no size was found', 0.5, 1),
    fadeHours: v(8, 'ASSUMPTION: hours in view of a harmless kind of animal over which the inborn alarm at its face or approach falls to about a third. That it fades is seen: young vervets alarm at harmless birds and stop as they learn which are dangerous, and soon ignore a repeated false alarm (vervet reviews, PMC4541072 and others, read as search excerpts); no rate was found', 2, 48),
  };
  const birth = {
    twoEggs: v(0.0236, 'chimpanzees: twins from two eggs in 2.36% of 1,865 captive maternities, similarly high among African ones; more than twice the human average (Ely et al. 2006, search excerpt)', 0.007, 0.03),
    grownFemales: v(0.63, 'share of a community\'s grown members that are female: Kasekela, Gombe, 13-26 females to 10-13 males (PMC3826206, search excerpt), the middles of both; a hominin band taken as the same is an ASSUMPTION', 0.5, 0.72),
    eggSplits: v(0.0045, 'one egg splitting: 0.43% in chimpanzees, 0.48% in people, about the same in every population (Ely et al. 2006, search excerpt)', 0.003, 0.005),
    viableShare: v(0.877, 'share of a full pregnancy after which a young one can live: about 200 of 228 days in captive chimpanzees, 78 live births (PLoS ONE 2011, PMC3174954, read as a search excerpt)', 0.8, 0.95),
  };
  // Termite mounds (entry 514, --termite-mounds)
  const termites = {
    moundsKm2: v(46, 'large mounds a km2: 0.46 a hectare on average and up to 2 in the Kruger region (Davies et al. 2014, search excerpt); 275-825, living and dead together and mostly another genus, on black cotton soil at Mpala, Kenya (Charles et al. 2021, read). For Pliocene Hadar: ASSUMPTION', 10, 200),
    gramsPerMound: v(100, 'ASSUMPTION: grams of termites near the holes of one mound at the best time, within reach of a stalk, before they must come up again. No open figure found (the Gombe yields, O\'Malley & Power 2014, are not open)', 30, 500),
    refillHours: v(24, 'ASSUMPTION: hours for a mound to send up as many again', 6, 96),
    bestMm: v(200, 'mm of rain since the dry season at which fishing works best: success at Issa, Tanzania rose to about 200 mm and fell sharply after (Phillips et al. 2023, read in part, this from a summary)', 100, 300),
    endMm: v(400, 'mm by which the winged ones have flown and the season is over (the same paper, from a summary)', 300, 800),
    flightFromMm: v(50, 'mm from which the winged ones begin to leave (the same: most at the holes at about 50-200 mm; the authors expected flights after the first 100)', 20, 150),
    offSeason: v(0.1, 'ASSUMPTION: the share still within reach out of season. At Issa fishing fails out of season; at Fongoli, Senegal, chimpanzees fish all year (search excerpts)', 0, 0.6),
    dryDays: v(30, 'ASSUMPTION: days without rain after which the count of the rains begins again', 14, 60),
  };
  const hunger = {
    thirstCut: v(0.8, 'most of its appetite a dry body loses: rats made dry ate about 20% of usual at night, in proportion to how dry they were; reported in dogs, cows, camels and people too (dehydration anorexia, PMC3225707 and others, read as search excerpts). ASSUMPTION for an ape: the same share, rising from the point thirst is first felt to an empty body', 0.4, 0.95),
    milkHalfMin: v(47, 'minutes for half a meal of breast milk to leave a baby\'s stomach: 47 in 15 newborns given breast milk, 65 in 14 given formula (Van den Driessche et al. 1999, abstract). ASSUMPTION that an ape baby is alike', 30, 65),
    emptyBelly: v(0.58, 'how hungry an empty stomach alone makes a body that is not short of anything: hungry people rated it 58 of 100, sated ones 11 (one table, search excerpt), and ghrelin nearly doubles before each meal in well-fed people (Cummings et al. 2001, abstract). ASSUMPTION that an ape feels it as people do', 0.3, 0.7),
    fullFrom: v(
      0.36,
      'the share of the stomach that must be full before its stretch starts to damp hunger. Measured in people: a gastric balloon cut the meal eaten only from 400 mL up (p < 0.01; 0-800 mL tried), against a lean gastric capacity of about 1,100 mL (Geliebter 1988, Physiol Behav 44:665-668; Geliebter et al. 1988, Am J Clin Nutr 48:592-594): 400 / 1,100 = 0.36. A balloon is not food, and well-fed people may not want food until the stomach is nearly empty (Sepple & Read 1989, Appetite 13:183-191), so the range is wide',
      0.2,
      0.5
    ),
    deprivedDamp: v(
      0.5,
      'ASSUMPTION (docs/ASSUMPTIONS.md, hunger law): how much a run-down store weakens the stomach-stretch brake, at an empty store (0: not at all; 1: an empty store ignores a full stomach). The direction is measured: food restriction lowers the response of gastric tension receptors to stretch, and fasting strengthens ghrelin\'s damping of them (mice: Kentish et al. 2012, J Physiol 590:209-221); ghrelin rises before meals in people (Cummings et al. 2001, Diabetes 50:1714-1719). The SIZE in a primate is not measured, so both ends are to be run',
      0,
      1
    )
  };
  // --give-up (27 Dec 2026; the owner: "so give up is a option, when people give up, gets bored of doing it again and again"): leave a
  // spot that has stopped paying. The rule (marginal value theorem): a forager should leave a patch when its intake rate there falls to
  // the average rate for the habitat, travel included (Charnov 1976, Theor Popul Biol 9:129-136). Patch-leaving rules are found down to
  // parasitic wasps, which give up as time passes without finding food (Waage 1979), so it is an inborn rule, given to everyone; where
  // to go next is not given. Field tests back the direction of the rule better than its exact numbers (Nonacs 2001 review), so the
  // strengths below are assumptions, run at both ends. Probe 8 (entry 403): starving apes dug one square of roots until they died,
  // with fruit 1-8 km away.
  // --need-company, --far-call (entry 521): the wish for company, and the voice that finds it
  const company = {
    fullHours: v(
      27,
      'waking hours alone from content to as lonely as it can be. People kept alone for 10 waking hours rated their wish for company 66 of 100 (SD 25, n = 40: Tomova et al. 2020, a summary of the preprint was read; where they began was not in it). If they began at nothing, full takes 15 h; worked back from their test figure (t = 5.35) the rise was about 21 points, so 48 h; the default is the geometric middle. That an ape of 2.5 Ma is like people in this is an ASSUMPTION',
      15,
      48
    ),
    outHours: v(
      1,
      'ASSUMPTION: how long without seeing or hearing any of its kind until the wish to call is at its full. Grown males at Loango gave a loud call about every 50 minutes (1.21 an hour: Southern, Deschner & Pika 2025), so silence longer than that is out of the ordinary',
      0.25,
      4
    ),
    callPull: v(
      4,
      'ASSUMPTION: the pull to call out when it has lost touch with its kind: the strength a lost young one already has (--contact-call). Chimpanzee males call to ask who is about more in small parties and with their favourite partner away (Southern et al. 2025); baboon females bark when apart from the group (Cheney, Seyfarth & Palombit 1996)',
      2,
      6
    ),
    answerPull: v(
      4,
      'ASSUMPTION: the pull to answer one heard asking: the same strength. 267 of 352 asking calls at Loango were answered (Southern et al. 2025); how many could have answered was not given',
      2,
      6
    ),
    goPull: v(
      3,
      'ASSUMPTION: the pull toward a voice of its own kind for one that asked, or is lonely: the strength of the pull of a mother to a cry, already in the world. At Loango 238 of 352 who asked were together with another within half an hour, after 5 minutes on average (Southern et al. 2025)',
      1,
      6
    ),
    nearPull: v(
      6,
      'ASSUMPTION: the pull between a mother and a young one that still depends on her, at its full as soon as they are out of the same 250 m (--stay-close, entry 525). 3 is what the pull of a child under 5 already was at 750 m and more; at 250 m it was a third of that, and half again from 5 years on: three numbers with no source. Real ones turn back within metres: chimpanzee females of 5-8 years at Gombe spent three quarters of their time within 5 m of the mother, bonobo females half (Lee et al. 2020, through the table of Vlaeyen et al. 2026), and before adolescence chimpanzees are almost never left alone (Reddy, Sandel & Dahl 2022). So it is judged by how much of the time ours are together, never by how many live: in six days of trial (2 Jan 2027) a young one of 4-8 was out of her 250 m 78-92% of the time with the old numbers, 12% of the time at 3, 4% at 6',
      3,
      9
    ),
    voiceHours: v(2, 'ASSUMPTION: how long it keeps toward the place a voice came from, when it hears no more and finds nobody; walking 1 km takes about an hour here', 0.5, 6),
  };
  const forage = {
    habitatDays: v(
      2,
      'ASSUMPTION (docs/ASSUMPTIONS.md, give-up): over how many days an ape\'s sense of what foraging usually pays is averaged (the habitat rate of Charnov 1976, as each ape has felt it)',
      0.5,
      7
    ),
    hereSteps: v(
      4,
      'ASSUMPTION (docs/ASSUMPTIONS.md, give-up): how many 15-minute eating steps on one spot before it can judge the spot, and over how many its sense of the spot is averaged (4 = an hour)',
      2,
      12
    ),
    giveUpPull: v(
      6,
      'ASSUMPTION (docs/ASSUMPTIONS.md, give-up): how strongly a spot paying nothing against the usual pushes the ape off it - taken from eating and added to moving. Set below the full hunger pull to eat (about 14: sweetPull 8 + hunger-first 6), so a spot that still pays something is not left at once',
      2,
      12
    )
  };
  // A body in a tree (--real-trees, entry 432; docs/design/real-trees.md steps 2-4). Where an ape sits in a tree and whether a climbing
  // hunter can reach it follow from the tree (src/trees.js), the weights and the bending law, not from a flag.
  // --small-game (entry 461): the small animals hiding on the ground: kg each, how many a km2, how wide a strip a walker meets them in, and the grab
  const smallGame = {
    ratKg: v(0.06, 'ASSUMPTION: weight of a grass rat or multimammate mouse, kg (looked for and not found in an open page)', 0.03, 0.12),
    ratKm2: v(1000, 'rodents a km2: 5.5 to 20.6 a hectare near Serengeti (Tanzania J. Forestry & Nature Conservation 92(1), 2023, read as a search excerpt; the highest in maize fields)', 550, 2056),
    hareKg: v(2, 'ASSUMPTION: weight of a hare, kg: the weight the world has always given its hares (KINDS)', 1.5, 3),
    hareKm2: v(16, 'hares a km2: Cape hares 4.7 to 24.8 in South Africa, 16.5 at one Northern Cape farm (distance sampling paper of 2012 and the Endangered Wildlife Trust, read as search excerpts)', 4.7, 24.8),
    dikKg: v(5, 'ASSUMPTION: weight of a dik-dik, kg', 3, 6),
    dikKm2: v(50, 'dik-dik a km2: over 50 in some eastern African savannas (Augustine 2010 and others, read as a search excerpt), 107 to 138 at the richest sites; ASSUMPTION for the low end, as they are missing from much of Africa', 5, 110),
    stripM: v(2, 'ASSUMPTION: width of the strip in which a walker comes upon a crouching animal, m (an arm to each side). Baboons made most kills when they tripped over a crouching animal by chance (Harding 1974, Expedition 16(2))', 1, 4),
    grab: v(0.2, 'ASSUMPTION: share of grabs at a crouching animal that succeed: the world own rule for a hominin at a sleeping small animal (0.25 x 0.8). Low end: the rule for one awake; high end: 78.9% of baboon chases of hares (Hausfater 1976, Behaviour 56:44-68, read as a search excerpt)', 0.09, 0.79),
  };
  const inTree = {
    nestHeightShare: v(0.69, 'how high in its tree an ape settles, as a share of the tree height: savanna chimpanzee nests at Issa 12.15 m up in trees 17.69 m tall (Hernandez-Aguilar, Moore & Stanford 2013, Table I p. 983). Nests, chosen for sleeping; for a daytime flight it is an assumption', 0.4, 0.9),
    taperExp: v(1.5, 'how a limb thins toward its tip: diameter goes as (length from the tip)^k; k 1.5 is elastic similarity, which McMahon & Kronauer 1976 (J Theor Biol 59:443-466) found in measured branches with a virtual tip; geometric similarity is 1, static-stress similarity 2', 1, 2),
    tipM: v(0.01, 'the diameter of the twigs at a crown edge, m, where the limb ends (it sets the virtual tip): an assumption, 0.5-2 cm', 0.005, 0.02),
    safety: v(2, 'how many times over a body keeps a limb from breaking: it goes out only where the limb could hold this many times its load. No measurement of how close animals load a branch was found: an assumption, the same for every body (ape and hunter), tested at both ends. Tree branches are built with safety factors of about 2-4 against their own loads', 1, 3),
    strikeM: v(1.0, 'how far a hunter on a limb can reach to seize an ape beyond where it stands, m: forelimb and head of a 45 kg leopard; no measurement found: an assumption', 0.5, 1.5),
    wake: v(0.5, 'the chance a sleeping ape wakes as a hunter climbs its tree, from the sound of claws on bark and the tree moving: no measurement found, an assumption tested at both ends (0: never, 1: always)', 0, 1),
    forkM: v(0.5, 'how far out from the trunk a body still sits in the crotch, back against the trunk and seat in the angle of the limb, so that a slack body is held from two sides (--falls-caused). An assumption: about a hip width', 0.3, 1.0),
    fallLethalM: v(15, 'the height of a free fall that takes a whole healthy body\'s health (--falls-caused); the hurt grows in a straight line with the height, as the energy of the fall does (m g h). Humans onto hard ground: half die at about 12-15 m, up to 20 m if storeys are taken as 3.7 m (a trauma-centre review of free falls; Spearpoint & Hopkin: 50% at 15 m, 90% at 23.8 m). ASSUMPTION: an ape as a human, earth as hard ground', 12, 20),
    // --slip-catch (entry 460): a body that starts to slip is jolted awake and its hands close
    slipGripS: v(0.075, 'seconds from the start of a slip to the hands gripping harder: 74 +- 9 ms in human fingers (Johansson & Westling 1987, Exp Brain Res 66:141-154, read as a search excerpt), an automatic response about twice as fast as a meant one. ASSUMPTION: the same in a sleeper whose hands lie on its limb; muscles slack in dreaming sleep may take longer, so the top of the range is four times it', 0.06, 0.3),
    catchStretchM: v(0.3, 'ASSUMPTION: how far the arms give while they stop the body, m (part of an ape arm of about 0.6 m)', 0.15, 0.5),
    dependYears: v(8, 'years a young one keeps to its mother past weaning, so that the pull to be where she is (up her tree or on the ground) still draws it (--child-trees): chimpanzee young are nutritionally dependent to weaning at 3-5 but behaviourally dependent through the juvenile years, to at least 8 (reviews of wild chimpanzee development)', 5, 10),
    treesSeen: v(8, 'how many trees in its square an ape compares when it picks one to climb, taking the tallest (savanna chimpanzees nest in trees taller than those around: Hernandez-Aguilar et al. 2013): an assumption', 1, 25),
  };
  // SLEEP COMES IN CYCLES (--falls-caused, 28 Dec 2026; the owner: "our world doesn't work on chance, everything has a cause"). A sleeper's
  // night is a run of cycles; each goes from light sleep into deep (slow-wave) sleep and ends in dreaming (REM) sleep, when the body's
  // muscles go slack. The stage at any moment follows from how long it has been asleep, not from a dice. Measured in unrestrained
  // chimpanzees by telemetry: Freemon, McNew & Adey 1971 (Electroencephalogr Clin Neurophysiol 31:485-489): REM 23% of sleep, stages
  // 1-4 8%, 44%, 15%, 10%, seven to nine REM periods a night; the companion cycle paper: a mean cycle of 86 minutes, REM 19.3%.
  const sleepStage = {
    cycleMin: v(86, 'minutes from the start of one sleep cycle to the next in chimpanzees (86, and 85 from one REM onset to the next: Freemon et al. 1971, two companion papers; measured on 2-3 captive animals)', 75, 100),
    remShare: v(0.23, 'share of each cycle in dreaming (REM) sleep, when the muscles go slack: 23% (Freemon, McNew & Adey 1971), 19.3% in the companion paper', 0.19, 0.25),
    deepShare: v(0.25, 'share of each cycle in deep (slow-wave, stages 3-4) sleep, the stage hardest to wake from: 15% + 10% (Freemon, McNew & Adey 1971). Waking is hardest in slow-wave sleep; stage 2 and REM are about equal (Zeitlin; a 2010 study of tonic and phasic REM, J Sleep Res 19:400). ASSUMPTION: every cycle has the same make-up; in life deep sleep comes early in the night and REM late', 0.2, 0.3),
    // --sound-wakes (entry 522): how much louder than the faintest sound it could hear awake a sound must be to wake a sleeper. All of it is from people; that apes and other animals are alike in this is an ASSUMPTION
    wakeLightDb: v(30, 'in light or dreaming sleep: in quiet wild country (25 dB) this is 55 dB at the ear. Half of 12 young adults woke at 54 dB, all of 10 at 55, all of 16 at 60, 80% of 8 at 60 (alarm studies reviewed by Bruck & Thomas 2009, read); in day sleepers about 35 dB above the waking threshold, and about 15 dB less in the stage 2 of people asleep at night (Bonnet & Johnson 1978, search excerpt): so 20 to 35, and the default lies between. Dreaming sleep is mostly as light as stage 2 (Ermis et al. 2010, abstract)', 20, 40),
    wakeDeepDb: v(45, 'in deep sleep: 70 dB at the ear in quiet country. Of 24 young adults none slept through a low sound at 75 dB, of 14 who called themselves deep sleepers 14% slept through a voice at 75 (Bruck & Thomas 2009, read)', 35, 55),
    wakeYoungDb: v(55, 'the young, in any stage of sleep: 80 dB in quiet country. 94% of children of 6-15 years did not reliably wake at 60 dB, and at 89 dB all but 3.5% woke to a voice (Bruck & Thomas 2009, read); in children the stages do not differ (Busby et al. 1994, abstract)', 45, 65),
  };
  const nest = {
    startLux: v(
      8000,
      'the light (lux, on the ground) at which the urge to settle in a tree begins to rise: a clear sky with the sun about 15 degrees up, about an hour before sunset at 11 N (LAWS.light, Darula et al. 2005 and Kasten & Young 1989 give about 8000 lux there). Goodall 1962: nest building usually starts before sunset; Fongoli (Senegal): from 53 min before to 195 min after, on average 27 min after. The range runs from the light of a sun 5 degrees up (about 700 lux) to 30 degrees up (about 30,000 lux). The straight rise in log-light between the two thresholds is an ASSUMPTION',
      700,
      30000
    ),
    fullLux: v(
      500,
      'the light at which the urge is full: the light of sunset (410-585 lux, Glossary of Meteorology, American Meteorological Society, 2nd ed. 2000, civil twilight). The range runs down to the light at the end of civil twilight (2-3.5 lux, sun 6 degrees below), which is about where Fongoli chimpanzees start on average (27 min after sunset at 11 N)',
      3,
      585
    ),
    cloudCounts: v(
      0.5,
      'CONTESTED: whether the urge follows the light the eye really sees, clouds included (1), or the light of a clear sky, i.e. the sun\'s height alone, as a body clock would (0). For light: in a wild primate, the change in light levels was likely the key variable for the onset of rest (Reinhardt et al. 2019, Sci Rep 9:9939, slow loris). For a clock: captive rhesus macaques fall asleep BEFORE lights-off (Hsieh, Robinson & Fuller 2008, Sleep 31:1239-1250). No study tests whether apes nest earlier on dark, cloudy evenings. So neutral, both ends run',
      0,
      1
    ),
    pull: v(
      3.3,
      'ASSUMPTION (docs/ASSUMPTIONS.md, dusk nesting, 26 Dec 2026): how strongly the settling urge pulls an ape up the tree it stands under, or toward tree cover when there is none, at full dusk. Set equal to the strongest pull the old tiredness rule could give (2 x (1 - 0.45) x 3 = 3.3), so no new size of drive is invented; only what sets it off changes. No study gives a drive strength, so the range halves and doubles it',
      1.65,
      6.6
    ),
    hungerYield: v(
      1,
      'how much of the hunger-first boost to eating gives way to the settling urge at full dusk (0: hunger still outranks safety after dark; 1: it gives way entirely). Wild chimpanzees end their feeding and nest around sunset; night feeding is rare. The owner\'s principle that after dark survival outranks eating. It never applies to a STARVING body (energy below 20, the --need-wakes line): hunger overrides fear of predators in a starving animal (mice: Burnett et al. 2016), so a starving ape still feeds after dark. The range spans both ends',
      0,
      1
    )
  };
  // --clear-line (entry 524): light travels straight, and plants stand in its way. Where stems and bushes stand at random, the chance that a line is clear falls exponentially with
  // its length (Beer-Lambert, the same law that gives the light under a canopy), and the mean clear distance is that law's one number. It shortens as more of the ground lies under plants.
  const sightLine = {
    meanClearM: v(
      100,
      'metres from an eye to the first plant in the way, on average, where atCover of the ground is under woody cover. From animals seen from a car in the Luangwa river valley: 836 of 890 impala herds, 163 of 169 warthog groups and 155 of 175 zebra herds within 300 m, 452 of 478 puku herds within 400 m (Rosenblatt et al. 2019, PLoS ONE, read); an exponential through those shares gives 107, 90, 138 and 137 m. Low end: whistling-thorn bush by rangefinder at 1.1 m, 52 m at about 260 trees a hectare to 17 m at about 2,060 (Riginos & Grace 2008, Fig. 5a, read off the graph). ASSUMPTION: that Luangwa has about the woody cover of our floodplain',
      30,
      140
    ),
    atCover: v(0.35, 'the woody cover meanClearM belongs to: the mean of our floodplain (--valley-woody; 0.30-0.50 in the record: Cerling et al. 2011; Quade et al. 2004)', 0.3, 0.5),
  };
  const ALL = { sightLine, company, hunt, young, liking, termites, fireLine, memory, mind, phys, fall, fruitKinds: FRUITKINDS, rootKinds: ROOTKINDS, families: { Substance, Liquid, Paste, Solid, Animal, Mammal, Primate }, subst, rate, kind, madeOf, MATTER, mix, structured, woodGreen, mech, species, kinds, illness, attract, light, nest, inTree, smallGame, sleepStage, strike, herds, hunterHeat, fright, birth, hunger, forage };
  // A sensitivity run may set an unknown inside its own range before the laws are frozen (entry 432): globalThis.__LAWSET = { 'inTree.wake': 0 }.
  // Outside its range, or on a number that is not a law entry, it refuses. Frozen afterwards, as always. Normal runs and the page never set it.
  const LS = typeof globalThis !== 'undefined' && globalThis.__LAWSET;
  if (LS)
    for (const [path, val] of Object.entries(LS)) {
      const L = path.split('.').reduce((o, k) => (o ? o[k] : undefined), ALL);
      if (!L || typeof L.v !== 'number') throw new Error('__LAWSET: ' + path + ' is not a law entry');
      if (!(+val >= L.lo && +val <= L.hi)) throw new Error('__LAWSET: ' + path + ' = ' + val + ' is outside its range ' + L.lo + '-' + L.hi);
      L.v = +val;
    }
  return deep(ALL);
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
// What a hollow holds (entry 333; the owner, 22 Dec 2026: "like if hand or plate is flat it wont, but id has cavity water will fill in
// it. generalise it"). A liquid stays where the surface is lower than what is around it, and it fills to the lowest point of the rim.
// So what a thing holds is its own SHAPE and nothing else: the depth of its hollow times the area that hollow covers. Flat is depth zero
// and holds nothing, whether it is a hand, a plate or a slab of stone.
//
// This is one law for every hollow in the world, and the world is full of them: a pan in the ground, a hole in a tree, a scoop dug in a
// sand bed, and whatever anybody ever hollows out. Each of those is coded separately today, in its own units - the pans work in mm over a
// 250 m square, which is this same sum with the numbers rearranged. They should all come to read this instead; that is written down in
// docs/CAUSE-AUDIT.md rather than half-done here.
const cavityLitres = (depthM, areaM2) => Math.max(0, depthM || 0) * Math.max(0, areaM2 || 0) * 1000;
// What will HEAP above the rim (the owner, 22 Dec 2026: "now sand can sit on flat surface but how much scoop will be depends on the curve
// or flatness, so its not just for water everything someone tries to contain"). A liquid lies flat and needs a wall to stop it. Grains do
// not: they stand in a cone as steep as their own angle of repose, which is why dry sand sits on a flat palm where water runs straight off.
// The cone over a rim of area A: height = radius x tan(angle), volume = A x height / 3.
const heapLitres = (areaM2, reposeDeg) => {
  const A = Math.max(0, areaM2 || 0), r = Math.sqrt(A / Math.PI);
  return ((A * r * Math.tan(((reposeDeg || 0) * Math.PI) / 180)) / 3) * 1000;
};
// How steep this substance stands, given how wet the ground is. Damp grains stand steepest - the water between them pulls them together -
// and soaked ones slump again, because the water then carries them apart. Both ends are measured; the turn between them is declared.
const reposeAt = (sub, wet) => {
  const dry = sub && sub.reposeDryDeg ? LV(sub.reposeDryDeg) : 0;
  if (!(dry > 0)) return 0; // it does not heap at all
  const damp = sub.reposeDampDeg ? LV(sub.reposeDampDeg) : dry,
    soaked = sub.reposeSoakedDeg ? LV(sub.reposeSoakedDeg) : dry,
    peak = LV(LAWS.illness.reposeDampAt),
    w = clamp(wet ?? 0, 0, 1);
  return w <= peak ? dry + ((damp - dry) * w) / peak : damp + ((soaked - damp) * (w - peak)) / (1 - peak);
};
// What clings to a surface of this area when it is drawn out of the substance: a film, thicker the more viscous the substance.
// Nothing else is needed for honey to come away on a finger and water not to.
const clingKg = (sub, areaM2) => {
  const mu = sub && sub.viscosity ? LV(sub.viscosity) : 0,
    dens = sub && sub.density ? LV(sub.density) : 1000;
  if (!(mu > 0) || !(areaM2 > 0)) return 0;
  // A solid carries 1e12 as a SENTINEL meaning "does not flow at all", not as a measured viscosity. Read as a measurement it would give
  // a stone a film 170 metres thick, which is how this law was caught being wrong. Only something that really flows leaves a film.
  if (mu >= LV(LAWS.illness.flowsBelowViscosity)) return 0;
  const mm = LV(LAWS.illness.clingFilmMmAtHoney) * Math.pow(mu / LV(LAWS.illness.clingHoneyViscosity), LV(LAWS.illness.clingViscosityPower));
  return mm * 0.001 * areaM2 * dens;
};
// Everything a means can hold of a substance: what fits in its hollow, plus what will stand in a heap above the rim.
const heldLitres = (depthM, areaM2, sub, wet) => cavityLitres(depthM, areaM2) + heapLitres(areaM2, reposeAt(sub, wet));
// and whether it KEEPS what it holds, which is the wall's doing, not the shape's: a substance that soaks up more than its share lets the
// liquid seep away through it instead of holding it
const wallHolds = (sub) => !(sub && sub.absorb && LV(sub.absorb) > LV(LAWS.illness.wallSeepsAboveAbsorb));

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
