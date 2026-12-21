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
  'water-camp': 'waterCamp', orbital: 'orbital',
};

test('with every switch on, every feature really runs', () => {
  const flags = {};
  for (const f of Object.keys(FEATURES)) flags[f] = true;
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'leaf-cal': true, 'env-clock': true,
    'sand-streams': 12, 'dig-act': true, parasites: true, feces: 36, 'water-places': 12, 'water-recall': 2.5, 'water-memory': 1095,
    ears: true, noises: true, 'ears-all': true, ...flags }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(5);
  globalThis.__USED = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < 20 * 96; t++) E.sim();
  const dead = Object.entries(FEATURES).filter(([, mark]) => !globalThis.__USED[mark]).map(([flag]) => '--' + flag);
  assert.deepStrictEqual(dead, [], 'these switches were on but their code never ran, so any result from them would be a false positive: ' + dead.join(', '));
  console.log('   all ' + Object.keys(FEATURES).length + ' features ran: ' + Object.entries(globalThis.__USED).map(([k, v]) => k + ' x' + v).join(', ').slice(0, 300));
});
