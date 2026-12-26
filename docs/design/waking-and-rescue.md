# Waking, warning and rescue: instincts given by nature, choices left to the brain

**Why.** Entry 406: predators caught our apes almost always alone (32 of 35 attacks with no other adult within about 750 m), and
46% of attacks killed against a real 9-18% (Boesch 1991). Real chimpanzees call, wake and run to each other. The owner, 27 Dec
2026: "build the empathy, the urge to save by calling or waking them, but their decision to help; we don't hardcode decisions, only
instincts that are hardcoded by nature", and: build it from what already exists, never from scratch; sleepers should be "alert in a
way that they protect themselves, not in deep sleep".

**The rule this follows.** Laws act on properties, not on named things. There is no rule "an alarm call wakes a friend". Sound is
already physical here (level in dB and pitch, `received()`, `hearFloor()`, startle above about 85 dB: `hearAll` in `src/sim.js`). The
new pieces are properties of a body, and the existing sounds then do the rest, for every animal with ears, hunters included.

## What exists today (read in the code, 27 Dec 2026)
- A sleeper wakes only from pain, or from a sound over about 85 dB (thunder, or the noise of a kill close by). A friend's call, a
  scream, a growl or footsteps cannot wake it.
- Calls: a young child cries (hungry, hurt, cold); anyone badly hurt screams; a parent is pulled toward its own young child's cry.
- Empathy: `--kin-distress` (on in the real world). An awake hominin feels a share of the distress it HEARS from someone it cares for,
  weighted by `careFor` (shared life) and `feelsOthers` (an inherited gene, `vf`/`im`, that varies and passes to children). It only
  comforts afterwards; it pulls nobody toward the one in trouble.
- `--confront` (off, no reason given): a hominin may strike a hunter beside it, its awake adult neighbours adding weight. The brain
  chooses it or not.
- Cohesion: `--follow` and `--company` exist and are off in the real world (follow was only ever measured on monkeys, for 10 days).

## The evidence (each piece a hypothesis, both ends of every unknown number to be run)
1. **Sleep has depth, and depth sets how hard you are to wake.** Awakening thresholds are about equal in REM and stage 2 and higher
   in deep (delta) sleep, and they fall the longer one has slept (Rechtschaffen, Hauri & Zeitlin 1966, *Percept Mot Skills*
   22:927-942, abstract and a later review). Phasic REM is as hard to wake as deep sleep, tonic REM as easy as stage 2 (2010, J Sleep
   Res, PMID 20477954). Measured dB thresholds per stage: **not yet read** (the papers are behind bot-checks); registered as an
   assumption with a wide range until they are.
2. **A sound that matters wakes more easily than one that does not.** Sleepers respond to their own name among other names (Oswald,
   Taylor & Treisman 1960, *Brain*), and one's own name has a lower threshold than other names (Howarth & Ellis 1961). So the
   threshold is not only loudness: what the sound means to the hearer counts. Here that meaning is LEARNED (a sound once followed by
   pain or a kill), never given.
3. **Waking spreads.** Wild olive baboons wake in step with nearby group-mates through the night, and sleep more broken when more
   group-mates sleep near; leopards at night are the largest single cause of death for adult baboons (Loftus et al. 2022, *eLife*
   11:e73695, abstract). With footsteps and movement as sounds, this needs no rule of its own.
4. **Alarm calls are an inborn sound with a learned use.** Chimpanzees call more when friends have not seen the snake, and keep
   calling until they are safe (Crockford et al. 2012; Schel et al. 2013; Crockford, Wittig & Zuberbuhler 2017). Calls change little
   when reared by another species (Owren et al. 1993); young vervets learn whom to call at over about 4 years (Seyfarth & Cheney 1986).
5. **Rescue is a pull, and the choice is the animal's.** Taï chimpanzees run to a screaming group member and chase the leopard (9
   chases, 11 rescues in 5 years; three mothers then five males ran to Ella; Boesch 1991 pp. 223-226). Not every chimpanzee goes:
   Gombe chimpanzees rarely tend injured non-kin (Boesch 1991, p. 237). So the pull varies with the inherited feeling for others and
   with the bond.

## What to build (behind switches, off until measured; in the laws path; each calls `used()`)
- **`--sleep-depth`**: each sleeper carries a depth that cycles (deep early in the night, lighter later, as in item 1), stored on the
  body. The sound level needed to wake it rises with depth (`LAWS.sleep.wakeDbLight`, `wakeDbDeep`: assumptions, wide ranges, both
  ends run). A sound the sleeper has learned goes with danger needs less (item 2: from its own learned fear of that sound).
- **Sounds that do not exist yet, made from properties:** footsteps (from the walker's weight, speed and the ground: grass, leaf
  litter, rock) and the noise of a body moving in a tree. Then a hunter's approach and a neighbour's waking can both be heard.
- **`--alarm-instinct`**: seeing a hunter gives an inborn pull to call (the alarm sound is inborn; item 4), stronger when someone it
  cares for is near (`careFor` x `feelsOthers`). Whether it calls, flees or both is the brain's choice.
- **`--rescue-pull`**: hearing the distress or alarm of someone it cares for pulls toward them, by `careFor` x `feelsOthers`, the
  same weighting kin-distress already uses (and the same pull a parent already feels toward its young child's cry, widened). What it
  does on arrival (strike the hunter under `--confront`, call, or turn back) is the brain's choice.
- No rule names a hominin or a predator: the same laws hold for monkeys and antelope, which have ears, calls and kin of their own.

## Order
1. Entry 408 (now): are hunters drawn to the apes, or to water and prey? That decides whether the predators need fixing first.
2. Cohesion: run the existing `--follow` at both ends on seed 11, as its own note in `tools/real-world.js` asks.
3. Sleep depth and footsteps, then the alarm instinct, then the rescue pull: one at a time, each with guesses written first, seed 11,
   then seeds 12-15.

## Still to read
- The measured dB thresholds per stage (Rechtschaffen 1966 tables; Bonnet's arousal-threshold papers), for item 1.
- Loftus 2022 full text: the strength and distance of waking in step.
- Hart & Sussman 2005 (Perlego) would give more on primates' night defences, if the owner subscribes.
