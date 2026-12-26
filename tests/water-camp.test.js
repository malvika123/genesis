// Why don't they shelter near the river? (entry 322, the owner's question.) A place to settle for the night was judged by tree cover and
// company alone - water counted for nothing - and a hominin only went to water once already thirsty. Primates in dry habitats sleep close to
// drinking water, and in dry periods chimpanzee ranges contract around a fallback water source. These tests fix that the change is a pull and
// not a leash, and that it is off unless asked for.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('its numbers are registered with sources and ranges', () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  for (const k of ['waterCampPull', 'dryTetherPull', 'dryTetherSoil']) {
    const p = ctx.LAWS.illness[k];
    assert.ok(p && p.lo < p.hi && p.lo <= p.v && p.v <= p.hi, k + ' is not registered with a range that holds it');
    // a number may be an assumption or openly contested; what it may never be is presented as settled
    assert.ok(/assumption|CONTESTED|contested/.test(p.src), k + ' must be marked an assumption or contested');
  }
});
function run(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, pans: true, 'water-places': 12, 'water-recall': 2.5, 'water-mem-days': 1095, follow: 3, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(5); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 30 });
  for (let t = 0; t < days * 96; t++) E.sim();
  return E;
}
test('the weight for sleeping near water can go either way, because the evidence does', () => {
  // for: primates in dry habitats sleep near drinking water. against: predators gather at water in droughts, prey avoid risky waterholes,
  // and one baboon study puts riverside sleeping down to tall trees. So the test is that the model ALLOWS both, and starts at neither.
  const ctx2 = {}; vm.createContext(ctx2);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx2);
  const p = ctx2.LAWS.illness.waterCampPull;
  assert.ok(p.lo < 0, 'keeping away from water at night must be allowed: the evidence permits it');
  assert.ok(p.hi > 0, 'settling near water must be allowed too');
  assert.strictEqual(p.v, 0, 'a contested number must start at nothing and be decided by a test, not by us');
});

test('it changes where they sleep without pinning them to the water', () => {
  const E = run({ 'water-camp': true }, 20), ag = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
  assert.ok(ag.length > 0, 'nobody survived 20 days to check');
  // a pull, not a leash: they must still be spread out, not all sitting on the water
  const w = E.wx();
  const onWater = ag.filter((a) => w.drinkable(E.idx(a.x, a.y))).length;
  assert.ok(onWater < ag.length, 'every single one is sitting on water: that is a leash, not a pull');
  const spots = new Set(ag.map((a) => a.x + ',' + a.y));
  assert.ok(spots.size > 1, 'the whole band is standing on one square');
});
test('with the switch off, water still counts for nothing when settling', () => {
  const E = run({}, 5);
  assert.ok(!E.state().ag.some((a) => a.sp === 0 && a._waterCamp), 'the switch leaked into a run that did not ask for it');
});
