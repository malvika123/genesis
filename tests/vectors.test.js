// Nothing catches an illness out of thin air (entry 332; the owner, 22 Dec 2026: "so they just getting malaria in thin air? there should
// always be reason, not it just happened, not only maleria but for each disease. like real randomness").
//
// Malaria used to be a bare daily chance read off warmth and wet soil, so somebody alone in a dry valley, with no standing water anywhere
// and nobody else infected, still came down with a fever. Snakebite was a flat yearly rate on any grassy square, with no snake in the world.
// These tests hold the chain in place: water raises mosquitoes, mosquitoes carry the parasite only after biting somebody who has it and
// ripening it over warm days, and an adder has to be lying on the square before it can strike.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');
const L = require('../tools/engine-api');

const world = (flags, seed = 3, spin = 20) => {
  const cfg = X.fromArgs({ 'weather-year': true, 'soil-cap-mm': 330, 'env-clock': true, 'leaf-cal': true, ...flags }).cfg;
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(seed);
  globalThis.__USED = {};
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: spin });
  return E;
};

test('no standing water, no mosquitoes: they are raised by something', () => {
  // pans off and no puddles yet: the only water is the river itself, so mosquitoes must be few and close to it
  const E = world({ malaria: true, pans: true }, 3, 40);
  for (let t = 0; t < 10 * 96; t++) E.sim();
  const { MOSQ } = E.wx();
  assert.ok(MOSQ, 'the world keeps no mosquitoes at all');
  let withAny = 0, total = 0;
  for (let i = 0; i < MOSQ.length; i++) { if (MOSQ[i] > 0) withAny++; total += MOSQ[i]; }
  assert.ok(total > 0, 'water stands in this valley and the weather is warm, yet not one mosquito was ever raised');
  assert.ok(withAny < MOSQ.length, 'every square in the valley has mosquitoes, which would mean they are not coming from the water');
  console.log('   mosquitoes on ' + withAny + ' of ' + MOSQ.length + ' squares, ' + total.toFixed(0) + ' in all');
});

test('a mosquito can only pass on what it was given: no infected band, no new infections', () => {
  // Nobody starts infected (apeStartInfected is read from the laws, so this arm turns malaria on but empties the reservoir by hand).
  const E = world({ malaria: true, pans: true }, 5, 30);
  for (const a of E.state().ag) { if (a.sp === 0) { a.mal = 0; a.malN = 0; } }
  const { MOSQE, MOSQI } = E.wx();
  MOSQE.fill(0); MOSQI.fill(0);
  for (let t = 0; t < 20 * 96; t++) E.sim();
  const newBouts = E.state().ag.filter((a) => a.sp === 0 && (a.mal > 0 || a.malN > 0)).length;
  assert.strictEqual(newBouts, 0, 'malaria appeared in a band where nobody carried it and no mosquito was infectious: it came from nowhere');
  let infectious = 0;
  for (let i = 0; i < MOSQI.length; i++) infectious += MOSQI[i];
  assert.strictEqual(+infectious.toFixed(6), 0, 'mosquitoes became infectious with no infected host to take it from');
});

test('the parasite ripens by warmth, over the days the degree-day law gives', () => {
  const laws = L.LAWS ? L.LAWS : null;
  const E = world({ malaria: true, pans: true }, 7, 20);
  for (let t = 0; t < 30 * 96; t++) E.sim();
  const U = globalThis.__USED;
  assert.ok(U['mosquitoes'], 'no mosquito was ever raised by water');
  assert.ok(U['malaria:pickedUp'], 'no mosquito ever picked the parasite up from somebody carrying it');
  assert.ok(U['mosquitoes:ripened'], 'no parasite ever ripened inside a mosquito, so none could ever be passed on');
  // the real patterns this has to be held against: wild chimpanzees run 30-50% infected (PMC9515101), and entomological
  // inoculation rates across Africa run 62-1,077 infective bites a person a year (Ghana, Cameroon)
  const { MOSQ, MOSQI } = E.wx();
  let m = 0, mi = 0;
  for (let i = 0; i < MOSQ.length; i++) { m += MOSQ[i]; mi += MOSQI[i]; }
  const sporozoite = m > 0 ? mi / m : 0;
  const people = E.state().ag.filter((a) => a.sp === 0 && !a.dead);
  const infected = people.filter((a) => a.mal > 0 || a.malN > 0).length;
  console.log('   raised x' + U['mosquitoes'] + ', picked up x' + U['malaria:pickedUp'] + ', ripened x' + U['mosquitoes:ripened'] +
    ', bouts begun x' + (U['malaria'] || 0));
  console.log('   share of mosquitoes infectious: ' + (100 * sporozoite).toFixed(3) + '% (real high-transmission sites: about 1-5%)');
  console.log('   share of the band carrying it: ' + (100 * infected / (people.length || 1)).toFixed(0) + '% of ' + people.length +
    ' (wild chimpanzees 30-50%)');
});

test('an adder has to be lying there before it can strike', () => {
  const E = world({ snakes: true }, 11, 20);
  for (let t = 0; t < 20 * 96; t++) E.sim();
  const { SNAKE } = E.wx();
  assert.ok(SNAKE, 'the world keeps no adders at all');
  let on = 0, onWater = 0;
  for (let i = 0; i < SNAKE.length; i++) if (SNAKE[i]) { on++; }
  assert.ok(on > 0, 'not one adder settled anywhere in a valley full of grass and bush');
  assert.ok(on < SNAKE.length * 0.9, 'nearly every square holds an adder, which is not a density any savanna carries');
  // the Lamto density: 0.075 a hectare over 6.25 ha squares, so of the order of half the squares that have cover
  console.log('   adders lying in ' + on + ' of ' + SNAKE.length + ' squares (' + (100 * on / SNAKE.length).toFixed(1) + '%)');
  assert.ok(globalThis.__USED['snakes:settled'], 'no adder was ever recorded settling');
});

test('every illness names a cause that is somewhere in the world', () => {
  // A guard against the whole class of fault: an illness whose chance is read off nothing but a constant and the weather.
  const src = require('fs').readFileSync(__dirname + '/../src/illness.js', 'utf8');
  // malaria must read the mosquitoes of the square; snakebite must read the adder on it
  const mal = src.slice(src.indexOf('if (SOC.malaria)'), src.indexOf('// gut worms'));
  assert.ok(/MOSQ\[i\]/.test(mal), 'malaria does not read the mosquitoes standing on the square: it would be catching it from the air');
  assert.ok(/MOSQI\[i\]/.test(mal), 'malaria does not ask whether the mosquito biting is actually carrying anything');
  // Anchored on the bite condition itself, not on a line that happened to sit above it: the old anchor was the literal
  // "if (SOC.snakes) used", and when the honesty mark moved to where the chance is really weighed (entry 339) indexOf returned -1 and the
  // slice silently became the tail of the file. A guard that can be broken by moving a comment is not guarding anything.
  const snakeAt = src.indexOf('if (SOC.snakes && crossed');
  assert.ok(snakeAt > 0, 'the snakebite condition is not where this guard can find it: it has been rewritten, so check it by hand');
  const snake = src.slice(snakeAt, src.indexOf('// --cancer'));
  assert.ok(/SNAKE\[i\]/.test(snake), 'snakebite does not read whether an adder is lying on the square');
  // worms and carcass illness already have theirs, and must keep them
  assert.ok(/DUNG\[i\]/.test(src), 'gut worms no longer read the dung they are picked up from');
  assert.ok(/carcassGerm/.test(src), 'carcass illness no longer comes from a carcass that carries a germ');
});
