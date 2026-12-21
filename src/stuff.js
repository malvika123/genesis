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

function stuffHere() {
  const out = [];
  const add = (name, store, sub, onGround, unit) => {
    if (store && LAWS.subst[sub]) out.push({ name, store, sub: LAWS.subst[sub], onGround, unit });
  };
  // held by a plant
  add('grass', typeof food !== 'undefined' ? food : null, 'grass', false, 0);
  add('fruitOnTree', typeof fruit !== 'undefined' ? fruit : null, 'fruit', false, 0);
  add('youngLeaves', typeof YL !== 'undefined' ? YL : null, 'leaf', false, 0);
  add('nutsOnTree', typeof nut !== 'undefined' ? nut : null, 'nut', false, 0);
  add('rootsInGround', typeof ROOT !== 'undefined' ? ROOT : null, 'root', false, 0);
  // lying on the ground
  add('fallenFruit', typeof FALLEN !== 'undefined' ? FALLEN : null, 'fruit', true, 0);
  add('rootsDugUp', typeof DUG !== 'undefined' ? DUG : null, 'root', true, 0);
  add('fallenWood', typeof stick !== 'undefined' ? stick : null, 'wood', true, LAWS.fall && LAWS.fall.deadBranchKg ? LV(LAWS.fall.deadBranchKg) : 2);
  add('cookedFood', typeof COOK !== 'undefined' ? COOK : null, 'nut', true, 0);
  add('dung', typeof DUNG !== 'undefined' ? DUNG : null, 'dung', true, 0.001);
  add('termites', typeof TERM !== 'undefined' ? TERM : null, 'insect', false, 0);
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
