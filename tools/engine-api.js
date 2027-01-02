// What the Genesis engine shows to the outside (tests, experiments, the Lab page), and how an engine is
// built from the source of src/*.js. Shared by tools/engine.js (Node) and ui/lab-worker.js (browser).
//
// Copyright (c) 2026 Malvika Sen. MIT License.

(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.GenesisEngineAPI = make();
})(typeof self !== 'undefined' ? self : this, function () {
  const API = `
return {
  setSeed, reset, sim, ov: () => ({ OX, OY, OVSEED, OVSHIFTS }), openAltAt: (X, Y) => openAltAt(X, Y), shiftWindow, maybeShiftWindow, windowArrays, era: () => ERA, word, interpret, mind, child, mk, gene, perceive, newPerception, testScore, iqTable, probe, replay, remember, forward, NM, NA, NH, OI, hOf, grownUnits, prune, connections, regionOf,
  idx, inb, dxw, isNightAt, tempAt, cellTemp, updateClimate, iced, liquid, growth, coldOf, heatOf, W, H,
  forest: () => ({ tree, fruit, fkind, tcap, meanTemp, cover, YL }),
  laws: () => LAWS,
  call: (a, k) => CALLS.push({ x: a.x, y: a.y, k, a, t: tick, L: SND.voice[k].L, f: SND.voice[k].f, w: k === 2 ? wordOf(VG.map(() => 0)) : null, word: SAYN[k], p: pitchOf(a) }), // tests only: this creature makes this sound now (entry 522)
  darkReach: (S, m, L) => darkReach(S, m, L), lookSizeM: (o) => lookSizeM(o), // --dark-sight (entry 456)
  sightShare: (S, X, Y, night) => sightShare(S, X, Y, night),
  stepDbAt: (i) => stepDbAt(i), stepOver: (o) => stepOver(o), // --footsteps (entry 453)
  hands: () => ({ pickUp, graspableHere }),
  meal: (a) => MEAL(a),
  termites: () => ({ termReach, termUp, winged, MOUND, TERM, TERMCAP, SEASMM, RAINT, mmOf }), // entry 514
  eating: () => ({ proteinAim, proteinLack, digUp, digPay, dugLies, chewPace, DUG, rootSub, foodName, foodKcalPerG, foodsHere, worthOf, bestFood, likeLearn, likeKey }), // choosing what to eat (entry 509; for tests)
  ripening: (i, m) => ripeningOf(i, m), // how fast a square's kind of fruit ripens in a month, 1 = the year's mean (entry 508; for tests)
  young: () => ({ teethOf, mouthOf, legsOf, eatCap }), // a young one's mouth, teeth and legs (entry 504; for tests)
  memory: () => ({ traceGain, traceStep, nothingThere, ROOT, fruit, TERM, FALLEN }), // feeding places held in mind (entry 502; for tests)
  danger: () => ({ dangerAt, dangerNote, dangerCue, dangerFade, DANGERIN }),
  carried: (a) => carried(a), carriedBy: (m) => carriedBy(m), // a carried infant and who carries it (for tests)
  soc: () => SOC, // the settings a world was made with (read only, for tests) // for sensitivity runs: set one law's value (its .v) inside its own range, to test an unknown at both ends
  trees: () => ({ treesIn, treeAt, limbLoad, TREES, limbDiam, limbRatio, farthestOut, treeOf, climbInto, treeReach, sleepStageOf, cycleEnded, heldWhenSlack, holdsSlip, slipGripN, slipLoadN, settleInFork, goOutOnLimb, fallHurt }),
  wx: () => ({ MOISTY, HUM, CLD, RAIN, MOIST, PUD, PW, SPRING, SAND, SUB, SEEP, TH, PANS, CONV, THUNDER, STRIKES, TOPS, CURE, WDEEP, SHELL, LOOSE, FALLEN, LITTER, FRKIND, PITH, MOSQ, MOSQE, MOSQI, SNAKE, SNAKET, capacity, wetness, drinkable }),
  setTick: (t) => { tick = t; updateClimate(); },
  whisper: (a, text) => { a.wh = text; },
  watch: (a) => { sel = a; },
  body: (a) => ({ kg: bodyKg(a), size: bodySize(a) }),
  muscle: (a) => ({ kg: musKg(a), strength: strengthOf(a) }),
  state: () => ({ killKg, eatKg, events, SIBS, WSTAT, firsts, DONE, WATCHN, WATCHB, TOGETHER, deaths, CROSSED, LEFT, ag, tick, logs, fished, kills, maxGen, nLessons, over, water, deep, food, fruit, ROOT, TERM, pit, cave, poison, rock, salt, river }),
  items: () => ({ soil, rotten, bodies: BODIES, ROOT, meatAt, stone, stick, flake, nut, pyrite, lying, nutCap, blowForceN, canBreak, FORMS, handfulFor, gripForceN, oneHandLiftKg, graspableHere, meansOf, takeBy, armReachM, cavityLitres, heapLitres, reposeAt, heldLitres, wallHolds, handAreaM2, clingKg }),
  talk: () => ({ received, absorb, SND, ambient, WSTAT, acoustics, hearWord, heardAs, spell, wordOf, choicesFor, SNDSTAT, BASE, GENSTAT, meaning, SAYN, HEARD, CALLS }),
  fire: () => ({ FIRE, SMOL, BURNT, COOK, fireStats, BURNING, dryness, fuelOf, ignite, pyrite }),
  alt: () => alt,
  illness: () => ILL,
  dreamKids: () => DREAMKIDS,
  campDist: () => (globalThis.__CAMP && globalThis.__CAMP.n ? globalThis.__CAMP.sum / globalThis.__CAMP.n : null),
  campDistBy: () => { const Q = globalThis.__CAMP || {}; return { elder: Q.elderN ? Q.elderSum / Q.elderN : null, bornHere: Q.bornHereN ? Q.bornHereSum / Q.bornHereN : null, elderN: Q.elderN || 0, bornHereN: Q.bornHereN || 0 }; },
  stuff: () => stuffHere(),
  plantBooks: () => (globalThis.__PL ? JSON.parse(JSON.stringify(globalThis.__PL)) : null),
  plantCheck: (standing) => plantCheck_(standing),
  landWaterCheck: (mm) => landWaterCheck(mm),
  foodIn: () => (globalThis.__FOOD ? globalThis.__FOOD.units || 0 : 0),
  startLog: () => { HUNTLOG = []; }, huntLog: () => HUNTLOG,
  smallGame: () => ({ SMALL, SMALLCAP, SMALLSTAT, SMALLKINDS, smallTry, smallGameTick, shiftWindow }),
  drinkable: (i) => drinkable(i),
  gutFill: (a) => gutFill(a),
  fertilise: (f, m, n, room, gl) => fertilise(f, m, n, room, gl),
  grid: () => G,
  stay: () => ({ pullNear, lostFor, sizeShare, atHerHeels }), // --stay-close (entry 525), for the tests
  passCalls: () => passCalls(), // the calls just made are the ones heard now (for tests)
  sight: () => ({ clearChance, clearHere, plantsPerM, noticed, notice, lastKnown, rememberPlace, OFF, cover, tree, stick }), // --clear-line (entry 524), for the tests and measuring scripts
  sightFright: (a) => sightFright(a),
  cleanMiss: (a, t) => cleanMiss(a, t),
  alarmAt: (a, o, seen) => alarmAt(a, o, seen),
  giveUpOf: (a) => giveUpOf(a),
  pregnancy: (a, kids) => pregnancy(a, kids),
  feed: () => ({ needKg, eatShare, unitKg, gutCap, leaveBody, preyKg, waterAt: (i) => (river[i] ? 'river' : water[i] ? 'open' : '') }), // what a hunter gets from a body (entry 528)
  gut: () => ({ upsetL, upsetChance, dungAt: (x, y) => (DUNG ? DUNG[idx(x, y)] : 0) }),
  kcalOfStore: (a) => kcalOfStore(a),
  prey: () => ({ PREY, PCAP, PARK, PREYSTAT, preyTotal: () => preyTotal() }),
  social: () => ({ ouch, watchOthers, imitate, imitateVoice }),
  mateWeight, famShare, feltHunger, giveUpOf, duskK, knows, lightAt, clearLux, sunElev, sunLux, darkness, seeK, sense, SP, DAY, TY, IB, HB, NCH, TREEIN, NI, VIS_ACT, A_CLIMB, A_STAY, A_EAT, A_SLEEP, A_GIVE, A_TAKE, A_DROP, A_STRIKE, A_CLIMB, NSAY, NV, HEAR, SPEECH, VG, SEEPT, O3, NI,
};`;

  // Returns a fresh, independent world: every call gets its own copy of all engine state.
  // opts.brain: the most thinking units a person's brain can grow (64 normally) — for brain-size experiments
  // opts.valley = { W, H, lat }: the valley engine (entry 117, docs/design/valley-spec.md): a separate grid (squares of 250 m), no east-west wrap (the edge is a wall),
  // one latitude (lat: -1 north pole ... +1 south pole; Gona about 11 N = -0.122) and one local time for every column. The globe engine is built when it is not given: identical.
  function valleySource(src, v) {
    const swap = (a, b) => {
      if (src.split(a).length !== 2) throw new Error('valley variant: pattern not found exactly once: ' + a.slice(0, 50));
      src = src.replace(a, () => b);
    };
    swap('const W = 128,\n  H = 80,', 'const W = ' + v.W + ',\n  H = ' + v.H + ',');
    swap('const wx = (x) => (x >= 0 && x < W ? x : ((x % W) + W) % W),\n  dxw = (d) => (d > W / 2 ? d - W : d < -W / 2 ? d + W : d),', 'const wx = (x) => (x < 0 ? 0 : x >= W ? W - 1 : x),\n  dxw = (d) => d,');
    swap('localTime = (x) => ((tick % DAY) / DAY + wx(x) / W) % 1,', 'localTime = (x) => ((tick % DAY) / DAY + 0.5) % 1,');
    swap('const lat = (y) => ((y + 0.5) / H) * 2 - 1;', 'const lat = (y) => ' + v.lat + ';');
    swap('const latOfRow = (y) => 80 * (1 - (2 * (y + 0.5)) / H);', 'const latOfRow = (y) => ' + (-v.lat * 90) + ';');
    return src;
  }
  // The settled world's snapshot (entry 297): every top-level variable of the engine, collected from the source itself, so nothing that
  // the settling year changes can be missed; the creatures (ag) and anything holding them are left out (the settling year never touches
  // them). With a cache from the host (globalThis.__SPINCACHE), a world whose seed, settling days and settings were seen before restores
  // its settled state instead of re-running the year. Results must be byte-identical (tests/spincache.test.js).
  function topLets(src) {
    const names = [], L = src.split('\n');
    const code = (l) => { const i = l.indexOf('//'); return (i >= 0 ? l.slice(0, i) : l).replace(/\s+$/, ''); };
    for (let k = 0; k < L.length; k++) {
      if (!/^let\s/.test(L[k])) continue;
      let stmt = code(L[k]).slice(4);
      while (/,$/.test(stmt) && k + 1 < L.length) { k++; stmt += ' ' + code(L[k]).trim(); }
      let depth = 0, cur = '';
      const parts = [];
      for (const ch of stmt) {
        if ('([{'.includes(ch)) depth++;
        else if (')]}'.includes(ch)) depth--;
        if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
      }
      parts.push(cur);
      for (const p of parts) { const m = p.trim().match(/^([A-Za-z_$][\w$]*)/); if (m) names.push(m[1]); }
    }
    return [...new Set(names)];
  }
  const SNAP_SKIP = new Set(['ag', 'G', 'events', 'LOGWHO', 'sel', 'HUNTLOG']);
  function snapCode(src) {
    const names = topLets(src).filter((n) => !SNAP_SKIP.has(n));
    const take = names.map((n) => `try { s[${JSON.stringify(n)}] = structuredClone(${n}); } catch (e) { s.__skipped.push(${JSON.stringify(n)}); }`).join('\n');
    const put = names.map((n) => `if (${JSON.stringify(n)} in s) ${n} = s[${JSON.stringify(n)}];`).join('\n');
    return `\nfunction __snapAll() { const s = { __skipped: [] };\n${take}\nreturn s; }\nfunction __restoreAll(s) {\n${put}\n}\n`;
  }
  function yearSource(src, days) { // one place that sets the year's length, for the tools and the valley page alike
    if (!src.includes('TY = 288,')) throw new Error('the length of the year was not found in src/config.js');
    return src.replace('TY = 288,', 'TY = ' + Math.round(96 * days) + ',');
  }
  function build(src, opts = {}) {
    if (opts.valley) src = valleySource(src, opts.valley);
    src += snapCode(src);
    // opts.yearDays: how many days a year lasts (BACKLOG B6; default 3 = 288 steps; 365 = the real year). Ageing, nursing, pregnancy, the seasons and the cycle all run on this year
    if (opts.yearDays) src = yearSource(src, opts.yearDays);
    // opts.gam: the learning's discount per step (default 0.97: a reward is credited to choices about 30 steps back); a test lever, entry 180
    if (opts.gam) src = src.replace('GAM = 0.97,', 'GAM = ' + opts.gam + ',');
    if (opts.brain) {
      const n = Math.max(16, Math.round(opts.brain));
      src = src.replace('NH = 64,', 'NH = ' + Math.max(64, n) + ',').replace('hmax: 64,', 'hmax: ' + n + ',');
    }
    return new Function(src + '\n' + API)();
  }
  return { API, build, valleySource, yearSource };
});
