// Every switch must actually do something (entry 324; the owner, 21 Dec 2026: "make sure the tests check we are using the new design and not
// hardcoding things to make a false positive"). A switch can be ON while its code never executes: the fallen-fruit store was created only
// when sand streams were switched on, so the feature silently did nothing for a whole day and every check still passed. Each feature marks
// itself the first time it really acts; this runs one world with them all on and insists that every one made its mark.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');

// switch flag -> the mark its code makes when it runs
const FEATURES = {
  'one-decay': 'oneDecay', 'branch-fall': 'branchFall', 'fallen-fruit': 'fallenFruit',
  malaria: 'malaria', helminths: 'helminths', snakes: 'snakes', 'carcass-disease': 'carcassDisease',
  cancer: 'cancer', 'kin-distress': 'kinDistress', 'effort-counts': 'effortCounts',
  'water-camp': 'waterCamp', orbital: 'orbital', 'gut-kcal': 'gutKcal',
  'whole-kill': 'wholeKill', 'need-pulls': 'needPulls:weighed', 'stay-close': 'stayClose:follows', 'clear-line': 'clearLine', 'roost-hunt': 'roostHunt:weighed', 'sound-wakes': 'soundWakes', 'need-company': 'needCompany', 'far-call': 'farCall', 'body-clock': 'bodyClock', 'termite-mounds': 'termiteMounds', 'empty-belly': 'emptyBelly', 'protein-hunger': 'proteinHunger', 'food-kinds': 'foodKinds', 'food-choice': 'foodChoice', 'fruit-seasons': 'fruitSeasons', 'fire-line': 'fireLine', 'young-body': 'youngBody', 'ape-memory': 'apeMemory', 'founders-range': 'foundersRange', 'thirst-journey': 'thirstJourney', 'come-down': 'comeDown', 'expect': 'expect', 'walk-out': 'walkOut', 'hunt-record': 'huntRecord', 'birth-biology': 'birthSex', 'founder-mix': 'founderMix', 'herds-spread': 'herdsSpread', 'thirst-draws': 'thirstDraws', 'hunter-heat': 'hunterHeat', 'see-herds': 'seeHerds', 'rest-own-kind': 'restOwn', 'own-square': 'ownSquare', 'life-first': 'lifeFirst', 'looks-to-mother': 'looksToMother', 'sight-frightens': 'sightFrightens', 'clean-miss': 'cleanMiss', 'fear-fades': 'fearFades', 'founders-water': 'foundersWater', 'empty-patch': 'emptyPatch', 'viable-birth': 'viableBirth', 'thirst-fast': 'thirstFast', 'stomach-volume': 'stomachVolume', 'small-game': 'smallGame', 'slip-catch': 'slipCatch', 'stay-by-kill': 'stayByKill', 'hunters-walk-in': 'huntersWalkIn', 'patchy-rain': 'patchyRain', 'mate-choice': 'mateChoice', 'dusk-nest': 'duskNest', 'founders-know': 'foundersKnow', daylight: 'daylight', 'hunger-law': 'hungerLaw', 'give-up': 'giveUp', 'attack-scream': 'attackScream', orient: 'orient', 'help-cry': 'helpCry', 'fair-pick': 'fairPick', mob: 'mob', 'company-km': 'companyKm', 'move-together': 'moveTogether', 'dusk-tree': 'duskTree', surprise: 'surprise', 'alarm-call': 'alarmCall', 'contact-call': 'contactCall', 'real-trees': 'realTrees', 'falls-caused': 'fallsCaused', 'child-trees': 'childTrees', 'keep-close': 'keepClose', 'danger-places': 'dangerPlaces', 'leaf-litter': 'leafLitter', footsteps: 'footsteps', 'night-wakings': 'nightWakings', 'dark-sight': 'darkSight', 'loss-stress': 'lossStress', 'ground-sabres': 'groundSabres', 'herd-round': 'herdRound', confront: 'confront', 'charge-retreat': 'chargeRetreat', 'hurt-retreat': 'hurtRetreat', 'solo-hunt': 'soloHunt', 'still-hidden': 'stillHidden', 'nest-share': 'nestShare',
};

test('with every switch on, every feature really runs', () => {
  const flags = {};
  for (const f of Object.keys(FEATURES)) flags[f] = true;
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true,
    'sand-streams': 12, parasites: true, feces: 36, 'water-places': 12, 'water-recall': 2.5, 'water-mem-days': 1095,
    ears: true, noises: true, 'ears-all': true, 'hom-gut': 24, 'young-leaves': true /* --leaf-litter sheds what the canopy's leaves drop */,
    'fruit-kinds': true /* --fruit-seasons and --food-kinds need kinds */, traces: true /* --ape-memory and --founders-range write in it */, termites: true /* --termite-mounds is where they live */, 'hunger-law': true /* --empty-belly is part of it */, 'body-model': true /* --protein-hunger reads its protein */,
    'real-densities': true /* --hunters-walk-in brings hunters at these densities */,
    'valley-prey-scale': true /* the real prey level, as in the real world; without it the valley holds 144 times too much */, ...flags }).cfg;
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365, gam: 0.97 }); // the small world (30 Dec 2026): on the big one this took 49 minutes
  E.setSeed(5);
  globalThis.__USED = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  // --founders-know acts only on hominins born in the world, and nobody is born in 20 days: one grown person stands in for one born
  // here (not a founder), so the switch's real code path runs. Without this the check could never see it (26 Dec 2026, entry 400).
  const bornHere = E.state().ag.find((a) => a.sp === 0 && !a.dead);
  if (bornHere) bornHere.found = false;
  // --viable-birth weighs only a pregnant mother, and in 20 days there may be none: one grown female begins the test pregnant.
  const ad = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a !== bornHere && a.age >= a.S.smat), mom = ad.find((a) => a.sex), dad = ad.find((a) => !a.sex);
  mom.preg = { due: E.state().tick + mom.S.gest, dad, gen: 1, young: [{ sex: 1, g: E.child(mom, dad) }], cost: 22 };
  // --fire-line weighs only a body standing in a burning square, and in 20 days there may be no fire near anyone: one square is lit under a grown ape.
  E.sim(); if (dad) E.fire().FIRE[E.idx(dad.x, dad.y)] = 0.5;
  for (let t = 0; t < 20 * 96; t++) {
    // --confront weighs only an ape that goes at a hunter beside it, which is rare: every two hours one hunter is set beside two grown apes. Whether they go at it is theirs.
    if (t % 8 === 0) { const g = E.state().ag, w = g.filter((a) => a.sp === 0 && !a.dead && !a.asleep && !a.up && a.age >= a.S.mat), h = g.find((a) => a.sp === 2 && !a.dead); if (w.length > 1 && h) { w[1].x = h.x = w[0].x; w[1].y = h.y = w[0].y; } }
    E.sim();
  }
  // A mark means the feature really acted. Some acts are rare by nature (a growth begins, a snake strikes, a branch comes down), so
  // each of those also marks ':weighed' where its chance is really weighed for somebody. A feature must do at least the weighing;
  // which rare events actually happened is reported, because a run where none ever happens is worth seeing, not worth failing.
  const U = globalThis.__USED;
  const dead = Object.entries(FEATURES).filter(([, mark]) => !U[mark] && !U[mark + ':weighed']).map(([flag]) => '--' + flag);
  assert.deepStrictEqual(dead, [], 'these switches were on but their code never ran, so any result from them would be a false positive: ' + dead.join(', '));
  const neverHappened = Object.entries(FEATURES).filter(([, mark]) => !U[mark] && U[mark + ':weighed']).map(([flag]) => '--' + flag);
  console.log('   all ' + Object.keys(FEATURES).length + ' features ran: ' + Object.entries(U).filter(([k]) => !k.endsWith(':weighed')).map(([k, v]) => k + ' x' + v).join(', ').slice(0, 300));
  if (neverHappened.length) console.log('   weighed but never happened in this short world (not a failure): ' + neverHappened.join(', '));
});

// Every area of the laws must really run (entry 325). Entry 288 compared each area of the new design on its own and found FIRE and SOUND
// byte-identical to the laws being off - those laws never acted at all, and it took days to notice. With the laws fully on, every area has
// to be asked for and granted at least once, or a comparison between the old world and the new one is comparing nothing.
test('with the laws on, every area of them really runs', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true, 'fire-clock': true,
    laws: true, parasites: true, feces: 36, materials: true, soiling: true, urine: true, ears: true, noises: true, 'ears-all': true,
    'sand-streams': 12 }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(4);
  globalThis.__USED = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < 10 * 96; t++) E.sim();
  const areas = ['body', 'food', 'hydro', 'plants', 'fire', 'tools', 'coat', 'sound', 'senses', 'perceive'];
  const asleep = areas.filter((a) => !globalThis.__USED['law:' + a]);
  assert.deepStrictEqual(asleep, [], 'these areas of the laws never ran even with the laws fully on, so any comparison using them is a false positive: ' + asleep.join(', '));
  console.log('   all ten areas ran: ' + areas.map((a) => a + ' x' + globalThis.__USED['law:' + a]).join(', '));
});
