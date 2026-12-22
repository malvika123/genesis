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

const ILL = { malaria: 0, worms: 0, bites: 0, biteDeaths: 0, carcassSick: 0, carcassDeaths: 0, cancers: 0, cancerDeaths: 0 }; // counts for the run's summary
function illLV(k) { return LV(LAWS.illness[k]); }
function illnessStep(a) {
  if (a.sp !== 0 || a.dead) return;
  const i = idx(a.x, a.y), drainStep = (a.S.dE / DAY) * BURN(a);
  // malaria: a daily chance of a new bout, from warmth (a bell around the transmission optimum) and wet ground (breeding water)
  if (SOC.malaria) {
    used('malaria');
    if (a.mal > 0) {
      a.mal--;
      const e0 = a.e; a.e = Math.max(0, a.e - drainStep * illLV('malariaCost')); el(a, a.e - e0, 9001);
    } else if (tick % DAY === 0) {
      const T = cellT(i), warm = Math.exp(-(((T - illLV('malariaOptT')) / illLV('malariaWidthT')) ** 2)),
        wet = clamp(MOIST[i] / 0.6, 0.2, 1), immune = 1 - Math.exp(-(a.malN || 0) / illLV('malariaImmuneBouts'));
      if (rnd() < illLV('malariaDaily') * warm * wet * (1 - immune)) { a.mal = illLV('malariaDays') * DAY; a.malN = (a.malN || 0) + 1; ILL.malaria++; }
    }
  }
  // gut worms: a load from 0 to 1; picked up while eating (more where dung lies, and in wet weather), worms die off over months
  if (SOC.helminths) {
    used('helminths');
    const W0 = a.worm || 0;
    let w = W0 * (1 - halfStep(illLV('wormHalfDays') * 24 * 60));
    if (a.act === A_EAT) {
      const dung = typeof DUNG !== 'undefined' && DUNG ? Math.min(1, DUNG[i] / 200) : 0;
      w += perStep(illLV('wormUptakePerHour')) * (0.1 + 0.9 * dung) * (MOIST[i] > 0.5 ? 1 : 0.3);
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
  if (SOC.snakes) used('snakes');
  if (SOC.snakes && !a.up && !water[i] && (food[i] > 0.2 || tree[i] > 0.2)) {
    const p = perStep(illLV('biteRatePerYear') / (365 * 24)) * (isNightAt(a.x) ? 2 : 0.67);
    if (rnd() < p) {
      ILL.bites++;
      a.ev[0] = 'it was bitten by a snake on day ' + Math.floor(tick / DAY);
      ouch(a, 0.8, 'snake');
      if (rnd() < illLV('biteDeath')) { a.dead = true; a.cause = 'snakebite'; ILL.biteDeaths++; }
      else { a.hp -= 20; a.painA = Math.min(1, (a.painA || 0) + 0.8); }
    }
  }
  // --cancer (entry 305; the owner, 20 Dec 2026: leaving out something real makes a different world): hominins of this time got cancer
  // (a malignant bone cancer in a Swartkrans foot bone, 1.8-1.6 Ma: Odes et al. 2016; a benign spinal tumour in the sediba child, about
  // 1.98 Ma). It is a disease of age: a yearly chance rising as a steep power of age, then months of wasting, then death. At an ape-like
  // lifespan this should kill almost nobody - which is what the switch lets us measure instead of assert.
  if (SOC.cancer) {
    used('cancer');
    if (a.cancer > 0) {
      a.cancer--;
      const course = 1 - a.cancer / (illLV('cancerMonths') * 30 * DAY), e0 = a.e;
      a.e = Math.max(0, a.e - drainStep * illLV('cancerWasting') * course); el(a, a.e - e0, 9004);
      if (a.cancer === 0) { a.dead = true; a.cause = 'cancer'; ILL.cancerDeaths = (ILL.cancerDeaths || 0) + 1; }
    } else if (tick % DAY === 0 && !a.hadCancer) {
      const yrs = a.age / TY;
      if (rnd() < (illLV('cancerYearlyAt40') / 365) * Math.pow(yrs / 40, illLV('cancerAgePower'))) {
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
  if (SOC.carcassDisease) used('carcassDisease');
  return SOC.carcassDisease && sp === 1 && cause !== 'killed by a predator' && !/hunt|kill|people/.test(String(cause)) && rnd() < illLV('carcassShare');
}
// eating from a carcass: with a germ, a chance of falling ill (once per illness)
function carcassEat(a, m) {
  if (!SOC.carcassDisease || a.sp !== 0 || !m || !m.germ || a.carc > 0) return;
  if (rnd() < illLV('carcassCatch')) { a.carc = illLV('carcassDays') * DAY; ILL.carcassSick++; a.ev[0] = 'it fell ill after eating from a carcass on day ' + Math.floor(tick / DAY); }
}
