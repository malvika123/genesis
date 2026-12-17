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
