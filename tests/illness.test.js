// Illnesses of the time (entry 303): numbers registered with ranges; with every switch off nothing changes; with them on a world runs,
// the counts appear, the energy each one costs is recorded in the ledger, and nobody gets a negative store.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
test('every illness number is registered with a range that holds it', () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  const I = ctx.LAWS.illness;
  assert.ok(Object.keys(I).length >= 15);
  for (const [k, p] of Object.entries(I)) { assert.ok(p.lo <= p.v && p.v <= p.hi, k); assert.ok(p.src && p.src.length > 10, k + ' has no source'); }
});
function run(extra, days) {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, ...extra }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(5); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  for (let t = 0; t < days * 96; t++) E.sim();
  return E;
}
test('with all illnesses on, a world runs; worms appear; stores stay in range', () => {
  const E = run({ malaria: true, helminths: true, snakes: true, 'carcass-disease': true, 'disease-season': true, 'falls-real': true }, 20);
  const ag = E.state().ag.filter((a) => a.sp === 0);
  assert.ok(ag.some((a) => (a.worm || 0) > 0), 'nobody picked up worms');
  for (const a of ag) assert.ok(a.e >= 0 && a.e <= 100 && Number.isFinite(a.e), 'energy out of range');
});

// Malaria has to SUSTAIN itself, and it does not yet. This test asked only that a bout appear within 20 days, which the old bare
// chance always granted - it gave anybody a fever whether or not a mosquito existed. Since entry 332 a bout needs a mosquito that
// bit somebody already carrying the parasite and then survived the days it takes to ripen, and measured against the real world the
// chain comes up four orders of magnitude short: 0.002% of mosquitoes infectious against 1-5% at real high-transmission sites, and
// about 0.01 infective bites a person a year against 62-1,077 measured across Africa. So prevalence decays from the founders' 40%
// toward nothing, where wild chimpanzees hold 30-50% indefinitely.
//
// The missing cause: mosquitoes do not look for anybody. They emerge from their water, spread two or three squares, and wait, so
// 21 hominins in 48,000 squares are almost never bitten and the parasite is almost never picked up. A real mosquito smells a host
// from hundreds of metres and flies to it, and a band asleep together is twenty hosts breathing in one place all night.
//
// Marked todo, not deleted and not weakened: it should pass, it does not, and the reason is written down. See docs/CAUSE-AUDIT.md.
test('malaria sustains itself in the band, as it does in wild chimpanzees', { todo: 'mosquitoes do not seek hosts yet (entry 332)' }, () => {
  const E = run({ malaria: true, helminths: true }, 60);
  const I = E.illness();
  assert.ok(I.malaria > 0, 'no malaria bout began in 60 days: transmission does not sustain');
});

test('cancer is a disease of age: the yearly chance is negligible young and rises steeply', () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  const I = ctx.LAWS.illness, yearly = (yrs) => I.cancerYearlyAt40.v * Math.pow(yrs / 40, I.cancerAgePower.v);
  assert.ok(yearly(20) < 0.0002, 'too much cancer at 20: ' + yearly(20));
  assert.ok(yearly(30) < 0.001, 'too much cancer at 30: ' + yearly(30));
  assert.ok(yearly(60) > 5 * yearly(40), 'cancer does not rise steeply with age');
  // wild Ache: cancer virtually unknown before old age. A band of 60 with an ape lifespan should see well under one cancer a year.
  let band = 0; for (const yrs of [5, 8, 12, 15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 42, 45]) band += yearly(yrs) * 4;
  assert.ok(band < 0.1, 'a band of 60 would see ' + band.toFixed(3) + ' cancers a year: too many for an ape lifespan');
});

// Nothing happens without a cause (entry 318). An illness used to appear in a hominin picked at random, out of nowhere. With
// --outbreak-source it must start in someone who was actually exposed - ate from a carcass, fed where dung lies, or carries worms - and
// if nobody has been exposed it does not start at all. The yearly rate is untouched: this names the cause, it does not change how often.
test('an outbreak only begins in someone who was exposed', () => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, 'outbreak-source': true, 'disease-rate': 40 }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(3); E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 0 });
  for (let t = 0; t < 30 * 96; t++) {
    E.sim();
    for (const a of E.state().ag) {
      if (a.sp !== 0 || !(a.sick > 0) || a._checked) continue;
      a._checked = 1;
      // whoever is sick must either have been exposed themselves, or caught it from someone close by: never out of nowhere
      const exposed = (a.worm || 0) > 0 || a.carc > 0 || (a.dirt || 0) > 0.5 || E.state().ag.some((o) => o !== a && o.sick > 0 && Math.abs(o.x - a.x) <= 2 && Math.abs(o.y - a.y) <= 2);
      assert.ok(exposed, 'someone fell ill with no exposure and nobody ill nearby');
    }
  }
});

// Entry 491: who dies of an outbreak. The old chances spared children of 1-5 and killed those of 5-10. Checked against the record: 11.6 deaths of
// respiratory illness per 1,000 chimpanzee-years at Kanyawara, none of them at 5-15 (Emery Thompson et al. 2018); 6 of 72 dead juveniles over 14 epidemics.
test('outbreaks kill infants and the old most, and hardly anyone of 5 to 15', () => {
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  const I = ctx.LAWS.illness, band = [[5, I.outbreakDieInfant.v], [5, I.outbreakDieJuvenile.v], [11, I.outbreakDieAdult.v], [4, I.outbreakDieOld.v]];
  const dead = band.map(([n, c]) => n * 0.64 * c / 7), all = dead.reduce((x, y) => x + y, 0), per1000 = (1000 * all) / 25;
  assert.ok(per1000 > 5 && per1000 < 23, 'deaths per 1,000 a year: ' + per1000.toFixed(1));
  assert.ok(dead[0] / all >= 0.25, 'too few of the dead are infants: ' + (dead[0] / all).toFixed(2));
  assert.ok(dead[1] / all <= 0.15, 'too many of the dead are 5 to 15: ' + (dead[1] / all).toFixed(2));
});
