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
  if (!globalThis.__EL || a.sp !== 0 || !delta) return;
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
