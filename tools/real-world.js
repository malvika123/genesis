// The real world: one place that says what the world IS, rather than 162 switches each asking to be let in.
//
// The owner, 22 Dec 2026: "i want all the off flag from entire repo ... and on them all, and we will see whats breaking,
// we dont want good world, we want real world and add fix to fix issues of survival."
//
// Three things are NOT in here, and each for a stated reason:
//
//   1. **Old-world comparison arms** (--sapiens, --instant-meals, --easy-nuts, --cheap-brain, --no-copying, --fixed-bodies,
//      --certain-conception, --grass-looks-like-food and about 85 others). Switching these ON restores an older, less real
//      rule. They exist to be compared against, and --sapiens would hand out a modern brain, which the first rule of the
//      project forbids. They stay off.
//   2. **Probes and diagnostics** (--laws-mask, --midday-log, --body-ledger, --copy-thin, --fixed-habit-probe, --dream-years).
//      These look at the world or stand outside it; they are not part of it.
//   3. **Contested numbers** (pair bonds, sleeping near water). Where the evidence points both ways the default must be
//      neutral and a run must decide - the owner's rule, enforced by tools/before-run.js.
//
// Every number below carries the source it comes from. A number with no source is NOT switched on: it is listed in
// NEEDS_A_VALUE at the end, so the gap is visible instead of being filled with something invented.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
// Loads in Node (require) and in the browser (window.GenesisRealWorld), so the page runs this same world.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.GenesisRealWorld = make();
})(typeof self !== 'undefined' ? self : this, function () {

// --- the world itself -------------------------------------------------------------------------------------------
const WORLD = {
  laws: true, // substances, properties and processes under one set of laws: the design everything new is built in
  'weather-year': true, // the valley's weather on the real year (entry 229)
  // FIX 29 Dec 2026 (entry 451): 0 meant 'the record as it is', but the record is the model globe's own weather at Gona (world.js: never
  // checked against real rain), built for a 288-step year and so pouring about 50,000-90,000 mm a year onto a 365-day year (measured: 2,492 mm
  // in ten days). Pliocene Hadar's pollen gives 800-1,200 mm a year, about twice today's 500 (Bonnefille et al. 2004, PNAS 101: 12125); the
  // middle of that range, with the record still giving the season's shape. Tested at 800 and 1,200.
  'valley-rain-mm': 1000,
  // FIX 29 Dec 2026 (entry 451): was 330, set in the same commit (25d6b54) that corrected the valley default to 180 because 330 exceeds every
  // published figure for the Hadar Vertisols (plant-available water in the top metre about 110-250 mm, FAO citing Virmani et al. 1982;
  // central Ethiopian mean 122 mm): the setting here kept overriding its own correction.
  'soil-cap-mm': 180,
  'env-clock': true, // roots, grass and leaves regrow on real timescales, not in days (entry 233)
  'clock-roots': true,
  'clock-grass': true,
  'clock-leaves': true,
  'fire-clock': true, // fire and regrowth on real timescales (entry 232)
  'leaf-cal': true,
  'leaf-season': true,
  pans: true, // rain stands in low pans for weeks, not on every square for hours (entry 244)
  'sand-streams': 12, // seasonal sandy stream beds: water held in the sand, found by digging (entry 250's standard)
  'sand-days': 120, // days a full sand bed takes to empty (registered)
  // SWITCHED ON 24 Dec 2026, at the owner's instruction, because a real thing was missing - not to help anybody survive.
  // CLAUDE.md: "If realistic numbers fail, something real is missing: find it." Thirst is the leading cause of death in 6 of 10 runs
  // and only 0.9% of squares hold surface water, while the real rift had groundwater that surface water does not account for.
  // THE MECHANISM IS SOURCED: hominin sites associate with groundwater discharge from springs across the East African Rift from about
  // 2 to 4.5 Ma; fossil springs occur with hominin remains at MORE THAN 50 LOCALITIES; "permanent springs are most abundant in the rift",
  // and over 30% of them would persist through orbital climate cycles, acting as hydro-refugia (Cuthbert & Ashley 2014; Cuthbert et al.
  // 2017, Nat Commun 8:15696). Springs ran at Olduvai through the driest phases around 1.8 Ma. Spring water is fresh, 16-22 C.
  // THE COUNT IS STILL NOT MEASURED. No study gives springs per km2 for this landscape. 1 per 100 km2 is the value already tested at
  // entry 261 and puts about 30 springs in a 3,000 km2 valley - roughly one per 10 km, walkable. It is a DECLARED ASSUMPTION and must be
  // run at both ends (0.3 and 3, i.e. 9 and 90) before any survival result that depends on it is believed.
  springs: 1, // springs and seeps per 100 km2 on the valley sides: mechanism sourced, COUNT DECLARED (see NEEDS_A_VALUE)
  // SWITCHED ON the same day and for the same reason. THE MECHANISM IS SOURCED AND IS SPECIFICALLY EAST AFRICAN: "the water-root plants
  // used as emergency water in East African savanna are described as several Cissus and Raphionacme species", and Raphionacme lanceolata
  // occurs in Tanzania. The San drink from Raphionacme and Fockea tubers when other water has run out (Tsammalex; Leger) - so this is a
  // FALLBACK, used in shortage, which is exactly how a thirsty hominin would reach it. The tuber is a water and nutrient reserve that
  // carries the plant through seasonal drought. About 90% water, 0.3 kcal a gram, so roughly 3 mL a kcal.
  // THE SHARE IS NOT MEASURED. No density or population figure was found for any water-root species. 0.1 of root squares is the value
  // tested at entry 276 and is a DECLARED ASSUMPTION; run both ends before trusting any result that leans on it.
  'water-roots': 0.1, // share of root squares that are water-rich roots: mechanism sourced, SHARE DECLARED (see CHOSEN_INSIDE_A_GAP)
  // ADDED 24 Dec 2026 at the owner's instruction: "there should Theropithecus like speces, so our homins have more species to learn from no?"
  // Theropithecus oswaldi oswaldi, the large grass-eating monkey, 2.5-1.4 Ma. It belongs in the preset because the record puts it here: the
  // Maka'amitalu assemblage in the Hadar area at about 2.35 Ma has "bovids, suids, and Theropithecus dominate", its Koobi Fora sample is
  // "significantly larger (over 230 specimens) than that of any other taxon", at Olduvai Bed I it is "by far the most abundant cercopithecid",
  // and across East Africa there are at least 300 specimens against 21 of Papio. Hominins peak at about 2% of fossils at Shungura - this
  // monkey was commoner in the record than our own subject, and leaving it out was a hole, not a simplification.
  // --rhinocolobus and --papio (24 Dec 2026, the owner: "add the colobines and papio too"). ON because both are in the record at this date and
  // the valley had only one monkey. Rhinocolobus is the ARBOREAL LEAF-EATER (Koobi Fora postcrania call it arboreal where Cercopithecoides is
  // terrestrial; colobine long bones span about 3.3-1.1 Ma at Shungura and Usno) and fills the niche nothing else in the valley occupies.
  // Papio is on but RARE, as the record has it: about 21 specimens against at least 300 Theropithecus, so one troop against three bands.
  // THE COUNTS AND MASSES ARE ASSUMPTIONS inside measured brackets, not measurements - see src/config.js for each, and run them at both ends.
  rhinocolobus: true,
  papio: true,
  theropithecus: true,
  // AND the channel that makes it a teacher rather than only a competitor. Every social-learning path in src/sim.js tested for hominins only,
  // so a hominin could learn nothing from any other creature. Wild sooty mangabeys spend about 60% of their time in mixed-species associations
  // and learn alarm calls with "no difference between learning their own species' and other species' alarm calls" (Behav Ecol Sociobiol 77:56);
  // bonnet macaques flee at langur alarm calls only where langurs are common, so it is learned. DANGER ONLY: no evidence was found that
  // primates copy another species' foraging, so nothing about food crosses the species line.
  // --look-walking (entry 364, 24 Dec 2026). ON because a neck is not in doubt: every mammal has one and turns it while walking, and the model's
  // own step is 15 minutes, which is far longer than a glance. What IS uncertain is the size of it, not whether it happens, and the switch exists
  // so it can be run at both ends. The literature measures vigilance mostly in stationary animals - several studies "excluded sampling vigilance
  // use during travel" - so there is no measured figure for how much a walking animal sees, only the anatomy and the step length.
  'look-walking': true,
  'cross-alarm': true,
  // --follow was switched ON here on 24 Dec 2026 and TAKEN BACK OUT the same hour, because measuring showed it does not do what it was
  // switched on for. The code fix stays (src/sim.js: animals can now feel the pull at all, which they never could); the SETTING does not,
  // because it was set to solve a problem that turned out not to exist. Measured, seed 11, 10 days, the Theropithecus band:
  //   follow = 1 : nearest other monkey median 1.0 sq (day 0) -> 1.4 sq (day 10); 37 of 45 with one in sight
  //   follow = 0 : nearest other monkey median 1.0 sq (day 0) -> 1.4 sq (day 10); 39 of 45 with one in sight
  // Identical, and marginally WORSE with the pull on. The band holds together without any pull, because its members start together and want
  // the same things - same habitat, same food. CLAUDE.md: never tune a number toward an outcome. Its strength is unmeasured and must be run as
  // an arm at both ends (0.5 and 3), not assumed. Default 0 is labelled "the old rule", so it stays off until that run happens.
  'tree-holes': 0, // NO SOURCE: days a tree hole holds water
  'open-valley': true, // the 250 m window moves along a valley whose land comes from its position
  orbital: true, // the slow wet-dry climate cycle of the Earth's orbit
  'orbital-years': 21000, // precession, 21,000 years (the other registered reading is obliquity at 41,000: both must be run)
  'orbital-swing': 0.4, // registered
  'year-swing': 0, // NO SOURCE
};

// --- what grows and what it is made of --------------------------------------------------------------------------
const PLANTS = {
  'fruit-kinds': true, // fig, Grewia, marula, desert date, baobab: each its own taste, energy, scent and season (entry 327)
  'young-leaves': true, // young leaves as a real food, eaten down and regrowing with the rains
  termites: true, // termite mounds as a patchy food taken by hand
  'sedge-rate': 14, // sedge corms pay 14 kcal a minute for an adult hand (Macho 2014: 14-20, so the low end; both ends to be run)
  medicine: true, // Vernonia bitter pith clears worms, as at Mahale (Huffman & Seifu 1989)
  'fallen-fruit': true, // fruit that has fallen is still fruit, and still in the weather
  'branch-fall': true, // a branch comes down when weight and wind beat what holds it
  'one-decay': true, // one rotting law over every substance, by Q10 and moisture (entry 317)
  'rot-per-bite': true, // rotting meat risked per bite by its size, not a flat chance (bug B27 fixed)
  materials: true, // held things have weight, hardness, length, sharpness and soak up water
};

// --- bodies --------------------------------------------------------------------------------------------------
const BODY = {
  'body-model': true, // growth and muscle answer to food, effort and age; size and muscle are inherited potential (entry 125)
  'body-reserve': 0.036, // fat share of body weight: bonobo females 3.6% (Zihlman & Bolter 2015); the body then lives on lean tissue
  'body-heat': true, // the body's own heat budget
  'sun-heat': 8, // the open sun is about 8 C above shade air
  'diurnal-range': 12, // dawn to 15:00 spread in the valley
  'work-heat': 6.5, // a working body makes heat: 6.5 degrees per unit of metabolic rate above rest (textbook heat transfer)
  'sweat-felt': true,
  'act-physics': true, // an act costs what the physics of doing it costs
  'climb-physics': true,
  'walk-square': true,
  'starve-slow': 0.2, // a starving body burns up to 20% less as its store falls (fasting studies: 15-25%)
  'intake-rate': true, // one 15-minute step yields at most what a wild chimpanzee takes in (fruit 12.2 kcal/min, leaves 7.8, roots 6, termites 2.8)
  'hom-gut': 6, // a stomach: food digested over about 6 hours, and a full one stops eating (assumption from human data)
  'hom-gut-share': 0.05, // it holds about 5% of body weight in wet food (assumption)
  'gut-kcal': true, // it empties at a steady 2.5 kcal a minute (PMC1330851), so bulky fruit clears in hours and nuts keep them full
  'meat-same': true,
  'food-water': 0.9, // moist food brings water: the wild chimpanzee diet about 0.9 of a day's water (Pontzer et al. 2021)
  'food-water-kind': true, // each food its own water
  'drink-litres': true,
  'thirst-days': 5, // days a full body lasts without drinking before heat is counted (Tipton 2025)
  feces: 36, // the remainder reaches the rectum over 36 hours: urge, holding, water lost, smell, infection
  'feces-net': true,
  soiling: true,
  urine: true,
  parasites: true, // lice and ticks: bred in grass, itch, a small drain
  // retina is NOT set (the owner, 26 Dec 2026): it takes labels from everyone, founders too, and it overrode --learned-eyes below.
  // The owner's design: the founders come knowing, and everyone born in the world learns from raw senses (--learned-eyes).
};

// --- illness and death -------------------------------------------------------------------------------------
const ILLNESS = {
  malaria: true, // ape malaria: bouts by warmth and wet ground, immunity built with each bout
  helminths: true, // gut worms, picked up where dung lies, heavier in the wet
  snakes: true, // snakebite on the ground in grass, more at night
  'carcass-disease': true,
  cancer: true, // a yearly chance rising steeply with age
  'disease-season': true, // outbreaks start more often in the rains
  'outbreak-source': true, // a contagious illness must start in someone who was really exposed
  'falls-real': true, // falls from the sleeping tree at the rate seen in wild chimpanzees
};

// --- the other animals ------------------------------------------------------------------------------------
const ANIMALS = {
  'more-hunters': true, // Dinofelis and Homotherium, which really hunted here
  'more-herds': true, // giraffe, hipparion horse, pig, hippo, rhino, elephant
  'african-megantereon': true, // the African Megantereon at 66.6 kg, not the 110 kg European one
  'giant-hyena': false, // NOT found at the Awash: it would be an animal in the wrong place
  'real-densities': true, // hunters at real densities near people (Carbone & Gittleman 2002)
  mob: true, // ganging up on a hunter with a friend beside (Crofoot 2012; Boesch 1991; Cowlishaw 1994); entry 414
  'charge-retreat': true, // a charged hunter backs off by the weight against it (Isbell et al. 2018); entry 414
  'fair-pick': true, // a hunter meets any animal in reach alike (a herd by its heads), not the first in a list; entry 414 measured no bias in practice
  'help-cry': true, // the urge to go to a friend in pain (Boesch 1991: 11 rushes to help in 5 years); entry 412
  'hurt-retreat': true, // a struck hunter backs off (withdrawal; Cowlishaw 1994; Zuberbuhler et al. 1999); entry 412
  'solo-hunt': true, // adult leopards hunt alone; entry 412
  confront: true, // a hominin can go at a hunter beside it (Boesch 1991; baboon males: Cowlishaw 1994); entry 412 - off before for want of a reason (entries 242-243: hunters did not leave; --hurt-retreat now gives them a cause to)
  orient: true, // the orienting reflex to a new sound (Pavlov; Sokolov 1963); entry 411
  'still-hidden': true, // a creature not travelling is harder to see (Bedore et al. 2015); entry 411
  'nest-share': true, // an unweaned child shares its mother's night nest (chimpanzees: own nests after weaning at 3-5 yr); entry 411
  'attack-scream': true, // seized or bitten, it screams at once: an innate midbrain-gated call (Juergens 1994, 2002); entry 410
  'dens-zone': 18, // the zone that holds them is about 4.5 km (the globe's 3x3 squares, entry 133) = 18 valley squares; unset, it was the globe's 1 square = 250 m (entry 407)
  'prey-map': true, // the land carries antelope and buffalo as kg per square
  'alarm-pull': 3, // the alarm call's pull: the pain scream's strength, the nearest inborn call we have (an assumption; tested 1.5-6, entry 421)
  'loss-stress': true, // missing and grief raise stress (monkey separation cortisol, Coe, Levine et al.; Engh et al. 2006; entry 426)
  'carry-age': 4, // infants ride more than they walk until about 3.5-4.5 (Gombe, Lonsdorf et al. 2014, Table 1); tested 3.5 and 4.5 (identical, entry 439); before, 2
  'pass-cd': 96, // the pass-it-by shares (leopard 0.55, hyena 0.03; Hayward) are of kills, not hourly chances: drawn again each hour they fade; a day is an assumption; entry 471
  'thirst-journey': true, // thirsty mammals travel to water they know (sources of water-recall); 1.2-3 km off, 32 of 34 drank in 6 h with it, 18 of 33 without; entry 468
  'expect': true, // a brain knew only how GOOD things turned out, never WHAT to expect, so nothing could puzzle it; 11-month-olds explore what breaks their expectation (Stahl & Feigenson 2015); entry 492
  'fidelity': 2, // apes keep to ground they know; without it the band used 226 km2 in 60 days and came apart. The weakest whole pull that keeps it inside the 10-63 km2 of real bands (Fongoli 63: Pruetz 2006), chosen by that alone: 1 gave 45 with the old memory (entry 499) but 67 once they remembered many places; 2 gives 21 (entry 502)
  'hf-tau': 365, // that ground is learned over about a year, as apes keep ranges for years; an assumption; entry 499
  'hunt-record': true, // a fault: leopards won 45% of their tries and hyenas 61%, against 8-28% and about 5-31%, and chasing and walking cost them nothing; entry 494
  'walk-out': true, // a fault: where the window could not follow, apes stood against a wall no valley has (Tetevi, two days, to her death); entry 493
  'come-down': true, // reach: apes 10 m up a tree drank from the ground 167 times in 6 days and struck at antelope below; entry 485
  'birth-biology': true, // sex was a bare toss and twins a flat 2%: now the father's X or Y, and two eggs (2.36%) or a split one (0.45%), chimpanzee figures (Ely et al. 2006); entry 484
  'founder-mix': true, // Kasekela, Gombe: 13-26 grown females to 10-13 males; here 6 to 8; entry 484
  'herds-spread': true, // a fault: herds that fled piled up for good, one of 5,484 antelope by day 75, and hunters starved on emptied land; entry 481
  'thirst-draws': true, // a fault: hunters that had drunk their fill walked to water as strongly as dry ones, and gathered on the banks; entry 480
  'hunter-heat': true, // a fault: with hunters' births not modelled every female was always ready, and 89% of a leopard's steps had one to follow; leopards are in heat 7 days in 46, between litters 11-25 months apart; entry 480
  'see-herds': true, // a fault: the land looked empty of prey but beside another hunter or an ape, so hunters gathered there; entry 480
  'rest-own-kind': true, // a fault: a tired leopard was drawn to any hunter, hyenas and other leopards included; leopards live alone; entry 480
  'own-square': true, // a fault, not a finding: the list of squares the eye reads left out its own, so the nearest hunter was the one it could not see; entry 479
  'life-first': true, // green monkeys shown a leopard model always climbed (Price & Fischer 2013, excerpt); here 7% did, under a tree with a hunter in clear view; entry 478
  'looks-to-mother': true, // young chimpanzees with their caretaker by them were wary, not distressed, before new things and strangers (1986, 1990 abstracts); entry 476
  'sight-frightens': true, // macaques that never met a leopard ran from a model (Coss & Ramakrishnan 2000, excerpt); here a hunter in view raised no fear; entry 475
  'clean-miss': true, // 13 of 22 leopard meetings at Tai left no wound (Boesch 1991, read); here all 21 failed attacks had wounded; entry 474
  'fear-fades': true, // young vervets stop alarming at harmless animals as they learn (vervet reviews); geladas had been read as hunters for ever; entry 467
  'termite-mounds': true, // the old number of mounds (1 a km2, no source) left every square with too few termites to eat, ever; real counts run from 46 a km2 up (Davies et al. 2014); entry 514
  'empty-belly': true, // hunger rises before every meal in people who lack nothing (Cummings et al. 2001); here a well-fed ape with an empty stomach did not care to eat; entry 512
  'protein-hunger': true, // chimpanzee mothers at Kibale keep protein steady at about 15% of their energy whatever they eat (Uwimbabazi et al. 2021); entry 511
  'food-kinds': true, // wild roots and berries as they were weighed at the Hadza's camps (Schoeninger et al. 2001; Murray et al. 2001); entry 510
  'food-choice': true, // a fixed list chose what to eat; animals learn to like what feeds them, and chimpanzees are born with different tongues (Wooding et al. 2006); entry 509
  'fruit-seasons': true, // Issa chimpanzees ate figs in 37 of 41 months (Piel et al. 2017); here all fruit failed at once when the rains began; entry 508
  'fire-line': true, // 11 of 51 burned in a year; wild savanna chimpanzees watch a grass fire come and move away (Pruetz & LaDuke 2010); entry 507
  'young-body': true, // a motherless baby of half a year fed itself for 107 days; wild orphans live without milk only after about 3 (Badescu et al. 2022; Hobaiter et al. 2014); entry 504
  'ape-memory': true, // Tai chimpanzee females fed in 391 and 506 different trees in up to 28 days (Normand et al. 2009); ours could hold six; entry 502
  'founders-range': true, // the founders stand for apes who grew up here (the owner, 26 Dec 2026), and knew no feeding place at all; entry 502
  'founders-water': true, // the founders stand for apes who grew up here (the owner, 26 Dec 2026); one died of thirst on day 4 knowing no water; entry 466
  'empty-patch': true, // leave a patch when it pays less than elsewhere (Charnov 1976); at a usual of nothing the old rule never let them leave; entry 466
  'viable-birth': true, // chimpanzee young can live from about 200 of 228 days (PLoS ONE 2011, PMC3174954); entry 464
  'thirst-fast': true, // dry mammals go off their food in proportion (dehydration anorexia, PMC3225707); ours ate more when thirsty; entry 464
  'stomach-volume': true, // doubling a meal from 300 to 600 mL emptied it 0.72 kcal a minute faster (Hunt, Smith & Jiang 1985), ceiling 2.5 x rest (Thurber et al. 2019); at one fixed rate apes starved with full stomachs; entry 463
  'small-game': true, // the land held five hares in 3,000 km2; hares alone are 4.7 to 24.8 a km2 in South Africa, and baboons catch hares and small antelopes (Harding 1974); entry 461
  'slip-catch': true, // the grip closes by itself 74 ms after a slip begins (Johansson & Westling 1987); without it every sleeper on a limb fell at its first dream and falls killed 12 of 25 in 10 months, against one confirmed death in 17 years at Tai; entry 460
  'stay-by-kill': 3, // collared Persian leopards stayed within 200 m of a medium-sized kill about 52 hours; ours were gone within a day from 4 kills in 5 and 4% ever ate from it again; 3 is the strength of the other inborn pulls (an assumption; range 1.5-6 not yet tested); entry 458
  'hunters-walk-in': true, // no animal appears: every hunter lives somewhere on the land from the start, at its kind's real density, and comes and goes over the land's edge as often as ours do; before, a daily count put newcomers down 2.5-4.5 km from the apes (182 in 60 days); the owner, 30 Dec 2026; entry 457
  'dark-sight': true, // by starlight an unaided human eye makes out a tank at about 200 m, a leopard-sized thing at some 60 m (Das & Singh 2007, a model); no eye keeps its daylight range in the dark; the owner, 29 Dec 2026; entry 456
  'whole-kill': true, // a fault: hunters got the lean flesh of a kill alone, half the body, while their need was measured as everything eaten, so they killed 1.6 times as often; the big African hunters eat about 80% of prey under 50 kg, 55% of the giants (Viljoen 1993, in Rodriguez et al. 2023); entry 528
  'need-pulls': true, // a fault: a fixed leaning to water, food and mates in sight, whatever the need, made grown apes walk 9-12 km a day, half of it straight back to the square just left; in sated mice the sight of food or water sets off no seeking (Livneh et al. 2017, 2020); entry 527
  'stay-close': true, // a fault: children of 2-8 were out of their mother's 250 m more than half the time, two thirds of the nights; real ones are almost never alone before adolescence (Reddy, Sandel & Dahl 2022); entry 525
  'clear-line': true, // a fault: an ape saw 85% and a hunter 97% of all places 750 m off through the bush; seen from a car in the Luangwa valley nine in ten herds were within 300 m (Rosenblatt et al. 2019), and in whistling-thorn bush the view closes after 17 to 52 m (Riginos & Grace 2008); entry 524
  'roost-hunt': true, // a fault: seen, our leopard left a sleeping tree for an hour and the apes for a day; real ones did not rely on surprise at night, kept at baboon roosts for hours and sometimes all night, never by day (Busse 1980), and stayed 90 minutes near sleeping baboons against 30 near empty sites (Bidner et al. 2018); entry 523
  'sound-wakes': true, // a fault: only thunder, a blow or a kill above 85 dB woke a sleeper, and no voice ever did, so a scream at a leopard in the tree woke nobody beside the screamer; people wake to 54-60 dB in light sleep and to a voice or low sound of 75 in deep sleep, children only to far more (Bruck & Thomas 2009); entry 522
  'need-company': true, // a fault: alone, an ape took a week to grow as lonely as it can be, and grew lonelier in its sleep; people rated their wish for company 66 of 100 after 10 waking hours alone (Tomova et al. 2020, a summary of the preprint was read); entry 521
  'far-call': true, // ours made one sound in about 14 hours without a cause; chimpanzee males at Loango gave 1.21 loud calls an hour, a fifth of them asking who is there, and three in four of those were answered (Southern, Deschner & Pika 2025); calling, answering and going are each ape's own choice; entry 521
  'body-clock': true, // a fault: with tiredness alone to end a sleep, 42% slept at 4 in the morning and a day nap lasted 4.5 hours; wild chimpanzees are seldom active at night and wild orangutans nap about 76 minutes (Ashbury et al. 2025); entry 519
  'night-wakings': true, // several mammals, the rhesus monkey among them, wake briefly after each dreaming spell (Snyder 1966); wild olive baboons wake about twice an hour of sleep (Loftus et al. 2024), ours woke 0.35 times; the sleep cycle is the one measured in chimpanzees; entry 455
  footsteps: true, // footsteps sound different on bare soil, grass and dry or moist leaves (Goerlitz et al. 2008), and a stalker's last approach to about 5 m (Stander et al. 1997) is where prey can hear it; the loudness on bare soil is unknown and tested at both ends; entry 453
  'leaf-litter': true, // nothing vanishes: leaves a tree sheds lie on the ground until they rot (savanna leaf fall about 1,500-3,000 kg a hectare a year); entry 450
  'danger-places': true, // monkeys avoid where they met danger even when food is there (samango monkeys: Willems & Hill 2009, Coleman & Hill 2014); baboons leave a sleeping site after an attack (Bidner et al. 2018); the owner, 29 Dec 2026
  'keep-close': true, // young primates keep close to their mother for years and mothers keep them close (chimpanzees: travel with her to at least 8; Hinde & Atkinson 1970); the owner, 28 Dec 2026
  'child-trees': true, // children learn the tree by climbing, play, following and watching, not by being placed (the owner, 28 Dec 2026: no labels for kids; chimpanzee young: Khayer et al. 2025, Saers et al. 2023)
  'falls-caused': true, // falls have causes, not a dice: slack muscles in dreaming sleep on a single limb (sleep stages: Freemon, McNew & Adey 1971), hurt by height (human free-fall data); the owner, 28 Dec 2026
  'real-trees': true, // an ape sits on a real limb of a real tree; a hunter gets only as far as the limb holds both (tree sizes: Alimo et al. 2026; nests: Hernandez-Aguilar et al. 2013; wood: Wood Handbook, checked against Samson & Hunt 2014; entry 432)
  'contact-call': true, // a lost young one, or a mother missing her young, cries (Plooij 1984; Cheney et al. 1996; Lingle & Riede 2014; entry 425)
  'alarm-call': true, // an inborn scream at a hunter in sight; a stalker called at gives up (Crockford et al. 2012; Zuberbuhler et al. 1999; entry 421)
  surprise: true, // a stalking cat does not go at prey that has seen it, and moves elsewhere (FitzGibbon 1994: detected cheetahs did not attack, under 1 in 8,926; entry 420)
  'dusk-tree': true, // at falling light a grown ape goes to the nearest climbable tree (Issa: 0 of 2,167 nests on the ground; night nests begun ~18:00; entry 418)
  'herd-round': true, // a part-animal left in a square is a chance of one more, its weight borrowed from around; without it no buffalo appear at 250 m (entry 416)
  'valley-prey-scale': true, // a valley square is 0.0625 km2, not 9: without it the valley held 144 times too much prey (entry 148 built the fix and said it should be on; it was never put here - found 27 Dec 2026, entry 412; tests/valley-prey-real.test.js)
  'adult-herds': false, // off = herds hold young as well as adults, which is the real case
  'hard-prey-limit': true,
  'small-prey-sense': true,
  'hom-avoid': true,
  croc: 0, // NO PUBLISHED RATE: crocodiles strike at water, but nobody has measured how often (see NEEDS_A_VALUE)
};

// --- minds, senses and what passes between people -----------------------------------------------------------
const MIND = {
  'honest-watching': true, // a youngster learns only from what it can actually see of an elder - all five pieces
  'honest-who': true,
  'honest-what': true,
  'honest-hurt': true,
  'honest-success': true,
  'copy-far': false, // off = copying only from an elder in the same square, because peering is close work
  'colour-eye': true, // a general reddish-things-stand-out sense, not a red-berry detector
  'smell-memory': true, // a scent recalls what that kind of fruit did for this one before
  ears: true,
  'ears-all': true,
  noises: true,
  'strike-sound': true,
  'sound-square': true,
  'lightning-real': true, // lightning reaches the ground, kills close by, and can light dry fuel
  'light-ign': 0.01, // registered
  'cg-density': 2, // strikes to the ground per km2 a year, following the rain
  'kin-distress': true, // the cry of one's own kin is heard as distress
  'groom-act': true, // grooming is a deliberate reach, not a statistic
  'one-voice': true, // silence is one choice against making a sound, as walking is one choice
  'effort-counts': true, // work done at a place stays done
  'water-camp': true,
  traces: true, // a place remembered is a place remembered
  'water-places': 12, // how many water places a person holds
  'water-recall': 2.5, // a thirsty person is drawn to remembered water, not only to water in sight
  'water-mem-days': 1095, // three years, as chimpanzees recall fruit trees (Janmaat et al. 2013)
  'water-lasting': true,
  'adaptive-reward': true,
  daylight: true, // the real light, twilight and moon included (26 Dec 2026)
  'founders-know': true, // only instincts are born in; knowledge in a pull goes to the founders, the children find it (the owner, 26 Dec 2026)
  'learned-eyes': true, // everyone born in the world gets senses, never labels (the owner's design, entry 312)
};

// --- living together ----------------------------------------------------------------------------------------
const SOCIAL = {
  'wean-care': true, // mothers feed their young until weaning, as chimpanzee mothers do
  'founder-nursing': true,
  'band-infants': true, // the founding band's children range from newborn up, so a real share are unweaned
  'cycle-wait-years': 3.9, // years a mother waits before cycling again: Gombe 3.9 (Mahale 4.6; both to be run)
  'preg-real': 0.25, // pregnancy raises the daily energy need by about a quarter, as in primates
  'mate-ready': 20, // no wish to mate in a body that is hungry, thirsty, pregnant or nursing
  // Sustained energy deficit suppresses the reproductive axis (the owner, 23 Dec 2026: "mating on hungary stomach is not how bodies work").
  // 72 hours of fasting in healthy young men drops leptin far below what fat loss predicts and blunts GnRH pulsing and testosterone with it;
  // leptin given during the fast prevents nearly all of that, so leptin sits upstream of GnRH (Wong 2019, Clin Endocrinol; JCEM 2021). Male
  // athletes in chronic deficit show blunted LH pulses and suppressed testosterone (Endocrine Reviews, REDs). Reviews call it energy-sparing
  // suppression that "alters steroid output and sexual behavior". It is GRADED, not a switch, which is what this setting models.
  //
  // It reads the body's STORE, which drains about 6.7 units of 100 a day — roughly a fortnight's reserve — and NOT what is in the stomach
  // (a.gk / a.gutE, separate variables). So this is sustained deficit, which the evidence covers, and not an empty stomach, which it does
  // not: a missed meal does nothing to the axis, and no primary source was found for an effect on erectile function at all.
  //
  // Size 6, for two reasons that are not survival. First, CLAUDE.md's principle is that hunger OVERRIDES the wish for company, so the pull
  // hunger takes off mating should match the pull it adds to eating, which is hunger-k = 6. Second, the engine already refuses readiness
  // outright below a store of 45 (sim.js:69), and at 6 the graded drive reaches zero at about that same store — so the two mechanisms stop
  // contradicting each other, where before there was full drive at 46 and none at 45.
  'hunger-mate': 6,
  'mate-hunger': true,
  // One sickening meal is enough to refuse that food afterwards. Conditioned taste aversion is the textbook one-trial learning: a SINGLE
  // pairing of a novel taste with illness gave aversions still held at 15, 45 and 90 days in rats, even when similar tastes were met during
  // the interval (Dragoin et al. 1973), and without extinction training the memory lasts many months without much decay. Bait shyness in
  // wild rodents persists weeks to months. No primate retention figure was found, so 90 days is the longest interval actually measured in
  // the study above rather than a species-matched number; the range registered is 0-3650 and both ends are to be run.
  // This preset DESCRIBED this setting in its own notes and never set it, while the poison was killing 5 of 25 (entry 342).
  'berry-aversion': 90,
  // TREE HOLES ARE OFF AGAIN, and this is the reason (entry 348, 23 Dec 2026). They were switched on, and the run was unsound: tree-hole-litres
  // was never set, so SOC.treeHoleL is 0, so the code that draws a hole down as people drink never runs. A hollow refilled with rain and
  // emptied only by evaporation, while any number of people drank from it without the level moving - water created from nothing, against the
  // rule everything else here stands on. It bought two year-long survivals and an 85% fall in thirst deaths, all of it unreal.
  // What entry 347 built is kept: how long a hole HOLDS water is now derived from its measured depth and the evaporation law, not typed.
  // What is missing is the capacity, and it needs two numbers, of which we have one:
  //   litres per hole - HAVE IT (most natural holes under 1 L, some over 50; 0.05-0.6 L at Tripura; 10-2300 mL in an Indian survey)
  //   holes per square - DO NOT HAVE IT (a square is 6.25 ha; no tree-hole density per hectare was searched for or found)
  // Absent is the safer wrong: a world without tree holes is missing something real, but a world with bottomless ones is a world where the
  // books do not balance, and every survival number it produces is a fiction.
  'mate-credit': true,
  'give-handful': true, // a food gift is one handful, not a day and a half of food
  'give-fair': true, // the same food is worth more to a smaller body
  'feed-adult': 0, // NO SOURCE for how much an adult feeds another adult
  'need-wakes': true,
  'pass-fix': true,
  'shade-only': true, // when too hot the pull is to shade, not to water: primates do not wallow
  'heat-pull-start': 0.3, // registered, range 0.15-0.5
  'heat-pull-strength': 3, // registered, range 1-6
  dexterity: true, // an inherited precision of thumb and finger scaling knapping, cutting and digging
};

// Numbers we would need before the thing they govern can honestly be switched on. Each is a real gap, not a default.
const NEEDS_A_VALUE = {
  'move-together': 'primates move as one (entry 417, 27 Dec 2026): built from the baboon rules (Strandburg-Peshkin et al. 2015); the strength of the inborn pull has no measured figure (a mother\'s pull to her child is 3). Both ends, 1 and 3, are run before any value is set.',
  'company-km': 'company comforts by closeness (entry 415, 27 Dec 2026): built; how near another must be to ease loneliness fully has no measured figure (primate group spreads: baboons about 50-70 m, vervets about 160 m - Isbell et al. 2018 p. 3; chimpanzee parties spread wider). Both ends, 0.25 and 1 km, are run in entry 415 before any value is set.',
  'dusk-nest': 'nesting at dusk (entry 398, 26 Dec 2026): built and tested; its first measurement is entry 398 and its effect over a real year is still to be run. The strength of the settling urge (nest.pull) is not measured by any study: an assumption run at both ends',
  'give-up': 'giving up on a spot (entry 404, 27 Dec 2026): built and tested; its first run is entry 404. How strongly a spot paying nothing pushes an ape off it, and over what time the usual rate is judged, are not measured (forage.*): assumptions run at both ends',
  'hunger-law': 'hunger as felt (entry 403, 27 Dec 2026): built and tested; its effect over a real year is entry 403, still to be run. How much a run-down store weakens the stomach brake (hunger.deprivedDamp) is measured in direction only (mice: Kentish et al. 2012), not in size',
  'mate-choice': 'attraction (entry 393, 25 Dec 2026): built and tested; its effect on births over a real year is still to be run. No study gives a coefficient for how much familiarity cancels attraction (attract.famAversion)',
  croc: 'how often a crocodile strikes a hominin at the water: no published rate found',
  'taste-curious': 'how strong the young\'s pull to try an unfamiliar food is (range 0-5 registered, both ends to be run)',
  'water-trust': 'how much a remembered water place is trusted',
  'water-strength': 'how strongly remembered water pulls',
  'infant-pull': 'how strongly an infant pulls its mother',
  'empty-eat': 'the pull to eat where food was found before and is now gone',
  'hunger-search': 'how much hunger widens the search',
  'fertile-by-energy': 'the body store below which a female stops cycling',
  'thin-birth': 'the body store below which a birth fails',
  'pal-rest': 'the activity multiplier of a resting day',
  'valley-cover-cut': 'how much tree cover a band cuts around a camp',
  'valley-speed': 'how fast a person crosses a valley square',
  'atk-hom': 'the chance a hunter presses an attack on a hominin (tested, not settled)',
  'tree-hole-litres': 'litres the tree holes of one square hold when full, so that drinking draws them down. Litres PER HOLE are known '
    + '(most natural holes under 1 L, some over 50: Methods in Ecology; 0.05-0.6 L at Tripura; 10-2300 mL in an Indian survey) but holes '
    + 'per hectare are not, and a square is 6.25 ha. Until it has a value tree holes must stay OFF: at 0 a hole is never drawn down by '
    + 'drinking and water is created from nothing (entry 348)',
  'atk-hom-easy': 'the same chance as atk-hom, for a sleeping or young hominin: it has the same gap as atk-hom and is settled by the same evidence',
  'dream-years': 'how many years the dream runs before the real world begins',
  'male-rank': 'how a male\'s rank is really settled. The MECHANISM is sourced and the SHAPE is: males rise as young adults, hold their '
    + 'highest rank as prime adults (alpha at about 21 years at Gombe) and fall as younger males challenge them, an inverse-U against age '
    + '(Foerster et al. 2016, Sci Rep 6:35404; Ngogo). What is missing is that real rank turns on COALITIONS as much as on age and body - '
    + 'coalitionary participation at 22-24 years predicted higher peak rank at Ngogo - and this world has no coalitions at all. So the rank '
    + 'derived here from age and condition is a stand-in, and no result about who fathered whom should lean on it until coalitions exist',
  'patchy-rain': 'whether the recorded rain of the valley should fall in moving storm cells at all, and at what scale. The MECHANISM is not in doubt - docs/CAUSE-AUDIT.md shows the station total falling on all 48,000 squares at once, so there is no storm anywhere in particular, and lightning striking a uniformly random square is a symptom of that rather than a fault of its own. The cell width, speed, cover and between-cell rain are each measured radar figures, cited at their own flags. What is missing is a measurement for THIS valley at 2.5 Ma: those figures are modern East African convective storms, and whether the rain at Gona then fell in cells of the same size is not established. Both ends of storm-cell-km (1-25) and storm-cover (0-1) are still to be run, and nothing about hominin survival should lean on patchy rain until they are',
  'coercion': 'how often a high-ranking male presses a non-swollen female, and how much the pressure he builds up is worth when a father is '
    + 'chosen. The MECHANISM is as well evidenced as anything in this file - Feldblum et al. 2014 (Curr Biol 24:2855-2860) determined paternity '
    + 'of 31 Gombe infants from faecal DNA and found that aggression by high-ranking males toward females in their NON-swollen periods predicted '
    + 'paternity, while aggression toward swollen females bought copulations and predicted nothing; Kanyawara adds ten years showing the '
    + 'aggression is aimed at the most fecund females and is costly to them. What is missing is both numbers: no published rate of bouts a day '
    + 'per female was found, and the paper publishes no effect size that maps onto a weight in partner choice. Both ends of coercion-rate (0.1-2) '
    + 'and coercion-paternity (0-3) are still to be run, and this is a realism debt, not a cure for the births problem (entry 380)',
};

// A value GIVEN INSIDE A GAP THAT IS STILL OPEN. This is not NEEDS_A_VALUE (no value, so the thing stays off) and it is not an ordinary
// setting (a measured number we trust). It is the honest middle: the measurement we want does not exist, the thing cannot be left off
// without being wrong in the other direction, so a value is chosen from the nearest evidence there is — and the range is still to be run at
// both ends before any result leans on it. Each entry says what is still missing, so the gap does not quietly close by being overwritten.
//
// It exists because on 23 Dec 2026 two flags (hunger-mate, berry-aversion) were given values while this same file went on declaring them
// unfilled gaps, and nothing anywhere objected. tools/before-run.js now refuses that contradiction, and refuses an entry here that does not
// say what is still missing.
// SETTLED BY EVIDENCE, and the answer is that the thing cannot matter here. Not a gap (the number was found) and not a choice (nothing
// was chosen): the measurement came back and ruled the mechanism out at this grid. Recorded so nobody looks it up again, and so that
// "off" stops being an open question.
const SETTLED_BY_EVIDENCE = {
  'water-hear': 'ANSWERED 23 Dec 2026 and ruled out. Fraticelli, Klaus & Lorenzi 2026 (JASA 159:3999-4020, open access, 1,500 listeners) '
    + 'measured human detection of a 5 m wide stream (0.15-0.26 m3/s) in quiet Mediterranean forest: perfect at 0 m, at chance (50%) by '
    + '50 m, 65-85% correct at 100 m in summer. Large falls carry 130-150 m. A square is 250 m, so the whole audible distance is under one '
    + 'square. It was registered at 0-20 squares (5 km), wrong about fifty-fold. Hearing therefore CANNOT be how a person finds water it '
    + 'has never seen, which was the reason for asking. The registered range is now 0-0.6 and the real world leaves it at 0 for a known '
    + 'reason rather than an unknown one. This is a limit of the 250 m square, not of the evidence.',
};

const CHOSEN_INSIDE_A_GAP = {
  springs: 'the MECHANISM is well sourced and the COUNT is not. Hominin sites associate with groundwater discharge from springs across the '
    + 'East African Rift from about 2 to 4.5 Ma; fossil springs occur with hominin remains at more than 50 localities; "permanent springs are '
    + 'most abundant in the rift" and over 30% would persist through orbital climate cycles as hydro-refugia (Cuthbert & Ashley 2014; Cuthbert '
    + 'et al. 2017, Nat Commun 8:15696); springs ran at Olduvai through the driest phases around 1.8 Ma. WHAT IS MISSING: no study gives '
    + 'springs per km2 for this landscape, and the nearest statement is only "hundreds across East Africa". Set to 1 per 100 km2, the value '
    + 'tested at entry 261, which puts about 30 in a 3,000 km2 valley - roughly one per 10 km. Both ends of 0.3 and 3 still to be run, and no '
    + 'survival result that leans on springs should be believed until they are.',
  'water-roots': 'the MECHANISM is sourced and specifically East African, the SHARE is not. "The water-root plants used as emergency water in '
    + 'East African savanna are described as several Cissus and Raphionacme species", Raphionacme lanceolata occurs in Tanzania, and the San '
    + 'drink from Raphionacme and Fockea tubers when other water has run out (Tsammalex; Leger) - a FALLBACK used in shortage, which is how a '
    + 'thirsty hominin would reach it. The tuber is a water and nutrient reserve carrying the plant through seasonal drought; about 90% water, '
    + '0.3 kcal a gram. WHAT IS MISSING: no density or population figure was found for any water-root species, in East Africa or anywhere. Set '
    + 'to 0.1 of root squares, the value tested at entry 276. Both ends still to be run.',
  'hunger-mate': 'no measured figure for how much an energy deficit suppresses mating in any primate. 72h fasting blunts GnRH pulsing and '
    + 'testosterone in men and leptin replacement prevents nearly all of it (Wong 2019; JCEM 2021), and the suppression is graded, not a '
    + 'switch — but nothing gives a curve. Set to 6 to match hunger-k, so hunger overrides the wish for company by the same weight it '
    + 'overrides everything else. Both ends of 0-12 still to be run.',
  'berry-aversion': 'no primate retention figure for conditioned taste aversion. One trial held at 15, 45 and 90 days in rats (Dragoin et '
    + 'al. 1973) and lasts months without extinction; 90 is the longest interval actually measured there, not a species-matched number. '
    + 'Weanling rats retain it worse than adults, which is not modelled and matters here because children starve. Both ends of 0-3650 still '
    + 'to be run — and entry 343 found the refusal costs more food than the poison cost health, so the shape may be wrong as well as the '
    + 'length: with harm now following dose, eating a little may beat refusing for three months.',
};

const REAL_WORLD = { ...WORLD, ...PLANTS, ...BODY, ...ILLNESS, ...ANIMALS, ...MIND, ...SOCIAL };
// anything set to 0 or false above is a declared gap or a deliberate exclusion, not a setting to pass on
const ON = Object.fromEntries(Object.entries(REAL_WORLD).filter(([, v]) => v !== 0 && v !== false));

// The world the current runs use (entries 398-432): the real world above plus the switches whose mechanism is built and tested but whose
// strength is still an open number (NEEDS_A_VALUE: dusk-nest, hunger-law, give-up, company-km), and dig-net (off with no reason given,
// in the budget). One place, so the page and the runs are the same world (the owner, 28 Dec 2026: "why simulation is different from ui?").
const RUN_WORLD = { ...ON, 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'company-km': 0 };

return { REAL_WORLD, ON, RUN_WORLD, NEEDS_A_VALUE, CHOSEN_INSIDE_A_GAP, SETTLED_BY_EVIDENCE, WORLD, PLANTS, BODY, ILLNESS, ANIMALS, MIND, SOCIAL };
});
