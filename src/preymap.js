// Genesis — The prey map (scale step 1; docs/design/scale-step.md): the land's antelope and buffalo, counted in kg per
// square, with herds shown only where someone is. Off unless --prey-map.
// Copyright (c) 2026 Malvika Sen. MIT License.
//
// Real savanna carries thousands of hoofed animals in a band's range (about 5,000 kg per km²), far more than can each
// have a brain. So the land holds them as a weight per square in two classes — antelope (KINDS[1]) and buffalo
// (KINDS[3]) — and around each hominin and each hunter (its own square and the eight next to it, SOC.preyZone) the
// animals of a square are shown as one herd of that class, a plant-eater agent with a head count (a.head) holding all
// the square's animals of its class (the owner, 14 Nov 2026: one herd per square, so no invented share of herds decides how
// often anyone meets prey; the cost is herds bigger than real ones — impala 28–58, buffalo about 350).
// A herd behaves as one animal (its brain, its body); a kill or any death takes one animal from it and leaves one carcass.
// A herd whose square no one is near any more is set aside, brain and all, and comes back when someone comes near.
// The map regrows towards what the square's plants can carry (logistic, on the life clock: it is a population process).
// Hares, hunters and fish are unchanged; the map does not graze the grass in this step (the owner's call).

let PREY = null, // [antelope kg, buffalo kg] per square, not shown as a herd
  PCAP = null, // what each square can carry, kg, per class
  PARK = null, // herds set aside, by square*2+class
  PREYSTAT = null; // the ledger: kg at the start, grown, died, so the weight can be checked (tests/preymap.test.js)
const PREYK = [1, 3], // the kinds that are herds: antelope (impala-like, 50 kg) and buffalo (600 kg)
  SQKM = 9; // a square is about 3 km across

// What each square can carry: in proportion to how well its plants grow (warmth and ground; Coe, Cumming & Phillipson 1976
// and Fritz & Duncan 1994: hoofed-animal biomass rises with rainfall and plant production), only where the class can live
// (its habitat in KINDS), scaled so the mean over the squares where it lives is SOC.preyLevel × its share. The level
// (5,000 kg/km², tested 1,000 and 10,000) and the buffalo share of it (0.5, tested 0.25 and 0.75) are assumptions.
function initPreyMap() {
  initSmallGame();
  PREY = null;
  PARK = null;
  PREYSTAT = null;
  if (!SOC.preyMap) return;
  const n = W * H;
  PREY = [new Float32Array(n), new Float32Array(n)];
  PCAP = [new Float32Array(n), new Float32Array(n)];
  PARK = new Map();
  let start = 0;
  PREYK.forEach((k, c) => {
    const h = KINDS[k].hab,
      share = c === 0 ? 1 - SOC.buffShare : SOC.buffShare;
    let sum = 0,
      m = 0;
    for (let i = 0; i < n; i++) {
      if (water[i] || rock[i] || pit[i]) continue;
      const T = meanTemp(i);
      if (h && (T < h.t[0] || T > h.t[1] || tree[i] < h.tree[0] || tree[i] > h.tree[1])) continue;
      const g = TF[ter[i]] * (1 - 0.35 * tree[i]) * clamp((T - 2) / 13, 0, 1.15);
      if (g <= 0) continue;
      PCAP[c][i] = g;
      sum += g;
      m++;
    }
    const scale = m ? (SOC.preyLevel * (SOC.valleyPrey && SOC.valley ? 0.0625 : SQKM) * share) / (sum / m) : 0; // --valley-prey-scale: a valley square is 0.0625 km2, not 9 (entry 148)
    // Forest antelope (backlog A31, entry 72): squares warm enough for antelope but too thickly wooded for open-country herds
    // carry duiker- and bushbuck-like antelope at a much lower level, SOC.forestPrey kg/km² (an assumption: rain forests rarely
    // carry over 3,000 kg/km² of all mammals together, savanna up to 15,000–20,000; tested 300 and 3,000). Before, they carried none.
    const forest = new Float32Array(n);
    let fs = 0,
      fm = 0;
    if (c === 0 && h && SOC.forestPrey > 0)
      for (let i = 0; i < n; i++) {
        if (water[i] || rock[i] || pit[i] || PCAP[c][i] > 0) continue;
        const T = meanTemp(i);
        if (T < h.t[0] || T > h.t[1] || tree[i] <= h.tree[1]) continue;
        const g = TF[ter[i]] * (1 - 0.35 * tree[i]) * clamp((T - 2) / 13, 0, 1.15);
        if (g <= 0) continue;
        forest[i] = g;
        fs += g;
        fm++;
      }
    const fscale = fm ? (SOC.forestPrey * (SOC.valleyPrey && SOC.valley ? 0.0625 : SQKM)) / (fs / fm) : 0;
    for (let i = 0; i < n; i++) {
      PCAP[c][i] = PCAP[c][i] * scale + forest[i] * fscale;
      PREY[c][i] = PCAP[c][i];
      start += PREY[c][i];
    }
  });
  PREYSTAT = { start, grown: 0, died: 0, window: 0 /* came into view less went out of it, as the valley window moves */, herds: 0, made: 0 };
}
// Is there prey that a hunter could live on within r squares? (where hunters start and newcomers arrive, with the map on)
function preyNear(x, y, r) {
  for (let dy = -r; dy <= r; dy++)
    for (let dx = -r; dx <= r; dx++) {
      if (!inb(x + dx, y + dy)) continue;
      const i = idx(x + dx, y + dy);
      if (PCAP[0][i] + PCAP[1][i] > 0) return true;
    }
  return false;
}
// Herds with young (backlog A36, entry 73): an antelope herd is a mix of yearlings (SOC.youngShare, about 25% of an impala population:
// Southern Rhodesia study), adult females (38 kg) and adult males (49 kg) (South African impala: 38.3 and 49.2 kg; half each, an
// assumption); yearlings about 19 kg (9-month-olds, same study). A hunter meets one animal drawn from that mix. Buffalo herds stay all
// adults (no source found for their young). --adult-herds: every animal an adult of the kind's weight, the old rule.
const youngMix = (c) => SOC.herdYoung && c === 0,
  MIXKG = [19, 38, 49],
  mixShare = () => [SOC.youngShare, (1 - SOC.youngShare) / 2, (1 - SOC.youngShare) / 2],
  headKg = (c) => (youngMix(c) ? mixShare().reduce((t, p, j) => t + p * MIXKG[j], 0) : KBIO[PREYK[c]].mass);
// the animal a hunter meets in a herd: its weight, drawn from the herd's mix
function drawHerdKg(a) {
  if (!youngMix(a.pc)) return a.S.mass;
  const sh = mixShare();
  let r = rnd2();
  for (let j = 0; j < 3; j++) if ((r -= sh[j]) < 0) return MIXKG[j];
  return MIXKG[2];
}
const herdKg = (a) => a.head * headKg(a.pc);
// All the weight of prey in the world, map and herds (for the ledger)
function preyTotal() {
  let t = 0;
  for (const P of PREY) for (let i = 0; i < P.length; i++) t += P[i];
  for (const a of ag) if (a.herd && !a.gone) t += herdKg(a);
  for (const a of PARK.values()) t += herdKg(a);
  return t;
}
// Each step, before anyone moves: regrowth (once a day), herds set aside where no one is near, herds shown where someone is.
function preyTick() {
  if (SOC.smallGame) smallGameTick();
  if (!SOC.preyMap) return;
  for (const a of ag) if (a.herd) a.drawKg = undefined; // the animal met last step is back in the mix
  const r = SOC.preyZone,
    zone = new Set();
  for (const a of ag)
    if (!a.dead && (a.sp === 0 || (a.sp === 2 && !a.herd)))
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) if (inb(a.x + dx, a.y + dy)) zone.add(idx(a.x + dx, a.y + dy));
  // regrowth towards what the square can carry, counting the herds standing on it; a life-year rate on the life clock
  if (tick % DAY === 0) {
    const on = [new Float32Array(W * H), new Float32Array(W * H)];
    for (const a of ag) if (a.herd && !a.gone) on[a.pc][idx(a.x, a.y)] += herdKg(a);
    for (const [key, a] of PARK) on[a.pc][key >> 1] += herdKg(a);
    const f = (SOC.preyRegrow * DAY) / TY;
    for (let c = 0; c < 2; c++) {
      const P = PREY[c],
        K = PCAP[c],
        O = on[c];
      for (let i = 0; i < P.length; i++) {
        if (K[i] <= 0) continue;
        const tot = P[i] + O[i],
          d = Math.max(-P[i], f * tot * (1 - tot / K[i]));
        P[i] += d;
        PREYSTAT.grown += d;
      }
    }
  }
  if (SOC.herdsSpread && tick % DAY === 0) spreadHerds();
  // herds no one is near any more are set aside (a second herd of the same class on that square joins the first)
  let left = false;
  for (const a of ag) {
    if (!a.herd || a.dead || zone.has(idx(a.x, a.y))) continue;
    const key = idx(a.x, a.y) * 2 + a.pc,
      p = PARK.get(key);
    if (p) p.head += a.head;
    else PARK.set(key, a);
    a.left = true;
    left = true;
  }
  if (left) ag = ag.filter((a) => !a.left || ((a.left = false), false));
  // a herd in each watched square that has none of its class: one set aside there comes back, or a new one forms; it
  // takes in all the square's animals of its class from the map
  const has = new Set();
  for (const a of ag) if (a.herd) has.add(idx(a.x, a.y) * 2 + a.pc);
  for (const i of zone)
    for (let c = 0; c < 2; c++) {
      const key = i * 2 + c;
      if (has.has(key)) continue;
      const mass = headKg(c);
      let n = Math.floor(PREY[c][i] / mass);
      // --herd-round (entry 416): the part of an animal left over in a square is not thrown away. The old rule showed only whole animals
      // the square itself held, so at the real level (a 250 m square holds about 36 kg of buffalo, a sixteenth of one) no buffalo ever
      // appeared and buffalo dropped out of the hunt (entry 413), and every antelope square lost on average half an animal. Now the fraction
      // left is the chance that one more animal is here, its missing weight taken from the squares around (an animal walking in from nearby:
      // real buffalo range over tens to hundreds of km2). On average exactly the square's own weight is shown, and nothing is made or lost.
      if (SOC.herdRound) {
        const frac = PREY[c][i] / mass - n;
        if (frac > 0 && rnd2() < frac) {
          let need = (n + 1) * mass - PREY[c][i], have = 0;
          const nb = [];
          for (let dy = -3; dy <= 3; dy++)
            for (let dx = -3; dx <= 3; dx++) {
              if (!dx && !dy) continue;
              const j = idx(wx(i % W + dx), clamp(((i / W) | 0) + dy, 0, H - 1));
              if (j !== i && PREY[c][j] > 0) { nb.push(j); have += PREY[c][j]; }
            }
          if (have >= need) {
            used('herdRound');
            for (const j of nb) PREY[c][j] -= (PREY[c][j] / have) * need;
            PREY[c][i] += need;
            n++;
          }
        }
      }
      let a = PARK.get(key);
      if (!a && n < 1) continue;
      if (a) PARK.delete(key);
      else {
        const x = i % W,
          y = (i / W) | 0;
        a = mk(1, x, y, rnd() < 0.5 ? 1 : 0, gene(1, true), 0, (KBIO[PREYK[c]].smat * (1 + rnd() * 0.3)) | 0, PREYK[c]);
        a.herd = true;
        a.pc = c;
        a.head = 0;
        PREYSTAT.made++;
      }
      a.head += n;
      PREY[c][i] -= n * mass;
      ag.push(a);
    }
}
// --herds-spread (entry 481). A herd that fled was set aside where it stopped, joined to any herd already there, and never spread out again: by day 75 one 'herd' was 5,484
// antelope, half of all the land's were on 74 squares of 11,000, and three squares in four stood under half stocked, so hunters starved amid 3,000 t of prey. Now, each day, the animals
// that nobody is near and that are more than their square's plants can feed walk on to the squares beside it that have room, up to LAWS.herds.dayKm away. Only whole weights move:
// nothing is made or lost. A square with no more than it can feed keeps its animals.
function spreadHerds() {
  used('herdsSpread:weighed');
  const passes = Math.max(1, Math.round(LV(LAWS.herds.dayKm) / 0.25)), on = [new Float32Array(W * H), new Float32Array(W * H)];
  for (const a of ag) if (a.herd && !a.gone && !a.dead) on[a.pc][idx(a.x, a.y)] += herdKg(a); // drawn animals take up room, but move by themselves
  for (const [key, a] of PARK) {
    const c = key & 1, i = key >> 1, m = headKg(c), keep = Math.max(1, Math.round(PCAP[c][i] / m)), n = a.head - keep;
    if (n > 0) { a.head = keep; PREY[c][i] += n * m; } // the ones over leave the herd; the rest stay in it
    on[c][i] += herdKg(a);
  }
  for (let c = 0; c < 2; c++) {
    const P = PREY[c], K = PCAP[c], O = on[c];
    let over = [];
    for (let i = 0; i < P.length; i++) if (P[i] > 0 && P[i] + O[i] > K[i] * 1.001) over.push(i);
    for (let q = 0; q < passes && over.length; q++) {
      const go = [], out = [], next = new Set();
      for (const i of over) {
        const ex = Math.min(P[i], P[i] + O[i] - K[i]), x = i % W, y = (i / W) | 0;
        if (ex <= 0) continue;
        const to = [];
        let room = 0, cap = 0;
        for (let s = 0; s < 8; s++) {
          if (!inb(x + MV[s][0], y + MV[s][1])) continue;
          const j = idx(x + MV[s][0], y + MV[s][1]);
          if (K[j] <= 0) continue;
          const r = Math.max(0, K[j] - P[j] - O[j]);
          to.push([j, r, K[j]]);
          room += r;
          cap += K[j];
        }
        if (!to.length) continue;
        out.push(i, ex);
        for (const [j, r, k] of to) go.push([i, j, ex * (room > 0 ? r / room : k / cap)]); // to where there is room; with none beside, on through the crowd
      }
      for (let n = 0; n < out.length; n += 2) P[out[n]] = Math.max(0, P[out[n]] - out[n + 1]); // out first, then in: never below nothing
      for (const [i, j, kg] of go) { P[j] += kg; next.add(i); next.add(j); used('herdsSpread'); }
      over = [...next].filter((i) => P[i] > 0 && P[i] + O[i] > K[i] * 1.001);
    }
  }
}
// Is there a herd on square i that is not drawn as an animal? The part of an animal the weight holds is the chance that one stands here today (as in --herd-round), the same
// for everyone who looks, and drawing no chance from the world's own. Gives its kind, or null.
const HERDSEEN = [{ sp: 1, S: null }, { sp: 1, S: null }];
function herdUnseen(i) {
  if (!PREY) return null;
  const l = G[i];
  if (l) for (const o of l) if (o.herd && !o.dead) return null; // drawn: seen as itself
  for (let c = 1; c >= 0; c--) {
    const n = PREY[c][i] / headKg(c), set = PARK.get(i * 2 + c);
    if (!set && n < 1) { const u = Math.sin((i + 1) * 12.9898 + ((tick / DAY) | 0) * 78.233 + c * 37.719) * 43758.5453; if (u - Math.floor(u) >= n) continue; }
    HERDSEEN[c].S = KINDS[PREYK[c]];
    return HERDSEEN[c];
  }
  return null;
}
// One animal of a herd has died (cause c): it leaves its carcass where the herd is, and the herd goes on without it. If the
// one shown (whose body the herd is) died of anything but a hunter, the rest are no longer shown: they go back to the map.
function herdLoss(a, c) {
  leaveBody({ sp: a.sp, S: a.S, x: a.x, y: a.y, age: a.age, eaten: a.eaten || 0, name: '', killer: a.killer, drawKg: a.drawKg }, c);
  PREYSTAT.died += youngMix(a.pc) ? headKg(a.pc) : a.S.mass; // one head goes (its own weight leaves as the carcass)
  a.head--;
  a.eaten = 0;
  if (c !== 'killed by a predator' || a.head < 1) {
    PREY[a.pc][idx(a.x, a.y)] += herdKg(a);
    return false;
  }
  a.dead = false;
  a.cause = '';
  a.killedBy = null;
  a.killer = null;
  a.drawKg = undefined;
  a.hp = 100;
  return true;
}

// ---- small animals (--small-game, entry 461; the owner, 30 Dec 2026: "they have small animals to hunt, are they not hunters yet?") ----
// Before, the whole valley window (3,000 km2) held five hares, and every other plant-eater was too heavy for a hominin. Now each square holds a number of
// grass rats, hares and dik-dik, at counted densities, more where plants grow better. They are numbers, not creatures with brains: a hominin comes upon one
// only by walking through the strip of ground where it hides, so how often follows from how many there are and how far it walks. What it then does is
// its own choice. A caught one leaves the land's count and becomes a body; the rest breed back by the same weight law as the big prey.
let SMALL = null, // animals per square, one layer a kind
  SMALLCAP = null, // what each square carries
  SMALLSTAT = null; // the ledger: start + grown - caught = what is left
const SMALLKINDS = [
  { n: 'Grass rat', size: 0.2, kg: 'ratKg', km2: 'ratKm2' },
  { n: 'Wild hare', size: 0.35, kg: 'hareKg', km2: 'hareKm2' },
  { n: 'Dik-dik', size: 0.5, kg: 'dikKg', km2: 'dikKm2' },
];
const SMALLSQKM = 0.0625; // a valley square, km2
const smallBreed = (kg) => 1.375 * kg ** -0.315; // fastest growth a year by body weight (Sinclair 2003, as for the big prey): rats 3.3, hares 1.1
function initSmallGame() {
  SMALL = SMALLCAP = null;
  if (!SOC.smallGame) return;
  const n = W * H, g = new Float32Array(n);
  let sum = 0, m = 0;
  for (let i = 0; i < n; i++) {
    if (water[i] || rock[i] || pit[i]) continue;
    g[i] = TF[ter[i]] * clamp((meanTemp(i) - 2) / 13, 0, 1.15);
    if (g[i] > 0) { sum += g[i]; m++; }
  }
  SMALLCAP = SMALLKINDS.map((k) => g.map((q) => (m ? (q * LV(LAWS.smallGame[k.km2]) * SMALLSQKM) / (sum / m) : 0)));
  SMALL = SMALLCAP.map((c) => c.slice());
  SMALLSTAT = { grown: [0, 0, 0], caught: [0, 0, 0], met: [0, 0, 0], tried: [0, 0, 0], start: SMALL.map((p) => p.reduce((t, q) => t + q, 0)), window: [0, 0, 0] };
}
function smallGameTick() {
  if (!SMALL) return;
  if (tick % DAY === 0)
    SMALL.forEach((P, c) => {
      const f = (smallBreed(LV(LAWS.smallGame[SMALLKINDS[c].kg])) * DAY) / TY, K = SMALLCAP[c];
      for (let i = 0; i < P.length; i++) if (K[i] > 0 && P[i] < K[i]) { const d = f * P[i] * (1 - P[i] / K[i]); P[i] += d; SMALLSTAT.grown[c] += d; }
    });
  const strip = LV(LAWS.smallGame.stripM) / 1000;
  for (const a of ag) {
    if (a.sp !== 0 || a.dead) continue;
    a.smet = -1;
    const i = idx(a.x, a.y), walked = a.smAt === undefined ? 0 : Math.min(3, Math.hypot(a.x - a.smAt[0], a.y - a.smAt[1])) * 0.25; // km since the last step
    a.smAt = [a.x, a.y];
    if (a.asleep || a.up || carried(a) || water[i] || !walked) continue;
    used('smallGame:weighed');
    if (!a.smGap) a.smGap = [rnd2(), rnd2(), rnd2()]; // where in the gap between two hidden animals it happens to start
    for (let c = 0; c < 3; c++) {
      a.smGap[c] += (SMALL[c][i] / SMALLSQKM) * walked * strip; // how many hid in the strip it walked
      if (a.smGap[c] >= 1 && SMALL[c][i] >= 1) { a.smGap[c] %= 1; a.smet = c; SMALLSTAT.met[c]++; used('smallGame'); }
    }
  }
}
// It chose to go at the animal at its feet. Caught, the animal leaves the count and its body lies there to be eaten by whoever eats it.
function smallTry(a) {
  const c = a.smet, k = SMALLKINDS[c], i = idx(a.x, a.y), kg = LV(LAWS.smallGame[k.kg]);
  a.kcd = 4; // as for any attack
  a.smet = -1;
  SMALLSTAT.tried[c]++;
  const SG = globalThis.__SMT ? { a, c, hit: 0 } : null; // diagnostics only (entry 473): each grab, recording, changes nothing
  if (SG) globalThis.__SMT.push(SG);
  if (rnd() >= Math.min(1, LV(LAWS.smallGame.grab) * (a.hand === 2 ? 1.5 : a.hand === 3 ? 1.25 : 1))) { a.ev[2] = 'it grabbed at a ' + k.n.toLowerCase() + ' and missed on day ' + dayN(); return false; }
  SMALL[c][i] = Math.max(0, SMALL[c][i] - 1);
  SMALLSTAT.caught[c]++;
  if (SG) SG.hit = 1;
  leaveBody({ sp: 1, S: { n: k.n, mass: kg, size: k.size, mat: 0 }, x: a.x, y: a.y, age: 1, eaten: 0, name: '', killer: a, drawKg: kg }, 'caught by a person');
  did(a, 'hunt');
  if (!firsts.hunt) { firsts.hunt = 1; log(a.name + ' caught a ' + k.n.toLowerCase() + '. Nobody taught them.'); }
  a.ev[2] = 'it caught a ' + k.n.toLowerCase() + ' on day ' + dayN();
  return true;
}
