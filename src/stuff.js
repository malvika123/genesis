// Genesis — What there is, and what it is made of (entry 317; the owner, 20 Dec 2026: "the laws are not per entity, but on everything, like
// property — that's the design").
//
// Until now a law was written once but CALLED per named thing: rot the fruit, now rot the nuts, now rot the sticks. Anything new had to be
// added to each process by hand, and anything forgotten silently did nothing — which is how fallen fruit came to sit outside the weather for
// a day. That is a rule per thing wearing a law's clothes.
//
// So this is the one place that says what stuff the world holds and what substance each is made of. Nothing else. Processes then sweep over
// whatever is here and act on its PROPERTIES — rotting reads decayDaysAt20, falling reads density and holdN, burning reads heatMJkg. A new
// kind of stuff is added here once, and every process that cares about one of its properties picks it up with no further code. A process
// never names a thing.
//
// `onGround` says whether it lies on the ground (rotting where it falls, wetted by the soil) or is still held by a plant. `unit` is what one
// of its numbers stands for in kg, where that is known, so the laws of mass can read it.
// Copyright (c) 2026 Malvika Sen. MIT License.

// What one of a form weighs, read from FORMS rather than typed here a second time. A number typed in two places is a number with two
// answers the moment one of them is edited.
function formKg(sub, form) {
  if (typeof FORMS === 'undefined') return 0;
  const F = FORMS.find((f) => f && !f.generated && f.sub === sub && f.form === form);
  return F ? F.kg : 0;
}

function stuffHere() {
  const out = [];
  const add = (name, store, sub, onGround, unit) => {
    if (store && LAWS.subst[sub]) out.push({ name, store, sub: LAWS.subst[sub], subName: sub, onGround, unit });
  };
  // held by a plant
  add('grass', typeof food !== 'undefined' ? food : null, 'grass', false, 0);
  add('fruitOnTree', typeof fruit !== 'undefined' ? fruit : null, 'fruit', false, 0);
  add('youngLeaves', typeof YL !== 'undefined' ? YL : null, 'leaf', false, 0);
  add('nutsOnTree', typeof nut !== 'undefined' ? nut : null, 'nut', false, 0);
  add('rootsInGround', typeof ROOT !== 'undefined' ? ROOT : null, 'root', false, 0);
  // lying on the ground
  // entry 450: shed leaves, kept as kg a m2, so one unit of the store is a whole square's worth (squareM x squareM kg): a picked handful
  // then takes off its own weight, not a fixed 0.01 of the square (about 600 kg)
  add('leafLitter', typeof LITTER !== 'undefined' && SOC.leafLitter ? LITTER : null, 'leaf', true, LV(LAWS.phys.squareM) * LV(LAWS.phys.squareM));
  add('fallenFruit', typeof FALLEN !== 'undefined' ? FALLEN : null, 'fruit', true, 0);
  add('rootsDugUp', typeof DUG !== 'undefined' ? DUG : null, 'root', true, 0);
  add('fallenWood', typeof stick !== 'undefined' ? stick : null, 'wood', true, LAWS.fall && LAWS.fall.deadBranchKg ? LV(LAWS.fall.deadBranchKg) : 2);
  add('cookedFood', typeof COOK !== 'undefined' ? COOK : null, 'nut', true, 0);
  add('dung', typeof DUNG !== 'undefined' ? DUNG : null, 'dung', true, 0.001);
  // STONE, which was never registered here at all (entry 336). CLAUDE.md calls this file "the one place that says what stuff the world
  // holds", and the gate refuses a run when a per-square store is missing from it - yet the three mineral stores were absent since this
  // file was written. Nothing caught it, because the old `pickUp` carried a hard-coded list of seven named things with stone among them,
  // so stone could be picked up DESPITE not being registered. Rewriting pickUp to read the registry removed the list and exposed the hole:
  // a person could no longer pick up a stone, which in a world whose only tools are stones is close to fatal. The list was not merely
  // untidy - it was hiding a missing registration, which is exactly what a list wearing a law's clothes does.
  // The masses are read from FORMS, where they are already declared, so the number lives in one place.
  add('stone', typeof stone !== 'undefined' ? stone : null, 'stone', true, formKg('stone', 'cobble'));
  add('sharpStone', typeof flake !== 'undefined' ? flake : null, 'stone', true, formKg('stone', 'flake'));
  add('pyrite', typeof pyrite !== 'undefined' ? pyrite : null, 'pyrite', true, formKg('pyrite', 'cobble'));
  add('termites', typeof TERM !== 'undefined' ? TERM : null, 'insect', false, 0);
  add('bitterPith', typeof PITH !== 'undefined' ? PITH : null, 'bitterPith', false, 0); // entry 329
  add('mosquitoes', typeof MOSQ !== 'undefined' ? MOSQ : null, 'mosquito', false, 0); // entry 332: raised by standing water
  add('adders', typeof SNAKE !== 'undefined' ? SNAKE : null, 'adder', false, 0); // entry 332: lying in grass and bush
  return out;
}

// One rotting process for the whole world (entry 316, entry 317). It does not know what fruit or wood are: it asks each store what it is
// made of, and whatever states how long it takes to break down, breaks down — faster where it is warm, slower where it is dry, and not at
// all while frozen. Stuff on the ground rots by the wetness of the ground; stuff still on a plant is kept alive by the plant and is left be.
// Every gram removed is recorded in the plant books under 'rotted', so nothing vanishes without a name.
function rotEverything() {
  if (!SOC.oneDecay) return;
  used('oneDecay');
  const things = stuffHere(), n = W * H;
  for (const t of things) {
    if (!t.onGround || !t.sub.decayDaysAt20) continue;
    const isCount = t.store instanceof Uint8Array || t.store instanceof Uint16Array;
    for (let i = 0; i < n; i++) {
      const have = t.store[i];
      if (!have) continue;
      const share = decayShare(t.sub, cellT(i), typeof MOIST !== 'undefined' && MOIST ? MOIST[i] : 1);
      if (!(share > 0)) continue;
      if (isCount) {
        // things counted one by one (fallen branches): one of them goes, with the share as its chance
        if (rnd() < share * have) { t.store[i] = have - 1; if (typeof plantLog === 'function' && t.name === 'fallenWood') plantLog('wood', -t.unit, 'rotted'); }
      } else {
        const gone = have * share;
        t.store[i] = have - gone;
        if (typeof plantLog === 'function') plantLog(t.sub.name || t.name, -gone, 'rotted');
      }
    }
  }
}

// What kind of fruit is this, here? (entry 327.) The one place that answers it. Everything that tastes, sees or smells fruit asks here, so
// no process needs to know the kinds exist: a kind added to the laws is tasted, seen and smelled with no further code.
// What kind of root is this, here? (entry 510, --food-kinds.) Corms where the sedges stand; elsewhere one kind holds a patch of ground, by the shares in the laws.
const ROOTPATCH = 3; // squares across: ASSUMPTION, about 750 m of one sort of soil
function rootSub(i) {
  if (!SOC.foodKinds) return LAWS.subst.root;
  if (typeof SEDGE !== 'undefined' && SEDGE && SEDGE[i]) return LAWS.subst.sedgeCorm;
  const at = (o, n) => Math.floor((n + (o || 0)) / ROOTPATCH), K = LAWS.rootKinds.filter((k) => LAWS.subst[k].share), all = K.reduce((t, k) => t + LV(LAWS.subst[k].share), 0);
  let h = hash2(at(typeof OX !== 'undefined' ? OX : 0, i % W), at(typeof OY !== 'undefined' ? OY : 0, (i / W) | 0), 5101) * all;
  for (const k of K) { h -= LV(LAWS.subst[k].share); if (h < 0) return LAWS.subst[k]; }
  return LAWS.subst[K[0]];
}
// Which food is it that this ape is eating now? The class ('fruit', 'root') is what the books are kept in; the kind says how heavy, how wet and how stringy it is.
const foodName = (a, cls) => (SOC.foodKinds && a.pick && (a.pick.kind === cls || (a.pick.kind === 'fallen' && cls === 'fruit') || (a.pick.kind === 'dug' && cls === 'root')) && a.pick.sub.name ? (used('foodKinds'), a.pick.sub.name) : cls);
function fruitSub(i) {
  if (!SOC.fruitKinds || typeof FRKIND === 'undefined' || !FRKIND) return LAWS.subst.fruit;
  const k = FRKIND[i];
  return k === 255 ? LAWS.subst.fruit : LAWS.subst[LAWS.fruitKinds[k]] || LAWS.subst.fruit;
}
// How strongly this square's fruit shows and smells, for the eye and the nose (0-1, scaled by how much fruit is there)
const fruitColourAt = (i, amount) => Math.min(1, (amount || 0) * 1.4) * LV(fruitSub(i).colour);
const fruitAromaAt = (i, amount) => Math.min(1, (amount || 0) * 1.4) * LV(fruitSub(i).aroma);

// What can be smelled from here, and what it is (entry 327-328; the owner: "we have smell memory, how when we smell something all the
// memories flood in"). The nose reports the strongest scent reaching this square and WHICH substance it came from, so a hominin can come to
// know a scent - and so that catching it again brings back what happened last time. Scent carries on the wind: far downwind, little upwind.
// Only kinds that state an aroma are smelled at all; decay has its own law already (smell.js).
function smelledHere(x, y) {
  if (!SOC.fruitKinds || typeof FRKIND === 'undefined' || !FRKIND) return null;
  const reach = Math.max(1, Math.round(LV(LAWS.phys.aromaCarryKm) / (0.25 * (typeof sqKm === 'function' ? 1 : 1))));
  let best = 0, from = null;
  const [u, v] = typeof windAt === 'function' ? windAt(y) : [0, 0];
  for (let dy = -reach; dy <= reach; dy++)
    for (let dx = -reach; dx <= reach; dx++) {
      const X = x + dx, Y = y + dy;
      if (!inb(X, Y)) continue;
      const i = idx(X, Y), amount = (typeof fruit !== 'undefined' && fruit ? fruit[i] : 0) + (typeof FALLEN !== 'undefined' && FALLEN ? FALLEN[i] : 0);
      if (amount < 0.05) continue;
      const a = fruitAromaAt(i, amount);
      if (a <= 0) continue;
      const d = Math.hypot(dx, dy) || 0.5;
      // downwind of the tree means the scent comes to you: the wind blows from the tree toward you when (dx, dy) opposes it
      const along = d > 0 ? (-dx * u - dy * v) / (d * (Math.hypot(u, v) || 1)) : 0;
      const got = (a / (1 + d * d)) * (1 + 0.8 * Math.max(0, along));
      if (got > best) { best = got; from = fruitSub(i); }
    }
  return best > 0.01 ? { strength: Math.min(1, best), sub: from } : null;
}

