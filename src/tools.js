// Genesis — Tools by property (entry 280, with --laws). A held thing is a substance in a form: a cobble, a stick, a flake, a handful.
// What it can do follows from its properties (laws.js): length and stiffness pry, an edge cuts, a heavy hard mass pounds and cracks;
// every use wears it by its toughness, and an edge dulls by its edge life. The same laws for any tool, old or new.
// Copyright (c) 2026 Malvika Sen. MIT License.
const FORMS = [
  null,
  { sub: 'stone', form: 'cobble', kg: 0.5, len: 0.1, edge: 0 },
  { sub: 'wood', form: 'stick', kg: 0.5, len: 1, edge: 0 },
  { sub: 'stone', form: 'flake', kg: 0.2, len: 0.1, edge: 1 },
  { sub: 'wood', form: 'stick', kg: 0.5, len: 1, edge: 0, burning: true },
  { sub: 'pyrite', form: 'cobble', kg: 0.5, len: 0.1, edge: 0 },
  { sub: 'leaf', form: 'handful', kg: 0.05, len: 0.2, edge: 0 },
  { sub: 'grass', form: 'handful', kg: 0.05, len: 0.3, edge: 0 },
  { sub: 'stone', form: 'blunt flake', kg: 0.2, len: 0.1, edge: 0 },
];
// A handful of anything (entry 333). The eight forms above are shaped things a hand takes whole; everything else a hand can close on is
// held as a handful of whatever it is. These are GENERATED from the substances themselves, so a substance added to the laws is holdable
// with no list to update - which was the whole complaint about the old pickUp.
const HANDFUL_FROM = FORMS.length;
for (const [k, P] of Object.entries(LAWS.subst)) {
  if (!P.density) continue; // nothing can be said about what it weighs
  if (P.viscosity && LV(P.viscosity) < LV(LAWS.illness.flowsBelowViscosity)) continue; // it runs out between the fingers
  if (P.alive && LV(P.alive) === 1) continue; // a living animal is caught, not scooped
  if (FORMS.some((F) => F && F.sub === k)) continue; // this substance already has a shaped form a hand takes whole (a cobble, a stick)
  FORMS.push({ sub: k, form: 'handful', kg: 0.08 * 0.001 * LV(P.density), len: 0.1, edge: 0, generated: true });
}
// substance name -> the index of its handful form, so nothing has to name a thing to find it
const handfulFor = (subName) => {
  for (let h = 1; h < FORMS.length; h++) if (FORMS[h] && FORMS[h].sub === subName && FORMS[h].form === 'handful') return h;
  return 0;
};
const toolSub = (a) => (FORMS[a.hand] ? LAWS.subst[FORMS[a.hand].sub] : null);
// how sharp the edge in the hand is now (0-1): its form's edge, worn down by use against the substance's edge life
function toolEdge(a) {
  const F = FORMS[a.hand];
  if (!F || !F.edge) return 0;
  const life = LV(toolSub(a).edgeLife);
  return life > 0 ? F.edge * Math.max(0, 1 - (a.edgeU || 0) / life) : 0;
}
// the chance a 15-minute step of digging with what is in the hand loosens roots
function toolDig(a) {
  const R = LAWS.rate, F = FORMS[a.hand], P = toolSub(a);
  let p = SOC.digBare;
  if (!F) return p;
  const hard = LV(P.hard);
  p += LV(R.digPry) * clamp((F.len - 0.2) / 0.8, 0, 1) * clamp(hard / 0.5, 0, 1);
  p += LV(R.digEdge) * toolEdge(a);
  if (hard >= 0.6) p += LV(R.digMass) * clamp((F.kg - 0.3) / 0.2, 0, 1);
  return Math.min(1, p);
}
// WHAT A BLOW DELIVERS, and whether it is enough (entry 335; the owner: "now wire the laws into the world so they actually run").
//
// This replaced `kg >= 0.3 && hard >= 0.6` - a two-threshold rule with a comment explaining that wood is too soft. The thresholds were
// chosen; the physics underneath them was not written down. Now the blow is followed through:
//
//   peak force = momentum / contact time = (mass of the striker x swing speed) / dt
//
// and dt is longer for a more compliant striker, because a soft thing stays in contact and spreads the same momentum over more time. That
// is the real reason a wooden club of the same weight will not open a nut that a stone opens: not that wood is "too soft" by fiat, but
// that it lowers the peak force. Whether the shell breaks is then its own property against that force, and the same law answers for any
// shell, any striker and any body - which is the point.
function blowForceN(a) {
  const F = FORMS[a.hand];
  if (!F) return 0;
  const P = toolSub(a),
    // Stiffness of what is doing the striking, MEASURED where it is known: stone 55 GPa, wood 12.3 GPa from the Wood Handbook's own
    // relation. Where a substance has no modulus yet, its hardness stands in - and that fallback was the first version of this law for
    // everything, which put a wooden club within 12% of a stone cobble. Hardness is a scratch scale, not a stiffness.
    stiffGPa = P.modulusGPa ? LV(P.modulusGPa) : Math.max(0.5, LV(P.hard) * LV(LAWS.mech.contactStiffnessRefGPa)),
    dt = (LV(LAWS.mech.impactContactMs) / 1000) * Math.sqrt(LV(LAWS.mech.contactStiffnessRefGPa) / stiffGPa),
    // a bigger body swings the same stone faster; the law reads the body, not a constant
    speed = LV(LAWS.mech.swingSpeedMs) * Math.pow(Math.max(10, bodyKg(a) || 40) / 40, 1 / 6);
  used('blowForce');
  return (F.kg * speed) / dt;
}
// can what is in the hand break this shell? Its own strength against the force of the blow.
const canBreak = (a, forceNeeded) => blowForceN(a) >= forceNeeded;
// kept for callers that ask the old question: can it crack the valley's nut or a long bone
const toolHammer = (a) => canBreak(a, LV(LAWS.subst.nut.shellForceN));
// a use of the held thing: it wears by its toughness; an edge dulls by its edge life. Returns what happened, for the page and log.
function toolUse(a, edgeUse) {
  const F = FORMS[a.hand];
  if (!F) return '';
  a.wearU = (a.wearU || 0) + 1;
  if (edgeUse && F.edge) a.edgeU = (a.edgeU || 0) + 1;
  if (globalThis.__TL) { const Q = globalThis.__TL; Q.uses = (Q.uses || 0) + 1; }
  if (a.wearU >= LV(toolSub(a).toughness)) {
    const was = HAND[a.hand];
    a.hand = 0; a.wearU = 0; a.edgeU = 0;
    if (globalThis.__TL) globalThis.__TL['broke_' + F.sub] = (globalThis.__TL['broke_' + F.sub] || 0) + 1;
    return was + ' wore out';
  }
  if (F.edge && toolEdge(a) <= 0) {
    a.hand = 8; a.edgeU = 0; // a dulled flake is a small blunt stone: same weight, no edge (before: it became a full 0.5 kg cobble - an inconsistency, found 18 Dec)
    if (globalThis.__TL) globalThis.__TL.dulled = (globalThis.__TL.dulled || 0) + 1;
    return 'the sharp edge went dull';
  }
  return '';
}
