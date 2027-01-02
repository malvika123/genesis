// Genesis — Building a new world: terrain (see terrain.js), grass, weather, and the first creatures.
// Copyright (c) 2026 Malvika Sen. MIT License.

// cfg: {people, herbivores, predators, fish}
const plural = (n) =>
  n === 'Deer' || n === 'Bison' || n === 'Fish' || n === 'Dinofelis' || n === 'Homotherium'
    ? n
    : n === 'Big cat'
      ? 'Big cats'
      : n === 'Wolf'
        ? 'Wolves'
        : n + 's';
// A new world. Founders arrive knowing what their kind has always known — what to eat, what hurts, where danger is —
// but with no memory of where they came from (tools, fire and words are still to be discovered). They learn it the
// ordinary way, from what their bodies feel, in a practice before the world begins: the world is built from its seed
// and runs for a few years in which nobody can die (as children are kept alive by their mothers), then it is built
// again from the same seed, identical, and each founder keeps the brain it trained. Learned knowledge is never
// inherited, so every child is still born knowing nothing. cfg.practiceDays sets how long; it is 0 (off) by default
// everywhere — in a test it did not reduce hunger and drowning doubled (the owner, 12 Nov 2026); cfg.naive skips it.
// The realistic world is the default (the owner, 13 Dec 2026: keep every fix that matches the real world, whatever the
// result; entries 229-240), in the valley (the globe keeps its own scale). Each can be set back to the old rule for comparison (cfg key false, or the --no-/--old- flags).
const REAL_SPINUP = 365;
function reset(cfg = {}) {
  const days = cfg.naive ? 0 : cfg.practiceDays ?? 0,
    seed = SEED,
    spin = cfg.spinupDays ?? (cfg.valley ? REAL_SPINUP : 0);
  if (days > 0) {
    buildWorld(cfg);
    if (spin > 0) envSpinup(spin); // the practice happens in the same landscape the band will meet (fix, 13 Dec: before, spin-up was skipped when practice was on)
    const founders = ag.slice();
    SOC.practice = true;
    for (let t = 0; t < days * DAY; t++) sim();
    SOC.practice = false;
    const learned = founders.map((a) => a.lw);
    SEED = seed;
    buildWorld(cfg);
    ag.forEach((a, i) => {
      if (learned[i] && learned[i].length === a.lw.length) a.lw = learned[i];
    });
    if (spin > 0) envSpinup(spin);
    return;
  }
  // --dream-years Y (entry 312; the owner, 20 Dec 2026): the dream. Real people do not see labels, but hominins were not new to the world
  // either: they had ape parents who already knew where water was and what was dangerous. We do not simulate that childhood, so instead the
  // world is lived twice. In the dream, a band WITH the labelled view lives for Y years and has children; those children are born with raw
  // senses only (a.raw, senses.js) and learn from their elders by watching, copying and being near them. Then the real world begins, and it
  // begins with THOSE CHILDREN - carrying what they learned, their remembered places, and no labels. The labelled elders stay behind in the
  // dream, so nobody in the real world was ever handed a label. Whether knowledge survives the handover is then measured, not assumed.
  if ((cfg.dreamYears ?? 0) > 0) {
    // The owner's design (20 Dec 2026): one continuous world. The founders keep the labelled view and live on until they die of a real
    // cause; nobody is removed. Everyone born here, and all who descend from them, never get labels (learnedEyes). The first Y years are
    // simply lived before measuring starts, so the band that is measured holds grown children who learned from their elders.
    buildWorld(cfg);
    if (spin > 0) envSpinup(spin);
    SOC.learnedEyes = true;
    for (let t = 0; t < cfg.dreamYears * TY; t++) sim();
    DREAMKIDS = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone && a.raw).length; // measuring only
    return;
  }
  buildWorld(cfg);
  if (spin > 0) {
    // entry 297: a settled world seen before (same seed, settling days and settings) is restored from the host's cache, not re-run
    const C = typeof globalThis !== 'undefined' && globalThis.__SPINCACHE && typeof __snapAll === 'function' ? globalThis.__SPINCACHE : null,
      key = C ? C.key(seed, spin, cfg) : null,
      got = C ? C.get(key) : null;
    if (got) __restoreAll(got);
    else {
      const pre = C ? __snapAll() : null;
      envSpinup(spin); // entry 235: the landscape's past before the band arrives
      if (C) { // keep only what the settling year changed: settings and everything fixed when the world was built stay untouched on restore
        const post = __snapAll(), diff = { __skipped: post.__skipped };
        for (const k in post) if (k !== '__skipped' && !snapEq(pre[k], post[k])) diff[k] = post[k];
        C.set(key, diff);
      }
    }
  }
}
// deep equality for snapshot values (numbers, typed arrays, arrays, plain objects, Maps and Sets)
function snapEq(x, y) {
  if (x === y) return true;
  if (typeof x !== typeof y || x === null || y === null || typeof x !== 'object') return Number.isNaN(x) && Number.isNaN(y);
  if (ArrayBuffer.isView(x)) { if (!ArrayBuffer.isView(y) || x.length !== y.length) return false; for (let i = 0; i < x.length; i++) if (x[i] !== y[i] && !(x[i] !== x[i] && y[i] !== y[i])) return false; return true; }
  if (x instanceof Map || x instanceof Set) return JSON.stringify([...x]) === JSON.stringify([...y]);
  const kx = Object.keys(x), ky = Object.keys(y);
  if (kx.length !== ky.length) return false;
  for (const k of kx) if (!snapEq(x[k], y[k])) return false;
  return true;
}
function buildWorld(cfg) {
  SEED2 = (SEED ^ 0x9e3779b9) | 0; // the separate stream for later traits (state.js)
  SEED3 = (SEED ^ 0x85ebca6b) | 0; // the neutral marker's own stream (state.js, entry 86)
  // switches for experiments: learning from others' pain, and choosy copying (both on normally)
  SOC.vic = cfg.vicar !== false;
  SOC.pick = cfg.pickyCopy !== false;
  SOC.sound = cfg.soundPhysics !== false; // off: the old rule (heard within 2.2 squares, fading evenly)
  SOC.calls = cfg.animalCalls !== false;
  SOC.modern = !!cfg.modernVoice; // the experiment: give everyone a modern human voice from the start
  SOC.valleySeed = Math.abs(Math.round(cfg.valleyWeather ?? 0)); // which recorded weather the valley replays (0-3: the globe's seeds 1-4 at Gona)
  SOC.valleyWoody = cfg.valleyWoody ?? 0.35; // woody cover of the valley's floodplain (a registered range 0.30-0.50: Cerling et al. 2011; Quade et al. 2004)
  SOC.valleyRainScale = cfg.valleyRain ?? 1; // the valley's rain as a multiple of the globe's at Gona (an assumption: the globe's weather at Gona is a model result, not checked against real rainfall: tested 1 and 0.5)
  SOC.valleyRelax = cfg.valleyRelax ?? 0.2; // how fast the valley's air relaxes toward the forcing (an assumption: tested 0.05 and 0.5)
  SOC.valley = !!cfg.valley;
  SOC.openValley = !!cfg.openValley && !!cfg.valley; // the open valley (plan item 36): land by position, so the window can move; off = the walled valley
  if (SOC.openValley) {
    OX = cfg.openValleyOX | 0; // where the window starts (squares from the world's origin; 0 at the start; set to test that the same square is the same land in any window)
    OY = cfg.openValleyOY | 0;
    OVSEED = (cfg.openValleySeed ?? Math.floor(rnd() * 1e9)) | 0; // drawn once per world (only when on)
  } // entry 117: the valley world (built with the valley engine: tools/engine-api.js opts.valley); never together with the real Earth
  SOC.earth = !!cfg.earth && !cfg.valley; // the real Earth's land and sea, 70,000 years ago (see earth.js), or a made-up planet
  ERA = cfg.sapiens || cfg.scenario === 'sapiens' ? 'sapiens' : 'hominin'; // which world (state.js)
  // their bodies and lives: modern people's, or early hominins' (config.js)
  Object.assign(KBIO[0], PERSON_BIO, ERA === 'hominin' ? HOMININ : {});
  // the animals: the ice-age ones by default; those of East Africa 2.5 million years ago among hominins when
  // cfg.africaAnimals is on — the default since the realism audit (gap 1, 14 Nov 2026), now that newcomers keep the hunters
  // from dying out (entry 39); --ice-animals restores the old animals. The balance of hunters to prey (about 90 kg of
  // each carnivore to 10,000 kg of prey: Carbone & Gittleman 2002); research log entry 24.
  KINDS.length = NBASE; // a new world starts from the base kinds; extra kinds are added below
  KBIO.length = NBASE;
  for (let k = 1; k < KINDS.length; k++) {
    const K = ERA === 'hominin' && cfg.africaAnimals !== false && !cfg.iceAnimals && HKINDS[k] ? HKINDS[k] : ICE_KINDS[k];
    for (const key of Object.keys(KINDS[k])) delete KINDS[k][key];
    Object.assign(KINDS[k], JSON.parse(JSON.stringify(K)));
    const b = bioOf(KINDS[k]);
    for (const key of Object.keys(KBIO[k])) delete KBIO[k][key];
    Object.assign(KBIO[k], b);
  }
  // the extra large carnivores (entry 127): on top of the base hunters, not taken from them
  SOC.extraHerdN = cfg.extraHerdN ?? 2; // how many of each extra plant-eater start (a pair: an assumption)
  SOC.extraN = cfg.extraHunterN ?? 2; // how many of each extra kind start (a pair: an assumption; the rescue effect keeps them from vanishing)
  if (ERA === 'hominin' && cfg.africaAnimals !== false && !cfg.iceAnimals) {
    if (cfg.africanMegantereon) {
      // the African Megantereon whitei weighed 66.6 kg (Wikipedia, citing the estimate), not the 110 kg of the European form the base kind was set from
      KINDS[6].mass = 66.6;
      KINDS[6].homAvoid = 0.55; // nearer a leopard in size than a lion (entry 503)
      for (const key of Object.keys(KBIO[6])) delete KBIO[6][key];
      Object.assign(KBIO[6], bioOf(KINDS[6]));
    }
    if (cfg.moreHerds)
      for (const name of Object.keys(EXTRA_HERBIVORES)) {
        KINDS.push(JSON.parse(JSON.stringify(EXTRA_HERBIVORES[name])));
        KBIO.push(bioOf(KINDS[KINDS.length - 1]));
      }
    for (const [name, on] of [['dinofelis', cfg.moreHunters], ['homotherium', cfg.moreHunters], ['pachycrocuta', cfg.giantHyena]])
      if (on) {
        KINDS.push(JSON.parse(JSON.stringify(EXTRA_HUNTERS[name])));
        KBIO.push(bioOf(KINDS[KINDS.length - 1]));
      }
    // --theropithecus (24 Dec 2026): the large grass-eating monkey that the flag review found missing from a world whose own record
    // calls it one of the three dominant large mammals. Its own switch, like the giant hyena's, so the world can be run with and
    // without it - its effect is genuinely two-sided (a competitor for the same foods, but also prey that draws predators off the
    // hominins, and another primate to watch) and must be measured rather than argued.
    // THE OTHER TWO PRIMATES, added 24 Dec 2026 ("add the colobines and papio too"). Driven off the same table rather than written out three
    // times: each has its own on/off switch and its own --<name>-n dial for the TOTAL number, and each is placed in groups of its own `band` size,
    // so the dial changes how many groups there are and not how big a group is.
    for (const [key, flag] of [
      ['rhinocolobus', 'rhinocolobus'],
      ['papio', 'papio'],
    ]) {
      if (!cfg[key]) continue;
      KINDS.push(JSON.parse(JSON.stringify(EXTRA_PRIMATES[key])));
      const n = cfg[key + 'N'];
      if (n) KINDS[KINDS.length - 1].startN = Math.max(1, Math.round(+n));
      KBIO.push(bioOf(KINDS[KINDS.length - 1]));
      used(flag);
    }
    if (cfg.theropithecus) {
      KINDS.push(JSON.parse(JSON.stringify(EXTRA_PRIMATES.theropithecus)));
      // --theropithecus-n N: the band size is an assumption on a gelada analogue, so it must be runnable at both ends. The band is placed as one
      // group of this size (K.band), not as the default herds of five.
      // --theropithecus-n N sets the TOTAL number, not the band size: the band stays 45 (the measured gelada mean) and spawnKind starts a fresh
      // band every 45, so 45 is one band, 135 is three, 270 is six. Changing the total is the question worth running; changing the band size is a
      // separate one, and conflating them would make a run uninterpretable.
      if (cfg.theropithecusN) KINDS[KINDS.length - 1].startN = Math.max(1, Math.round(+cfg.theropithecusN));
      KBIO.push(bioOf(KINDS[KINDS.length - 1]));
      used('theropithecus');
    }
  }
  if (ERA === 'hominin' && cfg.humanFertility) KBIO[0].fert = PERSON_BIO.fert; // the old rule, for comparison: fertility ends at 60% of life, as in people
  if (ERA === 'hominin' && cfg.cycleWaitYears) KBIO[0].cd = Number(cfg.cycleWaitYears) * TY; // (renamed 18 Dec 2026: it shared the key nursingYears with the nursing setting below, so the runner's default 0 switched nursing off in every run since entry 251) entry 251 (off): the wait after a birth in years; chimpanzee mothers do not cycle for 3.9 years at Gombe and 4.6 at Mahale (Deschner et al. 2007); model default 2.25
  if (ERA === 'hominin' && cfg.fertMax !== undefined) KBIO[0].fertMax = Number(cfg.fertMax) * TY; // test the ends of its range (years)
  // Pair bonds (realism audit, gap 3): contested for 2.5 Ma hominins — body-size dimorphism read as human-like and pair-bonded
  // (Reno et al. 2003; Reno & Lovejoy 2015) or as ape-like (Gordon et al. 2008; Plavcan); females, not males, left their birth
  // group (Copeland et al. 2011), as in chimpanzees. Default: the chimpanzee stand-in, no pair bonds and no founding couples;
  // --hominin-pair-bonds restores lasting bonds, couples and helping fathers (the old rule). Modern people keep them.
  SOC.homPair = cfg.homininPairBonds === true;
  KBIO[0].pair = ERA === 'hominin' && !SOC.homPair ? 0 : 1;
  // How long infants nurse (realism audit, gap 9): early Homo about 3-4 years (Tacail et al. 2019); A. africanus mostly milk
  // for about a year, then on and off with the seasons (Joannes-Boyau et al. 2019); chimpanzees about 4. Default 4 years;
  // --nursing-years tests the shorter australopith end (nursing, the mother's pause in cycling, and being a "baby" scale together)
  if (ERA === 'hominin' && cfg.nursingYears !== undefined) {
    KBIO[0].cd = Number(cfg.nursingYears) * TY;
    KBIO[0].wn = Number(cfg.nursingYears) / (KBIO[0].mat / TY);
  }
  if (ERA === 'hominin' && cfg.leafValue !== undefined) KBIO[0].leaf = Number(cfg.leafValue); // test the ends of its range
  SOC.hungerFirst = cfg.oldHunger !== true; // off: hunger and thirst only add a pull, as other urges do (the old rule)
  SOC.hungerK = cfg.hungerPull === undefined ? 6 : Number(cfg.hungerPull); // how strongly need wins (an assumption; test the ends)
  SOC.peopleCap = !!cfg.peopleCap; // on: the old fixed cap on people stops mating (not biology: food, disease and fertility limit them)
  SOC.apeCare = cfg.humanCare !== true; // on: early hominins share care for children as human foragers do (the old rule)
  SOC.refeed = cfg.oldStarving !== true; // on: the old rule (a sudden jolt of discomfort below 15% energy, no refeeding signal)
  SOC.refeedAt = cfg.refeedAt === undefined ? 20 : Number(cfg.refeedAt); // the critical reserve, %: about 20 (80% of fat gone; evidence 20–25)
  // honest watching (docs/design/honest-watching.md): each piece on its own switch, all off by default until measured; --honest-watching turns all on
  {
    const hw = cfg.honestWatching === true;
    SOC.watchWho = hw || cfg.honestWho === true;
    SOC.watchWhat = hw || cfg.honestWhat === true;
    SOC.noPathCopy = hw || cfg.noPathCopy === true;
    SOC.noVoiceCopy = hw || cfg.noVoiceCopy === true;
    SOC.honestHurt = hw || cfg.honestHurt === true;
    SOC.watchSuccess = hw || cfg.honestSuccess === true;
    SOC.watchSteps = cfg.watchSteps === undefined ? 2 : Number(cfg.watchSteps);
    SOC.peerHi = cfg.peerHi === undefined ? 0.5 : Number(cfg.peerHi);
    SOC.peerLo = cfg.peerLo === undefined ? 0.19 : Number(cfg.peerLo);
    SOC.copyThin = cfg.copyThin === undefined ? 0 : Number(cfg.copyThin);
  }
  SOC.babyNoAttack = cfg.babiesAttack !== true; // a carried infant cannot attack (entry 100); on: the old rule, it could
  SOC.needEye = cfg.needWeightedEye === true; // on: the old rule (the eye sees food and water more strongly the more the body needs them); default since entry 97: the eye reports only how much is there (hunger and thirst reach the brain by their own inputs)
  SOC.momPull = cfg.motherPull !== false; // off: a mother goes to her child only when it cries (the old rule)
  SOC.cycle = cfg.cycle !== false; // on by default since 12 Nov 2026: with mating fixed it costs about 17% of births, as waiting for fertile days should (research log entry 38); --no-cycle turns it off
  SOC.mood = cfg.mood !== false; // off: no lasting mood (the old rule)
  SOC.oneMove = cfg.eightWalks !== true; // on: the eight directions count as eight separate choices (the old rule)
  SOC.fireWatch = cfg.fireWatching === true && cfg.noFireWatching !== true; // off by default (the owner, after entry 59): fire skill only from one's own practice; --fire-watching restores the built-in rule that watching fire work raises it
  SOC.brainCost = cfg.cheapBrain !== true; // the brain costs its real share of energy (off: the old, nearly free brain)
  SOC.brainF = cfg.brainShare ?? 0.1; // share of energy for a typical hominin brain (primates 0.08-0.10, people 0.20-0.25)
  SOC.carry = cfg.noCarrying !== true; // infants cling to and travel with their mother, and nurse in her square (off: the old rule)
  SOC.carryAge = cfg.carryAge ?? 2; // years carried (an assumption: constant contact to about 7 months; tested 0.6-4)
  SOC.walkE = cfg.freeWalking !== true; // walking costs energy by body weight (off: free on the flat, the old rule)
  SOC.walkJ = cfg.walkCost ?? 4; // net J per kg per m (people about 2, chimpanzees about 8: Sockol et al. 2007)
  SOC.preyRule = cfg.huntersAnyPrey ? 'none' : cfg.hardPreyLimit ? 'hard' : 'soft'; // big prey: may be tried, at a price (soft); never (hard, entry 64); no limit (the old rule)
  SOC.bigK = cfg.bigPreyFalloff ?? 2; // how steeply success falls above the preferred size (an assumption: tested 1 and 3)
  SOC.preyMaxX = cfg.preyMaxX ?? 1; // a multiple of the preferred upper bound (tested at 1 and 2: preferences are not hard limits)
  SOC.smallPrey = cfg.anyPrey !== true; // hominins bring down only small prey (off: any size, the old rule)
  SOC.maxPreyKg = cfg.maxPreyKg ?? 15; // the largest prey, kg (chimpanzees prefer 7.6 kg or less; young antelopes)
  SOC.marrow = cfg.noMarrow !== true; // bones hold marrow that a stone can crack open (off: none, the old rule)
  SOC.sedges = cfg.noSedges !== true; // sedge tubers at the edges of fresh water (off: none, the old rule)
  SOC.sedgeCap = cfg.sedgeCap ?? 0.5; // how much underground food a wet edge carries (an assumption: tested 0.25-0.8)
  SOC.africanNuts = cfg.oldNuts !== true; // nuts of warm open woodland among early hominins (off: oak, hazel, walnut rules)
  SOC.rootVal = cfg.rootValue ?? 80; // food from a bite of roots (fruit 70; an assumption: raw tubers are poor, sedge corms rich)
  SOC.voiceGenes = cfg.noVoiceGenes !== true; // vocal learning, pointing, shared-attention joy can evolve from ape-low (off: fixed at 0)
  SOC.fullBrakeOn = cfg.noFullBrake !== true; // the satiety brake on attacking (entry 92; off: the old rule)
  SOC.fullBrake = cfg.fullBrake ?? 12; // its strength (an assumption, the hungry pull's size: tested 6 and 24)
  SOC.fruitCal = cfg.fruitFollowsWarmth !== true; // the fruit calendar, Uvinza's year (entry 89; off: fruit follows warmth only, the old rule)
  SOC.fruitHang = cfg.fruitHang ?? 1 / 12; // how long ripe fruit hangs, as a share of a year (an assumption: tested 1/24 and 1/6)
  SOC.digAct = cfg.toolInHandDigs !== true; // digging with a tool is an act: a strike into the ground (off: holding a tool digs by itself, the old rule)
  SOC.preyFlight = cfg.noPreyFlight !== true; // plant-eaters have the inborn pull to flee a hunter that hominins have (off: the old rule)
  SOC.campFix = cfg.oldHunterPlacement !== true; // every hunter of a group starts away from the camp (off: only the group's centre, bug B28)
  SOC.cutAct = cfg.flakeInHandCuts !== true; // cutting meat is an act: a strike with a flake on a carcass (off: holding a flake while eating cuts, the old rule)
  SOC.cutKg = cfg.cutKg ?? 0.75; // kg of meat a flake cuts off the bone in 15 minutes (an assumption: 0.4-1.5)
  SOC.fleshOnly = cfg.wholeBodyMeat !== true; // only the edible flesh is meat (off: the whole body, the old rule)
  SOC.fleshShare = cfg.fleshShare ?? 0.5; // edible flesh as a share of body weight (44-58% in East African ungulates)
  SOC.rotBySize = cfg.oneRotRate !== true; // bigger carcasses rot more slowly, within the studied 20-90 kg (off: one rate for all, the old rule)
  SOC.marrowKg = cfg.marrowUnits !== true; // marrow in kg with its real energy (off: 0.15 of the meat, in units, the old rule)
  SOC.marrowFrac = cfg.marrowShareKg ?? 0.0025; // marrow as a share of body weight (0.22-0.37%: Blumenschine & Madrigal 1993)
  SOC.marrowKcal = 7860; // kcal a kg of raw marrow (USDA: caribou 786 per 100 g)
  SOC.stickHumid = cfg.fixedStickDryness !== true; // dead wood dries and wets with the air's humidity (off: always 0.85 unless raining)
  SOC.brandByDry = cfg.brandAlwaysLights !== true; // a dropped burning stick lights the ground as its dryness allows (off: always)
  SOC.fireNatural = cfg.oldFireLinks !== true; // no hidden fire skill or reward from striking; a stick blow is not rubbing (off: the old links, entry 77)
  SOC.fireMaking = cfg.fireMaking === true && cfg.noFireMaking !== true; // off by default (the owner, 14 Nov 2026, after Fable's review: no fire-making before about 400,000 years ago, and the mechanism was a hidden skill counter); --fire-making: the old experiment
  SOC.founderElders = cfg.founderElders ?? 0.12; // share of founders who are elders (foragers about 0.12; fewer in early hominins, no number)
  SOC.growBodies = cfg.fixedBodies !== true; // hominin bodies grow with age and differ by sex (off: one body for all, the old rule)
  SOC.massF = cfg.femaleMass ?? 30; // adult female weight, kg (McHenry 1992: 29-30; tested at the ends)
  SOC.massM = cfg.maleMass ?? 42; // adult male weight, kg (McHenry 1992: 41-45; dimorphism 1.2-1.55 tested)
  SOC.youngLeaves = cfg.youngLeaves === true; // young leaves as a real food that is eaten down and regrows with the rains (the realistic diet)
  SOC.ylRate = cfg.ylRate ?? 0.03; // how fast young leaves regrow toward their target a step (an assumption)
  SOC.ylRed = cfg.ylRed ?? 0.6; // the share of young leaves reddish enough to stand out against green (an assumption: tested 0.3-1; Dominy & Lucas 2001)
  SOC.colourEye = cfg.colourEye === true; // the red-berry sense becomes a general 'reddish thing stands out' sense (fruit, young leaves, poison berries)
  SOC.tasteK = cfg.tasteCurious ?? 0; // taste curiosity: an inborn, fading pull to try an unfamiliar food, scaled by curiosity, youth, caution and the mother eating (0 = none, as before; a registered range tested at both ends)
  SOC.termites = cfg.termites === true; // termite mounds as a patchy food eaten by hand
  SOC.moundDens = cfg.moundDens ?? 1; // mounds per km2 (an assumption: no source)
  SOC.termRate = cfg.termRate ?? 0.05; // how fast a mound's termites come back a step (an assumption: within hours)
  SOC.termVal = cfg.termVal ?? 120; // energy of a bite of termites (an assumption: about the leaf range)
  SOC.bodyModel = cfg.bodyModel === true; // entry 125: growth and muscle respond to food, effort and age; inherited size and muscle potential
  SOC.bodySpread = cfg.bodySpread ?? 0.08; // spread of the inherited size potential either way; muscle potential twice that (an assumption; 0 = everyone the same)
  SOC.growFloor = cfg.growFloor ?? 0.2; // slowest growth a food shortage can cause, as a share of the normal rate (an assumption: no source; tested 0.1 and 0.4)
  SOC.catchUp = cfg.catchUp ?? 0.3; // extra growth speed after a lean spell (Prentice et al. 2013: real but partial; an assumption)
  SOC.growEnd = cfg.growEnd ?? 16; // years at which the growth window closes (an assumption: Gombe males 13, females 10)
  SOC.protW = cfg.protWeight ?? 1; // how much too little protein slows growth beyond energy (INCAP: little; tested 0 and 1)
  SOC.effRef = cfg.effRef ?? 400; // the daily effort (kcal) of a reference adult (entry 123: women 349, men 473)
  SOC.ledger = cfg.bodyLedger === true || cfg.bodyModel === true; // entry 123: the body ledger (protein eaten, effort spent), measuring only
  SOC.swimLearn = cfg.noHomininSwimming !== true; // swimming can be learned by wading and deep water (off: never)
  SOC.swimWatch = cfg.swimWatching === true; // built-in rule: those near a swimmer pick swimming up (off by default since the realism audit)
  SOC.homFish = cfg.homininFishing === true; // hominins catch fish (off by default: no fish in hominin diets before about 1.95 Ma)
  SOC.hairy = cfg.furlessHominins !== true; // hominins of 2.5 Ma were still hairy: rain and heat as for furred animals (off: as for people, the old rule)
  SOC.hardNuts = cfg.easyNuts !== true; // a strike on a nut succeeds with a chance grown by own practice (off: every strike works, the old rule)
  SOC.nutP0 = cfg.nutBeginner ?? 0.02; // a beginner's chance a strike opens a nut (an assumption: tested at 0.005 and 0.10)
  SOC.nutCeil = 0.83; // an expert's chance (sourced per nut, applied per strike: Berdugo et al. 2024)
  SOC.nutG = 1 - Math.pow(0.2, 1 / (cfg.nutSessions ?? 500)); // strikes on nuts to reach 80% of the way to expert (an assumption: 150-1500)
  SOC.copyNuts = cfg.noNutCopying !== true; // a test switch: copying on, but nothing copied from a strike on a nut
  SOC.copying = cfg.noCopying !== true; // a test switch: with it, nobody copies anyone (no learning by watching at all)
  SOC.copyByResult = cfg.copyBySurprise !== true; // copy by what visibly came of the elder's choice (off: by its hidden surprise)
  SOC.copySeq = cfg.copySequence !== false; // youngsters watching learn from an elder's whole path to a good result (off: none)
  SOC.copyClose = cfg.copyFar !== true; // copy a choice only from an elder in the same square (off: from anyone in sight)
  SOC.copyWorked = cfg.copyMoves !== true; // copy what worked for the elder (off: copy whatever it is doing, the old rule)
  SOC.backReplay = cfg.backReplay !== false; // the path to a good surprise replayed backwards (off: none, the old rule)
  SOC.calmValue = cfg.boostedValue !== true; // the value estimate learns from good and bad surprises alike (off: the old rule)
  SOC.grassPull = cfg.oldPlantPull === true; // the hungry pull to try plants fires on grass too (the old rule)
  SOC.disease = cfg.disease !== false; // outbreaks of illness (off: no disease, the old rule)
  SOC.diseaseRate = cfg.diseaseRate ?? 1 / 7; // outbreaks a life-year (an assumption: tested at 1/7 and 1/20)
  OUTBREAK = 0;
  OUTBREAKS = 0;
  // --male-rank and --coercion (entry 381). Coercion is a statement ABOUT HIGH-RANKING MALES (Feldblum et al. 2014), so it cannot act
  // without a hierarchy to read: asking for coercion asks for the rank as well. It is a dependency, not a gift — with no rank every
  // male's standing is 0, the chance of a bout is 0, and the switch would be on while its code never did anything, which is the false
  // positive this project keeps catching.
  SOC.maleRank = cfg.maleRank === true || cfg.coercion === true; // a male's standing among the band's other mature males (off: no hierarchy at all)
  SOC.rankPrime = cfg.rankPrime ?? 0.2; // where in adult life rank peaks, as a share of it (Gombe: alpha about 21 years; an assumption in its exact place, tested 0.1-0.4)
  SOC.coerce = cfg.coercion === true; // long-term sexual coercion: a high-ranking male presses a female outside her swelling (off: none, as before)
  SOC.coerceRate = cfg.coercionRate ?? 0.5; // bouts a day an alpha directs at one non-swollen female beside him (an assumption: no published rate; tested 0.1 and 2)
  SOC.coercePat = cfg.coercionPaternity ?? 1; // what all of her accumulated pressure is worth against a full bond when a father is chosen (an assumption: tested 0 and 3)
  SOC.coerceYears = cfg.coercionYears ?? 2.5; // half-life of her memory of who pressed her, in years (Feldblum's signal spans the 2-3 years before conception)
  SOC.cycleChance = cfg.certainConception !== true; // not every cycle can conceive (off: conception certain in the fertile days, the old rule)
  SOC.conceive = cfg.conceive ?? 0.2; // chance a cycle is conceptive (an assumption from cycles-to-conception; tested at 0.2 and 0.1)
  SOC.nearPrey = cfg.huntersAnywhere !== true; // hunters start and arrive where their prey lives (off: anywhere that suits them, the old rule)
  SOC.meatMemory = cfg.huntersForgetKills !== true; // a hunter remembers where it ate meat, as all creatures remember where they ate (off: only plant-eating is remembered, the old rule)
  SOC.keepKill = cfg.unguardedSleep !== true; // a hunter resting at its own kill keeps the birds off (off: only someone awake, the old rule)
  SOC.homStrikeKg = cfg.oldHomininStrikes !== true; // a hominin's failed strike harms prey by its weight against the prey's (off: always the same harm, the old rule)
  SOC.huntPull = cfg.fixedHuntPull !== true; // a hunter's inborn pull to attack grows with hunger, a part always there (off: all fixed, the old rule)
  SOC.atkFixed = cfg.huntPullFixed ?? 0.25; // the part always there (an assumption: fed cats still attack, Adamec 1976; tested 0.1 and 0.5)
  SOC.gut = cfg.instantMeals !== true; // hunters have a stomach: a kill fills it, energy comes in as it digests, a full one is felt and makes them sleepy (off: a kill gives 70% at once, the old rule)
  SOC.gutShare = cfg.gutShare ?? 0.25; // the most a hunter eats at once, share of its weight (hyena about 0.24; an assumption for the others: tested 0.15 and 0.33)
  SOC.digestH = cfg.digestHours ?? 24; // hours to digest a full stomach (an assumption: tested 12 and 48)
  SOC.mealSleep = cfg.mealSleep ?? 2; // how much faster tiredness builds with a full stomach (an assumption: tested 0 and 4)
  SOC.preyMap = cfg.noPreyMap !== true && !(cfg.preyMap === false && cfg.fromPage === true); // on by default since entry 83 (the owner, 14 Nov 2026: without it plant-eaters died out in 12 of 24 worlds); --no-prey-map: a few single animals, the old rule // the land's antelope and buffalo as kg per square, shown as one herd per square near anyone (off: a few single animals, the old rule)
  SOC.preyLevel = cfg.preyLevel ?? 5000; // mean kg of hoofed prey per km² where it lives (an assumption: 1,000–10,000 across African parks)
  SOC.buffShare = cfg.buffaloShare ?? 0.12; // CORRECTED 24 Dec 2026 (was 0.5, which the evidence contradicts): buffalo is 17.6% of wild herbivore
  // biomass at Loliondo (365 of 2,073 kg/km2, Watson, Graham & Parker 1969) and under 13% for the whole long-grass group in the Serengeti, while
  // wildebeest alone exceeds 60% (Frank et al. 1998). Real range 0.05-0.20; 0.12 is its centre. Buffalo dominates only in Ngorongoro Crater after
  // the 1974 livestock eviction - an enclosed, competitor-released case, not a savanna.
  SOC.preyRegrow = cfg.preyRegrow ?? 0.3; // how fast the prey regrows, per life-year, at low numbers (an assumption: tested 0.1 and 0.6)
  SOC.preyZone = cfg.preyZone ?? 1;
  SOC.rotByKg = cfg.rotPerBite !== true; // the chance of falling sick from rotting meat follows the kg eaten (off: 0.35 at every bite)
  SOC.homMeatKg = cfg.meatUnits !== true; // hominins eat meat in kg, with its real energy (off: shares of a body, the old rule)
  SOC.biteBareKg = cfg.biteBareKg ?? 0.25; // kg of meat torn off with bare hands and teeth in 15 minutes (an assumption: 0.12-0.5)
  SOC.biteFlakeKg = cfg.biteFlakeKg ?? 0.75; // with a sharp flake (an assumption: three times bare hands, as before)
  SOC.meatKcal = 1140; // kcal in a kg of raw game meat (USDA: antelope 114 per 100 g)
  SOC.herdYoung = cfg.adultHerds !== true; // antelope herds hold young and both sexes (off: every animal an adult of the kind's weight, the old rule)
  SOC.youngShare = cfg.youngShare ?? 0.25; // yearlings' share of an antelope herd (about 25% of an impala population; tested 0.1 and 0.4)
  SOC.forestPrey = cfg.forestPrey ?? 1000; // forest antelope where open-country herds cannot live, kg/km² (an assumption: 300-3,000; 0 = none, the old rule) // herds are shown in squares within this many of a hominin or hunter (1: its own and the eight around)
  SOC.preyRadius = cfg.preyRadius ?? 8; // squares within which a hunter's prey must live where it starts (an assumption)
  SOC.dexterity = cfg.dexterity === true; // an inherited precision of the hand (thumb and finger) scales flake knapping, cutting and digging with a flake (entry 135)
  SOC.dexMean = cfg.dexMean ?? 0.75; // the founders' mean (1 = the old rates; 0.5 = Rolian's in-between hand; 1 = Alba's human-like hand; an assumption)
  SOC.aversionDays = cfg.berryAversion ?? 0; // days a person refuses the berries it got sick on (entry 155; 0 = never learns in one trial, the old rule; an assumption, duration not measured)
  SOC.company = cfg.company ?? 0; // entry 160: strength of the pull of a lonely person back to where it last saw its own kind (0 = none, the old rule; an assumption)
  SOC.follow = cfg.follow ?? 0; // entry 161: pull toward own kind seen a little way off, harder the farther (0 = none, the old rule; an assumption)
  SOC.valleyRainMm = cfg.valleyRainMm ?? 1000; // FIX entry 451: was 0 ('as recorded'), which on a 365-day year pours about 50,000-90,000 mm; Pliocene Hadar 800-1,200 (Bonnefille et al. 2004)
  // (entry 229: millimetres of rain in a valley year, with --weather-year)
  SOC.petMm = cfg.petMm ?? 2000; // entry 229: potential evaporation, mm a year (central Afar about 2000, Copernicus 2024; Gona itself not found)
  SOC.soilCapMm = cfg.soilCapMm ?? (cfg.valley ? 180 : 120); // CORRECTED 24 Dec 2026 (the valley was 330, above every published figure): the Hadar
  // Formation floodplain paleosols are 'mostly Vertisols' (Campisano & Feibel), and plant-available water in the top metre of Vertisol profiles is
  // about 110-250 mm (FAO, citing Virmani et al. 1982), with central Ethiopian mapping over 0-150 cm giving a MEAN OF 122 mm (range 1-237).
  // 330 exceeded the top of that band by a third and was 2.7x the measured mean, while the model's own non-valley default of 120 matched it almost
  // exactly. 180 is the midpoint of the FAO band; both ends (120 and 250) should be run. entry 229: millimetres of plant-available water that one unit of soil moisture stands for (an assumption)
  SOC.clkRoot = (cfg.envClock ?? !!cfg.valley) || cfg.clkRoot ? 1 : 0; SOC.clkGrass = (cfg.envClock ?? !!cfg.valley) || cfg.clkGrass ? 1 : 0; SOC.clkLeaf = (cfg.envClock ?? !!cfg.valley) || cfg.clkLeaf ? 1 : 0; // entry 233: --env-clock sets all three; the parts can be tested alone
  SOC.envClock = (cfg.envClock ?? !!cfg.valley) ? 1 : 0; // entry 233 (off): slow environment rates on the valley year: roots about two years, grass about 12 weeks, young leaves weeks
  SOC.pans = (cfg.pans ?? !!cfg.valley) ? 1 : 0; // entry 240 (off): water stands only in low-lying pans, and lasts
  SOC.panShare = 0.03; SOC.panCatch = 10; SOC.panLossMm = 10; SOC.panMaxMm = 1000; // entry 240: 3% of land in pans, each fed by 10 squares' run-off, losing 10 mm a day, at most 1 m deep (assumptions)
  SOC.intakeRate = (cfg.intakeRate ?? !!cfg.valley) ? 1 : 0; // entry 239 (off): real feeding rates cap what one step can give
  // entry 249 fixes from the 14 Dec code audit, valley default (each can be set back for comparison)
  SOC.actPhys = !!(cfg.actPhysics ?? cfg.valley);
  SOC.passFix = !!(cfg.passFix ?? cfg.valley);
  SOC.mateHunger = !!(cfg.mateHunger ?? cfg.valley);
  SOC.mateCredit = !!(cfg.mateCredit ?? cfg.valley);
  SOC.giveHandful = !!(cfg.giveHandful ?? cfg.valley);
  SOC.starveSlow = +(cfg.starveSlow ?? (cfg.valley ? 0.2 : 0)) || 0;
  SOC.crocShare = +(cfg.crocShare ?? 0) || 0; if (SOC.crocShare > 0) SOC.crocSeed = (rnd() * 1e9) | 0; // --croc-share S (entry 259): share of river stretches with crocodiles (off = 0: all)
  // One setting per line (17 Dec 2026): these were on one long line, and a // comment in it silently switched off every setting after it.
  SOC.waterTrust = +(cfg.waterTrust ?? 0) || 0;
  SOC.waterRecall = +(cfg.waterRecall ?? 0) || 0;
  SOC.waterLasting = !!cfg.waterLasting;
  SOC.waterStrength = +(cfg.waterStrength ?? 0) || 0;
  SOC.ears = !!cfg.ears;
  SOC.fecesNet = !!cfg.fecesNet;
  SOC.leafSeason = !!cfg.leafSeason;
  SOC.earsAll = !!cfg.earsAll;
  SOC.infantPull = +(cfg.infantPull ?? 0) || 0;
  SOC.urine = !!cfg.urine;
  SOC.bandInfants = !!cfg.bandInfants; // --band-infants (entry 286)
  SOC.sweatFelt = !!cfg.sweatFelt; // --sweat-felt (entry 290)
  SOC.groomAct = !!cfg.groomAct; // --groom-act (entry 291)
  SOC.malaria = !!cfg.malaria; // --malaria (entry 303, illness.js)
  SOC.helminths = !!cfg.helminths; // --helminths (entry 303)
  SOC.snakes = !!cfg.snakes; // --snakes (entry 303)
  SOC.carcassDisease = !!cfg.carcassDisease; // --carcass-disease (entry 303)
  SOC.diseaseSeason = !!cfg.diseaseSeason; // --disease-season (entry 303)
  SOC.fallsReal = !!cfg.fallsReal; // --falls-real (entry 303)
  SOC.medicine = !!cfg.medicine; // --medicine (entry 329): bitter pith that clears worms, as chimpanzees use Vernonia
  SOC.smellMemory = !!cfg.smellMemory; // --smell-memory (entry 328): a scent brings back what that kind did for it before
  SOC.fruitKinds = !!cfg.fruitKinds; // --fruit-kinds (entry 327): several real kinds of fruit, each with its own taste, colour, scent and season
  SOC.gutKcal = !!cfg.gutKcal; // --gut-kcal (entry 326): the stomach empties at a steady rate of calories, not of grams
  SOC.waterCamp = !!cfg.waterCamp; // --water-camp (entry 322): water counts toward where to sleep, and the range draws in around it when dry
  SOC.outbreakSource = !!cfg.outbreakSource; // --outbreak-source (entry 318): an illness must come from an exposure, not from nowhere
  SOC.oneDecay = !!cfg.oneDecay; // --one-decay (entry 316): one rotting law for every substance
  SOC.branchFall = !!cfg.branchFall; // --branch-fall (entry 315): branches come down by the falling law, with the wind
  SOC.fallenFruit = !!cfg.fallenFruit; // --fallen-fruit (entry 313): ripe fruit falls to the ground instead of vanishing
  SOC.learnedEyes = !!cfg.learnedEyes; // --learned-eyes (entry 312): founders see labels (an ape upbringing we do not simulate), those born here see only light and colour
  SOC.orbital = !!cfg.orbital; // --orbital (entry 309): the slow wet-dry climate cycle
  SOC.orbitalPeriod = cfg.orbitalPeriod ?? 0; // 0 = the registered law value (precession, about 21,000 years)
  SOC.orbitalAmp = cfg.orbitalAmp ?? 0;
  SOC.orbitalPhase = cfg.orbitalPhase ?? 0; // where in the cycle a run begins (0 = the record's own level, rising)
  SOC.kinDistress = !!cfg.kinDistress; // --kin-distress (entry 307): heard distress of someone cared for is felt
  SOC.effortCounts = !!cfg.effortCounts; // --effort-counts (entry 306): effort at a place accumulates instead of each try being a fresh lottery
  SOC.cancer = !!cfg.cancer; // --cancer (entry 305, illness.js)
  SOC.shadeOnly = !!cfg.shadeOnly; // --shade-only (entry 304): the heat pull draws to shade only, not to water
  SOC.heatPullStart = cfg.heatPullStart ?? 0; // --heat-pull-start (entry 304, 0 = the registered law value)
  SOC.heatPullK = cfg.heatPullK ?? 0; // --heat-pull-strength (entry 304, 0 = the registered law value)
  SOC.parasites = !!cfg.parasites;
  SOC.materials = !!cfg.materials;
  SOC.laws = !!cfg.laws;
  SOC.lawsMask = cfg.lawsMask === undefined ? 1023 : +cfg.lawsMask; // --laws-mask (entry 294): areas under the laws
  SOC.soiling = !!cfg.soiling;
  SOC.sandStreams = +(cfg.sandStreams ?? 0) || 0;
  SOC.sandDays = +(cfg.sandDays ?? 120) || 120;
  SOC.waterRoots = +(cfg.waterRoots ?? 0) || 0;
  SOC.middayLog = !!cfg.middayLog;
  SOC.lightningReal = !!cfg.lightningReal;
  SOC.lightIgn = +(cfg.lightIgn ?? 0.01) || 0.01;
  SOC.treeHoleL = +(cfg.treeHoleLitres ?? 0) || 0;
  SOC.cgDensity = +(cfg.cgDensity ?? 2) || 2;
  SOC.feces = +(cfg.feces ?? 0) || 0; SOC.noises = !!cfg.noises; DUNG = null; URINE = null; // --feces T, --noises (entry 266)
  SOC.strikeSound = !!cfg.strikeSound; // --strike-sound (entry 265, off): stone strikes make sound; hearers turn to look
  SOC.homGut = +(cfg.homGut ?? 0) || 0; SOC.homGutShare = +(cfg.homGutShare ?? 0.05) || 0.05; // --hom-gut H, --hom-gut-share S (entry 264): a hominin stomach (off = 0)
  SOC.foodWaterKind = !!cfg.foodWaterKind; // --food-water-kind (entry 263, off): each food its own water content, plus metabolic water
  SOC.springs = +(cfg.springs ?? 0) || 0; // --springs K (entry 261): springs and seeps per 100 km2 on the valley sides (off = 0)
  SOC.treeHoles = +(cfg.treeHoles ?? 0) || 0; // --tree-holes D (entry 261): days a full tree hole holds rainwater (off = 0: no tree holes)
  SOC.waterPlaces = +(cfg.waterPlaces ?? 0) || 0; // --water-places N (entry 261): how many water places a person remembers (off = 0: one, the old rule)
  SOC.waterMemDays = +(cfg.waterMemDays ?? 0) || 0; // --water-mem-days D (entry 261): how long a water place is remembered (off = 0: the species' 60 days)
  SOC.waterHear = +(cfg.waterHear ?? 0) || 0; // --water-hear R (entry 261): a river is heard within R squares, seen or not (off = 0)
  SOC.croc = +(cfg.croc ?? 0) || 0; // --croc P (entry 257): crocodile strike chance per step at a river or lake (off = 0)
  SOC.sedgeRate = +(cfg.sedgeRate ?? 0) || 0; // --sedge-rate K (entry 256): kcal a minute from sedge corms at the water's edge (off = 0: the general root rate)
  SOC.oneVoice = !!cfg.oneVoice; // --one-voice (entry 255): silence against a sound is one choice (off)
  SOC.mateReady = +(cfg.mateReady ?? 0) || 0; // --mate-ready K (entry 253): no wish to mate when not ready (off = 0)
  SOC.bodyReserve = +(cfg.bodyReserve ?? 0) || 0; // --body-reserve F (entry 252): fat share of body weight; fat and lean reserve (off = 0)
  SOC.adaptiveReward = !!(cfg.adaptiveReward ?? cfg.valley);
  SOC.smallPreySense = !!(cfg.smallPreySense ?? cfg.valley);
  SOC.coverCut = +cfg.coverCut || 0; // entry 250 (off = 0): the cover a square needs for fruit and leaves (old 0.25 and 0.3)
  SOC.digNet = !!cfg.digNet; // entry 250 (off)
  SOC.drinkLitres = !!cfg.drinkLitres; // entry 250 (off)
  SOC.founderNursing = !!cfg.founderNursing; // entry 251 (off): starting mothers of young children are nursing and do not cycle
  SOC.diurnal = +(cfg.diurnalRange ?? (cfg.valley ? 12 : 0)) || 0; // entry 248b: the day's course of air temperature (valley default 12 C)
  SOC.bodyHeat = !!(cfg.bodyHeat ?? cfg.valley); // entry 248: body temperature and sweating (valley default)
  SOC.sunHeat = +cfg.sunHeat || 0; // entry 246 (off = 0)
  SOC.waterCool = cfg.waterCool ?? 6; // entry 246 (6 = the old rule)
  SOC.palRest = +(cfg.palRest ?? (cfg.valley ? 1.33 : 0)) || 0; // entry 244: valley default (travel is charged step by step, not twice)
  SOC.meatSame = !!(cfg.meatSame ?? cfg.valley); // entry 244: valley default
  SOC.foodWater = +(cfg.foodWater ?? (cfg.valley ? 0.55 : 0)) || 0; // entry 244: valley default, the middle of the measured range 0.2 (Hadza diet) - 0.9 (wild chimpanzee diet), tested at both ends
  SOC.workHeat = +cfg.workHeat || 0; // (off = 0): a working body makes heat, degrees of felt air per unit of metabolic rate above rest (docs/design/heat-and-defence.md)
  SOC.confront = !!cfg.confront; // (off): a hominin can go at a hunter beside it (docs/design/heat-and-defence.md)
  SOC.rateFruit = 12.2; SOC.rateLeaf = 7.8; SOC.rateRoot = 6.0; SOC.rateInsect = 2.8; // kcal a minute (entry 239; Kibale chimpanzees; roots and termites by hand: assumptions)
  SOC.soundSq = (cfg.soundSquare ?? !!cfg.valley) ? 1 : 0; // entry 238 (off): sound distances in the valley use 250 m squares
  SOC.thirstDays = +(cfg.thirstDays ?? (cfg.valley ? 5 : 0)) || 0; // entry 237 (off = 0)
  SOC.climbPhys = (cfg.climbPhysics ?? !!cfg.valley) ? 1 : 0; // entry 237 (off)
  SOC.nestM = 12; // entry 237: nest height in metres for --climb-physics (assumption; chimpanzee nests mostly 10-20 m)
  SOC.needWakes = (cfg.needWakes ?? !!cfg.valley) ? 1 : 0; // entry 237 (off)
  SOC.pregReal = +(cfg.pregReal ?? (cfg.valley ? 0.25 : 0)) || 0; // entry 237 (off = 0)
  SOC.walkSq = (cfg.walkSquare ?? !!cfg.valley) ? 1 : 0; // entry 236 (off): walking cost per valley square uses 250 m
  SOC.giveFair = (cfg.giveFair ?? !!cfg.valley) ? 1 : 0; // entry 235 (off): a gift of food is worth more to a smaller body
  SOC.leafCal = (cfg.leafCal ?? !!cfg.valley) ? 1 : 0; // entry 235 (off): tree leaves flush on the season's calendar, about a month before the rains
  SOC.weanCare = cfg.weanCare ? 1 : 0; // entry 233 (off): mothers feed their young only until weaning
  SOC.fixedHabit = cfg.fixedHabit ? 1 : 0; // entry 234 (off): DIAGNOSTIC PROBE, a fixed simple habit replaces the brain
  SOC.fireClock = (cfg.fireClock ?? !!cfg.valley) ? 1 : 0; // entry 232 (off): fire burns each square for about two steps, not thirty
  SOC.weatherYear = (cfg.weatherYear ?? !!cfg.valley) ? 1 : 0; // entry 229 (off): stretch the recorded Gona weather to the valley's real year
  SOC.mateChoice = !!cfg.mateChoice;
  SOC.daylight = !!cfg.daylight; // --daylight (26 Dec 2026): eyes and the sense of darkness follow the real light (LAWS.light)
  SOC.foundersKnow = !!cfg.foundersKnow; // --founders-know (26 Dec 2026): knowledge in built-in pulls goes to the founders only
  SOC.herdRound = !!cfg.herdRound; // --herd-round (entry 416): the leftover part of an animal is a chance of one more
  SOC.groundSabres = !!cfg.groundSabres; // --ground-sabres (entry 422, a test arm): Megantereon and Dinofelis do not climb
  SOC.alarmPull = cfg.alarmPull ?? 3; // its strength (an assumption, the pain scream's 3; tested 1.5-6)
  SOC.lossStress = !!cfg.lossStress; // --loss-stress (entry 426): missing and grief raise stress, as fear and pain do
  SOC.contactCall = !!cfg.contactCall; // --contact-call (entry 425): a young one missing its mother, or a mother her young, is pulled to cry
  SOC.keepClose = !!cfg.keepClose; // --keep-close (entry 436): a mother keeps each dependent young one (to 8) in her square, more so when afraid; a child keeps to her square
  SOC.childTrees = !!cfg.childTrees; // --child-trees (entry 434): a child learns the tree: only a clinging infant is taken up; older ones climb by choice, to their mother's tree, as play, copy a climb they see, and feel a branch swaying
  if (typeof VIS_ACT !== 'undefined') { if (SOC.childTrees) VIS_ACT.add(A_CLIMB); else VIS_ACT.delete(A_CLIMB); } // a climb is plain to see, and so is its result: it got up
  SOC.fallsCaused = !!cfg.fallsCaused; // --falls-caused (entry 433): no fall dice; a sleeper falls when its sleep turns to dreaming (slack muscles) out on a single limb, hurt by the height; it wakes to a hunter unless in deep sleep. Needs --real-trees
  SOC.realTrees = !!cfg.realTrees; // --real-trees (entry 432): an ape sits on a real limb of a real tree; a hunter reaches it only if the limb holds it near enough
  SOC.alarmCall = !!cfg.alarmCall; // --alarm-call (entry 421): an inborn call at a hunter in sight; a stalker called at gives up
  SOC.surprise = !!cfg.surprise; // --surprise (entry 420): a stalking hunter does not go at prey that has seen it, and moves elsewhere
  SOC.duskTree = !!cfg.duskTree; // --dusk-tree (entry 418): at falling light, a grown ape on the ground is drawn to the nearest climbable tree
  SOC.moveTogether = cfg.moveTogether ?? 0; // --move-together W (entry 417): primates move as one by local pulls
  SOC.companyKm = cfg.companyKm ?? 0; // --company-km (entry 415): company comforts by closeness
  SOC.mob = !!cfg.mob; // --mob (entry 414)
  SOC.chargeRetreat = !!cfg.chargeRetreat; // --charge-retreat (entry 414)
  SOC.fairPick = !!cfg.fairPick; // --fair-pick (entry 414): every animal in reach equally likely to be the one a hunter meets
  SOC.helpCry = !!cfg.helpCry; // --help-cry (entry 412): the urge to go to a friend's cry
  SOC.hurtRetreat = !!cfg.hurtRetreat; // --hurt-retreat (entry 412)
  SOC.soloHunt = !!cfg.soloHunt; // --solo-hunt (entry 412)
  SOC.orient = !!cfg.orient; // --orient (entry 411): the orienting reflex
  SOC.stillHidden = !!cfg.stillHidden; // --still-hidden (entry 411)
  SOC.nestShare = !!cfg.nestShare; // --nest-share (entry 411)
  SOC.attackScream = !!cfg.attackScream; // --attack-scream (27 Dec 2026, entry 410): seized or bitten, it calls at the top of its voice
  SOC.giveUp = !!cfg.giveUp; // --give-up (27 Dec 2026, off): leave a spot that has stopped paying (LAWS.forage; Charnov 1976)
  SOC.hungerLaw = !!cfg.hungerLaw; // --hunger-law (27 Dec 2026, off): a stomach damps hunger only once well filled, and less when the store is low (LAWS.hunger)
  SOC.duskNest = !!cfg.duskNest; // --dusk-nest (26 Dec 2026): the light, not tiredness, sends an ape up a tree, and safety outranks eating after dark // --mate-choice (entry 393, off): attraction, not bond alone - it falls between those who grew up together (Pusey 1980) and rises toward an older female (Muller et al. 2006)
  SOC.patchyRain = !!cfg.patchyRain; // --patchy-rain (off): the day's recorded rain falls in moving storm cells, not on all 48,000 squares at once (weather.js)
  SOC.stormCellKm = cfg.stormCellKm ?? 10; // how wide a storm cell is, km (about 10 km across by radar; East African systems mostly under 400 km2; an assumption for Gona)
  SOC.stormSpeedMs = cfg.stormSpeedMs ?? 13; // how fast the cells travel, m/s (13 by radar in a dry climate; an assumption for Gona)
  SOC.stormCover = cfg.stormCover ?? 0.27; // share of the rained-on ground under a cell (convective cores 27% of the rain area over the tropics: Schumacher & Houze 2003)
  SOC.stormBg = cfg.stormBg ?? 0.244; // rain between the cells, as a share of the cell's rate (convective rate 4.1 times the stratiform one: same)
  SOC.digSoil = cfg.digSoil ?? 0; // entry 227 (off = 0): bare-hand digging chance falls on dry ground, by the square's own soil moisture
  SOC.digBare = cfg.digBare ?? 0.15; // chance a bare-handed dig for roots succeeds (an assumption, entry 175 tested 0.4)
  SOC.fidelity = cfg.fidelity ?? 0;
  SOC.emptyEat = cfg.emptyEat ?? 0; // entry 220 (off = 0): extra effort cost of an eat step that finds nothing
  SOC.hungerMate = cfg.hungerMate ?? 0; // entry 218 (off = 0): how much hunger lowers the pull to mate (full at starvation, nil above 70% energy)
  SOC.hungerSearch = cfg.hungerSearch ?? 0; // entry 216 (off = 0): the pull to keep walking the same way while hungry with no food in sight
  SOC.lookWalking = !!cfg.lookWalking; // --look-walking (entry 364): a neck that turns while walking, not only while standing still
  SOC.crossAlarm = !!cfg.crossAlarm; // --cross-alarm (entry 357): danger learned from seeing ANOTHER species hurt or killed (off by default)
  SOC.thirstSearch = +(cfg.thirstSearch ?? 0) || 0; // --thirst-search K (entry 351): the thirst twin of --hunger-search (off = 0)
  SOC.dryWork = !!cfg.dryWork; // --dry-work (entry 352): a body short of water does a given piece of work at a higher cost (off by default)
  SOC.fatF = cfg.fatF ?? 1; // entry 213 (off = 1): how many times as many days of reserve a female's energy store holds
  SOC.fertCond = cfg.fertCond ?? 0; // entry 208 (off by default): a female's chance of conceiving rises with her month-average energy, from 0 at 45 to full at this value
  SOC.condDays = cfg.condDays ?? 30;
  SOC.thinBirth = cfg.thinBirth ?? 0; // with fertCond: how many times more dangerous a birth is for a mother with no energy reserve (0 = as before)
  SOC.feedAdult = cfg.feedAdult ?? 0; // controlled arm (entry 207): the pull for a grown person to feed a starving grown female, 0 = nobody does (as apes: not shown)
  SOC.mateBonus = cfg.mateBonus ?? 1; // the reward a brain gets for a mating, as a multiple of the old size (entry 200: one try in 25 finds a partner and the reward is large, so the average try pays more than a meal)
  SOC.yearMean = cfg.yearMean ?? 1; // all plant foods grow by this multiple every year (1 = as before; a test of how much the supply limits survival)
  SOC.yearSwing = cfg.yearSwing ?? 0; // good and bad years: the spread (CV) of one yearly growth factor on all plant foods (0 = every year the same)
  YMY = -1; // forget the last year's factor on a new world // entry 190: strength of the pull back toward one's own centre of activity (0 = off; an assumption)
  SOC.hfTau = cfg.hfTau ?? 30; // days over which that centre follows where the person has been (an assumption)
  SOC.seekGain = cfg.seekGain ?? 1; // entry 182: strength of the hungry pull toward seen food (1 = the old strength; an assumption)
  SOC.starve = cfg.starve ?? 0; // entry 173: strength of the starvation override (0 = off, the old rule; an assumption)
  SOC.starveAt = cfg.starveAt ?? 30; // the energy %, below which it acts
  SOC.traces = cfg.traces === true; // entry 168: place memory as traces (off = the old one-slot memory of a place with plants)
  SOC.traceK = cfg.traceK ?? 0.1;
  SOC.traceTau = cfg.traceTau ?? 120;
  SOC.traceMax = cfg.traceMax ?? 6;
  SOC.followCap = cfg.followCap ?? 99; // entry 163: the follow pull stops once others are seen in this many of the 8 directions (99 = never, the old rule; an assumption)
  SOC.passCd = cfg.passCd ?? 4; // steps a hunter leaves a hominin alone after passing it by (entry 152; 4 = the old retry within the hour; an assumption, no source for its length)
  SOC.homTry = cfg.homTry ?? 1; // the share of a hunter's tries at a hominin that go ahead (entry 151; 1 = all, the old rule)
  SOC.valleyPrey = cfg.valleyPrey === true; // the prey map's level is per km2 and a valley square is 0.0625 km2, not 9 (entry 148; off = the old, 144 times too much prey)
  SOC.kidPull = cfg.kidPull ?? 1; // a multiplier on the child's pull to stay near its carers (entry 146; 1 = as before; the strengths 3 and 1.5 are assumptions)
  SOC.noBigAtk = cfg.noBigAtk === true; // hominins do not attack prey heavier than SOC.maxPreyKg (entry 144; the sim already gave them no chance of bringing it down, but the attempt still hurt them)
  SOC.homAvoid = cfg.homAvoid === true; // hunters pass up hominins as their real kinds do (leopard 0.55, spotted hyena 0.03 of their share of available prey)
  SOC.atkHom = cfg.atkHom ?? (cfg.valley ? 0.18 : 0.6); // valley (entry 244): 4 of 22 leopard encounters with Taï chimpanzees fatal (Boesch 1991), 9-18% of attacks; // a hunter's base success per attack on a hominin (same as other prey, 0.6, until tuned against the measured rate)
  SOC.atkHomEasy = cfg.atkHomEasy ?? (cfg.valley ? 0.35 : 0.9); // valley (entry 244): an assumption, the top of the measured 9-35% (gelada 1 kill in 3 attempts); // the same on a sleeping or young hominin
  SOC.realDens = cfg.realDensities === true; // hunters at real densities near people, no rescue floor or caps (plan item 29)
  SOC.huntRecord = cfg.huntRecord === true; // --hunt-record (entry 494): hunts fail as often as in the field, and walking and chasing cost a hunter
  SOC.walkOut = cfg.walkOut === true; // --walk-out (entry 493): an ape that walks beyond the window has left, instead of meeting a wall
  SOC.expect = cfg.expect === true; // --expect (entry 492): it learns what usually follows from what it does, and is puzzled when that fails
  SOC.comeDown = cfg.comeDown === true; // --come-down (entry 485): what lies on the ground is used on the ground
  SOC.birthSex = cfg.birthSex === true; // --birth-biology (entry 484): sex from the father's sperm; twins from two eggs or one that split
  SOC.founderMix = cfg.founderMix === true; // --founder-mix (entry 484): more grown females than males among the founders, as in a wild community
  SOC.herdsSpread = cfg.herdsSpread === true; // --herds-spread (entry 481): animals over what their ground can feed walk on to ground with room
  SOC.thirstDraws = cfg.thirstDraws === true; // --thirst-draws (entry 480): water draws a hunter in step with its thirst
  SOC.hunterHeat = cfg.hunterHeat === true; // --hunter-heat (entry 480): a female hunter is ready to mate about a week in a cycle, between litters, not always
  SOC.seeHerds = cfg.seeHerds === true; // --see-herds (entry 480): herds kept as weights are seen, not only those drawn beside a hunter or an ape
  SOC.restOwn = cfg.restOwn === true; // --rest-own-kind (entry 480): a tired hunter is drawn to its own kind only, and only if it lives in groups
  SOC.ownSquare = cfg.ownSquare === true; // --own-square (entry 479): an ape sees a hunter that shares its own square
  SOC.lifeFirst = cfg.lifeFirst === true; // --life-first (entry 478): afraid with a hunter in view, getting to safety outweighs ordinary wants
  SOC.looksToMother = cfg.looksToMother === true; // --looks-to-mother (entry 476): a young one beside its mother takes its fear of what it sees from her
  SOC.sightFrightens = cfg.sightFrightens === true; // --sight-frightens (entry 475): seeing a hunter raises fear
  SOC.cleanMiss = cfg.cleanMiss === true; // --clean-miss (entry 474): a failed attack on a hominin may leave it unhurt
  SOC.fearFades = cfg.fearFades === true; // --fear-fades (entry 467): alarm at a harmless kind of animal wears off with harmless meetings
  SOC.mounds = cfg.termiteMounds === true && !!cfg.valley; // --termite-mounds (entry 514): real mounds, whose termites come up with the rains
  SOC.emptyBelly = cfg.emptyBelly === true; // --empty-belly (entry 512): an empty stomach is felt as hunger even when the body's store is good
  SOC.proteinHunger = cfg.proteinHunger === true; // --protein-hunger (entry 511): a body short of protein feels it, and wants the foods that give it
  SOC.foodKinds = cfg.foodKinds === true; // --food-kinds (entry 510): roots of four kinds, and every kind of fruit and root fills the stomach by its own measured food value
  SOC.foodChoice = cfg.foodChoice === true; // --food-choice (entry 509): each ape picks among the foods here by its own tongue and what each has given it
  SOC.fruitSeasons = cfg.fruitSeasons === true; // --fruit-seasons (entry 508): each kind of fruit ripens in its own time
  SOC.fireLine = cfg.fireLine === true; // --fire-line (entry 507): a grass fire is a line that passes a spot once
  SOC.youngBody = cfg.youngBody === true; // --young-body (entry 504): mouth by size, teeth and legs by age
  SOC.apeMemory = cfg.apeMemory === true; // --ape-memory (entry 502): many places, two memories of each
  SOC.foundersRange = cfg.foundersRange === true; // --founders-range (entry 502): founders start knowing the woods of their own ground
  SOC.foundersWater = cfg.foundersWater === true; // --founders-water (entry 466): founders start remembering their nearest lasting water
  SOC.emptyPatch = cfg.emptyPatch === true; // --empty-patch (entry 466): a spot that gives nothing at all is left, however poor the usual
  SOC.thirstJourney = cfg.thirstJourney === true; // --thirst-journey (entry 465): thirst pulls as hard toward remembered water as toward water beside it
  SOC.viableBirth = cfg.viableBirth === true; // --viable-birth (entry 464): a young one far enough on is born, not lost, when its mother starves
  SOC.thirstFast = cfg.thirstFast === true; // --thirst-fast (entry 464): thirst puts an ape off its food
  SOC.stomachVolume = cfg.stomachVolume === true; // --stomach-volume (entry 463): a fuller stomach empties faster, up to a day's ceiling
  SOC.smallGame = cfg.smallGame === true; // --small-game (entry 461): rats, hares and dik-dik hiding on the land, at counted densities
  SOC.slipCatch = cfg.slipCatch === true; // --slip-catch (entry 460): a sleeper that slips wakes and grabs
  SOC.stayByKill = cfg.stayByKill ?? 0; // --stay-by-kill K (entry 458): a hunter with meat left keeps to its kill
  SOC.walkIn = cfg.huntersWalkIn === true && SOC.realDens && !!cfg.valley && !!cfg.openValley; // --hunters-walk-in (entry 457): no hunter appears; they live on the land, and come and go over its edge
  SOC.densMul = cfg.densMul ?? 1; // all hunter densities times this (sensitivity; the extinct kinds' densities are assumptions)
  SOC.treeMin = cfg.treeMin ?? (cfg.realTrees ? TREES.minCover : 0.4); // the cover a square needs for a hominin to climb a tree in it. 0.4 had no source; with --real-trees a square can be climbed wherever it holds a tree (src/trees.js), as savanna chimpanzees nest in open woodland
  SOC.nestPull = cfg.nestPull ?? 1; // times the dusk pull to climb
  SOC.roostHunt = cfg.roostHunt === true; // --roost-hunt (entry 523): in the dark a leopard is not put off an ape in a tree by being seen; the ape cannot get away
  SOC.soundWakes = cfg.soundWakes === true; // --sound-wakes (entry 522): a loud enough sound wakes a sleeper, a voice as much as thunder
  SOC.needCompany = cfg.needCompany === true; // --need-company (entry 521): loneliness grows over waking hours alone, not over a week
  SOC.wholeKill = cfg.wholeKill === true; // --whole-kill (entry 528): a hunter eats the organs, skin and thin bones of a kill as well as its flesh, less of a big one
  SOC.needPulls = cfg.needPulls === true; // --need-pulls (entry 527): water, food and a mate in sight draw an ape by its need alone, and not while it has the same at hand
  SOC.stayClose = cfg.stayClose === true; // --stay-close (entry 525): a mother and the young that depends on her pull at each other in full as soon as they are parted, she waits for it, and losing each other is felt at once
  SOC.clearLine = cfg.clearLine === true; // --clear-line (entry 524): plants stand in the way of every line of sight; where another is, is known only if seen, heard, or remembered
  SOC.farCall = cfg.farCall === true; // --far-call (entry 521): out of touch, it may call and ask; others may answer; it may go to the voice
  SOC.bodyClock = cfg.bodyClock === true; // --body-clock (entry 519): an inner clock holds sleep through the dark; by day a nap ends with its cycle
  SOC.nightWakings = cfg.nightWakings === true; // --night-wakings (entry 455): a sleep cycle ends in a brief waking, eyes and ears open
  SOC.darkSight = cfg.darkSight === true; // --dark-sight (entry 456): how far an eye sees by the light and the size of the thing
  SOC.footsteps = cfg.footsteps === true; // --footsteps (entry 453): a stalker's last creep can be heard, by what lies underfoot
  SOC.leafLitter = cfg.leafLitter === true; // --leaf-litter (entry 450): shed leaves land on the ground and lie there until they rot
  SOC.dangerPlaces = cfg.dangerPlaces === true; // --danger-places (entry 446): remembering where it was frightened
  SOC.guessDensMul = cfg.guessDensMul ?? 1; // --guess-dens-mul (entry 443): the extinct hunters' stand-in densities times this
  SOC.valleySpeed = cfg.valleySpeed ?? 12; // valley only: multiplies every kind's speed in squares per step (see sim.js)
  // squares around each hominin that hold their real share of hunters. The zone is a DISTANCE, about 4.5 km (the globe's 3x3 squares, entry
  // 133), so it is given in squares of the world in use: 1 on the globe, 18 in the valley's 250 m squares. BUG FIXED 27 Dec 2026 (entry 407):
  // it was 1 everywhere unless --dens-zone was typed, and the real-world preset never typed it, so in the valley hunters were held within
  // 250 m of each hominin, any hunter more than about 1 km from all of them was set aside, and newcomers walked in right beside them.
  SOC.densZone = cfg.densZone ?? (cfg.valley ? 18 : 1);
  SOC.densTau = cfg.densTau ?? 5; // days over which a gap in the number of hunters is filled by newcomers (an assumption)
  SOC.rescue = cfg.rescue !== false; // newcomers from the wider population when a hunter kind is rare (off: the old closed world)
  SOC.rescueRate = cfg.rescueRate ?? 1; // newcomers a life-year while rare (an assumption)
  SOC.newMating = cfg.oldMating !== true; // off: the old mating rule (B1, B7)
  SOC.maleWaitH = cfg.maleWait ?? 1; // hours before a male hominin can mate again (an assumption)
  SOC.vicarGene = cfg.oneSocialGene !== true; // off: one gene for copying and for feeling others' pain and fear (the old rule)
  SOC.temper = cfg.temperament !== false; // off: everyone equally fearful (the old rule)
  SOC.pcare = cfg.parentalCare !== false; // off: every parent equally moved by its own young's hunger (the old rule)
  SOC.flight = cfg.oldFlight !== true; // off: hominins only walk away from a hunter they see (the old rule)
  SOC.kleiber = cfg.bodyScaling !== false; // off: hominins need as much food as a full-sized forager (the old rule)
  SOC.grassEye = !!cfg.grassEye; // on: people and hominins see grass as food (the old rule, for comparison)
  SOC.loss = cfg.lossResume !== false; // off: a mother who loses her baby waits the full nursing time anyway (the old rule)
  SOC.resume = (cfg.resumeDays === undefined ? 74 : Number(cfg.resumeDays)) / 365; // days until she can conceive again (45–94)
  SOC.lust = cfg.lust === undefined ? 2 : Number(cfg.lust); // inborn pull toward a ready partner (research log entry 20: tested at 1 and 3)
  SOC.leaves = cfg.leaves !== false; // off: early hominins get nothing from leaves, as modern people (for comparison)
  SOC.trees = cfg.trees !== false; // off: early hominins sleep on the ground (for comparison)
  SOC.shield = !!cfg.shield; // on: the old rule that predators cannot take the founding generation's young
  SOC.shelter = cfg.shelter !== false; // off: branches cannot be heaped up into a shelter (the old world)
  SOC.care = cfg.care !== false; // off: only parents and grandmothers feed a child, and children are not drawn to stay close
  SOC.home = cfg.homeland !== false; // off: the band starts anywhere warm enough near fresh water (the old rule)
  food = new Float32Array(W * H);
  ag = [];
  tick = 0;
  updateClimate();
  hist = [];
  logs = [];
  LOGW.length = 0;
  LOGWHO = null;
  events = [];
  SIBS = [];
  kills = [0, 0, 0, 0];
  fished = 0;
  deaths = {};
  LEFT.length = 0;
  killKg = {};
  eatKg = {};
  firsts = {};
  DONE = {};
  WATCHN = 0;
  WATCHB = 0;
  TOGETHER = 0;
  maxGen = 0;
  nLessons = 0;
  over = false;
  sel = null;
  RETINA = !!cfg.retina;
  for (const L of LG) for (const k in L) delete L[k];
  for (const k in DL) delete DL[k];
  makeTerrain();
  updateClimate(); // again, now that the land has heights
  for (let i = 0; i < W * H; i++)
    // the world starts as an established landscape, with grass already grown where it can grow
    food[i] =
      rock[i] || pit[i]
        ? 0
        : water[i]
          ? rnd() * 0.5
          : (0.35 + rnd() * 0.5) * TF[ter[i]] * Math.min(1, growthAt(i) + 0.2);
  initWeather();
  // --springs K (entry 261): groundwater springs and seeps. Springs kept flowing at Olduvai through the driest times around 1.8 Ma and
  // are thought to have been widespread in the East African Rift (Cuthbert & Ashley 2014); desert baboons drink at seeps (Kuiseb).
  // Springs rise where ground water meets a slope: here on land squares among the steepest fifth of the valley's slopes, K per
  // 100 km2 (1,600 squares; an assumption: no count for the Pliocene Awash). They never dry; crocodiles do not live in them.
  SPRING = null;
  if (SOC.springs > 0) {
    const n = W * H, sl = new Float32Array(n), vals = [];
    SPRING = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      if (water[i] || salt[i] || rock[i]) continue;
      const x = i % W, y = (i / W) | 0;
      let s = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const Y = y + dy; if (Y < 0 || Y >= H) continue; s = Math.max(s, Math.abs(alt[idx(x + dx, Y)] - alt[i])); }
      sl[i] = s; vals.push(s);
    }
    vals.sort((p, q) => p - q);
    const cut = vals[Math.floor(vals.length * 0.8)] || 0, cand = [];
    for (let i = 0; i < n; i++) if (!water[i] && !salt[i] && !rock[i] && sl[i] >= cut && sl[i] > 0) cand.push(i);
    const want = Math.round((SOC.springs * n) / 1600);
    for (let k = 0; k < want && cand.length; k++) { const j = (rnd() * cand.length) | 0; SPRING[cand[j]] = 1; cand.splice(j, 1); }
    if (globalThis.__WS) globalThis.__WS.springsPlaced = want; // diagnostic only
  }
  // --sand-streams C (entry 276, off = 0): seasonal sandy stream beds along the valley's own drainage lines: every land square that drains
  // (by steepest descent on the height map) at least C squares of land and is not already river. Real dry-country streams are sand-bedded
  // and flow only after rain (Kenyan luggas, the Tiva); chimpanzees at Semliki dig wells by hand in dry sandy riverbeds (91 along 950 m:
  // Hunt & McGrew 2002 and later Semliki studies). C is an assumption (400 squares = 25 km2).
  SAND = SUB = SEEP = null;
  if (SOC.sandStreams > 0) {
    const n = W * H, acc = new Float32Array(n).fill(1), ord = [];
    for (let i = 0; i < n; i++) if (!water[i] && !salt[i]) ord.push(i);
    ord.sort((p, q) => alt[q] - alt[p]);
    for (const i of ord) {
      const x = i % W, y = (i / W) | 0;
      let lo = -1, la = alt[i];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const Y = y + dy; if ((!dx && !dy) || Y < 0 || Y >= H) continue; const j = idx(x + dx, Y); if (alt[j] < la) { la = alt[j]; lo = j; } }
      if (lo >= 0) acc[lo] += acc[i];
    }
    SAND = new Uint8Array(n); SUB = new Float32Array(n); SEEP = new Uint16Array(n);
    let k = 0;
    for (const i of ord) if (acc[i] >= SOC.sandStreams && !rock[i]) { SAND[i] = 1; k++; }
    if (globalThis.__WS) globalThis.__WS.sandSquares = k; // diagnostic only
  }
  TH = SOC.treeHoles > 0 ? new Float32Array(W * H) : null;
  // On the real Earth the rains, not a rule of thumb by latitude, decide where forests and deserts are:
  // let the weather run for a year first (the Sahara dries, the Congo stays wet), and grow the land
  // from what that year was like.
  MOISTY = null;
  if (SOC.earth) {
    tree = null;
    const m = new Float32Array(W * H);
    for (let k = 0; k < 3 * TY; k++) {
      tick++;
      updateClimate();
      updateWeather();
      if (k >= 2 * TY) for (let i = 0; i < W * H; i++) m[i] += MOIST[i] / TY;
    }
    tick = 0;
    updateClimate();
    MOISTY = m;
    for (let i = 0; i < W * H; i++)
      if (!water[i] && ter[i] === 0 && m[i] < DRYLAND && alt[i] < 1.2 && meanTemp(i) > 8) {
        ter[i] = 1; // desert: sand and bare ground
        food[i] *= 0.3;
      }
  }
  initForest();
  initDiet();
  if (typeof initPreyMap === 'function') initPreyMap(); // (guarded: a cached old page may not load preymap.js)
  initItems();
  initTalk();
  initFire();
  for (let i = 0; i < W * H; i++) food[i] *= 1 - 0.35 * tree[i]; // little grass grows in the shade of trees
  const n = clamp(cfg.people ?? 25, 2, 200), // a band or community: foragers' bands 20–40; chimpanzee communities about 30–80, Ngogo near 200
    nh = clamp(cfg.herbivores ?? 20, 0, 40),
    np = clamp(cfg.predators ?? 6, 0, 12),
    nf = clamp(cfg.fish ?? 24, 0, 60),
    inst = true;
  NID = 0;
  spawn(0, n, inst);
  if (cfg.band !== false) makeBand();
  raisedHere(ag);
  spawn(1, nh, inst);
  EDGEK = []; EDGESQ = null;
  if (SOC.walkIn) huntersOfTheLand(Array.from({ length: W * H }, (_, i) => i));
  else spawn(2, np, inst);
  spawn(3, nf, inst);
  // Extra founders for a fair comparison of community sizes (cfg.extraPeople): the world is built exactly as it would be
  // with the base band, then the extra founders join it from the separate random stream (state.js), beside the others.
  const extra = clamp(cfg.extraPeople ?? 0, 0, 175);
  if (extra > 0) {
    USE2 = true;
    const before = ag.length;
    spawn(0, extra, inst);
    const added = ag.slice(before).filter((a) => a.sp === 0),
      base = ag.slice(0, before).filter((a) => a.sp === 0),
      c = base[0] || added[0];
    for (const a of added) {
      for (let k = 0; k < 30; k++) {
        const x = (c.x + Math.round((rnd() - 0.5) * 8) + W) % W,
          y = clamp(c.y + Math.round((rnd() - 0.5) * 8), 0, H - 1);
        if (!water[idx(x, y)]) {
          a.x = x;
          a.y = y;
          break;
        }
      }
    }
    if (cfg.band !== false) makeBand(added);
    USE2 = false;
  }
  // --bands N (entry 500; the owner, 31 Dec 2026: "neighbouring band"): more bands of the same size, each on ground of its own, made last and from the
  // separate random stream, so the first band, the animals and the land are the same as with one. a.band is for the record: no ape is told its band.
  for (const a of ag) if (a.sp === 0) a.band = 0;
  const nbands = Math.round(clamp(cfg.bands ?? 1, 1, 4));
  if (nbands > 1) {
    USE2 = true;
    const mid = (L) => [L.reduce((t, a) => t + a.x, 0) / L.length, L.reduce((t, a) => t + a.y, 0) / L.length], camps = [mid(ag.filter((a) => a.sp === 0))];
    for (let b = 1; b < nbands; b++) {
      const c = nextCamp(camps, cfg.bandDist ?? 40);
      if (!c) { log('There is no ground in this land for another band.'); break; }
      used('bands');
      camps.push(c);
      const before = ag.length;
      spawn(0, n, inst);
      const added = ag.slice(before).filter((a) => a.sp === 0);
      for (const a of added) {
        a.band = b; a.x = c[0]; a.y = c[1];
        for (let k = 0; k < 30; k++) { const x = clamp(c[0] + Math.round((rnd() - 0.5) * 8), 0, W - 1), y = clamp(c[1] + Math.round((rnd() - 0.5) * 8), 0, H - 1); if (!water[idx(x, y)] && !rock[idx(x, y)]) { a.x = x; a.y = y; break; } }
      }
      if (cfg.band !== false) makeBand(added);
      raisedHere(added);
    }
    USE2 = false;
  }
  const tally = (sp) =>
    KINDS.map((K, k) => [K, ag.filter((a) => a.k === k).length])
      .filter(([K, c]) => K.sp === sp && c)
      .map(([K, c]) => c + ' ' + (c > 1 ? plural(K.n) : K.n).toLowerCase())
      .join(', ');
  log(
    'The world begins with ' +
      n +
      (cfg.band !== false ? ' people, a band of families of all ages; ' : ' adults (a small band); ') +
      (tally(1) || 'no plant-eaters') +
      '; ' +
      (tally(2) || 'no hunters') +
      '; and ' +
      nf +
      ' fish in the seas, lakes and rivers. There are mountains, forests, pits and bushes of red berries, some of them poisonous to eat. Every creature starts with a blank mind and only what its kind is born with.'
  );
}

// What the founders of a band bring from a childhood we do not simulate
function raisedHere(L) {
  knowsFoods(L);
  { const A = L.filter((a) => a.sp === 0); if (A.length) knowsWoods(A, A.reduce((t, a) => t + a.x, 0) / A.length, A.reduce((t, a) => t + a.y, 0) / A.length); }
  if (SOC.fearFades) for (const a of L) if (a.sp === 0 && a.age < a.S.mat * a.S.wn) a.famOld = 0; // founders still at the breast have it to learn
  // --founders-water (entry 466; the owner, 26 Dec 2026: only the founders start knowing). They stand for apes who grew up here, yet none knew where any water
  // was, and one died of thirst on day 4 about a kilometre from it. Each weaned founder starts remembering the lasting fresh water nearest to it,
  // as a place it has known for a year. No one born here is given it.
  if (SOC.foundersWater && SOC.waterPlaces > 0)
    for (const a of L) {
      if (a.sp !== 0 || a.age < a.S.mat * a.S.wn) continue;
      let best = -1, bd = Infinity;
      for (let i = 0; i < W * H; i++) if (water[i] && !salt[i]) { const d = Math.hypot((i % W) - a.x, ((i / W) | 0) - a.y); if (d < bd) { bd = d; best = i; } }
      if (best < 0) continue;
      used('foundersWater');
      addWaterPlace(a, best % W, (best / W) | 0, 1);
      a.wp[a.wp.length - 1].f = tick - TY;
      a.mw = { x: best % W, y: (best / W) | 0 };
      a.mwT = tick;
    }
}
// --food-choice (entry 509): grown founders have eaten these foods for years, so they start with what each gives at its measured pace. Nobody born here is given it.
function knowsFoods(L) {
  if (!SOC.foodChoice) return;
  for (const a of L) {
    if (a.sp !== 0 || a.age < a.S.mat * a.S.wn) continue;
    a.like = { root: SOC.rateRoot / SOC.rateFruit, leaf: SOC.rateLeaf / SOC.rateFruit, insect: SOC.rateInsect / SOC.rateFruit, meat: 1, fruit: 1 };
    for (const k of LAWS.fruitKinds) a.like[k] = 1;
    for (const k of LAWS.rootKinds) { a.like[k] = (k === 'sedgeCorm' && SOC.sedgeRate > 0 ? SOC.sedgeRate : SOC.rateRoot) / SOC.rateFruit; a.like['dug ' + k] = chewPace(LAWS.subst[k]) / SOC.rateFruit; }
  }
}
// --founders-range (entry 502): grown founders have fed on this ground for years, yet not one knew a place to eat. Each weaned founder starts knowing where the woods stand
// within a band's range of its camp: the ground, not what hangs there today. The more wooded, the stronger. Nobody born here is given it.
const RANGE_SQ = 17.9; // squares: a circle of 63 km2, the savanna chimpanzees of Fongoli (entry 499's target)
function knowsWoods(L, x0, y0) {
  if (!SOC.foundersRange || !SOC.traces) return;
  const P = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = idx(x, y);
      if (!water[i] && !rock[i] && tcap[i] > 0.05 && Math.hypot(x - x0, y - y0) <= RANGE_SQ) P.push({ x, y, s: Math.min(1, tcap[i]) });
    }
  P.sort((p, q) => q.s - p.s);
  const keep = [];
  for (const p of P) if (!keep.some((q) => Math.hypot(q.x - p.x, q.y - p.y) <= 1.5)) keep.push(p);
  for (const a of L)
    if (a.sp === 0 && a.age >= a.S.mat * a.S.wn) { used('foundersRange'); a.tr = keep.slice(0, placesHeld()).map((p) => ({ x: p.x, y: p.y, s: p.s })); }
}
// Ground for another band (--bands): dry land at least D squares from every other camp and as near to that as can be, fresh water within a kilometre,
// 12 squares from the edges, and as wooded round about as the first band's own (or the most wooded there is)
function nextCamp(camps, D) {
  const wood = (x, y) => { let t = 0, n = 0; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const X = x + i, Y = y + j; if (X >= 0 && X < W && Y >= 0 && Y < H) { t += tree[idx(X, Y)]; n++; } } return t / n; };
  const home = wood(Math.round(camps[0][0]), Math.round(camps[0][1])), L = [];
  for (let y = 12; y < H - 12; y++)
    for (let x = 12; x < W - 12; x++) {
      const i = idx(x, y);
      if (water[i] || rock[i] || pit[i]) continue;
      const far = Math.min(...camps.map((c) => Math.hypot(c[0] - x, c[1] - y)));
      if (far < D) continue;
      let wet = false;
      for (let j = -4; j <= 4 && !wet; j++) for (let k = -4; k <= 4; k++) if (water[idx(x + k, y + j)] && !salt[idx(x + k, y + j)]) { wet = true; break; }
      if (wet) L.push({ x, y, far, w: wood(x, y) });
    }
  if (!L.length) return null;
  const ok = L.filter((s) => s.w >= home), P = ok.length ? ok.sort((p, q) => p.far - q.far) : L.sort((p, q) => q.w - p.w);
  const s = P[(rnd() * Math.min(20, P.length)) | 0];
  return [s.x, s.y];
}
// The first people are a band, as foragers lived: families of all ages — about a third children, a few
// teenagers, adults in couples, and a few elders — rather than a handful of young adults alone (Kelly
// 2013; bands of 20–40, rarely fewer than two or three families). Each child has its mother in the
// band. Their minds are as blank as everyone's; only their bodies' ages differ.
function makeBand(ppl = ag.filter((a) => a.sp === 0)) {
  const n = ppl.length,
    S = ppl[0].S,
    // ages are set for modern foragers and scaled to the kind's own life history (early hominins grow up
    // and age faster), and nobody starts older than its own lifespan
    yr = TY * (S.mat / (12 * TY)),
    nE = Math.round(SOC.founderElders * n), // elders' share (foragers; old adults were rarer among early hominins: realism audit, gap 15)
    nC = Math.round(0.32 * n),
    nT = Math.round(0.12 * n);
  ppl.forEach((a, j) => {
    a.age =
      j < nE
        ? Math.round((45 + rnd() * 15) * yr)
        : j < nE + nC
          ? Math.round((SOC.bandInfants ? rnd() * 11.5 : 1 + rnd() * 10.5) * yr) // --band-infants (entry 286): children from newborn up, as a real band has (before: from about 1 year)
          : j < nE + nC + nT
            ? Math.round((12 + rnd() * 5) * yr)
            : Math.round((18 + rnd() * 22) * yr);
    a.age = Math.min(a.age, Math.round(a.lf - 2 * TY));
    a.nh = grownUnits(a);
    a.found = true;
    // Entry 332: the parasite has to come from somewhere. A founding band stands for hominins raised by ape parents in a world that
    // already had malaria in it, and wild chimpanzees run 30-50% infected on faecal surveys (PMC9515101), with infection asymptomatic
    // or at least non-lethal in them. So a real share of the founders arrive already carrying it - the same declared exception as the
    // ape childhood we do not simulate. Nobody born in this world is given it: they can only be bitten by a mosquito that got it here.
    if (SOC.malaria && rnd() < LV(LAWS.illness.apeStartInfected)) { a.malN = 1; a.mal = Math.round(LV(LAWS.illness.malariaDays) * DAY * rnd()); }
  });
  // --founder-mix (entry 484): the grown founders were half and half by turn (on seed 11, 6 females to 8 males). A wild community has more grown females: Kasekela, Gombe, 13-26
  // females to 10-13 males. Children keep the even mix they are born in.
  if (SOC.founderMix) {
    const grown = ppl.filter((a) => a.age >= Math.min(18 * yr, S.smat)), f = Math.round(LV(LAWS.birth.grownFemales) * grown.length);
    grown.forEach((a, j) => (a.sex = Math.floor(((j + 1) * f) / grown.length) > Math.floor((j * f) / grown.length) ? 1 : 0));
    used('founderMix');
  }
  if (SOC.birthSex) for (const a of ppl) a.chr = a.sex ? 'XX' : 'XY';
  const women = ppl.filter((a) => a.sex && a.age >= 18 * yr && a.age < 46 * yr),
    men = ppl.filter((a) => !a.sex && a.age >= 18 * yr && a.age < 60 * yr);
  // couples (only for kinds that form pair bonds)
  for (let k = 0; k < (S.pair ? Math.min(women.length, men.length) : 0); k++) {
    const w = women[k],
      m = men[k];
    w.bonds = [{ o: m, s: 0.7 }];
    m.bonds = [{ o: w, s: 0.7 }];
    w.mate = m;
    m.mate = w;
  }
  // every child and teenager belongs to a mother old enough to be theirs
  // FIX 29 Dec 2026 (entry 452): with the birth spacing below, picking a mother at random one child at a time left 1-3 children of 5-9
  // motherless on most seeds although the women could hold them all: an early pick blocked a later child. So the pairing is tried in
  // up to 40 random orders and the one leaving fewest children without a mother is kept. The law is the same; only the search changed.
  const FAM = (() => {
    const kids = ppl.filter((a) => a.age < 18 * yr), gap = (S.gest || 0) + (S.cd || 0);
    let best = null, bestLeft = Infinity;
    for (let t = 0; t < 40 && bestLeft > 0; t++) {
      // the youngest first: an orphaned teenager is ordinary in a wild band, an orphaned small child is not; only those not yet grown count
      const order = kids.slice().sort((x, y) => x.age - y.age), m = new Map();
      let left = 0;
      for (const c of order) {
        const ok = women.filter((w) => w.age - c.age >= 15 * yr && [...m].every(([o, mw]) => mw !== w || Math.abs(o.age - c.age) >= gap));
        if (ok.length) m.set(c, ok[(rnd() * ok.length) | 0]); else if (c.age < S.mat) left++;
      }
      if (left < bestLeft) { best = m; bestLeft = left; }
    }
    return best || new Map();
  })();
  for (const c of ppl.filter((a) => a.age < 18 * yr)) {
    // FIX 28 Dec 2026 (entry 439): a founding mother's children must be as far apart as births can be. Before, each child went to any woman
    // old enough, so one had children of 2.1 and 1.8, another 8.1 and 7.8 - four months apart, less than a pregnancy - and the older of two
    // under 4 could not be carried. Every founding child is alive, so the one before it outlived infancy, and the next birth came at least a
    // pregnancy and a nursing time later (this model's own law, S.gest + S.cd: about 4.6 years; chimpanzees 5.2-5.7, foragers 3.2-4.1).
    const mo = FAM.get(c) || null;
    if (!mo) continue;
    c.mom = mo;
    if (!mo.kid || mo.kid.age > c.age) mo.kid = c;
    // --founder-nursing (entry 251): a mother of a child still in the nursing time does not cycle until it ends, and is nursing it (milk), as every
    // mother who gives birth in the world is; before, the starting mothers of young children all cycled and mated (chimpanzee mothers do not cycle
    // for 3.9 years at Gombe and 4.6 at Mahale after a birth: Deschner et al. 2007). The model's own nursing time S.cd is kept.
    if (SOC.founderNursing && c.age < mo.S.cd) {
      const rem = Math.round(mo.S.cd - c.age);
      mo.cd = Math.max(mo.cd, rem);
      if (!mo.milk || mo.milk.left < rem) mo.milk = { cost: 0.6 * (10 + (mo.S.yc ?? 12)), left: rem };
    }
    c.x = mo.x;
    c.y = mo.y;
    c.bond = 0.6;
    c.metAny = true; // it has known its mother all its life
  }
  // a few elders are mothers of the adults: grandmothers of the children
  const grans = ppl.filter((a) => a.sex && a.age >= 45 * yr);
  for (const w of women)
    if (grans.length && rnd() < 0.5) {
      // the age groups overlap by a year, so the pick could be the woman herself or barely older (bug B26: about 5% of worlds
      // had a woman who was her own mother); a mother must be at least 15 years older
      const g = grans[(rnd() * grans.length) | 0];
      // FIX 29 Dec 2026 (entry 452): the same birth spacing as for the children above - two sisters 2.3 years apart were given one mother
      const gapG = (S.gest || 0) + (S.cd || 0);
      if (g !== w && g.age - w.age >= 15 * yr && ppl.every((o) => o.mom !== g || Math.abs(o.age - w.age) >= gapG)) w.mom = g;
    }
}
// modern people's biology as written in config.js, kept to restore it when a world of Homo sapiens is chosen
const PERSON_BIO = Object.assign({}, KBIO[0]);
// the ice-age animals as written in config.js, kept to restore them when a world without hominins is chosen
const ICE_KINDS = KINDS.map((k) => JSON.parse(JSON.stringify(k)));
