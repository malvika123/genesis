// Genesis — The ledger: water must add up. Every change to a body's water goes through wl(a, delta, kind), which records it by
// kind; at the start of each body's turn the change since last time is compared with what was recorded. Anything unrecorded is a
// leak: water that appeared or vanished outside the laws (a bug). Recording only; it changes nothing in the world.
// Copyright (c) 2026 Malvika Sen. MIT License.
// Design: docs/design/world-architecture.md (the conservation checker of Earth-system models). Active when globalThis.__WL is set.
function wl(a, delta, kind) {
  if (!globalThis.__WL || a.sp !== 0 || !delta) return;
  const Q = globalThis.__WL;
  Q[kind] = (Q[kind] || 0) + delta;
  a._wr = (a._wr || 0) + delta;
}
function wlCheck(a) {
  if (!globalThis.__WL || a.sp !== 0) return;
  if (a._wp !== undefined) {
    const u = a.w - a._wp - (a._wr || 0);
    if (Math.abs(u) > 1e-9) { const Q = globalThis.__WL; Q.unrecorded = (Q.unrecorded || 0) + u; Q.leakSteps = (Q.leakSteps || 0) + 1; }
  }
  a._wp = a.w;
  a._wr = 0;
}
// The energy ledger: the same for a body's energy store. Every change goes through el(a, delta, line), recorded by the source line
// that made it (sim.js); at each turn the change since last time must equal what was recorded.
function el(a, delta, line) {
  if (!globalThis.__EL || a.sp !== 0 || !delta || (globalThis.__ELWHO && a.name !== globalThis.__ELWHO)) return; // __ELWHO: the books of one alone
  const Q = globalThis.__EL, k = 'L' + line;
  Q[k] = (Q[k] || 0) + delta;
  a._er = (a._er || 0) + delta;
}
function elCheck(a) {
  if (!globalThis.__EL || a.sp !== 0) return;
  if (a._ep !== undefined) {
    const u = a.e - a._ep - (a._er || 0);
    if (Math.abs(u) > 1e-9) { const Q = globalThis.__EL; Q.unrecorded = (Q.unrecorded || 0) + u; Q.leakSteps = (Q.leakSteps || 0) + 1; }
  }
  a._ep = a.e;
  a._er = 0;
}
// The matter ledger (entry 292): every gram or mL of a substance put on a coat or spilled on the ground, and every amount taken off
// (washed, dried, soaked in, picked, wiped), is recorded by substance and kind. What is left in the world must equal what was put in
// minus what was taken off: matterCheck() returns the gap for each substance (0 = nothing appeared or vanished).
function ml(sub, delta, kind) {
  if (!globalThis.__ML || !delta) return;
  const Q = globalThis.__ML, S = Q[sub] || (Q[sub] = {});
  S[kind] = (S[kind] || 0) + delta;
}
function matterCheck(people) {
  const stock = {};
  for (const a of people) {
    if (a.coat) for (const s in a.coat) stock[s] = (stock[s] || 0) + a.coat[s];
    if (a.col || a.rect) stock.dung = (stock.dung || 0) + (a.col || 0) + (a.rect || 0); // stool still in the gut
  }
  if (typeof DUNG !== 'undefined' && DUNG) { let t = 0; for (const x of DUNG) t += x; stock.dung = (stock.dung || 0) + t; } // on the ground
  if (typeof SPILL !== 'undefined' && SPILL) for (const s in SPILL) { let t = 0; for (const x of SPILL[s]) t += x; stock[s] = (stock[s] || 0) + t; }
  const gap = {};
  for (const s of new Set([...Object.keys(stock), ...Object.keys(globalThis.__ML || {})])) {
    let net = 0;
    for (const k in (globalThis.__ML || {})[s] || {}) net += globalThis.__ML[s][k];
    gap[s] = +((stock[s] || 0) - net).toFixed(6);
  }
  return gap;
}

// The plant books (entry 314; the owner, 20 Dec 2026: "nothing just vanishes in this world, nothing ever gets created, nothing can be
// destroyed"). Water, energy and body matter are already kept to account; the plants were not. Fruit ripened out of nothing and decayed
// into nothing. It cannot all be kept inside the valley - fruit eaten by birds and insects really does leave a world that has no birds in
// it - but nothing may leave WITHOUT A NAME. So every change to the standing crop is recorded against where it came from or went:
// 'ripened' (built by the tree from soil water and sunlight), 'eaten' (by someone here), 'fell' (to the ground, still in the world),
// 'canopyAnimals' and 'rotted' (left the valley to things we do not model). The books must then balance to the gram.
// Active when globalThis.__PL is set. Recording only; it changes nothing.
function plantLog(kind, amount, where) {
  if (!globalThis.__PL || !amount) return;
  const Q = globalThis.__PL;
  Q[kind] = Q[kind] || {};
  Q[kind][where] = (Q[kind][where] || 0) + amount;
}
// Compares the standing crop now against what the books say it should be. Returns the gap for each kind (0 = the books balance).
function plantCheck_(standing) {
  if (!globalThis.__PL) return null;
  const Q = globalThis.__PL, out = {};
  for (const kind in standing) {
    const b = Q[kind] || {};
    let net = 0;
    for (const where in b) net += b[where];
    out[kind] = +(standing[kind] - (Q['_start_' + kind] || 0) - net).toFixed(6);
  }
  return out;
}

// The land's water books (entry 319; the owner, 20 Dec 2026: "rain just can't happen, it happens because of the rain cycle"). Rain enters the
// valley from outside - a 50 km valley's weather is made by an atmosphere we do not simulate, so it comes from the Gona record rather than
// from a toy cycle of our own, and that is declared. But once it has fallen, every drop must be followed: into the soil, the pans, the sand
// beds, the tree holes and the river, and out again by evaporation, by seeping away below, or down a throat. Nothing may appear from nowhere
// or vanish into it. Recorded in millimetres over the whole valley. Active when globalThis.__LW is set; recording only.
function landWater(where, mm) {
  if (!globalThis.__LW || !mm) return;
  const Q = globalThis.__LW;
  Q[where] = (Q[where] || 0) + mm;
}
// Compares the water standing on and in the land now against what the books say should be there.
function landWaterCheck(standingMm) {
  if (!globalThis.__LW) return null;
  const Q = globalThis.__LW;
  let net = 0;
  for (const k in Q) if (k !== 'start') net += Q[k];
  return +(standingMm - (Q.start || 0) - net).toFixed(6);
}

// Did this feature actually run? (entry 324; the owner: "make sure the tests check we are using the new design and not hardcoding things to
// make a false positive".) A switch can be on while its code never executes - the fallen-fruit store was created only when sand streams were
// switched on, so the feature silently did nothing and every check still passed. Each new feature marks itself here the first time it acts,
// and a test then runs a world with everything on and insists that every one of them made its mark. Recording only.
function used(name) {
  if (globalThis.__USED) globalThis.__USED[name] = (globalThis.__USED[name] || 0) + 1;
}

