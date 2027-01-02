// The heart of a Genesis experiment, shared by the command-line runner (tools/experiment.js) and the
// Lab page in the browser (lab.html): what an experiment's settings are, how one seeded world is run and
// measured, and how the results are written. Both run exactly this code, so a table made in the browser
// and one made on the command line agree.
//
// Copyright (c) 2026 Malvika Sen. MIT License.

(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.GenesisExperiment = make();
})(typeof self !== 'undefined' ? self : this, function () {
  // the things that can happen once, in a world, and that an experiment will want to date
  const MILESTONES = [
    'take', // first picks something up
    'nut', // cracks a nut with a stone
    'flake', // knocks a sharp flake off a stone
    'root', // digs up a root
    'dig', // digs with a stick
    'meat', // eats meat from a body
    'butcher', // cuts meat with a sharp stone
    'hunt', // brings down a land animal
    'cooked', // eats food cooked by a wildfire
    'brand', // takes up a burning stick
    'setfire', // drops a burning stick, and fire takes hold
    'fed', // feeds a fire
    'kept', // keeps a fire going for hours
    'madefire', // makes fire with sparks
    'rubfire', // makes fire with wood
    'share', // gives food to another
    'vicar', // someone is afraid after seeing another person hurt
    'swim', // someone learns to swim
    'point', // someone points
    'joint', // someone goes the way another pointed (shared attention)
    'speak', // someone first says a word of its own making
    'shared', // three people say the same word: the first shared word
    'shelter', // someone sleeps in a heap of branches carried together
  ];
  // everything counted each time it is done (entry 95): the milestones and the other firsts the world logs
  const REPEATS = [...MILESTONES, 'marrow', 'fruit', 'leaves', 'tree', 'treeflee', 'pit', 'rotten', 'berries'];
  // the same, in words, for the Lab page
  const MILESTONE_NAMES = {
    take: 'picks something up',
    nut: 'cracks a nut with a stone',
    flake: 'knocks a sharp flake off a stone',
    root: 'digs up a root',
    dig: 'digs with a stick',
    meat: 'eats meat from a body',
    butcher: 'cuts meat with a sharp stone',
    hunt: 'brings down a land animal',
    cooked: 'eats food cooked by a wildfire',
    brand: 'takes up a burning stick',
    setfire: 'starts a fire with a burning stick',
    fed: 'feeds a fire',
    kept: 'keeps a fire going for hours',
    madefire: 'makes fire with sparks',
    rubfire: 'makes fire with wood',
    share: 'gives food to another',
    vicar: 'learns fear from seeing another hurt',
    swim: 'learns to swim',
    point: 'points',
    joint: 'goes where another pointed',
    speak: 'says a word of their own',
    shared: 'three people share a word',
    shelter: 'sleeps in a shelter of piled branches',
  };
  const CAUSES = [
    'hunger',
    'thirst',
    'killed by a predator',
    'drowned',
    'burned',
    'its wounds',
    'old age',
    'struck by lightning',
    'giving birth',
    'illness',
  ];

  // Every setting an experiment can change, with its default, its command-line switch and its meaning.
  // kind: 'num' (a number), 'on' (a switch that turns something on), 'off' (a switch that turns
  // something normally on, off).
  const SETTINGS = [
    { key: 'days', kind: 'num', def: 60, flag: 'days', label: 'Days to run each world', min: 1, max: 2000 },
    { key: 'people', kind: 'num', def: 25, flag: 'people', label: 'People at the start', min: 0, max: 200, cfg: true },
    { key: 'herbivores', kind: 'num', def: 20, flag: 'herbivores', label: 'Plant-eaters', min: 0, max: 200, cfg: true },
    { key: 'predators', kind: 'num', def: 6, flag: 'predators', label: 'Predators', min: 0, max: 100, cfg: true },
    { key: 'fish', kind: 'num', def: 24, flag: 'fish', label: 'Fish', min: 0, max: 200, cfg: true },
    { key: 'brain', kind: 'num', def: 64, flag: 'brain', label: 'Most thinking units in a person’s brain', min: 16, max: 2048 },
    { key: 'sapiens', kind: 'on', def: false, flag: 'sapiens', label: 'Homo sapiens 70,000 years ago, without culture (otherwise early hominins, 2.5 million years ago)', cfg: true },
    { key: 'earth', kind: 'off', def: true, flag: 'made-up-planet', label: 'The real Earth, 70,000 years ago, as on the page (the default since entry 102, the owner\'s choice; off: a made-up planet)', cfg: true },
    { key: 'homeland', kind: 'off', def: true, flag: 'any-start', label: 'The band starts where our species lived (off: anywhere warm near water, the old rule)', cfg: true },
    { key: 'trees', kind: 'off', def: true, flag: 'no-trees', label: 'Early hominins sleep up in trees (off: on the ground)', cfg: true },
    { key: 'humanFertility', kind: 'on', def: false, flag: 'human-fertility', label: 'Early hominins stop being fertile at 60% of their life, as people do (the old rule; otherwise fertile for life, as chimpanzees)', cfg: true },
    { key: 'fertMax', kind: 'num', def: 50, flag: 'fert-max', label: 'Early hominins: oldest age to conceive, in years (evidence: about 50; range 45–55)', min: 20, max: 80, cfg: true },
    { key: 'oldFlight', kind: 'on', def: false, flag: 'old-flight', label: 'Afraid hominins only walk away from a hunter they see (the old rule): no making for cover, no climbing away', cfg: true },
    { key: 'iceAnimals', kind: 'on', def: false, flag: 'ice-animals', label: 'Ice-age animals (deer, rabbits, bison, wolves, big cats, bears) instead of those of East Africa 2.5 million years ago (the old rule)', cfg: true },
    { key: 'bodyScaling', kind: 'off', def: true, flag: 'no-body-scaling', label: 'Smaller bodies need less food (Kleiber’s law; off: hominins eat as much as a full-sized forager)', cfg: true },
    { key: 'grassEye', kind: 'on', def: false, flag: 'grass-looks-like-food', label: 'People and hominins see grass as food, though they cannot digest it (the old rule)', cfg: true },
    { key: 'lossResume', kind: 'off', def: true, flag: 'no-loss-resume', label: 'A mother who loses a nursing baby can conceive again soon (off: she waits the full nursing time)', cfg: true },
    { key: 'resumeDays', kind: 'num', def: 74, flag: 'resume-days', label: 'Days after losing a nursing baby until a mother can conceive (evidence: 45–94)', min: 0, max: 2000, cfg: true },
    { key: 'bands', kind: 'num', def: 1, flag: 'bands', label: 'How many bands live in the valley, each with ground of its own (the first band, the animals and the land are the same as with one)', min: 1, max: 4, cfg: true },
    { key: 'bandDist', kind: 'num', def: 40, flag: 'band-dist', label: 'Least distance between the camps of two bands, in squares of 250 m (40 = 10 km)', min: 12, max: 80, cfg: true },
    { key: 'extraPeople', kind: 'num', def: 0, flag: 'extra-people', label: 'Extra founders who join the same world (for a fair comparison of community sizes)', min: 0, max: 175, cfg: true },
    { key: 'peopleCap', kind: 'on', def: false, flag: 'people-cap', label: 'The old fixed cap on the number of people stops mating (not biology)', cfg: true },
    { key: 'humanCare', kind: 'on', def: false, flag: 'human-care', label: 'Early hominins feed others’ children as human foragers do (the old rule); otherwise as apes: only a mother feeds her own', cfg: true },
    { key: 'oldStarving', kind: 'on', def: false, flag: 'old-starving', label: 'Starving: a sudden jolt of discomfort below 15% energy (the old rule); otherwise hunger is felt smoothly and below a critical reserve the urge to search for food doubles (the refeeding signal)', cfg: true },
    { key: 'refeedAt', kind: 'num', def: 20, flag: 'refeed-at', label: 'Critical reserve for the refeeding signal, % of energy (evidence: about 20, range 20–25)', min: 0, max: 60, cfg: true },
    { key: 'honestWatching', kind: 'on', def: false, flag: 'honest-watching', label: 'Honest watching: all six pieces below at once (a youngster learns only from what it can see of an elder)', cfg: true },
    { key: 'honestWho', kind: 'on', def: false, flag: 'honest-who', label: 'Watch only an elder really close: same square two steps running, both awake, by day, watcher still, elder foraging; a chance by age', cfg: true },
    { key: 'honestWhat', kind: 'on', def: false, flag: 'honest-what', label: "Copy only what can be seen (eating, striking) and its visible result (ate, cracked, hurt), not the elder's choice or reward", cfg: true },
    { key: 'noPathCopy', kind: 'on', def: false, flag: 'no-path-copy', label: "No copying of an elder's whole path to a good result (apes copy sequences only when the result is hidden)", cfg: true },
    { key: 'noVoiceCopy', kind: 'on', def: false, flag: 'no-voice-copy', label: 'No copying of how others make calls, heard or seen (apes do not learn to make new calls)', cfg: true },
    { key: 'honestHurt', kind: 'on', def: false, flag: 'honest-hurt', label: "Seeing another hurt only in the same square by day; the felt pain teaches, not the victim's choice", cfg: true },
    { key: 'honestSuccess', kind: 'on', def: false, flag: 'honest-success', label: 'Prefer elders this watcher has seen succeed, not by their hidden health and energy', cfg: true },
    { key: 'youngLeaves', kind: 'on', def: false, flag: 'young-leaves', label: 'Young leaves are a real food that is eaten down and regrows with the rains', cfg: true },
    { key: 'ylRed', kind: 'num', def: 0.6, flag: 'yl-red', label: 'Share of young leaves reddish enough to stand out (an assumption: tested 0.3-1)', min: 0, max: 1, cfg: true },
    { key: 'colourEye', kind: 'on', def: false, flag: 'colour-eye', label: 'The red-berry sense becomes a general reddish-thing-stands-out sense (ripe fruit, young leaves, poison berries)', cfg: true },
    { key: 'tasteCurious', kind: 'num', def: 0, flag: 'taste-curious', label: 'Taste curiosity: an inborn, fading pull to try an unfamiliar food (0 = none; a registered range tested at both ends)', min: 0, max: 5, cfg: true },
    { key: 'moreHunters', kind: 'on', def: false, flag: 'more-hunters', label: 'More of the real large carnivores: Dinofelis and Homotherium, on top of the base hunters', cfg: true },
    { key: 'moreHerds', kind: 'on', def: false, flag: 'more-herds', label: 'More of the real plant-eaters: giraffe, hipparion horse, pig, hippo, rhino, elephant (sizes of living relatives)', cfg: true },
    { key: 'extraHerdN', kind: 'num', def: 2, flag: 'extra-herd-n', label: 'How many of each extra plant-eater start (an assumption: a pair)', min: 0, max: 20, cfg: true },
    { key: 'lookWalking', kind: 'on', def: false, flag: 'look-walking', cfg: true, label: 'A creature looks all round while MOVING, not only while standing still: it has a neck and turns it. Without this a backward glance costs a whole action, so nobody can check behind itself while fleeing. The line is drawn at handling food: moving or standing sees all round, eating, striking, mating and climbing do not, because "vigilance and feeding are generally mutually exclusive activities" while travel is not. One step is 15 minutes, which is long enough to look everywhere while walking.' },
    {
      key: 'mateChoice',
      kind: 'on',
      def: false,
      flag: 'mate-choice',
      cfg: true,
      label:
        'Attraction instead of bond alone: it falls between two who grew up together (Pusey 1980, Anim Behav 28:543-552 - inbreeding avoided by "reduced sexual attraction between individuals who were familiar with each other in immaturity") and rises toward an older female (Muller, Thompson & Wrangham 2006, Curr Biol 16:2234-2238 - male chimpanzees prefer old females)'
    },
    { key: 'daylight', kind: 'on', def: false, flag: 'daylight', label: 'Real light: the sun by latitude, season and hour, twilight, the moon by phase, and cloud where it rains (LAWS.light); eyes and the sense of darkness follow it, and in the valley night is when the sun is down, in place of a fixed 12-hour night switch', cfg: true },
    { key: 'foundersKnow', kind: 'on', def: false, flag: 'founders-know', label: 'Only true instincts are born in: knowledge built into a pull (that shade or a cave cools you, that a tree is where you sleep) goes to the founders only, and everyone born in the world must find it (the owner, 26 Dec 2026)', cfg: true },
    { key: 'herdRound', kind: 'on', def: false, flag: 'herd-round', label: 'The part of an animal left over in a square is the chance of one more being shown, its weight taken from around (else no buffalo ever appears at 250 m; entry 416)', cfg: true },
    { key: 'lossStress', kind: 'on', def: false, flag: 'loss-stress', label: 'Missing someone and grief raise stress, as fear and pain do (infant monkeys separated from the mother: cortisol rises, Coe, Levine et al.; bereaved baboon females, Engh et al. 2006)', cfg: true },
    { key: 'huntRecord', kind: 'on', def: false, flag: 'hunt-record', label: 'Hunts fail as often as real ones, and walking and chasing cost a hunter energy', cfg: true },
    { key: 'walkOut', kind: 'on', def: false, flag: 'walk-out', label: 'An ape that walks beyond the land we watch has left it (gone, fate unknown), instead of meeting a wall', cfg: true },
    { key: 'expect', kind: 'on', def: false, flag: 'expect', label: 'Each brain learns what usually follows from what it does, and is puzzled when it does not', cfg: true },
    { key: 'comeDown', kind: 'on', def: false, flag: 'come-down', label: 'To drink, dig, pick up or strike at something on the ground, an ape in a tree climbs down first', cfg: true },
    { key: 'birthSex', kind: 'on', def: false, flag: 'birth-biology', label: 'A young one\'s sex comes from the X or Y its father\'s sperm carried; twins from two eggs, or one egg that split', cfg: true },
    { key: 'founderMix', kind: 'on', def: false, flag: 'founder-mix', label: 'More grown females than males among the founders, as in a wild chimpanzee community', cfg: true },
    { key: 'herdsSpread', kind: 'on', def: false, flag: 'herds-spread', label: 'Antelope and buffalo on ground too crowded to feed them walk on to ground with room (before, herds that fled piled up and never spread again)', cfg: true },
    { key: 'thirstDraws', kind: 'on', def: false, flag: 'thirst-draws', label: 'Water in sight draws a hunter in step with its thirst (before, as strongly when it had drunk its fill)', cfg: true },
    { key: 'hunterHeat', kind: 'on', def: false, flag: 'hunter-heat', label: 'A female hunter is ready to mate about a week in a cycle, between litters (before, always, so hunters followed each other about)', cfg: true },
    { key: 'seeHerds', kind: 'on', def: false, flag: 'see-herds', label: 'Hominins and hunters see the herds that are on the land, not only those drawn beside a hominin or a hunter', cfg: true },
    { key: 'restOwn', kind: 'on', def: false, flag: 'rest-own-kind', label: 'A tired hunter is drawn to rest beside its own kind only, and only if it lives in groups (before, beside any hunter)', cfg: true },
    { key: 'ownSquare', kind: 'on', def: false, flag: 'own-square', label: 'A hominin sees a hunter in its own 250 m square, by the same rules as farther off (before, its eyes began at the next square)', cfg: true },
    { key: 'lifeFirst', kind: 'on', def: false, flag: 'life-first', label: 'Afraid with a hunter in view, a hominin is drawn to safety (up a tree, or toward trees and away) more strongly than by its ordinary wants', cfg: true },
    { key: 'looksToMother', kind: 'on', def: false, flag: 'looks-to-mother', label: 'A young one beside its awake mother is as frightened by the sight of a hunter as she is (with --sight-frightens)', cfg: true },
    { key: 'sightFrightens', kind: 'on', def: false, flag: 'sight-frightens', label: 'Seeing a hunter frightens a hominin, by how strongly it sees it; before, only being hurt did', cfg: true },
    { key: 'cleanMiss', kind: 'on', def: false, flag: 'clean-miss', label: 'A hunter\'s failed attack on a hominin leaves a wound only as often as leopards wounded chimpanzees that lived (6 of 19); otherwise it is untouched; either way that hunter leaves hominins alone for --pass-cd', cfg: true },
    { key: 'fearFades', kind: 'on', def: false, flag: 'fear-fades', label: 'The inborn alarm at a front-facing face or an approaching animal wears off for kinds that never hurt it, and returns if one does; never for meat-eaters', cfg: true },
    { key: 'termiteMounds', kind: 'on', def: false, flag: 'termite-mounds', label: 'Termite mounds at their real number; termites come up as the rains add up: the winged ones can be picked by hand, the rest need something long in the hand (needs --termites and the valley)', cfg: true },
    { key: 'emptyBelly', kind: 'on', def: false, flag: 'empty-belly', label: 'An empty stomach is felt as hunger even in a well-fed body, as before every meal in people; without it hunger comes from the store alone (needs --hunger-law and --hom-gut)', cfg: true },
    { key: 'proteinHunger', kind: 'on', def: false, flag: 'protein-hunger', label: 'An ape short of protein feels it and values foods that have given it protein; wild chimpanzees hold protein steady while energy goes up and down (needs --food-choice and --body-model)', cfg: true },
    { key: 'foodKinds', kind: 'on', def: false, flag: 'food-kinds', label: 'Roots of four kinds, from bland to sweet, and every kind of root and fruit weighing in the stomach by its own measured food value, instead of one average root and one average fruit (needs --food-choice)', cfg: true },
    { key: 'foodChoice', kind: 'on', def: false, flag: 'food-choice', label: 'Each ape chooses among the foods where it stands, by its own inherited tongue (sweet, bitter) and by what each food has given it before; hunger makes it less choosy. Before, a fixed list chose: fruit first, termites last', cfg: true },
    { key: 'fruitSeasons', kind: 'on', def: false, flag: 'fruit-seasons', label: 'Each kind of fruit ripens in its own time: every fig tree by its own clock, desert date in the dry season; before, all fruit came and failed together (needs --fruit-kinds and the fruit calendar)', cfg: true },
    { key: 'fireLine', kind: 'on', def: false, flag: 'fire-line', label: 'A grass fire is a thin line that passes each spot once, slower than a walk: whoever is awake steps aside, whoever is up a tree is above it, a deep sleeper on the ground is burned; before, everything on a burning square burned', cfg: true },
    { key: 'youngBody', kind: 'on', def: false, flag: 'young-body', label: 'How fast a person eats goes by the size of its mouth and its teeth, and how far it walks and climbs alone by its age; before, a baby ate and walked like an adult (needs --intake-rate)', cfg: true },
    { key: 'apeMemory', kind: 'on', def: false, flag: 'ape-memory', label: 'A person holds hundreds of feeding places for years, and an empty visit is only remembered for days instead of rubbing the place out (needs --traces)', cfg: true },
    { key: 'foundersRange', kind: 'on', def: false, flag: 'founders-range', label: 'Weaned founders start knowing where the woods stand within their own band\'s range; no one born here is given it (needs --traces)', cfg: true },
    { key: 'foundersWater', kind: 'on', def: false, flag: 'founders-water', label: 'Weaned founders start remembering the lasting fresh water nearest to them; no one born here is given it', cfg: true },
    { key: 'emptyPatch', kind: 'on', def: false, flag: 'empty-patch', label: 'A feeding spot that gives nothing at all is left, however poor the usual has become (needs --give-up)', cfg: true },
    { key: 'thirstJourney', kind: 'on', def: false, flag: 'thirst-journey', label: 'Thirst pulls as hard toward water it sees or remembers as toward water beside it (needs --water-recall)', cfg: true },
    { key: 'viableBirth', kind: 'on', def: false, flag: 'viable-birth', label: 'When a mother starves late in pregnancy, a young one far enough on to live is born early instead of being lost', cfg: true },
    { key: 'thirstFast', kind: 'on', def: false, flag: 'thirst-fast', label: 'Thirst puts an ape off its food, in proportion to how dry it is', cfg: true },
    { key: 'stomachVolume', kind: 'on', def: false, flag: 'stomach-volume', label: 'A fuller stomach empties faster, and the gut takes in at most about 2.5 times the resting rate over a day (needs --gut-kcal)', cfg: true },
    { key: 'smallGame', kind: 'on', def: false, flag: 'small-game', label: 'Rats, hares and dik-dik hide on the land at counted densities; an ape meets one only by walking through where it hides, and its brain chooses whether to grab', cfg: true },
    { key: 'slipCatch', kind: 'on', def: false, flag: 'slip-catch', label: 'A sleeper that slips off its limb is jolted awake and grabs hold; it falls only if its hands cannot stop its weight (needs --falls-caused)', cfg: true },
    { key: 'stayByKill', kind: 'num', def: 0, flag: 'stay-by-kill', label: 'The inborn pull of a hunter to keep to a kill that still has meat on it, and eat again as its stomach empties (0 = none; 3 = the strength of the other inborn pulls, an assumption)', min: 0, max: 12, cfg: true },
    { key: 'huntersWalkIn', kind: 'on', def: false, flag: 'hunters-walk-in', label: 'No hunter appears: they live across the whole land at their real density from the start, leave by walking over its edge, and others walk in over it, each hunter outside as likely to cross as one inside (valley only)', cfg: true },
    { key: 'darkSight', kind: 'on', def: false, flag: 'dark-sight', label: 'How far off an eye makes out a creature or the land depends on the light there is and the size of the thing, by one law for every kind; four-footed kinds need about 5.5 times less light than primates. By starlight a hominin makes out a leopard at about 60 m; before, hominins saw at least 375 m in full darkness and cats saw as far as by day (Das & Singh 2007; entry 456)', cfg: true },
    { key: 'wholeKill', kind: 'on', def: false, flag: 'whole-kill', label: 'A hunter eats the organs, skin and thin bones of its kill as well as the flesh: about 80% of prey under 50 kg, less of bigger ones (off: the lean flesh alone, half of any body)', cfg: true },
    { key: 'needPulls', kind: 'on', def: false, flag: 'need-pulls', label: 'Water, food and a ready mate in sight draw an ape only as far as it needs them, and not while it has the same where it stands (off: on top of that, a fixed leaning in the starting brain that never rests)', cfg: true },
    { key: 'stayClose', kind: 'on', def: false, flag: 'stay-close', label: 'A mother and a young one that still depends on her (to 8 years) pull at each other in full as soon as they are out of the same 250 m, she waits for one that sleeps or is up a tree, it walks at her heels, and a cry begins as soon as they lose each other; off: a third of the pull at 250 m, and silence for twelve hours (Froehlich et al. 2016; Reddy, Sandel & Dahl 2022; Vlaeyen et al. 2026; entry 525)', cfg: true },
    { key: 'clearLine', kind: 'on', def: false, flag: 'clear-line', label: 'Plants stand in the way of sight: the chance of a clear line falls exponentially with its length, faster where more ground is under cover; where another animal is, is known only if it is seen, heard, was just beside it, or is remembered (Riginos & Grace 2008; Rosenblatt et al. 2019; entry 524)', cfg: true },
    { key: 'roostHunt', kind: 'on', def: false, flag: 'roost-hunt', label: 'A hunter that stalks gives up when seen only as far as its prey can get away: up a tree in the dark it cannot, so the hunter stays and tries again, and takes what it can reach; one that has only now found out moves first (Busse 1980; Bidner et al. 2018; entry 523; needs --surprise and --real-trees)', cfg: true },
    { key: 'soundWakes', kind: 'on', def: false, flag: 'sound-wakes', label: 'A sound wakes a sleeper when it is loud enough at its ear for how deeply it sleeps and how old it is: a scream beside it as much as thunder (people: Bruck & Thomas 2009; entry 522)', cfg: true },
    { key: 'needCompany', kind: 'on', def: false, flag: 'need-company', label: 'The wish for company grows over waking hours alone (27 h to the full, 15-48), not over a week; asleep nothing is felt (people: Tomova et al. 2020; entry 521)', cfg: true },
    { key: 'farCall', kind: 'on', def: false, flag: 'far-call', label: 'A weaned ape that has neither seen nor heard its kind for a while may call and ask; those who hear may answer; one that asked, or is lonely, is drawn to the voice (chimpanzee asking calls: Southern et al. 2025; entry 521)', cfg: true },
    { key: 'bodyClock', kind: 'on', def: false, flag: 'body-clock', label: 'Sleep follows an inner clock as well as tiredness: it holds through the dark, and by day a nap ends with its sleep cycle (two-process model of sleep: Borbely et al. 2016; entry 519; needs --night-wakings)', cfg: true },
    { key: 'nightWakings', kind: 'on', def: false, flag: 'night-wakings', label: 'A hominin wakes briefly at the end of each sleep cycle, eyes and ears open for that moment, and sinks back to sleep unless it sees a hunter, is hurt or hears a scream; then what it does is its own choice (brief waking after dreaming sleep in mammals: Snyder 1966; entry 455)', cfg: true },
    { key: 'footsteps', kind: 'on', def: false, flag: 'footsteps', label: 'A stalking hunter\'s last creep toward its prey can be heard: the step\'s loudness comes from what lies underfoot (bare soil, grass, fallen leaves, dry or moist) and is heard or not by the sound physics and the prey\'s own ears; an awake prey that hears it turns and sees the hunter, a sleeper in light or dreaming sleep wakes (entry 453)', cfg: true },
    { key: 'leafLitter', kind: 'on', def: false, flag: 'leaf-litter', label: 'Leaves the trees shed land on the ground under them, by weight (crown leaf area / specific leaf area), and lie there as litter until they rot by the leaf\'s own decay; before, a thinning canopy lost them to nowhere (entry 450)', cfg: true },
    { key: 'dangerPlaces', kind: 'on', def: false, flag: 'danger-places', label: 'A hominin remembers where it was frightened (a hunter in sight, a bite, a scream heard), in the same fading trace as a place that fed it; the memory is felt there and it shies from such places as from a hunter in sight (samango monkeys: Willems & Hill 2009; baboons: Bidner et al. 2018; entry 446)', cfg: true },
    { key: 'keepClose', kind: 'on', def: false, flag: 'keep-close', label: 'A mother keeps each of her young near while it depends on her (to 8), drawn back as soon as it leaves her square, more strongly the younger it is and the more afraid either is; a child under 8 keeps to her square (before: her latest only, to weaning, from 250 m; a child free to 250 m, from 5 to 750 m)', cfg: true },
    { key: 'childTrees', kind: 'on', def: false, flag: 'child-trees', label: 'A child learns the tree, nothing given: only a clinging infant goes up with its mother without choosing; older ones climb by their own choice (to their mother\'s tree while they depend on her, to 8), climbing is play, a climb and its result can be seen and copied, and the body feels being up and a limb swaying (needs --real-trees)', cfg: true },
    { key: 'fallsCaused', kind: 'on', def: false, flag: 'falls-caused', label: 'No fall dice: sleep runs in cycles (light, deep, dreaming); in dreaming sleep a slack body out on a single limb falls, hurt by the height; one who knows sleeps in the crotch; deep sleep does not wake to a climbing hunter (needs --real-trees)', cfg: true },
    { key: 'realTrees', kind: 'on', def: false, flag: 'real-trees', label: 'An ape climbs a real tree (src/trees.js) and sits out on a limb as far as the wood holds it; a climbing hunter gets only as far as the limb holds both (docs/design/real-trees.md)', cfg: true },
    { key: 'contactCall', kind: 'on', def: false, flag: 'contact-call', label: 'A young one missing its mother, or a mother missing her young child out of sight, is pulled to cry (chimpanzee infant whimpers, Plooij 1984; baboon contact barks, Cheney et al. 1996; Lingle & Riede 2014)', cfg: true },
    { key: 'alarmCall', kind: 'on', def: false, flag: 'alarm-call', label: 'An inborn pull to scream at a hunter in sight (chimpanzee alarm barks and SOS screams, Crockford et al. 2012); a stalking cat called at from close by gives up there (Zuberbuhler et al. 1999)', cfg: true },
    { key: 'groundSabres', kind: 'on', def: false, flag: 'ground-sabres', label: 'A test arm: Megantereon and Dinofelis, climbers only by assumption, do not climb (the other end of an unknown; Christiansen & Adolfssen 2007)', cfg: true },
    { key: 'alarmPull', kind: 'num', def: undefined, min: 0, max: 10, flag: 'alarm-pull', label: 'Strength of the inborn pull to scream at a hunter in sight (default 3, the pain scream; an assumption, tested 1.5-6)', cfg: true },
    { key: 'surprise', kind: 'on', def: false, flag: 'surprise', label: 'A stalking hunter (leopard, sabre-tooth, Dinofelis) does not go at prey that is awake and has seen it in the last half hour, and moves elsewhere (FitzGibbon 1994: detected cheetahs did not attack; coursers such as hyenas are unaffected; entry 420)', cfg: true },
    { key: 'duskTree', kind: 'on', def: false, flag: 'dusk-tree', label: 'As the light falls, a grown ape on the ground is drawn to the nearest climbable tree within 1 km, so sleep finds it under one (Issa chimpanzees: no ground nests in 2,167; night nests begun about 18:00; entry 418)', cfg: true },
    { key: 'moveTogether', kind: 'num', def: undefined, min: 0, max: 10, flag: 'move-together', label: 'Strength of the inborn pull of a grown primate to move with its own kind: held by those who stay in its square, drawn after those who just left it (averaged under ~90 degrees, the majority wins), and back to the next square if left alone (baboons: Strandburg-Peshkin et al. 2015; entry 417). 0 = none', cfg: true },
    { key: 'companyKm', kind: 'num', def: undefined, min: 0, max: 5, flag: 'company-km', label: 'Loneliness eases only with a grown one of its kind within this many km; one seen farther off only slows its growth, by km/distance (off = 0: any one in sight eases it; entry 415)', cfg: true },
    { key: 'mob', kind: 'on', def: false, flag: 'mob', label: 'An awake grown hominin with a hunter in reach and a friend beside it is drawn to go at the hunter, by their weight against its (Crofoot 2012; Boesch 1991; entry 414)', cfg: true },
    { key: 'chargeRetreat', kind: 'on', def: false, flag: 'charge-retreat', label: 'A hunter charged by hominins backs off, by their weight against its own, even if no blow lands (Isbell et al. 2018; entry 414)', cfg: true },
    { key: 'fairPick', kind: 'on', def: false, flag: 'fair-pick', label: 'A hunter goes for an animal in reach chosen fairly (a herd counts by its heads), not the first in its list, which was always a founder (entry 414)', cfg: true },
    { key: 'helpCry', kind: 'on', def: false, flag: 'help-cry', label: 'A grown hominin hearing a cry of pain from someone it cares for is drawn to go to it, and beside it to go at the hunter (Boesch 1991; entry 412)', cfg: true },
    { key: 'hurtRetreat', kind: 'on', def: false, flag: 'hurt-retreat', label: 'A hunter struck by a hominin backs away from where the blow came from, as strongly as it hurts (withdrawal; Cowlishaw 1994; entry 412)', cfg: true },
    { key: 'soloHunt', kind: 'on', def: false, flag: 'solo-hunt', label: 'A hunter of a kind that hunts alone (the leopard) gets no pack help from another of its kind beside it (entry 412)', cfg: true },
    { key: 'orient', kind: 'on', def: false, flag: 'orient', label: 'The orienting reflex: a new sound makes an awake creature look all round and turn its head to it, fading as the sound repeats (Pavlov; Sokolov 1963; entry 411)', cfg: true },
    { key: 'stillHidden', kind: 'on', def: false, flag: 'still-hidden', label: 'A creature not travelling is harder to see than one on the move (LAWS.rate.stillSeen; entry 411)', cfg: true },
    { key: 'nestShare', kind: 'on', def: false, flag: 'nest-share', label: 'A child not yet weaned and no longer carried keeps close to its mother, and is drawn up to her night nest (chimpanzees travel with her and nest alone only after weaning at 3-5 years; entry 411)', cfg: true },
    { key: 'attackScream', kind: 'on', def: false, flag: 'attack-scream', label: 'Seized or bitten, a creature gives its kind\'s loudest call at once (an ape its scream, a plant-eater its alarm): an innate call gated in the midbrain, not chosen (Juergens; entry 410)', cfg: true },
    { key: 'giveUp', kind: 'on', def: false, flag: 'give-up', label: 'Giving up: an ape leaves a spot whose food has stopped paying against what foraging usually pays it (Charnov 1976); where to go is still its own', cfg: true },
    { key: 'hungerLaw', kind: 'on', def: false, flag: 'hunger-law', label: 'Hunger as bodies feel it: a stomach damps hunger only once well filled, and a run-down body feels it through a fuller stomach', cfg: true },
    { key: 'duskNest', kind: 'on', def: false, flag: 'dusk-nest', label: 'Nest at dusk: the light, not tiredness, sends an ape up a tree, and safety outranks eating after dark', cfg: true },
    { key: 'crossAlarm', kind: 'on', def: false, flag: 'cross-alarm', label: 'Danger learned from seeing ANOTHER species hurt or killed, not only its own kind: wild mangabeys show no difference between learning their own and other species alarm calls (Behav Ecol Sociobiol 77:56). Danger only - nothing about food crosses the species line', cfg: true },
    { key: 'theropithecusN', kind: 'num', def: undefined, flag: 'theropithecus-n', label: 'With --theropithecus: how many start IN TOTAL (default 135 = three bands of 45; the band size stays 45 and a fresh band begins every 45). 45 is the MEASURED mean band size of an Ethiopian gelada population (45.0 +/- 2.53), the only analogue there is; no fossil evidence gives group size for any Theropithecus, so it is an assumption - run both ends (10 and 45)', min: 1, max: 600, cfg: true },
    { key: 'rhinocolobus', kind: 'on', def: false, flag: 'rhinocolobus', cfg: true, label: 'Rhinocolobus turkanaensis, the big TREE-LIVING LEAF-EATING monkey: colobines run through the Plio-Pleistocene record (Shungura and Usno long bones span about 3.3-1.1 Ma, bracketing 2.5), and a Koobi Fora postcranial study calls this one arboreal where Cercopithecoides is terrestrial. It needs tree cover over 0.3 and eats leaves (browse 0.95), so unlike Theropithecus it does NOT compete with the hominins for grass or open ground. Starts as three groups of 9.' },
    { key: 'rhinocolobusN', kind: 'num', def: undefined, flag: 'rhinocolobus-n', cfg: true, min: 1, max: 400, label: 'With --rhinocolobus: how many start IN TOTAL (default 27 = three groups of 9; group size stays 9 and a fresh group begins every 9). Living black-and-white colobus groups are 3-15, so 9 is a midpoint and an ASSUMPTION - no fossil evidence gives colobine group size. Run 9 and 45.' },
    { key: 'papio', kind: 'on', def: false, flag: 'papio', cfg: true, label: 'Papio, the baboon: present at this date but RARE, about 21 specimens against at least 300 Theropithecus across East Africa, so it starts as ONE troop where Theropithecus starts as three bands. A mixed feeder (browse 0.6) that tolerates open ground and woodland alike. Mass 17 kg, from a modern mean of 18.5 and a reconstructed ancestor of 22 male / 12 female.' },
    { key: 'papioN', kind: 'num', def: undefined, flag: 'papio-n', cfg: true, min: 1, max: 400, label: 'With --papio: how many start IN TOTAL (default 35 = one troop). Baboon troops "range from 30 to 200" with "the most common troop size 30-40", so 35 is the centre of the commonest band. Run 30 and 200.' },
    { key: 'theropithecus', kind: 'on', def: false, flag: 'theropithecus', label: 'Theropithecus oswaldi, the large grass-eating monkey: one of the three dominant large mammals at Hadar about 2.35 Ma, and more abundant in the African fossil record than any other primate (over 230 specimens at Koobi Fora, more than any other taxon; hominins peak at about 2% at Shungura)', cfg: true },
    { key: 'giantHyena', kind: 'on', def: false, flag: 'giant-hyena', label: 'The giant hyena Pachycrocuta (not found at the Awash: its own switch)', cfg: true },
    { key: 'africanMegantereon', kind: 'on', def: false, flag: 'african-megantereon', label: 'The African Megantereon (66.6 kg) instead of the 110 kg European size', cfg: true },
    { key: 'extraHunterN', kind: 'num', def: 2, flag: 'extra-hunter-n', label: 'How many of each extra hunter kind start (an assumption: a pair)', min: 0, max: 20, cfg: true },
    { key: 'termites', kind: 'on', def: false, flag: 'termites', label: 'Termite mounds as a patchy food eaten by hand', cfg: true },
    { key: 'moundDens', kind: 'num', def: 1, flag: 'mound-dens', label: 'Termite mounds per km2 (an assumption: no source; tested 0.3 and 3)', min: 0, max: 20, cfg: true },
    { key: 'bodyModel', kind: 'on', def: false, flag: 'body-model', label: 'Growth and muscle respond to food, effort and age; inherited potential for size and muscle (entry 125)', cfg: true },
    { key: 'bodySpread', kind: 'num', def: 0.08, flag: 'body-spread', label: 'Spread of the inherited size potential either way (an assumption: 0 = everyone alike)', min: 0, max: 0.3, cfg: true },
    { key: 'growFloor', kind: 'num', def: 0.2, flag: 'grow-floor', label: 'Slowest growth a food shortage can cause (an assumption: no source; tested 0.1 and 0.4)', min: 0, max: 1, cfg: true },
    { key: 'protWeight', kind: 'num', def: 1, flag: 'prot-weight', label: 'How much too little protein slows growth beyond energy (tested 0 and 1)', min: 0, max: 1, cfg: true },
    { key: 'bodyLedger', kind: 'on', def: false, flag: 'body-ledger', label: 'Record the protein each hominin eats and the effort it spends (measuring only; the body model, step a)', cfg: true },
    { key: 'watchSteps', kind: 'num', def: 2, flag: 'watch-steps', label: 'Steps together (15 min each) before watching can happen (hypothesis: 2, tested 1-4)', min: 1, max: 8, cfg: true },
    { key: 'peerHi', kind: 'num', def: 0.5, flag: 'peer-hi', label: 'Chance a step watching an elder forage at 3-6 years holds a watched bout (hypothesis 0.37-0.62)', min: 0, max: 1, cfg: true },
    { key: 'peerLo', kind: 'num', def: 0.19, flag: 'peer-lo', label: 'The same at other ages (hypothesis 0.12-0.25)', min: 0, max: 1, cfg: true },
    { key: 'copyThin', kind: 'num', def: 0, flag: 'copy-thin', label: 'Test control: drop this share of copy events (dose-matched old copying, entry 101)', min: 0, max: 1, cfg: true },
    { key: 'babiesAttack', kind: 'on', def: false, flag: 'babies-attack', label: 'The old rule: a carried infant can attack an animal in reach (and be hurt by it); off since entry 100', cfg: true },
    { key: 'needWeightedEye', kind: 'on', def: false, flag: 'need-weighted-eye', label: 'The old eye: it sees food and water more strongly the more the body needs them (default off since entry 97: the eye reports only how much is there; hunger and thirst reach the brain by their own inputs)', cfg: true },
    { key: 'motherPull', kind: 'off', def: true, flag: 'no-mother-pull', label: 'A mother is drawn to keep her nursing child near, as strongly as her inherited care (off: only to its cry)', cfg: true },
    { key: 'cycle', kind: 'off', def: true, flag: 'no-cycle', label: 'Females have a cycle: receptive about 13 of 36 days, fertile only near ovulation (on since entry 38; off: every mating can conceive)', cfg: true },
    { key: 'mood', kind: 'off', def: true, flag: 'no-mood', label: 'A lasting mood (the running average of recent surprises) colours how outcomes feel (off: none)', cfg: true },
    { key: 'eightWalks', kind: 'on', def: false, flag: 'eight-walks', label: 'The eight directions count as eight separate choices, so an undecided brain mostly walks (the old rule)', cfg: true },
    { key: 'fireWatching', kind: 'on', def: false, flag: 'fire-watching', label: 'The old built-in rule: watching someone work at fire raises the watcher\'s fire skill (off by default since entry 61)', cfg: true },
    { key: 'noFireWatching', kind: 'on', def: false, flag: 'no-fire-watching', label: 'No fire watching (now the default; kept so older commands still run)', cfg: true },
    { key: 'huntersAnyPrey', kind: 'on', def: false, flag: 'hunters-any-prey', label: 'Hunters can bring down plant-eaters of any size, even adult buffalo (the old rule)', cfg: true },
    { key: 'hardPreyLimit', kind: 'on', def: false, flag: 'hard-prey-limit', label: 'Hunters never bring down or wound prey above their preferred size (entry 64; otherwise they may try, rarely succeed, and big prey fights back)', cfg: true },
    { key: 'bigPreyFalloff', kind: 'num', def: 2, flag: 'big-prey-falloff', label: 'How steeply a hunter\'s success falls above its preferred prey size (an assumption: 1-3)', min: 0, max: 6, cfg: true },
    { key: 'preyMaxX', kind: 'num', def: 1, flag: 'prey-max-x', label: "Largest prey a hunter takes, as a multiple of the top of its preferred range (1-2)", min: 0.5, max: 4, cfg: true },
    { key: 'anyPrey', kind: 'on', def: false, flag: 'any-prey', label: 'Hominins can bring down prey of any size (the old rule; chimpanzees take prey of about 8 kg or less)', cfg: true },
    { key: 'maxPreyKg', kind: 'num', def: 15, flag: 'max-prey-kg', label: 'Largest prey a hominin can bring down, kg (an assumption from chimpanzees)', min: 1, max: 100, cfg: true },
    { key: 'noMarrow', kind: 'on', def: false, flag: 'no-marrow', label: 'No marrow in bones (the old rule)', cfg: true },
    { key: 'noSedges', kind: 'on', def: false, flag: 'no-sedges', label: 'No sedge tubers at the water\'s edge (the old rule)', cfg: true },
    { key: 'sedgeCap', kind: 'num', def: 0.5, flag: 'sedge-cap', label: 'Underground food at a wet edge (an assumption)', min: 0, max: 1, cfg: true },
    { key: 'oldNuts', kind: 'on', def: false, flag: 'old-nuts', label: 'Nuts grow by the old oak, hazel and walnut rules (otherwise in warm open woodland)', cfg: true },
    { key: 'rootValue', kind: 'num', def: 80, flag: 'root-value', label: 'Food from a bite of roots and tubers (fruit is 70; an assumption)', min: 10, max: 150, cfg: true },
    { key: 'noVoiceGenes', kind: 'on', def: false, flag: 'no-voice-genes', label: 'Vocal learning, pointing and the joy of shared attention fixed at zero (a test: otherwise they start ape-low and can evolve)', cfg: true },
    { key: 'noFullBrake', kind: 'on', def: false, flag: 'no-full-brake', label: 'A full stomach does not damp the urge to attack (the old rule); otherwise a satiety brake grows with stomach fill', cfg: true },
    { key: 'fullBrake', kind: 'num', def: 12, flag: 'full-brake', label: 'Strength of the satiety brake on attacking (an assumption: the hungry pull\'s size, tested 6 and 24)', min: 0, max: 50, cfg: true },
    { key: 'fruitFollowsWarmth', kind: 'on', def: false, flag: 'fruit-follows-warmth', label: 'Fruit ripens by warmth only, the same all year near the equator (the old rule); otherwise it follows the dry months of a real station\'s year (Uvinza)', cfg: true },
    { key: 'toolInHandDigs', kind: 'on', def: false, flag: 'tool-in-hand-digs', label: 'Holding a stick, flake or stone makes digging for roots easier by itself (the old rule); otherwise digging with a tool is a strike into the ground', cfg: true },
    { key: 'noPreyFlight', kind: 'on', def: false, flag: 'no-prey-flight', label: 'Plant-eaters have no inborn pull to flee a hunter (the old rule; hominins always have one)', cfg: true },
    { key: 'oldHunterPlacement', kind: 'on', def: false, flag: 'old-hunter-placement', label: 'A hunter of a pair or pack may start beside the camp (bug B28, the old rule)', cfg: true },
    { key: 'flakeInHandCuts', kind: 'on', def: false, flag: 'flake-in-hand-cuts', label: 'Holding a flake while eating cuts meat by itself (the old rule); otherwise cutting is a strike with the flake on the carcass', cfg: true },
    { key: 'cutKg', kind: 'num', def: 0.75, flag: 'cut-kg', label: 'Meat a flake cuts off the bone in 15 minutes, kg (an assumption: 0.4-1.5)', min: 0.1, max: 4, cfg: true },
    { key: 'wholeBodyMeat', kind: 'on', def: false, flag: 'whole-body-meat', label: 'The whole body counts as meat (the old rule); otherwise only the edible flesh, about half', cfg: true },
    { key: 'fleshShare', kind: 'num', def: 0.5, flag: 'flesh-share', label: 'Edible flesh as a share of body weight (0.42-0.50; about 0.45 is muscle, about 0.50 all edible soft tissue. NOT 0.58: that is a dressing percentage, which includes bone)', min: 0.2, max: 1, cfg: true },
    { key: 'oneRotRate', kind: 'on', def: false, flag: 'one-rot-rate', label: 'Every carcass rots at the same rate whatever its size (the old rule); otherwise bigger ones more slowly (pig studies, 20-90 kg)', cfg: true },
    { key: 'marrowUnits', kind: 'on', def: false, flag: 'marrow-units', label: 'Marrow as 0.15 of the meat, at the value of meat (the old rule); otherwise in kg (0.25% of body weight) with its real energy', cfg: true },
    { key: 'marrowShareKg', kind: 'num', def: 0.0025, flag: 'marrow-share', label: 'Marrow as a share of body weight (0.0022-0.0037)', min: 0, max: 0.02, cfg: true },
    { key: 'fixedStickDryness', kind: 'on', def: false, flag: 'fixed-stick-dryness', label: 'Fallen sticks are always 85% dry unless it is raining (the old rule); otherwise they follow the humidity of the air', cfg: true },
    { key: 'brandAlwaysLights', kind: 'on', def: false, flag: 'brand-always-lights', label: 'A dropped burning stick always lights the ground (the old rule); otherwise as the fuel\'s dryness allows', cfg: true },
    { key: 'oldFireLinks', kind: 'on', def: false, flag: 'old-fire-links', label: 'The old false links: striking pyrite or banging sticks trains a hidden fire skill and is rewarded (entry 77; otherwise sparks fly and a blow is a blow)', cfg: true },
    { key: 'fireMaking', kind: 'on', def: false, flag: 'fire-making', label: 'Hominins can make fire by rubbing wood or striking pyrite (an experiment against the record; off by default since entry 77)', cfg: true },
    { key: 'noFireMaking', kind: 'on', def: false, flag: 'no-fire-making', label: 'Nobody can make fire, only use wildfire (the record: no fire-making until about 400,000 years ago)', cfg: true },
    { key: 'founderElders', kind: 'num', def: 0.12, flag: 'founder-elders', label: 'Share of the founding band who are elders (foragers about 0.12; old adults were rarer among early hominins)', min: 0, max: 0.3, cfg: true },
    { key: 'nursingYears', kind: 'num', def: 4, flag: 'nursing-years', label: 'Years an infant nurses (early Homo about 3-4; Australopithecus mostly milk for about one)', min: 0.5, max: 6, cfg: true },
    { key: 'cheapBrain', kind: 'on', def: false, flag: 'cheap-brain', label: 'The brain costs almost nothing (the old rule)', cfg: true },
    { key: 'brainShare', kind: 'num', def: 0.1, flag: 'brain-share', label: "Share of a hominin's energy its brain uses (other primates 0.08-0.10, people 0.20-0.25)", min: 0, max: 0.5, cfg: true },
    { key: 'noCarrying', kind: 'on', def: false, flag: 'no-carrying', label: 'Infants are not carried and nurse from up to 18 km away (the old rule)', cfg: true },
    { key: 'carryAge', kind: 'num', def: 2, flag: 'carry-age', label: 'Years an infant is carried by its mother (chimpanzees: constant contact to about 7 months, travel with her for years)', min: 0, max: 6, cfg: true },
    { key: 'freeWalking', kind: 'on', def: false, flag: 'free-walking', label: 'Walking on the flat costs no energy (the old rule)', cfg: true },
    { key: 'walkCost', kind: 'num', def: 4, flag: 'walk-cost', label: 'Energy to walk, J per kg per metre (people about 2, chimpanzees about 8)', min: 0, max: 12, cfg: true },
    { key: 'fixedBodies', kind: 'on', def: false, flag: 'fixed-bodies', label: 'One body for every hominin, whatever its age or sex (the old rule; otherwise bodies grow, and males are heavier)', cfg: true },
    { key: 'femaleMass', kind: 'num', def: 30, flag: 'female-mass', label: 'Adult female hominin weight, kg (fossils: about 29-30)', min: 15, max: 60, cfg: true },
    { key: 'maleMass', kind: 'num', def: 42, flag: 'male-mass', label: 'Adult male hominin weight, kg (fossils: about 41-45)', min: 15, max: 80, cfg: true },
    { key: 'homininPairBonds', kind: 'on', def: false, flag: 'hominin-pair-bonds', label: 'Early hominins form lasting pair bonds, start in couples, and fathers help (the old rule; contested for 2.5 million years ago)', cfg: true },
    { key: 'noHomininSwimming', kind: 'on', def: false, flag: 'no-hominin-swimming', label: 'Hominins can never learn to swim (apes generally cannot)', cfg: true },
    { key: 'swimWatching', kind: 'on', def: false, flag: 'swim-watching', label: 'The old built-in rule: being near a swimmer teaches swimming (off by default since the realism audit)', cfg: true },
    { key: 'homininFishing', kind: 'on', def: false, flag: 'hominin-fishing', label: 'Hominins catch fish (the old rule; the first evidence of fish in hominin diets is 1.95 million years ago)', cfg: true },
    { key: 'furlessHominins', kind: 'on', def: false, flag: 'furless-hominins', label: 'Hominins sweat and feel rain as furless people do (the old rule; otherwise still hairy, as at 2.5 million years ago)', cfg: true },
    { key: 'easyNuts', kind: 'on', def: false, flag: 'easy-nuts', label: 'Every strike with a stone on a nut opens it (the old rule; otherwise cracking nuts takes years of practice)', cfg: true },
    { key: 'nutBeginner', kind: 'num', def: 0.02, flag: 'nut-beginner', label: "A beginner's chance that a strike opens a nut", min: 0, max: 0.83, cfg: true },
    { key: 'nutSessions', kind: 'num', def: 500, flag: 'nut-sessions', label: 'Strikes on nuts to get 80% of the way to an expert', min: 10, max: 10000, cfg: true },
    { key: 'noNutCopying', kind: 'on', def: false, flag: 'no-nut-copying', label: 'Copying on, but nothing is copied from a strike on a nut (a test switch)', cfg: true },
    { key: 'noCopying', kind: 'on', def: false, flag: 'no-copying', label: 'Nobody copies anyone — no learning by watching at all (a test switch: the negative control for spreading)', cfg: true },
    { key: 'copyBySurprise', kind: 'on', def: false, flag: 'copy-by-surprise', label: 'Copy an elder by its hidden surprise (the old rule); otherwise by what visibly came of its choice, a meal or a hurt', cfg: true },
    { key: 'copySequence', kind: 'off', def: true, flag: 'no-copy-sequence', label: 'Youngsters watching an elder in the same square learn from its whole path to a good result, not only the last step (off: none)', cfg: true },
    { key: 'copyFar', kind: 'on', def: false, flag: 'copy-far', label: 'Copy what worked from any elder in sight (otherwise only from one in the same square, as peering is close)', cfg: true },
    { key: 'copyMoves', kind: 'on', def: false, flag: 'copy-moves', label: 'Copy whatever an elder is doing, however it turns out (the old rule); otherwise copy what worked for it and avoid what did not', cfg: true },
    { key: 'backReplay', kind: 'off', def: true, flag: 'no-back-replay', label: 'At a good surprise the path that led to it is replayed backwards, crediting the steps before the reward (off: none)', cfg: true },
    { key: 'boostedValue', kind: 'on', def: false, flag: 'boosted-value', label: 'The estimate of value shares the one-try boost and fear (the old rule): good surprises count up to four times as much', cfg: true },
    { key: 'oldPlantPull', kind: 'on', def: false, flag: 'old-plant-pull', label: 'The hungry pull to try plants fires on grass too, which hominins cannot digest (the old rule)', cfg: true },
    { key: 'disease', kind: 'off', def: true, flag: 'no-disease', label: 'Outbreaks of a contagious illness among hominins (off: no disease)', cfg: true },
    { key: 'diseaseRate', kind: 'num', def: 1 / 7, flag: 'disease-rate', label: 'Outbreaks a year (an assumption: tested at 1/7 and 1/20)', min: 0, max: 2, cfg: true },
    { key: 'maleRank', kind: 'on', def: false, flag: 'male-rank', label: 'Mature males hold a rank among the other mature males of their band, from their age and body (prime males rank highest, as in wild chimpanzees). Nothing reads it unless coercion is on', cfg: true },
    { key: 'rankPrime', kind: 'num', def: 0.2, flag: 'rank-prime', label: 'Where in adult life a male\'s rank peaks, as a share of adult life (Gombe: alpha at about 21 years, maturity 15, a wild life to about 45; 0.1-0.4)', min: 0.05, max: 0.6, cfg: true },
    { key: 'coercion', kind: 'on', def: false, flag: 'coercion', label: 'Sexual coercion: a high-ranking male presses a female outside her swelling, it costs them both energy, and the pressure he has built up over months counts when a father is chosen (Feldblum et al. 2014, Gombe: that aggression predicted paternity). NOT forced copulation, which the evidence says is uncommon', cfg: true },
    { key: 'coercionRate', kind: 'num', def: 0.5, flag: 'coercion-rate', label: 'Bouts of aggression a day an alpha directs at one non-swollen female in his square (no published rate found; 0.1-2)', min: 0, max: 6, cfg: true },
    { key: 'coercionPaternity', kind: 'num', def: 1, flag: 'coercion-paternity', label: 'What all of a female\'s accumulated pressure is worth against a full bond when a father is chosen (1 = the same; 0 leaves the aggression and its cost but no paternity effect, which is the other end to run)', min: 0, max: 3, cfg: true },
    { key: 'coercionYears', kind: 'num', def: 2.5, flag: 'coercion-years', label: 'Half-life of a female\'s memory of who pressed her, in years (Feldblum\'s paternity signal spans the two to three years before conception)', min: 0.25, max: 5, cfg: true },
    { key: 'certainConception', kind: 'on', def: false, flag: 'certain-conception', label: 'Every cycle can conceive (the old rule); otherwise about 1 cycle in 5, as wild chimpanzees need about 5', cfg: true },
    { key: 'conceive', kind: 'num', def: 0.2, flag: 'conceive', label: 'Chance a cycle can lead to conception (Gombe and Kanyawara about 0.2, Mahale about 0.11; tested at 0.2 and 0.1)', min: 0.01, max: 1, cfg: true },
    { key: 'huntersAnywhere', kind: 'on', def: false, flag: 'hunters-anywhere', label: 'Hunters start (and newcomers arrive) anywhere that suits them, even far from all prey (the old rule)', cfg: true },
    { key: 'huntersForgetKills', kind: 'on', def: false, flag: 'hunters-forget-kills', label: 'Hunters do not remember where they ate meat (the old rule: only eating plants is remembered); otherwise their kill is remembered like any food', cfg: true },
    { key: 'unguardedSleep', kind: 'on', def: false, flag: 'unguarded-sleep', label: 'Birds strip a kill while its hunter sleeps beside it (the old rule); otherwise a hunter resting at its own kill keeps them off', cfg: true },
    { key: 'oldHomininStrikes', kind: 'on', def: false, flag: 'old-hominin-strikes', label: "A hominin's failed strike harms any prey the same, even a buffalo (the old rule); otherwise by its weight against the prey's", cfg: true },
    { key: 'fixedHuntPull', kind: 'on', def: false, flag: 'fixed-hunt-pull', label: "A hunter's inborn pull to attack prey beside it is the same fed or hungry (the old rule); otherwise most of it grows with hunger", cfg: true },
    { key: 'fruitHang', kind: 'num', def: 1 / 12, flag: 'fruit-hang', label: 'How long ripe fruit hangs, as a share of a year (an assumption: test 1/24 and 1/6)', min: 0.01, max: 0.5, cfg: true },
    { key: 'huntPullFixed', kind: 'num', def: 0.25, flag: 'hunt-pull-fixed', label: 'Share of the hunting pull that is there even when fed (an assumption: 0.1-0.5)', min: 0, max: 1, cfg: true },
    { key: 'instantMeals', kind: 'on', def: false, flag: 'instant-meals', label: 'A kill gives a hunter 70% of its store at once (the old rule); otherwise it fills the stomach and is digested over a day, and a full stomach is felt and makes it sleepy', cfg: true },
    { key: 'gutShare', kind: 'num', def: 0.25, flag: 'gut-share', label: "Most a hunter eats at once, share of its weight (hyena about 0.24; 0.15-0.33)", min: 0.05, max: 0.5, cfg: true },
    { key: 'digestHours', kind: 'num', def: 24, flag: 'digest-hours', label: 'Hours for a hunter to digest a full stomach (an assumption: 12-48)', min: 2, max: 96, cfg: true },
    { key: 'mealSleep', kind: 'num', def: 2, flag: 'meal-sleep', label: 'How much faster tiredness builds with a full stomach (an assumption: 0-4)', min: 0, max: 10, cfg: true },
    { key: 'noPreyMap', kind: 'on', def: false, flag: 'no-prey-map', label: 'No prey map: a few single animals on the whole planet (the old rule; on by default since entry 83)', cfg: true },
    { key: 'preyMap', kind: 'on', def: false, flag: 'prey-map', label: 'The land carries its antelope and buffalo as kg per square (about 5,000 kg per km²), shown as one herd per square around each hominin and hunter (scale step 1)', cfg: true },
    { key: 'preyLevel', kind: 'num', def: 5000, flag: 'prey-level', label: 'Prey map: mean kg of hoofed prey per km² (an assumption: 1,000-10,000)', min: 100, max: 30000, cfg: true },
    { key: 'buffaloShare', kind: 'num', def: 0.12, flag: 'buffalo-share', label: "Prey map: buffalo's share of the weight (MEASURED: 0.05-0.20, centre 0.12; Loliondo 17.6%, Serengeti long-grass group under 13%)", min: 0, max: 1, cfg: true },
    { key: 'preyRegrow', kind: 'num', def: 0.3, flag: 'prey-regrow', label: 'Prey map: regrowth per life-year at low numbers (MEASURED 0.1-0.4: impala 0.389, wildebeest 0.248, buffalo 0.208, from rmax = 1.375 x W^-0.315, Sinclair 2003. Nothing reaches 0.6)', min: 0, max: 3, cfg: true },
    { key: 'rotPerBite', kind: 'on', def: false, flag: 'rot-per-bite', label: 'Rotting meat: a 0.35 chance of falling sick at every 15-minute bite, whatever its size (bug B27); otherwise by the kg eaten', cfg: true },
    { key: 'meatUnits', kind: 'on', def: false, flag: 'meat-units', label: 'Hominins eat meat as shares of a body, the same energy whatever the animal (the old rule); otherwise in kg with its real energy', cfg: true },
    { key: 'biteBareKg', kind: 'num', def: 0.25, flag: 'bite-bare-kg', label: 'Meat a hominin tears off bare-handed in 15 minutes, kg (an assumption: 0.12-0.5)', min: 0.02, max: 2, cfg: true },
    { key: 'biteFlakeKg', kind: 'num', def: 0.75, flag: 'bite-flake-kg', label: 'Meat a hominin cuts with a flake in 15 minutes, kg (an assumption)', min: 0.05, max: 4, cfg: true },
    { key: 'adultHerds', kind: 'on', def: false, flag: 'adult-herds', label: 'Prey map: every animal in a herd is an adult of the kind\'s weight (the old rule); otherwise antelope herds hold yearlings, females and males', cfg: true },
    { key: 'youngShare', kind: 'num', def: 0.25, flag: 'young-share', label: "Prey map: yearlings' share of an antelope herd (about 0.25; 0.1-0.4)", min: 0, max: 0.6, cfg: true },
    { key: 'forestPrey', kind: 'num', def: 1000, flag: 'forest-prey', label: 'Prey map: forest antelope where open-country herds cannot live, kg per km² (an assumption: 300-3,000; 0 = none, the old rule)', min: 0, max: 5000, cfg: true },
    { key: 'preyZone', kind: 'num', def: 1, flag: 'prey-zone', label: 'Prey map: herds shown within this many squares of a hominin or hunter', min: 0, max: 4, cfg: true },
    { key: 'preyRadius', kind: 'num', def: 8, flag: 'prey-radius', label: 'Squares within which plant-eaters must live where a hunter starts or arrives (an assumption; tested at 8 and 4)', min: 1, max: 40, cfg: true },
    { key: 'openValley', kind: 'on', def: false, flag: 'open-valley', label: 'The open valley: the valley land comes from its position, so the 250 m window can move along the valley (with --valley; plan item 36)', cfg: true },
    { key: 'dexterity', kind: 'on', def: false, flag: 'dexterity', label: 'An inherited precision of the hand (thumb and finger) scales knapping flakes, cutting and digging with a flake', cfg: true },
    { key: 'dexMean', kind: 'num', def: 0.75, flag: 'dex-mean', label: 'Founders\' hand precision (1 = human-like, 0.5 = between gorilla and human; an assumption)', min: 0.2, max: 1.2, cfg: true },
    { key: 'berryAversion', kind: 'num', def: 0, flag: 'berry-aversion', label: 'Days a person refuses the poison berries it got sick on (0 = never learns in one trial; one-trial taste aversion in monkeys)', min: 0, max: 3650, cfg: true },
    { key: 'company', kind: 'num', def: 0, flag: 'company', label: 'Strength of the inborn pull of a lonely person back to the place it last saw its own kind (0 = none, the old rule; the pull of a mother to her child is about 3)', min: 0, max: 10, cfg: true },
    { key: 'follow', kind: 'num', def: 0, flag: 'follow', label: 'Strength of the inborn pull toward others of its own kind seen a little way off (0 = none, the old rule; the pull of a mother to her child is about 3)', min: 0, max: 10, cfg: true },
    { key: 'valleyRainMm', kind: 'num', def: 1000, flag: 'valley-rain-mm', label: 'With weather-year: rain in a valley year, millimetres. Pliocene Hadar 800-1200 (Bonnefille et al. 2004), today about 500; 1000 the middle (entry 451). 0 = the old rule, the globe model weather replayed raw, about 50,000-90,000 mm a year on a real year', min: 0, max: 3000, cfg: true },
    { key: 'petMm', kind: 'num', def: 2000, flag: 'pet-mm', label: 'With weather-year: potential evaporation from the soil, millimetres a year (central Afar about 2000)', min: 200, max: 4000, cfg: true },
    { key: 'soilCapMm', kind: 'num', def: undefined, flag: 'soil-cap-mm', label: 'Millimetres of plant-available water that one unit of soil moisture stands for (MEASURED for Vertisols, the Hadar floodplain soil: 110-250 per metre, FAO/Virmani 1982; central Ethiopia mean 122. Valley default 180, was 330 which exceeded every published figure)', min: 30, max: 400, cfg: true },
    { key: 'envClock', kind: 'on', def: undefined, flag: 'env-clock', label: 'Environment on the valley year: roots regrow over about two years, grass over about 12 weeks, young leaves over weeks', cfg: true },
    { key: 'clkRoot', kind: 'on', def: false, flag: 'clock-roots', label: 'Only the roots of the environment clock: roots regrow over about two years', cfg: true },
    { key: 'clkGrass', kind: 'on', def: false, flag: 'clock-grass', label: 'Only the grass of the environment clock: grass regrows over about 12 weeks', cfg: true },
    { key: 'clkLeaf', kind: 'on', def: false, flag: 'clock-leaves', label: 'Only the young leaves of the environment clock: 30 days to regrow, 15 to drop', cfg: true },
    { key: 'weanCare', kind: 'on', def: false, flag: 'wean-care', label: 'Mothers feed their young only until weaning, as chimpanzee mothers do', cfg: true },
    { key: 'fixedHabit', kind: 'on', def: false, flag: 'fixed-habit-probe', label: 'DIAGNOSTIC PROBE (never a result): brains bypassed by a fixed simple habit (eat when hungry, drink, flee, sleep, stay with the band; no learning, no mating)', cfg: true },
    { key: 'spinupDays', kind: 'num', def: undefined, flag: 'spinup-days', min: 0, max: 5000, label: 'Days of weather, soil and plant growth before the band arrives (0 = none; 365 + k starts the band k days into the year)', cfg: true },
    { key: 'leafCal', kind: 'on', def: undefined, flag: 'leaf-cal', label: 'Tree leaves flush on the season calendar, about a month before the rains (needs --weather-year)', cfg: true },
    { key: 'pans', kind: 'on', def: undefined, flag: 'pans', label: 'Rain water stands only in low pans (3% of land) and lasts weeks to months, not on every square for a few days (needs --weather-year)', cfg: true },
    { key: 'passFix', kind: 'on', def: undefined, flag: 'pass-fix', label: 'A hunter that passes a hominin by leaves only hominins alone for a while, not all prey (valley default)', cfg: true },
    { key: 'mateHunger', kind: 'on', def: undefined, flag: 'mate-hunger', label: 'A hungry body finds mating less rewarding: none at energy 20, full at 60 (valley default)', cfg: true },
    { key: 'mateCredit', kind: 'on', def: undefined, flag: 'mate-credit', label: 'The partner\'s mating reward counts only if it was mating itself, not whatever else it was doing (valley default)', cfg: true },
    { key: 'giveHandful', kind: 'on', def: undefined, flag: 'give-handful', label: 'A food gift is one handful (one 15-minute step of fruit, about 180 kcal), only to a child below 70 energy, not 12 store units (valley default)', cfg: true },
    { key: 'waterTrust', kind: 'num', def: undefined, min: 0, max: 3650, flag: 'water-trust', label: 'Remembered water seen wet long ago is trusted less: chosen by distance x (1 + days since seen wet / T) (an assumption; off = 0)', cfg: true },
    { key: 'patchyRain', kind: 'on', def: false, flag: 'patchy-rain', label: "The valley's recorded rain falls in moving storm cells, not on all 48,000 squares at once, and lightning falls where a cell is (the area-average is unchanged: the station record is not ours to alter)", cfg: true },
    { key: 'stormCellKm', kind: 'num', def: 10, min: 1, max: 25, flag: 'storm-cell-km', label: 'With --patchy-rain: how wide a storm cell is, km (radar cells about 90 km2, roughly 10 km across; East African convective systems mostly under 400 km2, about 20 km; an assumption for Gona 2.5 Ma)', cfg: true },
    { key: 'stormSpeedMs', kind: 'num', def: 13, min: 0, max: 30, flag: 'storm-speed-ms', label: 'With --patchy-rain: how fast the cells travel with the wind, m/s (13 by radar in a dry climate; African systems move at a similar order, 10-15; an assumption for Gona 2.5 Ma)', cfg: true },
    { key: 'stormCover', kind: 'num', def: 0.27, min: 0, max: 1, flag: 'storm-cover', label: 'With --patchy-rain: share of the ground under a cell (MEASURED: convective cores cover 27% of the rain-covered area over the tropics, Schumacher & Houze 2003; 1 = the old uniform rain)', cfg: true },
    { key: 'stormBg', kind: 'num', def: 0.244, min: 0, max: 1, flag: 'storm-bg', label: "With --patchy-rain: the rain between the cells as a share of a cell's rate (MEASURED: the convective rain rate is 4.1 times the stratiform one, Schumacher & Houze 2003; 0 = dry ground between cells, 1 = the old uniform rain)", cfg: true },
    { key: 'cgDensity', kind: 'num', def: undefined, min: 0.1, max: 300, flag: 'cg-density', label: 'Lightning strikes to the ground per km2 a year in the valley, following the rain (with --ears; default 2)', cfg: true },
    { key: 'treeHoleLitres', kind: 'num', def: undefined, min: 0, max: 1000, flag: 'tree-hole-litres', label: 'Litres the tree holes of one square hold when full; drinking uses them up (off = 0: they never run dry)', cfg: true },
    { key: 'lightningReal', kind: 'on', def: false, flag: 'lightning-real', label: 'With --ears: valley lightning also hits the ground: kills within 10 m, hurts within 30 m, may light dry fuel (off: sound only)', cfg: true },
    { key: 'lightIgn', kind: 'num', def: undefined, min: 0, max: 1, flag: 'light-ign', label: 'Chance a real lightning strike lights fully dry fuel (with --lightning-real; default 0.01)', cfg: true },
    { key: 'sandStreams', kind: 'num', def: undefined, min: 0, max: 100000, flag: 'sand-streams', label: 'Seasonal sandy stream beds where at least this many squares drain; water stays in the sand and digging finds it (off = 0)', cfg: true },
    { key: 'sandDays', kind: 'num', def: undefined, min: 1, max: 3650, flag: 'sand-days', label: 'Days a full sandy stream bed takes to empty (default 120)', cfg: true },
    { key: 'waterRoots', kind: 'num', def: undefined, min: 0, max: 1, flag: 'water-roots', label: 'Share of squares whose roots are water roots, about 90% water (off = 0)', cfg: true },
    { key: 'middayLog', kind: 'on', def: false, flag: 'midday-log', label: 'Diagnostics: where awake people spend midday, by month (changes nothing)', cfg: true },
    { key: 'lawsMask', kind: 'num', def: undefined, min: 0, max: 1023, flag: 'laws-mask', label: 'With --laws: which areas run under the laws (body 1, food 2, water on land 4, plants 8, fire 16, tools 32, coat 64, sound 128, senses 256, perception 512; default 1023 all)', cfg: true },
    { key: 'laws', kind: 'on', def: false, flag: 'laws', label: 'Substances and the coat under one set of laws (src/laws.js, src/coat.js): washing, drying, wiping, grooming by substance properties (off)', cfg: true },
    { key: 'materials', kind: 'on', def: false, flag: 'materials', label: 'Held things have properties (weight, hardness, length, sharpness, soaking up); leaves and grass can be picked up; a soft handful rubs instead of hitting (off)', cfg: true },
    { key: 'soiling', kind: 'on', def: false, flag: 'soiling', label: 'With --feces: dirt stays on the body after passing stool (much with diarrhoea); unpleasant, can make ill, washed by rain, groomed or wiped off (off)', cfg: true },
    { key: 'parasites', kind: 'on', def: false, flag: 'parasites', label: 'Lice and ticks: they breed or are picked up in grass, itch, ticks drain a little energy; staying beside someone grooms them, alone it scratches itself (off)', cfg: true },
    { key: 'heatPullStart', kind: 'num', def: undefined, min: 0.05, max: 0.8, flag: 'heat-pull-start', label: 'With --shade-only: felt heat above which the inborn pull to cover begins (registered 0.3, range 0.15-0.5)', cfg: true },
    { key: 'heatPullK', kind: 'num', def: undefined, min: 0.2, max: 12, flag: 'heat-pull-strength', label: 'With --shade-only: how strongly that pull weighs against hunger, thirst and fear (registered 3, range 1-6)', cfg: true },
    { key: 'shadeOnly', kind: 'on', def: false, flag: 'shade-only', label: 'When too hot, the inborn pull draws only to shade, not to water as well (primates do not wallow to cool down; their need for water when hot comes through thirst) (off)', cfg: true },
    { key: 'dreamYears', kind: 'num', def: undefined, min: 1, max: 40, flag: 'dream-years', label: 'The dream: a band with the labelled view lives this many years and has children; the real world then begins with those children, who have raw senses, what they learned and no labels (0 = no dream)', cfg: true },
    { key: 'medicine', kind: 'on', def: false, flag: 'medicine', label: 'Bitter pith (Vernonia) grows in the woodland and clears some of the worm load when chewed, as ailing chimpanzees at Mahale do; nothing tells them to, and the taste law pushes them away from it (needs --helminths) (off)', cfg: true },
    { key: 'smellMemory', kind: 'on', def: false, flag: 'smell-memory', label: 'A scent on the wind brings back what that kind of fruit did for it before - fed it, or made it ill - so a hominin can come to know a tree by its smell (needs --fruit-kinds) (off)', cfg: true },
    { key: 'fruitKinds', kind: 'on', def: false, flag: 'fruit-kinds', label: 'Several real kinds of fruit instead of one - fig, Grewia berry, marula, desert date, baobab - each with its own sweetness, sharpness, bitterness, energy, colour, scent and season, growing where its living kind grows (off)', cfg: true },
    { key: 'gutKcal', kind: 'on', def: false, flag: 'gut-kcal', label: 'The stomach empties at a steady rate of calories a minute rather than one fixed time for every food, so a belly of fruit clears in hours and hunger returns, while nuts and meat keep them full far longer (off)', cfg: true },
    { key: 'waterCamp', kind: 'on', def: false, flag: 'water-camp', label: 'Water in sight counts toward a place being worth settling for the night, and when the land is dry there is a pull back toward remembered water before thirst sets in (primates in dry habitats sleep near water; dry-season ranges contract around a fallback source) (off)', cfg: true },
    { key: 'outbreakSource', kind: 'on', def: false, flag: 'outbreak-source', label: 'A contagious illness must start in someone who was exposed - ate from a carcass, fed where dung lies, or carries worms - instead of appearing in a random person from nowhere; if nobody was exposed it does not start (off)', cfg: true },
    { key: 'oneDecay', kind: 'on', def: false, flag: 'one-decay', label: 'One rotting law for everything: warmth doubles the rate every 10 C and it needs water, so dry things keep. Before, only meat followed this and nuts, fallen fruit and branches had flat rates (off)', cfg: true },
    { key: 'branchFall', kind: 'on', def: false, flag: 'branch-fall', label: 'Branches come down by the falling law - their own weight plus the wind against what holds them - instead of a flat chance, so storms bring many down and still days few (off)', cfg: true },
    { key: 'fallenFruit', kind: 'on', def: false, flag: 'fallen-fruit', label: 'Ripe fruit falls to the ground instead of vanishing: anyone can eat it without climbing, and it goes bad over days (off)', cfg: true },
    { key: 'learnedEyes', kind: 'on', def: false, flag: 'learned-eyes', label: 'Real people do not see labels: the founders keep the labelled view (standing for the ape upbringing we do not simulate), and everyone born in this world sees only light and colour and must learn what things are (off)', cfg: true },
    { key: 'orbital', kind: 'on', def: false, flag: 'orbital', label: 'The slow wet-dry climate cycle driven by the Earth\'s orbit (our period is one of the named episodes of extreme variability); over one year it is almost flat (off)', cfg: true },
    { key: 'orbitalPeriod', kind: 'num', def: undefined, min: 5000, max: 100000, flag: 'orbital-years', label: 'With --orbital: years in that cycle (registered 21,000 for precession; 41,000 for obliquity, which one record favours)', cfg: true },
    { key: 'orbitalAmp', kind: 'num', def: undefined, min: 0.05, max: 0.9, flag: 'orbital-swing', label: 'With --orbital: how far the rain swings either side of the record (registered 0.4)', cfg: true },
    { key: 'orbitalPhase', kind: 'num', def: undefined, min: 0, max: 1, flag: 'orbital-phase', label: 'With --orbital: where in the cycle this run begins (0-1 of the cycle)', cfg: true },
    { key: 'kinDistress', kind: 'on', def: false, flag: 'kin-distress', label: 'A call heard from someone it cares for, who is badly hungry, thirsty or hurt, is felt as discomfort by the hearer, so that one\'s relief is felt as relief (great apes console the distressed; mainly those socially close) (off)', cfg: true },
    { key: 'effortCounts', kind: 'on', def: false, flag: 'effort-counts', label: 'Work at a place adds up instead of each try being a fresh lottery: a dug hole stays dug, a struck shell stays cracked, broken soil stays broken (the same average number of tries) (off)', cfg: true },
    { key: 'cancer', kind: 'on', def: false, flag: 'cancer', label: 'Cancer: a yearly chance rising steeply with age, then months of wasting, then death; at an ape-like lifespan it should kill almost nobody (off)', cfg: true },
    { key: 'malaria', kind: 'on', def: false, flag: 'malaria', label: 'Ape malaria: bouts by warmth and wet ground, immunity with each bout, a fever\'s energy cost, no death of its own (off)', cfg: true },
    { key: 'helminths', kind: 'on', def: false, flag: 'helminths', label: 'Gut worms: picked up eating where dung lies, more in the wet; the load costs energy (off)', cfg: true },
    { key: 'snakes', kind: 'on', def: false, flag: 'snakes', label: 'Snakebite on the ground in grass or bush, more at night; some bites kill (off)', cfg: true },
    { key: 'carcassDisease', kind: 'on', def: false, flag: 'carcass-disease', label: 'Some plant-eaters dying of illness carry a germ that can kill whoever eats from them (off)', cfg: true },
    { key: 'diseaseSeason', kind: 'on', def: false, flag: 'disease-season', label: 'Contagious outbreaks start more often in the rains, the same number a year (off)', cfg: true },
    { key: 'fallsReal', kind: 'on', def: false, flag: 'falls-real', label: 'Falls from the sleeping tree at the rate seen in wild chimpanzees (off: the old, far higher rate)', cfg: true },
    { key: 'groomAct', kind: 'on', def: false, flag: 'groom-act', label: 'Grooming is a deliberate act: reaching for the one beside it with empty hands and nothing to pick up; staying beside someone no longer grooms them (off)', cfg: true },
    { key: 'sweatFelt', kind: 'on', def: false, flag: 'sweat-felt', label: 'Warm discomfort follows how wet the skin is with sweat (Gagge 1967), not only core temperature (off)', cfg: true },
    { key: 'bandInfants', kind: 'on', def: false, flag: 'band-infants', label: 'The founding band\'s children range from newborn up (off: from about 1 year), so a real share are unweaned infants', cfg: true },
    { key: 'urine', kind: 'on', def: false, flag: 'urine', label: 'A bladder: urine fills it (water is still lost as before), an urge to stop, passed when still; a wet patch smells for a day (off)', cfg: true },
    { key: 'infantPull', kind: 'num', def: undefined, min: 0, max: 10, flag: 'infant-pull', label: 'Young females who have not borne young are drawn to other mothers\' infants, rising to a peak at maturity (off = 0)', cfg: true },
    { key: 'earsAll', kind: 'on', def: false, flag: 'ears-all', label: 'With --ears: hunters and grazers also hear stone, kill and thunder sounds by their own ears; they turn toward them and startle (off: only hominins)', cfg: true },
    { key: 'leafSeason', kind: 'on', def: false, flag: 'leaf-season', label: 'Leaf water follows the soil: about 78% water when wet, 55% when dry (off: one value all year)', cfg: true },
    { key: 'fecesNet', kind: 'on', def: false, flag: 'feces-net', label: 'With --feces: the human share of stool water (150 mL a day at 70 kg) is taken out of the daily water drain, so stool water is not counted twice (off)', cfg: true },
    { key: 'ears', kind: 'on', def: false, flag: 'ears', label: 'Each kind of animal hears by its own measured hearing curve; every sound above it is heard, not only the loudest; thunder to 16-25 km (off)', cfg: true },
    { key: 'waterStrength', kind: 'num', def: undefined, min: 0, max: 3650, flag: 'water-strength', label: 'Water places held by strength: a thirsty drink strengthens a place, strength fades by e every this many days (off = 0)', cfg: true },
    { key: 'waterLasting', kind: 'on', def: false, flag: 'water-lasting', label: 'Water places found dry are remembered as dry; a place is expected wet only if seen wet for as long as since last seen (off)', cfg: true },
    { key: 'waterRecall', kind: 'num', def: undefined, min: 0, max: 10, flag: 'water-recall', label: 'A thirsty person is drawn toward remembered water, not only water in sight (inborn in mammals; off = 0)', cfg: true },
    { key: 'feces', kind: 'num', def: undefined, min: 0, max: 96, flag: 'feces', label: 'Stool: food leaves a remainder that reaches the rectum over this many hours; urge, holding, pain, water lost, smell, disgust and gut infection (off = 0)', cfg: true },
    { key: 'noises', kind: 'on', def: false, flag: 'noises', label: 'Thunder and the noise of a kill travel by the sound physics; loud sudden sounds startle (fear, waking) and hearers turn to look (off: silent)', cfg: true },
    { key: 'strikeSound', kind: 'on', def: false, flag: 'strike-sound', label: 'Stone striking stone (or a nut or bone) makes a sharp sound; those who hear it turn to look (loudness an assumption; off: silent)', cfg: true },
    { key: 'homGut', kind: 'num', def: undefined, min: 0, max: 48, flag: 'hom-gut', label: 'A hominin stomach: food is digested over about this many hours, and a full stomach stops eating (an assumption from human data; off = 0)', cfg: true },
    { key: 'homGutShare', kind: 'num', def: undefined, min: 0.01, max: 0.2, flag: 'hom-gut-share', label: 'How much wet food the stomach holds, as a share of body weight (an assumption; default 0.05)', cfg: true },
    { key: 'foodWaterKind', kind: 'on', def: false, flag: 'food-water-kind', label: 'Each food gives its own water (fruit, leaves, roots, meat, termites, nuts) plus the water made burning food (off: every plant food the same)', cfg: true },
    { key: 'springs', kind: 'num', def: undefined, min: 0, max: 50, flag: 'springs', label: 'Springs and seeps on the valley sides, this many per 100 km2; they never dry (Cuthbert & Ashley 2014; the count is an assumption; off = 0)', cfg: true },
    { key: 'treeHoles', kind: 'num', def: 0, min: 0, max: 1, flag: 'tree-holes', label: 'Whether squares with tree cover have water-holding hollows (0 = none). NO LONGER A COUNT OF DAYS: entry 347 retired that number. How long a hole holds water now follows from its measured depth (holeDepthMm, 3-32 cm surveyed), its shelter (holeShade) and the same evaporation law as every other open store', cfg: true },
    { key: 'waterPlaces', kind: 'num', def: undefined, min: 0, max: 50, flag: 'water-places', label: 'How many water places a person remembers (off = 0: only the last one seen)', cfg: true },
    { key: 'waterMemDays', kind: 'num', def: undefined, min: 0, max: 36500, flag: 'water-mem-days', label: 'Days a water place is remembered (chimpanzees recall fruit trees for up to 3 years, Janmaat et al. 2013; off = 0: 60 days)', cfg: true },
    { key: 'waterHear', kind: 'num', def: undefined, min: 0, max: 0.6, flag: 'water-hear', label: 'A river is heard within this many squares, seen or not. MEASURED (Fraticelli, Klaus & Lorenzi 2026, JASA 159:3999-4020, open access, 1,500 listeners): detection of a 5 m wide stream at 0.15-0.26 m3/s in quiet Mediterranean forest is perfect at 0 m and falls to chance by 50 m; 65-85% correct at 100 m in summer, at chance by 75-100 m in spring. Large falls carry to 130-150 m. A square is 250 m, so 50 m = 0.2 squares and even a waterfall is 0.6. The range was 0-20 squares (up to 5 km), wrong by about fifty-fold at its useful end. At this grid a river is INAUDIBLE FROM THE NEXT SQUARE, so this cannot be a way of finding unseen water; off = 0', cfg: true },
    { key: 'crocShare', kind: 'num', def: undefined, min: 0, max: 1, flag: 'croc-share', label: 'Crocodiles live only in some 2 km stretches of the river (this share of them); rain pans never (an assumption; off = 0: every stretch)', cfg: true },
    { key: 'croc', kind: 'num', def: undefined, min: 0, max: 0.01, flag: 'croc', label: 'Crocodiles: chance per step that one strikes a hominin drinking, wading or swimming at a river or lake (kills 6 in 10; an assumption, no published rate; off = 0)', cfg: true },
    { key: 'sedgeRate', kind: 'num', def: undefined, min: 0, max: 40, flag: 'sedge-rate', label: 'Sedge corms at the water\'s edge pay this many kcal a minute (Macho 2014: about 14-20 for a hominin with adult hand skills; off = 0, the general root rate 6)', cfg: true },
    { key: 'oneVoice', kind: 'on', def: false, flag: 'one-voice', label: 'Silence against making a sound is one choice, not one against three (cry, scream, speak), as walking is one choice', cfg: true },
    { key: 'mateReady', kind: 'num', def: undefined, min: 0, max: 50, flag: 'mate-ready', label: 'No wish to mate in a body that is not ready (hungry, thirsty, pregnant or nursing): how strongly the wish is absent (20 = none; off = 0)', cfg: true },
    { key: 'bodyReserve', kind: 'num', def: undefined, min: 0, max: 0.25, flag: 'body-reserve', label: 'Fat and lean: a starving body lives on its lean tissue after its fat; F = fat share of body weight (wild apes about 0.036, range 0.01-0.086; off = 0)', cfg: true },
    { key: 'starveSlow', kind: 'num', def: undefined, min: 0, max: 0.5, flag: 'starve-slow', label: 'A starving body burns up to this share less as its store falls below half (fasts: 15-25%; valley default 0.2)', cfg: true },
    { key: 'adaptiveReward', kind: 'on', def: undefined, flag: 'adaptive-reward', label: 'Big moments (sleep replay, path replay, copying) are judged against the creature\'s own recent rewards, not a fixed 0.3 (valley default)', cfg: true },
    { key: 'smallPreySense', kind: 'on', def: undefined, flag: 'small-prey-sense', label: 'Prey too big to attack is not felt as prey beside (valley default)', cfg: true },
    { key: 'cycleWaitYears', kind: 'num', def: 0, min: 0, max: 6, flag: 'cycle-wait-years', label: 'Years a mother waits and nurses after a birth before cycling again (0 = the model default 2.25; chimpanzees 3.9 at Gombe, 4.6 at Mahale)', cfg: true },
    { key: 'founderNursing', kind: 'on', def: false, flag: 'founder-nursing', label: 'The starting mothers of young children are nursing them and do not cycle until the nursing time ends, as every mother who gives birth in the world is', cfg: true },
    { key: 'coverCut', kind: 'num', def: 0, min: 0, max: 0.5, flag: 'valley-cover-cut', label: 'Tree cover a square needs to bear fruit and leaves (0 = old rule: 0.25 and 0.3, set for the globe\'s 3 km squares; 0.02 = a few trees in 6.25 ha)', cfg: true },
    { key: 'digNet', kind: 'on', def: false, flag: 'dig-net', label: 'The root feeding rate is the net rate per step of digging, not capped again after the chance of success', cfg: true },
    { key: 'drinkLitres', kind: 'on', def: false, flag: 'drink-litres', label: 'A drink takes the litres drunk from a pan, not 10 mm off the whole 6.25 ha square', cfg: true },
    { key: 'diurnalRange', kind: 'num', def: undefined, min: 0, max: 25, flag: 'diurnal-range', label: 'Degrees between the coolest (dawn) and warmest (15:00) air of the day, for body heat (valley default 12; 0 = old rule: flat day, night 4 C cooler)', cfg: true },
    { key: 'bodyHeat', kind: 'on', def: undefined, flag: 'body-heat', label: 'Body temperature and sweating: metabolism, work and the sun heat the body; sweat cools it and costs water; heatstroke at 42.5 C (valley default)', cfg: true },
    { key: 'sunHeat', kind: 'num', def: 0, min: 0, max: 15, flag: 'sun-heat', label: 'Heat of the open sun by day above the shade air temperature, cut by tree cover (about 8 C; 0 = old rule, shade cools 4 C)', cfg: true },
    { key: 'waterCool', kind: 'num', def: 6, min: 0, max: 10, flag: 'water-cool', label: 'How much standing in water cools, in C (6 = old rule, no source found)', cfg: true },
    { key: 'actPhysics', kind: 'on', def: undefined, flag: 'act-physics', label: 'Calls and matings cost their seconds of effort (a call about 10 s at twice resting, a mating about 15 s at four times), not 0.02 and 0.5 of the store', cfg: true },
    { key: 'palRest', kind: 'num', def: undefined, min: 0, max: 3, flag: 'pal-rest', label: 'The steady daily drain without travel, as a multiple of resting (chimpanzees 1.33: TEE 1,722 kcal less 102 for walking and climbing, Pontzer 2016); walking and climbing are charged step by step (0 = old rule: the full 1.7 plus travel again)', cfg: true },
    { key: 'meatSame', kind: 'on', def: undefined, flag: 'meat-same', label: 'Meat and marrow are valued against the same daily need the body burns by (off: a formula about 20% lower, so meat was worth too much)', cfg: true },
    { key: 'foodWater', kind: 'num', def: undefined, min: 0, max: 1, flag: 'food-water', label: 'Moist food brings water: share of a day\'s water in a day\'s food (wild chimpanzee diet about 0.9, Hadza diet about 0.2; 0 = old rule, none)', cfg: true },
    { key: 'workHeat', kind: 'num', def: 0, min: 0, max: 20, flag: 'work-heat', label: 'A working body makes heat: degrees of felt air per unit of metabolic rate above rest (0 = off; 6.5 from textbook heat transfer)', cfg: true },
    { key: 'confront', kind: 'on', def: false, flag: 'confront', label: 'A hominin can go at a hunter beside it (the brain chooses; the fight uses the existing strike rules)', cfg: true },
    { key: 'intakeRate', kind: 'on', def: undefined, flag: 'intake-rate', label: 'Real feeding speed: one 15-minute step gives at most what wild chimpanzees take in (fruit 12.2 kcal a minute, leaves 7.8, roots 6, termites 2.8)', cfg: true },
    { key: 'soundSquare', kind: 'on', def: undefined, flag: 'sound-square', label: 'Sound in the valley travels over real 250 m squares, not 3 km ones', cfg: true },
    { key: 'thirstDays', kind: 'num', def: undefined, min: 0, max: 60, flag: 'thirst-days', label: 'Days a full hominin lasts without drinking, before heat (0 = old rule, 25 days)', cfg: true },
    { key: 'climbPhysics', kind: 'on', def: undefined, flag: 'climb-physics', label: 'Climbing to a nest costs what lifting the body 12 m costs', cfg: true },
    { key: 'needWakes', kind: 'on', def: undefined, flag: 'need-wakes', label: 'A hominin below 20 energy or 20 water does not sleep on', cfg: true },
    { key: 'pregReal', kind: 'num', def: undefined, min: 0, max: 1, flag: 'preg-real', label: 'Pregnancy raises the daily energy need by this share (primates about 0.25; 0 = old rule)', cfg: true },
    { key: 'walkSquare', kind: 'on', def: undefined, flag: 'walk-square', label: 'Walking cost per valley square uses its real 250 m, not the globe square of 3 km', cfg: true },
    { key: 'giveFair', kind: 'on', def: undefined, flag: 'give-fair', label: 'Food a mother gives is worth more to a smaller child (12 x the size ratio), not 12 either way', cfg: true },
    { key: 'fireClock', kind: 'on', def: undefined, flag: 'fire-clock', label: 'Fire: a grass square burns out in about two 15-minute steps (a front passing at 0.12-0.14 m/s), not about thirty', cfg: true },
    { key: 'weatherYear', kind: 'on', def: undefined, flag: 'weather-year', label: 'Valley weather: stretch the recorded Gona weather (a 288-step year) to the valley\'s own year, so rain seasons last months, not hours', cfg: true },
    { key: 'digSoil', kind: 'num', def: 0, flag: 'dig-soil', label: 'Test arm: bare-hand digging fails on dry ground: the chance is dig-bare on soaked soil and (1 minus this) times that on bone-dry soil (0 = the same everywhere)', min: 0, max: 1, cfg: true },
    { key: 'digBare', kind: 'num', def: 0.15, flag: 'dig-bare', label: 'Chance a bare-handed try at digging roots succeeds (an assumption; 0.15 until tested)', min: 0.05, max: 1, cfg: true },
    { key: 'fidelity', kind: 'num', def: 0, flag: 'fidelity', label: 'Site fidelity: the strength of the pull back toward the centre of the places a person has been (0 = off)', min: 0, max: 10, cfg: true },
    { key: 'yearSwing', kind: 'num', def: 0, flag: 'year-swing', label: 'Good and bad years: the spread (CV) of one yearly growth factor on all plant foods (0 = every year the same)', min: 0, max: 1, cfg: true },
    { key: 'yearMean', kind: 'num', def: 1, flag: 'year-mean', label: 'Plant food supply: each year, growth is multiplied by this (1 = as before)', min: 0.1, max: 5, cfg: true },
    { key: 'emptyEat', kind: 'num', def: 0, flag: 'empty-eat', label: 'Test arm: an eat step that raises no energy (with room to eat) costs this many steps of extra resting burn (0 = free, as before)', min: 0, max: 20, cfg: true },
    { key: 'hungerMate', kind: 'num', def: 0, flag: 'hunger-mate', label: 'Test arm: hunger lowers the pull to mate, step by step, from none at 70% energy to this size at starvation (0 = no such effect)', min: 0, max: 20, cfg: true },
    { key: 'hungerSearch', kind: 'num', def: 0, flag: 'hunger-search', label: 'Test arm: a hungry person with no food in sight keeps walking the way it was going (0 = no such pull; size of the pull when fully hungry)', min: 0, max: 10, cfg: true },
    { key: 'thirstSearch', kind: 'num', def: 0, flag: 'thirst-search', label: 'Test arm: a thirsty person with no water in sight and none underfoot keeps walking the way it was going (0 = no such pull; size of the pull when fully thirsty). The thirst twin of hunger-search, which had none. Savanna baboons at Issa travel 3.01 km a day in the dry season against 1.06 in the wet; Tsavo elephants walk less tortuous, more directed paths to water in the dry season. It adds NO pull toward unseen water and NO memory of dry ground', min: 0, max: 10, cfg: true },
    { key: 'dryWork', kind: 'on', flag: 'dry-work', label: 'Test arm: a body short of water does a given piece of work at a higher energy cost. Endurance is impaired above about 2% of body mass lost as water, most clearly in heat (31-32 C, this valley). The FEELING of thirst was always built and escalates; the body never changed. Thinking and sight are deliberately left alone: the 2018 meta-analysis says there is no clear threshold for cognitive impairment', cfg: true },
    { key: 'fatF', kind: 'num', def: 1, flag: 'fat-f', label: 'Test arm: how many times as much reserve (days of energy store) a female carries compared with before (1 = as before; people about 1.6)', min: 1, max: 4, cfg: true },
    { key: 'fertCond', kind: 'num', def: 0, flag: 'fertile-by-energy', label: 'Test arm: a female conceives only as well as her month-average energy allows (0 = no link, as before; N = full chance at energy N, none at 45)', min: 0, max: 100, cfg: true },
    { key: 'thinBirth', kind: 'num', def: 0, flag: 'thin-birth', label: 'Test arm (needs fertile-by-energy): extra danger of a birth for a mother with no reserve, as a multiple of the usual 1 in 100', min: 0, max: 20, cfg: true },
    { key: 'feedAdult', kind: 'num', def: 0, flag: 'feed-adult', label: 'Test arm: how far a grown person cares for a starving grown female (0 = not at all, 1 = as for its own young)', min: 0, max: 1, cfg: true },
    { key: 'mateBonus', kind: 'num', def: 1, flag: 'mate-bonus', label: 'The reward for a mating, as a multiple of the old size (1 = as before)', min: 0, max: 2, cfg: true },
    { key: 'hfTau', kind: 'num', def: 30, flag: 'hf-tau', label: 'Days over which that centre of activity follows the person', min: 5, max: 365, cfg: true },
    { key: 'seekGain', kind: 'num', def: 1, flag: 'seek-gain', label: 'Strength of the inborn pull of a hungry body toward food it can see (1 = the old strength)', min: 0.5, max: 12, cfg: true },
    { key: 'starve', kind: 'num', def: 0, flag: 'starve', label: 'Strength of the starvation override: below 30% energy a person eats anything edible where it stands and does not mate, give food away or stand still (0 = off)', min: 0, max: 20, cfg: true },
    { key: 'traces', kind: 'on', def: false, flag: 'traces', label: 'Place memory as traces: a good meal strengthens a remembered place, time weakens it, a visit that finds nothing weakens it sharply; when hungry a trace comes to mind by chance (chimpanzees keep a long-term what-where memory of fruit trees)', cfg: true },
    { key: 'followCap', kind: 'num', def: 99, flag: 'follow-cap', label: 'The follow pull stops once others are seen in this many of the 8 directions (99 = never; small number = small parties)', min: 1, max: 99, cfg: true },
    { key: 'passCd', kind: 'num', def: 4, flag: 'pass-cd', label: 'Steps a hunter leaves a hominin alone after passing it by (4 = retried within the hour; 96 = a day)', min: 1, max: 960, cfg: true },
    { key: 'homTry', kind: 'num', def: 1, flag: 'hom-try', label: 'The share of a hunter\'s tries at a hominin that go ahead (1 = all; calibrated against the real attack rate on chimpanzees)', min: 0, max: 1, cfg: true },
    { key: 'valleyPrey', kind: 'on', def: false, flag: 'valley-prey-scale', label: 'In the valley, the prey map holds its kg per km2 over a 0.0625 km2 square, not a 9 km2 one (the old rule gave 144 times too much prey)', cfg: true },
    { key: 'kidPull', kind: 'num', def: 1, flag: 'kid-pull', label: 'Multiplier on the child\'s pull to stay near its carers (1 = the old strength: 3 under 5 years, 1.5 after)', min: 0, max: 10, cfg: true },
    { key: 'noBigAtk', kind: 'on', def: false, flag: 'no-big-attacks', label: 'Hominins do not attack prey heavier than the largest they can bring down (chimpanzees take prey of a few kg)', cfg: true },
    { key: 'homAvoid', kind: 'on', def: false, flag: 'hom-avoid', label: 'Hunters take primates less than their share of the available prey (leopard 0.55, hyena 0.03)', cfg: true },
    { key: 'atkHom', kind: 'num', def: undefined, flag: 'atk-hom', label: 'A hunter\'s base success per attack on a hominin (before size odds)', min: 0, max: 1, cfg: true },
    { key: 'atkHomEasy', kind: 'num', def: undefined, flag: 'atk-hom-easy', label: 'The same on a sleeping or young hominin', min: 0, max: 1, cfg: true },
    { key: 'realDensities', kind: 'on', def: false, flag: 'real-densities', label: 'Hunters at real densities near people (no rescue floor, no caps, no hunter births)', cfg: true },
    { key: 'densMul', kind: 'num', def: 1, flag: 'dens-mul', label: 'All hunter densities times this (sensitivity)', min: 0, max: 10, cfg: true },
    { key: 'treeMin', kind: 'num', def: undefined, flag: 'tree-min', label: 'With --real-trees, unset means wherever a square holds a tree (2% cover); without it, 0.4. Tree cover a square needs for a hominin to climb a tree in it (0.4 was set for the globe\'s 3 km squares; an assumption)', min: 0.01, max: 1, cfg: true },
    { key: 'nestPull', kind: 'num', def: 1, flag: 'nest-pull', label: 'Times the dusk pull of a tree-sleeping ape up a tree (an assumption; real chimpanzees nest in trees on 88-97% of nights)', min: 0, max: 20, cfg: true },
    { key: 'valleySpeed', kind: 'num', def: undefined, flag: 'valley-speed', label: 'Valley only: multiplier on every kind\'s speed in squares per step (12 = the globe\'s km per step; an assumption)', min: 0.25, max: 24, cfg: true },
    { key: 'densZone', kind: 'num', def: undefined, flag: 'dens-zone', label: 'Squares around each hominin that hold their share of hunters: about 4.5 km, so 1 on the globe and 18 in the valley (entry 407)', min: 0, max: 40, cfg: true },
    { key: 'guessDensMul', kind: 'num', def: 1, flag: 'guess-dens-mul', label: 'The extinct hunters\' densities (sabre-tooth, Dinofelis, Homotherium, giant hyena: stand-ins, nothing measures them) times this; leopard and hyena untouched (an assumption, tested 0.25-2; entry 443)', min: 0, max: 5, cfg: true },
    { key: 'densTau', kind: 'num', def: 5, flag: 'dens-tau', label: 'Days over which newcomers fill a gap in hunter numbers (an assumption)', min: 0.5, max: 60, cfg: true },
    { key: 'rescue', kind: 'off', def: true, flag: 'no-rescue', label: 'Newcomers from the wider population arrive when a hunter kind is rare (off: a closed world, where a kind can die out for good)', cfg: true },
    { key: 'rescueRate', kind: 'num', def: 1, flag: 'rescue-rate', label: 'Newcomers a year for a rare hunter kind (an assumption; tested at 1 and 0.25)', min: 0, max: 12, cfg: true },
    { key: 'oldMating', kind: 'on', def: false, flag: 'old-mating', label: 'The old mating rule: after any mating she waits the whole nursing time, he waits 36 days and pays 10 energy', cfg: true },
    { key: 'maleWait', kind: 'num', def: 1, flag: 'male-wait', label: 'Hours before a male hominin can mate again (an assumption; tested at 1 and 4)', min: 0.25, max: 48, cfg: true },
    { key: 'oneSocialGene', kind: 'on', def: false, flag: 'one-social-gene', label: 'One inherited gene for copying others and for feeling their pain and fear (the old rule); otherwise two separate genes', cfg: true },
    { key: 'temperament', kind: 'off', def: true, flag: 'no-temperament', label: 'Inborn temperament (bold or timid) differs between individuals and is inherited (off: everyone equally fearful)', cfg: true },
    { key: 'parentalCare', kind: 'off', def: true, flag: 'no-parental-care', label: 'How strongly parents share with their own hungry young differs and is inherited (off: every parent equally)', cfg: true },
    { key: 'oldHunger', kind: 'on', def: false, flag: 'old-hunger', label: 'Hunger and thirst only add a pull, as other urges do (the old rule); otherwise they come first, with food or water in reach, and quieten exploring and copying', cfg: true },
    { key: 'hungerPull', kind: 'num', def: 6, flag: 'hunger-pull', label: 'How strongly hunger and thirst win when food or water is in reach (an assumption)', min: 0, max: 20, cfg: true },
    { key: 'naive', kind: 'on', def: false, flag: 'naive-founders', label: 'Founders start with blank minds (the old rule); otherwise they practise their kind’s ordinary life for a few years before the world begins', cfg: true },
    { key: 'practiceDays', kind: 'num', def: 0, flag: 'practice-days', label: 'Days of founders’ practice before the world begins (off by default: it did not reduce hunger and drowning doubled; 10 was about 3 years of the old short year; in the valley year 365 is one year)', min: 0, max: 400, cfg: true },
    { key: 'lust', kind: 'num', def: 2, flag: 'lust', label: 'Inborn pull of a ready adult toward a ready partner (0: none; an assumption, tested at 1 and 3)', min: 0, max: 10, cfg: true },
    { key: 'leaves', kind: 'off', def: true, flag: 'no-leaves', label: 'Early hominins can live on leaves when fruit is short (off: they get nothing from them)', cfg: true },
    { key: 'leafValue', kind: 'num', def: 0.64, flag: 'leaf-value', label: 'Food from leaves a minute, as a share of ripe fruit (evidence: 0.48–0.64)', min: 0, max: 1, cfg: true },
    { key: 'shield', kind: 'on', def: false, flag: 'shield-founders', label: "Predators cannot take the founding generation's young (the old rule)", cfg: true },
    { key: 'shelter', kind: 'off', def: true, flag: 'no-shelter', label: 'Branches can be heaped into a shelter (off: no more than a few to a place)', cfg: true },
    { key: 'care', kind: 'off', def: true, flag: 'no-care', label: 'Many hands feed a child; children stay close (off: only parents and grandmothers feed a child)', cfg: true },
    { key: 'vicar', kind: 'off', def: true, flag: 'no-vicar', label: 'People learn from seeing others hurt', cfg: true },
    { key: 'pickyCopy', kind: 'off', def: true, flag: 'no-picky', label: 'Choosy copying (off: copy the nearest elder blindly)', cfg: true },
    { key: 'soundPhysics', kind: 'off', def: true, flag: 'old-sound', label: 'Sound by the physics of air (off: heard within 2.2 squares)', cfg: true },
    { key: 'animalCalls', kind: 'off', def: true, flag: 'no-calls', label: 'Animals call (howls, roars, alarm snorts)', cfg: true },
    { key: 'modernVoice', kind: 'on', def: false, flag: 'modern-voice', label: 'Everyone starts with a modern voice, pointing and shared attention', cfg: true },
    { key: 'retina', kind: 'on', def: false, flag: 'retina', label: 'Raw vision (no labelled senses) for EVERYONE, founders too - a test arm; the real world uses --learned-eyes, where the founders keep the labelled view and everyone born in the world sees raw (the owner, 26 Dec 2026)', cfg: true },
  ];

  // command-line style arguments ({ days: '30', 'no-vicar': true, ... }) → settings
  // names the command line uses for the run itself, not for the world (tools/experiment.js)
  const RUN_ONLY = new Set(['seeds', 'workers', 'worker', 'out']);
  function fromArgs(a) {
    // A name nobody knows used to be ignored in silence, so a run asked for '--real-world' and got the plain default world with all
    // 121 preset settings missing, and nothing said so (entry 399, 26 Dec 2026). Refuse it instead.
    const known = new Set(SETTINGS.map((s) => s.flag)), unknown = Object.keys(a || {}).filter((k) => !known.has(k) && !RUN_ONLY.has(k));
    if (unknown.length)
      throw new Error('no such setting: ' + unknown.map((k) => '--' + k).join(', ') + ' (a name nobody knows would set nothing; for the real world use { ...require(\'./real-world\').ON })');
    const v = {};
    for (const s of SETTINGS) {
      if (s.kind === 'num') v[s.key] = a[s.flag] === undefined ? s.def : Number(a[s.flag]);
      else if (s.kind === 'on') v[s.key] = a[s.flag] === undefined ? s.def : !(a[s.flag] === false || a[s.flag] === 'false' || a[s.flag] === '0'); // def undefined: the world's own default (the realistic valley, 13 Dec 2026); --flag false turns it off
      else v[s.key] = !a[s.flag];
    }
    return build(v);
  }
  // a plain object of setting values (missing ones take their default) → settings
  function build(v) {
    const S = { days: 60, brain: 64, cfg: {} };
    for (const s of SETTINGS) {
      const x = v[s.key] === undefined ? s.def : s.kind === 'num' ? Number(v[s.key]) : !!v[s.key];
      if (s.cfg) S.cfg[s.key] = x;
      else S[s.key] = x;
    }
    return S;
  }
  // settings → the command that runs the same experiment without a browser
  function command(S, seeds, workers) {
    const parts = ['node tools/experiment.js', '--seeds ' + seeds];
    for (const s of SETTINGS) {
      const x = s.cfg ? S.cfg[s.key] : S[s.key];
      if (s.kind === 'num') {
        if (x !== s.def) parts.push('--' + s.flag + ' ' + x);
      } else if (s.kind === 'on') {
        if (x) parts.push('--' + s.flag);
        else if (x === false && s.def === undefined) parts.push('--' + s.flag + ' false');
      } else if (!x) parts.push('--' + s.flag);
    }
    if (workers > 1) parts.push('--workers ' + workers);
    return parts.join(' ');
  }

  function seedList(s) {
    const out = [];
    for (const raw of String(s).split(',')) {
      const part = raw.trim();
      if (!part) continue;
      const m = part.match(/^(\d+)\s*-\s*(\d+)$/);
      if (m) for (let x = +m[1]; x <= +m[2]; x++) out.push(x);
      else if (/^\d+$/.test(part)) out.push(+part);
      else throw new Error('Cannot read the seeds: ' + s);
    }
    return out;
  }

  // Run one seeded world and measure it. onDay(day) is called after each day, if given; return true
  // from it to stop early.
  function runWorld(E, seed, S, onDay) {
    E.setSeed(seed);
    E.reset(S.cfg);
    const day = {},
      hdAt = {}; // hominin-days lived before each first happened (exposure, for rates: Fable's review, 14 Nov 2026)
    let hd = 0;
    for (let t = 0; t < S.days * E.DAY; t++) {
      E.sim();
      const st = E.state();
      if (t % 12 === 0) hd += st.ag.reduce((n, a) => n + (a.sp === 0), 0) / 8; // sampled every 3 hours
      for (const k of MILESTONES)
        if (st.firsts[k] && day[k] === undefined) {
          day[k] = Math.floor(t / E.DAY) + 1;
          hdAt[k] = Math.round(hd);
        }
      if (st.over) break;
      if (onDay && (t + 1) % E.DAY === 0 && onDay((t + 1) / E.DAY)) break;
    }
    const st = E.state(),
      ppl = st.ag.filter((a) => a.sp === 0);
    const died = {};
    for (const [k, v] of Object.entries(st.deaths)) if (k.startsWith('Person: ')) died[k.slice(8)] = v;
    const count = (sp) => st.ag.filter((a) => a.sp === sp).length;
    const mean = (f, d) => (ppl.length ? +(ppl.reduce((t, p) => t + (f(p) ?? d), 0) / ppl.length).toFixed(2) : '');
    return {
      seed,
      hominin_days: Math.round(hd),
      hdAt,
      days_run: Math.floor(st.tick / E.DAY),
      people_alive: ppl.length,
      generations: st.maxGen,
      plant_eaters: count(1),
      hunters: count(2),
      hunter_kinds_alive: new Set(st.ag.filter((a) => a.sp === 2).map((a) => a.k)).size, // how many hunter kinds still live (of 3)
      fish: count(3),
      best_fire_skill: +Math.max(0, ...ppl.map((p) => p.fsk || 0)).toFixed(2),
      // what kind of learners the living people are (inherited)
      learns_from_others: mean((p) => p.g.im, 1),
      copies_successful: mean((p) => p.g.pb, 0.5),
      follows_crowd: mean((p) => p.g.cf, 0.3),
      full_sibling_pct: st.SIBS[0] && st.SIBS[0].pairs ? Math.round((100 * st.SIBS[0].full) / st.SIBS[0].pairs) : '',
      vocal_control: mean((p) => p.g.vl, 1),
      point_urge: mean((p) => p.g.pg, 1),
      share_joy: mean((p) => p.g.sh, 1),
      cares_for_others: mean((p) => p.g.al, 0.5),
      neutral_marker: mean((p) => p.g.nm, 0.5), // a gene that does nothing: the yardstick for chance (entry 86)
      ...(() => {
        // the brain layout of the living: share of units in each kind of region, and how many regions
        const sh = [0, 0, 0, 0];
        let nr = 0;
        for (const p of ppl) {
          const H = p.h.length,
            L = p.g.lay;
          nr += L ? L.masks.length : 4;
          for (let j = 0; j < H; j++) sh[L ? L.kind[L.reg[j]] : j % 8 === 0 ? 1 : j % 8 === 1 ? 2 : j % 16 === 2 ? 3 : 0] += 1 / H;
        }
        const m = (v) => (ppl.length ? +(v / ppl.length).toFixed(3) : '');
        return { brain_general: m(sh[0]), brain_fear: m(sh[1]), brain_memory: m(sh[2]), brain_words: m(sh[3]), brain_regions: m(nr) };
      })(),
      words_said: st.WSTAT ? st.WSTAT.size : '',
      words_shared: st.WSTAT ? [...st.WSTAT.values()].filter((s) => s.who && s.who.size >= 3).length : '',
      loners_pct: ppl.length ? Math.round((100 * ppl.filter((p) => (p.g.im ?? 1) < 0.35).length) / ppl.length) : '',
      died,
      day,
      // every repeat by hominins (entry 95): times done, different individuals, and the females among them (empty = no counter)
      done: st.DONE
        ? Object.fromEntries(REPEATS.map((k) => [k, st.DONE[k] ? { n: st.DONE[k].n, who: st.DONE[k].who.size, f: st.DONE[k].f, other: st.DONE[k].other } : { n: 0, who: 0, f: 0, other: 0 }]))
        : null,
    };
  }

  const HEAD = ['seed', 'days_run', 'people_alive', 'generations', 'plant_eaters', 'hunters', 'hunter_kinds_alive', 'fish', 'best_fire_skill', 'learns_from_others', 'copies_successful', 'follows_crowd', 'loners_pct', 'full_sibling_pct', 'vocal_control', 'point_urge', 'share_joy', 'cares_for_others', 'neutral_marker', 'words_said', 'words_shared', 'brain_general', 'brain_fear', 'brain_memory', 'brain_words', 'brain_regions'];

  // meta: { version, commit, runtime, seeds }
  function csv(rows, S, meta) {
    const cols = [...HEAD, ...CAUSES.map((c) => 'died_' + c.replace(/ /g, '_')), ...MILESTONES.map((m) => 'day_' + m), 'hominin_days', ...MILESTONES.map((m) => 'hd_' + m), ...REPEATS.flatMap((m) => ['rep_' + m, 'who_' + m, 'whoF_' + m])];
    const lines = [
      '# Genesis experiment',
      '# genesis ' + meta.version + ' commit ' + meta.commit + ', ' + meta.runtime,
      '# settings ' + JSON.stringify({ days: S.days, brain: S.brain, ...S.cfg }),
      '# seeds ' + meta.seeds,
      '# day_X = the day (1 = first) something first happened in that world; empty = never',
      '# hominin_days = hominin-days lived in the world; hd_X = hominin-days lived before X first happened (empty = never)',
      '# rep_X = times hominins did X; who_X = different hominins who did it; whoF_X = the females among them (entry 95)',
      cols.join(','),
    ];
    for (const r of rows)
      lines.push(
        [
          ...HEAD.map((h) => r[h]),
          ...CAUSES.map((c) => r.died[c] || 0),
          ...MILESTONES.map((m) => (r.day[m] === undefined ? '' : r.day[m])),
          r.hominin_days ?? '',
          ...MILESTONES.map((m) => (r.hdAt && r.hdAt[m] !== undefined ? r.hdAt[m] : '')),
          ...REPEATS.flatMap((m) => (r.done ? [r.done[m].n, r.done[m].who, r.done[m].f] : ['', '', ''])),
        ].join(',')
      );
    return lines.join('\n') + '\n';
  }

  const median = (v) => {
    const s = [...v].sort((x, y) => x - y);
    return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null;
  };
  // mean and its standard error
  const meanSE = (v) => {
    const n = v.length;
    if (!n) return { mean: null, se: null, n };
    const m = v.reduce((a, b) => a + b, 0) / n;
    const sd = n > 1 ? Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / (n - 1)) : 0;
    return { mean: m, se: n > 1 ? sd / Math.sqrt(n) : null, n };
  };

  // the numbers the summary is made of (the Lab page draws them; summary() writes them as text)
  function stats(rows) {
    const alive = rows.map((r) => r.people_alive);
    const dead = {};
    for (const c of CAUSES) dead[c] = 0;
    for (const r of rows) for (const [k, v] of Object.entries(r.died)) dead[k] = (dead[k] || 0) + v;
    const firsts = {};
    for (const m of MILESTONES) {
      const d = rows.filter((r) => r.day[m] !== undefined).map((r) => r.day[m]);
      firsts[m] = { worlds: d.length, median: median(d), earliest: d.length ? Math.min(...d) : null };
    }
    return {
      worlds: rows.length,
      alive: { ...meanSE(alive), median: median(alive) },
      diedOut: rows.filter((r) => r.people_alive === 0).length,
      hunters: meanSE(rows.map((r) => r.hunters)),
      plantEaters: meanSE(rows.map((r) => r.plant_eaters)),
      generations: meanSE(rows.map((r) => r.generations)),
      dead,
      firsts,
    };
  }

  function summary(rows, S) {
    const s = stats(rows),
      out = [];
    out.push(
      `${rows.length} worlds, ${S.days} days each. People alive at the end: mean ${s.alive.mean === null ? '-' : s.alive.mean.toFixed(1)}, median ${s.alive.median}; ` +
        `${s.diedOut} worlds ended with nobody left.`
    );
    out.push('Deaths: ' + (Object.entries(s.dead).filter(([, v]) => v).map(([k, v]) => k + ' ' + v).join(', ') || 'none'));
    for (const m of MILESTONES) {
      const f = s.firsts[m];
      out.push(m.padEnd(9) + `${String(f.worlds).padStart(4)} / ${rows.length} worlds` + (f.worlds ? `, median day ${f.median}, earliest ${f.earliest}` : ''));
    }
    return out.join('\n');
  }

  return { MILESTONES, REPEATS, MILESTONE_NAMES, CAUSES, SETTINGS, fromArgs, build, command, seedList, runWorld, csv, stats, summary, median, meanSE };
});
