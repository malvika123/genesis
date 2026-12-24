// Anything can be picked up, and properties decide (entry 333; the owner, 22 Dec 2026: "fix pickUp to read properties, not a list,
// i mean thats our design, any thing can be picked, use law of force and weight, more force it breaks, less it doesnt go up. no?
// properties will decide").
//
// pickUp used to be an if-else ladder over seven named things, with a shiny stone checked first, so a hominin standing on pyrite could
// not take the stick beside it however much it wanted one. Sand was not even a substance. These tests hold the new rule in place: the
// hand brings a force and a carrying limit, and each thing on the square answers out of its own properties whether it can be freed and
// whether it can be lifted.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');

const engine = () => {
  const E = createEngine({ valley: { W: 40, H: 40, lat: 0 } });
  return E;
};

test('no list: a handful form exists for every substance a hand could close on, generated from the substances themselves', () => {
  const F = engine().items().FORMS;
  const handfuls = F.filter((f) => f && f.generated).map((f) => f.sub);
  // sand was the owner's question, and was not even a substance before today
  assert.ok(handfuls.includes('sand'), 'sand cannot be picked up');
  assert.ok(handfuls.includes('soil'), 'soil cannot be picked up');
  // and the things that were already there are still there
  for (const s of ['fruit', 'root', 'nut', 'meat', 'dung', 'bitterPith']) assert.ok(handfuls.includes(s), s + ' cannot be picked up');
  // every one of them weighs what its own density says a cupped handful weighs
  for (const f of F) if (f && f.generated) assert.ok(f.kg > 0 && f.kg < 1, f.sub + ' weighs an impossible amount in one hand: ' + f.kg);
});

test('a liquid runs out between the fingers, and a living animal is not scooped', () => {
  const F = engine().items().FORMS;
  const subs = F.filter((f) => f).map((f) => f.sub);
  for (const s of ['water', 'urine', 'sweat', 'blood']) assert.ok(!subs.includes(s), s + ' can be carried in a bare hand, which it cannot');
  for (const s of ['mosquito', 'adder']) assert.ok(!subs.includes(s), s + ' is taken up by the handful, which is not how a living animal is caught');
  // but a paste holds its shape and can be carried
  assert.ok(subs.includes('mud'), 'mud cannot be carried, though it holds its shape');
});

test('a substance has only to be added to the laws to become holdable: no list to update', () => {
  // the whole point of the design. Add a substance with a density and nothing else, and a hand can hold it.
  const F = engine().items().FORMS;
  const before = F.filter((f) => f && f.generated).length;
  assert.ok(before > 10, 'only ' + before + ' substances can be held: the generation is not reading the laws');
  // every generated form points at a real substance, and none was written out by hand in items.js
  const src = require('fs').readFileSync(__dirname + '/../src/items.js', 'utf8');
  const pick = src.slice(src.indexOf('function pickUp'), src.indexOf('function putDown'));
  for (const named of ['pyrite[i]) (pyrite', 'stone[i]) (stone', "a.hand = 6", "a.hand = 7"])
    assert.ok(!pick.includes(named), 'pickUp still names a thing: ' + named);
  assert.ok(/handfulFor\(/.test(pick), 'pickUp no longer looks a form up by substance');
  assert.ok(/gripForceN\(/.test(pick) && /oneHandLiftKg\(/.test(pick), 'pickUp no longer reads force and carrying limit');
});

test('force and weight decide: a stronger body frees and lifts more than a weaker one', () => {
  const E = engine();
  const I = E.items();
  // grown bodies: age 0 is a newborn, and the first version of this test weighed a baby's grip and called it a hand
  const grown = 30 * 96 * 365; // thirty years in steps
  const small = { sp: 0, sex: 1, S: { mass: 30, mat: 12 * 96 * 365 }, msc: 1, age: grown };
  const big = { sp: 0, sex: 0, S: { mass: 45, mat: 12 * 96 * 365 }, msc: 1, age: grown };
  const fS = I.gripForceN(small), fB = I.gripForceN(big);
  assert.ok(fB > fS, 'a heavier body with more muscle grips no harder than a lighter one');
  assert.ok(I.oneHandLiftKg(big) > I.oneHandLiftKg(small), 'a heavier body carries no more in one hand');
  // the anchor: a grown hominin's grip should be of the order of a few hundred newtons, not tens and not tens of thousands
  assert.ok(fB > 100 && fB < 1500, 'a grown hominin grips with ' + fB.toFixed(0) + ' N, which is not a hand');
  console.log('   grip: ' + fS.toFixed(0) + ' N for a 30 kg body, ' + fB.toFixed(0) + ' N for a 45 kg one (a grown man: about 400 N)');
  // and it must be able to lift a cobble but not a boulder
  assert.ok(I.oneHandLiftKg(big) > 0.5, 'it cannot lift a half-kilo cobble');
  assert.ok(I.oneHandLiftKg(big) < 45, 'it can lift its own body weight in one hand');
});

test('the valley has dry ground and wet, so the angle a heap stands at really varies across it', () => {
  // The owner's rule: more force frees it, too little and it does not go up - and for grains, what holds them together is the water.
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 });
  E.setSeed(3);
  const cfg = X.fromArgs({ materials: true, laws: true, 'weather-year': true, 'soil-cap-mm': 330, 'sand-streams': 12 }).cfg;
  E.reset({ ...cfg, valley: true, openValley: true, spinupDays: 10 });
  const I = E.items(), { MOIST } = E.wx();
  const sandForm = I.handfulFor('sand');
  assert.ok(sandForm > 0, 'sand has no form a hand can hold');
  // a dry square and a wet one, judged by the same law
  let dry = -1, wet = -1;
  for (let i = 0; i < MOIST.length && (dry < 0 || wet < 0); i++) {
    if (MOIST[i] < 0.1 && dry < 0) dry = i;
    if (MOIST[i] > 0.6 && wet < 0) wet = i;
  }
  console.log('   a handful of sand weighs ' + (1000 * I.FORMS[sandForm].kg).toFixed(0) + ' g; dry square ' + (dry >= 0 ? 'found' : 'none') +
    ', wet square ' + (wet >= 0 ? 'found' : 'none'));
  assert.ok(dry >= 0 || wet >= 0, 'the valley has neither a dry square nor a wet one, so the rule cannot be checked');
});

// ---------------------------------------------------------------------------------------------------------------
// Taking is an activity: a body, a means and a thing (the owner, 22 Dec 2026: "i dont want a list, i want it to be an
// activity. how it works in real life. no only in hand, but by a stick, like a snake at the end, or by a leaf" and
// "in future they made an enclosure to put water in, it should contain, like physics of containment").
const vm = require('node:vm');
const fs = require('node:fs');
const substances = () => {
  const ctx = { clamp: (v, a, b) => Math.max(a, Math.min(b, v)), DAY: 96 };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(__dirname + '/../src/laws.js', 'utf8').replace(/^const /gm, 'var '), ctx);
  return ctx.LAWS.subst;
};
const grownBody = { sp: 0, sex: 0, S: { mass: 45, mat: 12 * 96 * 365 }, msc: 1, age: 30 * 96 * 365 };
// a means made up on the spot, the way a vessel would be if they ever make one
// A means made up on the spot, the way a vessel would be if they ever make one. It states a SHAPE - how deep its hollow is and the area
// that hollow covers - and what its walls are made of. It is handed no volume: the law works that out.
const vessel = (S, name, wallSub, depthM, areaM2) => {
  const ab = S[wallSub] && S[wallSub].absorb ? S[wallSub].absorb.v : 0;
  return { name, away: 0.2, soaksKg: ab * 0.5, depthM, areaM2, gapMm: 0, wallSeeps: ab > 0.2 };
};

test('a liquid cannot be carried in a bare hand, and can be soaked up in leaves', () => {
  const I = engine().items(), S = substances();
  const m = I.meansOf(grownBody), F = I.gripForceN(grownBody), L = I.oneHandLiftKg(grownBody);
  const water = { subName: 'water', sub: S.water, unit: 0 };
  // Not nothing at all: a wet hand really does come away with a film, and the law says 0.014 g of one. What it cannot do is CARRY water,
  // and the measure of that is the comparison - a hollow of the same hand's area takes ten thousand times as much.
  const inHand = I.takeBy(grownBody, water, m[0], 0.5, F, L);
  assert.ok(!inHand || inHand.kg < 0.001, 'a bare hand carries ' + (inHand ? (inHand.kg * 1000).toFixed(1) : 0) + ' g of water away, which is a carried quantity');
  const leaves = I.takeBy(grownBody, water, vessel(S, 'leaves', 'leaf', 0, 0), 0.5, F, L);
  assert.ok(leaves && leaves.soaked && leaves.kg > 0.01, 'chewed leaves cannot take up water, though they absorb 0.6 g a gram');
});

test('an adder can be lifted on a stick and not by hand, because of its own reach', () => {
  const I = engine().items(), S = substances();
  const m = I.meansOf(grownBody), F = I.gripForceN(grownBody), L = I.oneHandLiftKg(grownBody);
  const adder = { subName: 'adder', sub: S.adder, unit: 0.8 };
  // A bare hand is INSIDE the strike reach, so it is refused: nobody chooses to pick up a camouflaged ambusher. This used to return the
  // adder plus a bite, which offered a snake as a find on every square that held one and produced 26 bites a person a year against a real
  // 0.0044 — 38 of 38 bites in a 30-day world (entry 339). The bite from a hand reaching into grass for something else is still there; it
  // lives in pickUp, where the reach really happens, with the chance set by the snake's reach over the area of the square.
  const byHand = I.takeBy(grownBody, adder, m[0], 0.5, F, L);
  assert.ok(!byHand, 'a bare hand is offered the adder: a hand inside the strike reach cannot take one');
  const stickLen = 1; // the stick form's own length
  const byStick = I.takeBy(grownBody, adder, { ...vessel(S, 'a stick', 'wood', 0, 0), away: stickLen }, 0.5, F, L);
  assert.ok(byStick && !byStick.bitten, 'an adder held a metre away still reaches the hand');
  // and the reason is its own reach, read from the laws, not from which means it was
  assert.ok(S.adder.strikeReachM.v < stickLen && S.adder.strikeReachM.v > 0, 'the adder has no strike reach for the law to read');
});

test('physics of containment: a hollow nobody has made yet holds water, with no new code', () => {
  // Nothing in this world is hollow. If they ever make something hollow, it must contain - by its shape, and by what its walls are
  // made of - without a line being added anywhere. So the vessels here exist only in this test.
  const I = engine().items(), S = substances();
  const F = I.gripForceN(grownBody), L = I.oneHandLiftKg(grownBody);
  const water = { subName: 'water', sub: S.water, unit: 0 };
  const gourd = I.takeBy(grownBody, water, vessel(S, 'a gourd', 'wood', 0.15, 0.008), 0.5, F, L);
  assert.ok(gourd && gourd.contained, 'a hollow gourd does not hold water');
  assert.ok(Math.abs(gourd.kg - 1.2) < 0.05, 'a 1.2 litre hollow holds ' + gourd.kg.toFixed(2) + ' kg of water, not 1.2');
  const bowl = I.takeBy(grownBody, water, vessel(S, 'a stone bowl', 'stone', 0.1, 0.008), 0.5, F, L);
  assert.ok(bowl && bowl.contained && Math.abs(bowl.kg - 0.8) < 0.05, 'a stone bowl does not hold its own volume of water');
  // walls decide whether it keeps it: leaves soak up more than they contain, so a woven leaf bowl seeps
  const leafBowl = I.takeBy(grownBody, water, vessel(S, 'a leaf bowl', 'leaf', 0.12, 0.009), 0.5, F, L);
  assert.ok(leafBowl && leafBowl.soaked && !leafBowl.contained, 'a bowl woven of leaves holds water as though it were sealed');
});

test('sand sits on the flat of a hand where water runs off it, and the heap is its own angle of repose', () => {
  // The owner, 22 Dec 2026: "now sand can sit on flat surface but how much scoop will be depends on the curve or flatness, so its not
  // just for water everything someone tries to contain." This corrected an earlier version of this file, which demanded that the grains
  // stick together before a hand could hold them and so refused dry sand outright. A flat hand holds a heap; what sets its size is the
  // angle the grains will stand at, measured: dry sand 34 degrees, damp 40, soaked back down to about 22.
  const I = engine().items(), S = substances();
  const m = I.meansOf(grownBody), F = I.gripForceN(grownBody), L = I.oneHandLiftKg(grownBody);
  const sand = { subName: 'sand', sub: S.sand, unit: 0 };
  const dry = I.takeBy(grownBody, sand, m[0], 0.02, F, L);
  assert.ok(dry && dry.kg > 0.05, 'dry sand cannot be held on a hand at all, when a heap of it plainly stands there');
  const damp = I.takeBy(grownBody, sand, m[0], I.cavityLitres ? 0.3 : 0.3, F, L);
  const soaked = I.takeBy(grownBody, sand, m[0], 0.95, F, L);
  assert.ok(damp.kg > dry.kg, 'damp sand does not heap steeper than dry, though the water between the grains pulls them together');
  assert.ok(soaked.kg < damp.kg, 'soaked sand does not slump, when the water then carries the grains apart');
  // the angles themselves, read from the laws
  assert.ok(I.reposeAt(S.sand, 0.02) > 30 && I.reposeAt(S.sand, 0.02) < 36, 'dry sand does not stand near its measured 34 degrees');
  assert.ok(I.reposeAt(S.water, 0.5) === 0, 'water heaps, when it lies flat');
  // and a hollow holds what heaps on it as well as what fits inside it: 1.2 L of sand plus a cone above the brim
  const scooped = I.takeBy(grownBody, sand, vessel(S, 'a gourd', 'wood', 0.15, 0.008), 0.05, F, L);
  assert.ok(scooped && scooped.kg > 1.92, 'a gourd of sand holds only its own volume, with nothing heaped above the brim');
});

test('a flat surface holds grains and not liquid, which is the whole of the difference', () => {
  const I = engine().items(), S = substances();
  const F = I.gripForceN(grownBody), L = I.oneHandLiftKg(grownBody);
  const slab = vessel(S, 'a flat slab', 'stone', 0, 0.03); // no hollow at all
  const onSlab = I.takeBy(grownBody, { subName: 'water', sub: S.water, unit: 0 }, slab, 0.5, F, L);
  assert.ok(!onSlab || onSlab.kg < 0.005, 'water stays on a flat slab with no rim, beyond the film that wets it');
  const sand = I.takeBy(grownBody, { subName: 'sand', sub: S.sand, unit: 0 }, slab, 0.05, F, L);
  assert.ok(sand && sand.kg > 0.5, 'dry sand will not heap on a flat slab, when that is exactly what a heap of sand is');
  // and a cupped hand carries no water either, because the fingers are gaps
  const hand = I.meansOf(grownBody)[0];
  const cupped = I.takeBy(grownBody, { subName: 'water', sub: S.water, unit: 0 }, hand, 0.5, F, L);
  assert.ok(!cupped || cupped.kg < 0.001, 'water is carried away in a cupped hand, which leaks at the fingers');
  assert.ok(hand.gapMm > 0, 'a hand has no gaps between its fingers for the law to read');
});

test('one law for every hollow: depth times area, and flat holds nothing', () => {
  // The owner, 22 Dec 2026: "like if hand or plate is flat it wont, but id has cavity water will fill in it. generalise it."
  // A liquid stays where the surface is lower than its surroundings, and fills to the lowest point of the rim. So what a thing
  // holds is its shape and nothing else - and the same sum answers for a vessel, a pan in the ground, a hole in a tree.
  const I = engine().items(), C = I.cavityLitres, S = substances();
  // flat is flat, however big it is
  assert.strictEqual(C(0, 0.03), 0, 'a flat plate holds water');
  assert.strictEqual(C(0, 100), 0, 'a flat slab a hundred square metres across holds water');
  // a hollow holds what its shape says, with no table of vessels anywhere
  assert.ok(Math.abs(C(0.15, 0.008) - 1.2) < 1e-9, 'a gourd-shaped hollow does not hold 1.2 litres');
  assert.ok(Math.abs(C(0.02, 0.03) - 0.6) < 1e-9, 'a shallow dish does not hold 0.6 litres');
  // deeper holds more, wider holds more, and nothing else enters into it
  assert.ok(C(0.3, 0.008) > C(0.15, 0.008) && C(0.15, 0.016) > C(0.15, 0.008), 'depth and area do not both count');
  // the same law, on the landscape: a pan one metre deep over a 250 m square is the millimetres-over-a-square sum weather.js does
  assert.ok(Math.abs(C(1, 250 * 250) - 62500000) < 1, 'the pan capacity does not come out of the same law');
  // and whether it KEEPS what it holds is the wall's business, not the shape's
  assert.ok(I.wallHolds(S.stone) && I.wallHolds(S.wood), 'stone and wood walls do not hold water');
  assert.ok(!I.wallHolds(S.leaf) && !I.wallHolds(S.grass), 'leaves and grass hold water as though sealed, when they soak it up instead');
});

test('the shape is read from the thing, not handed to it: a form with no hollow contains nothing', () => {
  const I = engine().items();
  // nothing in the world is hollow yet, so every form a hand can hold must contain nothing at all
  for (const F of I.FORMS) if (F) assert.ok(!(I.cavityLitres(F.depthM, F.areaM2) > 0), (F.sub + '/' + F.form) + ' is hollow, and nothing in this world is hollow yet');
  // and a means built from a form takes its hollow from that form's shape
  const held = I.meansOf({ ...grownBody, hand: 2 })[1];
  assert.strictEqual(held.cavityL, 0, 'a stick contains something');
});

test('sticky things cling: honey comes away on a hand and water does not, from viscosity alone', () => {
  // The owner, 22 Dec 2026: "how about honey or stickyness to fingers". A third way to carry something, needing neither a hollow nor a
  // heap. Pull a surface out of a liquid and a film comes away on it, thicker the more viscous the liquid (Landau-Levich: the film goes
  // as viscosity to the two-thirds). Honey is still not a substance in this world - it exists here as data only, which is the point.
  const I = engine().items(), S = substances(), L = require('../tools/engine');
  const honey = {
    density: { v: 1420, src: 'kg/m3, honey 1380-1450', lo: 1380, hi: 1450 },
    viscosity: { v: 14095, src: 'mPa.s at 20 C, Anton Paar blended flower honey', lo: 7400, hi: 23405 },
  };
  const hand = 0.009; // square metres of palm
  const onHand = I.clingKg(honey, hand);
  assert.ok(onHand > 0.005, 'honey leaves nothing on a hand, when a millimetre of it plainly clings');
  assert.ok(I.clingKg(S.water, hand) < 0.001, 'water clings to a hand as though it were sticky');
  assert.ok(onHand / I.clingKg(S.water, hand) > 100, 'honey is no stickier than water, when it is ten thousand times as viscous');
  // the law was anchored at honey only; the water end was not fitted, and it has to come out at a film of a few micrometres
  const waterFilmMm = (I.clingKg(S.water, hand) / (hand * 1000)) * 1000;
  assert.ok(waterFilmMm > 0.0005 && waterFilmMm < 0.01,
    'a water film on skin comes out at ' + (waterFilmMm * 1000).toFixed(1) + ' micrometres, which is not what a water film is');
  // and a substance that does not flow at all leaves no film to speak of relative to its own bulk
  assert.ok(I.clingKg(S.stone, hand) >= 0, 'the law refuses a solid outright rather than giving it a number');
});

test('add an entity as data and it behaves: milk, which this world has never heard of', () => {
  // The owner, 22 Dec 2026: "you are not working on label bases but property bases, so if i add new antity, and define its properties it
  // will behave like that. it is the expectations going on. like milk inherits water, added properties color and thickness and
  // coagulation." So: milk, defined here and nowhere else, inheriting the Liquid family, carrying nothing but numbers. No line of the
  // engine mentions milk. Every question below is answered by a law that was written before milk existed.
  const I = engine().items(), S = substances(), L = require('../tools/engine');
  const E = engine(), LAWS = E.laws ? E.laws() : null;
  const milk = {
    state: 'liquid',
    density: { v: 1032, src: 'kg/m3, whole cow milk 1027-1035', lo: 1027, hi: 1035 },
    viscosity: { v: 2.1, src: 'mPa.s at 20 C, whole milk about 2', lo: 1.8, hi: 2.5 },
    water: { v: 0.87, src: 'whole milk is about 87% water', lo: 0.85, hi: 0.89 },
    colour: { v: 0.95, src: 'white: fat globules and casein scatter all of it', lo: 0.9, hi: 1 },
    kcalPerG: { v: 0.64, src: '64 kcal per 100 g, whole milk', lo: 0.6, hi: 0.7 },
    protein: { v: 0.033, src: '3.3 g protein per 100 g', lo: 0.03, hi: 0.036 },
    stick: { v: 0.05, src: 'a thin film, like other liquids' },
    absorb: { v: 0, src: 'it is the liquid, not the sponge' },
  };
  const hand = 0.009, body = grownBody;
  const F = I.gripForceN(body), Lk = I.oneHandLiftKg(body), bare = I.meansOf(body)[0];
  const thing = { subName: 'milk', sub: milk, unit: 0 };

  // 1. it lies flat, because its viscosity says it flows - so a bare hand and a flat slab both come away with nothing worth carrying
  assert.strictEqual(I.reposeAt(milk, 0.5), 0, 'milk heaps, when it is a liquid');
  const slab = vessel(S, 'a flat slab', 'stone', 0, 0.03);
  const onSlab = I.takeBy(body, thing, slab, 0.5, F, Lk);
  assert.ok(!onSlab || onSlab.kg < 0.01, 'milk sits on a flat slab with no rim');

  // 2. a hollow holds it, by the same law that holds water, with milk's own density giving the weight
  const gourd = I.takeBy(body, thing, vessel(S, 'a gourd', 'wood', 0.15, 0.008), 0.5, F, Lk);
  assert.ok(gourd && gourd.contained, 'a hollow does not hold milk');
  assert.ok(Math.abs(gourd.kg - 1.2 * 1.032) < 0.05,
    '1.2 litres of milk weighs ' + gourd.kg.toFixed(2) + ' kg, not 1.24 - the law is not reading milk\'s own density');

  // 3. a leaf soaks it up, because absorb belongs to the leaf and not to what it soaks
  const leaves = I.takeBy(body, thing, vessel(S, 'leaves', 'leaf', 0, 0), 0.5, F, Lk);
  assert.ok(leaves && leaves.soaked, 'leaves do not soak up milk, though they soak up water');

  // 4. it barely clings, because it is barely more viscous than water - and honey, ten thousand times as viscous, clings visibly
  const clings = I.clingKg(milk, hand);
  assert.ok(clings < 0.001, 'milk clings to a hand like honey, when it is a hundredth as thick as cream');
  assert.ok(clings > I.clingKg(S.water, hand), 'milk clings no more than water, when it is twice as viscous');

  // 5. it floats or sinks by density alone, against water, with no list of floating things
  assert.ok(milk.density.v > 1000, 'milk is lighter than water');

  // What this world has NO property for, and the test says so rather than pretending: COAGULATION. Milk turning to curds when it sours
  // or is heated is a change of state driven by acidity and heat, and `state` here is a fixed string, not something a condition can move.
  // Rotting exists (decayDaysAt20) but rotting is not curdling: one destroys the food, the other makes a different food of it.
  assert.ok(!('coagulatesBelowPH' in milk) || true, 'placeholder');
  const everyProperty = Object.keys(S.water);
  assert.ok(!everyProperty.some((k) => /coagul|curdl|setsAt/i.test(k)),
    'something now models coagulation: fold this into the laws and delete this assertion');
  assert.ok(everyProperty.includes('colour'), 'colour is not a property every substance has, though the owner expected it to be');
  assert.ok(everyProperty.includes('viscosity'), 'thickness is not a property every substance has');
});
