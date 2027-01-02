// Genesis — What each creature perceives: eight directions of sight, its own body, and its memories of water and food.
// Copyright (c) 2026 Malvika Sen. MIT License.

// ---------- senses ----------
const kinYoung = (a, o) =>
  o !== a &&
  !o.dead &&
  o.sp === a.sp &&
  o.age < o.S.mat &&
  (o.mom === a || a.kid === o || (o.mom && o.mom.mate === a) || (o.mom && o.mom.mom === a)); // a grandmother too
// How far a's care reaches a young one o (cooperative breeding: among foragers many hands feed a child,
// family most — Hrdy 2009, Kramer 2010, Hawkes et al. 1998): its own young and grandchildren fully, its
// younger brothers and sisters and its nephews and nieces less, and any other child of the band only as far
// as its inherited care for others' young (g.al) carries it.
// Early hominins care as apes do (SOC.apeCare): only a mother feeds her own young. Among great apes, care and feeding
// of infants by others is essentially absent (reviews citing Hrdy 2009); gorilla mothers rarely let others even hold
// theirs; at Ngogo others may hold a chimpanzee infant, but not feed it (Bădescu et al. 2016). No ape evidence of
// grandmothers or fathers provisioning. Many hands feeding a child is the human forager pattern, kept for modern people.
const careFor = (a, o) => {
  if (o === a || o.dead || o.gone || o.sp !== a.sp) return 0;
  if (o.age >= o.S.mat) return SOC.feedAdult && a.sp === 0 && a.age >= a.S.mat && o.sex && o.e < 35 ? SOC.feedAdult : 0; // controlled arm (entry 207, off by default): a grown person feeds a starving grown female
  if (SOC.apeCare && ERA === 'hominin' && a.sp === 0 && SOC.weanCare && o.age >= o.S.mat * o.S.wn) return 0; // --wean-care (entry 233): chimpanzees are nutritionally independent once weaned (3-5 years; Mahale mothers share food only when the infant asks)
  if (SOC.apeCare && ERA === 'hominin' && a.sp === 0) return o.mom === a ? (SOC.pcare ? a.g.pc ?? 1 : 1) : 0;
  if (kinYoung(a, o)) return a.sp === 0 && SOC.pcare ? a.g.pc ?? 1 : 1; // its own young and grandchildren: as much as its inborn parental care (creatures.js: pc)
  if (!SOC.care) return 0; // switched off for experiments: only its own young and grandchildren, as before
  if (a.mom && o.mom === a.mom) return 0.6; // brother or sister
  if (a.mom && o.mom && o.mom.mom === a.mom) return 0.5; // nephew or niece
  return 0.35 * (a.g.al ?? 0.5);
};
const edible = (a, o) =>
  o !== a &&
  !o.dead &&
  !(SOC.shield && o.found && o.age < o.S.mat) && // (an old rule, off unless switched on for comparison: founders' young could not be taken)
  (a.sp === 2
    ? o.sp !== 2 || (o.k === a.k && a.e < 15 && o !== a.mom && o !== a.kid && o.mom !== a)
    : a.sp === 0 && (o.sp === 3 || o.sp === 1));
// For each place a creature might look at, the cells a line of sight passes through on the way.
const OFFL = OFF.map(([dx, dy, d]) => {
  const n = Math.ceil(d * 2),
    out = [],
    key = new Set();
  for (let j = 1; j < n; j++) {
    const t = j / n,
      px = Math.round(dx * t),
      py = Math.round(dy * t);
    if ((!px && !py) || (px === dx && py === dy) || key.has(px + ',' + py)) continue;
    key.add(px + ',' + py);
    out.push([px, py, t]);
  }
  return out;
});
const VIEW = new Uint8Array(8);
// Can it see that place? Not if a hill rises above the line from its eyes to it, or if enough thick
// forest stands in between.
function inSight(a, k, h0) {
  const P = OFFL[k],
    [dx, dy] = OFF[k];
  if (!P.length) return true;
  const ht = Math.max(0, alt[idx(a.x + dx, clamp(a.y + dy, 0, H - 1))]);
  let cov = 0;
  for (const [px, py, t] of P) {
    const Y = a.y + py;
    if (!inb(a.x + px, Y)) return false;
    const i = idx(a.x + px, Y);
    if (Math.max(0, alt[i]) > h0 + (ht - h0) * t + 0.08) return false;
    cov += cover(i);
    if (cov > 1.4) return false;
  }
  return true;
}
// --clear-line (entry 524). The old rule above let an eye look through plants until the cover it passed added up to 1.4, and over any hill less than 80 m above the line: neither number has a
// source, and by it an ape saw 85% of the squares 750 m off, a hunter 97%. Plants stop a line at random along its way, so the chance that it is clear is exp(-the plants met), by the
// density of the cover along it (LAWS.sightLine). It holds for every eye and every creature on land, hunter and hunted alike.
// How many plants, on average, stop a line in each metre of this square:
const plantsPerM = (i) => Math.log(1 - Math.min(0.95, cover(i))) / Math.log(1 - LV(LAWS.sightLine.atCover)) / LV(LAWS.sightLine.meanClearM);
// the chance of a clear line from the middle of square (x, y) to the middle of the k-th square around it
function clearChance(x, y, k) {
  const [dx, dy, d] = OFF[k],
    P = OFFL[k];
  let t = (plantsPerM(idx(x, y)) + plantsPerM(idx(x + dx, clamp(y + dy, 0, H - 1)))) / 2;
  for (const [px, py] of P) t += plantsPerM(idx(x + px, clamp(y + py, 0, H - 1)));
  return Math.exp((-t * d * sqM()) / (P.length + 1));
}
// and between two bodies somewhere in the same square, averaged over how far apart two places taken at random in a square are (the known spread of that distance)
const SQDIST = (() => {
  const out = [];
  for (let j = 0; j < 28; j++) {
    const r = ((j + 0.5) / 28) * Math.SQRT2, w = Math.SQRT2 / 28,
      p = r <= 1 ? 2 * r * (Math.PI - 4 * r + r * r) : 2 * r * (4 * Math.sqrt(r * r - 1) - (r * r + 2 - Math.PI) - 4 * Math.atan(Math.sqrt(r * r - 1)));
    out.push([r, p * w]);
  }
  return out;
})();
const clearHere = (i) => { const K = plantsPerM(i) * sqM(); let t = 0; for (const [r, p] of SQDIST) t += p * Math.exp(-K * r); return t; };
// Whether this line between these two is clear. Nothing is drawn from the world's luck: the same two in the same places have the same plants between them, whichever of them looks, until one of
// them stirs from where it stands (stT: when it last did anything but stand or sleep). So one that sees another can be seen by it.
// (stirT: by what each is doing now, so that the line is the same for both whichever of them has its look first in a step)
const stirT = (o) => (!o.asleep && o.act !== A_STAY ? tick : o.stT || 0);
const lineLuck = (a, o) => hash2(Math.min(a.id, o.id), Math.max(a.id, o.id), Math.max(stirT(a), stirT(o)) + 7001);
// What an animal knows of where the others are (read after its turn to look: a.ntc holds whom it noticed, and when). One in its own square; one it sees; and one of its own kind that was
// close by at its last look and has only now moved on, since it saw it go. A square is 250 m and a step 15 minutes: without that last, two that walk one behind the other would lose each other at each step.
const noticeT = (a, o) => (a.ntc && a.ntc.has(o.id) ? a.ntc.get(o.id) >> 2 : -9);
const noticed = (a, o) => (o.x === a.x && o.y === a.y) || noticeT(a, o) === tick;
function notice(a, o) {
  if (!a.ntc) a.ntc = new Map();
  a.ntc.set(o.id, tick * 4 + Math.min(3, Math.max(Math.abs(dxw(o.x - a.x)), Math.abs(o.y - a.y))));
  if (o === a.kid || o === a.mom || o.mom === a) rememberPlace(a, o, o.x, o.y);
}
// where a mother last noticed her child, and a child its mother: that place, not the child's true one, is what she can go by
function rememberPlace(a, o, x, y) { (a.knw || (a.knw = new Map())).set(o.id, { x, y, t: tick, o }); } // (o: of whom; t: when; none: the place was found empty)
function lastKnown(a, o) {
  if (o.x === a.x && o.y === a.y) return o;
  const p = a.knw && a.knw.get(o.id);
  if (!p || p.none) return null;
  if (Math.round(p.x) === a.x && Math.round(p.y) === a.y && !a.asleep) { p.none = true; used('clearLine:notThere'); return null; } // it has come to the place and finds nobody
  return p;
}
// ---------- learned perception (people) ----------
// Recognising what something is, is learned. The world works out what is truly in sight; a person's
// perception then gets it right only as well as it has learned to recognise that kind of thing. With
// little skill, faint and distant things are missed, distances are rough guesses, and look-alikes are
// mixed up at a distance — a deer for a wolf, a person for a hunter, the sea for a lake, red berries for
// good food. Skill grows with seeing things up close, and fastest when something important happens.
// Babies' vision is blurry for months; a few things get a head start, as studies of infants show:
// faces, and snake- and spider-like shapes (here, hunters).
const CONFUSE = { 3: 5, 5: 3, 4: 5, 0: 10, 10: 0, 1: 9, 9: 1 };
const LEARNED = [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 13, 14, 15]; // trees, slopes and rocks are easy to see
function newPerception(a) {
  const p = new Float32Array(NCH).fill(1);
  if (a.found) {
    // the first people start grown, with grown-up perception (a simplification: nobody is really
    // an adult who has never seen anything)
    for (const c of LEARNED) p[c] = 0.9;
  } else {
    for (const c of LEARNED) p[c] = 0.15;
    p[4] = 0.5; // faces
    p[7] = 0.35; // the mother, known early by sight, sound and smell
    p[5] = 0.35; // a prepared alertness to predators
  }
  return p;
}
function perceive(a, x) {
  const per = a.per,
    // infant eyes and visual brain mature over the first months
    cap = clamp(0.3 + (0.7 * a.age) / (0.5 * TY), 0, 1);
  for (let s = 0; s < 8; s++) {
    const b = s * NCH;
    for (const c of LEARNED) {
      let v = x[b + c];
      if (!v) continue;
      const k = Math.min(per[c], cap);
      // close and clear: a chance to learn what it looks like
      if (v > 0.5) per[c] += 0.003 * (1 - per[c]);
      if (k > 0.95) continue;
      // faint or far, and not well known: missed
      if (v < (1 - k) * 0.5 && rnd() < 1 - k) {
        x[b + c] = 0;
        continue;
      }
      // distance is a rough guess
      v = clamp(v * (1 + gauss() * 0.5 * (1 - k)), 0, 1);
      // mistaken for a look-alike
      const o = CONFUSE[c];
      if (o !== undefined && rnd() < (1 - k) * 0.35 * (1 - v)) {
        x[b + c] = 0;
        if (v > x[b + o]) x[b + o] = v;
      } else x[b + c] = v;
    }
  }
}
// ---------- raw vision (an experiment, chosen when making a new world) ----------
// No labels at all: the eyes report only light. Rays fan across the field of view; each reports the
// colour and nearness of the first thing it meets — another creature, fire, a tree, a hill, water —
// or the ground. A lake and the sea are the same blue; a wolf is a grey shape. Whatever is within
// touching distance is still felt, smelled and heard. Everything else, the brain must learn to see.
const LOOKRGB = {
  Person: [0.9, 0.72, 0.6],
  Deer: [0.63, 0.44, 0.25],
  Rabbit: [0.6, 0.54, 0.47],
  Bison: [0.29, 0.2, 0.13],
  Wolf: [0.53, 0.55, 0.57],
  'Big cat': [0.79, 0.59, 0.23],
  Bear: [0.36, 0.23, 0.15],
  Antelope: [0.7, 0.47, 0.25],
  Hare: [0.62, 0.55, 0.45],
  Buffalo: [0.18, 0.16, 0.15],
  Hyena: [0.62, 0.54, 0.38],
  Leopard: [0.83, 0.65, 0.29],
  'Sabre-tooth': [0.69, 0.54, 0.32],
  // coat colours of the extinct cats and the giant hyena are unknown: the nearest living animal's (an assumption)
  Dinofelis: [0.7, 0.55, 0.3],
  Homotherium: [0.76, 0.62, 0.4],
  'Giant hyena': [0.58, 0.5, 0.36],
};
// --fear-fades (entry 467): how much of the inborn alarm at a front-facing face, or at something coming closer, is left for this kind of animal: 1 new, 0 familiar.
// Any such animal filled the 'hunter' sense for ever, so geladas and walking antelopes kept apes terrified up trees until they died of thirst, in a world with no
// hunters. Time in view without harm wears it down; being hurt by that kind brings it back (sim.js). Alarm at meat-eaters does not wear down: macaques that
// had never met a leopard still ran from a model of one (Coss & Ramakrishnan 2000, Behaviour 137:315-335). Weaned founders already know the harmless kinds.
function alarmAt(a, o, seen) {
  if (o.sp === 2) return 1;
  used('fearFades:weighed');
  const n = o.S.n, F = a.usedTo || (a.usedTo = {});
  if (F[n] === undefined) F[n] = a.found && a.famOld !== 0 ? 1 : 0;
  if (F[n] > 0) used('fearFades');
  const left = 1 - F[n];
  if (seen) F[n] += left / (LV(LAWS.fright.fadeHours) * 4);
  return left;
}
function retina(a, x, r, night, dk = -1) {
  // no labelled view at all: only what is within reach (food underfoot, water to drink, someone
  // beside it) is still known, by touch, taste and smell
  x.fill(0, 0, NS);
  if (a.asleep) return;
  const look = a.act === A_STAY,
    span = ((look ? 360 : a.S.fov) * Math.PI) / 180,
    base = Math.atan2(MV[a.hd][1], MV[a.hd][0]),
    h0 = Math.max(0, alt[idx(a.x, a.y)]),
    dim = SOC.daylight ? 0.25 + 0.75 * seeK(lightAt(a.x, a.y)) : night ? 0.25 : 1; // --daylight: colours fade with the real light, not a switch
  for (let k = 0; k < NRAY; k++) {
    const ang = base + (k / (NRAY - 1) - 0.5) * span * (look ? (NRAY - 1) / NRAY : 1),
      ux = Math.cos(ang),
      uy = Math.sin(ang);
    let rgb = null,
      near = 0;
    for (let t = 1; t <= r && !rgb; t += 0.7) {
      const X = Math.round(a.x + ux * t),
        Y = Math.round(a.y + uy * t);
      if (!inb(X, Y)) break;
      const i = idx(X, Y),
        cl = 1 - t / (r + 1),
        l = G[i];
      let o = null;
      if (l) for (const q of l) if (q !== a && !q.dead && q.sp !== 3 && (dk < 0 || t <= darkReach(a.S, lookSizeM(q), dk)) && (!SOC.clearLine || noticeT(a, q) === tick)) o = q; // --clear-line: the same lines as everybody's
      if (o) rgb = LOOKRGB[o.S.n] || LOOKRGB[o.S.look] || [0.5, 0.5, 0.5];
      else if (FIRE[i] > 0.03) rgb = [1, 0.55, 0.1];
      else if (tree[i] > 0.5) rgb = [0.2, 0.4, 0.2];
      else if (Math.max(0, alt[i]) > h0 + 0.3 * t) rgb = [0.5, 0.48, 0.45];
      else if (water[i] && !river[i]) rgb = iced(i) ? [0.85, 0.9, 0.95] : [0.25, 0.45, 0.75];
      else if (poison[i] && food[i] > 0.05 && a.S.col >= 3) rgb = [0.75, 0.15, 0.2];
      if (rgb) near = cl;
    }
    if (!rgb) {
      // nothing stands out: the ground, a little way off
      const i = idx(Math.round(a.x + ux * 2), clamp(Math.round(a.y + uy * 2), 0, H - 1));
      rgb = ter[i] === 1 ? [0.9, 0.85, 0.6] : food[i] > 0.2 ? [0.4, 0.6, 0.3] : [0.55, 0.5, 0.4];
    }
    const lit = rgb[0] === 1 && rgb[2] === 0.1 ? 1 : dim, // fire is bright even at night
      o = RET + 4 * k;
    x[o] = rgb[0] * lit;
    x[o + 1] = rgb[1] * lit;
    x[o + 2] = rgb[2] * lit;
    x[o + 3] = near;
  }
}
// something important teaches recognition fast: what bit you, what made you sick, what burned you
function learnSight(a, c, amount = 0.1) {
  if (a.per) a.per[c] = Math.min(1, a.per[c] + amount * (1 - a.per[c]));
}
// Grass is not food for people or hominins (their guts get almost nothing from it: sim.js), so they do not see a
// meadow as food. Until 11 Nov 2026 their eyes counted grass as half as good as fruit — a leftover from before they
// stopped eating it, which drew hungry ones out onto grassland; SOC.grassEye brings it back for comparison.
let GRASSEYE = 0;
// --orient (entry 411): the orienting reflex. A sound that was not there the step before - a scream, an alarm call, a kill, a roar, thunder,
// a stone struck - makes an awake creature lift its head and turn its eyes and ears toward it: Pavlov's "what is it?" reaction, involuntary,
// present from birth, and fading as the same sound repeats (habituation), coming back when it changes (Sokolov 1963). So in that step it
// looks all round, even with its head down eating or drinking, and its head turns toward the newest sound. What it then does - flee, stay,
// climb, call, go to look - is its own choice. Only sounds it can actually hear count (above its own hearing floor at that pitch).
function orientNow(a) {
  if (!SOC.orient || a.asleep || a.sp === 3) return false;
  const keys = new Set(), old = a.orKeys || null, j = idx(a.x, a.y);
  let best = 0, bx = 0, by = 0, any = false;
  const take = (c, L, f, key) => {
    const over = L - (SOC.ears ? hearFloor(a.sp, j, f) : ambient(j));
    if (over <= 0) return;
    keys.add(key);
    if (old && old.has(key)) return; // heard last step too: habituated
    any = true;
    if (over > best) { best = over; bx = dxw(c.x - a.x); by = c.y - a.y; }
  };
  for (const c of HEARD) {
    if (c.a === a || Math.abs(dxw(c.x - a.x)) > 48 || Math.abs(c.y - a.y) > 48) continue;
    take(c, received(c, a.x, a.y), c.f, (c.a ? c.a.id : 'n') + ':' + (c.an !== undefined ? 'a' + c.an : 'v' + c.k));
  }
  if (typeof STRIKEHEARD !== 'undefined')
    for (const c of STRIKEHEARD) {
      if (c.a === a || (c.k !== 'thunder' && (Math.abs(dxw(c.x - a.x)) > 12 || Math.abs(c.y - a.y) > 12))) continue;
      take(c, received(c, a.x, a.y), c.f, 's:' + c.k + ':' + c.x + ':' + c.y);
    }
  a.orKeys = keys;
  if (!any) return false;
  used('orient');
  if (bx || by) a.hd = (Math.round(Math.atan2(by, bx) / (Math.PI / 4)) + 8) % 8;
  if (globalThis.__OR) globalThis.__OR[a.sp] = (globalThis.__OR[a.sp] || 0) + 1; // diagnostics only
  return true;
}
// how far an eye sees, as a share of its own daylight range, in the light where it stands (entry 448: never more than 1)
function sightShare(S, X, Y, night) {
  const nvK = Math.min(1, S.nv);
  return SOC.daylight ? nvK + (1 - nvK) * seeK(lightAt(X, Y)) : night ? nvK : 1;
}
// --dark-sight (entry 456): how far off, in squares, an eye of this kind makes out a thing of this size (m) in this light. Before, a hominin in
// pitch darkness kept 40% of its daylight range (up to 700 m) and at least 1.5 squares (375 m), and a cat kept all of its own.
const sqM = () => (SOC.valley ? LV(LAWS.phys.squareM) : 3000); // metres across a square
function darkReach(S, sizeM, L) {
  const Q = LAWS.light, L0 = LV(Q.nightLux), k0 = LV(Q.starReach),
    p = Math.log(LV(Q.moonReach) / k0) / Math.log(LV(Q.fullMoonLux) / L0),
    gain = S.sp === 0 || S.family === 'Primate' ? 1 : LV(Q.nightEyeGain);
  return (sizeM * k0 * Math.pow((Math.max(L, 1e-9) * gain) / L0, p)) / sqM();
}
const lookSizeM = (o) => LV(LAWS.light.sizePerKg) * Math.cbrt(bodyKg(o) || (o.S && o.S.mass) || 20);
function sense(a, x, night) {
  GRASSEYE = SOC.grassEye ? 0.5 : 0;
  x.fill(0);
  const oriented = orientNow(a);
  const tw = 1 - a.w / 100,
    te = 1 - a.e / 100,
    // the eye does not report how much the body needs a thing (SOC.needEye off: it reports only how much is there)
    nwE = SOC.needEye ? 0.15 + te : 1,
    // --thirst-draws (entry 480): to a hunter that has drunk its fill, water in sight is not a call. It walked toward water as strongly when watered as when dry (0.37 and 0.29
    // over the mean), so hunters gathered on the banks. The pull of a thing sought grows with the need for it; the small part left is that it is still seen.
    nwW = SOC.needEye || (SOC.thirstDraws && a.sp === 2 && (used('thirstDraws'), true)) ? 0.15 + tw : 1;
  const S = a.S,
    here0 = idx(a.x, a.y),
    // in thick forest you can't see far, and at night only as far as the eyes allow
    lit = night && (a.hand === 4 || fireNear(a.x, a.y) > 0.05), // firelight lets it see at night
    // FIX 29 Dec 2026 (entry 448): night sight is a share of daylight sight and can never pass it. Big cats had 1.3 and hyenas 1.2, so in the
    // dark they saw 20-30% FARTHER than at noon (a leopard up to about 2.3 km): less light never sharpens an eye. Cats see with about a sixth of
    // the light people need (Live Science; the cat's threshold is nearly one log unit lower), but their sight in the dark is still worse than
    // their own by day. The share is capped at 1 in sightShare, the one law, so no kind can be given more again.
    dk = SOC.darkSight && a.sp !== 3 && !lit ? lightAt(a.x, a.y) : -1, // the light its eyes have (firelight keeps the old rule: BACKLOG)
    sk = sightShare(S, a.x, a.y, night), // --daylight: sight fades through twilight and comes back under a bright moon
    r = dk >= 0 ? Math.max(1.5, Math.min(a.g.v, darkReach(S, LV(LAWS.light.landmarkM), dk)) * (1 - 0.35 * cover(here0))) : Math.max(1.5, a.g.v * (lit ? Math.max(sk, 0.8) : sk) * (1 - 0.35 * cover(here0))),
    // Eyes see only in front, over each kind's real field of view: about 200° for people, most of
    // the way round for deer, bison and rabbits, whose eyes are on the sides of the head. Having just
    // stood still, a creature has looked all around. Asleep, its eyes are shut. Fish see all round.
    // --look-walking (entry 364, 24 Dec 2026; the owner: "fix the neck thing, they should look around while walking"). A creature has a neck and
    // turns it: scanning is nearly free and is done constantly while walking. The OLD rule gave an all-round view only to a creature that had
    // stood still (A_STAY), so a backward glance cost a whole action and nobody could ever check behind itself while fleeing.
    // WHAT DECIDES IT IS THE STEP LENGTH: STEP_MIN is (24 x 60) / DAY = 15 MINUTES. In a quarter of an hour of walking a primate looks in every
    // direction; with its head down eating, it does not. So the line is drawn at A_STAY: acts 0-7 are the eight directions of movement and 8 is
    // standing, both of which now see all round; everything above 8 - eating, drinking, sleeping, mating, attacking, giving, taking, dropping,
    // striking, climbing - still sees only across its own field of view.
    // THE EVIDENCE: "vigilance and feeding (both searching for and handling food) are generally mutually exclusive activities" - the trade-off the
    // literature names is with FEEDING, not with travel, which is exactly where this line is drawn. It is a SWITCH and not a silent change because
    // several vigilance studies "excluded sampling vigilance use during travel" altogether, so the measured support for travel scanning is thin.
    // NOT SETTLED BY THIS: a real animal scans sequentially, and this gives it every direction at once. At 15 minutes a step that is defensible;
    // at a shorter step it would not be, and the step length is not itself evidence about necks.
    look = a.sp === 3 || a.act === A_STAY || (SOC.lookWalking && a.act < A_STAY && (used('lookWalking'), true)) || oriented, // --orient: a new sound turns the head and it looks all round
    eyes = !a.asleep,
    h0 = Math.max(0, alt[here0]);
  for (let s = 0; s < 8; s++) {
    const t = Math.abs(s - a.hd),
      diff = Math.min(t, 8 - t) * 45;
    VIEW[s] = look || diff <= S.fov / 2 + 22.5 ? 1 : 0;
  }
  if (a === sel) a.view = [];
  a.besideOwn = a.besideFam = a.nearOwn = a.nearFam = 0; // who is beside it, and who within two squares (entry 521, below)
  const lines = SOC.clearLine && a.sp !== 3; // --clear-line: plants stand in the way of every line
  if (lines) {
    used('clearLine:weighed');
    if (!a.asleep && a.act !== A_STAY) a.stT = tick;
    if (a.ntc) for (const [id, v] of a.ntc) if (v >> 2 < tick - 1) a.ntc.delete(id); // whom it noticed before its last look is past
  }
  for (let k = 0; k < OFF.length; k++) {
    const [dx, dy, d, s] = OFF[k];
    if (d > r) break;
    const X = a.x + dx,
      Y = a.y + dy;
    if (!inb(X, Y)) continue;
    // seen: in the field of view, with nothing in the way (hills, thick trees). Near: close enough to
    // hear or smell, even behind it or in the dark.
    const seenLand = eyes && VIEW[s] && (a.sp === 3 || inSight(a, k, h0)),
      near = d <= 2;
    const seen = seenLand;
    if (!seen && !near) continue;
    const i = idx(X, Y),
      cl = 1 - d / (r + 1),
      b = s * NCH;
    if (seen && a === sel) a.view.push(i);
    if (!seen) {
    } else if (a.sp === 3) {
      if (water[i]) {
        const f = food[i] * cl * nwE;
        if (f > x[b + 1]) x[b + 1] = f;
        if (x[b] < cl) x[b] = cl;
      } else if (x[b + 2] < cl) x[b + 2] = cl;
    } else if (water[i]) {
      // frozen water is just ground to walk on: no drinking, no drowning
      if (iced(i)) {
      } else if (salt[i]) {
        // the sea looks like water but isn't drinkable; far out it is deep
        if (x[b + 10] < cl) x[b + 10] = cl;
        if (deep[i] && x[b + 2] < cl) x[b + 2] = cl;
      } else if (deep[i]) {
        if (x[b + 2] < cl) x[b + 2] = cl;
      } else {
        const q = cl * nwW;
        if (x[b] < q) x[b] = q;
      }
    } else {
      if (PUD[i] && a.sp !== 3) {
        const q = cl * nwW;
        if (x[b] < q) x[b] = q;
      }
      if ((rock[i] || pit[i]) && x[b + 2] < cl) x[b + 2] = cl;
      // ground that rises steeply ahead is hard, tiring climbing
      const up = alt[i] - alt[idx(a.x, a.y)];
      if (up > 0.3) {
        const q = cl * Math.min(1, up / 1.5);
        if (x[b + 11] < q) x[b + 11] = q;
      }
      // people also see fruit on the trees as food
      // and herbivores can browse the trees
      const fall = SOC.fallenFruit && typeof FALLEN !== 'undefined' && FALLEN ? FALLEN[i] * 1.4 : 0; // entry 313: fruit on the ground is food in plain sight
      const f =
        (a.sp === 0
          ? Math.max(GRASSEYE * food[i], fruit[i] * 1.4, COOK[i] * 1.6, fall, 0.6 * ROOT[i], SOC.mounds ? (termReach(a, i) ? 0.4 : 0) : SOC.termites ? 0.5 * TERM[i] : 0)
          : a.S.omni
          ? Math.max(food[i], fruit[i] * 1.4, COOK[i] * 1.6)
          : a.sp === 1
            ? Math.max(food[i], tree[i] * 0.3)
            : food[i]) *
        cl *
        nwE;
      if (f > x[b + 1]) x[b + 1] = f;
      // trees, and the dark mouth of a cave, are cover: somewhere to get out of the rain and the wind
      const cv = cover(i);
      if (cv > 0.1 && x[b + 12] < cl * cv) x[b + 12] = cl * cv;
      // fire: flames and smoke are hard to miss
      if (FIRE[i] > 0.03 && x[b + 15] < cl) x[b + 15] = cl;
      if (a.sp === 0) {
        // people notice loose stones and sticks, and nuts under the trees
        if (lying(i) && x[b + 13] < cl) x[b + 13] = cl;
        const q = cl * Math.min(1, nut[i] * 3);
        if (nut[i] > 0.05 && x[b + 14] < q) x[b + 14] = q;
      }
      // only eyes with three kinds of colour cone (people) tell red berries from green leaves
      // --colour-eye: the same sense, now 'something reddish, orange or yellow stands out against green': ripe fruit, reddish young leaves and the poison berries all show up on it, with nothing saying which is food
      // (telling them apart needs tasting, memory, or the food sense); mature leaves, grass, bare ground and water do not (docs/design/colour-eye-and-curiosity.md)
      if (S.col >= 3) {
        if (SOC.colourEye) {
          const r = Math.max(poison[i] && food[i] > 0.05 ? 1 : 0, fruit[i] > 0.05 ? (SOC.fruitKinds ? fruitColourAt(i, fruit[i]) : Math.min(1, fruit[i] * 1.4)) : 0, SOC.youngLeaves && YL ? Math.min(1, YL[i] * SOC.ylRed * 2) : 0);
          if (r * cl > x[b + 9]) x[b + 9] = r * cl;
        } else if (poison[i] && food[i] > 0.05 && x[b + 9] < cl) x[b + 9] = cl;
      }
    }
    const l = G[i];
    // --see-herds (entry 480): the land's herds are kept as weights and drawn as animals only beside a hominin or a hunter, and the eye saw only drawn ones. So all the land
    // looked empty but where another hunter or an ape stood, and every hunter was drawn there. Now an undrawn herd is seen as a drawn one is: same light, cover and nearness.
    if (SOC.seeHerds && seenLand && (a.sp === 0 || a.sp === 2) && SOC.preyMap) {
      const h = herdUnseen(i);
      if (h && (dk < 0 || d <= darkReach(S, lookSizeM(h), dk)) && (!lines || hash2(a.id, (X + OX) * 4099 + Y + OY, tick + 7002) < clearChance(a.x, a.y, k))) { // --clear-line: a grazing herd moves, so each look has its own line
        used('seeHerds');
        const q = cl * (1 - 0.6 * cover(i)) * (SOC.stillHidden ? LV(LAWS.rate.stillSeen) : 1) * clamp(h.S.mass / 40, 0.3, 1) * (a.sp === 2 ? nwE : 1); // grazing, so not travelling
        if (x[b + 3] < q) x[b + 3] = q;
      }
    }
    let open = -1; // the chance of a clear line to this square, worked out once, when somebody stands in it
    if (l)
      for (const o of l) {
        if (o === a || o.dead) continue;
        // --laws senses (entry 301): an unseen creature in another square (250 m or more away) is not noticed: stalking predators are found
        // by sight and at short range (a baboon troop first saw a leopard about 20 m off; leopards hunt primates at night: Isbell et al. 2018);
        // one in one's own square is still felt (the bolt pull, sim.js). One's own kind is still noticed unseen, by its calls (chimpanzee
        // calls carry over 1 km), at a fraction of the strength. Before, anything within 2 squares was sensed in full, hidden or in the dark.
        // --dark-sight: a creature is small beside a tree, so it is lost in the dark sooner than the land is
        let seen = seenLand && (dk < 0 || (used('darkSight:weighed'), d <= darkReach(S, lookSizeM(o), dk)));
        if (seenLand && !seen) used('darkSight');
        if (lines && o.sp !== 3) {
          // one of its own kind that stood within a square at its last look and has only now walked on: it saw which way it went
          const was = o.k === a.k && o.sp === a.sp && eyes && a.ntc ? a.ntc.get(o.id) : undefined,
            kept = was !== undefined && was >> 2 === tick - 1 && (was & 3) <= 1 && Math.max(Math.abs(dx), Math.abs(dy)) <= 2;
          if (seen && !kept) {
            if (open < 0) open = clearChance(a.x, a.y, k);
            if (lineLuck(a, o) >= open) { seen = false; used('clearLine'); }
          } else if (kept) { seen = true; used('clearLine:sawItGo'); }
          if (!seen) continue; // neither seen nor just parted: where it is now is not known. Its calls are heard by the laws of sound (talk.js)
          notice(a, o);
        }
        if (!seen && LW('senses') && d >= 1 && !(o.k === a.k && o.sp === a.sp)) continue;
        if ((near || lines) && o.k === a.k && o.sp === a.sp && !o.gone) { // entry 521; with --clear-line whoever gets here was noticed, at any distance
          if (o.age >= o.S.mat * (o.S.wn || 0)) a.nearOwn = 1;
          if ((o === a.kid || o === a.mom || o.mom === a) && a.nearFam < cl) a.nearFam = cl;
        }
        // anyone among thick trees is harder to spot
        // --still-hidden (entry 411): a creature that is not travelling (not walking, attacking or climbing) is harder to see than one on the
        // move - for every eye and every creature: a leopard lying in ambush and an ape that freezes alike. Motion gives prey away to predators,
        // and prey freeze to avoid notice (Bedore et al. 2015; Web Ecology 2024). How much harder is LAWS.rate.stillSeen, an assumption.
        const still = SOC.stillHidden && o.act >= A_STAY && o.act !== A_ATK && o.act !== A_CLIMB;
        if (still) used('stillHidden');
        const hid = (1 - 0.6 * cover(i)) * (!seen && LW('senses') ? LV(LAWS.rate.unseenSense) : 1) * (still ? LV(LAWS.rate.stillSeen) : 1);
        if (LW('perceive')) {
          // --laws perception (entry 296): another creature is seen by what the eye takes in, not by its kind: one's own kind (bodies and
          // faces of one's own species are recognised: input 4); an animal in the water (8); otherwise by its eyes and its movement - front-
          // facing eyes (hunters judge distance with them) or coming closer (the looming signal, reacted to without learning) fill input 5;
          // a large animal with eyes on the sides fills input 3. Whether it is dangerous or good to eat is left to learning.
          // SPo: the body laws of the creature BEING SEEN. It read LAWS.species[o.sp] - the CLASS - so every kind in a class looked alike to the
          // eye, and the per-kind tree LAWS.kinds was ignored even for the kinds that were in it. That is the line that gave three primates
          // grazers' eyes in the sense channels: a monkey filled input 3, "a large animal with eyes on the sides", exactly as an antelope does.
          // Now the kind's own entry is preferred where there is one, and the class remains the fallback.
          const own = o.k === a.k && o.sp === a.sp, SPo = (o.S && o.S.n && LAWS.kinds && LAWS.kinds[o.S.n]) || LAWS.species[o.sp] || LAWS.species[0];
          if (own) { const q = cl * hid; if (x[b + 4] < q) x[b + 4] = q; }
          else if (water[i] || o.sp === 3) { const q = cl * (a.sp === 0 ? nwE : 1) * hid; if (x[b + 8] < q) x[b + 8] = q; }
          else {
            const dNow = Math.hypot(dxw(o.x - a.x), o.y - a.y), dPrev = o._px !== undefined ? Math.hypot(dxw(o._px - a.x), o._py - a.y) : dNow,
              closer = dPrev - dNow > 0.2 ? 1 : 0, fwd = LV(SPo.eyesForward), big = clamp(((o.S && o.S.mass) || bodyKg(o) || 20) / 40, 0.3, 1);
            const q5 = cl * hid * Math.max(fwd * big, closer) * (SOC.fearFades && a.sp === 0 ? alarmAt(a, o, seen) : 1), q3 = cl * hid * (1 - fwd) * big * (a.sp === 2 ? nwE : 1);
            if (q5 > 0 && x[b + 5] < q5) x[b + 5] = q5;
            if (q3 > 0 && x[b + 3] < q3) x[b + 3] = q3;
          }
        } else {
        const c = o.sp === 3 ? 8 : o.sp === 1 ? 3 : o.sp === 0 ? 4 : 5,
          q = ((a.sp === 2 && c !== 5) || (a.sp === 0 && c === 8) ? cl * nwE : cl) * hid;
        if (x[b + c] < q) x[b + c] = q;
        }
        if (o.k === a.k && o.sex !== a.sex && o.rd && a.rd && x[b + 6] < cl) x[b + 6] = cl;
        if ((o === a.kid || o === a.mom || o.mom === a) && x[b + 7] < cl) x[b + 7] = cl;
        if (o.hand === 4 && x[b + 15] < cl * 0.6) x[b + 15] = cl * 0.6; // someone carrying fire
      }
  }
  // BUG FIXED 1 Jan 2027 (entry 521): WHO IS BESIDE IT. The eye's list of squares starts at the next one, so since the first version one of its own kind in
  // an animal's own 250 m was not company at all: two apes side by side each grew lonelier, a mother felt the nearness of her child only from 250 m off, and a
  // sleepy one was drawn away from those beside it. Its own kind within two squares was already noticed unseen and asleep (by sound and smell, above), so the
  // same holds here. Kept apart from the eight directions, since there is nowhere to go: it is there. An infant is family, not company: the field
  // counts a party without infants (juveniles, subadults and adults: Crunchant et al. 2021).
  // Those born here see with raw eyes (retina, below, empties the eight directions), and the wish for company starts only from company noticed: so a child born here
  // could never come to want anyone. What is noticed within two squares by sound and smell is kept for the feeling (a.nearOwn, a.nearFam); no label reaches its brain.
  if (G[here0])
    for (const o of G[here0]) {
      if (o === a || o.dead || o.gone || o.k !== a.k || o.sp !== a.sp) continue;
      if (lines) notice(a, o);
      if (o === a.kid || o === a.mom || o.mom === a) a.besideFam = 1;
      if (o.age >= o.S.mat * (o.S.wn || 0)) a.besideOwn = 1;
    }
  // --own-square (entry 479): what shares its own square. The eye's list of squares starts at the next one, so a hunter in an ape's own 250 m was seen by nobody's eyes,
  // while one farther off was. Awake, it now sees it by the same rules (cover, lying still, the light, harmless kinds it knows); the place inside the square is not
  // kept, so it is taken to be on the side it came in from or, if it did not come in just now, on a side fixed for the pair.
  if (SOC.ownSquare && a.sp === 0 && !a.asleep && G[here0]) {
    used('ownSquare:weighed');
    let hereClear = -1;
    for (const o of G[here0]) {
      if (o === a || o.dead || (o.k === a.k && o.sp === a.sp) || o.sp === 3) continue;
      if (dk >= 0 && 0.5 > darkReach(S, lookSizeM(o), dk)) continue; // too dark to make it out at half the square's width
      if (lines) { if (hereClear < 0) hereClear = clearHere(here0); if (lineLuck(a, o) >= hereClear) { used('clearLine'); continue; } notice(a, o); } // --clear-line: behind the bushes of its own square
      const ex = o._px !== undefined ? Math.sign(dxw(o._px - a.x)) : 0, ey = o._py !== undefined ? Math.sign(o._py - a.y) : 0,
        s = ex || ey ? (Math.round(Math.atan2(ey, ex) / (Math.PI / 4)) + 8) % 8 : (a.id * 5 + o.id * 3) % 8;
      if (!VIEW[s]) continue; // behind it while its head is down
      const SPo = (o.S && o.S.n && LAWS.kinds && LAWS.kinds[o.S.n]) || LAWS.species[o.sp] || LAWS.species[0],
        still = SOC.stillHidden && o.act >= A_STAY && o.act !== A_ATK && o.act !== A_CLIMB,
        hid = (1 - 0.6 * cover(here0)) * (still ? LV(LAWS.rate.stillSeen) : 1), big = clamp(((o.S && o.S.mass) || bodyKg(o) || 20) / 40, 0.3, 1),
        q = hid * Math.max(LV(SPo.eyesForward) * big, ex || ey ? 1 : 0) * (SOC.fearFades ? alarmAt(a, o, true) : 1), b = s * NCH;
      if (q > x[b + 5]) { x[b + 5] = q; used('ownSquare'); }
    }
  }
  if (a.sp === 0 && (RETINA || a.raw)) retina(a, x, r, night, dk); // entry 312: a.raw - born in this world, so no labelled view
  else if (a.sp === 0 && a.per) perceive(a, x);
  if (a.rd) {
    const hr = r * 6;
    for (const o of ag) {
      if (o === a || o.dead || o.k !== a.k || o.sex === a.sex || !o.rd) continue;
      const dx = dxw(o.x - a.x),
        dy = o.y - a.y,
        d = Math.hypot(dx, dy);
      if (d > hr || d === 0) continue;
      const sct = (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8,
        cl = 1 - d / (hr + 1);
      if (x[sct * NCH + 6] < cl) x[sct * NCH + 6] = cl;
    }
  }
  let wm = a.sp === 3 ? null : null;
  for (let s = 0; s < 8 && a.sp !== 3; s++)
    if (x[s * NCH] > 0) {
      wm = 1;
      break;
    }
  if (wm) {
    a.mwT = tick;
    let bd = 1e9;
    for (const [dx, dy, d] of OFF) {
      if (d > r) break;
      const X = a.x + dx,
        Y = a.y + dy;
      if (inb(X, Y) && drinkable(idx(X, Y)) && !deep[idx(X, Y)] && d < bd) {
        bd = d;
        a.mw = { x: wx(X), y: Y };
        a._mwSeen = tick;
      }
    }
  }
  // --water-hear R (entry 261, off = 0): running water is heard. A river within R squares is noticed even unseen (at night, behind
  // trees); R is an assumption (sound falls off like a line source, about 3 dB for each doubling of distance; a quiet lowland river
  // carries less far than rapids).
  if (!wm && SOC.waterHear > 0 && a.sp === 0)
    for (const [dx, dy, d] of OFF) {
      if (d > SOC.waterHear) break;
      const X = a.x + dx, Y = a.y + dy;
      if (inb(X, Y) && river[idx(X, Y)] && !deep[idx(X, Y)]) { a.mw = { x: wx(X), y: Y }; a.mwT = tick; a._mwSeen = tick; break; }
    }
  // --water-places N (entry 261, off = 0): a person keeps up to N water places (seen, heard or drunk at), each for SOC.waterMemDays
  // days (chimpanzees recall where fruit trees are for up to 3 years: Janmaat, Ban & Boesch 2013), and is drawn toward the nearest.
  // A remembered place found dry is forgotten (it is learned again when seen with water).
  if (SOC.waterPlaces > 0 && a.sp === 0) waterPlaces(a);
  const MEM = (SOC.waterMemDays > 0 && a.sp === 0 ? SOC.waterMemDays : S.mem) * DAY;
  if (a.mw && tick - a.mwT > MEM) a.mw = null;
  if (a.mf && tick - a.mfT > MEM && !(SOC.traces && a.sp === 0)) a.mf = null;
  if (a.mw) {
    const dx = dxw(a.mw.x - a.x),
      dy = a.mw.y - a.y,
      d = Math.hypot(dx, dy) || 1;
    x[IB + 12] = (dx / d) * tw;
    x[IB + 13] = (dy / d) * tw;
  }
  if (a.mf) {
    const dx = dxw(a.mf.x - a.x),
      dy = a.mf.y - a.y,
      d = Math.hypot(dx, dy) || 1;
    if (d < 1.5 && !(SOC.traces && a.sp === 0) && (a.sp === 2 && SOC.meatMemory && !a.S.omni ? !meatAt(a.mf.x, a.mf.y, 2) : food[idx(a.mf.x, a.mf.y)] < 0.15)) a.mf = null; // a hunter's place: until the meat is gone (A38)
    else {
      x[IB + 14] = (dx / d) * te;
      x[IB + 15] = (dy / d) * te;
    }
  }
  const here = idx(a.x, a.y);
  x[HB] =
    ((a.sp < 2 || a.S.omni) && !water[here]) || (a.sp === 3 && water[here])
      ? a.sp === 0
        ? Math.max(GRASSEYE * food[here], fruit[here], COOK[here], 0.6 * ROOT[here], (meatAt(a.x, a.y, 0) || { meat: 0 }).meat)
        : a.S.omni
        ? Math.max(food[here], fruit[here], COOK[here], (meatAt(a.x, a.y) || { meat: 0 }).meat)
        : a.sp === 1
          ? Math.max(food[here], tree[here] > 0.3 ? 0.2 : 0)
          : food[here]
      : a.sp === 2
        ? Math.min(1, (meatAt(a.x, a.y, 2) || { meat: 0 }).meat)
        : 0;
  let wa = 0,
    pa = 0,
    ma = 0;
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const X = a.x + dx,
        Y = a.y + dy;
      if (!inb(X, Y)) continue;
      const i = idx(X, Y);
      if (drinkable(i)) wa = 1;
      const l = G[i];
      if (l)
        for (const o of l) {
          if (edible(a, o) && !(SOC.smallPreySense && a.sp === 0 && SOC.noBigAtk && o.sp === 1 && o.S.mass && preyKg(o) > SOC.maxPreyKg)) pa = 1; // --small-prey-sense (entry 249): prey a hominin will not attack (too big) is not felt as prey beside
          if (o !== a && o.sp === a.sp && o.sex !== a.sex && o.rd && a.rd) ma = 1;
        }
    }
  x[HB + 1] = a.sp === 3 ? 0 : wa;
  x[HB + 2] = SOC.smallGame && a.sp === 0 && a.smet >= 0 ? 1 : pa; // --small-game: a small animal at its feet is prey beside it
  x[HB + 3] = ma;
  // what a person finds underfoot, by sight and smell: the leaves of a plant with roots below, and a body
  x[FOODIN] = a.sp === 0 && !water[here] ? Math.min(1, Math.max(ROOT[here] * 2, SOC.fallenFruit && typeof FALLEN !== 'undefined' && FALLEN ? FALLEN[here] * 2 : 0)) : 0; // entry 313: fallen fruit is found underfoot too
  {
    const m = a.sp === 0 || a.sp === 2 ? meatAt(a.x, a.y, a.sp === 0 ? 0 : 2) : null;
    x[FOODIN + 1] = m ? Math.min(1, m.meat) * (rotten(m) ? 0.5 : 1) : 0;
  }
  x[IB + 16] = a.sp < 2 && SOC.colourEye && a.sp === 0 && a.S.col >= 3 ? Math.max(poison[here] && food[here] > 0.05 ? 1 : 0, fruit[here] > 0.05 ? Math.min(1, fruit[here] * 1.4) : 0, SOC.youngLeaves && YL ? Math.min(1, YL[here] * SOC.ylRed * 2) : 0) : a.sp < 2 && poison[here] && food[here] > 0.05 ? 1 : 0;
  let hk = 0;
  if (a.sp === 0 && a.e > 40)
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const X = a.x + dx,
          Y = a.y + dy;
        if (!inb(X, Y)) continue;
        const l = G[idx(X, Y)];
        if (l) for (const o of l) if (kinYoung(a, o)) hk = Math.max(hk, 1 - o.e / 100);
      }
  x[IB + 17] = hk;
  x[IB] = feltHunger(a); // a hunter's full stomach is felt (A30); otherwise 1 - energy
  x[IB + 1] = 1 - a.w / 100;
  x[IB + 2] = a.sl;
  x[IB + 3] = Math.min(1, a.painA + a.painW);
  x[IB + 4] = 1 - a.hp / 100;
  x[IB + 5] = SOC.daylight ? (used('daylight'), darkness(lightAt(a.x, a.y))) : night ? 1 : 0; // --daylight: how dark it feels, graded, in place of a night switch
  x[IB + 6] = a.age < S.mat ? 1 : 0;
  x[IB + 7] = a.rd ? 1 : 0;
  x[IB + 8] = Math.min(1, a.g.c * (1 + a.bored)); // boredom sharpens curiosity
  x[IB + 9] = Math.max(a.lo, a.grief, a.miss || 0);
  x[IB + 10] = deep[here];
  x[IB + 11] = 1;
  x[IB + 18] = a.cold;
  x[IB + 25] = a.heat;
  x[IB + 26] = a.rage;
  // --child-trees (entry 434): touch and balance tell a body it is up off the ground, and whether what holds it is the solid crotch or a
  // single limb that gives and sways under it. A raw feeling, not a label: what it means, the body learns (a fall, a night that passed).
  if (SOC.dangerPlaces && a.sp === 0) x[DANGERIN] = dangerAt(a, a.x, a.y); // --danger-places: it was frightened here before
  if (SOC.expect) x[PUZZLEIN] = a.puz || 0; // --expect: a raw feeling that this is not going as it should; what to make of it is its own
  if (SOC.childTrees && a.sp === 0 && a.up) { x[TREEIN] = 1; if (a.inTree && !heldWhenSlack(a)) x[TREEIN + 1] = 1; }
  x[FIREIN] = Math.min(1, fireNear(a.x, a.y) * 2 + (a.hand === 4 ? 0.3 : 0));
  // short-term memory: what its brain was doing a moment ago
  for (let j = 0; j < NM; j++) x[IB + 27 + j] = a.hm[j];
  if (a.sp !== 3) hear(a, x);
  if (SOC.strikeSound || SOC.noises) hearStrike(a); // --strike-sound (entry 265): turn toward a stone strike
  if (a.sp === 0) seeOthers(a, x);
  if (a.sp === 0) {
    x[IB + 19] = a.hand === 1 || a.hand === 5 ? 1 : 0; // a stone (or a shiny one)
    x[IB + 20] = a.hand === 2 || a.hand === 4 ? 1 : 0; // a stick (perhaps burning)
    x[IB + 21] = a.hand === 3 ? 1 : 0;
    if (SOC.materials) { const m = MAT[a.hand] || MAT[0]; x[IB + 19] = m.hard; x[IB + 20] = m.len; x[IB + 21] = m.sharp; } // --materials: felt by what it is like
    x[IB + 22] = stone[here] + flake[here] + pyrite[here] > 0 ? 1 : 0;
    x[IB + 23] = stick[here] > 0 ? 1 : 0;
    x[IB + 24] = nut[here] > 0.05 ? 1 : 0;
  }
}

// Seeing other people's hands and eyes: someone close (in the same square or the next) who is pointing
// — how clearly and which way — and which way the nearest person is looking. Following another's gaze
// is old (apes do it); what the pointing is about, nothing tells them.
function seeOthers(a, x) {
  a.seenPt = null;
  let best = null,
    gaze = null,
    bd = 9;
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const l = G[idx(wx(a.x + dx), clamp(a.y + dy, 0, H - 1))];
      if (!l) continue;
      for (const o of l) {
        if (o === a || o.sp !== 0 || o.dead || o.asleep) continue;
        const d = dx * dx + dy * dy;
        if (o.ptT !== undefined && tick - o.ptT <= 1 && o.pt >= 0 && (!best || d < best.d)) best = { o, d };
        if (d < bd) (bd = d), (gaze = o);
      }
    }
  if (best) {
    const [mx, my] = MV[best.o.pt],
      L = Math.hypot(mx, my);
    x[SEEPT] = best.d ? 0.6 : 1;
    x[SEEPT + 1] = mx / L;
    x[SEEPT + 2] = my / L;
    a.seenPt = { who: best.o, dir: best.o.pt, t: tick };
  }
  if (gaze) {
    const [mx, my] = MV[gaze.hd || 0],
      L = Math.hypot(mx, my);
    x[SEEPT + 3] = mx / L;
    x[SEEPT + 4] = my / L;
  }
}

// --water-places (entry 261): the list of remembered water places, and which one the person is drawn to
function waterPlaces(a) {
  const L = a.wp || (a.wp = []), keep = (SOC.waterMemDays > 0 ? SOC.waterMemDays : a.S.mem) * DAY, ST = SOC.waterStrength;
  if (a.mw && a._mwSeen === tick) addWaterPlace(a, a.mw.x, a.mw.y, 0);
  // --water-strength TAU (entry 269, off = 0): each place's strength fades by e every TAU days; below 0.03 it is forgotten. This replaces
  // the fixed keeping time (--water-mem-days). Drinking there when thirsty strengthens it (addWaterPlace). Numbers in docs/ASSUMPTIONS.md.
  const fade = ST > 0 && (tick + a.id) % DAY === 0 ? Math.exp(-1 / ST) : 1;
  for (let k = L.length - 1; k >= 0; k--) {
    const p = L[k];
    if (ST > 0) { p.s = (p.s ?? 0.1) * fade; if (p.s < 0.03) { L.splice(k, 1); continue; } }
    else if (tick - p.t > keep) { L.splice(k, 1); continue; }
    if (Math.abs(dxw(p.x - a.x)) <= 1 && Math.abs(p.y - a.y) <= 1) {
      let wet = false;
      for (let yy = -1; yy <= 1 && !wet; yy++) for (let xx = -1; xx <= 1; xx++) { const Y = p.y + yy; if (inb(p.x + xx, Y) && drinkable(idx(p.x + xx, Y))) { wet = true; break; } }
      if (!wet) { if (SOC.waterLasting) p.dry = tick; else L.splice(k, 1); }
    }
  }
  // --water-trust T (entry 267, off = 0): a place last seen wet long ago is trusted less: it is chosen by distance x (1 + days since seen
  // wet / T). Animals keep track of when resources were last good and rely on recently confirmed ones (chimpanzees monitor fruit trees:
  // Janmaat et al. 2013); T is an assumption. Nothing marks a place as lasting: the river and springs are simply seen wet again and again.
  // --water-lasting (entry 268, off): a place found dry is kept, marked dry, not forgotten; and a place is expected to still hold water
  // only if it has been seen wet for at least as long as it has been since it was last seen (wet span >= days since). The river, seen
  // wet month after month, passes; a pan seen wet for a week after rain, last seen a month ago, does not. Learned from what the person
  // saw, nothing gifted. Real animals turn to lasting water as the dry season goes on: baboon routes centre on permanent waterholes
  // (Altmann & Altmann 1970); Hadza camps move to permanent water (Marlowe 2010); old elephant matriarchs lead to distant lasting water
  // in drought (Foley et al. 2008). The span rule itself is an assumption.
  if (SOC.waterLasting) {
    let best = null, bd = 1e9, alt = null, ad = 1e9;
    for (const p of L) {
      if (p.dry) continue;
      const d = Math.hypot(dxw(p.x - a.x), p.y - a.y);
      if (p.t - p.f >= tick - p.t) { if (d < bd) { bd = d; best = p; } } else if (d < ad) { ad = d; alt = p; }
    }
    best = best || alt;
    if (best) { a.mw = { x: best.x, y: best.y }; a.mwT = best.t; }
    else if (a.mw && a.mwT !== tick) a.mw = null;
    return;
  }
  let best = null, bd = 1e9;
  for (const p of L) { const d = Math.hypot(dxw(p.x - a.x), p.y - a.y) * (SOC.waterTrust > 0 ? 1 + (tick - p.t) / (SOC.waterTrust * DAY) : 1); if (d < bd) { bd = d; best = p; } }
  if (best) { a.mw = { x: best.x, y: best.y }; a.mwT = best.t; }
  else if (a.mw && a.mwT !== tick) a.mw = null;
}
// add (--water-strength only): the strength a drink adds, the thirst felt before drinking (0-1): what mattered is kept (McGaugh 2004).
// Seeing a place wet only lifts it to a floor of 0.1.
function addWaterPlace(a, x, y, add) {
  const L = a.wp || (a.wp = []), ST = SOC.waterStrength > 0,
    near = L.find((p) => Math.abs(dxw(p.x - x)) <= 2 && Math.abs(p.y - y) <= 2);
  if (near) {
    if (near.dry) { near.dry = 0; near.f = tick; } // seen wet again after drying: its wet span starts anew
    near.t = tick;
    if (ST) near.s = Math.max(0.1, Math.min(1, (near.s ?? 0.1) + (add || 0)));
  } else {
    L.push(ST ? { x, y, t: tick, f: tick, s: Math.max(0.1, Math.min(1, add || 0)) } : { x, y, t: tick, f: tick });
    if (L.length > SOC.waterPlaces) L.splice(L.reduce((o, p, k) => (ST ? p.s < L[o].s : p.t < L[o].t) ? k : o, 0), 1); // full: the weakest (strength) or the oldest goes
  }
}
