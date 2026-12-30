// Genesis — The world's shared state, seedable random numbers, small helpers and the event log.
// Copyright (c) 2026 Malvika Sen. MIT License.

let fished = 0,
  deaths = {}, // tally of deaths by species and cause, for experiments
  HUNTLOG = null, // each hunter's attack, when a measuring tool asks for it (sim.js; changes nothing)
  killKg = {}, // kg of animals killed, by 'killer > prey' (for the ledger; changes nothing)
  eatKg = {}, // kg of meat eaten into hunters' stomachs, by kind (for the ledger; changes nothing)
  pit,
  cave, // cave mouths in stony hill country: dry, out of the wind, cool in summer and mild in winter
  poison,
  firsts = {},
  DONE = {}, // every time a hominin does what firsts records once: { X: { n, who: Set of ids, f: females among them, other } } (entry 95; changes nothing)
  water,
  salt, // sea water: you can swim in it but not drink it
  alt, // height of each cell in km (negative = depth of the sea)
  river,
  deep,
  rock,
  ter,
  food,
  ag,
  tick,
  hist,
  logs,
  G,
  kills,
  maxGen,
  nLessons,
  sel = null,
  RETINA = false, // the raw-vision experiment: people see only light and colour, no labels
  over = false,
  NID = 0;
const LG = [{}, {}, {}, {}], // one per kind: people, plant-eaters, hunters, fish (fish learn some lessons too)
  DL = {};
// Seedable random numbers, so any world can be replayed exactly (setSeed(n) before reset()).
let SEED = (Math.random() * 4294967296) >>> 0;
function setSeed(s) {
  SEED = s >>> 0;
}
let USE2 = false; // while true, every random number comes from the separate stream (world.js: extra founders)
function rnd() {
  if (USE2) return rnd2();
  SEED = (SEED + 0x6d2b79f5) | 0;
  let t = Math.imul(SEED ^ (SEED >>> 15), 1 | SEED);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
// A second, separate stream of random numbers for traits added later (temperament, parental care), seeded from the world's
// seed when a world is built: drawing them leaves every other random number — and so the world — exactly as it was.
let SEED2 = 1;
function rnd2() {
  SEED2 = (SEED2 + 0x6d2b79f5) | 0;
  let t = Math.imul(SEED2 ^ (SEED2 >>> 15), 1 | SEED2);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
// A third stream, only for the neutral marker gene (entry 86): a gene that does nothing, the yardstick for chance. Drawing it leaves
// every other random number, and so the world, exactly as it was.
let SEED3 = 1;
function rnd3() {
  SEED3 = (SEED3 + 0x6d2b79f5) | 0;
  let t = Math.imul(SEED3 ^ (SEED3 >>> 15), 1 | SEED3);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  gauss = () => rnd() + rnd() + rnd() - 1.5;
// The world wraps east–west like a globe: walking off one side brings you back on the other.
// North and south are real edges (the poles).
const wx = (x) => (x >= 0 && x < W ? x : ((x % W) + W) % W),
  dxw = (d) => (d > W / 2 ? d - W : d < -W / 2 ? d + W : d),
  idx = (x, y) => y * W + wx(x),
  inb = (x, y) => y >= 0 && y < H,
  wrapDist = (x, y, u, v) => Math.hypot(dxw(u - x), v - y),
  dayN = () => Math.floor(tick / DAY) + 1,
  // Day and night are local, like on a real planet: the sun sweeps around the world once a day,
  // so it is noon on one side while it is midnight on the other. Local time goes 0 → 1 over a day.
  localTime = (x) => ((tick % DAY) / DAY + wx(x) / W) % 1,
  isNightAt = (x) => {
    // --daylight in the valley: night is when the sun is down (its top below the horizon, refraction included), so sunset moves
    // with the season; otherwise a fixed 12-hour night
    if (SOC.daylight && SOC.valley) return sunElev(x, 0) < -0.833;
    const p = localTime(x);
    return p < 0.25 || p >= 0.75;
  },
  isNight = () => isNightAt(0);
let LEFT = [], // --walk-out: hominins who walked out of the land we watch
  CROSSED = { in: [], out: [] }, // entry 332: animals that walked into this window from the land around it, and out of it again, by kind
  MOISTY = null, // on the real Earth: each square's soil moisture averaged over the year before the world begins
  DRYLAND = 0.12; // below this the ground is desert
let DREAMKIDS = 0; // entry 312: how many children the dream raised to start the real world (measuring only)
let BANDAT = null; // where the first band made camp: [x, y]
let events = []; // everything the log has ever said, with when: for the timeline
// Which world this is: early hominins about 2.5 million years ago (the default), or Homo sapiens 70,000
// years ago without culture ('sapiens'). In the hominin world the same creatures are called hominins, not
// people, wherever words are shown (their kind is still 'Person' inside the engine and in experiment data).
let ERA = 'hominin';
const word = (t) =>
  ERA !== 'hominin' || typeof t !== 'string'
    ? t
    : t
        .replace(/\bPeople\b/g, 'Hominins')
        .replace(/\bpeople\b/g, 'hominins')
        .replace(/\bPerson\b/g, 'Hominin')
        .replace(/\bperson\b/g, 'hominin')
        .replace(/\ba hominin\b/g, 'a hominin');
// whose turn it is while the world steps: each piece of news remembers the creature it came from, so the page can show it
let LOGWHO = null;
const LOGW = [];
// Count a repeat of a discovery (entry 95, measuring only: no random numbers, nothing about the creature changes).
// Hominins are counted (n, who, f: a.sex is 1 for a female); any other kind reaching the same code is counted in 'other'.
function did(a, k) {
  const d = DONE[k] || (DONE[k] = { n: 0, who: new Set(), f: 0, other: 0 });
  if (a.sp !== 0) return void d.other++;
  d.n++;
  if (!d.who.has(a.id)) {
    d.who.add(a.id);
    if (a.sex) d.f++;
  }
  // per individual: when it first did this (entry 101, measuring only: transmission and mother–offspring match)
  // (the record has its own name: it used to share `a.fd` with the daily food-eaten counter, which is reset to 0 every day, so the record was wiped daily; found 23 Nov 2026, entry 101's watching analysis used it)
  const fd = a.fdone || (a.fdone = {});
  if (fd[k] === undefined) fd[k] = tick;
}
// Copy events from watching (entry 101, measuring only): how many, and which skill each was about, per watcher (a.ws[skill] = first tick it watched it)
let WATCHN = 0,
  WATCHB = 0, // watching bouts under --honest-who (measuring only)
  TOGETHER = 0; // steps a still, awake watcher spent by day with an elder it had been with long enough (measuring only)
const STK_SKILL = { nut: 'nut', dig: 'dig', cut: 'butcher', bone: 'marrow', flake: 'flake' };
function sawSkill(a, tch, what) {
  WATCHN++;
  if (what !== A_STRIKE || tch.stkT === undefined || tick - tch.stkT > 1) return;
  const sk = STK_SKILL[tch.stk];
  if (!sk) return;
  const ws = a.ws || (a.ws = {});
  if (ws[sk] === undefined) ws[sk] = tick;
}
function log(t) {
  t = word(t);
  events.push({ t: tick, s: t, who: LOGWHO });
  if (events.length > 600) events.shift();
  logs.unshift('Day ' + dayN() + ': ' + t);
  logs.length = Math.min(logs.length, 8);
  LOGW.unshift(LOGWHO);
  LOGW.length = logs.length;
  if (typeof onLog === 'function') onLog(logs);
}
const OFF = [];
for (let dy = -12; dy <= 12; dy++)
  for (let dx = -12; dx <= 12; dx++) {
    if (!dx && !dy) continue;
    const d = Math.hypot(dx, dy);
    if (d > 12) continue;
    OFF.push([dx, dy, d, (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]);
  }
OFF.sort((p, q) => p[2] - q[2]);
