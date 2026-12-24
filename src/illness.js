// Genesis — Illnesses of the time (entry 303; the owner, 19 Dec 2026: "we cant give them a fake world"). Each behind its own switch,
// off by default; every number is in laws.js (LAWS.illness) with its source or marked as an assumption. With every switch off nothing
// here runs and worlds are exactly as before.
//  --malaria: ape malaria parasites (Laverania). Wild chimpanzees: 30-50% infected (faecal surveys); mostly the young, adults are
//    protected by immunity (Taï); infection peaks near 24.5 C; no recorded deaths in wild apes (weak harm). So: infection by day with
//    warmth and wet weather, immunity growing with each bout, and a fever's energy cost while infected; no death of its own.
//  --helminths: gut worms (nodular worms and others). Picked up eating where dung lies, more in the wet season (Mahale: infection rises
//    fast after the rains start); worms live for months; the load costs energy (baboons: hosts reallocate energy). No death of its own.
//  --snakes: snakebite. On the ground in grass or bush, more at night; a share of bites kill without treatment, the rest wound.
//  --carcass-disease: some plant-eaters that die of illness carry germs that can kill whoever eats them (anthrax-like; an assumption).
//  --disease-season: contagious outbreaks start more often in the rains, with the same number a year (creatures.js).
//  --falls-real: falls from a sleeping tree at the rate seen in wild chimpanzees, not the old rate (sim.js).
// Copyright (c) 2026 Malvika Sen. MIT License.

// ---------------------------------------------------------------------------------------------------------------
// The mosquitoes of a place, and the adders lying in it (entry 332; the owner, 22 Dec 2026: "so they just getting malaria
// in thin air? there should always be reason, not it just happened ... like real randomness").
//
// Nothing here decides who falls ill. It decides what is ALIVE on each square, from causes anybody standing there could see:
// water that stands long enough to raise larvae, the warmth that sets how fast they grow, the distance the adults spread,
// and grass or bush thick enough for an adder to wait in. Illness then follows from meeting them - a bite from a mosquito
// that is carrying something, a foot put down beside an adder - and from nothing else.
function vectorStep() {
  if (!MOSQ && !SNAKE) return;
  const n = W * H, day = tick % DAY === 0;
  if (!day) return; // these live on the scale of days, not of quarter hours
  const mLarvT = LV(LAWS.illness.mosqLarvalMinT), mWarm = LV(LAWS.illness.mosqWaterWarmerC),
    mDays28 = LV(LAWS.illness.mosqLarvalDaysAt28), mPer = LV(LAWS.illness.mosqPerWaterSquare),
    mSurv = LV(LAWS.illness.mosqDailySurvival), mFly = LV(LAWS.illness.mosqFlightSquares),
    pDD = LV(LAWS.illness.parasiteDegreeDays), pMinT = LV(LAWS.illness.parasiteMinT),
    sPerHa = LV(LAWS.illness.snakePerHa), sDays = LV(LAWS.illness.snakeAmbushDays);
  // --- mosquitoes --------------------------------------------------------------------------------------------
  if (MOSQ) {
    const born = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      // standing water is what raises them: a pan holding water, a puddle, the edge of the river or lake.
      // Flowing and deep open water raise far fewer than a shallow warm pool, so only the shallow kinds count fully.
      const pan = typeof PW !== 'undefined' && PW ? Math.min(1, PW[i] * SOC.soilCapMm / 50) : 0,
        pud = typeof PUD !== 'undefined' && PUD && PUD[i] ? 1 : 0,
        edge = water[i] && !deep[i] ? 0.5 : 0,
        standing = Math.min(1, pan + pud + edge);
      if (standing <= 0) continue;
      const wt = cellT(i) + mWarm; // the water is warmer than the air above it
      if (wt <= mLarvT) continue; // too cold for larvae to grow at all
      // Craig's development model, written as its rate: at 28 C about 9.5 days, slower as it cools, nothing below the threshold
      const devDays = mDays28 * (28 - mLarvT) / Math.max(0.5, wt - mLarvT);
      born[i] += (standing * mPer) / devDays; // the square's share of a day's emergence
      used('mosquitoes:weighed');
    }
    // the adults spread from the water they grew in: most stay within half a kilometre, which is two or three squares
    const spread = Math.max(1, Math.round(mFly));
    for (let i = 0; i < n; i++) {
      if (born[i] <= 0) continue;
      used('mosquitoes');
      const x = i % W, y = (i / W) | 0, share = born[i] / ((2 * spread + 1) * (2 * spread + 1));
      for (let dy = -spread; dy <= spread; dy++)
        for (let dx = -spread; dx <= spread; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
          MOSQ[xx + yy * W] += share;
        }
    }
    // they die, and the parasite inside the ones that are carrying it ripens by warmth: 111 degree-days above 16 C,
    // which is about 13 days at 24.5 C. A mosquito that dies before it has finished passes on nothing.
    for (let i = 0; i < n; i++) {
      if (MOSQ[i] <= 0 && MOSQE[i] <= 0 && MOSQI[i] <= 0) continue;
      MOSQ[i] *= mSurv; MOSQE[i] *= mSurv; MOSQI[i] *= mSurv;
      if (MOSQE[i] > 0) {
        const dd = Math.max(0, cellT(i) - pMinT); // degree-days gathered today
        const ripe = MOSQE[i] * Math.min(1, dd / pDD);
        MOSQE[i] -= ripe; MOSQI[i] += ripe;
        if (ripe > 0) used('mosquitoes:ripened');
      }
      if (MOSQ[i] < 1e-6) MOSQ[i] = 0;
      if (MOSQE[i] < 1e-9) MOSQE[i] = 0;
      if (MOSQI[i] < 1e-9) MOSQI[i] = 0;
    }
  }
  // --- adders -------------------------------------------------------------------------------------------------
  // One 250 m square is 6.25 ha, so the Lamto density puts an adder on about every other square of the right ground.
  // Each waits where it is for days before moving on, as the field video shows.
  if (SNAKE) {
    const sqM = LV(LAWS.phys.squareM), perSquare = sPerHa * ((sqM * sqM) / 10000); // hectares in one square, from the grid law, not typed again
    for (let i = 0; i < n; i++) {
      if (water[i] || rock[i]) { SNAKE[i] = 0; continue; }
      const cover = food[i] > 0.2 || tree[i] > 0.2; // grass or bush to lie up in
      if (!cover) { SNAKE[i] = 0; continue; }
      if (SNAKE[i]) {
        if (tick - SNAKET[i] > sDays * DAY) { SNAKE[i] = 0; used('snakes:moved'); } // it has moved on
      } else if (rnd() < perSquare / (sDays)) { // it settles here, at the density the savanna carries
        SNAKE[i] = 1; SNAKET[i] = tick; used('snakes:settled');
      }
    }
  }
}

const ILL = { malaria: 0, worms: 0, bites: 0, bitesTrod: 0, bitesReached: 0, biteDeaths: 0, carcassSick: 0, carcassDeaths: 0, cancers: 0, cancerDeaths: 0 }; // counts for the run's summary
function illLV(k) { return LV(LAWS.illness[k]); }
function illnessStep(a) {
  if (a.sp !== 0 || a.dead) return;
  const i = idx(a.x, a.y), drainStep = (a.S.dE / DAY) * BURN(a);
  // malaria: a daily chance of a new bout, from warmth (a bell around the transmission optimum) and wet ground (breeding water)
  if (SOC.malaria) {
    used('malaria:weighed'); // somebody was really open to being bitten here
    if (a.mal > 0) {
      a.mal--;
      const e0 = a.e; a.e = Math.max(0, a.e - drainStep * illLV('malariaCost')); el(a, a.e - e0, 9001);
    }
    // A bite, not a chance of illness. Mosquitoes are on this square because water stands here or within a few hundred metres;
    // they bite at night, when these are asleep on the ground. The bite only gives malaria if that mosquito is carrying a ripened
    // parasite, which it can only have got by biting somebody who already had it. So the first case in a world comes from the band
    // itself (the ape childhood we do not simulate), and after that it is one of them passing it to another through the air between.
    if (MOSQ && MOSQ[i] > 0 && isNightAt(a.x)) {
      const bites = (MOSQ[i] / LV(LAWS.illness.mosqPerWaterSquare)) * LV(LAWS.illness.mosqBitesPerNight) / DAY;
      if (bites > 0) {
        ILL.bitesTaken = (ILL.bitesTaken || 0) + bites;
        const carrying = MOSQ[i] > 0 ? MOSQI[i] / MOSQ[i] : 0;
        // this one is carrying the parasite: the mosquitoes that bite it may pick it up and begin to ripen it
        if (a.mal > 0 || a.malN > 0) {
          const got = bites * LV(LAWS.illness.mosqPickUp);
          MOSQE[i] += Math.min(MOSQ[i], got);
          if (got > 0) used('malaria:pickedUp');
        }
        const immune = 1 - Math.exp(-(a.malN || 0) / illLV('malariaImmuneBouts'));
        if (carrying > 0 && !(a.mal > 0) && rnd() < bites * carrying * (1 - immune)) {
          used('malaria'); // a bite from an infectious mosquito really started a bout
          a.mal = illLV('malariaDays') * DAY; a.malN = (a.malN || 0) + 1; ILL.malaria++;
          a.ev[0] = 'it was bitten in the night beside the water and the fever came on day ' + Math.floor(tick / DAY);
        }
      }
    }
  }
  // gut worms: a load from 0 to 1; picked up while eating (more where dung lies, and in wet weather), worms die off over months
  if (SOC.helminths) {
    used('helminths:weighed');
    const W0 = a.worm || 0;
    let w = W0 * (1 - halfStep(illLV('wormHalfDays') * 24 * 60));
    if (a.act === A_EAT) {
      const dung = typeof DUNG !== 'undefined' && DUNG ? Math.min(1, DUNG[i] / 200) : 0;
      const got = perStep(illLV('wormUptakePerHour')) * (0.1 + 0.9 * dung) * (MOIST[i] > 0.5 ? 1 : 0.3);
      if (got > 0) used('helminths'); // worms were really taken up, not merely a switch left on
      w += got;
    }
    a.worm = Math.min(1, w);
    if (W0 < 0.2 && a.worm >= 0.2) ILL.worms++;
    if (a.worm > 0.01) { const e0 = a.e; a.e = Math.max(0, a.e - drainStep * illLV('wormCost') * a.worm); el(a, a.e - e0, 9002); }
  }
  // --medicine (entry 329): chewing the bitter pith clears some of the worm load. Nothing tells a hominin to do it: it is bitter, so the
  // taste law pushes them away from it, and the good it does comes a day later. If any of them ever take it up when ill, that will be
  // something learned or copied, and it is exactly the kind of thing a tradition could be made of.
  if (SOC.medicine && a.act === A_EAT && typeof PITH !== 'undefined' && PITH && PITH[i] > 0.05) {
    used('medicine');
    const took = Math.min(PITH[i], 0.3);
    PITH[i] -= took;
    a.chewedPith = (a.chewedPith || 0) + took;
    if (a.worm > 0) { a.worm = Math.max(0, a.worm - LV(LAWS.subst.bitterPith.wormCure) * took / 0.3); ILL.cured = (ILL.cured || 0) + 1; }
  }
  // snakebite: on the ground (not up a tree, not in water), in grass or bush; at night twice as likely (stepping on one unseen)
  // (the strike itself is snakeStrike below, shared by treading on one and by reaching for one bare-handed)
  // An adder has to be lying on this square for it to strike: it was placed there by the savanna's own density, in grass or bush
  // thick enough to wait in, and it has been waiting days. Three quarters of its ambushes are at night, which is also when a hominin
  // walking between places cannot see where it is treading.
  // How close a person comes to the adder is GEOMETRY, not a guess. An adder lies in one spot; a person walking across the square sweeps a
  // corridor as wide as twice the snake's reach. The share of the square that corridor covers is the chance of passing within reach of it:
  // 250 m x 0.8 m out of 62,500 m2, about one square in 300. Somebody who did not cross into a new square swept no new ground and is not at
  // risk from an ambusher at all - which is why bites follow walking between places, as the field reports say. (It is the ground crossed
  // that counts, and only crossings between squares are visible to the model; walking about inside one square is not, so this undercounts.)
  const crossed = a._snakeSq !== undefined && a._snakeSq !== i;
  a._snakeSq = i;
  if (SOC.snakes && crossed && !a.up && !water[i] && SNAKE && SNAKE[i]) {
    const night = isNightAt(a.x), nightShare = LV(LAWS.illness.snakeNightShare),
      sqM = LV(LAWS.phys.squareM),
      reach = LV(LAWS.subst.adder.strikeReachM),
      withinReach = (sqM * 2 * reach) / (sqM * sqM); // the swept corridor over the area of the square
    used('snakes:weighed'); // somebody really crossed ground an adder was lying on: the mark goes where the chance is weighed, not where the switch is read
    const p = withinReach * LV(LAWS.illness.snakeStrikeShare) * (night ? nightShare : 1 - nightShare) * 2;
    // The strike itself is one law, in snakeStrike below. It used to be written out a second time here, with its own copy of the wound and
    // the death - the "one law, written once" fault from CLAUDE.md, in the same file whose comment said the two causes shared it.
    if (rnd() < p) snakeStrike(a, 'adder', 'trod');
  }
  // --cancer (entry 305; the owner, 20 Dec 2026: leaving out something real makes a different world): hominins of this time got cancer
  // (a malignant bone cancer in a Swartkrans foot bone, 1.8-1.6 Ma: Odes et al. 2016; a benign spinal tumour in the sediba child, about
  // 1.98 Ma). It is a disease of age: a yearly chance rising as a steep power of age, then months of wasting, then death. At an ape-like
  // lifespan this should kill almost nobody - which is what the switch lets us measure instead of assert.
  if (SOC.cancer) {
    used('cancer:weighed');
    if (a.cancer > 0) {
      a.cancer--;
      const course = 1 - a.cancer / (illLV('cancerMonths') * 30 * DAY), e0 = a.e;
      a.e = Math.max(0, a.e - drainStep * illLV('cancerWasting') * course); el(a, a.e - e0, 9004);
      if (a.cancer === 0) { a.dead = true; a.cause = 'cancer'; ILL.cancerDeaths = (ILL.cancerDeaths || 0) + 1; }
    } else if (tick % DAY === 0 && !a.hadCancer) {
      const yrs = a.age / TY;
      if (rnd() < (illLV('cancerYearlyAt40') / 365) * Math.pow(yrs / 40, illLV('cancerAgePower'))) {
        used('cancer'); // a growth really began
        a.cancer = illLV('cancerMonths') * 30 * DAY; a.hadCancer = 1;
        ILL.cancers = (ILL.cancers || 0) + 1;
        a.ev[0] = 'a growth began inside it on day ' + Math.floor(tick / DAY);
      }
    }
  }
  // carcass-borne illness: sick some days after eating from a diseased carcass, then dies with a chance or recovers
  if (a.carc > 0) {
    a.carc--;
    if (a.carc === 0) {
      if (rnd() < illLV('carcassDeath')) { a.dead = true; a.cause = 'illness from a carcass'; ILL.carcassDeaths++; }
    } else { const e0 = a.e; a.e = Math.max(0, a.e - drainStep * 0.5); el(a, a.e - e0, 9003); }
  }
}
// a plant-eater that died of something other than a hunter may carry a deadly germ (called when its body is left)
function carcassGerm(cause, sp) {
  if (SOC.carcassDisease) used('carcassDisease:weighed');
  const germ = SOC.carcassDisease && sp === 1 && cause !== 'killed by a predator' && !/hunt|kill|people/.test(String(cause)) && rnd() < illLV('carcassShare');
  if (germ) used('carcassDisease'); // this carcass really carries a germ
  return germ;
}
// eating from a carcass: with a germ, a chance of falling ill (once per illness)
function carcassEat(a, m) {
  if (!SOC.carcassDisease || a.sp !== 0 || !m || !m.germ || a.carc > 0) return;
  if (rnd() < illLV('carcassCatch')) { a.carc = illLV('carcassDays') * DAY; ILL.carcassSick++; a.ev[0] = 'it fell ill after eating from a carcass on day ' + Math.floor(tick / DAY); }
}

// An adder strikes whatever comes inside its reach (entry 333). Shared by two causes: a foot put down beside it, and a hand that closed
// on it. Which of those it was is recorded, because they are different mistakes.
function snakeStrike(a, what, how) {
  if (!SOC.snakes || a.dead) return;
  used('snakes');
  ILL.bites++;
  if (how === 'reached') ILL.bitesReached++; else ILL.bitesTrod++; // the comment above claimed these were recorded apart; they were not
  ouch(a, 0.8, 'snake');
  a.ev[0] = (how === 'reached' ? 'it reached for an adder with its bare hands and was struck on day ' : 'it trod on an adder on day ') + Math.floor(tick / DAY);
  if (rnd() < illLV('biteDeath')) { a.dead = true; a.cause = 'snakebite'; ILL.biteDeaths++; }
  else { a.hp -= 20; a.painA = Math.min(1, (a.painA || 0) + 0.8); }
}
