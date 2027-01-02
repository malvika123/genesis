// Genesis — Voices: the sounds people can make, hearing them, and working out what the sounds have
// come to mean.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// Nothing here gives a sound a meaning. Two sounds are inborn in every human: a baby's cry and a scream
// of pain. Everything else people say is made with their own mouths (voice.js) and means nothing at
// first. If a meaning appears — say one word comes to be used when a predator is near, and those who
// hear it learn to run — it emerged from their own learning and copying. The statistics below only
// watch when each word is actually used and how hearers respond, so that the page can say honestly
// what (if anything) a word has come to mean: the translator.

const SAYN = ['waa', 'aah']; // the two inborn calls; words are spelled from how they were said
let CALLS = [], // the calls made this step: { x, y, k, a }
  HEARD = [], // the calls made last step, which are being heard now
  SNDSTAT = [], // for the cry and the scream: the situations they were used in, and how hearers responded
  WSTAT = new Map(), // the same for every word ever said, by its spelling
  BASE = null, // the same situations, sampled from people at any moment, to compare against
  GENSTAT = []; // per generation of people: inherited brain size, learning and copying, lessons learned
// ---------- sound, by the physics of air ----------
// Every call has a loudness where it is made (dB at 1 m) and a pitch. On its way it fades:
//   · spreading out in all directions: 6 dB weaker each time the distance doubles;
//   · absorbed by the air, far more for high pitches than low ones, and more in dry air (at 20 °C, a
//     low 125 Hz roar loses about 0.5–0.8 dB per km, a 1 kHz voice 5–14 dB per km);
//   · muffled by leaves where the path runs through forest (a few dB per 100 m, at most ~200 m of it);
//   · carried by the wind: farther downwind, much less upwind (refraction);
//   · carried farther on still nights, when cool air near the ground bends sound back down, and less
//     far across hot ground by day, when it bends up and away.
// It is heard if it is still louder than the background (quiet wild country ~25 dB; rain much louder),
// helped by the hearer's own ears. Sound travels at about 343 m/s (331 + 0.6 × °C), so even 10 km takes
// under half a minute — far less than one 15-minute step: it is heard in the same step.
// Simplified: a square is 3 km across (valley: 250 m with --sound-square), so two creatures in the same square are taken to be ~0.5 km
// apart; footsteps and rustling are far too quiet to cross that.
const SND = {
  // people: a baby's cry, a scream, and speech at a calling voice
  voice: [
    { L: 95, f: 500 },
    { L: 105, f: 1000 },
    { L: 100, f: 1000 },
  ],
  // animals: wolf howl (heard 6–10 km), lion's roar (up to ~8 km), deer's alarm snort (a few hundred m)
  animal: [
    { L: 112, f: 300, n: 'howl' },
    { L: 106, f: 125, n: 'roar' },
    { L: 85, f: 1500, n: 'alarm snort' },
    // --alarm-call (entry 421): a seized animal's distress call, a sound of its own - prey alarm calls and distress calls differ, and
    // predators answer distress calls (prey-distress playbacks draw lions and spotted hyenas in call-in surveys: Ogutu & Dublin 1998; those
    // sources do not cover leopards), while a detected
    // leopard leaves (Zuberbuhler et al. 1999). Loudness and pitch: the alarm snort's, as before the split (an assumption).
    { L: 85, f: 1500, n: 'distress call' },
  ],
};
// absorption in air, dB per km, by pitch, between dry (10%) and moist (50%) air at 20 °C
function absorb(f, rh) {
  const F = [62.5, 125, 250, 500, 1000, 2000, 4000],
    D = [0.37, 0.775, 1.58, 4.25, 14.1, 45.3, 109],
    M = [0.123, 0.445, 1.32, 2.73, 4.66, 9.86, 29.4];
  let k = 0;
  while (k < F.length - 2 && f > F[k + 1]) k++;
  const u = clamp(Math.log(f / F[k]) / Math.log(F[k + 1] / F[k]), 0, 1),
    dry = D[k] + (D[k + 1] - D[k]) * u,
    moist = M[k] + (M[k + 1] - M[k]) * u,
    w = clamp((rh - 0.1) / 0.4, 0, 1);
  return dry + (moist - dry) * w;
}
const HEARBETTER = [0, 4, 5, 0]; // how much fainter a sound each role's ears can pick out than people's
// --ears (entry 270, off): each kind of animal hears by its own measured hearing curve (audiogram) instead of one level for all. A tone is
// heard when it is louder than both the animal's threshold at that pitch and the background noise. The curve is drawn through three
// measured points: the lowest and highest pitch heard at 60 dB, and the best pitch with its threshold; between them threshold rises with
// the square of the octave distance from the best pitch. Hominins: human hearing, 31 Hz-17.6 kHz at 60 dB, best about -10 dB at 4 kHz
// (Heffner 2004, Anat Rec 281A); chimpanzee and human thresholds are close and speech-ready hearing is thought older than the split
// (2023, Sci Rep, PMC10676368). Grazers: cattle 23 Hz-35 kHz at 60 dB (Heffner & Heffner 1983); best level 0 dB at 8 kHz an assumption.
// Hunters: domestic cat low limit 48 Hz (Heffner & Heffner 1985); tigers hear like other cats but with a lower top (Bergevin et al. 2012),
// so 40 kHz; best -5 dB at 4 kHz an assumption. No lion, leopard or hyena audiogram exists. Fish do not hear in air.
const EARS = [
  { lo: 31, hi: 17600, fb: 4000, tb: -10 },
  { lo: 23, hi: 35000, fb: 8000, tb: 0 },
  { lo: 48, hi: 40000, fb: 4000, tb: -5 },
  null,
];
function hearThr(sp, f) {
  const H = LW('sound') && LAWS.species[sp] ? LAWS.species[sp].hearing : undefined, // --laws (entry 291): from the species tree (laws.js)
    E = LW('sound') ? (H ? { lo: H.lo.v, hi: H.hi.v, fb: H.fb.v, tb: H.tb.v } : null) : EARS[sp];
  if (!E) return 999;
  const u = Math.log(f / E.fb) / Math.log((f < E.fb ? E.lo : E.hi) / E.fb);
  return E.tb + (60 - E.tb) * u * u;
}
const hearFloor = (sp, j, f) => Math.max(ambient(j), hearThr(sp, f));
// km across one square: the globe's 3 km; the valley's 250 m with --sound-square (entry 238, off: the valley used 3 km, so a call one square (250 m)
// away was worked out as 3 km away and voices were heard only from the same or the next square, not the 1-2 km the physics gives)
const sqKm = () => (SOC.soundSq && SOC.valley ? 0.25 : 3);
// how loud (dB) a call made at (x, y) is when it reaches a listener at (lx, ly)
function received(c, lx, ly) {
  const K = sqKm(),
    dx = dxw(lx - c.x) * K,
    dy = (ly - c.y) * K, // km
    d = Math.max(K / 6, Math.hypot(dx, dy)), // same square: about a sixth of a square apart (0.5 km on the globe)
    i = idx(c.x, c.y),
    j = idx(lx, ly),
    T = cellTemp(i, isNightAt(c.x)),
    rh = typeof HUM !== 'undefined' && HUM ? clamp(HUM[i] / capacity(cellT(i)), 0.05, 1) : 0.5;
  let L = c.L - 20 * Math.log10(d * 1000) - absorb(c.f, rh) * d;
  // leaves in the way
  const leaf = (cover(i) + cover(j)) / 2;
  L -= leaf * Math.min(200, d * 1000) * (c.f < 400 ? 0.03 : 0.05);
  // wind: along the wind it carries, against it it fades
  if (d > 1) {
    const [wu, wv] = windAt(c.y),
      ws = Math.hypot(wu, wv) || 1,
      along = (dx * wu + dy * wv) / (d * ws); // +1 downwind, -1 upwind
    L += along > 0 ? 4 * along : 10 * along;
    // still nights carry sound; hot days bend it up and away
    if (isNightAt(c.x)) L += 5;
    else if (T > 25) L -= 5;
  }
  return L;
}
// background noise where the listener is: quiet wild country, louder in rain
const ambient = (j) => (LW('sound') ? LV(LAWS.rate.ambientQuietDb) : 25) + (RAIN[j] > 0.002 ? (LW('sound') ? LV(LAWS.rate.ambientRainAddDb) : 15) : 0); // --laws: from the laws
// --footsteps (entry 453): what a footstep sounds like comes from what lies underfoot, and whether it is heard from the sound physics above.
// The level at 1 m: bare soil (an ASSUMPTION, LAWS.rate.stepSoilDb), louder on grass and much louder on fallen leaves (Goerlitz et al. 2008),
// mixed by the share of the ground each covers (energies add); quieter when the ground is moist, by the dead-leaf moisture of the fire law
// (Simard 1968) or rain or standing water. Litter covers the ground fully once there is one layer of leaves: 1 / the leaf's area per kg.
function stepDbAt(i) {
  const R = LAWS.rate, base = LV(R.stepSoilDb),
    lit = SOC.leafLitter && typeof LITTER !== 'undefined' && LITTER ? LITTER[i] : 0,
    c = clamp(lit * LV(LAWS.subst.leaf.areaPerKg), 0, 1), // share of the ground under leaves
    g = clamp(food[i], 0, 1) * (1 - c), // share under grass, where no leaves lie
    T = cellT(i), rh = clamp(HUM[i] / capacity(T), 0, 1),
    wet = RAIN[i] > 0.002 || water[i] ? 1 : clamp((emcDead(rh, T) - LV(R.stepDryEmc)) / (LV(R.stepWetEmc) - LV(R.stepDryEmc)), 0, 1),
    e = c * 10 ** ((base + LV(R.stepLeafAddDb)) / 10) + g * 10 ** ((base + LV(R.stepGrassAddDb)) / 10) + (1 - c - g) * 10 ** (base / 10);
  return 10 * Math.log10(e) - LV(R.stepWetDropDb) * wet;
}
// how far above o's hearing floor a stalker's creep is, heard at its closest approach (LAWS.rate.stalkCloseM): spreading, air and leaves
// in the way as in received(), against the background noise and o's own hearing at that pitch, as for any sound
function stepOver(o) {
  const i = idx(o.x, o.y), d = LV(LAWS.rate.stalkCloseM), f = LV(LAWS.rate.stepPitchHz),
    rh = typeof HUM !== 'undefined' && HUM ? clamp(HUM[i] / capacity(cellT(i)), 0.05, 1) : 0.5,
    L = stepDbAt(i) - 20 * Math.log10(d) - (absorb(f, rh) * d) / 1000 - cover(i) * d * (f < 400 ? 0.03 : 0.05);
  return L - (SOC.ears ? hearFloor(o.sp, i, f) : ambient(i));
}
const CTX = ['pred', 'food', 'kin', 'alone', 'hungry', 'hurt'];
function initTalk() {
  CALLS = [];
  HEARD = [];
  const blank = () => ({ n: 0, pred: 0, food: 0, kin: 0, alone: 0, hungry: 0, hurt: 0 });
  SNDSTAT = SAYN.map(() => Object.assign(blank(), { hear: 0, come: 0, flee: 0, answer: 0 }));
  WSTAT = new Map();
  BASE = blank();
  GENSTAT = [];
}
// At the start of each step, last step's calls are the ones heard now.
function passCalls() {
  HEARD = CALLS;
  CALLS = [];
}
// Hearing: the loudest of each sound within earshot, and which way it came from. Remembers the
// loudest sound of all, to see how the hearer responds to it.
// How far off a voice of known loudness seems, km, to one that hears it at L dB at square j: the distance at which spreading, this air and leaves like those around the
// hearer would have dulled it so much. (ASSUMPTION: an animal judges by the country it knows. Judged by spreading alone, a voice 1 km off seemed over 5 km away.)
function howFarKm(c, L, j) {
  const rh = typeof HUM !== 'undefined' && HUM ? clamp(HUM[j] / capacity(cellT(j)), 0.05, 1) : 0.5, air = absorb(c.f, rh), leaf = cover(j) * (c.f < 400 ? 0.03 : 0.05);
  let lo = 0.01, hi = 15;
  for (let i = 0; i < 18; i++) {
    const d = Math.sqrt(lo * hi);
    if (c.L - 20 * Math.log10(d * 1000) - air * d - leaf * Math.min(200, d * 1000) > L) lo = d; else hi = d;
  }
  return hi;
}
function hear(a, x) {
  a.heardK = -1;
  a.heardW = null;
  let best = 0, vL = -1e9;
  const j = idx(a.x, a.y),
    floor = ambient(j) - (HEARBETTER[a.sp] || 0);
  for (const c of HEARD) {
    if (c.a === a) continue;
    const R = SOC.soundSq && SOC.valley ? 48 : 5; // nothing carries farther than about 12-15 km (globe: 5 squares; valley with --sound-square: 48 squares)
    if (Math.abs(dxw(c.x - a.x)) > R || Math.abs(c.y - a.y) > R) continue;
    const dx = dxw(c.x - a.x),
      dy = c.y - a.y,
      d = Math.hypot(dx, dy),
      L = SOC.sound ? received(c, a.x, a.y) : 0,
      fl = SOC.ears ? hearFloor(a.sp, j, c.f) : floor;
    if (SOC.sound ? L <= fl : d > 2.2) continue;
    const q = SOC.sound ? clamp((L - fl) / 30, 0.05, 1) : 1 - d / 3.2,
      o = c.an !== undefined ? ACALL + c.an * 3 : HEAR + c.k * 3;
    if (q > x[o]) {
      x[o] = q;
      x[o + 1] = d ? dx / d : 0;
      x[o + 2] = d ? dy / d : 0;
      // a word: what it sounded like, as clearly as it could be heard
      if (c.k === 2 && a.sp === 0) {
        const f = hearWord(c.w, c.p, q);
        for (let i = 0; i < f.length; i++) x[SPEECH + i] = f[i];
        a.heardW = heardAs(f); // what the listener took it to be
        a.heardWord = c.word; // what was really said (for the statistics)
      }
    }
    if (c.alarm && c.a && c.a.k === a.k) a.heardAlarm = tick; // the alarm bark of its own kind (fix, entry 522: since barks were parted from screams in entry 421, only a scream still counted as a cue of danger)
    if (c.an !== undefined) continue; // animals' calls: heard, but not counted as speech
    // --clear-line (entry 524): a mother knows her child's voice, and a child its mother's (vervet mothers turned to their own juvenile's scream sooner and for longer than other females
    // did: Cheney & Seyfarth 1980, through a summary), so the voice tells each where the other is, as well as a bearing and a judged distance can
    // (what it sees now counts for more: a voice is heard a step after it was raised, from where the other was then)
    if (SOC.clearLine && a.sp === 0 && !a.asleep && d && c.a && (c.a === a.mom || c.a === a.kid || c.a.mom === a) && !noticed(a, c.a)) {
      const far = clamp(howFarKm(c, L, j) / sqKm(), 1, R);
      rememberPlace(a, c.a, a.x + (dx / d) * far, a.y + (dy / d) * far);
      used('clearLine:heardKin');
    }
    // --far-call (entry 521): a voice of its own kind (a scream apart, which means danger) tells it that somebody is there, and where: the bearing is heard well; how far is
    // judged by how faint a voice of known loudness has become in country like that around the hearer (howFarKm).
    if (SOC.farCall && a.sp === 0 && !a.asleep && c.k !== 1 && c.a && c.a.sp === 0) {
      a.hvT = tick;
      if (c.ask) a.askedT = tick;
      if (d && L > vL) {
        vL = L;
        const far = clamp(howFarKm(c, L, j) / sqKm(), 1, R);
        a.vcX = a.x + (dx / d) * far; a.vcY = a.y + (dy / d) * far; a.vcT = tick;
      }
    }
    if (q > best) {
      best = q;
      a.heardK = c.k;
      a.heardFrom = c.a;
    }
  }
}
// the situation a person is in right now, as far as its senses tell
function context(a) {
  const x = a.xi;
  let pred = 0,
    food = x[HB],
    kin = a.besideFam ? 1 : 0, // in its own square counts (entry 521)
    others = a.besideOwn ? 1 : 0;
  for (let s = 0; s < 8; s++) {
    pred = Math.max(pred, x[s * NCH + 5]);
    food = Math.max(food, x[s * NCH + 1]);
    kin = Math.max(kin, x[s * NCH + 7]);
    others = Math.max(others, x[s * NCH + 4]);
  }
  return {
    pred: pred > 0.1,
    food: food > 0.15,
    kin: kin > 0.1,
    alone: others < 0.05 && kin < 0.05,
    hungry: a.e < 40,
    hurt: a.painA > 0.3,
  };
}
function tally(S, c) {
  S.n++;
  for (const k of CTX) if (c[k]) S[k]++;
}
// per generation of people: the inborn brain they got, and what they went on to learn
function genRecord(a) {
  const G = GENSTAT[a.gen] || (GENSTAT[a.gen] = { n: 0, bs: 0, lr: 0, im: 0, pb: 0, cf: 0, lone: 0, vl: 0, pg: 0, sh: 0, reg: [0, 0, 0, 0], nreg: 0, c: 0, les: 0 });
  G.n++;
  G.bs += a.g.bs ?? 1;
  G.lr += a.g.lr ?? 1;
  G.im += a.g.im ?? 1;
  G.pb += a.g.pb ?? 0.5;
  G.cf += a.g.cf ?? 0.3;
  G.vl += a.g.vl ?? 1;
  // the brain's layout it was born with: the share of its thinking units in each kind of region
  const L = layOf(a.g, a.h.length),
    H = a.h.length;
  for (let j = 0; j < H; j++) G.reg[L.kind[L.reg[j]]] += 1 / H;
  G.nreg += L.masks.length;
  G.pg += a.g.pg ?? 1;
  G.sh += a.g.sh ?? 1;
  if ((a.g.im ?? 1) < 0.35) G.lone++; // hardly learns from others at all
  G.c += a.g.c;
}
// What each sound seems to mean so far, in plain words, or null if it is too early to say. A sound
// "means" something when it is used far more often in one situation than people are usually in it.
const CTXN = {
  pred: 'a predator is near',
  food: 'food is near',
  kin: 'family is near',
  alone: 'the caller is alone',
  hungry: 'the caller is hungry',
  hurt: 'the caller is hurt',
};
function meaning(k) {
  const S = typeof k === 'string' ? WSTAT.get(k) : SNDSTAT[k];
  if (!S || S.n < 25 || !BASE || BASE.n < 100) return null;
  let best = null,
    lift = 1.6;
  for (const c of CTX) {
    const p = S[c] / S.n,
      q = (BASE[c] + 1) / (BASE.n + 2);
    if (p > 0.25 && p / q > lift) {
      lift = p / q;
      best = { c, p, q };
    }
  }
  const resp =
    S.hear >= 20
      ? S.come / S.hear > 0.35
        ? 'those who hear it tend to come closer'
        : S.flee / S.hear > 0.35
          ? 'those who hear it tend to move away'
          : S.answer / S.hear > 0.25
            ? 'those who hear it tend to answer'
            : ''
      : '';
  return { best, resp, n: S.n };
}
