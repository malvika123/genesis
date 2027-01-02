// Genesis — One step of the world: bodies, feelings, rewards, learning, choices, movement, eating, mating, hunting and death.
// Copyright (c) 2026 Malvika Sen. MIT License.

// grass growth on every square (moved out of sim() unchanged, so the spin-up below can use it)
function growGrass() {
  const lwP = LW('plants'), gk = lwP ? LV(LAWS.rate.grassGrowPerDay) / DAY / 0.006 : 0, ck = SOC.clkGrass ? 1 / 17 : 1; // the same for every square: once a step (speed, entry 297)
  for (let i = 0; i < W * H; i++) {
    if (rock[i]) continue;
    // plants need warmth and water
    const tf = (water[i] ? 0.5 : TF[ter[i]] * (1 - 0.35 * tree[i])) * growthAt(i) * wetness(i);
    // grass spreads from what is left above ground, and grazed grass also grows back from its roots,
    // which is why grasslands survive big herds; bare ground only greens again slowly, from seed
    if (food[i] < 1)
      food[i] += (lwP ? gk * (0.006 * food[i] * (1 - food[i]) + 0.0004 + 0.003 * Math.max(0, 0.6 - food[i])) : (0.006 * food[i] * (1 - food[i]) + 0.0004 + 0.003 * Math.max(0, 0.6 - food[i])) * ck) * tf * Math.sqrt(soil[i]); // --laws: grass pace in real days // --env-clock (entry 233): grass regrows over about 12 weeks after fire, not about two days (UF/IFAS wiregrass: regrowth levels off about 12 weeks after fire; Serengeti: recovery follows rainfall)
    if (soil[i] !== 1) soil[i] += (1 - soil[i]) * 0.0002; // settles back slowly, over months
  }
}
// --spinup-days N (entry 235, off = 0): the world runs N days of weather, soil, trees, leaves, roots, grass and fire before
// the band arrives, so the plants and soil the band meets match the season instead of the starting guesses (a real band
// arrives in a landscape with a past). No animal or hominin moves, ages or eats during it. N = 365 + k starts the band k days
// into the record's year.
let SPINUP = false; // true while the environment runs before the band arrives (no sounds are made then)
function envSpinup(days) {
  G = new Array(W * H);
  SPINUP = true;
  for (let t = 0; t < days * DAY; t++) {
    tick++;
    updateClimate();
    updateWeather();
    updateForest();
    updateItems(); rotEverything(); // entry 317: one rotting process over every substance (stuff.js)
    if (SOC.malaria || SOC.snakes) vectorStep(); // entry 332: the mosquitoes and adders a place carries
    updateFire();
    growGrass();
  }
  SPINUP = false;
}

// ---------- world step ----------
function sim() {
  tick++;
  const dn = dayN();
  if (globalThis.__MO && tick % (DAY * 15) === 0) { let n = 0, m = 0, rn = 0, rm = 0, dry = 0; for (let i = 0; i < MOIST.length; i++) { if (water[i]) continue; n++; m += MOIST[i]; if (MOIST[i] < 0.2) dry++; if (ROOT[i] > 0.05) { rn++; rm += MOIST[i]; } } let fg = 0, ff = 0, fr = 0, fy = 0, ft = 0; for (let i = 0; i < MOIST.length; i++) { if (water[i]) continue; fg += food[i]; ff += fruit[i]; fr += ROOT[i]; ft += tree[i]; if (YL) fy += YL[i]; } globalThis.__MO.push({ day: Math.round(tick / DAY), moistAll: +(m / n).toFixed(3), dryShare: +(dry / n).toFixed(3), rootSquares: rn, moistRoot: rn ? +(rm / rn).toFixed(3) : null, grass: +(fg / n).toFixed(3), fruit: +(ff / n).toFixed(4), root: +(fr / n).toFixed(3), youngLeaves: +(fy / n).toFixed(3), tree: +(ft / n).toFixed(3) }); } // diagnostics only (entry 228): soil moisture over the year, everywhere and on root squares
  updateClimate();
  updateWeather();
  updateForest();
  updateItems(); rotEverything(); // entry 317
  if (SOC.malaria || SOC.snakes) vectorStep(); // entry 332: mosquitoes raised by standing water, adders lying in the grass
  updateBodies();
  passCalls();
  passStrikes(); // --strike-sound (entry 265)
  updateDung(); // --feces (entry 266)
  if (LW('coat')) spillStep(); // --laws (entry 284): liquids on the ground (spills.js)
  if (globalThis.__ML && tick % DAY === 0) globalThis.__MLGAP = matterCheck(ag); // the matter ledger's daily check (recording only)
  updateFire();
  if (SOC.openValley && tick % DAY === 0) maybeShiftWindow(); // the open valley: the 250 m window follows the band (openvalley.js)
  if (SOC.walkIn) edgeHunters(); // --hunters-walk-in (entry 457): hunters leave and arrive only over the land's edge
  else if (SOC.realDens && tick % DAY === 0) realDensities(); // hunters at real densities near people (creatures.js)
  if (SOC.disease) disease(); // outbreaks of illness among hominins (creatures.js)
  growGrass();
  if (typeof preyTick === 'function') preyTick(); // (guarded: a cached old page may not load preymap.js) the prey map: regrowth, and herds shown near hominins and hunters (preymap.js; off unless --prey-map)
  G = new Array(W * H);
  const pop = [0, 0, 0, 0],
    popK = [];
  for (const a of ag) {
    (G[idx(a.x, a.y)] || (G[idx(a.x, a.y)] = [])).push(a);
    pop[a.sp]++;
    popK[a.k] = (popK[a.k] || 0) + 1;
    const S = a.S;
    a.rd =
      !a.asleep &&
      !a.herd && // a herd's young come from the map's regrowth, not from the one animal shown
      a.age >= S.smat &&
      a.cd === 0 &&
      !a.preg &&
      a.e > (a.sp === 2 ? 25 : 45) &&
      a.w > 40 &&
      fertileAge(a) &&
      receptive(a) &&
      (!SOC.hunterHeat || a.sp !== 2 || hunterInHeat(a));
  }
  if (SOC.maleRank && tick % DAY === 0) rankMales(); // --male-rank (entry 381): each mature male's standing among the band's other mature males
  if (SOC.coerce && tick % DAY === 0) for (const a of ag) if (a.prs) fadePress(a); // and her memory of who pressed her fades by the day
  const kids = [],
    kidsOf = (k) => kids.reduce((t, c) => t + (c.k === k), 0);
  // Lightning: a creature it strikes is badly hurt or killed; the crack of thunder close by startles
  // everyone near (the startle is inborn — babies throw out their arms at a loud noise).
  for (const b of STRIKES)
    if (b.t === tick)
      for (const a of ag) {
        if (a.dead || a.sp === 3) continue;
        const d = Math.hypot(dxw(a.x - b.x), a.y - b.y);
        // --lightning-real (entry 272): one real strike, somewhere in a 250 m square. Ground current kills within about 9-10 m and
        // injures out to 15-30 m (Environment Canada; US National Weather Service: ground current is the main killer of livestock).
        // Being in the same square puts the body within 10 m of the strike with chance pi x 10^2 / 62,500 = 0.005, within 30 m 0.045.
        if (b.real) {
          if (d >= 0.5) continue;
          const r = rnd();
          if (r < 0.005) {
            a.hp -= 60;
            a.painA = 1;
            if (a.hp <= 0) { a.dead = true; a.cause = 'struck by lightning'; }
            if (a.sp === 0) log(a.name + ' was struck by lightning.');
            a.ev[0] = 'it was struck by lightning on day ' + dn;
            if (globalThis.__SS) globalThis.__SS.struck = (globalThis.__SS.struck || 0) + 1;
          } else if (r < 0.045) {
            a.painA = Math.min(1, a.painA + 0.3);
            a.fear = Math.min(1, a.fear + 0.6);
            a.ev[0] = 'lightning struck the ground close by on day ' + dn;
            if (globalThis.__SS) globalThis.__SS.shocked = (globalThis.__SS.shocked || 0) + 1;
          }
          continue;
        }
        // a strike lands somewhere in its 3 km square; being hit yourself is very rare
        if (d < 0.5 && rnd() < 0.002) {
          a.hp -= 60;
          a.painA = 1;
          if (a.hp <= 0) {
            a.dead = true;
            a.cause = 'struck by lightning';
          }
          if (a.sp === 0) log(a.name + ' was struck by lightning.');
        } else if (d <= 2) {
          a.fear = Math.min(1, a.fear + 0.6);
          a.painA = Math.min(1, a.painA + 0.15);
          a.ev[0] = 'thunder cracked right over it on day ' + dn;
        }
      }
  if (SOC.stayClose) atHerHeels();
  for (const a of ag) {
    if (a.dead) continue;
    LOGWHO = a; // news from this creature's turn is about it
    a._px = a.x; a._py = a.y; // where it was at the start of its turn (--laws perception: others see whether it came closer)
    wlCheck(a); // the water ledger (ledger.js): recording only
    elCheck(a); // the energy ledger (ledger.js): recording only
    if (a.pendingUse) { const r = toolUse(a, a.pendingUse === 2); a.pendingUse = 0; if (r && a.sp === 0) a.ev[1] = r + ' on day ' + dn; } // --laws: tool wear (tools.js)
    if (globalThis.__NAN && (Number.isNaN(a.e) || Number.isNaN(a.w) || Number.isNaN(a.hp) || Number.isNaN(a.painA))) globalThis.__NAN.n = (globalThis.__NAN.n || 0) + 1; // a broken number is a bug, counted
    if (globalThis.__EW && a.sp === 0 && tick % DAY === 0) { const Q = globalThis.__EW, dd = Math.floor(tick / DAY) % 365; const K = Q[dd] || (Q[dd] = { n: 0, e: 0, w: 0, still: 0 }); K.n++; K.e += a.e; K.w += a.w; if (a.act === A_STAY) K.still++; } // diagnostics only
    const S = a.S,
      night = isNightAt(a.x);
    a.age++;
    if (SOC.fertCond && a.sp === 0 && a.sex) a.cond = (a.cond ?? a.e) + (a.e - (a.cond ?? a.e)) / (SOC.condDays * DAY); // entry 208: a female's condition = her energy averaged over about a month
    if (!a.preg) a.cd = Math.max(0, a.cd - 1);
    a.kcd = Math.max(0, a.kcd - 1);
    if (a.preg) pregnancy(a, kids);
    if (a.milk) {
      // nursing costs the mother while her young is alive and still small
      if (a.kid && !a.kid.gone && !a.kid.dead && a.kid.mom === a && a.milk.left > 0) { { const e0_ = a.e; a.e -= a.milk.cost / a.S.cd; el(a, a.e - e0_, 138); } if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['nurse'] = (O['nurse'] || 0) + a.milk.cost / a.S.cd; } } // diagnostics only (entry 226b)
      // A baby lost while still nursing: suckling stops, and with it the hormones that hold back ovulation, so
      // the mother can conceive again within weeks to months instead of years (chimpanzees: 26.6 months from
      // birth to birth after a lost baby against 68.9 after a surviving one, Emery Thompson et al. 2007; women
      // who do not nurse ovulate again 45–94 days after a birth, Jackson & Glasier 2011). Not if she is still
      // nursing a twin.
      if (SOC.loss && a.sp === 0 && a.cd > 0 && (!a.kid || a.kid.gone) && !ag.some((o) => o.mom === a && !o.gone && o.age < a.S.cd))
        a.cd = Math.min(a.cd, Math.round(SOC.resume * TY));
      if (--a.milk.left <= 0 || !a.kid || a.kid.gone) a.milk = null;
    }
    if (tick % DAY === 0) {
      a.fd = 0;
      if (SOC.ledger && a.sp === 0) ledgerDay(a);
      if (SOC.bodyModel && a.sp === 0) bodyDay(a);
    }
    const young = a.age < S.mat,
      baby = a.age < S.mat * S.wn,
      mom = a.mom && !a.mom.dead && !a.mom.gone ? a.mom : null,
      care = a.found && young && !a.mom; // a founding child with no mother at all (only if a world is set up so)
    const df = (a.asleep ? 0.6 : 1) * (baby ? 1.5 : 1);
    // a baby nurses at its mother's breast: in her own square when infants are carried (realism audit, gap 8); the old rule
    // let it nurse from up to 6 squares (about 18 km) away
    if (baby && mom && (SOC.carry && ERA === 'hominin' && a.sp === 0 ? mom.x === a.x && mom.y === a.y : dxw(mom.x - a.x) ** 2 + (mom.y - a.y) ** 2 <= 36)) {
      { const e0_ = a.e; a.e = Math.min(100, a.e + 0.12); el(a, a.e - e0_, 161); }
      a.milkT = tick; // its belly holds milk (entry 513: felt by --empty-belly)
      { const w0 = a.w; a.w = Math.min(100, a.w + 0.2); wl(a, a.w - w0, 'milk'); }
      // --laws (entry 279): the milk's water comes out of the mother (primate milk about 87% water); before, it came from nowhere
      if (LW('body') && mom.sp === 0) { const L = 0.2 * 0.0009 * (bodyKg(a) || 3); const w0 = mom.w; mom.w -= L / (0.0009 * (bodyKg(mom) || 35)); wl(mom, mom.w - w0, 'milkGiven'); }
      { const e0_ = mom.e; mom.e -= 0.03; el(mom, mom.e - e0_, 165); } if (globalThis.__LED && mom.sp === 0) { const O = mom._ot || (mom._ot = {}); O['suckle'] = (O['suckle'] || 0) + 0.03; } // diagnostics only (entry 244)
    } else {
      // a big brain is costly to run: a grown human brain burns a large share of the body's energy
      // the brain's share of the energy (realism audit, gap 13): 8-10% of resting metabolism in other primates, 20-25% in
      // people (Leonard & Robertson 1994); a hominin of 2.5 Ma with a typical brain (about 20 units) spends SOC.brainF of its
      // energy on it (0.10, tested 0.08-0.13), and a bigger brain costs more in proportion. --cheap-brain: the old rule (at
      // most +10% for a full-size brain, about 2% for a typical hominin's).
      const brain =
        a.sp !== 0 ? 1 : SOC.brainCost && ERA === 'hominin' ? 1 - SOC.brainF + (SOC.brainF * a.nh) / 20 : 1 + (0.1 * (a.nh - S.nh)) / Math.max(1, S.hmax - S.nh);
      // --pal-rest P (entry 244, off = 0): the steady drain is the day's need without travel (P x resting), since walking and climbing are charged step by step; off, travel was charged twice
      // --starve-slow F (entry 249): a starving body burns up to F less (15-25% in long fasts: Elia 1999; Keys 1950), rising as the store falls below half (an assumption)
      { const bu = (S.dE / DAY) * a.g.m * (0.8 + 0.2 * a.g.s + 0.04 * a.g.v) * df * brain * BURN(a) * (SOC.palRest > 0 && a.sp === 0 ? SOC.palRest / SOC.pal : 1) * (SOC.starveSlow > 0 && a.sp === 0 ? 1 - SOC.starveSlow * clamp((50 - a.e) / 50, 0, 1) : 1); { const e0_ = a.e; a.e -= bu; el(a, a.e - e0_, 176); } if (globalThis.__LED && a.sp === 0) a._bb = (a._bb || 0) + bu; } // (a._bb: diagnostics only, entry 226)
      if (a.gut > 0 && gutOn(a)) {
        const d = Math.min(a.gut, gutCap(a) / (SOC.digestH * 4)); // digestion: a full stomach empties in SOC.digestH hours
        a.gut -= d;
        { const e0_ = a.e; a.e = Math.min(100, a.e + d * eKg(a)); el(a, a.e - e0_, 180); }
      }
      if (SOC.feces > 0 && a.sp === 0) bowel(a);
      if (SOC.urine && a.sp === 0) bladder(a);
      if (SOC.parasites && a.sp === 0) parasites(a);
      // --soiling (entry 278, off; with --feces): dirt on the body is unpleasant (irritation, smell) and, carried to the mouth, can bring
      // a gut upset (faecal-oral); rain washes it off, grooming picks it off, and whatever soaks it up wipes it off. Rates are assumptions.
      if (LW('coat') && a.sp === 0 && a.coat) coatStep(a); // --laws (entry 279): the coat under the laws (coat.js) replaces the soiling rules below
      else if (SOC.soiling && a.sp === 0 && a.dirt > 0) {
        a.painA = Math.min(1, a.painA + 0.003 * a.dirt);
        if (liquid(idx(a.x, a.y)) || (PUD && PUD[idx(a.x, a.y)] === 1 && a.act === A_DRINK)) a.dirt *= 0.85; // in a river, lake or pan, water washes it off (wading, swimming; or scooping water at a pan)
        else if (RAIN[idx(a.x, a.y)] > 0.002) a.dirt *= 0.97;
        else if (a.act === A_STAY && !a.asleep) a.dirt *= 0.995; // picking at itself
        if (a.act === A_EAT && !(a.diar > 0) && rnd() < 0.0005 * a.dirt) { a.diar = Math.round(LV(LAWS.illness.upsetDays) * DAY); if (globalThis.__SO) globalThis.__SO.sick = (globalThis.__SO.sick || 0) + 1; }
        if (a.dirt < 0.01) a.dirt = 0;
        if (globalThis.__SO && tick % DAY === 0) { const Q = globalThis.__SO; Q.n = (Q.n || 0) + 1; Q.dirt = (Q.dirt || 0) + a.dirt; }
      }
      // --midday-log (entry 276, diagnostics only): where awake people spend 11:00-15:00, by month: in shade (tree cover 0.3+ or a cave), still or moving
      if (SOC.middayLog && a.sp === 0 && globalThis.__MD) {
        const hr = ((tick % DAY) / DAY) * 24;
        if (hr >= 11 && hr < 15) {
          const mo = Math.floor(((tick % TY) / TY) * 12), K = globalThis.__MD[mo] || (globalThis.__MD[mo] = { n: 0, shade: 0, still: 0, shadeStill: 0, asleep: 0 });
          K.n++;
          if (a.asleep) K.asleep++;
          else {
            const sh = cover(idx(a.x, a.y)) >= 0.3, st = a.act === undefined || a.act >= 8;
            if (sh) K.shade++;
            if (st) K.still++;
            if (sh && st) K.shadeStill++;
          }
        }
      }
      if (a.gutE > 0 && homGutOn(a)) {
        // --gut-kcal (entry 326; the owner, 21 Dec 2026: "if they ate protein they will be full for 5 hours as the energy is broken slowly...
        // food is needed for energy so this relation should be established, property wise"): the stomach lets food out at a roughly steady
        // rate of CALORIES a minute, not of grams - the gut senses what arrives and holds the rest back. So a belly of fruit, which carries
        // few calories a gram, clears in a couple of hours and hunger returns; a belly of nuts or meat keeps them full far longer. It follows
        // from each food's calories a gram, which the laws already state, plus one measured rate; nothing new is invented.
        // Before this, one digestion time covered every food alike, so a stomach of leaves took as long to clear as one of marrow.
        if (SOC.gutKcal) used('gutKcal'); // the mark that says this really acted (entry 324), so a feeding-time result from it cannot be a false positive
        const perStepUnits = SOC.gutKcal
          ? (LV(LAWS.phys.gastricKcalPerMin) * STEP_MIN() * Math.pow((bodyKg(a) || 40) / 70, 0.75)) / kcalOfStore(a)
          : a.gutE / (SOC.homGut * 4);
        let most = perStepUnits;
        if (SOC.stomachVolume && SOC.gutKcal) {
          // --stomach-volume (entry 463): the same 2.5 kcal a minute whatever lay in the stomach left hungry apes starving with full stomachs, taking in 1.0-1.7 times
          // rest and burning 1.4-2.2. A fuller stomach empties faster; over a day the gut takes in at most gutCeilingBmr times the resting rate.
          used('stomachVolume');
          const P = LAWS.phys, kgA = bodyKg(a) || 40, ml70 = (a.gk || 0) * 1000 * (70 / kgA), base = LV(P.gastricKcalPerMin);
          most *= Math.max(0.2, 1 + (LV(P.gastricPerDoubling) / base) * Math.log2(Math.max(1, ml70) / LV(P.gastricRefMl)));
          const cap = (LV(P.gutCeilingBmr) * 70 * kgA ** 0.75) / kcalOfStore(a);
          a.taken = (a.taken || 0) * (1 - 1 / DAY); // what the gut took in over about the last day, units
          most = Math.min(most, Math.max(0, cap - a.taken));
        }
        const d = Math.min(a.gutE, most, Math.max(0, 100 - a.e)); // digestion (--hom-gut): waits while the body's store is full
        if (SOC.stomachVolume) a.taken = (a.taken || 0) + d;
        a.gk = a.gk * (1 - d / a.gutE);
        a.gutE -= d;
        { const e0_ = a.e; a.e += d; el(a, a.e - e0_, 216); }
      }
      // --feces (entry 271 fix): the thirst-days drain was set from human losses without drinking, which already hold about 150 mL a day of
      // stool water at 70 kg (100-200 mL: US National Academies DRI; Brandis, Fluid Physiology); with --feces the stool's water is lost when it
      // is passed, so that human share (0.15 L / (0.0009 x 70 kg) = 2.4 units a day at any body size) is taken out of the drain here.
      if (a.sp === 0 && (SOC.malaria || SOC.helminths || SOC.snakes || SOC.carcassDisease || SOC.cancer)) illnessStep(a); // entry 303: illnesses of the time (illness.js)
      if (LW('body') && a.sp === 0) bodyWaterStep(a, df); // --laws (entry 286): the water budget by its parts (body.js)
      else { const w0 = a.w; a.w -= (((SOC.thirstDays > 0 && a.sp === 0 ? 100 / SOC.thirstDays : S.dW) - (SOC.feces > 0 && SOC.fecesNet && a.sp === 0 ? 0.15 / (0.0009 * 70) : 0)) / DAY) * df; wl(a, a.w - w0, 'drain'); } // --thirst-days D (entry 237, off = 0): a full body empties in D days without drinking (people: about a week in comfort, about 3 days in heat with the heat drain below; Tipton 2025); off, 4 a day = 25 days
    }
    const fish = a.sp === 3,
      onW = water[idx(a.x, a.y)] === 1 && (fish || !river[idx(a.x, a.y)]), // a river square is mostly bank
      inW = !fish && deep[idx(a.x, a.y)] === 1 && !iced(idx(a.x, a.y)),
      wade = !fish && onW;
    if (fish) a.w = 100; // fish live in water (not ledgered: hominins only)
    if (fish && !onW) {
      a.hp -= 20;
      a.painW = 1;
    }
    // Swimming. Most land mammals swim by instinct — deer, bison, wolves, bears and big cats cross rivers
    // and lakes; rabbits only poorly. People are not born able to: a baby has a diving reflex but cannot
    // swim, and swimming has to be learned, by splashing in the shallows and struggling in deep water,
    // and by watching others. Young children are too weak to keep afloat for long even when they know
    // how (drowning is still among the commonest deaths of small children). Deep water hurts and tires
    // whoever cannot swim; a good swimmer only tires.
    const swim = (a.sp === 0 ? a.swim || 0 : (a.S.swim ?? 0.8)) * (young ? clamp(0.3 + (0.7 * a.age) / S.mat, 0.3, 1) : 1);
    if (inW) {
      a.hp -= 3 * (1 - 0.92 * swim);
      a.painW = Math.min(1, a.painW + 0.35 * (1 - swim));
      { const w = 0.15 + 0.1 * swim; { const e0_ = a.e; a.e -= w; el(a, a.e - e0_, 242); } ledgerWork(a, w); } // swimming is hard work
      if (!a.wasW && swim < 0.5) a.ev[1] = 'it nearly drowned on day ' + dn;
    }
    if (a.sp === 0 && (inW || wade) && !a.asleep) {
      if (a.act !== A_DRINK) crocTry(a); // wading or swimming in a river or lake (--croc); a.act: the act it is doing (act is chosen later in this step: reading it here crashed the globe, found 18 Dec 2026)
      // practice: a little in the shallows, more in deep water; children learn fastest
      const before = a.swim || 0;
      // apes avoid deep water and drown in it, but captive apes raised by people learned to swim (Bender & Bender 2013);
      // the rates are assumptions (SOC.swimDeep, SOC.swimShallow; --no-hominin-swimming: none)
      if (SOC.swimLearn) a.swim = Math.min(1, before + (inW ? SOC.swimDeep : SOC.swimShallow) * (young ? 2 : 1) * (1 - before));
      if (before < 0.5 && a.swim >= 0.5) did(a, 'swim'); // entry 95: every repeat (measuring only)
      if (before < 0.5 && a.swim >= 0.5 && !firsts.swim) {
        firsts.swim = 1;
        log(a.name + ' can swim now. Nobody taught them.');
      }
      // a built-in rule, outside the brain, like the old fire-watching rule: those close by pick a little up. Off by default
      // (realism audit, 13 Nov 2026: learning by watching must go through the brains); --swim-watching restores it
      if (SOC.swimWatch && inW && a.swim > 0.3)
        for (const o of ag)
          if (o !== a && o.sp === 0 && !o.asleep && Math.abs(dxw(o.x - a.x)) <= 1 && Math.abs(o.y - a.y) <= 1)
            o.swim = Math.min(1, (o.swim || 0) + 0.002 * a.swim * (o.g.im ?? 1));
    }
    a.wasW = inW;
    // cold: costs energy, hurts when freezing, and huddling with your own kind helps
    a.cold = coldOf(a, night);
    if (a.cold > 0) {
      let hud = false;
      for (let yy = -1; yy <= 1 && !hud; yy++)
        for (let xx = -1; xx <= 1 && !hud; xx++) {
          const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
          if (l && l.some((o) => o !== a && o.sp === a.sp && !o.dead)) hud = true;
        }
      if (hud) a.cold *= 0.6;
      { const e0_ = a.e; a.e -= 0.05 * a.cold; el(a, a.e - e0_, 275); }
      if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['cold'] = (O['cold'] || 0) + 0.05 * a.cold; } // diagnostics only (entry 226b)
      if (a.cold > 0.7) a.hp -= (0.12 * (a.cold - 0.7)) / 0.3;
      if (a.cold > 0.6 && !a.wasCold) a.ev[8] = 'it was freezing on day ' + dn;
    }
    a.wasCold = a.cold > 0.6;
    // heat: sweating and panting cost water, and it is dangerous when extreme
    // --work-heat C (docs/design/heat-and-defence.md, off = 0): a working body makes heat. Walking on the level is about 2.5 times
    // the heat of sitting (ASHRAE); each unit of metabolic rate above rest (58.2 W/m2) must leave through the skin, which at a
    // combined heat-transfer coefficient of about 9 W/m2 per degree is like the air being about C = 6.5 degrees warmer (an
    // assumption from textbook values; tested 4 and 9). Last step's walking and climbing count; resting adds nothing.
    let workC = 0;
    if (SOC.workHeat > 0 && a.sp === 0) {
      workC = ((a.wk || 0) / ((S.dE * BURN(a)) / (DAY * SOC.pal))) * SOC.workHeat;
      a.wk = 0;
    }
    if (SOC.bodyHeat && a.sp === 0) bodyHeat(a, night, S);
    else a.heat = heatOf(a, night, workC);
    if (a.heat > 0 && !(SOC.bodyHeat && a.sp === 0)) {
      // people sweat far more than hairy apes (about ten times the sweat glands of chimpanzees); hominins of 2.5 Ma were still
      // hairy (hair loss about 1.2 Ma: Rogers et al. 2004), so they lose water to heat as other furred animals do (SOC.hairy;
      // --furless-hominins: the old rule, sweating like people)
      { const w0 = a.w; a.w -= 0.05 * a.heat * (a.sp === 0 && !(SOC.hairy && ERA === 'hominin') ? 1.5 : 1); wl(a, a.w - w0, 'heat'); }
      if (a.heat > 0.7) a.hp -= (0.12 * (a.heat - 0.7)) / 0.3;
      if (a.heat > 0.6 && !a.wasHot) a.ev[8] = 'it was overheating on day ' + dn;
    }
    a.wasHot = a.heat > 0.6;
    // fire burns: standing in a burning square hurts, and can kill
    const burn = FIRE[idx(a.x, a.y)];
    if (burn > 0.03 && !fish && SOC.fireLine) {
      // --fire-line (entry 507). A burning square is 250 m of ground that a thin line of flame walks across. It reaches this body's own spot only as it
      // passes; before, everything on the square burned for the whole quarter hour, high in a tree or not, and 11 of 51 apes died of it in entry 505
      used('fireLine:weighed');
      const LF = LAWS.fireLine, who = a.sp === 0 && carried(a) ? a.mom : a,
        passes = rnd() < Math.min(1, (LV(LF.speedMs) * STEP_MIN() * 60) / 250), // the share of the square the line crosses in this step
        above = who.up && (who.hM || LV(LAWS.inTree.nestHeightShare) * 10) > LV(LF.flameM) * burn;
      if (passes && !above) {
        // awake, it sees and feels the heat coming and walks out of the way, if its legs are quicker than the fire; so does a light sleeper the heat and crackle wake
        const deep = who.asleep && sleepStageOf(who) === 'deep', able = !(who.trap > 0) && LV(LF.stepMs) * legsOf(who) > LV(LF.speedMs);
        if (who.asleep) who.asleep = false;
        if (!deep && able) {
          a.fear = Math.max(a.fear || 0, 0.3 * burn);
          if (a.sp === 0) { learnSight(a, 15, 0.05); a.ev[0] = 'it stepped out of the way of a grass fire on day ' + dn; }
          used('fireLine:steppedAside');
        } else {
          a.hp -= LV(LF.burnHp) * burn;
          a._fs = (a._fs || 0) + 1;
          a.painA = Math.max(a.painA, 0.9 * burn + 0.2);
          ouch(a, 0.9 * burn + 0.2, 'fire');
          a.ev[0] = 'it was burned by fire on day ' + dn;
          learnSight(a, 15, 0.2);
          used('fireLine:burned');
          if (a.hp <= 0) { a.dead = true; a.cause = 'burned'; }
        }
      }
    } else if (burn > 0.03 && !fish) {
      a.hp -= 10 * burn;
      a._fs = (a._fs || 0) + 1; // diagnostics only (entry 231): steps spent in fire
      a.painA = Math.max(a.painA, 0.9 * burn + 0.2);
      ouch(a, 0.9 * burn + 0.2, 'fire');
      a.ev[0] = 'it was burned by fire on day ' + dn;
      learnSight(a, 15, 0.2);
      if (a.hp <= 0) {
        a.dead = true;
        a.cause = 'burned';
        if (globalThis.__HUN && a.sp === 0 && !(globalThis.__BD || (globalThis.__BD = new Set())).has(a.id + ':' + (a.name || '') + ':' + a.born) && globalThis.__BD.add(a.id + ':' + (a.name || '') + ':' + a.born)) { const M = globalThis.__HUN, k = 'burn' + (a.asleep ? 'Asleep' : 'Awake') + (a.age < a.S.mat ? 'Juv' : 'Ad'); M[k] = (M[k] || 0) + 1; M.burnAct = M.burnAct || {}; M.burnAct[a.act] = (M.burnAct[a.act] || 0) + 1; M.burnSteps = M.burnSteps || {}; const sb = Math.min(30, a._fs || 0); M.burnSteps[sb] = (M.burnSteps[sb] || 0) + 1; } // diagnostics only (entry 231): once per person
      }
    }
    // a burning stick in the hand burns down, and the rain can put it out
    if (a.hand === 4) {
      a.brand = (a.brand || 0) - 1;
      if (a.brand <= 0 || (RAIN[idx(a.x, a.y)] > 0.004 && rnd() < 0.15)) a.hand = 0;
    }
    // feelings fade: grief over days, anger within hours
    a.grief *= 0.998;
    // --kin-distress (entry 307): great apes comfort a distressed group member, and it lowers that one's stress; it is given mainly by those
    // socially close to the sufferer (Romero, Castellanos & de Waal 2010, PNAS; seen in chimpanzees, bonobos and gorillas, not in monkeys).
    // So a hominin feels a share of distress it HEARS from someone it cares for - never the other's hidden state, only a call it can hear -
    // weighted by how much it cares (careFor) and by its own inborn feeling for others. Because discomfort is felt as a change, the sufferer's
    // relief is felt as relief by the hearer too: that is the only payoff in the world for making a call that brings help.
    if (SOC.kinDistress && a.sp === 0 && !a.asleep) {
      used('kinDistress');
      let d = 0;
      const flr = LV(LAWS.illness.kinDistressFloor);
      for (const c of HEARD) {
        const o = c.a;
        if (!o || o === a || o.dead || o.sp !== 0) continue;
        const care = careFor(a, o);
        if (care <= 0) continue;
        if (received(c, a.x, a.y) - hearFloor(a.sp, idx(a.x, a.y), c.f) <= 0) continue; // not heard at all
        const bad = Math.max(1 - o.e / 100, 1 - o.w / 100, o.painA || 0);
        if (bad > flr) d = Math.max(d, care * feelsOthers(a) * (bad - flr) / (1 - flr));
      }
      a.kinD = LV(LAWS.illness.kinDistressWeight) * d;
    } else a.kinD = 0;
    a.rage *= 0.97;
    a.play *= 0.9;
    if (!a.asleep && a.e > 60 && a.w > 60) a.bored = Math.min(1, a.bored + 0.002);
    if (!inW && a.e > 10 && a.w > 10) a.hp = Math.min(100, a.hp + 0.05);
    a.painA *= 0.97;
    a.painW *= 0.85;
    if (care) {
      { const e0_ = a.e; a.e = Math.max(a.e, 35); el(a, a.e - e0_, 331); }
      { const w0 = a.w; a.w = Math.max(a.w, 35); wl(a, a.w - w0, 'giftMotherless'); }
      a.hp = Math.max(a.hp, 30);
    }
    a.sl = a.asleep
      ? Math.max(0, a.sl - 1 / (S.sleepH * 4))
      : Math.min(1, a.sl + ((1 + 0.6 * S.circ * (night ? 1 : -1)) * (1 + SOC.mealSleep * gutFill(a))) / ((24 - S.sleepH) * 4)); // a full stomach makes a hunter sleepy (A30)
    a.lu =
      a.age >= S.smat && fertileAge(a)
        ? clamp(a.lu + (a.cd === 0 && a.e > 45 ? 0.01 : -0.02), 0, 1)
        : 0;
    const bi = (a.y >> 2) * (W >> 2) + (a.x >> 2);
    if (!a.vis[bi]) {
      a.vis[bi] = 1;
      a.vc++;
      a.novel = tick;
      a.bored = 0;
      if (a.age > 5) {
        a.bonus[6] +=
          0.12 * a.g.c * S.cur * (young ? 1.3 : 1) * (a.cuT > tick ? a.cuX : 1) * (1 + 2 * a.bored) * needQuiet(a);
        a.ev[6] = 'it found a new place on day ' + dn;
      }
    }
    if (a.wh && (a.asleep || (a.fear < 0.2 && a.painA < 0.2 && rnd() < 0.02))) deliver(a);
    a.xl.set(a.xi); // what it sensed when it made its last choice
    const lastAct = a.act;
    if (SOC.expect && a.sp !== 3) feelOutcome(a, lastAct);
    if (SOC.traces && a.sp === 0) traceStep(a);
    if (SOC.dangerPlaces && a.sp === 0) dangerFade(a);
    // --night-wakings (entry 455): a sleep cycle ends in a brief waking, minutes long (shorter than a step). The eyes and ears are open for that
    // moment and take in what is really there, by the same sight and sound laws as for anyone awake. What follows is below, at the choice.
    let stirs = false;
    if (SOC.nightWakings && a.sp === 0 && a.asleep) {
      used('nightWakings:weighed');
      if (cycleEnded(a)) { stirs = true; a.asleep = false; a.stirT = tick; used('nightWakings'); }
    }
    // --sound-wakes (entry 522): a sound loud enough at its ear for how deeply it sleeps wakes it, whoever or whatever made it. Before, only thunder, a blow or a kill
    // above 85 dB woke anyone: no voice ever did, so a scream at a leopard in the tree left everyone beside the screamer asleep.
    let woke = null;
    if (SOC.soundWakes && a.asleep && a.sp !== 3) {
      used('soundWakes:weighed');
      woke = wokenBy(a);
      if (woke) { stirs = true; a.asleep = false; a.stirT = tick; a.wokeT = tick; a.wokeBy = woke.alarm ? 'alarm bark' : woke.an !== undefined ? SND.animal[woke.an].n : ['cry', 'scream', 'voice'][woke.k] || woke.k; used('soundWakes'); if (globalThis.__SW) globalThis.__SW.push({ t: tick, a, by: a.wokeBy, from: woke.a }); }
    }
    sense(a, a.xi, night);
    // --surprise (entry 420): an awake animal that sees a hunter remembers when (read by a stalking hunter: a spotted cat gives up)
    if (SOC.surprise && a.sp !== 2 && !a.asleep && hunterSeen(a.xi)) a.sawH = tick;
    sightFright(a);
    const x = a.xi,
      own = a.sp === 3 ? 8 : a.sp === 1 ? 3 : a.sp === 0 ? 4 : 5;
    if (a.sp === 0 && (tick + a.id) % 4 === 0) tally(BASE, context(a));
    let seeOwn = !!(a.besideOwn || (a.raw && a.nearOwn)); // one beside it is company too; raw eyes give no labels, so what is noticed near by sound and smell (entry 521)
    for (let s = 0; s < 8; s++) if (x[s * NCH + own] > 0) seeOwn = true;
    if (seeOwn) {
      if (!a.metAny) {
        a.metAny = true;
        if (a.sp === 0 && !a.mom) log(a.name + ' saw another person for the first time.');
      }
      if (a.lo > 0.5 && a.bond > 0.2) {
        a.bonus[7] += 0.1;
        a.ev[7] = 'it found others after being alone on day ' + dn;
      }
      if (SOC.company > 0 && a.sp === 0) {
        // --company (entry 160): it remembers where, roughly, it last saw its own kind: the nearest sector the eye reported, at the nearness it reported
        let bs = -1,
          bv = 0;
        if (a.besideOwn) { a.cx = a.x; a.cy = a.y; } // here (entry 521)
        else for (let s = 0; s < 8; s++) if (x[s * NCH + own] > bv) (bv = x[s * NCH + own]), (bs = s);
        if (bs >= 0) {
          const d = (1 - bv) * (Math.max(1.5, a.g.v) + 1),
            L = Math.hypot(MV[bs][0], MV[bs][1]);
          a.cx = a.x + (MV[bs][0] / L) * d;
          a.cy = a.y + (MV[bs][1] / L) * d;
        }
      }
      // --company-km K (entry 415): company comforts by how CLOSE it is, not by being in sight at all. Separated primates give contact
      // calls and show stress (cortisol, more movement and calling), and partial contact - others only heard - blunts it rather than ending it
      // (primate isolation studies: rhesus, marmosets, squirrel monkeys; baboon contact barks are given when apart from the group or from
      // young: Cheney, Seyfarth & co.). So with K set, loneliness eases only with a grown one of its own kind within K km; with one seen
      // farther off it still grows, slowed by K / distance (partial contact blunts the distress, it does not end it). The old rule (K = 0): any one seen anywhere eased it fully - an ape 3 km from everyone felt in
      // company, and nothing kept the band close (entries 406-414: alone two thirds of the time). K is an assumption (range 0.25-2 km).
      let ease = 1;
      if (SOC.companyKm > 0 && a.sp === 0) {
        used('companyKm');
        const sq = SOC.companyKm / (SOC.valley ? 0.25 : 3), R = Math.ceil(Math.min(sq * 4, 16));
        let dmin = 1e9;
        for (let yy = -R; yy <= R; yy++)
          for (let xx = -R; xx <= R; xx++) {
            const l = G[idx(wx(a.x + xx), clamp(a.y + yy, 0, H - 1))];
            if (l) for (const o of l) if (o !== a && o.sp === 0 && !o.dead && !o.gone && o.age >= o.S.mat) { const d = Math.max(Math.abs(xx), Math.abs(yy)); if (d < dmin) dmin = d; }
          }
        ease = dmin <= sq ? 1 : dmin < 1e9 ? sq / dmin : Math.min(1, sq / (R + 1));
      }
      a.bond = Math.min(1, a.bond + 0.004); // the habit of company is kept up by seeing its own kind, as before
      if (ease >= 1) a.lo = Math.max(0, a.lo - 0.05);
      else { const lo0 = a.lo; a.lo = Math.min(a.bond, a.lo + loneK(a) * a.bond * (1 - ease)); if (globalThis.__CK) { globalThis.__CK.far++; if (a.lo >= lo0) globalThis.__CK.notEased++; } } // seen only far off: loneliness still grows, more slowly the nearer they are (__CK: diagnostics for the test)
    } else {
      a.bond = Math.max(0, a.bond - 0.0002);
      a.lo = Math.min(a.bond, a.lo + loneK(a) * a.bond);
    }
    // --far-call (entry 521): in touch means seeing one of its kind, having one beside it, or hearing one's voice
    if (SOC.farCall && a.sp === 0 && (seeOwn || a.hvT === tick || a.touchT === undefined)) a.touchT = tick;
    let fam = a.besideFam ? 1 : a.raw ? a.nearFam || 0 : 0; // in its own square, or in its arms (entry 521)
    for (let s = 0; s < 8; s++) fam = Math.max(fam, x[s * NCH + 7]);
    a.pr = a.kid && !a.kid.gone && a.kid.age < S.mat ? fam : 0;
    if (a.pr > 0.5) a.bonus[7] += a.sex ? 0.01 : 0.005;
    if (young && fam > 0.5) a.bonus[7] += 0.005;
    if (S.pair && a.age >= S.smat) pairBond(a);
    if (SOC.mateChoice && a.sp === 0 && a.age < S.smat && !a.asleep) growUpTogether(a); // --mate-choice: childhood familiarity, recorded while it happens
    if (SOC.coerce && a.sp === 0 && !a.sex && a.age >= S.smat) coerce(a); // --coercion (entry 381): a high-ranking male presses a female outside her swelling
    if (a.sp !== 3) feelLoss(a, young);
    const hu = feltHunger(a), // (for hunters with a stomach, a full one is felt as not hungry: A30)
      th = 1 - a.w / 100,
      D = [
        a.painA * a.g.b,
        a.painW * a.g.b,
        3 * hu * hu + (SOC.refeed ? 0 : a.e < 15 ? 1 : 0), // hunger is felt smoothly; the old rule added a sudden jolt below 15
        3 * th * th + (a.w < 15 ? 1 : 0),
        0.5 * a.sl * a.sl,
        0,
        0,
        S.social * a.g.so * a.lo + 0.8 * a.grief + 0.5 * (a.miss || 0) + (a.kinD || 0),
        1.5 * (a.cold * a.cold + a.heat * a.heat),
      ];
    let r = 0;
    for (let k = 0; k < 9; k++) {
      a.rk[k] = a.Dp[k] - D[k] + a.bonus[k];
      r += a.rk[k];
      a.Dp[k] = D[k];
      a.bonus[k] = 0;
    }
    RF.fill(0);
    RFV.fill(0);
    // --follow (entry 161): the inborn pull toward others of its own kind seen a little way off.
    // MOVED OUT OF THE HOMININ BRANCH, 24 Dec 2026. It sat inside the `else` below, so despite being described as a pull toward "others of its
    // own kind" it could only ever run for people - no antelope formed a herd and no monkey stayed in a band. Found by measuring, not by reading:
    // the Theropithecus band was placed as one band 4.5 km across and had scattered to 23.4 km within 10 days, with 0 of 17 hominins having a
    // monkey within 5 squares, so the animal added to be learned from was never met (the owner: "monkeys should be a proper band").
    // `own` is already computed for every species on the line above (fish 8, plant-eater 3, person 4, hunter 5) and is read for all of them
    // further up, so nothing here is new machinery - only the guard is lifted. Hominin behaviour is unchanged: the block keeps its own
    // `!a.asleep` test, which is the only thing the branch it sat in added.
    // THE EVIDENCE: gelada bands average 45.0 +/- 2.53; chimpanzees feed in fission-fusion parties that split and join (Lehmann et al. 2007);
    // impala, wildebeest and buffalo live in herds, and this model's own prey map is built on herd biomass. A world in which social animals never
    // gather is the unreal one.
    // THE LIMIT, recorded rather than hidden: `own` is per CLASS, not per species, so a monkey is drawn to antelope as readily as to monkeys.
    // For cross-species alarm learning that is not simply wrong - mixed-species associations are real and common, and wild sooty mangabeys spend
    // about 60% of their time in them - but a species-exclusive band cannot be expressed in 16 sense channels.
    if (SOC.follow > 0 && !a.asleep) {
      let nk = 0;
      for (let s = 0; s < 8; s++) if (x[s * NCH + own] > 0) nk++;
      if (nk < SOC.followCap)
        for (let s = 0; s < 8; s++) {
          const c = x[s * NCH + own];
          if (c > 0) RF[s] += SOC.follow * (1 - c);
        }
      used('follow');
    }
    // --move-together W (entry 417): primates that live in groups move as one, by two local pulls, not by seeking each other out far away.
    // THE EVIDENCE (docs/REVIEW-AND-READING-DEBT.md): wild olive baboons (25 GPS collars, one fix a second) travel all day as a unit; when one
    // walks away the others either follow (a "pull") or do not, and then it comes back (an "anchor"); they follow more when several set off
    // the same way, and with initiators split, following drops; two directions under about 90 degrees apart are averaged, wider ones are
    // chosen between, the bigger side winning; rank and sex do not matter (Strandburg-Peshkin et al. 2015, Science 348:1358, pp. 2-3).
    // Troop spread at Mpala: mean 40-52 m apart, about 60-68 m across (Isbell et al. 2018, p. 3) - well inside one 250 m square.
    // Savanna chimpanzees at Ugalla were seen alone in 9 of 52 sightings, mean party 3.1 (Yoshikawa & Ogawa 2019, abstract).
    // THE RULE, for a grown awake primate: (1) those of its kind who stay in its square hold it (a pull to stay); those who LEFT its square in the
    // last two steps pull it after them, each toward its direction weighted by max(0, cos) - so two leavers 90 degrees apart pull hardest to the
    // middle, and 135 degrees apart each to its own side (the compromise-or-choose switch falls out of the averaging, as in Couzin et al. 2005);
    // stayers and leavers share one pull by their numbers (the majority wins). (2) With none of its kind in its own square but some in a square
    // next to it, it is pulled to the fullest one (the anchor: a failed initiator comes back). Nothing reaches beyond the next square: the
    // far pull (--follow) made apes walk, not keep together (entry 409). Hunger comes first: the pull shrinks as hunger grows (Burnett et al. 2016).
    // W, the strength, is an assumption (the mother-to-child pull is 3): tested at both ends.
    if (SOC.moveTogether > 0 && !a.asleep && a.age >= S.mat && (a.sp === 0 || S.family === 'Primate')) {
      if (!a._mtu) { used('moveTogether'); a._mtu = 1; }
      let stay = 0, np = 0;
      const pull = [0, 0, 0, 0, 0, 0, 0, 0], nb = [0, 0, 0, 0, 0, 0, 0, 0];
      for (let yy = -1; yy <= 1; yy++)
        for (let xx = -1; xx <= 1; xx++) {
          const l = G[idx(wx(a.x + xx), clamp(a.y + yy, 0, H - 1))];
          if (l) for (const o of l) {
            if (o === a || o.dead || o.gone || o.sp !== a.sp || o.S !== S || o.age < S.mat || o.asleep) continue;
            if (o.x === a.x && o.y === a.y) { stay++; continue; }
            if (SOC.clearLine && !noticed(a, o)) continue; // --clear-line: one it neither sees nor saw go is not known to be next door
            const ddx = o.x - a.x, ddy = o.y - a.y;
            if (Math.abs(ddy) > 1 || (Math.abs(ddx) > 1 && Math.abs(ddx) < W - 1)) continue;
            const dx1 = ddx > 1 ? -1 : ddx < -1 ? 1 : ddx, k = MV.findIndex((m) => m[0] === dx1 && m[1] === ddy);
            if (k < 0) continue;
            nb[k]++;
            if (o.mvT >= tick - 2 && o.ox === a.x && o.oy === a.y) { np++; for (let j = 0; j < 8; j++) { const c = Math.cos(((j - k) * Math.PI) / 4); if (c > 0.01) pull[j] += c; } }
          }
        }
      const w = SOC.moveTogether * Math.max(0, 1 - hu);
      if (stay + np > 0) {
        RF[A_STAY] += (w * stay) / (stay + np);
        if (np) for (let j = 0; j < 8; j++) RF[j] += (w * pull[j]) / (stay + np);
      } else {
        let kb = -1, nbest = 0;
        for (let j = 0; j < 8; j++) if (nb[j] > nbest) { nbest = nb[j]; kb = j; }
        if (kb >= 0) RF[kb] += w;
      }
      if (globalThis.__MT) { const M = globalThis.__MT; M.steps++; if (stay) M.withOthers++; if (np) M.leavers++; if (!stay && !np && nb.some((v) => v)) M.nextDoor++; }
      if (stay + np > 0 || nb.some((v) => v)) used('moveTogether:weighed');
    }
    // --dusk-tree (entry 418): as the light falls, a grown ape on the ground is drawn to the nearest climbable tree, so that it is under one
    // when sleep comes. THE FAULT IT MENDS: --dusk-nest sent an ape up only if a climbable tree stood in its OWN 250 m square at the moment it
    // dropped off; seed 11's probe found 265 night sleeps on the ground in 30 days, 171 of them one square from a climbable tree (entry 418),
    // and 27 of 88 kills in entry 416 were apes on the ground at night. THE EVIDENCE: at Issa, one of the driest and most open chimpanzee
    // habitats, with lion, leopard, hyena and wild dog, not one of 2,167 nests was on the ground (Hernandez-Aguilar et al. 2013, p. 980);
    // weaned chimpanzees start their night nests around 18:00, before dark (Khayer et al. 2025, p. 4) - they go to the trees, they are not
    // merely caught under them. The pull grows with the falling light (duskK, the same light rule --dusk-nest uses) at the strength of the
    // existing climb pull (2 x nestPull), toward the nearest climbable tree within 4 squares (1 km). Where trees are is knowledge
    // (--founders-know: a born-here ape learns it). It yields to a starving or parched body (e or w under 20), as the nest-keeping rule does.
    if (SOC.duskTree && a.sp === 0 && ERA === 'hominin' && SOC.trees && !a.asleep && !a.up && a.age >= S.mat * S.wn && knows(a) && a.e >= 20 && a.w >= 20) {
      const dk = duskK(a);
      // standing under a climbable tree as the light falls: the pull is to go up it now, not only when sleep comes (the old climb pull
      // waited for sleep pressure over 0.45; the probe found grown apes awake on the ground under trees at night, eating and walking)
      if (dk > 0 && tree[idx(a.x, a.y)] >= SOC.treeMin) { RF[A_CLIMB] += 2 * SOC.nestPull * dk; used('duskTree:weighed'); if (!a._dtu) { used('duskTree'); a._dtu = 1; } }
      if (dk > 0 && tree[idx(a.x, a.y)] < SOC.treeMin) {
        if (!a._dtu) { used('duskTree'); a._dtu = 1; }
        let best = 1e9, bx = 0, by = 0;
        for (let yy = -4; yy <= 4; yy++)
          for (let xx = -4; xx <= 4; xx++) {
            const yv = a.y + yy;
            if (yv < 0 || yv >= H) continue;
            if (tree[idx(wx(a.x + xx), yv)] >= SOC.treeMin) { const d = Math.max(Math.abs(xx), Math.abs(yy)) + 0.01 * Math.hypot(xx, yy); if (d < best) { best = d; bx = xx; by = yy; } }
          }
        if (best < 1e9) {
          const L = Math.hypot(bx, by), wgt = 2 * SOC.nestPull * dk;
          for (let s = 0; s < 8; s++) { const c = (MV[s][0] * bx + MV[s][1] * by) / (L * Math.hypot(MV[s][0], MV[s][1])); if (c > 0) RF[s] += wgt * c; }
          used('duskTree:weighed');
          if (globalThis.__DT) globalThis.__DT.pulled++;
        }
      }
    }
    // only people have hands
    if (a.sp !== 0) {
      RF[A_TAKE] = RF[A_DROP] = RF[A_STRIKE] = RF[A_CLIMB] = -40;
      RFV[0] = 40; // only people have a voice here
    } else if (!a.asleep) {
      if (ERA !== 'hominin' || !SOC.trees || (!a.up && tree[idx(a.x, a.y)] < SOC.treeMin)) RF[A_CLIMB] = -40; // nothing to climb (or not a climber)
      // Two calls are inborn in every human: a baby cries when hungry, hurt or cold, and anyone
      // screams when badly hurt — while still running, since the voice is its own. And a parent is
      // drawn toward the cry of its own young child.
      // --stay-close (entry 525): and when it is thirsty, which had been left out: for a suckling thirst and hunger are one (milk is nine tenths water), and a weaned one of six died of thirst beside its mother in silence.
      if (young && (hu > 0.5 || (SOC.stayClose && th > 0.5) || a.painA > 0.3 || a.cold > 0.6)) { RFV[1] += 4; if (SOC.stayClose && th > 0.5) used('stayClose:thirstyCry'); }
      if (a.painA > 0.5) RFV[2] += 3;
      // --contact-call (entry 425): missing is felt (feelLoss: a.miss, up to 0.6) but had no voice; a lost young primate calls. Chimpanzee
      // infants give whimpers on losing contact with the mother (Plooij 1984, as reviewed in PMC4322583); baboon females give loud contact
      // barks when separated from the group or from their dependent infants (Cheney, Seyfarth & Silk 1996, Anim Behav; Rendall et al. 2000);
      // infant distress calls are shared across mammals and mothers go to them (Lingle & Riede 2014, Am Nat 184:510-522). So a young one
      // missing its mother, or a mother missing her young child out of sight, is pulled to cry, as strongly as it misses: at most 4, the
      // strength of the baby's cry (an assumption). Not for a mate, and not at a body: no evidence was found of primates calling in grief.
      // The cry stands for whimper and contact bark alike; whether it calls is still its choice, and the relief at finding them is already felt.
      // --stay-close (entry 525): the ache of missing (a.miss) begins after half a day and is full after four and a half, and the voice waited for it: a child that had lost its mother was silent for
      // twelve hours. To lose her from sight and hearing is felt at once, and the pull to cry grows to its full in the hour after which silence is out of the ordinary (LAWS.company.outHours: one law
      // for all who are out of touch), then fades as the ache does. The same for a mother and each young one that depends on her, alive or not: from afar she cannot know. Whether it cries is its own choice.
      if (SOC.stayClose && SOC.clearLine && SOC.contactCall) {
        const dep = LV(LAWS.inTree.dependYears) * TY;
        let h = 0;
        if (young) { if (a.mom && a.age < dep && !atBodyOf(a, a.mom)) h = lostFor(a, a.mom); }
        else if (a.sex && a.knw) for (const p of a.knw.values()) if (p.o.mom === a && p.o.age < dep && !atBodyOf(a, p.o)) h = Math.max(h, lostFor(a, p.o));
        used('stayClose:voice');
        if (h > 0) { RFV[1] += LV(LAWS.company.callPull) * h; used('contactCall'); used('stayClose:cries'); a.criesT = tick; }
      } else if (SOC.contactCall && (a.miss || 0) > 0) {
        // Whether the missing one lives is not something it can know from afar (entry 490): the call used to stop the moment she died, unseen.
        // Only beside the body itself is there no pull to call (no evidence was found of primates calling in grief).
        const kid = a.kid && a.kid.mom === a && a.kid.age < a.kid.S.mat ? a.kid : null,
          r = Math.max(2, Math.round(a.g.v)),
          kidAway = kid && (kid.dead || kid.gone || (SOC.clearLine ? !noticed(a, kid) : Math.abs(dxw(kid.x - a.x)) > r || Math.abs(kid.y - a.y) > r)); // --clear-line: away is out of her sight, not beyond 1.2 km
        if ((young ? a.mom && !atBodyOf(a, a.mom) : kidAway && !atBodyOf(a, kid))) { RFV[1] += 4 * Math.min(1, a.miss / 0.6); used('contactCall'); }
      }
      // --far-call (entry 521): one that has neither seen nor heard any of its kind for a while is pulled to call out and ask; one that hears somebody ask is pulled to answer.
      // Chimpanzee males give such asking calls, wait and look about them, more in small parties and with their favourite partner away; three in four were answered (Southern,
      // Deschner & Pika 2025). Baboon females bark when apart from the group, and answer mostly when apart themselves (Cheney, Seyfarth & Palombit 1996). Weaned apes only: a lost
      // infant has its cry. How strongly each is pulled is its own inborn sociability (g.so). Nothing says when in the day, nor who must answer. The voice is its own to use.
      if (SOC.farCall && a.age >= S.mat * S.wn) {
        used('farCall:weighed');
        const co = LAWS.company;
        a.outFor = seeOwn ? 0 : ((tick - a.touchT) * 24) / DAY;
        if (a.outFor > 0) RFV[3] += LV(co.callPull) * (a.g.so ?? 1) * Math.min(1, a.outFor / LV(co.outHours));
        if (a.askedT === tick) { RFV[3] += LV(co.answerPull) * (a.g.so ?? 1); used('farCall:askedOf'); }
        // and the voice it heard draws it, if it asked or is lonely, until it sees somebody, gets there and finds nobody, or has walked long enough
        if (a.vcT !== undefined) {
          const dx = dxw(a.vcX - a.x), dy = a.vcY - a.y, L0 = Math.hypot(dx, dy), hrs = (t) => ((tick - t) * 24) / DAY;
          if (seeOwn || L0 < 1 || hrs(a.vcT) > LV(co.voiceHours)) a.vcT = undefined;
          else {
            const w = LV(co.goPull) * (a.g.so ?? 1) * Math.max(a.lo, a.askT !== undefined && hrs(a.askT) <= LV(co.voiceHours) ? 1 : 0);
            for (let s = 0; s < 8; s++) RF[s] += (w * (MV[s][0] * dx + MV[s][1] * dy)) / (L0 * Math.hypot(MV[s][0], MV[s][1]));
            if (w > 0) { a.goVoice = tick; used('farCall:goes'); }
          }
        }
      }
      // --alarm-call (entry 421): an inborn pull to call out at a hunter in sight. Chimpanzees give loud alarm barks and 'SOS' screams on
      // finding a deadly ambush threat such as a leopard (Crockford et al. 2012, Curr Biol 22:142-146, p. 142, the owner's PDF), and the form of
      // primate calls is inherited, learning shifting it only within tight limits (Fischer & Hammerschmidt 2020, Phil Trans R Soc B 375).
      // Here the scream (105 dB) stands for both; a pull of 3, the strength of the pain scream (an assumption; --alarm-pull, tested 1.5-6). Whether it calls is still its choice.
      if (SOC.alarmCall && hunterSeen(a.xi)) { RFV[2] += SOC.alarmPull; used('alarmCall'); }
      // babbling: from about six months, a baby who is fed, warm and calm plays with its voice, and
      // young children keep talking to themselves and others
      if (young && a.age > S.mat * 0.04 && hu < 0.5 && a.painA < 0.2 && a.fear < 0.3)
        RFV[3] += (a.age < S.mat * 0.25 ? 2 : 1) * vocalCtl(a);
      // the hand mostly stays down; how often it points is inherited
      RFV[VG[GPT][0]] += 4 + 4 * (1 - pointUrge(a));
      // A mother keeps her young child near: early on the mother does most of that work, carrying and fetching it, and
      // the youngster takes it over as it grows (monkeys: the Hinde index; Hinde & Atkinson 1970, reviews). A pull toward
      // her own child when it is out of reach, strongest while it is nursing and fading as it is weaned, as strong as
      // her inborn parental care (creatures.js: pc) — a pull, never a command.
      // --keep-close (entry 436; the owner: "mothers of monkeys are super protective of their kids"): a mother keeps EACH of her young near
      // her while it depends on her (to about 8: chimpanzee young travel with their mother through the juvenile years, and mothers with a
      // juvenile range less far, held to its pace: Kanyawara), not only her latest until weaning; she is drawn back as soon as it is out of
      // her square, the more so the younger it is and the more afraid she is (an alarm, a hunter seen).
      if (SOC.keepClose && SOC.momPull && a.sex && a.sp === 0) {
        const dep = LV(LAWS.inTree.dependYears) * TY;
        a.kidTh = 0;
        for (const k of ag) {
          if (k.mom !== a || k.dead || k.gone || k.age >= dep || carried(k)) continue;
          used('keepClose:weighed');
          // --stay-close (entry 525): a grown one is moved to feed a hungry child; for a thirsty one there was nothing, though only going to water helps it. One that has cried within the hour, and that she hears or
          // sees, is felt by how dry it is and by her inborn care (at most as her own thirst), and draws her to the water she sees or remembers (below). Mothers can tell from the cry what is wrong: chimpanzee
          // infants' distress calls differ with what befell them (Dezecache et al. 2021).
          if (SOC.stayClose && k.said === 0 && tick - k.saidT <= 4 && k.w < 70 && noticed(a, k)) a.kidTh = Math.max(a.kidTh, (1 - k.w / 100) * Math.min(1, SOC.pcare ? a.g.pc ?? 1 : 1));
          const at = SOC.clearLine ? lastKnown(a, k) : k; // --clear-line: where she last saw or heard it, not where it truly is
          if (!at) continue;
          const dx = dxw(at.x - a.x), dy = at.y - a.y, dd = Math.max(Math.abs(dx), Math.abs(dy));
          // --stay-close (entry 525): she does not walk off from one that cannot come at once. Wild ape mothers and young agree on leaving: she signals, waits for the answer (chimpanzees
          // more than bonobos), and they go together (Frohlich et al. 2016). So a young one beside her that sleeps, or is up a tree while she is not, holds her as one left behind draws her back.
          const cannot = SOC.stayClose && dd < 1 && (k.asleep || (k.up && !a.up));
          if (cannot) { used('stayClose:waits'); a.waitT = tick; }
          if ((dd < 1 && !cannot) || dd > 8) continue;
          if (dd) { used('keepClose'); a.kcT = tick; }
          if (SOC.stayClose) { pullNear(RF, dx, dy, LV(LAWS.company.nearPull) * (1 - k.age / dep) * (SOC.pcare ? a.g.pc ?? 1 : 1) * (1 + a.fear + (k.fear || 0)) * spare(hu, th)); continue; }
          const w = 3 * (1 - k.age / dep) * (SOC.pcare ? a.g.pc ?? 1 : 1) * (1 + a.fear + (k.fear || 0)) * clamp(dd / 3, 0.34, 1),
            L0 = Math.hypot(dx, dy);
          for (let s = 0; s < 8; s++) {
            const L = Math.hypot(MV[s][0], MV[s][1]);
            RF[s] += (w * (MV[s][0] * dx + MV[s][1] * dy)) / (L * L0);
          }
        }
      } else if (SOC.momPull && a.sex && a.kid && !a.kid.gone && !a.kid.dead && a.kid.mom === a && a.kid.age < a.kid.S.mat * a.kid.S.wn) {
        const k = a.kid,
          dx = dxw(k.x - a.x),
          dy = k.y - a.y,
          dd = Math.max(Math.abs(dx), Math.abs(dy));
        if (dd > 1) {
          const w = 3 * (1 - k.age / (k.S.mat * k.S.wn)) * (SOC.pcare ? a.g.pc ?? 1 : 1) * clamp((dd - 1) / 3, 0, 1),
            L0 = Math.hypot(dx, dy);
          for (let s = 0; s < 8; s++) {
            const L = Math.hypot(MV[s][0], MV[s][1]);
            RF[s] += (w * (MV[s][0] * dx + MV[s][1] * dy)) / (L * L0);
          }
        }
      }
      // --follow K (entry 161): while it sees others of its own kind a little way off, it is drawn toward them, harder the farther they are, and not at all once they are close (primate groups travel together by followers matching neighbours' moves; baboons follow near neighbours). A pull, not a command; off = 0.
      // --follow-cap N (entry 163): no pull once others are seen in N or more of the 8 directions (a stand-in for a party of about N): small parties, not one crowd and not alone (fission-fusion: chimpanzees feed in small parties that split and join)
      // --help-cry (entry 412): the urge to go to a friend in trouble. At Tai, chimpanzees ran to a screaming group member 11 times in 5 years -
      // once three mothers and then five adult males at once to a female a leopard had seized; she lived (Boesch 1991, Behaviour 117, pp.
      // 223-226). Baboon males go at leopards and deter them (Cowlishaw 1994). So an awake grown hominin who HEARS a cry of pain from someone it
      // cares for is drawn toward it, as strongly as it cares (careFor) and as its own inborn feeling for others (feelsOthers, inherited);
      // and once beside the one in pain with a hunter in reach, drawn to go at the hunter (A_ATK: the --confront fight). Only pulls: its own
      // fear pulls the other way, and the brain decides. The strength 3 is the one the attachment and mother pulls use (an assumption).
      if (SOC.helpCry && a.age >= S.mat) {
        const flr = LV(LAWS.illness.kinDistressFloor);
        let best = 0, bx = 0, by = 0, beside = 0;
        for (const c of HEARD) {
          const o = c.a;
          // a scream of one seized counts even if the caller has died since: the hearer cannot know that, and goes to where it heard it
          if (!o || o === a || o.sp !== 0 || !(c.seized || (!o.dead && (o.painA || 0) > flr))) continue;
          if (received(c, a.x, a.y) - hearFloor(a.sp, idx(a.x, a.y), c.f) <= 0) continue; // not heard
          // how close it is to the one crying: mother and child 1, brother or sister 0.6 (the weights careFor uses), a mate by the pair bond,
          // any other of its community LAWS.illness.rescueGroup - at Tai the rescuers were mothers and adult males of the community, not only kin
          const kin = o.mom === a || a.mom === o ? 1 : a.mom && o.mom === a.mom ? 0.6 : 0,
            w = Math.max(kin, bondOf(a, o), LV(LAWS.illness.rescueGroup)) * feelsOthers(a);
          if (w <= 0) continue;
          const dx = dxw(c.x - a.x), dy = c.y - a.y; // toward where the cry came from
          if (Math.max(Math.abs(dx), Math.abs(dy)) <= 1) beside = Math.max(beside, w);
          else if (w > best) (best = w), (bx = dx), (by = dy);
        }
        if (best > 0 || beside > 0) used('helpCry:weighed');
        if (best > 0) {
          used('helpCry');
          const L0 = Math.hypot(bx, by);
          for (let s = 0; s < 8; s++) RF[s] += (3 * best * (MV[s][0] * bx + MV[s][1] * by)) / (Math.hypot(MV[s][0], MV[s][1]) * L0);
          if (globalThis.__RSC) globalThis.__RSC.pulled++;
        }
        if (beside > 0 && SOC.confront) {
          let h = false;
          for (let yy = -1; yy <= 1 && !h; yy++)
            for (let xx = -1; xx <= 1 && !h; xx++) {
              const l = G[idx(wx(a.x + xx), clamp(a.y + yy, 0, H - 1))];
              if (l && l.some((o) => o.sp === 2 && !o.dead)) h = true;
            }
          if (h) { used('helpCry'); RF[A_ATK] += 3 * beside; if (globalThis.__RSC) globalThis.__RSC.atk++; }
        }
      }
      // --mob (entry 414): ganging up on a hunter. Harassing predators is found across many primate taxa and the harassers are rarely hurt
      // (Crofoot 2012, Folia Primatol 83, review); Tai chimpanzees moved together toward a leopard and chased it off 9 times (Boesch 1991);
      // baboon males go at leopards (Cowlishaw 1994), and at Mpala adult males chased a leopard from their sleeping site by day (Isbell et al.
      // 2018, JHE 118, p. 5). So an awake grown hominin with an awake hunter in reach and at least one other awake grown hominin beside it feels a
      // pull to go at the hunter (A_ATK, the --confront fight), as strong as the weight of the grown hominins there against the hunter's own
      // (capped at 1) times 3 (the strength of the other inborn pulls; an assumption). Alone it feels none. Its own fear pulls away; it decides.
      if (SOC.mob && SOC.confront && a.age >= S.mat) {
        used('mob:weighed'); // checked for every awake grown hominin (tests/features-really-run: rare by nature)
        let hk = 0, kg = 0, allies = 0;
        for (let yy = -1; yy <= 1; yy++)
          for (let xx = -1; xx <= 1; xx++) {
            const l = G[idx(wx(a.x + xx), clamp(a.y + yy, 0, H - 1))];
            if (l) for (const o of l) {
              if (o.dead) continue;
              if (SOC.clearLine && (o.sp === 2 ? noticeT(a, o) !== tick : !noticed(a, o))) continue; // --clear-line: a hunter it has not seen is nothing to go at
              if (o.sp === 2 && !o.asleep) hk = Math.max(hk, o.S.mass || 50);
              else if (o.sp === 0 && !o.asleep && o.age >= o.S.mat) { kg += bodyKg(o); if (o !== a) allies++; }
            }
          }
        if (hk > 0 && allies > 0) { used('mob'); RF[A_ATK] += 3 * Math.min(1, kg / hk); if (globalThis.__MOB) globalThis.__MOB.pulled++; }
      }
      // --infant-pull K (entry 274, off = 0): young females who have not yet borne young are drawn to other mothers' infants. At Mahale,
      // nulliparous subadult females are the most earnest caretakers of others' infants, while mothers are mostly indifferent to infants not
      // their own (Nishida 1983, Folia Primatol; "learning to mother"); adolescent female bonobos handle infants most (2018); juvenile rhesus
      // females are very interested from early on (Maestripieri & Roney review). The pull rises from a third of the way to maturity to a
      // peak at maturity and lasts until her first young; it is toward the nearest infant (not weaned) seen within 3 squares, none once beside
      // it. A pull, not a command: what she does there is learned. K and the age curve are assumptions.
      if (SOC.infantPull > 0 && a.sp === 0 && a.sex && !a.asleep && !(a.borne > 0) && !a.preg && a.age > S.mat / 3 && a.age < S.mat * 1.5) {
        const k = SOC.infantPull * clamp((a.age - S.mat / 3) / (S.mat * 2 / 3), 0, 1);
        let bi = null, bd = 9;
        for (let yy = -3; yy <= 3; yy++)
          for (let xx = -3; xx <= 3; xx++) {
            const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
            if (l) for (const q of l) if (q !== a && q.sp === 0 && !q.dead && q.mom !== a && q.age < q.S.mat * q.S.wn && (!SOC.clearLine || noticed(a, q))) { const d = Math.hypot(xx, yy); if (d < bd) { bd = d; bi = { xx, yy }; } }
          }
        if (globalThis.__IH) { const Q = globalThis.__IH; Q.elig = (Q.elig || 0) + 1; if (bi) Q.seen = (Q.seen || 0) + 1; }
        if (bi && bd >= 1) {
          for (let s = 0; s < 8; s++) RF[s] += k * Math.max(0, (MV[s][0] * bi.xx + MV[s][1] * bi.yy) / (bd * Math.hypot(MV[s][0], MV[s][1])));
        }
        if (bi && bd < 1.5) { a.ihT = (a.ihT || 0) + 1; if (globalThis.__IH) globalThis.__IH.steps = (globalThis.__IH.steps || 0) + 1; } // time spent beside others' infants
      }
      // --company (entry 160): a lonely person is drawn back, by an inborn pull, to the place it last saw its own kind (apes and monkeys rejoin their party); a pull, not a command, and gone once it has got there and found no one
      if (SOC.company > 0 && a.cx !== undefined && a.lo > 0.3 && !a.asleep) {
        const dx = dxw(a.cx - a.x),
          dy = a.cy - a.y,
          L0 = Math.hypot(dx, dy);
        if (L0 < 1.5) a.cx = undefined;
        else
          for (let s = 0; s < 8; s++) {
            const L = Math.hypot(MV[s][0], MV[s][1]);
            RF[s] += (SOC.company * a.lo * (MV[s][0] * dx + MV[s][1] * dy)) / (L * L0);
          }
      }
      // --fidelity (entry 190): site fidelity. Each person keeps a slowly moving centre of the places it has been (a mean of its own positions over about SOC.hfTau days) and is drawn back toward it by an inborn pull that grows with the distance (to about 20 squares = 5 km, then flat). Wild apes keep to a home range they know: chimpanzee communities use about 10-40 km2, individual males stay faithful to the area their mother used, mangabeys and others show site fidelity (Lehmann & Boesch 2003; Janmaat et al. 2009, 2013). A pull, not a command; no area is built in: it is the person's own history. Off by default (an assumption: docs/ASSUMPTIONS.md).
      if (SOC.fidelity > 0 && a.sp === 0 && !a.asleep) {
        used('fidelity');
        const hf = a.hf || (a.hf = { x: a.x, y: a.y }),
          al = 1 / (SOC.hfTau * DAY);
        hf.x += dxw(a.x - hf.x) * al;
        hf.y += (a.y - hf.y) * al;
        const dx = dxw(hf.x - a.x),
          dy = hf.y - a.y,
          L0 = Math.hypot(dx, dy);
        if (L0 > 1.5) {
          const f = SOC.fidelity * Math.min(1, L0 / 20);
          for (let s = 0; s < 8; s++) {
            const L = Math.hypot(MV[s][0], MV[s][1]);
            RF[s] += (f * (MV[s][0] * dx + MV[s][1] * dy)) / (L * L0);
          }
        }
      }
      const o = HEAR;
      if (x[o] > 0 && a.kid && !a.kid.gone && a.kid.age < a.kid.S.mat)
        for (let s = 0; s < 8; s++) {
          const L = Math.hypot(MV[s][0], MV[s][1]);
          RF[s] += (3 * x[o] * (MV[s][0] * x[o + 1] + MV[s][1] * x[o + 2])) / L;
        }
    }
    if (a.sp === 0) {
      // Inborn taste, as in newborns: sweet (ripe fruit) and savoury, fatty food (meat, food cooked by
      // fire) make the mouth want more. Bland grass and earthy roots give no such pull: whether they are
      // worth eating, a person has to find out.
      const h = idx(a.x, a.y),
        m = meatAt(a.x, a.y, 0),
        taste = Math.max(fruit[h], COOK[h], m && !rotten(m) ? m.meat : 0);
      if (LW('senses')) {
        // --laws senses (entry 300): taste by property. Sweetness and savouriness of what is in reach, times how much, pull the mouth; bitterness
        // makes it cautious. The same law for every food: a new food tastes as its substance says (laws.js); the brain learns the rest.
        const S = LAWS.subst, Hm = LAWS.species[0],
          fsub = fruitSub(h), // entry 327: this square's own kind of fruit, with its own sweetness, sharpness and bitterness
          good = Math.max(fruit[h] * LV(fsub.sweet) + (FALLEN && SOC.fallenFruit ? FALLEN[h] * LV(fsub.sweet) : 0), COOK[h] * LV(S.nut.umami), m && !rotten(m) ? Math.min(1, m.meat) * LV(S.meat.umami) : 0),
          bit = Math.max(poison[h] && food[h] > 0.05 ? food[h] * LV(S.berry.bitter) : 0, leafy(a, h) ? (YL ? YL[h] : tree[h]) * LV(S.leaf.bitter) : 0, ROOT[h] * LV(S.root.bitter), fruit[h] * LV(fsub.bitter),
            // entry 329 (fixed 21 Dec): the bitter pith was given a bitterness in the laws that nothing read, so chewing Vernonia tasted of
            // nothing and the claim that the taste law pushed them off it was false. Everything bitter in reach is tasted, by its property.
            SOC.medicine && typeof PITH !== 'undefined' && PITH ? Math.min(1, PITH[h] * 3) * LV(S.bitterPith.bitter) : 0);
        // Fixed 20 Dec (entry 310): this had made the pull to eat proportional to how sweet the food was, which on sparse food - most food -
        // left it 5-8 times weaker than before, and starvation nearly tripled over 8 worlds (186 deaths against 65). Hunger is what drives
        // eating; taste only says which food is preferred. A starving animal eats bland roots. So the hunger pull is the same as it always
        // was, gated only on there being something edible in reach, and taste adds a preference on top.
        RF[A_EAT] = taste > 0.05 && !water[h] ? LV(Hm.sweetPull) * hu : 0;
        if (RF[A_EAT] > 0) RF[A_EAT] += LV(Hm.tastePref) * hu * Math.min(1, good / LV(Hm.tasteFull));
        a._bitter = bit;
      } else RF[A_EAT] = taste > 0.05 && !water[h] ? 8 * hu : 0;
      if (SOC.foodChoice) {
        // --food-choice: one pull for every food: hunger, times what the best food here is worth to this ape, and the hungrier it is the less that matters
        const b = water[h] ? null : bestFood(a, h, false), wv = b ? clamp(b.worth, 0, 1.25) : 0;
        RF[A_EAT] = b ? LV(LAWS.species[0].sweetPull) * hu * (wv + (1 - Math.min(1, wv)) * hu) : 0;
      }
      // and hunger alone makes any primate try putting plants in its mouth: a weaker pull, which the
      // gut then rewards or not
      // — but only on plants it could get something from: hominins cannot digest grass (entry 22), so the pull no longer fires
      // on grass alone; before, it drew hungry hominins to chew grass again and again for nothing, and their brains learned that
      // eating does not pay, even on fruit (research log entry 48). --old-plant-pull: the old rule (grass too).
      if (!SOC.foodChoice && !RF[A_EAT] && hu > 0.35 && !water[h] && ((SOC.grassPull && food[h] > 0.1) || ROOT[h] > 0.05 || leafy(a, h) || termReach(a, h))) RF[A_EAT] = 2.5 * (hu - 0.35);
      // --taste-curious K (entry 124; docs/design/colour-eye-and-curiosity.md): a general, inborn, fading pull to try an unfamiliar food where something edible is within reach: scaled by the individual's curiosity,
      // youth (strongest in infants and juveniles, a low adult level by about 8 years), caution (rises with age, fades with each safe taste of that food kind: about 10 tastes; sickness resets it) and fear, and boosted when its mother
      // (or others) visibly ate there. No pull to any particular food or colour; no reward for tasting (the gut and copying teach). Qualitative ranking from the evidence (juvenile with mother eating > juvenile alone >
      // adult with others > adult alone); every strength below is a registered assumption.
      if (SOC.tasteK > 0 && a.sp === 0 && !water[h] && a.age >= S.mat * S.wn) {
        const kind = fruit[h] > 0.05 ? 'fruit' : ROOT[h] > 0.05 ? 'root' : leafy(a, h) ? 'leaf' : termReach(a, h) ? 'insect' : null;
        if (kind) {
          const yrs = a.age / TY,
            youth = clamp(1 - (yrs - 2) / 6, 0.15, 1),
            n = (a.tasted && a.tasted[kind]) || 0,
            caution = clamp(0.2 + 0.5 * Math.min(1, yrs / 8), 0, 0.9) * Math.exp(-n / 10),
            mom = a.mom && !a.mom.dead && a.mom.x === a.x && a.mom.y === a.y && tick - (a.mom.ateT ?? -99) < 8 ? 2 : 1,
            pull = SOC.tasteK * (a.g.c ?? 1) * S.cur * youth * (1 - caution) * (1 - a.fear) * mom * (a.e > 90 ? 0.3 : 1);
          if (pull > 0) RF[A_EAT] += pull;
        }
      }
      // Sexual motivation is inborn: at maturity, hormones make a partner who is ready too attractive (in
      // primates hormones govern the wish to mate more than the ability: Wallen 2001; chimpanzee males seek
      // out females in full swelling, Deschner et al. 2004). A ready adult is drawn toward a ready partner it
      // senses, and to mate when one is beside it. Whom it mates with, and everything else, is still its own.
      if (a.rd && SOC.lust > 0) {
        // --need-pulls (entry 527): one with a ready partner beside it is not drawn off to another over there
        if (SOC.needPulls) used('needPulls:weighed');
        if (SOC.needPulls && x[HB + 3]) used('needPulls:atHand');
        else for (let s = 0; s < 8; s++) RF[s] += SOC.lust * x[s * NCH + 6];
        if (x[HB + 3]) RF[A_MATE] = Math.max(RF[A_MATE], SOC.lust);
      }
    } else if (a.sp !== 3 || x[HB] > 0.05) RF[A_EAT] = 4 * hu * (x[HB] > 0.05 ? 1 : 0);
    if (a.sp !== 3) RF[A_DRINK] = 5 * th * x[HB + 1];
    // Hunger and thirst come first (the owner's principle; mice: hunger overrides thirst, anxiety, fear of predators and
    // the wish for company, most of all when food is within reach — Burnett et al. 2016). With something it can eat or
    // drink right here, the urge to eat or drink grows steeply with need and outweighs the rest; a hunter right beside it
    // still comes first. (Survival drives may be built in, like a brainstem: CLAUDE.md.)
    if (a.sp === 0 && SOC.hungerFirst && !a.asleep) {
      const hh = idx(a.x, a.y),
        mh = meatAt(a.x, a.y, 0),
        canEat = !water[hh] && (fruit[hh] > 0.05 || COOK[hh] > 0.05 || (mh && !rotten(mh) && mh.meat > 0.05) || ROOT[hh] > 0.05 || leafy(a, hh) || (SOC.foodChoice && !!bestFood(a, hh, false)));
      let close = 0;
      for (let s = 0; s < 8; s++) close = Math.max(close, x[s * NCH + 5]);
      if (close < 0.6) {
        if (canEat) RF[A_EAT] += SOC.hungerK * clamp((hu - 0.3) / 0.7, 0, 1) * (SOC.duskNest && ERA === 'hominin' && a.e >= 20 && knows(a) ? 1 - LV(LAWS.nest.hungerYield) * duskK(a) : 1); // --dusk-nest: after dark, eating gives way to settling - but not for a starving body (below 20, the --need-wakes line), which thinks of little else (Burnett et al. 2016)
        if (x[HB + 1]) RF[A_DRINK] += SOC.hungerK * clamp((th - 0.3) / 0.7, 0, 1);
      }
    }
    // --hunger-mate K (entry 218): hunger lowers the wish to mate, in steps, not a cliff: nil while well fed, full at starvation (food deprivation cuts sexual motivation before it cuts performance, and many mammals give up sex for feeding when energy is short: reviews; hamsters, rats; chimpanzee males give up feeding time on mating days)
    if (SOC.hungerMate > 0 && a.sp === 0 && !a.asleep) RF[A_MATE] -= SOC.hungerMate * clamp((hu - 0.3) / 0.7, 0, 1);
    // --mate-ready K (entry 253, off = 0): no wish to mate in a body that is not ready. Readiness (a.rd) already needs energy above 45,
    // water, no pregnancy and no nursing pause; the wish follows the hormones (Wallen 2001), severe real hunger ends a female's receptivity
    // and hunger cuts a male's advances when food is near (mice: Burnett et al. 2019, eLife 8:e44527; hunger overrides other drives,
    // Burnett et al. 2016, Neuron 92:187), and hungry or nursing chimpanzee females do not cycle (Emery Thompson & Wrangham 2008;
    // Thompson, Muller & Wrangham 2012). Before, a hungry adult chose the mating act in about 60% of its waking hungry steps (entry 251
    // record), an act that does nothing when it is not ready. K = how strongly the wish is absent (20: in effect none).
    if (SOC.mateReady > 0 && a.sp === 0 && !a.asleep && !a.rd) RF[A_MATE] -= SOC.mateReady;
    if (SOC.feces > 0 && a.sp === 0 && !a.asleep) {
      // --feces (entry 266): the urge to pass stool is a pull to stop and stay; food on fouled ground is put off (disgust: chimpanzees and
      // bonobos delay or refuse food near faeces, Sarabian et al. 2017, 2018; the strength, 3 at a fully fouled square, is an assumption)
      const u = (a.rect || 0) / stoolBolus(a);
      if (u > 0.6) RF[A_STAY] += 2 * clamp(u - 0.6, 0, 1);
      if (!LW('senses') && DUNG && DUNG[idx(a.x, a.y)] > 5) RF[A_EAT] -= 3 * Math.min(1, DUNG[idx(a.x, a.y)] / 200);
    }
    // --laws senses (entry 295): disgust comes from the smell of decay, whatever gives it off (dung, rotting meat, stale blood or urine), not
    // from a list of things: an inborn aversion to putrid smells puts the hominin off eating there (senses.js; strength in the species tree)
    // --smell-memory (entry 328; the owner, 21 Dec 2026: "when we smell something all the memories flood in"). A scent on the wind brings
    // back what happened the last times this one met it: a kind whose fruit fed it pulls it that way, one that made it ill pushes it off.
    // Nothing is told to it - the memory is only what its own body felt after eating that kind before, kept by scent rather than by place.
    if (SOC.smellMemory && a.sp === 0 && !a.asleep) {
      const sm = smelledHere(a.x, a.y);
      a.smelled = sm ? sm.sub.name : null;
      if (sm) {
        used('smellMemory');
        const mem = (a.noseMem || (a.noseMem = {}))[sm.sub.name];
        if (mem) RF[A_EAT] += clamp(mem, -1, 1) * sm.strength * LV(LAWS.species[0].sweetPull) * 0.5 * hu;
        // and it draws them that way, or warns them off, by how the scent lies on the wind
        a.smellPull = sm.strength * clamp(mem || 0, -1, 1);
      } else a.smellPull = 0;
    }
    if (LW('senses') && a.sp === 0 && !a.asleep) { const pu = putridAt(idx(a.x, a.y), a.x, a.y); if (pu > 5) RF[A_EAT] -= LV(LAWS.species[0].putridAversion) * Math.min(1, pu / 200); }
    if (LW('senses') && a.sp === 0 && a._bitter > 0 && !SOC.foodChoice) RF[A_EAT] -= LV(LAWS.species[0].bitterCaution) * a._bitter; // entry 300: bitter makes the mouth cautious
    // --berry-aversion (entry 156): a person who refuses the red berries is not drawn to eat on that square (else it stood there choosing to eat and starved)
    if (SOC.aversionDays > 0 && a.sp === 0 && a.poisonT !== undefined && tick - a.poisonT < SOC.aversionDays * DAY && poison[idx(a.x, a.y)]) RF[A_EAT] = 0;
    // --starve K (entry 173): a person below SOC.starveAt % energy stops everything but finding and eating food: a strong pull to eat anything edible where it stands, and none to mate, give food away or stand still (hunger overrides the other urges; fasting animals turn sharply to feeding, Koubi et al. 1991; mice: Burnett et al. 2016). A pull, not a command; sleep stays.
    if (SOC.starve > 0 && a.sp === 0 && !a.asleep && a.e < SOC.starveAt) {
      const need = (SOC.starveAt - a.e) / SOC.starveAt,
        hs = idx(a.x, a.y),
        ms = meatAt(a.x, a.y, 0);
      if (!water[hs] && (fruit[hs] > 0.05 || COOK[hs] > 0.05 || (ms && !rotten(ms) && ms.meat > 0.05) || ROOT[hs] > 0.05 || leafy(a, hs) || termReach(a, hs))) RF[A_EAT] += SOC.starve * (0.5 + need);
      RF[A_MATE] -= SOC.starve * need;
      RF[A_GIVE] -= SOC.starve * need;
      RF[A_STAY] -= SOC.starve * need;
    }
    if (a.sp === 2) RF[A_ATK] = (5 + (SOC.huntPull ? 7 * (1 - SOC.atkFixed) : 0)) * hu * x[HB + 2]; // the hungry part of the pull to attack (A32)
    // diagnostics only (entry 412): every meeting of an awake hunter with a hominin within one square, by hunter, hominin and day - recording
    if (globalThis.__ENC && a.sp === 2 && !a.asleep)
      for (let yy = -1; yy <= 1; yy++)
        for (let xx = -1; xx <= 1; xx++) {
          const l = G[idx(wx(a.x + xx), clamp(a.y + yy, 0, H - 1))];
          if (l) for (const o of l) if (o.sp === 0 && !o.dead && !o.gone) { const k = a.id + ':' + o.id + ':' + ((tick / DAY) | 0); if (!globalThis.__ENC[k]) globalThis.__ENC[k] = { hunter: a.S.n, day: (tick / DAY) | 0, asleep: o.asleep ? 1 : 0, up: o.up ? 1 : 0, tried: 0, killed: 0, struck: 0 }; }
        }
    // --hurt-retreat (entry 412): an animal hurt by another backs away from it. Withdrawal from what injures is inborn in mammals (the
    // nociceptive withdrawal reflex, present from birth: Sherrington; reviews), and predators avoid prey that fights back: baboon males'
    // retaliation deters leopards, killing them in 4 of 11 recorded cases (Cowlishaw 1994, Behaviour 131), Tai chimpanzees chased leopards
    // off 9 times (Boesch 1991), and leopards met by alarm calls left sooner and gave up hunting there (Zuberbuhler, Jenny & Bshary 1999,
    // Ethology 105). So a hunter struck by a hominin within the last hour feels a pull away from where the blow came from, and against
    // attacking, as strong as its pain (painA, 0-1) times 3, the strength of the other inborn pulls (an assumption). A pull: a starving hunter
    // may still choose to stay.
    if (SOC.hurtRetreat && a.sp === 2 && !a.asleep) used('hurtRetreat:weighed'); // checked for every awake hunter (tests/features-really-run: rare by nature)
    // --charge-retreat (entry 414): a hunter charged by hominins backs off the same way, as strongly as the weight that came at it against its
    // own (h.threat, 0-1): at Mpala leopards kept away from baboons by day - baboons, not leopards, made most changes in distance (Brown index
    // 10) - and one leopard moved fast away after baboons may have chased it (Isbell et al. 2018, pp. 4-6); leopards met by alarm calls left
    // sooner (Zuberbuhler et al. 1999). The pull lasts an hour, as the hurt one does.
    if (SOC.chargeRetreat && a.sp === 2 && !a.asleep) used('chargeRetreat:weighed');
    // --surprise (entry 420): a stalker that was spotted moves elsewhere (FitzGibbon 1994: detected cheetahs left to find less wary prey), a pull
    // away from where its spotter was, for an hour, at 3 - the strength of the other inborn pulls (an assumption)
    if ((SOC.surprise || SOC.alarmCall) && a.sp === 2 && a.S.stalk && !a.asleep) {
      if (SOC.surprise) used('surprise:weighed');
      if (a.spotT !== undefined && tick - a.spotT <= 4) {
        const dx = dxw(a.x - a.spotX), dy = a.y - a.spotY, L0 = Math.hypot(dx, dy), k = 3 * (a.spotK ?? 1); // --roost-hunt: as strong as the chance that what saw it gets away
        RF[A_ATK] -= k;
        if (L0 > 0) for (let s = 0; s < 8; s++) RF[s] += (k * (MV[s][0] * dx + MV[s][1] * dy)) / (Math.hypot(MV[s][0], MV[s][1]) * L0);
      }
    }
    const thr = SOC.chargeRetreat && a.sp === 2 && a.threatT !== undefined && tick - a.threatT <= 4 ? a.threat || 0 : 0;
    if (SOC.hurtRetreat && a.sp === 2 && !a.asleep && ((a.hurtT !== undefined && tick - a.hurtT <= 4 && (a.painA || 0) > 0.05) || thr > 0.05)) {
      used('hurtRetreat');
      const k = 3 * Math.max(a.hurtT !== undefined && tick - a.hurtT <= 4 ? a.painA || 0 : 0, thr), dx = dxw(a.x - a.hurtX), dy = a.y - a.hurtY, L0 = Math.hypot(dx, dy);
      RF[A_ATK] -= k;
      if (L0 > 0) for (let s = 0; s < 8; s++) RF[s] += (k * (MV[s][0] * dx + MV[s][1] * dy)) / (Math.hypot(MV[s][0], MV[s][1]) * L0);
      else for (let s = 0; s < 8; s++) RF[s] += k * 0.5;
    }
    // The satiety brake (entry 92; --no-full-brake: none): a full stomach damps the urge to attack, as a gorged cat lets prey pass and a
    // bigger meal delays a leopard's next kill (Wilmers et al. 2017). Felt hunger is scaled to the long store, so it hardly falls after a
    // meal; this pull is keyed to the stomach. Its size borrows the hungry pull's (SOC.fullBrake 12, an assumption tested 6 and 24).
    if (a.sp === 2 && SOC.fullBrakeOn && gutOn(a)) RF[A_ATK] -= SOC.fullBrake * Math.max(gutFill(a), SOC.huntRecord ? clamp((a.e - LV(LAWS.hunt.reserveFrom)) / (100 - LV(LAWS.hunt.reserveFrom)), 0, 1) : 0) * x[HB + 2]; // --hunt-record: what the body has laid by says enough as well as the stomach
    // --stay-by-kill (entry 458): a hunter with meat left over keeps to it. Before, the only pull back to a kill was hunger's, so a fed
    // leopard walked off: 18% were beside their kill a day later, 4% ever came back to eat, and 27% of the meat went to birds and rot (601
    // kills). Real ones stayed within 200 m of a medium-sized kill about 52 hours (SD 32; collared Persian leopards, Movement Ecology 2020) and
    // feed on it for days (Balme et al. 2017). A pull toward the place, and to rest there, as strong as what is left is worth to it (the meals
    // left, up to one stomachful), times SOC.stayByKill - 3, the strength of the other inborn pulls (an assumption); once there, to eat again
    // as its stomach empties. It knows what is left only by having been beside it. Which kind it is does not matter: a pack that finishes its
    // kill has nothing to keep to. A pull, not a command: thirst, fear and what it has learned still count.
    if (SOC.stayByKill > 0 && a.sp === 2 && !a.S.omni && !a.asleep && gutOn(a) && a.mf) {
      const dx = dxw(a.mf.x - a.x), dy = a.mf.y - a.y, L0 = Math.hypot(dx, dy);
      if (L0 < 1.5) { const m = meatAt(a.mf.x, a.mf.y, 2); a.mfKg = m && m.kgU ? m.meat * unitKg(a, m) : 0; }
      used('stayByKill:weighed');
      const k = SOC.stayByKill * Math.min(1, (a.mfKg || 0) / gutCap(a));
      if (k > 0) {
        used('stayByKill');
        if (L0 > 0) for (let s = 0; s < 8; s++) RF[s] += (k * (MV[s][0] * dx + MV[s][1] * dy)) / (Math.hypot(MV[s][0], MV[s][1]) * L0);
        else { RF[A_STAY] += k; RF[A_EAT] += k * (1 - gutFill(a)); }
      }
    }
    // Plant-eaters flee too (entry 84; the owner, 14 Nov 2026: "in the real world everyone hides and runs"). Before, only hominins had
    // an inborn pull away from a hunter; a herd stayed put 95–97% of the time with a hunter beside it or among it (measured). Prey are
    // born ready to fear and flee, and experience sharpens it (predator-naive moose regain full responses within a generation of losing
    // calves: Berger et al. 2001): the same pull and strength as hominins' — away from a hunter seen in a direction, and, with an awake
    // hunter in its own square (seen, smelled, heard), a pull to bolt any way. A pull, not a command: the brain can learn otherwise.
    // --no-prey-flight: the old rule (only the inborn weight in the starting network)
    if (a.sp === 1 && SOC.preyFlight && !a.asleep) {
      const wary = (young ? 2.5 : 1.5) * (0.5 + a.fear);
      for (let s = 0; s < 8; s++) {
        const p = x[s * NCH + 5];
        if (p > 0.1) {
          RF[s] -= wary * p;
          RF[(s + 4) % 8] += wary * p;
        }
      }
      const here = G[idx(a.x, a.y)];
      if (here && here.some((o) => o.sp === 2 && !o.dead && !o.asleep)) for (let s = 0; s < 8; s++) RF[s] += wary;
    }
    // When tired, land animals instinctively look for a safe place to sleep before they drop off —
    // chimpanzees build a nest in the trees every evening. A gentle pull toward cover and toward their
    // own kind and family, away from danger, and no settling down to sleep in the water.
    // --dusk-nest: wild chimpanzees nest at sunset, not when worn out (LAWS.nest). The light sends it up a tree.
    if (SOC.duskNest && a.sp === 0 && ERA === 'hominin' && SOC.trees && !a.asleep && !a.up && knows(a)) {
      const d = duskK(a);
      if (d > 0) {
        used('duskNest');
        const pl = LV(LAWS.nest.pull) * d;
        if (tree[idx(a.x, a.y)] >= SOC.treeMin) RF[A_CLIMB] += pl;
        else for (let s = 0; s < 8; s++) RF[s] += pl * x[s * NCH + 12];
      }
    }
    // --falls-caused: where it sits in its tree is its own choice (A_CLIMB, up a tree, moves it between the crotch and out on the limb). One
    // who knows (a founder) is drawn in to the crotch for the night, at the same strength as the dusk pull up the tree: knowledge, not a reflex.
    if (SOC.duskNest && SOC.fallsCaused && SOC.realTrees && a.sp === 0 && ERA === 'hominin' && !a.asleep && a.up && a.inTree && !heldWhenSlack(a) && knows(a)) {
      const d = duskK(a);
      if (d > 0) { RF[A_CLIMB] += LV(LAWS.nest.pull) * d; used('fallsCaused:pullIn'); }
    }
    if (a.sp !== 3 && !a.asleep && a.sl > 0.45) {
      const kn = knows(a),
        k = (a.sl - 0.45) * 3,
        own = a.sp === 1 ? 3 : a.sp === 0 ? 4 : 5,
        // in the rain or the cold, cover and company matter much more (people have no fur; hairy hominins feel it as
        // other furred animals do: SOC.hairy)
        wet = RAIN[idx(a.x, a.y)] > 0.002 ? (a.sp === 0 && !(SOC.hairy && ERA === 'hominin') ? 2.5 : 1.6) : 1,
        chill = 1 + a.cold,
        kin = SOC.restOwn && a.sp === 2 ? ownKindNear(a) : null; // --rest-own-kind: see ownKindNear
      for (let s = 0; s < 8; s++)
        RF[s] +=
          k *
          ((kn ? 1.4 * wet * x[s * NCH + 12] : 0) + // --founders-know: where cover is, is knowledge
            1.2 * chill * (a.besideFam ? 0 : x[s * NCH + 7]) + // those it wants near are already here: no pull to leave them for others (entry 521)
            0.8 * chill * (kin ? kin[s] : a.besideOwn ? 0 : x[s * NCH + own]) -
            1.5 * x[s * NCH + 2]);
      const here = idx(a.x, a.y);
      // apes settle for the night up a tree: under a big one, a pull to climb it first
      if (a.sp === 0 && ERA === 'hominin' && SOC.trees && !a.up && tree[here] >= SOC.treeMin && kn) RF[A_CLIMB] += 2 * k * SOC.nestPull; // a tree to sleep in: knowledge
      if (SOC.fallsCaused && SOC.realTrees && a.sp === 0 && a.up && a.inTree && !heldWhenSlack(a) && kn) RF[A_CLIMB] += 2 * k * SOC.nestPull; // --falls-caused: the crotch to sleep in, the same knowledge
      // --water-camp (entry 322; the owner asked why they do not shelter near the river): a place to settle for the night was judged by tree
      // cover and company alone - water counted for nothing. Primates in dry habitats sleep close to drinking water, and savanna chimpanzees
      // sleep in the valley forests where water pools through the dry season. So water in sight now counts toward a place being worth
      // settling, as cover and company already do.
      // Measuring only (entry 323): how far is the nearest water from where it chose to settle, against how far water is from an average
      // square of the valley? If hominins LEARN to bed down near water, this falls below 1 with no pull at all - and then the pull below is
      // not needed. Nothing here changes the world.
      if (globalThis.__CAMP && a.sp === 0 && !a.asleep) {
        // kept apart, so we can see whether those born here take up the habit of those who had it (entry 323)
        const Q = globalThis.__CAMP, who = a.found ? 'elder' : 'bornHere';
        let near = 99;
        for (const [dx, dy, d] of OFF) { if (d > 12) break; const X = a.x + dx, Y = a.y + dy; if (inb(X, Y) && drinkable(idx(X, Y))) { near = d; break; } }
        if (drinkable(here)) near = 0;
        Q[who + 'N'] = (Q[who + 'N'] || 0) + 1;
        Q[who + 'Sum'] = (Q[who + 'Sum'] || 0) + Math.min(near, 13);
        Q.n = (Q.n || 0) + 1; Q.sum = (Q.sum || 0) + Math.min(near, 13);
      }
      let safe = cover(here) > 0.4 ? 1 : 0;
      // Only those raised before this world began (the founders, who carry what an ape upbringing taught them: entry 312) have this as a
      // habit. Anyone BORN here gets nothing: children bed down beside their mothers, so they are simply there when it happens, feel the
      // easier morning, and may learn it themselves - or may not, which is then a finding about the mind, not something we handed them.
      if (SOC.waterCamp && a.sp === 0 && a.found && !a.raw) {
        used('waterCamp');
        let wNear = drinkable(here) ? 1 : 0;
        for (let s = 0; s < 8 && wNear < 1; s++) wNear = Math.max(wNear, x[s * NCH]);
        if (wNear > 0.3) RF[A_SLEEP] += LV(LAWS.illness.waterCampPull) * k * wNear;
      }
      if (a.besideOwn) safe = 1; // company in its own square (entry 521); an infant in her arms makes nobody safer
      for (let s = 0; s < 8 && !safe; s++) if (x[s * NCH + 7] > 0.6 || (kin ? kin[s] : x[s * NCH + own]) > 0.6) safe = 1;
      RF[A_SLEEP] += safe ? 2 * k : 0;
      if (water[here] && !river[here] && !iced(here)) RF[A_SLEEP] -= 6;
    }
    // Inborn in every mammal, people included: a hungry body is drawn toward food it can see, a thirsty
    // one toward fresh water, and the sight of a big hunter makes it shy away — all the more in a child,
    // or when already afraid. (What counts as food, and which way to go about getting it, still has to
    // be learned.)
    if (a.sp === 0 && !a.asleep) {
      const thr = (v) => clamp((v - 0.3) / 0.7, 0, 1),
        wary = (young ? 2.5 : 1.5) * (0.5 + a.fear) * temper(a);
      // Seeking food and eating it are two phases, as in every animal: once food it likes is in reach (fruit,
      // fresh meat, cooked food — or, when hungry, roots it has found it can dig), the urge to go looking
      // elsewhere stops and the urge to eat takes over (appetitive and consummatory behaviour).
      const hh = idx(a.x, a.y),
        mh = meatAt(a.x, a.y, 0),
        atHand = !water[hh] && (fruit[hh] > 0.05 || COOK[hh] > 0.05 || (mh && !rotten(mh) && mh.meat > 0.05) || (hu > 0.35 && ROOT[hh] > 0.05)),
        // The refeeding signal: late in a fast, below a critical reserve, animals turn sharply to finding food — fasting rats
        // about ten times more active (Koubi et al. 1991), emperor penguins leave their eggs to go and feed before reserves
        // are lethal (Robin et al. 1998) — once about 80% of fat reserves are gone, in rats and birds alike (reviews). Below
        // that level (20% of the store) the urge to search doubles (the doubling is an assumption: docs/ASSUMPTIONS.md).
        seek = atHand ? 0 : 2.5 * SOC.seekGain * thr(hu) * (SOC.refeed && a.e < SOC.refeedAt ? 2 : 1);
      // --give-up (27 Dec 2026, off): fed up with a spot that has stopped paying, it is pushed off it - less pull to eat here, more to move.
      // --thirst-fast (entry 464): a dry body goes off its food, in proportion to how dry it is, so eating gives way to finding water. Ours did the
      // opposite: thirsty apes ate 35% of their waking steps against 23% when watered, and died under a kilometre from water they remembered.
      if (SOC.thirstFast && a.sp === 0) {
        used('thirstFast:weighed');
        if (RF[A_EAT] > 0 && th > 0.3) { used('thirstFast'); RF[A_EAT] *= 1 - LV(LAWS.hunger.thirstCut) * thr(th); }
      }
      { const gu = giveUpOf(a); if (gu > 0) { const P = LV(LAWS.forage.giveUpPull) * gu; RF[A_EAT] -= P; for (let s = 0; s < 8; s++) RF[s] += P; } }
      // --hunger-search K (entry 216; the owner, 9 Dec 2026: a hungry hominin whose learnt path fails should search around, not give up): hungry, with no food in sight and none under foot, keep going the way it was going
      // (directional persistence: hungry animals search harder and further, and switch between wide and local search by what they meet; reviews, Movement Ecology 2013; vultures: non-monotonic). A pull, not a command.
      if (SOC.hungerSearch > 0 && !atHand && hu > 0.3 && a.act >= 0 && a.act <= 7) {
        let seen = 0;
        for (let s = 0; s < 8; s++) seen = Math.max(seen, x[s * NCH + 1]);
        if (seen < 0.05) RF[a.act] += SOC.hungerSearch * thr(hu);
      }
      // --water-recall K (entry 267, off = 0): the inborn pull toward water extends to water remembered, not only water seen: a thirsty
      // mammal travels to water it knows (elephants and baboons walk to known waterholes; Altmann & Altmann 1970; Foley et al. 2008).
      // Where the water is must still be learned by seeing it; K (2.5, the pull toward water in sight) is the same size.
      let wsee = 0;
      for (let s = 0; s < 8; s++) wsee = Math.max(wsee, x[s * NCH]);
      // --thirst-search K (entry 351; the owner, 24 Dec 2026, after asking whether a primate remembers the ground it has already covered).
      // The thirst twin of --hunger-search, which had no twin at all: a thirsty person with no water in sight and none underfoot keeps
      // walking the way it was going, instead of milling about. Entry 350 measured ours walking 1.59 km of path a day to end up 0.58 km
      // from where they woke, and dying of thirst 1.77 km from a river.
      // MEASURED: savanna baboons at Issa travel 3.01 km a day in the dry season against 1.06 in the wet - 2.8 times further. Tsavo
      // elephants' dry-season paths are "less tortuous, with longer step lengths and stronger directionality toward water" over 5-15 km
      // scales, and Kruger elephants' movement toward water is "highly directed".
      // WHAT THIS DELIBERATELY IS NOT. The elephant studies read that straightness as the animals KNOWING where water is, not sensing it
      // ahead - one is titled "...Suggest That They Have Information on the Location of Dispersed Water Sources". So this adds no pull
      // toward unseen water (that is --water-recall, which needs a place already found), and no memory of ground searched and found dry.
      // Avoiding where you have already been is documented in roe deer (revisit half-life about 5.6 days) and in rats, but NOT in any
      // primate, and wapiti show no avoidance at all; the primate literature shows the opposite kind of memory - remembering where food IS,
      // for up to three years (Janmaat, Ban & Boesch 2013). Remembering an absence is a harder job than remembering a presence, and these
      // are ape-sized brains, so it is not given to them. Finding the first water stays luck. This only stops the search being a circle.
      const thw = SOC.stayClose && a.kidTh > th ? a.kidTh : th; // the thirst that sends it walking: its own, or the child's it hears crying (--stay-close)
      if (thw > th && thw > 0.3) used('stayClose:kidThirst');
      if (SOC.thirstSearch > 0 && thw > 0.3 && wsee < 0.05 && a.act >= 0 && a.act <= 7 && !water[idx(a.x, a.y)]) {
        used('thirstSearch');
        RF[a.act] += SOC.thirstSearch * thr(thw);
      }
      // --water-camp (entry 322): in dry periods a chimpanzee's range contracts around a fallback water source, every core area holding one.
      // So when the land is dry and it remembers water it cannot see, there is a pull back toward it BEFORE thirst sets in - a pull, not a
      // leash, weighed against hunger and everything else like any other.
      const dryTether = SOC.waterCamp && a.sp === 0 && a.found && !a.raw && a.mw && wsee < 0.05 && typeof MOIST !== 'undefined' && MOIST && MOIST[idx(a.x, a.y)] < LV(LAWS.illness.dryTetherSoil) ? LV(LAWS.illness.dryTetherPull) : 0;
      // --thirst-journey (entry 465): one thirst, one pull. Beside water it draws an ape to drink with 5 x thirst + hungerK x need; the walk to water it
      // remembers got 2.5 x need, so thirsty apes sat, slept and died with water they saw or knew under a kilometre off. Now the walk is felt as strongly as the drink.
      if (SOC.thirstJourney && a.sp === 0) used('thirstJourney:weighed');
      const journey = SOC.thirstJourney && a.sp === 0 && (wsee >= 0.05 || a.mw) && thw > 0.3 && !x[HB + 1],
        jPull = journey ? (5 * thw + SOC.hungerK) * thr(thw) : 0; // toward the best water in sight, or, with none in sight, the water it remembers
      if (journey) used('thirstJourney');
      const recall = (SOC.waterRecall > 0 && wsee < 0.05 && a.mw && thw > 0.3 ? (journey ? jPull : SOC.waterRecall * thr(thw)) : 0) + dryTether,
        rmx = recall ? dxw(a.mw.x - a.x) : 0, rmy = recall ? a.mw.y - a.y : 0, rmd = Math.hypot(rmx, rmy) || 1;
      // --danger-places: shying away from where it was frightened, as from a hunter in sight (the same inborn escape and the same weight,
      // wary): each remembered place within 4 squares pushes it the other way, by its strength and by how near it is
      if (SOC.dangerPlaces && a.td && a.td.length) {
        for (const o of a.td) {
          const ox = dxw(o.x - a.x), oy = o.y - a.y, od = Math.hypot(ox, oy);
          if (od > 4) continue;
          const p = o.s * (1 - od / 5);
          if (od < 0.5) continue; // standing on it: no way is 'away' (the unease itself is in the senses)
          for (let s = 0; s < 8; s++) { const c = (MV[s][0] * ox + MV[s][1] * oy) / (od * Math.hypot(MV[s][0], MV[s][1])); RF[s] -= wary * p * c; }
          used('dangerPlaces:shy');
        }
      }
      for (let s = 0; s < 8; s++) {
        RF[s] += seek * x[s * NCH + 1] + (journey && wsee >= 0.05 ? (jPull * x[s * NCH]) / wsee : SOC.needPulls && x[HB + 1] ? 0 : 2.5 * thr(thw) * x[s * NCH]) + (recall ? recall * Math.max(0, (MV[s][0] * rmx + MV[s][1] * rmy) / (rmd * Math.hypot(MV[s][0], MV[s][1]))) : 0);
        const p = x[s * NCH + 5];
        if (p > 0.1) {
          RF[s] -= wary * p;
          RF[(s + 4) % 8] += wary * p;
        }
      }
      if (SOC.urine && a.sp === 0 && a.bl > 0.6 * bladderCap(a)) RF[A_STAY] += 2 * clamp(a.bl / bladderCap(a) - 0.6, 0, 1); // --urine: the urge pulls to stop
      // and, afraid, it makes for cover — trees, a cave — when a hunter is in sight: vervet monkeys hearing a leopard
      // alarm run into the trees (Seyfarth, Cheney & Marler 1980); baboons and chimpanzees climb away from lions. The
      // escape is inborn, but whom to fear is learned, fast, from pain and from others' fear (monkeys: Mineka, Öhman),
      // so it goes with its fear. (Climbing up, below, is the hominins' own: a body still built for it.)
      if (SOC.flight && a.fear > 0.25) {
        let pmax = 0;
        for (let s = 0; s < 8; s++) pmax = Math.max(pmax, x[s * NCH + 5]);
        if (pmax > 0.1) {
          for (let s = 0; s < 8; s++) RF[s] += wary * pmax * x[s * NCH + 12];
          // under a big tree, a pull to climb it; up one, a pull to stay (the brain may still choose otherwise)
          // --falls-caused: up a tree, climbing moves it along the tree, so the escape pull is to go out along the limb from the crotch (away
          // from the trunk a hunter climbs) and, once out, to stay there
          if (ERA === 'hominin' && SOC.trees) RF[A_CLIMB] += (a.up ? (SOC.fallsCaused && SOC.realTrees && a.inTree && heldWhenSlack(a) ? 1 : -1) : 1) * wary * pmax * (a.up || tree[idx(a.x, a.y)] >= SOC.treeMin ? 1 : 0);
        }
      }
      // --life-first (entry 478; the owner, 30 Dec 2026: "they are still not scared for their life ... even animals do that"). The pull above came to about 0.4 with a
      // hunter in clear view, against 1-2 for eating and walking on, so an ape under a tree climbed 7% of the time. Defence is inborn and comes before other wants the
      // nearer the danger. Afraid with a hunter in view: up a tree if one is here, out along the limb or staying once up; with none here, toward trees and away.
      if (SOC.lifeFirst && a.sp === 0) {
        used('lifeFirst:weighed');
        let pm = 0;
        for (let s = 0; s < 8; s++) pm = Math.max(pm, x[s * NCH + 5]);
        if (pm > 0.1 && a.fear > 0) {
          used('lifeFirst');
          const k = LV(LAWS.fright.defend) * Math.min(1, a.fear / LV(LAWS.fright.alarmed));
          if (a.up) { if (SOC.fallsCaused && SOC.realTrees && a.inTree && heldWhenSlack(a)) RF[A_CLIMB] += k; else { RF[A_STAY] += k; RF[A_CLIMB] -= k; } }
          else if (ERA === 'hominin' && SOC.trees && tree[idx(a.x, a.y)] >= SOC.treeMin) RF[A_CLIMB] += k;
          else for (let s = 0; s < 8; s++) RF[s] += k * (x[s * NCH + 12] - x[s * NCH + 5] / pm + x[((s + 4) % 8) * NCH + 5] / pm) / 2;
        }
      }
      // and a grown person with food in its belly is moved to feed a hungry child close by: its own young
      // most, then its family's, and any child of the band only as far as its care for others' young reaches
      if (a.e > 45 && !young)
        for (let yy = -1; yy <= 1; yy++)
          for (let xx = -1; xx <= 1; xx++) {
            const l = G[idx(wx(a.x + xx), clamp(a.y + yy, 0, H - 1))];
            if (l)
              for (const o of l) {
                const c = o.e < 50 ? careFor(a, o) : 0;
                if (c > 0) RF[A_GIVE] = Math.max(RF[A_GIVE], 3 * (1 - o.e / 50) * c);
              }
          }
      // A child stays close to those who care for it (attachment, inborn in human and other primate young:
      // Bowlby): a small child to its mother — or, if she is gone or out of sight, to the nearest grown person
      // of its band — and an older child at least within reach of the band. The pull grows with the distance
      // and with fear. Alone, with nobody near, it is drawn toward any people it can see.
      // --nest-share (entry 411) also closes a GAP found 27 Dec 2026: this pull ran only for WEANED children (!baby: from about 4 years), and
      // a baby is carried only to SOC.carryAge (2 years), so a child of 2-4 had no pull toward its mother at all. Eo, aged 2.9, was killed
      // asleep alone on the ground (entry 410). Unweaned chimpanzees travel with their mother and share her nest until weaning at 3-5 years.
      if (young && (!baby || (SOC.nestShare && !carried(a))) && SOC.care) {
        const yrs = a.age / TY,
          m = a.mom && !a.mom.gone && !a.mom.dead ? a.mom : null;
        let c = null,
          at = null, // where it takes that one to be
          cd = 8;
        const mAt = m && SOC.clearLine ? lastKnown(a, m) : m; // --clear-line: where it last saw or heard her, not where she truly is
        if (mAt) {
          const d = Math.hypot(dxw(mAt.x - a.x), mAt.y - a.y);
          if (d < 8) (c = m), (at = mAt), (cd = d);
        }
        if (!c)
          for (const o of ag)
            if (o.sp === 0 && o !== a && !o.gone && o.age >= o.S.mat && (!SOC.clearLine || noticed(a, o))) {
              const d = Math.hypot(dxw(o.x - a.x), o.y - a.y);
              if (d < cd) (c = at = o), (cd = d);
            }
        if (c) {
          // --keep-close: while it depends on its mother (to about 8) it keeps to her square, not within 250 m to 5 and 750 m after
          const dep = a.age < LV(LAWS.inTree.dependYears) * TY,
            close = SOC.keepClose && c === m && dep ? 0 : yrs < 5 ? 1 : 3,
            k = (yrs < 5 ? 3 : 1.5) * SOC.kidPull * (1 + a.fear) * clamp((cd - close) / 3, 0, 1); // SOC.kidPull: --kid-pull (entry 146), 1 = the old strength
          // --stay-close (entry 525): while it depends on her it is drawn to her in full as soon as it is out of her square, and held from walking off from her by the same pull (pullNear); with its
          // mother gone or not to be found, to the nearest grown one it notices ("if temporarily apart from mothers (or orphaned), juveniles typically remain in the company of other adults":
          // Reddy, Sandel & Dahl 2022). What else it does beside her is its own affair, and thirst, hunger or fear can still be stronger.
          if (SOC.stayClose && dep) {
            used('stayClose:weighed'); used(cd ? 'stayClose:follows' : 'stayClose:holds');
            if (cd) a.kcT = tick;
            pullNear(RF, dxw(at.x - a.x), at.y - a.y, LV(LAWS.company.nearPull) * SOC.kidPull * (1 + a.fear) * spare(hu, th));
            if (spare(hu, th) < 1) used('stayClose:needFirst');
          } else
          if (k > 0) {
            if (SOC.keepClose && close === 0) { used('keepClose:child'); a.kcT = tick; }
            const dx = dxw(at.x - a.x),
              dy = at.y - a.y,
              L = Math.hypot(dx, dy) || 1;
            for (let s = 0; s < 8; s++) RF[s] += (k * (MV[s][0] * dx + MV[s][1] * dy)) / (L * Math.hypot(MV[s][0], MV[s][1]));
          }
        } else if (!a.besideOwn) for (let s = 0; s < 8; s++) RF[s] += 1.5 * x[s * NCH + 4];
        // --nest-share (entry 411): closeness includes height. A child not yet weaned shares its mother's night nest: chimpanzees build their
        // first nests in play at 8-12 months but make their own night nests only after weaning at 3-5 years (wild immature chimpanzee nest
        // studies, Am J Primatol 2025; gorillas likewise nest with the mother until about 3). So when its mother is up a tree in its own square
        // and it is on the ground - or the other way round - the same attachment pull (3, the strength already used for a child under 5) draws
        // it to climb to her. Climbing is still its own act and its own choice.
        const dep = SOC.childTrees ? LV(LAWS.inTree.dependYears) * TY : a.S.mat * a.S.wn; // --child-trees: while it still depends on her (chimpanzees: to about 8), not only to weaning
        if (SOC.nestShare && m && m.x === a.x && m.y === a.y && a.age < dep) used('nestShare:weighed'); // an unweaned child beside its mother: weighed (tests/features-really-run)
        if (SOC.nestShare && m && m.x === a.x && m.y === a.y && !!m.up !== !!a.up && a.age < dep && (a.up || tree[idx(a.x, a.y)] >= SOC.treeMin) && !(SOC.fallsCaused && SOC.realTrees && a.up)) {
          used('nestShare');
          RF[A_CLIMB] += 3 * SOC.kidPull * (1 + a.fear);
        }
      }
    }
    // The withdrawal reflex: everyone pulls away from painful heat without having to learn it, so the
    // heat of flames close by pushes a creature away from them before it is in them.
    if (a.sp !== 3 && x[FIREIN] > 0.15)
      for (let s = 0; s < 8; s++) {
        const f = x[s * NCH + 15];
        if (f > 0.5) {
          RF[s] -= 5 * x[FIREIN];
          RF[(s + 4) % 8] += 5 * x[FIREIN];
        }
      }
    if (a.sp !== 3 && FIRE[idx(a.x, a.y)] > 0.03) RF[A_STAY] -= 4; // standing in fire: move!
    // When too hot, land animals instinctively seek shade and water.
    // --shade-only (entry 304): when too hot, land animals have an inborn pull to a comfortable temperature (an innate behaviour in warm-
    // blooded animals: PMC5503995; the heat-sensing cells respond from birth: PMC1280572). The old rule pulled them toward water as well as
    // shade, but primates do not wallow to cool down: their extra need for water when hot comes through thirst from sweating, already modelled.
    // So with --shade-only only cover pulls. Threshold and strength are registered assumptions (LAWS.illness.heatPull*), tested at both ends.
    { const st = SOC.shadeOnly ? SOC.heatPullStart || LV(LAWS.illness.heatPullStart) : 0.3, k = SOC.shadeOnly ? SOC.heatPullK || LV(LAWS.illness.heatPullStrength) : 3;
      if (a.sp !== 3 && a.heat > st && knows(a)) // --founders-know: WHERE it is cooler is knowledge; the heat itself is felt by all
        for (let s = 0; s < 8; s++) RF[s] += (a.heat - st) * k * (1.5 * x[s * NCH + 12] + (SOC.shadeOnly ? 0 : x[s * NCH])); }
    // the brain grows through childhood, and prunes unused connections from then until fully adult
    a.nh = grownUnits(a);
    if (!a.found && a.age % DAY === a.id % DAY && a.age >= S.mat && a.age < S.mat * 1.6) a.pruned += prune(a);
    const V = forward(a.lw, x, a.h, a.z, a.nh, RF, a.zv, RFV, SOC.expect && a.puz > 0 ? 1 / (1 + LV(LAWS.mind.puzzleLoosens) * a.puz) : 1);
    if (globalThis.__RFDBG) a.rfd = Float32Array.from(RF); // diagnostics only (entry 183): the inborn pushes of this step
    // the brain's state now becomes its short-term memory for the next step
    for (let j = 0; j < NM; j++) a.hm[j] = a.h[j];
    const pl = young
      ? S.plast
      : a.age < S.mat * 2.2
        ? S.adl + (1 - S.adl) * Math.max(0, 1 - (a.age - S.mat) / (S.mat * 0.3))
        : S.adl * 0.8;
    // --adaptive-reward (entry 249): what counts as a big moment is judged against this creature's own recent rewards (dopamine neurons
    // scale to the range of rewards expected: Tobler, Fiorillo & Schultz 2005, Science), not a fixed 0.3: three times its average
    // size over about a day, at least 0.02 (an assumption). Off: 0.3, which after real feeding speed no meal reaches (entry 239).
    if (SOC.adaptiveReward && a.sp === 0) a.rAvg = (a.rAvg ?? 0.05) * MOODKEEP + (1 - MOODKEEP) * Math.abs(r);
    const rGate = SOC.adaptiveReward && a.sp === 0 ? Math.max(0.02, 3 * (a.rAvg ?? 0.05)) : 0.3;
    // What its own body did not do it cannot learn from (entry 489). A carried young one's walking and climbing are its mother's: it used to be
    // credited, given the joy of play and made to dream of steps it never took, until "go east" was all Tetevi's brain could choose.
    const ownAct = !a.borneAct;
    if (ownAct && a.has && a.sp !== 3 && Math.abs(r) > rGate) remember(a, lastAct, r, V);
    // the path that led here, replayed backwards at a good surprise (brain.js; research log entry 51; --no-back-replay: none)
    if (SOC.backReplay && a.sp === 0 && a.has) {
      if (ownAct) notePath(a, a.xl, lastAct, r);
      if (r > rGate && a.path) { // (a newborn only ever carried has no path of its own yet)
        // youngsters watching in the same square learn from the whole sequence that led to it (brain.js: copySequence)
        if (SOC.copySeq && !SOC.noPathCopy && S.imit && SOC.copying && (SOC.copyNuts || !(lastAct === A_STRIKE && a.nutT === tick - 1)))
          for (const o of G[idx(a.x, a.y)] || [])
            if (o !== a && o.sp === 0 && !o.asleep && !o.dead && o.has && o.age < o.S.mat && o.age >= o.S.mat * o.S.wn * 0.5)
              copySequence(o, a.path, S.imit * 3 * (o.g.im ?? 1) * Math.min(1, r));
        backReplay(a, V, pl * 0.5);
      }
    }
    if (a.asleep && a.mem.length && tick % 2 === 0) replay(a, pl * 0.5);
    else if (!a.asleep) a.dream = null;
    // stress builds up under fear, pain, hunger and thirst, and fades when things are calm
    // --loss-stress (entry 426): missing and grief raise stress too, as fear and pain do. Infant squirrel monkeys' and rhesus infants'
    // cortisol rises when separated from the mother, more when wholly alone (Coe, Levine and colleagues; Kalin and colleagues); adult
    // baboon females' stress hormones rose in the weeks after a close relative was killed, then fell back as they widened their grooming
    // (Engh et al. 2006, Proc R Soc B 273:707-712). Weight 1 each, as fear's (an assumption). It eases as missing and grief fade.
    const lossS = SOC.lossStress ? (a.miss || 0) + (a.grief || 0) : 0;
    if (lossS > 0.05) used('lossStress');
    a.stress = a.stress * 0.99 + 0.01 * clamp(a.fear + a.painA + (a.e < 20) + (a.w < 20) + lossS, 0, 2);
    if (a.has) {
      // d is the dopamine-like signal: how much better (or worse) things went than it expected
      // Mood (Eldar et al. 2016): a running average of how recent things went against expectation; a good mood makes
      // what happens now feel better, a bad one worse. 0 when switched off.
      if (SOC.mood) r += a.mood || 0;
      const d = clamp(r + GAM * V - a.Vp, -2, 2);
      if (SOC.mood) a.mood = (a.mood || 0) * MOODKEEP + (1 - MOODKEEP) * d;
      // Mood chemicals change how much it learns from this moment: fear makes a bad experience stick
      // (noradrenaline), something new makes it learn faster (a dopamine burst for novelty), and
      // long, heavy stress makes learning worse (cortisol).
      let mod = 1;
      if (d < 0) mod *= 1 + 0.5 * a.fear;
      if (tick - (a.novel ?? -9) < 2) mod *= 1.25;
      else if (SOC.expect && a.puz > 0) mod *= 1 + 0.25 * a.puz; // what breaks its expectation is learned from as something new is (infants: Stahl & Feigenson 2015)
      // a big, unexpected success — a burst of dopamine — makes that moment stick after one try
      if (d > 0.5) mod *= 1 + 3 * Math.min(1, (d - 0.5) / 1.5);
      if (a.stress > 0.5) mod *= 0.7;
      a.da = d;
      a.daAct = lastAct; // which choice this surprise was about (others watching can learn from it: copy what worked)
      a.daNut = lastAct === A_STRIKE && a.nutT === tick - 1; // it was a strike on a nut (for the --no-nut-copying test arm)
      a.lastR = r; // and what visibly came of it (a meal, a hurt): what others can see
      // (honest watching) what others can SEE of the last step: the act if a hand or mouth act, and its result in plain sight: it ate, its blow cracked,
      // dug or cut something (+1), it was hurt (−1), nothing to see (0). Recorded always (no random numbers); read only with --honest-what
      a.visAct = lastAct;
      a.visRes = (lastAct === A_EAT && a.ateT === tick - 1) || (lastAct === A_STRIKE && a.stkOk === tick - 1) || (SOC.childTrees && lastAct === A_CLIMB && a.climbOk === tick - 1) ? 1 : tick - (a.hurtT ?? -9) <= 1 ? -1 : 0;
      a.visT = tick;
      a.mod = mod;
      // The one-try boost and fear make a striking moment shape what the brain does — but its estimate of how good things are
      // learns from good and bad surprises alike: otherwise good surprises count up to four times as much as bad ones and its
      // expectations creep far above what it ever gets (research log entry 49). --boosted-value: the old rule.
      if (SOC.calmValue) learnStep(a, d, pl * mod * (a.g.lr ?? 1), pl * (tick - (a.novel ?? -9) < 2 ? 1.25 : 1) * (a.stress > 0.5 ? 0.7 : 1) * (a.g.lr ?? 1));
      else learnStep(a, d, pl * mod * (a.g.lr ?? 1));
      a.fear = clamp(a.fear * 0.9 + 0.4 * Math.max(0, -d) * temper(a), 0, 1);
      if (SOC.dangerPlaces) dangerNote(a);
      for (let k = 0; k < 9; k++) a.cz[k] = a.cz[k] * 0.995 + Math.abs(a.rk[k]) * Math.abs(d);
    }
    a.V = V;
    let act = SOC.fixedHabit && a.sp === 0 ? fixedHabit(a) : sample(a.z);
    if (globalThis.__FH && a.sp === 0 && a.w < 40) { const F = globalThis.__FH; F['act' + act] = (F['act' + act] || 0) + 1; if (a.asleep) F.wasAsleep = (F.wasAsleep || 0) + 1; } // --fixed-habit-probe (entry 234): diagnostic only, brains bypassed
    const chosen = act;
    // exhausted, the body falls asleep — but not while standing in a lake or the sea: it must get out first
    if (a.sl >= 1 && !wade) act = A_SLEEP;
    if (act === A_SLEEP && !a.asleep && a.sl < 0.45) act = A_STAY;
    // --body-clock (entry 519): sleep has two drives, how tired a body is and what its inner clock says (the two-process model: Borbely 1982; Borbely et al. 2016). Before,
    // only tiredness counted: slept out by about 3 in the morning an ape woke in the dark, tired again, and slept 4 to 5 hours in the day. The clock of a kind awake by
    // day (S.circ > 0) holds its sleep through the dark even when it is rested; by day it does not, and a nap ends with its sleep cycle (below). Pain, thirst, hunger and alarm wake it as before.
    const clocked = SOC.bodyClock && a.sp === 0 && S.circ > 0, holds = clocked && night;
    if (clocked && a.asleep) used('bodyClock:weighed');
    if (holds && a.asleep && a.sl <= 0.08) used('bodyClock');
    if (a.asleep && (a.sl > 0.08 || holds) && a.painA < 0.3 && a.painW < 0.3 && a.hp > 40 && !(SOC.needWakes && a.sp === 0 && (a.e < 20 || a.w < 20))) act = A_SLEEP; // --need-wakes (entry 237): a starving or parched body does not sleep on (CLAUDE.md: hunger and thirst come first)
    // --night-wakings: with nothing alarming seen, heard or felt, a body still short of sleep sinks back (the same bodily rule as the line above, so the
    // same sleep goes on, its cycles too). If it saw a hunter, was hurt or heard a scream, it stays awake and what it does is its own brain's choice.
    if (stirs) {
      const alarmed = dangerCue(a) || (woke && (woke.k === 1 || woke.an === 2 || woke.an === 3)), NW = woke ? null : globalThis.__NW; // woken by a scream, an alarm or a distress call, of any kind. __NW counts the wakings of the sleep cycle only; those by a sound are in __SW
      if (NW) { NW.stirs = (NW.stirs || 0) + 1; if (alarmed) { NW.alarmed = (NW.alarmed || 0) + 1; if (hunterSeen(x)) NW.saw = (NW.saw || 0) + 1; NW['act' + act] = (NW['act' + act] || 0) + 1; } }
      if (alarmed) { used(woke ? 'soundWakes:alarmed' : 'nightWakings:alarmed'); if (a.ev && hunterSeen(x)) a.ev[0] = 'it woke for a moment on day ' + dn + ' and saw a hunter'; }
      else if ((clocked ? night : a.sl > 0.08) && a.painA < 0.3 && a.painW < 0.3 && a.hp > 40 && !(SOC.needWakes && a.sp === 0 && (a.e < 20 || a.w < 20))) { act = A_SLEEP; a.asleep = true; }
    }
    if (wade && act === A_SLEEP) act = A_STAY; // no sleeping standing in a lake or the sea
    if (SOC.duskNest && a.sp === 0 && ERA === 'hominin' && SOC.trees && a.age >= a.S.mat * a.S.wn && knows(a)) {
      // --dusk-nest: at dusk or night, an ape about to drop off under a climbable tree climbs it first
      if (act === A_SLEEP && !a.asleep && !a.up && duskK(a) > 0 && tree[idx(a.x, a.y)] >= SOC.treeMin) { act = A_CLIMB; used('duskNestClimb'); }
      // --dusk-tree (entry 418): about to drop off at dusk or night with no climbable tree here but one in the next square (250 m, a few
      // minutes' walk), it walks to it first - as it already climbs one standing here, and as it gets out of a lake before sleeping. The
      // probe found every grown ape that fell asleep on the ground at night (15 of 15 in 10 days of seed 11) one square from a climbable tree,
      // 9 of them worn out (sleep pressure full), so the bodily reflex dropped them where they stood; real chimpanzees reach a nest tree.
      else if (SOC.duskTree && act === A_SLEEP && !a.asleep && !a.up && duskK(a) > 0 && tree[idx(a.x, a.y)] < SOC.treeMin) {
        let kb = -1;
        for (let k = 0; k < 8; k++) { const X2 = wx(a.x + MV[k][0]), Y2 = a.y + MV[k][1]; if (Y2 >= 0 && Y2 < H && !rock[idx(X2, Y2)] && !water[idx(X2, Y2)] && tree[idx(X2, Y2)] >= SOC.treeMin && (kb < 0 || tree[idx(X2, Y2)] > tree[idx(wx(a.x + MV[kb][0]), a.y + MV[kb][1])])) kb = k; }
        if (kb >= 0) { act = kb; used('duskTreeWalk'); if (globalThis.__DT) globalThis.__DT.walked = (globalThis.__DT.walked || 0) + 1; }
      }
      // and once up at night it keeps the nest: no climbing down to wander, unless hurt, starving or parched
      else if (a.up && !a.asleep && (act < 8 || (SOC.comeDown && (act === A_DRINK || act === A_ATK || act === A_TAKE || act === A_STRIKE || (act === A_EAT && !treeFood(a, idx(a.x, a.y))))) || (act === A_CLIMB && !(SOC.fallsCaused && SOC.realTrees))) && duskK(a) >= 1 && a.painA < 0.3 && a.painW < 0.3 && a.hp > 40 && a.e >= 20 && a.w >= 20 && !(SOC.stayClose && a.kidTh > 0.8)) { act = A_STAY; used('duskNestStay'); } // --stay-close: nor while a child of hers cries, parched
    }
    if (a.whO === 'berries' && x[IB + 16] && hu > 0.4 && act !== A_EAT)
      followed(a, 'berries', 'walked past the red berries, hungry as it was');
    // the voice, alongside what the body does (asleep, it is quiet)
    const vc = a.sp === 0 && !(act === A_SLEEP || a.asleep) ? sampleV(a.zv) : null,
      voice = vc ? vc[0] : 0;
    // with poor vocal control, the mouth does not quite do what the brain meant
    if (vc && voice === 3) {
      const ctl = vocalCtl(a);
      for (let gi = 1; gi < GPT; gi++) if (rnd() > ctl) vc[gi] = (rnd() * VG[gi][1]) | 0;
    }
    a.pt = vc && vc[GPT] > 0 ? vc[GPT] - 1 : -1; // pointing this way (a direction 0 … 7), or not
    if (a.pt >= 0) {
      a.ptT = tick;
      did(a, 'point');
      if (!firsts.point) {
        firsts.point = 1;
        log(a.name + ' pointed, for the first time anyone has.');
      }
    }
    a.voice = voice;
    a.vc = vc;
    a.borneAct = (act < 8 || act === A_CLIMB) && !!carried(a);
    if (act === chosen && !a.borneAct) trace(a, act, vc);
    else fadeTraces(a);
    a.Vp = V;
    a.has = true;
    a.act = act;
    if (SOC.expect && a.sp !== 3) beforeAct(a);
    if (globalThis.__HUN && a.sp === 0 && !a.asleep && a.age >= a.S.mat && a.e < 50) { const M = globalThis.__HUN, q = a.sex ? 'f' : 'm'; M[q + 'Steps'] = (M[q + 'Steps'] || 0) + 1; if (act === A_EAT) M[q + 'Eat'] = (M[q + 'Eat'] || 0) + 1; else if (act >= 0 && act <= 7) M[q + 'Move'] = (M[q + 'Move'] || 0) + 1; else if (act === A_MATE) M[q + 'Mate'] = (M[q + 'Mate'] || 0) + 1; else M[q + 'Other'] = (M[q + 'Other'] || 0) + 1; } // diagnostics only (entry 215): what hungry adults do; no effect on worlds
    if (globalThis.__HUN && a.sp === 0 && act === A_EAT) { const hh = idx(a.x, a.y), mh = meatAt(a.x, a.y, 0); a._ce = !water[hh] && (fruit[hh] > 0.05 || COOK[hh] > 0.05 || (mh && !rotten(mh) && mh.meat > 0.05) || ROOT[hh] > 0.05 || leafy(a, hh) || (TERM && TERM[hh] > 0.05)) ? 1 : 0; } // diagnostics only (entry 217): was there anything edible under foot when it chose to eat
    if (globalThis.__HUN && a.sp === 0 && act === A_EAT) { const hh = idx(a.x, a.y), mh = meatAt(a.x, a.y, 0); a._ty = COOK[hh] > 0.05 ? 'cook' : poison[hh] && food[hh] > 0.05 ? 'poison' : mh && mh.meat > 0 ? 'meat' : fruit[hh] > 0.05 ? 'fruit' : ROOT[hh] > 0.05 || (SOC.digAct && DUG[hh] > 0.02) ? (SOC.digAct && DUG[hh] > 0.02 ? 'dug' : 'root') : leafy(a, hh) ? 'leaf' : TERM && TERM[hh] > 0.05 ? 'term' : food[hh] > 0.05 ? 'grass' : 'none'; } // diagnostics only (entry 217b): which branch of the eating chain would take this step
    if (globalThis.__MATE && a.sp === 0 && act === A_MATE) { const M = globalThis.__MATE, k = a.sex ? 'f' : 'm'; M[k + 'Att'] = (M[k + 'Att'] || 0) + 1; if (!a.rd) M[k + 'NotReady'] = (M[k + 'NotReady'] || 0) + 1; } // diagnostics only (entry 199): counts mate attempts; no effect on worlds
    a.th = actName(a, act);
    if (a === sel) {
      a.mind = mind(a, act, chosen, RF);
      a.th = mindLine(a, a.mind);
      const tt = actName(a, act);
      if (!a.ts.length || a.ts[0].k !== tt) {
        a.ts.unshift({ k: tt, t: 'Day ' + dn + ', ' + (isNightAt(a.x) ? 'night' : 'day') + ': ' + a.th });
        if (a.ts.length > 6) a.ts.pop();
      }
    }
    if (S.imit && SOC.copying) {
      // Whom to copy, and how much (social learning strategies, Kendal et al. 2018): it picks an elder
      // to watch, its mother first; one that inherited a "copy the successful" bias picks those who are
      // well fed and healthy, and copies a struggling one less. It copies more when it is unsure what
      // to do itself, and one that inherited a bias to follow the crowd leans toward what most of
      // those around it are doing.
      let tch = null,
        bd = 37;
      const pb = SOC.pick ? (a.g.pb ?? 0.5) : 0,
        // --honest-success: "the successful" are those this watcher has SEEN succeed (a Laplace estimate of the results it saw), not their hidden health and energy
        okay = SOC.watchSuccess ? (o) => seenOkay(a, o) : (o) => clamp((o.hp + o.e) / 200, 0, 1),
        seen = new Array(NA).fill(0);
      let nseen = 0;
      const rr = SOC.watchWho ? -1 : Math.round(a.g.v); // --honest-who: the search below is replaced by honestTeacher
      if (SOC.watchWho) {
        const ht = honestTeacher(a, act, seen);
        tch = ht.tch;
        nseen = ht.n;
      }
      for (let dy = -rr; dy <= rr; dy++)
        for (let dx = -rr; dx <= rr; dx++) {
          const X = a.x + dx,
            Y = a.y + dy;
          if (!inb(X, Y)) continue;
          const l = G[idx(X, Y)];
          if (!l) continue;
          for (const o of l) {
            if (
              o === a ||
              o.sp !== a.sp ||
              o.asleep ||
              !o.has ||
              (o !== a.mom && o.age < o.S.mat) ||
              o.age <= a.age
            )
              continue;
            seen[SOC.watchWhat ? (VIS_ACT.has(o.visAct) && o.visT === tick ? o.visAct : A_SLEEP) : o.act]++;
            nseen++;
            const dd = dx * dx + dy * dy + (o === a.mom ? -30 : 0) - 8 * pb * okay(o); // the successful are preferred among those close enough to watch well
            if (dd < bd) {
              bd = dd;
              tch = o;
            }
          }
        }
      if (tch && tch.act !== A_SLEEP) {
        let ent = 0;
        for (let k = 0; k < NA; k++) if (a.z[k] > 1e-6) ent -= a.z[k] * Math.log(a.z[k]);
        const unsure = SOC.pick ? ent / Math.log(NA) : 0.85,
          rate =
            S.imit *
            needQuiet(a) *
            (young ? 3 : 1) *
            (a.g.im ?? 1) *
            (1 - pb + 2 * pb * okay(tch)) *
            // most minds are fairly unsure most of the time (median 0.86 of the most unsure possible),
            // so that is the usual amount of copying: more when lost, much less when it knows what it wants
            clamp((unsure - 0.45) / 0.4, 0.2, 1.4);
        let maj = -1;
        for (let k = 0; k < NA; k++) if (seen[k] > nseen / 2 && nseen >= 3 && k !== A_SLEEP) maj = k;
        const cf = SOC.pick && maj >= 0 && maj !== tch.act ? (a.g.cf ?? 0.3) : 0;
        if (SOC.copyWorked) {
          // Copy what worked (research log entry 52): what the elder did last and how it turned out for it — better than it
          // expected: copy it; worse: learn to avoid it; as expected: learn little. Young chimpanzees peer closely at
          // experienced group members, mostly their mothers, and about 60% of it is about food (Budongo: Schuppli et al., Max
          // Planck 2026). Before, it copied whatever the elder was doing, however it turned out, in its own place — so watching
          // a mother eat fruit taught it to "eat" on bare ground. How others use their voice is copied as before.
          // Peering is close: young chimpanzees watch from within reach. A choice is copied only from an elder in the same
          // square (the closest Genesis has), where the youngster's situation is the elder's; from further away, copying "eat"
          // taught it to eat where there was nothing (entry 52). --copy-far: from anyone in sight.
          // By what visibly came of it for the elder — a meal, a hurt — not by its hidden surprise: a skilled elder is rarely
          // surprised, so copying by surprise passed on almost nothing it knew well (second review, finding 3; entry 57). A good
          // meal (a reward of about 0.3, the level of a striking memory) counts fully; the 0.3 is an assumption.
          // --copy-by-surprise: the old rule.
          // --honest-what: only what can be seen — a hand or mouth act (VIS_ACT) and its result in plain sight (visRes), not the elder's choice number or reward
          const vis = SOC.watchWhat,
            o = vis ? (tch.visT === tick && VIS_ACT.has(tch.visAct) ? tch.visRes : 0) : SOC.copyByResult ? clamp((tch.lastR ?? 0) / 0.3, -1, 1) : clamp(tch.da ?? 0, -1, 1),
            what = vis ? tch.visAct : tch.daAct,
            close = !SOC.copyClose || (tch.x === a.x && tch.y === a.y);
          if (o && close && what !== undefined && what !== A_SLEEP && (SOC.copyNuts || !tch.daNut)) {
            if (!(SOC.copyThin > 0 && rnd2() < SOC.copyThin)) {
              // --copy-thin P: the dose-matched control, old copying with a share P of its copy events dropped (entry 101)
              imitate(a, what, rate * (1 - cf) * o);
              sawSkill(a, tch, what); // the record (measuring only)
            }
            if (SOC.watchSuccess) noteSeen(a, tch, o > 0);
          }
          if (tch.vc && !SOC.noVoiceCopy) imitateVoice(a, tch.vc, rate * (1 - cf));
        } else imitate(a, tch.act, rate * (1 - cf), tch.vc);
        if (cf) imitate(a, maj, rate * cf);
        if (!a.copied && a.sp === 0 && young) {
          a.copied = 1;
          a.ev[7] = 'it watched an elder on day ' + dn;
        }
      }
    }
    // Play: young mammals that are fed, safe and near others enjoy being active — running, chasing,
    // handling things. It is how they practise. The fun is a small reward of its own.
    if (
      young &&
      a.sp !== 3 &&
      !a.asleep &&
      a.e > 60 &&
      a.w > 60 &&
      a.fear < 0.2 &&
      a.painA < 0.1 &&
      seeOwn &&
      !a.borneAct && !(act < 8 && a.up) && // play is in the moving: not while carried, nor "walking" up in a tree
      (act < 8 || act === A_TAKE || act === A_STRIKE || (SOC.childTrees && act === A_CLIMB && a.sp === 0)) // --child-trees: climbing is play too (young apes are the most arboreal of any age; solitary locomotor play peaks first: Saers et al. 2023, Cordoni & Palagi)
    ) {
      a.bonus[6] += 0.02;
      a.play = 1;
      if (SOC.childTrees && act === A_CLIMB) used('childTrees:play');
    }
    if (act >= 8) a.mvv = 0; // not walking this step
    // How it responded to the loudest sound it heard: came closer, moved away, or answered. Answering
    // feels good to both — even newborns take turns "talking" with their mothers.
    // Vocal imitation, inborn in humans: hearing a word, the mouth is drawn a little toward making the
    // same sounds — strongly in babies and children, and more in those born to learn from others.
    if (a.sp === 0 && a.heardW && !a.asleep && !SOC.noVoiceCopy) // --no-voice-copy: apes do not learn to make new calls (Fischer & Hammerschmidt 2020)
      imitateVoice(a, choicesFor(a.heardW), 0.02 * (young ? 3 : 1) * (a.g.im ?? 1) * x[HEAR + 6] * vocalCtl(a));
    // Shared attention: if it goes the way someone close pointed, both feel the small pleasure of
    // having shared something — as much as each was born to (sh).
    if (a.sp === 0 && a.seenPt && act === a.seenPt.dir && tick - a.seenPt.t <= 1) {
      const p = a.seenPt.who;
      a.bonus[7] += 0.01 * shareJoy(a);
      if (p && !p.gone) {
        p.bonus[7] += 0.03 * shareJoy(p);
        did(a, 'joint');
        if (!firsts.joint) {
          firsts.joint = 1;
          log(a.name + ' went the way ' + p.name + ' pointed: attention shared, for the first time.');
        }
      }
      a.seenPt = null;
    }
    const hs = a.heardK === 2 ? WSTAT.get(a.heardWord) : SNDSTAT[a.heardK];
    if (a.sp === 0 && a.heardK >= 0 && !a.asleep && hs) {
      const S = hs,
        o = HEAR + a.heardK * 3;
      S.hear++;
      if (act < 8) {
        const L = Math.hypot(MV[act][0], MV[act][1]),
          dot = (MV[act][0] * x[o + 1] + MV[act][1] * x[o + 2]) / L;
        if (dot > 0.3) S.come++;
        else if (dot < -0.3) S.flee++;
      }
      if (voice > 0 && a.heardFrom && !a.heardFrom.gone) {
        S.answer++;
        a.bonus[7] += 0.02;
        a.heardFrom.bonus[7] += 0.02;
      }
    }
    if (a.sp === 1 || a.sp === 2) animalCalls(a, x, seeOwn);
    // making the sound
    if (voice > 0) {
      const k = voice - 1,
        w = k === 2 ? wordOf(vc) : null,
        word = w ? spell(w) : SAYN[k];
      a.said = k;
      a.saidT = tick;
      a.word = word;
      { const e0_ = a.e; a.e -= SOC.actPhys && a.sp === 0 ? actCost(a, 1, 10) : 0.02; el(a, a.e - e0_, 1041); } if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['call'] = (O['call'] || 0) + (SOC.actPhys ? actCost(a, 1, 10) : 0.02); O.calls = (O.calls || 0) + 1; } // diagnostics only (entry 244)
      // --alarm-call (entry 421): a loud call with a hunter in sight and not in pain is the alarm bark, a sound of its own (chimpanzees: 'loud
      // alarm barks', not the scream; Crockford et al. 2012, p. 142), heard as an alarm call, the channel of the plant-eaters' alarm snort.
      // Its loudness and pitch are the scream's (an assumption). Without this split, hunters learned that any scream meant a seized ape, and
      // came to the alarm (entry 421: a hunter within three squares 26% of the time against 9%).
      if (SOC.alarmCall && k === 1 && hunterSeen(a.xi) && (a.painA || 0) <= 0.5) CALLS.push({ x: a.x, y: a.y, an: 2, a, t: tick, L: SND.voice[1].L, f: SND.voice[1].f, alarm: 1 });
      else {
        const ask = SOC.farCall && k === 2 && a.outFor > 0 && a.age >= S.mat * S.wn ? 1 : 0; // --far-call: a call from one out of touch asks who is there (chimpanzees: then they wait and look about)
        CALLS.push({ x: a.x, y: a.y, k, a, t: tick, L: SND.voice[k].L, f: SND.voice[k].f, w, word, p: pitchOf(a), ask });
        if (ask) { a.askT = tick; used('farCall'); if (globalThis.__FC) globalThis.__FC.push({ t: tick, a, x: a.x, y: a.y }); }
        else if (SOC.farCall && k === 2 && a.askedT === tick) { a.ansT = tick; used('farCall:answers'); }
      }
      let st = k < 2 ? SNDSTAT[k] : WSTAT.get(word);
      if (!st) {
        st = { n: 0, pred: 0, food: 0, kin: 0, alone: 0, hungry: 0, hurt: 0, hear: 0, come: 0, flee: 0, answer: 0, who: new Set(), first: tick };
        WSTAT.set(word, st);
      }
      tally(st, context(a));
      if (st.who) st.who.add(a.id);
      // said while pointing: note what lay that way, as far as the speaker could see (for the translator)
      if (k === 2 && a.pt >= 0) {
        let bc = -1,
          bv = 0.15;
        for (const c of [1, 2, 3, 4, 5, 8, 9, 0, 12, 13, 14, 15]) if (x[a.pt * NCH + c] > bv) (bv = x[a.pt * NCH + c]), (bc = c);
        if (bc >= 0) {
          st.pts = st.pts || {};
          st.pts[bc] = (st.pts[bc] || 0) + 1;
          st.npt = (st.npt || 0) + 1;
        }
      }
      // calling out to others nearby eases loneliness a little (like grooming does for apes)
      if (seeOwn) a.bonus[7] += 0.03 * a.lo;
      if (typeof onCall === 'function') onCall(a, k, w);
      if (k === 2) did(a, 'speak');
      if (k === 2 && !firsts.speak) {
        firsts.speak = 1;
        log(a.name + ' said something: “' + word + '”.');
      }
      if (k === 2 && st.who && st.who.size >= 3 && st.n >= 10 && !st.shared) {
        st.shared = 1;
        did(a, 'shared'); // the one whose saying made the word shared
        if (!firsts.shared) {
          firsts.shared = 1;
          log('Three people now say “' + word + '”: the first word shared by a group.');
        }
      }
    }
    const sleepy = a.sl;
    const wasAsleep = a.asleep;
    a.asleep = act === A_SLEEP;
    if (a.asleep && !wasAsleep) a.sleptAt = tick; // --falls-caused: where it is in its sleep cycle counts from here (trees.js sleepStageOf)
    // Early hominins can climb, as their arms and fingers, still built for it, suggest; all great apes sleep up in
    // trees. Climbing is a choice the brain makes, like eating: sleepiness under a big tree and fear of a hunter in
    // sight pull toward it (below), but each one decides, and learns what it is worth. Only a baby's clinging to its
    // mother is automatic (the grasp reflex). Up there, hunters that cannot climb (hyenas, wolves) cannot reach it;
    // those that can find it much harder. To go anywhere it climbs down. Now and then a sleeper falls (falls are a
    // real danger for apes; one may have killed "Lucy": Kappelman et al. 2016).
    if (a.sp === 0 && ERA === 'hominin' && SOC.trees) {
      const here = idx(a.x, a.y);
      // --child-trees (entry 434): only a clinging infant (carried, the grasp reflex) goes up and down with its mother without choosing; an
      // older child climbs by its own choice, so that its own brain is the one that climbs and learns what the tree is for.
      const clings = baby && (!SOC.childTrees || carried(a));
      if (SOC.childTrees && baby) used('childTrees:weighed'); // a nursling: does it cling to her, or choose for itself?
      if (SOC.childTrees && baby && !clings) used('childTrees');
      if (clings) a.up = !!(a.mom && a.mom.up && a.mom.x === a.x && a.mom.y === a.y && tree[here] >= SOC.treeMin);
      if (clings && a.up && SOC.realTrees) ((a.inTree = a.mom.inTree), (a.hM = a.mom.hM), (a.outM = a.mom.outM), (a.limb = a.mom.limb)); // --real-trees: a clinging infant is where its mother is
      else if (act === A_CLIMB) {
        if (!a.up && tree[here] >= SOC.treeMin && (a.clb = legsOf(a) >= 1 ? 1 : (a.clb || 0) + legsOf(a)) >= 1) { // --young-body: a small one needs several goes to get up a trunk by itself
          a.clb = 0;
          a.up = true;
          if (SOC.realTrees) { // --real-trees (entry 432): it climbs a real tree, to nest height, and out along a limb as far as the wood holds it and what it carries
            const ck = carriedBy(a), mo = a.mom;
            if (SOC.childTrees && a.age < a.S.mat && mo && !mo.dead && mo.up && mo.inTree && mo.x === a.x && mo.y === a.y) {
              // --child-trees: a young one climbing where its mother is up goes up HER tree: it climbs toward her, it does not pick a tree
              a.inTree = mo.inTree; a.limb = mo.limb;
              const t = treeOf(a);
              if (t) { a.hM = Math.max(t.firstBranchM, LV(LAWS.inTree.nestHeightShare) * t.heightM); a.outM = farthestOut(t, bodyKg(a) + (ck ? bodyKg(ck) : 0), []); used('realTrees'); used('childTrees:mother'); }
            } else if (climbInto(a, bodyKg(a) + (ck ? bodyKg(ck) : 0))) used('realTrees');
            a.climbOk = tick; // what others can see came of it: it got up (honest watching, --child-trees)
            if (SOC.fallsCaused && a.inTree && settleInFork(a)) used('fallsCaused:arrive'); // --falls-caused: up the trunk, it arrives in the crotch
          }
          { const c = SOC.climbPhys && a.sp === 0 ? climbCost(a) : 0.2; { const e0_ = a.e; a.e -= c; el(a, a.e - e0_, 1093); } ledgerWork(a, c); if (SOC.workHeat > 0 || SOC.bodyHeat) a.wk = (a.wk || 0) + c; } // climbing is work (--climb-physics, entry 237: lifting the body to a nest, from physics)
          did(a, 'tree');
          if (!firsts.tree) {
            firsts.tree = 1;
            log(a.name + ' climbed a tree.');
          }
          if (SOC.duskNest && duskK(a) > 0 && knows(a) && !firsts.duskTree) {
            firsts.duskTree = 1;
            log(a.name + ' climbed a tree for the night as dusk fell.'); // --dusk-nest: the first nest of the light, not of tiredness
          }
          if (hunterSeen(x)) did(a, 'treeflee');
          if (hunterSeen(x) && !firsts.treeflee) {
            firsts.treeflee = 1;
            log(a.name + ' climbed a tree with a hunter in sight.');
          }
        } else if (a.up && SOC.fallsCaused && SOC.realTrees && a.inTree) {
          // --falls-caused: up a tree, climbing is moving along it, by its own choice: from the crotch out along the limb as far as the wood
          // holds it and what it carries, or from the limb back in to the crotch. To come down it walks off (below).
          const ck = carriedBy(a);
          if (heldWhenSlack(a)) { if (goOutOnLimb(a, bodyKg(a) + (ck ? bodyKg(ck) : 0))) used('fallsCaused:out'); }
          else if (settleInFork(a)) used('fallsCaused:in');
        } else if (a.up) a.up = false;
      } else if (a.up && act < 8) a.up = false; // it climbs down to go anywhere
      if (a.up && tree[here] < SOC.treeMin) a.up = false;
      // --falls-caused (entry 433, the owner: "I don't want chance; everything has a cause"): no dice. Where it sleeps in its tree is
      // its own choice (above); in dreaming sleep the muscles go slack, and a slack body out on a single limb has nothing to hold it, so it falls
      // then, from the height it sits at, and the fall hurts in line with that height (trees.js). In the crotch it is held from two sides.
      const fc = SOC.fallsCaused && SOC.realTrees;
      if (fc && a.up && a.asleep && a.inTree && !clings) used('fallsCaused'); // weighed: the rule looked at a sleeper up a tree (tests/features-really-run)
      if (fc && a.up && a.asleep && a.inTree && !clings && sleepStageOf(a) === 'rem' && !heldWhenSlack(a)) {
        const hM = a.hM || 0, hurt = fallHurt(hM), ck = carriedBy(a), out0 = a.outM || 0;
        // --slip-catch (entry 460; the owner, 29 Dec 2026: "what our hominins lack, reflexes"): slipping jolts it awake and its hands close. If
        // they can stop its weight it hangs on, awake and frightened, still on its limb; if not, it falls. The fright is what it can learn from.
        if (SOC.slipCatch) used('slipCatch:weighed');
        if (SOC.slipCatch && holdsSlip(a, bodyKg(a) + (ck ? bodyKg(ck) : 0))) {
          used('slipCatch');
          if (globalThis.__SLIPS) globalThis.__SLIPS.push({ id: a.id, tick, day: dn, hM, outM: out0 });
          a.asleep = false;
          a.fear = Math.max(a.fear || 0, 0.6);
          a.ev[1] = 'it slipped in its sleep, woke and caught hold of its limb on day ' + dn;
        } else {
        used('fallsCaused:fell');
        if (globalThis.__FALLS) globalThis.__FALLS.push({ id: a.id, tick, sleptAt: a.sleptAt, day: dn, hM, outM: a.outM || 0, hurt, found: !!a.found, age: a.age / TY, kid: !!ck });
        for (const o of ck ? [a, ck] : [a]) { // a clinging infant comes down with her
          o.up = false; o.asleep = false; o.inTree = null; o.outM = 0;
          o.hp -= hurt;
          o.painA = Math.min(1, o.painA + 0.7);
          ouch(o, Math.min(1, hurt / 40), 'fall');
          o.ev[0] = 'it fell ' + hM.toFixed(0) + ' m out of a tree in its sleep on day ' + dn + ', from a limb ' + out0.toFixed(1) + ' m out from the trunk';
          if (o.hp <= 0) { o.dead = true; o.cause = 'fell from a tree'; }
        }
        }
      }
      if (!fc && a.up && a.asleep && rnd() < (SOC.fallsReal ? perStep(LV(LAWS.illness.fallPerNight) / 10) : 0.00005)) { // --falls-real (entry 303): the rate seen in wild chimpanzees (a night's chance over about 10 sleeping hours)
        a.up = false;
        a.asleep = false;
        a.hp -= 12;
        a.painA = Math.min(1, a.painA + 0.7);
        ouch(a, 0.7, 'fall');
        a.ev[0] = 'it fell out of a tree in its sleep on day ' + dn;
      }
    } else a.up = false;
    if (a.asleep && sleepy > 0.8) a.ev[4] = 'it slept after being exhausted on day ' + dn;
    if (SOC.walkIn && a.sp === 2) (EDGEK[a.k] || (EDGEK[a.k] = { outs: new Uint16Array(DAY), steps: new Uint16Array(DAY) })).steps[tick % DAY]++;
    const eAct = a.e; // (honest watching) energy before this step's act: if eating raised it, others can see that it ate
    if (act < 8) {
      a.hd = act; // it turns to face the way it walks
      let preyS = false;
      for (let s = 0; s < 8; s++) if (x[s * NCH + 3] > 0 || x[s * NCH + 4] > 0 || (LW('perceive') && a.sp === 2 && x[s * NCH + 5] > 0)) preyS = true; // --laws perception: a forward-eyed animal (a hominin) is in input 5
      const fast =
        ((a.sp === 1 || fish) && (a.fear > 0.25 || a.painA > 0.2)) ||
        (a.sp === 2 && hu > 0.25 && preyS) ||
        (a.sp === 0 && a.painA > 0.2);
      const fe = 0.3 + 0.7 * clamp(a.e / 100, 0, 1),
        gr = SOC.stayClose ? sizeShare(a) ** LV(LAWS.young.paceBySize) : clamp(0.25 + (0.75 * a.age) / S.mat, 0.25, 1), // --stay-close (entry 525): a small body's pace, by the law of pace and size; the old rule had no source (a child of four at half pace)
        old = 1 - 0.5 * clamp((a.age / a.lf - 0.7) / 0.3, 0, 1);
      // how far it gets this step toward the next square (kept for drawing smooth, steady walking)
      // late in pregnancy the body is heavier: a little slower to walk, and much slower to run
      const late = a.preg ? clamp((1 - (a.preg.due - tick) / Math.max(1, S.gest) - 0.6) / 0.4, 0, 1) : 0;
      a.mvv = (fast ? S.run : S.walk) * a.g.s * fe * gr * old * (wade ? 0.5 : 1) * (1 - (fast ? 0.35 : 0.15) * late);
      // the valley's squares are 12 times smaller than the globe's (250 m against 3 km) but every kind's speed is in squares per step as set for the globe: --valley-speed X multiplies it (12 = the same km per step as on the globe);
      // one step can move one square at most, so it stops at 1 (docs/design/valley-speed.md)
      // BUG FIXED 2 Jan 2027 (entry 525): a young one's legs (--young-body) cut its pace AFTER this cap, so at 1 km/h, a stroll, a child of four fell behind its mother by a fifth of every step.
      // The cap is ours (a square a step), not the body's: the legs come first, and a child keeps up with anyone who goes no faster than its legs can.
      a.mvv *= legsOf(a); // --young-body: a young one alone gets no further than its legs take it
      if (SOC.valley && SOC.valleySpeed !== 1) a.mvv = Math.min(1, a.mvv * SOC.valleySpeed);
      if (a.up && !a.asleep) a.mvv = 0; // up a tree: it stays there until it climbs down
      // --stay-close (entry 525): walking side by side. Each walker's way across a square is counted for itself, so two that set off together the same way, at the same pace, came apart by our
      // counting and not by their legs: a child a step behind its mother, a friend a step behind a friend. One that goes the way one of its kind has just gone from beside it gets where that one
      // gets in this quarter of an hour, if its own legs keep that pace. Every kind alike.
      if (SOC.stayClose && a.mvv > 0 && a.acc + a.mvv < 1) {
        const beside = (G[idx(a.x, a.y)] || []).some((o) => o !== a && o.k === a.k && o.sp === a.sp && o.mvT === tick && o.ox === a.x && o.oy === a.y && o.mvD === act && a.mvv >= o.mvv - 1e-6);
        if (beside) { a.acc = 1 - a.mvv; used('stayClose:together'); }
      }
      if (carried(a)) a.mvv = 0; // a carried infant goes where its mother goes
      a.mvd = act;
      a.acc += a.mvv;
      if (SOC.expect) { if (a.stopDir !== act) a.stopDir = -1; a.grd = a.mvv > 0 && !(a.trap > 0) && a.stopDir !== act ? 1 : 0; } // the ground goes by, or it does not
      if (a.trap > 0) {
        a.trap--;
        a.acc = 0;
        a.mvv = 0;
      }
      if (a.acc >= 1) {
        a.acc -= 1;
        const X = wx(a.x + MV[act][0]),
          Y = a.y + MV[act][1];
        // --hunters-walk-in: over the edge of the watched land it has left it (before: it came out on the far side, 50 km off, or was stopped)
        if (SOC.walkIn && a.sp === 2 && offLand(a.x + MV[act][0], Y)) { a.crossed = true; used('huntersWalkIn:out'); }
        // --walk-out (entry 493): the window follows the band, but cannot when apes stand near both its sides. An ape that walks on then has left the
        // land we watch: gone, its fate unknown; neither dead nor alive to us. Before, it stood against a wall that no valley has (Tetevi, two days, to her death)
        else if (SOC.walkOut && a.sp === 0 && (used('walkOut:weighed'), true) && (a.x + MV[act][0] < 0 || a.x + MV[act][0] >= W || Y < 0 || Y >= H)) {
          for (const o of [a, carriedBy(a)]) if (o) { o.crossed = o.gone = true; LEFT.push({ name: o.name, years: +(o.age / TY).toFixed(1), day: dayN() }); log((o.name || 'Someone') + ' walked out of the land we can see. What became of them we do not know.'); }
          used('walkOut');
        }
        // (a step that would end where it began - the east or west end of the window - is no step: it used to count and cost as one, entry 492)
        else if (inb(X, Y) && !(X === a.x && Y === a.y) && !rock[idx(X, Y)] && (!fish || water[idx(X, Y)])) {
          // climbing is hard work, and steep slopes slow you down
          const climb = fish ? 0 : Math.max(0, alt[idx(X, Y)]) - Math.max(0, alt[idx(a.x, a.y)]);
          if (climb > 0) {
            { const e0_ = a.e; a.e -= 1.5 * climb; el(a, a.e - e0_, 1153); }
            if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['slope'] = (O['slope'] || 0) + 1.5 * climb; } // diagnostics only (entry 226b)
            a.acc -= Math.min(1, climb);
          }
          // thick forest is slow going
          if (!fish) a.acc -= 0.25 * cover(idx(X, Y));
          // --hunt-record (entry 494): a hunter pays for the ground it covers too
          if (SOC.huntRecord && a.sp === 2 && a.S.mass) { const w = huntKm(a, Math.hypot(MV[act][0], MV[act][1]) * 0.25); const e0_ = a.e; a.e -= w; el(a, a.e - e0_, 'hunterWalk'); }
          // walking costs energy (realism audit, gap 8): a hominin pays for the distance it walks
          if (a.sp === 0 && SOC.walkE && ERA === 'hominin') { const w = walkCost(a) * Math.hypot(MV[act][0], MV[act][1]); { const e0_ = a.e; a.e -= w; el(a, a.e - e0_, 1160); } ledgerWork(a, w); if (SOC.workHeat > 0 || SOC.bodyHeat) a.wk = (a.wk || 0) + w; }
          a.ox = a.x; // where it came from and when (read by --move-together: a companion who has just left this square is followed)
          a.oy = a.y;
          a.mvT = tick;
          a.mvD = act;
          if (a.sp === 0 && SOC.valley) { const d = Math.floor((tick + DAY / 2) / DAY); if (a.wkD !== d) { a.wkY = a.wkD === d - 1 ? a.wkm || 0 : 0; a.wkm = 0; a.wkD = d; } a.wkm = (a.wkm || 0) + 0.25 * Math.hypot(MV[act][0], MV[act][1]); } // how far it has walked since midnight, and the day before: for the page only
          a.x = X;
          a.y = Y;
          // her infant clings to her and comes along (the infant's grasp reflex)
          const ck = a.sp === 0 ? carriedBy(a) : null;
          if (ck) {
            ck.x = X;
            ck.y = Y;
            ck.up = false;
          }
          if (pit[idx(X, Y)]) {
            a.hp -= baby ? 30 : 12;
            a.painA = Math.min(1, a.painA + 0.7);
            ouch(a, 0.7, 'fall');
            a.trap = 12;
            a.ev[0] = 'it fell into a pit on day ' + dn;
            did(a, 'pit');
            if (a.sp === 0 && !firsts.pit) {
              firsts.pit = 1;
              log(a.name + ' fell into a pit.');
            }
          }
        } else if (SOC.expect) { a.stopDir = act; a.grd = 0; } // rock or the end of the land: it pushes on and the ground does not go by
      }
    } else if (act === A_EAT && a.sp === 3 && onW) {
      const i = idx(a.x, a.y),
        f = food[i];
      if (f > 0.05) {
        const b = Math.min(f, 0.25);
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * 25); el(a, a.e - e0_, 1189); }
        food[i] -= b;
        if (hu > 0.5) a.ev[2] = 'it ate after going hungry on day ' + dn;
      }
    } else if (act === A_EAT && a.sp === 2 && !a.S.omni && !wade) {
      const m = meatAt(a.x, a.y, 2);
      if (m && gutOn(a) && m.kgU) {
        // into the stomach, as much as fits (A30)
        const kg1 = unitKg(a, m),
          b = Math.min(m.meat, 0.3, (gutCap(a) - (a.gut || 0)) / kg1);
        if (b > 0) {
          m.meat -= b;
          gulp(a, b * kg1);
          m.owner = a; // a hunter feeding on it holds it now (A35)
          if (SOC.meatMemory) ((a.mf = { x: a.x, y: a.y }), (a.mfT = tick)); // where it ate (A38)
          if (hu > 0.5) a.ev[2] = 'it ate from a carcass on day ' + dn;
        }
      } else if (m && a.fd < S.hcap) {
        const b = Math.min(m.meat, 0.3);
        m.meat -= b;
        a.fd += b;
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * 120); el(a, a.e - e0_, 1209); }
        if (hu > 0.5) a.ev[2] = 'it ate from a carcass on day ' + dn;
      }
    } else if (act === A_EAT && (a.sp < 2 || a.S.omni) && !wade) {
      const i = idx(a.x, a.y),
        f = food[i],
        inTr = SOC.comeDown && a.up && treeFood(a, i); // --come-down: it eats what the tree holds; with nothing in the tree it climbs down to what is on the ground
      if (SOC.comeDown && a.sp === 0) used('comeDown:weighed');
      const pick = SOC.foodChoice && a.sp === 0 ? bestFood(a, i, inTr) : null, is = (k) => !pick || pick.kind === k; // --food-choice: which of the foods here it takes
      if (pick) { a.pick = pick; used('foodChoice'); }
      if (!inTr) comeDown(a);
      if (f > 0.3 && !poison[i] && !(SOC.traces && a.sp === 0)) {
        a.mf = { x: a.x, y: a.y };
        a.mfT = tick;
      }
      if (is('cooked') && !inTr && (a.sp === 0 || a.S.omni) && COOK[i] > 0.05) {
        // food cooked by fire: soft, easy to chew, and it gives more energy than raw
        const b = Math.min(COOK[i], 0.3);
        COOK[i] -= b;
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * 120 * MEAL(a)); el(a, a.e - e0_, 1223); }
        if (hu > 0.5) a.ev[2] = 'it ate food cooked by fire after going hungry on day ' + dn;
        did(a, 'cooked');
        if (a.sp === 0 && !firsts.cooked) {
          firsts.cooked = 1;
          log(a.name + ' ate food cooked by a fire.');
        }
      } else if (is('berry') && !inTr && poison[i] && f > 0.05) {
        // --berry-aversion DAYS (entry 155): one sickness is enough to refuse those berries for that long (conditioned taste aversion is learned in one trial in monkeys); 0 = the old rule
        if (SOC.aversionDays > 0 && a.poisonT !== undefined && tick - a.poisonT < SOC.aversionDays * DAY) {
          a.refused = (a.refused || 0) + 1;
          used('berryAversion'); // it really refused a food that made it sick before (no mark existed, so the feature could sleep unseen)
        } else {
        a.poisonT = tick;
        const b = Math.min(f, 0.3);
        food[i] -= b;
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * 10 * MEAL(a)); el(a, a.e - e0_, 1238); }
        // The harm is the SUBSTANCE's, and it follows the dose. It used to be a flat `a.hp -= 22` here: a nibble cost exactly what a
        // mouthful cost, and nothing in the laws said the berry was poisonous at all — the poison lived in this one line of the eating code,
        // which is a rule wearing a law's clothes. Entry 342 measured five of 25 deaths from it, counted under "its wounds".
        const tox = LV(LAWS.subst.berry.toxicity), harm = tox * b * 100;
        used('toxicity');
        a.hp -= harm;
        a.painA = Math.min(1, a.painA + 0.8);
        ouch(a, 0.8, 'berries');
        a.ev[0] = 'it got sick from red berries on day ' + dn;
        // What it learns from seeing them is as big as what they did to it. A flat 0.15 against a wound of 22 meant the lesson was far
        // slower than the killing: about five mouthfuls end a life, and nothing like five lessons were enough to stop. CLAUDE.md: "one
        // painful experience can teach a lifelong fear", and berries are in the PREPARED class at full strength.
        learnSight(a, 9, harm / 100);
        did(a, 'berries');
        if (!firsts['p' + a.sp]) {
          firsts['p' + a.sp] = 1;
          log(who(a) + ' ate red berries and got sick.');
        }
        }
      } else if (is('meat') && !inTr && (a.sp === 0 || a.S.omni) && meatAt(a.x, a.y, a.sp === 0 ? 0 : -1)) {
        // meat from a body: torn off slowly with bare hands and teeth, much faster cut with a sharp stone
        // (stone flakes were used to butcher carcasses 3 million years ago). Fresh, it is the richest food
        // there is; after a couple of days it is rotting, and often makes you sick.
        const m = meatAt(a.x, a.y, a.sp === 0 ? 0 : -1),
          kgMode = a.sp === 0 && SOC.homMeatKg && m.kgU > 0,
          // in kg (A37, entry 74): a bite is SOC.biteBareKg or SOC.biteFlakeKg of meat, whatever the animal; before, it was a share
          // of the body, so a bite of buffalo was about 31 kg and of antelope 7 kg, for the same energy. --meat-units: the old rule
          // cutting is an act (entry 82, the owner's choice after Fable's review): holding a flake no longer cuts by itself; meat already
          // cut off the bone (m.cut, kg, by a strike with a flake: below) is eaten fast, the rest torn off bare-handed. --flake-in-hand-cuts:
          // the old rule (a flake in the hand while eating cuts)
          cutAct = kgMode && SOC.cutAct,
          cutHere = cutAct ? Math.min(m.cut || 0, m.meat * m.kgU) : 0,
          b = kgMode
            ? cutAct
              ? cutHere > 0.01
                ? Math.min(cutHere, (a.hand === 3 ? SOC.biteFlakeKg * dexOf(a) : SOC.biteFlakeKg) * mouthOf(a)) / m.kgU
                : Math.min(m.meat, (SOC.biteBareKg * mouthOf(a)) / m.kgU)
              : Math.min(m.meat, (a.hand === 3 ? SOC.biteFlakeKg : SOC.biteBareKg) / m.kgU)
            : Math.min(m.meat, a.sp === 0 ? (a.hand === 3 ? SOC.cutFlake : SOC.cutBare) : 0.3),
          rot = rotten(m);
        if (cutHere > 0.01) m.cut = cutHere - b * m.kgU;
        m.meat -= b;
        if (a.sp === 0 && m.kgU) eatKg.Person = (eatKg.Person || 0) + b * m.kgU; // the record (the ledger; changes nothing)
        { const u = kgMode ? b * m.kgU * homKgE(a) : b * 110 * MEAL(a), got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1274); } ledgerEat(a, got, 'meat'); }
        // rotting meat makes you sick: a chance by the amount eaten (B27, entry 76): 0.35 for every 7 kg — the old bare-handed bite of an
        // antelope, so the risk per kg is what it was — not 0.35 at every 15-minute bite, which made small bites (entry 74) far riskier
        carcassEat(a, m); // entry 303: a diseased carcass (illness.js)
        if (rot && rnd() < (kgMode && SOC.rotByKg ? 1 - 0.65 ** ((b * m.kgU) / 7) : 0.35)) {
          a.hp -= 15;
          a.painA = Math.min(1, a.painA + 0.7);
          ouch(a, 0.7, 'meat');
          a.ev[0] = 'it got sick from rotting meat on day ' + dn;
          did(a, 'rotten');
          if (a.sp === 0 && !firsts.rotten) {
            firsts.rotten = 1;
            log(a.name + ' ate rotting meat and got sick.');
          }
        } else if (hu > 0.5) a.ev[2] = 'it ate meat after going hungry on day ' + dn;
        did(a, 'meat');
        if (a.sp === 0 && !firsts.meat) {
          firsts.meat = 1;
          log(a.name + ' ate meat from a dead ' + (m.sp === 1 ? 'animal' : 'creature') + '.');
        }
        if (a.sp === 0 && a.hand === 3 && !cutAct) did(a, 'butcher');
        if (a.sp === 0 && a.hand === 3 && !cutAct && !firsts.butcher) {
          firsts.butcher = 1;
          log(a.name + ' cut meat from a body with a sharp stone.');
        }
      } else if (is('fallen') && !inTr && SOC.fallenFruit && FALLEN && FALLEN[i] > 0.05 && (a.sp === 0 || a.S.omni || a.sp === 1)) {
        // --fallen-fruit (entry 313): fruit off the ground. No climbing needed, so infants, the injured and the heavy can reach it too;
        // plant-eaters take it as well, which is part of why it does not last.
        let b = Math.min(FALLEN[i], 0.4);
        { const u0 = b * 70 * MEAL(a), u = eatCap(a, u0, SOC.rateFruit, 'fruit'); b *= u0 > 0 ? u / u0 : 1; FALLEN[i] -= b; plantLog('fruit', -b, 'eaten'); const got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1346); } ledgerEat(a, got, 'fruit'); }
        if (hu > 0.5) a.ev[2] = 'it ate fruit off the ground after going hungry on day ' + dayN();
        did(a, 'fruit');
        if (a.sp === 0 && !firsts.fallen) { firsts.fallen = 1; log(a.name + ' ate fruit that had fallen to the ground.'); }
      } else if (is('fruit') && (a.sp === 0 || a.S.omni) && fruit[i] > 0.05) {
        // fruit from the trees: more filling than leaves and roots
        let b = Math.min(fruit[i], 0.4);
        { const u0 = b * 70 * MEAL(a), u = eatCap(a, u0, SOC.rateFruit, 'fruit'); b *= u0 > 0 ? u / u0 : 1; fruit[i] -= b; plantLog('fruit', -b, 'eaten'); const got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1301); } ledgerEat(a, got, 'fruit'); }
        if (SOC.smellMemory) { // entry 328: what this kind did for it, kept under its scent (laws.js gives the kind; the gut gives the verdict)
          const k = fruitSub(i).name, M = a.noseMem || (a.noseMem = {});
          M[k] = clamp((M[k] || 0) + (a.e < 60 ? 0.08 : 0.02), -1, 1); // food when hungry is worth remembering more than food when full
        }
        if (hu > 0.5) a.ev[2] = 'it ate fruit after going hungry on day ' + dn;
        did(a, 'fruit');
        if (a.sp === 0 && !firsts.fruit) {
          firsts.fruit = 1;
          log(a.name + ' ate fruit from the trees.');
        }
      } else if ((!pick || 1 - a.w / 100 >= hu) && !inTr && a.sp === 0 && SAND !== null && SAND[i] && SUB[i] > 0.05 && SUB[i] <= 0.9 && !(SEEP[i] > 0)) {
        // --sand-streams (entry 276): digging into a dry sandy stream bed by hand. The water lies higher in the sand the more the bed holds,
        // so each step of digging reaches it with chance SUB (a high water table needs a shallow well, a low one a deep well: Semliki);
        // then the scoop hole holds water for about a day (an assumption). Nothing tells anyone water is there: only digging shows it.
        a.wdig = (a.wdig || 0) + 1;
        if (globalThis.__WS) globalThis.__WS.sandDig = (globalThis.__WS.sandDig || 0) + 1;
        // --effort-counts (entry 306): a hole you have dug stays dug. Before, every dig was a fresh lottery and a failed one left nothing,
        // so no amount of digging brought water nearer. Now each dig adds to the hole's depth (WDEEP) by the same chance as before, and water
        // comes when it is deep enough: the average number of digs is unchanged, but steady work now pays instead of being a gamble. The hole
        // slumps back in over days (LAWS.illness.wellSlumpDays).
        if (SOC.effortCounts) {
          used('effortCounts');
          WDEEP[i] = Math.min(1, (WDEEP[i] || 0) + SUB[i]);
          WDEEPT[i] = tick;
        }
        if (SOC.effortCounts ? WDEEP[i] >= 1 : rnd() < SUB[i]) {
          if (SOC.effortCounts) WDEEP[i] = 0;
          SEEP[i] = DAY;
          a.ev[2] = 'it dug into dry sand and water seeped in on day ' + dn;
          if (globalThis.__WS) globalThis.__WS.seepsOpened = (globalThis.__WS.seepsOpened || 0) + 1;
          if (!firsts.well) { firsts.well = 1; log(a.name + ' dug into a dry stream bed and found water. Nobody showed them how.'); }
        }
      } else if ((is('root') || is('dug')) && !inTr && a.sp === 0 && (ROOT[i] > 0.05 || dugLies(i))) {
        // digging for roots: hard with bare hands, much easier with a stick. Since entry 85 (A44, the same false link as the flake's):
        // holding a tool no longer digs by itself — eating here digs bare-handed, or eats roots someone already dug up with a tool (a
        // strike with a stick, flake or stone on the ground, below). --tool-in-hand-digs: the old rule
        const steady = SOC.foodKinds, dugHere = dugLies(i) && !(pick && steady && pick.kind === 'root'),
          pd = dugHere ? 1 : SOC.digAct ? SOC.digBare : a.hand === 2 ? SOC.digStick : a.hand === 3 ? SOC.digFlake * dexOf(a) : a.hand === 1 ? SOC.digStone : SOC.digBare;
        if (!dugHere && !steady) { { const e0_ = a.e; a.e -= 0.15; el(a, a.e - e0_, 1326); } ledgerWork(a, 0.15); }
        // entry 227 (--dig-soil D, off = 0): bare hands dig wet soil and fail on dry, hard ground (savanna chimpanzees dig only in the rainy season; Hernandez-Aguilar et al. 2007): the chance is dig-bare on soaked ground and (1 - D) times that on bone-dry ground, by this square's own soil moisture (the map that grows the plants). Tools are not changed.
        const soilF = SOC.digSoil > 0 && !dugHere && (SOC.digAct || !(a.hand >= 1 && a.hand <= 3)) ? 1 - SOC.digSoil * (1 - clamp(MOIST[i], 0, 1)) : 1;
        if (globalThis.__HUN && soilF < 1) { globalThis.__HUN.soilN = (globalThis.__HUN.soilN || 0) + 1; globalThis.__HUN.soilSum = (globalThis.__HUN.soilSum || 0) + soilF; } // diagnostics only (entry 227): dig tries and their mean soil factor
        // entry 510: --effort-counts kept part-done digging for tools and left bare hands to a roll of the dice, so an ape could dig all day for nothing or be paid at once.
        // Digging is work: each quarter hour goes so much deeper, and the root comes when it is reached. The average is the same.
        const byWork = SOC.effortCounts && !dugHere && !steady;
        if (byWork) { LOOSE[i] = Math.min(1, (LOOSE[i] || 0) + pd * soilF); LOOSET[i] = tick; }
        if (steady || (byWork ? LOOSE[i] >= 1 - 1e-6 : rnd() < pd * soilF)) {
          if (byWork) LOOSE[i] = 0;
          let b = Math.min(dugHere ? DUG[i] : ROOT[i], 0.3);
          const u0 = b * SOC.rootVal * MEAL(a), rr = SOC.foodKinds && dugHere ? chewPace(rootSub(i)) : rootNet(i), uc = eatCap(a, u0, steady ? rr * soilF : SOC.digNet && !dugHere ? rr / Math.max(0.05, pd) : rr, 'root'); // --sedge-rate K (entry 256, off = 0): sedge corms at the water's edge (tiger nuts, Cyperus) pay K kcal a minute of feeding, extraction included, instead of the general root rate (Macho 2014, PLoS ONE 9:e84942, from Amboseli baboon feeding: a 34-49 kg hominin with adult hand skills gets about 9,700 kJ in 133-150 minutes of C4 feeding, 94-112 of them on corms, so corms about 14-20 kcal a minute; corms 400-450 kcal per 100 g dry, starch 30-33%, oil 25-29%) // --dig-net (entry 250): the root rate is the net rate per step of digging, so a success may take what the registered rate divided by the chance of success allows (before, the 15% roll and the cap both cut the return: about 0.9 kcal a minute)
          // Only the digging part of it costs digging (entry 513): what it swallowed took so long to chew, and the rest of the time it was at it went on the ground. Before, the
          // whole quarter hour was charged as digging, chewing included, and a nursing mother spent 1,232 kcal a day on it, over half of what the roots gave her
          if (steady && !dugHere && uc > 0) digPay(a, clamp((uc * kcalOfStore(a)) / (15 * mouthOf(a)) * (1 / Math.max(0.01, rr * soilF) - 1 / Math.max(rr * 1.05, chewPace(rootSub(i)))), 0, 1));
          b *= u0 > 0 ? uc / u0 : 1;
          if (dugHere) DUG[i] -= b;
          else ROOT[i] -= b;
          { const u = uc, got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1336); } ledgerEat(a, got, 'root'); } // roots and tubers (SOC.rootVal: an assumption, tested lower)
          if (hu > 0.5) a.ev[2] = 'it dug up roots after going hungry on day ' + dn;
          did(a, 'root');
          if (!firsts.root) {
            firsts.root = 1;
            log(a.name + ' dug up a root and ate it.');
          }
          if (a.hand === 2 && !SOC.digAct) did(a, 'dig');
          if (a.hand === 2 && !SOC.digAct && !firsts.dig) {
            firsts.dig = 1;
            log(a.name + ' dug for roots with a stick.');
          }
        }
      } else if (is('leaf') && leafy(a, i)) {
        // young leaves and shoots off the trees: a fallback when there is no fruit, as for chimpanzees, who
        // spend about a fifth of their feeding time on leaves and lean on them when fruit is scarce. They give
        // less a minute than ripe fruit (S.leaf of it: Kibale chimpanzees, Uwimbabazi et al. 2016); a band
        // of apes does not strip a forest of its leaves, so the trees are not thinned.
        let b = SOC.youngLeaves ? Math.min(YL[i], 0.4) : 0.4;
        const u0 = b * 70 * a.S.leaf * MEAL(a), uc = eatCap(a, u0, SOC.rateLeaf, 'leaf');
        b *= u0 > 0 ? uc / u0 : 1;
        if (SOC.youngLeaves) YL[i] -= b;
        { const u = uc, got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1358); } ledgerEat(a, got, 'leaf'); }
        if (hu > 0.5) a.ev[2] = 'it ate leaves after going hungry on day ' + dn;
        did(a, 'leaves');
        if (!firsts.leaves) {
          firsts.leaves = 1;
          log(a.name + ' ate leaves from the trees.');
        }
      } else if (a.sp === 0 && termReach(a, i)) {
        // termites from a mound, by hand: a small, patchy, seasonal food (no tool: termite fishing is a later step)
        let b = SOC.mounds ? TERM[i] : Math.min(TERM[i], 0.15);
        if (SOC.mounds) { used('termiteMounds'); used(a.hand === 2 ? 'termiteMounds:fished' : 'termiteMounds:winged'); }
        const u0 = SOC.mounds ? (b * LV(LAWS.subst.insect.kcalPerG)) / kcalOfStore(a) : b * SOC.termVal * MEAL(a), uc = eatCap(a, u0, SOC.rateInsect, 'insect');
        b *= u0 > 0 ? uc / u0 : 1;
        TERM[i] -= b;
        { const u = uc, got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1371); } ledgerEat(a, got, 'insect'); }
        if (hu > 0.5) a.ev[2] = 'it ate termites after going hungry on day ' + dn;
        did(a, 'termites');
        if (!firsts.termites) {
          firsts.termites = 1;
          log(a.name + ' ate termites from a mound.');
        }
      } else if (a.sp === 0 && f > 0.05) {
        // people cannot digest grass: chewing it gives almost nothing
        const b = Math.min(f, 0.2);
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * 1 * MEAL(a)); el(a, a.e - e0_, 1381); }
        food[i] -= b * 0.3;
      } else if (a.S.omni && f > 0.05) {
        const b = Math.min(f, 0.5);
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * 50); el(a, a.e - e0_, 1385); }
        food[i] -= b;
        if (hu > 0.5) a.ev[2] = 'it ate after going hungry on day ' + dn;
        if (f > 0.4) followed(a, 'food', 'found the good food');
      } else if (a.sp === 1 && f < 0.12 && tree[i] > 0.3 && a.fd < S.hcap) {
        // where there is little grass, herbivores browse leaves and shoots: less filling, and it
        // slowly thins the trees
        const b = Math.min(S.bite / 2, S.hcap - a.fd);
        a.fd += b;
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * S.hg * 0.7); el(a, a.e - e0_, 1394); }
        tree[i] = Math.max(0, tree[i] - b * 0.04);
        if (hu > 0.5) a.ev[2] = 'it ate after going hungry on day ' + dn;
      } else if (a.sp === 1 && f > 0.05 && a.fd < S.hcap) {
        const b = Math.min(f, S.bite, S.hcap - a.fd);
        a.fd += b;
        { const e0_ = a.e; a.e = Math.min(100, a.e + b * S.hg); el(a, a.e - e0_, 1400); }
        food[i] -= b;
        soil[i] = Math.min(4, soil[i] + 0.01 * b); // most of what grazers eat goes back as dung
        if (hu > 0.5) a.ev[2] = 'it ate after going hungry on day ' + dn;
      }
    } else if (act === A_DRINK && x[HB + 1]) {
      let only = TH !== null;
      if (only) for (let yy = -1; yy <= 1 && only; yy++) for (let xx = -1; xx <= 1; xx++) { const j = idx(a.x + xx, clamp(a.y + yy, 0, H - 1)); if (drinkable(j) && !treeHoleOnly(j)) { only = false; break; } }
      if (!only) comeDown(a); // --come-down: open water is on the ground
      if (globalThis.__WS && a.sp === 0) { const Q = globalThis.__WS; Q.drinks = (Q.drinks || 0) + 1; if (only) Q.treeHole = (Q.treeHole || 0) + 1; else if (SPRING !== null) { let sp = false; for (let yy = -1; yy <= 1 && !sp; yy++) for (let xx = -1; xx <= 1; xx++) { const j = idx(a.x + xx, clamp(a.y + yy, 0, H - 1)); if (SPRING[j] && !water[j] && !PUD[j]) { sp = true; break; } } if (sp) Q.spring = (Q.spring || 0) + 1; } if (a.w < 30) Q.thirsty = (Q.thirsty || 0) + 1; } // diagnostic only (entry 261)
      const thBefore = 1 - a.w / 100;
      if (SOC.urine && a.sp === 0) a.bl = (a.bl || 0) + Math.max(0, a.w + (only ? 5 : 20) - 100) * 0.9 * (bodyKg(a) || 40); // --urine: water beyond a full body goes to the bladder (mL)
      { const w0 = a.w; a.w = Math.min(100, a.w + (only ? 5 : 20)); wl(a, a.w - w0, 'drink'); }
      // --tree-hole-litres L (entry 272, off = 0): the tree holes of a square hold L litres when full, and what is drunk is gone
      // (no measured hole volumes or densities for East Africa were found: rot holes hold from a few millilitres to litres; L is an assumption)
      if (only) used('treeHole'); // it really drank from a hollow and not from open water (no mark existed, so the feature could sleep unseen)
      if (only && SOC.treeHoleL > 0) {
        let need = (5 * 0.0009 * (bodyKg(a) || 40)) / SOC.treeHoleL; // litres drunk, as a share of the square's holes
        if (globalThis.__WS) globalThis.__WS.thUsed = (globalThis.__WS.thUsed || 0) + 1;
        for (let yy = -1; yy <= 1 && need > 0; yy++)
          for (let xx = -1; xx <= 1 && need > 0; xx++) {
            const j = idx(a.x + xx, clamp(a.y + yy, 0, H - 1));
            if (TH[j] > 0.05) { const t = Math.min(TH[j], need); TH[j] -= t; need -= t; }
          }
      } // --tree-holes (entry 261): sponging from a tree hole gets about a quarter of a drink a step (an assumption)
      if (SOC.waterPlaces > 0 && a.sp === 0) addWaterPlace(a, wx(a.x), a.y, thBefore); // a place where it drank is remembered, more strongly the thirstier it was (--water-strength)
      crocTry(a);
      // drinking from a puddle uses it up a little
      for (let yy = -1; yy <= 1; yy++)
        for (let xx = -1; xx <= 1; xx++) {
          const j = idx(a.x + xx, clamp(a.y + yy, 0, H - 1));
          if (PUD[j] && !liquid(j)) {
            PW[j] = Math.max(0, PW[j] - (SOC.drinkLitres ? (0.2 * 0.09 * (bodyKg(a) || 40)) / 62500 / SOC.soilCapMm : 0.03)); // --drink-litres (entry 250): a drink is the litres drunk (20 units = 0.2 x 9% of the body's mass) over the pan's 62,500 m2, not 10 mm of the whole square
            yy = xx = 2;
          }
        }
      if (a.mw && Math.abs(dxw(a.mw.x - a.x)) <= 2 && Math.abs(a.mw.y - a.y) <= 2)
        followed(a, 'water', 'found the water');
      if (th > 0.5) a.ev[3] = 'it drank after being very thirsty on day ' + dn;
    } else if (act === A_MATE && a.rd && !(SOC.realDens && a.sp === 2) && (noCap(a) || popK[a.k] + kidsOf(a.k) < S.cap)) {
      // Mating is work, and work costs (the owner, 23 Dec 2026: "mating on hungary stomach is not how bodies work. it needs energy too").
      // It cost NOTHING before: of every act a body can choose, this was the only free one, which is the "nothing happens without a cause"
      // rule broken in the plainest way - a step that moves a body, competes for a mate and makes children, charged to no one. Entry 341
      // measured 1.97 hours of it a day in a band starving to death.
      { const w = LV(LAWS.rate.moderateWorkPerStep); const e0_ = a.e; a.e -= w; el(a, a.e - e0_, 1568); ledgerWork(a, w); used('mateCost'); }
      // of those ready close by, one it is bonded to is the one it goes to (partner preference, as in
      // pair-bonding mammals); otherwise whoever is there.
      // --coercion (entry 381): and the months of pressure he has put her under outside her swelling count here too — this is the one
      // place Feldblum et al. 2014's result belongs, because what their genetic paternities showed was aggression deciding FATHERHOOD,
      // not copulations. `byBond` is kept beside it so a test can see when the pressure really overturned the bond: a mechanism that
      // never changes an outcome is a false positive waiting to be reported.
      let b = null,
        bb = -1,
        byBond = null,
        bo = -1;
      for (let yy = -1; yy <= 1; yy++)
        for (let xx = -1; xx <= 1; xx++) {
          const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
          if (l)
            for (const q of l)
              if (q !== a && q.k === a.k && q.sex !== a.sex && q.rd && !q.dead) {
                const w = mateWeight(a, q);
                if (w > bb) {
                  b = q;
                  bb = w;
                }
                if (bondOf(a, q) > bo) {
                  byBond = q;
                  bo = bondOf(a, q);
                }
              }
        }
      if (SOC.coerce && b && byBond && b !== byBond) used('coercion:paternity');
      if (b) {
        if (!b.up) comeDown(a);
        if (globalThis.__MATE && a.sp === 0) { const M = globalThis.__MATE; M.ok = (M.ok || 0) + 1; } // conceptions are counted where a pregnancy really starts, below
        const fem = a.sex ? a : b,
          mal = a.sex ? b : a,
          n = a.sp === 0 ? 1 + (rnd() < 0.02) : S.lit[0] + ((rnd() * (S.lit[1] - S.lit[0] + 1)) | 0),
          inh = true,
          g2 = Math.max(a.gen, b.gen) + 1;
        // she conceives: the young grow inside her for as long as the real animal carries them (see
        // gest), and are born then, wherever she is (see giveBirth)
        const room = noCap(a) ? 9 : Math.max(0, S.cap - popK[a.k] - kidsOf(a.k) - expecting(a.k)),
          gl = [];
        if (SOC.birthSex && a.sp !== 3) fertilise(fem, mal, n, room, gl); // --birth-biology
        else for (let q = 0; q < Math.min(n, room); q++) gl.push({ sex: rnd() < 0.5 ? 1 : 0, g: child(fem, mal, inh) });
        // in a wolf pack only one female breeds: the others' breeding is held back while she is
        // pregnant or nursing close by (reproductive suppression, as in wolves and wild dogs)
        if (S.pack && !S.allBreed && packMother(fem)) gl.length = 0;
        // DIAGNOSTIC PROBE (entry 355, never a result): a thousand matings and one conception. Which gate shuts?
        if (globalThis.__MATE && fem.sp === 0) {
          const M = globalThis.__MATE, ov = ovulating(fem);
          M.glLen = (M.glLen || 0) + gl.length;
          M[ov ? 'wasFertile' : 'notFertile'] = (M[ov ? 'wasFertile' : 'notFertile'] || 0) + 1;
          if (fem.sex !== 1) M.femNotFemale = (M.femNotFemale || 0) + 1;
          if (!fem.sex) M.femFalsy = (M.femFalsy || 0) + 1;
          M.cyc = M.cyc || [];
          { const day = Math.floor(cyclePos(fem) / (TY / 365)); M.cycHist = M.cycHist || new Array(37).fill(0); M.cycHist[Math.min(36, Math.max(0, day))]++; }
          if (M.cyc.length < 30) M.cyc.push(+((cyclePos(fem) / (TY / 365)).toFixed(1)));
          M.femIds = M.femIds || new Set();
          M.femIds.add(fem.id);
        }
        if (gl.length && ovulating(fem)) {
          fem.preg = { due: tick + Math.max(1, Math.round(S.gest)), dad: mal, gen: g2, young: gl, cost: 10 + (S.yc ?? 12) * gl.length };
          // Count it HERE, where a pregnancy really begins. The counter above read `M.conceived = (M.conceived || 0) + 0`, so it added
          // nothing and every run this diagnostic has ever been asked reported "conceived: 0" however many children were on the way
          // (entry 340). A diagnostic that cannot report the thing it is named after is worse than none: it argues for a fault.
          if (globalThis.__MATE && fem.sp === 0) { const M = globalThis.__MATE; M.conceived = (M.conceived || 0) + 1; }
        }
        if (S.pair) {
          addBond(fem, mal, 0.3);
          addBond(mal, fem, 0.3);
        }
        // Hominins (12 Nov 2026, backlog B1 and B7): she waits only if she conceived (a mating that misses the fertile days
        // leaves her ready); he can mate again within hours, on the day clock — wild females mate from under one to about
        // five times an hour in full swelling (Wild Chimpanzees, Cambridge) — and a mating costs him little: the males who
        // mate most show no higher energy costs (C-peptide; Harvard dissertation). The wait (1 h) and the cost (0.5) are
        // assumptions. --old-mating: the old rule for everyone (a 36-day wait for him, the nursing wait for her, cost 10).
        if (a.sp === 0 && SOC.newMating) {
          { const e0_ = mal.e; mal.e -= SOC.actPhys ? actCost(mal, 3, 15) : 0.5; el(mal, mal.e - e0_, 1479); } if (globalThis.__LED) { const O = fem._ot || (fem._ot = {}); O.mated = (O.mated || 0) + 1; if (fem.milk && fem.milk.left > 0) O.matedNursing = (O.matedNursing || 0) + 1; } if (globalThis.__LED && mal.sp === 0) { const O = mal._ot || (mal._ot = {}); O['mate'] = (O['mate'] || 0) + (SOC.actPhys ? actCost(mal, 3, 15) : 0.5); } // diagnostics only (entries 244, 247)
          mal.cd = Math.max(1, Math.round((SOC.maleWaitH * DAY) / 24));
          if (fem.preg) fem.cd = S.cd;
        } else {
          { const e0_ = mal.e; mal.e -= 10; el(mal, mal.e - e0_, 1483); }
          // he can mate again soon; she will not be ready again until after the birth and nursing
          mal.cd = Math.round(0.1 * TY);
          fem.cd = S.cd;
        }
        a.rd = b.rd = false;
        // one already strongly bonded feels less pull toward anyone else: in bonded men, oxytocin made
        // them keep more distance from an attractive stranger (Scheele et al. 2012), and people in
        // relationships rate others as less attractive. Less pull, not a rule: it can still happen.
        const pull = (p, q) => (!p.mate || p.mate === q ? 1 : 1 - 0.7 * bondOf(p, p.mate));
        // --mate-hunger (entry 249): a hungry body finds mating less rewarding (food deprivation suppresses sexual motivation: Schneider 2004,
        // Physiol Behav; CLAUDE.md "hunger first"): the reward falls linearly below energy 60 to nothing at 20 (the bounds an assumption).
        // --mate-credit (entry 249): the partner's reward counts only if its own act this step was mating (off: it was credited to whatever
        // the partner was doing, often walking, and replayed in sleep as "walking here paid").
        const mh = (p) => (SOC.mateHunger && p.sp === 0 ? clamp((p.e - 20) / 40, 0, 1) : 1);
        a.bonus[5] += SOC.mateBonus * pull(a, b) * mh(a); // --mate-bonus M (entry 201): the size of the reward for a mating, 1 = as before
        if (!SOC.mateCredit || b.act === A_MATE) b.bonus[5] += SOC.mateBonus * pull(b, a) * mh(b);
        a.ev[5] = b.ev[5] = 'it mated on day ' + dn;
      }
    } else if (act === A_GIVE && a.sp === 0 && a.e > 40) {
      let t = null,
        tv = 0,
        tc = 0;
      for (let yy = -1; yy <= 1; yy++)
        for (let xx = -1; xx <= 1; xx++) {
          const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
          if (l)
            for (const o of l) {
              // the child it cares for most, and the hungriest
              const c = careFor(a, o),
                v = c * (1 - o.e / 100);
              if (c > 0 && (!SOC.giveHandful || o.e < 70) && (!t || v > tv)) (t = o), (tv = v), (tc = c); // --give-handful: only to a hungry child (below 70)
            }
        }
      if (t) {
        if (!t.up) comeDown(a);
        const need = 1 - t.e / 100;
        const gk = SOC.giveHandful ? SOC.rateFruit * 15 : 0; // --give-handful (entry 249): a gift is one handful, what one 15-minute step of fruit feeding brings in (12.2 kcal a minute); off: 12 store units (about 1.7 days of food)
        const gv = SOC.giveHandful ? (gk * a.S.dE * BURN(a)) / (SOC.pal * 70 * bodyKg(a) ** 0.75) : 12;
        { const e0_ = a.e; a.e -= gv; el(a, a.e - e0_, 1520); }
        if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['give'] = (O['give'] || 0) + gv; } // diagnostics only (entry 226b)
        { const e0_ = t.e; t.e = Math.min(100, t.e + (SOC.giveHandful ? (gk * t.S.dE * BURN(t)) / (SOC.pal * 70 * bodyKg(t) ** 0.75) : SOC.giveFair ? (12 * MEAL(t)) / MEAL(a) : 12)); el(t, t.e - e0_, 1522); } // --give-fair (entry 235): the food a mother hands over is worth 12 to her body; to a smaller body the same food is worth more (units are per body size), so the child gets 12 x MEAL(child)/MEAL(mother). Off: 12 either way, which threw most of the food away
        a.bonus[7] += 0.6 * need * Math.max(0.3, tc);
        a.ev[7] = (tc >= 1 ? 'it fed its hungry child on day ' : 'it fed a hungry child of the band on day ') + dn;
        a.shared++;
        followed(a, 'share', 'fed a hungry child');
        did(a, 'share');
        if (!firsts.share) {
          firsts.share = 1;
          log(a.name + ' shared food with ' + t.name + '. Nobody taught this.');
        }
      }
    } else if (
      act === A_TAKE &&
      a.sp === 0 &&
      !a.asleep &&
      !a.hand &&
      FIRE[idx(a.x, a.y)] > 0.05 &&
      stick[idx(a.x, a.y)]
    ) {
      // a branch burning at one end can be picked up by the other — carefully
      comeDown(a);
      stick[idx(a.x, a.y)]--;
      a.hand = 4;
      a.brand = 8;
      a.fh = (a.fh || 0) + 1;
      a.painA = Math.min(1, a.painA + 0.15);
      did(a, 'brand');
      if (!firsts.brand) {
        firsts.brand = 1;
        log(a.name + ' grabbed a burning stick out of a fire, and was burned.');
      }
    } else if (act === A_TAKE && a.sp === 0 && !a.asleep) {
      // --groom-act (entry 291): with empty hands and nothing on the ground to pick up, reaching for the one beside it is grooming them
      // (the one who itches most). Nothing rewards the groomer but company; the groomed one's itch eases. Learning check: is the one
      // groomed itching badly (0.5+) or not, by month.
      const groomT = SOC.groomAct && SOC.parasites && !a.hand && !groundTake(idx(a.x, a.y)) ? (() => { let t = null; const l = G[idx(a.x, a.y)]; if (l) for (const o of l) if (o !== a && o.sp === 0 && !o.dead && (!t || (o.itch || 0) > (t.itch || 0))) t = o; return t; })() : null;
      if (groomT) {
        if (globalThis.__PA) { const Q = globalThis.__PA, mo = Math.floor(((tick % TY) / TY) * 12), M = Q.byMonth || (Q.byMonth = {}), K = M[mo] || (M[mo] = { itchy: 0, notItchy: 0 }); if ((groomT.itch || 0) >= 0.5) K.itchy++; else K.notItchy++; }
        groomOn(a, groomT);
        if (!firsts.groom) { firsts.groom = 1; log(a.name + ' groomed another for the first time.'); }
      } else if (pickUp(a)) {
        comeDown(a);
        { const e0_ = a.e; a.e -= 0.02; el(a, a.e - e0_, 1554); } if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['take'] = (O['take'] || 0) + 0.02; } // diagnostics only (entry 244)
        did(a, 'take');
        if (!firsts.take) {
          firsts.take = 1;
          log(a.name + ' picked up ' + handName(a.hand) + ' for the first time.');
        }
      }
    } else if (act === A_DROP && a.sp === 0 && a.hand) {
      const i = idx(a.x, a.y),
        was = a.hand,
        burning = FIRE[i] > 0.03;
      putDown(a);
      if (was === 4 || (was === 2 && burning)) a.fh = (a.fh || 0) + 1;
      // (entry 78, step 3) a flaming stick lights what it falls on as the fuel's dryness allows: moisture dominates whether a firebrand
      // lights litter (Ellis 2015, Int J Wildland Fire 24:225); the chance is the ground's dryness (an assumption: the equations could
      // not be reached). --brand-always-lights: the old rule (always, on any fuel)
      if (was === 4 && (!SOC.brandByDry || rnd2() < Math.max(dryness(i), stick[i] > 0 ? stickDry(i) : 0)) && ignite(i, 0.12)) {
        did(a, 'setfire'); // entry 95: every repeat (measuring only; the chance and the lighting run exactly as before)
        if (!firsts.setfire) {
          firsts.setfire = 1;
          log(a.name + ' dropped a burning stick, and fire took hold where it fell.');
        }
      } else if (was === 2 && burning) {
        did(a, 'fed');
        if (!firsts.fed) {
          firsts.fed = 1;
          log(a.name + ' dropped a stick onto a fire, and it burned on.');
        }
      }
      // real control: one person feeding the same fire again and again over many hours
      if (was === 2 && burning) {
        if (!a.fedT0 || tick - a.fedLast > DAY / 2) (a.fedT0 = tick), (a.fedN = 0);
        a.fedN++;
        a.fedLast = tick;
        if (a.fedN >= 6 && tick - a.fedT0 >= DAY / 4) did(a, 'kept'); // each feed while keeping a fire going
        if (a.fedN >= 6 && tick - a.fedT0 >= DAY / 4 && !firsts.kept) {
          firsts.kept = 1;
          log(a.name + ' kept a fire going for hours, feeding it again and again. Day ' + (((tick / DAY) | 0) + 1) + '.');
        }
      }
    } else if (act === A_STRIKE && a.sp === 0 && (a.hand === 6 || a.hand === 7) && !a.asleep) {
      comeDown(a); // --come-down: stones, roots and carcasses are struck on the ground
      // --materials (entry 278): a soft handful is not a hammer: a blow with it rubs it on the body. Whatever soaks into it comes off: dirt
      // (--soiling) up to what it can hold; then it is spent and dropped. Nothing tells anyone to do this, or when.
      const m = MAT[a.hand], dirt0 = a.dirt || 0; // dirt before the rub (for the learning check)
      if (LW('coat') && a.coat) {
        const took = coatWipe(a, a.hand === 6 ? 'leaf' : 'grass', 50); // a 50 g handful (an assumption)
        a.wipeT = tick;
        if (globalThis.__SO) { const Q = globalThis.__SO; Q.wipes = (Q.wipes || 0) + 1; Q.wiped = (Q.wiped || 0) + took; }
        if (took > 0 && !firsts.wipe) { firsts.wipe = 1; log(a.name + ' wiped itself clean with ' + HAND[a.hand] + '. Nobody showed them how.'); }
      } else if (SOC.soiling && a.dirt > 0) {
        const took = Math.min(a.dirt, m.absorb / 60); // a full handful of leaves takes off about half a heavy soiling (an assumption)
        a.dirt -= took;
        a.wipeT = tick;
        if (globalThis.__SO) { const Q = globalThis.__SO; Q.wipes = (Q.wipes || 0) + 1; Q.wiped = (Q.wiped || 0) + took; }
        if (!firsts.wipe) { firsts.wipe = 1; log(a.name + ' wiped itself clean with ' + HAND[a.hand] + '. Nobody showed them how.'); }
      }
      if (globalThis.__SO) {
        // learning check (diagnostics only): rubs by month, split by whether the body was soiled (dirt 0.1+) or clean; a learned habit
        // shows as soiled rubs rising faster than clean ones
        const Q = globalThis.__SO, mo = Math.floor(((tick % TY) / TY) * 12), M = Q.byMonth || (Q.byMonth = {}), K = M[mo] || (M[mo] = { soiled: 0, clean: 0 });
        Q.rubs = (Q.rubs || 0) + 1;
        if (dirt0 >= 0.1) K.soiled++; else K.clean++;
      }
      if (LW('tools')) a.pendingUse = 1; // --laws: the handful wears by its toughness (a few rubs) instead of being spent at once
      else a.hand = 0;
    } else if (act === A_STRIKE && a.sp === 0 && a.hand && !a.asleep) {
      comeDown(a); // --come-down: stones, roots and carcasses are struck on the ground
      // What a blow does is up to the world, not the creature: a stone breaks a nut's shell; a stone
      // struck on another stone can knock a sharp flake off it; a stick or a flake just hits the ground.
      const i = idx(a.x, a.y);
      if (LW('tools')) a.pendingUse = 1; // --laws (entry 280): the blow wears the tool (tools.js), applied at its next turn
      { { const e0_ = a.e; a.e -= 0.05; el(a, a.e - e0_, 1624); } ledgerWork(a, 0.05); }
      // for the page (entry-free, drawing only: no random numbers, nothing reads it but the drawing): what this blow hit (a.stk), when (a.stkT)
      // and when it did what it was for (a.stkOk): a nut cracked, a root loosened, a bone broken, a flake knocked off, meat cut, a stick caught
      a.stk = a.hand === 1 && stone[i] > 0 ? 'stone' : 'hit';
      a.stkT = tick;
      // --strike-sound (entry 265, off): a stone striking stone (or a nut or bone on stone) is loud and sharp. No measured level at a
      // distance was found (knapping studies report pitch and relative loudness only: Duffy 2024; DeForest); 90 dB at 1 m for stone on
      // stone and 80 for stone on anything else, at about 2 kHz, are assumptions (about a hand clap). It travels by the same physics as calls.
      if (SOC.strikeSound && a.hand === 1) STRIKESND.push({ x: a.x, y: a.y, a, L: stone[i] > 0 ? 90 : 80, f: 2000, k: 'stone' });
      const tinder = (food[i] > 0.1 && dryness(i) > 0.4) || (stick[i] > 0 && stickDry(i) > 0.5);
      if (a.hand === 2 && FIRE[i] > 0.05) {
        // a stick pushed into a fire catches
        a.stk = 'poke';
        a.stkOk = tick;
        a.hand = 4;
        a.brand = 8;
        a.fh = (a.fh || 0) + 1;
        did(a, 'brand');
        if (!firsts.brand) {
          firsts.brand = 1;
          log(a.name + ' poked a stick into a fire and it caught, by accident, as far as anyone can tell.');
        }
      } else if ((a.hand === 5 && stone[i] + flake[i] > 0) || ((a.hand === 1 || a.hand === 3) && pyrite[i])) {
        // pyrite struck with a stone throws hot sparks. Catching one in dry tinder and nursing it into a
        // flame is a knack: almost never at first, quickly once learned.
        a.stk = 'spark';
        const sk = a.fsk || 0,
          oldFire = !SOC.fireNatural || SOC.fireMaking; // the old links (entry 78): a hidden skill, a built-in reward
        if (oldFire) a.bonus[6] += 0.02 * (1 - sk); // sparks flying are new and striking to see, until they are familiar
        // making fire is an experiment against the record: the earliest known fire-making is about 400,000 years ago
        // (Barnham, with pyrite; Nature 2025), none at 2.5 Ma (realism audit, gap 4). As nature allows (entry 78, the owner's choice
        // after Fable's review): sparks fly, but nothing in this world holds a spark yet (real spark tinder is charred material or
        // tinder fungus; plain grass rarely catches one), so no fire, no hidden practice and no built-in reward
        if (oldFire) {
          if (tinder && rnd() < 0.0003 + 0.5 * sk * sk && SOC.fireMaking && ignite(i, 0.1)) {
            fireMade(a, 'spark');
          } else firePractice(a, tinder ? 0.012 : 0.004);
        }
      } else if (a.hand === 2 && stick[i] > 0 && stickDry(i) > 0.5 && (!SOC.fireNatural || SOC.fireMaking)) {
        // (a blow of a stick on a stick is not rubbing: banging never heats wood to an ember — entry 78; only the old links count it)
        // rubbing or drilling dry wood on wood heats it: smoke, then black dust, then perhaps a glowing
        // ember that must be blown into flame. A skilled hand does it within minutes; a beginner can try
        // for days and never get there.
        a.stk = 'rub';
        a.rub = a.lastRub === tick - 1 ? (a.rub || 0) + 1 : 1;
        a.lastRub = tick;
        const sk = a.fsk || 0;
        if (sk > 0.15 && rnd() < sk) a.bonus[6] += 0.02 * (1 - sk); // smoke rising from the wood
        if (rnd() < (a.rub >= 4 ? 0.0004 : 0) + 0.6 * sk * sk && SOC.fireMaking && ignite(i, 0.08)) fireMade(a, 'rub');
        else if (a.rub >= 2) firePractice(a, 0.004); // only steady, sustained rubbing teaches anything
      } else if ((LW('tools') ? toolHammer(a) : a.hand === 1) && nut[i] > 0.05 && !SOC.hardNuts) {
        // the old rule (--easy-nuts): every strike on a nut opens it
        a.stk = 'nut';
        a.stkOk = tick;
        const b = Math.min(nut[i], 0.25);
        nut[i] -= b;
        { const u = b * 110 * MEAL(a), got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1680); } ledgerEat(a, got, 'nut'); }
        a.nuts++;
        if (hu > 0.5) a.ev[2] = 'it cracked a nut open with a stone after going hungry on day ' + dn;
        did(a, 'nut');
        if (!firsts.nut) {
          firsts.nut = 1;
          log(a.name + ' cracked a nut open with a stone. Nobody showed them how.');
        }
      } else if ((LW('tools') ? toolHammer(a) : a.hand === 1) && nut[i] > 0.05) {
        // Cracking a nut is hard (backlog A26; docs/design/nut-cracking-hard.md). Experienced Bossou chimpanzees open a
        // whole kernel in 83% of bouts (Berdugo et al. 2024); young ones start at about 3.5 years and take years to learn
        // (Inoue-Nakamura & Matsuzawa 1997; Biro et al. 2003); naive wild chimpanzees given nuts and stones never cracked
        // them (Koops et al. 2022). Here a strike succeeds with a chance that grows only with the hominin's OWN strikes
        // on nuts (its hands learning), from a beginner's SOC.nutP0 toward 0.83; before 3.5 years it never succeeds.
        // Nothing is learned by watching here: whatever is copied goes through the brains.
        a.stk = 'nut';
        a.nutTry = (a.nutTry || 0) + 1;
        a.nutT = tick;
        const sk = a.nsk || 0,
          p = a.age >= 3.5 * TY ? SOC.nutP0 + (SOC.nutCeil - SOC.nutP0) * sk : 0;
        a.nsk = sk + SOC.nutG * (1 - sk);
        // --effort-counts (entry 306): a struck shell stays cracked. Before, a failed blow left the nut untouched, so cracking was an
        // all-or-nothing lottery with no path from bad to good. Now each blow adds its chance to the shell's damage here (SHELL) and the
        // kernel comes open when the damage is complete: the average number of blows is unchanged. Experienced chimpanzees open a WHOLE
        // kernel in 83% of bouts (Berdugo et al. 2024), so the other bouts leave a part-opened nut, not an untouched one.
        if (SOC.effortCounts && p > 0) { used('effortCounts'); SHELL[i] = Math.min(1, (SHELL[i] || 0) + p); SHELLT[i] = tick; }
        if (SOC.effortCounts ? p > 0 && SHELL[i] >= 1 : rnd() < p) {
          if (SOC.effortCounts) SHELL[i] = 0;
          a.stkOk = tick;
          // The kernel is eaten only as far as the stomach has room; the rest stays in the shell on the ground. This site never called
          // eatCap at all, so a cracked nut had no cap of any kind and its surplus went the way of the rest (entry 339).
          const b0 = Math.min(nut[i], 0.25), un0 = b0 * 110 * MEAL(a), un = Math.min(un0, gutRoomUnits(a, 'nut')), b = un0 > 0 ? b0 * (un / un0) : b0;
          nut[i] -= b;
          { const u = un, got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1705); } ledgerEat(a, got, 'nut'); }
          a.nuts++;
          if (hu > 0.5) a.ev[2] = 'it cracked a nut open with a stone after going hungry on day ' + dn;
          did(a, 'nut');
          if (!firsts.nut) {
            firsts.nut = 1;
            log(a.name + ' cracked a nut open with a stone, the first in this world.');
          }
        }
      } else if (SOC.digAct && (a.hand === 1 || a.hand === 2 || a.hand === 3) && ROOT[i] > 0.05 && !(a.hand === 3 && meatAt(a.x, a.y, 0)) && !(a.hand === 1 && (nut[i] > 0.05 || stone[i] > 0 || marrowAt(a.x, a.y)))) {
        // digging with a tool is an act (entry 85): a strike with a stick, flake or stone into the ground where roots are loosens them
        // with the tool's chance (SOC.digStick, digFlake, digStone, as before), leaving them dug up and lying ready to eat
        if (SOC.foodKinds) digPay(a, 1); else { { const e0_ = a.e; a.e -= 0.15; el(a, a.e - e0_, 1717); } ledgerWork(a, 0.15); }
        a.stk = 'dig';
        const pd = LW('tools') ? toolDig(a) * (a.hand === 3 ? dexOf(a) : 1) : a.hand === 2 ? SOC.digStick : a.hand === 3 ? SOC.digFlake * dexOf(a) : SOC.digStone; // --laws: by the tool's properties (tools.js)
        // --effort-counts (entry 306): soil you have broken stays broken. Each thrust adds its chance to the loosening here (LOOSE); the roots
        // come free when it is complete. The average number of thrusts is unchanged; it packs down again over days.
        if (SOC.foodKinds) { digUp(a, i, pd / SOC.digBare); a.stkOk = tick; did(a, 'dig'); if (!firsts.dig) { firsts.dig = 1; log(a.name + ' dug for roots with a tool.'); } } // the same digging, faster by as much as the tool is better than a hand
        else if (SOC.effortCounts) { used('effortCounts'); LOOSE[i] = Math.min(1, (LOOSE[i] || 0) + pd); LOOSET[i] = tick; }
        if (!SOC.foodKinds && (SOC.effortCounts ? LOOSE[i] >= 1 : rnd() < pd)) {
          if (SOC.effortCounts) LOOSE[i] = 0;
          a.stkOk = tick;
          const b = Math.min(ROOT[i], 0.3);
          ROOT[i] -= b;
          DUG[i] += b;
          if (a.hand === 2) did(a, 'dig');
          if (a.hand === 2 && !firsts.dig) {
            firsts.dig = 1;
            log(a.name + ' dug for roots with a stick.');
          }
        }
      } else if (a.hand === 3 && SOC.cutAct && SOC.homMeatKg && meatAt(a.x, a.y, 0)) {
        // a strike with a sharp flake on a carcass cuts meat off the bone (entry 82): SOC.cutKg in 15 minutes, left lying cut, ready to
        // eat fast — by whoever eats there. Nothing tells anyone to do it, or that it pays
        const m = meatAt(a.x, a.y, 0),
          free = Math.max(0, m.meat * m.kgU - (m.cut || 0));
        a.stk = 'cut';
        if (m.kgU > 0 && free > 0.01) {
          a.stkOk = tick;
          m.cut = (m.cut || 0) + Math.min(free, SOC.cutKg * (LW('tools') ? toolEdge(a) : 1)); // --laws: a duller edge cuts less
          if (LW('tools')) a.pendingUse = 2; // an edge use: dulls the flake
          did(a, 'butcher');
          if (!firsts.butcher) {
            firsts.butcher = 1;
            log(a.name + ' cut meat from a body with a sharp stone.');
          }
        }
      } else if ((LW('tools') ? toolHammer(a) : a.hand === 1) && SOC.marrow && marrowAt(a.x, a.y)) {
        // a bone cracked open with a stone: the marrow inside, rich in fat (the earliest known percussion marks on bones,
        // Bouri, 2.5 Ma: de Heinzelin et al. 1999). Birds and insects cannot reach it (realism audit, gap 5; --no-marrow)
        const mb = marrowAt(a.x, a.y),
          kgM = SOC.marrowKg && mb.marrowKg0 > 0,
          // in kg (entry 79): a strike cracks one of the eight long bones; marrow holds 7,860 kcal a kg (USDA, raw caribou marrow,
          // 786 kcal per 100 g), against the day's need; before, 0.1 unit at the value of meat
          b = kgM ? Math.min(mb.marrow, mb.marrowKg0 / 8) : Math.min(mb.marrow, 0.1);
        a.stk = 'bone';
        a.stkOk = tick;
        mb.marrow -= b;
        if (kgM) eatKg.Marrow = (eatKg.Marrow || 0) + b; // the record (changes nothing)
        { const u = kgM ? (b * homKgE(a) * SOC.marrowKcal) / SOC.meatKcal : b * SOC.marrowVal * MEAL(a), got = Math.min(u, Math.max(0, 100 - a.e)); { const e0_ = a.e; a.e = Math.min(100, a.e + u); el(a, a.e - e0_, 1759); } ledgerEat(a, got, 'marrow'); }
        did(a, 'marrow');
        if (!firsts.marrow) {
          firsts.marrow = 1;
          log(a.name + ' cracked a bone open with a stone and ate the marrow.');
        }
      } else if (a.hand === 1 && stone[i] > 0 && rnd() < SOC.flakeP * dexOf(a)) {
        a.stk = 'flake';
        a.stkOk = tick;
        stone[i]--;
        flake[i] = Math.min(6, flake[i] + 1);
        a.painA = Math.min(1, a.painA + 0.1);
        did(a, 'flake');
        if (!firsts.flake) {
          firsts.flake = 1;
          log(a.name + ' knocked a sharp-edged flake off a stone by striking two stones together.');
        }
      }
    } else if (act === A_ATK && a.sp === 0 && SOC.smallGame && a.smet >= 0 && a.kcd === 0 && !a.asleep && !carried(a)) {
      comeDown(a);
      smallTry(a); // --small-game (entry 461): what is at its feet comes first
    } else if (act === A_ATK && (a.sp === 2 || a.sp === 0) && a.kcd === 0 && !a.asleep && !(a.sp === 0 && SOC.babyNoAttack && carried(a))) {
      // (entry 100) a carried infant cannot attack: before, an infant riding its mother could take on an antelope or a buffalo in reach and be hurt by
      // it — most of the old eye's infant deaths (entry 99). Chimpanzee infants cling and nurse; hunting is by adolescents and adults. --babies-attack: the old rule
      // --fair-pick (entry 414): WHICH animal a hunter goes for. The old search took the FIRST edible one in its list - the neighbouring squares
      // in a fixed order, and inside a square the order creatures were made, so the founders, made first, were always ahead of any herd: a
      // hominin standing beside a whole herd was picked every time, and one hominin counted for as much as the herd's every head. Real hunters
      // meet individual animals; a leopard takes prey 'in proportion to availability' adjusted by its preferences (Hayward et al. 2006, J Zool
      // 270: preference indices from prey abundance), and its preference against primates is applied after (--hom-avoid). So with the switch,
      // every animal in reach is equally likely to be the one it meets: a herd counts by its heads. The same for a hominin hunting.
      // --surprise (entry 420): a hunter that stalks (S.stalk: it must get close unseen) does not go at prey that is awake and has seen a
      // hunter in the last half hour. THE EVIDENCE: Thomson's gazelles that had detected a cheetah were not attacked - 211 groups, 7,385
      // gazelles, a risk of death under 1 in 8,926 - and cheetahs, once detected, moved elsewhere; stalking predators rarely succeed once
      // prey is alert, while coursers (wild dogs, spotted hyenas) do not depend on surprise (FitzGibbon 1994, Behav Ecol Sociobiol 34:139-148,
      // pp. 144-146); a radio-tracked leopard detected and alarm-called at by monkeys left sooner than chance (Zuberbuhler, Jenny & Bshary 1999,
      // Ethology 105). It reads only what the prey's own senses gave it (darkness and sleep already blind them), and the prey's kind does not matter.
      const spotted = (o) => SOC.surprise && a.sp === 2 && a.S.stalk && !o.asleep && o.sawH !== undefined && tick - o.sawH <= 2;
      // --alarm-call (entry 421): a stalker called at, by an animal with it in sight within one square, in the last step, knows it is detected
      // and gives up there (Zuberbuhler, Jenny & Bshary 1999, Ethology 105: a radio-collared leopard, once monkeys detected it and called, left
      // its hiding place and the group sooner than chance) - so a companion's call guards an ape that did not see the cat itself.
      if (SOC.groundSabres && a.sp === 2 && a.S.climbUnknown) used('groundSabres:weighed');
      if (SOC.alarmCall && a.sp === 2 && a.S.stalk && !a.asleep) {
        used('alarmCall:weighed');
        for (const c of HEARD)
          if (c.an === 2 && !c.seized && c.a !== a && Math.abs(dxw(c.x - a.x)) <= 1 && Math.abs(c.y - a.y) <= 1) { // any alarm call: an ape's bark or a plant-eater's snort
            if (seenBy(a, c.a && !c.a.dead ? c.a : null, c.x, c.y) < 0.5) continue; // --roost-hunt: barked at from a tree in the dark, it stays
            a.alarmedT = tick; used('alarmCall:deterred');
            if (globalThis.__ALM) globalThis.__ALM.deterred = (globalThis.__ALM.deterred || 0) + 1;
            break;
          }
      }
      // FIX 28 Dec 2026 (entry 439): an infant clinging to its mother is not a separate animal for a hunter to pick. Before, the pick ran over
      // every body in reach, so a cat took a carried infant off a sleeping mother's belly at the easy rate and left her untouched: 10 of the
      // 11 tries at children under 4 on seed 11 were at infants being carried. The tree case already met the mother first (below); now the
      // ground does too: the hunter meets the mother, with the infant on her.
      const canTake = (o) => (!SOC.clearLine || a.sp === 3 || o.sp === 3 || noticed(a, o) || (used('clearLine:unnoticed'), false)) && !(a.sp === 2 && o.sp === 0 && carried(o)) && Math.abs(dxw(o.x - a.x)) <= 1 && Math.abs(o.y - a.y) <= 1 && edible(a, o) && (!o.up || climbs(a)) && !(a.alarmedT === tick && !o.asleep) && !(spotted(o) && seenBy(a, o, o.x, o.y) >= 0.5 && (used('surprise'), globalThis.__SUR && (globalThis.__SUR[o.sp === 0 ? 'hom' : 'other'] = (globalThis.__SUR[o.sp === 0 ? 'hom' : 'other'] || 0) + 1), true)) && !(SOC.passFix && a.sp === 2 && o.sp === 0 && tick < (a.homCd || 0)) && !(SOC.noBigAtk && a.sp === 0 && o.sp === 1 && o.S.mass && preyKg(o) > SOC.maxPreyKg);
      let t = null;
      if (SOC.fairPick) {
        used('fairPick');
        let tot = 0;
        const C = [];
        for (let yy = -1; yy <= 1; yy++)
          for (let xx = -1; xx <= 1; xx++) {
            const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
            if (l) for (const o of l) if (canTake(o)) { const w = o.herd ? Math.max(1, o.head || 1) : 1; C.push(o, w); tot += w; }
          }
        if (tot > 0) { let r = rnd() * tot; for (let q = 0; q < C.length; q += 2) if ((r -= C[q + 1]) < 0) { t = C[q]; break; } if (!t) t = C[C.length - 2]; }
        if (globalThis.__PICK && a.sp === 2 && tot > 0) { const P = globalThis.__PICK; P.n++; let hw = 0; for (let q = 0; q < C.length; q += 2) if (C[q].sp === 0) hw += C[q + 1]; P.homW += hw; P.totW += tot; P.exp = (P.exp || 0) + hw / tot; if (t && t.sp === 0) P.homPicked++; }
      } else
      for (let yy = -1; yy <= 1 && !t; yy++)
        for (let xx = -1; xx <= 1 && !t; xx++) {
          const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
          if (l) t = l.find(canTake) || null;
          if (globalThis.__PICK && a.sp === 2 && t) { /* counted below */ }
        }
      if (globalThis.__PICK && a.sp === 2 && !SOC.fairPick) { const P = globalThis.__PICK; let tot = 0, hw = 0; for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) { const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))]; if (l) for (const o of l) if (canTake(o)) { const w = o.herd ? Math.max(1, o.head || 1) : 1; tot += w; if (o.sp === 0) hw += w; } } if (tot > 0) { P.n++; P.homW += hw; P.totW += tot; P.exp = (P.exp || 0) + hw / tot; if (t && t.sp === 0) P.homPicked++; } } // diagnostics only (entry 414)
      // --confront (docs/design/heat-and-defence.md, off): a hominin can go at a hunter beside it, as chimpanzees mob, chase and
      // sometimes rob leopards (Tai, Boesch 1991) and a big male pulled an infant from a leopard (Gombe). No pull to do it is
      // added: the brain chooses A_ATK or not. The fight uses the rules already in place for a hominin striking an animal:
      // the same chance to land a blow, harm by its weight (with awake grown hominins beside it helping, as a pack helps a
      // hunter) against the hunter's, and the same 0.3 chance to be hurt back by size. The hunter feels the pain and learns
      // from it like any creature; nothing makes it give up.
      if (!t && SOC.confront && a.sp === 0) {
        used('confront:weighed'); // a hominin chose to attack with nothing else in reach: is there a hunter to go at?
        let h = null;
        for (let yy = -1; yy <= 1 && !h; yy++)
          for (let xx = -1; xx <= 1 && !h; xx++) {
            const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
            if (l) h = l.find((o) => o.sp === 2 && !o.dead && (!o.up || climbs(a)) && (!SOC.clearLine || noticeT(a, o) === tick)) || null;
          }
        if (h) {
          used('confront');
          if (!h.up) comeDown(a);
          a.kcd = 4;
          let help = 0;
          for (let yy = -1; yy <= 1; yy++)
            for (let xx = -1; xx <= 1; xx++) {
              const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
              if (l) for (const o of l) if (o !== a && o.sp === 0 && !o.dead && !o.asleep && o.age >= o.S.mat) help++;
            }
          const HS = h.S;
          globalThis.__CF = globalThis.__CF || {}; const CF = globalThis.__CF; // diagnostics only (entry 242): what confrontations do
          if (SOC.chargeRetreat) { // --charge-retreat (entry 414): being charged is a threat whether or not a blow lands: the weight coming at it against its own
            let kg = 0;
            for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) { const l = G[idx(wx(h.x + xx), clamp(h.y + yy, 0, H - 1))]; if (l) for (const o of l) if (o.sp === 0 && !o.dead && !o.asleep && o.age >= o.S.mat) kg += bodyKg(o); }
            h.threat = Math.min(1, kg / (HS.mass || 50)); h.threatT = tick; h.hurtX = a.x; h.hurtY = a.y; used('chargeRetreat');
          }
          CF.tries = (CF.tries || 0) + 1; h.cfT = tick; if (h.asleep) CF.asleep = (CF.asleep || 0) + 1; CF['k' + h.k] = (CF['k' + h.k] || 0) + 1; CF.help = (CF.help || 0) + help;
          if (rnd() < SOC.huntP * (a.hand === 2 ? 1.5 : a.hand === 3 ? 1.25 : 1) * (h.asleep ? 0.8 : 0.35)) {
            h.hp -= 12 * Math.min(1, (bodyKg(a) * (1 + 0.6 * help)) / (HS.mass || 50));
            h.painA = Math.min(1, h.painA + 0.8);
            h.rage = 1;
            h.hurtT = tick; h.hurtX = a.x; h.hurtY = a.y; // --hurt-retreat: where the blow came from
            if (globalThis.__ENC) for (const k in globalThis.__ENC) if (k.startsWith(h.id + ':') && k.endsWith(':' + ((tick / DAY) | 0))) globalThis.__ENC[k].struck++;
            CF.hit = (CF.hit || 0) + 1;
            if (h.hp <= 0) {
              CF.hunterKilled = (CF.hunterKilled || 0) + 1;
              h.dead = true;
              h.cause = 'killed by people';
            }
          }
          if (!h.asleep && rnd() < 0.3) {
            a.hp -= 10 * (HS.size || 1);
            a.painA = Math.min(1, a.painA + 0.6);
            ouch(a, 0.6, 'hunter');
            a.ev[0] = 'it was hurt by a ' + HS.n.toLowerCase() + ' it went at on day ' + dn;
            CF.hurt = (CF.hurt || 0) + 1;
            if (a.hp <= 0) {
              CF.hominidDied = (CF.hominidDied || 0) + 1;
              a.dead = true;
              a.cause = 'killed by a predator';
            }
          }
          globalThis.__CONF = (globalThis.__CONF || 0) + 1; // diagnostics only: how often it happened
        }
      }
      // --real-trees (entry 432): an ape up a tree is not simply 'taken by a climber'. The hunter climbs the trunk and goes out along the ape's
      // limb only as far as the limb holds both of them (the bending law, the same safety the ape keeps); it seizes the ape only if that is
      // within a strike. The climb may wake a sleeper (sound of claws, the tree moving): awake, the ape has seen it, and a stalker that has
      // been seen gives up (--surprise, FitzGibbon 1994). Out of reach, the hunter passes it by, as it passes by any hominin it leaves alone.
      if (SOC.realTrees && t && a.sp === 2 && t.sp === 0 && t.up && climbs(a)) {
        used('realTrees:weighed');
        const who = carried(t) && t.mom.up ? t.mom : t,
          ck = carriedBy(who),
          R = who.inTree ? treeReach(a, bodyKg(a), who, bodyKg(who) + (ck ? bodyKg(ck) : 0)) : null;
        if (R) {
          const TS = globalThis.__TREES;
          if (TS) { TS.tries = (TS.tries || 0) + 1; if (t.asleep) TS.asleep = (TS.asleep || 0) + 1; }
          // --falls-caused: whether the sleeper wakes is not a dice but where it is in its sleep: deep (slow-wave) sleep is the hardest to
          // wake from; in light or dreaming sleep the claws on bark and the tree moving wake it (LAWS.sleepStage). Woken, it has seen the
          // hunter, and a stalker that has been seen gives up (--surprise); where it sits is where it chose to sit.
          const fcW = SOC.fallsCaused, stg = fcW ? sleepStageOf(who) : null;
          const knew = !who.asleep && who.sawH !== undefined && tick - who.sawH <= 2, held = getsAway(who) < 0.5; // --roost-hunt: did it know before this step, and is it held in its tree by the dark?
          if (held) { used('roostHunt'); for (const o of [who, ck]) if (o) { o.inTreeT = tick; o.inTreeBy = a.S.n; } }
          if (t.asleep && (fcW ? stg !== 'deep' : rnd() < LV(LAWS.inTree.wake))) {
            for (const o of [t, who, ck]) if (o) ((o.asleep = false), (o.sawH = tick));
            used('realTrees:woke');
            if (TS) TS.woke = (TS.woke || 0) + 1;
          }
          // BUG FIXED 31 Dec 2026 (entry 496): the claws and the shaking that wake a light sleeper reached no one who was awake already, so an ape
          // wide awake in its tree was the easiest of all to take (12 of the 24 leopard attacks of entry 486). The one holding the limb feels it.
          else if (!who.asleep) {
            for (const o of [t, who, ck]) if (o && !o.asleep) o.sawH = tick;
            used('realTrees:felt');
            if (TS) TS.felt = (TS.felt || 0) + 1;
          }
          if (fcW && TS && t.asleep) TS.deepAsleep = (TS.deepAsleep || 0) + 1;
          if (!R.reach) {
            used('realTrees:outOfReach');
            if (TS) TS.outOfReach = (TS.outOfReach || 0) + 1;
            t.ev[0] = 'a ' + a.S.n.toLowerCase() + ' climbed its tree on day ' + dn + ' but the limb would not hold it near enough (' + R.ox.toFixed(1) + ' m out; it got to ' + R.hx.toFixed(1) + ' m)';
            if (held) a.kcd = 4; // --roost-hunt: it may try again in an hour (Busse 1980: attacks went on for hours, two kills at least an hour after the first)
            else if (SOC.passFix) a.homCd = tick + SOC.passCd; else a.kcd = SOC.passCd;
            t = null;
          } else if (SOC.surprise && a.S.stalk && who.sawH === tick && !who.asleep && (!held || !knew)) { // whoever holds the limb has seen it: the infant asleep on her is not left to it
            used('surprise');
            if (TS) TS.detected = (TS.detected || 0) + 1;
            if (held) { a.kcd = 1; used('roostHunt:found'); if (TS) TS.warned = (TS.warned || 0) + 1; } // it has only now found out: what it does next is its own move, and the hunter comes on after it
            else seenBy(a, t, t.x, t.y);
            t = null;
          } else if (TS) { TS.reached = (TS.reached || 0) + 1; if (held && knew) TS.stillThere = (TS.stillThere || 0) + 1; } // it knew, had its move, and sits within reach
        }
      }
      // --footsteps (entry 453): a stalker creeps the last metres to its prey on the ground (to about 5 m before the rush: Stander et al.
      // 1997), and its steps make a sound by what lies underfoot (talk.js stepDbAt). Prey that has not already seen it may hear it, by the
      // same sound physics as any call and its own ears (stepOver). Awake, the new sound turns its head (the orienting reflex) and it sees the
      // hunter; asleep, it wakes unless it is in deep sleep (LAWS.sleepStage, as for claws on bark). A stalker that has been seen gives up
      // (--surprise, FitzGibbon 1994). What the prey then does is its own choice. Nothing here is a chance.
      if (SOC.footsteps && t && a.sp === 2 && a.S.stalk && !t.up && !(t.sawH !== undefined && tick - t.sawH <= 2)) {
        used('footsteps:weighed');
        const over = stepOver(t), FS = globalThis.__FS;
        if (FS) { FS.tries = (FS.tries || 0) + 1; FS.over = (FS.over || 0) + over; if (t.asleep) FS.asleep = (FS.asleep || 0) + 1; }
        if (over > 0 && !(t.asleep && sleepStageOf(t) === 'deep')) {
          used('footsteps');
          const woke = t.asleep;
          if (woke) t.asleep = false;
          t.sawH = tick;
          if (FS) { FS.heard = (FS.heard || 0) + 1; if (woke) FS.woke = (FS.woke || 0) + 1; }
          if (t.ev) t.ev[0] = (woke ? 'it woke to' : 'it heard') + ' a ' + a.S.n.toLowerCase() + ' creeping close on day ' + dn + ' and saw it';
          if (SOC.surprise) { used('surprise'); seenBy(a, t, t.x, t.y); t = null; if (FS) FS.gaveUp = (FS.gaveUp || 0) + 1; }
        }
      }
      // Hunters take primates less than their share of the available prey (Hayward et al. prey-preference papers: leopard 2.8% of kills against 5.1% of prey, ratio 0.55; spotted hyena 0.75% against 26.1%, ratio 0.03): a try at a hominin is dropped with chance 1 - homAvoid (--hom-avoid)
      // --hom-try X (entry 151): of the tries at a hominin that remain, only this share go ahead (a calibration of an unknown, the hunters' stalking, against the real attack rate on chimpanzees)
      if (globalThis.__ENC && t && a.sp === 2 && t.sp === 0) { const e = globalThis.__ENC[a.id + ':' + t.id + ':' + ((tick / DAY) | 0)]; if (e) e.chose = (e.chose || 0) + 1; } // diagnostics (entry 412)
      if (t && a.sp === 2 && t.sp === 0 && SOC.homTry < 1 && rnd() >= SOC.homTry) {
        if (SOC.passFix) a.homCd = tick + SOC.passCd; else a.kcd = SOC.passCd; // --pass-fix (entry 249): passing a hominin by leaves only hominins alone, not all prey; --pass-cd (entry 152): how many steps the hunter leaves it alone after passing it by (4 = the old retry within the hour)
        t = null;
      }
      if (t && a.sp === 2 && t.sp === 0 && SOC.homAvoid && rnd() >= (a.S.homAvoid ?? 1)) {
        if (SOC.passFix) a.homCd = tick + SOC.passCd; else a.kcd = SOC.passCd;
        t = null;
      }
      if (t) {
        a.kcd = 4;
        const gut0 = HUNTLOG && gutOn(a) ? gutFill(a) : 0, e0 = a.e, g0 = a.gulpT; // before the attack, for the record only
        const T = t.S;
        if (!t.up) comeDown(a); // --come-down: its prey is on the ground
        // bigger prey is harder to bring down alone; hunters of the same kind close by help (a pack)
        let help = 0;
        if (a.sp === 2)
          for (let yy = -1; yy <= 1; yy++)
            for (let xx = -1; xx <= 1; xx++) {
              const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
              if (l)
                for (const o of l)
                  if (o !== a && o.k === a.k && !o.dead && !o.asleep && o.age >= o.S.mat) help++;
            }
        // --solo-hunt (entry 412): a hunter of a kind that hunts alone gets no help from another of its kind beside it. Adult leopards are
        // solitary, meeting only to mate or as a mother with cubs (fact sheets and reviews; entry 410 counted a second leopard as a 'pack' in
        // kills). Kinds whose hunting is unknown (Dinofelis, Homotherium, the sabre-tooth) keep the old rule; hyenas hunt in groups.
        if (SOC.soloHunt && a.sp === 2 && a.S.solo) used('soloHunt:weighed'); // a solitary hunter's help is weighed every strike, even when none is beside it (tests/features-really-run)
        if (SOC.soloHunt && a.sp === 2 && a.S.solo && help) { used('soloHunt'); help = 0; }
        // diagnostics only (entry 406): every hunter try at a hominin, with its circumstances - recording, changes nothing
        let pkc = null;
        if (globalThis.__PK && a.sp === 2 && t.sp === 0) {
          let n1 = 0, n3 = 0;
          for (const o of ag) if (o !== t && o.sp === 0 && !o.dead && !o.gone && o.age >= o.S.mat) { const d = Math.max(Math.abs(dxw(o.x - t.x)), Math.abs(o.y - t.y)); if (d <= 1 && !o.asleep) n1++; if (d <= 3) n3++; }
          pkc = { day: (tick / DAY) | 0, hour: +(((tick % DAY) / DAY) * 24).toFixed(2), night: isNightAt(t.x) ? 1 : 0, asleep: t.asleep ? 1 : 0, up: t.up ? 1 : 0,
            awakeAdultsNear1: n1, adultsWithin3: n3, hunter: a.S.n, pack: help, victimAge: +(t.age / TY).toFixed(1), carried: carried(t) ? 1 : 0, momAsleep: carried(t) && t.mom.asleep ? 1 : 0, cover: +(tree[idx(t.x, t.y)] || 0).toFixed(2), ripe: +(fruit[idx(t.x, t.y)] || 0).toFixed(1), victimHp: +t.hp.toFixed(0), victimKg: +bodyKg(t).toFixed(0), res: 'pending',
            name: t.name, fem: t.sex ? 1 : 0, founder: t.found ? 1 : 0, x: t.x, y: t.y, act: t.act, e: +t.e.toFixed(0), w: +t.w.toFixed(0), fear: +(t.fear || 0).toFixed(2),
            localHour: +((((tick % DAY) / DAY + 0.5) % 1) * 24).toFixed(1) }; // entry 410: who, where, doing what (the valley clock: local = tick/DAY + 0.5)
          globalThis.__PK.push(pkc);
        }
        // Prey bigger than a hunter takes by preference (the owner, 14 Nov 2026: they may try, from hunger or boldness, and pay for it).
        // 'soft' (default): it can try; above its preferred size success falls steeply (× (preferred ÷ prey)^SOC.bigK), a pack
        // widening what it can take; prey heavier than the hunter fights back. 'hard' (entry 64): never succeeds nor wounds.
        // --hunters-any-prey: neither (the old rule). Its brain learns from the pain; boldness is left to selection.
        if (t.herd && SOC.herdYoung) t.drawKg = drawHerdKg(t); // in a herd, it meets one animal of the herd's mix (A36)
        const bigRule = a.sp === 2 && t.sp === 1 && a.S.preyMax && T.mass ? SOC.preyRule : 'none',
          over = bigRule !== 'none' ? preyKg(t) / (a.S.preyMax * SOC.preyMaxX * (bigRule === 'soft' ? 1 + 0.6 * help : 1)) : 0,
          tooBig = bigRule === 'hard' && over > 1;
        const odds = clamp((bodySize(a) * (1 + 0.6 * help)) / (t.sp === 0 ? bodySize(t) : T.size || 1), 0.15, 1.3),
          pc =
            a.sp === 0
              ? (t.sp === 3 && ERA === 'hominin' && !SOC.homFish ? 0 : t.sp === 1 && SOC.smallPrey && T.mass && preyKg(t) > SOC.maxPreyKg ? 0 : SOC.huntP) * // no fish before about 1.95 Ma (Braun et al. 2010); only small prey (realism audit, gap 7)
                (a.hand === 2 ? 1.5 : a.hand === 3 ? 1.25 : 1) *
                // a person alone is slow and weak next to a deer or a bison; a rabbit can be grabbed
                (t.sp === 3 ? 1 : (t.asleep ? 0.8 : 0.35) * Math.min(1, 0.6 / (T.size || 1)))
              : tooBig
                ? 0 // too big for this hunter (the 'hard' rule of entry 64)
                : (t.sp === 0 ? (t.asleep || t.age < T.mat * T.wn ? SOC.atkHomEasy : SOC.atkHom) : t.asleep || t.age < T.mat * T.wn ? SOC.atkEasy : SOC.atkP) * Math.min(1, odds) * (t.up ? 0.35 : 1) * (bigRule === 'soft' && over > 1 ? over ** -SOC.bigK : 1) * (SOC.huntRecord && a.sp === 2 && t.sp !== 0 ? huntWin(a) : 1);
        if (SOC.huntRecord && a.sp === 2) huntEffort(a);
        const hit = rnd() < pc;
        if (!hit && SOC.cleanMiss && a.sp === 2 && t.sp === 0) a.homCd = tick + (getsAway(t) < 0.5 ? 4 : SOC.passCd); // --roost-hunt: in a tree in the dark it goes on trying. --clean-miss (entry 474): a failed attack ends the meeting; the record's outcomes are per meeting (Boesch 1991), and 5 of its 6 wounded were not finished off
        if (pkc) { pkc.pc = +pc.toFixed(3); pkc.res = hit ? 'killed outright' : 'missed'; } // diagnostics only (entry 406)
        if (globalThis.__ENC && a.sp === 2 && t.sp === 0) { const e = globalThis.__ENC[a.id + ':' + t.id + ':' + ((tick / DAY) | 0)]; if (e) { e.tried++; if (hit) e.killed = 1; } }
        if (hit) {
          t.dead = true;
          t.cause = a.sp === 0 ? 'caught by a person' : 'killed by a predator';
          t.killedBy = a.S.n + (a.sp === 0 ? ' (caught)' : ''); // for the record (the ledger), changes nothing
          t.killer = a; // the carcass knows whose kill it is (A35)
          seizedCall(t); // --attack-scream (entry 410)
          // BUG FIXED 27 Dec 2026 (entry 410): a kill is loud (the comment below, Kruuk 1972), but only a victim that died of its bites LATER
          // made the noise; one killed outright - 15 of the 16 hominin kills in entry 406 - died in silence. Now both are heard.
          if (SOC.noises) { STRIKESND.push({ x: t.x, y: t.y, a, L: 100, f: 800, k: 'kill' }); if (globalThis.__SS) globalThis.__SS.killMade = (globalThis.__SS.killMade || 0) + 1; }
          if (a.sp === 2) t.eaten = gutOn(a) ? 0 : 0.6; // with a stomach, what it eats is counted below
          if (a.sp === 2) kills[t.sp]++;
          else if (t.sp === 1) {
            did(a, 'hunt');
            if (!firsts.hunt) {
              firsts.hunt = 1;
              log(a.name + ' brought down a ' + T.n.toLowerCase() + '. Nobody taught them.');
            }
          } else {
            fished++;
            a.nfish = (a.nfish || 0) + 1;
            followed(a, 'fish', 'caught a fish');
          }
          const preyW = t.sp === 0 ? bodyKg(t) : t.sp !== 3 && t.S.mass ? preyKg(t) : 0,
            meatKg = preyW * eatShare(a, preyW); // what of it can be eaten: the edible flesh (A42), or what this hunter's jaws manage (--whole-kill)
          // it remembers where it ate, as every creature remembers where it found food (A38, entry 71); before, only eating plants
          // wrote this memory, so a hunter could not find its way back to its own kill. --hunters-forget-kills: the old rule
          if (a.sp === 2 && SOC.meatMemory) ((a.mf = { x: t.x, y: t.y }), (a.mfT = tick));
          if (gutOn(a) && meatKg) t.eaten = Math.min(1, (t.eaten || 0) + gulp(a, meatKg * (1 - (t.eaten || 0))) / meatKg);
          else if (!(a.sp === 0 && t.sp === 1)) { const e0_ = a.e; a.e = Math.min(
            100,
            a.e +
              (t.sp === 3
                ? a.sp === 0
                  ? 30
                  : 20
                : t.sp === 1
                  ? 70 * Math.min(1.3, T.size || 1)
                  : t.sp === 0
                    ? 70
                    : 50)
          ); el(a, a.e - e0_, 1904); }
          if (a.sp === 2 && t.sp !== 3)
            for (let yy = -2; yy <= 2; yy++)
              for (let xx = -2; xx <= 2; xx++) {
                const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
                if (l)
                  for (const o of l)
                    // a kill feeds the young — and, if it is big, the rest of the pack too
                    if (o !== a && o.k === a.k && !o.dead && (o.age < o.S.mat || (T.size || 1) > 1.5)) {
                      if (SOC.meatMemory) ((o.mf = { x: t.x, y: t.y }), (o.mfT = tick)); // where it ate (A38)
                      if (gutOn(o) && meatKg) t.eaten = Math.min(1, (t.eaten || 0) + gulp(o, meatKg * (1 - (t.eaten || 0))) / meatKg);
                      else { const e0_ = o.e; o.e = Math.min(100, o.e + 35 * Math.min(1.5, T.size || 1) * MEAL(o)); el(o, o.e - e0_, 1926); }
                      o.ev[2] = 'it shared a kill on day ' + dn;
                    }
              }
          a.ev[2] = (a.sp === 0 ? 'it caught a fish' : 'it caught prey') + ' after going hungry on day ' + dn;
          if (a.sp === 0 && fished === 1) log('A person caught a fish for the first time.');
          if (t.sp === 2) log('A starving predator ate another predator.');
        } else if (cleanMiss(a, t)) {
          // --clean-miss (entry 474): it got out of the way untouched. Awake now, it has seen what came at it and learns its look; a stalker that has been seen leaves (--surprise)
          t.asleep = false;
          t.sawH = tick;
          learnSight(t, 5, 0.15);
          if (SOC.surprise && a.S.stalk) seenBy(a, t, t.x, t.y);
          t.ev[0] = 'a ' + a.S.n.toLowerCase() + ' sprang at it and missed on day ' + dn;
          if (pkc) pkc.res = 'missed, unhurt'; // diagnostics only
        } else if (t.sp !== 3 && !tooBig) {
          // big prey fights back: a buffalo's horns can badly hurt, even kill, a hunter that takes it on alone (registered:
          // the same 0.3 chance as for hominins, harm by how much heavier the prey is)
          if (bigRule === 'soft' && a.S.mass && preyKg(t) > a.S.mass && rnd() < 0.3) {
            a.hp -= 10 * Math.min(3, preyKg(t) / a.S.mass);
            a.painA = Math.min(1, a.painA + 0.6);
            ouch(a, 0.6, 'prey');
            if (a.usedTo) a.usedTo[T.n] = 0; // --fear-fades: hurt by this kind, it is wary of it again
            a.ev[0] = 'it was hurt by a ' + T.n.toLowerCase() + ' it attacked on day ' + dn;
            if (a.hp <= 0) {
              a.dead = true;
              a.cause = 'killed by its prey';
            }
          }
          // big prey fights back: a bison's horns or a deer's hooves can badly hurt a hunter on foot
          if (a.sp === 0 && (T.size || 1) > 0.8 && rnd() < 0.3) {
            a.hp -= 10 * (T.size || 1);
            a.painA = Math.min(1, a.painA + 0.6);
            ouch(a, 0.6, 'prey');
            if (a.usedTo) a.usedTo[T.n] = 0; // --fear-fades: hurt by this kind, it is wary of it again
            a.ev[0] = 'it was hurt by a ' + T.n.toLowerCase() + ' it attacked on day ' + dn;
          }
          // a bite harms big prey less: by the weight of the hunter (or its pack) against the prey's, full harm when the prey is no
          // heavier (soft rule; an assumption) — before, failed bites wore a 600 kg buffalo down like a hare (entry 65)
          // and a hominin's bare-handed strike the same way, by its own weight against the prey's (Fable's review, 14 Nov: before,
          // failed strikes wore a 600 kg buffalo down like a hare; entry 69). --old-hominin-strikes: the old rule (always 12)
          t.hp -=
            (a.sp === 0 ? 12 : 25) *
            (bigRule === 'soft' && a.S.mass
              ? Math.min(1, (a.S.mass * (1 + 0.6 * help)) / preyKg(t))
              : a.sp === 0 && SOC.homStrikeKg && t.sp === 1 && T.mass
                ? Math.min(1, bodyKg(a) / preyKg(t))
                : 1);
          t.painA = Math.min(1, t.painA + 0.8);
          ouch(t, 0.8, 'bitten');
          seizedCall(t); // --attack-scream (entry 410): bitten, it screams at once
          t.rage = 1; // attacked, it is angry as well as afraid
          learnSight(t, 5, 0.15); // and now it knows what a hunter looks like
          t.ev[0] = 'it was bitten by a predator on day ' + dn;
          if (t.hp <= 0) {
            t.dead = true;
            t.cause = 'killed by a predator';
            // --noises (entry 266): a kill is loud - the victim's screams and the killer's growls (100 dB at 1 m, about 800 Hz: an assumption;
            // hyenas and lions find kills by such sounds from far off: Kruuk 1972)
            if (LW('coat')) spillAdd(idx(t.x, t.y), 'blood', LV(LAWS.rate.bloodShed) * (t.drawKg || (t.S && t.S.mass) || 40) * 1000); // --laws: blood shed where it died (mL)
            if (SOC.noises) { STRIKESND.push({ x: t.x, y: t.y, a, L: 100, f: 800, k: 'kill' }); if (globalThis.__SS) globalThis.__SS.killMade = (globalThis.__SS.killMade || 0) + 1; }
            t.killedBy = a.S.n + ' (wounds)';
            if (pkc) pkc.res = 'bitten to death'; // diagnostics only (entry 406)
            kills[t.sp]++;
          }
        }
        // the record of each hunter's attack, for measuring only (tools/analysis/hunt-measure.js; null unless asked for; changes nothing)
        if (HUNTLOG && a.sp === 2)
          HUNTLOG.push({ k: a.S.n, adult: a.age >= a.S.mat, prey: t.sp === 0 ? 'Hominin' : T.n, kg: t.sp === 0 ? bodyKg(t) : T.mass ? preyKg(t) : 0, asleep: !!t.asleep, young: t.age < T.mat * T.wn, eating: t.act === A_EAT, fear: t.fear || 0, hungry: e0, gut: gut0, sinceGulp: g0 === undefined ? null : (tick - g0) / 4, hit, wound: !hit && !!t.dead, tick });
      }
    }
    // BUG FIXED 30 Dec 2026 (entry 486): whether it ate was read off its energy rising in the same step. With a stomach (--hom-gut) food goes into the stomach first and the energy comes
    // hours later, so almost no meal was remembered (24 of 25 apes held no food place after 6 days; the place came to mind 2% of the time awake, 60% without a stomach), and those
    // around it seldom saw it eat. What it swallowed is what counts. Without a stomach: as before.
    const ate = a.sp === 0 && act === A_EAT ? (homGutOn(a) ? a.mealU || 0 : a.e - eAct) : 0;
    if (a.pick) { likeLearn(a, a.pick, ate); a.pick = null; }
    a.mealU = 0;
    if (SOC.traces && a.sp === 0 && act === A_EAT && ate > 0) traceGain(a, ate);
    if (SOC.emptyEat > 0 && a.sp === 0 && act === A_EAT && eAct < 99.5 && ate <= 0) { const e0_ = a.e; a.e = Math.max(0, a.e - (a.S.dE / DAY) * SOC.emptyEat * BURN(a)); el(a, a.e - e0_, 1986); } // entry 220 (off = 0): an eat step that raised nothing, with room to eat, costs this many extra steps' worth of resting burn (reaching, digging, searching); nothing forbids it
    if (a.sp === 0 && act === A_EAT && ate > 0) a.ateT = tick; // (honest watching) it visibly ate: no random numbers, nothing else reads it
    if (globalThis.__HUN && a.sp === 0 && act === A_EAT && a.age >= a.S.mat && eAct < 50) { const M = globalThis.__HUN, q = a.sex ? 'f' : 'm'; if (a.e > eAct) M[q + 'EatOk'] = (M[q + 'EatOk'] || 0) + 1; } // diagnostics only (entry 215)
    if (globalThis.__HUN && a.sp === 0 && act === A_EAT && a._ce !== undefined) { const M = globalThis.__HUN, q = (a.e < 50 || eAct < 50 ? 'H' : 'W') + (a._ce ? 'food' : 'none') + (a.e > eAct ? 'Gain' : 'NoGain'); M[q] = (M[q] || 0) + 1; M[(eAct >= 99.5 ? 'full' : 'notfull') + (a._ce ? 'Food' : 'None')] = (M[(eAct >= 99.5 ? 'full' : 'notfull') + (a._ce ? 'Food' : 'None')] || 0) + 1; } // diagnostics only (entry 217): eat steps by hungry/well-fed, food under foot or not, energy gained or not, and whether the store was already full
    if (globalThis.__HUN && a.sp === 0 && act === A_EAT && a._ty !== undefined && eAct < 50) { const M = globalThis.__HUN, q = 'T_' + a._ty + (a.e > eAct ? '_gain' : '_none'); M[q] = (M[q] || 0) + 1; { const w = 'Q' + Math.min(3, Math.floor(tick / (DAY * 365 / 4))) + (a._ty === 'none' ? 'air' : 'food'); M[w] = (M[w] || 0) + 1; if (a._ty === 'none') { let nb = 0; for (let ss = 0; ss < 8; ss++) nb = Math.max(nb, x[ss * NCH + 1]); const mh = a.mf && Math.abs(a.mf.x - a.x) < 1.5 && Math.abs(a.mf.y - a.y) < 1.5, sz = !(x[FOODIN] > 0 || x[FOODIN + 1] > 0 || x[IB + 16] > 0); const keys = ['AIR_n', mh ? 'AIR_memoryHere' : 'AIR_memoryElsewhereOrNone', sz ? 'AIR_underfootSensesZero' : 'AIR_underfootSensesAny', nb > 0.05 ? 'AIR_foodSeenAround' : 'AIR_nothingSeenAround', a.mf ? 'AIR_hasMemory' : 'AIR_noMemory', mh && sz ? 'AIR_memoryHere_sensesZero' : 'AIR_other']; for (const kk of keys) M[kk] = (M[kk] || 0) + 1; } const g = 'A' + (a.age < a.S.mat ? 'juv' : a.age > 0.8 * a.lf ? 'eld' : 'ad') + (a._ty === 'none' ? 'air' : 'food'); M[g] = (M[g] || 0) + 1; } } // diagnostics only (entry 217b)
    if (globalThis.__EAT && a.sp === 0 && act === A_EAT) { const M = globalThis.__EAT; M.att = (M.att || 0) + 1; if (a.e > eAct) { M.ok = (M.ok || 0) + 1; M.gain = (M.gain || 0) + (a.e - eAct); } } // diagnostics only (entry 204): counts eat steps that raised energy; no effect on worlds
    if (a.age % 48 === a.id % 48 && a.age > 48) lessons(a);
    // the first time someone sleeps inside a heap of branches people carried together
    if (a.sp === 0 && a.asleep && stick[idx(a.x, a.y)] >= 7) did(a, 'shelter'); // each hour asleep in a shelter
    if (a.sp === 0 && a.asleep && !firsts.shelter && stick[idx(a.x, a.y)] >= 7) {
      firsts.shelter = 1;
      log(a.name + ' slept in a shelter of piled branches. Nobody taught this.');
    }
  }
  // In the founders' practice before the world begins (world.js), nobody dies: hunger, thirst and pain are felt and
  // learned from, but a body is kept alive, as a child is kept alive by its mother.
  if (SOC.practice)
    for (const a of ag) {
      a.dead = false;
      a.cause = '';
      a.hp = Math.max(a.hp, 1);
      { const e0_ = a.e; a.e = Math.max(a.e, 1); el(a, a.e - e0_, 2007); }
      { const w0 = a.w; a.w = Math.max(a.w, 1); wl(a, a.w - w0, 'giftPractice'); }
      if (a.age > a.lf) a.age = a.lf;
    }
  // --body-reserve F (entry 252, off = 0): fat and lean. The 100-unit store is the body's ready fuel (mostly fat). When it is spent, a
  // starving body lives on by burning lean tissue (muscle and organs) until it has lost about 30% of it (Elia, Stubbs & Henry 1999: a lean
  // man dies having lost 89% of his fat and 38% of his protein, about 30% of his fat-free mass; lean tissue gives about 1,800 kcal a kg
  // with its water, fat 9,400: Hall 2008). The whole reserve = 0.89 x fat kg x 9,400 + 0.30 x lean kg x 1,800 kcal, fat share F of body
  // weight (wild-living apes are lean: bonobo females 3.6%, range under 1 to 8.6%, Zihlman & Bolter 2015). The part beyond the 100-unit
  // store is the lean reserve (a.res, store units). While it is used the store stays at 1 (the body feels starving); it is rebuilt slowly
  // (over about 60 days, from food beyond half a store: lean tissue comes back more slowly than fat, Dulloo & Jacquet 1998).
  if (SOC.bodyReserve > 0)
    for (const a of ag) {
      if (a.sp !== 0 || a.dead) continue;
      const kg = bodyKg(a), ks = kcalOfStore(a),
        rMax = Math.max(0, (0.89 * SOC.bodyReserve * kg * 9400 + 0.3 * (1 - SOC.bodyReserve) * kg * 1800 - 100 * ks) / ks);
      if (a.res === undefined) a.res = rMax;
      a.res = Math.min(a.res, rMax);
      if (a.e < 1 && a.res > 0) { used('bodyReserve'); a.res -= 1 - a.e; { const e0_ = a.e; a.e = a.res > 0 ? 1 : 0; el(a, a.e - e0_, 2025); } if (globalThis.__LED) a._lean = (a._lean || 0) + 1; }
      else if (a.e > 50 && a.res < rMax) { const g = Math.min(rMax - a.res, rMax / (60 * DAY), a.e - 50); a.res += g; { const e0_ = a.e; a.e -= g; el(a, a.e - e0_, 2026); } }
    }
  ag = ag.filter((a) => {
    let c = a.dead
      ? a.cause
      : a.hp <= 0
        ? a.wasW
          ? 'drowned'
          : 'its wounds'
        : a.w <= 0
          ? 'thirst'
          : a.e <= 0
            ? 'hunger'
            : a.age > a.lf
              ? 'old age'
              : null;
    if (!c) return true;
    // Write the cause back onto the body. Four of the causes — wounds, thirst, hunger, old age — were worked out HERE and never recorded
    // on the one who died, so anything reading a.cause saw nothing for them while st.deaths had them all. That cost a wrong report on
    // 22 Dec 2026: 15 of 25 deaths called "NOT RECORDED" when every one was in fact named. Nothing vanishes untracked, the causes included.
    a.cause = c;
    if (globalThis.__TDW && c === 'thirst' && a.sp === 0) { // diagnostic only (entry 260): where a thirst death happens
      let bd = 99;
      for (let r = 0; r <= 40 && bd === 99; r++)
        for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) {
          if (Math.max(Math.abs(xx), Math.abs(yy)) !== r) continue;
          const Y = a.y + yy; if (Y < 0 || Y >= H) continue;
          const j = idx(a.x + xx, Y);
          if (water[j] && !salt[j] && !deep[j] && !iced(j)) { bd = r; break; }
        }
      const T = globalThis.__TDW;
      T.push({ day: (tick / DAY) | 0, age: +(a.age / TY).toFixed(1), fem: a.sex ? 1 : 0, kid: ag.some((o) => o.mom === a && o.age < 4 * TY && !o.dead && !o.gone) ? 1 : 0, distSq: bd, mem: a.mw ? 1 : 0, memAgeD: a.mw ? +((tick - a.mwT) / DAY).toFixed(1) : -1, memDist: a.mw ? Math.round(Math.hypot(dxw(a.mw.x - a.x), a.mw.y - a.y)) : -1, asleep: a.asleep ? 1 : 0, e: Math.round(a.e) });
    }
    // the record of who killed what, in kg (the ledger; changes nothing)
    if (a.killedBy && (c === 'killed by a predator' || c === 'caught by a person')) {
      const kk = a.killedBy + ' > ' + a.S.n;
      killKg[kk] = (killKg[kk] || 0) + (a.S.mass ? preyKg(a) : a.sp === 0 ? bodyKg(a) : 0);
    }
    if (a.herd) {
      // one animal of a herd died: its carcass is left, and the herd goes on (preymap.js)
      const dk = a.S.n + ': ' + c;
      deaths[dk] = (deaths[dk] || 0) + 1;
      if (herdLoss(a, c)) return true;
      a.gone = true;
      return false;
    }
    a.gone = true;
    if (a.hand) putDown(a);
    leaveBody(a, c);
    // an animal killed by fire is cooked where it fell
    if (c === 'burned') COOK[idx(a.x, a.y)] += 0.5 * Math.min(2, a.S.size || 1);
    // nobody is told of a death: those bonded to it find out only through their own senses (below)
    const SEEN = { 'killed by a predator': 'killed', burned: 'fire', drowned: 'drowned', 'struck by lightning': 'lightning', 'its wounds': 'wounds' };
    if (SEEN[c]) ouch(a, 1, SEEN[c], true);
    const dk = a.S.n + ': ' + c;
    deaths[dk] = (deaths[dk] || 0) + 1;
    if (a.sp === 0)
      log(
        a.name +
          ' died (' +
          (c === 'drowned' || c === 'killed by a predator' || c === 'struck by lightning' || c === 'burned'
            ? c
            : 'of ' + c) +
          ') at ' +
          (a.age / TY).toFixed(1) +
          ' years old.' +
          (a.c0 || '')
      );
    else if (c === 'drowned' && tick - (DL[a.sp] ?? -1e9) > DAY) {
      DL[a.sp] = tick;
      log('A ' + a.S.n.toLowerCase() + ' drowned.');
    }
    return false;
  });
  LOGWHO = null;
  watchOthers();
  ag.push(...kids);
  if (!over && !ag.some((a) => a.sp === 0)) {
    over = true;
    log('The last person has died. Restart to try again.');
    if (typeof onExtinct === 'function') onExtinct();
  }
  if (tick % 144 === 0) {
    const c = [0, 0, 0, 0];
    ag.forEach((a) => c[a.sp]++);
    hist.push(c);
    if (hist.length > 220) hist.shift();
  }
}

// Making fire is a skill, not a gift. Every try is practice; someone used to handling fire learns from
// it faster, and those close by who watch pick up a little of it too — which is how, as far as we know,
// fire-making spread: learned by individuals, passed on by watching, never inborn.
function firePractice(a, gain) {
  const fam = 0.3 + 0.7 * Math.min(1, (a.fh || 0) / 10);
  a.fsk = Math.min(1, (a.fsk || 0) + gain * fam * (1 - (a.fsk || 0)));
  watchFire(a, gain * 0.4);
}
// A built-in rule (second review, finding 1; backlog B20): watching someone work at fire raises the watcher's own fire skill —
// social learning outside the brain. Off by default since entry 61; --fire-watching turns it on (research log entries 59, 61).
function watchFire(a, gain) {
  if (!SOC.fireWatch) return;
  for (const o of ag)
    if (o !== a && o.sp === 0 && !o.dead && !o.asleep && Math.abs(dxw(o.x - a.x)) <= 2 && Math.abs(o.y - a.y) <= 2) {
      const before = o.fsk || 0;
      o.fsk = Math.min(1, before + gain * (1 - before) * (o.age < o.S.mat ? 1.5 : 1));
      if (!o.fTeach && gain > 0.02) o.fTeach = a.name;
    }
}
function fireMade(a, how) {
  a.fsk = Math.min(1, (a.fsk || 0) + 0.12 * (1 - (a.fsk || 0)));
  a.made = (a.made || 0) + 1;
  watchFire(a, 0.06);
  const key = how === 'spark' ? 'madefire' : 'rubfire';
  did(a, key);
  if (!firsts[key]) {
    firsts[key] = 1;
    log(
      a.name +
        (how === 'spark'
          ? ' struck a shiny stone and a spark caught in dry tinder: fire, made by hand.'
          : ' worked dry wood until it smoked, glowed and caught: fire, made by hand.') +
        (a.fTeach ? ' They had watched ' + a.fTeach + ' try.' : ' Nobody showed them how.') +
        ' Day ' + (((tick / DAY) | 0) + 1) + '.'
    );
  } else if (a.made === 1 && !firsts['made_' + a.id]) {
    firsts['made_' + a.id] = 1;
    log(a.name + ' made fire too' + (a.fTeach ? ', after watching ' + a.fTeach : '') + '.');
  }
}

// ---------- learning from what happens to others ----------
// People feel a share of what they see happen to someone near them. Watching another person get
// shocked makes the watcher's own fear system respond almost as if it were them, and they come to fear
// what came before it (Olsson & Phelps 2007). Here a person who sees someone close by hurt, sick or
// killed gets a weaker copy of that pain as its own learning signal, and a jolt of fear, so its brain
// links the bad outcome to what it is seeing right then. And it turns a little away from doing what it
// just saw lead to pain (the action the other was doing), applied to its own senses.
//   · How much it feels depends on who it is (Hein et al. 2010): family most, others of its band less.
//   · Children learn more from it.
//   · Some dangers are learned from others far more readily than others (monkeys learn to fear snakes,
//     not flowers, from the same fearful look: Cook & Mineka 1990): being attacked, burned, falling,
//     drowning and bad food teach strongly; other hurts much less.
//   · How much a person learns from others at all is inherited (gene im), so some are loners who learn
//     only the hard way, as about one person in five does in experiments (Molleman et al. 2014).
// What exactly it learns is left to its own brain.
// which hunters can climb a tree after a sleeper (config.js: climb): big cats, leopards, bears, sabre-tooths; not wolves or hyenas
// --ground-sabres (entry 422, a test arm): a hunter that climbs only by assumption (S.climbUnknown: Megantereon and Dinofelis - the fossils
// leave it open: Megantereon's robust forelimbs made it an ambusher, 'if a capable climber' it could have taken kills up, as leopards do -
// Christiansen & Adolfssen 2007, Zool J Linn Soc 151; climbing is rarer in bigger cats) does not climb. Off: both climb, as before.
// --hunt-record (entry 494): hunts fail as often as real ones, and cost what they cost. Measured before (15 days, seed 11): leopards won 45% of
// their tries, hyenas 61%, killed 21 and 30 kg a day each against a need of about 4, and nine strikes in ten or more came with the body's
// store over 90 of 100: nothing failed, nothing tired, so nothing ever weakened a hunter. The shares come from the field (LAWS.hunt).
// A strike at a hominin is not touched: it has its own record (LAWS.strike, atkHom).
const huntWin = (a) => (used('huntRecord'), a.S.pack ? LV(LAWS.hunt.winPack) : LV(LAWS.hunt.winStalk));
// the energy, in points of its store, to carry its body km kilometres: J per kg per m = 10.7 x kg^-0.316 (running mammals: Taylor et al. 1982),
// against the day's need of flesh at LAWS.hunt.fleshMJ a kg
const huntKm = (a, km) => (10.7 * a.S.mass ** -0.316 * a.S.mass * km * 1000) / 1e6 / (needKg(a) * LV(LAWS.hunt.fleshMJ)) * a.S.dE;
function huntEffort(a) {
  const c = huntKm(a, LV(LAWS.hunt.chaseKm)) , e0_ = a.e; a.e -= c; el(a, a.e - e0_, 'hunterChase');
}
// --expect (entry 492; the owner: "can they ever develop thinking like - why am I not able to go further?"). A brain that only learns how
// GOOD things turn out has nothing to be puzzled by. So each one also learns what usually HAPPENS to its body when it does a thing, on the
// ground and off it (up a tree, or carried): the ground goes by, something is swallowed, thirst eases, what it holds changes, it goes up or
// down, it hurts. Two memories of that: a slow one (what doing this is like) and a quick one (how it has gone just now). When they part by
// more than chance would do, it is puzzled: a feeling its brain gets as a sense, that loosens its choices and makes it learn as from
// something new. Nothing here says what to do. If it goes on, the slow memory comes round and the puzzle fades: it has got used to it.
// Evidence: infants of 11 months explore and learn more about what broke their expectation (Stahl & Feigenson 2015); chimpanzees look longer
// at impossible events; in rats noradrenaline in the anterior cingulate frees choice from a model that has stopped working (Tervo et al. 2014).
const NOUT = 6;
function beforeAct(a) {
  const b = a.bef || (a.bef = { x: 0, y: 0, w: 0, p: 0, hand: 0, up: false, off: 0, e: 0, gk: 0, on: false });
  b.on = !a.asleep; b.x = a.x; b.y = a.y; b.w = a.w; b.p = a.painA || 0; b.hand = a.hand; b.up = !!a.up; b.off = a.up || carried(a) ? 1 : 0; b.e = a.e; b.gk = a.gk || 0;
  a.grd = 0;
}
function feelOutcome(a, act) {
  const b = a.bef;
  if (!b || !b.on || act === undefined) { a.puz = 0; return; }
  if (!a.exS) { a.exS = new Float32Array(2 * NA * NOUT); a.exQ = new Float32Array(2 * NA * NOUT); a.exN = new Uint16Array(2 * NA); }
  used('expect:weighed');
  // walking is one thing to do, whichever way (as in ONEMOVE)
  const c = b.off * NA + (act < 8 ? 0 : act), o = c * NOUT, n = (a.exN[c] = Math.min(60000, a.exN[c] + 1)),
    ks = Math.max(1 / n, 1 / LV(LAWS.mind.expectSlow)), kq = Math.max(1 / n, 1 / LV(LAWS.mind.expectQuick)), sure = n / (n + 20);
  let most = 0, what = -1;
  for (let k = 0; k < NOUT; k++) {
    const f = k === 0 ? (a.grd || a.x !== b.x || a.y !== b.y ? 1 : 0) : k === 1 ? ((a.gk || 0) > b.gk || a.e > b.e + 0.01 ? 1 : 0) : k === 2 ? (a.w > b.w ? 1 : 0) : k === 3 ? (a.hand !== b.hand ? 1 : 0) : k === 4 ? (!!a.up !== b.up ? 1 : 0) : (a.painA || 0) > b.p + 0.02 ? 1 : 0;
    const s = (a.exS[o + k] += ks * (f - a.exS[o + k])), q = (a.exQ[o + k] += kq * (f - a.exQ[o + k]));
    // how far a quick memory strays by chance alone from a slow one of s: a run of dry mouthfuls is no puzzle where most are dry
    const chance = Math.sqrt((s * (1 - s) * kq) / (2 - kq)), g = Math.max(0, Math.abs(q - s) - 2 * chance) * sure;
    if (g > most) { most = g; what = k; }
  }
  a.puz = most > 0.05 ? Math.min(1, most) : 0;
  a.puzW = a.puz ? what : -1; a.puzA = act; a.puzLess = a.puz && what >= 0 ? a.exQ[o + what] < a.exS[o + what] : false;
  if (a.puz > 0.3) used('expect');
}
// --come-down (entry 485): reach. Before, whatever a body chose while up a tree it did from up there: in 6 days on seed 11 apes 10 m up drank 167 times from water on the ground, picked
// up stones, dug, and struck 104 times at antelope below (and were gored by them). An arm is not 10 m long: to use what lies on the ground it climbs down first, and is then on the
// ground, within reach of whatever hunts there. What the tree itself holds (fruit, leaves, water in a hollow) it can take where it sits. The brain's choice of act is untouched.
function comeDown(a) {
  if (!SOC.comeDown || !a.up || carried(a)) return;
  a.up = false;
  a.downT = tick; // for the page
  used('comeDown');
}
const treeFood = (a, i) => fruit[i] > 0.05 || leafy(a, i); // does the tree it sits in hold food?
// --birth-biology (entry 484; the owner, 30 Dec 2026: "everything should happen for a reason, like x chromosomes and y chromosomes, how they decide if it will be boy or girl").
// Every egg carries an X. The father is XY, and when his sperm are made the pair parts, so half carry his X and half his Y: the one that reaches the egg decides. Two eggs shed
// in one cycle, each met by its own sperm, are twins as unlike as any siblings; one fertilised egg that splits is two of the same genes and the same sex. For a kind that bears
// litters the number of eggs is its litter. The splitting law is every mammal's. What nobody can foresee is only which sperm arrives, as in life.
const meiosis = (male) => (male.sex ? 'X' : rnd() < 0.5 ? 'X' : 'Y'); // the pair of sex chromosomes parts evenly
function fertilise(fem, mal, n, room, gl) {
  used('birthSex:weighed');
  const Q = LAWS.birth, eggs = fem.sp === 0 ? 1 + (rnd() < LV(Q.twoEggs) ? 1 : 0) : n;
  for (let q = 0; q < eggs && gl.length < room; q++) {
    const chr = 'X' + meiosis(mal), one = { sex: chr === 'XX' ? 1 : 0, chr, g: child(fem, mal, true) };
    gl.push(one);
    used('birthSex');
    if (fem.sp === 0 && eggs > 1) one.twin = 'two eggs';
    if (rnd() < LV(Q.eggSplits) && gl.length < room) { one.twin = 'one egg that split'; gl.push({ ...one, g: { ...one.g, w: one.g.w.slice() } }); }
  }
}
// --hunter-heat (entry 480). Hunters' births are not modelled (--real-densities), so no hunter was ever pregnant or nursing and every grown female was ready to mate every day:
// 89% of a walking leopard's steps had a ready mate in reach of its senses, and it walked to her more than to anything else. Real ones are in heat a week in a cycle, and
// only between litters. Each female keeps her own calendar, by her id; a grown male is always ready, but senses only a female who is.
function hunterInHeat(a) {
  used('hunterHeat:weighed');
  if (!a.sex) return true;
  const Q = LAWS.hunterHeat, gap = LV(Q.betweenLitters), day = (tick / DAY + (a.id * 0.618034 % 1) * gap) % gap,
    on = day < LV(Q.cycles) * LV(Q.cycleDays) && day % LV(Q.cycleDays) < LV(Q.heatDays);
  if (on) used('hunterHeat');
  return on;
}
// --rest-own-kind (entry 480). A tired animal is drawn to its own kind to sleep. For a hunter that was read from the "hunter" input, which is any hunter of any kind, so a
// tired leopard walked to hyenas and sabre-tooths. Now only a kind that lives in groups (pack: the hyena) is drawn, and only to its own; a leopard rests alone. Nearness to each side.
const KINNEAR = new Float32Array(8);
function ownKindNear(a) {
  KINNEAR.fill(0);
  used('restOwn');
  if (!a.S.pack) return KINNEAR;
  const R = Math.min(8, a.g.v);
  for (const o of ag) {
    if (o === a || o.k !== a.k || o.dead) continue;
    if (SOC.clearLine && !noticed(a, o)) continue;
    const dx = dxw(o.x - a.x), dy = o.y - a.y, d = Math.hypot(dx, dy);
    if (d > R || !d) continue;
    const s = (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8, c = 1 - d / (R + 1);
    if (c > KINNEAR[s]) KINNEAR[s] = c;
  }
  return KINNEAR;
}
const climbs = (a) => a.sp === 2 && !!a.S.climb && !(SOC.groundSabres && a.S.climbUnknown && (used('groundSabres'), true));
// Still of an age to have young: until fert of its own life (people: about 60%, around 50), and for kinds
// with a fixed upper limit (early hominins, as chimpanzees: fertility approaches zero at about 50; Emery
// Thompson et al. 2007) not beyond it.
const fertileAge = (a) => a.age < Math.min(a.lf * a.S.fert, a.S.fertMax ?? Infinity);
// Body size and food (Kleiber's law, as for plant-eaters in config.js): a body's energy store grows with its mass,
// what it burns with mass^0.75. So a smaller hominin gets a larger share of its store from the same fruit (1/mass)
// and burns its store a little faster (mass^-0.25); in all it needs about mass^0.75 of a forager's food. Size is
// relative to a forager (early hominins 0.75: about 40 kg against 52; config.js). Modern people: 1, unchanged.
// Bodies that grow (realism audit, gap 2): an early hominin's weight follows its age and sex — adults about 30 kg (female)
// and 42 kg (male) (McHenry 1992: A. afarensis 29 / 45, A. africanus 30 / 41; lower in Grabowski et al. 2015), growing as wild
// chimpanzees do (a stand-in: Gombe, Pusey et al. 2005: about 10 kg at 5, growth slowing at 10 in females and 13 in males).
// Weight sets how much a meal fills it and how fast it burns (Kleiber, below) and how hard it is to bring down.
// --fixed-bodies: one body for every age and sex (the old rule). Modern people keep one size.
// The body model (entry 125, `--body-model`; docs/design/strength.md, docs/reviews/2026-11-23-nutrition-and-growth-sources.md; the owner, 23 Nov: real changes in diet must change the body).
// Once a day each hominin: (1) GROWTH: how far along the normal growth curve it is (`a.gp`, in steps) advances by a SUPPLY FACTOR: the energy it has had (a 7-day mean of its energy store, 15 to 60 mapped to the floor to 1) and, much less, its protein (INCAP:
// energy limits growth more than protein: only when protein falls below 60% of the need, weighted by SOC.protW); below 1 it grows more slowly (never less than SOC.growFloor), at 1 it keeps pace, and after a lean spell it catches up (up to
// 1 + SOC.catchUp times as fast) until back on the curve; the window closes at SOC.growEnd years, so a shortfall left at that age is permanent. Adult size is also bounded by an inherited potential `g.sz`. The numbers are registered assumptions
// (no dose-response was found): floor 0.2, catch-up 0.3, growth end 16 y, protein weight 1. (2) MUSCLE (`a.mf`: muscle as a share of its reference muscle for its weight and sex): it rises with the day's effort and good food toward a target
// between a floor (0.8) and its inherited ceiling `g.st` (x 1.2), falls with hunger, too little protein and age, never by an inherited change (use is not passed on). Real rates are on the DAY clock (0.5% a week up, 0.3% a day down in starvation),
// so within the sim's 3-day year they hardly move: strength differs mostly by size, sex, age, inheritance and long hunger (Opus's note). Strength = muscle kg to the 2/3 (the usual muscle scaling), `strengthOf(a)`.
function bodyDay(a) {
  const yrs = a.age / TY,
    baby = a.age < a.S.mat * a.S.wn;
  if (a.gp === undefined) a.gp = a.age;
  a.eAvg = a.eAvg === undefined ? a.e : (a.eAvg * 6) / 7 + a.e / 7;
  const need = a.age < a.S.mat ? 1.2 : 0.8,
    haveProt = !baby && a.protKg !== undefined && (a.ledDays || 0) >= 7, // a real week of record first: the ledger starts empty
    pf = haveProt ? clamp(a.protKg / (0.6 * need), 0.4, 1) : 1,
    ef = clamp((a.eAvg - 15) / 45, SOC.growFloor, 1),
    supply = baby ? 1 : Math.min(ef, 1 - SOC.protW * (1 - pf));
  a.supply = supply;
  if (yrs <= SOC.growEnd) {
    const rate = supply < 1 ? Math.max(SOC.growFloor, supply) : a.gp < a.age ? 1 + SOC.catchUp : 1;
    a.gp = Math.min(a.age, a.gp + DAY * rate);
  }
  // muscle
  if (a.msc === undefined) a.msc = 1;
  const E = (a.ledDays || 0) >= 2 ? (a.effLast || 0) / SOC.effRef : 1,
    ceil = 1.2 * (a.g.st ?? 1),
    target = clamp(0.8 + 0.2 * E, 0.8, ceil),
    r = haveProt ? a.protKg / need : 1;
  if (a.msc < target && r >= 1 && a.e > 50) a.msc = Math.min(target, a.msc + SOC.musGain);
  else if (a.msc > target) a.msc = Math.max(target, a.msc - SOC.musLoss / 3);
  if (r < 1) a.msc -= (1 - r) * SOC.musLoss;
  if (a.e < 20) a.msc -= SOC.musLoss;
  if (yrs > 30) a.msc *= 1 - (yrs > 60 ? 0.01 : 0.005) / (TY / DAY);
  a.msc = clamp(a.msc, 0.5, ceil);
}
const musKg = (a) => bodyKg(a) * (a.sex ? SOC.musShareF : SOC.musShareM) * (a.msc ?? 1);
const strengthOf = (a) => Math.pow(musKg(a), 2 / 3);
// The body ledger (entry 123, `--body-ledger`; docs/design/strength.md step a; MEASURING ONLY, nothing reads it): protein eaten and effort spent, per hominin, per day.
// Grams of protein per 100 kcal of each food class: Claude's conversions from dry-weight percentages remembered from the literature (fruit 3-8%, young leaves 15-25%, roots and tubers 2-6%, nuts and seeds 10-25%,
// lean meat about 20 g per 100 g fresh, marrow low): LOW-MEDIUM confidence, registered assumptions (docs/ASSUMPTIONS.md), to be checked against a chimpanzee-diet test before anything uses them.
const PROT = { fruit: 1.4, leaf: 6.2, root: 1.2, nut: 2.7, meat: 17.5, marrow: 1.0, insect: 10 }; // insect: termites about 50-60% protein of dry weight at about 5 kcal/g dry (memory: low confidence)
// kcal in one unit of the energy store (the inverse of homKgE's conversion): 86 W^0.792 / (dE x BURN)
const kcalOfStore = (a) => (SOC.meatSame ? SOC.pal * 70 * bodyKg(a) ** 0.75 : 86 * bodyKg(a) ** 0.792) / (a.S.dE * BURN(a)); // --meat-same (entry 244, off): the same daily need as the body burns by (off: Leonard & Robertson's formula, about 20% lower, so meat was worth about 20% too much)
// --food-choice (entry 509; the owner: "are they being choosy ... track what type of food do they like more"). A fixed list used to choose for them: fruit first, termites last;
// and the inborn pull to eat was 8 x hunger beside fruit but 2.5 x (hunger - 0.35) beside roots and leaves, two numbers with no source. Now each food on the spot is worth
// what it has given THIS ape before (its pace of feeding it, 1 = ripe fruit in a grown hand) plus how it tastes on its own tongue, and hunger makes every food worth trying.
// --food-kinds: a quarter hour at the roots with bare hands is digging a little and chewing a little, over and over, so it pays its rate steadily (SOC.rateRoot, SOC.sedgeRate) and what the
// belly has no room for stays in the ground. Before, it was a 15% chance of everything at once: up to 1,300 kcal in a quarter hour, and the overflow had to be dug for again (entry 510).
// A tool is an act of its own: it brings roots up and leaves them lying (DUG), to be chewed at a mouth's pace by whoever is there.
const dugLies = (i) => SOC.digAct && DUG[i] > (SOC.foodKinds ? 0.002 : 0.02);
const rootNet = (i) => (SOC.sedgeRate > 0 && SEDGE && SEDGE[i] ? SOC.sedgeRate : SOC.rateRoot); // kcal a minute, digging and chewing together, bare hands
const chewPace = (sub) => (LV(LAWS.liking.mouthDryGramsMin) / (1 - LV(sub.water))) * LV(sub.kcalPerG); // kcal a minute
function digPay(a, share) { // what so much of a quarter hour spent digging costs this body (LAWS.liking.digKcalPerKgHour)
  const u = (LV(LAWS.liking.digKcalPerKgHour) * bodyKg(a) * 0.25 * share) / kcalOfStore(a), e0_ = a.e;
  a.e -= u; el(a, a.e - e0_, 1326); ledgerWork(a, u);
}
function digUp(a, i, times) { // a quarter hour of digging alone, so many times as fast as bare hands
  used('foodKinds:dug');
  const net = rootNet(i), pace = Math.max(net * 1.05, chewPace(rootSub(i))), kcal = (15 / (1 / net - 1 / pace)) * times * mouthOf(a), b = Math.min(ROOT[i], kcal / (SOC.rootVal * MEAL(a) * kcalOfStore(a)));
  ROOT[i] -= b;
  DUG[i] += b;
}
function foodsHere(a, i, inTree) {
  const L = [];
  if (!inTree) {
    if (COOK[i] > 0.05) L.push(['cooked', LAWS.subst.nut]);
    const m = meatAt(a.x, a.y, 0); if (m) L.push(['meat', LAWS.subst.meat]);
    if (SOC.fallenFruit && FALLEN && FALLEN[i] > 0.05) L.push(['fallen', fruitSub(i)]);
    if (SOC.foodKinds ? ROOT[i] > 0.05 : ROOT[i] > 0.05 || dugLies(i)) L.push(['root', rootSub(i)]);
    if (SOC.foodKinds && dugLies(i)) L.push(['dug', rootSub(i)]); // roots already up, lying ready
    if (termReach(a, i)) L.push(['insect', LAWS.subst.insect]);
    if (poison[i] && food[i] > 0.05 && !(SOC.aversionDays > 0 && a.poisonT !== undefined && tick - a.poisonT < SOC.aversionDays * DAY)) L.push(['berry', LAWS.subst.berry]); // it cannot tell they are poison: only that they are bitter
  }
  if (fruit[i] > 0.05) L.push(['fruit', fruitSub(i)]);
  if (leafy(a, i)) L.push(['leaf', LAWS.subst.leaf]);
  return L;
}
const likeKey = (kind, sub) => (kind === 'fruit' || kind === 'fallen' || kind === 'root' ? sub.name : kind === 'dug' ? 'dug ' + sub.name : kind);
// How short of protein is it? (entry 511.) What it has eaten a day over the past week, against what wild chimpanzees take: 15% of the day's energy.
const proteinAim = (a) => (LV(LAWS.liking.proteinShare) * SOC.pal * 70 * bodyKg(a) ** 0.75) / 4; // grams a day
function proteinLack(a) {
  if (!SOC.proteinHunger || a.protKg === undefined || (a.ledDays || 0) < 3) return 0;
  const l = clamp(1 - (a.protKg * bodyKg(a)) / proteinAim(a), 0, 1);
  if (l > 0) used('proteinHunger');
  return l;
}
function worthOf(a, kind, sub) {
  const p = (k) => (sub[k] ? LV(sub[k]) : 0), g = a.g;
  const gives = (a.like && a.like[likeKey(kind, sub)]) || 0, lack = proteinLack(a);
  // --protein-hunger: a body short of protein wants what gives protein, by what this food has given it, and savoury things taste better to it
  const prot = lack > 0 && gives > 0 && p('kcalPerG') > 0 ? (lack * LV(LAWS.liking.proteinPull) * gives * SOC.rateFruit * 15 * mouthOf(a) * (p('protein') / p('kcalPerG'))) / (proteinAim(a) / (LV(LAWS.liking.feedMinutes) / 15)) : 0;
  return gives + prot + LV(LAWS.liking.taste) * (p('sweet') * (g.ts ?? 1) + p('umami') * (1 + lack) - p('bitter') * (g.tb ?? 1));
}
function bestFood(a, i, inTree) {
  let best = null, w = -Infinity;
  for (const [kind, sub] of foodsHere(a, i, inTree)) { if (kind === 'meat' && rotten(meatAt(a.x, a.y, 0))) continue; const v = worthOf(a, kind, sub); if (v > w) { w = v; best = { kind, sub, worth: v }; } }
  return best;
}
// what this quarter hour of eating gave it, against ripe fruit in a grown hand of its size. A stomach with no room left teaches nothing about the food.
function likeLearn(a, pick, units) {
  const pace = SOC.rateFruit * 15 * Math.max(0.05, mouthOf(a)), ks = kcalOfStore(a);
  if (units <= 0 && gutRoomUnits(a, 'fruit') * ks < pace) return;
  if (units > 0 && gutRoomUnits(a, 'fruit') <= 0) return;
  const L = a.like || (a.like = {}), k = likeKey(pick.kind, pick.sub);
  L[k] = (L[k] || 0) + LV(LAWS.liking.learn) * ((units * ks) / pace - (L[k] || 0));
  used('foodChoice:learned');
}
function tasteNote(a, cls) {
  const t = a.tasted || (a.tasted = {});
  t[cls] = (t[cls] || 0) + 1;
}
// --croc P (entry 257, off = 0): Nile crocodiles in rivers and lakes (not in rain pans). Each step a hominin drinks at such water or
// wades or swims in it, a crocodile strikes with chance P; a strike kills with chance 0.6 (an assumption: most recorded Nile crocodile
// attacks on people are fatal; children are the most common victims, Pooley et al.), else it wounds and the hurt teaches. Real basis:
// Crocodylus at Olduvai bit hominins (OH 8 tooth pits fall in the crocodile range: Njau & Blumenschine 2006; Brochu et al. 2010; Baquedano
// et al. 2017); Nile crocodiles take baboons and other primates at water, but no rate per visit is published, so P is an assumption
// tested at both ends (registered in ASSUMPTIONS).
// --croc-share S (entry 259, off = 0: every river and lake square has crocodiles, as in entry 257): real crocodiles keep to permanent water
// (in a drought year they were found only at permanent water: Shirley et al. 2009, Ghana and Cote d'Ivoire) and, along a river, gather
// where it suits them: sandbanks, islands, river mouths and grassy banks held about half of all sightings on the Victoria Nile (Behangana
// et al. 2017). Rain pans never have them (they dry out). With S > 0 the river is cut into stretches of 8 squares (2 km) by the square's
// absolute position, and a share S of the stretches hold crocodiles; the rest have none. S is an assumption: no published share.
// Lakes (fresh, not a pan, not the river) count as permanent water and always hold them.
function crocHere(j) {
  if (!(SOC.crocShare > 0) || !river[j]) return true;
  const Y = ((j / W) | 0) + (typeof OY !== 'undefined' ? OY : 0),
    b = Math.floor(Y / 8);
  let h = Math.imul(b | 0, 374761393) ^ Math.imul((SOC.crocSeed | 0) + 7, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296 < SOC.crocShare;
}
function crocTry(a) {
  if (!(SOC.croc > 0) || a.sp !== 0 || a.dead) return;
  let at = false;
  for (let yy = -1; yy <= 1 && !at; yy++)
    for (let xx = -1; xx <= 1; xx++) {
      const j = idx(a.x + xx, clamp(a.y + yy, 0, H - 1));
      if (water[j] && !salt[j] && !(PUD && PUD[j]) && crocHere(j)) { at = true; break; }
    }
  if (!at) return;
  const C = globalThis.__CROC || (globalThis.__CROC = { exposed: 0, struck: 0, killed: 0 });
  C.exposed++;
  if (rnd() >= SOC.croc) return;
  C.struck++;
  if (rnd() < 0.6) { a.dead = true; a.cause = 'taken by a crocodile'; C.killed++; return; }
  a.hp -= 40;
  a.painA = Math.min(1, a.painA + 0.8);
  ouch(a, 0.8, 'hunter');
  a.ev[0] = 'it was bitten by a crocodile at the water on day ' + ((tick / DAY) | 0);
}
// --give-up (27 Dec 2026, off): how badly the spot it is eating on pays against what foraging usually pays it, 0 (as usual or better)
// to 1 (nothing). Two running averages each ape keeps from its own meals: the usual rate over the steps it spent eating or walking
// (LAWS.forage.habitatDays), and this spot's rate over its eating steps here (LAWS.forage.hereSteps). A new spot starts at the usual.
// Called once per waking step, before the choice; reads what the last step brought in (a._got, set in ledgerEat).
function giveUpOf(a) {
  if (!SOC.giveUp || a.sp !== 0) return 0;
  used('giveUp');
  const got = a._got || 0, sq = idx(a.x, a.y), was = a.act, F = LAWS.forage;
  a._got = 0;
  if (SOC.emptyPatch) a.fgDry = a.fgSq !== sq || got > 0 ? 0 : was === A_EAT ? (a.fgDry || 0) + 1 : a.fgDry || 0; // eating steps here in a row that brought in nothing
  if (was === A_EAT || (was >= 0 && was < 8)) a.fgAll = a.fgAll === undefined ? got : a.fgAll + (got - a.fgAll) / (LV(F.habitatDays) * DAY);
  if (a.fgSq !== sq) { a.fgSq = sq; a.fgHere = a.fgAll || 0; a.fgN = 0; }
  else if (was === A_EAT) { a.fgHere += (got - a.fgHere) / LV(F.hereSteps); a.fgN++; }
  // --empty-patch (entry 466): 'worse than usual' says nothing once the usual itself has sunk to nothing, so a starving ape chewed two days on a spot that gave
  // it nothing. A spot that brought in nothing for as many eating steps as it takes to judge one is empty, whatever the usual is.
  if (SOC.emptyPatch) used('emptyPatch:weighed');
  if (SOC.emptyPatch && a.fgDry >= LV(F.hereSteps)) { used('emptyPatch'); return (a._gu = 1); }
  return (a._gu = a.fgN >= LV(F.hereSteps) && a.fgAll > 0 ? clamp(1 - a.fgHere / a.fgAll, 0, 1) : 0);
}
function ledgerEat(a, units, cls) {
  if (globalThis.__FOOD && units > 0) globalThis.__FOOD.units = (globalThis.__FOOD.units || 0) + units; // entry 311: how much food energy was actually taken in (measuring only)

  if (homGutOn(a) && units > 0) {
    const ks = kcalOfStore(a),
      kg = (units * ks) / (1000 * foodKcalPerG(foodName(a, cls))),
      room = Math.max(0, homGutKg(a) - (a.gk || 0)),
      fit = kg > room ? room / kg : 1;
    // Only what is SWALLOWED leaves the store. The full amount used to be debited here and then capped by `fit`, so whatever the stomach
    // had no room for was taken out of the body and put nowhere — the single largest line in the energy ledger after the resting burn
    // (entry 339: 3.7 units a person a day). `eatCap` now stops the mouthful before the food is taken, so `fit` should be 1; this stays as
    // the backstop that keeps the books balanced if it ever is not.
    const swallowed = units * fit;
    { const e0_ = a.e; a.e -= swallowed; el(a, a.e - e0_, 2276); } // the energy is not in the body yet: it waits in the stomach
    units = swallowed;
    a.gk = (a.gk || 0) + kg * fit;
    a.gutE = (a.gutE || 0) + units;
  }
  // --food-water R (entry 244, off = 0): food brings water. R = water in moist plant food as a share of the body's water turnover per kcal
  // (wild chimpanzee diet 2.54 mL per kcal against a turnover of 2.79: R about 0.9, Pontzer et al. 2021; the Hadza diet 0.38 mL per kcal: R
  // about 0.15-0.25). Meat and insects about 0.6 mL per kcal (70% water, 1.14 kcal a gram): 0.22. Nuts and marrow: dry, none.
  // Eating a whole day's energy gives R of a whole day's water (the day's water drain is 100 / thirst-days units).
  if (SOC.feces > 0 && a.sp === 0 && units > 0) { const g = (units * kcalOfStore(a) * ((LW('food') ? foodResiduePerKcal(foodName(a, cls)) : STOOLDRY[cls]) ?? 0.05)) / 0.3; a.col = (a.col || 0) + g; ml('dung', g, 'madeInGut'); } // --feces: wet stool (g), 30% dry matter
  if (SOC.feces > 0 && a.sp === 0 && units > 0) dungInfect(a); // eating on fouled ground
  if (SOC.foodWater > 0 && a.sp === 0 && units > 0) {
    // --food-water-kind (entry 263, off): each food its own water, as mL of water per kcal against the apes' water turnover of about 2.8 mL
    // per kcal (Pontzer et al. 2021), plus the water the body makes burning food (metabolic water: about 0.12 mL per kcal, all foods).
    // Wild fruit about 80% water at about 0.5 kcal a gram (high fibre) -> 1.6 mL/kcal; young leaves about 77% water at about 0.3 kcal
    // a gram -> 2.5; wild tubers and corms about 70% water at about 0.9 kcal a gram -> 0.8; meat 70% at 1.14 kcal a gram -> 0.6;
    // termites about 60% water at about 1.5 kcal a gram -> 0.4; nuts and marrow dry -> 0. (Standard food-composition values; wild-food
    // energy per gram is uncertain and registered as an assumption.)
    const FWK = { fruit: 1.6, leaf: 2.5, root: 0.8, meat: 0.6, insect: 0.4, nut: 0, marrow: 0 },
      // --leaf-season (entry 272, off): leaves are not equally wet all year. Fresh leaves of a well-watered plant are about 78% water;
      // as the soil dries the leaves left are older and drier, about 55% (assumptions inside the usual 45-85% for leaves; water content
      // falls from early to late dry season in about half the plants antelope eat, Gorongosa, J Anim Ecol 2025; browsers eat mostly mature
      // leaves, young ones only early in the rains). Water share w follows the soil's plant water here; energy a gram follows the dry matter
      // (1 - w) x 1.36 kcal a gram, matching 0.3 kcal a gram at 78% water, so mL a kcal = w / ((1 - w) x 1.36): 2.6 wet, 0.9 dry.
      // --water-roots F (entry 276, off = 0): on a share F of squares the roots dug are water roots - succulent tubers that are mostly water
      // (the San drink from Raphionacme and Fockea roots in the Kalahari; both genera grow in East Africa; Tsammalex; Leger). About 90% water
      // at about 0.3 kcal a gram: 3 mL a kcal (assumptions; no measured water content found). Which squares is fixed for the world.
      wr = cls === 'root' && SOC.waterRoots > 0 && (((Math.imul(wx(a.x) | 0, 73856093) ^ Math.imul(((a.y + (typeof OY !== 'undefined' ? OY : 0)) | 0), 19349663)) >>> 0) % 1000) / 1000 < SOC.waterRoots,
      lw = cls === 'leaf' && SOC.leafSeason && MOIST ? 0.55 + 0.23 * clamp(MOIST[idx(a.x, a.y)] / 0.5, 0, 1) : 0,
      // --laws (entry 287): food brings the water it holds (its substance), no more: the water made by burning it is in the body's budget (body.js)
      r = wr ? (3 + 0.12) / 2.8 : lw ? (lw / ((1 - lw) * 1.36) + 0.12) / 2.8 : LW('food') && SOC.foodWater > 0 ? foodWaterPerKcal(foodName(a, cls)) / LV(LAWS.rate.apeTurnoverMlPerKcal) : SOC.foodWaterKind ? (((LW('food') ? foodWaterPerKcal(cls) : FWK[cls]) ?? 0) + 0.12) / 2.8 : cls === 'fruit' || cls === 'leaf' || cls === 'root' ? SOC.foodWater : cls === 'meat' || cls === 'insect' ? 0.22 : 0,
      dayW = SOC.thirstDays > 0 ? 100 / SOC.thirstDays : a.S.dW;
    if (r > 0) { const w0 = a.w; a.w = Math.min(100, a.w + (units / (a.S.dE * BURN(a))) * dayW * r); wl(a, a.w - w0, 'food'); }
  }
  if (a.sp === 0 && units > 0) a.mealU = (a.mealU || 0) + units; // swallowed in this step's act (read just after the act: what it remembers and what others see)
  if (SOC.giveUp && a.sp === 0 && units > 0) a._got = (a._got || 0) + units; // --give-up: what this step's eating brought in (swallowed)
  if (globalThis.__LED && a.sp === 0) { const K = a._kc || (a._kc = {}); K[cls] = (K[cls] || 0) + units; }
  // diagnostics only (entry 255): the share of the diet from C4/CAM foods, to compare with fossil tooth enamel (A. afarensis "significant",
  // early Homo about 35%, Paranthropus about 75% C4 by 2 Ma; chimpanzees near none: Sponheimer et al. 2013; Cerling et al. 2013). Rough
  // C4 shares by food: sedge tubers 0.8 (wetland sedges are mostly C4); termites 0.5; meat and marrow by the animal's diet at about 2.5 Ma
  // (grazers Hipparion, buffalo, elephant, hippo, pigs 0.9; antelope, rhino, hare 0.5; giraffe 0); fruit, leaves, nuts and other roots 0.
  if (globalThis.__LED && a.sp === 0 && units > 0) {
    let c4 = 0;
    if (cls === 'root') c4 = SEDGE && SEDGE[idx(a.x, a.y)] ? 0.8 : 0;
    else if (cls === 'insect') c4 = 0.5;
    else if (cls === 'meat' || cls === 'marrow') { const m = meatAt(a.x, a.y, 0), n = m && m.who && m.who.S ? m.who.S.n : ''; c4 = /Hipparion|Buffalo|Elephant|Hippo|Pig/.test(n) ? 0.9 : /Antelope|Rhino|Hare/.test(n) ? 0.5 : 0; }
    a._c4 = (a._c4 || 0) + units * c4;
  } // diagnostics only (entry 225): energy units gained, by food class
  if (SOC.tasteK > 0 && a.sp === 0) tasteNote(a, cls);
  if (!SOC.ledger || a.sp !== 0) return;
  a.feedN = a.feedN || {};
  a.feedN[cls] = (a.feedN[cls] || 0) + 1;
  const kcal = units * kcalOfStore(a);
  a.protD = (a.protD || 0) + (kcal * (LW('food') ? foodProteinPer100Kcal(foodName(a, cls)) : PROT[cls])) / 100;
  a.kcalD = (a.kcalD || 0) + kcal;
  a.protBy = a.protBy || {};
  a.protBy[cls] = (a.protBy[cls] || 0) + (kcal * (LW('food') ? foodProteinPer100Kcal(foodName(a, cls)) : PROT[cls])) / 100;
}
function ledgerWork(a, units) {
  if (globalThis.__LED && a.sp === 0) a._wk = (a._wk || 0) + units; // diagnostics only (entry 226): effort spent
  if (!SOC.ledger || a.sp !== 0) return;
  a.effD = (a.effD || 0) + units * kcalOfStore(a);
}
// once a day: grams of protein per kg of body weight (today, and a 7-day running mean) and the day's effort in kcal
function ledgerDay(a) {
  const kg = bodyKg(a),
    g = (a.protD || 0) / kg;
  a.protKg = a.protKg === undefined ? g : (a.protKg * 6) / 7 + g / 7;
  a.protLast = g;
  a.effLast = a.effD || 0;
  a.kcalLast = a.kcalD || 0;
  a.ledDays = (a.ledDays || 0) + 1;
  a.ledProt = (a.ledProt || 0) + g;
  a.ledEff = (a.ledEff || 0) + (a.effD || 0);
  a.protD = a.effD = a.kcalD = 0;
}
// how much of its full-grown weight a body has (1 when grown), for every kind
function sizeShare(a) {
  const S = a.S, pts = a.sex ? S.growF : S.growM,
    full = pts ? pts[pts.length - 1] * (a.sex ? SOC.massF : SOC.massM) * (SOC.bodyModel && a.sp === 0 ? a.g.sz ?? 1 : 1) : S.mass || 55;
  return clamp(bodyKg(a) / full, 0.01, 1);
}
function bodyKg(a) {
  const S = a.S,
    pts = a.sex ? S.growF : S.growM,
    y = (SOC.bodyModel && a.sp === 0 && a.gp !== undefined ? a.gp : a.age) / TY; // --body-model: growth PROGRESS (how far along the growth curve food has let it get), not age
  // modern people (the --sapiens thought experiment) have no growth curve here: an adult forager's weight, less when young (used only
  // for records and for the meat of a body; bug found 14 Nov 2026 when the kill record asked for it)
  if (!pts) return (S.mass || 55) * clamp(0.1 + (0.9 * a.age) / (S.mat || TY * 18), 0.1, 1);
  let f = pts[pts.length - 1];
  for (let i = 2; i < pts.length; i += 2)
    if (y < pts[i]) {
      f = pts[i - 1] + ((pts[i + 1] - pts[i - 1]) * (y - pts[i - 2])) / (pts[i] - pts[i - 2]);
      break;
    }
  return f * (a.sex ? SOC.massF : SOC.massM) * (SOC.bodyModel && a.sp === 0 ? a.g.sz ?? 1 : 1);
}
// size relative to a forager of about 52 kg (config.js)
const bodySize = (a) => (a.sp === 0 && SOC.growBodies && a.S.growF ? bodyKg(a) / 52 : a.S.size || 1);
// The energy of walking one square (about 3 km) as a share of the store (realism audit, gap 8). Net cost of walking:
// people about 2 J per kg per m, chimpanzees about 4 times more (human walking about 75% cheaper: Sockol et al. 2007, PNAS);
// early bipedal hominins likely in between (SOC.walkJ, default 4, tested at 2 and 8). The day's whole budget is Kleiber's
// resting rate (70 × kg^0.75 kcal) × SOC.pal (1.7, an assumption), and the store drains by S.dE of it a day, so one
// square costs S.dE × (walking kcal ÷ day's kcal) of the store. --free-walking: walking on the flat costs nothing (old rule).
// Infants cling to their mother and are carried (realism audit, gap 8): chimpanzee infants are in near-constant belly-to-belly
// contact until about 7 months and travel with her for years; weaning at 3-5 (reviews of Gombe studies). Carried until
// SOC.carryAge years (2: an assumption, tested 0.6-4). The grasp is a true reflex (CLAUDE.md). --no-carrying: the old rule.
// FIX 28 Dec 2026 (entry 439): only her LATEST young is carried (m.kid, the one carriedBy moves with her). Before, an older child still under
// carryAge was 'carried' too: held still (mvv 0) but never moved with her, so it stood where she left it - with carrying to 4 years, children
// of 2 died of thirst 11 squares from their mother. A mother carries one infant; the older one walks.
const carried = (a) => SOC.carry && ERA === 'hominin' && a.sp === 0 && a.age < SOC.carryAge * TY && a.mom && !a.mom.dead && !a.mom.gone && a.mom.kid === a;
const carriedBy = (m) => (m.kid && m.kid.mom === m && !m.kid.dead && !m.kid.gone && carried(m.kid) ? m.kid : null);
// Prey a hominin can bring down (realism audit, gap 7): chimpanzees prefer prey of about 7.6 kg or less (young bushbuck,
// red colobus), and the bushbuck and bushpig they kill are young (Bugir et al. 2021; reviews). A young animal's weight is
// taken to grow in a straight line to its kind's adult weight (an assumption). --any-prey: the old rule.
// A hunter's stomach (backlog A30; research log entry 67): a kill fills it, at most SOC.gutShare of the body's weight (spotted
// hyena about 14.5 kg of 60), and its energy comes in as it is digested (SOC.digestH hours to empty a full stomach). A kg of meat
// gives a day's energy divided by the kind's daily need (leopard 3.5–4.9 kg, hyena 3.8–4.0 kg a day). A full stomach is felt:
// hunger is felt less as it fills (stretch of the stomach signals fullness), and it makes the hunter sleepy (carnivores rest
// after a meal; lions up to 20–21 hours a day). --instant-meals: the old rule (a kill gives 70% of the store at once).
// --hom-gut H (entry 264, off = 0): a hominin stomach. Food goes into the stomach first and its energy reaches the body as it is digested,
// a share 1/(4H) of what is left each 15-minute step (H hours; an assumption from human gastric emptying of 2-4 h and small-intestine
// transit of 3-5 h; the whole gut takes longer, about 1.5-2 days in chimpanzees and people, Milton & Demment 1988, but most energy is
// taken up in the first hours). The stomach holds SOC.homGutShare of the body's weight in wet food (0.05: an assumption; about 2 kg for
// a 40 kg body). A full stomach is felt (as for hunters, A30), so eating stops when the stomach is full, not when the body's store is.
// Wet weight of a store unit of each food from its energy per gram (as --food-water-kind): fruit 0.5 kcal/g, leaves 0.3, roots 0.9,
// meat 1.14, termites 1.5, nuts 6, marrow 7.9. A bite that does not fit is left uneaten (its share of the food is wasted).
const HOMKPG = { fruit: 0.5, leaf: 0.3, root: 0.9, meat: 1.14, insect: 1.5, nut: 6, marrow: 7.9 },
  homGutOn = (a) => SOC.homGut > 0 && a.sp === 0,
  homGutKg = (a) => SOC.homGutShare * (bodyKg(a) || 40);
const gutOn = (a) => SOC.gut && a.sp === 2 && !!a.S.mass,
  gutCap = (a) => SOC.gutShare * a.S.mass,
  needKg = (a) => a.S.need || (a.S.bone ? 3.9 * (a.S.mass / 60) ** 0.75 : 4.2 * (a.S.mass / 45) ** 0.75), // kinds without a measured need (the extinct ones): a leopard's, or for a bone-cracker a hyena's, by weight^0.75
  eKg = (a) => a.S.dE / needKg(a), // energy (% of the store) from one kg of meat
  gutFill = (a) => (gutOn(a) ? Math.min(1, (a.gut || 0) / gutCap(a)) : homGutOn(a) ? Math.min(1, (a.gk || 0) / homGutKg(a)) : 0),
  feltHunger = (a) => {
    // --hunger-law (27 Dec 2026, off): a hominin's stomach damps hunger only once it is well filled, and less so the more run down the
    // store is (LAWS.hunger: Geliebter 1988; Kentish et al. 2012). Off: the hunters' rule, store-hunger times stomach-emptiness (A30).
    if (SOC.hungerLaw && a.sp === 0 && homGutOn(a)) {
      used('hungerLaw');
      const dep = 1 - a.e / 100, ff = LV(LAWS.hunger.fullFrom),
        brake = clamp((gutFill(a) - ff) / (1 - ff), 0, 1) * (1 - LV(LAWS.hunger.deprivedDamp) * dep);
      // --empty-belly (entry 512): the stomach speaks for itself. As it empties below the point where stretch is felt, hunger rises whatever the store holds.
      if (SOC.emptyBelly) {
        const milk = a.milkT !== undefined ? Math.pow(0.5, ((tick - a.milkT) * STEP_MIN()) / LV(LAWS.hunger.milkHalfMin)) : 0, // how much of its last milk is still there
          empty = clamp(1 - gutFill(a) / ff, 0, 1) * (1 - milk);
        if (empty > 0) used('emptyBelly');
        return (dep + (1 - dep) * LV(LAWS.hunger.emptyBelly) * empty) * (1 - brake);
      }
      return dep * (1 - brake);
    }
    return (1 - a.e / 100) * (1 - gutFill(a));
  };
// --whole-kill (entry 528): what of a body a hunter eats, as a share of its live weight. Every hunter got the lean flesh alone (SOC.fleshShare, half:
// what a person can cut off), while the need it must fill was measured in the field as everything eaten; so each had to kill 1.6 times as often. The
// big African hunters eat about 80% of prey under 50 kg (flesh, organs, skin, gristle, thin bones), less of bigger bodies, whose bones and hide
// beat their jaws; a bone-cracker (S.bone) leaves only the gut's contents, hair, horns and hooves. It all goes down together, in proportion: a simplification.
const fleshPart = () => (SOC.fleshOnly ? SOC.fleshShare : 1),
  eatShare = (a, kg) => {
    if (!SOC.wholeKill || a.sp !== 2) return fleshPart();
    used('wholeKill');
    return a.S.bone ? LV(LAWS.hunt.boneShare) : LV(LAWS.hunt.eatShare) - LV(LAWS.hunt.eatShareFall) * Math.log(Math.max(40, kg || 0) / 40);
  },
  unitKg = (a, m) => (m.kgU * eatShare(a, m.kg0)) / fleshPart(); // kg this eater gets from one unit of a body's meat
// eat kg of meat into the stomach, as much as fits; returns the kg eaten
function gulp(a, kg) {
  const k = Math.max(0, Math.min(kg, gutCap(a) - (a.gut || 0)));
  a.gut = (a.gut || 0) + k;
  if (k > 0) a.gulpT = tick; // when it last swallowed (for measuring only; read by nothing in the world)
  eatKg[a.S.n] = (eatKg[a.S.n] || 0) + k; // the record (the ledger; changes nothing)
  return k;
}
// The energy of a kg of raw meat for a hominin (A37): raw game meat holds about 1,140 kcal a kg (antelope 114 kcal per 100 g,
// USDA; elk 111, moose 102, caribou 127), and a hominin needs 86 × weight^0.792 kcal a day (Leonard & Robertson 1997: about 1,270 at
// 30 kg, 1,660 at 42 kg), so a kg is worth that share of the day's energy (the day's burn of the store, before brain and genes).
const homKgE = (a) => (a.S.dE * BURN(a) * SOC.meatKcal) / (SOC.meatSame ? SOC.pal * 70 * bodyKg(a) ** 0.75 : 86 * bodyKg(a) ** 0.792);
const preyKg = (t) => (t.drawKg !== undefined ? t.drawKg : t.S.mass * (t.age < t.S.mat ? clamp(0.1 + (0.9 * t.age) / t.S.mat, 0.1, 1) : 1)); // drawKg: the animal met in a herd (A36)
const marrowAt = (x, y) => bodiesAt(x, y).find((b) => b.marrow > 0.01) || null;
// --climb-physics (entry 237, off): the energy to lift the body to a nest SOC.nestM metres up (chimpanzee nests mostly 10-20 m;
// 12 m an assumption), at about 25% muscle efficiency, as a share of the store (same accounting as walkCost). Off: 0.2 units, about 14 times this.
// --body-heat (entry 248): each hominin has a body temperature, kept by a heat balance every 15-minute step (docs/design/body-heat.md).
// Heat in: its own metabolism (the day's steady burn plus this step's walking and climbing, all ending as heat) and the surroundings:
// dry exchange h x A x (To - skin), h about 9 W/m2 per degree (combined convection and radiation, textbook), A = 0.1 x kg^(2/3) m2 (Meeh),
// skin 35 C; To = the square's temperature, which already includes the sun's heating of open dry ground by day (cellTemp), with tree
// cover cutting that sun part by 60% (canopies cut sunlight 45-80%: research notes, heat_physics.md). Standing in water: feet in water
// lose 55 W at 30 C water to 151 W at 10 C (measured; the water taken as the square's base temperature, an assumption).
// Heat out: sweating (and a little panting), up to a ceiling: a haired body sheds about 107-160 W at most (Ruxton & Wilkinson model as
// re-run by David-Barrett & Dunbar 2016), 130 W taken, times the inherited trait sw (founders about 1; a modern person about 5). Each
// watt of sweat costs water (2.43 MJ a litre); the water store is 100 units = 15% of body water (60% of the body), the loss at death.
// What cannot be shed is stored: 3.47 kJ per kg per degree. Above 40 C the body is damaged; at 42.5 C it dies of heatstroke (people
// about 41.6-42, monkeys all died at 43.8: research notes). Felt heat (a.heat, what the brain feels) rises with the core, 37 to 40 C,
// and a little with hot surroundings (skin), so the brain can learn that work in the sun heats and shade and rest cool.
// The day's course (--diurnal-range R, entry 248b, valley default 12): the air is coolest near dawn and warmest about 15:00 (a cosine with
// R degrees between them, around the day-night mean), and the sun's heating of open ground follows the sun's height (zero at night).
// Without it every daytime step had the same temperature and night was only 4 C cooler. R: savanna and Afar lowlands about 10-15 C
// between mean daily maximum and minimum (station climatologies; an assumption until a measured Gona-area series is found).
const HBT = { h: LV(LAWS.rate.heatH), skin: LV(LAWS.rate.heatSkin), shadeCut: LV(LAWS.rate.heatShadeCut), eMax: LV(LAWS.rate.heatEMax), lethal: LV(LAWS.rate.heatLethal), harm: LV(LAWS.rate.heatHarm) }; // from the laws (laws.js); same values as before
function bodyHeat(a, night, S) {
  const i = idx(a.x, a.y),
    kg = bodyKg(a),
    A = 0.1 * kg ** (2 / 3),
    dt = (24 * 3600) / DAY,
    dayKcal = SOC.pal * 70 * kg ** 0.75, // the store's scale (as walkCost)
    restW = ((SOC.palRest > 0 ? SOC.palRest : SOC.pal) * 70 * kg ** 0.75 * 4184) / 86400,
    workW = (((a.wk || 0) * dayKcal) / (S.dE * BURN(a))) * 4184 / dt,
    M = restW + workW;
  a.wk = 0;
  const cov = typeof tree !== 'undefined' && tree ? cover(i) : 0,
    yy = (i / W) | 0,
    hr = localTime(a.x) * 24,
    meanAir = (tempAt(yy, false) + tempAt(yy, true)) / 2 - LAPSE * above(i),
    air = SOC.diurnal > 0 ? meanAir + (SOC.diurnal / 2) * Math.cos((2 * Math.PI * (hr - 15)) / 24) : tempAt(yy, night) - LAPSE * above(i),
    sunUp = SOC.diurnal > 0 ? Math.max(0, Math.sin((Math.PI * (hr - 6)) / 12)) : night ? 0 : 1,
    base = tempAt(yy, night),
    sunPart = Math.max(0, cellTemp(i, false) - (tempAt(yy, false) - LAPSE * above(i))) * sunUp,
    To = air + sunPart * (1 - HBT.shadeCut * cov),
    dry = HBT.h * A * (To - HBT.skin),
    wet = water[i] ? Math.max(0, 55 + ((151 - 55) * (30 - base)) / 20) : 0;
  if (a.tb === undefined) a.tb = 37;
  const C = kg * 3470, // J per degree
    eMax = HBT.eMax * (a.g && a.g.sw !== undefined ? a.g.sw : 1) * (ERA === 'hominin' ? 1 : 5),
    E = clamp(M + dry - wet + (C * (a.tb - 37)) / dt, 0, eMax);
  a.tb = Math.max(37, a.tb + ((M + dry - wet - E) * dt) / C);
  const litres = (E * dt) / 2.43e6;
  { const w0 = a.w; a.w -= (litres * 100) / (0.09 * kg); wl(a, a.w - w0, 'sweat'); }
  a.sweatL = (a.sweatL || 0) + litres; // diagnostics only
  // --sweat-felt (entry 290, off): warm discomfort follows how wet the skin is with sweat (skin wettedness = sweat needed / the most that can
  // evaporate), not only the core (Gagge, Stolwijk & Hardy 1967; discomfort begins at a wettedness of about 0.2 and is strong by about 0.8).
  // Before, heat was felt only when the core passed 37 C or the surroundings 35 C, so a sweating body in 28 C air felt nothing and had no
  // reason to learn that shade saves water (entry 276: shade use fell in the hot months).
  a.heat = clamp(Math.max((a.tb - 37) / 3 + Math.max(0, To - HBT.skin) / 30, SOC.sweatFelt ? (E / eMax - 0.2) / 0.6 : 0), 0, 1);
  if (a.tb > HBT.harm) a.hp -= 1.5 * (a.tb - HBT.harm);
  if (a.tb >= HBT.lethal && !a.dead) { a.dead = true; a.cause = 'heatstroke'; }
  if (a.heat > 0.6 && !a.wasHot) a.ev[8] = 'it was overheating on day ' + dayN();
}
// --act-physics (entry 245, off): short acts cost what their seconds of effort cost. A call: about 10 s at about twice resting (calling raises
// metabolism about 2 times in birds, Ophir et al. 2010; no primate measurement found). A mating: about 15 s at about four times resting (an
// assumption; chimpanzee copulations last seconds, and the males who mate most show no higher energy costs). Off: 0.02 and 0.5 units.
const actCost = (a, extraX, secs) => (a.S.dE * BURN(a) * ((extraX * secs) / 86400)) / SOC.pal;
function climbCost(a) {
  const ck = SOC.carry ? carriedBy(a) : null,
    kg = bodyKg(a) + (ck ? bodyKg(ck) : 0),
    kcal = (kg * 9.81 * (SOC.realTrees && a.hM ? a.hM : SOC.nestM)) / 0.25 / 4184, // --real-trees: to the height it really climbed
    day = SOC.pal * 70 * bodyKg(a) ** 0.75;
  return a.S.dE * BURN(a) * (kcal / day);
}
// --intake-rate (entry 239, off): how much a hominin can take in during one 15-minute step, from real feeding rates. Off, one bite of
// fruit could give about 48 units (about 9,000 kcal, six days of food) in 15 minutes. Wild chimpanzees at Kibale take in ripe fruit at
// 12.2 kcal a minute, young leaves 7.8, pith 6.0, seeds 2.8, feeding about 304 minutes a day for about 2,400-3,000 kcal (Uwimbabazi
// et al., PeerJ preprint). Roots by bare hand: the pith rate (an assumption; Mikea with digging sticks net about 11 kcal a minute);
// termites by hand: the seed rate (an assumption). Units per kcal for this body: the same accounting as walkCost.
// How much of a mouthful the stomach still has room for, in store units. What is not swallowed STAYS WHERE IT IS: it is not taken off the
// square and it is not debited from the body. Before this the surplus was taken, debited, and never arrived in the stomach — the energy
// ledger in entry 339 measured 3.7 store units a person a day, about 1,000 kcal, destroyed outright, while the hominins starved. Nothing is
// created and nothing is destroyed: a full stomach stops the meal, it does not burn the food.
// What a gram of this food is worth in kcal. This expression stood in two places — the stomach's room and the gut's deposit — which is the
// "one law, written once" rule broken in miniature, and it was about to be broken a third time by entry 339's stomach-room cap.
function foodKcalPerG(cls) {
  return (LW('food') && LAWS.subst[cls] ? LV(LAWS.subst[cls].kcalPerG) : HOMKPG[cls]) || 1;
}
function gutRoomUnits(a, cls) {
  if (!homGutOn(a) || !cls) return Infinity;
  used('gutRoom');
  const room = Math.max(0, homGutKg(a) - (a.gk || 0)); // kg of food the stomach can still hold
  return (room * 1000 * foodKcalPerG(foodName(a, cls))) / kcalOfStore(a);
}
// --young-body (entry 504). Every hominin, whatever its size, took in food at a grown chimpanzee's pace, 12.2 kcal of fruit a minute: a toothless baby of 2 kg had its day's
// food in 20 minutes, and Kosaa, motherless at half a year, lived on 107 days alone. A mouth takes in food by its size, and chews by its teeth. Legs carry it by its age.
const yearsOf = (a) => a.age / TY,
  risen = (y, from, to) => clamp((y - from) / (to - from), 0, 1),
  teethOf = (a) => risen(yearsOf(a), LV(LAWS.young.firstFood), LV(LAWS.young.grinders)),
  mouthOf = (a) => (SOC.youngBody && a.sp === 0 ? (used('youngBody'), (bodyKg(a) / LV(LAWS.young.mouthKg)) ** LV(LAWS.young.mouthPower) * teethOf(a)) : 1),
  legsOf = (a) => (SOC.youngBody && a.sp === 0 ? risen(yearsOf(a), LV(LAWS.young.firstSteps), LV(LAWS.young.ownLegs)) : 1);
function eatCap(a, u, rate, cls) {
  if (a.sp !== 0) return u;
  const byGut = gutRoomUnits(a, cls); // Infinity when there is no stomach to fill, so old worlds are untouched
  if (!SOC.intakeRate) return Math.min(u, byGut);
  const day = SOC.pal * 70 * bodyKg(a) ** 0.75, // kcal a day
    perK = (a.S.dE * BURN(a)) / day; // store units per kcal
  return Math.min(u, rate * mouthOf(a) * 15 * perK, byGut);
}
// How much more a given piece of work costs a body short of water (entry 352; the owner, 24 Dec 2026: "no saliva, dry mouth, blurry vision
// and weakness"). The FEELING of thirst was already built and already escalates - the drive vector carries 3 x thirst^2 plus a jolt below a
// tenth of the store. What was missing is that the BODY never changed: a person felt steadily worse and stayed exactly as able, until it died.
// Measured: endurance falls above about 2% of body mass lost as water, MOST CLEARLY IN HEAT (31-32 C in the studies); in temperate conditions
// and under 90 minutes there is little effect below 2%. This model has no separate stamina, so lost work capacity can only show as effort
// costing more.
// CORRECTION (24 Dec 2026, same night it was written): this comment first claimed "this valley runs 31-32 C, which is the condition the
// evidence was gathered in, so it is not conditioned on heat a second time here". That was WRONG. 31 was read off `hot: 31` in config.js,
// which is the temperature a BODY overheats above, not the air. Measured through the engine's own tempAt at the squares the band stands on,
// over 60 days: median 23.2 C, mean 23.3 C, range 22.6-24.0. So the valley is NOT at the temperature the endurance studies used, and the
// effect here should be weaker than the hot-condition figures, not equal to them. The penalty is left as built and the overstatement is
// recorded rather than quietly re-tuned; whether it should scale with felt heat is an open question for its first run.
// FURTHER, same day: the 20.2 C Hadar pollen mean used above as the benchmark is NOT the consensus either. Clumped-isotope (D47) paleosol
// thermometry from the Awash Basin itself averages 35 C (28-45 C, n=42) over the last 4.5 Myr, Turkana gives 33.2 C - 4 C ABOVE present -
// and in the tropics those soil temperatures track mean annual air temperature (Passey et al. 2010, PNAS). Modern Hadar is 26.6 C. The
// pollen figure's own authors attribute their 6.4 C cooling to a palaeo-elevation about 1,000 m higher, not to a cooler climate, and call
// the uplift amplitude uncertain. So the real bracket is about 20-27 C with two proxies in conflict, our 23.3 C sits inside it, and at the
// WARM end of that bracket the hot-condition endurance evidence would apply after all. Left as built, with the uncertainty recorded.
// PARTIAL, and said so rather than half-done: only walking reads this. Digging, climbing, swimming and striking still pay their own fixed
// costs and should come to read it too, the way every hollow in the world should come to read cavityLitres.
function dryEffort(a) {
  if (a.sp !== 0 || !SOC.dryWork) return 1;
  const lethal = LV(LAWS.rate.dryLethalLoss), start = LV(LAWS.rate.dryWorkStartLoss), rise = LV(LAWS.rate.dryWorkCostRise);
  const loss = (1 - clamp(a.w, 0, 100) / 100) * lethal;
  if (loss <= start) return 1;
  used('dryWork');
  return 1 + rise * ((loss - start) / (lethal - start));
}
function walkCost(a) {
  const ck = SOC.carry ? carriedBy(a) : null, // a carried infant's weight is carried too (about in proportion: PMC10426031)
    kg = bodyKg(a) + (ck ? bodyKg(ck) : 0),
    kcal = (SOC.walkJ * kg * (SOC.walkSq && SOC.valley ? 250 : 3000)) / 4184, // --walk-square (entry 236, off): a valley square is 250 m, not the globe's 3 km; off, walking one valley square was charged as 3 km (12 times too much)
    day = SOC.pal * 70 * bodyKg(a) ** 0.75;
  return a.S.dE * BURN(a) * (kcal / day) * dryEffort(a);
}
// --fat-f F (entry 213, off = 1): a female's store holds F times as many days of reserve (women carry about 1.6 times the body-fat share of men; bonobo and chimpanzee females more): what she eats and burns, in units of the 0-100 store, are both divided by F
const FATF = (a) => (a.sex && a.sp === 0 && SOC.fatF > 1 ? 1 / SOC.fatF : 1);
const MEAL = (a) => (a.sp === 0 && SOC.kleiber ? FATF(a) / bodySize(a) : FATF(a)),
  BURN = (a) => (a.sp === 0 && SOC.kleiber ? FATF(a) * bodySize(a) ** -0.25 : FATF(a));
// Can this creature eat leaves here? Early hominins (S.leaf, config.js), where the trees are thick enough
// to browse, as plant-eaters do.
// Hunger and thirst quieten the urge to explore and to copy others (hungry young animals stop playing: Siviy & Panksepp),
// from no effect when fed to none left when starving or parched. 1 when switched off (the old rule).
const needQuiet = (a) => (a.sp === 0 && SOC.hungerFirst ? 1 - clamp((Math.max(1 - a.e / 100, 1 - a.w / 100) - 0.3) / 0.7, 0, 1) : 1);
// inborn temperament (creatures.js: tm): 1 for everyone when switched off
const temper = (a) => (a.sp === 0 && SOC.temper ? a.g.tm ?? 1 : 1);
// how strongly it feels others' pain and fear: its own gene vf, or the copying gene im with --one-social-gene (the old rule)
const feelsOthers = (o) => (SOC.vicarGene ? o.g.vf ?? 1 : o.g.im ?? 1);
// The female cycle (chimpanzees: about 36 days; the swelling, when she is receptive, about 13 of them; ovulation near
// its end: Deschner et al. 2003, 2004; Emery Thompson 2005). Each female has her own phase (state.js: rnd2). Without the
// switch, every female is receptive and fertile whenever ready (the old rule). Kinds other than hominins and people: as before.
const CYC = (36 / 365) * TY,
  SWELL = (13 / 365) * TY,
  FERT = (5 / 365) * TY;
const cyclePos = (a) => {
  if (a.cyc === undefined) a.cyc = rnd2() * CYC;
  return (tick + a.cyc) % CYC;
};
const receptive = (a) => !(SOC.cycle && a.sp === 0 && a.sex) || cyclePos(a) < SWELL;
// Not every cycle can lead to conception: wild chimpanzee females need about 5 cycles at Gombe (4.7) and Kanyawara, 8.9 at
// Mahale and 12–19 at Taï (Deschner & Boesch 2007); cycles with higher ovarian hormones are likelier to conceive (Emery Thompson).
// So each cycle of each female is conceptive with chance SOC.conceive (0.2: East Africa, about 1 in 5; tested at 0.1),
// decided by a hash of who she is and which cycle it is — no random numbers drawn, so with the switch off worlds are exactly
// as before (--certain-conception). Research log entry 44.
const conceptive = (a) => {
  if (!SOC.cycleChance || SOC.conceive >= 1) return true;
  let h = (Math.imul(a.id, 2654435761) ^ Math.imul(Math.floor((tick + a.cyc) / CYC) + 1, 2246822519)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
  h = (h ^ (h >>> 13)) >>> 0;
  // --fertile-by-energy E: the chance of conceiving rises from 0 at condition 45 (the old floor) to the full chance at E (chimpanzee cycling and conception depend on energy balance: Emery Thompson & Wrangham 2008); 0 = off, as before
  const cf = SOC.fertCond && a.sp === 0 ? clamp(((a.cond ?? a.e) - 45) / (SOC.fertCond - 45), 0, 1) : 1;
  return h / 4294967296 < SOC.conceive * cf;
};
const ovulating = (a) => !(SOC.cycle && a.sp === 0) || (cyclePos(a) >= SWELL - FERT && cyclePos(a) < SWELL && conceptive(a));

// ---------- rank among males, and sexual coercion (entry 381) ----------
//
// --male-rank. A rank is a POSITION IN A GROUP, not a number a body carries about: it is read off who else is standing there, and a male
// alone is the alpha of a hierarchy of one. His fighting ability here is derived only from properties the world already keeps — his age and
// his body — because nothing may be invented: in wild chimpanzees males rise in rank as young adults by successfully challenging those above
// them, hold their highest rank as prime adults (alpha at about 21 years at Gombe; ranks show an inverse-U against age at Ngogo, with wide
// variation between individuals), and fall again as younger males challenge them in turn (Foerster et al. 2016, Sci Rep 6:35404; Ngogo male
// dominance relationships, Kibale). Prime is therefore placed a fifth of the way through adult life (SOC.rankPrime), which at Gombe's ages
// — maturity about 15 years, a wild life to about 45 — puts it at 21.
// WHAT IS MISSING, and why this switch is off: real rank turns on COALITIONS as much as on age and body (coalitionary participation at
// 22-24 years predicted higher peak rank at Ngogo), and this world has no coalitions at all. So this is a stand-in for a hierarchy, not a
// measurement of one, and `tools/real-world.js` records it as an open gap rather than a setting.
const fertEnd = (a) => Math.min(a.lf * a.S.fert, a.S.fertMax ?? Infinity);
const fightAbility = (a) => {
  const mat = a.S.smat,
    end = fertEnd(a),
    prime = mat + SOC.rankPrime * (end - mat),
    // the inverse-U: nothing at sexual maturity, full at the prime, back to nothing at the end of fertile life
    u = a.age <= prime ? (a.age - mat) / Math.max(1e-6, prime - mat) : 1 - (a.age - prime) / Math.max(1e-6, end - prime);
  return clamp(u, 0, 1) * bodyKg(a) * clamp((a.cond ?? a.e) / 100, 0, 1);
};
// Once a day: each mature male's standing among the other mature males of his band, 0 for the lowest to 1 for the top.
function rankMales() {
  const byBand = new Map();
  for (const a of ag)
    if (a.sp === 0 && !a.sex && !a.dead && a.age >= a.S.smat) {
      let l = byBand.get(a.k);
      if (!l) byBand.set(a.k, (l = []));
      l.push(a);
    }
  for (const l of byBand.values()) {
    const ab = l.map(fightAbility);
    for (let i = 0; i < l.length; i++) {
      let below = 0;
      for (let j = 0; j < l.length; j++) if (j !== i && ab[j] < ab[i]) below++;
      l[i].rank = l.length > 1 ? below / (l.length - 1) : 1;
      used('maleRank');
    }
  }
}

// --coercion. Long-term sexual coercion, in the one form that genetic paternity supports — and NOT forced copulation.
//
// At Gombe (Feldblum, Wroblewski, Rudicell, Hahn, Paiva, Cetinkaya-Rundel, Pusey & Gilby 2014, Curr Biol 24:2855-2860; 16-17 years of
// near-daily follows, paternity of 31 infants from faecal DNA) aggression toward SWOLLEN females bought a male more copulations but did
// NOT predict who fathered the infant. What predicted paternity was aggression by HIGH-RANKING males toward females during their
// NON-SWOLLEN periods, across the two to three years before conception — the first genetic evidence of sexual coercion as an adaptive
// strategy in a social mammal. Rank had its own effect on paternity, independent of how much a male aggressed.
// At Kanyawara, over ten years, male aggression is aimed at the most fecund females, tracks higher male mating success and is costly to its
// targets (Muller, Kahlenberg, Emery Thompson & Wrangham); aggression from males raises the cortisol of oestrous females; and restrictive
// female mating around ovulation, long read as female CHOICE, may instead be coercive mate-guarding (Muller et al. 2011).
// FORCED COPULATION IS NOT BUILT, because it is not what the evidence describes: direct coercion is usually unnecessary, since female
// chimpanzees rarely resist a copulation attempt. A rule that overrode her readiness at the moment of mating would encode the rare form
// and miss the one with paternity evidence behind it. So what is built is pressure over months, outside her swelling, that shifts
// fatherhood — which is exactly where Feldblum's result belongs.
//
// The chance stands for something named, not for luck: whether a charge or a chase begins in this quarter of an hour, which is what the
// field ethograms count. It is weighed only for a male in the same square as her, awake, and it scales with his rank, because the paternity
// effect was found for high-ranking males and rank counted on its own as well. The numbers it needs — how many bouts a day, and how much
// accumulated pressure is worth against a bond — are not in any paper, so the switch is off and both are registered with their ranges.
function coerce(mal) {
  const r = mal.rank ?? 0;
  if (!r || mal.asleep || mal.dead) return;
  const l = G[idx(mal.x, mal.y)];
  if (!l) return;
  for (const f of l) {
    if (f === mal || f.sp !== 0 || !f.sex || f.dead || f.k !== mal.k || f.age < f.S.smat) continue;
    if (receptive(f)) continue; // the paternity signal is aggression OUTSIDE her swelling; her swollen days are not it
    used('coercion:weighed');
    if (rnd2() >= (SOC.coerceRate * r) / DAY) continue;
    // Both bodies pay for the bout. Hers is the cost the evidence names outright ("costly for the victims"); his is not free either,
    // because a charge across a clearing is work and nothing in this world is gifted.
    const c = actCost(f, LV(LAWS.rate.coerceMets), LV(LAWS.rate.coerceSecs));
    {
      const e0 = f.e;
      f.e -= c;
      el(f, f.e - e0, 2880);
      ledgerWork(f, c);
    }
    {
      const e0 = mal.e;
      mal.e -= c;
      el(mal, mal.e - e0, 2886);
      ledgerWork(mal, c);
    }
    const first = pressOf(f, mal) === 0;
    addPress(f, mal, 1);
    used('coercion');
    if (first) log(mal.name + ' turned on ' + f.name + ' outside her fertile days, and she gave way.');
  }
}
// She remembers who pressed her, and by how much, over months. Nothing is capped by an invented number of faces she may hold: the trace
// simply fades, with a half-life of SOC.coerceYears — the span Feldblum's paternity signal was measured across, two to three years before
// conception — and is dropped once it has faded to a hundredth of one bout. A male who has died is dropped too: he can father nothing.
function addPress(f, m, k) {
  if (!f.prs) f.prs = [];
  let e = f.prs.find((x) => x.o === m);
  if (!e) f.prs.push((e = { o: m, s: 0 }));
  e.s += k;
}
const pressOf = (f, m) => {
  const e = f.prs && f.prs.find((x) => x.o === m);
  return e ? e.s : 0;
};
// His share of all the pressure she has been under. A share, not a count: the paper's own measure is a male's aggression toward her
// RELATIVE to the other males', and a share lands on the same 0-1 scale as a bond, so the two can be weighed against each other.
const pressShare = (f, m) => {
  if (!f.prs || !f.prs.length) return 0;
  let t = 0;
  for (const e of f.prs) t += e.s;
  return t > 0 ? pressOf(f, m) / t : 0;
};
function fadePress(f) {
  if (!f.prs) return;
  const k = Math.pow(0.5, DAY / (SOC.coerceYears * TY));
  for (const e of f.prs) e.s *= k;
  f.prs = f.prs.filter((e) => e.s > 0.01 && !e.o.dead);
}
// What draws one body to another when it comes to mate: the bond, and — with --coercion — the pressure he has put her under outside her
// swelling. SOC.coercePat is how much a male holding ALL of her accumulated pressure is worth against a full bond (1 = the same);
// 0 turns the paternity channel off while the aggression and its cost stay, which is the pair of ends this has to be run at.
// How much two grew up side by side, 0 to 1: steps spent in the same square while BOTH were immature, against a
// whole childhood of it. Pusey 1980 (Anim Behav 28:543-552) found Gombe females attracted to UNFAMILIAR males and
// almost never mating with maternal brothers or their mothers' sons, and concluded that inbreeding is avoided
// "as a consequence of reduced sexual attraction between individuals who were familiar with each other in
// immaturity". So this is a law about having grown up together, not a rule about who is related to whom: nobody
// has to understand kinship, and two strangers of the same blood feel nothing of it.
function famShare(a, o) {
  if (!a.fam) return 0;
  const e = a.fam.find((x) => x.o === o);
  if (!e) return 0;
  return Math.min(1, e.s / Math.max(1, LV(LAWS.attract.famYears) * TY));
}
// Immature hominins standing in the same square grow familiar. Only the young record it, and only with the young:
// what Pusey's finding turns on is shared IMMATURITY, not time spent together later.
// --founders-know (26 Dec 2026; the owner: "i dont want things that are not insticts built it to be handed to kids born ... only founders
// should have the pull towards the cave, the kids will be the real experiment"). A true instinct is born into everyone: heat feels bad,
// darkness makes you sleepy, a baby clings, hunger comes first. KNOWLEDGE built into a pull - that tree shade or a cave cools you, that a
// tree is where you sleep - goes to the founders only, standing for the ape upbringing we do not simulate. Anyone born in the world must
// find it: felt heat is one of the feelings the brain is rewarded for reducing (sim.js, drive 8), so getting cooler teaches it.
// Written once, read at every pull that carries knowledge.
function knows(a) {
  if (!SOC.foundersKnow || a.sp !== 0 || a.found) return true;
  used('foundersKnow');
  return false;
}
// LIGHT ON THE GROUND (LAWS.light; 26 Dec 2026). The sun's height comes from latitude, season and hour; its light from the luminous
// solar constant through a clear sky (direct beam on top of the open sky's own light), and below the horizon from the measured
// twilight levels, falling in log-light from sunset to starlight. The moon adds its light by phase (Krisciunas & Schaefer 1991) and
// height. Where it is raining the sky is overcast and lets a quarter through (Kasten & Czeplak 1980). In the valley the sun stands at
// the same height everywhere at once, so it is worked out once a step.
const DEG = Math.PI / 180, SYNODIC = 29.530589; // days from new moon to new moon
function dayOfYear() { return Math.floor(tick / DAY) % 365; } // ASSUMPTION: day 0 of a world is 1 January
function declination(d) { return -23.44 * DEG * Math.cos((2 * Math.PI * (d + 10)) / 365); } // the sun's declination (Cooper 1969)
function airmass(hDeg) { return 1 / (Math.sin(hDeg * DEG) + 0.50572 * Math.pow(hDeg + 6.07995, -1.6364)); } // Kasten & Young 1989
function elevAt(phi, dec, H) { return Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H)) / DEG; }
function sunElev(x, y) {
  const H = (localTime(x) - 0.5) * 2 * Math.PI; // the hour angle: 0 at local noon
  return elevAt(latOfRow(y) * DEG, declination(dayOfYear()), H);
}
function sunLux(h) {
  const L = LAWS.light;
  if (h >= 0) return LV(L.sunsetLux) + LV(L.solarLux) * Math.sin(h * DEG) * Math.exp(-LV(L.clearTau) * airmass(h));
  // twilight: straight in log-light between the measured levels at 0, -6, -12 and -18 degrees, starlight below
  const lv = [LV(L.sunsetLux), LV(L.civilLux), LV(L.nauticalLux), LV(L.nightLux)], k = Math.min(3, -h / 6);
  if (k >= 3) return lv[3];
  const i = Math.floor(k), f = k - i;
  return Math.pow(10, Math.log10(lv[i]) * (1 - f) + Math.log10(lv[i + 1]) * f);
}
function moonLux(x, y) {
  const e = ((dayOfYear() + Math.floor(tick / DAY / 365) * 365) / SYNODIC) % 1, // how far round from new moon: ASSUMPTION a world starts at new moon
    a = Math.abs(180 - e * 360), // phase angle: 0 at full moon, 180 at new
    H = (localTime(x) - 0.5) * 2 * Math.PI - e * 2 * Math.PI, // the moon lags the sun by its elongation
    dec = declination(dayOfYear()) * Math.cos(e * 2 * Math.PI), // ASSUMPTION: opposite the sun's at full moon, its own at new (+-5 deg)
    h = elevAt(latOfRow(y) * DEG, dec, H);
  if (h <= 0) return 0;
  const rel = Math.pow(10, -0.4 * (0.026 * a + 4e-9 * Math.pow(a, 4))); // Krisciunas & Schaefer 1991: fall with phase
  return LV(LAWS.light.fullMoonLux) * rel * Math.sin(h * DEG) * Math.exp(-LV(LAWS.light.clearTau) * (airmass(h) - 1));
}
let LIGHTC = { t: -1, v: 0 };
function clearLux(x, y) {
  if (SOC.valley && LIGHTC.t === tick) return LIGHTC.v; // the valley shares one sky
  const v = sunLux(sunElev(x, y)) + moonLux(x, y);
  if (SOC.valley) LIGHTC = { t: tick, v };
  return v;
}
// what is under cloud: where it is raining here, an overcast sky (the --weather-year rain field; patchy with --patchy-rain)
const cloudK = (x, y) => (RAIN && RAIN[idx(x, y)] > 0.002 ? LV(LAWS.light.overcastK) : 1);
function lightAt(x, y) { return clearLux(x, y) * cloudK(x, y); }
// how dark it feels, 0 in daylight (sunset's light or more) to 1 under stars alone - graded, in log-light
function darkness(L) {
  const hi = Math.log10(LV(LAWS.light.sunsetLux)), lo = Math.log10(LV(LAWS.light.nightLux));
  return clamp((hi - Math.log10(Math.max(L, 1e-9))) / (hi - lo), 0, 1);
}
// how much of daytime sight is left at this light: 1 above seeFullLux, 0 (night vision only) below seeDimLux
function seeK(L) {
  const hi = Math.log10(LV(LAWS.light.seeFullLux)), lo = Math.log10(LV(LAWS.light.seeDimLux));
  return clamp((Math.log10(Math.max(L, 1e-9)) - lo) / (hi - lo), 0, 1);
}
// --dusk-nest: the urge to settle for the night, 0 to 1, from the LIGHT (LAWS.nest): nothing above startLux, full at fullLux, straight in
// log-light between. Whether clouds count (the light really seen) or not (the sky's light, as a body clock would track) is contested,
// so the two are blended by nest.cloudCounts. Tiredness plays no part.
function duskK(a) {
  // it is the FALLING light of evening that sends an ape up; once the sun is up in the morning the light rises through the same levels
  // and the urge is gone - chimpanzees leave their nests around sunrise
  if (localTime(a.x) < 0.5 && sunElev(a.x, a.y) > 0) return 0;
  const N = LAWS.nest, c = LV(N.cloudCounts), L = clearLux(a.x, a.y) * Math.pow(cloudK(a.x, a.y), c);
  const hi = Math.log10(LV(N.startLux)), lo = Math.log10(LV(N.fullLux));
  return clamp((hi - Math.log10(Math.max(L, 1e-9))) / (hi - lo), 0, 1);
}
function growUpTogether(a) {
  const l = G[idx(a.x, a.y)];
  if (!l) return;
  for (const q of l) {
    if (q === a || q.dead || q.sp !== a.sp || q.age >= q.S.smat) continue;
    if (!a.fam) a.fam = [];
    const e = a.fam.find((x) => x.o === q);
    if (e) e.s++;
    else if (a.fam.length < 64) a.fam.push({ o: q, s: 1 }); // 64: a band's worth of childhood companions, not a limit anybody reaches
  }
}
function mateWeight(p, q) {
  let w = bondOf(p, q);
  // --mate-choice (entry 393, off): before this a mate was chosen by bond alone, so a female went to whoever she
  // had been beside most - in a band that grew up together, her own family. Two measured effects, both from wild
  // chimpanzees, and nothing else: attraction falls between those who grew up together, and a male is drawn to an
  // older female. Neither is a preference anybody chose; both are read off what the bodies and histories are.
  if (SOC.mateChoice && p.sp === 0 && q.sp === 0 && p.sex !== q.sex) {
    used('mateChoice');
    w *= 1 - LV(LAWS.attract.famAversion) * Math.max(famShare(p, q), famShare(q, p));
    // Muller, Thompson & Wrangham 2006 (Curr Biol 16:2234-2238): male chimpanzees prefer OLD females, the opposite
    // of the human pattern. Applied only where the chooser is male, since that is where it was measured.
    if (!p.sex && q.sex) {
      const lo = q.S.smat,
        hi = q.S.fertMax || lo * 2;
      w += LV(LAWS.attract.oldFemaleBonus) * clamp((q.age - lo) / Math.max(1, hi - lo), 0, 1);
    }
  }
  if (!SOC.coerce || !SOC.coercePat || p.sp !== 0 || p.sex === q.sex) return w;
  const f = p.sex ? p : q,
    m = p.sex ? q : p;
  return w + SOC.coercePat * pressShare(f, m);
}
// how much of yesterday's mood stays each step: mood follows roughly the last day (96 steps) — an assumption
const MOODKEEP = 1 - 1 / DAY;
// People and hominins have no fixed cap on their numbers (a cap is not biology: food, disease and fertility limit a
// population). Animals keep theirs for now, until hunters and prey are balanced (docs/BACKLOG.md: A1).
const noCap = (a) => a.sp === 0 && !SOC.peopleCap;
// The hand's precision (--dexterity): the inherited trait dx (1 = what the old rates assumed). It scales what needs a pinch: knocking a flake off a stone, cutting with a flake, digging with a flake.
// Without the switch every hand is 1. Evidence for the size of dx is split (Alba et al. 2003 human-like thumb; Rolian et al. 2013 between gorilla and human; docs/design/hands.md).
const dexOf = (a) => (SOC.dexterity && a.g && a.g.dx !== undefined ? a.g.dx : 1);
// a hunter in sight (or heard close by), from the senses
// How much lonelier a step alone makes it. The old figure (0.0015 a step, no source) took 7 days and nights to the full, and rose in sleep too.
// --need-company (entry 521): over waking hours, as measured in people (LAWS.company.fullHours); asleep nothing is felt.
const loneK = (a) => (SOC.needCompany && a.sp === 0 ? (used('needCompany'), a.asleep ? 0 : 24 / (LV(LAWS.company.fullHours) * DAY)) : 0.0015);
// --roost-hunt (entry 523): how well an animal that has seen a hunter can get away, 0 to 1. A stalker that is seen gives up because its prey is then gone (FitzGibbon 1994:
// gazelles by day). Up a tree an ape or a monkey gets away as well as it sees to leap; in the dark it cannot, and there leopards do not rely on surprise: they kept at baboon
// roosts for hours, sometimes all night, two kills coming an hour or more after the first attack, and never attacked by day (Busse 1980). Near sleeping baboons collared leopards
// stayed 90 minutes (median of 18, 15-420), near empty sites 30 (Bidner et al. 2018). What it can take is then a matter of reach: how far out the ape has gone (treeReach).
const getsAway = (o) => (SOC.roostHunt && o && o.up ? (used('roostHunt:weighed'), seeK(lightAt(o.x, o.y))) : 1);
// a stalker knows that it has been seen: when, where from, and how likely that one is to get away
function seenBy(h, o, x, y) { const g = getsAway(o); h.spotT = tick; h.spotX = x; h.spotY = y; h.spotK = g; return g; }
const hunterSeen = (x) => {
  for (let s = 0; s < 8; s++) if (x[s * NCH + 5] > 0.1) return true;
  return false;
};

// DIAGNOSTIC PROBE (entry 234, off by default): a fixed, simple habit in place of the learning brain, to split "the world" from "the brains".
// Eat when hungry (anything edible underfoot, else walk to the nearest edible square within sight), drink when thirsty, flee a seen predator,
// sleep when tired, stay within reach of the band, otherwise wander. No learning, no mating, no climbing. Never a result, never the default.
let _bandT = -1, _bandX = 0, _bandY = 0;
function fixedHabit(a) {
  const r = Math.max(2, Math.round(a.g.v)), here = idx(a.x, a.y), cx = a.x, cy = a.y;
  const edible = (i, x, y) => {
    if (water[i] || poison[i]) return false;
    if (fruit[i] > 0.05 || COOK[i] > 0.05 || ROOT[i] > 0.05 || leafy(a, i) || termReach(a, i) || (SOC.fallenFruit && FALLEN && FALLEN[i] > 0.05)) return true;
    const m = meatAt(x, y, 0);
    return !!(m && !rotten(m) && m.meat > 0.05);
  };
  const toward = (tx, ty, away) => {
    let best = -1, bs = -1e9;
    for (let k = 0; k < 8; k++) {
      const X = cx + MV[k][0], Y = cy + MV[k][1];
      if (!inb(X, Y)) continue;
      const i = idx(X, Y);
      if ((water[i] && !river[i]) || FIRE[i] > 0.03) continue;
      const sc = ((tx - cx) * MV[k][0] + (ty - cy) * MV[k][1]) * (away ? -1 : 1);
      if (sc > bs) { bs = sc; best = k; }
    }
    return best < 0 ? A_STAY : best;
  };
  // flee a seen predator
  let px = 0, py = 0, pn = 0;
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    const X = cx + dx, Y = cy + dy;
    if (!inb(X, Y)) continue;
    const l = G[idx(X, Y)];
    if (l) for (const o of l) if (o.sp === 2 && !o.dead && !o.asleep && Math.abs(dx) <= 3 && Math.abs(dy) <= 3) { px += X; py += Y; pn++; } // v3: flee only an awake hunter close by (v2 fled every hunter in sight and never reached water)
  }
  if (globalThis.__FH && a.w < 40) globalThis.__FH[pn ? 'thirstyFlee' : a.sl > 0.6 || (a.sl > 0.45 && isNightAt(a.x)) ? 'thirstySleep' : 'thirstyOther']++; // diagnostics only
  if (pn) return toward(px / pn, py / pn, true);
  // tired: sleep (the usual rules still stop sleeping in water)
  if (a.sl > 0.6 || (a.sl > 0.45 && isNightAt(a.x))) return A_SLEEP;
  // thirsty
  if (a.w < 40) {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (inb(cx + dx, cy + dy) && drinkable(idx(cx + dx, cy + dy))) { if (globalThis.__FH) globalThis.__FH.drinkAdj++; return A_DRINK; }
    let bd = 1e9, bx = -1, by = -1;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const X = cx + dx, Y = cy + dy;
      if (!inb(X, Y) || !drinkable(idx(X, Y))) continue;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; bx = X; by = Y; }
    }
    if (globalThis.__FH) globalThis.__FH[bx >= 0 ? 'toWater' : 'noWaterSeen']++;
    if (bx >= 0) return toward(bx, by, false);
  }
  // hungry
  if (a.e < 75) {
    if (edible(here, cx, cy)) return A_EAT;
    let bd = 1e9, bx = -1, by = -1;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const X = cx + dx, Y = cy + dy;
      if (!inb(X, Y)) continue;
      const d = dx * dx + dy * dy;
      if (d < bd && edible(idx(X, Y), X, Y)) { bd = d; bx = X; by = Y; }
    }
    if (bx >= 0) return toward(bx, by, false);
  }
  // stay with the band
  if (_bandT !== tick) {
    let sx = 0, sy = 0, n = 0;
    for (const o of ag) if (o.sp === 0 && !o.dead) { sx += o.x; sy += o.y; n++; }
    _bandT = tick; _bandX = n ? sx / n : cx; _bandY = n ? sy / n : cy;
  }
  if ((_bandX - cx) ** 2 + (_bandY - cy) ** 2 > 100) return toward(_bandX, _bandY, false);
  return rnd() < 0.5 ? A_STAY : (rnd() * 8) | 0;
}
function d1(x, y, cx, cy) { return Math.abs(x - cx) <= 1 && Math.abs(y - cy) <= 1; }
const leafy = (a, i) => a.sp === 0 && SOC.leaves && a.S.leaf > 0 && tree[i] > (SOC.coverCut > 0 ? SOC.coverCut : 0.3) && !water[i] && (!SOC.youngLeaves || YL[i] > 0.05);
// treeMin: the cover a square needs to have a tree to sleep up (0.4 was set for the globe's 3 km squares, where it means a forest); nestPull: how strongly dusk pulls an ape up it (both: docs/design/tree-nests.md)
const SOC = { wholeKill: false, needPulls: false, stayClose: false, clearLine: false, roostHunt: false, soundWakes: false, needCompany: false, farCall: false, bodyClock: false, mounds: false, emptyBelly: false, proteinHunger: false, foodKinds: false, foodChoice: false, fruitSeasons: false, fireLine: false, youngBody: false, apeMemory: false, foundersRange: false, huntRecord: false, walkOut: false, expect: false, comeDown: false, birthSex: false, founderMix: false, herdsSpread: false, thirstDraws: false, hunterHeat: false, seeHerds: false, restOwn: false, ownSquare: false, lifeFirst: false, looksToMother: false, sightFrightens: false, cleanMiss: false, fearFades: false, foundersWater: false, emptyPatch: false, thirstJourney: false, viableBirth: false, thirstFast: false, stomachVolume: false, smallGame: false, slipCatch: false, stayByKill: 0, walkIn: false, darkSight: false, nightWakings: false, giveUp: false, hungerLaw: false, maleRank: false, rankPrime: 0.2, coerce: false, coerceRate: 0.5, coercePat: 1, coerceYears: 2.5, lawsMask: 1023, laws: false, materials: false, soiling: false, parasites: false, sandStreams: 0, sandDays: 120, waterRoots: 0, middayLog: false, urine: false, infantPull: 0, lightningReal: false, lightIgn: 0.01, earsAll: false, treeHoleL: 0, leafSeason: false, fecesNet: false, cgDensity: 2, ears: false, waterStrength: 0, waterLasting: false, waterTrust: 0, waterRecall: 0, feces: 0, noises: false, strikeSound: false, homGut: 0, homGutShare: 0.05, foodWaterKind: false, springs: 0, treeHoles: 0, waterPlaces: 0, waterMemDays: 0, waterHear: 0, croc: 0, crocShare: 0, crocSeed: 0, sedgeRate: 0, oneVoice: false, mateReady: 0, bodyReserve: 0, founderNursing: false, coverCut: 0, digNet: false, drinkLitres: false, diurnal: 0, passFix: false, mateHunger: false, mateCredit: false, giveHandful: false, starveSlow: 0, adaptiveReward: false, smallPreySense: false, bodyHeat: false, sunHeat: 0, waterCool: 6, actPhys: false, palRest: 0, meatSame: false, foodWater: 0, workHeat: 0, confront: false, aversionDays: 0, passCd: 4, homTry: 1, valleyPrey: false, kidPull: 1, noBigAtk: false, treeMin: 0.4, nestPull: 1, valleySpeed: 1, openValley: false, dexterity: false, dexMean: 0.75, homAvoid: false, atkHom: 0.6, atkHomEasy: 0.9, realDens: false, densMul: 1, densZone: 1, densTau: 5, extraN: 2, extraHerdN: 2, youngLeaves: false, ylRate: 0.03, ylRed: 0.6, colourEye: false, tasteK: 0, termites: false, moundDens: 1, termRate: 0.05, termVal: 120, bodyModel: false, bodySpread: 0.08, growFloor: 0.2, catchUp: 0.3, growEnd: 16, protW: 1, effRef: 400, musShareF: 0.37, musShareM: 0.45, musGain: 0.0007, musLoss: 0.003, ledger: false, fullBrakeOn: true, fullBrake: 12, atkP: 0.6, atkEasy: 0.9, fruitCal: true, fruitHang: 1 / 12, mutP: 0.2, mutStep: 0.3, wireMutP: 0.03, wireMutSd: 0.4, digAct: true, preyFlight: true, campFix: true, cutAct: true, cutKg: 0.75, fleshOnly: true, fleshShare: 0.5, rotBySize: true, marrowKg: true, marrowFrac: 0.0025, marrowKcal: 7860, stickHumid: true, brandByDry: true, fireNatural: true, rotByKg: true, homMeatKg: true, biteBareKg: 0.25, biteFlakeKg: 0.75, meatKcal: 1140, herdYoung: true, youngShare: 0.25, forestPrey: 1000, meatMemory: true, keepKill: true, homStrikeKg: true, huntPull: true, atkFixed: 0.25, gut: true, gutShare: 0.25, digestH: 24, mealSleep: 2, preyMap: false, preyLevel: 5000, buffShare: 0.5, preyRegrow: 0.3, preyZone: 1, preyRule: 'soft', bigK: 2, preyMaxX: 1, smallPrey: true, maxPreyKg: 15, marrow: true, marrowShare: 0.15, marrowVal: 110, digStick: 0.55, digFlake: 0.4, digStone: 0.3, digBare: 0.15, sedges: true, sedgeCap: 0.5, africanNuts: true, rootVal: 80, voiceGenes: true, fireMaking: true, founderElders: 0.12, brainCost: true, brainF: 0.1, carry: true, carryAge: 2, walkE: true, walkJ: 4, pal: 1.7, growBodies: true, massF: 30, massM: 42, swimLearn: true, swimDeep: 0.02, swimShallow: 0.004, swimWatch: false, homFish: false, huntP: 0.25, flakeP: 0.05, cutFlake: 0.35, cutBare: 0.12, hairy: true, hardNuts: true, nutP0: 0.02, nutCeil: 0.83, nutG: 1 - Math.pow(0.2, 1 / 500), copyNuts: true, fireWatch: false, copying: true, copyByResult: true, copySeq: true, copyClose: true, copyWorked: true, backReplay: true, calmValue: true, grassPull: false, disease: true, diseaseRate: 1 / 7, cycleChance: true, conceive: 0.2, nearPrey: true, preyRadius: 8, rescue: true, rescueRate: 1, rescueBelow: 4, newMating: true, maleWaitH: 1, vicarGene: true, peopleCap: false, apeCare: true, refeed: true, refeedAt: 20, momPull: true, needEye: false, babyNoAttack: true, watchWho: false, watchWhat: false, noPathCopy: false, noVoiceCopy: false, honestHurt: false, watchSuccess: false, watchSteps: 2, peerHi: 0.5, peerLo: 0.19, peerTool: 3, peerMom: 3, copyThin: 0, cycle: true, mood: true, oneMove: true, temper: true, pcare: true, hungerFirst: true, hungerK: 6, practice: false, flight: true, kleiber: true, grassEye: false, loss: true, resume: 74 / 365, lust: 2, leaves: true, vic: true, pick: true, sound: true, calls: true, modern: false, home: true, earth: false, care: true, shelter: true, shield: false, trees: true },
  OUCH = [],
  PREPARED = { bitten: 1, killed: 1, prey: 0.9, fire: 1, fall: 1, drowned: 1, berries: 1, meat: 1, lightning: 0.6, wounds: 0.5, snake: 1 }, // snake (entry 303): primates are prepared to fear snakes from one sight of another's fear (Mineka)
  OUCHW = {
    bitten: 'get bitten by a predator',
    killed: 'get killed by a predator',
    prey: 'get hurt by an animal it attacked',
    fire: 'get burned',
    fall: 'fall into a pit',
    drowned: 'drown',
    berries: 'get sick from red berries',
    meat: 'get sick from rotting meat',
    lightning: 'get struck by lightning',
    wounds: 'die of its wounds',
  };
// ---------- honest watching (docs/design/honest-watching.md; Fable's review 17 Nov; sources docs/reviews/2026-11-17-*) ----------
// What can be seen of another's hand or mouth: eating and striking (foraging and tool use; 92% of real peering is while foraging).
const VIS_ACT = new Set([A_EAT, A_STRIKE]);
// --honest-who: a youngster can watch an elder only when they could really be close: in the same 3 km square (distance unknown: a registered deviation
// from 1–5 m peering) for SOC.watchSteps steps running, both awake, by day or firelight, the watcher not travelling, the elder foraging in plain sight;
// then it watches with a chance by its age (SOC.peerHi at 3–6 years, else SOC.peerLo; ×SOC.peerTool for tool use), choosing among elders by closeness
// (the mother SOC.peerMom times the weight of another). Hypotheses with sources in docs/ASSUMPTIONS.md. Random numbers from the second stream.
function honestTeacher(a, act, seen) {
  const W = a.withN || new Map(),
    nw = new Map(),
    l = G[idx(a.x, a.y)] || [];
  for (const o of l)
    // a youngster watches those older than itself; an adult can learn from any other adult, older or younger (moss-sponging spread to adult watchers: Hobaiter et al. 2014;
    // immigrant females take up their new group's way of cracking nuts: Luncz et al. 2015) — a weakly supported hypothesis, registered
    if (o !== a && o.sp === a.sp && !o.dead && !o.gone && !o.asleep && o.has && (a.age < a.S.mat ? o.age > a.age : o.age >= o.S.mat)) nw.set(o.id, (W.get(o.id) || 0) + 1);
  a.withN = nw;
  if (a.asleep || act < 8 || (isNightAt(a.x) && !(a.hand === 4 || fireNear(a.x, a.y) > 0.05))) return { tch: null, n: 0 };
  const can = [];
  let tw = 0;
  for (const o of l) if (nw.has(o.id) && nw.get(o.id) >= SOC.watchSteps) {
      TOGETHER++; // the record (measuring only): a step together, long enough, still, awake, by day
      break;
    }
  for (const o of l) {
    if (!nw.has(o.id) || nw.get(o.id) < SOC.watchSteps || o.visT !== tick || !VIS_ACT.has(o.visAct)) continue;
    const w = o === a.mom ? SOC.peerMom : 1;
    can.push([o, w]);
    tw += w;
    seen[o.visAct]++;
  }
  if (!can.length) return { tch: null, n: 0 };
  let q = rnd2() * tw,
    tch = can[can.length - 1][0];
  for (const [o, w] of can)
    if ((q -= w) <= 0) {
      tch = o;
      break;
    }
  const ageY = a.age / TY,
    p = (ageY >= 3 && ageY <= 6 ? SOC.peerHi : SOC.peerLo) * (tch.visAct === A_STRIKE ? SOC.peerTool : 1);
  if (rnd2() < Math.min(1, p)) {
    WATCHB++; // the record (measuring only): a watching bout
    return { tch, n: can.length };
  }
  return { tch: null, n: can.length };
}
// --honest-success: a running count of the results this watcher has seen from each elder, and a Laplace estimate of its success
function noteSeen(a, o, ok) {
  const m = a.seenRes || (a.seenRes = new Map()),
    r = m.get(o.id) || [0, 0];
  r[0] += ok ? 1 : 0;
  r[1]++;
  m.set(o.id, r);
}
function seenOkay(a, o) {
  const r = a.seenRes && a.seenRes.get(o.id);
  return r ? (r[0] + 1) / (r[1] + 2) : 0.5;
}
// --cross-alarm (entry 357, 24 Dec 2026): a hominin may learn about DANGER from seeing another species hurt or killed, not only its own kind.
// WHY: every social-learning path in this file tested for hominins only (this guard, and the `o.sp !== 0` skip in watchOthers below), so a
// hominin could learn nothing from any other creature however close or however often seen - in a valley full of animals that are killed by the
// same predators. The evidence is direct and unusually clean: wild sooty mangabeys at Tai spend about 60% of their time in mixed-species
// associations, and a 2023 study of wild juveniles and adults found alarm-call comprehension is socially learned in the juvenile stage with
// "NO DIFFERENCE between learning their own species' and other species' alarm calls" (Behav Ecol Sociobiol 77:56). Bonnet macaques flee at
// playback of langur alarm calls ONLY where that langur is common, so the recognition is learned. Birds respond strongly to the alarm calls of
// species they co-occur with and weakly to those they do not. CLAUDE.md already holds the matching principle: "Fear is the teacher", and
// monkeys learn to fear snakes from one sight of another's fear (Mineka).
// SCOPE, deliberately narrow: DANGER ONLY. No evidence was found that primates copy another species' FORAGING or follow them to food, so
// nothing about food crosses the species line - only the kinds of hurt a predator causes. The watcher is still a hominin (watchOthers keeps
// its own `o.sp !== 0` skip), every honest-watching constraint still applies, and a non-hominin's ACTION is never imitated because the action
// spaces are not the same animal's.
const CROSS_DANGER = { killed: 1, bitten: 1, prey: 1, snake: 1, drowned: 1 }; // what one species can teach another about: predators, snakes, water
// --sight-frightens (entry 475): before, an ape's fear grew only from being hurt or let down (the learning step), so one with a leopard 250 m off in plain view was
// no more afraid than one that saw nothing (0.15 against 0.16), and hardly moved away. Now the sight itself frightens it, as strongly as its eyes give the threat
// (channel 5, which --fear-fades has already quieted for harmless kinds it knows). It then fades as fear always does; what it does about it is its own choice.
function sightFright(a) {
  if (!SOC.sightFrightens || a.sp !== 0 || a.asleep) return;
  used('sightFrightens:weighed');
  let p = 0;
  for (let s = 0; s < 8; s++) p = Math.max(p, a.xi[s * NCH + 5]);
  if (p <= 0.1) return; // below this it has not made a hunter out (hunterSeen)
  let f = Math.min(1, LV(LAWS.fright.sight) * p);
  // --looks-to-mother (entry 476; the owner, 30 Dec 2026: "are they curious or scared first? i have heard fear is taught"): a young one beside its awake mother
  // is as frightened by what it sees as she is: calm beside a calm mother, scared when she is. Young chimpanzees with their caretaker by them were wary at most,
  // not distressed, before new things and strangers; that company 'supports exploration' (1986 and 1990 studies, abstracts). Alone, the inborn alarm is all it has.
  if (SOC.looksToMother && a.age < a.S.mat) {
    used('looksToMother:weighed');
    const m = a.mom;
    if (m && !m.dead && !m.gone && !m.asleep && Math.abs(dxw(m.x - a.x)) <= 1 && Math.abs(m.y - a.y) <= 1 && hunterSeen(m.xi)) { f = m.fear || 0; used('looksToMother'); } // only if she sees the hunter too: one who has not noticed it is not calm about it (fix, 1 Jan 2027)
  }
  if (f > (a.fear || 0)) { a.fear = f; used('sightFrightens'); }
}
// --clean-miss (entry 474): before, every failed attack on a hominin bit it for a quarter of its health, so four 'failures' killed. At Tai most leopard meetings
// left the chimpanzee unhurt (LAWS.strike.contactShare, Boesch 1991). Weighed for each failed attack by a hunter on a hominin.
function cleanMiss(a, t) {
  if (!SOC.cleanMiss || a.sp !== 2 || t.sp !== 0) return false;
  used('cleanMiss:weighed');
  if (rnd() < LV(LAWS.strike.contactShare)) return false;
  used('cleanMiss');
  return true;
}
function ouch(a, amt, kind, died = false) {
  if (a.sp !== 0) {
    if (!SOC.crossAlarm || !CROSS_DANGER[kind]) return;
    used('crossAlarm');
  }
  a.hurtT = tick; // (honest watching) a hurt others can see
  a.hurtK = kind; // what last hurt it, for measuring only (tools/analysis/valley-run.js); nothing reads it
  OUCH.push({ a, x: a.x, y: a.y, amt, kind, act: died ? -1 : a.act });
}
function watchOthers() {
  if (!SOC.vic) return void (OUCH.length = 0);
  for (const e of OUCH) {
    const v = e.a;
    for (const o of ag) {
      if (o === v || o.sp !== 0 || o.dead || o.gone || o.asleep || !o.has) continue;
      const r = SOC.honestHurt ? 0 : Math.min(5, Math.round(o.g.v)); // --honest-hurt: only someone in the same square, by day or firelight, sees it
      if (Math.abs(dxw(o.x - e.x)) > r || Math.abs(o.y - e.y) > r) continue;
      if (SOC.honestHurt && isNightAt(o.x) && !(o.hand === 4 || fireNear(o.x, o.y) > 0.05)) continue;
      const fam = v === o.mom || v === o.kid || v === o.mate || (v.mom && v.mom === o.mom) || v.mom === o,
        young = o.age < o.S.mat,
        share = Math.min(0.8, 0.3 * (fam ? 1 : 0.5) * (young ? 1.5 : 1) * (PREPARED[e.kind] ?? 0.3) * feelsOthers(o)),
        hurt = share * e.amt;
      if (hurt < 0.01) continue;
      o.bonus[0] -= hurt; // felt as its own pain, in its learning signal
      o.fear = clamp(o.fear + 0.6 * hurt, 0, 1);
      // and it turns away from what it saw lead there
      // (old rule) it turns away from the victim's exact choice; --honest-hurt: the felt pain alone teaches it to avoid what it sees here, not a choice it cannot see
      if (e.act >= 0 && !SOC.honestHurt && v.sp === 0) imitate(o, e.act, -0.05 * hurt); // v.sp === 0: a hominin never copies another species' CHOICE, only learns the danger (--cross-alarm)
      o.vic = (o.vic || 0) + hurt;
      const vname = v.name || (v.S && v.S.n ? 'a ' + String(v.S.n).toLowerCase() : 'someone'); // --cross-alarm: an animal has no name, so say what it was
      if (hurt > 0.12) o.ev[0] = 'it saw ' + vname + ' ' + OUCHW[e.kind] + ' on day ' + dayN();
      if (hurt > 0.12) did(o, 'vicar');
      if (!firsts.vicar && hurt > 0.12) {
        firsts.vicar = 1;
        log(o.name + ' saw ' + vname + ' ' + OUCHW[e.kind] + ', and was afraid.');
      }
    }
  }
  OUCH.length = 0;
}

// ---------- losing someone ----------

// ---------- place memory as traces (entry 168; --traces) ----------
// Wild chimpanzees keep a long-term what-where memory of valuable fruit trees (months to years) and travel farther to places that fed them
// well (Janmaat et al. 2013; Ban, Boesch & Janmaat 2014). Here a person keeps a few traces of places where eating gave energy: a good meal
// strengthens a trace in proportion to the energy gained, time weakens it, a visit that finds no real food weakens it sharply, a full store
// pushes out the weakest. Nothing says which places to keep: that comes from what the person lived through. When hungry, a trace comes to mind
// by chance (stronger and nearer ones more often) and becomes the remembered food place the brain already reads (a.mf, its memory region);
// if none comes to mind it searches as before. Rates and sizes are assumptions (docs/ASSUMPTIONS.md).
function realFoodAt(i) {
  return fruit[i] > 0.05 || ROOT[i] > 0.05 || (TERM && (SOC.mounds ? TERM[i] > 1 && winged(i) : TERM[i] > 0.05)) || (SOC.fallenFruit && FALLEN && FALLEN[i] > 0.05);
}
// --ape-memory (entry 502): a place is held by two memories, as in the published models of animals that remember (LAWS.memory). The slow one (o.s) is how well it has
// fed there and fades over years; the quick one is the finding that there was nothing (o.wT, when), which wears off in days. An empty visit no longer rubs the place out.
const nothingThere = (o) => (o.wT === undefined ? 0 : Math.exp(-(tick - o.wT) / DAY / LV(LAWS.memory.againDays)));
const placesHeld = () => (SOC.apeMemory ? LV(LAWS.memory.places) : SOC.traceMax);
function traceGain(a, gain) {
  const T = a.tr || (a.tr = []);
  let t = T.find((o) => Math.hypot(dxw(o.x - a.x), o.y - a.y) <= 1.5);
  const add = Math.min(1, SOC.traceK * gain);
  if (t) {
    t.s = Math.min(1, t.s + add);
    t.x = a.x;
    t.y = a.y;
    if (t.wT !== undefined) t.wT = undefined; // it fed here after all
  } else {
    T.push((t = { x: a.x, y: a.y, s: add }));
    if (T.length > placesHeld()) T.splice(T.indexOf(T.reduce((m, o) => (o.s < m.s ? o : m))), 1);
  }
}
// --danger-places (entry 446): a place where it was frightened is remembered too, in the same kind of trace and fading at the same rate as a
// place that fed it (SOC.traceTau): one law of place memory. Monkeys avoid where they have met danger even when food is there (samango
// monkeys and eagles: Willems & Hill 2009; Coleman & Hill 2014); desert baboons fed in poorer, safer places (Cowlishaw 1997); baboons leave a
// sleeping site after an attack (Bidner et al. 2018). What makes a trace is only what its own senses gave it, with fear felt: a hunter in
// sight, a bite or blow from one, or another's scream heard. Its strength is the fear felt there at its worst. What it then does near that
// place is its own choice; the shying away is the same inborn escape as from a hunter in sight, weighed by its fear (below).
function dangerCue(a) {
  return hunterSeen(a.xi) || (tick - (a.hurtT ?? -9) <= 1 && (a.hurtK === 'bitten' || a.hurtK === 'hunter')) || a.heardK === 1 || a.heardAlarm === tick;
}
function dangerNote(a) {
  if (!SOC.dangerPlaces || a.sp !== 0 || a.asleep && !(tick - (a.hurtT ?? -9) <= 1)) return;
  used('dangerPlaces:weighed');
  if (a.fear < 0.25 || !dangerCue(a)) return;
  const T = a.td || (a.td = []);
  let t = T.find((o) => Math.hypot(dxw(o.x - a.x), o.y - a.y) <= 1.5);
  if (t) t.s = Math.max(t.s, a.fear);
  else {
    T.push({ x: a.x, y: a.y, s: a.fear });
    if (T.length > SOC.traceMax) T.splice(T.indexOf(T.reduce((m, o) => (o.s < m.s ? o : m))), 1);
  }
  used('dangerPlaces');
}
// the remembered fear at a square: the strongest trace within 1.5 squares (the reach of a food trace), and the pull away from those within 4
function dangerAt(a, X, Y) {
  let v = 0;
  if (a.td) for (const o of a.td) if (Math.hypot(dxw(o.x - X), o.y - Y) <= 1.5) v = Math.max(v, o.s);
  return v;
}
function dangerFade(a) {
  if (!a.td || !a.td.length || (tick + a.id) % DAY !== 0) return;
  const f = Math.exp(-1 / SOC.traceTau);
  for (const o of a.td) o.s *= f;
  a.td = a.td.filter((o) => o.s > 0.03);
}
function traceStep(a) {
  const T = a.tr;
  if (!T || !T.length) {
    if (a.mf) a.mf = null;
    return;
  }
  if ((tick + a.id) % DAY === 0) {
    const f = Math.exp(-1 / (SOC.apeMemory ? (used('apeMemory:weighed'), LV(LAWS.memory.keepDays)) : SOC.traceTau));
    for (const o of T) o.s *= f;
  }
  if ((tick + a.id) % 24 === 0) {
    for (const o of T) {
      if (Math.hypot(dxw(o.x - a.x), o.y - a.y) <= 1.5 && !a.asleep && !realFoodAt(idx(Math.round(o.x), Math.round(o.y)))) SOC.apeMemory ? ((o.wT = tick), used('apeMemory')) : (o.s *= 0.3);
    }
    a.tr = T.filter((o) => o.s > 0.03);
    // coming to mind: only when hungry; chance, favouring strong and near traces
    if (a.e < 70) {
      let best = null,
        bv = 0;
      for (const o of a.tr) {
        const v = (o.s * (SOC.apeMemory ? 1 - nothingThere(o) : 1) * (0.5 + rnd())) / (1 + Math.hypot(dxw(o.x - a.x), o.y - a.y) / 20);
        if (v > bv) ((bv = v), (best = o));
      }
      a.mf = best && bv > 0.05 ? { x: best.x, y: best.y } : null;
      a.mfT = tick;
    } else a.mf = null;
  } else if (a.mf) a.mfT = tick;
}

// The bond is inborn, as in all mammals: being apart from your partner, your mother (while young) or
// your young child hurts, the way separation distress does in infants and their mothers. What is NOT
// given is any knowledge of death. Nobody is told when someone dies. A creature only has its senses:
//   · missing them: when it has not seen them for a while the ache grows over days, then slowly fades
//     as it gets used to their absence. It feels the same whether they are alive and far off or dead;
//     it cannot tell the difference.
//   · finding them: coming across the body of one it was bonded to is a sharp distress (elephants and
//     chimpanzee mothers stay with, or carry, their dead).
// Whether it ever links bodies with the one who is missing is left to its brain.
// --stay-close (entry 525). How strongly it feels that it has lost this one: 0 while it notices it (by eye, by voice, or beside it), growing to 1 in the hour after (LAWS.company.outHours), and
// fading between the fifth and the twentieth day, as the ache of missing does (feelLoss)
function lostFor(a, o) {
  if (noticed(a, o) || carried(a) || carried(o)) return 0;
  const p = a.knw && a.knw.get(o.id), h = p ? ((tick - p.t) * 24) / DAY : 24;
  return Math.min(1, h / LV(LAWS.company.outHours)) * clamp(1 - (h / 24 - 5) / 15, 0, 1);
}
// Hunger and thirst come first (CLAUDE.md; mice: Burnett et al. 2016): what they leave over for the wish to be near another, all of it while the body is well, nothing when it is parched or starving, on the curve by which
// the two draw it to water and food. Without it the thirst of a child of six made it afraid, the fear made it cling the harder, and it died 700 m from water it knew (entry 525).
const spare = (hu, th) => 1 - clamp((Math.max(hu, th) - 0.3) / 0.7, 0, 1);
// What draws it to a place is to be nearer: each step is worth as much as it brings it nearer, and costs as much as it takes it farther off. Far away that is the old pull by direction. From the next
// square, only the step that gets there counts (the old pull gave the steps to either side seven tenths of it, so one that saw its mother went past her nearly every second time); and beside
// her every step away costs the whole pull.
function pullNear(RF, dx, dy, w) {
  const d = Math.hypot(dx, dy);
  for (let s = 0; s < 8; s++) RF[s] += (w * (d - Math.hypot(dx - MV[s][0], dy - MV[s][1]))) / Math.hypot(MV[s][0], MV[s][1]);
}
// A young one walks at its mother's heels. The world gives each creature its turn one after another, a quarter of an hour at a time; a founder's child could have its turn before its mother's, and
// was then always a step behind her. So the young have their turn after their mothers, as those born here have in any case (they are added after her). Every kind alike.
function atHerHeels() {
  const at = new Map(), kids = new Map(), early = (a) => a.mom && at.get(a.mom) > at.get(a);
  ag.forEach((a, i) => at.set(a, i));
  for (const a of ag) if (early(a)) { if (!kids.has(a.mom)) kids.set(a.mom, []); kids.get(a.mom).push(a); }
  if (!kids.size) return;
  const out = [], put = (a) => { out.push(a); for (const k of kids.get(a) || []) put(k); };
  for (const a of ag) if (!early(a)) put(a);
  ag = out;
  used('stayClose:atHerHeels');
}
function bondsOf(a, young) {
  const b = [];
  if (a.mate) b.push(a.mate);
  if (a.mom && young) b.push(a.mom);
  if (a.kid && a.kid.mom === a && a.kid.age < a.kid.S.mat) b.push(a.kid);
  if (a.kid && a.kid.mom !== a && a.kid.mom === a.mate && a.kid.age < a.kid.S.mat) b.push(a.kid);
  return b;
}
// is it beside the body of this one (the same reach as finding it, in feelLoss)
const atBodyOf = (a, who) => BODIES.some((b) => b.who === who && Math.abs(dxw(b.x - a.x)) <= 1 && Math.abs(b.y - a.y) <= 1);
function feelLoss(a, young) {
  const bonds = bondsOf(a, young);
  if (!bonds.length) {
    a.miss = (a.miss || 0) * 0.99;
    return;
  }
  const r = Math.max(2, Math.round(a.g.v));
  let seen = false;
  for (const o of bonds)
    if (!o.gone && !o.dead && (SOC.clearLine ? noticed(a, o) : Math.abs(dxw(o.x - a.x)) <= r && Math.abs(o.y - a.y) <= r)) seen = true;
  if (seen || a.bseen === undefined) a.bseen = tick;
  const u = (tick - a.bseen) / DAY;
  a.miss = 0.6 * clamp((u - 0.5) / 4, 0, 1) * clamp(1 - (u - 5) / 15, 0, 1);
  // coming across the body of one it was bonded to
  for (const b of BODIES) {
    if (!b.who || Math.abs(dxw(b.x - a.x)) > 1 || Math.abs(b.y - a.y) > 1 || !bonds.includes(b.who)) continue;
    if (!b.found) b.found = new Set();
    if (b.found.has(a.id)) continue;
    b.found.add(a.id);
    a.grief = 1;
    a.lost = b.who;
    a.ev[7] = 'it found the body of ' + (b.who.name || 'one it was close to') + ' on day ' + dayN();
    if (a.sp === 0) log(a.name + ' found the body of ' + b.name + ', and was distressed.');
  }
}

// ---------- pair bonds ----------
// People (and wolves) are born able to form pair bonds, not with a rule to be faithful. A bond with a
// particular one grows the more time they spend close together, and with each mating (as oxytocin and
// vasopressin bond partners in pair-bonding mammals), and fades over weeks apart. The partner is the
// one it is most strongly bonded to: it is drawn to stay near them (a small comfort), prefers them
// when mating, and misses them when apart. Nothing stops it mating with others or bonding anew; how
// they pair up — one partner for life, one after another, or more — is left to how they live. In
// real people the pair bond is universal, but most societies have allowed more than one wife and
// serial partners are common (Schacht & Kramer 2019).
function bondOf(a, o) {
  const b = a.bonds && a.bonds.find((e) => e.o === o);
  return b ? b.s : 0;
}
function addBond(a, o, k) {
  if (!a.bonds) a.bonds = [];
  let b = a.bonds.find((e) => e.o === o);
  if (!b) {
    if (a.bonds.length >= 4) a.bonds.splice(a.bonds.indexOf(a.bonds.reduce((m, e) => (e.s < m.s ? e : m))), 1);
    a.bonds.push((b = { o, s: 0 }));
  }
  b.s = Math.min(1, b.s + k * (1 - b.s));
}
function pairBond(a) {
  const near = [];
  for (let yy = -1; yy <= 1; yy++)
    for (let xx = -1; xx <= 1; xx++) {
      const l = G[idx(a.x + xx, clamp(a.y + yy, 0, H - 1))];
      if (l) for (const q of l) if (q !== a && q.k === a.k && q.sex !== a.sex && !q.dead && q.age >= q.S.smat) near.push(q);
    }
  for (const q of near) addBond(a, q, 0.0015);
  let best = null;
  if (a.bonds) {
    for (const e of a.bonds) {
      if (!near.includes(e.o)) e.s *= 0.9995; // about two weeks to halve, apart
      if (e.s >= 0.25 && (!best || e.s > best.s)) best = e;
    }
    a.bonds = a.bonds.filter((e) => e.s > 0.02);
  }
  a.mate = best ? best.o : null;
  if (best && near.includes(best.o)) a.bonus[7] += 0.01 * best.s;
}
// For checking against real life: of every two young with the same mother, how often they also share
// a father (humans about 66%, chimpanzees 4%, gibbons 64%: Dyble 2026).
let SIBS = [];
function countSibs(sp, fem, mal) {
  const s = SIBS[sp] || (SIBS[sp] = { pairs: 0, full: 0 });
  if (!fem.dads) fem.dads = new Map();
  let n = 0;
  for (const v of fem.dads.values()) n += v;
  s.pairs += n;
  s.full += fem.dads.get(mal.id) || 0;
  fem.dads.set(mal.id, (fem.dads.get(mal.id) || 0) + 1);
}

// ---------- pregnancy and birth ----------
// Young are not made in a moment. After conceiving, a mother carries them for as long as the real
// animal does (S.gest: about nine months for people, two for wolves, a month for rabbits; a year here
// is three days, so a person's pregnancy lasts a little over two days). Carrying them costs her energy
// day by day. If she starves, she can lose the pregnancy. Then she gives birth where she is — it hurts —
// and for people, as in every society before modern medicine, about one birth in a hundred costs the
// mother her life. Nursing follows: she is not ready to conceive again for a while (S.cd after birth).
function expecting(k) {
  let n = 0;
  for (const a of ag) if (a.preg && a.k === k && !a.dead) n += a.preg.young.length;
  return n;
}
function pregnancy(a, kids) {
  const P = a.preg,
    S = a.S;
  if (SOC.pregReal && a.sp === 0) { const pc = (SOC.pregReal * S.dE * BURN(a)) / DAY; { const e0_ = a.e; a.e -= pc; el(a, a.e - e0_, 2898); } if (globalThis.__LED) { const O = a._ot || (a._ot = {}); O['preg'] = (O['preg'] || 0) + pc; } } // --preg-real F (entry 237): gestation raises the daily need by F (primates about 0.25: Key & Ross 1999)
  else { const e0_ = a.e; a.e -= (0.4 * P.cost) / Math.max(1, S.gest); el(a, a.e - e0_, 2899); } // growing them: the smaller part of the cost
  if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['preg'] = (O['preg'] || 0) + (0.4 * P.cost) / Math.max(1, S.gest); } // diagnostics only (entry 226b)
  // --viable-birth (entry 464): a starving mother whose young is far enough on to live goes into labour; before that, it is lost. The old rule made a
  // grown baby vanish hours before its day (Miri, day 225 of 226).
  const early = SOC.viableBirth && a.sp === 0 && a.e < 3 && tick < P.due && P.due - tick <= (1 - LV(LAWS.birth.viableShare)) * S.gest;
  if (SOC.viableBirth && a.sp === 0) used('viableBirth:weighed');
  if (early) { used('viableBirth'); log(a.name + ' is starving and has gone into labour ' + Math.ceil((P.due - tick) / DAY) + ' days early.'); }
  if (a.e < 3 && !early) {
    a.preg = null;
    a.cd = Math.round(0.2 * TY);
    if (a.sp === 0) log(a.name + ' lost her pregnancy; she was starving.');
    return;
  }
  if (tick < P.due && !early) return;
  a.preg = null;
  for (const y of P.young) {
    const c = mk(a.sp, a.x, a.y, y.sex, y.g, P.gen, 0, a.k);
    c.bond = 0.6;
    if (y.chr) c.chr = y.chr; // --birth-biology: its sex chromosomes, one from each parent
    if (y.twin) c.twin = y.twin;
    c.metAny = true;
    { const e0_ = c.e; c.e = 60; el(c, c.e - e0_, 2913); }
    c.w = 100;
    c.mom = a;
    a.borne = (a.borne || 0) + 1; // how many young she has borne (--infant-pull: mothers lose the pull to others' infants)
    c.band = a.band; // for the record: the band it is born to
    c.dad = P.dad; // recorded for science (who the father is); nobody in the world is told
    a.kid = c;
    // fathers of pair-bonding kinds help raise the young (if he is still her partner); others leave
    if (S.pair && P.dad && !P.dad.gone && P.dad.mate === a) P.dad.kid = c;
    countSibs(a.sp, a, P.dad);
    // --learned-eyes (entry 312; the owner, 20 Dec 2026): real people do not see labels. The founders keep the labelled view, because they
    // stand for hominins raised by ape parents whose own childhood we do not simulate - knowledge they would really have had. Anyone BORN in
    // this world gets no labels: only light, colour and what is within reach by touch, taste and smell. Whatever they come to know about
    // water, food and danger they must learn for themselves or from those around them. So the labels are a scaffold that is taken away, and
    // whether knowledge survives the handover becomes something we can measure instead of assume.
    if (SOC.learnedEyes && c.sp === 0) c.raw = 1;
    kids.push(c);
    if (a.sp === 0) {
      maxGen = Math.max(maxGen, P.gen);
      log((c.name || 'A baby') + ' was born to ' + (a.name || 'a mother') + ' (generation ' + P.gen + ').');
    }
  }
  if (a.sp !== 3) {
    a.painA = Math.min(1, a.painA + (a.sp === 0 ? 0.6 : 0.3)); // labour hurts
    { const e0_ = a.e; a.e -= early ? Math.min(5, Math.max(0, a.e - 0.5)) : 5; el(a, a.e - e0_, 2930); } // starving, the labour takes what she has left (an assumption)
  } if (globalThis.__LED && a.sp === 0) { const O = a._ot || (a._ot = {}); O['birth'] = (O['birth'] || 0) + 5; } // diagnostics only (entry 244)
  a.cd = S.cd; // nursing: not ready to conceive again for a while
  a.milk = { cost: 0.6 * P.cost, left: S.cd }; // and feeding them milk: the larger part, paid while they live
  a.ev[7] = 'it gave birth on day ' + dayN();
  if (a.sp === 0 && rnd() < 0.01 * (SOC.thinBirth && SOC.fertCond ? 1 + SOC.thinBirth * (1 - clamp((a.cond ?? a.e) / SOC.fertCond, 0, 1)) : 1)) {
    a.dead = true;
    a.cause = 'giving birth';
  }
}

function packMother(f) {
  for (const o of ag)
    if (o !== f && o.k === f.k && o.sex && !o.dead && (o.preg || o.milk) && Math.abs(dxw(o.x - f.x)) <= 4 && Math.abs(o.y - f.y) <= 4)
      return true;
  return false;
}

// ---------- animals' calls ----------
// Inborn, like a baby's cry: a wolf howls when it has lost sight of its pack, most of all at dusk and
// at night, and others of its pack who hear it often join in (a chorus); lions roar at night and at
// dawn to claim their ground; deer and bison snort an alarm when they see a hunter and are afraid.
// Hearers are told nothing about what a call means; they hear only how loud it is and from where.
// --attack-scream (entry 410, the owner 27 Dec 2026: "on top of their lungs they must call if they are being attacked"). A creature seized or
// bitten gives its kind's loudest call in that same moment: a hominin its scream (SND.voice[1], 105 dB at 1 m), a plant-eater its alarm call.
// It is not a choice the brain weighs: mammal calls are innate patterns gated by the midbrain's periaqueductal grey (stimulating it gives
// species-typical calls at short latency; blocking it silences them: Juergens 1994, 2002), and primate call types are "only slightly
// modifiable fixed-action patterns". A kill takes minutes, not an instant (Kruuk 1972 found hyenas and lions by the noise of kills), so the
// victim is heard even when it dies. Before this, 15 of 16 kills in entry 406 were made in silence. Who hears it, and what they do, is theirs.
function seizedCall(t) {
  if (!SOC.attackScream || t.sp === 3 || t.sp === 2) return;
  used('attackScream');
  if (globalThis.__SCR) globalThis.__SCR[t.sp ? 1 : 0]++; // diagnostics only (entry 410): screams given
  if (t.sp === 0) {
    const v = SND.voice[1];
    CALLS.push({ x: t.x, y: t.y, k: 1, a: t, t: tick, L: v.L, f: v.f, w: null, word: SAYN[1], p: pitchOf(t), seized: 1 });
    t.said = 1;
    t.saidT = tick;
  } else {
    const dk = SOC.alarmCall ? 3 : 2, s = SND.animal[dk]; // --alarm-call (entry 421): distress has its own sound, not the alarm's
    CALLS.push({ x: t.x, y: t.y, an: dk, a: t, t: tick, L: s.L, f: s.f, seized: 1 });
    t.callT = tick;
    t.callK = 2;
  }
}
function animalCalls(a, x, seeOwn) {
  if (!SOC.calls) return;
  if (a.asleep || a.age < a.S.mat * 0.5) return;
  const dusk = isNightAt(a.x) || isNightAt(wx(a.x + 3)) || isNightAt(wx(a.x - 3)),
    heardHowl = x[ACALL] > 0.05;
  let k = -1;
  if (a.sp === 2 && a.S.pack) {
    if ((!seeOwn && rnd() < (dusk ? 0.12 : 0.02)) || (heardHowl && seeOwn && rnd() < 0.3)) k = 0;
  } else if (a.sp === 2 && a.S.roar) {
    if (dusk && rnd() < 0.05) k = 1;
  } else if (a.sp === 1 && a.fear > 0.4) {
    let pred = 0;
    for (let s = 0; s < 8; s++) pred = Math.max(pred, x[s * NCH + 5]);
    if (pred > 0.2 && rnd() < 0.5) k = 2;
  }
  if (k < 0) return;
  const s = SND.animal[k];
  CALLS.push({ x: a.x, y: a.y, an: k, a, t: tick, L: s.L, f: s.f });
  a.callT = tick;
  a.callK = k;
}

// --strike-sound (entry 265): last step's stone strikes are heard now. A sudden sharp sound draws the eyes: the orienting response,
// inborn in mammals (Sokolov 1963) - the hearer turns its head toward it (so it may see who made it), and nothing more: whether to go
// closer, watch or copy is left to the brain. Only when the person is awake and not walking this step.
let STRIKESND = [], STRIKEHEARD = [];
function passStrikes() {
  STRIKEHEARD = STRIKESND;
  STRIKESND = [];
}
function hearStrike(a) {
  if (SOC.ears && SOC.earsAll && a.sp !== 3 && STRIKEHEARD.length) return hearAll(a); // --ears-all (entry 272): every animal with ears, not only hominins
  if (!(SOC.strikeSound || SOC.noises) || a.sp !== 0 || !STRIKEHEARD.length) return;
  if (SOC.ears) return hearAll(a);
  // --noises (entry 266): the startle reflex - a sudden sound above about 85 dB at the ear (humans: startle needs about 80-90 dB; Davis 1984)
  // makes the body jump: fear rises and a sleeper wakes. Thunder within about 1 km (over 100 dB there) and a kill close by do this.
  if (SOC.noises)
    for (const c of STRIKEHEARD) {
      if (c.a === a) continue;
      const dx = dxw(c.x - a.x), dy = c.y - a.y, dKm = Math.hypot(dx, dy) * sqKm();
      const loud = c.k === 'thunder' ? dKm <= 1 : received(c, a.x, a.y) > 85;
      if (loud) {
        a.fear = Math.min(1, (a.fear || 0) + 0.3);
        if (a.asleep) a.asleep = false;
        if (globalThis.__SS) { const Q = globalThis.__SS; Q.startle = (Q.startle || 0) + 1; }
        break;
      }
    }
  if (a.asleep) return;
  const floor = ambient(idx(a.x, a.y)) - (HEARBETTER[a.sp] || 0);
  let best = 0, bs = null;
  for (const c of STRIKEHEARD) {
    if (c.a === a) continue;
    const dx = dxw(c.x - a.x), dy = c.y - a.y;
    if (c.k !== 'thunder' && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) continue;
    if (c.k === 'thunder' && Math.hypot(dx, dy) * sqKm() > 30) continue;
    const L = received(c, a.x, a.y) - floor;
    if (L > best) { best = L; bs = c; }
  }
  if (!bs) return;
  const dx = dxw(bs.x - a.x), dy = bs.y - a.y;
  if (dx || dy) a.hd = (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8;
  if (globalThis.__SS) { const Q = globalThis.__SS; Q.heard = (Q.heard || 0) + 1; Q['heard_' + bs.k] = (Q['heard_' + bs.k] || 0) + 1; }
}

// --ears (entry 270): every sound that reaches the ear above the hearer's own threshold at its pitch and above the background is heard
// (not only the loudest one); there is no fixed distance cut, the sound physics decides. A sound above about 85 dB at the ear startles
// (Davis 1984), thunder included. Thunder does not carry by spreading alone: past about 16 km by day, about 25 km on a still night, the
// air bends it up and away (an acoustic shadow; NOAA: usually heard to about 16 km; Met Office: rarely beyond 20 km). The head turns
// toward the sound that stands out most above its floor.
// Thunder is bent up and away past a distance; anything else reaches as far as the sound physics takes it.
const inShadow = (c, a, dKm) => c.k === 'thunder' && dKm > (isNightAt(a.x) ? (LW('sound') ? LV(LAWS.rate.thunderNightKm) : 25) : LW('sound') ? LV(LAWS.rate.thunderDayKm) : 16);
// --sound-wakes (entry 522): the loudest sound of the last step that wakes this sleeper, or null. One law for every sound and every sleeping animal: how far it stands out above
// the faintest sound that ear could pick out awake there (its own threshold at that pitch, or wind and rain), against how deeply it sleeps and whether it is grown.
// A young one in arms and the one that carries it are an arm's length apart, not the width of a square.
function wokenBy(a) {
  const Z = LAWS.sleepStage, need = LV(a.age < a.S.mat ? Z.wakeYoungDb : sleepStageOf(a) === 'deep' ? Z.wakeDeepDb : Z.wakeLightDb), j = idx(a.x, a.y), K = sqKm();
  let best = null, most = 0;
  for (const list of [HEARD, STRIKEHEARD])
    for (const c of list) {
      if (c.a === a) continue;
      const held = c.a && ((c.a.mom === a && carried(c.a)) || (a.mom === c.a && carried(a))), dKm = Math.max(K / 6, Math.hypot(dxw(c.x - a.x), c.y - a.y) * K),
        fl = SOC.ears ? hearFloor(a.sp, j, c.f) : ambient(j) - (HEARBETTER[a.sp] || 0);
      if (!held && c.L - 20 * Math.log10(dKm * 1000) - fl < need) continue; // distance alone has made it too faint
      if (inShadow(c, a, dKm)) continue;
      const over = (held ? c.L : received(c, a.x, a.y)) - fl;
      if (over >= need && over > most) { most = over; best = c; }
    }
  return best;
}
function hearAll(a) {
  const j = idx(a.x, a.y), K = sqKm();
  let best = 0, bs = null, startled = false;
  for (const c of STRIKEHEARD) {
    if (c.a === a) continue;
    const dx = dxw(c.x - a.x), dy = c.y - a.y, dKm = Math.hypot(dx, dy) * K;
    if (c.k === 'thunder' ? inShadow(c, a, dKm) : c.L - 20 * Math.log10(Math.max(1, dKm * 1000)) < -10) continue; // shadow; or too faint even for the best ear
    const L = received(c, a.x, a.y), over = L - hearFloor(a.sp, j, c.f);
    if (over <= 0) continue;
    if (globalThis.__SS) { const Q = globalThis.__SS, p = a.sp ? 'sp' + a.sp + '_' : ''; Q[p + 'heard'] = (Q[p + 'heard'] || 0) + 1; Q[p + 'heard_' + c.k] = (Q[p + 'heard_' + c.k] || 0) + 1; }
    if (!startled && L > (LW('sound') ? LV(LAWS.rate.startleDb) : 85)) {
      startled = true;
      a.fear = Math.min(1, (a.fear || 0) + 0.3);
      if (a.asleep) a.asleep = false;
      if (globalThis.__SS) { const Q = globalThis.__SS, p = a.sp ? 'sp' + a.sp + '_' : ''; Q[p + 'startle'] = (Q[p + 'startle'] || 0) + 1; Q[p + 'startle_' + c.k] = (Q[p + 'startle_' + c.k] || 0) + 1; }
    }
    if (over > best) { best = over; bs = c; }
  }
  if (bs) a.lastSnd = { k: bs.k, t: tick, km: +(Math.hypot(dxw(bs.x - a.x), bs.y - a.y) * K).toFixed(1), st: startled }; // for the page
  if (!bs || a.asleep) return;
  const dx = dxw(bs.x - a.x), dy = bs.y - a.y;
  if (dx || dy) a.hd = (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8;
}

// --feces T (entry 266, off = 0): stool. What is eaten leaves an undigested remainder - fibre, and the gut bacteria grown on it - as stool
// of 30% dry matter (wild chimpanzee scats 26-35% dry, Kanyawara: Phillips et al. 2017 / PMC5493990). Dry stool per kcal eaten, from each
// food's water, energy and fibre (assumptions from food composition; about half of the fibre is fermented): wild fruit 0.16 g, leaves 0.35,
// roots and corms 0.08, termites 0.05 (chitin), nuts 0.02, meat 0.01, marrow 0. It reaches the rectum over about T hours (whole-gut transit
// in chimpanzees and people about 1.5-2 days: Milton & Demment 1988). Wild chimpanzees defecate about 6.7 times a day (Wrangham et al. 1994);
// a bolus is the day's stool over that, about 120 g for a 40 kg body on a fruit diet (an assumption from the numbers above).
// The urge starts at about 0.6 of a bolus. Passing needs the body still (not walking): when it is, the stool is passed; asleep, it is passed
// from the nest once the rectum is full (chimpanzees defecate at night too: Nakamura et al. 2017). Held past full, it hurts more and more;
// at 1.6 bolus it cannot be held. Stool is 70% water: that water is lost. It lies on the ground and smells; dung beetles and drying remove
// it, half in about 2 days (an assumption). Eating on fouled ground can bring a gut upset - diarrhoea, losing extra water (faecal-oral; chance and size are assumptions).
const STOOLDRY = { fruit: 0.16, leaf: 0.35, root: 0.08, insect: 0.05, nut: 0.02, meat: 0.01, marrow: 0 };
let DUNG = null;
const stoolBolus = (a) => 120 * (bodyKg(a) || 40) / 40;
function bowel(a) {
  if (a.diar > 0) { a.diar--; const w0 = a.w, kg = bodyKg(a) || 40; a.w -= upsetL(kg) / (0.0009 * kg) / DAY; wl(a, a.w - w0, 'diarrhoea'); }
  if (a.col > 0) {
    const f = a.col / (SOC.feces * 4);
    a.col -= f;
    a.rect = (a.rect || 0) + f;
  }
  const u = (a.rect || 0) / stoolBolus(a);
  if (u <= 0.6) return;
  const still = a.act === undefined || a.act >= 8;
  if ((still && !a.asleep) || (a.asleep && u >= 1) || u >= 1.6) {
    const g = a.rect,
      L = (g * 0.7) / 1000; // litres of water in it
    { const w0 = a.w; a.w -= L / (0.0009 * (bodyKg(a) || 40)); wl(a, a.w - w0, 'stool'); } // 100 water units = 15% of body water (60% of the body)
    if (!DUNG || DUNG.length !== W * H) DUNG = new Float32Array(W * H);
    if (LW('coat')) { // --laws: the grams that soil the coat come out of the stool itself (before, they were added from nothing)
      const onCoat = Math.min(g, a.diar > 0 ? 9 : 1); // 0.03 and 0.3 of a 30 g heavy soiling, as --soiling
      DUNG[idx(a.x, a.y)] += g - onCoat;
      coatAdd(a, 'dung', onCoat);
      ml('dung', -onCoat, 'stoolToCoat');
    } else DUNG[idx(a.x, a.y)] += g;
    if (!LW('coat') && SOC.soiling) a.dirt = Math.min(1, (a.dirt || 0) + (a.diar > 0 ? 0.3 : 0.03)); // --soiling: a little stays on the body; much with diarrhoea (assumptions)
    a.rect = 0;
    if (globalThis.__FC) { const Q = globalThis.__FC; Q.passed = (Q.passed || 0) + 1; Q.g = (Q.g || 0) + g; Q.L = (Q.L || 0) + L; if (u >= 1.6) Q.forced = (Q.forced || 0) + 1; }
    return;
  }
  if (u > 1) a.painA = Math.min(1, a.painA + 0.01 * (u - 1)); // held past full: it hurts
}
// --urine (entry 275, off): the bladder. The body's least possible urine, about 0.5 L a day at 70 kg (the volume needed to carry away the
// day's wastes at the kidney's strongest: Brandis, Fluid Physiology; US National Academies DRI), is already inside the daily water drain;
// here it fills the bladder, plus any water drunk beyond what the body holds (kidneys pass extra water). An adult human bladder holds about
// 400-500 mL, the first wish to go comes at about 40% of that and a strong one near full (urodynamic norms); scaled by body weight here.
// From 0.6 full it pulls to stay put; passed when still and awake, from the nest once full, and cannot be held past 1.3. Passing takes
// well under a minute (no whole step is charged); the wet patch smells for about a day (an assumption).
let URINE = null;
const bladderCap = (a) => (450 * (bodyKg(a) || 40)) / 70;
function bladder(a) {
  a.bl = (a.bl || 0) + (LW('body') && a._urineStep !== undefined ? a._urineStep : (500 * (bodyKg(a) || 40)) / 70 / DAY); // --laws: the budget's urine
  const u = a.bl / bladderCap(a);
  if (u <= 0.6) return;
  const still = a.act === undefined || a.act >= 8;
  if ((still && !a.asleep) || u >= 1) { // once full it is passed anyway: a pause of seconds fits inside a 15-minute step (entry 275 check: 46% forced)
    if (!URINE || URINE.length !== W * H) URINE = new Float32Array(W * H);
    if (LW('coat')) spillAdd(idx(a.x, a.y), 'urine', a.bl); // --laws (entry 284): urine on the ground soaks in and dries by its properties (spills.js)
    else URINE[idx(a.x, a.y)] += a.bl;
    if (globalThis.__UR) { const Q = globalThis.__UR; Q.passed = (Q.passed || 0) + 1; Q.mL = (Q.mL || 0) + a.bl; if (u >= 1) Q.full = (Q.full || 0) + 1; }
    if (LW('coat')) coatAdd(a, 'urine', 3); // --laws: a few mL splash the legs (an assumption); it dries like water, being mostly water
    a.bl = 0;
    a.peeT = tick;
    return;
  }
  if (u > 1) a.painA = Math.min(1, a.painA + 0.005 * (u - 1)); // held past full: discomfort
}
// --parasites (entry 277, off): lice and ticks, itch, and grooming. Lice breed fast on the body, so monkeys must groom daily (Zamma 2013;
// 98.9% of what Japanese macaques pick off and eat while grooming are lice eggs: Tanaka & Takefushi 1993); they pass by contact. Ticks
// climb on from tall grass and drop off after feeding, about a week (an assumption from tick life cycles). Baboons groomed more carry fewer
// ticks and have more red blood cells (Akinyi et al. 2013, Amboseli). Itch is felt as a mild discomfort. Grooming: an awake person staying
// put beside another picks parasites off the one beside it with the heaviest load (two hands, which clean far better: Zamma 2011);
// alone, it scratches and picks at itself, much less well. Being groomed eases loneliness for both (social comfort). Rates are assumptions.
// one 15-minute step of a grooming another: two hands pick out lice, ticks and dried dirt; both feel less alone
function groomOn(a, t) {
  parasInit(t); // the one groomed may not have had its own turn yet (entry 277 fault: its load was undefined, so NaN spread)
  t.lice *= 1 - 0.08; t.tick *= 1 - 0.08; // picked off by another's two hands
  if (LW('coat')) coatGroom(t); // --laws: the coat under the laws (coat.js)
  else if (t.dirt > 0) t.dirt *= 1 - 0.05; // and dried dirt picked out of the hair
  t.lo = Math.max(0, (t.lo || 0) - 0.01); a.lo = Math.max(0, (a.lo || 0) - 0.005);
  a.grT = tick; t.grdT = tick;
  if (globalThis.__PA) globalThis.__PA.groom = (globalThis.__PA.groom || 0) + 1;
}
function parasInit(o) {
  if (o.lice === undefined) { o.lice = 0.1 + 0.2 * rnd(); o.tick = 0; o.itch = 0; }
}
function parasites(a) {
  parasInit(a);
  const i = idx(a.x, a.y), d = 1 / DAY;
  a.lice = clamp(a.lice + 0.15 * d * a.lice * (1 - a.lice), 0, 1); // breeds: doubles in about 5 days when few
  if (food[i] > 0.3 && !(a.act >= 8)) a.tick = clamp(a.tick + 0.3 * d * food[i], 0, 1); // picked up walking through tall grass
  a.tick = Math.max(0, a.tick - a.tick * d / 7); // fed ticks drop off
  const l = G[i];
  if (l) for (const o of l) if (o !== a && o.sp === 0 && !o.dead && o.lice > a.lice) a.lice = Math.min(1, a.lice + 0.02 * d * o.lice); // lice pass by contact
  a.itch = clamp(a.lice + a.tick, 0, 1);
  a.painA = Math.min(1, a.painA + 0.002 * a.itch); // the itch: a mild, steady discomfort
  { const e0_ = a.e; a.e -= 1 * a.tick * d; el(a, a.e - e0_, 3128); } // ticks feed on blood (about 1% of a day's energy at a heavy load: an assumption)
  if (a.act === A_STAY && !a.asleep) {
    let t = null;
    // --groom-act (entry 291): grooming is a deliberate act (reaching for someone: see A_TAKE), so merely staying beside someone does not
    // groom them; staying alone or beside others, it only scratches itself
    if (l && !SOC.groomAct) for (const o of l) if (o !== a && o.sp === 0 && !o.dead && (!t || (o.itch || 0) > (t.itch || 0))) t = o;
    if (t) groomOn(a, t);
    else {
      a.lice *= 1 - 0.02; a.tick *= 1 - 0.03; // scratching and picking at itself
      if (globalThis.__PA) globalThis.__PA.self = (globalThis.__PA.self || 0) + 1;
    }
  }
  if (globalThis.__PA && tick % DAY === 0) { const Q = globalThis.__PA; Q.n = (Q.n || 0) + 1; Q.itch = (Q.itch || 0) + a.itch; Q.pain = (Q.pain || 0) + a.painA; Q.lice = (Q.lice || 0) + a.lice; Q.tick = (Q.tick || 0) + a.tick; Q.w = (Q.w || 0) + a.w; Q.e = (Q.e || 0) + a.e; }
}
function updateDung() {
  if (SOC.urine && URINE) { const k = Math.pow(0.5, 1 / (DAY / 2)); for (let i = 0; i < URINE.length; i++) if (URINE[i] > 0) URINE[i] = URINE[i] < 1 ? 0 : URINE[i] * k; }
  if (!SOC.feces || !DUNG) return;
  const k = Math.pow(0.5, 1 / (2 * DAY));
  let dd = 0;
  for (let i = 0; i < DUNG.length; i++) if (DUNG[i] > 0) { const d0 = DUNG[i]; DUNG[i] = DUNG[i] < 1 ? 0 : DUNG[i] * k; dd += DUNG[i] - d0; }
  ml('dung', dd, 'brokenDown'); // dung beetles and drying (the matter ledger)
}
// What a gut upset costs and how easily it comes (entry 526; the numbers and where they come from: LAWS.illness)
const upsetL = (kg) => LV(LAWS.illness.upsetL70) * Math.pow(kg / 70, LV(LAWS.species[0].metabolicExp)); // litres of water a day beyond the usual, by the size of the body
const upsetChance = (g) => LV(LAWS.illness.upsetPerMeal) * Math.min(1, g / LV(LAWS.illness.upsetFullG)); // for one step of eating with g grams of dung in the square
function dungInfect(a) {
  if (!SOC.feces || !DUNG || a.sp !== 0) return;
  const d = DUNG[idx(a.x, a.y)];
  // a gut upset, not an epidemic: diarrhoea for about 3 days (faecal-oral parasites are common in wild apes and mostly not deadly)
  if (globalThis.__UPS && d > 5) globalThis.__UPS.ground += upsetChance(d); // diagnostics only
  if (d > 5 && !(a.diar > 0) && rnd() < upsetChance(d)) {
    a.diar = Math.round(LV(LAWS.illness.upsetDays) * DAY);
    if (globalThis.__FC) { const Q = globalThis.__FC; Q.infected = (Q.infected || 0) + 1; }
  }
}
