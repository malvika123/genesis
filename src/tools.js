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
// can it crack a hard nut shell or a bone: a heavy, hard hammer (stone and pyrite; wood is too soft for these hard shells)
const toolHammer = (a) => !!FORMS[a.hand] && FORMS[a.hand].kg >= 0.3 && LV(toolSub(a).hard) >= 0.6;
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
