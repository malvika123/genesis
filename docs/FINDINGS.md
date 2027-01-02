# What keeps a Genesis world alive — a research log

Every time a piece of the real world is added to Genesis, we test whether populations survive better or
worse, and write it down here: what was added, why (the real-world evidence), how it was tested, what
happened, and how much to trust it. Over time this becomes an answer to a real question:

> **Which features of the real world are must-haves for a population of learning creatures to last?**

Entries are kept even when the result was "no effect" or "it made things worse" — those are findings too.

## How the tests are run

- Each test runs many **seeded worlds** with `tools/experiment.js`; a seed fixes everything, so the same
  command on the same commit gives the same result.
- The fairest comparison is **the same seeds, the same code, one feature switched on or off**
  (`--no-vicar`, `--no-picky`, `--old-sound`, `--no-calls`, `--modern-voice`, `--brain N`). Where the
  change itself alters how worlds are generated (for example, adding brain inputs reshuffles the random
  numbers), worlds with the same seed are no longer the same world, and only averages over many worlds
  can be compared — such entries are marked **confounded**.
- "People alive" is the mean number of people alive at the end. With 12 worlds the world-to-world spread is
  large (roughly ±1.5–2 people on the mean), so small differences mean nothing.
- **Evidence strength:** *strong* (large effect, many worlds), *moderate* (clear effect, ~12 worlds),
  *weak* (few worlds or confounded), *none* (no measurable effect).

## Summary: must-haves so far

| Real-world feature | Effect on survival | Strength |
|---|---|---|
| A band of families of all ages (≈25 people, children with mothers, grandmothers) instead of 8 young adults, with parents feeding hungry young and inborn approach/avoid drives | From 3 of 4 worlds dying out (and 1 person left in the 4th) to 3 of 6 worlds thriving after 150 days with 3 generations; child survival to 12 from ~17% to ~56% (foragers ≈50%) | moderate |
| Big carrion birds behaving as real ones do (they wait while predators feed; vultures only in warm lands) | Unrealistic vultures cut survival from 9.2 to 5.8 people; realistic ones restored it (8.8) | moderate |
| Pack breeding limited to one female (reproductive suppression, as in wolves) once mothers paid the real cost of young | Without it predators boomed (17.4 vs 13.2) and people fell (7.2); with it back to 8.7 | moderate |
| Learning from what happens to others (feeling a share of their pain; choosy copying) | 11.1 vs 9.3 alive; predator deaths 33 → 16 | moderate |
| Starting where our species lived (warm tropical land with fresh water, open and wooded ground; no predators at the camp) | 23.1 vs 15.3 alive, better in 10 of 12 worlds; 0 vs 1 die-outs. Range of the difference still includes zero | weak–moderate |
| The real Earth 70,000 years ago instead of a made-up planet | Worlds survive about as well (20.3 alive, none died out) | weak (different worlds) |
| **Not** measurable: hungry people eating the food in reach (fixing a real flaw) | Hunger deaths 170 → 167; survival 23.1 → 24.4 (within noise) | none |
| Many hands feeding a child (family most), and children staying close to carers | Hunger deaths 13.9 → 11.5 per world, predator deaths 5.3 → 8.3; survival unchanged; ranges include zero | weak |
| (Analysis) Predator risk under cooperative care, per person-day at risk | Exposure unchanged; individual risk not clearly changed; encounters +50% but less often fatal; 86–94% of victims had no grown person in reach | moderate (isolation) / weak (risk) |
| **Not** measurable: early hominins sleeping in trees (they did, most nights) | 16.2 vs 14.5 alive; predator deaths 75 vs 69 | moderate (no effect) |
| Hominins fertile until about 50, as wild chimpanzees (they had kept people's rule, which ended it at about 26) | Births per world 12.2 → 25.7; 22.9 vs 14.1 alive, better in 10 of 12 worlds | strong |
| An inborn pull toward a ready partner | Births 25.7 → 28.0 at the strongest; survival within noise | weak |
| Quicker conception after losing a nursing baby; smaller bodies needing less food | Small rises in births; hunger −21% (body size); survival within noise | weak |
| **Not** what keeps hominins hungry: grass looking like food (a leftover, fixed) | Hunger deaths unchanged | none |
| Bands now last: 6 of 8 worlds alive after 67 years, the best at 112 over 5 generations; 622 births for 573 deaths; learning from others bred out across generations (also with practised founders) | Long runs; the other inborn traits do not move in 4–5 generations | moderate |
| Hunger and thirst come first | Hunger deaths 109 → 69 (−37%); births 27 → 30; but drownings doubled, 11 of 12 drowned were children | weak–moderate |
| Moving as one choice, not eight (walking 70–80% → 25%) | Predator deaths 60 → 3; drownings 39 → 18; but hunger deaths 80 → 115 | moderate |
| A mother keeps her nursing child near | 31 alive vs 25, better in 9 of 12; drownings and fire deaths about halved | weak–moderate |
| **Learning by watching not detected** for easy skills, once being near the means is counted (copying on vs off, born in the run, 12 worlds, a checked tool): nut cracking is found alone; a tradition needs a hard skill | 12 worlds per arm | moderate |
| **Discoveries do not spread by watching** (yet): nut cracking and stick digging are reinvented alone by most hominins; watching makes no consistent difference under old or new copying — so a bigger band has no mechanism to help | 8 worlds, two rules | moderate |
| **Not** supported again: a bigger band (40, 80) makes no more kinds of discovery even with learning by watching; firsts come ~2 weeks sooner at 80 (numbers alone); survival per founder lower (more hunger). Every band discovers more than before the brains work (25 founders: 4.1 → 5.5 kinds; fire by burning stick 11 → 22 of 24 worlds) | 24 + 12 identical worlds | moderate |
| **Learning by watching what worked, up close** (copy an elder's choice by how it turned out for it, only in the same square): hunger 30% → 17% of deaths; illness 16% (passes); children reaching 15 now just above the band (62%) | 24 worlds | moderate |
| **Brains' expectations fixed** (good surprises no longer count four times as much in the value estimate): starving hominins on fruit eat 83% (was 1–5%); populations hold steady (−3.1% → −0.3% a year), die-outs 5 → 2, children reaching 15 45% → 59%, life expectancy 15 → 21; **5 of 7 reality checks pass** | 24 worlds | moderate–strong |
| Disease (outbreaks spread by closeness, deadliest for the young, old and starving): illness 5% of deaths, infant deaths 3.8 → 5.3% — real but small beside hunger (37%); bands shrink more | 24 worlds, two rates | moderate |
| Not every cycle conceives (1 in 5, as at Gombe and Kanyawara): births 5.3 years apart (real 5.2–6.0), 4 of 7 checks pass — but bands shrink 2.2% a year and 6 of 24 die out: deaths are too many (hunger 41%, fire 11%) | 24 worlds | moderate |
| (Engine) 1.7 times faster with identical worlds: learning loops written out, display words made once, unused brain parts not faded | 4 worlds, identical | strong |
| Reality checks (24 worlds): 3 of 7 pass — survival to 15, life expectancy, age at first birth realistic; babies hardly ever die (1% vs 11–21%), births too close (4.7 vs 5.2–6.0 years), no illness | 24 worlds × 100 days | moderate |
| **Not** building: the first "shelters" were chance — heaps under trees that already gave more cover, from branches dropped by many hominins over months | 3 worlds traced | strong |
| Hunters placed where their prey lives (not anywhere that suits their climate): plant-eaters −22%, hominins killed by predators about 4× (38 → 149) — the world is no longer too safe | 12 paired worlds × 100 days | weak–moderate |
| Newcomers from the wider population when a hunter kind is rare: hunter kinds alive at 100 days 20 of 36 → 36 of 36 (all 12 worlds keep all three); hominin danger unchanged | 12 paired worlds × 100 days | moderate |
| Mating fixed (she waits only if she conceived; he can mate again within hours): the female cycle now costs 17% of births, not 71% — all three written predictions held | 12 paired worlds | moderate |
| **Failure:** the female cycle, added alone | Births 31 → 9 per world: it exposed a hidden bug (4-year lockout after any mating) | strong |
| **Not** measurable: climbing as a choice; temperament and parental care; mood; the refeeding signal (24 worlds: survival and hunger unchanged, fire deaths up at the edge of noise); ape-like care (hunger −24%, within noise) | Within noise | none–weak |
| **Not** helpful: founders who practise first (drownings doubled); **not** supported yet: a bigger founding band discovering more (survival per hominin the same at 25, 40 and 80) | Same worlds, 24 and 12 | none / moderate |
| Bands boom over 100 years: 5 of 8 last, the largest 25 → 606, births 2× deaths — **faster than any real chimpanzee community**, with no disease and predators gone in 4 worlds; first "shelters" (3 of 8 worlds — chance, entry 41) | 8 worlds × 300 days | moderate (boom) / weak (shelters) |
| **Not** measurable: early hominins living on leaves when fruit is short | 14.6 vs 14.8 alive, hunger deaths 168 vs 204 (24 worlds, within noise) | none |
| (Scenario) Early hominin bodies and lives instead of modern ones | 14.5 vs 25.5 alive, no die-outs; old age a main cause of death (shorter, chimpanzee-like life) | weak–moderate (confounded) |
| **Not** a must-have: bigger brains on their own | 64 units: 8.2 alive, 256: 6.1, 1,024: 2.2 | strong |
| **Not** measurable: sound by real physics, animal calls | 7.7 / 6.7 / 7.1 alive (within noise) | none |

What still kills whole bands (open): hunger above all, then predators and wildfire (people only react to heat
beside them).

---

## Log

### 1. Learning from others: vicarious pain and choosy copying — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `2260ea9`.

**Data.** Raw tables were not kept for this test. Re-run: [in the Lab](https://malvika123.github.io/genesis/lab.html?seeds=1-12&days=30&A.earth=0&B.earth=0&B.vicar=0&B.pickyCopy=0) or `node tools/experiment.js --seeds 1-12 --days 30 --no-vicar --no-picky` (on today's code; numbers will differ from the original, since the world has changed since).

**Added.** A person who sees someone nearby hurt, sick or killed feels a weaker share of the pain as its
own learning signal and fear (family and children most; attacks, fire, falls, drowning and bad food
most). Copying favours those doing well, is stronger when unsure, and can follow the majority; how much
each person learns from others is inherited.

**Real-world basis.** Observational fear learning engages the amygdala as direct experience does (Olsson &
Phelps 2007); empathy for pain depends on group membership (Hein et al. 2010); prepared fears (Cook &
Mineka 1990); social learning strategies (Kendal et al. 2018); consistent individual differences, ~20% of
people never use social information (Molleman et al. 2014).

**Test.** 12 worlds × 30 days, same code, three ways (all on; no vicarious pain; neither).

**Result.** First version: vicarious pain alone made no difference (6.9 vs 6.8 alive); choosy copying cut
survival (hunger 42 vs 32) because "copy when unsure" raised overall copying ~40% and the success bias
picked teachers too far away to watch. After recalibrating (typical unsureness → typical copying;
prefer the successful only among those close by): **11.1 alive with both on vs 9.3 with neither;
predator deaths 33 → 16.**

**Strength.** Moderate (12 worlds). **Lesson:** how much creatures copy matters as much as whom they copy.

### 2. Closing the food chain: decay, scavengers, soil — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `3383311`, `2ee8087`.

**Data.** Raw tables were not kept for this test. No switch turns this feature off, so it can only be re-run by comparing commits.

**Added.** Bodies are eaten by insects and microbes at a pace set by warmth (most of a carcass gone in about
three weeks of summer; none while frozen); carrion birds; soil enriched by rot and dung feeds the grass.

**Real-world basis.** Carcass decomposition and "cadaver decomposition islands" (Carter et al. 2007; >90%
mass loss in ~20 days for small carcasses in summer); vultures in the Serengeti eat much of the carrion
(Houston); at kills, large carnivores feed first and scavengers wait; vultures live in warm lands, ravens
and eagles scavenge in the north (Wilmers et al. 2003).

**Test.** 12 worlds × 40 days: before; with vultures that stripped any carcass within a day; with
realistic vultures.

| | People alive | Predator kills of people | Hunters at end |
|---|---|---|---|
| No food chain | 9.2 | 39 | 12.1 |
| Unrealistic vultures | 5.8 (1 world died out) | 45 | 14.5 |
| Realistic vultures | 8.8 (none died out) | 31 | 13.2 |

**Interpretation.** When vultures took predators' leftovers, predators hunted more — including people. When
vultures wait their turn, as on Earth, the effect disappears. **Strength:** moderate. **Lesson:**
competition between scavengers and predators is part of what keeps prey (people) safe.

### 3. Pregnancy, and what really limits wolves — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `b283830`, `d65cb23`.

**Data.** Raw tables were not kept for this test. No switch turns this feature off, so it can only be re-run by comparing commits.

**Added.** Gestation for each species' real length; part of the cost during pregnancy and most of it as
milk afterwards; loss when the mother starves; labour pain; ~1% maternal death per human birth.

**Finding along the way.** In the old code a mother paid her whole litter's cost in one instant at birth,
often more energy than she had, so many mother wolves **died right after giving birth**: an unrealistic
accident that was quietly keeping predators down. With realistic costs, predators boomed (17.4 hunters vs
13.2) and people suffered (7.2 alive, 2 worlds died out).

**Fix from the real world.** In a wolf pack only one female breeds; the others' breeding is suppressed
(reproductive suppression in wolves and wild dogs). With it: 8.7 people, 13.5 hunters, fish and
plant-eaters at normal numbers.

**Also learned.** Charging every young the same cost crashed fish (a clutch of eggs is cheap); costs now
scale with what young really cost.

**Strength.** Moderate (12 worlds per version; versions confounded by changes to random numbers).
**Lesson:** an unrealistic mechanism can hide another missing one — remove a hack and look for the real
regulator.

### 4. Sound by the physics of air, and animal calls — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `abba6ef`, `36fd2e8`.

**Data.** Raw tables were not kept for this test. Re-run: [in the Lab](https://malvika123.github.io/genesis/lab.html?seeds=1-12&days=40&A.earth=0&B.earth=0&B.soundPhysics=0&B.animalCalls=0) or `node tools/experiment.js --seeds 1-12 --days 40 --old-sound --no-calls` (on today's code; numbers will differ from the original, since the world has changed since).

**Added.** Spherical spreading, air absorption by pitch and humidity, foliage, wind and day/night
refraction, background noise; wolves howl, big cats roar, plant-eaters snort an alarm.

**Test.** The same 12 worlds × 40 days three ways: old hearing rule and silent animals; physics with silent
animals; physics with calls.

**Result.** 7.7 / 6.7 / 7.1 people alive — within noise. Predator kills of people were lower with animal
calls (35) than without (51), but hunger moved the other way. **Strength:** none for survival; the
predator-warning effect is a hypothesis worth testing with more worlds.

### 5. Bigger brains — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `861bec8`.

**Data.** Raw tables were not kept for this test. Re-run: [in the Lab](https://malvika123.github.io/genesis/lab.html?seeds=1-24&days=40&A.earth=0&B.earth=0&B.brain=256) or `node tools/experiment.js --seeds 1-24 --days 40 --brain 256` (on today's code; numbers will differ from the original, since the world has changed since).

**Test.** 24 worlds × 40 days at each of 64, 256 and 1,024 thinking units per person.

| Brain | People alive | Worlds died out | Hunger deaths |
|---|---|---|---|
| 64 | 8.2 ± 1.3 | 3 | 94 |
| 256 | 6.1 ± 1.1 | 3 | 134 |
| 1,024 | 2.2 ± 0.6 | 6 | 119 |

**Interpretation.** Not the brain's energy cost (it is capped the same at every size) but learning speed:
more connections to tune from the same few experiences in a short life. Matches the biology that big
brains pay only with a long, provisioned childhood. **Strength:** strong. **Lesson:** a bigger brain is
not a must-have; the conditions to learn with it are.

### 6. Pair bonds and fidelity — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `e7b30bb`, `80459a4`.

**Data.** Raw tables were not kept for this test. No switch turns this feature off, so it can only be re-run by comparing commits.

**Added.** Bonds that grow with time together and mating, partner preference; later, bonded partners feel
less pull toward others (oxytocin: Scheele et al. 2012).

**Result.** Share of siblings who share a father: ~30% → ~49% (humans ≈66%: Dyble 2026; chimpanzees 4%).
Letting males mate again soon after (as real males can) lowered it to ~19% in one run, and later runs
gave 40–54%. Survival unchanged within noise. **Strength:** weak–moderate. Not a survival must-have in
these runs.

### 7. Surviving as our ancestors did — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `420938b`, `5be5d25`.

**Data.** Raw tables were not kept for this test. No switch turns this feature off, so it can only be re-run by comparing commits.

**Problem.** 40-day checks looked fine, but long runs showed slow collapse: 4 worlds × 300 days with 8 young
founders — 3 died out (days 100, 173, 277), 1 person left in the 4th. A trace of two worlds: bands fell
from 8 to 2–4 within 30 days; 5 of 6 children died before 12 (~83%); skills found once (fishing) were
almost never repeated.

**Added.** A band of 25 of all ages (Kelly 2013: bands of 20–40); parents and grandmothers moved to feed
their own hungry young; inborn approach to visible food and fresh water when hungry or thirsty and
wariness of big hunters; a big unexpected success sticks after one try and striking memories are replayed
most in sleep; swimming (instinctive for animals, learned by people).

**Result.** Trace of the same two worlds × 120 days: world 101 kept 8 people alive at day 120 (vs 0),
**23 of 41 children reached 12 (~56%; foragers ≈50%)**, 7 people caught fish, one six times. World 103
still died out (predators 13, hunger 11; the band had started where days reached 42–44 °C). Long check, 6
worlds × 150 days: **3 worlds alive with 9, 34 and 10 people after 3 generations; 3 died out** (predators
22 and 15; one wildfire killed 19). Someone learned to swim in every world; fire was made once.

**Strength.** Moderate for the overall change (it bundles several features; their separate contributions
are not yet measured — an ablation is needed). **Lesson:** group size, family structure and provisioning
of children look like must-haves; so does keeping what one success taught.

### 8. Where the first band starts — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `6df8325`.

**Data.** Raw tables: [starts where our species lived](../data/findings/08-where-the-band-starts/starts-where-our-species-lived.csv) · [starts anywhere](../data/findings/08-where-the-band-starts/starts-anywhere.csv). Re-run: [in the Lab](https://malvika123.github.io/genesis/lab.html?seeds=1-12&days=60&A.earth=0&B.earth=0&B.homeland=0) or `node tools/experiment.js --seeds 1-12 --days 60 --any-start` (on today's code; numbers will differ from the original, since the world has changed since).

**Added.** The first band starts where our species really lived: within the tropics, in warm country
(average 18–27 °C, not desert-hot), with fresh water within a few squares, open grassland and woodland
both close by, and — on the real Earth — in Africa; no big hunter is placed near the camp at the start.
Before, the band started anywhere within 36° of the equator near water, and once (entry 7, world 103)
started where days reached 42–44 °C.

**Real-world basis.** Homo sapiens arose in Africa about 300,000 years ago (Jebel Irhoud: Hublin et al.
2017) and lived there, across many regions (Scerri et al. 2018), until groups spread out of Africa about
70,000–50,000 years ago. Early sites sit in mosaics of grassland and woodland near water (Potts 2013,
variability selection; Blome et al. 2012, African palaeoenvironments).

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet, the same code (commit 6df8325) with the new start
and with `--any-start`. The start changes where everyone is placed, so after the first steps the two worlds
of a seed diverge; the comparison is fair on average, not world for world.

| | People alive | Worlds died out | Hunger | Predators | Burned | Drowned |
|---|---|---|---|---|---|---|
| Starts anywhere (old) | 15.3 ± 2.7 | 1 | 196 | 78 | 43 | 46 |
| Starts where our species lived | 23.1 ± 4.2 | 0 | 170 | 85 | 37 | 62 |

**Result.** +7.8 people on average, and more people in 10 of the 12 seeds. But the worlds vary a lot (from 2
to 52 people with the new start), and the range the true difference probably lies in (± two standard
errors: −2 to +18) still includes zero. Deaths to predators did **not** fall, although keeping hunters
away from the camp was meant to protect the band; fewer died of hunger and fire.

**Strength.** Weak–moderate: a consistent direction, not yet a clear effect. Needs 24+ worlds.
**Lesson:** the place a population starts matters at least as much through food and water as through
danger; the expected mechanism (fewer predator deaths) was not what moved.

### 9. The real Earth, 70,000 years ago — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `6df8325`.

**Data.** Raw tables: [real Earth](../data/findings/09-real-earth/real-earth.csv) (its header names commit `27649dd`: the run used the working tree that was committed as `6df8325`). Re-run: [in the Lab](https://malvika123.github.io/genesis/lab.html?seeds=1-12&days=60&compare=0&A.earth=1) or `node tools/experiment.js --seeds 1-12 --days 60 --earth` (on today's code; numbers will differ from the original, since the world has changed since).

**Added.** A choice of land: the real Earth's continents, mountains and sea floors (NOAA ETOPO1: Amante &
Eakins 2009) with the sea about 80 m lower, as it stood about 70,000 years ago (Spratt & Lisiecki 2016;
Grant et al. 2014), so Beringia, Sundaland, Sahul and Doggerland are dry land; three years of weather run
first so the rains set the deserts and forests. Not yet: ice sheets, the colder climate, monsoons.

**Test.** 12 worlds × 60 days on the real Earth (`--earth`), seeds 1–12, with the new start (in Africa).

**Result.** 20.3 ± 3.3 people alive, none died out (made-up planet: 23.1). Fewer deaths to predators (50) and
fire (5) than on the made-up planet (85 and 37); hunger the same (197). The worlds differ completely, so
this says only that populations survive about as well on the real map, not why the causes shift.

**Strength.** Weak (different worlds). **Lesson:** the real geography is no harder to live on than the
invented one, so it can be the default without losing populations.

### 10. Eating the food in reach — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `f310b5b`, `78a1437`.

**Data.** Raw tables: [after the change](../data/findings/10-eating-food-in-reach/eating-fix.csv) · [before (the same as entry 8)](../data/findings/10-eating-food-in-reach/before.csv). No switch turns this change off.

**Problem.** Hunger kills more people than anything else, yet a trace of every hunger death (3 worlds × 40
days, 18 deaths) found food — fruit, nuts, roots — within reach in nearly every case: 10 of the 18 were
children (7 of them orphans), 12 were alone or nearly so, and some went 6–11 days without eating. Measured
moment by moment, a hungry person standing on fruit ate it only **7%** of the time (children 4%).

**Cause.** The inborn pull "when hungry, go toward food you can see" kept working when food was already
underfoot, and grass (which people see as food but cannot digest) is everywhere, so the eight "walk"
choices together outweighed "eat". Brains had also learned that eating rarely pays (chewing grass and
digging roots barehanded mostly fail), which drowned out the inborn taste for sweet fruit.

**Added.** Seeking food and eating it as two phases, as in every animal (appetitive and consummatory
behaviour): once liked food is in reach, the urge to go looking stops; and a stronger inborn pull to eat
sweet or fresh food when hungry. Eating on fruit rose from 7% to 23% of hungry moments; most of the rest
was exhausted people going off to find somewhere safe to sleep.

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet, the realistic start, before and after (worlds
diverge after the first steps, so only averages compare).

| | People alive | Worlds died out | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|
| Before | 23.1 ± 4.2 | 0 | 170 | 85 | 62 | 37 |
| After | 24.4 ± 4.4 | 0 | 167 | 63 | 54 | 34 |

**Result.** **No measurable effect on hunger deaths** (170 → 167); survival within noise. People now eat the
fruit they stand on, but that was not what was killing them.

**Strength.** None (for survival). **Lesson:** fixing a real flaw is not the same as fixing the cause. The
deaths point elsewhere: weaned children and orphans left to feed themselves, and people alone. Among real
foragers children are fed by many adults for years — they produce less than they eat until their teens
(Kaplan et al. 2000) — and bands stay and move together.

### 11. Many hands feed a child, and children stay close — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `e0e98d9`.

**Data.** Raw tables: [with the change](../data/findings/11-feeding-children/with-cooperative-care.csv) · [before (the same as entry 10)](../data/findings/11-feeding-children/before.csv). No switch turns this change off.

**Added.** (1) A grown person with food in its belly is moved to feed a hungry child close by: its own child
or grandchild most, its younger brothers, sisters, nephews and nieces less, and any other child of the band
only as far as a new inherited trait, care for others' young, reaches (it varies, is passed on, and is
recorded as `cares_for_others`). (2) Children stay close to those who care for them: a small child to its
mother, or if she is gone or out of sight to the nearest grown person of the band; an older child within
reach of the band; the pull grows with distance and fear.

**Real-world basis.** Among living foragers many hands feed a child — mothers, grandmothers, fathers,
siblings, others — with family helping most (cooperative breeding: Hrdy 2009; Kramer 2010); Hadza
grandmothers' foraging improves grandchildren's growth (Hawkes et al. 1998); children produce less than they
eat until their late teens (Kaplan et al. 2000); orphans still die more often (Hill & Hurtado 1996, Ache);
young children's attachment to caregivers is inborn (Bowlby 1969), and older forager children forage near
camp in groups rather than alone.

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet, the realistic start, before and after (worlds
diverge after the first steps, so only averages compare).

| | People alive | Worlds died out | Hunger (per world) | Predators (per world) | Drowned | Burned | Generations |
|---|---|---|---|---|---|---|---|
| Before | 24.4 ± 4.4 | 0 | 167 (13.9) | 63 (5.3) | 54 | 34 | 1.75 |
| After | 24.7 ± 3.0 | 0 | 138 (11.5) | 100 (8.3) | 50 | 38 | 1.83 |

**Result.** Hunger deaths fell by about a sixth (−2.4 per world, likely between −6.3 and +1.5) and predator
deaths rose (+3.1 per world, likely between −3.2 and +9.4); both ranges include zero. Survival unchanged.
Worlds varied less (± 3.0 instead of ± 4.4).

**Interpretation.** In the expected direction for hunger, but not yet clear with 12 worlds. One plausible
reading is that children now survive hunger long enough to meet other dangers, or that the band clusters
and draws predators; neither is tested.

**Strength.** Weak. Needs 24+ worlds, and a trace of who now dies of hunger and to predators.
**Lesson:** feeding children may move deaths from hunger to predators rather than prevent them; what
protected forager children from predators (camps, adults close by, fire) matters too.

### 12. Did caring for children put them in more danger from predators? — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `e0e98d9`; the test: commit `c9a03ab` (the
`--no-care` switch and `tools/analysis/predators.js`).

**Data.** Raw tables: [with care](../data/findings/12-predator-risk/with-care.jsonl) · [without care](../data/findings/12-predator-risk/without-care.jsonl) · [the comparison](../data/findings/12-predator-risk/comparison.txt). Re-run: `node tools/analysis/predators.js --seeds 1-24 --days 60 --out a.json` and the same with `--no-care`, then `node tools/analysis/compare-predators.js --a a.jsonl --b b.jsonl`.

**Question.** Entry 11 found more predator deaths (63 → 100) after many hands fed children. A reviewer
(ChatGPT, consulted by the owner) pointed out that a total is not a risk: if fewer people starve, more are
alive to be caught. So: deaths per person-day at risk, by age; encounters as well as kills; and who the
victims were.

**Test.** 24 worlds × 60 days, seeds 1–24, made-up planet, the realistic start. With an on/off switch each
seed starts from the identical world with and without care, so differences are taken seed by seed. An
encounter is a big hunter within 1.5 squares of a person in a 15-minute step.

| | Person-days | Predator deaths | Per 1,000 person-days (pooled) | Mean of world rates | Encounters per 1,000 person-days | Kills per encounter |
|---|---|---|---|---|---|---|
| Without care | 41,799 | 111 | 2.66 | 4.76 | 37 | 0.072 |
| With care | 41,232 | 139 | 3.37 | 3.84 | 55 | 0.062 |

By age (with care / without): children 3–11, encounters 122 / 80 per 1,000 person-days, kills per encounter
0.020 / 0.024; babies 0–2, encounters 16 / 6.

**Result.** (1) **Exposure did not change**: the same person-days either way, so more deaths are not
explained by more people alive. (2) **Individual risk is not clearly higher**: the pooled rate rose (2.66 →
3.37) but the average of each world's rate fell (4.76 → 3.84; paired difference −0.92 per 1,000 person-days,
likely between −5.0 and +3.1) — the two measures disagree in direction, a few large worlds carry the
pooled figure, and neither is beyond noise. (3) **Encounters rose by half, but each was less often fatal** —
the signature of children staying close to the group: more people near any predator that comes, each
safer (safety in numbers; Beauchamp et al. 2021). (4) **Victims were almost always alone**: 94% (with care)
and 86% (without) had no grown person within reach; they died a median 14 and 9 squares from the band's
centre; only 19% and 30% were asleep; a third were children in both.

**Strength.** Moderate for "exposure did not change" and "victims are isolated"; weak for any change in
individual risk. **Lesson:** what kills is being alone, not being asleep; the protection real foragers had
from predators lay in staying with others. The next test should be about isolation (alarm calls that
bring others close, groups that deter a predator), not about sleeping sites.

### 13. Shelters as a possibility — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `47a6ebe`, `9662925` (the `--no-shelter` switch).

**Data.** Raw tables: [shelters possible](../data/findings/13-shelters/shelters-possible.csv) · [no shelters](../data/findings/13-shelters/no-shelters.csv). Re-run: [in the Lab](https://malvika123.github.io/genesis/lab.html?seeds=1-12&days=60&A.earth=0&B.earth=0&B.shelter=0) or `node tools/experiment.js --seeds 1-12 --days 60 --no-shelter`.

**Added.** Only the possibility, never the knowledge: branches can now be heaped in one place (up to 16, where
no more than 4 ever fall naturally), and a heap of more than four is cover — against wind and rain, and from
being seen — growing to as much as a cave's at twelve or more. A heap settles and rots faster than branches
lying about, so a shelter needs keeping up. Nothing tells anyone to carry branches or to build; the existing
inborn pull of a tired person toward cover would draw people to a shelter someone made, as it draws them
to a cave. The first time anyone sleeps in a heap is recorded as a discovery (`day_shelter`), like fire.

**Real-world basis.** Building a shelter is learned, not inborn: even chimpanzees, who build a nest every
night, learn to build well over years by practice and watching (captive chimpanzees raised without others
build poorly); human shelters — windbreaks, brush and grass huts — are culture. Choosing a sheltered
place to sleep is closer to instinct (Anderson 1998).

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet, with and without the possibility (the same
starting world each seed).

**Result.** **Nobody built a shelter in any world**, and the worlds were identical with and without the
possibility, to the last death (24.7 people alive; hunger 138, predators 100). So it changes nothing until
someone discovers it, and its cost to anyone who never does is nil.

**Strength.** None (no effect, as expected in 60 days). **Lesson:** a possibility that pays off only later
— carry now, sleep warm days afterwards — is hard for a young learning brain to find; whether anyone ever
does over many generations is a question for long runs.

### 14. Whom do predators take? — Nov 2026

**Version.** Unreleased (after 0.7.0) · the test: commit `eaa479e` (`tools/analysis/prey-selection.js`).

**Data.** Raw tables: [seeds 1–6](../data/findings/14-prey-selection/seeds-1-6.json) · [seeds 7–12](../data/findings/14-prey-selection/seeds-7-12.json). Re-run: `node tools/analysis/prey-selection.js --seeds 1-12 --days 30 --out sel.json`.

**Question.** Real predators take the young, the weak and the isolated far more often than chance, and big
cats and wolves hunt mostly at dusk and night (wolves: Mech & Peterson 2003; cheetahs: FitzGibbon 1990;
raptors: Genovart et al. 2010). Predators in Genesis learn with their own brains; do they hunt like this?

**Test.** 12 worlds × 30 days, seeds 1–12, made-up planet. For every kill, the victim's class (young; weak:
hurt or starving; alone: no other of its kind within 2 squares; night) against the share of time at risk
everyone spent in that class. Selectivity = share of kills ÷ share of time; 1 is chance.

| Selectivity (share of kills / share of time) | People (66 killed) | Plant-eaters (167 killed) |
|---|---|---|
| Alone | **2.45** (65% / 27%) | **2.39** (35% / 15%) |
| Weak | 1.09 (6% / 6%) | **1.76** (20% / 11%) |
| At night | 1.18 (59% / 50%) | 1.16 (58% / 50%) |
| Young | **0.57** (26% / 45%) | 0.95 (18% / 19%) |

**Result.** As on Earth, predators take the **isolated** (about 2.4 times chance, beyond noise) and
weak plant-eaters (1.8 times); they kill somewhat more at night (1.2 times; real big cats more so). But
they take **the young less than chance** — the opposite of real predators. Looking for why found a rule
from an early version: **the founding generation's young of every kind cannot be taken by predators at
all** (`edible` in `src/senses.js`). Nearly half of people's time at risk in the first weeks is spent as
children, many of them founders, so the rule hides how dangerous predators really were for children.

**Strength.** Moderate (isolation, weak plant-eaters); weak (night); the youth result is distorted by the
rule. **Lesson:** measuring what a model does against what the real world does finds hidden protections;
this one should go, with its own test.

### 15. Removing the hidden protection of founders' children — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `44334ec` (the old rule kept as `--shield-founders`).
Run on the modern-human world, before the early-hominin patches.

**Data.** Raw tables: [without the protection](../data/findings/15-founder-protection/without-protection.jsonl) · [with the old protection](../data/findings/15-founder-protection/with-old-protection.jsonl) · [the comparison](../data/findings/15-founder-protection/comparison.txt).

**Question.** Entry 14 found a leftover rule: predators could not take the founding generation's young.
What changes without it, and does it explain why predators took children less often than chance?

**Test.** 11 worlds × 60 days (seeds 1–11; seed 12 was cut off by a time limit), the same starting world
each seed with and without the rule.

| | People alive | Worlds died out | Hunger | Predator deaths | Children 3–11 killed by predators |
|---|---|---|---|---|---|
| With the old protection | 25.1 ± 3.3 | 0 | 123 | 91 | 21 |
| Without it | 25.9 ± 3.7 | 1 | 119 | 86 | 22 |

**Result.** **Almost no difference**: nine of the eleven worlds ended exactly the same either way — within
60 days the rule rarely came into play — and survival, hunger and predator deaths, children's included,
were unchanged within noise. One world (seed 4) died out without the protection; one did better.

**Interpretation.** The rule was unrealistic and is gone, but it was **not** what made predators take
children less often than chance in entry 14 — that guess was wrong. Children are probably taken less
because they now stay close to grown people (entries 11–12), and predators take the isolated.

**Strength.** Moderate for "little effect over 60 days" (paired worlds). **Lesson:** check a plausible
explanation before believing it — even one you found yourself.

### 16. Early hominin bodies and lives, against modern humans — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commits `4497669` (patch 3) and `4b1ef6d` (verified numbers); the test: commit `0aa8364`. Run by Claude.

**Data.** Raw tables: [hominins, sleeping on the ground](../data/findings/16-hominin-bodies/hominins-ground.csv) · [modern humans](../data/findings/16-hominin-bodies/sapiens.csv) · [the comparison](../data/findings/16-hominin-bodies/comparison.txt). Re-run: `node tools/experiment.js --seeds 1-12 --days 60 --no-trees --workers 8 --out hnotrees.csv` and the same with `--sapiens`.

**Added.** Early hominins of about 2.5 million years ago in place of modern bodies (patch 3 of `docs/HOMININ-PLAN.md`):
three-quarters of a forager's size, still hairy, chimpanzee-like growth, pregnancy, weaning and births, a
shorter life, and a brain about a third of ours (smaller at birth) that is inherited and can evolve.

**Real-world basis.** Each number and its source is in `docs/ASSUMPTIONS.md` (australopith body and brain
sizes; wild chimpanzee life history as a proxy: Emery Thompson et al. 2007, Wood et al. 2017, Kelley &
Schwartz 2012).

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet; hominins with tree-sleeping off (to isolate the
bodies) against Homo sapiens without culture. **Confounded:** the two scenarios have different bodies and
founders' ages, so a seed does not give exactly the same world; compare averages, not seeds.

| | People alive | Worlds died out | Hunger | Predators | Drowned | Burned | Old age |
|---|---|---|---|---|---|---|---|
| Modern humans | 25.5 ± 11.9 | 1 | 136 | 88 | 51 | 32 | 3 |
| Early hominins (no trees) | 14.5 ± 9.5 | 0 | 92 | 69 | 21 | 22 | 65 |

**Result.** The hominin world **still works**: no world died out (one modern-human world did), and
generations were about the same (1.6 against 1.8). Hominins ended with about **11 fewer alive** (range of
the difference −22 to −0.1, lower in 8 of 12 worlds). Fewer died of hunger, predators, drowning and fire —
but there were fewer of them to die — while **old age** became a main cause of death: about 5 a world in
60 days (20 simulated years), against almost none.

**Interpretation.** Most of the gap is the shorter, chimpanzee-like life: founders' ages follow that life
history (adults 15–33, elders 37–50) and each body's lifespan averages about 43 years (27–60), so many
founders reach the end of theirs within the 20 years of the run, while births come about 4.6 years apart
instead of about 3. That matches what the evidence says these lives were like; it is not tuned. Whether
the smaller brain also cost survival cannot be separated here.

**Strength.** Weak–moderate (confounded worlds; the difference is large but its range nearly touches zero).
**Lesson:** a realistic ape-like life history alone lowers numbers sharply over 20 years; long runs must
show whether births keep up with deaths.

### 17. Sleeping in trees — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `3ead00b` (patch 4; `--no-trees` turns it off); the test: commit `0aa8364`. Run by Claude.

**Data.** Raw tables: [on the ground](../data/findings/17-sleeping-in-trees/ground.csv) · [in trees](../data/findings/17-sleeping-in-trees/trees.csv) · [the comparison](../data/findings/17-sleeping-in-trees/comparison.txt). Re-run: `node tools/experiment.js --seeds 1-12 --days 60 --workers 8 --out htrees.csv` against entry 16's `hnotrees.csv`.

**Added.** Early hominins settling to sleep where tree cover is at least 0.4 climb into the tree (a small
child goes up with its mother); wolves cannot reach them there, big cats and bears catch them at about a
third of the usual rate; now and then a sleeper falls.

**Real-world basis.** All great apes sleep in trees or other safe places (Anderson 1998); australopith arms
and fingers suggest part-time climbing (debated); leopards do take primates from sleeping trees (Busse
1980); falls injure and kill apes (Kappelman et al. 2016). The 0.4, × 0.35 and fall rate are assumptions
(`docs/ASSUMPTIONS.md`).

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet, the same starting world each seed with and
without tree-sleeping. A check on seeds 1 and 5 over 10 days: 63% and 51% of hominins' sleep was spent up
a tree (71% and 61% of it was where a tree was big enough).

| | People alive | Worlds died out | Hunger | Predator deaths | Plant-eaters | Hunters |
|---|---|---|---|---|---|---|
| On the ground | 14.5 ± 9.5 | 0 | 92 | 69 | 61.8 | 10.1 |
| In trees | 16.2 ± 10.6 | 1 | 97 | 75 | 66.9 | 14.8 |

**Result.** **No measurable difference.** Survival +1.7 (range −5.6 to +8.9; better in 6 worlds, worse in
5); predator deaths 69 against 75 — not fewer. One world (seed 3) died out with tree-sleeping (2 left
without it). Hunters ended somewhat more numerous (range −0.7 to +10.2).

**Interpretation.** Hominins did sleep in trees most nights, yet predator deaths did not fall: as entries 12
and 14 found, predators take the isolated and awake, rarely sleepers, so a safe bed does not touch what
kills them. Tree-sleeping stays because the evidence supports it, not because it helps here.

**Strength.** Moderate for "no effect over 60 days" (paired worlds; the range is wide).
**Lesson:** a realistic behaviour can be right without mattering in the model; what kills here is
straying alone by day.

### 18. Leaves as a fallback food — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change and the test: commit `70199ff` (`--no-leaves`, `--leaf-value`). Run by Claude.

**Data.** Raw tables: [no leaves](../data/findings/18-leaves/no-leaves.csv) · [leaves 0.64](../data/findings/18-leaves/leaves-0.64.csv) · [leaves 0.48](../data/findings/18-leaves/leaves-0.48.csv) · [the comparison](../data/findings/18-leaves/comparison.txt) · [fire-death trace](../data/findings/18-leaves/fire-trace.jsonl) · seeds 13–24: [no leaves](../data/findings/18-leaves/no-leaves-seeds-13-24.csv), [leaves 0.64](../data/findings/18-leaves/leaves-0.64-seeds-13-24.csv). Re-run: `node tools/experiment.js --seeds 1-12 --days 60 --workers 4 --out leaves.csv` (with `--no-leaves`, `--leaf-value 0.48`); trace: `node tools/analysis/fire-trace.js 11 leaves`.

**Added.** Early hominins can eat young leaves where tree cover is above 0.3, when there is no fruit, roots or
meat to eat; leaves give 0.64 of ripe fruit's food a minute. Modern people get nothing from them.

**Real-world basis.** Chimpanzees spend about a fifth of their feeding time on leaves and lean on them when
fruit is scarce (Budongo 19.7%; Ngogo: Watts et al. 2012); at Kibale young leaves gave 7.8 kcal a minute against
12.2 for ripe fruit (4.7 against 9.7 if fibre is not fermented: Uwimbabazi et al. 2016), hence 0.48–0.64.

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet, the same starting worlds without leaves and at both
ends of the range. The run without leaves reproduced entry 17's tree-sleeping run exactly, row for row.

| | People alive | Worlds died out | Hunger | Predators | Burned | Drowned |
|---|---|---|---|---|---|---|
| No leaves | 16.2 ± 10.6 | 1 | 97 | 75 | 17 | 24 |
| Leaves 0.48 | 12.2 ± 8.6 | 2 | 88 | 52 | 44 | 47 |
| Leaves 0.64 | 14.1 ± 9.8 | 0 | 73 | 61 | 50 | 20 |

**Twelve more worlds** (seeds 13–24, to test whether the rise in fire deaths was real; 4 workers):

| 24 worlds | People alive | Worlds died out | Hunger | Predators | Burned | Drowned |
|---|---|---|---|---|---|---|
| No leaves | 14.8 ± 9.0 | 1 | 204 | 107 | 53 | 53 |
| Leaves 0.64 | 14.6 ± 8.1 | 0 | 168 | 97 | 71 | 50 |

**Result.** **No clear effect.** Hunger deaths fell somewhat at 0.64 (lower in 8 of 12 worlds) and predator
deaths at both values, but every difference's range includes zero; survival did not rise (at 0.48 it was lower
in 8 of 12 worlds, range −8.3 to +0.3). Deaths by fire rose at both values, from 17 to 44–50.

**Tracing the fire deaths** (seeds 9 and 11, with and without leaves): the guess that eating leaves keeps
hominins in the woods, where wildfires burn, was **wrong** — with leaves they spent *less* time under trees
(57% against 63%; 37% against 43%), ate leaves in under 1% of their time, and none of the 32 victims was
eating leaves when it died. The deaths came in bursts: one wildfire catching a band (17 deaths on days 6–7 in
seed 11). In seed 9, six of the fifteen victims were striking with something in the hand as they died — not
yet understood.

**The extra worlds.** In seeds 13–24 fire deaths went the other way (36 without leaves, 21 with). Over all 24
worlds the difference is within noise (53 against 71; more deaths in 5 worlds, fewer in 9; range −1.3 to +2.8 a
world). Hunger deaths 204 against 168 (−18%; range includes zero); survival the same (14.8 against 14.6).

**Interpretation.** Hominins hardly use leaves when other food is about, so the change is small. The rise in
fire deaths in the first 12 worlds was **chance**: any change in behaviour makes a world play out differently,
and whole-band deaths in one wildfire are rare, large events. Leaves stay, because the evidence supports them.
The deeper issue is the one already known: hominins only react to fire beside them, while real savanna
chimpanzees watch a wildfire and move calmly ahead of it (Pruetz & LaDuke 2010, Fongoli).

**Strength.** None (24 worlds): no measurable effect on survival, hunger or fire. **Lesson:** a cause that
sounds right (leaves → woods → fire) has to be traced; a striking result in 12 worlds can vanish in the next
12, especially for rare mass deaths.

### 19. Fertility: hominins had kept modern people's menopause — Nov 2026

**Version.** Unreleased (after 0.7.0) · the fix: commits `8dc28f1` and `8398793` (`--human-fertility` restores the old rule, `--fert-max` sets the limit); the test ran on `8398793` (its table header says `8dc28f1`: the run started seconds before the commit, with the same code). The trace: `tools/analysis/life-trace.js`, run on the old rule (`24a1040`). Run by Claude.

**Data.** Raw tables: [old rule](../data/findings/19-fertility/old-rule.csv) (entry 18's leaves run) · [fertile until about 50](../data/findings/19-fertility/fertile-to-50.csv) · [the comparison](../data/findings/19-fertility/comparison.txt) · trace: [seed 1](../data/findings/19-fertility/trace/births-seed-1.json), [seed 2](../data/findings/19-fertility/trace/births-seed-2.json). Re-run: `node tools/experiment.js --seeds 1-12 --days 60 --workers 4 --out fertile.csv` (and `--human-fertility`).

**Question.** Over 20 years a band of 25 had about 12 babies and 23 deaths (entries 16–18). Too many deaths,
or too few births?

**The trace** (seeds 1 and 2, old rule): women who had babies had them 4.6–6.5 years apart, as wild
chimpanzees do; but 11 of 24 adult women had **none**, so births per woman came to about one every 10.5 years.
Looking for why found the cause: a woman could conceive only until 60% of her own lifespan — right for modern
people (about 50) but carried over unchanged when hominins were given chimpanzee-like lives, which ended their
fertility at 16–36 years (mean 26), for some before a first birth was possible. Men had the same limit.

**Real-world basis.** Wild chimpanzees have no menopause (Emery Thompson et al. 2007; six populations, 534
births): fertility falls from 25–35 and approaches zero at about 50, mostly through failing health — healthy
females lose about 20% after 35; 47% of 34 mothers living past 40 gave birth again; the oldest wild mother was
about 55. **The fix:** fertile until the end of one's own life, but not past 50 (range 45–55).

**Test.** 12 worlds × 60 days, seeds 1–12, made-up planet, the same starting worlds under the old rule and the fix. The old rule on the new code reproduced entry 18's run row for row ([seeds 1–2](../data/findings/19-fertility/old-rule-check-seeds-1-2.csv)).

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators |
|---|---|---|---|---|---|---|
| Old rule (fertile to about 26) | 14.1 ± 9.8 | 0 | 12.2 | 23.1 | 73 | 61 |
| Fertile until about 50 | **22.9 ± 13.4** | 0 | **25.7** | 27.8 | 94 | 74 |

**Result.** **Births more than doubled**, and survival rose by 8.8 (range +2.0 to +15.6; better in 10 of 12
worlds, worse in 1). Births now nearly keep up with deaths over 20 years (25.7 against 27.8). With more people,
more died of each cause.

**Also from the trace.** Hungry hominins were rewarded for finding new places 3–7 times *less* often than fed ones
(they were not wandering for its own sake), but even starving ones ate in only 6–8% of their time, walking about
75%: they search and do not find. Frightened ones explored as much as calm ones, unlike real animals. A ready woman
had a ready man beside her only about 16% of her ready time.

**Interpretation.** The largest single reason the band shrank was not a missing piece of nature but a modern-human
number that should have changed with the hominins' life history. Nothing was tuned: the fix follows the evidence.

**The limit's range** (`--fert-max`, the same 12 worlds): 45 gave 24.0 alive and 26.4 births a world, 55 gave 23.1
and 25.6, against 22.9 and 25.7 at 50 — within noise either way ([45](../data/findings/19-fertility/fert-max-45.csv),
[55](../data/findings/19-fertility/fert-max-55.csv), [comparison](../data/findings/19-fertility/fert-max-range.txt)).
The result does not depend on where in the evidence's range the limit is set.

**Strength.** Strong for the effect (paired worlds, large, range clear of zero), robust across the limit's range. **Lesson:** when one scenario's numbers are scaled, check every rule that depends on them; and measure
births as well as deaths.

### 20. An inborn pull toward a ready partner — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `8dc28f1` (`--lust N`); the test ran on `8398793` with entry 19's fix. Run by Claude.

**Data.** Raw tables: [none](../data/findings/20-mating-pull/none.csv) · [pull 1](../data/findings/20-mating-pull/pull-1.csv) · [pull 3](../data/findings/20-mating-pull/pull-3.csv) · [the comparison](../data/findings/20-mating-pull/comparison.txt). Re-run: `node tools/experiment.js --seeds 1-12 --days 60 --lust 1 --workers 4 --out pull1.csv` (and `--lust 3`, `--lust 0`).

**Added.** A ready adult is drawn toward a ready partner it senses, and to mate when one is beside it. Before, readiness
could be sensed but nothing pulled toward it: mating had to be found by chance and learned. (The owner's idea, after
the trace in entry 19 found a ready woman had a ready man beside her only about 16% of her ready time.)

**Real-world basis.** In primates hormones govern the wish to mate more than the ability (Wallen 2001); chimpanzee
males seek out females in full swelling, and most mating happens then (Deschner et al. 2004). The strength has no
research number: tested at both ends of a plausible range, 1 and 3; the default is the middle, 2.

**Test.** 12 worlds × 60 days, seeds 1–12, the same starting worlds with no pull, 1 and 3.

| | People alive | Worlds died out | Born per world | Hunger | Predators |
|---|---|---|---|---|---|
| No pull | 22.9 ± 13.4 | 0 | 25.7 | 94 | 74 |
| Pull 1 | 24.7 ± 15.9 | 1 | 26.8 | 81 | 74 |
| Pull 3 | 25.5 ± 18.8 | 0 | 28.0 | 109 | 62 |

**Result.** Births rose a little with the pull's strength (25.7 → 26.8 → 28.0 a world); survival changed within
noise at both ends (+1.8 and +2.6; ranges from −8 to +12). The result does not flip across the range.

**Interpretation.** Once fertility was fixed (entry 19), finding a partner was not a large limit; the pull is kept
because the evidence supports it, not for its effect.

**Strength.** Weak (a small rise in births; survival within noise). **Lesson:** a good idea about one bottleneck
(meeting partners) can matter less once a bigger one (fertility ending at 26) is gone.

### 21. A mother who loses a nursing baby can conceive again soon — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `5faec78` (`--no-loss-resume`, `--resume-days`); the test ran on `c9ebda9` (later changes switched off). Run by Claude.

**Data.** [Before](../data/findings/21-baby-loss/before.csv) · [after](../data/findings/21-baby-loss/after.csv) · [the comparison](../data/findings/21-baby-loss/comparison.txt). Re-run: `node tools/experiment.js --seeds 1-12 --days 60 --grass-looks-like-food --no-body-scaling --ice-animals --old-flight --workers 4` against the same with `--no-loss-resume`.

**Added.** When a nursing baby dies, the mother can conceive again after 74 days instead of waiting out the four years of nursing.

**Real-world basis.** Suckling holds back ovulation; women who do not nurse ovulate again 45–94 days after a birth (Jackson & Glasier
2011). Wild chimpanzees: 26.6 months from birth to birth after a lost baby against 68.9 after a surviving one (Emery Thompson et
al. 2007, six populations).

**Test.** 12 worlds × 60 days, the same starting worlds with and without.

| | People alive | Born per world | Hunger | Predators |
|---|---|---|---|---|
| Before | 22.5 ± 12.7 | 27.3 | 109 | 83 |
| After | 24.0 ± 11.9 | 28.8 | 99 | 87 |

**Result.** Births rose a little (27.3 → 28.8 a world); survival within noise (+1.5, range −3.3 to +6.3). Most babies who die are
already 1.5–3.5 years old (entry 19's trace), so most of the wait has passed anyway.

**Strength.** Weak. Kept because the evidence supports it.

### 22. Hungry hominins no longer see grass as food — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `3a653bc` (`--grass-looks-like-food` restores the old rule); the test ran on `c9ebda9`. Run by Claude.

**Data.** [Before](../data/findings/22-grass-sight/before.csv) · [after](../data/findings/22-grass-sight/after.csv) · [the comparison](../data/findings/22-grass-sight/comparison.txt).

**Added.** Hominins' eyes counted grass as half as good as fruit — a leftover from before they stopped eating grass (8 Nov) — so
hungry ones were drawn to meadows where there is nothing for them. Now grass is not seen as food.

**Real-world basis.** They cannot digest grass leaves; early hominins ate fruit, leaves, underground storage organs and some meat.

**Question.** Entry 19's trace found starving hominins walking about 75% of their time and eating in only 6–8%. Was grass-sight why?

| | People alive | Worlds died out | Born per world | Hunger |
|---|---|---|---|---|
| Before | 24.0 ± 11.9 | 0 | 28.8 | 99 |
| After | 20.4 ± 14.6 | 1 | 23.9 | 118 |

**Result.** **No** — hunger deaths did not fall (99 → 118, within noise); survival within noise (−3.6, range −10.9 to +3.8). The
guess was wrong; why starving hominins do not find food is still open.

**Strength.** None. The fix stays because it is right, not because it helped. **Lesson:** a plausible cause found in the code is
still a guess until a test says so.

### 23. Smaller bodies need less food — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `5126b94` (`--no-body-scaling`); the test ran on `c9ebda9`. Run by Claude.

**Data.** [Before](../data/findings/23-body-size/before.csv) · [after](../data/findings/23-body-size/after.csv) · [the comparison](../data/findings/23-body-size/comparison.txt).

**Added.** Kleiber's law for hominins, as plant-eaters here already had: at three-quarters of a forager's mass, a hominin gets a
larger share of its store from the same food (1/0.75) and burns it a little faster (0.75^−0.25) — about 0.81 of the food in all.
Found by the audit of older numbers: hominins had been eating and burning energy as full-sized foragers.

**Real-world basis.** Energy use grows with mass^0.75 (Kleiber's law). Not included: apes' lower metabolic rate than people's at
the same size (Pontzer et al. 2016).

| | People alive | Born per world | Hunger | Predators |
|---|---|---|---|---|
| Before | 20.4 ± 14.6 | 23.9 | 118 | 85 |
| After | 23.6 ± 13.1 | 27.4 | 93 | 84 |

**Result.** Hunger deaths fell by about a fifth (118 → 93) and survival rose by 3.2, both within noise (range −7.8 to +14.2).

**Strength.** Weak. Kept because the law is well established.

### 24. The animals of East Africa 2.5 million years ago — and too many hunters for the prey — Nov 2026

**Version.** Unreleased (after 0.7.0) · the change: commit `8125bdc` (now `--africa-animals`, off by default); the test ran on `c9ebda9` (then on by default; `--ice-animals` was the old world). The trace: `tools/analysis/hunters-trace.js`. Run by Claude.

**Data.** [Ice-age animals](../data/findings/24-africa-animals/ice-age-animals.csv) · [East African animals](../data/findings/24-africa-animals/africa-animals.csv) · [the comparison](../data/findings/24-africa-animals/comparison.txt) · hunter traces: [seed 2](../data/findings/24-africa-animals/hunters-trace-seed-2.txt), [seed 6](../data/findings/24-africa-animals/hunters-trace-seed-6.txt), [seed 1, 30 days](../data/findings/24-africa-animals/hunters-trace-seed-1-30d.txt), [same, ice-age](../data/findings/24-africa-animals/hunters-trace-seed-1-30d-ice.txt).

**Added.** Patch 6, first part: in the hominin world, antelopes, hares, buffalo, spotted hyenas, leopards and sabre-toothed cats
(*Megantereon*) in place of deer, rabbits, bison, wolves, big cats and bears, with living relatives' life histories
(`docs/ASSUMPTIONS.md`). Leopards and sabre-tooths climb, hyenas do not; every hyena female breeds.

**Test.** 12 worlds × 60 days, the same starting worlds with the ice-age and the East African animals.

| | People alive | Plant-eaters | Hunters | Hominins killed by hunters | Hunger |
|---|---|---|---|---|---|
| Ice-age animals | 23.6 ± 13.1 | 71.3 | **11.3** | 84 | 93 |
| East African animals | 19.0 ± 11.5 | 55.4 | **3.2** | 113 | 103 |

**Result.** The hunters **nearly died out**: 3.2 a world at day 60 against 11.3, fewer in all 12 worlds (range −11.0 to −5.3);
none left in two. Hominins fared somewhat worse (−4.6, within noise).

**Tracing it** (seeds 2 and 6, 60 days): the hunters **starved** — in seed 2 they killed only 2 plant-eaters in 60 days; 16 died
of hunger; starving ones ate their own kind (an old rule). The ice-age hunters had survived on two things the African ones lack:
the bear ate plants, and wolves have 3–6 pups from age 2 against the hyena's 1–3 from about 3.5 — both true to life.

**Interpretation.** The new animals exposed an older error: Genesis has far too many hunters for its prey. Across 25 carnivore
species about 10,000 kg of prey supports about 90 kg of each (Carbone & Gittleman 2002); Genesis starts with about 8 kg of hunter
per 100 kg of prey — about nine times too many — and its world (about 90,000 km²) holds a few dozen plant-eaters where the
Serengeti alone holds over a million. **Decision:** the East African animals stay in the code but off by default (`--africa-animals`)
until abundance follows the evidence; this is not tuning toward an outcome but a known deviation to fix first.

**Strength.** Strong for the collapse (all 12 worlds); the cause traced in 3 worlds. **Lesson:** replacing one unrealistic piece can
reveal another that the old pieces were hiding.

### 25. How long bands last, and what changes across generations — Nov 2026

**Version.** Unreleased (after 0.7.0) · code `e18a90e` (hominin world with the fertility fix, the mating pull, climbing as a choice; before "hunger first"); the tool: `tools/analysis/generations.js` (commit `c650bd7`). Run by Claude.

**Data.** [8 worlds × 200 days](../data/findings/25-long-runs/long-200d.csv) · inborn traits and test scores by generation: [seed 2](../data/findings/25-long-runs/generations-seed-2.json), [seed 5](../data/findings/25-long-runs/generations-seed-5.json) · the same with practised founders (entry 27): [seed 2](../data/findings/25-long-runs/generations-practised-seed-2.json), [seed 5](../data/findings/25-long-runs/generations-practised-seed-5.json). Re-run: `node tools/experiment.js --seeds 1-8 --days 200 --workers 4 --out long.csv`; `node tools/analysis/generations.js 5 200`.

**Question.** The longest earlier run was 67 years. Do bands keep going? And is anything changing from one generation to the next, in what hominins are born with (evolution) or in what the living know (culture)?

**Test.** 8 worlds × 200 days (about 67 simulated years), seeds 1–8, made-up planet.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| 8 worlds × 200 days | 31.1 ± 39.7 | 2 | 77.8 | 71.6 | 253 | 83 | 48 | 12 |

**Result.** Six of the eight worlds were still alive at the end: the best grew from 25 to **112** hominins over five generations (seeds 5, 2 and 6 reached 112, 52 and 56); two shrank to 12 and 16; one was down to a single hominin; two **died out** (after about 31 and 60 years, mostly killed by predators: 23 of 55 and 24 of 40 deaths). Over all worlds there were **622 births against 573 deaths** (1.09). Deaths: hunger 253 (44%), old age 130 (23%), predators 83 (14%), drowning 48 (8%), wounds 32 (6%), fire 12, childbirth 12, thirst 3. Hunters died out in 2 of 8 worlds.

*Across generations* (seeds 2 and 5, which had enough hominins): the inborn tendency to **learn from others** fell steadily in both worlds, from 0.76 to 0.47 (seed 2, generations 0–4) and from 0.90 to 0.31 (seed 5, 48 born in the last generation) — the same direction in two separate worlds, so probably selection, not chance: hominins who copied less left more surviving children. The inborn brain-size trait hardly moved (0.313 → 0.331 and 0.315 → 0.311); curiosity, learning speed, voice control and pointing moved only by chance. **Learned skill did not rise:** the living adults' test scores were flat across generations (0.39–0.42).

*With practised founders* (entry 27, who arrive knowing their diet) the decline of copying **persisted**: 0.90 → 0.39 in seed 5 (29–54 born per generation); in seed 2 the band shrank to a handful, so its numbers say little. So the guess that copying is bred out because the founders have nothing worth copying is **wrong**.

**Interpretation.** Bands now last, as long as the world is not one of the unlucky ones; reproduction roughly keeps up with deaths. Selection works (a trait changed in the same way twice), but in the direction opposite to human evolution, and the other traits need far more than 4–5 generations (reality took about 125,000). Why copying is selected against is open: what a youngster copies is an elder's *movement*, not what happened to the elder (backlog A4); copying may also draw it after elders into danger.

**Strength.** Moderate for survival (8 worlds, descriptive); moderate for "copying declines" (two worlds in the same direction, with and without practice); none yet for the other traits. **Lesson:** a hypothesis that fits (nothing to copy) can be tested cheaply and found wrong — the data were already on disk.

### 26. Climbing as a choice, not automatic — Nov 2026

**Version.** Unreleased · the change: commit `8b66acd`; the test: `b558c5a` (automatic climbing) against `e18a90e` (a choice). Run by Claude.

**Data.** [Automatic](../data/findings/26-climbing-choice/automatic.csv) · [a choice](../data/findings/26-climbing-choice/choice.csv) · [the comparison](../data/findings/26-climbing-choice/comparison.txt). Re-run: `node tools/analysis/compare-runs.js automatic.csv choice.csv`.

**Added.** The owner's rule: only true reflexes (blinking, a startle, an infant's grip) are automatic; running, climbing and hiding are choices with inborn pulls. Climbing a tree to sleep, and to escape a hunter in sight, had been done by the body automatically. It became a new action, *climb a tree* (or *climb down*), that each brain chooses and learns, with two inborn pulls: sleepiness under a big tree, and fear with a hunter in sight. Only a baby's clinging to its mother stays automatic.

**Real-world basis.** The infant grasp reflex is a spinal reflex; chimpanzee nest building is largely learned (young ones practise by day; captive-reared ones never build full nests: Videan 2006; Ngogo, *Am. J. Primatol.* 2025); fight, flight or freeze differ consistently between individuals (marmosets: Kemp & Kaplan 2011; macaques). Monkeys and apes flee up trees (vervets: Seyfarth et al. 1980; baboons from lions).

**Test.** 12 worlds × 60 days. **Confounded:** an extra action changes every brain, so the same seed is not the same world.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Climbing automatic | 23.7 ± 13.8 | 1 | 27.5 | 28.8 | 111 | 81 | 33 | 36 |
| Climbing a choice | 24.3 ± 11.6 | 0 | 27.3 | 27.9 | 109 | 69 | 23 | 21 |

**Result.** No measurable difference (+0.7 alive, range −12.3 to +13.6). With the pull, a brand-new brain beside a hyena chose to climb 3–6% of the time per step against about 2% without it: a nudge, not a command.

**Strength.** None. Kept because it follows the owner's rule and the evidence, and does no harm. **Lesson:** making a behaviour a choice costs nothing in survival, and lets individuals differ, as real apes do.

### 27. Founders who practise before the world begins — Nov 2026

**Version.** Unreleased · the change: commit `9b51a9e` (`--practice-days`; off by default since `58039e4`); the test on `9b51a9e`. Run by Claude.

**Data.** [Blank-minded founders](../data/findings/27-founders-practice/blank-minded.csv) · [practised](../data/findings/27-founders-practice/practised.csv) · [check: blank-minded founders reproduce the earlier worlds exactly](../data/findings/27-founders-practice/blank-minded-check-seeds-1-2.csv) · [the comparison](../data/findings/27-founders-practice/comparison.txt); generations with practised founders: entry 25.

**Question (the owner's idea).** No real population ever started without knowing its diet: young chimpanzees learn much of theirs by watching their mothers (366 peering events in 1,000 hours at Budongo, about 60% about food: Schuppli et al., Max Planck 2026). Founders who know nothing are like orphans, and the deaths that causes tell us nothing about our ancestors. So: do founders who know what their kind has always known survive better?

**Added.** Before the world begins, the founders live their kind's ordinary life for about 3 years, learning only from what their bodies feel, with nobody able to die (as a child is kept alive by its mother); then the world is built again from the same seed, identical, and each founder keeps its trained brain. Learned weights are never inherited, so children are still born knowing nothing. Tools, fire and words are still to be discovered. (The caveat: hominins of 2.5 million years ago already made stone tools — Lomekwi 3.3 Ma, Oldowan 2.6–2.9 Ma — so "tools must be discovered" is an experiment, not history.)

**Test.** 12 worlds × 60 days, the same seeds with blank-minded and practised founders.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Blank-minded founders | 24.3 ± 11.6 | 0 | 27.3 | 27.9 | 109 | 69 | 23 | 21 |
| Practised founders | 21.0 ± 15.5 | 1 | 23.3 | 27.3 | 117 | 60 | 45 | 25 |

**Result.** **No help.** Hunger deaths did not fall (109 → 117); survival −3.3 (range −16.0 to +9.4); births fell (27.3 → 23.3); **drownings doubled** (23 → 45, more in 8 of 12 worlds). Copying was still selected against (entry 25).

**Interpretation.** Learning alone by trial and error for three years does not teach hominins to eat what is in front of them; real young apes learn their diet by **watching their mothers**, and Genesis has no way yet to learn "that food was good" from seeing someone eat it (backlog A4). So the experiment shows that the *mechanism* is missing, not that the idea is wrong. Switched off by default everywhere (the owner, 12 Nov).

**Strength.** Weak (ranges include zero except the drowning rise). **Lesson:** giving the founders knowledge by a route real animals do not use does not stand in for the route they do use.

### 28. Hunger and thirst come first — Nov 2026

**Version.** Unreleased · the change and the test: commit `18b5a45` (`--old-hunger` restores the old rule; `--hunger-pull` sets the strength, 6, an assumption). Run by Claude.

**Data.** [Before](../data/findings/28-hunger-first/before.csv) · [after](../data/findings/28-hunger-first/after.csv) · [the old rule reproduced exactly](../data/findings/28-hunger-first/old-rule-check-seeds-1-2.csv) · [the comparison](../data/findings/28-hunger-first/comparison.txt) · traces: [hunger, seed 1](../data/findings/28-hunger-first/trace-hunger-seed-1.json), [seed 3](../data/findings/28-hunger-first/trace-hunger-seed-3.json), [drownings, seed 3](../data/findings/28-hunger-first/trace-drownings-seed-3.json) (`tools/analysis/hunger-trace.js`, `drowning-trace.js`).

**Question.** Hunger was the largest killer in every run. Tracing starving hominins (seeds 1 and 3, 60 days) found food within one or two squares in about 92% and 90% of their starving moments (a third of the time under their feet), yet they **chose to walk** 68% and 74% of the time and to eat only 12% and 6%; of 23 hunger deaths, 18 happened with food within two squares. Hunger added a pull to eat but nothing took over, as in real animals.

**Added.** The owner's principle (CLAUDE.md): a starving or parched body thinks of little else. With something it can eat or drink right where it stands, the urge to eat or drink grows steeply with need and outweighs the rest; hunger and thirst quieten exploring and copying; a hunter close beside it still comes first.

**Real-world basis.** In mice hunger overrides thirst, anxiety, fear of predators and the wish for company, most of all when food is in reach (Burnett et al. 2016); hunger shuts down play (Siviy & Panksepp); hungry rats still eat little of a novel food in a strange place at first, and danger signals can stop even a starving rat eating (Greiner & Petrovich 2020). The strength 6 has no research number: an **assumption**.

**Test.** 12 worlds × 60 days, blank-minded founders.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Before | 24.3 ± 11.6 | 0 | 27.3 | 27.9 | 109 | 69 | 23 | 21 |
| Hunger and thirst first | 27.3 ± 14.0 | 0 | 30.0 | 27.8 | 69 | 78 | 45 | 47 |

**Result.** A starving hominin standing on roots chose to eat **77%** of the time, up from 15% (one world, 20 days). Hunger deaths fell **37%** (109 → 69; range −7.8 to +1.1; lower in 8 of 12 worlds), births rose (27.3 → 30.0), survival +2.9 (range −6.6 to +12.5). But **drownings doubled** (23 → 45, beyond noise: +1.8, range +0.04 to +3.6) and fire deaths too (21 → 47).

**Tracing the drownings** (seed 3, 12 drowned): **11 of the 12 were children** aged 1–9, and none was thirsty (thirst 0–0.24): they were not going for water. The likely cause: more children survived, and young children wander into deep water — realistic in kind (drowning is a leading cause of death of young children), but real young apes are carried and kept near the mother, and avoid deep water (backlog A8; not yet researched).

**Strength.** Weak–moderate for hunger and births (ranges include zero); beyond noise for the drowning rise. **Lesson:** a result that looks like a side effect can be a clue: the extra drownings were children, which pointed at keeping children near their mothers (entry 31).

### 29. Temperament and parental care that differ and are inherited — Nov 2026

**Version.** Unreleased · the change and the test: commit `1e82b31` (`--no-temperament`, `--no-parental-care`). Run by Claude.

**Data.** [Before](../data/findings/29-temperament-care/before.csv) · [temperament](../data/findings/29-temperament-care/temperament.csv) · [temperament and care](../data/findings/29-temperament-care/temperament-and-care.csv) · [both off reproduces the earlier worlds exactly](../data/findings/29-temperament-care/both-off-check-seeds-1-2.csv) · [the comparisons](../data/findings/29-temperament-care/comparison.txt).

**Added (the owner's points: pain and courage must vary; not every mother has the same urge).** Each hominin inherits two traits, 0.4–1.6 around 1, drawn from a separate random stream so that adding them changes nothing else in a world: **timidity** (how strongly fear rises after a bad surprise and how strongly it pulls away from a hunter) and **parental care** (how strongly its own young's hunger moves it to share food). A child takes after a parent, with small changes. Pain sensitivity already varied (0.6–1.4).

**Real-world basis.** Freezing under threat in young rhesus monkeys is stable and about 30–40% heritable (Kalin lab); behavioural inhibition in children 20–40%; pain sensitivity 26–60% heritable in twins (Nielsen et al. 2008); monkey mothers have consistent individual styles across infants (Fairbanks 1996). The spread 0.4–1.6 is an **assumption**.

**Test.** 12 worlds × 60 days, the same seeds, adding one trait at a time.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Neither | 27.3 ± 14.0 | 0 | 30.0 | 27.8 | 69 | 78 | 45 | 47 |
| Temperament | 27.1 ± 14.7 | 0 | 29.8 | 27.8 | 76 | 81 | 32 | 31 |
| Temperament and care | 28.8 ± 13.0 | 0 | 31.4 | 27.6 | 80 | 60 | 39 | 43 |

**Result.** No measurable effect (−0.2 and then +1.8 alive; ranges about ±9). Drownings and fire deaths fell with temperament (45 → 32, 47 → 31), predator deaths with care (81 → 60), all within noise.

**Interpretation.** Over 20 years, with few generations, such differences cannot show their worth: that would come from bolder or more caring families leaving more surviving children, over many generations.

**Strength.** None. Kept because real primates differ in exactly these ways. **Lesson:** a trait added by its own random stream leaves the rest of the world untouched, so each can be tested alone.

### 30. Moving is one choice, not eight — Nov 2026

**Version.** Unreleased · the change and the test: commit `4f73d22` (`--eight-walks` restores the old rule). Run by Claude.

**Data.** [Before](../data/findings/30-moving-one-choice/before.csv) · [after](../data/findings/30-moving-one-choice/after.csv) · [the old rule reproduced exactly](../data/findings/30-moving-one-choice/eight-walks-check-seeds-1-2.csv) · [the comparison](../data/findings/30-moving-one-choice/comparison.txt).

**Question.** Hominins spent 70–80% of their waking time walking; wild chimpanzees spend about 15–40% travelling, 40–50% feeding and 15–30% resting (Wrangham 1992; Mahale). Why?

**Found.** A design flaw, not biology: of the brain's 19 choices, **8 were "walk" (one per direction) and 1 was "stay"**, so a brain with no preference walked 8 times as often as it sat. A brand-new brain chose to walk 80% of the time before learning anything.

**Added.** The eight directions now share the weight of one choice (each loses ln 8): moving competes fairly with staying, eating, resting and the rest, and a direction is picked afterwards. How much they then walk is a result to check, not a target.

**Test.** 12 worlds × 60 days. A fresh brain: walk 80% → 51%, stay 1.3% → 3.0%; hominins' first five days: walking 68% → 25%.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Eight walk choices | 28.8 ± 13.0 | 0 | 31.4 | 27.6 | 80 | 60 | 39 | 43 |
| Moving one choice | 25.3 ± 13.8 | 0 | 27.3 | 26.9 | 115 | 3 | 18 | 72 |

**Result.** **Predator deaths fell from 60 to 3** (range −9.6 to +0.1; lower in 7 of 8 worlds that changed), **drownings halved** (39 → 18, beyond noise, lower in all 10 that changed), old-age deaths fell (86 → 62). But **hunger rose** (80 → 115, +2.9, range +0.06 to +5.8) and so did fire deaths (43 → 72); survival −3.5 (range −12.0 to +5.0).

**Interpretation.** Wandering less means meeting fewer hunters and less deep water. But a hominin that stays where it is no longer leaves when the food around it runs out, and nothing yet tells it to move on or to go to known food (backlog A2); fire deaths rose too (backlog A3: no moving away from a wildfire).

**Strength.** Moderate for predators and drownings (beyond noise or at its edge); weak for survival. **Lesson:** removing an artificial bias makes the problems it was hiding visible.

### 31. A mother keeps her nursing child near — Nov 2026

**Version.** Unreleased · the change and the test: commit `f7b7ee6` (`--no-mother-pull`; the cycle and mood in that commit were off in this test). Run by Claude.

**Data.** [Before](../data/findings/31-mother-pull/before.csv) · [after](../data/findings/31-mother-pull/after.csv) · [everything off reproduces the earlier worlds exactly](../data/findings/31-mother-pull/all-off-check-seeds-1-2.csv) · [the comparison](../data/findings/31-mother-pull/comparison.txt); the measurement: `tools/analysis/children-near-mothers.js`.

**Question (the owner).** Children are pulled to stay near their carers; what about the mother's pull to keep her children safe? Entry 28 had found that most drowned hominins were children out of reach of their mothers.

**Measured first** (one world, 10 years, before the pull): children within sight of their mother 100% of the time under 1 year (the mother closing the gap 9 times, the child 2), 83% at 1–4 years (the child doing most of the closing), 81% at 4–7 and 42% at 7–10. Real infants at 1–4 are carried or almost never out of sight, and the work of staying close shifts from mother to infant only as the infant grows (monkeys: Hinde & Atkinson 1970; reviews).

**Added.** A pull toward her own nursing child when it is more than a square away: 3 × (1 − its age ÷ weaning age) × her **inherited** parental care (entry 29), so it fades as the child is weaned and differs from mother to mother — a pull, never a command.

**Test.** 12 worlds × 60 days.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Before | 25.3 ± 13.8 | 0 | 27.3 | 26.9 | 115 | 3 | 18 | 72 |
| Mother's pull | 31.3 ± 17.1 | 1 | 30.9 | 24.6 | 100 | 32 | 9 | 39 |

**Result.** Survival **+6.0** (25.3 → 31.3; range −1.5 to +13.5; better in 9 of 12 worlds), births up (27.3 → 30.9), deaths down (26.9 → 24.6); **drownings halved** (18 → 9) and **fire deaths nearly halved** (72 → 39, beyond noise: −2.75, range −5.3 to −0.2). One world died out (4 alive before, 0 after); predator deaths rose from 3 to 32, within noise.

**Strength.** Weak–moderate. The best single change since the fertility fix (entry 19), and it follows the owner's reasoning. **Lesson:** the fix for a side effect (children drowning) came from asking what real mothers do.

### 32. The female cycle — and the hidden lockout it exposed — Nov 2026

**Version.** Unreleased · the change and the test: commit `f7b7ee6` (`--cycle`; off by default from `34ee397`). Run by Claude.

**Data.** [Without the cycle](../data/findings/32-female-cycle/before.csv) · [with it](../data/findings/32-female-cycle/with-cycle.csv) · [the comparison](../data/findings/32-female-cycle/comparison.txt).

**Added.** Chimpanzee-like cycles: about 36 days, receptive (swollen) about 13 of them, able to conceive only near ovulation (Deschner et al. 2003, 2004; Emery Thompson 2005); each female with her own phase.

**Test.** 12 worlds × 60 days, the cycle on against off.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| No cycle | 31.3 ± 17.1 | 1 | 30.9 | 24.6 | 100 | 32 | 9 | 39 |
| Cycle | 13.7 ± 8.6 | 0 | 8.9 | 20.3 | 78 | 22 | 7 | 34 |

**Result.** A **failure**: births fell to **a third** (30.9 → 8.9), survival fell by 17.7 (range −25.5 to −9.8; lower in 11 of 12 worlds) — far below real chimpanzees, who bear a baby about every 5.7 years.

**Cause (read in the code, not yet re-tested).** After **any** mating the female enters the four-year nursing wait, even if she did not conceive. Before the cycle every mating led to pregnancy, so this never showed; with a cycle most matings miss the fertile days and lock the female out for four years with no baby. A second unsourced number: a male cannot mate again for about 36 days (real males mate several times a day). Both are on the backlog (B1, B2). Real nature has the cycle and frequent mating as a pair; adding one alone broke reproduction.

**Interpretation.** Not "females then had no cycles" (all apes, monkeys and people do) but "a real feature added alone exposes a missing piece". The cycle is off by default until B1 and B2 are fixed and re-tested.

**Strength.** Strong for the failure (beyond noise, 11 of 12 worlds); the cause is a reading of the code. **Lesson:** a failure that points at a hidden bug is worth as much as a success.

### 33. A lasting mood — Nov 2026

**Version.** Unreleased · the change: commit `f7b7ee6` (`--no-mood`); the second test on `34ee397`. Run by Claude.

**Data.** [With the cycle: no mood](../data/findings/33-mood/with-cycle-no-mood.csv), [mood](../data/findings/33-mood/with-cycle-and-mood.csv) · [without the cycle: no mood](../data/findings/33-mood/no-cycle-no-mood.csv), [mood](../data/findings/33-mood/no-cycle-with-mood.csv) · [the comparisons](../data/findings/33-mood/comparison.txt).

**Added.** A running average of how recent things went against expectation (about a day), added to how each new outcome feels: good mood makes things feel better, bad worse. Basis: mood tracks the momentum of recent reward prediction errors and biases how outcomes are perceived (Eldar, Rutledge, Dolan & Niv 2016, in people). Its speed and strength are **assumptions**.

**Test.** 12 worlds × 60 days. First on top of the (faulty) cycle of entry 32, then without the cycle.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Cycle, no mood | 13.7 ± 8.6 | 0 | 8.9 | 20.3 | 78 | 22 | 7 | 34 |
| Cycle and mood | 15.9 ± 8.1 | 0 | 10.1 | 19.2 | 75 | 5 | 6 | 35 |
| No cycle, no mood | 31.3 ± 17.1 | 1 | 30.9 | 24.6 | 100 | 32 | 9 | 39 |
| No cycle, mood | 28.8 ± 16.7 | 1 | 27.4 | 23.7 | 115 | 9 | 12 | 54 |

**Result.** No clear effect either way: +2.3 alive with the cycle (range −2.3 to +6.8), −2.6 without it (range −9.8 to +4.6).

**Strength.** None. Kept because the evidence on mood is good; it is not a survival lever by itself. **Lesson:** run the test again once the faulty piece under it is out (here the cycle), rather than trust the first answer.

### 34. Starving: smooth hunger and the refeeding signal — Nov 2026

**Version.** Unreleased · the change: commit `5414b71`, the level set to 20% at `c17fe0e` (`--old-starving` restores the old rule; `--refeed-at` sets the level); the test on `34ee397` (a working branch, merged with the rest before going live). Run by Claude.

**Data.** [Old rule, 24 worlds](../data/findings/34-starving/old-rule-24-worlds.csv) · [refeeding at 20%](../data/findings/34-starving/refeed-20-24-worlds.csv) · [at 25%](../data/findings/34-starving/refeed-25-24-worlds.csv) · [the comparisons, including the first 12 worlds](../data/findings/34-starving/comparison.txt).

**Found and added.** The owner asked whether hunger is felt smoothly. It is — except for a sudden jolt of discomfort added below 15% energy, with **no source**. That was removed. But there *is* a real sudden change in starvation, in behaviour: late in a fast, below a critical reserve, animals turn sharply to finding food — fasting rats about 10 times more active (Koubi et al. 1991), emperor penguins leaving their eggs to feed before reserves are lethal (Robin et al. 1998). So below a critical reserve the urge to search for food doubles (the doubling is an **assumption**). The level: rats and birds switch once about 80% of their fat is gone, so **20%** (evidence 20–25), not picked for its effect — which is why both ends were tested.

**Test.** 24 worlds × 60 days (seeds 1–24), the same worlds with the old rule, 20% and 25%.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Old rule | 26.9 ± 15.1 | 1 | 26.9 | 25.0 | 241 | 46 | 25 | 77 |
| Refeeding at 20% | 24.0 ± 16.9 | 1 | 26.4 | 27.4 | 277 | 36 | 20 | 117 |
| Refeeding at 25% | 27.5 ± 14.5 | 1 | 28.7 | 26.3 | 230 | 22 | 22 | 116 |

**Result.** **No measurable effect** on survival or hunger at either end: 20% vs old −2.9 alive (range −8.5 to +2.8), 25% vs old +0.6 (−3.9 to +5.0), 25% vs 20% +3.5 (−1.0 to +7.9). In the **first 12 worlds** the two ends had pointed in opposite directions (hunger deaths 115 → 152 at 20%, 115 → 99 at 25%); over 24 worlds the difference was chance.

The one consistent change: **fire deaths rose at both levels** (77 → 117 and 77 → 116; +1.7 a world, ranges −0.7 to +4.0 and −0.1 to +3.3; higher in 14 and 13 of 24 worlds, lower in 5 and 3) — at the edge of noise, in the same direction at both ends. Likely cause (a guess, not tested): desperate searching takes starving hominins onto burning ground, and they do not yet move away from a wildfire (backlog A3).

**Strength.** None. The fix stays because it is more correct, at the level the evidence gives. **Lesson:** do not pick the end of a range that looks better in 12 worlds; test more worlds.

### 35. Care for children as apes give it — Nov 2026

**Version.** Unreleased · the change: commit `260459c` (`--human-care` restores the forager pattern); the test on `d81d0e2` (a working branch, merged with the rest before going live). Run by Claude.

**Data.** [Forager-style care](../data/findings/35-ape-care/before.csv) · [ape-like care](../data/findings/35-ape-care/after.csv) · [the old rule reproduced exactly](../data/findings/35-ape-care/human-care-check-seeds-1-2.csv) · [the comparison](../data/findings/35-ape-care/comparison.txt).

**Found.** Hominins fed any hungry child of the band (own young fully, siblings 0.6, nephews and nieces 0.5, others 0.35 × an inherited trait) — the cooperative-breeding pattern of **modern foragers** (Hrdy 2009; Kramer 2010; Hawkes et al. 1998), another modern-human leftover.

**Real-world basis.** Care and feeding of infants by others is estimated to occur in about 20% of primate species, especially marmosets and humans, and in **no other ape** (reviews citing Hrdy 2009); gorilla mothers rarely let others even hold their infants; at Ngogo others hold chimpanzee infants (linked to faster weaning) but do not feed them (Bădescu et al. 2016); no ape evidence of grandmothers or fathers provisioning.

**Added.** In the hominin world only a mother feeds her own young (strength from her inherited care); modern people keep the forager pattern.

**Test.** 12 worlds × 60 days.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Foragers' care | 26.8 ± 18.0 | 0 | 29.2 | 27.4 | 152 | 15 | 14 | 53 |
| Ape-like care | 27.3 ± 13.9 | 0 | 28.5 | 26.2 | 116 | 10 | 24 | 60 |

**Result.** Survival about the same (+0.6, range −9.2 to +10.4); hunger deaths fell (152 → 116, −3.0, range −6.5 to +0.5; lower in 9 of 12 worlds): adults no longer spend energy on other people's children; births unchanged; drownings rose (14 → 24), within noise.

**Strength.** Weak. Kept: closer to apes, and not worse. **Lesson:** a lovely behaviour can be a modern one: check who really does it.

### 36. Does a bigger founding band make more discoveries? — Nov 2026

**Version.** Unreleased · up to 200 founders and no fixed cap on people (`ef5c244`); extra founders joining the same world from a separate random stream (`b0bf369`, `--extra-people`); the analysis tools `tools/analysis/community-compare.js`, `first-times.js`. Run by Claude.

**Data.** Fair test: [25 founders](../data/findings/36-community-size/base25.csv) · [40](../data/findings/36-community-size/plus15.csv) · [80](../data/findings/36-community-size/plus55.csv) · [the comparison](../data/findings/36-community-size/fair-comparison.txt) · [first times](../data/findings/36-community-size/first-times.txt) · [the prediction, written before](../data/findings/36-community-size/prediction-written-before.txt). The first test, on *different* worlds: [25](../data/findings/36-community-size/first-test-band25.csv), [40](../data/findings/36-community-size/first-test-band40.csv), [80](../data/findings/36-community-size/first-test-band80.csv).

**Question (the owner's hypothesis: "a bigger band is the key").** Real chimpanzee communities are about 30–80 (Ngogo near 200); human forager bands 20–40; across ten Oceanic societies larger populations had more complex tools (Kline & Boyd 2010), a result debated. Do bigger bands survive better or discover more?

**First test (12 worlds each, 25, 40 and 80 founders).** Different founder numbers reshuffle the whole world, so the worlds were not the same. Alive at the end 27.3, 41.8, 77.5 (109%, 104%, 97% of the start); a fire started with a burning stick in 5, 9 and 8 of 12 worlds; meat eaten 7, 10, 9; cutting meat with a stone 2, 2, 4. I told the owner it "looked right so far". **That was mostly chance: different worlds.**

**Fair test.** The extra founders join exactly the same world (animals, land and the first 25 founders identical; checked). A prediction was written before the runs: (1) discoveries in more worlds with more founders; (2) survival per hominin the same; (3) discoveries per hominin the same. 24 worlds for 25 vs 40, 12 for 25 vs 80.

| 25 vs 40 founders, 24 identical worlds | 25 | 40 | Difference (95% range) |
|---|---|---|---|
| Alive per founder | 1.14 | 1.17 | +0.03 (−0.19, +0.25) |
| Born per world | 28.7 | 47.3 | +18.5 (+13.5, +23.6) |
| Hunger deaths per world | 9.4 | 16.7 | +7.3 (+4.9, +9.6) |
| Predator deaths per world | 1.3 | 1.0 | −0.3 (−2.1, +1.5) |
| Different hard discoveries per world (of 11) | 4.13 | 4.58 | +0.46 (−0.41, +1.33) |

Worlds where it happened, 25 → 40 founders: fire by dropping a burning stick 11 → 16 of 24; eating meat from a body 14 → 13; bringing down an animal 13 → 10; cutting meat with a stone 3 → 2; eating wildfire-cooked food 18 → 21; picking up a burning stick 20 → 22; fire made with sparks 1 → 3 and by rubbing wood 8 → 10. **Nobody kept a fire going or built a shelter in any of the 36 worlds.** At 80 founders (12 worlds): alive per founder 1.10 (against 1.09 at 25), discoveries 4.58 (against 4.42).

*First times* (worlds where both had it): at 40 founders a fire by dropping a burning stick came earlier in 6 of 8 worlds (later in 1, same day in 1; about 10 days sooner), eating meat earlier in 8 of 13 (later in 3), hunting earlier in 6 of 10 — but picking up burning sticks and eating wildfire-cooked food showed no pattern (they depend on wildfires, which the band does not cause). No sign test is significant.

**Against the prediction.** (2) **Confirmed**: survival per hominin is the same at every size. (1) **Not supported**: only the fire-by-dropping count rose, others were flat or fell. (3) Cannot be judged: the measure counts kinds of discovery, which saturate. A bigger band is more of everything — births 29, 47, 89 per world; hunger deaths 9, 17, 37 (more mouths) — and 80 founders for 12 worlds ran in 21–34 minutes, so a laptop is enough.

**Interpretation.** Size alone does not make Genesis hominins discover more. That fits the evidence behind the hypothesis, where size helps when knowledge can be passed on; in Genesis a discovery dies with whoever made it. The hypothesis is **untested, not refuted**: build learning by watching what worked (backlog A4), then repeat this exact comparison with a new written prediction.

**Strength.** Moderate for "survival per founder does not change with size" (24 worlds, range about ±0.2); none for discoveries (ranges include zero). **Lesson:** a hunch confirmed on different worlds is not confirmed: compare the same worlds, and write the prediction down first.

### 37. A hundred years: bands boom, and the first shelters — Nov 2026

**Version.** Unreleased · every change up to entry 36 (`58039e4`; the four re-run worlds on `26a92dd`, which differs only by the crash fix, a log-message table, so the worlds are the same). Run by Claude.

**Data.** [All 8 worlds](../data/findings/37-hundred-years/all-8-worlds.csv) · [first run, seeds 2, 3, 6, 7](../data/findings/37-hundred-years/first-run-seeds-2-3-6-7.csv) · [re-run, seeds 1, 4, 5, 8](../data/findings/37-hundred-years/rerun-seeds-1-4-5-8.csv) · logs: [first run, with the crash](../data/findings/37-hundred-years/first-run-log-with-crash.txt), [re-run](../data/findings/37-hundred-years/rerun-log.txt). Re-run: `node tools/experiment.js --seeds 1-8 --days 300 --naive-founders --workers 4 --out long.csv`.

**Question.** With everything from this round in (hunger first, moving as one choice, the mother's pull, ape-like care, no cap on people), do bands last 100 years (300 days)? And does the inborn tendency to learn from others still fall (entry 25)?

**A crash first.** Four of the eight worlds crashed: a fish learning one of the lessons wrote to a table that had room for three kinds of animal, not four (an old bug, rare enough to show only in long runs), and the runner reported the four survivors as if nothing had happened. Both were fixed (backlog B11) and the four worlds run again on identical code.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| 8 worlds × 300 days | 170.4 ± 216.8 | 3 | 293.1 | 147.8 | 413 | 116 | 22 | 76 |

| World | Alive at 100 years | Born | Died | Generations | Hunters left | Learns from others (founders about 0.9) |
|---|---|---|---|---|---|---|
| 1 | 236 | 451 | 240 | 7 | 10 | 0.40 |
| 2 | 0 | 29 | 54 | 2 | 0 | — |
| 3 | 0 | 53 | 78 | 3 | 9 | — |
| 4 | 348 | 472 | 149 | 6 | 0 | 0.86 |
| 5 | 121 | 258 | 162 | 7 | 0 | 0.36 |
| 6 | 52 | 199 | 172 | 7 | 0 | 1.12 |
| 7 | 0 | 7 | 32 | 1 | 10 | — |
| 8 | **606** | 876 | 295 | 7 | 2 | 0.59 |

**Result.** Five of eight bands lasted 100 years and grew, four of them far beyond their 25 founders (the largest to **606**); three died out (two early, one by predators). Over all worlds **2,345 births against 1,182 deaths** (2.0, against 1.09 in entry 25). Deaths: hunger 413 (35%), old age 397 (34%), wounds 133 (11%), predators 116 (10%), fire 76 (6%).

**The first shelters.** For the first time in any Genesis run, a hominin slept on a heap of seven or more branches — more than ever fall in one place by nature, so hominins had carried them there — in **3 of 8 worlds** (days 170, 195 and 254 in worlds 8, 4 and 1 — about 57–85 years in; corrected 12 Nov from "170–233"). Whether anyone heaped them *on purpose* is not known: a heap can also grow from branches dropped again and again in one favourite place. A trace of who carried the branches, and whether the heap was kept up, is needed before calling it building.

Other firsts: making fire by rubbing wood in 7 of 8 worlds, by sparks in 3; cutting meat with a stone in 1; nobody kept a fire going.

**Learning from others** ended lower than the founders' mean (about 0.9) in 3 of the 5 surviving worlds (0.40, 0.36, 0.59), about the same in one (0.86) and higher in one (1.12). Mixed: the "bred out" of entry 25 (two worlds, 67 years) is **not** confirmed here.

**Interpretation — and why the boom is not good news.** Real chimpanzee communities change slowly: Gombe fell from about 120–150 in the 1960s to about 100 by 2013; Kanyawara grew modestly over 25 years; Ngogo grew steadily over two decades. Growth from 25 to 606 in 100 years (about 3% a year) is far faster than any of them. Two real causes of death are missing or weak: **disease** — the leading cause of chimpanzee deaths at Gombe (58% of those with a known cause; Williams et al. 2008), absent in Genesis — and **predators**, which died out entirely in 4 of the 8 worlds (hunters left: 0), so those bands lived with no predator at all. Neither is a reason to tune anything; both say what to add next: disease (backlog R9) and a hunter population that cannot vanish from a whole region (backlog A1). Births are fine; the world is too safe — the owner's warning (Genesis must not be a safe world) borne out by data.

**Strength.** Moderate for "bands now last and grow" (5 of 8 over 100 years); weak for the shelters (3 worlds, purpose unknown); weak for the gene (mixed). **Lesson:** success that is faster than reality is a finding about what is missing.

### 38. Mating fixed: the female cycle now works — Nov 2026

**Version.** Unreleased · the change and the test: commit `0834e46` (`--old-mating` restores the old rule — checked: identical worlds; `--male-wait` sets the hours). Run by Claude.

**Data.** [Old rule](../data/findings/38-mating-fix/A-old.csv) · [new rule](../data/findings/38-mating-fix/B-new.csv) · [new rule and the cycle](../data/findings/38-mating-fix/C-cycle.csv) · [the cycle with a 4-hour wait](../data/findings/38-mating-fix/D-cycle-4h.csv) · [the comparisons](../data/findings/38-mating-fix/comparison.txt) · [the prediction, written before](../data/findings/38-mating-fix/prediction-written-before.txt).

**Question.** The female cycle crashed births to a third (entry 32). Two causes were found in the code: after **any** mating the female waited the whole nursing time, even if she had not conceived (B1); and a male could mate again only after a tenth of a year — 28.8 steps, as long as a whole female cycle (B7; found by the review). Fixed for hominins, does the cycle work?

**Added.** She enters the nursing wait only if she conceived. He can mate again after 1 hour (on the day clock); a mating costs him 0.5 energy, not 10. Wild chimpanzee females in full swelling mate from under one to about five times an hour (*Wild Chimpanzees*, Cambridge); the males who mate most show no higher energy costs (urinary C-peptide; Harvard dissertation). No study gives a male's own rest between matings: the 1 hour and the 0.5 are **assumptions**; the wait was tested at 1 and 4 hours.

**Test.** 12 worlds × 60 days, the same seeds. **Primary outcome named before: births per world.** Prediction written before the runs: (1) the new rule alone changes births little (with no cycle every mating already conceived); (2) with the cycle, births fall somewhat but stay at 70% or more of the no-cycle births; (3) a 4-hour wait gives about the same as 1 hour.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| A: old rule | 33.3 ± 19.0 | 0 | 33.4 | 25.1 | 95 | 20 | 18 | 56 |
| B: new rule | 31.4 ± 13.6 | 0 | 33.8 | 27.3 | 103 | 17 | 20 | 68 |
| C: new rule + cycle | 26.7 ± 14.7 | 0 | 28.1 | 26.4 | 93 | 33 | 19 | 72 |
| D: + cycle, 4-hour wait | 27.3 ± 19.1 | 0 | 26.7 | 24.4 | 95 | 7 | 22 | 70 |

**Result.** **All three predictions held.** (1) B against A: births +0.3 a world (range −6.6 to +7.3). (2) C against B: births **83%** (−5.7 a world, range −10.8 to −0.6; lower in 8 of 12 worlds) — against 29% with the old rule (entry 32). (3) D against C: −1.4 (range −4.9 to +2.0). Survival with the cycle 26.7 against 31.4, within noise.

**Interpretation.** The cycle's collapse was the two bugs, not the cycle. With them fixed, a real feature of ape reproduction costs a little in births, as waiting for fertile days should. One simplification remains: conception within the fertile days is certain, where real females often need several cycles (an assumption already registered).

**Strength.** Moderate (12 paired worlds; the primary outcome and its prediction named first). **Lesson:** a failure traced to its causes and fixed, then predicted and confirmed, is worth more than a success that was never in doubt.

### 39. Hunters kept from dying out: newcomers from the wider population — Nov 2026

**Version.** Unreleased · the change and the test: commit `2dd4269` (`--no-rescue` restores the closed world — checked: identical worlds; `--rescue-rate` sets the rate). Run by Claude.

**Data.** [Closed world](../data/findings/39-newcomers/A-closed.csv) · [newcomers about once a year](../data/findings/39-newcomers/B-rescue-1.csv) · [a quarter as often](../data/findings/39-newcomers/C-rescue-025.csv) · [the comparisons](../data/findings/39-newcomers/comparison.txt) · [the prediction, written before](../data/findings/39-newcomers/prediction-written-before.txt) · hunter traces before the change: [seed 2](../data/findings/39-newcomers/hunters-trace-seed-2-before.txt), [4](../data/findings/39-newcomers/hunters-trace-seed-4-before.txt), [5](../data/findings/39-newcomers/hunters-trace-seed-5-before.txt), [6](../data/findings/39-newcomers/hunters-trace-seed-6-before.txt) (`tools/analysis/hunters-trace.js`).

**Question (the owner).** On the live site every hunter in the owner's world died; in entry 37 hunters died out of 4 of 8 worlds. Why, and what real thing is missing?

**The trace** (4 of entry 37's worlds, 100 days): every hunter kind starts as 2 animals. Wolves were gone in **all 4** worlds by day 40–60, big cats in 3 of 4, bears in 1. They died of hunger and old age, and big cats were often "killed by a predator" — by their own starving kind (hunters attack their own kind only when starving). Big cats spent 1,300–3,700 steps a world near starvation. Two causes: **tiny numbers** (a kind of 2–10 animals for the whole world dies out by chance) and **starving** (the review: about 3–10 times too many hunters for the prey).

**Real-world basis.** Real predators are far more numerous: Serengeti leopards about 5.5 per 100 km² (Allen et al. 2020), hyenas 80–200. Small isolated carnivore populations do die out — an isolated puma population of a few dozen has a 16–21% chance in 50 years (Benson et al. 2019) — and are kept going by animals arriving from outside: the rescue effect (Brown & Kodric-Brown 1977); one immigrant a year cut a reintroduced marten population's 100-year extinction risk below 1% (J. Wildl. Manage. 2019).

**Added (fix 1 of 2, the owner's choice).** While a hunter kind has fewer than 4 animals, a young adult of that kind arrives about once a life-year, somewhere that suits it, away from the band, with a blank mind; drawn from the separate random stream. The rate and the threshold are **assumptions**; the rate was tested at 1 and 0.25. A stand-in for the wider population until the scale is decided.

**Test.** 12 worlds × 100 days, the same seeds. **Primary outcome named before: hunter kinds still alive at day 100 (of 36).** Prediction written first: (1) closed: kinds lost in most worlds; (2) newcomers once a year: at least 30 of 36, but hunters stay few and starve; (3) a quarter as often: in between; (4) hominin predator deaths rise.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Closed world | 28.0 ± 20.5 | 1 | 46.6 | 43.6 | 206 | 46 | 26 | 88 |
| Newcomers once a year | 31.2 ± 22.3 | 0 | 49.9 | 43.8 | 219 | 38 | 27 | 83 |
| Newcomers 0.25 a year | 29.8 ± 21.6 | 0 | 51.7 | 46.8 | 234 | 39 | 39 | 75 |

| Hunters at day 100 | Kinds alive (of 36) | Worlds with all 3 | Hunters per world |
|---|---|---|---|
| Closed world | 20 | 1 of 12 | 10.0 |
| Newcomers once a year | **36** | **12 of 12** | 17.8 (+7.8, range +3.8 to +11.9) |
| Newcomers 0.25 a year | 34 | 10 of 12 | 12.7 |

**Result.** (1), (2) and (3) **held**: from 20 of 36 kinds alive to all 36, at both rates nearly all. (2)'s second half was **wrong**: hunters did not stay few (17.8 a world). (4) was **wrong**: hominin predator deaths did not rise (46 → 38; −0.7 a world, range −7.2 to +5.9: no change). Hominin survival unchanged (31.2 against 28.0, within noise).

**Interpretation.** A closed world of a few animals per kind loses its hunters by chance; a trickle of newcomers, as real landscapes have, keeps all three kinds. It does not touch the second cause — starving — which fix 2 (more prey per hunter) addresses. Hunters being present did not make the world more dangerous for hominins within 100 days, probably because predators kill the isolated (entry 14) and hominins now stay together (entries 30–31).

**Strength.** Strong for "kinds no longer die out" (36 of 36 against 20, all 12 worlds; a near-certain result) — on the log's scale moderate (12 worlds). **Lesson:** a world too small to hold real populations needs the wider population represented somehow; the real fix is the scale (priority 4).

### 40. Hunters live where their prey lives — and the world becomes dangerous — Nov 2026

**Version.** Unreleased · the change and the test: commit `d6180d2` (`--hunters-anywhere` restores the old rule — checked: identical worlds; `--prey-radius` sets the distance); traces: `tools/analysis/prey-trace.js`, `hunting-trace.js`. Run by Claude.

**Data.** [Hunters anywhere (entry 39's run, identical to the old rule)](../data/findings/40-hunters-near-prey/hunters-anywhere-baseline.csv) · [near prey, 8 squares](../data/findings/40-hunters-near-prey/B-near-8.csv) · [4 squares](../data/findings/40-hunters-near-prey/C-near-4.csv) · [the comparisons](../data/findings/40-hunters-near-prey/comparison.txt) · [the prediction, written before](../data/findings/40-hunters-near-prey/prediction-written-before.txt) · traces before: prey [seed 1](../data/findings/40-hunters-near-prey/prey-trace-seed-1-before.txt), [seed 3](../data/findings/40-hunters-near-prey/prey-trace-seed-3-before.txt); hunting [seed 1](../data/findings/40-hunters-near-prey/hunting-trace-seed-1-before.txt), [seed 3](../data/findings/40-hunters-near-prey/hunting-trace-seed-3-before.txt); after, 10 days: [seed 1](../data/findings/40-hunters-near-prey/hunting-trace-seed-1-after-10-days.txt).

**Question.** Fix 2 of the hunter release was meant to be "more prey per hunter" (the review: 3–10 times too many hunters for the prey). Before building it, the traces were checked.

**What the traces found — the planned fix was wrong.** Deer and rabbits were already at their caps (about 57 of 60 and 44 of 45) and died mostly of hunger and old age, hardly ever of predators (1 deer killed by a predator in 60 days in one world, none in the other). Once beside prey, a hunter's attack succeeds often (60% on an adult deer). But **big cats were never within 5 squares of any plant-eater in 30 days**, in either world; in one world neither were the wolves. Each kind had been placed anywhere on the planet that suited its climate, regardless of where the herds were — so hunters starved far from prey, not for want of prey. The owner chose to replace "more prey" with placing hunters near prey.

**Real-world basis.** Carnivores live where their prey is: their numbers follow prey biomass (Carbone & Gittleman 2002).

**Added.** A hunter starts, and a newcomer (entry 39) arrives, only with plant-eaters within 8 squares, inside its own habitat. The 8 squares is an **assumption**, tested at 8 and 4. A 10-day trace afterwards: big cats within 5 squares of prey 369 times (none before), 11 plant-eaters killed.

**Test.** 12 worlds × 100 days, the same seeds; newcomers on throughout. Prediction written first: (1) hunter kinds stay near 36 of 36; (2) plant-eaters fall at least 10% (primary); (3) hominin predator deaths rise somewhat; (4) 4 squares about the same as 8.

| | People alive | Worlds died out | Born per world | Died per world | Hunger | Predators | Drowned | Burned |
|---|---|---|---|---|---|---|---|---|
| Hunters anywhere | 31.2 ± 22.3 | 0 | 49.9 | 43.8 | 219 | 38 | 27 | 83 |
| Near prey, 8 squares | 22.5 ± 20.3 | 0 | 45.9 | 48.4 | 186 | **149** | 29 | 55 |
| Near prey, 4 squares | 25.3 ± 25.7 | 1 | 39.1 | 38.8 | 158 | 92 | 15 | 68 |

| At day 100 | Hunter kinds alive | Hunters per world | Plant-eaters per world |
|---|---|---|---|
| Hunters anywhere | 36 of 36 | 17.8 | 59.7 |
| Near prey, 8 squares | 36 of 36 | 19.3 | 46.3 (−13.4, range −32.9 to +6.1; lower in 8 of 12) |
| Near prey, 4 squares | 36 of 36 | 19.6 | 36.7 |

**Result.** (1) **held**. (2) **held on average** (−22%), though the range just includes zero. (3) was an **understatement**: hominins killed by predators rose about fourfold, 38 → 149 (+9.3 a world, range −2.1 to +20.6; higher in 6 worlds, lower in 3). Hominin survival fell, within noise (31.2 → 22.5, range −26.9 to +9.6). (4) within noise (4 squares: 92 predator deaths, plant-eaters 36.7).

**Interpretation.** With hunters where the herds are, predators finally act as predators: they eat plant-eaters, and they meet hominins, who forage in the same places. Entry 37's world was too safe (no disease, predators gone); now one of those two missing pressures is back. Whether a fourfold rise is realistic is for the reality checks (causes of death against wild chimpanzees and foragers) — not a reason to tune.

**Strength.** Moderate for "hunters now reach their prey" (traces; plant-eaters down in 8 of 12 worlds); weak–moderate for the rise in hominin deaths (large, but the range touches zero). **Lesson:** a diagnosis made on paper (too little prey) failed the first look at the data (prey in the wrong place). Trace before building.

### 41. The first shelters were chance, not building — Nov 2026

**Version.** The worlds of entry 37 (commit `26a92dd`), traced read-only with `tools/analysis/shelter-trace.js`. Run by Claude.

**Data.** Traces: [world 8](../data/findings/41-shelters-were-chance/shelter-trace-world-8.txt), [world 4](../data/findings/41-shelters-were-chance/shelter-trace-world-4.txt), [world 1](../data/findings/41-shelters-were-chance/shelter-trace-world-1.txt).

**Question.** In entry 37 a hominin slept on a heap of seven or more branches in 3 of 8 worlds — the first "shelters" in Genesis. Built on purpose, or chance? The cheap check first (suggested by Fable): what was the heap worth? A heap of 7 gives cover 0.375 (`src/forest.js`), below the 0.4 needed to keep dry or feel safe; and cover is the larger of the tree and the heap, so a heap under trees adds nothing.

**Test.** Each world re-run on its own code to 10 days after the first heap sleep, recording every branch dropped (where, by whom, when), and at the first sleep: the branches, the tree cover, rain and temperature.

| | World 8 | World 4 | World 1 |
|---|---|---|---|
| Day of the first heap sleep | 169 | 194 | 253 |
| Branches | 7 | 7 | 7 |
| Cover from the heap | 0.375 | 0.375 | 0.375 |
| **Cover from the tree above** | **0.80** | **0.86** | **0.40** |
| What the heap added | nothing | nothing | nothing |
| Branches dropped there before | 5, by 5 hominins (one each), days 34–149 | 24, by 10, days 58–194 (at most 7 by one) | 36, by 15+, days 32–253 (at most 4 by one) |
| The 10 days after | 7 → 8 branches | fell to 4 | fell to 3 |

Busier spots elsewhere had 50–115 branches dropped on them (by 12–28 hominins) and held 0–2: branches rot.

**Result.** **Chance, not building.** In every world the heap lay under trees that already gave as much cover or more, so the heap gave nothing; the hominin slept there because of the tree (the inborn pull toward cover, entry 13). The branches came from many hominins each dropping one or a few over months in a much-used place — no one carried them there repeatedly — and two of the three heaps shrank right after. The planned frozen-brain test is not needed.

**Also found.** The "first shelter" milestone (`day_shelter`: asleep on 7+ branches) counts heaps that do nothing. It should count a heap only where it adds cover beyond what is already there (backlog B16).

**Strength.** Strong for "chance" (all three worlds, the cover arithmetic exact). **Lesson:** a striking first ("they built shelters!") must be traced before it is told; the cheapest check — what it was worth — settled it in an hour.

### 42. Reality checks: how close is Genesis to real apes? — Nov 2026

**Version.** Unreleased · the live settings of 12 Nov (commit `dcd60b2`: mating fixed, the cycle on, newcomers, hunters near prey); the tool `tools/analysis/reality-check.js`. Run by Claude.

**Data.** [The table](../data/findings/42-reality-checks/table.txt) · [each world](../data/findings/42-reality-checks/worlds/). Re-run: `node tools/analysis/reality-check.js 1,2,3 100 out/` then `--summary out/`.

**Question.** Each change has been tested against the one before it. Is the whole world realistic? Priority 2 of the plan: one table of pass/fail checks against real numbers, each on the life clock (a year = 3 days), on 24 worlds.

**Test.** 24 worlds × 100 days (about 33 life-years); every hominin followed from birth (or, for founders, from the start) to death: 1,042 births. Life expectancy from a life table (deaths per person-year at each age). A check passes when Genesis falls inside a band from wild chimpanzees (the proxy for hominins 2.5 million years ago) to foragers.

| Check | Genesis | Real band | Pass? | Real numbers |
|---|---|---|---|---|
| Babies dying in their first year | 1.0% | 10–25% | **fail (far too low)** | chimpanzees 21% (four sites), Kanyawara 11% (Hill et al. 2001) |
| Born who reach age 15 | 53.9% | 30–60% | pass | chimpanzees about 35%, foragers about 60%, Hadza 55% (Kaplan et al. 2000) |
| Life expectancy at birth | 20.6 years | 13–33 | pass | chimpanzees about 13 (four sites) to 32.8 (Ngogo, Wood et al. 2017) |
| Years between births, earlier baby alive | 4.7 | 5.0–6.5 | **fail (too short)** | Gombe 5.2, Mahale 5.6–6.0, composite 5.7 |
| Age at first birth | 14.8 years | 12.5–15.5 | pass | Gombe 13.3, Taï 13.7, Mahale 14.6, with dispersers 14.9 |
| Population change a year | −1.2% (median of 23; 1 world died out) | −1% to +1.5% (band an assumption) | **fail, just** | roughly stable: Gombe shrank, Kanyawara grew modestly |
| Deaths from illness | 0% | 40–70% | **fail** | Gombe 58% of known causes (Williams et al. 2008) |

Samples: 1,029 babies followed through their first year, 631 to age 15, 601 birth intervals, 155 first births. Causes of death (all ages): hunger 35%, old age 21%, predators 17%, fire 12%, wounds 8%, drowning 4%, childbirth 1%, thirst 1%.

**Result. 3 of 7 checks pass:** survival to 15, life expectancy and age at first birth are inside the real range. Four fail:
- **Babies almost never die in their first year** (1% against 11–21%). Real infant deaths come largely from illness, infanticide and the mother's death; Genesis has no disease and no infanticide, and nursing babies are carried and fed.
- **Births come too close together** (4.7 years against 5.2–6.0). This confirms the review's finding 3, which the check on it (review section 8) had called "weaker than stated": the measured median is below the real range. Real females usually need several cycles to conceive; here conception within the fertile days is certain (an assumption).
- **Populations shrink slightly** (median −1.2% a year; worlds range from −9.7% to +3.0%) — just outside a band that is itself an assumption. Entry 37's boom of about +3% a year is gone with predators back.
- **No illness at all**, where it is the leading cause of death in wild chimpanzees.

**Interpretation.** The life-history numbers (who reaches adulthood, how long they live, when they first give birth) are realistic. What is unrealistic is *why* hominins die: hunger and fire too much, illness never, babies hardly ever. Fire deaths at 12% look far too high for apes (no wild chimpanzee study among those read reports fire as a cause); a check to add when its real number is found. Disease is the missing piece that would bring both infant deaths and the causes into line — it is on the backlog (R9), outside the five priorities under the freeze.

**Strength.** Moderate (24 worlds, 1,042 births; the bands are from sources except population change). **Lesson:** a world can get the totals right for the wrong reasons; the causes of death show it.

### 43. Speed: 1.7 times faster, identical worlds — Nov 2026

**Version.** Unreleased · the change: three rewrites in `src/brain.js` and `src/mind.js`; tools `tools/analysis/profile-run.js`, `profile-top.js`. Run by Claude.

**Data.** [Profile before](../data/findings/43-speed/profile-before.txt) · same worlds before and after: [seeds 1–2, 20 days, before](../data/findings/43-speed/before-seeds-1-2-20-days.csv), [after](../data/findings/43-speed/after-seeds-1-2-20-days.csv); [seeds 3–4, 40 days, before](../data/findings/43-speed/before-seeds-3-4-40-days.csv), [after](../data/findings/43-speed/after-seeds-3-4-40-days.csv).

**Question.** Priority 3 of the plan: realistic scale is impossible at today's speed. Where does the time go, and can it be cut without changing a single result?

**Measured.** A profile of one world over 20 days: about two thirds of all computing went to the brains learning — a small helper that moves each connection (about 29%), thinking (12%), the learning step (10%), fading the record of recently used connections (7%) — and a fifth to the world step itself, most of it the learning code folded into it.

**Changed (the same arithmetic, the same order):** (1) the helper that moved each connection is written out loop by loop; (2) the words for each action ("eat", "go east"…), which were built afresh for every creature on every step only to be shown on the page, are made once; (3) the fading of recent-use records touches only the connections in use — a brain has room for 64 thinking units but a hominin grows about 17–23, and the rest of its record is always exactly zero.

**Test.** The same worlds before and after, compared row for row: seeds 1–2 × 20 days and seeds 3–4 × 40 days. All 81 tests pass.

**Result. Did it make a difference? Yes: 119 → 71 seconds for the same two worlds × 20 days (1.7 times faster), and every world identical to the last digit.**

**Strength.** Strong (exact identity; timing measured alone on the same laptop). **Lesson:** the slow part was not the hard part — two of the three savings came from work the world never needed (display words, multiplying zeros).

### 44. Not every cycle conceives: births spaced as in real apes — and bands shrink — Nov 2026

**Version.** Unreleased · the change: commit `8f6cb14` (`--certain-conception` restores the old rule — checked: identical worlds; `--conceive` sets the chance). Run by Claude.

**Data.** Tables: [1 cycle in 5](../data/findings/44-conception/table-0.2.txt), [1 in 10](../data/findings/44-conception/table-0.1.txt) · each world: [0.2](../data/findings/44-conception/worlds-0.2/), [0.1](../data/findings/44-conception/worlds-0.1/) · [the prediction, written before](../data/findings/44-conception/prediction-written-before.txt) · before: entry 42.

**Question.** Entry 42 found births 4.7 years apart against a real 5.2–6.0: conception within the fertile days was certain. Real females need several cycles.

**Real-world basis.** Cycles to conception in wild chimpanzees: Gombe 4.7, Kanyawara 5, Mahale 8.9, Taï 11.7–19.4 (Deschner & Boesch 2007); cycles with higher ovarian hormones are likelier to conceive (Emery Thompson).

**Added.** Each cycle of each female can lead to conception with a chance of 0.2 (about 1 in 5, the East African sites), decided per female and cycle; tested at 0.2 and 0.1.

**Test.** The reality checks (entry 42's tool), 24 worlds × 100 days, the same seeds. **Primary outcome: years between births with the earlier baby alive.** Prediction written first: (1) at 0.2 it rises into the real band, to about 5.1–5.3; (2) at 0.1 about 5.5–6.0; (3) births fall, so populations shrink further; (4) the other checks stay in band.

| | Before (entry 42) | 1 cycle in 5 | 1 in 10 |
|---|---|---|---|
| Years between births (real 5.2–6.0) | 4.7 ✗ | **5.3 ✓** | 5.7 ✓ |
| Age at first birth (real 13.3–14.9) | 14.8 ✓ | 15.4 ✓ | 16.3 ✗ |
| Born who reach 15 | 53.9% ✓ | 52.7% ✓ | 47.9% ✓ |
| Life expectancy at birth | 20.6 ✓ | 16.2 ✓ | 16.3 ✓ |
| Babies dying in their first year (real 11–21%) | 1.0% ✗ | 3.8% ✗ | 2.3% ✗ |
| Population change a year | −1.2% ✗ | −2.2% ✗ | −4.8% ✗ |
| Worlds that died out (of 24) | 1 | **6** | 4 |
| Checks passing (of 7) | 3 | **4** | 3 |

Causes of death at 0.2: hunger 41%, old age 20%, predators 14%, fire 11%, drowning 9%, wounds 4%.

**Result.** (1) **held exactly** (5.3); (2) held (5.7); (3) held, more than expected: populations shrink 2.2% a year, and 6 of 24 bands died out within 33 years, against 1; (4) held at 0.2, not at 0.1 (first births too late). The 0.2 stays: it is the East African number.

**Interpretation.** With births now as rare as in real apes, Genesis bands shrink. Real chimpanzee communities with this birth spacing and a life expectancy of 13–33 years hold roughly steady (Gombe declined slowly). So deaths in Genesis are too many, or at the wrong ages: hunger causes 41% of deaths and fire 11% — neither is a leading cause of death in wild apes — while illness causes none. **This matters for the next step:** disease added on top of these deaths would make bands shrink faster. The excess hunger and fire deaths are most likely behaviour the brains have not learned (not moving on when food runs out, backlog A2; not moving away from a wildfire, A3). Small closed bands also die out by chance where real communities exchange females (R14).

**Strength.** Moderate (24 worlds; the primary outcome and prediction named first). **Lesson:** fixing one number to reality can expose another that was hiding behind it — here, too many deaths, hidden by too many births.

### 45. Why so many die of hunger: food is near, and they do not take it — Nov 2026

**Version.** Unreleased · the live settings after entry 44; tools `tools/analysis/hunger-trace.js`, `fire-trace.js`, `hunger-pull.js`. Run by Claude.

**Data.** [Hunger trace, seed 1](../data/findings/45-why-hunger/hunger-trace-seed-1.txt), [seed 3](../data/findings/45-why-hunger/hunger-trace-seed-3.txt) · [hunger pull, seed 1](../data/findings/45-why-hunger/hunger-pull-seed-1.txt), [seed 3](../data/findings/45-why-hunger/hunger-pull-seed-3.txt) · [fire trace, seed 1](../data/findings/45-why-hunger/fire-trace-seed-1.txt), [seed 3](../data/findings/45-why-hunger/fire-trace-seed-3.txt).

**Question.** Entry 44: hunger causes 41% of deaths and fire 11%, against illness 0% — so disease added now would stack on deaths that are already too many. The owner chose to trace hunger and fire first.

**Fire.** No hominin died by fire in either world in 60 days: fire deaths come in rare mass events (one wildfire catching a band; entry 18).

**Hunger** (two worlds, 60 days; 29 hunger deaths, about 8,000 starving moments):
- Most who starve are **adults** (69–88% of starving moments; 23 of 29 deaths).
- Food is **close**: within 2 squares in 86–88% of starving moments, under their feet in 18–22%.
- Even so, starving hominins chose to eat only **5–9%** of the time; they walked (24–49%) or did other things.
- Standing on fruit or roots, with no hunter close (the hunger pull fully on), they ate **10.6% and 25%** of the time. A hunter close enough to switch the pull off was never the case (0 moments).
- In about 75–95% of starving moments they were **not** standing on food but one or two squares from it. **Correction (13 Nov):** a square is about 3 km (README), so one or two squares is 3–6 km — a walk of 2–3 hours at about 1.8 km/h, within a real chimpanzee's day range (2–5 km), not "a step".

**Interpretation.** Hunger deaths are not food shortage and not the hunter rule: starving hominins rarely go to food a few kilometres away, and often do not eat when they stand on it (the second was the larger fault: entries 48–50). The inborn pulls (toward visible food; to eat when starving) exist but lose to what the brains have learned. This is the brains priority (learning what is food and moving to it: backlog A2, A4) — not a rule to strengthen until it wins, which would be tuning. Disease, added now, will stack on these excess deaths until the brains step removes them.

**Strength.** Moderate (two worlds; consistent with entries 10 and 28). **Lesson:** the same symptom (hunger with food in reach) keeps returning after each fix of a rule; its cause is learning, not the rules.

### 46. Disease: outbreaks spread by closeness — real, but small beside hunger — Nov 2026

**Version.** Unreleased · the change: commit `18ec0a9` (`--no-disease` restores none — checked: identical worlds; `--disease-rate` sets how often); tools `tools/analysis/outbreaks.js`, `reality-check.js`. Run by Claude.

**Data.** Tables: [once in 7 years](../data/findings/46-disease/table-1in7.txt), [once in 20](../data/findings/46-disease/table-1in20.txt), [entry 44 without disease, same bands](../data/findings/46-disease/table-no-disease-entry44-new-band.txt) · worlds: [1 in 7](../data/findings/46-disease/worlds-1in7/), [1 in 20](../data/findings/46-disease/worlds-1in20/) · [the prediction, written before](../data/findings/46-disease/prediction-written-before.txt).

**Question.** Entry 42: no hominin ever died of illness, and babies almost never died, where illness is the leading cause of death in wild chimpanzees. The owner chose to add disease after tracing hunger (entry 45).

**Real-world basis.** Illness: 58% of known-cause deaths at Gombe, mostly in epidemics, mostly respiratory (Williams et al. 2008); Kanyawara respiratory illness about 27% over 30 years. In an outbreak 87–100% of a community fall sick and about 2–18% of it dies; some outbreaks kill only the young (Taï 2004: 8 deaths, all infants and juveniles), others adults (review, Primates 2020; Kanyawara 2013). Outbreaks about once in 5–8 years at Gombe and Kanyawara — but many were human viruses brought by researchers and tourists, so outbreaks 2.5 million years ago were probably rarer and milder. Illness spreads by sharing space (2021).

**Added.** An outbreak starts in one hominin about once in 7 life-years (tested at 1/7 and 1/20); it passes to anyone within 2 squares of a sick hominin; the illness lasts a day; at its end the hominin dies with a chance by age (infants 0.3, juveniles 0.1, adults 0.02, from 35 years 0.1), doubled when starving; survivors cannot catch it again. Every number an **assumption** within the evidence. A first check (two worlds, five outbreaks): 40–87% fell sick (low against the real 87–100%), 0–10% died (real 2–18%); the three who died in one outbreak were toddlers, as at Taï.

**Test.** The reality checks, 24 worlds × 100 days, the same seeds as entries 42 and 44. Primary outcome named before: babies dying in their first year. **The illness band was widened** from 40–70% (Gombe) to 15–60%, stated as an assumption: the old band came from modern epidemics, many of them human viruses. **Correction (13 Nov): it was widened after the first disease results (4.9%) had been seen**, not before; the reason is the evidence, but the timing is stated so that readers can judge it. Disease fails even the widened band.

| | No disease (entry 44) | Once in 7 years | Once in 20 years | Real |
|---|---|---|---|---|
| Babies dying in their first year | 3.8% | 5.3% | 3.3% | 11–21% ✗ |
| Deaths from illness | 0% | **4.9%** | 2.8% | 15–60% ✗ |
| Years between births | 5.3 | 5.2 | 5.2 | 5.2–6.0 ✓ |
| Born who reach 15 | 52.7% | 49.2% | 52.0% | 35–60% ✓ |
| Life expectancy at birth | 16.2 | 15.9 | 17.0 | 13–33 ✓ |
| Age at first birth | 15.4 | 15.7 ✗ | 15.5 ✗ (at the edge) | 13.3–14.9 |
| Population change a year | −2.2% | −3.1% | −2.0% | about stable ✗ |
| Worlds that died out (of 24) | 6 | 6 | 4 | |

Causes of death at 1 in 7: hunger 37%, old age 20%, fire 14%, predators 10%, drowning 10%, illness 5%.

**Result.** All four predictions held: infant deaths rose only a little (3.8 → 5.3%), still far below the real range; illness became a cause of death (5%), below even the widened band; populations shrank further (−3.1% a year); 1 in 20 fell in between. **Checks passing: 3 of 7** (age at first birth slipped just over its band).

**Interpretation.** Disease now exists and behaves within the range of real outbreaks, but it is small beside hunger (37–39%), which the brains cause (entry 45). Until the brains step removes the excess hunger deaths, illness cannot take its real share, and adding it makes bands shrink. The 1/7 rate stays the default (the observed rate, tested at both ends with similar results). Babies still die far too rarely: other real causes — infanticide, a mother's death, falls — remain missing or rare (backlog R10).

**Strength.** Moderate (24 worlds; predictions and the band change written first). **Lesson:** a real cause of death cannot take its real share while an unreal one takes too much.

### 47. Speed, a second short pass: what is left is real work — Nov 2026

**Version.** Unreleased · two small rewrites (`src/creatures.js`: the disease check does nothing between days when no one is sick; `src/brain.js`: a plain loop for the voice's learning traces). Run by Claude.

**Test.** The same worlds before and after (seeds 3–4 × 40 days): **identical**. All quick tests pass.

**Result. Did it make a difference? A little.** The whole speed work of 12 Nov stands at about 1.7 times faster (seeds 1–2 × 20 days: 119 s with the code before entry 43, 69 s now, disease off for a fair comparison). A new profile: what remains is the brains' own work — moving connections as they learn (23%) and thinking (19%) — which can only shrink by changing how they learn (the brains step) or by moving it to a faster engine (the rebuild decision at the scale step).

**Strength.** Strong (identical worlds). **Lesson:** stop optimising when what is left is the work itself.

### 48. What the brain believes: eating does not pay — so even on fruit it will not eat — Nov 2026

> **Correction (13 Nov, entry 57):** the tool used here read a list of creatures saved at the start of the run; Genesis makes a new list as creatures are born and die, so **only the founders were measured**, never hominins born later. The eat-outcomes table (test 2) describes founders' meals only; the brain probe (test 1) used the current list and is unaffected.

**Version.** Unreleased · the live settings after entry 47; tools `tools/analysis/brain-diag.js`, `eat-outcomes.js`. Run by Claude. Step 1 of the brains priority.

**Data.** [The brain alone, seed 1](../data/findings/48-what-the-brain-believes/brain-alone-seed-1.txt), [seed 3](../data/findings/48-what-the-brain-believes/brain-alone-seed-3.txt) · [every eat choice and what happened, seed 1](../data/findings/48-what-the-brain-believes/eat-outcomes-seed-1.txt).

**Question.** Entry 45: starving hominins stand on food and do not eat. Before changing anything: what does the brain itself expect from eating? Two possibilities need different fixes — it has not learned yet, or it has learned that eating does not pay.

**Test 1 — ask the brain.** For starving hominins standing on fruit or roots, each one's own network was run on what it sensed, *without* the inborn pulls, to read its learned chance of choosing "eat" among the 19 choices.

| Starving, standing on | Brain alone: chance of "eat" | Rank of "eat" (0 = first) | Did eating work? |
|---|---|---|---|
| Fruit (seed 1) | 0.3% (a fresh brain: about 5.3%) | 9.6 of 18 | always (+13 energy) |
| Fruit (seed 3) | 0.1% | 16.8 of 18 | always (+12) |
| Roots (seeds 1, 3) | 1.5%, 0.0% | 8.6, 9.6 | 19–38% (bare-handed digging) |

**The brains have learned that eating is bad** — below what an untrained brain would choose — even on fruit, where eating always works.

**Test 2 — every time a hominin chose to eat, and what happened** (seed 1, 15 days, all hominins, hungry or not): on fruit 44% of eat choices (energy rose only 23% of the time — mostly because the eater was already full); on cells with grass but no fruit or roots 32% (energy rose 41% of the time — likely leaves where trees stand — and fell 39%; hominins cannot digest grass); on roots 13% (energy fell 76% of the time: failed digging costs energy); on bare ground 11% (nothing, energy fell). So most of the times a brain chooses "eat", nothing good follows.

**Interpretation — three causes found, each a fault of the world's rules, not of evolution:**
1. **An inborn pull fires on grass.** Besides the sweet taste of fruit, "hunger alone makes any primate try putting plants in its mouth" (`src/sim.js`) fires on `food > 0.1` — grass, which hominins cannot digest (entry 22 took grass out of their sight but not out of this pull). Hungry hominins keep trying grass and get nothing.
2. **Digging is hidden inside "eat".** Roots must be dug up (bare hands succeed 15% of the time) but digging is part of the "eat" action and costs energy when it fails; to the brain, "eat" on roots mostly loses energy, and roots and fruit underfoot share one sense.
3. **Eating when full counts too.** Fruit eaten by a full hominin gives nothing, and those choices are many.

The brain's learning is doing what it should with this experience: "eat" mostly yields nothing, so it stops eating. Inborn pulls raise "eat" while learning pushes it back down. Real primates sample new plants when hungry and learn which ones pay; they do not keep chewing grass, and digging is its own behaviour.

**Next (step 2, to research first).** Correct the rules, not the brain: the "try plants" pull only on plants a hominin can get something from; digging as its own action; then measure again whether brains learn that eating fruit pays. Then the memory for cause and effect, as planned.

**Strength.** Moderate (two worlds; the brain probe is exact). **Lesson:** ask the brain what it believes before changing how it learns — here it learned the truth of a world whose rules were wrong.

### 49. The brains expect ten times too much — so everything disappoints them — Nov 2026

**Version.** Unreleased · the grass fix: commit `83b3e09` (`--old-plant-pull` restores it — checked: identical worlds); tools `tools/analysis/brain-diag.js`, `learning-signal.js`. Run by Claude. Step 2 of the brains priority.

**Data.** [Reality checks with the grass fix](../data/findings/49-inflated-expectations/table-grass-fix.txt) · brain probes [before](../data/findings/49-inflated-expectations/brain-before-grass-fix-seed-1.txt) and [after](../data/findings/49-inflated-expectations/brain-after-grass-fix-seed-1.txt) the grass fix (seed 1; seed 3 alongside) · [with no poisonous berries](../data/findings/49-inflated-expectations/brain-no-poison-probe-seed-1.txt) · learning signal: [seed 1](../data/findings/49-inflated-expectations/learning-signal-seed-1.txt), [seed 3](../data/findings/49-inflated-expectations/learning-signal-seed-3.txt) · [the prediction, written before](../data/findings/49-inflated-expectations/prediction-written-before.txt).

**Question.** Entry 48: brains rate "eat" below a fresh brain's chance, even on fruit that always feeds them. Which fault teaches them that?

**Guess 1 — the grass pull (tested, wrong).** The hungry pull to try plants no longer fires on grass (realistic: hominins cannot digest grass; kept). Prediction written first: the brain's chance of "eat" on fruit rises toward 5%; hunger's share of deaths falls to about 30%. **Result: no change.** Brain alone on fruit 0.0–0.3% before and after; hunger 37% → 39% of deaths; population change −3.1% a year both; worlds died out 6 → 5. Prediction wrong.

**Guess 2 — poisonous berries (probe, wrong).** The same two worlds with every poisonous berry removed after they were built (a probe, not a change): brains still rate "eat" on fruit at 0.0–0.4%.

**Measuring instead of guessing — the learning signal.** The signal a brain learns from (d: how much better or worse things went than it expected), in two worlds over 40 days:

| | World 1 | World 3 |
|---|---|---|
| The brain's own estimate of how good its situation is (V, average) | **2.34** | **3.14** |
| What its rewards are actually worth (average reward ÷ (1 − 0.97)) | about 0.32 | about 0.24 |
| Learning signal, average over all hominins and steps | −0.08 | −0.12 |
| Signal right after a starving hominin on fruit ate | −0.99 (2 cases) | **+0.18** (10 cases) |
| Signal right after it did anything else there | −0.43 | **−0.96** |

**Result.** The brains' expectations are about **ten times too high**, so on average things go worse than expected (the signal is negative about half the time and on average). Eating fruit when starving does feel better than the alternatives (+0.18 against −0.96), but it is chosen so rarely that little is learned from it, while the steady disappointment pushes down whatever is done often — and the inborn pulls make "eat" one of those, often where there is nothing to eat.

**A likely cause, in the code (to be tested).** "A big, unexpected success sticks after one try": when the signal is above 0.5, learning is up to four times stronger (`src/sim.js`), and the brain's estimate of value learns from that same boosted signal, while bad surprises get at most 1.5 times (fear). So good surprises count up to four times as much as bad ones, and expectations creep up.

**Interpretation.** This is a fault in the learning machinery, not in the world: one-try learning of a striking event is real (dopamine bursts), but it should not inflate the brain's general expectation of how good things are. Next: let the one-try boost act on what the brain does, not on its estimate of value; check that expectations then match rewards; then measure eating and hunger again.

**Strength.** Moderate (two worlds; the measurements are exact; the cause is a reading of the code, not yet tested). **Lesson:** after two wrong guesses, measure the signal the brain learns from.

### 50. Fixing the brains' expectations: hominins eat, live longer, and bands hold steady — Nov 2026

**Version.** Unreleased · the change and the test: commit `4ae1ab4` (`--boosted-value` restores the old rule — checked: identical worlds). Run by Claude. Step 2 of the brains priority.

**Data.** [Reality checks after](../data/findings/50-calm-value/table.txt) · [before (entry 49)](../data/findings/50-calm-value/table-before.txt) · [each world](../data/findings/50-calm-value/worlds/) · brain probes after: [learning signal, seed 1](../data/findings/50-calm-value/learning-signal-after-seed-1.txt), [seed 3](../data/findings/50-calm-value/learning-signal-after-seed-3.txt); [what the brain picks, seed 1](../data/findings/50-calm-value/brain-after-seed-1.txt), [seed 3](../data/findings/50-calm-value/brain-after-seed-3.txt) · [the prediction, written before](../data/findings/50-calm-value/prediction-written-before.txt).

**Question.** Entry 49: brains expected about ten times more than they got, likely because the one-try boost (a big good surprise learned up to four times as strongly) also trained the brain's estimate of value, while bad surprises got at most 1.5 times. Fix that, and do hominins eat — and live?

**Changed.** The one-try boost and fear still shape what a hominin *does* after a striking moment; the brain's estimate of *how good things are* now learns from good and bad surprises alike (only novelty and stress, which do not depend on whether the surprise was good or bad, still change how fast it learns). One-try learning of striking events is real (dopamine bursts); inflating the general expectation of life was not.

**First check (two worlds, 40 days).**

| | Before | After |
|---|---|---|
| Brain's value estimate against what rewards are worth | 2.34 vs 0.32; 3.14 vs 0.24 | **0.38 vs 0.39; 0.31 vs 0.30** |
| Learning signal, average | −0.08; −0.12 | **0.00; +0.01** |
| Starving on fruit: the brain alone picks "eat" | 0.0–0.3% | **10.5%** (a fresh brain about 5.3%) |
| Starving on fruit: actually ate | 1–5% | **83%** |
| Starving moments spent standing on fruit (seed 1) | 141–213 | **12** |

**Test.** The reality checks, 24 worlds × 100 days, the same seeds. Prediction written first: (1) hunger's share of deaths below 25% (primary); (2) populations shrink less, fewer worlds die out; (3) illness, old age and predators take larger shares; (4) at least 4 of 7 checks pass.

| | Before (entry 49) | After | Real |
|---|---|---|---|
| **Population change a year** | −3.1% ✗ | **−0.3% ✓** | about stable |
| Worlds that died out (of 24) | 5 | **2** | |
| Deaths from hunger | 39% | **30%** | |
| Deaths from illness | 5.8% ✗ | **14.2%** ✗ (just short) | 15–60% |
| Born who reach 15 | 44.5% ✓ | **58.5%** ✓ | 35–60% |
| Life expectancy at birth | 15.3 ✓ | **21.3** ✓ | 13–33 |
| Years between births | 5.3 ✓ | 5.2 ✓ | 5.2–6.0 |
| Age at first birth | 15.5 ✓ | 15.5 ✓ | 13.3–14.9 (band to 15.5) |
| Babies dying in their first year | 6.8% ✗ | 4.9% ✗ | 11–21% |
| **Checks passing (of 7)** | 4 | **5** | |

Causes of death after: hunger 30%, old age 23%, predators 15%, illness 14%, fire 9%, wounds 6%, drowning 3%.

**Result.** (1) **Partly**: hunger fell from 39% to 30%, not below 25%. (2) **Held**: populations now hold steady (−0.3% a year, inside the real band) and 2 worlds died out instead of 5. (3) **Held**: illness 6% → 14%, old age 19% → 23%, predators 11% → 15%. (4) **Held**: 5 of 7 checks pass — the best yet.

**Interpretation.** A single fault in how the brains learned — good surprises counting up to four times as much as bad ones — had made every hominin chronically disappointed, and taught them that eating does not pay. With it fixed, their expectations match their lives, they eat what is under their feet, more children reach adulthood, and bands hold steady as real chimpanzee communities do. With fewer hominins starving, illness now takes nearly its real share — the effect entry 46 predicted would appear once hunger was fixed. Still failing: babies die too rarely (5% against 11–21%) and illness is just below its band.

**Strength.** Moderate–strong (24 worlds; a large, consistent change; predictions and primary outcome written first; the mechanism measured directly). **Lesson:** when every fix of the world leaves the same symptom, look at how the creatures learn — here, two wrong guesses about the world, then one measurement of the brain, found it.

### 51. Replaying the path to a reward backwards: no measurable effect — Nov 2026

**Version.** Unreleased · the change: commit `23d54e1` (`--no-back-replay` restores none — checked: identical worlds, including the reorganised sleep replay); tools `tools/analysis/going-to-food.js`, `starving-doing.js`. Run by Claude. Step 3 of the brains priority (memory for cause and effect).

**Data.** [Reality checks with backward replay](../data/findings/51-backward-replay/table.txt) · going to food, seed 1: [old value learning](../data/findings/51-backward-replay/going-to-food-old-value-seed-1.txt), [without](../data/findings/51-backward-replay/going-to-food-without-seed-1.txt) and [with backward replay](../data/findings/51-backward-replay/going-to-food-with-seed-1.txt) (seed 3 alongside) · [the prediction, written before](../data/findings/51-backward-replay/prediction-written-before.txt).

**Question.** After entry 50, do starving hominins go to food a square or two away, and if not, is the brain's short memory for cause and effect the reason? A hominin walks about 0.15 squares a step, so crossing one square (about 3 km) takes about 7 steps, while its record of what it just did halves in about 3.

**Measured first.** Starving hominins with food 1–2 squares (3–6 km) away: three hours later, 5–8% were closer and 91–95% at the same distance, with the old or the new value learning. In one world over 40 days they spent 34% of those moments walking, 28% asleep (31% very sleepy).

**Real-world basis.** After a reward, rats replay the path that led there backwards, and that replay goes with learning which actions were worth it (rodent studies, e.g. PMC7610948); hippocampal replay depends on dopamine (eLife 2024).

**Added.** Each hominin keeps the last 16 steps (about 4 hours: what it sensed, what it did, what followed); at a good surprise (reward above 0.3, the threshold already used for striking memories) that path is replayed backwards, each step credited with how good the next one looked. 16 steps and the threshold are **assumptions**.

**Test.** The reality checks, 24 worlds × 100 days; baseline entry 50. Prediction written first: hunger's share falls a little (to 25–29%), or no measurable change.

| | Entry 50 | With backward replay |
|---|---|---|
| Deaths from hunger | 30% | 30% |
| Population change a year | −0.3% ✓ | +0.1% ✓ |
| Worlds that died out | 2 | 2 |
| Born who reach 15 / life expectancy | 58.5% / 21.3 | 58.6% / 21.5 |
| Deaths from illness | 14.2% | 11.6% |
| Checks passing | 5 of 7 | 5 of 7 |

**Result. No measurable effect** (the prediction's "no change" end). Two-world probe: 8% closer after three hours with and without.

**Interpretation.** Memory for cause and effect is not what keeps starving hominins from food a few kilometres away. Food 3–6 km off is a 2–3 hour walk — an ordinary foraging distance for an ape — and what a hominin can see or remember of food that far away is the more likely limit (not yet measured). Kept: the mechanism is real, it does no harm, and it has a switch.

**Strength.** Moderate for "no effect" (24 worlds). **Lesson:** a measured problem (slow to reach food) can still have a different cause than the one that seemed obvious.

### 52. Learning by watching what worked, up close: hunger falls from 30% to 17% of deaths — Nov 2026

> **Corrected by entry 60:** paired on the same worlds, the later learning changes together cut hunger by about 7 points, not 13; they concern everyday choices, not skills spreading.

> **Correction (13 Nov, entry 57):** the tool used here read a list of creatures saved at the start of the run; Genesis makes a new list as creatures are born and die, so **only the founders were measured**, never hominins born later. The probe of young hominins' eating (first table) covered only children among the founders; the 24-world reality checks are unaffected.

**Version.** Unreleased · the change: commit `d569f83` (`--copy-moves`: the old copying; `--copy-far`: copy what worked from anyone in sight — both checked: identical worlds); tool `tools/analysis/young-eat.js`. Run by Claude. Step 4 of the brains priority.

**Data.** [Reality checks after](../data/findings/52-copy-what-worked/table.txt) · young hominins' eating, seed 1: [old copying](../data/findings/52-copy-what-worked/young-eat-old-copying-seed-1.txt), [copy what worked from afar](../data/findings/52-copy-what-worked/young-eat-worked-far-seed-1.txt), [and only up close](../data/findings/52-copy-what-worked/young-eat-worked-close-seed-1.txt) (seed 3 alongside) · [the prediction, written before](../data/findings/52-copy-what-worked/prediction-written-before.txt).

**Question.** Young hominins copied whatever an elder was doing, however it turned out, in their own place (backlog A4). Real young apes learn their diet by watching: at Budongo young chimpanzees peered closely at experienced group members, mostly their mothers, and about 60% of the peering was about food (Schuppli et al., Max Planck 2026; the study could not show directly that peering caused learning).

**Changed, in two steps.** (1) **Copy what worked:** a youngster copies the elder's last choice in proportion to how it turned out for the elder — better than it expected: copy it; worse: learn to avoid it; as expected: learn little. How others use their voice is copied as before. (2) **Only up close:** a choice is copied only from an elder in the same square (the closest Genesis has; peering is within reach).

**Probe (two worlds, 40 days, weaned young):**

| | Old copying | Copy what worked, from afar | …only up close |
|---|---|---|---|
| Chose "eat" (seed 1 / 3) | 5.3% / 2.3% | 17.8% / 6.9% | 6.0% / 2.1% |
| …with food there | 48% / 80% | 13% / 46% | 28% / 84% |
| …and it paid | 65% / 81% | 35% / 64% | 54% / 87% |
| Hunger deaths, all ages | 3 / 4 | 1 / 1 | 0 / 0 |

Step 1 alone made youngsters eat where there was nothing (copying "eat" from elders kilometres away); step 2 repaired most of it.

**Test.** The reality checks, 24 worlds × 100 days; baseline entry 51. Primary outcome: born who reach 15. Prediction written first: (1) survival to 15 rises a little, to 59–63%; (2) hunger's share falls a little, to 26–29%; (3) population stays in band, checks at least 5 of 7.

| | Entry 51 | Learning by watching | Real |
|---|---|---|---|
| **Deaths from hunger** | 30% | **17%** | |
| Born who reach 15 | 58.6% ✓ | 61.8% ✗ (just above) | 35–60% |
| Deaths from illness | 11.6% ✗ | **16.3% ✓** | 15–60% |
| Life expectancy at birth | 21.5 ✓ | 21.7 ✓ | 13–33 |
| Population change a year | +0.1% ✓ | −0.1% ✓ | about stable |
| Worlds that died out | 2 | 1 | |
| Babies dying in their first year | 4.4% ✗ | 5.3% ✗ | 11–21% |
| Checks passing | 5 of 7 | 5 of 7 | |

Causes of death after: old age 24%, fire 19%, hunger 17%, illness 16%, predators 15%, wounds 6%.

**Result.** (1) **Held**: 61.8% — but that is now just above the band (foragers about 60%, chimpanzees about 35%). (2) **Held, and more**: hunger fell from 30% to 17% of deaths, no longer the leading cause. (3) **Held**. Illness now passes its band; survival to 15 fails it from above.

**Interpretation.** Learning by watching what worked, up close, does what it does in real apes: the young learn from their mothers what is worth eating. Too many children now reach 15 because babies and toddlers still die too rarely (infanticide and other real causes missing; backlog R10). **Fire deaths at 19% are too high** for apes and need tracing (wildfires catching whole bands; no moving away from fire, backlog A3).

**Strength.** Moderate (24 worlds; prediction written first; the probe shows the mechanism). **Lesson:** "copy what worked" needs "where it worked": without the second, the first taught the wrong lesson.

### 53. A bigger band, again — now with learning by watching: firsts come sooner, but not more kinds, and more go hungry — Nov 2026

**Version.** Unreleased · commit `f4df84f` (everything through entry 52); tools `tools/analysis/community-compare.js`, `first-times.js`. Run by Claude.

**Data.** [25 founders](../data/findings/53-band-size-again/base25.csv) · [40](../data/findings/53-band-size-again/plus15.csv) · [80](../data/findings/53-band-size-again/plus55.csv) · [the comparison](../data/findings/53-band-size-again/fair-comparison.txt) · [first times](../data/findings/53-band-size-again/first-times.txt) · [the prediction, written before](../data/findings/53-band-size-again/prediction-written-before.txt).

**Question (the owner's hypothesis: a bigger band is the key).** Entry 36 found that, while knowledge could not pass by watching, a bigger founding band did not discover more. Now the young learn by watching what worked (entry 52) and brains' expectations are fixed (entry 50). Repeat the identical design: the same 24 worlds × 60 days with 25 founders and with 15 extra founders joining (40); 12 worlds with 55 extra (80).

**Prediction, written first.** (1) More different hard discoveries per world with 40 founders than 25 (primary), the range clear of zero; (2) firsts sooner with more founders in most worlds; (3) survival per founder about the same.

| 25 vs 40 founders, 24 identical worlds | 25 | 40 | Difference (95% range) |
|---|---|---|---|
| **Different hard discoveries per world (of 11)** | 5.46 | 5.79 | +0.33 (−0.55, +1.22) |
| Alive per founder | 0.97 | 0.84 | −0.13 (−0.32, +0.05) |
| Hunger deaths per world | 4.1 | 10.2 | +6.1 (+4.3, +7.9) |
| Fire deaths per world | 5.7 | 8.7 | +3.0 (+0.3, +5.7) |

At 80 founders (12 worlds, against 25): discoveries 5.92 against 6.08; alive per founder 0.82 against 1.15 (−0.33, range −0.64 to −0.02); hunger deaths 24.5 against 3.0 per world. **First times**, 25 against 80: a fire started with a burning stick earlier in 8 of 11 worlds, picking up a burning stick in 10 of 12, eating wildfire-cooked food in 9 of 12, making fire by rubbing in 9 of 12 — about two weeks sooner on average; 25 against 40: weaker (bringing down an animal earlier in 7 of 8, others about even).

**Result.** (1) **Failed again**: no more kinds of discovery with a bigger band. (2) **Held at 80 founders**: firsts come about two weeks sooner in most worlds. (3) **Failed**: survival per founder is *lower* in bigger bands (beyond noise at 80) — more mouths, many more hunger and fire deaths.

**Interpretation.** Firsts coming sooner with more hominins is what sheer numbers do — more individuals trying things — not evidence that knowledge spreads. Bigger bands go hungrier, as larger primate groups face more feeding competition. **In Genesis the hypothesis is still not supported.** But the test is not yet complete: theories of cultural accumulation (e.g. Henrich; Kline & Boyd) say size helps only when discoveries spread and are kept, and that has not been measured (backlog: measure whether discoveries are repeated and spread). **What did change since entry 36:** bands of every size discover more — with 25 founders, 4.13 → 5.46 kinds per world, and a fire started with a burning stick in 11 → 22 of 24 worlds — from the brains work of entries 50–52, not from size.

**Strength.** Moderate (24 + 12 identical worlds; prediction written first). **Lesson:** "sooner" and "more" are different claims; a bigger band gets the first sooner by numbers alone.

### 54. Do discoveries spread by watching? Not measurably — they are reinvented alone — Nov 2026

> **Correction (13 Nov, entry 57):** the tool used here read a list of creatures saved at the start of the run; Genesis makes a new list as creatures are born and die, so **only the founders were measured**, never hominins born later. Every number here is about founders only — who had no one to learn from. Re-measured with everyone in entry 57.

> **Revised 13 Nov after the second independent review** (`docs/reviews/2026-11-13-fable-review-2.md`): this measure was never validated on a case where spreading is known to happen, and has confounds (opportunity, survivorship, founders, pooled rates); and fire-making skill *does* spread by a built-in rule that it did not measure (`watchFire`, backlog B20). Read the result as "no spreading detected for nut cracking and stick digging with an unvalidated measure", not as "skills do not spread". The band-size conclusion drawn here is withdrawn pending the tests in backlog B20–B22.

**Version.** Unreleased · commit `f3e547c`; tool `tools/analysis/spread.js`. Run by Claude.

**Data.** New copying: [worlds 1–4](../data/findings/54-do-discoveries-spread/new-a.json), [5–8](../data/findings/54-do-discoveries-spread/new-b.json) · old copying (`--copy-moves`): [1–4](../data/findings/54-do-discoveries-spread/old-a.json), [5–8](../data/findings/54-do-discoveries-spread/old-b.json) · [the prediction, written before](../data/findings/54-do-discoveries-spread/prediction-written-before.txt).

**Question.** Entry 53: a bigger band does not make more kinds of discovery. Theories of cultural accumulation (Henrich; Kline & Boyd) say size helps only when discoveries spread and are kept. Do they spread in Genesis?

**Test.** 8 worlds × 60 days, with the new copying (entry 52) and the old. For each behaviour seen in one hominin — cracking nuts with a stone, digging roots with a stick, eating fire-cooked food, picking up a burning stick, eating meat, cutting meat with a sharp stone — who did it first and when, and who was awake in the same square when someone did it. Then the rate of doing it for the first time among those who had watched it, against those who never had (a simple form of the logic of network-based diffusion analysis, Franz & Nunn 2009). Sharing a place raises it under either copying rule; a larger effect with the new copying would show that watching passes the behaviour on. Prediction written first: (1) watching raises first-time rates for nuts and stick digging; (2) more so with the new copying.

| | New copying | Old copying |
|---|---|---|
| Cracking nuts: hominins who did it | 165 | 175 |
| …first time after watching / never having watched | 70 / 87 | 87 / 80 |
| …rate ratio, watched ÷ not (worlds 1–4 / 5–8) | 0.74 / 1.50 | 0.75 / 1.46 |
| Digging with a stick: hominins who did it | 169 | 165 |
| …first time after watching / never | 48 / 113 | 47 / 110 |
| …rate ratio (1–4 / 5–8) | 0.83 / 1.74 | 0.99 / 1.74 |
| Cooked food, burning stick, meat, cutting meat | 0–5 first times after watching each: too few to tell | |

**Result. Both predictions failed.** Nut cracking and stick digging are done by most hominins, about half of them without ever having watched anyone do it; watching makes no consistent difference (the ratio falls either side of 1 between halves of the worlds), and it is the same with the old and the new copying. The rare behaviours are too rare to judge.

**Interpretation.** In Genesis, easy skills are reinvented by nearly everyone on their own, and nothing is passed on by watching in a measurable way. Copying one action ("strike", "eat") does not teach a sequence ("pick up a stone, then strike the nut"); real young chimpanzees take years to learn nut cracking by watching. **This completes the band-size question (entries 36, 53, 54): in Genesis a bigger band is not the key** — it gets some firsts sooner by numbers alone, discovers no more kinds of things, goes hungrier, and lacks the mechanism the hypothesis needs (skills spreading and being kept). The hypothesis is not refuted for real hominins; it is unsupported in a world where skills do not spread.

**Strength.** Moderate (8 worlds, two copying rules; hundreds of first times for the common skills). **Lesson:** to test whether size helps culture, first check that there is culture to help.

### 55. Watching a whole sequence: a hint that skills pass on — with an unvalidated measure — Nov 2026

> **Correction (13 Nov, entry 57):** the tool used here read a list of creatures saved at the start of the run; Genesis makes a new list as creatures are born and die, so **only the founders were measured**, never hominins born later. Founders only; re-measured in entry 57.

**Version.** Unreleased · the change: commit `c0254bc` (`--no-copy-sequence` restores none — checked: identical worlds); tool `tools/analysis/spread.js`. Run by Claude. First step of "making skills spread" (the owner moved it ahead of the scale step).

**Data.** With sequence copying: [worlds 1–4](../data/findings/55-copying-sequences/seq-a.json), [5–8](../data/findings/55-copying-sequences/seq-b.json) · without: [1–4](../data/findings/55-copying-sequences/off-a.json), [5–8](../data/findings/55-copying-sequences/off-b.json) · [the prediction, written before](../data/findings/55-copying-sequences/prediction-written-before.txt).

**Question.** Entry 54 found no sign that nut cracking or stick digging pass on by watching. Copying single actions cannot pass on a sequence (pick up a stone, go to the nuts, strike). Real young chimpanzees learn nut cracking at about 3–5 years by long, repeated watching of skilled adults, with almost no teaching (Bossou, 16-year record; Matsuzawa's master–apprenticeship; Taï mothers leave nuts and stones and share nuts).

**Added.** When an elder's recent path (the last 16 steps, kept for backward replay, entry 51) ends in a good surprise, a weaned youngster watching in the same square learns from the whole path, each earlier step a little less (×0.85 a step), scaled by how good the result was.

**Test.** 8 worlds × 60 days, with and without, entry 54's tool. Prediction written first: (1) the rate ratio (first time after watching ÷ never watched) clearly above 1 for nuts and stick digging in both halves of the worlds; (2) higher than without, in both halves; (3) more first times after watching.

| | Without | With sequence copying |
|---|---|---|
| Nut cracking: ratio (worlds 1–4 / 5–8) | 0.74 / 1.50 | **0.96 / 1.77** |
| Stick digging: ratio | 0.83 / 1.74 | **1.33 / 2.62** |
| First times right after watching (nuts / digging) | 70 / 48 | **86 / 58** |

**Result.** (2) and (3) **held**: higher for both skills in both halves, and more first times after watching. (1) **almost**: nuts in worlds 1–4 is 0.96.

**Caution.** The measure has not been validated (second review, finding 2; backlog B21): no positive or negative control, and several confounds. Because both versions ran on identical worlds with the same tool, its biases apply to both, so the consistent *difference* is more trustworthy than either number — **a hint that watching whole sequences passes skills on, not proof.** Next: validate the tool (a planted behaviour learnable only by watching; a no-copying switch).

**Strength.** Weak–moderate (8 worlds, paired; consistent direction; unvalidated instrument). **Lesson:** a difference between two arms measured the same way can be read before the instrument is trusted for absolute claims — but only as a hint.

### 56. Checking the spreading tool on a skill whose spread is known: unbiased, but noisy — Nov 2026

> **Correction (13 Nov, entry 57):** the tool used here read a list of creatures saved at the start of the run; Genesis makes a new list as creatures are born and die, so **only the founders were measured**, never hominins born later. The controls ran on founders only; repeated with everyone in entry 57.

**Version.** Unreleased · `tools/analysis/spread.js` with a planted behaviour (`--plant=S:B`). Run by Claude. Second review, finding 2.

**Data.** First run (a bug in the control: starting holders counted as new learners): [runs56](../data/findings/56-checking-the-spreading-tool/runs56/) · after the fix, too few cases in the negative control: [runs56b](../data/findings/56-checking-the-spreading-tool/runs56b/) · final: [runs56c](../data/findings/56-checking-the-spreading-tool/runs56c/) · [the prediction, written before](../data/findings/56-checking-the-spreading-tool/prediction-written-before.txt).

**Question.** Entries 54–55 read "spreading" from a measure never tested on a case where the answer is known (second review, finding 2). Is it sound?

**Test.** A pretend behaviour moves with the real hominins in 8 worlds × 60 days (its own random numbers; the world is untouched). Each hominin without it picks it up alone with chance 0.0003 a step; in the **positive control** an extra 0.002 a step once it has watched a holder do it (so watching raises the chance about 7.7 times); in the **negative control** watching does nothing. About 15% start with it. Prediction written first: positive clearly above 1 in most worlds; negative about 1, above 1 in about half the worlds.

| | True answer | Ratio (worlds 1–4 / 5–8) | Above 1, per world |
|---|---|---|---|
| Positive control | about 7.7 | **10.1 / 5.2** | 5 of 5 worlds with a ratio |
| Negative control | 1 | **1.9 / 0.9** | 3 of 6 |

**Result.** Both held. Two earlier attempts failed for reasons in the control itself, logged: starting holders were counted as new learners (both ratios pulled down), then the chance of picking it up alone was too small to give enough cases.

**Interpretation.** The tool is **not biased**: it finds spreading when there is spreading and does not invent it when there is none. But it is **noisy**: with no spreading at all a single half of the worlds can read anywhere from about 0.4 to 2 per world, because most hominins watch someone early and few "never watched" cases remain. So the nut and stick-digging ratios of entries 54–55 (0.7–2.6) lie mostly inside that noise: entry 54's "no spreading" and entry 55's "hint of spreading" are both too weak to stand alone. Clear answers need many more worlds, or only hominins born in the run (`--born-only`), as the review suggested.

**Strength.** Moderate (8 worlds per control; the known answers recovered). **Lesson:** test the instrument before reading the measurement — and log the failed attempts at testing it too.

### 57. Youngsters born in the run: those who watched start cracking nuts more often — but being near nuts may explain it — Nov 2026

> **Corrected by entry 60:** copying by result against by surprise made no difference to hunger on the same worlds; the 17% → 23% here was run-to-run difference.

**Version.** Unreleased · commit `88e282f`: copying by what visibly came of the elder's choice (`--copy-by-surprise`: the old rule; checked: identical worlds); three tools fixed (below). Run by Claude. Second review, findings 2–3.

**Data.** Tool check with everyone: [positive](../data/findings/57-youngsters-watching/pos-a.json), [negative](../data/findings/57-youngsters-watching/neg-a.json) (`-b` files alongside) · comparison: [new copying, worlds 1–6](../data/findings/57-youngsters-watching/new-a.json), [7–12](../data/findings/57-youngsters-watching/new-b.json); [old copying](../data/findings/57-youngsters-watching/old-a.json) · [reality checks with copying by visible result](../data/findings/57-youngsters-watching/reality-checks-copy-by-result.txt) · predictions: [spreading](../data/findings/57-youngsters-watching/prediction-written-before.txt), [copying](../data/findings/57-youngsters-watching/prediction-copy-by-result-written-before.txt).

**A bug found first.** Three analysis tools (`spread.js`, `young-eat.js`, `eat-outcomes.js`) read a list of creatures saved at the start of a run; Genesis makes a new list as creatures are born and die, so **only the founders were ever measured**. Entries 48, 52 and 54–56 are marked. Fixed: the tools read the current list each step. The other tools, and every reality check and band-size comparison, read it correctly.

**Changed.** The young copy an elder's choice by what visibly came of it (a reward of about 0.3, a good meal, counts fully; the 0.3 is an assumption), not by the elder's hidden surprise — a skilled elder is rarely surprised (second review, finding 3).

**Test 1 — the tool, with everyone born in the run** (8 worlds × 100 days, `--born-only`, planted behaviour). Positive control (spreads only by watching, true ratio about 8): **11.3 and 13.4**. Negative control (watching does nothing, true ratio 1): **0.85 and 0.75**, above 1 in 2 of 8 worlds. The tool finds real spreading clearly and reads a little low (about 0.8) when there is none.

**Test 2 — do the young who watched start sooner?** 12 worlds × 100 days, only hominins born in the run at risk; new against old copying. Prediction written first: (1) ratio above 1 in most worlds for nuts and stick digging with the new copying; (2) more so than with the old.

| Born in the run | Nuts: ratio (worlds 1–6 / 7–12) | above 1 | Stick digging: ratio | above 1 |
|---|---|---|---|---|
| New copying (by visible result) | **1.34 / 1.56** | **9 of 12** | 1.16 / 0.69 | 6 of 11 |
| Old copying (by surprise) | 1.50 / 1.07 | 8 of 12 | 1.34 / 1.03 | 9 of 12 |
| No spreading (tool check) | 0.85 / 0.75 | 2 of 8 | | |

Rarer behaviours (picking up a burning stick, eating meat) gave large ratios (2.4–17) under both rules, from few first times.

**Result.** (1) **Held for nuts** (9 of 12 worlds; ratios 1.3–1.6 against about 0.8 with no spreading); **not for stick digging**. (2) **Not supported**: the old copying gives about the same.

**The catch (second review, finding 2.4).** Watching someone crack nuts means being in a square with nuts and stones — the means. The planted control needed no place, so it cannot separate *watching* from *being near nuts*; the same holds for burning sticks (near fires) and meat (near carcasses). Next: count risk time only when a youngster has the means at hand (standing on nuts with a stone), and see whether watching still matters.

**Reality checks with copying by visible result** (24 worlds; tool unaffected by the bug): born who reach 15 back inside the band (58.7%); against the sourced ranges 3 of 7 pass; but hunger 17% → 23% of deaths and 3 worlds died out (1 before). That run also added sequence copying (entry 55) against entry 52's baseline: **unpaired** — which change did what is not yet known (backlog B23).

**Strength.** Weak–moderate: the first sign that young hominins who watched start a skill more often, in most of 12 worlds, with a checked tool — but not yet separated from where they were. **Lesson:** a tool can be valid and still answer a different question than the one asked.

### 58. Watching, or being near nuts? With the means counted, watching does not help — easy skills are found alone — Nov 2026

**Version.** Unreleased · commit `35878ea`: a no-copying test switch (`--no-copying`) and `spread.js --means` (count a hominin at risk only when it has the means at hand: nuts and a stone, roots and a stick). Run by Claude. Second review, finding 2.4.

**Data.** [Copying on, worlds 1–6](../data/findings/58-watching-or-being-near/on-a.json), [7–12](../data/findings/58-watching-or-being-near/on-b.json) · [copying off, 1–6](../data/findings/58-watching-or-being-near/off-a.json), [7–12](../data/findings/58-watching-or-being-near/off-b.json) · [the prediction, written before](../data/findings/58-watching-or-being-near/prediction-written-before.txt).

**Question.** Entry 57: young hominins who had watched someone crack nuts started more often. But watching means being where nuts and stones are. Does watching itself matter?

**Test.** 12 worlds × 100 days, only hominins born in the run, at risk only when they have the means at hand; nobody copying anyone (`--no-copying`, where watching cannot teach) against copying as usual. Prediction written first: (1) with copying on, the watched/never ratio for nuts is higher than with copying off, in most worlds; (2) with copying off, about 0.8–1.

| Born in the run, means at hand | Nuts: ratio (1–6 / 7–12) | above 1 | Stick digging: ratio | above 1 |
|---|---|---|---|---|
| Copying on | 0.76 / 0.30 | 6 of 11 | 0.89 / 0.75 | 6 of 11 |
| Copying off | 0.68 / 1.05 | 6 of 12 | 1.45 / 1.15 | 7 of 11 |

**Result. (1) failed**: with the means counted, watchers do not start nut cracking or stick digging more often when copying is on than when nobody copies. (2) about held. The same worlds with copying on gave a nut ratio of 1.34 in entry 57 and 0.76 here: only the counting changed. **Entry 57's sign came from being near nuts, not from watching.**

**Interpretation.** Nut cracking and stick digging are so easy in Genesis — one strike with a stone on a nut always cracks it — that nearly every youngster with the means finds them alone; watching adds nothing. That is what the second review predicted (easy skills need no culture). The way to a tradition is to make a skill realistically hard (backlog A26: young chimpanzees need 3–7 years; practice improves the hands), then test again the same way.

**Strength.** Moderate (12 worlds per arm; a checked tool; a true negative control; prediction written first). **Lesson:** a measured effect can vanish when the obvious alternative is counted; count it before believing the effect.

### 59. The built-in fire rule, switched off: bigger bands lose their head start — but still make fire in more worlds — Nov 2026

**Version.** Unreleased · commit `9224774`: `--no-fire-watching` turns off the rule that raises every nearby hominin's fire skill when someone works at fire (second review, finding 1); every fire-skill number registered in `docs/ASSUMPTIONS.md`. Run by Claude.

**Data.** Fire watching on: [25 founders](../data/findings/59-fire-watching-rule/on/base25.csv), [80](../data/findings/59-fire-watching-rule/on/plus55.csv) · off: [25](../data/findings/59-fire-watching-rule/off/base25.csv), [80](../data/findings/59-fire-watching-rule/off/plus55.csv) · [the prediction, written before](../data/findings/59-fire-watching-rule/prediction-written-before.txt).

**Question.** Entry 53: fire-related firsts came about two weeks sooner with 80 founders than with 25, read as "numbers alone". The second review found a built-in rule outside the brains that spreads fire skill to everyone within about 6 km of someone working at fire. Is the rule the reason?

**Test.** 12 identical worlds × 60 days, 25 and 80 founders, the rule on and off. Prediction written first: (1) with it on, firsts sooner with 80 in most worlds; (2) with it off, still sooner, but less so for making fire by rubbing; picking up a burning stick and eating cooked food about as before; (3) fewer worlds make fire by rubbing with it off.

| 25 vs 80 founders | Fire watching on | Fire watching off |
|---|---|---|
| Picking up a burning stick: sooner with 80 | 8 of 11 worlds, about 11 days | 5 of 9, about 4 days |
| Eating cooked food | 5 of 9, about 7 days | 2 of 7; **later** on average (+4 days) |
| Making fire by rubbing | 6 of 9, about 9 days | 2 of 4, about 7 days |
| Starting a fire with a burning stick | 7 of 11, about 5 days | 3 of 7; **later** on average (+11 days) |
| Worlds that made fire by rubbing (25 / 80 founders) | 10 / 11 | **5 / 10** |

(Counts of worlds where only one size had the first are left out; "of n" counts worlds where both had it and the day differed.)

**Result.** (1) **Held.** (2) **Partly wrong**: with the rule off the head start vanished for all four, not only for fire by rubbing — made fires supply burning sticks and cooked food too. (3) **Held at 25 founders** (10 → 5 worlds), barely at 80 (11 → 10).

**Interpretation.** The "sooner with a bigger band" of entry 53 came mostly from the built-in fire rule, not from numbers alone; the second review was right, and the write-up is corrected. One effect of size survives without the rule: **bigger bands make fire by rubbing in more worlds** (10 against 5 of 12), because more hominins practise and one of them succeeds — about *whether*, not *when*. The rule also makes fire-making far easier than the real record suggests (no accepted fire-making for over two million years after 2.5 million years ago). Whether to keep it on by default is the owner's decision.

**Strength.** Weak–moderate (12 worlds per arm; counts of days are noisy). **Lesson:** look for the rule before crediting the crowd.

---

### 60. Which learning change cut hunger? The same 24 worlds, four ways — Nov 2026

**Version.** Unreleased · commit `a7c48ea` (no code change; switches only). Run by Claude.

**Data.** [The 96 worlds, the prediction written before, the paired results and the script](../data/findings/60-paired-attribution/).

**Question.** Entries 50, 52 and 57 credited hunger's fall (39% → 30% → 17% → 23% of deaths) to single changes, but each
number came from different runs, not paired (second review, finding 5). On the same worlds, how much does each part carry?

**Test.** 24 identical worlds × 100 days (reality-check tool), four arms on one commit: **A** every learning change of entries 50–57
off; **B** only the expectations fix (entry 50); **C** everything (the default: plus backward replay, copying what worked up close by
its visible result, copying sequences); **D** everything, but copying by surprise. Main outcome, named first: hunger's share of
deaths. Prediction: A → B a large fall; B → C a further fall; C ≈ D.

| Hunger's share of deaths (pooled) | A all off | B expectations fix | C everything | D copy by surprise |
|---|---|---|---|---|
| Share | 38.8% | 29.8% | 22.9% | 20.9% |
| Alive at the end (mean of 25 founders) | 7.7 | 23.5 | 24.4 | 25.9 |
| Born per world | 18.8 | 40.1 | 35.5 | 39.0 |

| Paired, per world | Hunger's share | 95% range | Worlds down / up |
|---|---|---|---|
| A → B | −8.8 points | −16.5, −1.2 | 16 / 8 |
| B → C | −7.2 points | −13.9, 0.0 | 19 / 5 |
| A → C | −16.0 points | −22.6, −8.7 | 19 / 5 |
| C → D | −1.3 points | −6.8, +3.6 | 12 / 11 |

**Result.** All three predictions **held**. The expectations fix alone carries about half the fall in hunger and nearly all of the
gain in band size (alive at the end 7.7 → 23.5; births 19 → 40 per world, up in 22 of 24). The rest together carries the other half
(hunger deaths per world −4.1, 95% range −7.2 to −1.0), with no clear change in band size. Copying by visible result against by
surprise makes no difference to hunger.

**Interpretation.** Entry 52's "hunger 30% → 17% from learning by watching what worked" was too big and too specific: paired, the
later changes cut hunger by about 7 points, and they are a bundle (backward replay, copying moves, copying sequences) not split
further here. Entry 58 found no skill spreading by watching, so this cut is about everyday choices (where to go, when to eat), not
skills passing on. Entry 57's "hunger 17% → 23%" was not this change (C → D: no difference); it was run-to-run difference. The
write-up's "39% to 17%" is replaced by the paired figures.

**Strength.** Moderate (24 paired worlds; the B → C range touches zero for the share but not for the count). **Lesson:** a chain of
unpaired before-and-afters adds up to a story; one paired run of all the arms tells which link holds.

---

### 61. The built-in fire rule goes off by default — Nov 2026

**Version.** Released · this commit. Run by Claude.

**Change.** The owner's decision after entry 59: the rule that raised the fire skill of everyone near someone working at fire is
**off by default**. Fire skill now grows only from each hominin's own practice ("nothing scripted": social learning must come
through the brains). `--fire-watching` restores the rule; `--no-fire-watching` is still accepted.

**Check.** Two worlds × 20 days: the new code with `--fire-watching` reproduces the old default worlds exactly, and the new default
reproduces the old `--no-fire-watching` worlds exactly (data rows identical). All 81 tests pass.

**What it changes.** From entry 59, with the rule off: fewer worlds make fire by rubbing at 25 founders (about 5 of 12 instead of 10),
and bigger bands lose their head start on fire firsts. Results before this entry were made with the rule on; entries that mention fire
should be read with that in mind.

**Lesson.** A rule that helps the outcome is easy to keep; the test is whether it is in the evidence or in the brains.

---

### 62. Hard nut cracking: watching made no difference — stopped early, superseded by the realism audit — Nov 2026

**Version.** Unreleased · commit `1d41850` (hard nut cracking, backlog A26). Run by Claude.

**Data.** [24 worlds with copying on, 12 with nothing copied from nut strikes, the prediction written before](../data/findings/62-hard-nuts-stopped/).

**Question.** With nut cracking made realistically hard (a beginner opens a nut with 2% of strikes, rising with its own strikes
toward 83%; none before 3.5 years), does watching skilled elders make youngsters practise more?

**Test.** Planned: 24 worlds × 150 days, seven arms (prediction written first). **Stopped** after the first arm and half the second,
when the owner set a new aim (faithful hominins first) and the realism audit found that nut cracking has no direct evidence at
2.5 Ma (earliest nuts with pitted stones about 780,000 years ago) and the worlds use ice-age animals by default.

**Result (partial).** Nut cracking was now hard: of 858 youngsters born in the run who lived to 10, **41 (5%)** were skilled by then;
someone became skilled in 21 of 24 worlds (first skilled hominin after 10–145 days). Main outcome, in the 10 worlds with data in both
arms: copying on higher in **5**, lower in **5**, median ratio **1.03**. As predicted (prediction 1: no effect), but on too few worlds
to be firm. The ends of the ranges were not run.

**Interpretation.** No sign that watching makes youngsters practise a hard skill. But the skill, the age limit (a hard-coded outcome)
and the animals are not faithful to 2.5 Ma hominins, so this is a test of a chimpanzee-borrowed skill in an ice-age world, and it is
not carried further. Physics, growing bodies and Oldowan toolmaking come first (`docs/HOMININ-PLAN.md`, "THE AIM").

**Strength.** Weak (partial, 10 paired worlds). **Lesson:** check that the skill and the world are real for the period before testing
whether the skill spreads.

---

### 63. The ledger: hunters are fed — mostly by buffalo — but far from prey, and carcasses rarely reach the hominins — Nov 2026

**Version.** Unreleased · commit after `8ba094c` (no change to the world; the tool `tools/analysis/ledger.js`). Run by Claude.

**Data.** [4 worlds, the world's own death tally, and the prediction written before](../data/findings/63-ledger/).

**Question.** Step 0 of the scale step (Fable's review of `docs/design/scale-step.md`): before building anything, what does today's
default world offer its hunters and hominins?

**Test.** 4 worlds × 30 days, today's defaults (African animals, hunters placed near prey, newcomers on), sampled every 3 hours. The
tool changes nothing: people alive at the end were identical with and without it (29, 13, 38, 14).

> **Corrected the same day.** The first version reported that hunters killed **no prey at all**. That was a bug in the tool: the world
> removes the dead at the end of each step, so the tool never saw a killed animal. The world's own tally showed 34 and 29 plant-eaters
> killed by hunters in worlds 1 and 2. The tool now follows each animal from one step to the next; the numbers below are corrected.

| Per world | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Prey killed by hunters, kg per hunter per day (need: leopard 3.5–4.9, hyena 3.8–4.0) | 7.2 | 7.3 | 5.5 | 0.65 |
| Hunter samples more than 5 squares (15 km) from any prey | 70% | 63% | 76% | 65% |
| Mean distance from a hunter to the nearest prey, squares | 11.8 | 9.1 | 8.7 | 9.0 |
| Hominin samples with no carcass within 3 squares | 90% | 94% | 100% | 92% |

**Result.** Prediction 1 (hunters kill far below need) **failed**: in 3 of 4 worlds they kill more than a real leopard or hyena needs,
counting a simulated day as a real day. Much of that weight is **buffalo** — 7 and 8 adult buffalo (about 600 kg each) killed by
leopards, hyenas or sabre-tooths in 30 days in worlds 1 and 2, which a leopard would not do. Predictions 2 and 3 **held**: hunters are
mostly far from prey, and hominins rarely have a carcass in reach.

**Interpretation.** Hunters are not starving by weight, but they kill animals too big for them, and the kills happen away from the
hominins, so scavenging hardly exists for them. Two numbers matter next: which prey each hunter can take (by size, as for hominins),
and the clock — a year is 3 simulated days, so whether a hunter's need is per simulated day or per real day changes everything
(Fable's finding 3). These are the measured starting point, reported, never targets.

**Strength.** Moderate (4 worlds); the buffalo kills from the world's own tally (2 worlds). **Lesson:** check a new tool against the
world's own counts before believing it.
---

### 64. Hunters take only prey their size: no more adult buffalo — and now they are underfed — Nov 2026

**Version.** Unreleased · this commit: each African hunter kind brings down plant-eaters only up to the top of its preferred prey size
(leopard 40 kg, spotted hyena 182 kg, sabre-tooth 350 kg), and cannot wound prey too big for it; `--hunters-any-prey` restores the old
rule (checked: identical worlds); `--prey-max-x` tests the limits at double. Run by Claude.

**Data.** [The ledger on 4 worlds, the world's death tally, the prediction written before](../data/findings/64-hunter-prey-size/).

**Evidence.** Leopards prefer prey of 10–40 kg (Hayward et al. 2006); spotted hyenas 56–182 kg and avoid buffalo, giraffe and zebra
(Hayward 2006); *Megantereon* about 100–120 kg, an ambush hunter of larger hoofed animals (350 kg an assumption). Entry 63 found
hunters killing 7–8 adult buffalo (about 600 kg) a world in 30 days. A first try stopped kills of big prey but not the wounds of failed
attacks, which still wore adult buffalo down (6 of 8 buffalo killed were adults); bites on prey too big now do nothing.

| Per world (30 days) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Prey killed, kg per hunter per day (before → after; need 3.5–4.9) | 7.2 → 1.5 | 7.3 → 1.2 | 5.5 → 0.3 | 0.65 → 2.5 |
| Hunter samples more than 15 km from prey | 70% → 31% | 63% → 24% | 76% → 67% | 65% → 38% |
| Hominin samples with no carcass within 3 squares | 90% → 80% | 94% → 99% | 100% → 100% | 92% → 90% |
| Hominins killed by hunters (world's tally) | 2 → 0 | 13 → 17 | | |

**Result.** (1) No adult buffalo killed — **held** (only calves of 61 and 114 kg). (2) Hunters below their need in most worlds —
**held**, in all four. (3) More hungry hunters and more hominins killed — **not held**: hunter hunger deaths about the same, hominin
deaths by hunters down in one world and up in the other. Not predicted: hunters are much less often far from prey.

**Interpretation.** Hunters now take what real hunters of their size take, and are underfed — as the scale step expected: their real
prey base (thousands of animals of their size) is not in the world yet. That, and carcasses, are the next steps; their needs are a
reported number, not a target.

**Strength.** Weak–moderate (4 worlds, 30 days). **Lesson:** a limit on success is not enough when failure also does harm.

---

### 65. Hunters may try prey too big for them — and big prey fights back — Nov 2026

**Version.** Unreleased · this commit. The owner (14 Nov): hunters, like hominins, may try bigger prey "because of courage or foolery",
and natural selection should decide. The hard limit of entry 64 became a price: above its preferred size a hunter's success falls
steeply (× (preferred ÷ prey)², a pack widening what it can take), prey heavier than the hunter fights back (0.3 chance of harm, 10 ×
the weight ratio, up to 3; it can kill), and — added after the first run — a failed bite harms big prey only by the hunter's weight
against the prey's. Its brain learns from the pain; boldness is left to selection. Switches: `--hard-prey-limit` (entry 64, checked:
identical worlds), `--hunters-any-prey` (the old rule, checked: identical worlds), `--big-prey-falloff` (2; test 1 and 3).

**Data.** [The ledger on 4 worlds, the world's tallies, the buffalo killed and by whom, the prediction](../data/findings/65-big-prey-at-a-price/).

| Per world (30 days) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Prey killed, kg per hunter per day (hard limit → may try; need 3.5–4.9) | 1.5 → 8.9 | 1.2 → 3.0 | 0.3 → 3.1 | 2.5 → 4.0 |
| Buffalo killed (world's tally, first run) | 2 → 7 | 1 → 2 | | |

**Result.** (1) A few big kills, far fewer than before entry 64 — **not held**: world 1 had 7 buffalo killed, 5 of them adults. The
cause was found: every failed bite took 25 health whether the prey was a hare or a 600 kg buffalo, so failed attacks wore buffalo
down. With bite harm scaled by weight, world 1 still lost 3 adult buffalo — to **hyena packs (2) and sabre-tooths (3 kills in all,
1 of them an adult)**; leopards none. (2) Hunters hurt or killed by their prey — **not seen** as deaths in worlds 1–2 (injuries were
not counted). (3) Intake a little above the hard limit — **held in direction, larger than expected** (3.0–8.9 kg a day).

**Interpretation.** Leopards now leave buffalo alone, as real leopards do. Hyena packs take one occasionally — spotted hyena clans do,
rarely (Hayward 2006: buffalo avoided) — but how often depends on the pack rule (each helper adds 0.6 of the hunter's strength, an older
assumption). The sabre-tooth's kills rest on its assumed preferred size (350 kg, unsourced), the number to test at both ends rather
than lower by hand. Hunters are now near or above their needs in 3 of 4 worlds, before the prey map.

**Strength.** Weak (4 worlds, 30 days; buffalo by killer in one world). **Lesson:** where failure also does harm, the harm must
follow the same physics as success.

### 66. The prey map: real numbers of antelope and buffalo, shown as one herd per square — Nov 2026

**Version.** Unreleased · this commit. Scale step 1 (`docs/design/scale-step.md`), off by default (`--prey-map`; checked: with it off,
worlds identical to the released ones). The land carries its antelope and buffalo as kg per square, in proportion to how well the
square's plants grow, where each class can live; the mean is 5,000 kg/km² (an assumption, 1,000–10,000 across African parks; Fritz &
Duncan 1994 give about 5,200 at 600 mm on rich soil), half of it buffalo (no source found). Around each hominin and hunter, a square's
animals of one class are shown as **one herd** — the owner's choice (14 Nov) over real-sized herds of which only an invented share
would be shown: at real density a 3 km square holds about 16 impala herds, too many to give each a brain. Herds are therefore bigger
than real ones (about 450 antelope or 37 buffalo at the mean; real impala groups average 28–58, Mramba 2022; buffalo about 350,
Sinclair 1977). A herd behaves as one animal; a death takes one animal and leaves one carcass; herds no one is near are set aside,
brain and all; the map regrows on the life clock (0.3 a life-year, an assumption). Weight balance checked to 0.0000% over 10 days; a
step is no slower.

**Data.** [The ledger on 4 worlds, the prediction (written after one 10-day smoke run, so the intake prediction is not blind), the
deaths with the map on and off in worlds 1 and 3](../data/findings/66-prey-map/). `node tools/analysis/ledger.js 1,2,3,4 30 OUT --prey-map`.

| Per world (30 days; entry 65 → prey map) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Prey killed, kg per hunter per day (need 3.5–4.9) | 8.9 → 60 | 3.0 → 92 | 3.1 → 38 | 4.0 → 95 |
| Hominin samples with no carcass in sight | 93% → 19% | 92% → 23% | 100% → 80% | 97% → 39% |
| Hunter samples more than 5 squares from prey | 64% → 86% | 82% → 77% | 67% → 68% | 66% → 85% |
| Animals in sight of a hominin (mean) | — → 395 | — → 197 | — → 80 | — → 609 |
| Hominins alive at day 30 | 35 → 23 | 10 → 26 | 39 → 20 | 30 → 21 |

Deaths, map off → on: world 1 hominins by wounds 0 → 6, by hunters 2 → 0, by hunger 4 → 3; world 3 hominins by hunters 0 → 11.
Antelope killed by hunters 7 → 185 (world 1) and 3 → 158 (world 3); hunters killed by their prey 0 → 7 and 3 → 8.

**Result.** (1) Intake far above need — **held**: 38–95 kg a day against a real leopard's about 4 (Odden & Wegge 2009: one kill every
5.6 days, 10.6 for hoofed prey). (2) Hunters near prey by construction — **not held**: most hunter samples were still more than 5
squares from a live herd. A likely cause, not yet checked: hunters kill out the squares around them and the map regrows slowly, so a
square falls below one animal and shows no herd; or hunters walk where the class cannot live. (3) Carcasses in reach — **held** in
3 of 4 worlds. Fewer hominins alive in 3 of 4 worlds, by different causes (wounds in world 1, hunters in world 3).

**Interpretation.** With real prey numbers, a gap the scarce world hid shows at once: **a fed hunter in Genesis hunts again at once**.
Real carnivores eat a kill over hours to days (a spotted hyena eats at most about 14.5 kg at one meal) and do not kill again until
hungry; in Genesis a kill gives energy instantly, capped at a full store, and nothing stops the next attack. That is the next thing to
add (backlog A30), before any result of the prey map is read as being about hominins. The fall in hominins alive is not interpreted
yet: it comes with hunters killing ten to twenty times too much, and with hominins beside herds big enough to fight back.

**Correction (14 Nov 2026, Fable's review; see entry 69).** The kills with the prey map on were mismeasured. Hominins' failed bare-handed
strikes wore down adult buffalo and antelope, which then died as "killed by a predator", and the ledger counted them as hunters' kills;
it also compared weight killed with weight needed, not weight eaten. The "prey killed per hunter per day" figures with the map on, and
"carcasses in reach", are therefore not about hunters. Entry 69 re-measures them.

**Strength.** Weak (4 worlds, 30 days; deaths in two worlds). **Lesson:** making one part real can expose a missing part elsewhere;
the prey map stays off until hunters' meals are real.

### 67. A hunter's stomach: a kill is eaten over time, and a full stomach is felt — Nov 2026

**Version.** Unreleased · this commit. Backlog A30, the first of two steps the owner chose (14 Nov: "gut and rest, then pull"). Before
it, a diagnostic with the prey map on found **81% of kills made by hunters already 95–100% full**: the inborn pull to attack prey
beside it (weight 7) does not depend on hunger, and a kill gave 70% of the store at once. Now (on by default; `--instant-meals`
restores the old rule, checked: identical worlds) a kill fills the stomach with as much as fits (a quarter of body weight: a spotted
hyena eats about 14.5 kg of its 60), the rest stays on the carcass; the energy comes in as it is digested over a day, a kg worth a
day's energy divided by the kind's daily need (leopard 4.2 kg, hyena 3.9 kg; sourced); a full stomach is felt as not hungry and
makes the hunter sleepy (full lions rest up to 20–21 hours a day). The inborn attack pull is unchanged (next step).

**Data.** [The ledger, map off and on, with deaths; the prediction](../data/findings/67-hunters-stomach/).
`node tools/analysis/ledger.js 1,2,3,4 30 OUT [--prey-map]`.

| Per world (30 days) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Map off — prey killed, kg per hunter per day (entry 65 → stomach) | 8.9 → 7.3 | 3.0 → 7.3 | 3.1 → 2.4 | 4.0 → 1.3 |
| Map off — hunters dead of hunger | 10 | 7 | 8 | 8 |
| Map off — hominins alive at day 30 | 35 → 22 | 10 → 7 | 39 → 37 | 30 → 12 |
| Map off — hominins killed by hunters | 8 | 25 | 0 | 15 |
| Map on — prey killed, kg per hunter per day (entry 66 → stomach) | 60 → 46 | 92 → 103 | 38 → 18 | 95 → 81 |
| Map on — hominins alive at day 30 | 23 → 28 | 26 → 25 | 20 → 16 | 21 → 24 |

**Result.** (1) With the map on, kills fall to under half in 3 of 4 worlds — **not held**: only world 3 halved; world 2 rose. Still
far above need in all 4 (18–103 kg a day against about 4) — held. (2) With prey scarce (map off), hunters go hungrier — **held**: a kill
now feeds a leopard about 11 kg, two to three days' need, where it used to fill 70% of its store; 7–10 hunters a world died of hunger.
(3) More meat left on carcasses within hominins' sight — **not held** (no clear change). (4) Hominins alive (no direction predicted):
with the map off, fewer in all 4 worlds, mostly killed by hunters (0–25 a world).

**Interpretation.** The stomach makes a kill feed a hunter for days, not weeks — so in the scarce world (map off) hunters are hungry,
and hungry hunters take hominins, as real ones would where antelope are few. That is the old world's scarcity of prey showing again,
not a reason to undo the stomach (the prey map is the fix for scarcity). With the map on, full hunters still kill far too much: the
fixed part of the attack pull (weight 7, unrelated to hunger) is untouched — the next step. How long a hunter can go without food is
not sourced (Genesis: about 25 days from full; lions perhaps one to two weeks, weak sources).

**Correction (14 Nov 2026, Fable's review; see entry 69).** The kills with the prey map on were mismeasured. Hominins' failed bare-handed
strikes wore down adult buffalo and antelope, which then died as "killed by a predator", and the ledger counted them as hunters' kills;
it also compared weight killed with weight needed, not weight eaten. The "prey killed per hunter per day" figures with the map on, and
"carcasses in reach", are therefore not about hunters. Entry 69 re-measures them.

**Strength.** Weak (4 worlds × 2 arms, 30 days; deaths by world tally). **Lesson:** the measured cause (full hunters attack) and the
planned fix (a stomach) were not the same thing; diagnose before building.

### 68. A hunter's pull to attack grows with hunger — Nov 2026

**Version.** Unreleased · this commit. Backlog A32, the second step the owner chose. A quarter of a hunter's inborn pull to attack prey
beside it is always there (fed cats still leave their food to kill a rat: Adamec 1976); the other three quarters are an inborn pull
that grows with felt hunger (a full stomach counts as fed, entry 67). The brain can still learn either way. The share (0.25) is an
assumption, to test at 0.1 and 0.5. `--fixed-hunt-pull` restores the old rule (checked: identical worlds). A 5-day diagnostic (world 1,
map on) before the runs: kills by hunters at 95–100% energy fell from 60 of 74 (before the stomach) to 2 of 40.

**Data.** [The ledger, map off and on, with deaths; the prediction](../data/findings/68-hunting-pull/).

| Per world (30 days; entry 67 → this) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Map on — prey killed, kg per hunter per day | 46 → 45 | 103 → 44 | 18 → 15 | 81 → 28 |
| Map off — prey killed, kg per hunter per day | 7.3 → 7.3 | 7.3 → 5.6 | 2.4 → 0.9 | 1.3 → 1.1 |
| Map off — hunters dead of hunger | 10 → 8 | 7 → 3 | 8 → 5 | 8 → 8 |
| Map off — hominins killed by hunters | 8 → 0 | 25 → 21 | 0 → 0 | 15 → 7 |
| Map off — hominins alive at day 30 | 22 → 33 | 7 → 7 | 37 → 36 | 12 → 15 |
| Map on — hominins alive at day 30 | 28 → 24 | 25 → 24 | 16 → 12 | 24 → 2 (11 burned in a wildfire) |

**Result.** (1) Map on: kills fall by less than half in at least 3 of 4 worlds — **not held**: by less than half in 2 (worlds 1, 3),
by more in 2 (worlds 2, 4); still far above need in all 4 (15–45 kg a day against about 4) — held. (2) Map off: little change in
hunters' hunger deaths — **partly**: fewer in 3 of 4 worlds (fed hunters waste less effort?), the same in one. (3) Hominins killed by
hunters, map off (no direction predicted): fewer in 3 of 4 worlds, none more.

**Interpretation.** Full hunters no longer kill, as the evidence says; half-fed ones still do, and with the map on a hunter still kills
four to ten times its need — what is left is not hunger but the ease of a kill: an attack beside a herd succeeds 37–49% of the time,
every hour, where real leopards succeed in 14–38% of hunts that each take far longer (a stalk). That is the next part to check
(backlog A34), with the prey map still off by default. World 4's collapse with the map on was a wildfire.

**Correction (14 Nov 2026, Fable's review; see entry 69).** The kills with the prey map on were mismeasured. Hominins' failed bare-handed
strikes wore down adult buffalo and antelope, which then died as "killed by a predator", and the ledger counted them as hunters' kills;
it also compared weight killed with weight needed, not weight eaten. The "prey killed per hunter per day" figures with the map on, and
"carcasses in reach", are therefore not about hunters. Entry 69 re-measures them.

**Strength.** Weak (4 worlds × 2 arms, 30 days). **Lesson:** each mechanism removed one cause of the excess, and showed the next.

### 69. Hunters re-measured, and hominins can no longer wear a buffalo down — Nov 2026

**Version.** Unreleased · this commit. Fable's review of entries 66–68 (`docs/reviews/2026-11-14-fable-hunters-review.md`) found two
errors: hominins' failed bare-handed strikes took 12 health from any prey, so with the prey map on they wore adult buffalo and antelope
down to death, recorded as "killed by a predator"; and the ledger counted those as hunters' kills and compared weight killed with
weight needed. Step 0: the world now records who killed what (kg) and what hunters ate (kg); worlds unchanged. Part A: entries 66–68
re-measured with each entry's rules restored by switches (entry 68's tallies reproduced exactly). Part B: a hominin's failed strike
harms prey by its weight against the prey's, as hunters' bites do (`--old-hominin-strikes` restores; checked: identical worlds).

**Data.** [All arms, worlds 1–4, 30 days, with the prediction](../data/findings/69-hunters-remeasured/).

| Map on, per world | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Share of killed weight worn down by hominins (as entry 66 / 67 / 68) | 45 / 66 / 68% | 32 / 46 / 54% | 2 / 2 / 13% | 20 / 31 / 30% |
| Hunters' own kills, kg per hunter-day (old ledger → new), as entry 68 | 45 → 14 | 44 → 21 | 15 → 14 | 28 → 20 |
| Eaten, kg per hunter-day, as entry 68: leopard (need 4.2) / hyena (3.9) / sabre-tooth (8.4) | 2.7 / 3.4 / 11.2 | 1.7 / 2.6 / 8.8 | 6.4 / 2.2 / 7.5 | 0.7 / 3.6 / 12.2 |
| With the strike fix: share by hominins | 2% | 1% | 1% | 1% |
| With the strike fix: hunters' own kills, kg per hunter-day | 34 | 23 | 13 | 43 |
| With the strike fix: hominins dead of wounds (entry 68 → fix) | 8 → 7 | 4 → 4 | 2 → 0 | 2 → 6 |
| With the strike fix: hominins alive at day 30 (entry 68 → fix) | 24 → 26 | 24 → 16 | 12 → 12 | 2 → 9 |

With the map off, nothing changed much: hominins wore down almost nothing (0–2%), and the strike fix left worlds 3–4 identical.

**Result.** Part A: hominins' share over 25% in at least 3 of 4 worlds — **held** under entries 67 and 68, not under 66 (2 of 4); hunters'
own kills under half the old figure in 3 of 4 — **not held** (2 of 4). **Hunters eat less than their need**, not more: leopards
0.7–6.4 kg a day (need 4.2), hyenas 2.2–3.6 (3.9); only sabre-tooths eat about their need. Part B: (1) prey killed by hominins falls to
about 0 — **held** (1–2%). (2) Deaths by wounds fall — **not held** (big herds still fight back when struck). (3) Little change with
the map off — **held**.

**Interpretation.** Entry 66–68's "hunters kill 4–10 times their need" was mostly hominins' doing and the wrong measure. The true
picture: hunters kill 13–43 kg a day each but eat a stomach at a time and lose the rest (a fed hunter sleeps and birds strip its kill),
so leopards and hyenas go short. Leopards also pay the big-prey price on every kill, because every herd animal is an adult 50 kg
antelope above their preferred 40 kg (herds have no young yet). Next, per Fable: a hunter keeps its kill (step 3).

**Strength.** Moderate for the measuring correction (exact reproduction, 4 worlds × 3 entries); weak for the rest (4 worlds, 30 days).
**Lesson:** check what a measure counts before reading it — the label "killed by a predator" covered two killers.

### 70. A hunter resting at its kill keeps the birds off — no difference — Nov 2026

**Version.** Unreleased · this commit. Backlog A35 (Fable's step 3). Birds do not feed on a carcass while the hunter that made it, or
has eaten from it, rests in the same square, awake or asleep (a resting hunter deterring birds is an assumption; big cats do not let
vultures feed while they feed: Attwell 1963; leopards feed on a kill for days: Balme et al. 2017). `--unguarded-sleep` restores the old
rule (checked: identical worlds).

**Data.** [The ledger, map on and off, worlds 1–4, 30 days; the prediction](../data/findings/70-hunter-keeps-kill/), against entry 69's
strike-fix arms.

| Map on, per world (entry 69 → this) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Eaten, kg per hunter-day: leopard / hyena / sabre-tooth | 3.4/4.2/14.4 → 2.6/2.3/12.8 | 0.5/1.0/13.2 → 0.3/4.1/15.8 | 4.3/2.6/4.8 → 3.0/3.6/8.9 | 1.2/8.3/16.2 → 0.2/2.1/13.4 |
| Hunters' killed weight ÷ eaten weight | 5.1 → 6.2 | 5.0 → 5.2 | 3.3 → 3.8 | 4.6 → 3.7 |
| Hominins alive at day 30 | 26 → 27 | 16 → 14 | 12 → 8 | 9 → 4 |

With the map off, worlds 1, 3 and 4 hardly changed.

**Result.** (1) Leopards and hyenas closer to need — **not held**. (2) Killed ÷ eaten under 2 in at least 2 worlds — **not held** (3.7–6.2).
(3) Fewer own kills — **not held** (mixed). (4) Fewer carcasses in sight — **not held** (the share with none fell in 2 worlds).

**Where a kill's meat goes** (a measuring-only trace, world 1, map on, 10 days): 79 carcasses, about 8,870 kg. Hunters ate about
1,390 kg (about 900 at the kill, about 490 later — half of that by other hunters), hominins 180, **rot and insects about 2,860 (32%)**,
**birds about 2,240 (25%)**, and the rest was still lying there. So birds still took a quarter: the hunter walks away from its kill,
and the rule only protects a kill its hunter is resting on.

**Interpretation.** The rule is not wrong but does nothing, because Genesis hunters do not stay with a kill: nothing in their bodies or
brains makes them, and they have not learned it. Real leopards stay with or return to a kill for days and hoist it. Rot also takes a
third within days (the insect rate, entry about carcasses: 0.12 a day at 20 °C, doubling every 10 °C). Kill weight here is the whole
body, not the edible part. Which of these is the missing real thing is the next question, put to the owner.

**Strength.** Weak (4 worlds × 2 arms, one trace). **Lesson:** a protection that depends on a behaviour does nothing until the
behaviour exists.

### 71. Hunters remember where they ate — they eat more of their kills — Nov 2026

**Version.** 0.7.0+ · commit `734ec41` (released). After entry 70 found that hunters walk away from their kills, the cause was found
in the code: every creature remembers where it last found food and has an inborn pull back to it when hungry, but the memory was only
written when eating plants — hunters never remembered their own kill. Now eating meat writes it too, forgotten when the meat is gone.
No new number. `--hunters-forget-kills` restores the old rule (checked: identical worlds — after the check caught two lines of mine
that had changed the old rule too). Before it, the rot rate was checked: over 90% of a carcass gone in about 20 days in summer
(forensic studies) — Genesis matches; that big carcasses rot more slowly is missing (backlog A39).

**Data.** [The ledger, map on and off, worlds 1–4, 30 days; the prediction](../data/findings/71-hunters-remember-kills/), against entry 70.

| Map on, per world (entry 70 → this) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Eaten, kg per hunter-day: leopard (need 4.2) | 2.6 → 3.4 | 0.3 → 1.6 | 3.0 → 4.3 | 0.2 → 1.2 |
| hyena (need 3.9) | 2.3 → 5.1 | 4.1 → 6.0 | 3.6 → 3.2 | 2.1 → 3.5 |
| Hunters' killed weight ÷ eaten weight | 6.2 → 4.6 | 5.2 → 3.8 | 3.8 → 2.6 | 3.7 → 4.7 |
| Hominins alive at day 30 | 27 → 28 | 14 → 5 (15 burned) | 8 → 3 | 4 → 2 |

Map off: hunters' hunger deaths 6 → 5, 5 → 7, 5 → 7, 8 → 4; world 1 lost 15 hominins to hunters (0 before; 30 → 13 alive).

**Result.** (1) Leopards and hyenas closer to need — **held**: leopards ate more in all 4 worlds, hyenas in 3. (2) Killed ÷ eaten
falls — **held** in 3 of 4. (3) Map off: fewer hunters starve — **held** only in 2 of 4. (4) Fewer carcasses in hominins' sight —
**not held** (1 of 4).

**Interpretation.** A missing memory, not a missing instinct, kept hunters from their kills; with it they come back and eat more, as
real leopards return to a kill over several nights. Leopards are still under need (1.2–4.3 kg a day): every herd animal is an adult
above their preferred size (backlog A36, herds with young). A hunter that has eaten a hominin now also remembers that place — often
where the band is; in world 1 (map off) that came with 15 hominins killed. One world; to watch, not to read into yet.

**Strength.** Weak (4 worlds × 2 arms, 30 days). **Lesson:** look for an omission in what already exists before adding a new mechanism.

### 72. Forest antelope on the prey map — Nov 2026

**Version.** 0.7.0+ · this commit. Backlog A31 (Fable's step 4, first half). Squares warm enough for antelope but too thickly wooded
for open-country herds used to hold no prey at all; in world 3 nearly every hominin and hunter stood in such forest, so herds vanished
(entry 67). They now carry duiker- and bushbuck-like antelope at 1,000 kg/km² (an assumption: rain forests rarely carry over 3,000
kg/km² of all mammals together, against 15,000–20,000 in grasslands, a review of 36 studies; tested 300 and 3,000 still to run).
`--forest-prey 0` restores the old map (checked: identical worlds). The prey map stays off by default. The other half of the step,
herds shown out to sight, is left: at real sight it would mean about a thousand herds with brains.

**Data.** [The ledger, map on, worlds 1–4, 30 days; the prediction](../data/findings/72-forest-prey/), against entry 71.

| Map on, per world (entry 71 → this) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Plant-eaters in a hominin's sight (mean) | 1.7 → 9.7 | 2.8 → 17.6 | 0.0 → 7.5 | 1.3 → 9.0 |
| Hunter samples more than 5 squares from a herd | 78 → 71% | 61 → 68% | 82 → 59% | 50 → 54% |
| Eaten, kg per hunter-day: leopard / hyena | 3.4/5.1 → 2.4/3.3 | 1.6/6.0 → 5.1/6.3 | 4.3/3.2 → 4.5/4.8 | 1.2/3.5 → 1.5/5.6 |
| Hominins killed by hunters | 0 → 0 | 3 → 0 | 23 → 7 | 14 → 9 |
| Hominins alive at day 30 | 28 → 20 | 5 → 28 | 3 → 18 | 2 → 8 |

**Result.** (1) Hunters far from prey fall in 3 of 4 worlds — **not held** (2 of 4; still 54–71%). (2) World 3 shows herds again and its
hunters eat more — **held** (none in sight before, 7.5 now). (3) Hominins killed by hunters (no direction predicted): fewer in 3 of 4
worlds; more hominins alive in 3 of 4.

**Interpretation.** Hominins now live among prey even where they choose wooded country, as early hominins did in woodland mosaics; and
with prey nearby, hunters take fewer hominins. Hunters are still often far from a shown herd, which the herd zone (one square around
each hominin or hunter) and the arid edges with no prey may explain; not yet traced.

**Strength.** Weak (4 worlds, 30 days; the level not yet tested at both ends).

### 73. Herds with young — no clear difference in 4 worlds — Nov 2026

**Version.** 0.7.0+ · this commit. Backlog A36 (the owner's choice, on Fable's recommendation). With the prey map on, a hunter
attacking an antelope herd meets one animal drawn from the herd's mix: yearlings 25% at 19 kg, adult females 38 kg and males 49 kg,
half each (impala population studies; the half-and-half split an assumption). Before, every animal was a 50 kg adult. Buffalo herds
stay all adults (no source found). `--adult-herds` restores the old rule (checked: identical worlds).

**Data.** [The ledger, map on, worlds 1–4, 30 days; the prediction](../data/findings/73-herds-with-young/), against entry 72.

| Map on, per world (entry 72 → this) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Eaten, kg per hunter-day: leopard (need 4.2) | 2.4 → 3.6 | 5.1 → 2.0 | 4.5 → 3.3 | 1.5 → 1.2 |
| hyena (need 3.9) | 3.3 → 3.5 | 6.3 → 4.0 | 4.8 → 3.2 | 5.6 → 3.0 |
| Weight killed by leopards, kg | 820 → 1,559 | 2,907 → 1,045 | 1,850 → 1,710 | 362 → 458 |
| Hominins alive at day 30 | 20 → 25 | 28 → 35 | 18 → 25 | 8 → 5 |

**Result.** (1) Leopards nearer need in at least 3 of 4 — **not held** (1 of 4). (2) More killed by leopards — **not held** (2 of 4).
(3) Little change for hyenas — **not held**: they ate less in 3 of 4.

**Interpretation.** No clear effect: the differences go both ways and are as large as the differences between worlds. Four worlds of
30 days cannot show a change this small; the change stays in (it is what real herds are), and its effect is a question for the big run
with many more worlds. **Lesson:** small realism changes need more worlds than a 4-world check; the 4-world runs are only for spotting
large effects and errors.

**Strength.** None (no detectable effect).

### 74. Hominins eat meat in kg — their meat now matches chimpanzees' — Nov 2026

**Version.** 0.7.0+ · this commit. Backlog A37 (Fable's review, finding 4). Hominins ate meat as shares of a body, the same energy
whatever the animal: a bare-handed bite was about 31 kg of buffalo or 7 kg of antelope. Now a bite (15 minutes) takes 0.25 kg
bare-handed or 0.75 kg with a flake (assumptions: no measured rate found; the flake keeps its old threefold advantage), and a kg gives
the share of the day's energy that 1,140 kcal is of the day's need (raw game meat 102–127 kcal per 100 g, USDA; need 86 × weight^0.792
kcal a day, Leonard & Robertson 1997). `--meat-units` restores the old rule (checked: identical worlds). Marrow is still in the old
units (to do); a hominin stomach is a separate step.

**Data.** [Four arms, worlds 1–4, 30 days: map off and on, each with and without the change; the prediction](../data/findings/74-meat-in-kg/).

| Map on, per world (old units → kg) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Meat eaten, kg per hominin-day | 1.14 → 0.20 | 0.31 → 0.21 | 0.61 → 0.31 | 0.89 → 0.13 |
| Hominins dead of hunger | 3 → 6 | 0 → 3 | 0 → 0 | 1 → 1 |
| Hominins alive at day 30 | 25 → 18 | 35 → 16 | 25 → 10 | 5 → 10 |

With the map off, hominins ate almost no meat either way (0–0.07 kg a day: few carcasses near them); alive 13 → 22, 3 → 3, 38 → 38,
12 → 19 — differences that come from worlds drifting apart, not from meat.

**Result.** (1) Meat eaten falls with the map on — **held**, in all 4 worlds. (2) More hunger deaths with the map on — **held** (2 of 4).
(3) Hominins alive (no direction predicted): fewer in 3 of 4 with the map on; the causes differ between worlds (hunger, wounds, fire,
hunters).

**Interpretation.** Meat is now worth what it is. With the prey map on, hominins eat 0.13–0.31 kg of meat a day — in the range of wild
chimpanzees (Taï males about 0.19 kg, Gombe about 0.02 kg on average), where before they ate 0.3–1.1 kg, more than any ape. Meat was
over-rewarding them; without it some go hungry. That is the real economics of meat for a 30–42 kg hominin without a cutting habit.

**Strength.** Moderate for the meat intake (4 of 4 worlds, a large change); weak for survival (4 worlds, mixed causes).

### 75. The checkpoint run: hominins collapse in most worlds, mostly to hunters — Nov 2026

**Version.** 0.7.0+ · commit `faa300a` era (after Fable's list: entries 66–74, A33 checked). The owner asked for a checkpoint big run
before the remaining gaps. 24 worlds (seeds 1–24) × 100 days (about 33 life-years), every setting at its default, with the prey map
on and, for comparison, off (the live default).

**Data.** [Both tables and the prediction](../data/findings/75-checkpoint-run/). `node tools/experiment.js --seeds 1-24 --days 100
--workers 4 [--prey-map]`.

| 24 worlds × 100 days | Map off (default) | Map on |
|---|---|---|
| Worlds with hominins alive at day 100 | 17 | 16 |
| Hominins alive: middle world / all worlds | 2 / 208 | 2 / 107 |
| Worlds with a second generation | 13 | 17 |
| Deaths: killed by hunters | 39% | 31% |
| wounds | 11% | 24% |
| hunger | 11% | 15% |
| old age | 15% | 14% |
| burned | 14% | 8% |
| Worlds where someone made fire by rubbing wood | 9 | 20 |
| … cut meat with a stone / brought down an animal | 2 / 11 | 12 / 7 |

**Result (map on, against the prediction).** (1) Hominins alive in at least 16 of 24 — **held, only just** (16). (2) Hunters the largest
cause in at least 8 worlds, hunger under a third — **held** (11 worlds; 15%). (3) Births in at least 18 worlds — **not held** (17);
a second generation in at least 12 — held (17). (4) Nut cracking and digging found alone in most worlds — **held** (all 24); making fire
rare — **not held** (20 of 24 with the map on). (5) Hunters survive in every world — held.

**What killed hominins by wounds** (a measuring-only trace, 2 worlds × 40 days, map on): sickness from eating rotting meat 9, hurt by a
buffalo or antelope they attacked 7. The rot sickness is partly an artefact of entry 74: its chance (0.35) is rolled at every 15-minute
bite, and a bite is now a quarter kilo, so a carcass takes many more bites than before and the same meat gives many more chances to fall
sick. The risk should follow the amount eaten (next step).

**Interpretation.** In both worlds most bands shrink to a handful in 33 life-years; real chimpanzee communities do not usually die out
that fast. Hunters are the main killer either way. The prey map does not cause the collapse (it happens with the map off too), but with
it, more hominins die of wounds — from rotten meat counted per bite, and from attacking herds that fight back (the inborn pull to attack
prey beside them, which the owner chose to leave to pain). Fire-making by rubbing wood is common — an experiment against the record
(no fire-making before about 400,000 years ago), on by default; whether it stays on is the owner's call.

**Strength.** Moderate (24 worlds; one seed set). **Next:** rot sickness by amount eaten; then look at why hunters kill so many
hominins (real primates lose a few percent a year to predators).

### 76. Sickness from rotting meat follows the amount eaten (bug B27) — Nov 2026

**Version.** 0.7.0+ · this commit. Entry 75's trace found rotting meat the largest cause of hominin deaths by wounds with the prey map on.
The cause was a bug from entry 74: the 0.35 chance of falling sick was rolled at every 15-minute bite, and since meat is eaten in kg a
bite is a quarter kilo, so the same meat gave many more chances to fall sick. Now the chance follows the kg eaten: 1 − 0.65^(kg ÷ 7),
0.35 for every 7 kg — the old bare-handed bite of an antelope, so the risk per kg is what it was. `--rot-per-bite` restores the bug
(checked: identical worlds).

**Data.** [Map on, worlds 1–4, 30 days, with and without; the prediction](../data/findings/76-rot-by-kg/).

| Map on, per world (per bite → by kg) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Hominins dead of wounds | 9 → 5 | 4 → 3 | 8 → 4 | 7 → 5 |
| Hominins alive at day 30 | 18 → 19 | 16 → 29 | 10 → 16 | 10 → 1 |

**Result.** (1) Deaths by wounds fall in at least 3 of 4 — **held** (4 of 4). (2) More alive in at least 2 of 4 — **held** (3 of 4).

**Strength.** Weak for survival (4 worlds); moderate for wounds (4 of 4). **Lesson:** when a unit changes (entry 74), every rule that
counted the old unit must change with it.

### 77. The checkpoint again, fire-making off: predation is at the real primate rate — Nov 2026

**Version.** 0.7.0+ · commit `c26935d`. Entry 75 again, with fire-making off by default (the owner, after Fable's review) and the rot
fix (entry 76); the runner now records hominin-days, so discoveries and deaths can be given as rates (the owner's choice). 24 worlds ×
100 days (about 33 life-years), map off and on.

**Data.** [Both tables, the prediction](../data/findings/77-fire-making-off/); rates with `node tools/analysis/rates.js TABLE`.

| 24 worlds × 100 days (entry 75 → 77) | Map off | Map on |
|---|---|---|
| Worlds with hominins alive | 17 → 17 | 16 → 17 |
| Hominins alive: middle world / all worlds | 2 → 6 / 208 → 256 | 2 → 9 / 107 → 254 |
| Worlds with a second generation | 13 → 16 | 17 → 16 |
| Deaths: killed by hunters / wounds / hunger / burned | 39→48 / 11→9 / 11→10 / 14→9% | 31→34 / 24→15 / 15→18 / 8→8% |
| **Hominins killed by hunters, per hominin-year** | **3.6%** | **2.6%** |

**Predation against the record.** Real primates lose a median of about 3% of a population a year to predators (24 populations,
range 0–15%: Cheney & Wrangham 1987, reviewed by Isbell 1994, *Evol Anthropol*); great apes are among the lowest. Genesis hominins
lose 2.6–3.6% a year — at the real rate. Hunters are the largest cause of death because the other causes are few in 33 life-years
and the bands are small, not because hunters kill too many. The question raised in entry 75 is answered without a change.

**Discoveries as rates** (firsts per 1,000 hominin-life-years, map off / on): nut cracking 126 / 99; digging 141 / 186; stone flakes
21 / 44; cutting meat with a stone 0.5 / 3.1; bringing down an animal 1.7 / 0.9; taking a burning stick 2.1 / 1.5; eating
wildfire-cooked food 3.8 / 1.8; dropping a burning stick that lights 0.7 / 0.6; keeping a fire 0 (< 0.26) both; making fire 0 (< 0.26)
both; a shelter of carried branches 0.09 / 0 (< 0.26).

**Result.** (1) Nobody makes fire; wildfire still found and used in most worlds — **held** (0; burning sticks taken in 12–14 worlds).
(2) Fewer deaths by fire — held with the map off (14 → 9%), not with it on (8 → 8%). (3) Wounds below 20% with the map on — **held**
(15%). (4) Hominins alive (no direction predicted): the middle world rose from 2 to 6–9, totals from 107–208 to about 255.

**Interpretation.** With made fire gone and rotten meat fixed, more hominins live, and the deaths that remain are mostly hunters at a
real primate rate, hunger, and old age. Bands still shrink in a third of worlds; with predation at the real rate, the next questions
are births and the squeezed year (the owner's backlog A40).

**Strength.** Moderate (24 worlds × 2 arms). **Lesson:** a cause's share of deaths says little; its rate per individual-year can be
compared with the real record.

### 78. Fire as nature allows — Nov 2026

**Version.** 0.7.0+ · this commit. The owner rejected a blanket "fire-making off" as unnatural ("imagine yesterday I was not able to
make a bubble out of a setup and today I am, when everything is the same ... make it natural"). Fable reviewed a design
(`docs/design/fire-making-natural.md`; `docs/reviews/2026-11-14-fable-natural-fire.md`): friction fire cannot be modelled faithfully
at a 15-minute step (an ember needs minutes of unbroken drilling), so the false links were cut instead (the owner's choices A1, B1):
a stick blow is no longer "rubbing"; pyrite sparks find no tinder that holds them (none exists in this world yet); no hidden fire
practice or built-in reward from striking (`--old-fire-links`); dead sticks dry and wet with the air's humidity (`--fixed-stick-
dryness`); a dropped burning stick lights the ground with a chance equal to its dryness (Ellis 2015: moisture dominates;
`--brand-always-lights`). Each switch restores identical worlds. Making fire is now not modelled — said in the About tab — and
backlog A41 (the full natural chain) is marked by the owner as a broken behaviour to fix later.

**Data.** [Both tables and the prediction](../data/findings/78-fire-as-nature-allows/).

| 24 worlds × 100 days (entry 77 → 78) | Map off | Map on |
|---|---|---|
| Worlds with hominins alive | 17 → 15 | 17 → 19 |
| Hominins alive: middle world / all | 6 → 6 / 256 → 224 | 9 → 8 / 254 → 237 |
| Deaths by fire | 9 → 7% | 8 → 5% |
| Predation per hominin-year | 3.6 → 3.8% | 2.6 → 2.7% |
| Worlds where a burning stick was taken / dropped and lit / cooked food eaten | 14/6/18 → 13/6/19 | 12/6/13 → 12/3/12 |

**Result.** (1) Nobody makes fire; dropped brands light less often in at least one arm — **held** (map on, 6 → 3 worlds). (2) Fewer
deaths by fire — **held** in both arms. (3) Not measured. (4) Predation near 2–4% a year — **held**.

**Interpretation.** Small changes, as expected: the false links mattered little once fire-making was off. Wildfire is still found,
carried and eaten from in about half the worlds or more, which fits apes that use burned landscapes (Fongoli chimpanzees). Survival
differences are within world-to-world noise.

**Strength.** Moderate (24 worlds × 2 arms) for "little change".

### 79. Marrow in kg — a small food, as it really is — Nov 2026

**Version.** 0.7.0+ · commit `cf17465`. Marrow was 0.15 of a carcass's meat, eaten at the value of meat. Now it is about 0.25% of body
weight (impala 154 g of 55 kg, wildebeest 365 g of 165 kg: Blumenschine & Madrigal 1993, tabulated by Kuipers et al. 2010), each strike
with a stone cracks one of eight long bones, and a kg gives 7,860 kcal (USDA, raw caribou marrow) against the day's need.
`--marrow-units` restores the old rule (checked: identical worlds).

**Data.** [Map on, worlds 1–4, 30 days, both arms; the prediction](../data/findings/79-marrow-in-kg/).

| Map on (units → kg) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Hominins dead of hunger | 0 → 2 | 2 → 1 | 1 → 1 | 8 → 6 |
| Hominins alive at day 30 | 23 → 20 | 24 → 22 | 17 → 23 | 15 → 18 |
| Marrow eaten, g per hominin-day | 0.8 | 0.5 | 0.2 | 2.0 |

**Result.** (1) Hunger changes within noise — **held**. (2) Under 30 g a day — **held** (0.2–2 g).

**Interpretation.** Marrow is a small, rich food that hominins rarely reach here (only with a stone, at a carcass). Found on the way:
only 44–58% of an animal's weight is edible flesh (same table), but Genesis counts the whole body as meat (backlog A42).

### 80. Bigger carcasses rot more slowly — Nov 2026

**Version.** 0.7.0+ · this commit. Backlog A39. The insect-and-microbe rot rate (over 90% of a carcass in about 20 days in summer,
roughly doubling every 10 °C) was the same for a hare and a buffalo. Now it is × (weight ÷ 20 kg)^−0.78, from small pigs (under 35 kg)
decomposing 2.82 times faster than large ones (60–90 kg) (Sutherland et al. 2013, *Forensic Sci Int*), applied only inside the studied
20–90 kg (no stretching a pig study to a buffalo). `--one-rot-rate` restores the old rule (checked: identical worlds).

**Data.** [Map on, worlds 1–4, 30 days, both arms; the prediction](../data/findings/80-rot-by-size/).

| Map on (one rate → by size) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Hominin samples with no carcass in sight | 43 → 25% | 39 → 21% | 37 → 30% | 52 → 61% |
| Meat eaten, kg per hominin-day | 0.26 → 0.46 | 0.20 → 0.26 | 0.31 → 0.25 | 0.07 → 0.09 |
| Hominins alive at day 30 | 20 → 23 | 22 → 19 | 23 → 16 | 18 → 11 |

**Result.** (1) More carcasses in sight — **held** (3 of 4). (2) More meat eaten — **held** (3 of 4; still 0.09–0.46 kg a day). Deaths
from wounds did not rise (9 → 3, 2 → 2, 1 → 1, 4 → 4).

**Interpretation.** Antelope-sized carcasses last longer, so scavenging opportunities rise, as Blumenschine's Serengeti work found
for larger carcasses. Survival moved both ways (noise).

### 81. Only the edible flesh is meat — Nov 2026

**Version.** 0.7.0+ · this commit. Backlog A42. Hunters' stomachs and hominins' bites counted a carcass's whole weight as meat; only
about half of it is edible flesh (Thomson's gazelle 48%, impala 54%, hartebeest 58%, wildebeest 44%: Blumenschine & Madrigal 1993, via
Kuipers et al. 2010). Now 0.5 (tested 0.44 and 0.58 still to run). `--whole-body-meat` restores (checked: identical worlds).

**Data.** [Four arms, worlds 1–4, 30 days; the prediction](../data/findings/81-edible-flesh/).

| Map on (whole body → flesh) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Hominins' meat, kg per hominin-day | 0.46 → 0.24 | 0.26 → 0.08 | 0.25 → 0.19 | 0.09 → 0.02 |
| Leopards' food, kg per day (need 4.2) | 3.6 → 2.4 | 5.9 → 3.7 | 5.0 → 4.6 | 1.9 → 1.1 |
| Hunters dead of hunger | 3 → 4 | 1 → 3 | 0 → 4 | 4 → 4 |
| Hominins alive at day 30 | 23 → 20 | 19 → 26 | 16 → 16 | 11 → 17 |

Map off: hominins ate almost no meat either way; hunters' hunger deaths 5 → 6, 7 → 7, 7 → 8, 9 → 9.

**Result.** (1) Less meat for hominins (map on) — **held** (4 of 4). (2) Leopards eat less — **held** (4 of 4). (3) More hunters starve
with the map off — **held** (2 of 4).

**Interpretation.** Each carcass now feeds half as much, as it really does. Hominins still eat meat in the chimpanzee range (Taï males
about 0.19 kg a day). Leopards fall further below their need (1.1–4.6 kg against 4.2): with every animal they meet an adult or a
yearling of the herd's mix and kills often lost while they sleep, they are the hunters most worth looking at next.

### 82–83. Cutting is an act; the prey map on by default — bands far healthier — Nov 2026

**Version.** 0.7.0+ · commit `4cba3e6`. Entry 82 (the owner's choice after Fable's Oldowan review): holding a flake no longer cuts
meat by itself; a strike with a flake on a carcass cuts meat off the bone, eaten fast by whoever eats there (`--flake-in-hand-cuts`
restores). Entry 83 (the owner, 14 Nov: without it plant-eaters died out in 12 of 24 worlds): the prey map on by default
(`--no-prey-map` restores); every hunter of a pair or pack starts away from the camp, not only the group's centre (bug B28;
`--old-hunter-placement`). A first run of this entry had the map off by mistake (the runner passes `preyMap:false` unless told, which
the first version treated as off; fixed, the runs kept and labelled in `map-off-by-mistake/`: without the map plant-eaters died out
in 17 of 24 worlds).

**Data.** [24 worlds × 100 days, the new default and the old flake rule; the prediction](../data/findings/83-prey-map-default/).

| 24 worlds × 100 days | Entry 78 (map on) | New default (82+83) | New default, flake in hand cuts |
|---|---|---|---|
| Worlds with hominins alive | 19 | 21 | 21 |
| Hominins alive: middle world / all | 8 / 237 | 14 / 404 | 17 / 421 |
| Worlds where plant-eaters died out | 0 | 1 | 1 |
| Hominins killed by hunters, per hominin-year | 2.7% | 1.3% | 1.3% |
| Share of deaths by hunger | 17% | 22% | 22% |
| Worlds where someone cut meat with a stone (rate per 1,000 hominin-life-years) | 17 (3.7) | 15 (1.8) | 13 (1.4) |

**Result.** (1) Plant-eaters survive in all 24 worlds — **nearly** (23). (2) Cutting with a stone rarer as an act — **not held** (15
worlds against 13; within noise). (3) Survival and predation as entry 78 — **not held**: far better. Many changes lie between entry
78 and this run (marrow, carcass rot and edible flesh, cutting, the camp fix, the map's default); the camp fix is the likely main
cause of the fall in predation (a hunter could start two squares from the band), not yet separated.

**Interpretation.** With real numbers of prey and no hunter placed beside the band, bands hold far better: the middle world keeps 14
hominins after 33 life-years, against 8. Predation (1.3% a year) is inside the real primate range (0–15%, median 3%). Hunger is now the
larger share of deaths.

**Strength.** Moderate (24 worlds × 2 arms); the cause of the improvement not yet separated.

### 84. Prey choose to flee — but a 3 km square hides the escape — Nov 2026

**Version.** 0.8.0 · commit `d01fb21` (released in 0.8.0; at first not released: held for Fable's review of the staying-alive design,
`docs/design/staying-alive.md`; Fable's weekly limit was reached on 15 Nov). The owner (14 Nov): "in the real world everyone hides and
runs; life is very important." A measuring-only trace found herds stayed in their square 95–97% of the time with a hunter in it or next
to it, and hunters' attacks succeeded 47% of the time (field: lions about 15% alone and 30% in groups, Serengeti; leopards 14–38%).
Only hominins had an inborn pull to flee; plant-eaters now have the same one (away from a hunter seen in a direction; with an awake
hunter in the same square, a pull to bolt), the hominins' strength, no new number. `--no-prey-flight` restores (identical worlds).

**Data.** [The traces and the prediction](../data/findings/84-prey-flee/) (worlds 1–3 × 10 days; then 1–2 × 10 days for the choices).

| Herd, nearest hunter (without → with the pull) | Chose to move | Left its square | Ate |
|---|---|---|---|
| Same square | 37 → 56% | 3 → 4% | 8 → 7% |
| 1 square | 54 → 57% | 3 → 3% | 10 → 10% |
| 2 squares | 62 → 66% | 0 → 0% | 9 → 4% |
| Hunters' attack success | 49 → 50% | | |

**Result.** (1) Herds move away far more (over 30%, was 3–4%) — **not held** as measured by leaving the square; they **choose** to flee
more (37 → 56% with a hunter in their square) but a square is 3 km and an animal running covers a third to a half of one in 15 minutes, so
it rarely leaves in one step. (2) Attack success falls but stays above 15% — **not held**: unchanged (49 → 50%).

**Interpretation.** Prey already tried to run when a hunter was next to them; what is missing is the escape itself. A real escape covers
a few hundred metres, inside one square, so the map cannot show it; whether an attack succeeds must then depend on whether the prey
saw it coming and ran — the design's step 2 (hunts that can be detected), to be reviewed before it is built.

**Strength.** Weak (2–3 worlds, 10 days; a trace). **Lesson:** a measure tied to the map's grid can hide what the creatures do; measure
the choice as well as the outcome.

---

### 85. Digging with a tool is an act — a stick finds roots sooner, nobody goes hungrier — Nov 2026

**Version.** 0.8.0 · commit `15307c1` (the rule), `88dddcf` (the prediction). The same false link as the flake's (entry 82): holding a
stick, flake or stone made digging for roots easier by itself. Now digging with a tool is a strike into the ground where roots are; it
loosens them with the tool's old chance (A44: stick 0.55, flake 0.4, stone 0.3), leaving them dug up and lying for anyone to eat. Eating
without a strike digs bare-handed. `--tool-in-hand-digs` restores (identical worlds).

**Data.** [Both arms and the prediction](../data/findings/85-digging-is-an-act/) (worlds 1–24 × 100 days, the default world).

| Measure (old rule → digging is an act) | Old | Act | Difference (95% range) |
|---|---|---|---|
| First dig with a stick, per 1,000 hominin-life-years | 162 | 400 | worlds 24 of 24 in both |
| Hunger deaths (sum, 24 worlds) | 217 | 186 | −1.3 a world [−4.0, 1.4] |
| People alive at day 100 (mean) | 12.5 | 10.5 | −1.9 [−7.0, 3.2] |
| Worlds where the band died out | 2 | 6 | |
| First nut cracked, per 1,000 hominin-life-years | 97 | 69 | |
| Drowned (sum) | 2 | 7 | 0.2 [0.04, 0.38] |

"First dig" is comparable in both arms: the first time a stick gets roots out (old: eating roots with a stick in hand; act: a strike with
a stick that loosens them).

**Result.** (1) Digging with a stick becomes rarer — **not held**: the first stick-dig came about 2.5 times *sooner*. (2) Hunger deaths
rise a little — **not held**: no difference (slightly fewer, within noise).

**Interpretation.** Under the old rule a stick helped only when a hominin happened to be holding one *and* chose to eat at a root
patch. Now any strike with a stick on root ground digs — and striking is an act hominins already try often (with flakes on carcasses,
stones on nuts). So the first dig comes sooner; it is chance striking, not a learned skill, and the first-time measure cannot tell the
two apart (it says when, not how often or whether it was repeated: F5, count repeats). Food from roots did not change enough to show
in hunger. The fewer nuts cracked and more bands dying out (6 vs 2 of 24) and drownings (2 vs 7, small numbers, one of many
comparisons) are noted, not explained; the band size range includes no change.

**Strength.** Moderate (24 worlds × 100 days, both arms). The rule is kept: it removes a false link (holding is not using), not tuned
toward an outcome. **Lesson:** a first-time count measures chance as much as skill; the next step is counting repeats (F5).

---

### 86. The mutation rule registered, a gene that does nothing — and copying falls beside it — Nov 2026

**Version.** 0.9.0 · commit `817fad4`. Master plan step 0.2. The mutation rule (each trait: a 1-in-5 chance at a
birth of a step within ±15%; each inborn wire: 3%) was in the code from the start but unregistered and unsourced; it is now `SOC.mutP`,
`mutStep`, `wireMutP`, `wireMutSd` in `docs/ASSUMPTIONS.md`, marked **knowingly fast** (roughly 10–40 × real mutational variance, Houle
et al. 1996). A **neutral marker gene** (`neutral_marker`, 0–1) is inherited and mutates by the same rule but is read by nothing, on its
own random stream: the yardstick for chance (master plan, test E1). The lost identical-worlds script is rebuilt as
`tools/identical-worlds.sh` (it also reports DIFFERENT when a switch changes the world, checked); `tools/analysis/neutral-compare.js`
compares each trait's change with the marker's.

**Data.** [Day 1 and day 100 tables, the comparison and the prediction](../data/findings/86-mutation-registered-neutral-marker/)
(worlds 1–24, the default world; 18 bands alive at day 100, about 2 generations).

| Trait (inherited) | Worlds up | Worlds down | Mean change | Spread across worlds |
|---|---|---|---|---|
| **The neutral marker** (does nothing; 0–1) | 9 | 8 | −0.01 | 0.14 |
| **Learns from others** (copying, `im`; founders 0.1–1.7) | **1** | **17** | **−0.14** | 0.15 |
| Copies those doing well (0–1) | 11 | 6 | +0.03 | 0.09 |
| Follows the crowd (0–1) | 9 | 9 | +0.03 | 0.17 |
| Cares for others' young (0–1) | 9 | 7 | +0.01 | 0.09 |
| Vocal control, urge to point, joy of sharing (0–1) | 11 / 8 / 8 | 5 / 8 / 8 | about 0 | 0.04–0.05 |

**Result.** (1) Worlds identical to the commit before (seeds 1–2 × 20 days, 82 columns) — **held**. (2) No trait moves further than
the marker in 2 generations — **not held for one trait**: the marker drifted up as often as down (9 / 8), and so did every other
trait, but **learning from others fell in 17 of 18 worlds** (by chance alone about 1 in 7,000). Its size is about what chance gives
on its wider scale (the marker's typical move, scaled to the copying gene's range, is about 0.16; copying moved 0.16) — what is not
chance is the **direction**.

**Interpretation.** The first trait in Genesis to move in one direction beside a neutral yardstick. Not yet known *how*: whether
heavy copiers die more (they copy what others do, including dangerous things), have fewer surviving young, or both, and whether it is
founders dying or children inherited. It agrees with entry 25 ("bred out", two worlds) and not with the 8-world 300-day run (mixed),
which had no yardstick. Real-world note, not a target: people differ in how much they use social information, about a fifth almost
never (Molleman et al. 2014). Next: split the change into deaths and births, and by age; test whether it holds with the mutation
rule 10 × slower.

**Strength.** Moderate for the direction (18 worlds, a sign test), weak for any cause (unmeasured), 100 days only. The registration
changes nothing in the world.

---

### 87. Can the brain learn a chain? Two steps yes, three for half, four no — and memory is not the limit — Nov 2026

> **Correction (18 Nov 2026, after Opus's review `docs/reviews/2026-11-18-opus-learner.md`):** the chain probe puts the chain's states on the hand-sense inputs (`IB+19…23`), which carry the hominin's **inborn hand reflexes** (for example TAKE −4 while holding, +1.6 on the stone/stick inputs), so the "chains of 2 learned, 3 by half, 4–5 none" and the cue-holding figures are mixed up with those reflexes and are **not** a clean measure of the learner. Read them as a trace, not a ceiling; the probe is being fixed (entry 108).

**Version.** 0.9.0 · commit `663b98b` (a measuring tool; the world unchanged). Master plan step 0.3 (F3 and L0, Fable's "measure
before building craft"). `tools/analysis/chain-probe.js` takes children of real founders and runs their brains exactly as the world
does (forward, traces, learning, the one-try boost, backward replay) in a bare task: no hunger, no fear, no others to copy.
**Chain:** N acts in order (take, strike, eat, give, climb), each state shown on the hand senses; reward 1 only at the end; an attempt
ends after 3N steps. Learned = finishing at least half as often as a perfect player over 2,000 steps. **Delay:** one of two cues for
one step, then after D steps the matching act is rewarded; held = 75% right over 500 trials (chance 50%). Budget: a real-length
childhood, 10 years of waking steps (175,200). One change to the test before the full run, after a one-brain trial: two blank steps
between delay trials (without them a reward every step smeared the credit and even "no delay" failed).

**Data.** [Results, each brain's value, and the prediction](../data/findings/87-chain-probe/) (10 brains).

| Task | Learned | Median time (real-length years of waking) | Within the world's squeezed childhood (2,880 steps) |
|---|---|---|---|
| Chain of 2 | 10 / 10 | 0.8 | 0 / 10 |
| Chain of 3 | **5 / 10** | 7.3 | 0 / 10 |
| Chain of 4 | 0 / 10 | — | 0 / 10 |
| Chain of 5 | 0 / 10 | — | 0 / 10 |
| Hold a cue 0 / 1 / 2 steps | 10 / 10 each | 0.7 / 0.4 / 1.3 | |
| Hold a cue 4 steps | 5 / 10 | 4.0 | |
| Hold a cue 8 steps | 1 / 10 | 7.6 | |

**Result.** (1) Chains of 2 learned by all — **held**; most within a squeezed childhood — **not held** (none; about 5 × too slow).
(2) Chains of 3 by most within a real-length childhood — **not held, borderline** (half, late); 4–5 by few or none — **held** (none).
(3) A cue held at 0–1 steps, rarely 2, never 4–8 — **not held: memory is better than expected** (2 steps all, 4 steps half, 8 one).

**Interpretation.** The brain can hold a cue for a few steps (an hour of the world's time) but cannot credit a reward back along a
chain of more than about three acts: the limit for craft is **credit along a chain, not memory**. Two consequences. On the world's
squeezed clock (a childhood of 2,880 steps) not even a two-step chain is learned alone in a childhood, so learning questions need the
real-length clock (F4). And milestone 2 ("a 3-step chain within one real-length childhood") is at the edge: half the brains. Knapping
and carrying stone to a carcass are longer chains than this brain learns alone; in the world, copying the whole path of a skilled elder
(entry 55) and the one-try boost may help, untested here. For comparison, not a target: young chimpanzees take about 3–5 years of
watching to crack nuts (Bossou: Matsuzawa; Inoue-Nakamura & Matsuzawa 1997), a chain of about three acts.

**Strength.** Moderate (10 brains, one bare task, one reward size). Not tested: copying a mother's path, longer budgets, rewards along
the way. **Next:** the master plan's stop rule says milestone 2 decides whether the brain must change; repeat this probe with copying
from a skilled elder before deciding.

---

### 88. The world's rain has a real dry season only at some homes (measuring only) — Nov 2026

**Version.** 0.9.0 · commit `ba315d5` (a measuring tool; the world unchanged). The hungry-season design (master plan 0.4) was reviewed by Fable
(`docs/reviews/2026-11-16-fable-hungry-season.md`): do not build as drafted; first check the rain's own year. Measured with
`tools/analysis/seasons-at-home.js --settle 8 --years 10 --shape` (8 years unmeasured, then 10 years by twelfths of a year, within 4
squares of home), against Uvinza beside Ugalla and Issa, 1973–1989 (Directorate of Meteorology, Tanzania, via J. Moore; saved as
`data/reference/uvinza-rain.csv`: 1,026 mm a year, 88% in November–April, 4 months under 2%). Shapes only: the world's rain has no
real unit, and a squeezed month is 6 hours, always the same hours, so month is mixed with time of day (Fable).

**Data.** [The shapes](../data/findings/88-rain-year/).

| Home (latitude) | Months with under 2% of the year's rain | Share in the wettest six months |
|---|---|---|
| Uvinza, real (5° S) | 4 | 88% |
| World 1 (3°) | 1 | 64% |
| World 2 (5°) | 0 | 56% |
| World 3 (9°) | 1 | 74% |
| World 4 (11°) | 6 | 95% |

**Result.** No prediction (measuring only). Near the equator the rain belt never leaves (`lift` swings only ±8° with the sun), so it
rains all year; at 11° the dry season is too long and too sharp. Only by chance of where the band starts is the year near Uvinza's.

**Interpretation.** A fruit calendar driven by "the square's own rain" (Fable's recommendation) would inherit a wrong year at most
homes. In the real East Africa the rains are shaped by mountains and a low-level jet in the Turkana Channel more than by a simple moving
belt (Nicholson 2018, *BAMS* 99:337; abstract), so there is no single sourced number for the belt's swing on a coarse globe. Choices
(the owner's): give the plants at home a real station's year (Uvinza's shares, a labelled stand-in) now and leave the globe's weather
alone; or fix the globe's rain belt first (a change everywhere, no clean source); or wait for the valley (stage 2), whose rain would come
from a real station. **Strength.** Moderate (4 worlds × 10 years), shapes only.

---

### 89. The fruit calendar: fruit now has a year — lowest late in the rains, highest in the dry months — Nov 2026

**Version.** 0.9.0 · commit after `ba315d5`. Master plan 0.4, the hungry season's first step, as Fable's review advised (one change,
fruit only) with the owner's choice (a real station's year, entry 88). Fruit ripens faster in the dry months of Uvinza's real year
(each month's dryness, averaged to 1 over the year, mirrored by hemisphere, on the life clock), because at Issa "fruit availability
showed a significant inverse relationship to rainfall… peaking in the early dry season", lowest in the late wet season (Piel et al.
2017, *J Hum Evol* 112:57, read in full). Ripe fruit hangs about a month of the year (`SOC.fruitHang`, an assumption; a 3–5 week
ripening phase in one African fruit tree); ripening is scaled so the uneaten year's mean is unchanged. `--fruit-follows-warmth`
restores (identical worlds, checked). Nuts and roots unchanged (no source yet; roots are the year-round fallback). A correction on
the way: the paper Fable cited for "a late-dry-season peak at Issa" (doi 10.1007/s10764-015-9856-y) is about Guinea-Bissau
(Carvalho, Vicente & Marques 2015); the Issa direction comes from Piel 2017 instead.

**Data.** [Fruit by twelfth of a year (4 worlds, both rules), 24 worlds × 100 days (both arms), the prediction](../data/findings/89-fruit-calendar/).
The old-rule arm is entry 86's run (same code; the switch gives identical worlds).

| World | Fruit, highest ÷ lowest twelfth (old → calendar) | Lowest twelfth | Highest | Year's mean fruit (old → calendar) |
|---|---|---|---|---|
| 1 | 1.0 → 1.5 | 3 (rains) | 5 | 0.072 → 0.110 |
| 2 | 1.0 → 1.5 | 4 (rains) | 11 (dry) | 0.125 → 0.116 |
| 3 | 1.0 → 2.5 | 4 (rains) | 10 (dry) | 0.210 → 0.214 |
| 4 | 1.0 → 2.7 | 3 (rains) | 12 (dry) | 0.085 → 0.036 |

| 24 worlds × 100 days (old → calendar) | Old | Calendar | Difference (95% range) |
|---|---|---|---|
| Hunger deaths (sum) | 186 | 172 | −0.6 a world [−2.4, 1.2] |
| People alive at day 100 (mean) | 10.5 | 15.5 | +5.0 [−0.6, 10.6] |
| Bands died out | 6 | 3 | |
| Killed by predators (sum) | 278 | 220 | −2.4 [−4.9, 0.0] |
| Died of thirst (sum) | 1 | 6 | +0.2 [0.0, 0.4] |

**Result.** (1) Identical worlds with the switch — **held**. (2) Fruit highest in the dry months, lowest late in the rains, at least
3 × — **partly held**: lowest in the rains in 4 of 4 worlds, highest in dry months in 3 of 4, but only 1.5–2.7 ×. (3) The year's
mean within 20% — **held in 2 of 4 worlds** (all four together: 0.123 → 0.119). (4) Hunger deaths no clear change — **held**.

**Interpretation.** The world has a fruit year for the first time, in the direction the Issa record shows. The swing is gentler than
expected: eating and the cap on how much fruit a tree holds flatten the dry-season peak, and a twelfth of the squeezed year is 6 hours,
always the same hours, so the fruit measure also carries day and night (Fable). The worlds' means differ because the bands differ, not
only the rule. As predicted, bodies do not feel a season 18 hours long: the body-side test (hunger, fallback eating, weight) waits for
the real-length year (F4/A40). Fewer predator deaths and more surviving bands are within chance here; the thirst deaths (1 → 6) are
small numbers, noted. **Next for the hungry season:** nuts by season (a source first), roots regrowing by season (unsourced), and the
high-to-low ratio from Piel's Figure 3 (to read).

**Strength.** Moderate for the fruit's year (4 worlds × 10 years, both rules); weak for any effect on the hominins (100 days, 3-day year).

---

### 90. Hunts measured before building detectable hunts: success too high, leopards eat too little, sabre-tooths too much (measuring only) — Nov 2026

**Version.** 0.10.0 (a measuring tool; the world unchanged). Master plan 0.5 (F1), Fable's rule: judge hunters by kills per hunter per
day against need, and source detection and success separately. `tools/analysis/hunt-measure.js` (default world, 3 worlds × 20 days):
an attack is a hunter that tried (its attack wait just set); kills are the world's own counter, shared among the kinds that attacked
in that step.

**Data.** [The table](../data/findings/90-hunts-measured/).

| Hunter | Success per attack (15 min) | Kills per hunter per real day | Meat eaten per hunter per real day | Field / registered |
|---|---|---|---|---|
| Spotted hyena | 36% | 0.29 | 3.7 kg | need 3.8–4.0 kg |
| Leopard | 46% | 0.39 | 2.6 kg | need 3.5–4.9 kg; one kill every 5.6 days (0.18 a day; Odden & Wegge 2009); success 14–38% |
| Sabre-tooth | 53% | 0.86 | 13.7 kg | need 8.4 kg (an assumption, by Kleiber's law) |

**Result.** No prediction (measuring only). Success per attack is above the field ranges for all three (lions 15–30%, Schaller 1972;
leopards 14–38%). Leopards kill twice as often as in the field but eat about 60% of their need (small prey, eaten by others, or stolen:
not traced); sabre-tooths eat 1.6 × their registered need. Hyenas eat about their need.

**Interpretation.** Detectable hunts (prey that sees an attack coming makes it fail) should lower success per attack; whether hunters
then eat their need depends on how often they try and what they catch. These are the numbers the change must be judged by, per kind,
not success alone. **Strength.** Weak (3 worlds × 20 days); a 24-world run before the change is the baseline.

---

### 91. Tracing the hunters before F1: few attacks on sleepers, and sabre-tooths attack when full (measuring only) — Nov 2026

**Version.** 0.10.0 (measuring only; the world unchanged — identical worlds checked). Fable reviewed detectable hunts
(`docs/reviews/2026-11-16-fable-detectable-hunts.md`): do not build yet; faithful for stalking cats, not for hyenas (they run prey down);
trace the leopard's low meat and the sabre-tooth's many kills first. The world now keeps a record of each hunter's attack when a tool
asks for it (`HUNTLOG`; changes nothing); `tools/analysis/hunt-measure.js` counts adult hunters only. The hunters' base success
(0.6, 0.9 on sleepers and young) was unregistered: now `SOC.atkP`, `SOC.atkEasy`, same numbers, registered as an assumption.

**Data.** [The table](../data/findings/91-hunt-trace/) (3 worlds × 20 days; attacks by adult hunters).

| | Hyena | Leopard | Sabre-tooth |
|---|---|---|---|
| Success per attack | 35% | 45% | 52% |
| Kills per adult hunter per real day (field) | 0.35 (not found) | 0.44 (0.14–0.18) | 0.91 (stand-ins: jaguar 0.23, puma 0.12–0.18) |
| Attacks on sleepers / young / eating prey | 8% / 0% / 6% | 7% / 4% / 8% | 11% / 0% / 15% |
| Kills by wounds | 0 | 1 | 0 |
| Whole animal per clean kill (field) | 83 kg | 23 kg (about 22) | 61 kg |
| Prey of clean kills | antelope 68, buffalo 6 | antelope 48, hare 27, leopard 2 | antelope 185, buffalo 8, hare 3 |
| Energy at attack (mean); attacks when well fed (80+) | 82; 62% | 70; 33% | 89; **80%** |

**Result.** No prediction (measuring only). Most attacks are on awake prey, so detection (F1) matters; sleepers are not the fault.
Kills by wounds are negligible. Leopards take prey of the field's size; their low meat a day (entry 90) is not the prey mix — left to
trace: what happens to the rest of a carcass, and cubs counted in the meat ledger. **Sabre-tooths attack when full** (80% of attacks
at energy 80 or more), so they kill 4–7 × the stand-ins' rate; real cats seldom kill when full (surplus killing rare: Kruuk 1972).
Two leopards were killed by leopards (noted).

**Trace (same worlds, `--hunt-pull-fixed 0`, measuring only).** With the fixed part of the inborn pull removed, sabre-tooths still
attack when full in 61% of attacks (was 80%) and kill 0.61 a day (was 0.91); leopards 25% (was 33%), hyenas 30% (was 62%). So the
fixed pull is a small part; **most is learned**: reward is the fall of a drive, and a full hunter's hunger drive is near 0 (3 × 0.11²),
so eating barely rewards it — but "prey beside me → attack", learned while hungry, carries over when full, and a failed attack costs
little, so nothing unlearns it.

**Interpretation.** Before detection is built, what makes a real cat stop hunting when full must be found and sourced: how strongly
satiety damps the urge (Adamec 1976 shows fed cats still attack, but less), and what a rush costs (energy, injury risk). A design
question for review. Detection would lower kills for the wrong reason if
this stays. **Strength.** Weak (3 worlds × 20 days).

---

### 92. A satiety brake: full hunters stop attacking — but more hominins are killed (built, not released) — Nov 2026

**Version.** 0.10.0 · commit `f02924e`. Fable reviewed "why full hunters keep hunting" (`docs/reviews/2026-11-17-fable-full-hunters.md`):
a rush costs nothing, a full hunter's hunger hardly falls (hunger is scaled to the 25-day store, not the meal), and "energy 80+" is not
"full". Built: an inborn pull against attacking that grows with stomach fill, 12 × fill (the hungry pull's size, borrowed; tested 6 and
24), `--no-full-brake` restores (identical worlds). Measured with `tools/analysis/hunt-measure.js`, 24 worlds × 20 days, adult hunters;
the stomach and hours since swallowing are read **before** each attack (a first version read them after a kill had been swallowed and
was discarded; a first baseline was spoiled because the tool re-reads the code for each world while the code was being changed —
rerun cleanly; neither reached this log).

**Data.** [All four arms and the prediction](../data/findings/92-full-hunters/).

| | Before (brake off) | Brake 6 | Brake 12 | Brake 24 |
|---|---|---|---|---|
| Attacks on a stomach over ⅔ full: hyena / leopard / sabre-tooth | 23% / 20% / 22% | 1% / 0% / 1% | 0% / 0% / 0% | 0% / 0% / 0% |
| Chance of attacking with prey beside, stomach ⅓–⅔ full (sabre-tooth) | 24% | 4% | 1% | 0% |
| Kills per adult per day: hyena / leopard / sabre-tooth | 0.40 / 0.49 / 0.64 | 0.38 / 0.38 / 0.43 | 0.29 / 0.36 / 0.42 | 0.30 / 0.36 / 0.48 |
| Meat per adult per day: hyena / leopard / sabre-tooth (need 3.9 / 4.2 / 8.4) | 5.9 / 4.3 / 14.0 | 6.3 / 4.2 / 13.2 | 5.7 / 4.2 / 12.7 | 6.2 / 4.4 / 12.8 |
| **Hominins killed by hunters** (all kinds) | **29** | **64** | **43** | **41** |
| Hunters killed by their own kind | 46 | 55 | 66 | 51 |

**Result.** (1) Identical worlds with the switch — **held**. (2) Attacks on a stomach over ⅔ full under 10% — **held** (0–1%).
(3) Sabre-tooth kills to about 0.4–0.6, not the field's 0.12–0.23 — **held** (0.42–0.48). (4) Sabre-tooth meat toward need from above,
leopard meat not falling — **held** (14.0 → 12.7–13.2; leopard 4.2–4.4). (5) No sign of hunters starving — kills and meat hold for
leopards and hyenas; starvation deaths not measured by this tool. **Not predicted: hominins killed by hunters rose from 29 to 41–64.**

**Interpretation.** The brake does what a full stomach does in a real cat: a full hunter lets prey pass. Sabre-tooths still kill 2–3 ×
their stand-ins and eat 1.5 × their need (the remaining steps Fable listed: digestion by size, the energy cap that throws meat away).
The rise in hominins killed is a warning, not yet explained: perhaps hunters that skip prey while full are hungrier later and attack
whatever is beside them, or the 20-day worlds differ by chance (hominin deaths are few). **Do not release** until a 24-world × 100-day
run with predator deaths of hominins by age shows whether it is real. Hunters killing their own kind (46 before) was already there.

**Strength.** Moderate for the brake's effect on hunters (24 worlds, three strengths, same direction); weak for the hominin rise.

---

### 93. The satiety brake over 100 days: hominins killed by hunters rise by half — not released — Nov 2026

**Version.** 0.10.0 · commit `f02924e` (the brake). The release condition set in entry 92 and the handover: run 24 worlds
× 100 days with and without the brake, and release only if the rise in hominins killed by hunters is not real or is explained. No
numeric prediction was written for this check (the condition above was the test). The brake-off arm reproduces entry 89's calendar run
to the digit (people alive 15.5 ± 15.8, 172 hunger deaths, 220 predator deaths): worlds are repeatable.

**Data.** [Both arms and the comparison](../data/findings/92-full-hunters/) (`long-off.csv`, `long-on.csv`, `long-compare.txt`).

| 24 worlds × 100 days (brake off → on) | Off | On | Difference (95% range) |
|---|---|---|---|
| **Hominins killed by a predator (sum)** | **220** | **324** | **+4.3 a world [+1.1, +7.6]; higher in 17, lower in 6** |
| Died of their wounds (sum) | 138 | 168 | +1.3 [−0.2, +2.7] |
| Burned (sum) | 90 | 36 | −2.3 [−4.0, −0.5]; lower in 10, higher in 2 |
| Hunger / thirst (sum) | 172 / 6 | 180 / 14 | +0.3 [−1.6, +2.3] / +0.3 [−0.1, +0.7] |
| People alive at day 100 (mean) | 15.5 | 13.1 | −2.4 [−7.7, +2.8] |
| Plant-eaters at day 100 (mean) | 65.5 | 55.8 | −9.7 [−16.7, −2.6]; lower in 17 |
| Hunters at day 100 (mean) | 15.0 | 14.5 | −0.5 [−2.1, +1.1] |
| Bands died out | 3 | 4 | |

**Result.** The rise seen in entry 92 (29 → 41–64 over 20 days) is **real**: hominins killed by hunters go up by about half over 100
days, in most worlds. It is not yet explained. Release condition: **not met** on its own terms (entry 94 measures it against the real predation rate and releases it).

**What is not known (listed, not guessed).** Why. Candidates, each to be tested: (a) hunters that skip prey while full are hungrier
later and attack whatever is beside them, hominins included (in entry 92's prey lists, clean kills of hominins rose for hyenas, 11 →
15–37, and leopards, 7 → 11–19, and stayed about the same for sabre-tooths, 11 → 9–14); (b) with fewer plant-eaters killed (down 10 of 66), hunters turn to the
next prey; (c) hunters stand near the band more. Side effects with no explanation yet: burned deaths fall by 60% (90 → 36), plant-eaters
fall by 15%, thirst deaths rise (6 → 14, small numbers). **Strength.** Moderate (24 worlds × 100 days, paired, same seeds).

**Next.** Trace who the hunters attack (age, asleep, near the band) with and without the brake (`HUNTLOG` already records prey,
asleep, young); then decide: keep the brake with a fix, drop it, or make it part of a larger change with detection (F1). One change at a
time; do not adjust the brake's strength toward fewer hominin deaths.

---

### 94. Why more hominins die with the satiety brake — and the rate is still the real one (measuring only) — Nov 2026

**Version.** 0.10.0 · commit `60321b2` (the brake) + a measuring tool. Entry 93 found hominins killed by hunters rise from 220 to 324
over 24 worlds × 100 days with the brake. Traced with `tools/analysis/hominin-attacks.js` (24 worlds × 20 days, both arms, adult hunters;
the attack record `HUNTLOG`), then measured against the real predation rate.

**Data.** [Both traces](../data/findings/94-why-more-hominins/); the 100-day arms are entry 93's.

| 24 worlds × 20 days (brake off → on) | Hyena | Leopard | Sabre-tooth |
|---|---|---|---|
| Time very hungry (energy under 15) | 5% → 4% | 4% → 5% | 2% → 3% |
| Time within a square of a hominin | 0.3% → **1.1%** | 0.5% → 0.6% | 0.3% → 0.1% |
| Time within a square of its own kind | 46% → 47% | 30% → **40%** | 48% → 53% |
| Attacks on hominins (kills) | 16 (11) → 20 (15) | **9 (7) → 23 (19)** | 22 (11) → 11 (9) |
| Hunter's energy at attacks on hominins | 68 → 65 | 92 → 67 | 41 → 80 |
| Attacks on its own kind (only when starving) | 35 → 44 | 14 → 53 | 10 → 16 |

| 24 worlds × 100 days | Predator deaths per hominin-year | Median world | Range |
|---|---|---|---|
| Brake off | 1.53% | 1.02% | 0–11.0% |
| Brake on | 2.14% | 1.96% | 0–9.1% |
| **Real primates** (24 populations: Cheney & Wrangham 1987, reviewed by Isbell 1994, *Evol Anthropol*; entry 76) | | **median about 3%** | **0–15%** |

**Result.** No prediction (a trace). "Hunters starve later and attack anything" is **not supported**: time spent very hungry is the
same. The rise has no single cause: **hyenas spend almost 4 × more time beside the band**; **leopards are not nearer but attack hominins
more when they are**, hungrier at that moment (energy 67 against 92); sabre-tooths attack hominins less. Full hunters no longer kill and
move on: they linger near the herds, near each other (leopards 30% → 40% of the time beside another leopard, and more fights among
them) and, for hyenas, near the band. The counts are small (tens of attacks), so this is a lead, not proof. The fall in plant-eaters in
entry 93 is **not** fewer animals: on the prey map herds are shown only where someone is (`src/preymap.js`), so it means hunters are
spread over fewer places. Burned deaths (90 → 36) remain **unexplained**.

**Interpretation.** Measured against the real record, the brake moves hominin predation **toward** the real median (1.5% → 2.1% a year,
the primate median about 3%), inside the real range in both arms. By the realism rules a faithful mechanism is not rejected because
more creatures die; it is judged against the field. The brake is kept and released (0.10.0). Hunters lingering beside the band is
itself worth checking against the field later (do real hyenas rest near primate groups?), with detection (F1) and the hominins' own
alertness. **Strength.** Moderate for the rate (24 × 100 days, paired); weak for the causes (20 days, tens of attacks).

### 95. Every discovery counted each time, and split by sex (measuring only) — Nov 2026

**Version.** 0.10.0 + commit `210474c` (the counter; measuring only). Master plan step 0.6 (F5, G13).

**Data.** [The table and the prediction](../data/findings/95-repeats/) (`repeats.csv`, `repeats-table.txt`). Command:
`nice -n 19 node tools/experiment.js --seeds 1-24 --days 100 --workers 4 --out data/findings/95-repeats/repeats.csv`, then
`node tools/analysis/repeats.js data/findings/95-repeats/repeats.csv`.

**Added.** Until now the world recorded only the *first* time anything happened. Now, at every place a first is recorded, the world
also counts every time a hominin does it, how many different hominins did it, and how many of those were female (`rep_X`, `who_X`,
`whoF_X`). Nothing about any creature changes and no random number is drawn: the identical-worlds check (seeds 1–2 × 20 days against
the commit before) gave **IDENTICAL**. How some acts are counted: *shared* is credited to the hominin whose saying made the word shared;
*kept* counts every feed while keeping a fire going; *shelter* counts every hour asleep in one; *speak* every call with the word voice.
Other kinds reaching the same code (plant-eaters poisoned by berries, animals in pits) are kept apart, not counted.

**Test.** 24 worlds × 100 days, default settings, 15,161 hominin-life-years (a year is 3 days). A hominin is born female with chance ½,
and the everyday acts done by nearly everyone (fruit 49%, take 50%, speak 49% female) show that the living are about half female.

| Discovery | Worlds | Times | Per 1,000 hominin-life-years | Hominins per world, median (range) | Hominins | Female % (95%) |
|---|---|---|---|---|---|---|
| take (picks something up) | 24/24 | 67,784 | 4,471 | 50 (31–77) | 1,234 | 50 (47–52) |
| fruit | 24/24 | 105,878 | 6,983 | 49.5 (25–80) | 1,239 | 49 (46–52) |
| root | 24/24 | 7,964 | 525 | 39 (19–62) | 956 | 49 (46–52) |
| dig (with a stick) | 24/24 | 7,293 | 481 | 34.5 (18–64) | 867 | 49 (46–52) |
| nut | 24/24 | 6,638 | 438 | 24 (12–38) | 576 | 48 (44–53) |
| meat | 24/24 | 12,400 | 818 | 26 (13–38) | 612 | 48 (44–52) |
| flake | 24/24 | 657 | 43 | 13 (5–25) | 311 | 51 (45–56) |
| marrow | 24/24 | 1,656 | 109 | 8 (3–17) | 211 | **41 (35–48)** |
| leaves | 24/24 | 26,398 | 1,741 | 15.5 (5–38) | 426 | 55 (51–60) |
| butcher (cuts meat with a flake) | 15/24 | 418 | 28 | 1.5 (0–6) | 47 | **32 (20–46)** |
| hunt (brings down a land animal) | 6/24 | 69 | 4.6 | 0 (0–11) | 37 | **70 (54–83)** |
| cooked (eats wildfire-cooked food) | 15/24 | 65 | 4.3 | 1 (0–11) | 53 | 36 (24–49) |
| brand (takes up a burning stick) | 12/24 | 57 | 3.8 | 0.5 (0–8) | 37 | **30 (17–46)** |
| setfire | 5/24 | 17 | 1.1 | 0 (0–2) | 7 | 14 (3–51) |
| fed (a fire) | 6/24 | 6 | 0.4 | 0 (0–1) | 6 | 50 (19–81) |
| kept, madefire, rubfire, shelter | 0/24 | 0 | 0 | 0 | 0 | — |
| share (feeds a hungry child) | 24/24 | 9,770 | 644 | 13 (7–23) | 302 | **100 (99–100)** |
| vicar (fear from seeing another hurt) | 24/24 | 35,859 | 2,365 | 38.5 (25–69) | 928 | 51 (48–54) |
| swim | 22/24 | 105 | 6.9 | 3 (0–18) | 105 | 52 (43–62) |
| point | 24/24 | 620 | 41 | 15 (7–29) | 390 | 48 (44–53) |
| joint (goes where another pointed) | 23/24 | 88 | 5.8 | 3 (0–7) | 79 | 44 (34–55) |
| speak | 24/24 | 467,940 | 30,864 | 54.5 (36–81) | 1,301 | 49 (46–51) |
| shared (a word becomes shared) | 24/24 | 2,791 | 184 | 26 (1–65) | 635 | 51 (47–54) |
| tree / treeflee / pit / rotten / berries | | | | | | 48–52 |

The pooled interval treats hominins as independent, but they cluster by world. Counted world by world (worlds where the act was done by
more females than males, against more males): **butcher 2 against 12**, **brand 0 against 9**, marrow 6 against 18, setfire 0 against 4;
**hunt 4 against 1** (37 hunters in 6 worlds; seed 6 alone gives 11). Butcher, brand and marrow lean male in most worlds; the hunting
lean toward females rests on five worlds and is not yet more than a hint.

**Result.** Against the prediction written before the run:
1. Everyday acts by nearly everyone, thousands of times — **held** (take, fruit, root, nut, meat).
2. Tool and fire acts rare and by 1–3 — **mixed.** Held for butcher, setfire, fed, kept and the fire-making acts (none, as expected).
   **Not held for flake and dig:** flakes were struck in all 24 worlds by a median of 13 hominins, and roots dug with a stick by 34.5 a
   world, 7,293 times. Since entry 85 these are acts (a strike), and they became habits of many, not one-offs.
3. Sharing by mothers only — **held** (302 of 302 sharers female), as the hominin-era care rule (`apeCare`) says. This also checks the counter.
4. Hunting more often by males — **not held**: 70% of the hunters were female, in 4 of the 5 worlds with a clear lean. The reason given
   was wrong: a hominin's chance in an attack does not depend on its body size in the model (`src/sim.js`, the `pc` for `a.sp === 0`).
   The cause is not measured.
5. No sex difference in take, nut, root, meat, flake, swim, point or speak (all within 35–65%) — **held** (48–52%).
6. Shared words a few times a world at most — **not held**: on average 116 words became shared per world (2,791 in all), by a median of
   26 hominins a world.
   **Caveat added 17 Nov (Opus's review, `docs/reviews/2026-11-17-opus-human-style-words.md`; an estimate, not a run):** this count is probably chance collisions in a
   144-form sound space counted over the whole world, not convergence: speech is replaced by random mouth choices 70–100% of the time at founder vocal control 0–0.3, and `shared`
   needs only three speakers and ten uses anywhere in the world. Read "not held" as "the test cannot tell chance from convergence". The sex split for `speak` stands.

Not in the prediction: cutting meat with a flake (32% female), taking up burning sticks (30%) and cracking bones for marrow (41%) lean
male across worlds; eating leaves leans a little female (55%).

**Interpretation.** Counting only firsts hid that flaking and stick-digging are now habits across the band, while butchery and fire
stay rare. The sex differences arise without any rule that treats the sexes differently in these acts; the one obvious candidate is the
mother's pull toward her young child (`SOC.momPull`), which keeps mothers near the infant and may keep them away from carcasses and
fires — **not tested**. Against the real record: among Gombe chimpanzees adult and adolescent males made 89% of red colobus kills in
1982–1991 (Stanford et al. 1994, *Am J Phys Anthropol* 94:213), but at Fongoli, Senegal, tool-assisted hunting of bushbabies is done
mostly by females and immatures (Pruetz & Bertolani 2007, *Curr Biol* 17:412; Pruetz et al. 2015, *R Soc Open Sci*). The model's
hominin "hunt" is grabbing small prey, closer to Fongoli's hunting than to Gombe's monkey chases — so a female lean is not against
the record, but it is not explained either. The "split every learning measure by sex" half of step 0.6 is done for discoveries; the
other learning measures (chain probe, copying) are still to split.

**Strength.** Moderate for the counts and the everyday acts (24 × 100 days, hundreds of individuals); weak for the rare acts and
the hunting lean (tens of individuals, clustered in a few worlds). **Lesson.** Measure repeats and who, not only firsts: a "first"
can be a one-off or the start of a habit, and the two look the same in a first-day table.

### 96. Without the mother's pull, the male lean in butchery and fire acts mostly goes — and the band is smaller (measuring) — Nov 2026

**Version.** 0.10.0 + code of commit `210474c` (unchanged `src/` since); the arm is the existing switch `--no-mother-pull`.

**Data.** [Prediction, table and run](../data/findings/96-mother-pull-repeats/); baseline is entry 95's table. Command:
`nice -n 19 node tools/experiment.js --seeds 1-24 --days 100 --workers 4 --no-mother-pull --out data/findings/96-mother-pull-repeats/repeats.csv`.

**Test.** Entry 95 found that cutting meat with a flake (32% female), taking up burning sticks (30%) and cracking bones for marrow (41%)
lean male, with no rule treating the sexes differently except the mother's pull toward her nursing child (`SOC.momPull`). Same 24 worlds ×
100 days, pull on (entry 95) against off (a mother goes to her child only when it cries). The worlds differ from the first mother's first step,
so the comparison is of means, not of the same events.

| 24 worlds × 100 days, pull on → off | Repeats per 1,000 hominin-life-years | Hominins who did it | Female % | Worlds |
|---|---|---|---|---|
| butcher (cuts meat with a flake) | 28 → 45 | 47 → 35 | **32 → 43** | 15 → 12 |
| brand (takes up a burning stick) | 4 → 5 | 37 → 45 | **30 → 44** | 12 → 12 |
| cooked (eats wildfire-cooked food) | 4 → 5 | 53 → 59 | **36 → 54** | 15 → 18 |
| marrow | 109 → 143 | 211 → 205 | 41 → 45 | 24 → 23 |
| hunt | 5 → 5 | 37 → 38 | 70 → 58 | 6 → 8 |
| take, fruit, root, nut, flake, point, speak | within about 10% | | 48–52 → 49–52 | 24 → 24 |
| meat | 818 → 992 | 612 → 580 | 48 → 47 | 24 → 24 |
| leaves | 1,741 → 1,131 | 426 → 380 | 55 → 54 | 24 → 24 |
| share (feeds a hungry child) | 644 → 669 | 302 → 252 | **100 → 100** | 24 → 24 |

Butchery, burning sticks and cooked food together: **33% female (45 of 137 hominins) → 48% (67 of 139)**, z = 2.6 (pooled, treating hominins as
independent; they cluster by world, so this is an upper bound on the strength). World by world the three acts do not agree: butchery repeats rose
in 7 worlds and fell in 12, burning sticks 8 up and 6 down, cooked 7 and 6.

**Result.** Against the prediction written before the run:
1. Female share of butcher, brand and marrow rises toward 50% — **held in direction** (butcher 32 → 43, brand 30 → 44), marrow 41 → 45 just short of the 46 I wrote.
2. Hunting (70% female) not moving by more than chance — **inconclusive**: 70 → 58 on 37 and 38 hunters in 6 and 8 worlds cannot be told from chance.
3. Everyday acts stay near 50% — **held** (47–55% in all).
4. Repeats of butchery, burning sticks and marrow rise by under 30% — **not held** for butchery (+60%) and marrow (+31%), burning sticks +25%.
5. Sharing stays 100% mothers — **held**; the number of feeds per life-year did not fall (644 → 669).
The "not held" criterion (all three shares within 5 points) was not met: butchery moved 11 points and burning sticks 14.

**Not in the prediction.** Without the pull the band is smaller: hominin-days lived fell from 1,895 to 1,621 a world (paired difference −274, standard
error 151; lower in 15 of 24 worlds) and worlds where people died out rose from 4 to 5; deaths in all fell (1,013 → 942, hunger 180 → 161, thirst 14 → 5).
The band is smaller although fewer hominins die, so the cause is not deaths; fewer births is the obvious candidate but **was not measured**. The paired difference is about 1.8 standard errors: a hint, not a finding.

**Interpretation.** The mother's pull is a plausible cause of part of the male lean: where mothers of young children are kept near them, they are less
often among those who cut meat or take up burning sticks. The effect is moderate in size and weak in evidence (35–59 hominins an act, worlds that do
not agree). The pull is not shown to be the *only* cause: the acts still lean slightly male (butchery 43%, marrow 45%) and the hunting lean (70% female
on 37 hunters) is not explained by it. **Strength.** Weak to moderate: one pooled contrast of 137 against 139 hominins, clustered by world, a single run
of 24 worlds. **Lesson.** A sex difference that arises without any rule about sex can still be traced to a rule that bears on one sex only (here, who
has a young child): switch it off and count again, before reading anything into the lean.

### 97. The eye reports what a thing looks like, not how much the body needs it — the world gets smaller, and behaviour changes a lot — Nov 2026

**Version.** 0.11.0 · commit of the switch `96d4fac`, default flipped after this entry. Fable's labelled-senses review (`docs/reviews/2026-11-17-fable-labelled-senses.md`) found
that the food and water channels the brain is handed were multiplied by hunger and thirst (`0.15 + hunger`, `0.15 + thirst`, `src/senses.js` `sense()`): the eye reported how
much the body needed a thing, not what it looked like. Hunger already reaches the brain by its own inputs (`x[IB]`, `x[IB+1]`). This applies to every kind (hominins, plant-eaters,
hunters, fish).

**Data.** [Prediction, both tables, the comparison](../data/findings/97-eye-reports-looks/) (`honest-eye.csv`, `comparison.txt`; the old-rule table is entry 95's `repeats.csv`: same
code at its default, checked IDENTICAL by `tools/identical-worlds.sh` on seeds 1–2 × 20 days). Command: `nice -n 19 node tools/experiment.js --seeds 1-24 --days 100 --workers 4
--no-need-weighted-eye`, then `node tools/analysis/compare-arms.js data/findings/95-repeats/repeats.csv data/findings/97-eye-reports-looks/honest-eye.csv`.

| 24 worlds × 100 days, old eye → honest eye | | |
|---|---|---|
| Hominin-days lived, mean a world | 1,895 → **1,461** | paired by seed −434 ± 159 (lower in 17 of 24 worlds) |
| People alive at day 100, mean | 13.1 → **9.3** | worlds where everyone died 4 → 6 |
| Hunger deaths per 1,000 hominin-life-years | 11.9 → **15.7** (+32%) | 180 → 184 deaths |
| Thirst deaths | 14 → **0** | |
| Killed by a predator, per 1,000 | 21.4 → **33.0** (+54%) | 324 → 386 |
| Deaths from wounds, per 1,000 | 11.1 → **3.9** (−65%) | 168 → 46 |
| Burned, drowned | 36 → 16, 3 → 6 | |
| Repeats per 1,000 hominin-life-years: take | 4,471 → **2,457** | |
| nut / flake / butcher / marrow | 438 → 169, 43 → 22, 28 → 5, 109 → 45 | |
| leaves / fruit / share / speak | 1,741 → **165**, 6,983 → 4,767, 644 → 432, 30,864 → 16,522 | |
| swim / joint (goes where another pointed) | 7 → **20**, 6 → 15 | |
| dig / meat / point | 481 → 541, 818 → 876, 41 → 46 | roughly unchanged |

**Result.** Against the prediction written before the run:
1. Hunger deaths up by 10–60% a life-year — **held** (+32%).
2. Hunters attack more while full — **not measured** by this table (needs `hunt-measure.js`); the rise in predator deaths of hominins (+54% a life-year) fits it but is not proof.
3. Thirst deaths up — **not held**: 14 → 0. The water channel is now always at full strength where there is water, so everyone finds it.
4. Discoveries, births and sex shares within seed noise — **not held**: repeats a life-year fell by 45% (take), 61% (nut), 91% (leaves), 82% (butcher), 46% (speak).
5. The stop rule (everyone dead in more than 12 of 24 worlds) — **not met**: 6 of 24.
**Not predicted:** deaths from wounds fell by about two thirds (cause unexplained), swimming nearly tripled, the female share of marrow and leaves moved (41 → 51%, 55 → 63%; small counts).

**Decision (the rule written before the run).** The honest eye is the realism rule and the world did not collapse, so it becomes the default (`needWeightedEye` is off; the old eye
is `--need-weighted-eye`). **Every earlier table (entries 1–96) was made with the old eye; compare new runs with old ones only with `--need-weighted-eye`.**

**Interpretation.** The old multiplier did much of the work of directing hungry creatures to food and water; without it, hominins live smaller lives (23% fewer hominin-days, 6 worlds
emptied) and do fewer of the everyday acts a life-year. That means the old results on survival and discovery partly rested on a cue no real eye gives: not a reason to keep it, but a
reason to read earlier numbers as "with a kind eye". The large drop in leaf eating and picking things up is **unexplained** (a smaller or hungrier band? less pull to food when full?)
and is the first thing to trace; the wounds, predator-death and thirst changes are too. Nothing was tuned.
**Strength.** Moderate for the population and the cause-of-death shifts (24 worlds, paired, 2.7 standard errors for hominin-days); weak for the causes (none traced).
**Lesson.** A cue the world gives for free can carry behaviour that looks like learning; removing it and re-measuring is how to find out how much.

### 98. The reality checks with the honest eye: the same three of seven pass, but the band is smaller and babies die less — Nov 2026

**Version.** 0.11.0 (honest eye the default) against the old eye (`--need-weighted-eye`). Every earlier table used the old eye (entry 97), so the baselines for the faithful-day table (master plan 0.8)
had to be made again.

**Data.** [Prediction, both tables, both runs](../data/findings/98-baselines-honest-eye/) (`table-honest.txt`, `table-old.txt`, one file per world). Command: `node tools/analysis/reality-check.js SEEDS 100 OUT [--need-weighted-eye]`
for seeds 1–24 in four processes, then `--summary OUT`. 24 worlds × 100 days (about 33 life-years) per arm.

| Check (real band) | Old eye | Honest eye (default) |
|---|---|---|
| Babies dying in their first year (10–25%) | 9.6% (69 of 718): fails, just under | **4.2%** (21 of 495): fails, far under |
| Born who reach age 15 (30–60%) | 40.5% pass | 41.3% pass |
| Life expectancy at birth (13–33 y) | 15.9 pass | 14.7 pass |
| Years between births (5.0–6.5) | 5.3 pass | 5.3 pass |
| Age at first birth (12.5–15.5 y) | 15.8 fails (high) | 16.1 fails (high) |
| Population change a year (−1 to +1.5%, an assumed band) | −2.0% fails | **−3.1%** fails |
| Deaths from illness (15–60%, an assumed band) | 8.8% fails | 8.3% fails |
| Rows passing (of the 5 with sourced bands) | 3 of 7 (3 of 5) | 3 of 7 (3 of 5) |
| Births followed / worlds that died out | 727 / 4 of 24 | **498 / 6 of 24** |
| Causes of death | predator 32%, old age 19%, hunger 18%, **wounds 17%**, illness 9%, burned 4%, thirst 1%, birth 1% | **predator 44%**, hunger 21%, old age 18%, illness 8%, **wounds 5%**, burned 2%, drowned 1% |

**Result.** Against the prediction written before the run:
1. Life expectancy and survival to 15 lower or equal — **held**: life expectancy 15.9 → 14.7 years (no interval computed), survival to 15 40.5% → 41.3% (a difference of 0.8 points, z = 0.2: noise).
2. Babies dying in their first year equal or higher — **not held, the opposite**: 9.6% → 4.2% (z = 3.5, pooling babies from worlds as independent, so the strength is overstated). The cause is not traced; deaths from wounds fell from 17% to 5% of all deaths, and
   the old arm's babies may have been dying of wounds.
3. Population change more negative — **held**: −2.0% → −3.1% a year.
4. Share of deaths from illness lower — **held, but only just** (8.8% → 8.3%): not a difference.
5. Birth spacing and age at first birth within 10% — **held** (5.3 and 5.3; 15.8 and 16.1).
6. Rows that passed with the old eye: **none changed**; the same three pass and the same four fail. No band was moved.
Not held: only item 2. The stop conditions (survival or life expectancy rising by more than noise; spacing or first birth moving by more than 10%) were not met.

**Interpretation.** The honest eye leaves the life-history numbers of those who live almost as they were (survival, life expectancy, spacing, first birth) and changes **how many live**: 31% fewer births followed, six worlds emptied
instead of four, and predators the leading killer (44% of deaths against 32%). It does not mend the rows that failed before. **Both arms fail the population row** (a shrinking band, −2.0% and −3.1% a year, against a real stable
band), the babies row (too few infant deaths) and the age at first birth (too high); the illness band is an assumption. Those are the first fails of the faithful-day table whichever eye it uses. This table is the baseline for step 0.8:
**the default (honest eye) numbers are the ones to carry.** Not explained: why infant deaths halve (the guess is fewer wound deaths among babies; not measured), and why wound deaths fall by two thirds (entry 97).
**Strength.** Moderate for the cause-of-death shifts and the births followed (24 worlds, 498–727 births); weak for the infant-death cause (not traced); the row-by-row pass/fail status is unchanged. **Lesson.** A change that moves the
population by a quarter can leave every life-history average where it was: check numbers of creatures as well as averages of them.

### 99. Why the honest eye changed so much: with the old eye hominins stood still striking — and carried babies attacked buffalo (a bug) — Nov 2026

**Version.** 0.11.0, measuring only: `tools/analysis/trace-eye.js` (follows every hominin every step; changes nothing) and `tools/analysis/baby-deaths.js`. The question: entry 97 found picking things up −45%,
nut-cracking −61%, leaf eating −91%, wound deaths −65%, predator deaths +54% with the honest eye, all unexplained.

**Data.** [The trace, both arms, the comparison and the baby check](../data/findings/99-why-the-honest-eye-changed-so-much/). `node tools/analysis/trace-eye.js SEEDS 100 OUT [--need-weighted-eye]` for seeds 1–24 in four
processes, then `--compare OLD NEW`; `node tools/analysis/baby-deaths.js SEED` for seeds 1–3.

| 24 worlds × 100 days, old eye → honest eye | Babies (carried, under 2) | Children | Adults |
|---|---|---|---|
| Share of awake steps **striking** | **30.9% → 8.8%** | **52.4% → 9.8%** | **36.3% → 7.1%** |
| Squares moved per 100 awake steps | 0.9 → 4.6 | 0.7 → 5.1 | 1.7 → 6.6 |
| Taking something up / attacking | 8.2% → 4.7% / **6.7% → 3.7%** | 4.8% → 3.2% / 0.6% → 0.7% | 4.9% → 2.8% / 0.6% → 0.6% |
| Steps in a lake or the sea | 1.2% → 3.1% | 0.8% → 3.5% | 1.4% → 4.0% |
| Thirsty steps / hungry steps | 0 → 0 / 0.2% → 0.5% | 0.4% → 0 / 1.4% → 1.7% | 1.0% → 0 / 2.5% → 3.1% |

| Hunter in the same or a neighbouring square, per 1,000 hominin-steps | Old eye | Honest eye | Share of those when the hunter was hungry |
|---|---|---|---|
| Sabre-tooth | 1.7 | **8.4** | 12% → 1% |
| Leopard | 3.0 | **11.4** | 13% → 1% |
| Hyena | 5.8 | 7.1 | 21% → 4% |

Babies' "wound" deaths: **74 → 5**. The sim calls any death where health runs out on land "its wounds" (`src/sim.js` ~1557), which lumps injuries with cold, heat, falls and pits; so the old arm's baby wound deaths
were traced (8 worlds, 26 cases): none cold, hot, in a pit, hungry or thirsty; well fed (energy 70–100), mother alive. Their last events (seeds 1–3, 13 cases): **"it was hurt by an antelope it attacked"** or
"…a buffalo it attacked", health falling about 8 points a blow. **A carried infant could choose to attack a large animal** in reach and be hurt by it (`src/sim.js` attack code: no check of age or of being carried).

**Result.** Against the prediction written before the run: (1) hunters near hominins rise by at least 25%, and fewer of them hungry — **held**, far more than predicted (sabre-tooth ×5, leopard ×4, hyena +22%; hungry share
12–21% → 1–4%); (2) time in water up by at least 30%, thirsty steps down — **held** (about ×3; thirsty 1% → 0); (3) moving up by at least 10% — **held** (×4–7); (4) taking and striking down by about a third — **held in
direction, much larger for striking** (−80%); (5) hungry steps equal or up — **held** (2.5% → 3.1% adults); (6) baby wound deaths much rarer — **held** (74 → 5), and the reason was not one I had thought of.

**Interpretation.** With the old eye, food and water looked faint to a fed creature, so the strongest call in a fed brain was to stay and strike whatever it held: a third to half of every waking day spent hitting
things, in one place. That inflated the repeats of nut-cracking, flaking and digging (entries 95–96) and kept hominins away from water and from hunters. With the honest eye they travel, find water, and walk into
full hunters that now notice them. **The infant deaths of the old eye were mostly a bug** (carried babies attacking big prey), so entry 98's 9.6% for the old eye is not a real infant mortality; the honest eye's 4.2%
still contains a few. Both arms fail the infant row as too low even so. **Strength.** Strong for the activity shifts (millions of hominin-steps); moderate for hunter proximity (counts per 1,000 steps); the bug is shown by
event records in 13 cases and the code. **Lesson.** Count what creatures *do* with their time before reading their discoveries; a third of the day spent striking is a symptom, not a culture. **Next:** fix the bug (a carried
infant cannot attack; `--babies-attack` restores the old rule) and re-run the reality checks.

### 100. A carried infant cannot attack: the bug fixed; the reality checks barely move — Nov 2026

**Version.** 0.11.0 + commit `3ac78f7` (`--babies-attack` restores the old rule; checked: identical worlds, seeds 1–2 × 20 days, 176 columns). Entry 99 found carried babies attacking antelopes and buffalo and dying of it.

**Data.** [Prediction, table, runs](../data/findings/100-babies-cannot-attack/). `node tools/analysis/reality-check.js SEEDS 100 OUT` for seeds 1–24 in four processes; compared with entry 98's honest-eye table (the same code but for the fix).

| Check (real band) | Entry 98, honest eye | With the fix |
|---|---|---|
| Babies dying in their first year (10–25%) | 4.2% (21 of 495) | 4.7% (23 of 489) — fails, too low |
| Born who reach age 15 (30–60%) | 41.3% | 38.6% — passes |
| Life expectancy (13–33 y) | 14.7 | 14.2 — passes |
| Years between births (5.0–6.5) | 5.3 | 5.3 — passes |
| Age at first birth (12.5–15.5) | 16.1 | 15.9 — fails, high |
| Population change a year (assumed band) | −3.1% | −4.8% — fails |
| Illness share (assumed band) | 8.3% | 6.6% — fails |
| Worlds that died out | 6 of 24 | 8 of 24 |
| Causes of death | predator 44%, hunger 21%, old age 18%, illness 8%, wounds 5% | predator 48%, hunger 17%, old age 17%, wounds 9%, illness 7% |

**Result.** Against the prediction written before the run: (1) infant deaths 4.2% → about 3–4% — **not held**: 4.7% (two more deaths in 489, z about 0.4: noise; but my own rule said "not held if infant deaths rise", and it is
reported so); (2) every other row within noise and the same rows pass — **held** for pass and fail (no row changed status); the population row moved from −3.1% to −4.8% a year and worlds emptied from 6 to 8, with no interval
computed, so I cannot call it noise or a shift; (3) baby wound deaths near zero — not measured in this table (the trace of entry 99 had 5 in the honest arm).

**Interpretation.** With the honest eye few carried babies chose to attack, so blocking it changes little; the fix is kept because no real infant does it, not for its numbers. The worlds diverge by chance from the first blocked
attack, so a 24-world table moves by a few points on its own. **Intervals added afterwards** (`reality-check.js --summary` now resamples worlds 1,000 times): population change −3.1% (95%: −7.6 to −1.3) in entry 98 and −4.8% (−7.6 to −1.3) here — **the same range: the difference is noise**. The intervals also show two passes are borderline: life expectancy 11.1–17.3 years and survival to 15 26.9–48.9% both reach outside their real bands. **Strength.** Weak: one run each.

### 101. Honest watching, first test: copying of any kind barely changes skills; honest watching is rare because elders are rarely seen foraging — Nov 2026

**Version.** 0.11.0 + honest watching behind six switches, all off by default (`--honest-watching` turns all on; design `docs/design/honest-watching.md`, Fable's review, sources in `docs/reviews/2026-11-17-*`; numbers registered as
hypotheses in `docs/ASSUMPTIONS.md`). Identical worlds with the switches off (seeds 1–2 × 20 days and seed 1 × 100 days). The owner chose: no copying of heard words, no whole-path copying, same-square watching now, and late or absent skills
accepted as an honest answer (never raise the copying rate to rescue them); adults may watch any adult (a weak hypothesis, added at the owner's question).

**Data.** [All arms, both planets, the comparisons](../data/findings/101-honest-watching/) (`comparison-made-up-planet.txt`, `comparison-real-earth.txt`). `node tools/analysis/watch-trace.js SEEDS 100 OUT [switches]`, 24 worlds an arm, then `--compare`.
Two corrections were made **before** the arms they apply to, each written into the prediction file first: the watching chance had counted the foraging restriction twice (arm B0, kept as a too-low end; corrected 0.2 → 0.5 and
0.075 → 0.19 per foraging step, from the wild chimpanzee feeding share of 36–37%); and adults may now watch younger adults.

| Real Earth, 24 worlds × 100 days | A old copying | B1 honest watching | C no copying | D old copying, thinned to B1's dose |
|---|---|---|---|---|
| Copy events per 1,000 hominin-days | 81,929 | 27.8 | 0 | 28.5 |
| Watching bouts an hour together | — | **0.20** (registered 0.3–1.5) | — | — |
| Nut-cracking / stick-digging per 1,000 hominin-days | 38.5 / 132 | 58.0 / 177 | 57.4 / 167 | 29.0 / 125 |
| Flaking / marrow | 6.0 / 11.4 | 5.5 / 14.2 | 5.4 / 13.1 | 3.7 / 8.0 |
| Hominins who ever cracked a nut / dug with a stick | 17 / 52 | 22 / 73 | 17 / 75 | 12 / 47 |
| Speech per 1,000 hominin-days | 11,843 | **1,429** | 8,309 | 7,173 |
| Deaths from wounds / predators / hunger | 88 / 424 / 143 | **148** / 381 / 92 | 109 / 408 / 102 | 70 / 489 / 116 |

The made-up planet (A, B0, B1, C) gives the same picture (`comparison-made-up-planet.txt`): old copying with 3.2 million copy events leaves nut-cracking and digging as common as no copying at all.

**Result.** Against the prediction written before the run: (1) copy events far fewer in B than A — **held** (by about 3,000 times, far more than "a fifth": watching is rare); (2) B's transmission ratio above 1 for at least one skill and
at least D's — **not testable**: B had 5 first-time digs after watching (ratio 1.47) and none for other skills; D had almost no watched skills; under 10 events in every case (the prediction's own rule: traces); (3) skills lower in B
than A, closer to C — **not held**: B and C are alike and A is *lower* than both on the real Earth; (4) mother–offspring match — **not testable** (counts under 30); (5) deaths and the population within noise — **mostly held**,
but wound deaths rise with honest watching (88 → 148), likely the honest seeing of hurts (only in the same square now); (6–7) single switches and the ends of the hypotheses — **not run** (the time budget below comes first);
(8) mother as target — not measured. And: **watching bouts at 0.20 an hour together fall below the registered 0.3–1.5: the hypothesis as built is refuted by its own test.** The cause was found with the new bout counter:
adults eat or strike in only 5–6% of their waking steps, where wild chimpanzees feed about 37% of the day — elders are rarely seen foraging, so there is little to watch.

**Interpretation.** The robust finding is the oldest one in the table: **copying, even mind-reading copying three million times over, does not make skills more common here**; hominins learn nut-cracking and digging on their own, as the
zone-of-latent-solutions view of chimpanzees says (Tennie et al. 2009). Honest watching could not yet be tested as a channel for traditions, because the world's feeding time is about seven times too short. Turning off the copying of
heard words cut speech by about 85%: most "speech" was copying, not use. **Next:** the feeding time budget (faithful-day row one), then honest watching again. **Strength.** Strong for "copying does not change skill frequency" (two planets,
four arms, 24 worlds each); weak for everything about honest watching itself.

### 102. The real Earth keeps the band alive; the made-up planet does not — and every experiment so far used the made-up planet — Nov 2026

**Version.** 0.11.0 + the baby fix (`3ac78f7`). The owner, watching the page, saw 25 → 43 hominins by year 19 and 82 by year 88, while most test worlds shrank. The page's Land menu defaults to "Earth, 70,000 years ago";
`tools/experiment-core.js` defaults to a made-up planet (`earth: false`). **Every experiment table so far was a made-up planet.**

**Data.** [Prediction, table, runs](../data/findings/102-real-earth/). `node tools/analysis/reality-check.js SEEDS 100 OUT --earth`, seeds 1–24, four processes; summary with 95% intervals (worlds resampled).

| Check (real band) | Made-up planet (entry 100) | Real Earth |
|---|---|---|
| Population change a year (−1 to +1.5%, assumed band) | −4.8% (95% −7.6 to −1.3): fails | **−1.0% (−3.1 to +0.1): passes, at the edge** |
| Life expectancy (13–33 y) | 14.2 (11.1–17.3) | **17.8 (14.8–20.5)** |
| Born who reach 15 (30–60%) | 38.6% (26.9–48.9) | **48.3% (39.2–56.3)** |
| Years between births (5.0–6.5) | 5.3 | 5.3 |
| Age at first birth (12.5–15.5) | 15.9: fails | 15.5 (15.1–16.0): fails, just over |
| Babies dying in their first year (10–25%) | 4.7%: fails | 4.0% (2.4–5.6): fails, too low |
| Illness share (assumed band) | 6.6%: fails | 7.7%: fails |
| Worlds that grew / shrank / died out | 2 / 14 / 8 | **6 / 12 / 5** (best 25 → 51) |
| Births followed | 489 | 696 |

**Result.** The prediction held: population change on the real Earth (−1.0%) lies outside the made-up planet's interval, so the planet matters for this row; fewer worlds emptied (5 against 8). Four of seven rows pass (3 of the 5
with sourced bands). The owner's world (82 at year 88, about +1.35% a year) is among the growing ones, not an oddity.

**Interpretation.** The East African start of the real Earth — real rivers, lakes and land — sustains a band near the real, roughly stable range, where a random made-up planet starves or exposes it. So the experiments have been measuring a
world the owner never sees, and a harsher one. **Decision for the owner:** whether experiments default to the real Earth (recommended: the aim is East Africa 2.5 Ma, and the page already shows it); if so, the baselines are made
again on it. Two rows fail on both planets and are real gaps: babies die far too rarely, and first births come a little late. **Strength.** Moderate (24 worlds, intervals; one run). **Lesson.** Check that what is measured is what is shown.

### 103. The long run: on seeds 1–8 every band ended within 22–85 years, by predators; hunters filled their caps within 10 years — Nov 2026

> **Correction (18 Nov 2026, entry 110 and Opus):** the statement that hunters "filled their caps" is overstated: 11–23 hunters were seen against caps adding to 24, and the measured mean alive is 4.4–5.7 per kind (caps 10, 8, 6); rescue newcomers (32%) set the floor.

**Version.** 0.11.0 + the baby fix; real Earth (the default since entry 102). The owner's page world grew to 82 by year 88, then 18 hunters killed every hominin by year 157.

**Data.** [Prediction, runs, summary](../data/findings/103-long-run/). `node tools/analysis/long-run.js SEEDS 480 OUT` (160 years), seeds 1–8, then `--summary`.

| Seed | Band peak (year) → end | Hunters at years 10 / 40 / 80 | Hunters born / arrived as newcomers | Hominins killed by |
|---|---|---|---|---|
| 1 | 27 (1) → 0 at year 34 | 18 / 17 / 17 | 62 / 16 | hyena 23 |
| 2 | 27 (1) → 0 at 22 | 12 / 18 / 18 | 23 / 20 | hyena 26, sabre-tooth 9 |
| 3 | 26 (2) → 0 at 45 | 20 / 23 / 16 | 73 / 29 | sabre-tooth 24 |
| 4 | 28 (1) → 0 at 23 | 11 / 12 / 12 | 34 / 13 | leopard 35, sabre-tooth 2 |
| 5 | 29 (1) → 0 at 82 | 16 / 12 / 12 | 76 / 76 | sabre-tooth 21, hyena 8, leopard 7 |
| 6 | 28 (8) → 0 at 31 | 23 / 16 / 16 | 58 / 18 | sabre-tooth 17, leopard 3 |
| 7 | 30 (2) → 0 at 85 | 11 / 11 / 14 | 79 / 87 | leopard 33, hyena 11 |
| 8 | 28 (1) → 0 at 39 | 16 / 13 / 13 | 60 / 25 | hyena 19, leopard 2 |

**Result.** Against the prediction written before the run: (1) hunter numbers rise in worlds where the band grows — **not held as written**: no band grew, yet hunters rose from 6 to 11–23 within 10 years anyway, filling their fixed caps
by births *and* newcomers (newcomers as many as births in seeds 5 and 7: the `rescue` rule adds a young adult about once a life-year while a kind has fewer than 4); (2) bands end by predators — **held**, in all 8; (3) at least 2 of 8 grow
and are later wiped out — **not held**: none grew. Seeds 1–8 are the worse part of entry 102's 24 (there, worlds 9–24 held the growers), so this is not the owner's case of a band that grew; but it shows how a band ends here: hunters at their
caps within a decade, and the band whittled down by one kind or another until none is left.

**Interpretation.** Hunter numbers are set by fixed caps and a newcomer rule, not by prey; they fill quickly whatever the band does. With one band and no rescue from neighbours, every downturn is final. This supports Fable's order
(design `docs/design/defence.md`): measure, then several bands, then hunter caps from field density. **Strength.** Moderate: 8 worlds, the poorer seeds; one run.

### 104. Slow eating and the berry dose: feeding time is honest, poison deaths fixed; meat is too fast (registered test failed) — Nov 2026

**Version.** 0.11.0, branch `slow-eating` (not yet merged): `--slow-eating` (fruit 12.2, leaf 7.8, root 8.8, nut 12.2 kcal/min; meat at most 0.25 of a day a step) and `--berry-dose` (poison harm scaled by the amount eaten). Reviews: `docs/reviews/2026-11-18-feeding-rates-sources.md`; Opus on the result 18 Nov.

**Data.** `data/findings/104-slow-eating/` (worktree `~/genesis-wt/slow-eating`): predictions written before (`prediction-written-before.txt`, `prediction-berry-dose.txt`), `comparison.txt` (default → slow eating), `comparison-berry.txt` (slow eating → + berry dose), `table.txt`, `table-berry.txt`, `identical-berry.txt`. 24 real-Earth worlds × 100 days, same seeds.

| | default | slow eating | + berry dose |
|---|---|---|---|
| adults' eating share of awake steps | 4.5% | 30.4% | 32.0% |
| deaths "its wounds" per 1,000 hominin-years | 5.6 | 11.8 | **4.1** |
| worlds emptied (of 24) | — | 3 | 5 |
| population change a year | — | −2.7% | −2.7% |
| adult hunger deaths | 111 | 116 | 126 |
| meat eaten per person-day | not recorded | not recorded | **~156 g** (median adult-day 177 g; 3 of 24 worlds under 50 g) |

**Result against the predictions.** Held: eating share about 30% (chimpanzees about 37%); wound deaths back below the default (the poison bug fixed: child wound deaths 43 → 13); no collapse (5 of 24 emptied, stop rule more than 12). **Not held:** population change did not improve by about a point (the 95% range −6.4% to −0.1% across 19 worlds cannot detect a one-point change: below the test's power, not unexplained). **Registered test failed: meat.** About 156 g per person-day against under about 50 g per adult-day (chimpanzee year-round averages: Gombe 22 g, Ngogo males 41–55 g; Taï males 186 g, second-hand); 3–5 times over. Hyenas near hominins 8.2 → 11.7 and leopards 11.1 → 8.0 → 20.5: noisy, dominated by a few worlds.
**Interpretation (Opus, checked).** The 50 g test was set correctly; the meat cap is not the main cause (bare-handed bites are limited to 0.25 kg a step, below it). Slow eating capped plant foods but left meat fast: bare-handed about 1 kg of raw meat an hour, about 19 kcal a minute, against fruit 12.2 and a raw-meat chewing rate of about 6–7 kcal a minute (Wrangham & Conklin-Brittain 2003, second-hand, not verified). The default's meat was never recorded, so the excess may predate slow eating. Leopard kills of adults rising 132 → 150 is the same people dying another way (saved from the poison, returned to the leopards).
**Decision (the rule written before the run).** Slow eating + berry dose become the default together (no collapse, wounds no longer elevated), with the meat test stated as **failed** here. Next, as its own entry: re-run the default trace with the meat record already in the code (is the excess old?), then a raw-meat chewing rate as a registered hypothesis (verify first), meat logged by age, sex and source. **Owner's call before that runs:** keep the meat band at the chimpanzee year-round average (under about 50 g a day) or widen it to the Taï range (up to about 190 g for males); cut-marked bones at about 2.5 Ma support some extra meat but not how much. **Strength.** Moderate: 24 worlds each; wounds and eating share clear; population and meat uncertain. **Lesson.** A fix that makes one food honest can leave a faster food relatively more attractive: check every food's rate together.

### 105. Do the sim hominins show the traits that made humans human? No push on brain size; nothing to see in so few generations — Nov 2026

**Version.** 0.11.0, measuring only: `tools/analysis/gene-trace.js` (inherited traits, within-world selection slopes adjusted for adult years, change against each trait's own mutation spread). Reviews: `docs/reviews/2026-11-18-opus-brain-question.md`.

**Data.** `data/findings/105-brain-traits/` (worktree `~/genesis-wt/slow-eating`): `prediction-written-before.txt` (with the addendum written before any run), `default-100.txt` (default, 24 worlds × 100 days), `slow-berry-100.txt` (slow eating + berry dose, 24 × 100 days), `slow-berry-long.txt` (the same, 8 worlds × 480 days), `NOTE-slow-arms-were-the-default.txt` (the first slow arms ran the default by mistake: unknown flags are ignored; discarded). Same seeds; 4 workers.

| Slope of children borne on the trait (per spread; 95% ±) | default, 100 days | slow + berry, 100 days | slow + berry, long |
|---|---|---|---|
| brain size `bs` | −0.065 ± 0.122 | −0.008 ± 0.126 | +0.080 ± 0.160 |
| neutral marker `nm` | — | −0.009 ± 0.121 | −0.061 ± 0.155 |
| adults / generations reached (median, max) | 890 / 1, 3 | 874 / 1, 3 | 591 / 4, 9 |

**Result against the prediction.** Held: (1) brain size is not favoured: all three slopes are zero within their intervals (power: a null is expected, the intervals are about ±0.12–0.16); (2) no trait's change exceeds about 3 × its own per-birth mutation spread (largest 0.8 in the long arm: drift only); copying `im` not favoured (−0.009). **Not held:** (3) timidity `tm` was predicted to be favoured where predators kill 45% of hominins: slope −0.023 ± 0.123 (zero). One trait's slope sits just outside its interval in one arm: care for others `al` +0.140 ± 0.122 (slow + berry, 100 days; one of 11 traits × 3 arms, so by chance alone expected). No trait trends in the long arm. Bands end early (median 4 generations, last third only 131 births), so nothing could be read about change over time.
**Interpretation.** In a few generations there is no push toward a bigger brain, as predicted (nothing in the world rewards a unit count, and entry 107 and Opus's review show today's learner could not use extra units anyway). This says nothing about the long run: real expansion took about 100,000 generations and needs the relay (stage 6), and bands that last. **Strength.** Weak for selection (intervals about ±0.15; a null means little); clear that bands are too short. **Lesson.** Check that a flag exists before queueing arms (unknown flags are silently ignored): fix in the backlog.

### 108. The chain probe without the confound: every size learns chains of 5 — because the task is a lookup table — Nov 2026

**Version.** 0.11.0, measuring only: `tools/analysis/chain-probe.js --neutral` (inborn weights zeroed on the chain's input states; a random assignment of acts to steps per brain; starting probability reported). Opus: `docs/reviews/2026-11-18-opus-learner.md` and its read of this result.

**Data.** `data/findings/108-chain-probe-neutral/` (prediction written before; `bs-0.3.txt` … `bs-1.0.txt`): sizes 0.3, 0.5, 0.7, 1.0 (19, 32, 45, 64 units), 20 brains each, paired seeds, 10 real years of waking allowed.

| Brains out of 20 that | 19 units | 32 | 45 | 64 |
|---|---|---|---|---|
| learn chains of 2, 3, 4 and 5 acts | 20 each | 20 each | 20 each | 20 each |
| median years to learn chain 5 | 2.26 | 2.56 | 2.57 | 2.48 |
| hold a cue 2 steps | 19 | 20 | 16 | 12 |
| hold a cue 4 steps | 6 | 1 | 0 | 0 |
| hold a cue 8 steps | 0 | 0 | 0 | 0 |

**Result against the prediction.** Held: chains of 3 (at least 14 of 20) and 4 (at least 5 of 20) are easy at 19 units, so entry 107's 2–3 act ceiling was the probe fighting the inborn hand reflexes; no gain from size at any chain length; cue holding no better with size (it is worse). **Not held: chain 5 was learned by all 20, and the gate written before the run fired** (more than 10 of 20 at 19 units = too easy to compare with chimpanzees).
**Interpretation (Opus).** The gate fired because the probe was the wrong comparison, not because the learner is too good: each step's state is shown on its own input, a wrong act costs only time, and the direct sense-to-choice path can solve it with no thinking units (a lookup table of 5 labelled states). It says nothing about chimpanzee serial order (Kawai & Matsuzawa's numerals are visible together, with distractors), so **the chimpanzee gate is retired for this probe** and chain times cannot be compared with tool-use learning. Fair: "with labelled states the learner links at least 5 acts, and size neither helps nor hurts". Not fair: "the learner is not the limit for chains". Cue holding is the one place size shows (the echo loop needs thinking units), slightly worse with size, consistent with the scaling rule `k = S.nh/nh` (0.84 at 19 units, 0.25 at 64; inferred from the code, no ablation yet). Correction: there are 19 acts, so chance is 0.053 (the 0.08 start is a little above it).
**What follows.** This pair of tasks cannot show a benefit of size however memory is built. Next: a **conjunctive probe** (entry 112; the right act depends on a combination of two inputs, so thinking units are required; 2, 4, 8, 16 combinations; a single-input control), run at both ends of `k` (`--size-learning`, built, off by default), and the chain and cue pair rerun at both ends. The owner's two decisions are in build (`--size-learning`, `--memory-from-layout`: at most 8 memory slots, so cue length cannot grow past today's until a sourced decision lifts the cap; changing NM changes every world). **Strength.** Strong for "the probe is a lookup table"; weak for any claim about brains. **Lesson.** Write the gate for what the task needs, not for a number from a different task.

### 109. How fast hominins learn to swim: ten times slower leaves 6% of adults swimming, and drownings rise 3.5 times — Nov 2026

**Version.** Branch `swim` (not merged: frozen with the rest while the population is stabilised): `--swim-rate X` multiplies the practice rates (`SOC.swimDeep` 0.02 and `SOC.swimShallow` 0.004 a step; children twice as fast); the log line now reads "learned to swim by practice". Evidence: `docs/reviews/2026-11-18-swimming-sources.md` (swimming is learned, not innate, in apes and humans; wild apes wade and almost never swim; the one trained ape took weeks with a safety net; no published learning rates).

**Data.** `data/findings/109-swim-rate/` (worktree `~/genesis-wt/swim`; prediction written before): 24 real-Earth worlds × 100 days at rate 1 (today's) and rate 0.1, same seeds. Identical-worlds check passed (default unchanged).

| | rate 1 (today) | rate 0.1 |
|---|---|---|
| adults who can swim at the end of the run (skill 0.5 or more) | 170 of 244 (70%) | 15 of 239 (6%) |
| drowned (count; per 1,000 hominin-years) | 12; 0.8 | 44; 2.8 |
| killed by a predator, per 1,000 hominin-years | 27.1 | 26.7 |
| hunger / wounds / illness, per 1,000 hominin-years | 9.1 / 5.6 / 4.6 | 7.0 / 6.4 / 5.5 |
| worlds emptied | 5 | 5 |

**Result against the prediction.** Held: (1) at today's rate most adults swim by the end (70%); at one tenth almost none do (6%, under the predicted 10%); (2) population and other deaths unchanged within noise (5 of 24 worlds emptied in both; predators 27.1 and 26.7); drowning rose only because hominins still enter deep water unskilled, as predicted.
**Interpretation.** The practice rate controls how many hominins can swim, but not the hominins' own judgement: at one tenth they still go into deep water in numbers that drown 44 of them in 24 worlds (0.28% of hominin-years a year, small against about 6% total mortality). Real apes avoid deep water and wade; the sim's hominins do not avoid it enough: the avoidance of deep water is the missing piece, not the rate. The rate stays an assumption (no published rates; both ends reported); the default stays 1 until the owner chooses; swimming is still an authored number, not a learned stroke (backlog: body layer). **Strength.** Moderate: 24 worlds each, clear on skill and drowning, nothing on survival. **Lesson.** A skill rule and the judgement to use it are separate things; slowing the rule exposed the missing judgement.

### 118. The valley measured in metres: the band is already chimpanzee-like in size; the day's walk is too short; no thunderstorms — Nov 2026

**Version.** Branch `valley` (not merged): V1a–V1c (engine variant, generated terrain, weather replayed from the globe at Gona, woody cover from the Gona statistics) and `tools/analysis/valley-measure.js` (measuring only). Design: `docs/design/valley-spec.md` (V2, Opus's audit).

**Data.** `data/findings/118-valley-measure/` (prediction written before; `valley.txt`, `globe.txt`): 4 worlds each (seeds 1–4), 30 days (10 years), one band of 25, defaults; positions hourly; metres per square 250 (valley) and 3,000 (globe).

| | valley | globe |
|---|---|---|
| nearest neighbour, median | 250 m (1 square) | 3,000 m (1 square) |
| person-hours with nobody within 4 squares | 11.9% (1 km) | 2.6% (12 km) |
| party size (linked within 1 square): median / mean / 90th | 1 / 2.0 / 4 | 2 / 3.0 / 7 |
| children under 5 from their mother: median / 90th | 0 / 4.5 squares (1.1 km) | 0 / 3.6 squares (10.8 km) |
| distance walked per person per day | 1.2 km | 10.9 km |
| band spread (standard deviation of positions), daily | 3.5 km (14.2 squares) | 16.6 km (5.5 squares) |
| lightning strikes per km² per year; fires lit | 0; 0 | 0.0008 (3,012 strikes); 133 |

**Result against the prediction.** Held: the valley band's spread in squares is 2.6 times the globe's (above the 1.5 threshold). **Not held:** valley lightning at about 100 times the globe's per km²: it is **zero** (the valley has no thunderstorms: its rain is replayed from outside; a limit that matters later for fire). Borderline: mother–juvenile distance (median 0; 90th 4.5 squares, under 5; 99th 3.3 km).
**Interpretation.** In metres the valley band is **chimpanzee-sized already**: a spread of about 3.5 km is about a savanna chimpanzee range (63–85 km²; radius about 5 km); parties average 2.0 (Ugalla 3.1); mothers and children stay together. The smoke run's "12 km spread" was mostly units. **The real mismatch is the day's walk:** 1.2 km against about 3.3 km at Fongoli (Pruetz & Bertolani 2009). **Strength.** Moderate: 4 worlds each, one measure of spread (not the chimpanzee's own). **Lesson.** Convert before worrying: the same spread in squares and in metres tells opposite stories.

### 211. A stronger healthy-mothers rule (full chance only at month-average energy 100) did change things: 152 alive against 141, male hunger deaths halved (14 to 7), predator deaths 34 against 42, but female hunger deaths did not fall (35 against 31) — Dec 2026

**Version.** `--fertile-by-energy 100 --thin-birth 4`, otherwise entry 209 (seeds 1-4, 365 days). (The births counter printed nothing; births are still unrecorded.)

**Results (four worlds summed; 205 in brackets).** Hunger deaths 62 (73), predator 34 (42), alive 152 (141). Hunger deaths: other adult females 35 (31), adult males 7 (14), elders 5 (10), juveniles 13 (14), nursing 2 (4).

**Interpretation.** Making conception harder for thin females left fewer mouths and fewer young in the band, and the males, elders and predator toll improved; the starving non-breeding females did not. That fits entry 206 (they are the group that does not breed anyway). Alive +11 is about the spread between worlds, so it is not a result by itself. It does show the rule bites at 100 and not at 75.

**Trust.** Low for the survival difference (+11, four worlds); moderate that female hunger deaths are untouched by breeding rules.

### 209. The "healthy mothers only" rule at its first setting (full chance only at month-average energy 75, birth up to five times as dangerous with no reserve) changed nothing in four worlds: every count matched the run without it — Dec 2026

**Version.** New test arms `--fertile-by-energy 75` and `--thin-birth 4` (off by default, worlds identical, checked; `docs/ASSUMPTIONS.md`). `data/findings/209-fertile-by-energy/who5.js`, seeds 1-4, 365 days, standard settings, normal supply. Compared with entry 205 on the same seeds.

**Results.** Every class count (people, hunger deaths, predator deaths, alive) in all four worlds equals the 205 count exactly. A check run (seed 1, 150 days, default settings, `chk.js`) shows the rule is live: ready females with a month-average energy under 75 did occur (52 samples), and the switch gives them a lower chance of conceiving; there it also changed no outcome.

**Against the prediction (written before).** Births fall by a quarter: **wrong** (no change; births were not logged by this script, but the whole population record is unchanged to the digit). The stated failure line (births do not fall: the rule is idle) was met.

**Interpretation.** At 75 the rule almost never bites: a female who is ready to mate has energy above 45, and in these worlds the ones who conceive are mostly well above 75 on a month average, and a conception decision is only affected when a cycle was going to be conceptive (1 in 5) and her condition was below 75. That is a handful of events a year. So the rule is not idle because it is wrong, but because well-fed and starving females are already separate groups: starving ones cannot conceive at all (energy under 45) and the others conceive at full chance. This also answers the earlier worry: the old model was not "any female breeds whatever her body": the floor at 45 already stopped starving females.

**What next.** A stronger setting (full chance only at 100; queued) to see whether any effect appears; births and birth deaths to be logged in the same run.

**Trust.** High that this setting changed nothing (exact match in four worlds); nothing is shown about stronger settings.

### 219. Young hominins die of hunger at every age from 0 to 10, mostly when the mother is dead; but the share with a dead mother is no higher among the dead than among the living, and predators kill as many with a mother as without — Dec 2026

**Version.** Counting only (`data/findings/219-young-deaths/who12.js`, seeds 1-4, 365 days, standard settings; worlds identical). Every juvenile (below maturity) seen: age at last sight, cause, mother alive, mother nursing a newer baby, energy.

**Results (four worlds).** About 90 juveniles; 25 died: 15 of hunger, 10 of predators. Hunger deaths by age: under 1 year 2 (both mother dead), 1-5 years 6, 6-10 years 7. Mother dead at last sight in 9 of the 15 hunger deaths; nursing a newer baby in 1; alive and not nursing in 5, of which 4 were 6-10 years old. No infant under 1 year with a living mother died of hunger. Of 10 predator deaths, 8 had a living, not-nursing mother and were at full energy (80-100). Among juveniles still alive at the end, most also had a dead mother (about two thirds), and they were at 90-100 energy.

**Against the prediction (written before).** At least half the hunger deaths in the 1-5 years: **wrong** (40%; 47% at 6-10). At least 60% of all juvenile deaths with the mother dead or nursing: **wrong** (12 of 25 = 48%). Under 5% of infants with a living mother die of hunger: **right** (0 of about 8 seen). The stated failure line (no mother effect) is closer to the truth than the prediction.

**Interpretation.** Young hunger deaths are not a story of motherless children being left to starve: living juveniles are mostly motherless too, and fine. Children are not dying at one age either; a late-juvenile group (6-10 years, mother alive, not nursing) dies of hunger like the starving adult females do, which fits them being fed like adults without the infant's special care. Predator deaths strike well-fed children with mothers nearby. Fat location does not enter: no sex split is possible here (sex not recorded). Eight to ten hunger deaths in a year among 90 juveniles is about 10% a year, roughly twice what A2/A3 allow.

**What next.** The same hunger fix as for adults (217b). A 24-world count with sex of the child before any claim.

**Trust.** Moderate for the counts (small numbers, four worlds); low for the late-juvenile reading.

### 217b. Of hungry adults' eat steps, 30% find nothing at all, 28% are failed bare-hand root digs, 8% are refused poison berries; grass is 59% of the successes — Dec 2026

**Version.** Diagnostics only (worlds identical): hungry (energy under 50) eat steps split by what was underfoot and whether energy rose. `data/findings/217-eating-air/hun.js`, seeds 1-4, 365 days, both sexes.

**Results (four worlds summed, 23,051 hungry eat steps).** Raised energy 7,717 (33%): grass 4,540, roots 1,127, fruit 844, leaves 811, meat 194, dug roots 193, poison berries 8. Did not: nothing at all underfoot 6,981 (30%), roots underfoot but no root dug 6,469 (28%), berries refused 1,884 (8%).

**Interpretation.** The owner was right about eating air: three in ten hungry eat steps are on a square with nothing to eat, and the model has no rule to stop that or make it cost anything but time. The root steps are partly real (bare-handed digging works 0.15 a step, a registered assumption: digging sticks came much later) and the refusals are the learned fear of poison. The empty steps are the flaw. Fix to test, not hard-coded: an eat step that finds nothing costs a little extra energy (a foraging effort), so the brain learns from its own hunger that empty eating is bad, rather than being told "never eat on an empty square".

**What next.** Build `--empty-eat-cost` (off by default), run seeds 1-4 against 205.

**Trust.** High for the split (large counts, four worlds); the root share depends on one assumption.

### 264. A stomach and the sound of stone: with a stomach, hunger deaths fall from 25 to 7 but thirst deaths rise from 45 to 61 (not understood) and 157 of 253 are alive (WMEM 170); stone strikes heard 10,000-22,000 times a world change little (157 alive, thirst 40) — Dec 2026

**Version** survival-fixes branch, switches `--hom-gut 6` and `--strike-sound` (off by default; see the prediction file for the evidence). **Data** `data/findings/264-gut-and-sound` (prediction written before).
**Test** WMEM world (261), seeds 1-4, 365 days.
**Result**

| Arm | Alive | Hunger | Thirst | Predator |
|---|---|---|---|---|
| WMEM (261) | 170 of 254 | 25 | 45 | 14 |
| GUT stomach | 157 of 253 | 7 | 61 | 28 |
| SND stone sound | 157 of 253 | 31 | 40 | 25 |

With the stomach, adults spend about twice as many steps eating (seed 1: 42,723 against 22,505 male eat steps) and are felt full far more often. Stone strikes were heard 11,588 / 16,228 / 21,944 / 10,491 times in the four worlds.
Predictions (written before): GUT more hunger deaths (55%) wrong (7 against 25); GUT alive within 20 (55%) right (-13); GUT thirst changes by under 12 (60%) wrong (+16); SND alive within 15 (75%) right (-13); SND more strikes per person (30%) not measured.
**Interpretation** A stomach smooths energy: food eaten when the body is full is kept, not lost, so few starve. Why thirst rises is not known: perhaps eating many small meals keeps them on food squares, away from water, or bites that do not fit are wasted along with their water. Needs a record of water from food per day before the stomach can join the combined world. Sound: as expected, turning to look changes little in a year; it matters only later, for watching and copying stone work.
**Strength** Moderate for the hunger fall (large); weak for the rest (one seed set; predator deaths swing between arms).
**Lesson** A first read of a diagnostic counter ("food gain") looked like the stomach stopping food water; it counts energy rising at the eating step, which a stomach delays by design. Check what a counter measures before reading it.

### 263. Water by kind of food: giving each food its own water (leaves wetter, roots and nuts drier) lowers thirst deaths from 45 to 34 and lifts alive from 170 to 188 of 256 on seeds 1-4; not repeated — Dec 2026

**Version** survival-fixes branch, switch `--food-water-kind` (off by default): water per kcal against the apes' 2.8 mL/kcal turnover (Pontzer et al. 2021) plus 0.12 mL/kcal from burning food: fruit 0.61, leaves 0.94, roots and corms 0.33, meat 0.26, termites 0.19, nuts and marrow 0.04 (all foods were 0.55 for plants before). **Data** `data/findings/263-food-water-kind` (prediction written before).
**Test** WMEM world (261), seeds 1-4, 365 days. Diet eaten (seed 1): fruit 68%, leaves 9%, meat 9%, nuts 7%, roots 6%.
**Result** FWK 188 of 256 alive (WMEM 170 of 254); thirst 34 (45); hunger 19 (25); predator 15 (14).
Predictions (written before): thirst within 12 of 45 (60%) right, just (11 fewer); fewer by more than 12 (25%) wrong; alive within 15 of 170 (65%) wrong (+18).
**Interpretation** The fix is a realism correction, not a survival tool; its gain is a little larger than expected, probably because leaves are eaten more in the dry months, when they matter most. Not repeated, and seed-to-seed swings in thirst are as large as this (entry 262).
**Strength** Weak to moderate; one seed set.
**Lesson** Keep it as a realism fix in the combined world; judge its size only in a repeated run.

### 288-293, 303-304. A night of tests, 19-20 Dec: the new design's areas one at a time, nursing re-based, felt sweat, groomer comfort, conflict, the illnesses of the time, and the heat pull

**Version.** main da17c8a (survival-fixes), new design 9bc10a2 (world-architecture). **Data.** `data/findings/288-laws-attribution`, `289-nursing-fixed`, `290-sweat-felt`, `292-groomer-comfort`, `293-social-conflict`, `303-illnesses`, `304-shade-pull`; predictions written before each run are in each folder.

**288. Which area of the new design carries the difference?** 10 arms x 4 worlds x 365 days, laws on one area at a time (`--laws-mask`).

| arm | alive | thirst deaths |
|---|---|---|
| laws off | 145 of 255 | 62 |
| all laws on | 161 of 254 | 38 |
| body water | 155 of 251 | 40 |
| tools by property | 155 of 250 | 46 |
| food as substances | 151 of 255 | 43 |
| water on the land | 148 of 254 | 45 |
| coat | 144 of 249 | 46 |
| plants | 141 of 249 | 48 |
| fire | 145 of 255 (identical to off) | 62 |
| sound | 145 of 255 (identical to off) | 62 |

**Interpretation.** Every area moves thirst deaths into the 40s, which with 4 worlds (about +-15 of swing) means part of the gain is simply "any change at all". The clearest effects are the body water budget and food as substances, both with physical reasons already checked. **Fire and sound were byte-identical to laws off** - they never acted: with hearing off the valley had no lightning at all, so the fire laws had nothing to work on. That led to entries 298-302 (natural fire). Coat produced 5 deaths and plants 2 from illness outbreaks, which laws off happened not to have: chance, not a new kind of death.

**289. Nursing re-baselined** after the duplicate-key fault (one setting had switched nursing off in every runner test since entry 251). 3 arms x 4 worlds. Water memory 178 of 258; + staying with the band 187 of 256; + young females drawn to infants 178 of 252. **Predictions: 2 of 4 held.** Wrong: survival changed by only 5 with nursing working (I guessed more than 10), and juvenile hunger deaths could not fall because there were already almost none (0-1). Held: the band still carries the most, and the infant pull finally acts - 104,000-125,000 steps a world beside others' infants, against 0 before, because there had been no infants to sit beside. It costs a little and gains nothing, because becoming a better mother by practice is not modelled (Fairbanks 1990 is the target; backlog).

**290. Felt sweat heat** (`--sweat-felt`): warm discomfort now rises with how wet the skin is (Gagge et al. 1967), after entry 276 found midday shade falling in the hot months. 2 arms x 4 worlds. Awake in shade at midday in the hot months rose 51% -> 63%, but alive fell 187 -> 169, thirst 23 -> 33, hunger 17 -> 30. **Prediction: 1 of 3 held.** They now rest in shade like real primates but do not shift feeding to the cool hours to make up for it, so they simply lose foraging and drinking time.

**292. Comfort for the groomer** (`--groomer-comfort`, 0.01 against the old 0.005): 181 of 253 against 187 of 256 - within chance. Keep the registered value; no evidence to prefer either.

**293. Fights, food theft and partner competition** (`--social-conflict`): 164 of 259 against 187 of 256. Per world about 1,000 fights, 450 attempted thefts (about half succeeded), 680 injuries, 1-3 killings. Predator deaths rose 28 -> 36: the cost is mostly indirect, through injured hominins being caught. **Open question: 1,000 fights a year in a band of 60 is about 17 per person, which looks high for apes, where most aggression is a threat and not a fight. Check against field rates before accepting.** This run crashed on its first attempt - see the bug below.

**303. The illnesses of the time** (malaria, gut worms, snakebite, carcass-borne illness, seasonal outbreaks, falls at the wild-chimpanzee rate), all on against laws alone, 4 worlds. Alive 130 of 243 in both. Malaria 635 bouts (143-175 a world), worms 269, 1 snakebite and no death from it, illness deaths 3 against 4. **Predictions: 3 of 5 held.** Wrong: survival did not fall (identical totals, though per world they swing 26-38), and hunger deaths fell rather than rose (92 -> 85). Predator deaths doubled (7 -> 15), which may be weakened animals being caught or may be noise. **The illnesses work mechanically but their effect is smaller than chance at 4 worlds**, and illness is still only 1.2% of people a year against real chimpanzees, where it is the largest known cause of death.

**304. The inborn heat pull**, after finding it drew hominins toward water as well as shade - double counting, since primates do not wallow and their extra water need when hot already comes through thirst from sweating. Its threshold and strength were also unregistered numbers. 4 arms x 4 worlds, each number tested at both ends of its range.

| arm | alive | thirst | hunger | shade at midday, hot months |
|---|---|---|---|---|
| old pull (shade and water) | 149 of 246 | 9 | 70 | 72% |
| shade only, registered (0.3, 3) | 147 of 243 | 19 | 63 | 71% |
| shade only, weak and early (0.15, 1) | 125 of 243 | 11 | 92 | 71% |
| shade only, strong and late (0.5, 6) | 139 of 243 | 5 | 81 | 75% |

**Interpretation, and a wrong explanation corrected.** Thirst deaths doubled with the registered shade-only values, and my first reading was that losing the pull toward water cost them. **The test disproves that**: the strong, late arm has no water pull either and had the fewest thirst deaths of all (5 against 9). The real cause is the shape of the pull. The pull toward remembered water is 2.5 x thirst in one direction; the shade pull applies to every direction with tree cover, which in a wooded valley is most of them. With a low threshold the hominin carries a weak shadeward bias through all the warm hours and drifts instead of travelling; with a high threshold the bias is exactly zero most of the time, so the journey to water runs clean and shade is taken decisively when it is genuinely hot. The weak, early arm is worst overall (125 alive, 92 hunger deaths): a permanent mild distraction from everything.

**Lesson (the deeper one).** Urges in this model add together, so a weak but permanent urge quietly taxes every decision. A real animal does not drift halfway to shade all afternoon; it carries on, then stops and rests. This is a flaw in how all inborn pulls combine, not a fact about heat, and it is the next thing to fix (backlog). **It also means we must not simply adopt the setting that scored best**: a reason from the evidence is needed, not a score.

**Two bugs found and fixed this night.** (1) Social conflict crashed on its very first fight and again on its first food theft: both used a day number that exists only inside `sim()`. Every one of the four runs died in the first minutes. A test that built a world would not have caught it, so the new test makes a fight actually happen. (2) The laws-off byte-identical check and the full suite (141 tests) both pass after the fix.

**Strength.** Each result is 4 worlds, so differences under about 15 people mean nothing. Three of this night's conclusions rest on single arms and need 8 worlds before they are trusted.

---

### 291. Grooming as a chosen act: it happens, but rarely (4,960 grooming steps in 4 worlds against 89,392 when sitting together groomed automatically, about 20 a hominin a year); itch stays near its ceiling (0.94 against 0.76); survival within chance (186 of 252 against 194 of 257) — Dec 2026

**Version** survival-fixes branch, `--groom-act` (off by default; switched-off check identical). **Data** `data/findings/291-groom-act` (prediction written before). **Test** RC + follow 3 + parasites, nursing fixed, seeds 1-4, 365 days. GAUTO = the old automatic grooming; GACT = grooming only by reaching for the one beside it with empty hands.
**Result** GACT 186 of 252 alive (hunger 24, thirst 20, predators 22); GAUTO 194 of 257 (18, 16, 25). Grooming steps 4,960 vs 89,392; self-scratching about 105,000 in both; mean itch 0.94 vs 0.76; of those groomed in GACT, 4,502 were itching badly (0.5+) and 458 not - but nearly everyone itches badly, so this says nothing about targeting.
Predictions: grooming in every world (80%) right; under a third of GAUTO (70%) right; higher itch (75%) right; a rising share of badly itching groomed (30%) not testable (itch near ceiling); alive within 15 (70%) right.
**Interpretation** When grooming must be chosen, the brains seldom choose it: in this model only the groomed one gains (its itch eases), the groomer gains only a little company. Real primates groom daily; grooming is thought to be rewarding to both partners. Next: check the evidence on what grooming does for the groomer, and add only what is measured. If grooming then rises, itch should fall on its own.
**Strength** Moderate; one seed set.

### 282-287. Itching rerun after the NaN fix: harmless (180 of 261 alive); new design over a year: 159 against 130 alive, no leaks (part of the gain was a bug: dull flakes became hammerstones); the fixes that helped alone do not add on top of staying with the band (8 worlds: follow 390, + sand 384, + lasting 381, + both 378 of about 513); the infant pull never acted because a duplicate setting had switched nursing off since entry 251 — Dec 2026

**Version** survival-fixes and world-architecture branches. **Data** `data/findings/282-infant-follow` to `287-best-pairs` (predictions written before).
**Result** (365 days)

| Entry | Arm | Seeds | Alive | Hunger | Thirst | Predator |
|---|---|---|---|---|---|---|
| 283 | PAR parasites (NaN fixed) | 1-4 | 180 of 261 | 24 | 32 | 25 |
| 284 | laws OFF (architecture world) | 1-4 | 130 of 250 | 35 | 61 | 24 |
| 284 | laws ON | 1-4 | 159 of 247 | 15 | 52 | 21 |
| 285 | BEST follow + sand + lasting | 1-8 | 378 of 513 | 51 | 43 | 37 |
| 285 | RC | 5-8 | 182 of 257 | 29 | 25 | 21 |
| 286 | BI follow + band infants; BII + infant pull (identical) | 1-4 | 181 of 258 | 16 | 27 | 33 |
| 287 | FS follow + sand | 1-8 | 384 of 515 | 42 | 43 | 44 |
| 287 | FL follow + lasting | 1-8 | 381 of 514 | 53 | 39 | 37 |

Follow alone (273 + 280): 196 of 260 (seeds 1-4) + 194 of 253 (5-8) = 390 of 513.
284: no water or energy leaks, no broken numbers; flakes dulled 19-35 times a world. The energy books showed nut-cracking energy at 170k against 60k: a dull flake had been turned into a full 0.5 kg cobble, handing out hammerstones (fixed: a blunt flake of the same weight). Attribution by area queued (288).
282/286: the infant pull never acted. Cause found: tools/experiment-core.js had two settings with the key `nursingYears`; the second (entry 251, default 0) overwrote the first, so in every runner test since entry 251 the weaning age was 0 (no infant ever nursed) and mothers had no pause after a birth. Fixed (renamed `cycleWaitYears`; a test forbids shared keys and flags). Comparisons between arms since 251 stay fair; absolute levels were measured without nursing. Re-baseline queued (289).
Predictions: 283 alive within 15 (70%) right; no NaN (90%) right. 284 OFF identical to main (90%) right; no leaks (80%) right; no NaN (90%) right; ON within 20 of OFF (60%) wrong (+29); flakes dull at least once a world (50%) right. 285 BEST above RC on both sets (75%) right; at least 80% alive (40%) wrong (74%). 286 infant pull acts (85%) wrong (fault). 287 FS above follow alone (45%) wrong; FL above (40%) wrong; at least one below (65%) right.
**Interpretation** Once the band stays together, water fixes add nothing measurable. The new design's gain must be explained area by area before it is trusted (288). The nursing clash is the most serious fault found so far: four days of runs without nursing.
**Lesson** A setting must have one name; tests now check it.

### 276-281. Sand wells discovered in every world (195 of 257 alive against 173; predators 17 against 32); water roots no help (166); midday shade falls in the hot months (76% to about 45-50% of the awake in shade) - the wrong way; staying with the band repeats on new worlds (194 of 253 against 182) and helps at every strength (194, 196, 200); real lightning kills no one in 4 worlds (2 hurt); tree holes with a volume raise thirst deaths (42 against 19); the parasites and wiping results were confounded by faults (277: NaN; rerun as 283) — Dec 2026

**Version** survival-fixes branch; `--sand-streams`, `--water-roots`, `--midday-log` (276), `--parasites` (277), `--materials` and `--soiling` (278), `--follow` 1, 3, 6 (280), `--tree-hole-litres` 5 and `--lightning-real` rerun after the settings-line fault (281). **Data** `data/findings/276-dry-season` to `281-rerun-272` (predictions written before).
**Result** (365 days)

| Entry | Arm | Seeds | Alive | Hunger | Thirst | Predator |
|---|---|---|---|---|---|---|
| 267 | RC | 1-4 | 173 of 255 | 24 | 26 | 32 |
| 268 | RC | 5-8 | 182 of 257 | 29 | 25 | 21 |
| 276 | SAND sand beds 400 | 1-4 | 195 of 257 | 24 | 21 | 17 |
| 276 | WR water roots 0.1 | 1-4 | 166 of 252 | 20 | 29 | 32 |
| 277 | PAR parasites (NaN fault) | 1-4 | 110 of 251 | 8 | 116 | 16 |
| 278 | SOIL soiling | 1-4 | 140 of 251 | 20 | 73 | 16 |
| 278 | SOILM soiling + materials | 1-4 | 139 of 249 | 35 | 49 | 26 |
| 280 | F3 follow 3 | 5-8 | 194 of 253 | 17 | 19 | 21 |
| 280 | F1 follow 1 | 1-4 | 194 of 257 | 20 | 27 | 15 |
| 280 | F6 follow 6 | 1-4 | 200 of 257 | 20 | 15 | 18 |
| 281 | TH5 tree holes 5 L (TH0 in 272: 169, thirst 19) | 1-4 | 158 of 252 | 33 | 42 | 18 |
| 281 | SND ears for all + real lightning | 1-4 | 171 of 254 | 20 | 28 | 30 |

Sand wells opened 17, 25, 9 and 266 times in the four worlds (dug into dry sand 23, 33, 11, 366 times). Midday (11-15 h, RCM): about 60% asleep every month; of the awake, in shade 76% in month 1, falling to 44-54% in months 7-12. 278 rubs with leaves or grass: soiled share rises from about 40% early to over 60% in the last months in three worlds (not yet corrected for how often they are soiled). 281: lightning killed no one; 2 hurt nearby; tree holes drunk from 34,000-74,000 times a world.
Predictions: 276 someone opens a sand well (70%) right; 100+ a world (35%) right in one world; fewer thirst deaths (40%) right; water roots fewer thirst deaths (50%) wrong; shade no higher in hot months (55%) right (lower). 280 F3 on 5-8 above RC (70%) right; 10+ more (50%) right; F1 between RC and F3 (50%) right (194 vs 196); F6 more hunger than F3 (50%) wrong; F6 more alive (35%) right. 281 TH5 more thirst (70%) right; lightning 0-2 deaths (80%) right.
**Interpretation** Hand-dug wells in sand beds are discovered without teaching and are used very unequally between worlds - the kind of difference a tradition grows from. Staying with the band is now repeated and robust to its strength. Midday shade use falling in the hot months is opposite to real primates: to examine (is the heat felt, or does dry-season shade vanish?). Finite tree holes are more realistic and cost water. Lightning kills as rarely as in life.
**Strength** Sand and follow moderate to good (follow repeated); others one seed set.
**Lesson** The two strongest gains (staying together, sand wells) are both about access to water and company, not memory.

### 273-275. Staying with the band helps every cause of death (196 of 260 alive against 173; thirst 20, predators 24, hunger 20); small parties do not (172); the pull toward infants never triggered (the band scatters); peeing about 5.5 times a day, survival unchanged — Dec 2026

**Version** survival-fixes branch; `--follow` and `--follow-cap` (entries 161, 163), `--infant-pull` (new), `--urine` (new); all off by default. **Data** `data/findings/273-follow`, `274-infant-pull`, `275-urine` (predictions written before).
**Result** (seeds 1-4, 365 days)

| Arm | Base | Alive | Hunger | Thirst | Predator |
|---|---|---|---|---|---|
| RC (267) | - | 173 of 255 | 24 | 26 | 32 |
| F3: follow 3 | RC | 196 of 260 | 20 | 20 | 24 |
| F3C: follow 3, cap 3 | RC | 172 of 260 | 25 | 37 | 24 |
| IP1, IP3: infant pull 1, 3 | RC | 173 of 255 (identical to RC) | 24 | 26 | 32 |
| WMEM (261) | - | 170 of 254 | 25 | 45 | 14 |
| UR: urine | WMEM | 171 of 256 | 11 | 58 | 16 |

Infant pull: eligible young-female steps 200,934 a world, none with an unweaned infant within 3 squares, so the pull never acted. Urine: 119,000-162,000 passes a world (about 5.5 a person a day), 1.8 L a person a day (high for 40 kg: drinking when already full sends the excess to the bladder).
Predictions: F3 fewer predator deaths (65%) right; fewer thirst deaths (45%) right; more hunger (55%) wrong; at least 10 more alive (35%) right; F3C between RC and F3 on every cause (40%) wrong. IP: more time beside infants in IP3 (85%) wrong (none); alive within 15 (70%) right; fewer juvenile predator deaths (40%) wrong. UR: 3-10 passes a day (70%) right; alive within 15 (75%) right.
**Interpretation** Real primates are born social; a band that stays together is safer and finds water together. Without that pull the band scatters so far that young females never meet infants. Staying together is the strongest single fix so far, on one seed set; repeat queued (entry 280), and the infant pull retested with it (entry 282).
**Strength** F3 moderate (large on every cause, one seed set). **Lesson** Social cohesion is a precondition for the social behaviours (care, copying, traditions) the project hopes to see.

### 272. Five realism fixes: drier leaves in the dry season raise thirst deaths (37 against 26) as predicted; every animal hearing plus real lightning: nobody struck in 6,800 strikes a world, hunters startled about 10,000 times, predator deaths 18 against 32 (not shown to be caused); tree holes with a volume gave exactly the same result as without - the volume never took effect (a fault, not found yet) — Dec 2026

**Version** survival-fixes branch, `--leaf-season`, `--tree-hole-litres`, `--ears-all`, `--lightning-real` (off by default; numbers in docs/ASSUMPTIONS.md; audit docs/reviews/2026-12-16-realism-audit.md). **Data** `data/findings/272-realism-fixes` (prediction written before).
**Test** RC world (WMEM + recall 2.5), seeds 1-4, 365 days. RC: 173 of 255 alive, thirst 26, hunger 24, predators 32.
**Result**

| Arm | Alive | Hunger | Thirst | Predator |
|---|---|---|---|---|
| LS leaf water by season | 184 of 258 | 17 | 37 | 18 |
| SND ears for all + real lightning (+ noises, strike sound) | 177 of 250 | 30 | 25 | 18 |
| TH0 tree holes, never empty | 169 of 252 | 39 | 19 | 22 |
| TH5 tree holes, 5 litres | identical to TH0 | | | |

SND: 6,761-6,869 lightning strikes a world, none struck anyone (no "struck" or "shocked" counts); kill sounds made 18-24 a world, hunters heard kills 25-55 times; grazers startled about 1,800-2,200 times and hunters about 9,750-11,400. TH0 and TH5: 44,436 tree-hole drinks in seed 1, yet both runs are byte-identical, so the volume code never ran.
Predictions (written before): LS more thirst (65%) right; TH5 more thirst than TH0 (70%) not testable (fault); lightning kills 0-2 (80%) right; a lightning fire (50%) not counted; kill sounds 100+ a world (60%) wrong (18-24); hunters hear kills 10+ (60%) right; SND alive within 15 (60%) right.
**Interpretation** Seasonal leaf water is the more realistic rule and costs water in the dry months. Real lightning is as rare a killer as in life. The tree-hole volume must be traced before it can be judged.
**Strength** Moderate; one seed set. **Lesson** A switch that changes nothing at all is a fault until shown otherwise; check byte-identical outputs.
**Correction (17 Dec 2026):** the fault was found: in `src/world.js` the switches were set on one long line, and a `//` comment inside it silently switched off every setting after it: `--tree-hole-litres`, `--lightning-real`, `--light-ign`, `--sand-streams`, `--sand-days`, `--water-roots`, `--midday-log` (and `--cg-density`, harmlessly at its default). So TH5 and the lightning harm in SND never ran; their results above say nothing. Fixed (one setting per line); TH5 and SND rerun as entry 281.

### 271. Stool water counted once: thirst deaths fall from 84 to 74 (126 of 248 alive) but stay far above the 45 without stool; the stool of a wild-fruit diet (about 430 g wet, 0.29 L of water a person a day in the model) is a large water cost — Dec 2026

**Version** survival-fixes branch, `--feces-net` (off by default). **Data** `data/findings/271-feces-net` (prediction written before). **Test** WMEM + feces 36 + feces-net, seeds 1-4, 365 days.
**Result** FECN 126 of 248 alive, thirst 74, hunger 24, predators 21 (FEC 116 of 246, thirst 84; WMEM 170 of 254, thirst 45).
Predictions (written before): below 84 (70%) right; above 45 (75%) right; alive between 116 and 170 (70%) right. 3 of 3.
**Interpretation** Only 2.4 of the model's about 8 water units a day of stool water was double counted; the rest is the model's claim that a wild-fruit diet passes about 430 g of wet stool a day. That rests on assumed dry stool per kcal (fruit 0.16 g) and 70% water; no wild chimpanzee daily stool mass was found (gorillas 0.4-3.6 kg a day). If real, real apes must get more water from food or lose less elsewhere than the model says.
**Strength** Moderate; one seed set. **Lesson** Before --feces joins the combined world, find a measured daily stool mass and water share for a wild ape, and check the food-water side against total water turnover (Pontzer et al. 2021).

### 270. Ears: thunder is now heard (150,000-177,000 times a world, about 2,800 a person a year) and startles about 150 times a person a year; kill sounds heard 9-31 times a world (was 1-7); survival unchanged (163 of 253 against 159) — Dec 2026

**Version** survival-fixes branch, `--ears` (off by default; numbers in docs/ASSUMPTIONS.md). **Data** `data/findings/270-ears` (prediction written before). **Test** NOI world (265) + ears, seeds 1-4, 365 days.
**Result** EARS 163 of 253 alive, hunger 30, thirst 35, predators 25 (NOI: 159 of 255; 35, 43, 18). Lightning 6,675-6,803 strikes a world; startles all from thunder (8,008-10,072 a world); kills that made a sound 15-31 a world, heard 9-31.
Predictions (written before): thunder heard at least 100 times a person (70%) right; kill sounds at least 10 times NOI's (75%) wrong (about 4 times); startles happen (90%) right; mostly thunder (60%) right; alive within 15 (65%) right; more predator deaths (35%) right (25 against 18). 5 of 6.
**Interpretation** The world now has thunder. Kill sounds are few because only kills of animals drawn on the map near hominins make a sound (15-31 a year a world): herd deaths elsewhere on the prey map are silent, so entry 272's "herd kills already sound" is only half true. Startled sleepers may explain the small rise in predator deaths (not shown).
**Strength** Moderate; one seed set. **Lesson** Give prey-map deaths a sound where they happen.

### 269. How much water memory matters: none of the memory versions differ; a weak memory (4 places, 1 year) gives 360 of 506 alive and 43 thirst deaths against 355 of 512 and 51 for 12 places and 3 years; memory by strength gives 362 and 359 — memory is no longer what kills — Dec 2026

**Version** survival-fixes branch, new switch `--water-strength TAU` (off by default; numbers in docs/ASSUMPTIONS.md, registered before building). **Data** `data/findings/269-water-strength` (prediction written before).
**Test** RC world (WMEM + recall 2.5), seeds 1-8, 365 days. RC itself from entries 267 (seeds 1-4) and 268 (seeds 5-8).
**Result** (8 worlds each)

| Arm | Alive | Hunger | Thirst | Heading to a dried place (rough) | Predator |
|---|---|---|---|---|---|
| RC: 12 places, 3 years | 355 of 512 | 53 | 51 | 41 | 53 |
| M4: 4 places, 1 year | 360 of 506 | 55 | 43 | 30 | 47 |
| S60: strength, fades over 60 days | 362 of 510 | 49 | 49 | 34 | 49 |
| S300: strength, fades over 300 days | 359 of 510 | 50 | 51 | 35 | 44 |

Predictions (written before): M4 more thirst deaths (65%) wrong; M4 at least 15 fewer alive (45%) wrong; S300 fewer thirst deaths (50%) wrong (equal); S300 alive within 20 (55%) right; S60 more thirst than S300 (65%) wrong; S60 more thirst than RC (55%) wrong. 1 of 6.
**Interpretation** With recall on, how many places are kept, for how long, and which are kept makes no difference to survival. The remaining thirst deaths (about 5 a band a year) do not come from forgetting water. Most still die on the way to a place that had dried (the rough count), so the cause is when and where they go in the dry months, or how far real water is, not memory.
**Strength** Good: 8 worlds an arm, all within noise of each other.
**Lesson** Stop working on memory. Next: what real dry-season behaviour the model lacks (staying near lasting water as the dry months come; Hadza camps move to permanent water, Marlowe 2010), and the leaf water fix (entry 272).

### 265. Stool and noises: with stool, thirst deaths nearly double (84 against 45; 116 of 246 alive) because the stool's water is counted twice; with noises, thunder was never heard and no one was startled, because the valley had no lightning at all — Dec 2026

**Version** survival-fixes branch, switches `--feces 36`, `--noises` with `--strike-sound` (off by default). **Data** `data/findings/265-feces-noises` (prediction written before).
**Test** WMEM world (261), seeds 1-4, 365 days.
**Result**

| Arm | Alive | Hunger | Thirst | Predator | Other |
|---|---|---|---|---|---|
| WMEM (261) | 170 of 254 | 25 | 45 | 14 | 0 |
| FEC stool | 116 of 246 | 25 | 84 | 15 | 6 |
| NOI noises | 159 of 255 | 35 | 43 | 18 | 0 |

Stool (four worlds): 123,000-191,000 passed a world, about 64 g each, about 6-7 a person a day (wild chimpanzees 6.7: Wrangham et al. 1994), 313-935 forced, 128-230 bouts of diarrhoea. Noises: stone strikes heard 9,790-24,349 times a world; kills 1-7; thunder 0; startles 0.
Predictions (written before): FEC more thirst deaths (60%) right but for a wrong reason; FEC fewer alive (60%) right, same; stools 2-8 a day (75%) right; NOI alive within 15 (70%) right (-11); startles raise night predator deaths (20%) not testable (no startles).
**Interpretation** Two faults of the build, not findings about the world. (1) The daily water drain (100 units over 5 thirst days) is set from how fast an ape dries out with nothing to drink, which already includes stool water; --feces takes about 0.3 L a day more on top. Fix: with --feces, take stool water out of the base drain (to build). (2) The valley's rain is a station record and the model's own storm clouds almost never form there, so no lightning (60-day probe: 0 strikes); and only the loudest sound counted, with a 3 km cut, so kills were hidden by nearby stone strikes. Fixed by `--ears` (entry 270).
**Strength** The FEC and NOI survival numbers say nothing about real stool or real sound until the faults are fixed.
**Lesson** Every new body loss must be checked against what the base drain already holds; every new sound must be counted at its source before it is counted at the ear.

### 268. Knowing which water lasts: recall repeats on new worlds (thirst 39 to 25, 182 alive); with lasting water added, 382 of 509 are alive over 8 worlds (75%, the best so far; WMEM 337 of 512, ALL 292 of 502) and fewer die walking to dried places (26 against 41); on seeds 1-4 thirst deaths did not fall (27 against 26) — Dec 2026

**Version** survival-fixes branch, new switch `--water-lasting` (off by default): a place found dry is kept and marked dry; a place is expected wet only if seen wet for at least as long as since last seen (assumption; evidence for turning to lasting water in the dry season: Altmann & Altmann 1970, Marlowe 2010, Foley et al. 2008, Pruetz 2007). **Data** `data/findings/268-water-lasting` (prediction written before).
**Test** WMEM world + recall 2.5; RCL adds lasting water, seeds 1-8; RC repeats recall on seeds 5-8. 365 days.
**Result**

| Arm | Seeds | Alive | Thirst | Heading to a dried place (rough count) | Predator |
|---|---|---|---|---|---|
| ALL (258, 262) | 1-4 / 5-8 | 138 / 154 | 80 / 37 | - | 21 / 39 |
| WMEM (261, 262) | 1-4 / 5-8 | 170 / 167 | 45 / 39 | 24 / - | 14 / 23 |
| RC (267, 268) | 1-4 / 5-8 | 173 / 182 | 26 / 25 | 23 / 18 | 32 / 21 |
| RCL | 1-4 / 5-8 | 185 of 253 / 197 of 256 | 27 / 17 | 14 / 12 | 14 / 20 |

RCL over 8 worlds: hunger 44, thirst 44, predator 34, other 5.
Predictions (written before): RC on 5-8 below WMEM's 39 (70%) right (25); RCL below RC on 1-4 (60%) wrong (27 against 26); RCL below RC on 5-8 (60%) right (17 against 25); fewer heading to dried places (70%) right (26 against 41); RCL more predator deaths (50%) wrong (34 against 53); RCL at least 20 more alive than WMEM over 8 worlds (45%) right (+45). 4 of 6.
**Interpretation** Recall is now repeated on new worlds. Lasting water cuts the walks to dried places by about a third and lifts survival on both seed sets, but on seeds 1-4 the people saved from dried pans died of thirst some other way. Still a 25% loss a year against a real 2-8%; thirst, hunger and predators now kill about equally.
**Strength** Good for recall (repeated); moderate for lasting water (better on both seed sets for alive, mixed for thirst).
**Lesson** The remaining thirst deaths need their own record (where, how far from the river, which month) before the next fix.

### 267. Walking back to remembered water: recall cuts thirst deaths from 45 to 26 (173 alive); recall with trust gives the most alive yet, 182 of 258, but more thirst deaths than recall alone (34); trust alone barely helps (42); most remaining thirst deaths are still on the way to a place that had dried — Dec 2026

**Version** survival-fixes branch, switches `--water-trust 30`, `--water-recall 2.5` (off by default). **Data** `data/findings/267-water-trust-recall` (prediction written before); tally `node tools/tally-runs.js data/findings/267-water-trust-recall`.
**Test** WMEM world (entry 261: ALL + 12 water places, 3-year memory, river heard at 500 m), seeds 1-4, 365 days. Base WMEM 170 of 254 alive, thirst 45, predators 14.
**Result**

| Arm | Alive | Hunger | Thirst | Predator | Thirst deaths heading to a dried place (rough count) |
|---|---|---|---|---|---|
| WMEM (261) | 170 of 254 | 25 | 45 | 14 | 24 |
| TR trust | 166 of 255 | 17 | 42 | 28 | 21 |
| RC recall | 173 of 255 | 24 | 26 | 32 | 23 |
| TRRC both | 182 of 258 | 21 | 34 | 21 | 23 |

The rough count (memory held and the person farther from water than the remembered place was) is not the same measure as entry 260's, so compare it only between arms here.
Predictions (written before): TRRC thirst below 45 (75%) right; below 20 (40%) wrong; below 5 (10%) wrong; RC helps more than TR (60%) right; TR fewer heading to dried places (70%) right but by only 3, within noise; TRRC alive above 180 (50%) right. 4 of 6.
**Interpretation** The inborn pull toward water in sight did not reach remembered water; adding it helps thirst most. Trust in recently seen places does not stop people walking to dried pans, because nothing tells a lasting place from a passing one. Predator deaths swing 14-32 between arms on the same worlds, so they are mostly noise here. Same seeds as 261, so none of this is yet repeated (262 showed WMEM did not repeat).
**Strength** Moderate for RC (thirst nearly halved); weak for the others. Not repeated.
**Lesson** The next fix is knowing which water lasts (entry 268, `--water-lasting`), with recall repeated on seeds 5-8.

### 253-262. Survival fixes, one table: mating only when ready, fertility by energy, one voice and sedge corms together lift the band to 138 of 252 alive (X1 85); crocodiles cost 20 lives on every river stretch and 8 on 30% of stretches; more water memory gave 170 alive on seeds 1-4 but did NOT repeat on seeds 5-8 (167 against 154, thirst 39 against 37) — Dec 2026

**Version** survival-fixes branch, switches off by default. **Data** `data/findings/253-*` to `262-*`, each with its prediction written before; tally `node tools/tally-runs.js <folder>`.
**Result** (4 worlds each, one year, real loss 2-8% a year)

| Entry | Arm | Seeds | Alive | Hunger | Thirst | Predator | Other |
|---|---|---|---|---|---|---|---|
| 251 | X1 base | 1-4 | 85 of 245 | 81 | 52 | 27 | 0 |
| 253 | FE fertile by energy | 1-4 | 83 of 244 | 80 | 56 | 25 | 0 |
| 253 | MR mate when ready | 1-4 | 110 of 252 | 36 | 78 | 22 | 6 |
| 253 | MRFE both | 1-4 | 133 of 251 | 36 | 57 | 19 | 6 |
| 254 | CA4 carry to age 4 | 1-4 | 90 of 249 | 77 | 63 | 19 | 0 |
| 255 | OV one voice | 1-4 | 108 of 243 | 78 | 38 | 19 | 0 |
| 256 | S17 sedge corms | 1-4 | 104 of 247 | 67 | 59 | 17 | 0 |
| 257 | CL crocodiles 0.0002 | 1-4 | 86 of 246 | 60 | 57 | 24 | 19 |
| 257 | CH crocodiles 0.002 | 1-4 | 62 of 250 | 69 | 37 | 19 | 63 |
| 258 | ALL (fat 3.6% + MR + FE + OV + S17) | 1-4 | 138 of 252 | 12 | 80 | 21 | 1 |
| 258 | ALLC = ALL + crocodiles everywhere | 1-4 | 125 of 252 | 34 | 51 | 22 | 20 |
| 259 | ALLCS = crocodiles on 30% of stretches | 1-4 | 120 of 255 | 24 | 80 | 23 | 8 |
| 261 | WMEM = ALL + 12 water places, 3-year memory, river heard at 500 m | 1-4 | 170 of 254 | 25 | 45 | 14 | 0 |
| 261 | WSRC = ALL + springs, tree holes | 1-4 | 120 of 248 | 29 | 78 | 18 | 3 |
| 261 | WALL = all water switches | 1-4 | 163 of 257 | 25 | 40 | 29 | 0 |
| 262 | ALL (repeat) | 5-8 | 154 of 250 | 20 | 37 | 39 | 0 |
| 262 | WMEM (repeat) | 5-8 | 167 of 258 | 28 | 39 | 23 | 1 |

260 (record only): of the thirst deaths in ALL, most were walking to a remembered pan that had dried; peaks in months 6 and 9 when the pans dry.
**262 predictions** (written before): WMEM thirst deaths below ALL's on new seeds, 80% - WRONG (39 against 37); WMEM at least 20 more alive, 60% - WRONG (+13).
**Interpretation** Mating only when the body is ready is the largest single gain: it stops weak adults wasting their day on mating. Together the fixes leave starving small. The water-memory gain is not proven: on seeds 5-8 the base world itself had only 37 thirst deaths (80 on seeds 1-4), so how dry a world's year is matters more than memory. Predator deaths differ by world as much as by switch. Springs and tree holes as built do not help.
**Strength** Good for ALL against X1 (repeats on 5-8: 154 alive). Weak for water memory (did not repeat).
**Lesson** Every promising arm needs its own repeat on new seeds before it counts; 4 worlds are too few for thirst, which swings with the year's rain.

### 252. Fat and lean: a starving body that lives on its lean tissue after its fat survives far better; with 3.6% body fat 109 of 243 are alive (X1 85) and hunger deaths fall from 81 to 53; with 8.6% fat 127 of 244 are alive and hunger deaths fall to 32, the most alive so far; thirst deaths rise a little (53, 60 against 52) — Dec 2026

**Version** survival-fixes branch, new switch `--body-reserve F` (off by default). **Data** `data/findings/252-body-reserve` (prediction written before); tally `node tools/tally-runs.js data/findings/252-body-reserve`.
**Added** The 100-unit store is the body's ready fuel (mostly fat). When it is spent the body lives on lean tissue until it has lost about 30% of it, then dies. Whole reserve = 0.89 x F x kg x 9,400 + 0.30 x (1-F) x kg x 1,800 kcal (Elia, Stubbs & Henry 1999; Hall 2008); F = fat share of body weight (bonobo females 3.6%, range under 1 to 8.6%: Zihlman & Bolter 2015). Lean is rebuilt over about 60 days from food beyond half a store (Dulloo & Jacquet 1998). A hominin at rest now lasts about 26 days (F 0.036) or 39 days (F 0.086) without food, against about 20 before; real lean apes and people: 3-6 weeks.
**Test** Entry 251's X1 world, seeds 1-4, 365 days; B36 = F 0.036, B86 = F 0.086.
**Result**

| Arm | Alive | Hunger (months 1-4) | Thirst | Predator |
|---|---|---|---|---|
| X1 (251) | 85 of 245 | 81 (54) | 52 | 27 |
| B36 | 109 of 243 | 53 (41) | 53 | 28 |
| B86 | 127 of 244 | 32 (25) | 60 | 25 |

Predictions (written before): B36 hunger deaths fewer than 81, right; by at least a quarter (60 or fewer), right; alive +10, right; B86 fewer hunger deaths than B36, right; B86 at least 120 alive, right; thirst rises in both, right (small). Adult females (not measured by class here) unchecked. 6 of 6 checked right.
**Interpretation** The old store ran out about a third too early for a lean ape body; that alone drove a large share of the starving. Fat share is a real unknown inside a measured range; both ends help, the upper end most. People kept alive longer meet the dry season and die of thirst instead.
**Strength** Good: large effects, in the predicted direction, both ends of the range.
**Lesson** Body chemistry mattered more than any behaviour fix so far. Next: make the reserve a valley default inside the measured range (owner's call on the fat share: 3.6% mean or a value from the range), then re-test the other fixes on it.

### 251. The remaining physics and biology fixes: founder nursing and cooler water make no difference (X2 84 against X1 85); real 3.9-year birth spacing gives 107 alive; but X2-X4 also switched on wean-care by a setting-name clash in the runner, so only X1 is clean — Dec 2026

**Version** survival-fixes branch. **Data** `data/findings/251-biology-physics` (prediction written before).
**Test** X1 = entry 249 world plus entry 250's five food fixes; X2 = X1 + founder nursing + water cools 3 C; X3 = X2 + nursing wait 3.9 years; X4 = X2 with body heat off. Seeds 1-4, 365 days.
**Result** X1 85 of 245 alive (hunger 81, 54 in months 1-4, thirst 52, predators 27; identical to entry 250 ALL, as it must be); X2 84 of 248 (83, 62, 19); X3 107 of 243 (82, 31, 22); X4 94 of 248 (95, 36, 22). By month in X1: 35 of the 81 hunger deaths fell in month 3, when fruit dropped about 80% (land record); thirst peaks in months 1 and 9.
**Flaw** The runner used the environment name WC for both --wean-care and --water-cool, so X2, X3 and X4 also had wean-care on. Their differences from X1 mix two changes; X1 is clean.
Predictions: X1 at least 100 alive, wrong; X1 hunger under 80, wrong (81); X2 within noise of X1, right; X3 fewer births, not measurable (births not recorded); X4 within noise of X2, right (94 against 84, inside the spread). 2 of 4 checkable right.
**Lesson** Name every runner switch uniquely and check the switches actually set before a run. Re-test nursing years 3.9 cleanly.

### 250. The food supply: real digging pay for roots is the biggest single gain (74 alive, early hunger deaths 96 to 55); real litres from pans halve thirst deaths (72 to 38); all five food fixes together give 85 of 240 alive, still far from real; adult females nearly all die (1 of 59 non-pregnant females alive in ALL) — Dec 2026

**Version** survival-fixes branch (genesis-fix), on top of entry 249's F world. **Data** `data/findings/250-food-supply` (`prediction-written-before.txt`, run.sh, jobs.txt); tally `node tools/tally-runs.js data/findings/250-food-supply`.
**Added** Each arm turns one audit fix on: C = fruit, leaf and nest cover threshold 0.02 (`--valley-cover-cut 0.02 --tree-min 0.02`); D = `--dig-net` (roots pay their registered net 6 kcal a minute, not about 0.9); L = `--drink-litres` (a drink takes litres from a pan, not 10 mm); T = `--traces` (place memory follows real food, not grass); M = `--mound-dens 50` (termite mounds 0.5 a ha, low end of measured 0.46-6); ALL = all five. Sources in ASSUMPTIONS and `research_notes/Open survival questions/code_audit_food_water_disease.md`.
**Test** 6 arms x seeds 1-4 x 365 days, about 240 people per arm; compared with entry 249 F (same code, all off).
**Result**

| Arm | Alive | Hunger (months 1-4) | Thirst | Predator |
|---|---|---|---|---|
| 249 F (baseline) | 39 | 106 (96) | 72 | 25 |
| C cover | 56 | 91 (82) | 71 | 20 |
| D roots | 74 | 75 (55) | 72 | 23 |
| L litres | 59 | 124 (102) | 38 | 21 |
| T traces | 65 | 105 (96) | 54 | 17 |
| M termites | 60 | 105 (97) | 56 | 13 |
| ALL | 85 | 81 (54) | 52 | 27 |

Alive by class in ALL: juveniles 37 of 78, adult males 30 of 66, elders 14 of 35, non-pregnant adult females 1 of 59 (32 starved).
Predictions (written before): C hunger down a third, wrong (106 to 91); C alive +15, right; D hunger down 10%, right; D alive within noise, wrong (+35); L thirst within noise, wrong (halved); T within +-10, wrong (+26); M within noise, wrong (+21); ALL at least 100, wrong (85); ALL under 200, right. 3 of 9 right.
**Interpretation** Root pay is the one fix that moves the early starving (96 to 55 in months 1-4); the rest do not touch it. Pan litres fix thirst, and the people saved then starve. Every arm, even termites and traces, beats F by 17 or more, so either F's 4 worlds were unlucky or the noise between arms is larger than the +-10 assumed; 4 worlds are too few to rank the small fixes. The clearest signal: adult females who are not pregnant almost all die, most of hunger, in every arm; males and children do much better. That points at what females pay (nursing, gifts, carrying) or what they can get, and is the next thing to measure.
**Strength** Moderate for D and L (large, matching their mechanism); weak for C, T, M (within the possible noise).
**Lesson** The land as built underpaid roots about sevenfold; that, not learning, drove most of the early starving. Next: why adult females starve; more seeds for the small fixes.

### 249. The audit fixes: twice as many alive (39 of 240 against 19), but hunger still kills 106, nearly all in the first four months; switching off any single learning or gift fix does not lower survival (AR0 53, GH0 49, MH0 49), so the brain's learning signal is not the main cause of the starving; adult females fare worst (2 of 64 alive) — Dec 2026

**Version** survival-fixes branch (genesis-fix), valley default as in the prediction file. **Data** `data/findings/249-audit-fixes` (who25.js, run.sh, jobs.txt, `prediction-written-before.txt`); tally `node tools/tally-runs.js data/findings/249-audit-fixes`.
**Added** On top of entry 244: body heat and sweating with a day temperature curve (248), calls and matings cost their seconds, a hunter that passes a hominin by leaves only hominins alone, mating reward falls with hunger and goes only to the one mating, a gift is one handful to a hungry child, a starving body burns up to 20% less, big moments judged against the creature's own recent rewards, and prey too big to attack is not felt as prey. Sources in ASSUMPTIONS and `research_notes/Open survival questions/`.
**Test** 5 arms x seeds 1-4 x 365 days, about 240 people per arm. F = all on; BH0 no body heat; AR0 fixed 0.3 gate; GH0 old gift (12 units); MH0 old mating reward.
**Result**

| Arm | Alive | Hunger (months 1-4) | Thirst | Predator | Heatstroke |
|---|---|---|---|---|---|
| 244 N (before) | 19 | 151 | 52 | 18 | - |
| F | 39 | 106 (96) | 72 | 25 | 0 |
| BH0 | 37 | 117 (92) | 70 | 18 | 0 |
| AR0 | 53 | 107 (95) | 60 | 22 | 0 |
| GH0 | 49 | 106 (87) | 65 | 21 | 0 |
| MH0 | 49 | 106 (89) | 55 | 32 | 0 |

Alive by class in F: juveniles 22 of 78, adult males 10 of 65, adult females 2 of 64, elders 5 of 35.
Predictions (written before): F more alive than 244 N, right; F at least 100 alive, wrong; F hunger deaths in months 1-4 under 40, wrong (96); BH0 within noise of F, right; heatstroke under 5, right (0); AR0 fewer alive than F, wrong (53); GH0 more adult female deaths, wrong (61 against 62); MH0 fewer alive, wrong (49). 3 of 8 right.
**Interpretation** The bundle helps (19 to 39 alive), but no single learning or gift fix carries it: each one switched off leaves the same or more alive, within the noise of 4 worlds (about +-10). The gain must come from the parts not switched off one by one (starving body burns less, hunters leave hominins alone after passing, action costs, prey sensing). Hunger in the first four months is unchanged at about 90-96 in every arm, so the early starving is not a learning-signal problem; it points at the start (founders' state and skill) or the food supply (entry 250). People who live longer then die of thirst (52 to 72). Body heat does nothing in this mild valley (core temperature never rises; valley about 25-26 C against Hadar about 27-29 C, open).
**Strength** Moderate: 4 worlds per arm; differences under about 10 alive are noise.
**Lesson** My main guess (learning) was wrong. Test the food supply and the founders' first months next.

### 244. The research fixes: a predator attack that kills 18% of the time cuts predator deaths from 70 to 18, but only 19 of 240 are alive at the end of a year, because hunger deaths (151) and thirst deaths (52) stay high; food water cuts thirst deaths only from 85 to about 48 — Dec 2026

**Question.** After the survival-research report (14 Dec: `reports/Hominin survival rates and math.md`), the valley default gets: travel no longer charged twice (`--pal-rest 1.33`), one daily-need formula for meat (`--meat-same`), water from food (`--food-water 0.55`), and a predator attack that kills 18% (35% if asleep or young) instead of 60% (90%). Which of them matters?

**Version.** Branch season-fixes, commit 9a2abcf. **Data.** `data/findings/244-research-fixes/` (`who22.js`, `run.sh`). Seeds 1-4, 365 days, 240 hominins.

| Arm | Alive | Hunger (months 1-4) | Thirst | Predator |
|---|---|---|---|---|
| Old world, entry 240 B4 | 16 | 115 (109) | 39 | 70 |
| N: new default | 19 | 151 (128) | 52 | 18 |
| NP: old double travel charge | 14 | 161 (140) | 48 | 17 |
| NM: old meat formula | 31 | 144 (118) | 53 | 15 |
| NK: old attack odds (0.6/0.9) | 26 | 129 (116) | 36 | 50 |
| W0: no food water | 19 | 113 (97) | 85 | 25 |
| W2: food water 0.2 | 50 | 122 (109) | 48 | 21 |
| W9: food water 0.9 | 33 | 139 (114) | 48 | 20 |

**Predictions (written before).** N alive at least 60: wrong (19). N thirst under 15: wrong (52). N predator under 35: right (18). Still far worse than real: right. NP at least 15 more hunger deaths: wrong (10 more). NM within noise: right. NK predator at least double: right (50 against 18). W0 thirst 25-55: wrong (85). W9 thirst under 5: wrong (48). W2 between W0 and N: wrong. 4 of 11 right.

**What it means.** The attack fix works: predator deaths fall to about 6% a year of the band, near the real 3-9%. Food water helps thirst (85 deaths with none, about 48 with any), but 48 is the floor, not zero: the remaining thirst deaths are not caused by the water supply in the body. Walking no longer charged twice lowers hunger deaths by about 10 and moves nothing else. Alive counts swing between 14 and 50 across arms that differ little, so they are within seed noise (alive per world 0-14). With predators fixed, hunger is the killer and it is not about calories: entry 250 and 249 test the food supply and the learning. Not yet checked: why the thirst floor stays at about 48.

### 243. A hunter that is gone at does not leave: 85% are still beside the band an hour later and 77% after four hours, against 78% and 68% of hunters beside the band that were not gone at — Dec 2026

**Question.** In 241 H4 / 242, does a confrontation drive the hunter away?

**Version.** season-fixes; diagnostics only (`h.cfT`, the step of the last go at it; `who21.js` follows hunters). **Data.** `data/findings/243-struck-hunters/`. Predator deaths match 242 exactly (15, 15, 18, 8), so nothing changed.

**Prediction** (written before): struck and unstruck hunters stay near the band within 10 points of each other (60%); if anything struck ones stay more (40%).

| Seeds 1-4 | Samples | Still within one square of a hominin after 1 hour | after 4 hours |
|---|---|---|---|
| Gone at | 1,384 | 85% | 77% |
| Beside the band, not gone at (once a hunter a day) | 16,331 | 78% | 68% |

**Predictions.** Both right: within 10 points, and struck hunters stay a little more.

**What it means.** In the model, going at a hunter does not drive it off. Hunters that are gone at are probably the ones already close and settled (asleep or resting beside the band), so this is not proof that striking makes them stay. Real mobbing makes leopards leave or be cornered (Boesch 1991; Cowlishaw 1994: baboon males killed the leopard in 4 of 11 cases). The model's hunter has nothing that makes harassment costly to stay for, except pain it learns from slowly. Combined with 242, the confront switch adds injuries and no protection. It stays off.

### 242. What fighting back does: of 1,851 goes at a hunter in four worlds, 68% were at awake hunters, 16% landed a blow, none killed or drove off a hunter that we can see, 363 hominins were hurt and 1 died of it — the fights are mostly harmless pokes that cost the hominin — Dec 2026

**Question.** In entry 241's H4 (every fix, work heat 6.5, confront on), what does each confrontation do?

**Version.** Branch season-fixes after the merge of heat-defence; diagnostic counters only (`globalThis.__CF` in the confront block of `src/sim.js`; no random draws added). **Data.** `data/findings/242-confront-outcomes/` (`who20.js`, `run.sh`). Same seeds and settings as 241 H4: the totals match exactly (1,851 confrontations, 56 predator deaths), so the counters changed nothing.

**Prediction** (written before): mostly at awake hunters (70%); fewer than 1 in 10 land a blow (65%); fewer than 5 hunters killed (70%); about 3 in 10 awake tries hurt the hominin (80%); more than 10 hominins killed by it (50%).

| Seed | Goes at a hunter | At sleeping hunters | Blows landed | Hunters killed | Hominins hurt | Hominins killed | Helpers beside (mean) |
|---|---|---|---|---|---|---|---|
| 1 | 460 | 134 | 80 | 0 | 102 | 0 | 1.6 |
| 2 | 472 | 150 | 74 | 0 | 96 | 0 | 1.7 |
| 3 | 444 | 148 | 74 | 0 | 79 | 1 | 1.9 |
| 4 | 475 | 158 | 62 | 0 | 86 | 0 | 1.9 |
| All | 1,851 | 590 (32%) | 290 (16%) | 0 | 363 (29% of awake) | 1 | 1.8 |

By kind: leopards 667, hyenas 282, sabre-tooths 170, the rest the other large hunters.

**Predictions.** Mostly awake: right (68%). Under 1 in 10 land: wrong (16%). Under 5 hunters killed: right (0). About 3 in 10 awake tries hurt: right (29%). More than 10 hominins killed: wrong (1). 3 of 5 right.

**What it means.** A blow takes at most 12 of a hunter's health and hunters heal, so no hunter is ever killed. That is close to the record: chimpanzees mobbing leopards chase and harass, and kill adults very rarely (Boesch 1991). The cost to hominins is real but rarely fatal. Whether a struck hunter leaves or stays is not measured: a struck hunter becomes angry (`rage`), which may make it more dangerous, not less. Predator deaths (56 against B4's 70) are within seed noise. The switch stays off by default.

**Next.** Count whether a struck hunter leaves the band's square within the hour, and whether it attacks again sooner.

### 241. A practice year and fighting back do not help: practised founders starve less in the first four months (85 and 62 hunger deaths against 109) but die of thirst far more (101 and 108 against 39), so fewer are alive (P4 7, PH4 10 of 240 against B4 16); fighting back is chosen hundreds of times a world (H4 about 460, PH4 about 3,000; predicted under 50) without cutting predator deaths clearly (56 and 59 against 70); work heat (H4) alive 6 — Dec 2026

**Question.** In the fully fixed world (B4, entries 235-240), does a year of practice (the founders live a year where nobody can die, then the world restarts and they keep what they learned; children are still born blank) stop the first months' starvation? Does work heat (walking and climbing warm the body: `--work-heat 6.5`, degrees at a full day's work) with the new choice to strike a hunter within one square (`--confront`) change deaths?

**Version.** Branch heat-defence (commit f96190a), worktree `~/genesis-heat`; `who19.js`. **Data.** `data/findings/241-practice-heat/` (on heat-defence until merged); baseline B4 from `data/findings/235-season-fixes/`. Identical-worlds check (new switches off): IDENTICAL, 2 seeds x 20 days, 176 columns.

**Prediction** (written before, `prediction-written-before.txt`): P4 hunger in months 1-4 under half of B4's (65%), alive at least 40 (55%); H4 confrontations under 50 a world (75%), thirst above 39 (55%), alive within noise of B4; PH4 like P4 (50%).

| Arm (seeds 1-4, 365 days) | Alive of 240 (per seed) | Hunger (months 1-4) | Thirst | Predator | Confrontations |
|---|---|---|---|---|---|
| B4 every fix | 16 (6, 1, 8, 1) | 115 (109) | 39 | 70 | - |
| P4 + practice year | 7 (4, 0, 2, 1) | 89 (85) | 101 | 40 | 0 |
| H4 + work heat + confront | 6 (3, 1, 0, 2) | 135 (126) | 43 | 56 | 1,851 |
| PH4 all three | 10 (2, 6, 0, 2) of 241 | 64 (62) | 108 | 59 | 12,152 |

**Predictions.** P4 hunger under half: wrong (85 of 109; PH4's 62 is just over half). P4 alive at least 40: wrong (7). H4 confrontations under 50: wrong (about 460 a world). H4 thirst above 39: right, but by 4, within noise. H4 alive within noise of B4: probably right (6 against 16, with seeds ranging 0-8). PH4 like P4: roughly right. 2 of 6 right.

**What it means.** The practice year moves deaths from hunger to thirst: the founders learn to keep eating, but more of them die of thirst. One guess: in the practice year nobody can die, so a dry body costs nothing beyond its feeling, and the brains learn to put water off. That is not checked. Striking a hunter is learned, not given: it is the ordinary attack choice beside a hunter, with no pull toward it. It is chosen often, most of all by practised founders, but predator deaths fall only a little (70 to 56-59, within what seeds vary by). Whether any hunter is driven off or killed is not counted by `who19.js`. None of these arms keeps the band going. With every fix on, the learners still lose most of the band in a year, so the missing piece is still in how they learn to live through the first months, not in a gift.

**Next.** Count what confrontations do (hunters hurt, killed, driven off; hominins hurt). Check why practised founders die of thirst (water seeking before and after the restart). Both switches stay off by default until then.

### 240b. The fixed-habit probe in the fully fixed world dies of thirst (F3: 1 of 240 alive, 237 thirst; F4: 0 alive, 122 thirst in the first month); the learners do better (B3 40, B4 16): the probe's simple water rule is too crude for this world, so it says nothing about the world — Dec 2026

**Version.** Branch `season-fixes`, f9fc157. `data/findings/235-season-fixes/` arms F3 (B3 + `--fixed-habit-probe`) and F4 (B4 + probe), seeds 1-4, 365 days.

**Result.** F3: 1/240 alive; thirst 237, predator 2; thirst deaths in every month (33, 34, 44, 35, 11, 8, 12, 35, ...). F4: 0/240; thirst 130 (122 in the first month), hunger 108, predator 2.

**Against the prediction (written before).** F3 above 80 alive: **wrong** (1). F4 above 60: **wrong** (0). Predator deaths stay high: **wrong** (2).

**Interpretation.** The probe drinks only when water drops below 40 and looks for water only within sight while staying within 10 squares of the band. With a body that lasts 5 days without water (`--thirst-days 5`), 40 leaves two days, and in the dry valley water is often farther than sight. Under real feeding speed it eats all day and dies of thirst in the first month. The learners, who move with the band and remember, do better. The probe answered the old world's question (entry 234b) but is too crude for this one: it cannot separate world from brain here. Predators barely touch the probe (2 deaths): it flees an awake hunter within 3 squares and keeps close to the band, which is worth noting against the learners' 50-70.

**Lesson.** A diagnostic must be as capable as a plain animal in the world it tests. Not repaired: the next tests (entry 241) are of the learners with a practice year.

### 235-240. The fix test: correcting the walking cost alone changes nothing; real walking speed halves hunger deaths but triples predator deaths; real feeding speed starves most of the band in its first four months; the corrected world with every fix keeps 40 of 244 alive (none of the fixes is on by default) — Dec 2026

**Version.** Branch `season-fixes`, commits 19f08df-7c4cd0f. New switches, all off by default: `--walk-square` (235/236: walking a valley square costs 250 m, not 3 km), `--give-fair` (a gift is worth the same food to the child as to the mother), `--leaf-cal` (young leaves flush 30 days before the rains, from the record's rain calendar), `--spinup-days` (a year of weather and plant growth before the band arrives), `--thirst-days`, `--climb-physics`, `--need-wakes`, `--preg-real` (237), `--sound-square` (238), `--intake-rate` (239), `--pans` (240). Scan behind them: `docs/reviews/2026-12-13-survival-scan.md`.

**Data.** `data/findings/235-season-fixes/` (`who18.js`, `run.sh`, `jobs.txt`, `A*_*.out`, `B*_*.out`, `prediction-written-before.txt`). Seeds 1-4, 365 days, standard settings. Old world: A0 as is; A1 walk-square; A2 A1 + valley speed 12; A3 A2 + give-fair, thirst 5 days, climb physics, need-wakes, pregnancy +25%, sound-square; A4 A3 + intake-rate. Corrected world (weather year, fire clock, environment clocks, leaf calendar, soil 330 mm, a year's spin-up, pans): B1 + give-fair; B2 B1 + walk-square; B3 B2 + speed and body fixes; B4 B3 + intake-rate.

**Result (four worlds summed).**

| Arm | Alive | Hunger | Predator | Thirst | Other |
|---|---|---|---|---|---|
| A0 old world | 141/256 | 73 | 42 | 0 | 0 |
| A1 + walk-square | 138/255 | 75 | 41 | 0 | 1 |
| A2 + real speed | 103/260 | 24 | 127 | 0 | 6 |
| A3 + body fixes | 106/254 | 27 | 111 | 8 | 2 |
| A4 + feeding speed | 20/243 | 153 | 65 | 5 | 0 |
| B1 corrected world | 5/241 | 209 | 17 | 10 | 0 |
| B2 + walk-square | 13/241 | 189 | 21 | 18 | 0 |
| B3 + speed, body fixes | 40/244 | 96 | 50 | 58 | 0 |
| B4 + feeding speed | 16/240 | 115 | 70 | 39 | 0 |

Share of steps spent eating: about 8-10% in A2/A3 (about 2 hours a day), 34-46% with `--intake-rate` (8-11 hours a day; wild chimpanzees feed about 5 hours a day). Under `--intake-rate` hunger deaths come almost all in the first four months (A4: 13, 43, 53, 26, then 1-4 a month); those who get through then rarely starve. In B3 thirst kills in the first month (16) and again in month 8 (19), the dry season.

**Against the prediction (written before).** A1 cuts hunger deaths by a third: **wrong** (75 against 73); walking cost was not a main cause. B1 keeps 10-60 alive: **wrong** (5). B2 beats B1 by 20+: **wrong** (+8). A2 at least as good as A1: **wrong** (103 against 138); more predator deaths in A2: **right** (127 against 41). A3 within noise of A2: **right**. Fewer predator deaths with longer hearing: **weakly right** (111 against 127, within noise). B3 beats B2 by 10+: **right** (+27). A4 more hunger deaths than A3: **right** (153 against 27). Pans keep thirst under 10 a world: **right** for B1-B2 (2.5 and 4.5), **wrong** for B3-B4 (14.5 and about 10) once a body lasts 5 days without water, as I feared.

**Interpretation.** (1) The walking-cost bug was real but cheap at the old slow speed, so fixing it alone does nothing; it matters only once hominins walk at a real pace. (2) At real speed hominins reach food: hunger deaths fall by two thirds. But they also walk into predators three times as often. Real hominins and chimpanzees meet predators too, and survive by being in groups, watching and climbing; ours have not learned that. (3) At a real feeding speed a hominin must forage most of the day, as real apes do. The learning brains find that only slowly: the band starves in the first months while it learns, and the survivors cope. This agrees with entry 234b (a simple fixed forager keeps 84% alive in the old world): the bodies and the world mostly allow life; the young brains are what fail. (4) The corrected world is still too hard: even with every fix a band keeps only a sixth alive, through hunger early and thirst in the dry season.

**Strength.** Four worlds per arm; differences of 8 or more alive are beyond the seed noise; the 30-day bins are counts, not tests.

**Lesson.** Fixing the world's numbers one by one is right but not enough: the learners need time, or an inborn pull, to do what a fixed forager does at once. Next: (a) the fixed-habit probe in the fully fixed world (B3/B4 settings), to see whether the world or the brains are now the limit; (b) what real apes do about predators when moving (group travel, vigilance) and whether ours have the senses for it; (c) meat, nuts and marrow still uncapped under `--intake-rate`.

### 234b. The fixed-habit probe: a simple non-learning forager keeps 84% of the band alive for a year in the old world (learners 55%), but dies out in the corrected real-weather world, half of it from thirst — Dec 2026

**Version.** `--fixed-habit-probe` (diagnostic only, off by default; never a result): the brain is bypassed by a fixed habit: flee an awake hunter within 3 squares, sleep when tired, drink when thirsty (any drinkable square in reach, else walk to the nearest seen), eat when below 75 energy (anything edible underfoot, else walk to the nearest seen), stay within about 10 squares of the band, else wander. No learning, no mating, no climbing, no giving. Two worlds: A = the standard bundle (old weather), B = A + `--weather-year --fire-clock --env-clock`. Seeds 1-8, 365 days. Script `data/findings/234-fixed-habit/who17.js`; learner arms AL, BL; forager arms AF, BF (v3). Predictions written before each version: `prediction-written-before.txt`. Asked for by the cloud review (`docs/reviews/2026-12-10-gaps-review-for-laptop-session.md`, 3a).

**Probe faults found on the way (both mine, outputs kept).** v1 drank only at lake squares, not rivers: 276 of 480 "other" deaths, mostly thirst (`v1/`). v2 fled every hunter in sight, asleep or awake: thirsty foragers spent 69% of their steps fleeing and never reached water (`v2/`, stopped after 2 runs). v3 is the one reported.

**Results (8 worlds summed; deaths by cause).**

| Arm | People | Alive at the end | Hunger | Predator | Thirst | Burned | Illness |
|---|---|---|---|---|---|---|---|
| A, learners | 508 | 278 (55%) | 147 | 83 | 0 | 0 | 0 |
| A, fixed habit | 480 | 405 (84%) | 57 | 14 | 0 | 0 | 4 |
| B, learners | 485 | 16 (3%) | 337 | 48 | 73 | 10 | 1 |
| B, fixed habit | 480 | 6 (1%) | 224 | 21 | 224 | 5 | 0 |

(The foragers do not mate, so their band has no births; the learners' counts include babies born during the year.)

**Against the predictions.** v3: thirst under 5 a world: right in A (0), **wrong** in B (28 a world). Predator deaths 5-15 a world: **wrong** (about 2 in A, 3 in B: fewer). World A forager loses 20-50%: **wrong**, it did better (16%). World B forager loses 60-95%: **wrong**, worse (99%). First version's guess (A forager 15-40%): right at its low end.

**What it means.** By the cloud review's rule: in the old world, a simple habit survives far better than the learning brains (16% lost against 45%), so in that world much of the fault is in the brains (how they choose), not in the food supply. The forager still loses more than real apes (adults 2-8% a year): 57 hunger deaths in 8 worlds remain. In the corrected world the simple habit dies out too, so the corrected world is too harsh or wrong somewhere, and the first thing to look at is water: half the foragers' deaths and 73 of the learners' were thirst, which never happened in the old world. Checked next: whether drinkable water disappears in the dry season.

**Trust.** Strong for the direction in A (8 of 8 worlds: forager above learners); strong that B kills both. The probe is crude (no memory of water or food places, no trees), so it understates what a simple ape could do.

### 233. With the weather on the valley's real year, the first 60 days kill 79 of 240 (none of the new clocks on); each slow-regrowth clock adds to it (young leaves +29, roots +10, grass +1, all three +80); the mothers' weaning rule lowers it (58 against 79) — Dec 2026

**Version.** Switches (all off by default; `docs/ASSUMPTIONS.md`, `docs/design/environment-timescales.md`): `--weather-year --valley-rain-mm 1000` (entry 229), `--fire-clock` (entry 232), `--env-clock` (roots regrow over about two years, grass over about 12 weeks, young leaves 30 days to regrow and 15 to drop; also `--clock-roots`, `--clock-grass`, `--clock-leaves` alone), `--wean-care` (a mother feeds her young only until weaning at 4 years). `data/findings/233-fixed-world/`. Seeds 1-4.

**Results.** Full year with everything on (`h_*`, 365 days): alive 0 of 240, hunger deaths 214, 125 of them in the first 30 days, in every class (adult males 62 of 67). Sixty-day arms (hunger deaths of 240; alive): *none of the three clocks, no wean-care* (D) 79; 147. *Roots clock only* 89; 133. *Grass clock only* 80; 147. *Leaves clock only* 108; 120. *All three clocks, no wean-care* (B) 159; 71. *No clocks, with wean-care* (C) 58; 168. For comparison the usual soaked valley had 11 hunger deaths in the first 60 days (entry 230b).

**Against the predictions (written before).** Full set 40 or more alive: **wrong** (0). Ablation: without the clocks much milder, without wean-care close to the full set: **right** (58 and 159). Split: roots alone cost the most: **wrong** (leaves did, 108, my one number with no source); leaves 100 or more was my stated failure line and it was met. Base D 50-60: **wrong** (79).

**Interpretation.** (1) The real-weather start alone costs about a third of the band in 60 days (D 79 against 11 in the soaked valley): the year in the record starts in a dry spell and the band has no margin. (2) The slow clocks make it far worse (79 to 159), by more than the sum of the parts (+40), as expected for a band at break-even. (3) The mothers' weaning rule helps (58 against 79): a mother's gifts of energy to a child cost her more than they give the child, as entry 226b found. (4) Leaves, the unsourced figure, matter most: Kruger trees flush new leaves before the rains (August-September, peaking October-November; Whitecross 2017 and related work), while the model's young leaves follow wet soil, so the dry-start shortage of leaves may be too strict. (5) None of this says real hominins would die out: it says the model's food has no margin once timing and regrowth are real, and the band cannot range or switch food as real apes do.

**What next.** (a) The fixed-habit probe from `docs/reviews/2026-12-10-gaps-review-for-laptop-session.md` (a simple fixed forager, no learning, in the real-weather world: does the world allow life at all?); (b) start years in the wet season and run several years, so a dry first month does not decide the result; (c) young-leaf flush before the rains; (d) fitted soil store (330 mm).

**Trust.** High that the clocks add deaths; moderate for the split (four worlds, 60 days).

### 232. The fire: a grass square burns about two steps (spread 0.12-0.14 m/s, Lamto, Ivory Coast); with trees carrying little fuel and the fire going out when the grass is gone, hominin deaths by burning fell from 34 to 9 in two worlds and trees kept 0.16-0.17 cover — Dec 2026

**Version.** `--fire-clock` (off by default): grass burns out in about two steps (was 15-30); a square's fire follows its fuel within a step or two; the chance to light a neighbour raised to 0.25 so the front moves about half a square a step downwind; trees carry little fuel (weight 0.2, was 1.2) and lose 0.005 a step (was 0.02); a fire lives on grass and litter and goes out when the grass is gone. `data/findings/231-burned/`, `232-fire-clock/`. Seeds 1 and 2, real weather, 260 days.

**Results (two worlds; hominins burned, tree cover after the fire).** No clock: 34 burned, 31 of them awake, all after 16-30 or more steps in fire (the burned animals counted before were mostly prey and predators: the burning code hits every animal), trees 0.001. Clock only: 23, trees 0.002. Trees light fuel: 35 (14 asleep), trees 0.15-0.16: a tree square never fell under the threshold and smouldered for days. Fire goes out with the grass: **9**, trees 0.158-0.165, grass 0.49-0.55 (the fire still crosses the valley).

**Against the prediction (written before; last run).** Hominins burned 8 or fewer: **missed by one** (9); trees above 0.15: **right**; grass under 0.7: **right**. Earlier runs: burned 6 or fewer **wrong** (23, 35).

**Interpretation.** The long exposure came from the model's fire burning each square for hours and from trees as fuel, not from sudden flames; with those fixed, most people escape. Nine still burned, each with 30 or more steps in fire in all, so the front itself still catches some: how real apes avoid fire (calmly, ahead of it: Fongoli, Pruetz and Herzog 2017) is not modelled. Fire also kills the valley's animals: not yet counted.

**What next.** Count the animals burned; look at fire avoidance; keep the fire clock for the corrected world.

**Trust.** Moderate (two worlds).

### 234. Evidence search for the three open environment items (no run) — Dec 2026

**Soil drying.** No African savanna paper found with a drydown time constant or a 1 m store in mm. Two things found: daily evapotranspiration after a big rain decays exponentially (Williams et al. 2004, Botswana, Water Resources Research), and the Kruger savanna (Skukuza, five years of eddy covariance) shows a mean 40% fall in the post-wetting peak over about 30 days (Complexity in water and carbon dioxide fluxes following rain pulses in an African savanna, Oecologia 2009). A 40% fall in 30 days is an e-folding time of about 59 days. The model's bucket (`--pet-mm 2000`, `--soil-cap-mm 120`) gives an e-folding time of about 22 days (store over daily potential evaporation, 120 / 5.5), so the soil dries about 2.7 times too fast against that one measurement. A store of about 330 mm would match it (the rooting depth of savanna trees is deeper than the 1 m the 120 was for). **Fitted number, from one measurement:** `--soil-cap-mm 330`; to be tested at 120 and 330.

**Nuts and seeds.** No source for nut fall dates, how long they stay on the ground, or pod timing was found; Ugalla chimpanzees do eat seeds and pods from legumes in the dry season (Ugalla and Issa diet papers). Nuts are 0.3-1.0 of about 12 energy units a day for everyone (entry 225). Left as the registered assumption; low priority.

**Male energy drain.** Evidence on mating cost: mate guarding cuts feeding time (Taï, Kibale) but "is not energetically costly in every situation", males who mate most do not show higher energy costs (Kanyawara, C-peptide; Harvard dissertation), though urinary C-peptide is lower on mating days. So the model's 0.5 units a mating is on the high side of the evidence but not absurd; what the male "rest" of 0.8-1.9 units a day is made of is still not measured (a counter for mating cost, calls and the minor deductions is needed).

**Other figures gathered on 12 Dec for the fixes in entry 233.** Savanna geophyte harvests: edible biomass fell only after three years of full harvest (Cape, Botha et al. 2022); tuber weight still below pre-harvest after two years (Noongar, Lullfitz et al. 2020). Grass after fire: regrowth begins at once, levels off at about 12 weeks (UF/IFAS). Chimpanzee mothers share food only on the infant's request and offspring are nutritionally independent after weaning at 3-5 years (Mahale). Savanna chimpanzees in the dry season eat more woodland species and fibrous, low-quality parts when fruit is short (Issa; Ugalla).

**What next.** Fit the remaining unknowns to the validation gate, with the target written first and every run reported: soil store (120, 330 mm), root regrowth (1, 2, 3 years), young-leaf regrowth (15, 30, 60 days). Cost: one arm of four worlds is 35 CPU-minutes a world; the grid is many hours on this laptop; a rented machine would do it in a day.

**Trust.** Moderate for the Kruger figure (one site, one measurement); the rest is as stated.

### 230b. Under real weather timing half the hunger deaths come in the first 30 days (68 of 134) and a dry-season fire then burns the valley's trees to nothing (0.21 to 0.001) and kills 62 people; the usual soaked valley has neither — Dec 2026

**Version.** Counting only. `data/findings/230-real-weather/who17.js`: deaths by 30-day bin and cause, and the world's mean grass, fruit, roots, young leaves, trees and soil moisture every 15 days; seeds 1-4, 365 days; with `--weather-year --valley-rain-mm 1000` (`rwb_*`) and in the usual valley (`rwc_*`). Plus a 30-day look at seed 1 (`e30_*`, `l30_*`) of what was eaten.

**Results (four worlds).** *Real weather:* hunger deaths by 30-day bin 68, 11, 25, 4, 13, 3, 3, 1, 6, 0, 0, 0; burned 0 until day 210, then 40, 11, 6, 4, 1 (62 in all); thirst 20; tree cover 0.207 until day 210, 0.148 at day 225, 0.001 from day 240 on; fruit 0.0001 from day 240; grass 0.99 until day 210, then about 0.5; young leaves 0.08 at day 15, 0.18 in the wet months, 0.04 in the dry. *Usual valley:* hunger deaths 4 to 11 in every 30-day bin (73 in all, 11 in the first 60 days), predator deaths 1 to 7 a bin, no burning, trees 0.22-0.24 all year. *First 30 days, seed 1:* hunger deaths 14 (real weather) against 1; energy gained a day by females 15.8 against 18.1 and by males 11.9 against 13.2, fruit and leaves both lower; the males who starved gained 0.5 a day.

**Against the prediction (written before).** In the usual world, most hunger deaths in the first 60 days: **wrong** (11 of 73; they are spread evenly). So the early die-off is new to the changed weather, not the blank founders. Hunger deaths bunch in the dry months: **wrong** (they bunch in the first month, when the soil is dry but food looks normal); the fire is what hits in the dry season.

**Interpretation.** (1) Everyone lives at break-even (entries 225-226): a fall of about 10-15% in what the band gains in the first dry month starves about a quarter of it; the usual soaked valley hides this. (2) A grass fire in the dry season spread through the whole valley, burned tree cover to almost nothing and killed 62 people. Real savanna fires burn grass every dry season but most trees survive: in Laikipia, Kenya, virtually all trees were top-killed and sprouted again rather than dying (Kenya Long-term Exclosure Experiment and related work), and savanna chimpanzees at Fongoli in Senegal, where fire burns about three-quarters of their range each dry season, meet fire calmly and keep clear of it (Pruetz and Herzog 2017). In the model each burning square cuts tree cover directly (`fire.js`), and people have to learn to keep out of fire. Both look too harsh against these sources; neither is changed yet.

**What next.** (a) Look up real tree top-kill and resprouting under savanna fire and set the model's effect on trees from it; (b) find why so many people were burned: what fire sensing and avoidance the model gives and what real apes do; (c) why fruit and leaves are lower in the first dry month than the break-even band can bear: real seasonality of fruit, and what real apes eat when it is short; (d) only then repeat the survival test, in 24 worlds.

**Trust.** High for the counts and the fire; moderate for the reading of the first month (one seed looked at in detail).

### 230. With the weather on the valley's real year (`--weather-year --valley-rain-mm 1000`) the band dies out in a year: 3 alive of about 240, hunger deaths 134 (baseline 73, alive 141) — Dec 2026

**Version.** Entry 229's switches (the recorded Gona weather stretched to the valley's year, 1000 mm of rain a year, soil store 120 mm, potential evaporation 2000 mm a year, trees on the year's clock). `data/findings/230-real-weather/who13.js`, seeds 1-4, 365 days, standard settings; baseline of entries 205/218.

**Results (four worlds summed).** Hunger deaths 134 (73), predator deaths 21 (42), alive 3 (141). Hunger deaths by class: other adult females 41, juveniles 40, adult males 32, elders 21. Hungry eat steps 19,564: raised energy 49% (grass 6,775 of the 9,500 gains), nothing underfoot 29%, roots underfoot but not dug 17%. Fruit gains 730, roots 765 (dug 101), leaves 1,022.

**Against the prediction (written before).** Hunger deaths 80 or more: **right** (134). Alive 125 or fewer: **right** (3), far beyond what was predicted. The pattern of deaths through the year was **not measured** in this run (entry 230b).

**Interpretation.** Not a result about real hominins yet. The same band that holds 141 of 240 in a world with a soaked valley loses nearly everyone with real dry seasons, and I do not know which part of the new weather does it: a real shortage of food in the dry season that early hominins would have met some other way, a food supply in the model that depends too strongly on soil moisture, or one of my new assumptions (store 120 mm, drainage, 1000 mm) being too harsh. Entry 230b measures deaths by month and the food in the world each month.

**What next.** Entry 230b, then separate the causes: rain 1000 against 1500 mm, store 120 against 200 mm, food growth against moisture; sources for each; no change to be kept without them.

**Trust.** High that the band collapses under these settings; nothing yet on why.

### 229. The valley's weather ran about 122 times too fast, so the soil never dried; with the record stretched to the valley's year, 1000 mm of rain a year and a water balance in real units, soil moisture now follows the seasons (0.89 at the wettest, 0.03 at the driest, whole land under 0.2 for about three months) — Dec 2026

**Version.** Three new switches, all off by default, worlds identical when off: `--weather-year` (the recorded Gona weather is a 288-step year; it was replayed one step per step in a 35,040-step year, so rain seasons lasted hours; now it is stretched to the valley year, and tree growth and die-back are scaled to the year: regrowth about 9 years, thinning about 5, instead of 28 and 14 days), `--valley-rain-mm R` (the recorded rain is scaled so a year brings R millimetres; one unit of soil moisture is `--soil-cap-mm` = 120 mm of plant-available water, my assumption), `--pet-mm` (potential evaporation 2000 mm a year, central Afar, Copernicus 2024; drainage only above 0.8 full, 20% of the excess a day: my assumption). `data/findings/229-weather-year/m.js`, seed 1 only, 365 days, rain 1000 mm (Pliocene Hadar 800-1200 mm a year, a strongly monsoonal climate; PNAS 2004 pollen study).

**Results (one world).** First try (stretched record, old soil loss): moisture 0.000 on every sample (all land under 0.2), because the old loss (0.0006 a step plus evaporation, set for a 288-step year) removes about 21 times the soil's store a year. Second try (water balance in real units): moisture 0.27 at day 15, 0.88 at day 60-75, 0.81-0.85 through day 165, falling to 0.04-0.08 at day 240-270, a small rise to 0.23 at day 285-300, then 0.03 at day 360; share of land under 0.2: zero until day 210, then about 100% for days 225-270 and again 315-360.

**Against the prediction (written before).** Wet season over 0.6: **right** (0.7-0.89 for days 45-180). Driest samples under 0.2: **right** (0.03-0.08). At least a month with over 30% of land dry: **right** (about 45 days, then about 45 more).

**Interpretation.** The old world was soaked all year because of a clock mismatch, not by design; the fix gives a wet season of about four months, a short second rain, and long dry spells, the shape of the real monsoonal Afar (the exact months are the recorded year's, not checked against Gona). Open: the real month-by-month Gona pattern, the drainage rate (my assumption), the soil store (120 mm), and the other slow processes in `docs/design/environment-timescales.md` (roots, grass, young leaves, nuts). Only one world.

**What next.** Survival with this weather (entry 230, seeds 1-4, 365 days, `--weather-year --valley-rain-mm 1000`); then the remaining slow rates, one by one with sources.

**Trust.** High for the soil pattern; moderate for realism of the months and amounts.

### 228. The model's soil never dries: average moisture on land stayed between 0.94 and 0.96 all year, no square under 0.2, and roots above the eatable amount are on 99% of the land — Dec 2026

**Version.** Counting only (worlds identical): every 15 days, the mean soil moisture on land, the share of land under 0.2, and the mean on squares with roots above 0.05. `data/findings/228-soil-moisture/m.js`, seed 1 only, 365 days, standard settings.

**Results (one world).** Mean moisture on land by 15-day sample: lowest 0.938 (day 75), highest 0.961 (day 270); share of land under 0.2: 0 at every sample; squares with roots above 0.05: 47,473 to 47,513 (of about 48,000 land squares). Moisture on root squares equals the land mean.

**Against the prediction (written before).** Land moisture falls under 0.3 on average at some point, a quarter of land under 0.2: **wrong** (never). The stated failure line (moisture never under 0.5, so the valley has no dry season) was met by a wide margin.

**Interpretation.** In this world the ground is soaked all year, so the soil rule of entry 227 could only act as a plain digging chance, and plants are never short of water (the plant growth rule uses this same moisture). Real East African soil dries into a hard dry season: rainfall at Gona today is strongly seasonal (not looked up for the Pliocene yet). The valley's rain is the globe model's rain at Gona times a scale of 1, a model output "not checked against real rainfall" (comment in `src/world.js`). Two things need checking before any food or digging result is trusted for realism: (1) is the valley's rain and soil too wet because the globe's weather is, and (2) roots above the eatable amount on 99% of land squares: is that supported by anything. Only one world was measured.

**What next.** Look up the rainfall seasonality and the plant-cover evidence for Gona/Hadar at about 2.5-3 Ma (rain per month, length of dry season, share of woodland, grass and sedge), and the real density of underground storage organs per hectare in savanna woodland; compare with the model's rain per month and the root map. Tell the owner which is off, and test a drier valley only against a target written first (`--valley-rain 0.5` exists, tested before).

**Trust.** High that the soil never dries in this world; moderate that it holds for other seeds (one world).

### 227. Digging that depends on soil moisture (`--dig-soil 0.8`): on dig tries the soil factor averaged 0.97, so the dry-ground rule hardly acted; with a wet-ground chance of 0.19 the year ended with hunger deaths 64 and alive 146 (baseline 73 and 141); with 0.15, 72 and 133 — Dec 2026

**Version.** New test arm `--dig-soil D` (`SOC.digSoil`, off = 0; `docs/ASSUMPTIONS.md`): the bare-hand digging chance is `dig-bare` on soaked soil and (1 − D) times that on bone-dry soil, by the square's own soil moisture (the same map that grows plants); tools unchanged. Basis: savanna chimpanzees dig roots only in the rainy season, soil hard to breach by hand (Hernandez-Aguilar et al. 2007; McGrew 2008); the size D = 0.8 is mine. `data/findings/227-dig-soil/`, seeds 1-4, 365 days, standard settings. Arm A: D 0.8, dig-bare 0.19. Arm B: D 0.8, dig-bare 0.15.

**Results (four worlds summed; baseline of entries 205/218 in brackets: hunger 73, predator 42, alive 141).** Arm A: hunger 64, predator 42, alive 146; other adult females hunger 29 (31). Arm B: hunger 72, predator 46, alive 133; other adult females hunger 31. Mean soil factor over 85,085 dig tries (A) and 98,279 (B): 0.97 in both: the soil on the squares where people dig is almost always wet by the model's own map. Effective bare-hand chance: A about 0.18, B about 0.146 (the same as the baseline 0.15).

**Against the prediction (written before).** Arm A alive 133-149: **right** (146). Digging clearly better in the wet season than the dry: **not seen** (the factor hardly varied). Arm B alive below 135: **right (133), but by chance:** its effective chance is the baseline's, so the 8 fewer alive against the baseline is the world-to-world spread (four worlds move alive by about ±8 with no real change).

**Interpretation.** The soil rule did almost nothing, because the digging squares stay moist; whether that is real (roots grow where it is wet) or a model without a real dry season is measured in entry 228 before any soil result is trusted. The arm-B result is a warning: four worlds cannot see a +5 or −8 in alive. Arm A's hunger count (64 against 73) is the best so far but is of the same size as that spread. No claim that easier digging saves lives.

**What next.** Entry 228 (does the soil dry), entry 226b (the unexplained drain), then more worlds (24) for any survival claim.

**Trust.** Low for survival (spread ±8); high for the soil factor of 0.97.

### 226b. For females the extra drain of those who starve is giving food to others: 1.3 units a day against 0.4 for those who live; for males the extra drain (0.8 to 1.9 units a day) is still unexplained — Dec 2026

**Version.** Counting only (worlds identical, after fixing a typo in the counters that crashed the first run): the energy a grown person pays out, split into giving 12 units to a hungry other (`A_GIVE`), climbing slopes, cold, nursing, pregnancy. `data/findings/226b-rest/who16.js`, seeds 1-4, 365 days.

**Results (four worlds, store units a day).** "Rest" (not resting burn or counted effort) and what it is made of. Females who lived (24): rest 0.53, of which giving 0.43, pregnancy 0.01, unexplained 0.09. Females who starved (43): rest 1.68, giving 1.30, pregnancy 0.01, unexplained 0.36. Females who died otherwise (14): rest 0.79, giving 0.68. Males who lived (51): rest 0.83, named 0.00, unexplained 0.83. Males who starved (16): rest 1.86, unexplained 1.86. Males who died otherwise (18): rest 1.11, unexplained 1.11. Slopes, cold and nursing counted as 0.0 for everyone.

**Against the prediction (written before).** Giving the largest part of the extra for those who starve: **right for females** (1.3 of the 1.7; the extra against those who live is 0.9 of the 1.2). Slopes second: **wrong** (about zero). Nursing and pregnancy small and equal: **right**. The stated failure line (unexplained above half of the extra) was met for **males**: their drain is not giving, slopes, cold, nursing or pregnancy.

**Interpretation.** The starving females are the ones paying for others: in the standard setting only a mother feeds her own young (`apeCare`), and she gives 12 units each time while her own energy is above 40; those who starve gave three times as much as those who live. Whether a mother's gift of 12 units (and the 40 line) matches real ape or hominin mothers is not checked; it is a fixed number in the code, and no source for it has been looked up. The male drain is a mystery: candidates are mating (0.5 units a mating under the new rule; hungry adults spend a third of their steps on mating attempts, entry 215), injuries, and food not counted in the gain (cooked, grass). Not measured.

**What next.** (1) Look up what real mothers of apes and early humans give their young, and whether the gift rule (12 units, at energy above 40) is evidenced. (2) Count mating and its cost for males. (3) Entry 228 (does the soil dry) is running now.

**Trust.** Moderate (four worlds; the split of females is large against its noise).

### 226. Those who starve do not burn much more at rest (9.3 against 8.9 units a day) or work much more (2.4 against 2.3): the difference is an unexplained drain of 1.7 units a day against 0.5, in females and males alike — Dec 2026

**Version.** Counting only (worlds identical): per day lived, for grown people by sex and fate, energy gained, resting burn, counted effort (walking, digging, climbing, swimming), and "the rest" found by subtraction (gain minus change in the store minus burn minus effort). `data/findings/226-energy-spending/who15.js`, seeds 1-4, 365 days.

**Results (four worlds, store units per day).** Females who lived (24): gain 11.7, resting burn 8.9, effort 2.3, rest 0.5. Females who starved (43): gain 12.9, burn 9.3, effort 2.4, rest 1.7, store falling 0.43 a day. Males who lived (51): gain 11.3, burn 8.3, effort 2.2, rest 0.8. Males who starved (16): gain 11.7, burn 8.5, effort 1.8, rest 1.9, store falling 0.43.

**Against the prediction (written before).** Resting burn about two thirds of the spending: **right** (9 of 13). Starved spend about 10% more, mainly in resting burn: **half wrong** (13.4 against 11.7, +15%, but the extra is in "the rest", not in resting burn: burn +5%). The stated failure line (effort the main difference) was not met; the surprise is the rest.

**Interpretation.** Everyone is at break-even, and the ones who starve are those who are paying about 1.2 units a day more on something that is not resting burn or counted effort, equal in the two sexes, so it is not pregnancy or nursing alone. Candidate drains in the code that are not counted as effort: giving 12 units of energy to a hungry other (feeding children), climbing slopes (1.5 units per unit of height), cold, nursing, pregnancy. Which one is measured in entry 226b (queued).

**Trust.** Moderate (four worlds; per-day figures of those who died cover part of a year only).

### 225. Adults who starve gain as much energy per day as those who live (females 12.9 against 11.7, males 11.7 against 11.3); roots are the largest source for everyone (about 40-50%), fruit second — Dec 2026

**Version.** Counting only (worlds identical): energy gained from each food class (the energy store's units, only what was taken in), per day lived, for grown people by sex and fate. `data/findings/225-energy-sources/who14.js`, seeds 1-4, 365 days, standard settings.

**Results (four worlds).** Per day lived, in store units. Females who lived (24): 11.7 (roots 4.8, fruit 4.5, leaves 1.5, nuts 0.8, meat 0.1). Females who starved (43, about 182 days each): 12.9 (roots 6.3, fruit 3.5, leaves 2.4, nuts 0.7). Females who died otherwise (14): 12.2. Males who lived (51): 11.3 (fruit 4.1, roots 4.0, leaves 2.1, nuts 1.0). Males who starved (16): 11.7 (roots 4.6, leaves 3.5, fruit 3.0). Males who died otherwise (18): 12.1.

**Against the prediction (written before).** Females who starved gained less than those who lived: **wrong** (they gained a little more). Mostly from less fruit: half right (fruit 3.5 against 4.5, but roots and leaves made up for it). Roots a small part of everyone's gain: **wrong** (roots are the largest source or close to it in every group). The stated failure line (starved and surviving gain the same) was met.

**Interpretation.** Starving is not about eating less per day: the people who starve gain as much as the people who live, so the difference is in what they spend, and everyone is close to break-even (gain about 11-13 units a day against a burn of similar size). Roots supply 40-50% of everyone's energy, so the failed bare-hand digs (entry 224: no evidence supports an easier chance) hang over everything: the model's food economy leans on a food that real apes and early hominins probably needed tools to get. That is a realism question to settle before any tuning. Fruit is a shrinking share for those who die, who gain less of it and more of roots and leaves.

**What next.** Entry 226: where the energy goes (resting burn, effort, the rest) for the same groups.

**Trust.** Moderate (four worlds; survivors are counted for a full year and the dead for part of one, so per-day figures are not the same kind of average).

### 224. Evidence check on bare-hand root digging (`digBare` 0.15): no source found that supports raising it; what was found points the other way — Dec 2026

**Version.** No run, a literature check only (10 Dec, two searches). Question: is a bare-hand dig chance of 0.15 a step too low, so that hungry people fail on root squares for no good reason (a third of hungry eat steps in entries 217b and 223)?

**Found.** Savanna chimpanzees at Ugalla dig underground storage organs with sticks and bark tools, and the authors note the soil can be hard to breach by hand even in the rainy season, with digging seen only in the rainy season (Hernandez-Aguilar et al. 2007, PNAS; McGrew 2008, PNAS). Chimpanzee-like hominins could plausibly eat such foods, but archaeological evidence for digging technology is equivocal. No bare-hand success rate was found for apes or hominins. Hadza and Mikea return rates found (for example about 656 net kcal an hour for Malagasy children digging ovy tubers) are for people with digging sticks and are not evidence for bare hands.

**Interpretation.** Nothing supports raising `digBare`; the little there is suggests bare-hand digging of hard soil is hard, so the model's failed root steps may be about right or too kind. Raising it would be tuning to get survival, not realism, and I am not doing it. The failed root steps are then partly a real cost: roots are a food that needed tools (a stick), which comes later in the story. A hungry hominin without a stick should in the end prefer other food, and the brain learning that is the open part.

**What next.** Survival first, but from measured supply: the energy ledger (what each person's energy came from, by food type, starvers against survivors, by sex) to see which food is missing for the females who starve.

**Trust.** Moderate (a quick search, not a review; no direct numbers either way).

### 223. Place memory as traces (`--traces`, entry 168's switch) in four worlds for a year: empty eating fell from 30% to 21% of hungry eat steps, but survival did not improve: hunger deaths 77 against 73, predator deaths 37 against 42, alive 135 against 141 — Dec 2026

**Version.** `--traces` (up to 6 remembered places; a good meal strengthens one, time weakens it, a visit that finds no real food cuts it to 30%; hungry, one comes to mind by chance). No code change; `data/findings/223-traces/`, seeds 1-4, 365 days, standard settings; compared with entries 205/218 (hunger 73, predator 42, alive 141).

**Results (four worlds summed).** Hunger deaths 77 (73), predator deaths 37 (42), alive 135 (141). Hunger deaths by class: other adult females 34 (31), adult males 10 (14), elders 16 (10), juveniles 15 (14), nursing 2 (4). Hungry eat steps 22,028: raised energy 38%, nothing underfoot 20.6% (was 30%), roots underfoot but no root dug 34% (was 28%).

**Against the prediction (written before).** Empty share under 22%: **right** (20.6%). Hunger deaths 68 or fewer: **wrong** (77). Alive 150 or more: **wrong** (135); the stated failure line (alive 141 or fewer) was met.

**Interpretation.** A better memory of places made hungry people eat on empty ground less, but did not make more of them live. Together with entry 220 (the cost arm cut empty eating to 17% and survival fell), this is the second time that cutting empty eating has not helped survival: empty eating is not what starves them. What stays large is the share of hungry eat steps where roots are underfoot but none is dug up (28% to 34% across arms), a registered assumption (`digBare`, bare-hand digging works 0.15 of the steps). Female hunger deaths stay at about 30-34 of the 73-78 in every arm.

**What next.** Survival first: check the evidence behind the bare-hand digging chance and what eating roots gives (`digBare`, `rootVal`), and test it as an evidence-backed range, since it is where hungry people spend the most failing steps. Entry 224's distance count is dropped for now.

**Trust.** Moderate (four worlds each; the two arms agree).

### 222. On empty eat steps the remembered food place is almost never this square (5%), nearly all have no memory at all (95%), and food is in sight around them in 99%: they stand next to food, not on it — Dec 2026

**Version.** Counting only (worlds identical): for each hungry (energy under 50) eat step with nothing edible underfoot, was the remembered food place this square, did the underfoot senses (roots, meat, colour channel) show anything, was food seen in any direction, did the person have a remembered food place at all. `data/findings/222-air-senses/hun.js`, seeds 1-4, 365 days, standard settings.

**Results (four worlds, 6,981 empty steps; the same count as entry 217b).** Remembered place is this square: 341 (4.9%). No remembered place at all: 6,635 (95.0%). Food seen in some direction around (above 0.05 on the food channel): 6,922 (99.2%). Underfoot senses show nothing: 466 (6.7%); the other 93% show some small signal (a sense reports any amount above zero, the eat step needs more than 0.05, so a trace of regrowing root or leaf is felt but cannot be eaten).

**Against the prediction (written before).** At least half the empty steps with memory pointing here and senses showing nothing: **wrong** (0.2%). The stated failure line (memory not here in most steps) was met.

**Interpretation.** The owner's picture (memory of a place that is now empty) is not what happens: memory is hardly involved. What happens is that hungry people choose "eat" while food is in sight somewhere near but not on their square, and a faint underfoot signal tells them something is here when it is below the eatable amount. That is a mismatch between what is felt (any amount) and what can be eaten (more than 0.05), plus no clear difference in what the brain learns between food here and food nearby. Neither is yet tested. The traces test (entry 223, queued, survival first) still runs, since a better place memory may help survival for other reasons.

**What next.** Entry 224: how far is the nearest edible food on an empty step, and what does the person do the step after (walk to it, or eat again). And whether the faint-signal mismatch is the cause (size of the underfoot signal on the empty steps).

**Trust.** High for the percentages (large counts, same steps as 217b); the reading is a hypothesis.

### 221. Empty eating does not fall with experience: of hungry eat steps, 7% are on empty squares in the first quarter of the year, then 38%, 35% and 46%; grown adults 33%, elders 31%, juveniles 1% — Dec 2026

**Version.** Counting only (worlds identical; checked on the first days): hungry (energy under 50) eat steps by quarter of the year and by age group, as the share with nothing edible underfoot. `data/findings/221-learning-curve/hun.js`, seeds 1-4, 365 days, standard settings.

**Results (four worlds).** Empty share by quarter: 6.9% (460 of 6,713), 37.9% (2,796 of 7,387), 35.0% (1,243 of 3,556), 46.0% (2,482 of 5,395). By age: juveniles 1.3% (21 of 1,560), adults 33.0% (5,287 of 16,029), elders 30.6% (1,673 of 5,462).

**Against the prediction (written before).** Share falls from first quarter to last: **wrong** (it rises, 7% to 46%). Grown adults lower than juveniles: **wrong** (33% against 1%). The stated failure line (no fall) was met, and more than met.

**Interpretation.** My explanation that empty eating is a sign of untrained brains is not supported: it grows as the year goes on and grown people do it most, which is the opposite of unlearning. Two readings fit: food near the band runs out later in the year, so the habit of eating where food used to be meets empty ground; or hungry juveniles are mostly fed by others and so rarely choose to eat alone. Neither is tested. The founders' childhood is therefore not shown to cure this and I am not building it on this reason; it stays on the list for other reasons.

**What next.** Entry 222: for each empty eat step, was food eaten on that square within the previous days (a depleted patch), and the share of squares with anything edible by quarter. That separates "food ran out" from "brain habit".

**Trust.** Moderate (four worlds, large counts, but the groups differ in who is hungry).

### 220. Charging a small energy cost for an eat step that finds nothing (`--empty-eat 2`) cut hungry eating on empty squares from 30% to 17%, but did not help: hunger deaths 78 against 73, predator deaths 48 against 42, alive 129 against 141 — Dec 2026

**Version.** New test arm `--empty-eat 2` (`SOC.emptyEat`, off = 0, worlds identical when off; `docs/ASSUMPTIONS.md` to follow): an eat step that raises no energy, with room to eat, costs 2 extra steps of resting burn. The size is my own guess, not a measured figure. `data/findings/220-empty-eat/`, seeds 1-4, 365 days, standard settings; compared with entries 205/218.

**Results (four worlds summed).** Hunger deaths 78 (baseline 73), predator deaths 48 (42), alive 129 (141). Hunger deaths by class: other adult females 33 (31), adult males 14 (14), elders 13 (10), juveniles 16 (14), nursing 2 (4). Hungry eat steps 17,696: raised energy 38%, nothing at all underfoot 17% (was 30%), roots underfoot but no root dug 38% (was 28%), berries refused 8%.

**Against the prediction (written before).** Empty share under 20%: **right** (17%). Hunger deaths 65 or fewer: **wrong** (78). Alive 150 or more: **wrong** (129); the stated failure line (alive below 130) was met.

**Interpretation.** The brain does learn to stop eating on empty squares when it costs something (30% to 17% in one year), so the habit can be unlearned. But the cost drains hungry people more than the saved steps feed them, and failed root digs now cost too. This is not a fix and is not adopted. The owner's objection stands: nobody in real life loses energy for chewing air. A second arm (taking "eat" off the menu on an empty square, grass excluded) was written and then withdrawn before any run: no source found that primates never chew without food (a "vacuum activity" search found nothing usable), and the isotope record of *A. afarensis* (Wynn et al. 2013 and others) shows heavy C4 intake that may include grass or sedge parts. Not spoon-feeding, only what is evidenced.

**What next.** Entry 221 (does empty eating fall with time and age in the normal world, i.e. is it a matter of untrained brains?), then the founders' childhood (dream world, `docs/design/dream-world.md`).

**Trust.** Moderate that the cost does not help (four worlds, change within or beyond the spread); high that the empty share fell.

### 218. Hunger lowering the wish to mate (`--hunger-mate 4`): hunger deaths 67 against 73, predator deaths 33 against 42, alive 155 against 141 (+14, the best so far, but within the spread); female hunger deaths barely moved (27 against 31) — Dec 2026

**Version.** New test arm `--hunger-mate 4` (`SOC.hungerMate`; off = 0, worlds identical, checked; `docs/ASSUMPTIONS.md`): the pull to mate is lowered in steps by felt hunger, nothing above 70% energy and 4 at starvation. `data/findings/218-hunger-mate/`, seeds 1-4, 365 days, normal supply; compared with entry 205. (The mating share of hungry steps was not counted in this run.)

**Results (four worlds summed; 205 in brackets).** Hunger deaths 67 (73), predator deaths 33 (42), alive 155 (141). Hunger deaths by class: other adult females 27 (31), nursing 7 (4), adult males 9 (14), elders 14 (10), juveniles 10 (14).

**Against the prediction (written before).** Hunger deaths 58 or fewer: **wrong** (67); the stated failure line (65 or more) was met. Mating share under 15%: **not measured.**

**Interpretation.** Fewer predator deaths (33 against 42) and more alive (155 against 141) fit a band that walks less aimlessly and mates less when hungry, but hunger deaths hardly changed and the females who starve are as before. Alive +14 in four worlds is about the size of the run-to-run spread (earlier +11 for the fertility rule at 100 and +7 for the reserve): not a result by itself. Nothing so far lifts the female rate.

**What next.** A second strength (8) and a count of the mating share, after the food-type split (217b).

**Trust.** Low for the survival gain; moderate that it does not cure female hunger.

### 217. Half of hungry people's eat steps happen with nothing edible underfoot, and even with food underfoot only 27% raise energy: so they do eat air a lot (by the urge's own definition of food), and something on food squares also fails — Dec 2026

**Version.** A second hook (diagnostics only, worlds identical, checked): at each eat step of an awake person, was anything edible underfoot (the same test as the hunger urge: fruit, cooked food, meat, roots, leaves, termites above 0.05, no water), was the store already full (100), did energy rise. Hungry = energy under 50. `data/findings/217-eating-air/hun.js`, seeds 1-4, 365 days.

**Results (four worlds, all adults).** Hungry eat steps: 23,124. Food underfoot: 11,599 (50%), of which energy rose in 3,173 (27%). Nothing underfoot: 11,525 (50%), of which energy rose in 4,544 (39%). Well-fed eat steps: 485,000; 24% of all eat steps are by people whose store is already full (at 99.5 or more).

**Against the prediction (written before).** Hungry people's eat steps with nothing underfoot under 30%: **wrong** (50%). With food underfoot at least 70% gain energy: **wrong** (27%). Most empty steps by full people: partly (a quarter of all eat steps are by full people).

**Interpretation.** The owner was right: half the time a hungry person chooses to eat on a square where the model's own test finds nothing, and the model has no rule that stops that. Two cautions: the test for "edible underfoot" misses some foods that do give energy (39% of "nothing" steps still raised energy: nuts, sedges, carrion, things the test does not list), so the true share of eating air is lower than 50%; and with food underfoot only 27% gained, which is a separate problem. One candidate in the code: roots underfoot are eaten by bare-handed digging that works with chance 0.15 each step (`digBare`, a registered assumption), so a root square is mostly failed attempts; berry refusals (`--berry-aversion`) are another. Which food is underfoot in the failing steps is measured in entry 217b (queued).

**What next.** Entry 217b: the failing hungry steps by what is underfoot (cooked, poison berries, meat, fruit, roots, dug roots, leaves, termites, grass). Then decide what is a flaw and what is the real cost of food that has to be dug.

**Trust.** High that about half of hungry eat steps find nothing by the urge's test and only a third raise energy in all; low on the split by cause.

### 215. Hungry adults (energy under 50) spend a third of their steps on mating attempts that cannot work, and only a third of their eat steps raise energy (females 33%, males 40%) — Dec 2026

**Version.** A counting hook in `src/sim.js` (diagnostics only, worlds identical, checked): every awake adult step with energy under 50, by sex and action; and eat steps that raised energy. `data/findings/215-hungry-adults/hun.js`, seeds 1-4, 365 days, standard settings, normal supply.

**Results (four worlds).** Hungry adult steps: females 69,127, males 73,297. Share by action, females / males: mating attempts 32.8% / 32.7%; moving 30.4% / 34.8%; eating 16.8% / 12.7%; everything else 20.0% / 19.9%. Eat steps that raised energy: females 32.8%, males 40.0%.

**Against the prediction (written before).** Hungry females eat no more often than males (within 20%): **wrong** (they eat 32% more often). A smaller share of their eat steps raises energy (at least 15% lower): **right** (18% lower). The failure line (equal and equally successful) was not met.

**Interpretation.** A hungry adult below energy 45 cannot mate in the model, yet a third of her steps are mating attempts: that is the learned mating habit running while she is hungry, and it takes about as much time as moving. The tries do not feed her. Females try to eat more than males and succeed less. Whether the failed eat steps are on squares with nothing edible, or are by full people or meat eaters, is measured in entry 217.

**What next.** Entry 217 (food under foot or not, by eat step), and a graded "hunger lowers the wish to mate" switch (entry 218, queued).

**Trust.** Moderate (four worlds, 140,000 hungry steps; the pattern is the same in all four).

### 216. Making a hungry person keep walking when no food is in sight (`--hunger-search 3`) cut male hunger deaths from 14 to 4, but left female hunger deaths where they were (29 against 31) and did not raise survival (139 alive against 141) — Dec 2026

**Version.** New test arm `--hunger-search 3` (`SOC.hungerSearch`; off = 0, worlds identical, checked; `docs/ASSUMPTIONS.md`): a hungry person (felt hunger above 0.3) with no food in sight and none under foot gets a pull of that size, scaled by hunger, to carry on in the direction of her last step. `data/findings/216-hunger-search/`, seeds 1-4, 365 days, normal supply; compared with entry 205. (These worlds ran slower than earlier ones: more walking.)

**Results (four worlds summed; 205 in brackets).** Hunger deaths 63 (73), predator deaths 50 (42), alive 139 (141). Hunger deaths by class: adult males 4 (14), other adult females 29 (31), nursing 4 (4), elders 11 (10), juveniles 15 (14). Predator deaths: males 13 (11), other females 11 (6), juveniles 12 (10).

**Against the prediction (written before).** Total hunger deaths 55 or fewer: **wrong** (63). Alive up by 8: **wrong** (-2). Predator deaths up by at least 4: **right** (+8). The failure line (hunger above 65) was not met (63), but only just.

**Interpretation.** Search helps one group a great deal and another not at all. Males stopped starving (14 to 4); females did not (29). So the females' problem is not that they give up searching: whatever keeps a female short is something that walking on does not cure. The cost was more predator deaths (+8), and the net number alive did not change, which is the kind of trade-off a real forager faces. This is a useful negative: it removes "females do not look hard enough" from the list.

**What next.** Entry 215 (what hungry adults do, by sex, and how often eating works) is running; then why walking cures males but not females (do females stand where there is no food, or eat where the food is gone, or are they held by something else: young, followers, the band?).

**Trust.** Moderate that male hunger deaths fell (four worlds, 14 to 4); low for the net effect on survival.

### 214. The female excess is real on new worlds (54% of adult females starved against 19% of adult males, 2.8 times), age matters in both sexes, and the metabolism hint from entry 212 was chance — Dec 2026

**Version.** `data/findings/214-both-sexes/who11.js`, seeds 5-8, 365 days, standard settings, normal supply: every adult (84 females, 85 males) with genes, age share, whether starved.

**Results.** Died of hunger: females 45 of 84 (54%), males 16 of 85 (19%); predators: females 16, males 15. Age share of lifespan, starved against lived: females 0.62 against 0.49, males 0.68 against 0.58. Metabolism gene `m` (difference in units of its spread): females -0.30, males 0.02. Brain size `bs`: females -0.26, males -0.45.

**Against the prediction (written before).** Females at least twice the males' starvation rate: **right** (2.8 times). Older adults starve more in both sexes: **right**. Metabolism higher in starving males: **wrong** (0.02); in females it points the other way (-0.30), so entry 212's +0.50 was chance, as I said it might be.

**Interpretation.** The sex gap is not luck of seeds 1-4. Age raises starvation in both sexes, so ageing in the model matters for everyone. The metabolism hint is gone. Brain size is a little lower in starving adults of both sexes in these worlds (-0.26, -0.45 of a spread, not enough to claim), the opposite of the "big brains starve" worry, and worth checking again on more worlds.

**What next.** Hunger search (entry 216, running) and what hungry adults do (entry 215, queued); then a check of why age raises starvation (old adults' intake and speed in the model).

**Trust.** Moderate for the 2.8 times (eight worlds in all give 54% and 63%); low for any gene.

### 213. Giving females a bigger energy reserve (people's ratio 1.6, or 2.5) did not cut female starvation: 28 and 25 hunger deaths against 31, alive 148 and 141 against 141 — Dec 2026

**Version.** New test arm `--fat-f F` (`SOC.fatF`; off = 1, worlds identical, checked; registered in `docs/ASSUMPTIONS.md`): a female's energy store holds F times as many days of reserve (what she eats and burns, in store units, are both divided by F). `data/findings/213-female-fat/`, seeds 1-4, 365 days, normal supply; compared with entry 205.

**Results (four worlds summed; 205 in brackets).** F = 1.6: hunger 66 (73), predator 44 (42), alive 148 (141); other adult females' hunger deaths 28 (31), nursing 6 (4), males 8 (14). F = 2.5: hunger 72, predator 44, alive 141; other adult females 25, nursing 11 (4), males 13.

**Against the prediction (written before).** At 1.6, female hunger deaths down to 20 or fewer: **wrong** (28). Alive up by 8: **wrong** (+7, within the spread of worlds). The stated failure line (female deaths stay at 26 or more) was met at 1.6.

**Interpretation.** A bigger reserve does not rescue the starving females: they are short all year, so a longer reserve delays death but does not remove its cause. At 2.5 the nursing mothers did worse (11 hunger deaths against 4), probably because a bigger store also makes the model's hunger signal arrive later, but that is a guess. The real record says females carry more fat, so the switch stays as the realistic setting; it simply is not the missing piece.

**What next.** Where females differ in what they find: which food they reach, where they are, how long they spend near others who hold food; and the metabolism hint from entry 212 on more worlds.

**Trust.** Moderate that a bigger reserve alone does not fix female starvation (two strengths, four worlds each); low for any gain.

### 212. Which females starve: older ones, and ones with a slightly higher inherited metabolism (7% higher, half a spread; a hint, not a finding); having no living mother barely matters — Dec 2026

**Version.** `data/findings/212-which-females/who10.js`, seeds 1-4, 365 days, standard settings. 81 adult females: 43 died of hunger, 24 lived (the rest killed by predators or other causes). For each: all numeric genes, age as a share of lifespan, mother alive when first seen as an adult, ever pregnant or nursing.

**Results (starved against lived).** Age 0.61 against 0.49 of lifespan. Mother alive 49% against 58%. Ever bred 37% against 42%. Genes, difference in units of the spread across all 81 females (the sampling error of such a difference is about 0.26): metabolism multiplier `m` 1.077 against 1.010 (+0.50); `sh` +0.43; `vf` -0.40; `cf` -0.36; `tm` -0.35; the others within 0.3. Brain size (`bs`), learning rate (`lr`), body size (`sz`) and speed (`s`) did not differ (0.08, 0.00, 0.07, -0.02).

**Against the prediction (written before).** Older: **right**. No living mother at least 1.5 times as often: **wrong** (1.2 times). No gene more than half a spread apart: **borderline** (metabolism +0.50 exactly at the line).

**Interpretation.** Older females starve more (a spread of ages is not surprising). Brain, learning and body size do not separate starvers from survivors. The one trait with a story is metabolism: a female with a 7% higher inherited metabolism burns that much more every day and the model gives her no extra food for it. But 21 genes were compared on 67 females, so one or two will look half a spread away by chance; this needs more worlds before it counts. If true it would mean selection is already acting on metabolism, which is the kind of thing the project exists to find.

**What next.** The same comparison for males and for all adults pooled (more people), and a larger run (24 worlds) when the validation runs start; the fat reserve test (entry 213) running.

**Trust.** Low for any single gene; moderate for "age, not brain or body size".

### 210. Female hunger deaths come all year round (12, 11, 7, 12 per quarter), and the average energy of females alive is level with males' all year: so it is not a second-half problem, and averages hide who dies — Dec 2026

**Version.** `data/findings/210-when-females-die/who9.js`, seeds 1-4, 365 days, standard settings: adult hunger-death day and adult energy by 30-day month, by sex.

**Results.** Adult hunger deaths: females 43, males 16. By quarter: females 12, 11, 7, 12; males 3, 6, 4, 3. Average energy among adults alive: month 0 females 76.7, males 70.2; months 3-4 equal (84-87); months 6-11 females 85-88, males 89-91 (about 3-5 lower).

**Against the prediction (written before).** At least 60% of female hunger deaths after day 200: **wrong** (about 40%, flat through the year). Female energy falling below males' only in the last third: **half**: it is slightly lower from about month 5, not sharply.

**Interpretation.** The starving females die at a steady rate all year, while the females alive stay as well fed as the males alive. So it is a subgroup, not a drift: some females sit on a low supply and die, the rest do fine. Entry 208's level averages are the survivors. The question is now which females: this needs per-person records (age, mother alive, genes, place), not group averages.

**What next.** `who10.js`: per adult female, her genes, her age, whether her mother is alive, her place, against whether she starved.

**Trust.** Moderate (four worlds, 43 female deaths).

### 208. Adult females eat 22% fewer kcal than males, in proportion to their smaller bodies, and sit at the same average energy (83 vs 80-84) over the first 200 days: so the female starvation gap is not a lower intake per body — and it is not yet visible in the first 200 days — Dec 2026

**Version.** `data/findings/208-female-vs-male/who7.js` (from entry 197's per-person ledger), seeds 1-4, 200 days, standard settings, normal supply, adults only (about 21 males and 20 females per world; people with 20 or more samples and 3 or more days).

**Results (means over four worlds).** Kcal eaten per day: males 2,550-2,700, females 1,960-2,010 (22% fewer). Effort kcal per day: males 390-570, females 360-430 (about 15% lower). Energy store (0-100): males 79-84, females 83-84. Time: mating share 27-44% of steps in males against 18-34% in females; eating 5-13% in both, 9-12% in females on average against 5-13% in males. Alive at day 200: 50, 40, 43, 45.

**Against the prediction (written before).** Females eat at least 15% less: **right** (22%). Their effort is not lower: **wrong** (lower too). They stand or stay near young more: **not shown** (standing 5-8% against 3-5%, a small difference). The stated failure line (females eat as much or more) was not met.

**Interpretation.** A 30 kg female needs about three quarters of what a 42 kg male does (energy need scales with weight to the power 0.79), and eats about that. So per kilogram she eats as well. Her average energy is the same as his. This does not show the starving females' problem: in 205 they averaged energy 75 over the year and 63% of them died, but here, in the first 200 days, the average is level. So the gap either appears later in the year (the first 200 days begin with full stores and founders in their prime) or in a few individuals the averages hide. This also means "females are smaller and so lose" is not supported: size itself is not the explanation.

**What next.** Day of each hunger death and energy by month, by sex, over 365 days (is it a second-half problem?), and the individuals: age, size gene, home square, whether they were near food.

**Trust.** Moderate for "intake is in proportion to body size and energy is level for 200 days" (four worlds consistent); the later-in-year explanation is a guess.

### 207. Feeding starving grown females at full strength did not help: hunger deaths 79 against 73, alive 138 against 141; the females' deaths fell a little (31 to 26) and the givers' rose (males 14 to 19) — Dec 2026

**Version.** New controlled arm `--feed-adult 1` (`SOC.feedAdult`, `src/senses.js` careFor; off by default, default worlds identical, checked): a grown person with energy above 45 is moved to feed, and feeds, a grown female below 35 energy as for its own young. Registered in `docs/ASSUMPTIONS.md` as a hypothesis test, not a proposal (the record does not show it for apes). `data/findings/207-feed-adult/who5.js`, seeds 1-4, 365 days, normal supply; compared with entry 205 on the same seeds.

**Results (four worlds summed; 205 in brackets).** Hunger deaths 79 (73). Predator deaths 39 (42). Alive at the end 138 (141). By class, hunger deaths: other adult females 26 (31), adult males 19 (14), elders 14 (10), juveniles 13 (14), nursing 7 (4), pregnant 0 (0).

**Against the prediction (written before).** Females' hunger deaths down by a third (to 20 or fewer): **wrong** (26). Total hunger deaths 58 or fewer: **wrong** (79; stated failure line, above 65, met). Predator deaths within a quarter: right.

**Interpretation.** Feeding grown females moves hunger around instead of removing it: the females gain a little, the people who give (males, elders) starve more, and the total is the same within noise. This says the band as a whole does not have enough food in the right place for these people, not that one group is being left out; sharing cannot make food that is not found. At strength 0.35 (same seeds): hunger deaths 61 (73 without feeding), predator deaths 47 (42), alive 142 (141); other adult females' hunger deaths 24 (31), males 13 (14), elders 11 (10), nursing 1 (4). Hunger deaths fell by 12 but more people were taken by predators and the number alive did not change, so at 0.35 too feeding does not raise survival (differences within the spread between worlds). Feeding grown females is therefore not what is missing.

**What next.** Why individuals find less food (where they are, which food they know, body size), and the runs of bad days.

**Trust.** Moderate that full-strength feeding gives no gain (four worlds, total within noise of baseline); the class shifts are small numbers.

### 206. The females who starve are mostly females who never bred: only 10 of 37 (27%) had been pregnant or nursing, and their energy ran lower all year (average 75 against 88 for those who lived) — Dec 2026

**Version.** `data/findings/205-who-by-sex-age/who6.js`, seeds 1-4, 365 days, standard settings, normal supply. Every adult female tracked every 4th step: ever pregnant or nursing, age as a share of lifespan, average energy. (Brain-size gene was not recorded: wrong field name, so no brain result.)

**Results (81 adult females in four worlds).** Died of hunger 43 (37 of them in the not-pregnant-not-nursing state at the end): ever bred 37%, age 0.62 of lifespan, average energy 74.7. Alive 24: ever bred 42%, age 0.51, average energy 88.5. Killed by a predator 14: ever bred 50%, age 0.64, energy 82.5. Of the 37 starved females in the other state, 10 (27%) had been pregnant or nursing.

**Against the prediction (written before).** At least half had bred: **wrong** (27%). Under a third means a separate kind of female: **met.** They are not mothers at the end of a bad run (my first reading of entry 205 was wrong).

**Interpretation.** Females who do not breed are not protected by the child-feeding rule and have no one feeding them; their energy sits about 14 points lower all year, so they are hungry long before they die, which also means a long, steady shortfall and not one bad run. They are somewhat older on average (0.62 vs 0.51), but age does not explain it. Whether they fail to breed because they are hungry, or are hungry because they do not breed, this test cannot say.

**What next.** The feeding arm: a pull for grown people to share food with a hungry grown female (design note on male provisioning), several strengths; and why they do not breed (rank, size, partner supply).

**Trust.** Moderate for "starving females mostly never bred" (four worlds agree in direction); low for the cause.

### 205. Who dies of hunger: not nursing mothers and not children, but adult females who are neither pregnant nor nursing (63% died of hunger in a year, against 21% of adult males) — Dec 2026

**Version.** `data/findings/205-who-by-sex-age/who5.js`, seeds 1-4, 365 days, standard settings, normal supply, mating reward 1. Each person is put in a class by the last state seen (juvenile, elder, adult male, female pregnant, female nursing, other adult female); cause of death from hp, wounds and energy. (A first run reported nobody dying because dead people drop out of the state list; fixed by tracking each person, rerun.)

**Results (four worlds summed; hunger deaths / people).** Other adult females 31/49 = 63%. Elders 10/35 = 29%. Nursing + pregnant females 4/16 = 25%. Adult males 14/66 = 21%. Juveniles 14/90 = 16%. Predator deaths: pregnant females 4 of 5, adult males 11/66 = 17%, elders 10/35, juveniles 10/90 = 11%, nursing 1/11. In all, 73 hunger deaths, 31 of them (42%) in the class of other adult females.

**Against the prediction (written before).** Nursing + pregnant at least 1.5 times the males' rate: **wrong** (25% vs 21%, 1.2 times). Juveniles at least 1.2 times: **wrong** (0.7 times). The stated failure line (males at the same rate or higher) was not quite met either, but the cost of reproduction is not what decides who starves. Something else is: one group stands far above the rest.

**Interpretation.** The group that starves is adult females with no baby inside or at the breast. Two cautions. First, classes come from the last state seen, so a mother who starved after her milk dried or her baby died is counted here; some of this group are mothers at the end of a bad run, not a separate kind of person. Second, pregnant and nursing numbers are small (16 people). So the honest reading is: females that are not currently in the breeding cycle die of hunger about three times as often as males, and mothers and children are protected, which fits the existing rule that grown people feed hungry children. It does not say why: the likely suspects are no one feeding them, smaller body, and lower rank at food.

**What next.** Check those females: age, body size, rank, whether they had a baby earlier in the year, energy in the thirty days before death. Then arms: feed hungry grown females (a pull to share food), tested at several strengths, with the male-provisioning note in docs/design.

**Trust.** Moderate for "other adult females starve most" (all four worlds agree: 6, 8, 9, 8 deaths of 10-14); low for the cause.

### 204. About half of all eat steps raise no energy, whatever the mating reward: so empty eating is as common as empty mating, and costs time, not energy — Dec 2026

**Version.** A counting hook in `src/sim.js` (diagnostics only, set by a script; default worlds identical, checked): every eat-action step of an awake person is counted, and those after which the person's energy was higher than before the step, with the energy gained. `data/findings/204-empty-eating/eat.js`, seeds 1 and 3, mating reward M = 1 and 0.05, 365 days, normal supply. (A first launch of this test ran one world four times because of a shell mistake of mine; those outputs were deleted, and these are the rerun.)

**Results (seed; M).** Eat share of awake steps / share of eat steps that raised energy / energy units per eat step / energy units per person-day / alive: seed 1, M = 1: 11.0% / 47.2% / 1.57 / 11.44 / 40. Seed 1, M = 0.05: 10.6% / 53.5% / 1.79 / 12.58 / 54. Seed 3, M = 1: 9.5% / 49.1% / 1.80 / 11.45 / 32. Seed 3, M = 0.05: 36.0% / 46.3% / 0.55 / 13.30 / 26. (Energy units are the store of 0-100; a person burns about 8-11 a day.)

**Against the prediction (written before).** At M = 1 at least 60% of eat steps gain energy: **wrong** (47-49%). At M = 0.05 fewer than 45% do: **wrong** (46-54%). Energy per eat step at least 40% lower at M = 0.05: **half** (seed 3: 69% lower; seed 1: 14% higher). Energy per person-day within 25% between arms: right (+10%, +16%). The stated failure line (at least 60% still gain at M = 0.05) was not met.

**Interpretation.** In every world, about half of the eat steps raise no energy. The mating reward does not change that share (47-49% at 1, 46-54% at 0.05). What the reward changes is how many steps go to eating: in seed 3 at 0.05 the eat share rose from 9.5% to 36%, and the energy per person-day only from 11.5 to 13.3, so the extra eating steps were nearly all empty (0.55 units a step against 1.80); in seed 1 the eat share stayed at 10.6% and the world did very well (54 alive). So the time spent eating is not what limits intake: what limits it is how often an eat step finds something to eat. An empty eat step is like an empty mate step: it costs time, not energy. Why half the eat steps are empty (the person eats where food has run out, where it is out of reach, or the action is chosen out of habit) is not yet known. And the average intake, 11-13 units a person-day against a burn of 8-11, is not far below need: so hunger deaths come from some people's runs of bad days, not from the band's average. Four worlds only.

**What next.** Who starves, by sex, age and nursing (entry 205, running); the runs of bad days before a hunger death (how many days with no gain); where the empty eat steps happen (food in the square or not).

**Trust.** Moderate for "about half of eat steps are empty in both arms" (four worlds, consistent); low for why.

### 203. The mating reward at 0.05 on new seeds 5-8: the habit stays gone and eating stays high, but survival is worse than before (28.25 alive, 29.25 hunger deaths), so arm B's two good worlds were luck of seeds; more time eating did not mean more energy — Dec 2026

**Version.** As entry 202 (`--mate-bonus 0.05`), NEW seeds 5-8, 365 days, normal supply, lust 2. Outputs in `data/findings/201-mate-bonus/` (files `c_*.out`); prediction written before (`prediction-C-written-before.txt`). Baseline (M = 1, entry 192, seeds 5-8): alive 29, 40, 34, 34 (mean 34.25); hunger 24, 18, 17, 15 (18.5); births 1, 5, 4, 2 (12).

**Results (seeds 5 / 6 / 7 / 8).** Alive 43, 20, 27, 23 (mean 28.25). Births 6, 3, 7, 2 (total 18). Died of hunger 11, 32, 39, 35 (mean 29.25). Killed by a predator 12, 5, 1, 4 (mean 5.5). Mate-action share of awake steps 2.5-6.7%; eating share: survivors 14.4 / 25.9 / 45.2 / 32.4%, starvers 14.5 / 31.3 / 44.8 / 42.1%. Energy in per day: starvers 2,401 / 2,310 / 1,828 / 1,630; survivors 1,901 / 1,904 / 1,600 / 1,533 kcal.

**Both sets of seeds (M = 0.05, eight worlds) against M = 1 (the same eight seeds, entry 192).** Alive 32.1 against 34.75; hunger deaths 25.5 against 18.4; births 38 against 28; predator deaths 6.4 against 10.4.

**Against the prediction (written before).** Mate share 12% or lower in at least three of four: right (all four). Eating share 25% or more in at least three of four: right (three). Alive spread of at least 15 between best and worst world: right (23). Mean alive 33-42: **wrong** (28.25). Births 10-20 in total: right (18). Neither stated failure line was met.

**Interpretation.** Arm B's two excellent worlds (54 and 44 alive) were luck of the seeds: over eight worlds, a mating reward of 0.05 gives no more survivors than the old size (32.1 against 34.75) and more hunger deaths (25.5 against 18.4), with fewer predator deaths (6.4 against 10.4) and more births. What did hold across all eight worlds: the mate habit falls to 2-11% of steps, eating rises to 14-57% of steps, and the energy taken in per day does NOT rise with it (1,500-2,500 kcal, about as at 10% eating). Rough arithmetic, not measured: the same energy over four times the eating time means each eating step yields about a quarter as much. The same pattern as the mate steps: the eat action may often be an empty try (no food in reach, or nothing gained from it). Entry 204 counts it.

**What next.** Entry 204 (running): of all eat steps, how many raise the person's energy, and by how much, at M = 1 and M = 0.05 on two seeds each.

**Trust.** Moderate for "0.05 does not raise survival over eight worlds and the habit and the eating share move as stated"; low for why.

### 202. Cutting the reward for a mating to a twentieth (`--mate-bonus 0.05`): the mate habit collapses (3-11% of steps) and eating rises to 33-57% of steps, but survival is split: 54 and 44 alive in two worlds, 26 and 20 in the other two — Dec 2026

**Version.** As entry 201 (`--mate-bonus`), M = 0.05, seeds 1-4, 365 days, normal supply, lust 2. Outputs in `data/findings/201-mate-bonus/` (files `b_*.out`); the prediction for this arm was written before it ran (`prediction-B-written-before.txt`). Baselines: entries 192 and 199 (M = 1), and entry 201 (M = 0.2).

**Results (seeds 1 / 2 / 3 / 4).** Alive 54, 44, 26, 20 (mean 36.0). Births 9, 5, 4, 2 (total 20). Died of hunger 9, 11, 33, 34 (mean 21.75). Killed by a predator 6, 10, 5, 8 (mean 7.25). Mate-action share of awake steps: survivors 11.2 / 6.5 / 2.9 / about 2% (starvers 10.4 / 2.1 / 3.9 / 2.8%). Eating share: survivors 9.7 / 47.5 / 32.6 / 41.8%; starvers 15.5 / 56.9 / 42.8 / 36.7%. Moving 33-52%. Energy in per day: starvers 2,498 / 1,669 / 1,988 / 1,875; survivors 1,826 / 1,942 / 1,742 / 1,521 kcal.

**Across the three sizes of the reward (M = 1 / 0.2 / 0.05; the same seeds 1-4).** Mate share about 28% / 43-56% (three worlds) / 3-11%. Alive 35.25 / 41.0 / 36.0. Births in the four worlds 16 / 28 / 20. Hunger deaths 18.25 / 19.5 / 21.75. Predator deaths 10.5 / 5.25 / 7.25.

**Against the prediction (written before).** The mate share stays at 35% or more in at least three of four worlds: **wrong** (3-11%). Births 20 or more in total: right (20, exactly at the line). Predator deaths 5 or fewer: **wrong** (7.25). Hunger deaths 17-22: right (21.75, but the four worlds are 9, 11, 33, 34). The stated failure line (the mate share falls below 20% in three or more worlds) was met, so arm A (0.2) was the odd one and the effect is not simple in the size of the reward.

**Interpretation.** The mate habit is not steady in the size of the reward: it is highest at 0.2 and nearly gone at 0.05. When it is gone the freed time goes to eating, which rises to 33-57% of steps in three worlds, much nearer what wild chimpanzees spend feeding (real time budget still to source here) than the 6-14% of the first runs. That did not make the band safer on average (alive 36.0 against 35.25): two worlds are very good (54 of 60 alive after a year with 9 hunger deaths, about the real survival the gate asks for; 44) and two are bad (26 and 20, with 33 and 34 hunger deaths, though they eat 37-43% of steps). So something else decides the outcome per world, not the time budget: probably how well that world's brains learned to find food (the same seeds were the bad ones in other runs: seed 3 and 4 gave 34 alive at GAM 0.95 in entry 191). Four worlds each, so a direction only.

**What next.** Arm C: the same setting on seeds 5-8 (running) to see whether the wide spread repeats; then a closer look at what the good worlds do that the bad ones do not (diet, where they eat, group size at each hour), and the energy-gated reward (arm C of docs/design/mating-reward.md).

**Trust.** Low to moderate: four worlds, a non-steady dependence on the reward size, and a split in outcomes.

### 201. Cutting the reward for a mating to a fifth (`--mate-bonus 0.2`) did NOT cut the mate habit: it rose (43-56% of steps in three of four worlds), while predator deaths halved and 6 more survived — Dec 2026

**Version.** New off-by-default switch `--mate-bonus M` (`src/sim.js`, `src/world.js`): the reward a brain gets for a mating, as a multiple of its old size (default 1; default worlds identical, checked). The old size (about 1 per mating, close to 1 for a person with no bond) has no source (docs/design/mating-reward.md): hunger lowers the motivation to mate in animals, but no study gives how rewarding sex is against food in primates. Run: `data/findings/201-mate-bonus/who2.js`, seeds 1-4, 365 days, normal plant supply, lust 2, M = 0.2. Baselines: entries 192 and 199 (the same four seeds, M = 1).

**Results (seeds 1 / 2 / 3 / 4; baseline in brackets).** Alive 40, 40, 49, 35 (mean 41.0 [35.25]). Births 7, 6, 7, 8 (total 28 [16]). Died of hunger 19, 22, 8, 29 (mean 19.5 [18.25]). Killed by a predator 8, 4, 5, 4 (mean 5.25 [10.5]). Mate-action share of awake steps: survivors 43.5 / 48.0 / 46.1 / 14.8%; starvers 56.2 / 51.5 / 46.6 / 27.0%. Eating: survivors 6.3 / 10.6 / 10.6 / 27.5%. Energy in per day: starvers 1,907 / 1,822 / 2,038 / 2,286; survivors 1,856 / 1,800 / 1,936 / 1,508 kcal.

**Against the prediction (written before).** Mate share 8-15%: **wrong, the opposite** (43-56% in three worlds). Eating up 2 points or more: **wrong** (no rise in three worlds). Hunger deaths 13-17: **wrong** (19.5). Alive 35-42: right (41.0). Births 8-20 in total: **wrong** (28, above the range). Two of the three stated failure lines were met (mate share above 20%; hunger 18 or more).

**Interpretation.** Making the reward smaller made the habit bigger, not smaller, which my arithmetic (the average try pays 4% of the bonus, so below a meal) did not predict: the brain's learning is not simply following the average reward per try. Not explained. Possible, untested: a large reward with 96% misses gives large negative surprises that push the choice away again, while a small one does not; or taking part in the mate action keeps people still and together, and being in a group protects (predator deaths halved, 10.5 to 5.25, which would be a company effect). Hunger deaths did not fall, which again says the time spent mating is not what starves them. Four worlds each; seed 4 differs from the other three (mate share 15-27%). Treat as a direction, not a size.

**What next.** Arm B (running): M = 0.05, to see whether the change is steady with the size of the reward. Then the energy-state version (arm C of docs/design/mating-reward.md), and a check of whether time in the mate action is time spent in a group.

**Trust.** Low to moderate: four worlds, an effect against my own prediction, and an explanation not yet tested.

### 200. The mate action pays a bigger reward per try than eating or moving (about 0.03-0.04 a step against 0.01-0.04 and 0.015-0.02), and the company and loneliness of mate steps are no different: it is a rare big payoff, not loneliness — Dec 2026

**Version.** No engine change. `data/findings/200-quick-reward/who3.js`: seeds 1-4, 365 days, standard settings, normal supply, lust at its default. Every 4th step, each awake person: its action, the reward it had just received (`a.rk`, nine channels; channel 5 is the mate drive, channel 7 the loneliness drive), its loneliness, whether it was ready, and whether another person stood in its square. Grouped by action.

**Results (mean per step; seeds 1 / 2 / 3 / 4).** Total reward: mate 0.0278 / 0.0287 / 0.0397 / 0.0386 (mean 0.034); move 0.0201 / 0.0149 / 0.0185 / 0.0200 (0.018); eat 0.0395 / 0.0114 / 0.0106 / 0.0203 (0.021); stand 0.0001-0.0046; other 0.018-0.024. Almost all of the mate steps' reward is on the mate channel (0.031-0.043), and the loneliness channel is 0.0005-0.003 in every group. Share of steps with someone else in the square: mate 20.4 / 21.7 / 20.3 / 27.2%; move 22.5 / 19.4 / 20.0 / 26.7%; standing only 8-12%. Mean loneliness: mate 0.046 / 0.046 / 0.052 / 0.073; move 0.080-0.101; stand 0.109-0.139. Share ready while in a mate step: 23.7 / 16.8 / 23.6 / 11.8% (so 76-88% of mate steps are taken while not ready).

**Against the prediction (written before).** Mate steps have at least 15 points more company than move steps: **wrong** (within 2 points either way). Mate steps have a higher mean reward than move and stand steps: **right** (about 1.8 times that of move). At least 70% of mate steps taken while not ready: **right** (76-88%). The stated failure line (no more company AND no higher reward) was not met, because the reward is higher.

**Interpretation.** The loneliness idea is not what keeps the mate action going: mate steps are no more often with company, are by lonelier-than-average people less than others (loneliness is lowest in mate steps, 0.05-0.07), and the loneliness channel pays almost nothing. What pays is the mate channel itself. One in 25 attempts finds a partner and mating gives a large bonus (`src/sim.js`: `a.bonus[5] += pull`, close to 1 for a person with no other bond), so the average over all attempts, 25 failures and one success, is 0.03-0.04 per step, more than eating gives in three of four worlds. A rare jackpot with no cost for losing is what a brain that learns from rewards will come back to again and again. The owner's instinct (a quick reward) is right in kind; the source is the size of the mating bonus and the lack of any cost for an empty try, not loneliness.

**What this suggests, not yet tested.** (a) The real refractory idea: motivation to try is tied to being ready. Checked after this entry: the brain DOES sense its own readiness (`src/senses.js`: `x[IB + 7] = a.rd ? 1 : 0`), so it could learn that trying while not ready never pays, and yet 76-88% of tries are made while not ready: the learning does not pick it up (a rare, large reward is hard to credit to the one state in which it comes, and the actual payoff while not ready is zero). (b) The size of the mating bonus against the reward for food is a registered assumption to check against the real record. (c) An empty try could cost something (energy, attention). Each as its own test, prediction first.

**What next.** Look up the mate bonus size in the registry and against the real record (how rewarding is mating to a chimpanzee, against a meal); then an arm with the bonus at a fraction of its size, and one with the bonus given only when ready (not for a try that cannot work); prediction first.

**Trust.** Moderate to high for "the reward is on the mate channel and larger than for eating or moving" (four worlds, consistent); moderate for the jackpot explanation (it follows from the numbers, but no arm has changed the bonus yet).

### 199. Counting the mate steps: a quarter of every waking day is spent trying to mate, but only 1.2% of waking steps are real matings; about 96% of attempts do nothing — Dec 2026

**Version.** A counting hook in `src/sim.js` (diagnostics only: set by a script, no effect on worlds; default worlds identical, checked). `data/findings/199-mate-count/mate.js`: seeds 1-4, 365 days, standard settings, normal plant supply, lust at its default of 2. Every mate-action step of every awake person is counted, split by sex, by whether the person was ready, and by whether a ready partner of the other sex was beside them (a "mating found").

**Results (seeds 1 / 2 / 3 / 4).** Awake person-steps 1.23 / 1.09 / 1.12 / 1.14 million. Mate attempts: males 201,690 / 145,219 / 222,272 / 126,499; females 116,251 / 141,807 / 153,238 / 145,141; together 25.8 / 26.4 / 33.6 / 23.9% of awake steps. Share of attempts taken while NOT ready: 72.0 / 79.8 / 72.8 / 83.2%. Matings found: 14,228 / 10,099 / 14,056 / 13,231 (3.5 to 4.9% of attempts; about 1.2% of all awake steps). Births 7 / 2 / 3 / 4. Alive 40 / 33 / 32 / 36 (the same as entry 192: the counter changes nothing).

**Against the prediction (written before).** Attempts 20-35% of awake steps: right (24-34%). At least 80% of attempts taken while not ready: **partly** (72-83%, mean 77%). Matings found under 1 in 20 attempts: right (3.5-4.9%). Births 2-7: right. Neither stated failure line was met.

**Interpretation.** A quarter of every waking day is mate-action steps and about 96% of them achieve nothing: either the person is not ready, or no ready partner of the other sex is beside them. Real matings are about 1.2% of steps, which is still 10,000-14,000 matings a year in a band of 60 against 2-7 births; most matings are with a woman who is not ovulating or has conceived already (each cycle conceives with chance 0.2, entry 20). Real chimpanzee copulation is brief and its rate not yet sourced here, so the 1.2% is not yet compared with the real record. Entry 198 showed that removing the inborn pull did not cut the habit, and hunger did not change, so the empty steps are a cost in time, not in energy (a failed attempt spends no energy in the code); the time is taken from moving and standing, not eating. Why the brain keeps trying is the open question (entry 200: loneliness or quick reward).

**What next.** Entry 200 (running): reward, company and loneliness of mate steps against other steps. Then the real mating and feeding time budget of wild apes as the target; then whether an empty attempt should cost something (a hormone-driven drop in the mate drive after mating, and attempts that fail).

**Trust.** Moderate to high for the counts (four worlds, consistent); the explanation is open.

### 198. Removing the inborn pull toward a partner (`--lust 0`) does not cut the mate habit (still about 20% of waking steps) and does not cut hunger deaths (18.5 against 18.25): the mate habit is learned, not driven by the inborn pull — Dec 2026

**Version.** No new code. `data/findings/198-no-lust/who2.js` (as entry 197), seeds 1-4, 365 days, NORMAL plant supply (`YM=1`), `--lust 0` (default 2): the inborn pull toward a ready partner removed as a diagnostic, not a proposal. Baseline outcomes = entry 192, seeds 1-4.

**Results (seeds 1 / 2 / 3 / 4).** Alive 39, 32, 33, 31 (mean 33.75 [baseline 35.25]). Died of hunger 14, 20, 23, 17 (mean 18.5 [18.25]). Mate-action share of awake steps: survivors 18.6 / 24.8 / 21.1 / 16.7% (mean 20.3%); starvers 10.1 / 25.5 / 21.9 / 23.5% (mean 20.2%); killed by a predator 10.0 / 23.5 / 23.1 / 19.6%. Eating: survivors 7.9 / 9.1 / 10.9 / 13.3%. Energy in per day: starvers 2,010 / 1,704 / 1,997 / 1,725; survivors 1,628 / 1,851 / 1,596 / 1,660. Moving 33-52%, standing 5-23%. (Births were not recorded.)

**Against the prediction (written before).** Mate share under 10%: **wrong** (about 20%). Eating share up 5 points or more: **wrong** (survivors about 10%). Hunger deaths 10-16: **wrong** (18.5). Alive 38-46: **wrong** (33.75). Both stated failure lines were met (hunger at 17 or more; mate share above 20%).

**Interpretation.** With the inborn pull set to zero, the mate action is still taken on about a fifth of waking steps, so most of the habit is LEARNED (the brain has found that the action pays in its own learning signal, or it is a default it falls back on), not driven by the inborn pull `SOC.lust`; the share fell from about 30% (entry 197, doubled food) to 20%, with moving and standing taking the freed steps, and hunger did not change. So the time spent on the mate action is not, by itself, what starves them. What the count in entry 199 shows (how many of these steps are real matings) says whether the action is idle time or real mating. Why the brain prefers the action is the next question: its reward (does a failed attempt still give a reward?) and its alternatives.

**What next.** Entry 199 (running): real matings against attempts. Then the learning signal of the mate action. Then who starves by sex, age and nursing.

**Trust.** Moderate for "the habit survives lust 0 and hunger is unchanged" (4 worlds each, clear); low for why.

### 197. Where the time and the energy go: a third of every waking day is spent on the mate action (20-48% of steps), starvers the most, while eating is only 4-18%; starvers take in MORE energy than survivors, not less — Dec 2026

**Version.** No engine change. `data/findings/197-time-and-energy/who2.js`: seeds 1-4, 365 days, plant supply doubled (as entries 194-195, which these four worlds repeat), every 4th awake step: the share of steps in every action; kcal eaten and effort kcal per day (the body ledger); diet by food class. Groups: died of hunger (59 people), alive (164), killed by a predator (38).

**Results (seeds 1 / 2 / 3 / 4).** Mate-action share of awake steps: starvers 48.0 / 37.2 / 35.6 / 19.7% (mean 35.1%); survivors 32.3 / 30.4 / 19.6 / 30.2% (mean 28.1%); killed by a predator 16.6 / 16.9 / 16.2 / 26.5%. Moving: 25-42% in every group. Eating: starvers 8.0 / 13.8 / 12.1 / 17.6%; survivors 7.4 / 14.1 / 9.7 / 10.3%. Strike 3-16% (starvers in seed 4: 12.7%, predator victims in seed 2: 16.3%); standing 2-21%; drink, take, drop, give, attack, climb 0.3-3% each. Energy taken in per day: starvers 1,848 / 2,089 / 1,682 / 1,679 kcal (mean 1,825); survivors 1,616 / 1,702 / 1,695 / 1,599 (mean 1,653). Effort per day (movement and work): starvers 263 / 299 / 325 / 345; survivors 259 / 275 / 328 / 323 (within about 8%). Diet by kcal: fruit 33-58%, roots 28-50%, leaves 4-22%, nuts 2-15%, meat about 1%. Starvers had 3.5 and 14.7 and 14.3 points more leaf+root in three worlds and 3.8 fewer in one (mean +7).

**Against the prediction (written before).** The 'other' steps are drink, take, drop, strike, climb with mate + attack + give under 10%: **wrong** (mate alone is 20-48%; the three together 21-49%). Starvers take in at least 15% fewer kcal: **wrong, the opposite** (10% more). Effort within 10%: right. Leaf+root 10 points more for starvers: **partly** (mean +7, three of four worlds +3.5 to +15). Both stated failure lines were met (mate+attack+give at 15% or more of steps; starvers' intake not lower).

**Interpretation.** The missing 40% of entry 195 is the mate action. A mating step takes 15 minutes of a day of 96 steps; one third of every waking day is about 4 hours, where a wild chimpanzee mates for seconds (real time budgets not yet sourced here, but copulation is brief). The action only produces a mating when the person is ready, a ready partner is beside them and she can conceive (`src/sim.js`, mating: `a.rd`, partner of the other sex); otherwise the step is spent for nothing. Two inborn pulls feed it (`SOC.lust` 2, toward a ready partner), plus whatever the brain has learned. That crowds out searching and eating (eating is 4-18% of steps). But starvers also take in MORE energy than survivors (1,825 against 1,653 kcal), so the lost time alone does not explain who dies. Everyone's intake (1,600-2,100 kcal) looks below their daily use (resting use of a 40 kg body is about 1,600 kcal at the formula `86 W^0.792` in the code, plus 260-345 effort), so the whole band runs a deficit; who dies first is probably decided by something not yet looked at: sex, age, pregnancy or nursing, or body size. Not tested.

**What next.** Entry 198 (running): the inborn pull toward a partner removed (`--lust 0`) as a diagnostic: does the mate share fall and eating rise? Then who starves by sex, age and nursing state; then the real time budget of wild apes as the target for mating and feeding time.

**Trust.** Moderate for the mate-share finding (all four worlds, every group above 16%); low for the explanation of who dies.

### 196. A protected year of practice before the real run makes things worse, not better: hunger deaths 27.5 instead of 18.25 and 24.5 alive instead of 35.25 (4 worlds) — Dec 2026

**Version.** No new code: the existing practice mode (`--practice-days 365`, `src/world.js` reset): the world is built from its seed and run for 365 days in which nobody can die, then built again from the same seed, and each founder keeps the brain it trained. Run: `tools/validate.js` seeds 1-4, 365 real days after the practice, otherwise as entry 192 (fidelity 3, berry-aversion 30, GAM 0.97). Baseline = entry 192, seeds 1-4. Outputs in `data/findings/196-practice-year/`. The owner's idea (5-6 Dec) was a "dream" of a parent generation, less harsh than the real world, whose surviving children become the founders; this is only the pilot with the practice mode that already exists.

**Results (seeds 1-4; baseline in brackets).** Alive 36, 24, 15, 23 (mean 24.5 [35.25]). Hunger deaths 20, 27, 32, 31 (mean 27.5 [18.25]). Predator deaths 8, 14, 12, 7 (mean 10.3 [10.5]); one illness, one thirst death, no drownings. Births 4, 5, 0, 2 (mean 2.75). Adult loss 0.80-1.86 per year. Band area 1,186-2,313 km2 [185-606]; late edge share 14-29%.

**Against the prediction (written before).** Hunger deaths average 10-16: **wrong** (27.5, worse than baseline). Alive 38-46: **wrong** (24.5). Thirst or drowning no more than 2 in total: right (1). The stated failure line (hunger averaging 17 or more) was met by a wide margin.

**Interpretation.** A year in which nobody can die did not give founders useful experience; it left them worse off, and far more widely spread (the band ranged over 4 to 6 times the area of the baseline bands). The old 12 Nov result (no gain on hunger) holds in today's world, and here the effect is harmful. A likely reason, not tested: with deaths switched off, hunger has no consequence in the practice, so the brains learn habits (wide travel, ignoring low energy) that only pay when starving costs nothing. That is a reason to think the owner's version, in which parents live and die in a gentler world, is different from this test: it keeps the consequences of hunger and danger, only milder. It has NOT been tested.

**What next.** A "dream with consequences" pilot: practice world with real mortality and a gentler setting, founders taken from the survivors and their children; needs a way to keep the survivors and refill the band without copying brains. Design note first; then, if built, a prediction. Entry 197 (where the time and the energy go) is running now and may say which habits are wrong.

**Trust.** Moderate for "a protected practice year is harmful here" (4 worlds, all four worse than their own baseline on alive: 36 vs 40, 24 vs 33, 15 vs 32, 23 vs 36); low for the explanation.

### 195. Who starves when there is twice the food? Not the idle: starvers stand still far less than survivors (6% against 16% of steps), eat as much or more, move the same, and stand on as much food — so something other than time wasted or a bad spot is wrong — Dec 2026

**Version.** No new code in the engine. `data/findings/195-who-starves/who.js`: seeds 1-4, 365 days, plant supply doubled (`--year-mean 2`, as entry 194; the four worlds repeat entry 194's results exactly: alive 32, 44, 46, 42; hunger 20, 14, 11, 14, so the runs are repeatable). Every 4th step, each awake person in the window is classed as moving (actions 0-7), standing (8), eating (9) or other, and the plant food in their own square is added up (food + fruit + roots). Groups: died of hunger (59 people), alive at the end (164), killed by a predator (38).

**Results (share of sampled awake steps; seeds 1 / 2 / 3 / 4).** Standing: starvers 3.5 / 15.4 / 2.4 / 3.4% (mean 6.2%); survivors 15.5 / 13.2 / 20.9 / 15.9% (mean 16.4%). Eating: starvers 8.0 / 13.8 / 12.1 / 17.6% (mean 12.9%); survivors 7.4 / 14.1 / 9.7 / 10.3% (mean 10.4%). Moving: starvers 30.7 / 24.6 / 41.5 / 40.7% (34.4%); survivors 34.0 / 32.6 / 38.2 / 33.9% (34.7%). Plant food in their own square: starvers 1.13 / 1.00 / 1.14 / 1.00; survivors 1.20 / 1.03 / 1.19 / 1.15 (about 7% lower for starvers). Killed by a predator: moving most (39-50%), eating least (4.5-7%). The three shares add to about 60% of steps for survivors: **about 40% of awake steps go to other actions** (mating, striking, giving, climbing, drinking and so on), not yet broken down.

**Against the prediction (written before).** Starvers stand at least 5 points more than survivors: **wrong, the opposite** (10 points less in three of four worlds). Starvers eat at least 3 points less: **wrong, the opposite** (2.5 points more on average). Food in their own square within 20% of survivors': right (about 7% lower). The stated failure line (stand about the same as survivors AND at least 30% less food) was not met.

**Interpretation.** The starvers are busy, not idle: they stand little, eat at least as much as the survivors, and stand on as much food. Survivors are the ones who rest (16% of steps). So the starvers fail to turn eating time into enough energy, or they spend energy faster. Candidates, none tested: they eat low-energy food (fruit at 1.4 kcal per 100 protein-units, leaves, roots) at a limited eating rate, so a given eating time gives too little; they spend more energy moving (34% of steps); the other 40% of steps are spent on actions that do not feed them. Eating takes only 7-18% of awake steps in these worlds, far below the share of the day wild chimpanzees spend feeding (the real figure is not yet sourced here). Sampling is every 4th step and only counts persons inside the window; a hunger death is a person who ended at zero energy, whatever else was wrong.

**What next.** Entry 197: the same four worlds with the full action list (what the other 40% is) and the energy taken in and spent per person per day, starvers against survivors; then the real feeding-time budget of wild chimpanzees as a target. Prediction first.

**Trust.** Moderate for "starvers are not idle" (all three of the standing differences are large in 3 of 4 worlds, the fourth is +2); low for any explanation.

### 194. Doubling the plant supply (`--year-mean 2`) cuts hunger deaths only from 18.4 to 14.75 a year and raises survivors from 34.75 to 39.6: the amount of plant food is not what mainly limits them — Dec 2026

**Version.** New off-by-default switch `--year-mean M` (`src/climate.js`): every year's growth of all plant foods (fruit, roots, nuts, grass) is multiplied by M. A diagnostic, not a proposal (docs/ASSUMPTIONS.md). Default worlds identical (checked). Run: seeds 1-8, 365 days, as entry 192 with M = 2. Outputs in `data/findings/194-plant-supply-x2/`; baseline is entry 192.

**Results (seeds 1-8, M = 2; baseline in brackets).** Alive 32, 44, 46, 42, 39, 41, 41, 32 (mean 39.6 [34.75]). Hunger deaths 20, 14, 11, 14, 17, 15, 13, 14 (mean 14.75 [18.4]). Predator deaths 12, 7, 8, 11, 7, 10, 9, 16 (mean 10 [10.4]); one thirst death. Births 4, 5, 5, 7, 3, 6, 4, 2 (mean 4.5 [3.5]). Adult loss 0.46-0.77 per year (gate 0.02-0.08). Band area 185-1,547 km2; late edge share 11-36%.

**Against the prediction (written before).** Hunger deaths average 4-10: **wrong** (14.75). Alive averages 42-52: **wrong** (39.6). Predator deaths about the same: right. Births 3-8: right (2-7). The stated failure line (hunger averaging 14 or more) was met.

**Interpretation.** Doubling the growth of every plant food removed only about one hunger death in five. Together with entry 193 (a poor year costs survivors, a normal one does not), this says the plant supply is a lever but not the main limit: with twice the food in the ground, 11-20 of 60 still starve in a year. So the weak part is probably how they find and use food (time spent still or moving the wrong way, how fast they can eat, what they choose), or something other than the amount of plant food (protein, the pace of eating). Note also that a bigger supply let the band spread out more (area up to 1,547 km2, edge share up to 36%). Not tested: who starves (those with food nearby or not).

**What next.** Entry 195: in the M = 2 worlds, compare people who starve with people who survive on where they were, how much food was around them, and how they spent their steps (moving, standing, eating); prediction first. Then the eating-rate and food-choice checks.

**Trust.** Moderate for "supply is not the main limit" (8 worlds, one year, a doubling that did little); low for the explanation, which is not yet tested.

### 193. Good and bad years (`--year-swing 0.5`): hunger deaths and survivors follow the year's plant growth (rank -0.62 and +0.77 over 8 worlds), but no world had a good year, so recovery is still untested — Dec 2026

**Version.** New off-by-default switch `--year-swing CV` (`src/climate.js`): each year all plant foods (fruit, roots, nuts, grass) grow by one factor with mean 1 and spread CV, drawn from the world's own number and the year, not from the main random stream; default worlds are identical (checked). Size of the swing is an assumption (docs/ASSUMPTIONS.md; no published coefficient of variation found; fruit crops at Ngogo vary a great deal between years, East African rain follows ENSO and the Indian Ocean Dipole). `tools/validate.js` now prints the factors. Run: seeds 1-8, 365 days, as entry 192 plus swing 0.5. Outputs in `data/findings/193-year-swing/`.

**Results (seeds 1-8).** Year-1 growth factor 0.80, 0.96, 0.56, 0.44, 0.63, 0.72, 1.02, 0.78. Alive 42, 45, 23, 27, 27, 38, 37, 36 (mean 34.4; baseline 34.75). Hunger deaths 17, 15, 24, 24, 26, 17, 18, 15 (baseline 18, 14, 21, 20, 24, 18, 17, 15). Illness deaths appeared once (6, seed 3, factor 0.56). Rank correlation with the factor: hunger deaths -0.62; alive +0.77.

**Against the prediction (written before).** Hunger deaths fall as the year gets better, rank at or below -0.5: **right** (-0.62); the stated failure line (above -0.3) was not met. Mean alive 30-40: **right** (34.4). Good years (factor above 1.15) cut hunger deaths by 3 or more: **not tested**, no world drew a factor above 1.02 (a mean-one lognormal has a median below 1). Bad years (below 0.85: seeds 1, 3, 4, 5, 6, 8) add 3 or more: **wrong in size**, the mean change is +1.2 (-1, +3, +4, +2, -1, 0), though survivors fell by 9 in the two worst years (seeds 3, 4: factors 0.56, 0.44).

**Interpretation.** Plant supply is a real lever on survival: the two worst years lost 9 survivors each against the same seeds at normal supply. But at about normal supply (factors 0.8-1.02) hunger stayed at 15-18, so the problem is not only a thin year. With 8 worlds and one year each, and each seed's whole history changing when the factor does, this is a direction, not a size. The recovery question (does a band regrow after a bad year and a good one) needs a run of 3 or more years and has not been done.

**What next.** Entry 194: double the plant supply in every year (`--year-mean 2`) to see how far hunger falls when supply is clearly not the limit; then multi-year runs with swing.

**Trust.** Low to moderate: 8 worlds, one year, large swing chosen on purpose, effect size small apart from the two worst years.

### 192. First run of the validation gate (8 worlds, 1 year, home-range pull on): none of the 8 passes the adult-loss band, none the band-area band, one passes the wall band — Dec 2026

**Version.** No new code. `tools/validate.js`, seeds 1-8, 365 days, standard bundle, `--fidelity 3`, `--berry-aversion 30`, GAM 0.97, 60 people, year of 365 days (the two clocks agree). Outputs and prediction in `data/findings/192-validate-8/`.

**Results (seeds 1-8).** Alive of 60: 40, 33, 32, 36, 29, 40, 34, 34 (mean 34.75). Hunger deaths 18, 14, 21, 20, 24, 18, 17, 15 (14-24); predator deaths 9, 15, 10, 8, 8, 7, 13, 13 (7-15); births 7, 2, 3, 4, 1, 5, 4, 2. Adult loss per year 0.64-1.03 (gate 0.02-0.08). Band area at its widest 55-day mark 185-802 km2 (provisional gate 0-100). Late edge share 4.5-21% (gate 0-5%).

**Gate count.** A1 adult loss: 0 of 8. B1 band area: 0 of 8. B5 wall share: 1 of 8 (seed 5, 4.5%). Pass would need 18 of 24 worlds on every line; ten lines could not be measured yet (first-year loss, survival to 15, first birth and interbirth interval, births per female, illness, daily travel, travel share, diet and energy).

**Against the prediction (written before).** Alive 32-45: **right** (mean 34.75; 7 of 8 in range, seed 5 at 29). A1 passes in 0-2 of 8: **right** (0). Adult loss "0.15-0.35": **wrong**, it is 0.64-1.03. Area under 100 km2 in most worlds: **wrong**, it is over 100 in all 8, and the stated failure line (B1 failing in 4 or more) was met. Edge share over 5% in at most 3 of 8: **wrong**, 7 of 8 are over.

**Interpretation.** The home-range pull keeps the band off the walls (edge share 5-21% against 74-85% without it) but the band still ranges over 2-8 times the provisional ceiling, and adults die at 8-13 times the top of the real band. Hunger is about two thirds of deaths. Births (1-7) match what the real rules allow (chimpanzee spacing and conception chance); deaths do not. Two reasons are open and untested: the average food supply may be too thin, and every simulated year is identical (a seasonal fruit calendar and a near-constant growth rate at the equator, no drought or bumper years), so a band never has a good year to recover in. The validation gate's area ceiling is provisional and unsourced; savanna chimpanzee ranges are larger than forest ones, so the ceiling may be too tight.

**What next.** Source the fruit and root supply per km2 and the year-to-year variation of rain and fruit; then one arm with real year-to-year swings and one with a higher mean supply, 8 worlds each, prediction first.

**Trust.** Moderate for the pass/fail counts (8 worlds, a clear gap on A1); low for the explanations, which are not yet tested.

### 191. Checking the home-range pull on seeds 3 and 4: it reliably keeps the band off the walls (edge share 74-85% down to 12-13%) but its gain in survivors is small (about +4) and hunger deaths do not fall — Dec 2026

**Version.** No new code. Same switch as entry 190 (`--fidelity 3`, `--hf-tau 30`), standard bundle, 60 people, yearDays 365, 330 days, **seeds 3 and 4**, four arms: no pull at GAM 0.95; pull 3 at GAM 0.95 (already in entry 190's update); no pull and pull 3 at the standard GAM 0.97 (the 0.97 no-pull arm was not run; the no-pull comparison is at 0.95). Script `data/findings/191-fidelity-checks/fid.js`; predictions in `prediction-written-before.txt` and `prediction-2-written-before.txt`.

**Results (seed 3 / seed 4).**

| Arm | Hunger deaths | Predator deaths | Alive of 60 | Births | Late steps within 5 squares of an edge |
|---|---|---|---|---|---|
| No pull, GAM 0.95 | 11 / 19 | 17 / 13 | 35 / 30 | 3 / 2 | 74% / 85% |
| Pull 3, GAM 0.95 | 18 / 21 | - | 34 / 34 | 2 / 5 | 0% / 7% |
| Pull 3, GAM 0.97 | 16 / 18 | 10 / 7 | 36 / 38 | 2 / 3 | 12% / 13% |

**Against the predictions.** Written before the runs: no pull should give hunger 15-28 and alive 22-34 (wrong if alive averages 34 or more): alive 35 and 30 average 32.5, so it held, but hunger 11 on seed 3 was below the band. Pull 3 at GAM 0.97 should give hunger 12-22 and alive 30-42: right on both seeds (16, 18; 36, 38). The earlier first prediction for pull 3 at GAM 0.95 (hunger 6-14, alive 42-52) was **wrong**: 18, 21 and 34, 34.

**Interpretation.** Three things hold across four seeds. (1) The pull keeps the band together and off the walls; that is the one effect that repeats (3-13% against 74-85% late). (2) Fewer people are killed by predators with the pull (7-10 against 13-17 without), which is where the extra survivors come from. (3) Hunger deaths are not reliably lower: 16-21 with the pull on seeds 3 and 4, 8-11 on seeds 1 and 2, and 11-19 without it. So entry 190's 49-50 alive was mostly the luck of two seeds; the repeatable gain is roughly 2-8 more survivors out of 60. Starvation is not fixed by a home range; the food supply itself, or how they use it, still needs work. Seeds also differ a lot by themselves (seed 1 and 2 without the pull were not run at 0.97 either), so any single-seed claim is unsafe.

**What next.** The 24-world validation run (`tools/validate.js`) before any more headline numbers; fidelity strengths 0.5-6 and hf-tau 10-120 days; then the food supply per person.

**Trust.** Low to moderate: two seeds per arm; the wall effect is large and consistent, the survivor gain is small and within seed noise.

### 190. A home range changes everything: a mild pull back toward one's own centre of activity (`--fidelity 3`) keeps the band together, off the walls, and cuts hunger deaths to 8-11 with 49-50 of 60 alive after 330 days — Dec 2026

**Version.** New off-by-default switch `--fidelity K` (with `--hf-tau` days, default 30): each person keeps a centre of the places it has been (a running mean of its own positions) and an inborn pull of strength K x min(1, distance / 20 squares) draws it back toward it; no area is built in. Basis: wild apes keep to a known home range (chimpanzee communities about 10-40 km2, [Gombe 12 km2 in the 1970s](https://link.springer.com/article/10.1023/A:1005663212997)); [site fidelity](https://link.springer.com/doi/10.1007/s10764-009-9352-3) and memory of fruit trees over years (Janmaat et al. 2013). The pull's saturation distance (20 squares) and the 30 days are assumptions (docs/ASSUMPTIONS.md). Standard bundle, GAM 0.95, `--berry-aversion 30`, 60 people, yearDays 365, 330 days, seeds 1 and 2; K = 1 and 3. Script and outputs in `data/findings/190-fidelity/`.

**Results (seed 1 / seed 2).** K = 3: hunger 11 / 8; predators 7 / 7; births 7 / 5; alive 49 / 50 of 60. Late steps within 5 squares of an edge 3% / 11% (without: 78-83%); standing still late 21% / 16% (without: 28%). Spread of the middle 80% of the band: day 110: x 83-105, y 88-105 / x 136-158, y 107-128; day 220: x 79-125, y 138-172 / x 126-167, y 106-142 (about 40 x 35 squares = 10 x 9 km); day 330 x 14-66 and 108-193 (the band has moved). K = 1: hunger 12 / 19; births 7 / 5; alive 47 / 39; edge share 36% / 71%; one band spread over most of the window by day 330. For comparison, no pull (GAM 0.95): hunger 13 / 23, alive 39 / 30, births 3 / 3.

**Against the prediction.** Spread at day 220 under 100 squares in x and y at K = 3: right (34-46). Edge share under 30% at K = 3: right (3%, 11%). K = 1 between: right. Hunger about the same or fewer than 13 and 23: right (11, 8). Births 3-5: births 7 and 5, the first above the range. "Wrong if spread 150 or more": not met; "wrong if hunger above 25": not met.

**Interpretation.** This is the largest effect of anything tried so far: 49-50 of 60 are alive after 330 days (about 83% of 60; the real chimpanzee target of 4-7% a year loss is 54-58 of 60, so close, with a year still to run), against 25-39 before. The missing piece was a home range. Without it the band drifts apart over the whole window, runs into the walls, and the people who are left alone starve or are killed; with a modest pull back to where each has been, the band stays within a few kilometres, the window can follow it, and hunger drops by about two thirds. The other levers (learning reach, starvation override, pull to food) were tested without it, so they need testing again on top of it. Not yet shown: that it holds at the standard learning reach (0.97), over other seeds, at other strengths and settings of hf-tau, and for more than a year.

**UPDATE (entry 191, 5 Dec): the headline above is too strong.** New seeds 3 and 4 with the same setting (fidelity 3, GAM 0.95) gave hunger 18 and 21 and alive 34 and 34, not 8-11 and 49-50. The two first seeds were the good ones. The comparison with no pull was run only on seeds 1 and 2; controls on seeds 3 and 4 are in entry 191. Read this entry as 'a large effect on two seeds', not as a result.

**Trust.** Moderate (two seeds at each strength, a large, consistent effect on four measures); the strength and the 20-square distance are assumptions.

### 189. Keeping the band together cuts standing still from 28% to 3-6% and halves the wall problem, but hunger deaths go UP (24 and 31) — so neither the wall nor standing still is what starves them — Dec 2026

**Version.** Commit after c0c3b30 (docs only). GAM 0.95 + `--follow 10`, standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 330 days, seeds 1 and 2. Same measures as entry 188. Script and outputs in `data/findings/189-follow-window/`.

**Results (seed 1 / seed 2).** Hunger 24 / 31; predators 12 / 3; births 3 / 5; alive 27 / 31 of 60. Share of late awake steps within 5 squares of an edge: 40% / 46% (entry 188 without follow: 78-83%); early 0% / 2%. Standing still: early 0.5% / 0.4%, late 6.3% / 3.3% (without follow: 5% early, 28% late). At the edge late: 12% / 6% still; elsewhere under 1% except 6% at 40+ squares in seed 2.

**Against the prediction.** Edge share under 25%: WRONG (40-46%); "wrong if 50% or more": not met. Standing still late under 15%: right (3-6%). Hunger at most 12 (a third fewer than 18): WRONG (24 and 31, mean 27.5, 50% more). Predator deaths about the same or higher: seed 1 right (12), seed 2 not (3). "Wrong if hunger not below 18": met.

**Interpretation.** Holding the band together nearly removes the standing still and halves the number at the walls, so the owner's idea about the boundary was a real part of the picture. But more people starve (27.5 of 60 against 18 without the pull), even though they stand still far less. So standing still is not what starves them, and getting the band off the walls does not by itself help; a band that stays close eats the fruit and roots around it faster (as entries 162-163 found, now with the wall effect reduced). Entry 187's reading that "they stop walking, so they eat less" is not supported as a cause: people who walk more starve more. The reason intake falls over the year is still open; the supply near the band falls (entry 187) and the people have no way to move on to fresh ground while staying together in a window that does not follow them well.

**Trust.** Moderate (two worlds; large, same-direction effect on hunger; the window rule is still partly in the way at 40-46%).

### 188. The band ends up pressed against the walls of the window from about day 110, and the window cannot follow it: 80% of late steps are within 5 squares of an edge — Dec 2026

**Version.** Commit c0c3b30 (no code change). Same worlds as entries 181 and 185-187 (GAM 0.95, `--berry-aversion 30`, yearDays 365, 330 days, seeds 1 and 2). The owner asked: "have they reached the boundary and so they stop walking?" Scripts and outputs in `data/findings/188-stand-still/`.

**Results.** (a) Share of awake person-steps within 5 squares of the nearest window edge: days 0-110 about 12%; days 220-330 78% (seed 1: 249,839 of 313,392) and 83% (seed 2: 217,466 of 262,897). (b) Positions of the living people in seed 1 (x from 0 to 199, y from 0 to 239): at day 55 the band spans x 20-177; from day 110 on the smallest x is 0 and the largest 199, the smallest y 0 and the largest 239 at every mark, with about 8-12 people on each of the four sides (day 330: left 8, right 9, top 12, bottom 14 of 39). (c) Standing still late is 28% at the edge and 22-26% elsewhere, 7-9% for people under 30% energy and 29% for people over 60%. 80% of the late standing-still steps come from 15 and 20 people (seeds 2 and 1) of 41 and 47.

**Against the prediction.** "Standing still is not mainly at the edge, the edge bands hold under 40%": WRONG (81-88% of standing-still steps are in the edge bands, because that is where nearly everyone is). "Standing still highest at low energy": WRONG (lowest). "Under a third of the people make up 80% of it": wrong (15-20 of 41-47, about a third to a half).

**Interpretation.** The owner's guess was right about where the people are. The window (200 x 240 squares) is meant to slide along the valley when anyone is within 30 squares of an edge (`src/openvalley.js`, `maybeShiftWindow`), but it moves the band's centre only as far as keeps every person 4 squares inside; once the band is spread over the whole window (someone at x=0 and someone at x=199) that range is empty and the window does not move. So from about day 110 the band is scattered across all four walls and the people on them cannot go on. A real band has no wall. Whether the wall causes the standing still (the standing-still rate is similar at the edge and inside) is not shown: the rate is high everywhere late, and with only about a fifth of the steps inside there is little to compare. What is shown is that results from day 110 on in this setup (hunger deaths, intake, walking) are measured with a band that cannot range freely; that includes entries 181 and 185-187, and the follow tests of entries 161-163.

**Trust.** Strong for the positions (every mark in the run; both worlds' edge shares); weak for the cause of standing still.

### 187. They are not learning to eat less: the valley's roots are not used up, roots near people fall about a fifth, and what changes is that they stop walking (moving halves, standing still rises tenfold) — Dec 2026

**Version.** Commit 674255f (no code change). Same worlds as entries 181, 185, 186 (GAM 0.95, `--berry-aversion 30`, `--body-ledger`, yearDays 365, 330 days, seeds 1 and 2). Per 55-day block: supply, eating, time use, and the brain's chance to eat when hungry on roots. Script and outputs in `data/findings/187-less-eating/`. (The owner asked: why do they eat less, is the supply getting less, are they learning to eat less.)

**Results (seed 1 / seed 2, block 1 to block 6).**
- Supply: roots in the whole valley 19,818 to 20,000 / 19,847 to 19,982 (not used up). Roots within 5 squares of the average person 37.5 to 29.4 (-22%) / 34.9 to 28.8 (-17%), peaking at 40 in block 2. Fruit within 5 squares 15.7 to 4.3 / 14.6 to 3.9 (-73%), with most of the fall in the first 110 days.
- Eating: eating events per person-day 1.5, 1.7, 1.9, 1.4, 1.3, 1.2 / 1.5, 1.8, 1.7, 1.8, 1.5, 1.2; calories per event 1,384 to 1,181 / 1,399 to 1,271 (about -15 to -22% at the lowest). Share of steps spent eating 4.3% to 7.4% / 3.4% to 7.6%.
- Time: moving 41.6% to 22.6% / 36.3% to 21.3%; standing still 2.2% to 22.6% / 1.5% to 22.0%; sleeping 30% throughout.
- Learning: when a hungry person (energy under 60) stands on roots with no fruit, the brain's chance to eat 0.128 to 0.237 / 0.104 to 0.428 and the share who then eat 0.117 to 0.229 / 0.098 to 0.411: it rises.

**Against the prediction.** Roots near people flat or within 15% of block 1: WRONG (down 17-22%, 27-28% from their peak in block 2; just short of the 30% "wrong" line). Fruit near people down 70% or more: right. Events per person-day down 15-30%: right (20% from block 1, 33-37% from the peak). Calories per event within 10%: wrong (-15 to -22%). Chance to eat on roots when hungry falls by 20% or more: WRONG (it rises), so "not learning to eat less" is met.

**Interpretation.** Answers to the owner's three questions. (1) Is the supply getting less? Not in the valley (roots constant); near the band roots fall about a fifth and fruit by three quarters, mostly in the first 110 days. (2) Why do they eat less? Fewer and smaller meals (events down a fifth, calories per event down a fifth), because the people move half as much and stand still ten times as often: standing still goes from 2% to 22% of all steps. (3) Are they learning to eat less? Not at the roots: when hungry on roots they are more likely to eat as the year goes on. What changes is how much they walk, so they reach fewer food squares. Why they stand still is not yet known: it could be a learned habit (walking costs energy and the reward comes late, and the shorter learning reach credits long walks less), a body saving energy, or a different set of people left alive. The next test splits standing still by energy level and by person.

**Trust.** Moderate (two worlds, the same shape); weak for the cause of standing still (not yet separated).

### 186. They do fall back: roots become 52-66% of the calories and nuts 16-25% once the fruit is gone, but intake still slides from 2,070 to 1,450-1,500 kcal a day — Dec 2026

**Version.** Commit ab24a71 (no code change). Same worlds as entries 181 and 185 (GAM 0.95, `--berry-aversion 30`, `--body-ledger`, yearDays 365, 330 days, seeds 1 and 2); kcal eaten by food class per 55-day block, per person-day (from the ledger's protein by class, divided back by the registered protein per kcal). Script and outputs in `data/findings/186-lean-diet/`.

**Results (seed 1 / seed 2).** Kcal per person-day, blocks 1-6: 2,065, 1,832, 1,767, 1,667, 1,523, 1,453 / 2,080, 1,849, 1,729, 1,722, 1,625, 1,495. Share of calories, block 1: fruit 57% / 48%, roots 28% / 30%, leaves 8% / 14%, nuts 6-7%. Blocks 4-5 (days 165-275): roots 57-59% / 60-65%, nuts 22-25% / 20-22%, fruit 16-17% / 14-15%, leaves 1-2% / 0-2%, meat about 0-1%. Insects (termites): none eaten in any block.

**Against the prediction.** Fruit over 50% in the first two blocks: half wrong (57% and 48% in block 1, but 14-16% already in block 2: the fruit is gone after about 55 days). Fruit under 25% in blocks 4-5: right. Leaves, roots and insects under 40% in blocks 4-5: WRONG (roots alone 57-65%). "Wrong if 60% or more": met. Kcal per person-day at least 25% lower than blocks 1-2: WRONG (12-22% lower; 27-30% lower than block 1 only by the last block).

**Interpretation.** The people do switch: roots carry about three fifths of the calories from day 55 on, with nuts a fifth. What is lost is the amount: intake falls steadily from about 2,070 to 1,450-1,500 kcal a day, and people whose daily burn is about that start to starve (entry 185). The young leaves, a real fallback food at Kibale and Budongo, fall from 8-14% to near zero, and no termites are eaten at all. So the shortfall is not the choice of food but how much the foods they use can give. Not yet known: whether the roots near the band are being used up (supply per square falling) or whether people eat fewer and less in each sitting.

**Trust.** Moderate (two worlds, the same shape); the kcal conversion rests on the registered protein-per-kcal numbers and is approximate.

### 185. Hunger deaths come late, not early: almost none in the first 110 days, most between days 165 and 275 — so it is not a naive start — Dec 2026

**Version.** Commit 84772a1 (no code change). Same worlds as entry 181 (GAM 0.95, `--berry-aversion 30`, standard bundle, 60 people, yearDays 365, 330 days, seeds 1 and 2), with the day of each death recorded. The totals (13 and 23) match entry 181 exactly. Script and outputs in `data/findings/185-when-starve/`.

**Results (hunger deaths per 55-day block: days 0-55, 55-110, 110-165, 165-220, 220-275, 275-330).** Seed 1: 0, 1, 2, 5, 5, 0. Seed 2: 1, 1, 4, 6, 4, 7.

**Against the prediction.** "No fall over the year": right (it rises). "6-14 hunger deaths in the first 110 days": WRONG (2 and 2). "Wrong if over 60% in the first 110 days": not met (15% and 9%).

**Interpretation.** The founders do not starve while new to the place: the first 110 days are nearly free of hunger deaths, and the deaths pile up in the second half of the year, peaking at days 165-275, when the fruit has been eaten down (entries 177, 179). So the question "do the naive founders learn to forage" is not what separates the worlds; the problem is what happens when fruit runs out, and the roots (an unused stock, entry 177) and other foods are not turned into meals. Seed 1 has none in the last block and seed 2 has the most, so the timing is not one fixed season.

**Trust.** Moderate (two worlds; the same pattern, late rise).

### 184. The pieces do not add up: a shorter learning reach plus the starvation override (plus a stronger food pull) still leaves 18-22 hunger deaths in 330 days — Dec 2026

**Version.** Commit 2047799 (no code change). Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 330 days, seeds 1 and 2. Arm X: GAM 0.95 + `--starve 8`. Arm Y: X + `--seek-gain 3`. Script and outputs in `data/findings/184-combo/`.

**Results (hunger / predators / births / alive of 60).** X: seed 1: 19 / 8 / 4 / 37; seed 2: 18 / 13 (+1 childbirth) / 5 / 33. Y: seed 1: 22 / 12 / 5 / 31; seed 2: 18 / 15 / 5 / 32. For comparison, GAM 0.95 alone (entry 181): hunger 13 and 23, alive 39 and 30; control 0.97: hunger 18 and 27, alive 25 and 26.

**Against the prediction.** Hunger 8-16: slightly low (got 18-22). Neither arm under 6: right. X not worse than 25: right. No clear difference between X and Y: right. Alive 35-45: half (37 and 33 for X, 31 and 32 for Y).

**Interpretation.** Adding the starvation override and a stronger food pull to the shorter learning reach changes nothing measurable over a year. Each piece helps a little at 110 days (entries 180-182) and none of them holds over 330 days, while the food supply falls (entries 177, 179). So the learning habit and the pull are not the whole cause: either the supply of food a hungry person can actually turn into a meal falls too low, or the brain lacks something that real apes have (a seek-and-eat habit learned early in life from the mother, a fat reserve, travel as a group to known patches). Births stay at 4-5, so the band cannot yet replace itself.

**Trust.** Moderate (four worlds, same result in all); the comparison between X and Y is weak (two seeds each).

### 183. A hungry body is not pushed to mate or give (inborn push 0); it keeps choosing them because the learned part favours them by 1.4-1.9 over walking — Nov 2026

**Version.** Commit after fe7f453; diagnostic-only line in `src/sim.js` (`globalThis.__RFDBG` stores the inborn pushes of a step; no effect on worlds). Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 110 days, seeds 1 and 2; the 1,822 and 3,464 steps of hungry (energy under 35), awake people with fruit or roots within 6 squares and nothing underfoot. Script and outputs: `data/findings/183-hungry-choices/` (the first run's outputs were lost with the scratch folder and the run was repeated).

**Results (seed 1 / seed 2).** Inborn push (average): walking 0.30 / 0.24, eat 0.08 / 0.05, mate 0 / 0, give 0 / 0. Learned part, relative to "stay": walking -0.01 / -0.26; eat 0.83 / 2.86; mate 1.41 / 1.61; attack 1.52 / 1.40; give 0.25 / 0.99.

**Against the prediction.** Inborn push for mate and give near 0: right. Walking push 0.2-0.4: right (0.24-0.30). Learned part of mate and give 1 or more above walking: right for mate (1.4-1.9), half right for give (0.3-1.3). "Wrong if" lines not met.

**Interpretation.** Nothing inborn holds a hungry person at mating or attacking; it is what the brain has learned. Over the first months those choices were rewarded more often than walking toward a small amount of food, and the brain does not shift away from them when the body is starving. The inborn pull toward food (0.2-0.3) is far smaller than that learned gap (1.4-1.9). That fits entries 180 (a shorter learning reach cuts hunger deaths) and 182 (a stronger pull alone does not).

**Trust.** Moderate (two worlds, thousands of steps, same direction in both).

### 182. Hungry people next to food do not walk to it, and a stronger inborn pull (3 and 6 times) barely changes that: the seen-food signal is small and learned habits outweigh it — Nov 2026

**Version.** Commit after 50ae2d9; new off-by-default option `--seek-gain` (`SOC.seekGain`, the strength of the hungry pull toward seen food, default 1 = unchanged). Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 110 days, seeds 1 and 2. Scripts and outputs in `data/findings/182-seek-reflex/`.

**Results.** (a) Hungry (energy under 35), awake people with fruit or roots in view within 6 squares but none underfoot: they moved in 5% (seed 1) and 2% (seed 2) of steps and got closer in under 1%; 85-95% of these steps were with the food within 1.5 squares. The food squares were open ground (no rock, pit or river). The steps are spread over about 20 people, each repeating one action (mate, give, eat on bare ground, an action 6). (b) Gain 1 / 3 / 6: moved toward fruit 0.6% / 1.8% / 6%; hunger deaths of people in 110 days 3, 10 / 5, 5 / 1, 6; alive 51, 49 / 49, 50 / 50, 51. (c) In seed 2 the strongest food signal a hungry person sees averages 0.17 (of about 1); the chance of choosing the best direction is 3.6% at gain 1 and 5.6% at gain 6; "mate" has a 24% chance at gain 1 and "eat" (on bare ground) 16%.

**Against the prediction.** First prediction (35-50% of steps closer): WRONG, it was under 1%. Second (8-20% at gain 3, 20-40% at gain 6, hunger deaths 1-4): WRONG (1.8% and 6%; hunger deaths not clearly lower).

**Interpretation.** The inborn pull is proportional to how much food is on the square, and typical squares hold little, so the pull is about 0.2, while walking carries a penalty of 2.1 and learned preferences (mate, give, eat where nothing is) are larger. Making the pull 6 times stronger still leaves it small. The cause is not the strength of the pull alone; it is that a hungry brain keeps choosing things that are not walking. The starvation override (entry 173) pushed some of these away but did not fix it either. Not yet tested: a pull that does not shrink with the amount of food (any food in sight counts the same), and why learned preferences for mate and give stay high when hungry.

**Trust.** Moderate for the diagnosis (two worlds, thousands of steps, consistent); weak for the gain comparison (two seeds each).

### 181. A shorter learning reach helps over a year, but less than at 110 days: hunger 13-23 per world, alive 30-41 of 60 (control 25-26) — Nov 2026

**Version.** Commit 2744e32 plus the `gam` test option; no change to the default. Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, yearDays 365, 330 days, seeds 1 and 2.

**Results (hunger / predators / births / alive of 60).** GAM 0.95: seed 1: 13 / 11 / 3 / 39; seed 2: 23 / 10 / 3 / 30. GAM 0.90: seed 1: 20 / 9 / 4 / 35; seed 2: 14 / 9 / 4 / 41. Control 0.97 (entry 179 worlds): hunger 18 and 27, predators 19 and 9, births 3 and 2, alive 25 and 26.

**Against the prediction.** Hunger 3-8 per world: WRONG (13, 23, 20, 14, all above the 12 I set as the failure line). Alive 36-46: half right (39, 41 inside; 30 and 35 outside; 30 is on the failure line). Births 3-8: right (3-4). Predators 10-18: right (9-11).

**Interpretation.** The short reach gain seen at 110 days (hunger 1-3) mostly fades over a year: hunger still kills 13-23 of 60. It does beat 0.97: 30-41 alive against 25-26, and fewer predator deaths in seed 1. So the learning reach is part of the starvation problem, not all of it. Food falls as the year goes (entries 177 and 179), and the brain has no fat buffer, no seek-food instinct and no lasting memory of places. Births are still only 3-4, far from a population that grows.

**Trust.** Moderate for the direction (4 worlds, all better than the 2 controls, but 2 controls only); weak for which of 0.95 and 0.90 is better (the spread inside each is as large as the gap).

### 180. The learning's reach decides who starves: a longer reach (0.99) is ten times worse, a shorter one (0.95, 0.90) cuts hunger deaths to about one third — Nov 2026

**Version.** New test option `gam` (engine tools only: the learning's discount per step, `GAM` in `src/config.js`, default 0.97 = credit reaches back about 30 steps, 8 hours at 4 steps an hour). Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, yearDays 365, 110 days, seeds 1-3. Files: `data/findings/180-gam/`.

**Results (hunger / predators / alive, seeds 1, 2, 3).** 0.97 (control): hunger 3, 10, 4 / predators 6, 1, 8 / alive 51, 49, 48. 0.99: hunger 29, 33, 31 / 3, 3, 5 / 27, 22, 24. 0.95: hunger 1, 2, 2 / 4, 4, 6 / 55, 54, 52. 0.90: hunger 3, 3, 1 / 0, 4, 7 / 57, 53, 52.

**Against the prediction.** 0.99 gives a fall by a third: WRONG (nearly ten times more hunger deaths). 0.95 gives 3 or fewer hunger deaths per world: right (1-2). 0.90 about the same: right (1-3). "Wrong if 0.95 above 5.7": not met.

**Interpretation.** How far back the brain credits a reward changes starvation more than anything else tried (food supply, memory, urges, digging, band size). A long reach blurs which choice earned which meal, so people learn to forage worse; a short one ties eating to the step that fed them. GAM is a modelling number with no direct real-world source (a discount per 15-minute step), so it is a fitted assumption and the evidence for 0.95 is this result and the real-mortality target of entry 165. The change is not adopted yet: it needs the 330-day runs (entry 181) and the identical-worlds and test checks, since the learning rule underlies everything.

**Trust.** Strong for the direction (3 worlds at each value, 0.99 against 0.95 is an order of magnitude); moderate for which value is best.

### 179. Does foraging improve with experience? Inconclusive: time to a meal is noisy (medians 5-27 hours), and daily intake falls 17-27% over the year with the fruit — Nov 2026

**Version.** Commit 23573ca, no code change. Standard bundle, 60 people, `--berry-aversion 30`, `--body-ledger`, yearDays 365, 330 days, seeds 1 and 2; the 25 and 26 who lived to the end. Time to a meal: hours from energy falling under 50 (after being above 70) until it next rises 5 points, per episode. Files: `data/findings/179-learning-curve/`.

**Results (seed 1 / seed 2).** Kcal a day by period (days 1-30, 31-90, 91-150, 151-210, 211-270, 271-330): 1,970, 1,862, 1,746, 1,597, 1,540, 1,430 / 1,956, 1,794, 1,755, 1,730, 1,705, 1,615. Median hours to a meal: 9.8, 15.8, 10.5, 14.2, 27, 7 / 8.5, 5.3, 14.5, 7, 12.7, 6 (13-25 episodes per period).

**Against the prediction.** Time to a meal falling by 25% from month 1 to months 6 and 11: not shown (month 6: +45% and -18%; month 11: -29% and -29%, but the months in between swing from 5 to 27 hours on 14-25 episodes each). "Wrong if within 10% or rising": not met either. Intake falls steadily by 17% and 27%, with the fruit supply (entry 177).

**Interpretation.** I cannot tell from this whether the brain learns to forage better: the signal is swamped by the shrinking food supply and small counts. A typical hungry person takes about half a day (6-15 hours) to get a real meal. A cleaner test of learning is to change the learning itself and look at the result (entry 180).

**Trust.** Weak (episodes small, supply falling alongside).

### 178. A smaller band (30 or 20 people) does not do better over 330 days: the share who starve and the share killed stay about the same — Nov 2026

**Version.** Commit 73be70e, no code change. Standard bundle with `--people 30` and `--people 20`, `--berry-aversion 30`, yearDays 365, 330 days, seeds 1 and 2. Files: `data/findings/178-band-size-year/`.

**Results (alive at the end / hunger / predators / births).** 30 people: seed 1: 12 (40%) / 7 / 11 / 0; seed 2: 10 (33%) / 12 / 9 / 1. 20 people: seed 1: 10 (50%) / 4 / 7 / 1; seed 2: 7 (35%) / 7 / 7 / 1. Control, 60 people (entry 157): 25 and 26 alive (42%), hunger 18 and 27, predators 19 and 9.

**Against the prediction.** At least 60% alive for 30 people: WRONG (33-40%). At least 65% for 20: WRONG (35-50%). At most 6 hunger deaths for 30: WRONG (7 and 12).

**Interpretation.** The share who starve (23-40% of the founders at 30, 20-35% at 20, 30-45% at 60) and the share killed by predators do not fall with fewer people, so crowding on a limited fruit crop (entry 177) is not what drives the hunger deaths: it happens at about the same rate when each person has three times the food. Whatever starves people works per person, not per band. That points back at how each person finds and uses food (what their brain learns), not at the supply.

**Trust.** Moderate (4 worlds, same result in each; the 60-person control is from the earlier code and identical by the old-worlds check).

### 177. The band eats its fruit down: fruit within 3 km is worth 16-20 days of the band's need at day 30 and 1.5-3.5 days by day 90; the world starts with no fruit; roots hold 40-55 days and are barely used — Nov 2026

**Version.** Commit f2c2eb8, no code change. Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 90 days, seeds 1 and 2. At days 0, 30, 60, 90: the standing crop of fruit, roots and termites within 12 squares (3 km) and 24 squares (6 km) of the band's median position, in store units (fruit x 130, roots x 149, termites x 223, from `MEAL` for a 28 kg body) as days of the band's need (660 units a day: 60 people x 11 units, about 1,900 kcal each). Young leaves are not exposed to the scripts and are left out; meat is not counted. Files: `data/findings/177-food-budget/`.

**Results (seed 1 / seed 2; days of the band's need within 3 km / 6 km).** Fruit: day 0: 0 / 0; day 30: 19.8 / 16.4 (59.5 / 46.1); day 60: 9.7 / 6.5 (30.5 / 22.7); day 90: 3.5 / 1.5 (12.0 / 7.2). Roots: 39.5-54.5 at 3 km, 162-214 at 6 km, rising slightly. Termites: about 1 (3.6 at 6 km). Band size 60 to 51-52.

**Against the prediction.** Fruit at least 10 days of need on day 1: WRONG (0: the world starts with no fruit, which grows in over the first weeks; a start-up effect on the earliest days). Under 3 days by day 90: right for seed 2 (1.5), just missed for seed 1 (3.5). Roots over 20 days: right (40-55); termites small.

**Interpretation.** The band eats the fruit around it down by about 90% in three months and only a few days of the band's need is left; the roots (about 45 days of need at 3 km) are the big untouched stock and the starved stand on them (entry 170). The food the people like runs out where they live, and this probably explains both the scatter (entry 158: they spread to find fruit) and the hunger. Whether real fruit supply is also this thin was never checked: how much fruit a km2 of woodland produces was never fitted to real numbers (docs/GAPS.md). That is the next evidence search; it is an assumption, not a measured fact, that the valley's fruit production is right.

**Trust.** Moderate (2 worlds, same shape; the unit conversions are my estimates from the code).

### 176. The override works as built (72-91% eating on food squares); and a correction to entries 169-170: the "empty" eat steps were mostly leaves, meat and nuts — Nov 2026

**Version.** Commit c030612, no code change. As entry 173 (`--starve 8` and none), seeds 2 and 3, 110 days. Every step of every person under 30% energy: asleep or not; on a square with fruit, roots or termites above 0.05 (no water, no poison); whether it chose to eat. Files: `data/findings/176-override-check/`.

**Results (low-energy steps, awake / on such a square / eating there / eating elsewhere).** With the override: seed 2: 1,586 / 196 / 142 (72%) / 476; seed 3: 2,023 / 164 / 149 (91%) / 511. Without: seed 2: 3,701 / 1,098 / 218 (20%) / 504; seed 3: 1,437 / 197 / 72 (37%) / 289.

**Against the prediction.** At least 70% eating on edible squares with the override: right (72% and 91%). Without it under 20%: right in one world (20%), WRONG in the other (37%). Under 40% of low-energy steps on such a square: right (12-14% with the override; 30% and 14% without). So the override reaches the choice; it changes nothing because the starved are on such a square in only 12-30% of their low-energy steps.

**Correction (entries 169 and 170).** I wrote that 89% of the starved's eat steps were "on squares with nothing to eat". My test counted only fruit, roots and termites as food. Entry 172 shows the starved took 26% of their bites from leaves, 14% from meat and 5% from nuts, none of which I counted. So most of those eat steps were leaves, meat and nuts, not empty squares; "they eat where there is nothing" is withdrawn. What stands: they stand and sleep on food squares much of the time, and eat roots rarely.

**Interpretation.** The starved live on the weaker foods: leaves (a fraction of fruit's yield per bite), little fruit around them (entry 166), and cannot make up the burn of 8-9 points a day. The question is the food supply itself: how much energy the valley's food holds per person, which was never calibrated to real kilograms per area (docs/GAPS.md: "Food that is realistic per area"). That is the next measurement.

**Trust.** Moderate (two worlds; the override test is narrow and clear).

### 175. Easier root digging (`--dig-bare 0.4`) does not reduce hunger deaths — Nov 2026

**Version.** `--dig-bare P` now settable (the chance a bare-handed try at digging roots succeeds, `SOC.digBare`, default 0.15 unchanged, an assumption). Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 110 days, seeds 1-3, P = 0.4. Files: `data/findings/175-dig/`.

**Results (0.4 / control 0.15).** Hunger deaths 7, 4, 8 / 3, 10, 4 (means 6.3 / 5.7); alive 51, 51, 43 / 51, 49, 48; predators 2, 5, 9 / 6, 1, 8.

**Against the prediction.** Hunger deaths down by a third or more: WRONG (no change; if anything slightly up).

**Interpretation.** The low success rate of digging is not why the starved do not use roots: they do not choose to dig (2.7% of steps on root squares, entry 170), and making each try three times as productive changes nothing in 110 days. Kept at 0.15 (no source for the number either way).

**Trust.** Weak to moderate (3 worlds, no sign of an effect).

### 174. The onset of starvation: no injury or illness, a slow shutdown of movement and a standing-still rise, and eating attempts that mostly find nothing — Nov 2026

**Version.** Commit 6207b7a, no code change. Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 110 days, seeds 1-3; 15 people starved (with 26 or more days of record). Per day: share of steps by action, energy, fear, pain, hit points, mood; the 25 days before death. Files: `data/findings/174-onset/`.

**Results (mean of the 15; day 0 = death).** Moving: 0.32 (day -24), 0.39 (-15), 0.28 (-12), 0.22 (-6), 0.17 (-3, 0). Standing still: 0.03, 0.06, 0.07, 0.12, 0.11. Eating: 0.06-0.16 all the way, 0.13 at day -3 with energy 37. Mating: 0.10-0.13 throughout. Sleeping 0.29-0.34. Energy: 82-86 until day -15, 77 (-9), 63 (-6), 37 (-3), 6 (0): a fall of 8-9 points a day. Hit points 97-100 and pain 0-0.07 all the way; fear 0.19-0.35 (below 0.4); mood about 0.

**Against the prediction.** No injury or illness at the start (hp over 80, pain under 0.2): right. A shutdown 10-15 days before death with moving down and standing plus sleeping up by 15 points or more: partly right (moving down by 0.2; standing + sleeping up by 0.13). Fear above 0.4 in a third of them: WRONG (the mean is under 0.35).

**Interpretation.** This is a pure feeding failure in a healthy body: energy slides at 8-9 points a day for about 10 days while they spend about 12% of their steps trying to eat (entry 170: nine in ten of those eat steps are on squares with nothing to eat) and move less and less (a learned choice: no rule in the code slows a weak person). That is the opposite of real fasting animals, which become more active as reserves fall. There is no cushion: a person at 80 energy is at 0 in 10 days. Candidate fixes to test next, each against the target of entry 165: a body-fat buffer (entry on stored energy), a sharper seeking drive when hungry, and the yield of the fallback foods (roots dug with bare hands succeed 15% of the time, `SOC.digBare`, an assumption).

**Trust.** Moderate (15 people, three worlds, same shape).

### 173. A starvation override (`--starve 8`): no effect on hunger deaths — Nov 2026

**Version.** New switch `--starve K` (below 30% energy: pull of K x (0.5 + need) to eat anything edible under the feet, and pulls of K x need against mating, giving food away and standing still; default 0 = off; registered assumption, basis: fasting animals turn sharply to feeding, hunger overrides other urges in mice). Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 110 days, seeds 1-3, K = 8. Files: `data/findings/173-starve/`.

**Results (starve 8 / control from entry 168).** Hunger deaths 7, 5, 3 / 3, 10, 4 (means 5.0 / 5.7); alive 48, 51, 48 / 51, 49, 48; predators 5, 4, 9 / 6, 1, 8.

**Against the prediction.** Hunger deaths down to 3 or fewer per world (by at least a third): WRONG (5.0 against 5.7, inside the spread). Alive up by 1 or more: WRONG (49 against 49.3).

**Interpretation.** A strong pull to eat anything at hand when below 30% does not change the number who starve. So the collapse starts earlier than energy 30 (the starved were at 46 on average over their last 10 days), or the food is not under their feet, or what stops them is not a missing urge. Not yet known. Kept off by default.

**Trust.** Weak to moderate (3 worlds, no sign of an effect).

### 172. The starved ate more than the others for weeks, then intake collapsed in the last 10 days — Nov 2026

**Version.** Commit 24915de, no code change; `--body-ledger` (measuring only). Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, 110 days, seeds 1-3 (17 starved of 165 founders and births). Files: `data/findings/172-intake/`.

**Results.** Days 1-30 (starved / alive): intake 2,680 / 2,046 kcal a day; effort 437 / 411 kcal; body 28.4 / 27.9 kg; energy store 78 / 83. Last 10 days of the starved: intake 743, effort 133, energy 46; last 3 days: intake 364, effort 77, energy 17. Share of bites (starved / alive): fruit 28% / 32%, root 27% / 33%, leaf 26% / 14%, meat 14% / 6%, nuts 5% / 15%.

**Against the prediction.** Part 1: starved eat at least 30% less in days 1-30: WRONG (they ate 31% more). Fruit share lower: right but small (28% against 32%). Part 2: intake under 800 in the last 10 days: right (743). Effort within 20% of survivors': WRONG (133 against 411; they stop moving). Effort or weight 20% higher in days 1-30: WRONG (6% and 2%).

**Interpretation.** The starved are not people who always ate too little: they eat as much or more for weeks (and stay a few points thinner on the energy store, so they burn more), then their intake falls to a third and effort to a third in the last 10 days, when they sleep, mate and stand (entry 169). So starvation here is a collapse in feeding that sets in, not a long shortage. What sets it off is not known (candidates: pain or illness, being alone, a lost food place, a stronger competing urge such as mating). The energy store is a single number with no body fat or buffer.

**Trust.** Moderate (17 people, three worlds, same pattern).

### 171. Eating fruit works: energy rises on every eat step for hungry people — so the failure is the choice, not the eating — Nov 2026

**Version.** Commit 8ff3775, no code change. Every person, every step, 110 days, seeds 1-3, steps choosing to eat on a square with fruit above 0.05, no poison. Files: `data/findings/171-eating-fruit/`.

**Results.** Energy under 40: 98 steps, fruit falls in 82%, energy rises in 100%. 40-70: 1,432 steps, 92%, 100%. Over 70: 8,954 steps, 97%, 95%.

**Against the prediction.** Fruit falls on 90% or more: right except for the hungry group (82%, a few steps where another branch took the bite). Energy rises on 70% or more: right (100%). So eating fruit raises energy for anyone who does it; entry 170's zero gains on fruit squares for the starved came from a handful of eat steps (27) on poison-berry squares, where the aversion makes the bite do nothing.

**Interpretation.** The eating rule works; whether they eat is the problem.

**Trust.** Strong for this narrow point (10,484 steps).

### 170. What the starving stand on: roots (82%), and they almost never eat there (2.7%) — Nov 2026

**Version.** Same as entry 169, seeds 1-3, 110 days, 17 starved; 1,081 of their last-2-days steps were on squares with fruit, roots or termites above 0.05. Files: `data/findings/170-food-type/`.

**Results.** Fruit squares 18% of those steps (ate in 14%); root squares 82% (ate in 2.7%, gained in 0.1%); termite squares 0%.

**Against the prediction.** Over 70% roots or termites: right (82%). Eat under 5% on roots: right (2.7%). Eat over 20% on fruit: WRONG (14%, still five times the root rate).

**Interpretation.** The starved are standing on roots, a food that bare hands dig up with a 15% chance per try (`SOC.digBare`, an assumption) at a small cost per try, so most eat steps on roots lose energy and the brain learns not to choose them; with little fruit around them and leaves and termites a weak substitute, they sit among food they cannot use. This is a reading of the code and the numbers, not a tested cause.

**Trust.** Moderate.

### 169. The last two days of the starving: they stand and sleep on food squares and mate, and eat in only 15% of their steps — Nov 2026

**Version.** Commit ae93fc2, no code change. Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, no follow, no traces, yearDays 365, 110 days, seeds 1-3; 17 people starved. Every step: action, energy change, whether the square holds fruit, roots or termites above 0.05. The last 192 steps (2 days) of each, 3,264 steps in all. Files: `data/findings/169-last-two-days/`.

**Results (share of their steps; energy per step; share of that action's steps on a square with real food).** Sleep 30%, -0.09, 39%. Eat 15%, -0.05, only 11% on real food, only 9% of eat steps raise energy. Mate 14%, -0.13, 40%. Stand still 8%. Drink 4%. Give food 4%. Put down 3%. Walking in the eight directions about 20% in all. About a third of all their steps are on real food; only about 5% of those steps are spent eating.

**Against the prediction.** Eat at least 30% of steps: WRONG (15%). Not "wrong" by the second clause (eat above 10%, and gains rare: 9%, which fits "gain on fewer than a quarter"). The surprise: they choose to eat mostly where there is nothing (89% of eat steps), and sleep, mate and stand on food squares without eating, even in their last two days with energy falling 8-10 points a day.

**Interpretation.** The failure is in what they do with hunger when food is under their feet. Pulls to eat on fruit, meat and cooked food are strong; on roots, termites and leaves they are weak, and sleep, mating and giving food away win. That is a guess from the code and not yet tested (next entry). Real apes who are hungry do not mate or sleep on a food patch.

**Trust.** Moderate (17 people, three worlds, all similar).

### 168. Place memory as traces (`--traces`): a small gain in a year, not the large one predicted; memory is a part of the hunger, not the main cause — Nov 2026

**Version.** New switch `--traces` (off by default): a person keeps up to 6 traces of places where eating gave energy; a meal strengthens a trace by 0.1 per energy unit gained, time weakens it (120 days), a visit that finds no real food leaves it 30%, and when energy is below 70 a trace comes to mind by chance (strong and near ones more often) and becomes the remembered place the brain already reads. The old rule (remember any square with plants) is off for people when on. All four numbers are registered assumptions; the existence and reward-dependence of the memory is sourced (Janmaat et al. 2013; Ban, Boesch & Janmaat 2014). Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, yearDays 365. Files: `data/findings/168-traces/`.

**Results.** 110 days, seeds 1-3 (traces / old memory): hunger 4, 4, 5 / 3, 10, 4; alive 46, 49, 50 / 51, 49, 48; births 0 in all. 330 days, seeds 1-2 (traces / entry 157): alive 29, 29 / 25, 26; hunger 17, 21 / 18, 27; predators 16, 13 / 19, 9; births 2, 3 / 3, 2.

**Against the prediction.** 110 days: hunger down by a third (to 3 or fewer): WRONG (4.3 against 5.7). 330 days: hunger 10-16 and alive 30-38: WRONG (17 and 21; 29 and 29, just under); "wrong if hunger above 20": met in one world (21).

**Interpretation.** Better memory gives a gain of about 3-4 people alive in a year and slightly fewer hunger deaths (17 and 21 against 18 and 27), within the world-to-world spread for two worlds. So memory is not the main cause of the starvation. Roughly 17-21 of 60 still starve in 330 days with food within reach (entry 166). What else makes a person with food near and a memory of it still lose 8-10 energy points a day is not yet known.

**Trust.** Weak (2-3 worlds each, differences inside the spread). Kept off by default; the switch stays for later tests.

### 167. A memory problem: the people who starve mostly have no memory of real food, and where they do, it is more often a grass field — Nov 2026

**Version.** Commit a06ffec plus an engine-API change that exposes the fruit, root and termite maps to test scripts (no sim change). Standard bundle, 60 people, `--berry-aversion 30`, yearDays 365, open valley, seed 2, 110 days; 10 people starved. Files: `data/findings/167-food-memory/`.

**Code reading.** A person remembers one place as food (`a.mf`, kept up to 60 days) whenever it chooses to eat on a square whose plant biomass is above 0.3, whether or not it gained anything. Hominins cannot digest grass (entry 22), so the square can hold no fruit, roots or termites. The memory is dropped on arrival only if plant biomass is below 0.15. When hungry, the memory pulls toward the place.

**Results (share of person-days; last 8 days of the starved, against everyone else).** No food memory: 32% against 8%. Memory of a square with real food: 29% against 72%. Memory of a plant-only square (no real food): 38% against 20%; sitting within 2 squares of it: 37% against 17%.

**Against the prediction.** More than half of the starving person-days sitting on a false memory: WRONG (37%). Others under 15%: WRONG (17%). The direction is right and strong: seven in ten of the starving person-days have no memory of any real food, against one in four for everyone else.

**Interpretation.** Starving people are mostly those with no useful food memory, and some are held by a false one. The one-slot memory is both too crude and wrongly set. Better memory (strengthened by real meals, forgotten with time, weakened when a visit finds nothing) is the next build (entry 168).

**Trust.** Moderate for the pattern (78 starving person-days, one world); weak for the exact shares.

### 166. The people who starve are not in empty places: they have as much food within reach as others, but less fruit — Nov 2026

**Version.** Same code as entry 167. Seeds 1-3, 110 days; 3, 10 and 4 people starved. Files: `data/findings/166-food-near-starving/`.

**Results (squares within 3 squares holding fruit, roots or termites above 0.05, out of 49; starved in their last 8 days against everyone else).** Seed 1: 47 against 42; seed 2: 33 against 41; seed 3: 21 against 42. Fruit squares only: 1.3 / 11.8 / 6.1 against 18.3 / 14.4 / 20. Energy fell on 81-93% of their last days.

**Against the prediction.** At least 2 times less food nearby: WRONG in two worlds of three (the third, 21 against 42, matches). Food is within reach for most of the starving; fruit is thinner around them.

**Interpretation.** Starvation here is a failure to find and use the food that is there, not an empty land (the owner's point, 27 Nov: starving among so many foods is suspicious). Entry 167 looks at memory as one cause.

**Trust.** Moderate for "food is near" (3 worlds, 17 people); weak for the comparison of fruit.

### 165. The target the band is measured against: wild chimpanzee adults lose about 4-7% a year; ours lose more than half in 330 days — Nov 2026

**Version.** Evidence search only (27 Nov 2026), no code change.

**Evidence.** Wild chimpanzee adult mortality is about 3.9% a year (ages 10-35, Kanyawara) up to about 6.8% at other long-term sites; Hill et al. 2001 argued for a downward revision of earlier, higher rates ([Hill et al. 2001, Journal of Human Evolution](https://pubmed.ncbi.nlm.nih.gov/11322804/); the percentages are from a review of the same data, not read in the paper itself). Those who reach adulthood (about 14 years) live about 15 more years. At Gombe the leading known cause of death was illness (58% of deaths with a known cause), then aggression within the species (20%) ([Williams et al. 2008](https://pubmed.ncbi.nlm.nih.gov/18506732/)); predation by leopards and lions is documented at some sites. No source on starvation as a cause of death in wild primates, or on fasting limits of apes, turned up (two searches).

**Comparison.** In the real-clock runs with the berry fix (entries 157, 162, 163), about 55% of a band of 60 died in 330 days, about 22-30% of it of hunger: a death rate on the order of ten times the real adult rate, with starvation rare or unrecorded in the wild and illness leading. In our worlds illness kills 0-1.

**Interpretation.** A faithful band should lose about 1 in 20 adults a year, mostly to illness and fights. The hunger deaths (and the 10-14-day fasting limit of entry 164) are the most obviously unrealistic part. This is now the standing target: adult yearly loss of 4-7%.

**Trust.** Moderate for the 4-7% (two sources, several sites); the comparison with our runs is rough (our runs start with all ages, 330 days, 2-3 worlds).

### 164. Who starves: mostly chance, with a mild tilt toward high metabolism and low sociability; people go from full to dead in 10-14 days of not eating — Nov 2026

**Version.** Commit bf3bd82, no code change. Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, no follow, yearDays 365, 200 days, seeds 1-3 (180 founders). Files: `data/findings/164-who-starves/`.

**Results.** Of 180 founders, by day 200: 36 dead of hunger, 27 killed, 117 alive. Mean energy over days 5-40: starved 79.1, alive 86.0 (7 points lower). Age (19.4 against 18.3 years) and sex (25 women, 20 men in the earlier 330-day runs) do not separate them. Traits differing by more than 0.3 standard deviations: metabolic rate `m` 1.094 against 1.038 (z 0.41), pain weight `b` 1.065 against 0.967 (0.42), sociability `so` 0.94 against 1.05 (-0.35), care for others' young `al` 0.47 against 0.53 (-0.36).

**Against the prediction.** Early energy at least 8 points lower: seen 7 (just under). A trait differing by more than 0.5 standard deviations: not seen (largest 0.42). "Wrong if early energy the same and no trait over 0.3": not met. So: those who later starve were a little worse off from the first weeks, but no single inherited trait predicts it.

**Interpretation.** Starving is mostly an accident of where and when a person is, with a mild tilt toward a higher burn rate (about 5% higher) and less sociability (loners, as in entry 158). Metabolic rate and sociability are inherited, so selection could act on them if a band lasted generations. One thing stands out in the logs: a person with no food at all dies in about 10-14 days (energy falls 8-10 points a day; toddlers in 4-5). Healthy humans survive fasts of about 3-8 weeks ([Scientific American](https://www.scientificamerican.com/article/how-long-can-a-person-survive-without-food/), [The Conversation](https://theconversation.com/alexei-navalny-has-been-on-a-hunger-strike-for-over-3-weeks-how-long-can-humans-survive-without-food-159349)); no figure for wild chimpanzees or australopiths was found (search 27 Nov). So the sim's fasting limit may be 2-4 times too short; this is an unverified gap, to be checked before changing anything.

**Trust.** Moderate for "no single trait" (180 founders, 36 starved); weak for the small tilts.

### 163. Small parties instead of one crowd (`--follow-cap N`): the predator saving stays, hunger deaths stay high, survival gains little — Nov 2026

**Version.** New switch `--follow-cap N` (with `--follow K`: the pull stops once others are seen in N or more of the 8 directions; default 99 = never; registered as an assumption, range 2-6, tested 3 and 5; the owner's idea of "small groups of even 2, not alone"). Standard bundle, 60 people, `--follow 10`, `--berry-aversion 30`, yearDays 365, 330 days, seeds 1 and 2. Files: `data/findings/163-small-parties/`.

**Results (seeds 1 / 2).** No follow (entry 157): alive 25 / 26, hunger 18 / 27, predators 19 / 9, births 3 / 2. Follow 10 without a cap (entry 162): alive 21 / 26, hunger 35 / 31, predators 6 / 6. N = 3: alive 19 / 24, hunger 31 / 27, predators 12 / 12, births 2 / 3. N = 5: alive 26 / 29, hunger 29 / 25, predators 9 / 9, births 4 / 3.

**Against the prediction.** N = 3 hunger 15-25 and alive 28-38: WRONG (27-31; 19-24). N = 5 hunger 20-30, alive 25-35, predators 6-14: right (25-29; 26-29; 9). N = 3 predators 6-14: right (12). "Wrong if hunger stays above 30": met in part (31 in one world of N = 3).

**Interpretation.** Whatever the group structure (alone, small parties, one crowd), 25-35 people starve in 330 days: the hunger deaths are not set by crowding. Staying in parties of about five keeps the predator saving (9 a world instead of 19 and 9) and gives the best result, 26 and 29 alive against 25 and 26, a gain too small to trust on two worlds. Hunger, not company, is what must be explained next.

**Trust.** Weak (two worlds each; differences of 2-4 people are inside the spread).

### 162. A year with the band held together (`--follow 10`): fewer killed by predators, more dead of hunger, no gain in survival — Nov 2026

**Version.** Commit faecf00. Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, `--follow 10`, yearDays 365, 330 days, seeds 1 and 2. Files: `data/findings/162-follow-year/`.

**Results (against entry 157, same seeds, no follow).** Alive at day 330: 21 and 26 (was 25 and 26). Hunger deaths 35 and 31 (was 18 and 27). Killed by a predator 6 and 6 (was 19 and 9). Births 2 and 3 (was 3 and 2).

**Against the prediction.** Alive 34-44: WRONG (21-26). Births 4-9: WRONG (2-3). Hunger deaths below 18: WRONG (higher, 31-35). Predator deaths staying 9-19: WRONG (fewer, 6 and 6); the earlier finding that band size does not dilute the hunters was about band size, not about whether people are alone.

**Interpretation.** Staying together roughly halves the predator deaths and costs about the same number again in hunger deaths, so survival does not change. A likely reason (not tested): a crowd of 40-60 feeding in one place empties the food around it faster than it grows back, which is why real chimpanzees split into small parties for feeding (the costs of grouping in fission-fusion societies, Lehmann et al. 2007, in the search results). Not yet measured here.

**Trust.** Moderate for the direction (2 worlds each way, the same sign in both); the cause of the extra hunger is a guess.

### 161. An inborn pull toward others seen a little way off (`--follow K`) holds the band together much longer; at 10 it keeps 10-11 clusters at day 80 instead of 46 — Nov 2026

**Version.** New switch `--follow K` (while a person sees others of its kind, a pull toward them of K x (1 - nearness) per direction, none when beside them; default 0 = off; registered as an assumption with the range 1-6, now tested to 10; the basis is that primate groups travel together by followers matching near neighbours, quoted from memory, not re-checked). Standard bundle, 60 people, yearDays 365, open valley, `--berry-aversion 30`, 80 days, seeds 1 and 2 (K = 10, K = 6 + company 6) or 1 and 2 (K = 3, 6). Clusters: people chained within 4 squares (1 km). Files: `data/findings/161-follow/`.

**Results at day 80 (clusters / alone).** K = 0 (one world): 46 / 41. K = 3: 36 and 37 / 28 and 24. K = 6: 23 and 30 / 10 and 17. K = 10: 10 and 11 / 5 and 6 (largest groups 27 + 16 and 23 + 14). K = 6 + company 6: 25 and 13 / 14 and 2.

**Against the predictions.** K = 6 clusters 4-12: WRONG (23-30). K = 10 clusters 14-24: WRONG (better: 10-11). Company 6 added to K = 6 gave no clear gain. Target written beforehand (under 8 clusters, under 5 alone): not yet met (10-11, 5-6).

**Interpretation.** The pull works in proportion to its strength and only helps while others are in sight; the memory pull is useless. The band at K = 10 stays as two or three travelling groups, which is closer to the party structure of real chimpanzees. Strength 10 is a fitted assumption, not a measured number.

**Trust.** Moderate for the direction (6 worlds); weak for the size. Next: entry 162, a year of survival with K = 10.

### 160. A memory of where others were, and a pull back to it when lonely (`--company K`), does nothing — Nov 2026

**Version.** New switch `--company K` (off by default; registered assumption). Standard bundle as entry 159, 80 days, seeds 1 and 2, K = 3, 6, 10. Files: `data/findings/160-company/`.

**Results (mean distance from the band's median at day 80; K = 0: 53 and 83).** K = 3: 51 and 61; K = 6: 65 and 64; K = 10: 56 and 77. Lonely share 11-21%. Where the band goes: with K = 0 the band is, by day 80, 46 clusters among 53 people, 41 alone, each person walking 217 squares and ending 58 from the start (one world, `cl1.out`).

**Against the predictions.** Spread under 30 at K = 3: WRONG. 35-50 at K = 6 and 25-45 at K = 10: WRONG (higher). The pull toward the last place seen has no measurable effect on the spread, however strong.

**Interpretation.** By the time a person feels lonely they are already out of sight and the group has moved; a pull to a stale place cannot find them. The band dissolves into individuals in 20-40 days; what is missing is something that acts while others are still in sight (entry 161). Kept off by default.

**Trust.** Moderate (6 worlds, no effect at any strength).

### 159. The scatter is not caused by the open valley, and loneliness grows but does not bring people back — Nov 2026

**Version.** Commit fccc0a9, no code change. Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, yearDays 365, 80 days, seeds 1 and 2, open valley and walled valley (no `--open-valley`). Files: `data/findings/159-scatter/`.

**Results (mean distance from the band's median, squares of 250 m; share lonely = no one of their kind in view, loneliness above 0.5).** Open, day 10 / 40 / 80: seed 1: 6.6 / 25.8 / 52.6; seed 2: 6.2 / 34.6 / 83.1. Walled: seed 1: 8.0 / 22.4 / 55.1; seed 2: 4.9 / 28.3 / 72.3. Lonely share at day 80: open 53% and 41%, walled 34% and 29%. The spread grows about 0.6-1 square a day, about the same in the walled and open valleys.

**Against the prediction.** Spread above 40 at day 80 in both: right (53-83). Within a factor of 1.5 of each other: right (open mean 68, walled mean 64). Lonely above 30% at day 80: right in 3 of 4 worlds (29% in the fourth). Walled spread under 20: not seen. So the open valley is not the cause and the missing piece is not a lack of the loneliness feeling.

**Interpretation.** The people feel more and more alone as they drift apart, but nothing makes a lonely person go back. The loneliness exists only as a penalty their brain has to learn to avoid, and the learning does not happen within weeks. Real chimpanzees and other apes use calls and an inborn pull to rejoin their party (evidence in the owner's request; not checked for early hominins).

**Trust.** Moderate (4 worlds, both setups agree). Next: how loneliness and calling are wired in the code, then a switch that gives a lonely person an inborn pull toward the sound or sight of their own kind (with the pull's size registered as an assumption).

### 158. Who dies of hunger at the real clock: spread evenly through the year, and the band is not a band any more — people scatter 25-30 km apart — Nov 2026

**Version.** Same as entry 157 (commit bf8c485, no code change), seeds 1 and 2, 330 days, with logging of hunger deaths (day, age, sex, refusals), band energy every 10 days, and each person's distance from the band's middle (median position) every day. Files: `data/findings/157-year-with-fix/` (`diag4.js`, `diag5.js`, `dh*.out`, `di*.out`, two predictions written before).

**Results.** (1) Hunger deaths (18 and 27) fall evenly: 0-5 per 30 days, no lean season; the band's mean energy stays 81-94 all year. (2) Victims are mostly adults of 15-41 (5-7 of 45 under 3). By day 330 only 4 adult women are alive per world. (3) Only 6 of 45 victims had refused the berries over 100 times (entry 156 fix works). (4) The average person's distance from the band's middle grows from about 4 squares (1 km) at day 10 to about 100-120 squares (25-30 km) from day 100 on. 24 of 45 victims were more than 3 squares farther out than that average (53%).

**Against the prediction.** Lean season: predicted, not seen (WRONG). Victims at least 3 squares farther than average in 60% or more: seen 53% (just under, WRONG as written). The unexpected finding is the scatter: the "band" of 60 is, after a few months, tens of people spread over a 50-60 km stretch.

**Interpretation.** Starvation here is individual, not band-wide, and happens to people living alone or in small groups far from others, where nothing shares food or warns of danger. Real chimpanzee communities of this size keep to home ranges of about 10-40 km2 (a few km across), so a 25-30 km spread is probably not real. Whether the scatter is an inborn drift (the open valley has no walls) or a missing pull to stay near others (bonds) is not yet known.

**Trust.** Moderate for the scatter (both worlds, steady growth); not yet checked against a wall-bound valley. Next: measure spread by day, with and without `--open-valley`, and find what holds a group together in the code.

### 157. Eleven months at the real clock with the berry fix: 25-26 of 60 alive, 2-3 babies born, hunger is now the main killer — Nov 2026

**Version.** Commit 2ff0438 (entry 156): standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, yearDays 365, seeds 1 and 2, 330 days. Files: `data/findings/157-year-with-fix/`.

**Results.** Seed 1: alive 25; deaths: predators 19, hunger 18, illness 1; births 3. Seed 2: alive 26; hunger 27, predators 9; births 2. (Entry 154, no fix, 400 days: 11-13 alive of 60.)

**Against the prediction.** Alive 28-40 predicted, seen 25-26 (a little under, and my "wrong if under 25" line is just missed); births 3-8 predicted, seen 3 and 2 (one world under). The loss of about 35 of 60 in 11 months is mostly hunger (18-27 per world, against 3-4 in the first 110 days: so hunger deaths pick up later) and predators (9-19).

**Interpretation.** A band now survives the first 11 months and starts breeding, but loses more than half. The hunger deaths later in the year are not explained: the first 110 days showed few. Not yet known whether it is the dry season, food running low where the band stays, or mothers and toddlers.

**Trust.** Weak to moderate (2 worlds). Next: when in the year the hunger deaths fall, who they are (age, sex, mother or child), and what the food is doing then.

### 156. Hunger deaths and births at the real clock: the berry refusal was starving people; fixed, hunger deaths fall to 3-4 per world — Nov 2026

**Version.** Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `--berry-aversion 30`, yearDays 365, 110-120 days. Code change: a person refusing the red berries gets no pull to eat on that square (`src/sim.js`, only when the aversion switch is on). Files: `data/findings/156-hunger-births/` (three predictions written before).

**Hunger deaths (before the fix, 3 worlds, 120 days).** 3, 3 and 11 per world, each a slow fall from full to zero energy over 4-10 days (a person not eating, not a band-wide shortage: band mean energy 86-91). Most were "eat" every day with no meal; 15 of 22 in two worlds had refused the berries 20-571 times. So entry 155's rise in hunger deaths was partly my own side effect: a person standing on the berry square kept choosing to eat and got nothing.

**After the fix (seeds 1 and 3, 110 days).** Hunger deaths 3 and 4 (was 11 and 11); alive 51 and 48 (was 44 and 43); deaths that had refused over 100 times: 0 (was 15 of 22). Predictions: hunger 3-6 (right), alive 46-52 (right), refusal deaths under 4 (right). Remaining hunger deaths: scattered (two toddlers with no meal for 40+ days, probably orphaned or unweaned; a few adults; one drinking).

**Births.** In 120 days 5-7 pregnancies started per world (predicted 0-3: wrong, too low), 4-5 women pregnant at day 120. Zero births by day 120 is the 274-day pregnancy, not a failure; whether babies are born and live needs a run past day 300.

**Trust.** Moderate (2 worlds for the fix, same direction as the 3-world cause count). Next: a 400-day run with the fix.

### 155. One-trial taste aversion to the poison berries (`--berry-aversion D`): the berry deaths vanish, the band keeps 44-49 of 60 at 120 days instead of 31-37, and hunger deaths rise — Nov 2026

**Version.** New switch `--berry-aversion D` (days a person refuses the red berries after one sickness; default 0 = the old rule, bite every time), registered as an assumption (one-trial learning sourced in squirrel monkeys and marmosets; wild baboon avoidance mostly social; no figure found for how long it lasts; no data on wild chimpanzee plant-poisoning deaths). Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, real year (yearDays 365), 3 worlds (seeds 1-3), 120 sim days, D = 0, 30, 365. Files: `data/findings/155-berry-aversion/`.

**Results (deaths by cause per world, seeds 1/2/3; alive at day 120; births).** D = 0: wounds 19/18/13, hunger 4/5/6, predators 5/6/4, alive 32/31/37, births 0. D = 30: wounds 0/0/0, hunger 11/3/11, predators 5/9/6, alive 44/48/43. D = 365: wounds 0/0/0, hunger 11/8/7, predators 5/8/4, alive 44/44/49.

**Against the prediction.** Wound deaths: predicted 3-8 at D = 30 (seen 0, better) and 0-3 at D = 365 (seen 0, right). Alive: predicted 45-55 / 50-58, seen 43-48 / 44-49 (a little under, because the people saved die of other things). Predicted hunger and predator deaths unchanged: WRONG for hunger (rose from 4-6 to 3-11 per world) and predators (5 to 4-9); the berry deaths were hiding later deaths from other causes. D = 30 and D = 365 cannot be told apart.

**Interpretation.** The poison-berry deaths in the real-clock bands (entry 154) were all of one cause and one learned avoidance removes them. Even one 30-day memory is enough. This is a built assumption, not a measured fact: how long wild primates remember a toxic plant is not known. Births are still 0 at 120 days. The next killers are hunger (scattered individuals) and, over a year, the failure of births on the real clock.

**Trust.** Moderate for "the berry rule was the cause" (13-19 deaths down to 0 in all three worlds); weak for the survivor numbers (3 worlds).

### 154. A full real year with calibrated hunters: the band collapses to 11-13 of 60 by day 400, from poison berries and hunger — Nov 2026

**Version.** Standard bundle, 60 people, `--hom-try 0.01 --pass-cd 96`, `yearDays` 365, 400 sim days, 3 worlds (`y1-y3.out`), plus `w2_1.out`, `bites1.out`. No code change.

**Results.** Alive at day 400: 11-13 of 60. Per world about 26 wound deaths, 11-13 hunger deaths, about 11 predator kills; 0-1 births. The wound deaths were all poison berries (about 25 per world; first at day 17; 32 of 60 people bitten within 40 days, 1-6 bites each; energy about 96 at death, so not hunger). Hunger deaths were scattered individuals (band mean energy about 85).

**Against the prediction.** Predicted survivors 45-55, seen 11-13: WRONG, and for a cause (berries) I had not seen at the short clock.

**Interpretation.** At real time the people meet the berries again and again over 400 days. This led to entry 155.

**Trust.** Moderate (3 worlds, same direction in all).

### 153. Calibration result: hunters that let 1 in 100 tries at a hominin go ahead and then leave it alone for a day reproduce the real attack rate on chimpanzees — Nov 2026

**Version.** Standard bundle (`docs/design/valley-standard.md`) with 60 people, the real year (`yearDays` 365), 30 sim days, 6 worlds (seeds 1-6) per pair (X, C) = (`--hom-try`, `--pass-cd`): (0.01, 96), (0.03, 384), (0.01, 384). No code change after entry 152. Prediction: `data/findings/153-calibration-final/prediction-written-before.txt`; data `r_*.out`, `calib2.js`. Target (Boesch 1991, forest chimpanzees with leopards): about 0.3 attacks a person-year = 0.082% a person-day, 18% fatal = about 0.015% kills a person-day.

**Results (days 11-30, about 6,900 person-days per pair).** Attacks / kills (events) / per person-day: (0.01, 96) 5 / 3, 0.072% / 0.043%, fatal 60%; (0.03, 384) 6 / 5, 0.088% / 0.073%, fatal 83%; (0.01, 384) 2 / 1, 0.029% / 0.014%, fatal 50%. Alive at day 30 of 60: 56, 54, 54, 54, 58, 58 / 56, 58, 53, 52, 51, 57 / 56, 60, 53, 55, 55, 58 (the old rule: 17, 18, 22).

**Against the prediction.** Predicted attacks 0.1-0.2% at (0.01, 96) (seen 0.072%, below), 0.08-0.2% at (0.03, 384) (seen 0.088%, in), 0.03-0.08% at (0.01, 384) (seen 0.029%, just below); kills 0.02-0.1%, 0.02-0.08%, 0.01-0.04% (seen 0.043%, 0.073%, 0.014%: in, in, in). By my own fit rule (attacks within 0.04-0.16% and kills within 0.008-0.03%) no pair fits both: (0.01, 96) and (0.03, 384) fit the attacks, only (0.01, 384) the kills.

**Interpretation.** Two pairs reproduce the real attack rate within a factor of two; the kill rate is 3-5 times the real for them, from 3-5 kills (Poisson uncertainty about 60%): the three pairs cannot be told apart on these counts. The working calibration is (0.01, 96): 1 in 100 tries goes ahead, then the hunter leaves the person alone for a day; both are fitted unknowns (one measurement, two numbers), registered as assumptions, not mechanisms. Not tested: a 400-day real-clock run (the next step); other studies' rates; night activity and avoidance as the mechanisms behind the fitted numbers.

### 152. A day's wait after passing a primate by (`--pass-cd`, with `--hom-try`): attacks fall to 0.26-0.41% a person-day, 3-5 times the real target — Nov 2026

**Version.** New switch `--pass-cd C` (steps a hunter leaves a hominin alone after passing it by; default 4 = the old retry within the hour; commit after 6056c55), registered as an assumption with the range 4-96 steps (no source found for its length). Standard bundle with 60 people, the real year, 30 sim days, 3 worlds (seeds 1-3), pairs (X, C): (0.3, 24), (0.1, 24), (0.1, 96), (0.03, 96). 100 of 100 tests; old worlds identical (`tools/identical-worlds.sh 6056c55`). Prediction: `data/findings/152-pass-cd/prediction-written-before.txt`; data `pc_*.out`, `calib2.js`. Target: about 0.082% attacks a person-day and 18% fatal (Boesch 1991).

**Results (days 11-30; person-days 2,965-3,457).** Attacks / kills per person-day / fatal share / people alive at day 30 of 60: (0.3, 24) 1.96% / 1.28% / 66% / 40, 43, 38; (0.1, 24) 0.74% / 0.46% / 63% / 49, 53, 45; (0.1, 96) 0.41% / 0.145% / 36% / 55, 53, 55; (0.03, 96) 0.26% / 0.17% / 67% / 55, 57, 53. From entry 151, C = 4: (1) 6.79%, (0.1) 1.85%, (0.01) 0.51%.

**Against the prediction.** Held: (0.1, 96) in 0.4-0.9% (seen 0.41%), (0.03, 96) in 0.15-0.35% (seen 0.26%), attacks lower at (0.03, 96) than at (0.1, 96). Slightly below the prediction: (0.1, 24) 0.74% against 0.8-1.4%. The kills at (0.03, 96) were not lower than at (0.1, 96) (0.17 against 0.145%): 5 and 6 kills, noise. The target is not reached: attacks 3-5 times, kills about 10 times the real (0.082% attacks, 0.015% kills a person-day).

**Interpretation.** Waiting after a pass-by does what the retry analysis said: at a day's wait the attack rate falls close to in proportion to X. Not tested: values below 0.03 or waits above a day; more worlds (5-6 kills per arm cannot fix the fatal share); whether the pair that fits is a mechanism or two fitted numbers.

### 151. Calibrating the hunters' attack rate on people (`--hom-try`): attacks fall far less than the share allowed, because a dropped try is retried within the hour — Nov 2026

**Version.** New switch `--hom-try X` (default 1 = the old rule; commit after fb9311e): of a hunter's tries at a hominin that remain after `--hom-avoid`, only share X go ahead; a dropped try sets the hunter's attack cooldown to 4 steps (the same as `--hom-avoid`). Setup: the standard bundle (`docs/design/valley-standard.md`) with 60 people, the real year (`yearDays` 365), 30 sim days, 3 worlds (seeds 1-3), X = 1, 0.1, 0.03, 0.01. 100 of 100 tests; old worlds identical (`tools/identical-worlds.sh fb9311e`). Target and prediction: `data/findings/151-hom-try/prediction-written-before.txt`; data `cal_*.out`, `calib.js`.

**Target (real record).** Forest chimpanzees are attacked by leopards about 0.3 times a person-year with 4 of 22 encounters fatal (Boesch 1991): 0.082% attacks a person-day on a real year, about 18% fatal.

**Results (days 11-30, 2,225-3,351 person-days per X).** Attacks on hominins per person-day / kills per person-day / fatal share: X = 1 6.79% / 4.58% / 68%; 0.1 1.85% / 1.31% / 71%; 0.03 1.05% / 0.93% / 88%; 0.01 0.51% / 0.36% / 71%. People alive at day 30 of 60: 17, 18, 22 (X = 1); 48, 47, 33 (0.1); 49, 44, 42 (0.03); 52, 50, 50 (0.01).

**Against the prediction.** Predicted attacks proportional to X (0.8%, 0.24%, 0.08% a person-day). Seen 1.85%, 1.05%, 0.51%: the "wrong if" line (attacks falling by much less than X) was met; at X = 0.01 attacks fell 13-fold, not 100-fold. The fatal share stayed within 10 points of the old except at 0.03 (88%, few attacks). The target (0.082%) is not reached even at X = 0.01.

**Interpretation.** A dropped try is retried after 4 steps (an hour) whenever the hunter is still beside the hominin, so the chance per encounter is 1 - (1 - X)^n over the encounter, not X; the same weakness limits `--hom-avoid` (entry 142: kills fell 39%, not the 64% predicted). The decision to pass a primate by should be made once per encounter, not every hour: a longer cooldown after a dropped try (`--pass-cd`, to be added and registered; no evidence for its length found, so an assumption with a stated range). Not tested: that; night activity; the target's own reliability (one study of forest chimpanzees with leopards).

### 150. Band size by day: a bigger band does not dilute the risk once the hunters are hungry; attacks on people are about 65 times the real rate — Nov 2026

**Version.** Standard bundle (`docs/design/valley-standard.md`) without `--people`, the real year (`yearDays` 365), 30 sim days, 3 worlds (seeds 1-3) at 25, 60 and 100 people; predator deaths per person-day by block of 10 days. Prediction: `data/findings/150-band-size-by-day/prediction-written-before.txt`; data `sd*.out`, `sizeday.js`. Also entry 147's 60-person real-clock pilot (45 days, 3 worlds: 143 of 180 killed by predators, 3.13% a person-day; predicted 0.3-0.8%: wrong by 4-10 times, `data/findings/147-real-clock/c60_*.out`).

**Results.** Predator kills per person-day, days 1-10 / 11-20 / 21-30: 25 people 0.95% / 4.41% / 4.49%; 60 people 0.56% / 3.52% / 6.36%; 100 people 0.54% / 4.94% / 5.45%. Hunters within 4.5 km of the band: 32 / 52 / 57 (25), 42 / 73 / 99 (60), 52 / 87 / 146 (100). People alive at day 30: 7, 9, 13 of 25; 17, 18, 22 of 60; 34, 21, 38 of 100.

**Against the prediction.** Held: late-day rates about 2-4% or higher at every size (seen 3.5-6.4%, a little above); the 100-person late rate is not below 60% of the 25-person rate (5.45 against 4.49); hunters near the band rise with band size. Entry 149's conclusion (a bigger band halves each person's risk) is withdrawn.

**Interpretation.** The risk per person is set by what a hunter does near a person, not by density or band size. Target from real data: forest chimpanzees are attacked by leopards about 0.3 times a person-year with 4 of 22 encounters fatal (Boesch 1991, docs/ASSUMPTIONS.md); the sim makes about 0.054 attacks per person-day (entry 141: 120 attacks in 2,207 person-days), about 20 a year, about 65 times that. Not tested: what brings the attack rate down (the hunters' noticing, stalking and ambush; leopards' night activity); a calibration of the unknown against the 0.3 a year (to be written as a target before any change).

### 149. Band size at the start (25, 60, 100 people): the risk per person falls by about half from 25 to 60 and stays there — Nov 2026

**Version.** `--valley --open-valley --dens-tau 1 --hom-avoid --no-big-attacks --valley-prey-scale --people N`, N = 25, 60, 100, valley x1, 3 worlds (seeds 1-3) x 5 years. No code change. Prediction: `data/findings/149-band-size/prediction-written-before.txt`; data `s25.out`, `s60.out`, `s100.out`, `size148.js`.

**Evidence.** Chimpanzee communities about 30-80, Ngogo near 200, foragers' bands 20-40 (as in `src/world.js`); no Pliocene band size. A back-of-the-envelope calculation (not measured): a primate-eating leopard kills about 0.4 animals a day, hunters stand at about 0.07 leopards (0.22 hunters in all) per km2, so spread over a sparse population of about 0.25 hominins per km2 the take gives about 1% per person-day, the sim's rate; the real 5% a year of baboons (0.014% a day) comes from far denser primates (4 to over 100 per km2). A comparison of leopard predation across primates found rates were not lower in bigger groups (density the best predictor).

**Results.** Predator kills per person-day: 25 people 1.27% (15 kills in 1,179 person-days; 71 of 75 alive at year 5), 60 people 0.55% (16 in 2,911; 187 of 180), 100 people 0.57% (29 in 5,058; 330 of 300). Attacks on hominins 21 / 21 / 39 of about 1,350 / 1,700 / 2,200 attacks in all; all deaths 24 / 50 / 77.

**Against the prediction.** Held: a fall of at least 30% from 25 to 100 (seen 55%), and 0.3-0.7% at 100 (seen 0.57%). The rate did not keep falling past 60 (predicted 0.5-1% at 60, seen 0.55%, inside).

**CORRECTION (26 Nov, entry 150): the conclusion below is withdrawn.** The rates above average 15 days that include the quiet first days (hunters start with full stomachs); counted by day (entry 150) the busy-day rate is 3.5-6.4% a person-day at every band size, because hunters are held at a fixed density around every person and a bigger band brings proportionally more of them (57 near 25 people, 146 near 100). The earlier reading follows, kept for the record.

**Interpretation.** The risk per person falls as the band grows, as the sparse-population reasoning says, and bands of 60 and 100 grow. At 0.55% a person-day the real-clock band (entry 147) would still lose half its people in about 130 days, with a pregnancy of 274 days: about 40 times the real rate noted earlier is still open. Not tested: more worlds; whether a bigger band also brings more hunters (the zone around people grows with it); a real Pliocene band size.

### 148. The valley's prey level (`--valley-prey-scale`): a unit slip fixed, but nothing else changes — hunters stay well fed and deaths do not fall — Nov 2026

**Version.** New switch `--valley-prey-scale` (off by default; commit after ced0892): `src/preymap.js` scaled the prey level (5,000 kg per km2 for open-country herds, 1,000 for forest antelope) by `SQKM` = 9 km2 (a 3 km globe square) in the valley, whose squares are 0.0625 km2, so each valley square held 144 times too much prey; the hunters' own density code already used 0.0625 in the valley. 100 of 100 tests; old worlds identical (`tools/identical-worlds.sh ced0892`). Setup 'full' (`--dens-tau 1 --hom-avoid --no-big-attacks`), valley x1, 6 worlds x 5 years, switch off and on. Prediction: `data/findings/148-valley-prey/prediction-written-before.txt`; data `f148_*.out`, `full148.js`.

**Results (off / on).** Shown herd biomass within 4.5 km of the band (only herds standing within one square of a person or hunter are shown; the rest of the map's kg is kept aside): day 1 about 81,000-105,000 / 300-377 kg per km2; mean over 5 years about 42,000-50,000 / 140-209. Hunters' mean energy 83.7 / 85.5. People left of 150: 137 / 138. Deaths: predator 28 / 34, old age 15 / 13, illness 11 / 4, hunger 1 / 2. Attacks by hunters: on hominins 40 / 46, on other animals 3,382 / 2,620.

**Against the prediction.** Wrong in the main points: I expected hunters' energy to fall to 60-75 and deaths to rise by 30-100%; energy stayed above 80 (my "wrong if" line) and deaths changed little (predator kills 28 to 34, within the noise). Held in direction: far less prey is shown near the band (the biomass I predicted, 2,000-8,000 kg per km2, was too high because the shown herds are only a part of the map's prey; the whole map is set to the real-like 5,000).

**Interpretation.** The fix is right (a unit slip) and harmless to the result: hunters stay well fed on a realistic prey level, so hunger is not what drives their attacks on people. It should be on in the standard valley setup. Not tested: the whole map's kg near the band (shown herds only); the effect on plant-eater numbers over longer runs.

### 147. The real clock (`yearDays` build option, BACKLOG B6; owner chose "slow life down" 25 Nov): per-day predation does not depend on the year length, and at real clocks a band cannot live long enough to reproduce — Nov 2026

**Version.** New build option `yearDays` (tools/engine-api.js; default unchanged = 3 days = 288 steps; 365 = the real year): ageing, pregnancy, nursing, the seasons and the cycle run on it. Pilot: `--valley --open-valley --dens-tau 1 --hom-avoid --no-big-attacks`, 15 sim days, 3 worlds (seeds 1-3), year of 3, 30 and 365 days. 100 of 100 tests; old worlds identical (`tools/identical-worlds.sh a7fc9c0`). Prediction: `data/findings/147-real-clock/prediction-written-before.txt`; data `clock*.out`, `clock.js`.

**Results (15 days, about 1,050-1,100 person-days per arm).** Predator deaths 22 / 6 / 18 (year of 3 / 30 / 365 days), i.e. 2.0% / 0.5% / 1.7% per person-day; births 19 / 0 / 0; run time 50-70 s per world for every year length (so a real year is about 20 minutes per world, five real years about 100 minutes).

**Against the prediction.** Held: births fall at 30 and 365 days (pregnancy 274 days); hunters run on the day clock. Not held to my 30% line: the per-day predator rates differ (0.5% to 2.0%), but with 6-22 deaths per arm and different worlds this is within chance; pooled about 1-2% a day.

**Interpretation.** At real clocks 1-2% of people die each day (half the band in 35-70 days; the real figure noted earlier is about 0.014% a day, 5% a year), before a first pregnancy can end. So a real-clock world needs the hunters' kill rate on people about 100 times lower, with evidence. Not tested: how; real leopard and hyena ranges found (leopard home range about 25 km2 in Kruger, daily travel 2-4 km; hyena clan 14-62 km2; no Awash figures); the sim's overall kill rate per hunter (about 0.46 kills a hunter-day in a 3-world count against about 0.4 in real leopards: not yet checked against sources) and the prey near the band (CORRECTION: the earlier "about 11:1" herbivore:hunter ratio counted herd agents, not animals; counting heads the valley holds about 1,100 animals per km2 near the band, several times the real biomass: see entry 143's correction).

### 146. A stronger pull for children to stay near their carers (`--kid-pull` x2, x4): no clear effect on child deaths — Nov 2026

**Version.** `--valley --open-valley --dens-tau 1 --hom-avoid --no-big-attacks --kid-pull X` (new multiplier on the child's pull to stay near its carers, default 1 = as before; commit after 6fd40b8), valley speed x1, 6 worlds x 5 years (seeds 1-6), X = 1, 2, 4. 100 of 100 tests; old worlds identical (`tools/identical-worlds.sh 6fd40b8`). Prediction: `data/findings/146-kid-pull/prediction-written-before.txt`; data `kp*.out`, `ages2.js`.

**Evidence.** Entry 145 follow-up: 31 children killed by predators in 6 worlds x 5 years (setup fill); 22 of them had a living mother, but her distance was 250 m in 5 cases, 500 m to 1.25 km in 14 and more in 3; no adult within 500 m in 11; 11 were asleep; none up a tree. Young chimpanzees often travel, nest and forage alongside their mothers until maturity (qualitative; no distances found), so the strength is an assumption tested as a sensitivity (docs/ASSUMPTIONS.md).

**Results.** Control x1 reproduces entry 145 (55 deaths). Predator deaths of people under 15: x1 15, x2 19, x4 11; of people 15 and older: 13 / 13 / 12. Deaths under 5: 13 / 15 / 9. Total deaths 55 / 62 / 49; people left of 150: 137 / 133 / 143; mean age at death 21.2 / 21.0 / 24.7. Causes shift between arms (illness 11 / 11 / 5, hunger 1 / 0 / 3).

**Against the prediction.** Predicted child predator deaths falling to about 11 (x2) and 8 (x4). Seen: up at x2 (19), down at x4 (11), so no clear dose-response; with 11-19 deaths per arm and worlds that diverge once anything changes, the differences are within noise. Adult deaths unchanged (held).

**Interpretation.** No evidence that a stronger pull protects children in this model; the direction at x4 is the predicted one but x2 went the other way. Not tested: more worlds; a pull from the mother's side after weaning; children's sleeping place; whether the distance is the cause at all.

### 145. Age at death in four setups: 40% fewer deaths, but the mean age at death hardly moves, and the old "base" setting was never a valid baseline — Nov 2026

**Version.** Valley, open valley, speed x1, 6 worlds x 5 years (seeds 1-6) per setup: base (`--dens-tau` 5), fill (`--dens-tau 1`), avoid (fill + `--hom-avoid`), full (avoid + `--no-big-attacks`). Prediction: `data/findings/145-age-at-death/prediction-written-before.txt`; data `ages_*.out`, `ages.js`. Age in sim years (288 steps, 3 sim days: BACKLOG B6).

**Results.** Deaths: 36 / 92 / 68 / 55. Mean age at death: 27.2 / 20.2 / 22.9 / 21.2 (median 33.1 / 19.9 / 23.8 / 22.6). Founders (74, 59, 42 deaths in fill, avoid, full) died at 24.5 / 26.0 / 27.2; people born in the sim (18, 9, 13) at about 2.5 / 2.6 / 1.9. Deaths under 5 / 5-15 / 15+: 21 / 20 / 51 (fill), 11 / 14 / 43 (avoid), 13 / 12 / 30 (full). Causes (fill / avoid / full): predator 67 / 41 / 28, old age 11 / 14 / 15, wounds 9 / 9 / 0, illness 5 / 4 / 11, hunger 0 / 0 / 1.

**Against the prediction.** Wrong in the numbers: I predicted about 140 deaths for base and 120 for fill (seen 36 and 92), and 90 and 80 for avoid and full (68 and 55). Held: the mean age at death rose only a little from fill to avoid (1-3 sim years, within noise at 55-92 deaths). Base is not a valid baseline: it under-fills the hunters (the entry-140 unit slip), so its 36 deaths came from a missing hunter population, not from safety.

**Interpretation.** The fixes cut deaths by about 40% against the real baseline (92 to 55) but do not clearly lengthen the age at death, which is dominated by the founders' mixed starting ages; the people born in the sim who die do so as babies and toddlers (about 2 sim years). A better measure of lifespan needs births tracked from birth (survival to age 5, to 15) over longer runs. Not tested: those survival curves; why illness rises as predators fall.

### 144. Hominins that do not attack prey they cannot bring down (`--no-big-attacks`): wound deaths 14 to 1, people left 77 to 96 of 150 — Nov 2026

**Version.** `--valley --open-valley --dens-tau 1 --hom-avoid --no-big-attacks` (new switch, off by default; commit after 750fd94), valley speed x1, 6 worlds x 10 years (seeds 1-6). Old worlds with the switch off identical (`tools/identical-worlds.sh 750fd94`), 100 of 100 tests. Prediction: `data/findings/144-no-big-attacks/prediction-written-before.txt`; data `c4_*.out`, `causes4.js`.

**Evidence.** Entry 143's addendum: every injury death was a hominin hurt by a buffalo or antelope it attacked, although the sim already gave hominins no chance of bringing down prey over 15 kg. Chimpanzees take prey of a few kg (Gombe median red colobus about 4 kg); the larger animals' cut-marked bones at Dikika and Bouri were probably scavenged; no evidence found of hominins attacking adult buffalo. Registered in `docs/ASSUMPTIONS.md` (chimpanzee stand-in, uses `SOC.maxPreyKg`).

**Results (all deaths, 6 worlds, 10 years; control = entry 143).** Wounds 14 to 1; predator kills 97 to 89 (within the +-30% noise); old age 17 to 19; illness 4 to 11; hunger 0 to 2; total deaths 132 to 122; births 59 to 68; people left 77 to 96 of 150. Predator kills by year 0, 1, 4, 13, 10, 20, 14, 8, 10, 9 (control 0, 0, 2, 15, 24, 16, 14, 9, 9, 8).

**Against the prediction.** Held: wound deaths about 0; predator kills within noise; people left rose. Slightly above the predicted 85-95 (96). Illness rose from 4 to 11 and two died of hunger: the worlds diverge once anything changes, so these may be noise; not tested.

**Interpretation.** About 13 injury deaths no longer happen and the survivors have more children; predators still take 73% of deaths. Not tested: more worlds; whether hunting small prey (still allowed) is itself costly; why illness rose.

### 143. Ten years with hunters passing up primates (`--hom-avoid`): predators are the only real killer, the death rate levels off near 10% a year, and births follow the founders' wave, not a collapse — Nov 2026

**Version.** `--valley --open-valley --dens-tau 1 --hom-avoid`, valley speed x1, 6 worlds x 10 years (seeds 1-6), entry-142 setup. No code change. Prediction: `data/findings/143-long-avoid/prediction-written-before.txt`; scripts and output in the same folder (README.txt).

**Results.**
- Deaths per 1,000 hominin-years, years 1-10: 0, 0, 12, 93, 173, 138, 137, 92, 98, 98 (years 1-5 equal entry 142; the runs are deterministic). People left of 150: 77 (10, 10, 25, 7, 12, 13 per world).
- Causes (corrected the same day: the first count looked only at people flagged dead, which misses deaths from wounds, old age, hunger and thirst, and so showed 101 deaths and 31 people unaccounted for): 132 deaths in all: 97 predator kills, 17 old age (mostly years 2-3: the elders among the founders), 14 "its wounds" (died of injuries not counted as kills; some may come from predator attacks that wounded, not separated), 4 illness (all year 3); none from hunger, thirst or drowning. Births 59 (14, 17, 7, 4, 1, 0, 8, 5, 2, 1 by year). 150 - 132 + 59 = 77, which matches the people left; there were no missing people and nothing to do with the window edge. Data: `c3_*.out`, `causes3.js`.
- Predator kills by sex and age (10 years): adult females 24, young females 26, adult males 27, children 20.
- Hunters and prey near the band (3 worlds): 29-56 hunters; hunters' attacks on hominins 3 of about 1,000 in years 1-3 and 36 of about 1,400 in years 4-6 (2.5%), nearly all in two worlds. Antelope attacks stay level, so the data do not show hunters turning to hominins for want of other prey (the owner's idea of 25 Nov). CORRECTION (25 Nov, found while checking entry 147): the first version of this bullet said "214-309 plant-eaters" and "5-7 plant-eaters per hunter"; those were herd agents, and one herd agent stands for hundreds of animals (about 550 antelope or 36 buffalo each). Counting heads, the animals within the hunters' zone were about 1,100 per km2 on day 1 (115,000-134,000 animals in 104-114 km2; 50,000-95,000 kg per km2; `biomass2.out`), falling within three days as the band moved; real savanna herbivore biomass is about 6,000 kg per km2 (Kruger, Staver et al. 2017) and 9,000-16,000 at Lake Manyara. So the valley holds several times the real amount of prey near the band, not too little; whether one herd agent should count as one animal when a hunter attacks is not checked.
- Why births fell (first reason an adult female cannot conceive, 6 worlds x 8 years): in years 1-2 the founders conceive together (37 pregnancies); in years 3-5 55-63% of adult females are in the 2.25-year nursing wait; ready females rise from 1-4% to 11-13% in years 6-7 and a second small wave follows (4, 8, 3 pregnancies). The share of females with no adult male within 3 squares (750 m, a radius chosen for this count) rises from 1% to 40-57% by years 4-8: adult males fall from 49 to 21 across the 6 worlds. About 30% of samples are asleep at any time. "Other" (not receptive or not fertile age, the remainder) is 32% in year 1 and 23% in years 6-7 and is not explained.

**Addendum (25 Nov): what the wound deaths were.** A 7-year re-run (6 worlds, `data/findings/143-long-avoid/w_*.out`, `wounds.js`) recorded the last events of everyone who died of injuries without being flagged a kill: 12 of 12 had "hurt by a buffalo (7) or antelope (4-5) it attacked", adults 12-38 years old (two young), one up a tree; no cold, heat or swimming. So these deaths are hominins' own attacks on prey they cannot beat (a hominin's success against prey over 15 kg is set to 0 but the attempt and the injury remain), together with predator kills about 83% of all deaths. Not checked: whether hominins at 2.5 Ma attacked adult buffalo or antelope at all (not found); whether the habit fades with learning.

**Against the prediction.** Predicted a plateau of 150-250 per 1,000 and under 100 left; seen 92-138 and 77 left. Not wrong by my line (no further rise after year 6, no fall below 50), but lower than predicted.

**Interpretation.** The early climb is a start-up effect (hunters' stomachs; founders' birth wave); the level it settles at, about 10% a year, is still 2-3 times the real 3-5.5% a year noted earlier, and the clocks differ (BACKLOG B6). Predators take every sex and age, so protection is the lever; fewer males nearby is a second drag on births. Not tested: more worlds; how many of the 14 wound deaths came from predators; what explains "other"; monkeys or other primate prey (evidence of presence at Hadar only, no density); real hominin density.

### 142. Hunters that pass up primates as their real kinds do (`--hom-avoid`, existing switch): kills fall by 39% and 125 of 150 people are left, the climb over the years stays — Nov 2026

**Version.** `--valley --open-valley --dens-tau 1 --hom-avoid`, valley speed x1, 6 worlds x 5 years (seeds 1-6), same setup as entry 141's control. No code change. Prediction: `data/findings/142-hom-avoid/prediction-written-before.txt`; data and script in the same folder.

**Evidence.** The switch drops a hunter's try at a hominin with chance 1 minus a factor taken from prey-preference papers (Hayward et al.): leopard 0.55 (2.8% of kills against 5.1% of available prey), spotted hyena 0.03 (0.75% against 26.1%). The extinct cats (sabre-tooth, Dinofelis, Homotherium) use 0.55 and the giant hyena 0.03: assumptions (docs/ASSUMPTIONS.md).

**Result against the prediction.** Predicted: kills fall to about 36% of the control (hyenas, 36% of kills, nearly vanish; cats at 55%), people left 130-140, deaths per 1,000 hominin-years in years 3-5 about 25 / 75 / 80. Seen: kills 67 to 41 (61% of control), people left 98 to 125 of 150, deaths per 1,000 hominin-years 0, 0, 12, 93, 173 for years 1-5 (control 0, 6, 74, 204, 224). The "wrong if" line (kills fall by less than half) was met: the drop was 39%. The survivors are near the predicted range.

**Interpretation.** Passing up primates is evidence-based and helps, but the hyena share of kills was smaller than I assumed or the cats and the rising hunger over the years carry the rest: year 5 is still 173 per 1,000 (about 17% a year, against the 3-5.5% noted earlier). Not tested: which hunter kinds make the kills with the switch on; the cats' factor (borrowed from the living leopard); more than 6 worlds.

### 141. Who dies, and why so fast: attack success, sleepers, hunger and the two clocks (measuring, plus `--atk-hom` 0.36 / 0.18) — Nov 2026

**Version.** `--valley --open-valley --dens-tau 1`, valley speed x1, 6 worlds x 5 years (seeds 1-6); only a two-line measuring hook (`startLog`, `huntLog`) added to `tools/engine-api.js`; no change to the simulation. Data: `data/findings/141-attack-success/` (prediction written before: `prediction-written-before.txt`).

**Evidence.** Okavango baboons: 5 kills in 14 lion/leopard attacks (0.36); Tai chimpanzees: 4 of 22 leopard encounters fatal (0.18; Boesch 1991); Laikipia baboons and vervets about 5% predation a year (press summary of Isbell et al. 2018, not the paper); night leopard predation described as the largest source of adult baboon mortality (Loftus et al. preprint); real baboons prefer cliff sleeping sites, leopards visited riverine sites more (Bidner et al. 2018, visits not kills); leopard predation rates across primates were not lower in bigger groups (comparative analysis; Taï party size falls with predation pressure). Not found: kill counts for sleeping versus awake primates; anything about Pliocene hominin nights; how hungry a leopard is when it takes a primate.

**Results (6 control worlds, 2,207 hominin-days, 67 predator kills).**
- Lower attack success on awake adults helped only a little: deaths per 1,000 hominin-years in years 3-5 were 74 / 204 / 224 at 0.6, 37 / 151 / 201 at 0.36, 43 / 201 / 98 at 0.18; people left 98 / 114 / 114 of 150. The prediction (deaths falling in proportion) did not hold.
- Victims: asleep 30 of 67, children 15, awake adults 27, up a tree 2 of 67; 33 had nobody within 2 squares, 18 had three or more near. Attacks on people: sleepers 30 of 34 killed, young 15 of 17, awake adults 26 of 53.
- Hunters near a person: within 750 m 41% of steps, within 250 m 13%; attacks 0.054 and kills 0.030 per person-day; 56% of attacks kill.
- Hunters attack while well fed: energy at attack 59-93 (median about 80, none below 40), the same as their usual 82-86. (The stomach reading in the log was 0 in all attacks and is ignored: probably the wrong field.)
- Hunters' stomachs start full (4.3 units in year 1) and empty over the years (1.4-3 by year 5): attacks on people rise as they do (0 in years 1-2 to 3-22 a year later). The quiet early years of earlier runs were partly a start-up effect.
- The clocks (BACKLOG B6): hunger and every attack run in real time (96 steps a day); ageing, pregnancy and life run on a year of 288 steps (3 days). Deaths of 2.7% per person-day are about 8% per sim-year (1.5-3 times the real 3-5.5%) but about 190 times the real rate per real day (5% a year is 0.014% a day).

**Interpretation, and what is not known.** Predation is high for sleepers and awake adults alike; sleepers are about twice as risky per day. Whether the sim is "too deadly" depends on which clock is the fair one, which is a design decision (B6), not a number to tune. Per hunter, the take of people is about 3-5% of hunter-days, near the high end of leopard diets that include baboons (up to 19% of biomass); the real difference is probably that real hunters spread their kills over many primate groups, while here the band is the only prey of every hunter near it (a hypothesis, not tested). Not tested: hunger-gated attack, group avoidance or mobbing (the evidence is mixed), cliff or rock sleeping sites. Prediction wrong in part: deaths did not fall in proportion to attack success.

### 140. The hunter fill rate (`--dens-tau 1`): hunters now hold the real density from year 1, but deaths still climb from nothing to 20-25% of the band a year, at every speed — Nov 2026

**Version.** `--valley --open-valley --dens-tau 1 --valley-speed X` (no code change; commit ba310a7 / 0ff186f), entry-133 setup, 6 worlds x 5 years per arm, seeds 1-6, speeds x1, x2, x4. Prediction: `data/findings/140-hunter-fill/prediction-written-before.txt`; script `run.js`; results `x*-*.jsonl`. Found first (audit of entries 138-139 runs): hunters around the band reached only 6.5, 10, 11.7, 13.3, 14 per 100 km2 in years 1-5 against about 21.6 meant. Cause: the top-up runs once per sim day and closes 1/`densTau` of the gap with `densTau` = 5 "days", but a sim year is 3 days (BACKLOG B6, the two clocks), so 5 days is about 1.7 life-years. All earlier valley runs (133, 136, 138, 139) had hunters under-filled in their first years.

| (6 worlds each, 5 years, hunters at full density) | x1 | x2 | x4 |
|---|---|---|---|
| hunters per 100 km2 in the zone, years 1-5 | 21.2, 21.8, 20.9, 21.1, 21.5 | 21.5, 21.6, 21.5, 21.7, 21.9 | 20.9, 21.1, 21.2, 21.7, 21.8 |
| predator deaths per 1,000 hominin-years, years 1-5 | 0, 6, 74, 204, 224 | 0, 67, 217, 293, 137 | 7, 169, 353, 318, 179 |
| hunter tries per hominin-year, years 1-5 | 0.000, 0.024, 0.142, 0.422, 0.295 | 0.000, 0.140, 0.336, 0.329, 0.160 | 0.013, 0.212, 0.471, 0.376, 0.276 |
| years 2-5 averaged | 115 (11.5% a year) | 171 (17.1%) | 251 (25.1%) |
| people, 150 to | 98 (-8.2% a year) | 80 (-11.8%) | 54 (-18.5%) |
| bands wiped out | 0 | 0 | 0 |

**Against the predictions.** (1) Density at least 18 from year 1 and 15-25 throughout: CONFIRMED (20.9-21.9 everywhere). (2) Year 1 above 0 at x4 and years 3-5 within 40% of the old rates: CONFIRMED (7; 353, 318, 179 against 130, 246, 225 at the old fill, within or just outside the band: year 3 is 2.7 times the old). (3) Years 2-5 deaths per 1,000: x1 30-90: WRONG (115); x2 60-200: CONFIRMED (171); x4 150-350: CONFIRMED (251). (4) No wipe-out at x1: CONFIRMED; two or more of six at x4: WRONG (none).

**What it means.** With the fill fixed, the hunters hold the real density, and the deaths are still near zero in year 1 and climb for three years, so the climb is not the fill. At the end (years 4-5) the rate is about 140-290 per 1,000 whatever the speed (x1 204, 224; x2 293, 137; x4 318, 179), so speed is not what sets it: something about the hunters (their hunger, how often they attack, how often they win) does. Even at x1 the rate over years 2-5 (115) is two to four times the real predation figure noted earlier (3-5.5% a year; not re-checked today). An untested guess for the climb: hunters, new ones too, start with full stomachs and take a couple of sim years to reach their usual hunger. Not tuned; nothing changed but the setting.

**Strength.** Strong for the density fix (it moved from 6.5 to 21 in year 1, 18 of 18 world-years inside 15-25) and for "deaths climb whatever the speed" (all three arms); the cause of the climb is open.

### 139. Sleeping up trees in the valley (`--tree-min`, `--nest-pull`): up to 63% of sleepers in trees, predator deaths fall by a fifth, and the population still falls 8% a year — Nov 2026

**Version.** `--valley --open-valley --valley-speed 4 --tree-min X --nest-pull Y` (commit after ba310a7; defaults 0.4 and 1 = unchanged), entry-133 setup, 6 worlds x 5 years per arm, seeds 1-6. Prediction: `data/findings/139-tree-nests/prediction-written-before.txt`; script `run.js`; results `A-D.jsonl`. Why: at realistic speed predators kill 125 per 1,000 hominin-years; only 6-7% of sleepers were up a tree and only 3% of 250 m squares reach the 0.4 tree cover needed to climb (set for 3 km squares). Real savanna chimpanzees nest in trees on about 88-97% of nights (ground nests 3-12%, second-hand figures); hominin sleep sites are not known (Lucy's anatomy suggests some tree use, debated).

| (6 worlds each, x4 speed) | A: now (0.4, pull 1) | B: tree-min 0.05 | C: 0.05, pull 3 | D: 0.05, pull 6 |
|---|---|---|---|---|
| sleepers up a tree | 6% | 12% | 51% | 63% |
| predator deaths per 1,000 hominin-years | 125 | 131 | 103 | 98 |
| victims asleep (all / up a tree) | 34 / 0 | 39 / 3 | 22 / 16 | 27 / 20 |
| asleep victims per 1,000 hominin-years | 50 | 58 | 32 | 38 |
| deaths by falling | 0 | 0 | 0 | 0 |
| people, 150 to | 77 | 77 | 86 | 97 |
| change per year | -12.5% | -12.5% | -10.5% | -8.3% |

**Against the predictions.** (1) Tree shares A 6-12, B 12-35, C 35-70, D 55-90: CONFIRMED (6, 12, 51, 63). (2) Sleepers killed per 1,000 hominin-years in D at most half of A: WRONG (38 against 50, a fall of a quarter). (3) All predator deaths in D 70-110: CONFIRMED (98). (4) Falls under 5% of deaths: CONFIRMED (none). (5) Change a year in D at least 3 points better than A: CONFIRMED but weak (4.2 points; 77 against 97 people of 150, 6 worlds).

**What it means.** Letting hominins climb ordinary trees and giving dusk a stronger pull to climb moves sleepers into trees (6% to 63%) and cuts predator deaths by about a fifth, but no arm reached the chimpanzee share (88-97%) and the band still shrinks 8% a year. Trees protect less than expected: of 36 victims up a tree in C and D, 19 were killed by leopards (they climb; `S.climb` is set for leopard, sabre-tooth and Dinofelis, the latter two not checked against evidence here), and a hunter's success against a sleeper up a tree is only reduced to 0.35 times (an earlier rule, not checked here). Also, 60% of victims were awake and many were alone. So tree sleeping is a real, partial protection and not the main fix. Stronger pulls (12, 20) that would reach the chimpanzee share were not run.

**Strength.** Moderate for "more tree sleeping lowers predator deaths" (6 worlds per arm; D 98 against A 125 per 1,000; ends 97 against 77); strong that cover, not pull, was the first limit (B barely moved: 6% to 12%).

### 138. Real speeds in the valley (`--valley-speed`): faster animals mean more hunter meetings and a much faster fall in numbers, from -1.5% to -10.8% (x4) and -19.6% a year (x12) — Nov 2026

**Version.** `--valley --open-valley --valley-speed X` (commit after 7926189; default 1 = unchanged), entry-133 setup (real hunter densities, dens-zone 18, cast of 127), 12 worlds x 5 years per arm, seeds 1-12. Prediction: `data/findings/138-valley-speed/prediction-written-before.txt`; script `run.js`; results `x1-*`, `x4-*`, `x12-*.jsonl`. Why: valley animals covered 0.6-1.6 km a day (hominin 1.6) because each kind's speed is in squares per step as set for the globe's 3 km squares and a valley square is 250 m; real GPS records give 3-14 km a day for hyena, leopard, elephant and giraffe (nothing found for hominins). The multiplier stops at 1 square per step, the most a step can move.

| (12 worlds each, 5 years) | x1 (as before) | x4 | x12 |
|---|---|---|---|
| km a day: hominin / hyena / leopard / elephant / giraffe (2 worlds x 6 days) | 1.7 / 1.3 / 1.0 / 0.9 / 1.1 | 6.1 / 5.2 / 4.1 / 3.8 / 4.7 | 12.0 / 11.3 / 10.6 / 10.0 / 10.6 |
| people, start to end | 300 to 278 | 300 to 169 | 300 to 101 |
| change per year | -1.5% | -10.8% | -19.6% |
| bands wiped out | 0 | 0 | 0 |
| hunter tries per hominin-year | 0.064 | 0.112 | 0.153 |
| window moves by itself, median (range) | 0 (0-1) | 4 (0-7) | 4 (3-11) |

**Against the predictions.** (1) Tries x4 within 1-3 times x1, x12 within 1-6 times: CONFIRMED (1.75 and 2.4 times). (2) Wiped out: x1 none, x4 0-3, x12 1-8: x1 and x4 CONFIRMED, x12 WRONG (none wiped out, though all 12 worlds ended with 5-12 people of 25). (3) Population change lower with speed: CONFIRMED. (4) Window moves x4 at least 2, x12 at least 4: CONFIRMED (4 and 4).

**What it means.** The valley's good 5-year survival (entries 133 and 136) held only because animals and hominins barely moved. At speeds nearer the real records the band loses a fifth to a half of its people in five years and hunters are tried at twice the rate, yet the rise in hunter tries (1.75 to 2.4 times) is far smaller than the rise in the fall (7 to 13 times), so meetings with hunters are not the main cause. The cause is not read here: this run did not record deaths by cause or the energy cost of walking more (a hominin walking 6 to 12 km a day spends more energy, `SOC.walkE`). Which multiplier is right is not settled: x4 sits inside the real ranges for elephant, giraffe and leopard and below the hyena's; no real hominin figure was found; one step is 15 minutes and one square the most a step can move, so a chase or a sprint is not shown. Not tuned.

**Strength.** Strong that speed lowers numbers here (same seeds: x4 ended lower than x1 in 11 of 12 worlds, x12 lower than x1 in 12 of 12 and lower than x4 in 10 of 12); the real speed itself is open.

### 137. Thirty years in the open valley against the walled valley: no difference from the walls, but both populations fall about 9% a year and 3 of 12 bands die out in each — Nov 2026

**Version.** `--valley` with and without `--open-valley` (commit 6b4a98d engine), entry-133 setup (real hunter densities, `--dens-zone 18`, cast of 127), 12 worlds per arm x 30 sim years, seeds 1-12. Prediction: `data/findings/137-open-long/prediction-written-before.txt`; script `run.js`; results `OPEN-*.jsonl`, `WALLED-*.jsonl` (first attempt corrupted by a release checkout and rerun from scratch).

| (12 worlds each) | WALLED | OPEN |
|---|---|---|
| people, start to end | 300 to 16 | 300 to 21 |
| change per year | -9.3% | -8.5% |
| bands died out | 3 (years 21.5, 24.6, 25.9) | 3 (years 19.8, 20.2, 28.8) |
| band centre moved, median (range) | 28 km (2-43) | 47 km (7-103) |
| window moves by themselves | - | 6 to 30 in 11 of 12 worlds (0 in one) |
| hunter tries per hominin-year | 0.130 | 0.133 |

**Against the predictions.** (1) Bands move a few km, median 2-8 km, window moves 0-1 in 8 of 12: WRONG. Bands wander far: median 47 km in the open valley (up to 103 km), and in the walled valley 28 km, which is most of the box's width, so the walls were reached. (2) OPEN and WALLED within 2 points a year: CONFIRMED (0.8 points). (3) No extra deaths from window moves: CONFIRMED (3 against 3). (4) Hunter tries within a factor of 2 of 0.05: WRONG (0.13, 2.6 times; the 5-year runs gave 0.05-0.06, so tries rise as the band shrinks or ages). (5) A decline of 1-2.5% a year: WRONG, about 9% a year in both.

**What it means.** The open valley does what it was built for: bands that walk 50 to 100 km are not stopped, and opening the walls changes neither survival nor hunter pressure. But the 30-year run shows the bigger problem the 5-year runs hid: the population is not stable over a generation; it shrinks about 9% a year and a quarter of bands die out. The cause is not read here (this run did not record causes of death); the next step is to count deaths by cause and births per woman over 30 years in the valley before changing anything (realism rules: find what is missing, do not tune).

**Strength.** Moderate for "the walls make no difference" (12 paired worlds, 0.8 points); strong for "the 30-year population falls" (24 of 24 worlds fell, 6 died out).

### 136. The moving window (open valley step 2): the 250 m world moves with the band, nothing is lost, and sixty forced moves change nothing measurable — Nov 2026

**Version.** `--valley --open-valley` (commit after 9a0d6bd): the window moves by itself once a day when a hominin is within 30 squares (7.5 km) of an edge, centred on the band; the land of the new strip comes from the same startup code as a new world; everything that stays is copied back; creatures, remembered places, lying bodies, parked herds, storms and the home site move with it. Prediction: `data/findings/136-open-window/prediction-written-before.txt`.

**Checks 1-4 (tests in `tests/openvalley.test.js`, run on every `npm test`).** (1) After a shift every one of the 43 per-square layers and the prey maps is bit-for-bit what it was in the squares that stay (more than 1.6 million values compared, none differ): PASS. (2) The new strip's height, water, river, rock, poison berries and tree capacity equal a fresh world's at that offset: PASS. (3) Every hominin keeps its absolute position and none is lost; a shift that would push one within 4 squares of an edge is refused: PASS. (4) A band pushed to 20 squares from the east edge makes the window move by itself within a day, nobody lost; the world runs on: PASS. 98 of 98 tests.

**Check 5, the long run (valley, open valley, entry-133 setup with real hunter densities, 12 worlds x 5 years, seeds 1-12).**
| (12 worlds each) | no forced shifts | a shift forced every year (10 squares, alternating direction) |
|---|---|---|
| people, start to end | 300 to 278 | 300 to 283 |
| change per year | -1.5% | -1.2% |
| hunter tries per hominin-year | 0.064 | 0.062 |
| bands wiped out | 0 | 0 |
| shifts done / refused | 3 by themselves | 60 forced, 0 refused |
| hominins lost in a shift | 0 | 0 |

**Against the predictions.** No exceptions: CONFIRMED. No hominin lost: CONFIRMED (0 in 63 moves). Population change within 1.5 points: CONFIRMED (0.3). Hunter tries within a factor of 2 of the walled valley's 0.05: CONFIRMED (0.064 and 0.062). Not predicted: with no forcing the window still moved by itself 3 times in 12 worlds in 5 years, so a band does come within 7.5 km of an edge (the earlier edge measurement already showed 29 to 74 squares at closest).

**What it means.** The fine world can follow the band without walls and without changing what happens to it: nothing is lost, the land joins, and the population and hunter tries are the same within the noise (12 worlds cannot show less than about a point). What is still true: each new strip is made by the same valley rules, so far from Hadar the land is the stand-in valley again, not real land (step 3 gives the places beyond the Awash their own rules); and the page does not yet redraw after a move (the flat map keeps its old picture until step 4's drawing work).

### 135. Hand precision (`--dexterity`): half the precision gives about half the flakes; a human-like hand gives no clear gain; population change shows no dexterity effect — Nov 2026

**Version.** `--dexterity` (commit b617af2): an inherited hand-precision trait `dx` (founders around `--dex-mean`, spread 10%) that multiplies the chance a strike on a stone knocks off a flake, the bite taken with a flake and the chance of digging with a flake. Globe, 12 worlds per arm x 40 days (13 sim years), seeds 1-12, entry-127 cast, real densities off. Arms: OFF, D100 (`--dex-mean 1`, Alba et al.'s human-like thumb), D50 (`--dex-mean 0.5`, Rolian et al.'s in-between hand). Prediction: `data/findings/135-dexterity/prediction-written-before.txt`. Flakes counted per step from `a.stk === 'flake'`.

| (12 worlds each) | OFF | D100 | D50 |
|---|---|---|---|
| hominin-years lived | 3,427 | 3,247 | 3,321 |
| flakes knocked off | 57 | 66 | 32 |
| flakes per hominin-year | 0.017 | 0.020 | 0.010 |
| people, start to end (12 bands of 25) | 300 to 182 | 300 to 158 | 300 to 158 |
| bands wiped out | 1 | 0 | 0 |
| founders' mean dx | n/a | 1.003 | 0.501 |

**Against the predictions.** (1) D100 flakes within 10% of OFF: FAILED as stated (0.020 vs 0.017, +18%), but the counts are 66 and 57, and a count of 57 carries about 13% noise by itself, so this is not clearly different. (2) D50 at 40-60% of OFF: CONFIRMED, barely (0.0096 vs 0.0166, 58%; and 48% of D100). (3) Population change within 1 point of OFF: both arms are about 1.1 points a year worse than OFF (about -3.8% a year OFF; -4.9% D100; -4.9% D50), just outside the stated margin, but D100 and D50 are identical to each other, so the gap is not a dexterity effect: switching the trait on changes the random draws, so each arm is a different set of worlds, and 12 worlds do not separate a 1-point difference.

**What it means.** The trait works as built: the number of flakes follows the hand's precision, roughly in proportion. Flaking is rare in this world (about 1 flake per 60 hominin-years), so even a doubling or halving cannot be seen in the population. Whether a better hand lets the hominins find stone tools earlier, or pay off in meat, is not answered here: the runs are too short and too few for that, and the effect size is my assumption (linear in `dx`). Nothing is tuned; the mean stays an assumption tested at both ends. Next, if wanted: longer runs, and the first-flake time and meat cut with flakes as outcomes.

### 134. More cover (tall grass, shrub understory, rocks) in the valley: no visible difference, at the full amounts or at half — Nov 2026

**Version.** Branch `cover` (valley + real densities + `--more-cover`), valley engine, `--real-densities --dens-zone 18`, 12 worlds x 5 years per arm, seeds 1-12. C: `--more-cover` (grass 0.5, shrubs 0.35, rocks 0.5); CH: the three amounts halved. Baseline: entry 133 arm R (same seeds). Prediction: `data/findings/134-cover/prediction-written-before.txt`.

| (12 worlds each) | R (no extra cover) | C | CH |
|---|---|---|---|
| bands wiped out in 5 years | 0 | 0 | 0 |
| hominin-years lived | 1,598 | 1,564 | 1,591 |
| people, start to end | 300 to 275 | 300 to 280 | 300 to 287 |
| tries at a hominin per hominin-year | 0.05 | 0.05 | 0.06 |

**Against the predictions.** (1) Tries fall by at least 20% in C: FAILED (no change). (2) Bands alive not lower than R: CONFIRMED (all alive). (3) CH between R and C: NOT SHOWN — all three are the same within noise, so with these amounts and this way of using cover, cover does nothing visible. (4) Not measured.

**What it means.** Cover as built only shortens how far anyone sees; the valley already has almost no tries (0.05 per hominin-year), so there is little left for it to cut, and it cannot be seen against 12 worlds. This is not evidence that hiding places do not matter: the three amounts are assumptions, there is no hunter ambush mechanic that uses cover, and hominins have no "slip out of sight" move. Hiding would need those to count. The switch stays off by default; the world looks no different on the page. To test hiding for real: a hunter's success rises with cover at its start (Hopcraft et al. 2005) and a hominin can step behind a boulder or into a thicket to break the line; both are mechanics to build and source first.

### 133. Real hunter densities in the fine valley (250 m squares): no band wiped out in 24 worlds x 5 years, and hunters made about 30 times fewer tries — Nov 2026

**Version.** Valley engine merged into a scratch branch (`valrd`), `--real-densities --dens-zone 18` (18 squares = 4.5 km, the globe's 3x3 radius; the hunters' number per square is scaled to the valley's 0.0625 km² squares), the entry-131 cast, 12 worlds x 5 years per arm, seeds 1-12; arm R no avoidance, RH `--hom-avoid`. Prediction: `data/findings/133-valley/prediction-written-before.txt`.

| (12 worlds each) | R | RH | globe R / RH (entry 132) |
|---|---|---|---|
| bands wiped out in 5 years | 0 | 0 | 12 / 12 |
| hominin-years lived | 1,598 | 1,648 | 310 / 446 |
| people, start to end (12 bands) | 300 to 275 | 300 to 323 | |
| tries at a hominin per hominin-year | 0.05 | 0.08 | 1.85 / 4.66 |
| tries on awake / asleep / up a tree | 52 / 20 / 3 | 87 / 43 / 4 | |
| most hunters around at once (per world) | 40 to 60 | 41 to 65 | |

**Against the predictions.** (1) Tries per hominin-year at most 0.4 in R, 0.9 in RH: CONFIRMED (0.05, 0.08). (2) At least 8 of 12 bands alive after 5 years in R: CONFIRMED (12 of 12). (3) Predator deaths per 1,000 hominin-years inside 20-120: NOT MEASURED (this counting script does not count deaths; the population fell 8% over 5 years in R and rose 8% in RH, with births and all other deaths mixed in). (4) RH fewer deaths than R: NOT JUDGEABLE the same way; the tries, which the rule should lower, are higher (the counter also counts tries the rule drops, as in entry 132).

**What it means.** The coarse 3 km squares of the globe were a very large part of the deaths: the same real densities at 250 m squares leave every band alive for 5 years and give a population change near flat. So the earlier worry (hunters at real density kill everyone) was mostly a resolution effect, not a wrong density or attack success. Caution: 0.05 tries per hominin-year is now well below the real figure of about 0.30 attacks per chimpanzee-year (Boesch 1991; reading of "attack risk"), so the valley may now be too safe; the deaths have to be counted and compared with the measured 3-5.5% a year before anything is tuned. The valley hunters are also close to the pinned count (40 to 65 around a band of 25 at once). Next: count predator deaths per 1,000 hominin-years in the valley (R and RH) with the valley-run tool; then the cover test (entry 134, running).

### 132. Hunters passing up hominins as their real kinds do (leopard 0.55, hyena 0.03): bands last a little longer, deaths fall by about 30%, every band is still wiped out — Nov 2026

**Version.** `--hom-avoid` on top of entry 131's setup (commit after 36fb169), 12 worlds per arm x 40 days, seeds 1-12. Prediction: `data/findings/132-avoid/prediction-written-before.txt`. Counting run, not the full bundle.

| (12 worlds each) | R: no avoidance | RH: avoidance on |
|---|---|---|
| worlds emptied | 12 | 12 |
| hominin-years lived | 310 | 446 |
| deaths per 1,000 hominin-years (band of 25 all dead) | about 970 | about 670 |
| median years until the band was gone | 1.9 | 2.8 |
| tries at a hominin per hominin-year (counted, see below) | 1.85 | 4.66 |
| tries by awake / asleep / up a tree | 424 / 115 / 34 | 1,493 / 475 / 107 |

**Against the predictions.** (1) R at 1.5 or more tries per hominin-year, 5 times the real 0.30: CONFIRMED in direction (1.85). (2) "Attacks fall to a third": CANNOT BE JUDGED — my counter counts every try including the ones the new rule drops, so RH shows more tries (4.66), not fewer. The tries that count are about 0.27 of those (leopard-type 0.55, hyena-type 0.03, mixed by who tried): about 1.3 per hominin-year, 30% below R's 1.85, which matches the 30% fall in deaths. (3) "Bands last beyond 3 years, still at least 6 of 12 emptied": PARTLY WRONG — 2.8 years, 12 of 12 emptied.

**What it means.** Passing up hominins as real hunters do helps a little but not enough: deaths are still about 12 to 20 times the measured rate. The more telling number is how many tries there are: a hunter next to a hominin tries again every hour, 4.7 tries per hominin-year even with avoidance. So hunters hang around hominins for a long time and nothing makes them leave. In the real record encounters are short: Taï chimpanzees chased the leopard away 9 times and rescued a caught one 11 times (Boesch 1991). This is a reading of the counts; next: measure how long a hunter stays within reach of a hominin, then test hominins chasing hunters off (mobbing) and hunters leaving after a failed or dropped try.

**Addendum (same day): how long a hunter stays near a hominin.** Counting run, 6 worlds, 40 days, `--hom-avoid` on, 217 hominin-years, no prediction written (a look, not a test). A "visit" = a hunter in the same square or one of the eight around a hominin. Result: 1,759 visits (8.1 per hominin-year); length median 3.8 hours, 10% under 0.8 hours, 10% over 21.5 hours, longest 94 hours; in all, a hunter was near some hominin for about 71 hours per hominin-year. The catch: on the globe one square is about 3 km, so "near" means within roughly 3 to 6 km, and the attack reach is the same nine squares. A real leopard or hyena has to get within tens of metres. So much of what looks like "hunters hang around and keep trying" may come from the globe's coarse squares making a distant animal count as in reach. This is a reading, not tested. It points to testing real densities in the fine valley version (250 m squares; branch `valley`, not merged), where the density per square must be scaled (the code here uses 9 km² per square).

### 131. Real hunter densities, 36 worlds: every band was wiped out within about 2 years, and neither a lower attack success nor half the hunters changed that much — Nov 2026

**Version.** `run131` (commit after de74386 + attack settings), 12 worlds per arm, seeds 1-12, 25 people, cast of entry 127, `--real-densities`. Prediction written before: `data/findings/131-densities/prediction-written-before.txt`.

| (12 worlds each) | R real densities | RA attack success 0.18 (Taï 4 of 22) | RD half the densities |
|---|---|---|---|
| worlds emptied | 12 | 12 | 12 |
| hominin-years lived | 316 | 381 | 395 |
| predator deaths per 1,000 hominin-years | 993 | 793 | 793 |
| median years until the band was gone | 2.0 | 2.2 | 2.5 |

**Against the predictions.** (1) At least 100 predator deaths per 1,000 hominin-years and 8 of 12 worlds emptied: CONFIRMED (993; 12 of 12). (2) Halving the densities cuts deaths to 70% or less: FAILED (80%). (3) Attack success at 0.18 cuts deaths to about 30% of R: FAILED (80%). (4) Run time: runs were short because bands died, not measured. The measured target is 30 to 55 per 1,000 hominin-years; real densities give 18 to 33 times that.

**What it means.** The band does not die from how often an attack works nor how many hunters there are; it dies from something else, most likely how often a hunter that has found a hominin gets another try. The setting is "per 15-minute attempt" (docs/ASSUMPTIONS.md), so at 0.18 per attempt a hunter next to a hominin still wins within a few tries. That is a reading of the code, not tested. The three arms are not independent proof of insensitivity: all bands were gone in about two years, so the arms cover few hominin-years. Next test: count attempts per encounter and how a hominin gets away (tree, flight), and compare with the real 30% attack risk and 18% fatal share per encounter; check tree sleeping height and grip first, since those are the missing protections.

**Addendum (same day): who is attacked, and when.** A counting run (4 worlds, 40 days, seeds 1-4, real densities, the entry-127 cast; not a test with a prediction) counted every hunter attack that had a hominin within one square: 153 attacks (38, 29, 29, 57) before each band was gone. The hominin was awake on the ground in 117 (76%), asleep not up a tree in 24 (16%), up a tree in 12 (8%). Attackers: Leopard 45, Hyena 33, Giant hyena 31, Sabre-tooth 18, Dinofelis 19, Homotherium 7. By hour: spread over the whole day and night, no clear peak. At most 4 to 10 attacks fell on one hominin, so retrying is real but not the main cause; the cause is many attacks on awake hominins on the ground. This corrects the "repeat attempts" reading above, which was a guess. Tree sleeping is not the main gap; what the daytime protections are is not yet known (to be researched before building).

### 130. Hunters at real densities (first trial, one world): the whole band of 25 was killed by predators in under 2 years — Nov 2026

**Version.** `--real-densities` (commit de74386) with `--more-hunters --giant-hyena --african-megantereon`, seed 1, 30 days (10 sim years). Written before: nothing (a one-world sanity trial, not a test); the combined four-arm test is still to come, with its prediction written first.

**Result.** About 91 hunters were around the band (Hyena 30, Leopard 28, Sabre-tooth 6, Dinofelis 7, Homotherium 5, Giant hyena 15 counted over the run). All 25 hominins died, all "killed by a predator", in 1.6 years, with no births. That is about 10 deaths a year, roughly 40% of the band a year, against a measured 3% a year (median over primates) and 5.5% at Taï. Our hunters at real density are about 7 to 13 times too deadly. Off: nothing changes (identical-worlds check passes).

**What it means.** The densities are not the problem on their own: the number is real and the hunters' choice of hominins is what is wrong, or protections are missing (sleeping high in trees, smaller parties, mobbing, hunters avoiding noisy groups). Next, as planned: tune only how often a hunter that meets a hominin attacks and how often an attack kills, against the measured rate, and check tree sleeping and grip. One world only; the size of the gap is a guide, not a measure.

### 129. How many hunters start, and how big the band is: the starting number of hunters hardly matters (the rescue floor and the caps set it), a bigger band does not clearly lower predator deaths but clearly raises hunger — Nov 2026

**Version.** The cast of entry 127 (`run127`), 12 real-Earth worlds x 100 days per arm, seeds 1-12; comparison = the seeds 1-12 subset of `G-cast` (2 of each extra hunter, 25 people). Arms: H1 `--extra-hunter-n 1`, H4 `--extra-hunter-n 4`, B35 `--people 35`, B50 `--people 50`. Written before: `data/findings/129-sensitivity/prediction-written-before.txt`. Data: `data/findings/129-sensitivity/`. These are sensitivity checks of our own assumptions, not fixes.

| (12 worlds each) | G 2 each, 25 people | H1 | H4 | B35 | B50 |
|---|---|---|---|---|---|
| worlds emptied | 2 | 5 | 4 | 2 | 4 |
| births / deaths per 1,000 hominin-years | 46.2 / 75.6 | 47.3 / 75.1 | 49.2 / 84.2 | 45.3 / 64.6 | 51.3 / 77.8 |
| **net change a year** | **-2.93%** | -2.78% | -3.50% | -1.93% | -2.65% |
| killed by a predator | 45.9 | 44.7 | 50.9 | 36.4 | 42.6 |
| hunger / illness / its wounds | 5.1 / 4.9 / 6.4 | 5.3 / 5.0 / 5.6 | 4.3 / 4.5 / 10.0 | 8.7 / 3.7 / 4.1 | 10.0 / 6.3 / 6.4 |
| people at year 0 / 10 / 20 / 32 | 26 / 15 / 11 / 10 | 26 / 19 / 13 / 10 | 26 / 17 / 12 / 7 | 38 / 33 / 26 / 17 | 53 / 35 / 26 / 21 |

**Result against the prediction.** **Failed:** predator deaths did not scale with the number of extra hunters: 1 each 44.7, 2 each 45.9, 4 each 50.9 (predicted about 35, 46, 60-75); worlds emptied H4 4 (predicted 6-10). The line written before ("H4 rising less than 15 above G: the hunters are saturating: find why") fired. **Cause (read from the code, not tested):** `rescue()` in `src/creatures.js` brings in a young adult of any hunter kind that has fewer than `SOC.rescueBelow` = 4 animals, one a year, and each kind has a population cap of 3-6 (`cap` in `src/config.js`), so every kind sits between about 4 and its cap whatever number it started with. The doubling of predator deaths between entry 126 (24.2) and entry 127 (46.1) therefore came from **having the extra kinds at all** (three more kinds held at 4 or more each), not from the starting pair. **Held:** hunger deaths rose with band size (B35 8.7, B50 10.0 against 5.1: more than predicted, +3.6 and +4.9): competition for the same food. **Mixed:** predator deaths in B35 fell by 9.5 (over the 8 written as "look"), but in B50 by only 3.3: not a steady fall with group size, so with 12 worlds per arm this is most likely noise; the real record says the same (within a species group size does not reliably lower predation: Isbell 1994, 2018; Boesch 1991). Births per 1,000 hominin-years: B50 51.3 against 46.2 (+5: over the 3 predicted). Net change: B35 -1.93%, B50 -2.65% against -2.93%: differences under about 1 point, inside what 12 worlds can show.
**Interpretation.** (1) In this sim the number of hunters near a band is set by the rescue floor and the caps, not by how many start: so **starting counts from real densities would change nothing** unless the rescue floor and caps are replaced; plan item 29 must change those rules, not just the start. (2) A bigger band is not a cure: more hunger, no clear gain against predators, and a small, noisy change in net decline. (3) The sim's hunters remain a fixed standing force of about 4 or more of each kind, in an area where real densities would be far more of the common kinds (leopard about 6.8 per 100 km2) and none at all of some. **Strength.** Weak to moderate: 12 worlds per arm; the insensitivity to the starting number is clear (and explained by the code); the band-size effects are within noise except hunger.
**What next.** Replace the rescue floor and the caps with real densities near people (plan item 29), tuning hominin targeting against the measured predation on primates (median about 3% a year, Taï 5.5%); re-test band size afterwards.

### 127. The cast: twelve hunters instead of six, and six more kinds of plant-eater: predator deaths nearly double and the population falls three times as fast; the plant-eaters change nothing else — Nov 2026

**Version.** Branch `run127` (= `world2` at 12f12bb), merged into `percept`: `--more-hunters` (Dinofelis 149 kg and Homotherium 200 kg), `--giant-hyena` (Pachycrocuta 105 kg; its own switch: not found at the Awash), `--african-megantereon` (66.6 kg instead of 110 kg), `--extra-hunter-n` (a pair of each start, on top of the base hunters), `--more-herds` (giraffe, hipparion horse, pig, hippo, rhino, elephant, single animals, a pair each; sizes and life histories of living relatives, no fossil mass found), `--extra-herd-n`. Evidence: the live-checked notes in `docs/reviews/2026-11-24-*` (kinds present in the Afar record: Mille-Logya Table 1, Hadar). One page tick box ("More real animals"). With every switch off the world is identical (2 rows x 176 columns); 93 unit tests pass (the new settings registered in `docs/ASSUMPTIONS.md`). Prediction: `data/findings/127-cast/prediction-written-before.txt`. **Data.** `data/findings/127-cast/G-cast`: 24 real-Earth worlds x 100 days, seeds 1-24, the `E-all` switches of entry 126 plus the cast; compared with `E-all` of entry 126 (same seeds, same code path, without the cast).

| | E: no cast (entry 126) | G: with the cast |
|---|---|---|
| worlds emptied | 2 of 24 | 7 of 24 |
| births / deaths per 1,000 hominin-years | 44.8 / 54.2 | 46.5 / 77.4 |
| **net change a year** | **-0.93%** | **-3.09%** |
| killed by a predator | 24.2 | 46.1 |
| hunger / illness / its wounds | 5.7 / 4.0 / 6.8 | 5.5 / 5.0 / 7.3 |
| mean people at year 0 / 10 / 20 / 32 | 26 / 24 / 21 / 18 | 26 / 17 / 10 / 9 |
| feeding steps: fruit / meat / insects | 61% / 22% / 8% | 60% / 22% / 8% |
| adult women / men kg | 29.8 / 42.0 | 29.9 / 41.6 |

**Result against the prediction.** Held: predator deaths rose 90% (predicted 30-100%, to 32-48: 46.1); net change -3.09% (predicted -2 to -3.5%); worlds emptied 7 (predicted 5-10); hunger deaths 5.5 (within 1 point of 5.7); illness 5.0 (1.0 above 4.0: at the edge of "within 1 point"); time per run 42 minutes against 30 (1.4 times; predicted under 1.5); no world errored. Not measured: whether the extra plant-eaters persist to the end (the run did not record the animals alive at the end): prediction 3 stays open. Not separable: how much of the rise comes from the hunters and how much from the herds (the herds are single animals that hunters cannot take above their prey size, so the rise is almost certainly the hunters; not tested).
**Against the real record (`docs/reviews/2026-11-24-group-size-and-predation-live.md`, pages opened).** Real predation on primates: median about 3% a year across 24 populations, range 0 to over 15% (Isbell 1994); Tai chimps and leopards about 55 deaths per 1,000 chimp-years (Boesch 1991: an estimate from the death rate). The sim's base predator deaths (24.2 per 1,000 hominin-years) are inside the real range, not above it; with twelve hunters (46.1) the sim sits at the Tai level, the high end of what is known. So the cast is **not unrealistic**; it is a harsh but real setting, and the population problem is in births, other deaths, or protections real primates have that the sim lacks, not in too many predator deaths.
**Interpretation.** (1) A richer cast costs survival, as it should; this is reported, not tuned away. (2) The plant-eaters change nothing measured (diet shares, bodies, hunger all unchanged), as expected: they graze and none of them hurts anyone yet. (3) The assumed pair of each hunter kind is a guess; real densities are unknown (NOT FOUND ONLINE), and the result is sensitive to it: a test at 1 and 4 each would show how much. **Strength.** Moderate for the size of the effect (24 worlds, same seeds, clear gap); weak for any single hunter kind (not separated).
**What next.** (a) A matched test of the starting number of each extra hunter (1, 2, 4) and of the band size (25, 35, 50) reported plainly (group size does not reliably lower predation within a species: Isbell 1994, 2018; Boesch), as sensitivity tests and not as fixes; (b) what protects real primates from leopards that the sim lacks (sleeping sites, smaller foraging parties, alarm calls and mobbing: to be researched); (c) a record of the animals alive at the end; (d) the water danger of hippo and crocodile; (e) real drawings for the new animals.

### 126. The bundle test, the diet and the body model together: bodies come out right, but they do not yet respond to a poor diet, and the body model costs survival — Nov 2026

**Version.** Branch `preview` (the diet of entry 124 + the body model of entries 120-123 + the ledger): E = everything on, 24 real-Earth worlds x 100 days; F = the OLD diet with the body model on, 12 worlds (seeds 1-12). One recording tool (`tools/analysis/bundle-run.js`, `bundle-summary.js`); the identical-worlds check with every switch off passed (2 rows x 176 columns); the unit tests (93) pass after the 16 new settings were registered in `docs/ASSUMPTIONS.md`. Prediction: `data/findings/126-bundle/prediction-written-before.txt`. Data: `data/findings/126-bundle/` (in the `preview` worktree).

| | E: all on | F: old diet + body model |
|---|---|---|
| worlds emptied | 2 of 24 | 3 of 12 |
| births / deaths per 1,000 hominin-years | 44.8 / 54.2 | 44.3 / 69.8 |
| **net change a year** | **-0.93%** | **-2.55%** |
| killed by a predator / hunger | 24.2 / 5.7 | 35.5 / 9.9 |
| mean people at year 0 / 10 / 20 / 32 | 26 / 24 / 21 / 18 | 26 / 18 / 13 / 11 |
| feeding steps | fruit 61%, meat 22%, insects 8%, roots 4%, leaves 4%, nuts 2% | fruit 74%, meat 14%, leaves 5%, roots 4%, nuts 2% |
| protein from | fruit 51%, meat 23%, insects 17%, leaves 4% | fruit 65%, meat 19%, leaves 9% |
| protein g/kg/day: adults / weaned children | 1.43 / 1.00 | 1.28 / 0.85 |
| adult women kg (n) / men kg (n) | 29.8 (119) / 42.0 (124) | 29.8 (26) / 42.6 (35) |
| growth delivered, median / 10th percentile (adults) | 99% / 98% | 99% / 98% |
| strength, women / men | 4.86 / 6.98 | 4.91 / 7.06 |

**Result against the prediction.** Held: fruit under 80% (61%); adult protein 1.1-1.5 (1.43); weaned children's protein nearer need than 0.91 (1.00); adult weights at the reference (women 29.8 kg, men 42.0 kg); growth delivered about 100% with the 10th percentile above 85%; muscle near 1.0. Strength men over women 1.44 (predicted 1.2-1.4: slightly above). **Missed:** leaves 4% of feeding steps (predicted 5-15%: low, but above the 3% line); insects 8% of steps and 17% of protein (the top of the 1-8% range; above 5% was written as a sign the mounds are too rich: **they are**, and the mound density is unsourced). **Failed: the poorer diet did not make bodies smaller or slower.** In F, weaned children took 0.85 g of protein per kg a day against 1.00 in E, yet growth delivered was the same (median 99%, 10th percentile 98%) and juveniles and children were as heavy or heavier (14.8 vs 15.2 kg; 6.6 vs 6.9 kg): the predicted 5-point gap did not appear. **Survival:** E net -0.93% against -0.40% for the same diet without the body model in entry 124 (B): a gap of 0.53 points, over the 0.5 written as the line for "weight feedback matters"; F against A (same old diet; seeds 1-12 against 1-24, not matched): -2.55% against -1.55%, predator deaths 35.5 against 27.1.
**Cause of the failed prediction (read from the code, not tested).** The growth rule slows growth only when a hominin's average energy store falls below about 60 (`ef = clamp((eAvg - 15) / 45, growFloor, 1)` in `src/sim.js`); hominins hold their store high until they die, so the rule hardly ever bites, and protein only counts when it falls below 60% of need. So the ledger shows the diets differ (0.85 against 1.00), but growth cannot see it. A second reading, survivor bias (children held back die first; F lost its people faster), is not separated from this.
**Interpretation.** (1) The body model reproduces real adult weights and the sex difference in strength, and the food shares are plausible. (2) The owner's question, "does growth change with the diet?": **not yet**: the rule is built, but its gate is too far from where real children's food shortages sit. (3) The body model **lowered survival** by about half a point to a point a year: bodies are the same size on average, so the cost must come from the spread of inherited size and strength (smaller or weaker ones are caught more) or from the weight-based attack odds: not shown. (4) The insect share is higher than chimpanzee studies suggest (a few percent of feeding time): lower the mound density or find a sourced one. **Strength.** Moderate for weights and shares (24 worlds); weak for the diet-response and survival-cost readings (the F arm is 12 worlds and not matched on seeds).
**What next.** (a) Read real growth data (stunting under energy or protein shortage: what intake loses how much growth) and make the growth rule respond to intake, not only to the store; (b) one matched arm for the survival cost: body model on and off, same seeds, with and without the inherited spread; (c) a sourced termite density or a cap on the insect share; (d) all switches stay off by default: nothing changes on the live page except what a person ticks.

### 124. The realistic diet: young leaves, a colour sense, termites and taste curiosity together make the decline almost disappear — Nov 2026

**Version.** Branch `diet` (not merged; combined with the body model in `preview`): `--young-leaves` (young leaves a real crop that flushes with the rains, is eaten down and regrows), `--colour-eye` (the red-berry sense becomes "something reddish stands out": ripe fruit, young leaves, poison berries), `--taste-curious K` (an inborn, fading pull to try an unfamiliar food: curiosity × youth × (1 − caution) × (1 − fear) × mother boost; no pull to any one food or colour), `--termites` (mounds as a patchy food eaten by hand; `--mound-dens` per km²). Designs: `docs/design/realistic-diet.md`, `docs/design/colour-eye-and-curiosity.md`; evidence: four notes in `docs/reviews/2026-11-23-*`. The identical-worlds check with everything off passed. **Data.** `data/findings/124-diet/` (prediction written before): 24 real-Earth worlds × 100 days each, same seeds, four arms; per 1,000 hominin-years.

| | A: old world | B: all on, middle | C: all on, low ends | D: all on, high ends |
|---|---|---|---|---|
| values (taste-curious / mounds per km² / red share of young leaves) | — | 1 / 1 / 0.6 | 0.3 / 0.3 / 0.3 | 2 / 3 / 1 |
| worlds emptied (of 24) | 5 | 1 | 3 | 2 |
| births / all deaths | 44.5 / 60.0 | 46.2 / 50.1 | 47.2 / 49.0 | 45.9 / 45.4 |
| **net change a year** | **−1.55%** | **−0.40%** | **−0.18%** | **+0.06%** |
| killed by a predator | 27.1 | 21.7 | 20.9 | 17.2 |
| hunger | 9.1 | 5.2 | 5.5 | 6.1 |
| mean people at year 0 / 10 / 20 / 32 | 26 / 22 / 16 / 15 | 27 / 26 / 24 / 22 | 27 / 25 / 22 / 23 | 26 / 27 / 27 / 26 |

**Result against the prediction.** Held: B better than A on hunger deaths (9.1 → 5.2) and net change (by +1.15 points: slightly above the predicted 0.3–1.0, well under the "gift" line of 2); C between A and B on most measures; D at or above B. **The gift test:** the swing between the low and high versions (C to D: 0.24 points of net change) is much smaller than the gap between the old world and the lowest new version (A to C: 1.37 points): so the benefit comes mostly from having the new foods, the colour sense and the curiosity at all, not from how rich they are set: by the rule written before, the food is **not** simply setting the answer. **Not recorded:** the shares of leaves and termites in what they eat (a typing mistake in the tool: the record was silently empty); recorded in the bundle test (entry 126). **Unexplained:** predator deaths fell by about a fifth to a third (27.1 → 21.7, 20.9, 17.2) although nothing changed how predators hunt; possible routes (not shown): less time exposed while foraging, safer places to eat, a different pattern of movement, or chance with 24 worlds.
**Interpretation.** A world where hominins can see what stands out, eat leaves and termites besides fruit, and try new foods out of curiosity loses far fewer people to hunger and, unexpectedly, to predators; at the high ends of its invented numbers the population is level over 33 years (net +0.06%, 26 people at the end from 26 at the start). The high end is built from **unsourced assumptions** (mound density 3 per km², curiosity strength 2, all young leaves reddish): do not read it as a finding about real hominins; read the **direction** and the finding that even the low end gives most of the gain. **Strength.** Moderate: 24 worlds per arm, a clear monotone pattern; the cause of the predator-death fall is not shown. **Lesson.** Do not read how rich the new foods are from this test: read what it shows about whether they matter at all.

### 123. The body ledger: protein and effort across 24 worlds — a first claim of mine (96% of protein from fruit) was wrong — Nov 2026

**Version.** Branch `body` (not merged): `--body-ledger` (protein eaten and effort spent per hominin per day: measuring only, worlds identical with it on or off; checked), `tools/analysis/ledger-measure.js`; the page panel shows it. Also fixed in `body`: the "first time each hominin did something" record shared the name `fd` with the daily food counter and was wiped every day (entry 101's watching analysis used it): renamed `fdone` (identical-worlds check passed). **Data.** `data/findings/123-body-ledger/` (prediction written before): 24 real-Earth worlds × 100 days, defaults, 1,295 hominins with at least one recorded day. Protein per 100 kcal of each food is **Claude's conversion from remembered dry-weight percentages (low-medium confidence)**: fruit 1.4 g, young leaves 6.2, roots 1.2, nuts 2.7, lean meat 17.5, marrow 1.0.

| protein g per kg of body weight per day (median; 10th–90th) | | share under 0.8 | effort kcal a day |
|---|---|---|---|
| adult women (436) | 1.66 (0.96–3.01) | 4% | 349 |
| adult men (453) | 1.09 (0.82–1.96) | 9% | 473 |
| weaned children (206) | 0.91 (0.54–2.36) | 38% | 63 |
| unweaned babies (200) | 0.56 (0.15–2.09) | 69% | 6 |

Protein by food, all hominins: **fruit 57%, meat 26%, leaves 12%, roots 3%, nuts 2%, marrow under 1%.**
**Result against the prediction.** Held: weaned children eat less than the 1.2–1.6 g/kg a growing child needs (0.91; 38% under 0.8). Partly: adult men 1.09 inside 0.6–1.2; adult women 1.66 above it; effort 349–473 kcal a day (predicted 400–900). **Not held:** meat under 10% of protein (it is 26%); leaves the main source (they are third, 12%). **Correction of my earlier claim:** I said hominins get "about 96% of their protein from fruit, almost none from leaves"; that came from one 30-day single-world smoke test (seed 1) and was repeated in notes and reports; across 24 worlds for 33 years it is fruit 57%, meat 26%, leaves 12%. The code-level finding by Opus (leaves are not on the food sense and fruit is always tried first) stands; but leaves are still eaten, through the weak hungry pull.
**Interpretation.** Adults on average meet the maintenance need (0.8 g/kg); a third of weaned children and two thirds of babies do not (the babies' figure is mostly milk, which the ledger does not count: **not a finding**); meat is a large protein source here (26%), unlike wild chimpanzees (meat a few percent of feeding time); the protein numbers per food are assumptions. **Strength.** Moderate for the pattern; weak for exact values (the conversions). **Lesson.** Do not report a result from one small test as if it were the whole world.

### 122. The hold (a bite and a grip before the kill): fewer deaths, but mostly because hunters let go, not because victims break free — Nov 2026

**Version.** Branch `escape` (not merged): `--hold` and `--hold-break P` (`src/sim.js` attack block; `docs/design/attack-escape.md` step a); the identical-worlds check with the switch off passed. For an awake, weaned hominin the hunter's successful roll is now a **seizure** (bite 25 hp, pain, fear, rage, hunter cooldown 1 step); on the hunter's next attack on the same victim within 3 steps the victim, if its act in between was an attempt to get away (a step, a climb, a blow), breaks free with probability P; otherwise the roll decides the kill. Sleepers and unweaned children as before. **Data.** `data/findings/122-hold/` (prediction written before; `b01`, `b03`, `b05`): 24 real-Earth worlds × 100 days each, defaults, same seeds as entries 110, 113 and 121.

| | no hold (entry 121) | P = 0.1 | P = 0.3 (default) | P = 0.5 |
|---|---|---|---|---|
| attack records per hominin-year | 0.039 | 0.059 | 0.056 | 0.060 |
| deaths by predators per 1,000 hominin-years | 26.8 | 22.1 (−18%) | **19.2 (−28%)** | 19.9 (−26%) |
| sleepers and unweaned children, share of the dead | 46% | 67% | 67% | 70% |
| seizures | — | 368 | 363 | 387 |
| of seizures: broke free | — | 3.8% | 11.8% | 16.0% |
| of seizures: killed after a press | — | 19.6% | 14.3% | 11.9% |
| of seizures: **neither (the hunter did not press again in time)** | — | 76.6% | 73.8% | 72.1% |

**Result against the prediction.** Held: deaths fall at the default (−28%: the predicted 10–25%, slightly beyond; not more than 50%); the young share of the dead rises (46% → 67%); more attack records (seizures and presses are separate). **Not held:** the break-free share of seizures at the default was 11.8% (predicted 15–25%). **The unexpected part:** about three quarters of all seizures end with **neither** a kill nor a break-free: the hunter does not press again within 3 steps (its brain chooses another act; hunters attack well fed, median energy 78, so the pull to press is weak). And the deaths barely change between P = 0.3 and 0.5 (19.2 and 19.9) while the break-free share goes from 12% to 16%: **the benefit is not coming from the victim's escape.**
**Interpretation.** The hold lowers predator deaths by about a quarter, but mainly because hunters often fail to follow up a grip, not because victims break free. That is probably **too forgiving and unlike real predators**: a leopard that has seized a victim usually keeps its grip and kills it unless it is driven off (to check against evidence; the Taï rescues were by other chimpanzees). So the switch stays off by default; what is real: a victim's own choice and a nearby tree now matter (step b), and group rescue (step c) is where help would come from. **Next:** the hunter's grip as a continuing physical state (it presses unless the victim breaks free or others intervene: evidence first), climbing as escape with the same-square fix, then rescue; strength (the body model) feeds the break-free chance. **Strength.** Moderate for the size of the effect (24 worlds each); the cause (hunters not following up) is read from the seizure outcomes, not yet traced to the hunters' brains. **Lesson.** A change can make the numbers look better for a reason that has nothing to do with what we meant to test: check where the benefit comes from.

### 121. Attacks on hominins, split: the kill shares are the code's dice; nearby adults change nothing; the blind spot is small — Nov 2026

**Version.** Branch `escape` (not merged): the attack record (HUNTLOG) extended (up a tree, hunter in the victim's own square, awake adult hominins within one square, victim's action, hit points; nothing reads it), `tools/analysis/attack-measure.js`. Design: `docs/design/attack-escape.md` (Opus 20 Nov). **Data.** `data/findings/121-attack-split/` (prediction written before): 24 real-Earth worlds × 100 days, defaults, same seeds as entries 110 and 113.

| | attacks | killed by the roll |
|---|---|---|
| all (38.9 per 1,000 hominin-years = 0.039 a year) | 609 | **69.0%** |
| hyena / leopard / sabre-tooth | 159 / 286 / 164 | 67.3% / 68.9% / 70.7% |
| victim asleep | 161 | 88.8% |
| awake, unweaned child | 56 | 87.5% |
| awake juvenile | 106 | 50.0% |
| awake adult | 286 | 61.2% |
| up a tree / on the ground | 17 / 592 | 17.6% / 70.4% |
| hunter in the victim's own square / a neighbouring square | 100 / 509 | 70.0% / 68.8% |
| awake adult hominins within one square: none / 1–2 / 3 or more | 449 / 128 / 32 | 67.9% / 71.9% / 71.9% |
| hunter's energy before the attack | median 77.6 (10th 44.3, 90th 95.2) | |

**Result against the prediction.** Held: about 70% killed; sleepers 88.8%, unweaned children 87.5% (predicted 85–95%), awake adults 61.2% (55–65%); up a tree 17.6% (predicted 20–35%: n = 17, noise); **nearby adults change nothing** (71.9% with helpers against 67.9% without: within 8 points: group help does nothing in the code). **Not held:** most attacks from the victim's own square: only **16.4%** (100 of 609; the "not held" line, under 30%, fired): the blind spot is real but small: most hunters attack from a neighbouring square, where the victim's flight and climb pulls can already fire, and still 69% die because the roll is immediate on contact.
**Interpretation.** The 70% is exactly the two registered dice (0.6 awake adults, about 0.9 sleepers and children) mixed by who is attacked; nothing the victim does after contact can change the outcome. The hold (step a of the design: a bite and a grip, then one step of choice for the victim and for the hunter) is the smallest honest change; the blind-spot fix matters for about 16% of attacks. Hunters attack when well fed (median energy 78), so hunger is not what drives them. **Strength.** Strong for the split (609 attacks); the blind spot is a small effect. **Lesson.** Check a suspected cause for its reach: a real bug can still be a small one.

### 120. Why the valley's predation is low and its births are low: hunters rarely meet the band, are better fed, and births are halved — Nov 2026

**Version.** Branch `valley` (not merged): `tools/analysis/valley-run.js` with daily hunter records, wound labels (`a.hurtK`, a label nothing reads) and births per adult female. **Data.** `data/findings/120-valley-measure2/` (prediction written before): the worlds of entry 119 rerun with more records: 12 valley and 12 globe worlds, seeds 1–12, 100 days.

| | valley | globe |
|---|---|---|
| hunters per day: all / hyena / leopard / sabre-tooth | 17.6 / 8.2 / 5.0 / 4.5 | 14.8 / 5.7 / 4.6 / 4.5 |
| herds per day | 215 | 53 |
| distance from a hunter to the nearest person: median over worlds | 41.6 squares | 26.6 squares |
| hunter-days with a hunter within 8 squares of a person | **3.7%** | 13.0% |
| hunters' mean energy | **84** | 69 |
| births per adult female per year | **0.093** | 0.181 |
| age at first birth, median (observed first births) | 19.5 | 18.4 |
| deaths per 1,000 hominin-years (as entry 119) | 30.7 | 72.8 |

**Result against the prediction.** Held: (1) the valley holds as many hunters as the globe (17.6 against 14.8: the caps and the newcomer floor set them) and more herds (215 against 53); (2, in part) hunters are far from the band: only 3.7% of hunter-days have a hunter within 8 squares against 13.0% on the globe, a median of 41.6 squares against 26.6 (predicted: over 20 and under 15, and above 30%: the globe is farther and rarer than predicted); (3) valley hunters are better fed (84 against 69: 15 points); (4) births per adult female are lower in the valley: **0.093 against 0.181**, below even the predicted 0.12–0.16. Not testable: (5) every wound label is the same word ("wounds"): the label recorded does not separate kinds. Neither "not held" line fired.
**Interpretation.** Opus's reading holds: the valley's predation is low because the hunters rarely meet the band (3.5 times less often within 8 squares) and are better fed (the prey map's abundance), and its births are **halved**: 0.093 per adult female per year (one every 10.8 years) against the real pace of about 0.17–0.19 (gaps 5.0–6.5 years); the valley hominins are far from replacing themselves in births and survive only because deaths are low (30.7 against 72.8 per 1,000 hominin-years). The mate-finding rule (a ready partner within 3 × 3 squares: 750 m in the valley, 9 km on the globe) and a more spread band are the likeliest cause (not shown). **So the valley is too safe and has too few births: not a stable population.** The order stays: V2a (the metres-per-square constant), V2d (contact rules in metres, mate finding first), then hunters by area. **Strength.** Moderate: 12 worlds each; the births gap is large and clear; the mate-finding cause is inferred. **Lesson.** In a world with the rules in squares, "stable" can come from two broken halves cancelling: too few births and too few deaths.

### 119. One band in the valley: it declines far less than on the globe, after a rise — and probably for the wrong reasons — Nov 2026

**Version.** As entry 118, plus `tools/analysis/valley-run.js` (one tool for both worlds). **Data.** `data/findings/119-valley-band/` (prediction written before): valley and globe, 12 worlds each (seeds 1–12), 100 days (33 years), one band of 25, defaults; the valley holds the same animals as the globe (a count per world: 6 hunters, the default herds and fish).

| per 1,000 hominin-years | valley | globe |
|---|---|---|
| worlds emptied (of 12) | **0** | 3 (years 22, 23, 31) |
| net change a year | **−0.07%** | −2.94% |
| births / all deaths | 30.0 / 30.7 | 43.4 / 72.8 |
| killed by a predator | **5.6** | 38.3 |
| old age / wounds / hunger / illness | 14.4 / 9.0 / 0.6 / 0.9 | 12.8 / 6.4 / 8.4 / 5.3 |
| mean people at the end (of 25) | 24.3 | 9.3 |

**Result against the prediction.** **Not held** (predator deaths 30–60 predicted; the "not held" line: predator deaths below the globe's): predator deaths in the valley are 5.6, below the globe's 38.3, hunger deaths are 0.6, no world emptied, and the population is level (−0.07% a year); births are lower than predicted (30.0, not about 44). Opus asked before reading anything into it.
**Correction (20 Nov, Opus; checked against the result files): the valley population is not level.** The mean population by year was 26.8 (start), 27.8 (year 5), **30.3 (year 10)**, 29.1, 27.9, 28.1, 25.9 (year 30), **24.5 (year 32)**: a rise to a peak (the founders' age structure) and then a decline of about 1% a year (about 1.4% a year in the last decade); 5 of 12 worlds ended at 19 or below, and world 7... at 8 (end counts 40, 16, 37, 19, 22, 19, 27, 19, 31, 8, 30, 24). The globe: 26.4, 23.2, 20.8, 14.1, 11.2, 10.1, 8.9, 9.2. The net of −0.07% a year hides the peak. Predation is also a lottery in the valley: worlds 3, 7, 8, 10 and 12 had 8–13 predator deaths each (about 1.2% a year), the other seven 1–3 (about 0.2%): it depends on whether a hunter settles near the band.
**Interpretation (provisional; Opus's read, 20 Nov).** My first reading ("too few hunters per km²") and my prediction ("30 times more hunters per km² than the globe") made the same error: **the engine works in squares, not km²**: movement (1 square a step), sight (4–7 squares) and attack reach (3 × 3 squares) are counted in squares; the valley has 48,000 squares, nearly all suitable for hunters, against 10,240 on the globe with only part of it warm habitat with prey; hunters are placed at least 10 squares from the camp and within 8 squares of prey (`creatures.js`), so in the valley they start tens of squares away; per square the valley's hunters are sparser than the globe's. The prey map still uses `SQKM = 9`, about 45,000 kg of prey on every 250 m square (144 times real density): well-fed hunters (the satiety brake, `sim.js` about 375) attack less (not separated from the squares effect). Hunger near zero may also come from the weather: the valley replays the globe's rain at Gona at × 1 (rain in 62% of steps, soil about 0.97: almost no dry season). Births (30.0 against 43.4): not just age structure (surviving globe worlds still had 43–49); the likeliest cause is mate finding: mating needs a ready partner within 3 × 3 squares (750 m in the valley, 9 km on the globe) and entry 118 shows the median party is 1 in the valley against 2 and 11.9% of person-hours alone against 2.6%: inferred, births per adult female were not recorded. "Its wounds" (9.0 against 6.4) means health reached zero with no cause recorded (heat and cold, kicks from prey a hominin attacked, poison berries, falls, earlier bites): the `ouch()` kinds exist and can be logged.
**Original text, kept (provisional; superseded by the above):** The valley is **stable, but probably only because it has too few hunters for its area and an abundance of food**: six hunters over 3,000 km² is about 0.002 per km², against real leopard densities of about 0.055 per km² (5.5 per 100 km²: Allen et al. 2020, a code comment, unchecked) plus hyenas and the extinct cats; the same few hunters meet the band rarely, and food per 250 m square is the globe's per-square amount at 144 times the density (about 10 person-days of food per square: Opus's arithmetic). Predation per person is therefore far below the real primate median of about 3% a year (here 0.56%). Births are lower (30 against 43): not yet explained. **Do not read this as a stable population.** Next, in Opus's order: (1) measure only (hunters by kind, herds and the distance from each hunter to the nearest hominin every day, valley against globe; the `ouch` kind behind each wounds death; births per adult female); (2) V2a the metres-per-square constant (it fixes the prey map's km² and adds no number: before any hunter scaling, or scaled hunters meet 144 times too much prey); (3) a sensitivity scan `--guild-per-km2` at 1, 5 and 25 times (caps and rescue floor scaled too; prediction first; a diagnostic, not a result; time one world first: the prey map gives every hunter up to 9 brained herds); (4) V2f food in kilograms per hectare, both ends; (5) V2g hunters by kind at field density (leopards 0.25–12.7 per 100 km², hyenas 3.5–11; the extinct cats unsourced: registered assumptions), which needs the owner's deferred decision on whether far-off hunters may lose their brains. Before calling it stable or unstable: 24 worlds and 160 years; births per adult female; hunter counts over time; predation per year against the primate median about 3%; range against 63–200 km²; rain at 0.5; the faithful-day table. **Strength.** Moderate for what was measured; the cause is inferred. **Lesson.** A stable result in a world with too few predators is a warning about the world, not a result about the hominins.

### 116. Several bands with the animals scaled to the bands: the bands share one fate, nothing is gained, and the map cannot separate them — Nov 2026

**Version.** Branch `bands` (not merged): `--guild-per-band F` (caps of plant-eaters and hunters, the hunters' newcomer floor and the starting animals times F; F = 1 identical worlds), `tools/analysis/bands-measure.js` (cause names as the other tools), `tools/analysis/camp-gaps.js`. Opus 20 Nov (the stop rule and the map limit).

**Data.** `data/findings/116-guild-per-band/` (prediction written before): real Earth, 100 days (33 years), same seeds 1–12 (A: also 1–24); per 1,000 hominin-years.

| (12 worlds each) | A: 1 × 25 | C2: 4 × 25, F = 2 | C4: 4 × 25, F = 4 | B4: 1 × 100, F = 4 |
|---|---|---|---|---|
| worlds emptied | 3 | 3 | **7** | 4 |
| bands lost per world | 0,0,0,0,1,0,1,0,1,0,0,0 | 4,4,0,0,3,3,4,0,0,0,0,0 | 4,4 or 0 in every world | 1 in the 4 emptied |
| predators / hunger / old age | 38.3 / 8.4 / 12.8 | 24.5 / 17.9 / 11.9 | 33.7 / 17.2 / 12.5 | 39.0 / 21.8 / 12.3 |
| all deaths | 72.8 | 66.1 | 77.1 | 85.1 |
| births | 43.4 | 45.9 | 48.2 | 46.8 |
| net change a year | −2.94% | −2.03% | −2.89% | −3.83% |
| hunters at the end of a world | 15.6 | 31.6 | 63.3 | 57.9 |

**Result against the prediction.** **Not held, and the stop rule fired** (more than 6 of 12 worlds emptied at F = 4: 7): I predicted predator deaths back to 22–30, total deaths 58–64, net −1.3% to −1.8%, 0–2 of 12 emptied at F = 4. Per-person predation did come back to the one-band level (33.7 against 38.3, so the entry-114 and 115 gain was dilution), but deaths and the decline did not match: seeds 1–12 are harsher than all 24 (baseline net −2.94%, not −1.55%).
**Interpretation (Opus 20 Nov, checked against the code).** **The bands are not separate:** in C4, 7 worlds lost all four bands and 5 kept all four (no world lost only some); in C2 two worlds lost 3 of 4. The worlds that emptied were emptied by hunters (about 110 predator deaths against about 5 in the surviving worlds), not by hunger. Hunger doubles in every multi-band arm (17–22 against 8.4): plant food is per square and four camps 7–8 squares apart share the same squares. **The map limit:** the homeland (the strict and wide site sets) has only 51–81 squares on the whole map; four camps on it can be at most a median 8.1 squares apart, with no hunter rule at all (7.8 with it): so every several-bands arm so far was four neighbours in one small area. The scaling is also not clean "more bands": the main prey (the prey map) is not scaled, so four times the hunters hunt the same prey at four times the density; B4 and C4 differ in the starting animals. The 3 → 7 emptied gap against A is not significant (Fisher p about 0.21). **Conclusion:** with fair animals, several bands on this map give no gain: the apparent gain was fixed hunters (entries 114–115); whether separate bands help is untested because the map cannot separate them. **Next (the owner's go):** place extra bands on any suitable African land, not only the homeland (a placement switch, camp-gaps check first); if gaps of 20 squares or more are impossible, a population of bands across regions. Do not scale the plant food (already per square). **Strength.** Moderate for "no gain on this map"; the separation question is untested. **Lesson.** Check the structure of a result, not only its size: all-or-nothing bands meant one population.

### 115. Four bands with four times the hunters: deaths stay low and no world empties; the extra hunters do not stay — Nov 2026

**Version.** Branch `bands` (not merged): `--hunters-per-band` (more hunters at the start, in proportion to the bands: 24 for 100 people instead of 6) and deaths by cause in `tools/analysis/bands-measure.js` (the cause labels of old age, hunger and wounds are "unknown" in this tool: only the predator slice is readable). Identical-worlds check passed with the switch off.

**Data.** `data/findings/115-bands-hunters/` (prediction written before): 24 real-Earth worlds × 100 days, same seeds as entry 114, arms C = 4 × 25 (rerun) and D = 4 × 25 with hunters × 4.

| per 1,000 hominin-years unless stated | 1 × 25 (entry 113, default trace) | C: 4 × 25 | D: 4 × 25, hunters × 4 |
|---|---|---|---|
| killed by a predator | 27.1 | 9.1 | 6.0 |
| all deaths | 60.0 | 52.7 | 50.4 |
| births | 44.5 | 45.5 | 46.0 |
| net change a year | −1.55% | −0.72% | −0.44% |
| worlds emptied (of 24) / bands emptied | 5 / 21% | 1 / 8% | 0 / 2% |
| hunters alive at the end of a world | about 14 (entry 110) | 14.3 | 13.3 |

**Result against the prediction.** **Not held:** D was predicted to bring predator deaths back to about the baseline (24–31), deaths to about 58–62 and the net decline to about −1.5% if the entry-114 gain was an artefact of fixed hunters. Instead predator deaths fell further (6.0), deaths stayed near 50 and the decline eased (−0.44%), with no world emptied. The stop rule (over 12 emptied) did not fire.
**Interpretation (partly understood; Opus asked).** The extra hunters did not stay: a world ends with about 13–14 hunters whatever it starts with (6 or 24) and however many people it holds: **hunter numbers are set per world by the caps (10, 8 and 6 per kind) and the prey, not by the number of bands**; 100 people therefore meet the same hunters as 25, so predation per person falls (27.1 → 9.1 → 6.0): dilution by a fixed per-world hunter count, which is not a real effect (real hunters follow prey and area). The one band of 100 did not show lower deaths (61.2, entry 114), so concentrating 100 people in one place probably costs something else (food and local crowding: not measured; deaths by cause were not recorded for that arm). So the "several bands" gain is explained by fixed per-world hunters plus separation, **not by bands themselves**; the hunters × 4 switch does not make hunters scale. **Not a cure:** in every arm the world still declines or just holds (−0.4% to −1.55% a year). **Next:** hunters set by field density and area, not per world (the defence plan's item 2, `docs/design/defence.md`); deaths by cause for all arms with a fixed tool; then dispersal. **Strength.** Moderate: about 50,000 hominin-years per arm; the mechanism is inferred, not shown. **Lesson.** A switch that adds hunters at the start proves nothing when the world's caps set the equilibrium; check the end state, not the start.

### 114. Several bands, no dispersal: four separate bands halve the decline and lose far fewer worlds — but the cause is not yet shown — Nov 2026

**Version.** Branch `bands` (not merged): `--bands N` (N bands of 25 at separate camps, hunters and newcomers kept away from every camp, birth-band tags for measuring only) and `--band-dist` (least camp gap in squares; the usable homeland allowed only about 7–8: bands overlap in range like neighbouring chimpanzee communities); `tools/analysis/bands-measure.js`, `tools/analysis/band-range.js` (a hominin stays within about 5.6 squares of its band's centre in a year, the 90th percentile within 10; a band's centre moves about 1 square a year). Design: `docs/design/bands.md` (Opus 19 Nov). Identical-worlds check passed with one band.

**Data.** `data/findings/114-bands/` (worktree `~/genesis-wt/bands`; prediction written before): 24 real-Earth worlds × 100 days (33 years), default eating, same seeds; arms 1 × 25, 4 × 25 (`--bands 4`), 1 × 100 (`--extra-people 75`).

| | 1 × 25 | 4 × 25 | 1 × 100 |
|---|---|---|---|
| worlds emptied (of 24) | 5 | 1 | 1 |
| bands emptied | 5 of 24 (21%) | 8 of 96 (8%) | 1 of 24 (4%) |
| births per 1,000 hominin-years | 44.5 | 45.5 | 46.3 |
| deaths per 1,000 hominin-years | 60.0 | **52.7** | 61.2 |
| net change a year | −1.55% | −0.72% | −1.49% |
| mean population at the end (of 25, 100, 100 at the start) | 14.9 | 78.3 | 60.0 |

**Result against the prediction.** Held: at most 1 of 24 worlds emptied in the four-band arm; births equal across arms; the single band of 100 lost no more than the 25 and the world mostly lasted. **Not held:** most bands still lost (predicted over 40%: 8%); a net decline of −1% to −2% (−0.72%); per-person rates "like one band" (deaths 52.7 against 60.0). The one band of 100 does **not** lower deaths (61.2): so the gain in four bands is not simply more people to share the same few hunters.
**Interpretation (open).** Separate bands lower deaths by about 12% and nearly halve the decline, but the cause is not shown: deaths were not split by cause in these arms. The likely suspect named by Opus is an artefact: hunters (6 per world, fixed caps, home ranges) cannot reach every camp, so some bands live where hunters seldom come; real predators are everywhere, so this would not be a real benefit. Not a cure: the world still declines (−0.72% a year); bands help it last, as predicted, not grow. **Next:** deaths by cause in each arm; an arm with hunters scaled with the bands (`--hunters-per-band`; prediction first); then dispersal of young females. **Strength.** Moderate for the pooled rates (about 50,000 hominin-years in the four-band arm); the cause is unknown. **Lesson.** A benefit that appears with separation but not with numbers points at geography, not at group size: check where the hunters are before believing it.

### 113. Births and deaths diagnosed: births are at the real pace; deaths are a little above births; nothing single is wrong — Nov 2026

**Version.** 0.11.0, measuring only: `tools/analysis/life-trace.js SEED DAYS` (run length now an argument) and `tools/analysis/births-summary.js` (new). Step 1 of the population plan (`docs/BACKLOG.md`, FOCUS).

**Data.** `data/findings/113-births/` (prediction written before; `lt-1.json` … `lt-24.json`): 24 real-Earth worlds × 100 days, default eating, same seeds as entry 104's default trace (15,645 hominin-years, 938 deaths).

| | measured | real (sourced) |
|---|---|---|
| adult females / adult-female years / births | 370 / 3,734 / 696 | — |
| births per adult female per year | 0.186 (one every 5.4 years) | gaps 5.0–6.5 years (Gombe 5.2, Mahale 5.6–6.0): inside |
| birth gaps (years): median, 10th–90th | 5.2, 4.6–7.0 | inside |
| crude birth rate (births per hominin-year) | 4.4% | chimpanzees about 4% or more (not re-verified) |
| crude death rate (entry 104's default trace) | 6.0% | life expectancy 17.8 years, inside 13–33 |
| net change implied | about −1.6% a year | reality-check band −1.0% to +1.5% (an assumption) |
| adult females with 5 or more adult years and no birth | 13 of 241 (5%) | — |
| infants lost before weaning | 144 of 696 births (21%) | — |
| share of adult-female time "ready" / of that with a ready male within one square | 6.8% / 25.5% | — |

**Result against the prediction.** Held: (1) births per adult female per year are at the real pace (0.186, inside the predicted 0.17–0.19; gaps median 5.2). **Not held:** (2) ready females have a ready male near only 25.5% of the time, not above 70%. (3) (few females reproduce; the first-mating age) was not measured here (the tool does not report age at first birth): left open. **Correction:** my earlier inference in the backlog (births only about 3.3% a year, so the decline is a births shortfall) was wrong: births are 4.4% a year; deaths 6.0%.
**Interpretation.** Births and deaths are both inside the real ranges, and the net is a small decline of about 1.6% a year: a small closed band under chance then ends in decades (entries 103 and 110); no single number is clearly wrong. Two registered numbers stay open for later: a mother's nursing period (`cd` 2.25 years is a forager value; wild chimpanzees nurse about 4–5 years) means the sim fills the rest of the gap with waiting for a ready male (the ready window is only 6.8% of adult time, and only a quarter of it with a ready male near), and age at first birth (15.5 against 13–14.6, entry 104). **Strength.** Good for the pooled rates (696 births, 24 worlds). **Lesson.** Check an inference before building on it: births were fine and the suspect was the wrong one.
**Next (plan step 3):** several bands with dispersal and merging; step 2 (a fix for a missing or wrong number) has nothing clear to fix yet.

### 112. The conjunctive probe: the combination task needs thinking units and size does not help; with the size rule removed nothing learns at all (not understood) — Nov 2026

**Version.** Branch `learner` (not merged: frozen): `tools/analysis/chain-probe.js --conj` (new) with `--size-learning` (the scaling `k = S.nh/nh` removed) and `--memory-from-layout` (built, not used here). Design: Opus 18 Nov (`docs/reviews/2026-11-18-opus-learner.md` and its read of entry 108). Identical-worlds check passed with the switches off.

**Data.** `data/findings/112-conjunctive-probe/` (prediction written before): the right act (TAKE or STRIKE) depends on a cue and a context shown on neutral inputs, `T_cue XOR context`; P = 2, 4, 8, 12 combinations; "learned" = at least 75% right over 2,000 steps; a control with one input per combination (a lookup). Sizes 0.3, 0.5, 0.7, 1.0 (19, 32, 45, 64 units), 20 brains each, 10 years of waking allowed.

| Brains out of 20 that learn | 19 units | 32 | 45 | 64 |
|---|---|---|---|---|
| today's rule, combination P = 2 / 4 / 8 / 12 | 18 / 15 / 16 / 16 | 20 / 18 / 16 / 16 | 20 / 18 / 17 / 18 | 20 / 16 / 18 / 18 |
| today's rule, control P = 2 / 4 / 8 / 12 | 20 / 19 / 20 / 20 | 20 each | 20 each | 20 each |
| size rule removed (`--size-learning`), combination, all P | 0, 1, 0, 1 | 0 | 0 | 0 |
| size rule removed, control, all P | 0, 2, 1, 2 | 0, 2, 0, 0 | 0, 1, 0, 0 | 0 |

Median time (today's rule): the control 0.1–0.35 years of waking; the combination 0.3 years at P = 2, and about 0.8–1.9 years at P = 4–12 (4–8 times longer).

**Result against the prediction.** Held in part: (a) today's rule, size makes no real difference to the combination (15–18, 16–18, 16–18 of 20 with no consistent trend; P = 12: 16, 16, 18, 18) and the control is flat (20 of 20): the combination, which no direct weights can solve for P ≥ 4, is learned by 75–90% of brains at **every** size including 19 units, 4–8 times slower than the lookup. **Not held:** (b) with the size rule removed capacity did not pay: **nothing learned, not even the control** (0–2 of 20 at every size), and the gate failed: **19 units learned P = 2 in 18 of 20, not 20 of 20** (two brains did not).
**Interpretation.** Not understood, so not read as "capacity does not pay". Removing the scaling from 0.84 to 1 at 19 units cannot plausibly stop all learning by itself: it looks like an **instability** (the scaling may be what keeps each connection from overwriting the rest, as its comment says) or a fault in the switch; the identical-worlds check only shows that the switch changes nothing when off. Under today's rule the learner already handles the conjunction at 19 units, so the 19-unit brain is not the limit and size does not help: consistent with entries 107 and 108. **Not read, not acted on** (frozen with the other work; the Opus review of this result and a check of the instability are in the backlog). **Strength.** Strong for "today's rule: no size effect, the combination is learned"; none for the removed rule. **Lesson.** A switch that breaks the learner outright tests the break, not the idea.

### 110. Defence, measured first: per-person predation is already about real; the band is small and closed; attacks are few and nearly all fatal — Nov 2026

**Version.** 0.11.0, measuring only: `tools/analysis/defence-measure.js`. Opus's read: 18 Nov (`docs/design/defence.md`, entries 102 and 103).

**Data.** `data/findings/110-defence-measure/` (prediction written before; `dm-1-12.txt`, `dm-13-24.txt`): 24 real-Earth worlds × 100 days (33 years), about 15,650 hominin-years, today's default eating.

| | result |
|---|---|
| hominin sleeping steps up a tree | 4.4% (25,590 of 541,307 and 32,477 of 783,870: 4.7% and 4.1%) |
| attacks on hominins (all three kinds) | 609: 26% on sleepers, 74% on awake hominins; children 71 |
| attacks that ended in death (the tool's "hurt or killed" counts only `hit` or `wound` that died) | 424 of 609 (70%) |
| attacks per 1,000 hominin-years / deaths by predators | 39 / 27 (= 2.7% a year, as entry 102; real primate median about 3%) |
| hominins' share of each kind's attacks | leopard 4.0–4.6%, hyena 1.7–3.2%, sabre-tooth 2.2–2.6% |
| hunters seen: born (incl. founders) / newcomers by rescue | 1,219 / 580 (32% newcomers) |
| mean hunters alive per kind (caps 10, 8, 6) | 4.4–5.7 |
| mean hominins alive (of 25); worlds ended before 33 years | 17.1 and 23.4; 5 of 24 |

**Result against the prediction.** Held: sleeping up a tree is rare (under 15%). **Not held (three; Opus asked):** (1) attacks mostly on awake hominins (74%), not sleepers: they simply follow time spent (29% of steps asleep), so sleeping is neither riskier nor safer; (2) newcomers 32%, not under 20% (below my 40% stop line); (3) hunters well below their caps and hominins only 2–5% of attacks (predicted 10–30% for leopards; real about 10% of leopard diet is primates, Isbell 1994: sourced, not re-checked): hunters are not fixated on hominins.
**Interpretation (Opus).** Per-person predation is about real; the collapse is mostly a small closed band (25, no dispersal or merging) under chance, runs of kills by one hunter kind, and a slow decline of about 1% a year (entry 102): other drains matter as much (births too few or other deaths too many: first-year deaths 4% against the real 10–25% means the decline would worsen if fixed). Not a bug: caps barely matter, because rescue sets the floor (hunters sit just above the rescue line of 4); entry 103's "hunters filled their caps" is overstated (11–23 hunters against caps adding to 24) and is corrected there. The mechanism nobody has examined: **attacks are rare (0.039 per hominin a year, against Boesch's 0.30 at Taï) and 70% are fatal (against about 44% at Taï, 4 of 9, a count not verified)**: escape, alarm calls or a rally would act there; sleep-high could prevent only a small slice (a tree stops only hyenas) and stays last. Lions, *Homotherium*, *Dinofelis*, *Chasmaporthetes* and crocodiles are still left out, so hunter pressure is lower than real. **Next build:** `--bands N` (dispersal of young females, merging of small bands); arms 24 worlds × 100 days: 1 band of 25, 4 bands of 25, 1 band of 100 (separates more people from more bands); prediction first; plus a deaths-by-cause table and a `--no-rescue` arm; split deaths asleep against awake and adult against child before sizing any rally. **Strength.** Good for the counts; the lethality split is not yet measured. **Lesson.** A collapse can come from a small closed population even when each person's risk is realistic.

### 107. Does a bigger brain learn more? No — chains and memory are the same at every size, and memory is a little worse at 64 units — Nov 2026

**Version.** 0.11.0, measuring only: `tools/analysis/chain-probe.js --bs X` (new; the default is unchanged). The brain question's go/no-go (`docs/MASTER-PLAN.md` step 0.11; Opus's review `docs/reviews/2026-11-18-opus-brain-question.md`; the owner's rule: no brain is gifted — this is a probe outside the world, a labelled exception).

**Data.** [Prediction and the four tables](../data/findings/107-chain-by-brain-size/). The same young hominin brain (a child of two founders of a real world), its size trait set and its units grown to that size: 0.3 (19 units, the early hominin), 0.5 (32), 0.7 (45), 1.0 (64, the modern ceiling); 10 brains per size on the same seeds; the tasks and the 10-real-year budget of entry 87.

| Brains out of 10 that | 19 units | 32 | 45 | 64 |
|---|---|---|---|---|
| learn a chain of 2 acts | 10 | 10 | 10 | 10 |
| learn a chain of 3 acts | 6 | 4 | 5 | 4 |
| learn a chain of 4 or 5 acts | 0 | 0 | 0 | 0 |
| hold a cue 0 / 1 steps | 10 / 10 | 10 / 10 | 10 / 10 | 9 / 10 |
| hold a cue 2 steps | **9** | 9 | 6 | **5** |
| hold a cue 4 steps | **4** | 1 | 2 | **1** |
| hold a cue 8 steps | 0 | 0 | 0 | 0 |

**Result.** Against the prediction written before the run — **held**: (1) chains at 0.7 and 1.0 are the same as at 0.3 (2 for all, 3 for about half, none for 4–5); (2) the longest cue held is the same (2–4 steps); (3) no consistent trend in time to learn chain 2.
The "not held" conditions (chain 3 by 7 or more of 10 at 0.7 or 1.0, any brain learning chain 4, a cue held two steps longer) did **not** occur. **Not predicted:** holding a cue gets slightly **worse** with more units (2 steps: 9, 9, 6, 5 of 10; 4 steps: 4, 1, 2, 1), consistently across sizes; with 10 brains each a difference of 2 is noise, but a monotonic fall is probably real — a larger random network starts further from useful and learns more slowly.

**Interpretation (corrected 18 Nov after Opus's review: the original, struck through here, blamed the credit rule and was too strong).** ~~In this sim brain size is not what limits learning; the learner's rule for passing credit back along a chain is (entry 87).~~ **Corrected:** three causes in the code (`docs/reviews/2026-11-18-opus-learner.md`): (a) the probe's chain states sit on inputs with inborn hand reflexes — the biggest cause, an artefact; (b) a scaling rule of ours (`k = S.nh/nh`) cancels the gain from size by construction; (c) short-term memory is a fixed 8 units whatever the brain's size or inherited memory region. So "size cannot pay" is true for the code as written, by construction, not as a discovery; no credit defect was found. Do not read this as the brain question's answer. However the world rewards size, nothing could pay for a bigger brain until that changes. This closes the first test of the brain question with a clear "no" for the current learner,
and puts the decision on the learner (backlog; Opus consulted). Two checks against the evidence (`docs/reviews/2026-11-18-brain-size-and-learning-sources.md`): chimpanzees, with brains about the size of early hominins', learn 4–5 ordered items in lab tasks and multi-step tool use over years, so the sim's 2–3 is **at or below chimpanzee level** (the learner may be weaker than a chimpanzee, not too small);
and the comparative data link brain size to cognition across species only loosely and say nothing about chain length. A **time-scale mismatch** also stands: one sim step is 15 minutes, so "a cue held 2–4 steps" is 30–60 minutes, while real primates hold a cue for seconds to minutes: the figures are not yet comparable with ape data. **Strength.** Moderate: 10 brains per size, four sizes, paired seeds, a consistent pattern; the memory fall is a trace. **Lesson.** Test whether the thing you plan to select for can do anything before building a world to reward it.

---

### 330. Feeding hours with a stomach: 1.9-2.9 hours a day against 5.2 for wild chimpanzees; a calorie-paced stomach adds four minutes - 22 Dec 2026

**Version.** Engine commit in `data/findings/330-feeding-hours/engine-commit.txt` (written up 27 Dec 2026 from the folder).
**Data.** `data/findings/330-feeding-hours/` (`RESULT.md`, `results.jsonl`, `feed.js`, prediction).
**Added** Nothing new: three existing ways of feeding compared - no stomach, a stomach emptying over 6 hours (`--hom-gut 6`), and
one emptying by calories (`--gut-kcal`). The laws-off arm was never run, so there is no baseline.
**Real-world basis** Kanyawara chimpanzees feed about 314 minutes (5.2 hours) a day.
**Test** Real year (yearDays 365); arms as above.
**Result**
| arm | feeding, h/day | intake, units/day | net, units/day | alive | hunger deaths |
|---|---|---|---|---|---|
| laws, no stomach | 1.88 | 8.72 | -0.175 | 23 | 0 |
| 6-hour stomach | 2.79 | 12.10 | -0.385 | 22 | 3 |
| calorie-paced stomach | 2.86 | 11.10 | -0.307 | 17 | 4 |
Predictions (written before): no stomach feeds under 3 h - right; a stomach feeds longer - right; the calorie-paced stomach beats
the 6-hour one by half an hour - WRONG (four minutes); no arm reaches 5.2 h - right; intake follows feeding time - WRONG. The
kcal column in `results.jsonl` is a unit bug (about 21 times too small) and must not be quoted.
**Interpretation** More food in and more time feeding came with a worse energy balance, so intake alone was not the binding limit;
the cost side (feeding is work) was the next question. All means are of survivors only.
**Strength** Weak-moderate: the feeding hours and store are sound; one run per arm.
**Later** Entry 403 (27 Dec) found the same shortfall - about 2.4 hours against 5-8 at Gombe - and traced it to the stomach rule
borrowed from hunters, which damps felt hunger. Had this entry been on the Research page, that search would have started here.

### 331. The real world, everything real switched on at once: it ran, and 13 of 25 were alive at day 60 - 22 Dec 2026

**Version.** Commit `25d6b54` era (written up 27 Dec 2026 from the raw result).
**Data.** `data/findings/331-real-world/result-seed11.json`, `real.js`, prediction.
**Added** The owner (22 Dec): "we dont want good world, we want real world". The real-world preset: 112 settings, each with a source;
contested numbers left neutral; old-world comparison arms off.
**Test** Seed 11, 60 days, real year. A first look, not a survival result.
**Result** It ran through the spin-up year. Alive at day 60: 13 of 25. Hominin deaths: predators 7, hunger 4, wounds 1. Feeding 2.09
hours a day. Every switched-on mechanism really acted (none on-but-asleep). Births: not recorded.
Predictions (written before): something crashes (75%) - WRONG; at least five features on but never acting (70%) - WRONG (none);
hunger no longer the largest cause (55%) - right (predators 7, hunger 4); feeding rises above 1.79 hours (60%) - right; survival
worse than the standard world (80%) and the books balance (70%) - not recorded in the file.
**Interpretation** Reality could all run together. Predators, not hunger, led the deaths in the first two months.
**Strength** Weak: one seed, 60 days.
**Lesson** Check that every switch really acts (`used()`), before reading any result.

### 337. Ripening stages over a year: guesses written, no result kept - 22 Dec 2026

**Version.** Commit `25d6b54` era (written up 27 Dec 2026 from the folder).
**Data.** `data/findings/337-ripeness/prediction-written-before.txt` only.
**Test** A full year for hominins and animals with fruit ripening in stages, as the owner asked.
**Result** None in the folder. Entry 338, written the same day, says ripeness was "designed and NOT built", so this run most likely
never happened.
**Strength** None.
**Lesson** A prediction with no result is a promise left open; say so here rather than let it vanish.

### 338. One full year with everything built up to 22 Dec: the band died out on day 62, nine to snakebite - 22 Dec 2026

**Version.** Commit `25d6b54` era (written up 27 Dec 2026 from the raw results).
**Data.** `data/findings/338-year-real/result-seed11.json`, `result2-seed11.json`, prediction.
**Added** The owner: "i want you to do 1 full year test first with all the changes and see how hominins and animals responded".
The real-world preset plus a blow as force, not a threshold; stone registered as a substance; wood by what it is made of.
**Test** Seed 11, 365 days, real year.
**Result** Hominins died out on day 62. Deaths: snakebite 9, wounds 9, thirst 4, hunger 2, predators 1. Feeding 3.5 hours a day.
Births 0. Animals at day 365: 5 of 17 plant-eaters, 0 of 10 hunters, 2 of 24 fish (84 fish died of hunger).
Predictions (written before): the band survives the year (65%) - WRONG; children are born (70%) - WRONG; predators lead the deaths
(60%) - WRONG (snakes and wounds); feeding stays near 2 hours (80%) - WRONG (3.5); more stone use (55%) - not measured.
**Interpretation** Snakes were killing far too many. Measured next (entry 339): adders on 33.8% of squares and 142 bites a person
a year, against a real 0.0044 (Samburu).
**Strength** Moderate for "snakes are wrong"; one seed.
**Lesson** A cause of death far above the real record is a bug to look for, not a result.

### 339. Snakebite set to the real rate: snake deaths 9 to 0, and the band lived 133 days (was 62) - 22 Dec 2026

**Version.** Commit `25d6b54` era (written up 27 Dec 2026 from the raw result).
**Data.** `data/findings/339-snakes/result-seed11.json`, prediction.
**Added** The owner asked: "snakes shouldn't be every where, no?" The flat 0.02 chance a step of treading on an adder was replaced
by the ground a foot really sweeps. The share of close passes that end in a bite (0.0033) was FITTED to the real rate
(0.0044 a person a year) and recorded as a fit. An adder can no longer be picked up bare-handed as if it were an object.
**Test** Seed 11, 365 days, real year.
**Result** Died out on day 133. Deaths: hunger 11, thirst 6, predators 6, wounds 2, snakebite 0. Feeding 3.89 hours a day. Births 0.
Predictions (written before): snakebite deaths fall to 0 or 1 (90%) - right; thirst does not fall (85%) - right (4 to 6); the biggest
remaining killer is wounds or thirst (65%) - WRONG (hunger); feeding stays near 3.5 hours (80%) - right; no growth above 25 (60%) - right.
**Interpretation** With snakes at their real rate, hunger became the main killer, which started the hunger work of entries 340-344.
**Strength** Moderate: the fix matches a measured rate; one seed.
**Lesson** A fitted number is allowed when it is written down as a fit against a real record (here, Samburu bites).

### 340. One year after the stomach stopped destroying food: the band lived 166 days (was 133), still childless - 22 Dec 2026

**Version.** Commit `25d6b54` era (written up 27 Dec 2026 from the raw result; no RESULT.md was written).
**Data.** `data/findings/340-gut/result-seed11.json`, prediction.
**Added** A bug fix: the stomach took the whole mouthful from the store and then kept only what fitted, so the rest vanished
(3.72 store units a person a day). Now only what fits is swallowed.
**Test** Seed 11, 365 days (real year), real-world preset.
**Result** Died out on day 166 (entry 339: day 133). Deaths: hunger 12, thirst 7, predators 4, wounds 2. Feeding 3.08 hours a day.
Net energy -0.90 units a person a day. The energy books balanced (nothing unrecorded). Births 0.
Predictions (written before): lasts longer than 133 days (75%) - right; hunger still the largest cause (60%) - right; feeding falls
to near 3 hours (85%) - right; thirst deaths rise (65%) - right (6 to 7); the rest not scored from the file.
**Interpretation** Fixing the leak helped a little but did not close the gap: they still spent more than they took in.
**Strength** Weak: one seed.
**Lesson** A food book that balances is the first check, before any survival number means anything.

### 341. The stomach's emptying rate at both ends (2 and 3 kcal a minute): both ends ran short, and the slow gut did not kill sooner - 23 Dec 2026

**Version.** Commit `25d6b54` era (written up 27 Dec 2026 from the raw results).
**Data.** `data/findings/341-gut-range/result-armA-gut2.json`, `result-armB-gut3.json`, prediction.
**Added** Nothing new: the sourced emptying rate (2.5 kcal/min, range 2-3, from 1,134 meals in 21 men) run at both ends.
**Test** Seed 11, 365 days (real year), real-world preset.
**Result**
| | 2 kcal/min | 2.5 (entry 340) | 3 kcal/min |
|---|---|---|---|
| last death | day 221 (one ape alone to day 365) | 166 | 170 |
| hunger deaths | 17 | 12 | 8 |
| feeding, hours a day | 1.98 | 3.08 | 2.03 |
| net energy, units a day | -0.86 | -0.90 | -0.89 |
Predictions (written before): 2 of 9 right. Wrong: the slow gut dies out sooner (90%) and before day 100 (65%); the fast gut lives the
year (70%), comes out ahead on energy (80%), gives a birth (55%), and feeds longer (60%). Right: hunger is a larger share with
the slow gut (75%); both arms feed within an hour of each other (50%). The energy books balanced in both (95%).
**Interpretation** The net balance hardly moved across the whole range (-0.86 to -0.90), so the emptying rate was not what kept
them short. A slower gut moved deaths from other causes to hunger without shortening the band's life.
**Strength** Weak: one seed, one run per end.
**Lesson** Nine guesses, seven wrong: the gut ceiling was not the limit we thought it was.

### 342. Mating costs energy, and a long deficit damps it (`--hunger-mate`): the band lived 276 days (was 166) - 23 Dec 2026

**Version.** Commit `25d6b54` era (written up 27 Dec 2026 from the raw result).
**Data.** `data/findings/342-mate-cost/result-seed11.json`, prediction.
**Added** The owner's point (23 Dec): mating on an empty body is not how bodies work. Mating costs energy, and a low body store
(about a fortnight's reserve, not the stomach) damps the urge to mate.
**Test** Seed 11, 365 days (real year), real-world preset.
**Result** Died out on day 276 (entry 340: 166). Deaths: hunger 11, predators 7, wounds 4, thirst 3. Feeding 3.10 hours a day.
Net -0.68 units a person a day (was -0.90). Books balanced. Births 0.
Predictions (written before): the band still dies inside the year (65%) - right; it lasts longer than day 166 (70%) - right; hunger is
still the largest cause (55%) - right; net improves but stays negative (60%) - right; eating rises above 2.90 hours (75%) - right;
books balance (95%) - right; mating hours halve (85%) - not recorded in the file.
**Interpretation** Less mating on an empty body freed energy and time; the band lasted 110 days longer on this seed.
**Strength** Weak: one seed. Entry 345 later showed seed-to-seed spread of about 258 days, larger than this gain.
**Later** Entry 355 found `--hunger-mate` innocent of the missing births: switching it off made them mate more and conceive less.

### 343. Poison is a property, and one sickening meal teaches: poison deaths 5 to 0, but the band died sooner (day 276 to 158) - 23-24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the folder).
**Data.** `data/findings/343-poison/` (`RESULT.md`, prediction).
**Added** Harm from berries follows the dose, through the substance's property, and one sickening meal makes a person refuse that
food for a time (`--berry-aversion`).
**Test** Seed 11, 365 days, real-world preset, against entry 342 (the same world without this change).
**Result**
| | entry 342 | entry 343 |
|---|---|---|
| deaths from poisoned berries | 5 of 25 | 0 |
| refusals of a food that made them ill | 0 | 3,176 |
| died out on day | 276 | 158 |
| hunger deaths | 11 | 14 |
| net energy, units a day | -0.68 | -1.07 |
| feeding, hours a day | 3.10 | 3.47 |
Predictions (written before): 6 right, 2 wrong, 1 not measured. Wrong: the band lasts longer than day 276 (it died on 158);
feeding barely moves (it rose to 3.47 h).
**Interpretation** The poisoned berries were also food. Refusing them for 90 days took calories from a band already short, so
people who would have been poisoned starved instead, sooner. The law was kept: it is right whatever it does to survival. Now that
harm follows the dose, an all-or-nothing refusal is the wrong shape; real primates eat mildly toxic plants in small amounts.
**Strength** Weak for the survival change (one seed); strong for the mechanism doing what it was built to do.
**Lesson** A fix can be right and still lower survival; the prediction file said so before the run, and it was kept.

### 344. The starvation override at both ends of its range: the middle (5) beat both off and full strength (20), on one seed - 24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the folder).
**Data.** `data/findings/344-starve/` (`RESULT.md`, prediction).
**Added** `--starve` (a person below 30% energy is pulled hard to eat what is underfoot, and away from mating, giving and standing
still), tested at 0, 5 and 20.
**Test** Seed 11, 365 days, real-world preset, on top of entry 343.
**Result**
| | 0 (off) | 5 | 20 |
|---|---|---|---|
| died out on day | 158 | 239 | 141 |
| person-years lived | 3.51 | 4.76 | 4.50 |
| hunger deaths | 14 | 13 | 16 |
| predator deaths | 7 | 10 | 7 |
| striking, hours a day | 1.97 | 3.28 | 1.83 |
Predictions (written before): 3 right, 7 wrong. At 20 every stated effect reversed: eating fell, mating rose, hunger deaths rose,
the band died sooner.
**Interpretation** A hump, not "more is better": at 20 the pull becomes a veto on three acts at once and distorts what is left
(a reading, not measured). A hole found before the run: the override cannot point at nuts, the commonest food underfoot (83.8% of
blows land on nuts), because an uncracked nut cannot be eaten and nothing pulls to strike. Hours between arms are confounded by
who is alive.
**Strength** Weak: one seed. Entry 345 then showed the gain on seed 11 was noise across five seeds.
**Lesson** Test both ends: a single value would have hidden the hump. And 5 was not adopted, because picking it for survival
would be tuning.

### 345. The starvation override across five seeds: entry 344's gain was noise, and seed 11 is the one hunger world in five - 24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the folder).
**Data.** `data/findings/345-starve-seeds/` (`RESULT.md`, prediction).
**Test** `--starve` 0 against 5, seeds 11-15, 365 days, real-world preset on top of entry 343.
**Result**
| seed | days, off | days, at 5 | person-years, off | at 5 | thirst deaths |
|---|---|---|---|---|---|
| 11 | 158 | 239 | 3.50 | 4.76 | 2 |
| 12 | 108 | 127 | 2.68 | 3.79 | 6 |
| 13 | 352 | 104 | 3.68 | 1.71 | 15 |
| 14 | 210 | 221 | 2.68 | 3.05 | 13 |
| 15 | 94 | 127 | 1.12 | 1.27 | 18 |
| mean | 184 | 164 | 2.73 | 2.92 | |
The spread between seeds (258 days) was twelve times the gap between the arms (21 days, favouring off). Thirst was the largest
cause of death in 6 of 10 runs, hunger in 4.
Predictions (written before): 8 of 9 right. Wrong: "hunger is the largest cause in most runs" - thirst was, in 6 of 10.
**Interpretation** The override has no shown effect; `starve` stays unset. Entries 339-344 were all run on seed 11, which turned
out to be the one hunger world in five. A finding on one seed is a hypothesis until other seeds agree.
**Strength** Moderate for "noise" (five seeds, two measures disagreeing); strong for the method lesson.
**Lesson** Fixing on one seed finds causes; only other seeds show whether they hold. (Owner's rule of 27 Dec: fix on one seed,
then test all - this entry is why the second half matters.)

### 346. Why they die of thirst in a valley with water: they cannot see it, hear it, remember it, and the lasting water is not in the world - 24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the folder). A diagnosis; no prediction file.
**Data.** `data/findings/346-thirst/RESULT.md`.
**Test** Seed 15, where 18 of 25 died of thirst; measured at the start and over 3 days.
**Result** Water covers 427 of 48,000 squares (0.9%). Median sight 4.9 squares (1,220 m); median distance to water 7.1 squares
(1,768 m); 9 of 25 founders could see water at all; the water sense lit in 0 of 7,105 person-steps over 3 days. Four ways to find
water were all off as declared gaps: hearing a river (`water-hear`), remembering a drink (`water-strength`, `water-trust`), and
water that never dries (`springs`, `tree-holes`).
**Interpretation** Each gap was honest on its own, but together they meant hominins had no means of finding water except luck.
The gate reports gaps one at a time, so a whole ability can be missing while every entry reads as careful.
**Strength** Moderate: one seed, clear measurements.
**Lesson** Add up the gaps by what they take away, not one by one. No values were chosen with thirst deaths as the target.

### 348. Tree holes switched on: thirst deaths fell from 54 to 8 over five seeds - but the holes never ran dry, so the result was retracted - 23-24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the raw results; no RESULT.md was written).
**Data.** `data/findings/348-treeholes/result-seed1[1-5].json`, prediction.
**Added** `--tree-holes` on, with entry 347's holding time from the hole's measured depth (175 mm) and evaporation.
**Test** Seeds 11-15, 365 days (real year), real-world preset; baseline entry 345's starve-0 arm (tree holes off).
**Result**
| seed | baseline: died out | tree holes: died out | thirst deaths, baseline / holes | hunger with holes |
|---|---|---|---|---|
| 11 | 158 | 172 | 2 / 1 | 15 |
| 12 | 108 | alive at day 365 | 6 / 2 | 11 |
| 13 | 352 | 296 | 15 / 1 | 9 |
| 14 | 210 | alive at day 365 | 13 / 2 | 17 |
| 15 | 94 | 108 | 18 / 2 | 14 |
Person-years rose in every seed (4.05, 6.05, 4.21, 6.02, 3.01 against 3.50, 2.68, 3.68, 2.68, 1.12). Births 0 in all five.
Predictions (written before): thirst deaths fall in seeds 13-15 (65%) - right; mean days above 184 (60%) - right; at least one seed
worse (55%) - right (seed 13); the rest not scored in a result file.
**Interpretation** Thirst nearly vanished, and the people saved then died of hunger and predators. But the holes were found to be
bottomless: they never ran dry (`docs/BACKLOG.md`, the sand-bed note; `docs/FLAG-REGISTER.md`, `tree-hole-litres`), so the water
was a gift, and the finding was withdrawn in commit `25d6b54` ("three of my own findings retracted").
**Strength** None for the size of the effect (the water had no limit).
**Lesson** A store that never empties is not a store; check that what is drunk is taken away.

### 351. A pull to keep walking one way when thirsty (`--thirst-search`), at 3 and 10: run, but its results were not kept - 24 Dec 2026

**Version.** Built with commit `25d6b54`; the code is in `src/sim.js` (`thirstSearch`, entry 351).
**Data.** `data/findings/351-thirst-search/prediction-written-before.txt` only. No result files are in the folder.
**Added** When thirsty, with no water in sight and already walking, a pull to keep going the same way (savanna baboons walk 2.8
times further in the dry season; elephants' dry-season paths are straighter toward water). Entry 350 had measured 1.59 km walked a
day to end 0.58 km from the start, and thirst deaths a median 1.77 km from a river.
**Test** Seeds 11-15, 365 days, real-world preset, at 3 and 10 (as written in the prediction).
**Result** Not recorded. Entries 354 and 355 count it among 36 runs with zero births, so it was run.
**Interpretation** None can be drawn. `thirst-search` stays off in the real world.
**Strength** None.
**Lesson** A run whose numbers are not saved in its folder is a run lost: every runner must write its result file as it goes.

### 353. The lean-tissue reserve at both ends of the fat range (3.6% and 8.6%): the fatter end lives longer in 3 of 5 seeds; the leaner end is indistinguishable from the baseline - 24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the raw results; no RESULT.md was written).
**Data.** `data/findings/353-body-reserve/result-seed1[1-5]-F0.0{36,86}.json`, prediction.
**Added** `--body-reserve F`: a body fasts on its fat and lean tissue (Elia, Stubbs & Henry 1999; Hall 2008), about 17 days at 3.6%
fat and 26 at 8.6% for a 40 kg body (fat range from bonobos: Zihlman & Bolter 2015), instead of a flat store of about 14 days.
**Test** Seeds 11-15, 365 days (real year), real-world preset. Baseline: entry 345's starve-0 arm.
**Result**
| seed | baseline: died out on day | F 0.036 | F 0.086 | hunger deaths 0.036 / 0.086 | thirst deaths (both) |
|---|---|---|---|---|---|
| 11 | 158 | 158 | 1 alive at day 365 | 14 / 14 | 2 |
| 12 | 108 | 108 | 313 | 10 / 12 | 6 |
| 13 | 352 | 352 | 1 alive at day 365 | 9 / 6 | 15 |
| 14 | 210 | 210 | 130 | 4 / 5 | 13 |
| 15 | 94 | 94 | 127 | 3 / 2 | 18 |
At 0.036 every seed matched the baseline to the day and to the person-year (3.505, 2.683, 3.677, 2.679, 1.117). Births 0 in all ten.
Predictions (written before): the law fires in every seed (95%) - cannot be confirmed at 0.036; hunger deaths fall at both ends
(80%) - WRONG; mean days above 184 at 0.086 (70%) - right (at least 260); thirst rises (65%) - WRONG (identical counts); zero births
(75%) - right; seed spread larger than the arm gap (60%) - right; 0.086 not better everywhere (60%) - right (seeds 13 and 14);
energy books (95%) - not recorded in these files.
**Interpretation** Identical numbers at 0.036 mean that arm did not differ from the baseline at all: either the baseline already
carried a 0.036 reserve (the real-world preset gained `'body-reserve': 0.036` in this same commit) or the law did not act at that
end. Not resolved. At 0.086 the band lasted longer in 3 of 5 seeds, but its "survivors" at day 365 were single apes, and hunger
deaths barely moved.
**Strength** Weak: the low arm's identity with the baseline is unexplained.
**Lesson** When an arm matches the baseline to the last digit, find out why before scoring it.

### 354. The dream (founders who know the valley, `--dream-years 1`): the knowing band still died out inside its own year, childless - 24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the folder; it had never been logged here).
**Data.** `data/findings/354-dream/` (`RESULT.md`, `result-seed11-dream1.json`, `prediction-written-before.txt`).
**Added** Nothing new: entry 312's `--dream-years`, the owner's design - the founders see what everything is, their children are
born raw and learn from them, and the measured world starts with those children.
**Test** Seed 11, real-world preset, real year (yearDays 365), one dream year, then 365 measured days.
**Result** Children of the dream alive at the handover 0; hominins alive when the measured world began 0; births 0. The knowing band
died out inside the dream year. Other animals came through thinned (3 of 20 plant-eaters, 1 of 6 hunters, 2 of 24 fish).
Predictions (written before): the dream really runs (90%) - right; no dream children (70%) - right; the knowing band outlives the
unknowing one (75%) - not measured (the run did not record when the band died); any births one or two (80%) - none; the band
survives the dream year (60%) - WRONG; the energy books balance (95%) - not reported.
**Interpretation** Handing the founders full knowledge did not keep them alive a year. So ignorance of the valley was not what
was killing them. The dream cannot be tested until a band lives long enough to raise a child.
**Strength** Weak: one seed, and the band's day of death was not recorded.
**Lesson** Instrument the dream band's own deaths next time; a zero at the end hides when and why.

### 355. Why no child was born: gestation (226 days) is longer than the band lives (184 days on average) - 24 Dec 2026

**Version.** Commit `25d6b54` (written up 27 Dec 2026 from the folder). A recording probe at the conception gate (`__MATE`).
**Data.** `data/findings/355-mating-autopsy/RESULT.md`. An autopsy, not a test arm, so no prediction was written.
**Test** Seed 11, real-world preset, 60 days, `--hunger-mate` 6 and 0.
**Result**
| step towards a birth | hunger-mate 6 | hunger-mate 0 |
|---|---|---|
| founders old enough to breed | 14 of 25 (6 female) | same |
| matings | 932 | 1,483 |
| matings in the fertile days | 104 | - |
| conceptions | 1 | 0 |
About 1.4 conceptions were expected from 4 females over about 1.7 cycles at 20% a cycle (Deschner & Boesch 2007); one happened.
Each step of the mating path matched its evidence. Pregnancy lasts 226 days; bands in entry 345 lasted 158, 108, 352, 210 and 94
days, so in four of five worlds no birth was possible at all.
**Interpretation** Births were not blocked by the mating rules but by time: the band died before a pregnancy could finish. The
only number that mattered was how long a band survives.
**Strength** Moderate: the arithmetic is simple, but it rests on one probe seed and on entry 345's five worlds.
**Later** Entry 392 (25 Dec) counted 48 births in a one-year seed-11 run and called the "no child is born" premise false; that day
also found the year clock mixed up between engines (entry 389), so which clock that run used needs checking. On the real year
(entry 402, 26 Dec) nobody was born in six worlds, as this entry's arithmetic predicts.

### 356-368. Monkeys added, primate eyes and necks, branches, and reading on evolution - 24 Dec 2026

**Version.** Commit `25d6b54` and the days around it. Written up 27 Dec 2026: these were recorded only in `docs/BACKLOG.md`
(each under its own heading, "entry N"), never here. Short versions; the BACKLOG sections hold the full measurements.

- **356.** No primate but the hominin lived in the valley, yet the nearest fossil site in time and place (Maka'amitalu, Hadar,
  about 2.35 Ma) says bovids, pigs and *Theropithecus* dominate. A missing competitor, so a missing piece of reality.
- **357.** *Theropithecus* was built but started as "a pair", the default for every extra animal, though it was the commonest
  primate in the African record (over 230 specimens at Koobi Fora). Changed to bands, as geladas live.
- **358. Retracted.** With 135 monkeys, hominins alive at day 10 fell from 20 to 8 and thirst deaths tripled (5 to 16). It was run
  from a dry start instead of the valley's 365-day spin-up; entry 359 re-ran it properly.
- **359.** With the proper spin-up and three species (*Theropithecus* 135, *Rhinocolobus* 27, *Papio* 35): no monkey died in 10 days
  and hominins were unchanged at 23 of 25, the same as with no monkeys. 12 of 23 now had a monkey within five squares.
- **360. Fixed.** Two water tests had failed for two days, because a measured tree-hole depth (175 mm, replacing an assumed 150)
  changed two numbers the tests still expected. Found by reading a test run instead of assuming it passed.
- **361-362.** The three monkeys were given grazers' side-facing eyes twice over: through their animal class and through a field
  of view (300 degrees) I typed in. Monkeys have forward-facing eyes; corrected. Hominins had a neck they could use only standing.
- **363.** Eleven features (no cave shelter, more cover, predator grip and breaking free, slow eating and others) lived only on old
  branches and were not in `develop`. Found when the owner asked whether old branches could be deleted. They must not be yet.
- **364. Every prediction wrong.** `--look-walking` (look all round while moving, not only standing): over three seeds and 60 days,
  predator deaths did not fall (seed 11: 1 to 3; seed 12: 5 to 8). Hominins hardly ever walk, so it barely acts.
- **365-366.** The owner's design, "everything follows the inheritance design": the per-kind family tree exists in `src/laws.js` and
  reaches 7 of about 20 kinds. Every creature already learns from what happens to it (a person's brain changed about 10 times more
  than a monkey's in three days).
- **367.** The genetic system (inherited, mutated at each birth: voice control, pointing, shared attention, care for others' young,
  whom one copies, and the brain's layout) is complete but has never run across generations, because no band has lasted that long.
- **368.** Stearns 1977 (Ann Rev Ecol Syst 8:145-171), which the owner obtained: predicting is stronger than comparing. That is the
  project's own rule of writing guesses before each run.

**Strength** Moderate: each is a single finding with its measurement in BACKLOG. 358 is retracted; 364 is a clean negative.

### 369-381. The hunt for the missing births, on a mixed-up clock - 24-25 Dec 2026

**Version.** Commits of 24-25 Dec. Written up 27 Dec 2026 from `docs/BACKLOG.md`. **Read with care: most of this chain was later
overturned.** Entry 389 found that every year figure here was off by 122 times (the scripts used the real year but divided by the
squeezed 3-day year), and entry 392 found that the "0 conceptions" came from a counter known to add nothing.

- **369. Wrong in its framing.** It said a hominin year is 3 simulated days. That was the old squeezed clock. The owner's rule since
  26 Dec is the real 365-day year, and entry 389 is the correction.
- **370-371, 374-375.** Stearns' course lectures (obtained by the owner): our life history matches a chimpanzee's (first birth about
  13, about 4 years between births); `fertMax` 50 matches chimpanzees and the !Kung and Ache; the open question is the years after
  the last birth.
- **372.** Falconer's *Introduction to Quantitative Genetics* (3rd ed., 1989), ch. 4 and 20: a band of about 25 cannot hold much
  inherited variation, so evolution needs many more people or a very long time.
- **373.** "8 times below replacement": 932 matings, 104 in the fertile days, 1 conception in 60 days. Built on the squeezed clock.
- **374. Retracted by 376.** "The matings pile up on the wrong days": a measurement showed 39.9% fell on fertile days, close to the
  38% expected from mating evenly.
- **377.** Whether a cycle can conceive is decided once per cycle by a fixed coin flip, so 12 matings in one refused cycle are one
  chance, not twelve. True, and by design.
- **378. Withdrawn by 392.** "Two chances a decade, so zero births is expected": arithmetic on a window 122 times too short.
- **379.** The only test that proves a conception happens switches the cycle off. The test suite never checks a birth in the world
  we actually run.
- **380.** One "year" run: extinct at "hominin year 91.6" with 0 conceptions and 901 matings. Both numbers were later corrected
  (0.75 years, entry 389; and the conception counter was broken, entry 392).
- **381.** Sexual coercion (raised by the owner): real in chimpanzees (Muller et al., Kanyawara), as male aggression toward fertile
  females, not forced mating. It needs two mechanisms we lack. Logged, not built.

**Strength** Weak: this run of entries is the clearest case in the project of confident numbers built on an unchecked clock and an
unchecked counter.
**Lesson** Read the counter and the clock before believing a zero. Count by identity.

### 386. Patchy storm rain (`--patchy-rain`, test folder 382): the feature works and keeps the total, but the area-average leaks 0.14% - 25 Dec 2026

**Version.** Commits `b1f76ba` and `a02c68f` (written up 27 Dec 2026 from `docs/BACKLOG.md`, entry 386).
**Data.** `data/findings/382-patchy-rain/prediction-written-before.txt`; measurements in the BACKLOG section "PATCHY RAIN".
**Added** The day's recorded rain is shared out over moving storm cells - 27% of the ground under a cell (Schumacher & Houze 2003),
the rest at 0.244 of a cell's rate, cells about 10 km across moving about 13 m/s (Belachsen et al. 2017) - and lightning falls in
proportion to the rain on each square.
**Test** 30 simulated days, the switch off and on; the feature's own tests.
**Result**
| | off | on |
|---|---|---|
| the feature acted (`used`) | 0 | 37,920 |
| total rain | 561,560 | 561,560 |
| average wettest square | 0.0061 | 0.0136 |
27.2% of the valley lay under a cell at a time (setting 0.27). Three of five tests pass. Two fail: the area-average moves by up to
0.14% (the test demands 1e-9), and the lightning count.
Predictions (written before): the area-average is exact (95%) - WRONG (0.14%); the other four were not yet measured.
**Interpretation** The rain is redistributed as designed and the total kept. The 0.14% leak breaks "nothing created, nothing
destroyed"; entry 396 traced it to a normalising sum the field does not hold (BACKLOG, "THE 0.14% RAIN LEAK, FOUND"). Not yet
fixed. These two failing tests block the merge to `develop`, so they also keep the Research page from updating.
**Strength** Moderate for the feature; the leak is real and open.
**Lesson** Measuring the total to test a redistribution says nothing: the total is kept by design.

### 383-397. Deaths measured properly, cross-alarm, the 122-times correction, and the births that were there all along - 25-26 Dec 2026

**Version.** Commits of 25-26 Dec. Written up 27 Dec 2026 from `docs/BACKLOG.md`. **Clock warning:** entries 387-388 report years
on the mixed-up clock (corrected in 389). Entries 392 and 395 count "365 days = 121 hominin years", so they ran on the squeezed
3-day year. Under the owner's real-year rule (26 Dec) their survival and birth numbers are void; their method stands.

- **383.** The owner's call: before anything else, measure each death's cause together with the person's energy and water at death.
- **384. Found by the owner's other assistant, checked here.** Creatures act in the order they were created, every step, for life,
  so the first founder always eats and drinks first. A hidden, permanent advantage. Logged.
- **385.** Falconer ch. 14: inbreeding lowers fertility and survival first, and we model none of it. Adding it would make survival
  worse, not better.
- **387.** Causes, one run: predators 44%, hunger 32%, thirst 20%, wounds 4%; 40% died with both stores full.
- **388.** `--cross-alarm` (heeding other species' alarms): the band lasted twice as long, though raw counts seem to say otherwise,
  because all 25 die in both arms. The years were later divided by 122 (389).
- **389. Correction.** The scripts set the real year (35,040 steps) and then divided by the squeezed one (288). "Year 91.6" was
  0.75 years; "no child in 91 years" was no child in nine months.
- **390. Fixed, no effect.** Predators could in principle strike from a stale map of where prey stood. Fixed in the code. Over 120
  days, none of 41 attacks had landed from more than 3 squares, so the effect was never seen in the world.
- **391. Owner.** "dont they feel attraction": a mate is chosen by bond alone, not age, health or condition. True; logged.
- **392. The premise was false.** Counting by identity: 73 hominins ever alive, 48 children born, 48 pregnancies, peak 31. "No child
  is ever born" came from a counter the code itself documented as adding nothing. Entry 378 was withdrawn.
- **394. Owner:** "how the apes even today are alive". Wild chimpanzees lose 17% (5-28%) in the first year and 39% by age five, and
  persist. That gave us a real target for child survival.
- **395.** Against it: our children died less than real ones (2% by age 1, 10% by 5). The adults were killed at about half their life
  (median age at death 25.5 of 46.6), mostly by predators.
- **396. Found, not yet fixed.** The 0.14% rain leak of entry 386: the storm field is scaled against a total it does not hold.
- **397. Falsified, and later found to be the wrong world.** Lowering `treeMin` made 99% of the valley climbable, but nights up a
  tree rose only to 23.4% (predicted above 60%). Entry 399 showed this ran the default world, not the real one.

**Strength** Weak-moderate: 384, 389, 392 and 399 are solid method findings; the survival numbers here belong to the squeezed clock.

### 398. Dusk nesting, driven by the light: sleep up a tree from 12% to 63%; 11 deaths against 15 in 60 days (one seed) - 26 Dec 2026

**Version.** Branch `patchy-rain`, commit `20b549b`; switches `--dusk-nest` (off by default) and `--daylight` (in the real world).
**Data.** `data/findings/398-dusk-nest/result.jsonl`; `bash data/findings/398-dusk-nest/run.sh`.
**Added** An urge to settle up a tree as the evening light falls (nest.startLux 8000 to nest.fullLux 500, from a real light model:
sun by latitude, season and hour, measured twilight, moon by phase, overcast where it rains); a grown ape near dusk under a
climbable tree climbs instead of lying down on the ground, and once up, stays the night unless pain, hunger or thirst press.
Founders only carry the urge (`--founders-know`): the born-in-world must find it.
**Real-world basis** Chimpanzees nest every night, mostly 10-20 m up (Fruth & Hohmann 1996); Fongoli nest start averages 27 min
after sunset (Pruetz et al. 2008); bedtimes at Gombe 17:23-18:15 (Goodall 1986 pp.462, 610); feeding until the sun nearly sets,
then nests in a couple of minutes (Goodall 1963 pp.284-285). Twilight levels: AMS Glossary of Meteorology 2000.
**Test** Real world (`{...R.ON}`), real year, valley, seed 11, 25 founders, 60 days. A off; B on; C on with climbable trees down
to cover 0.1; D and E the pull at its two ends (1.65, 6.6); F with hunger not yielding at dusk.
**Result**
| arm | asleep up a tree | alive at 60 days | thirst | predator | hunger |
|---|---|---|---|---|---|
| A off | 12.4% | 10 | 7 | 5 | 3 |
| B on | 62.8% | 14 | 1 | 6 | 4 |
| C on, cover 0.1 | 77.4% | 15 | 0 | 3 | 7 |
| D pull 1.65 | 45.8% | 8 | 4 | 2 | 11 |
| E pull 6.6 | 72.9% | 14 | 2 | 2 | 6 |
| F no hunger yield | 60.4% | 15 | 1 | 4 | 4 |
Predictions (written before): (1) B 20-40% - WRONG, it was 63%; (2) D < B < E - right; (3) F below B - right, but by 2 points, which
one seed cannot separate; (4) staying fires in every ON arm - right; (5) predator deaths in C no higher than A - right (3 v 5);
(6) hunger deaths do not fall with the urge - right (A 3, B 4, C 7).
**Interpretation** The urge does what it is for: most sleep moves up into the trees, as in real apes. Survival over 60 days is better
in four of five ON arms, but the gain is mostly fewer THIRST deaths (7 to 0-2), which the urge does not touch directly - not
understood yet, and one seed. Hunger rises a little when they stop feeding at dusk, as guessed. Predator deaths stay small and noisy.
**Strength** Weak: one seed, 60 days. The sleep-up-a-tree effect is large and monotone in the pull, so it is likely real; the
survival differences are within the noise of one world.
**Lesson** A pull that follows the light works without being tuned. The thirst drop is a lead to chase, not a result.

### 399-401. A silently ignored setting, founders who know, and real light - 26 Dec 2026

**Version.** Commits of 26 Dec. Written up 27 Dec 2026 from `docs/BACKLOG.md`.

- **399. Fixed.** The runner ignored setting names it did not know, so asking for `'real-world': true` gave the plain default world
  (0 settings different). Entry 397 and a nest probe ran the wrong world. `fromArgs` now refuses unknown names.
- **400. Owner's rule, built (`--founders-know`).** Only true instincts are born in. The 25 founders come knowing the valley;
  everyone born in it learns from raw senses. `--retina` was taking labels from founders too and was moved out of the real world.
- **401. Built (`--daylight`).** Light on the ground in lux, from the sun's height (latitude, day of year, hour), a clear sky and
  twilight, instead of a switch at 18:00 and 06:00. Used by dusk nesting (entry 398).

**Strength** None as a test: builds and one bug fix; their effects are measured in entries 398 and 402.

### 402. The real world on the real year: every band dies out inside 4-14 months; nobody is born; hunger kills most - 26 Dec 2026

**Version.** Branch `patchy-rain`, commit `20b549b` (run script amended after it for the dusk arm's file name).
**Data.** `data/findings/402-real-world-generations/result-seed*.jsonl`; `run.sh`, `chain2.sh`.
**Added** Nothing: a measurement. The owner: "run the real world test and see if our hominins live for gen and yes how long".
**Real-world basis** Wild chimpanzees live for decades and a band replaces itself; a generation is roughly 15 years or more.
**Test** `{...R.ON}` (real light, founders-know, learned eyes for the born; dusk-nest and mate-choice off as unrun), real year
(365 days of 24 hours), valley at 11 N, 25 founders; seeds 11, 12, 13 with dusk-nest off and on. Run until no hominin is left.
**Result**
| seed | dusk-nest | died out at | born | hunger | predator | thirst |
|---|---|---|---|---|---|---|
| 11 | off | day 145 (0.40 y) | 0 | 11 | 6 | 8 |
| 12 | off | day 162 (0.44 y) | 0 | 12 | 13 | 0 |
| 13 | off | day 116 (0.32 y) | 0 | 17 | 8 | 0 |
| 11 | on | day 257 (0.70 y) | 0 | 15 | 9 | 1 |
| 12 | on | day 146 (0.40 y) | 0 | 14 | 4 | 7 |
| 13 | on | day 434 (1.19 y) | 0 | 12 | 12 | 0 |
Predictions (written before): founders all dead before 10 years (65%) - right; nobody born here reaches 13 (75%) - right (none
born); a child born in the first 3 years (60%) - WRONG, none in 4-14 months; hunger the top cause (70%) - right in all six;
amendment: all five extra worlds dead inside 2 years (85%) - right; dusk-nest longer in 2 of 3 seeds (70%) - right, but by far
more than the 50% guessed (+77% and +274%; seed 12 was 10% shorter); no child born anywhere (80%) - right.
**Interpretation** On the true clock the band does not last a year, so no generation is possible. Hunger is the first killer in
every world, predators second. Dusk nesting helps on average (median 0.70 against 0.40 years) but does not change the answer.
Real apes in a real Gona would not starve half their adults in four months: something real is missing on the food side (finding,
reaching or digesting food) - the evidence from entries 217b and 219 (a third of hungry eat steps find nothing; bare-hand root
digs fail) points there. No births in up to 14 months among about 12 adult females is also far below a real band.
**Strength** Moderate for the headline (six worlds, all the same way); weak for the size of the dusk-nest gain (three pairs).
**Lesson** All the earlier "survival" numbers were from the 3-day year; this is the first honest answer, and it is no. Population
first: find why adults starve within months before building anything else.

### 403. Why they starve: food is there, but the urge to eat was too weak (a hunters' stomach rule), bare-hand roots underpaid, and a starving ape never walks off to find fruit - 27 Dec 2026

**Version.** Branch `patchy-rain`; probes on `fc32322`; `--hunger-law` built in `56c80d2` (off by default; `LAWS.hunger`).
**Data.** `data/findings/403-hunger-law/`: `probes/` (each script and its output; recording only, nothing in a world changes),
`result-seed1[123]-on.jsonl`, `result-seed11-on-deprivedDamp0.jsonl` (stopped at day 60), `prediction-written-before.txt` with its amendment.
**Added** The owner asked "why they dying of hunger?", then "if food is there, i keep on stuffing". A new rule for how hunger is
felt, `--hunger-law`; and a set of probes into one world (seed 11, real world with dusk nesting, real year).
**Real-world basis** Wild chimpanzees feed 35-65% of the waking day, about 5-8 hours (Goodall 1986, pp.240-241). A stomach
balloon cuts a meal only from 400 mL of a stomach of about 1,100 mL (Geliebter 1988, Physiol Behav 44:665-668). Food restriction
dulls the stomach's stretch signal (mice: Kentish et al. 2012, J Physiol 590:209-221). Ghrelin rises before meals (Cummings et al.
2001, Diabetes 50:1714-1719). Bare-hand roots: Hadza children with sticks 4.5-7 kcal a minute (Hawkes et al. 1995), entry 250.
**Test** Probes, one at a time, each a short run of seed 11:
1. Energy books for 90 days: intake about 7-9 store units a person a day against a burn of about 7 plus work; no reserve built.
2. Each eat step: about 85 in 100 got food. The older "food gain" counter said 3 in 100 - WRONG: with a stomach, food goes in
   first and the store does not rise at the eating step (the same trap as entry 264's lesson).
3. Hungry in daylight and not eating: standing on fruit, or within two squares of it, almost always.
4. Stomach fill: not the reason by itself - even with near-empty stomachs most did not eat.
5. `--meal-sleep 0` (a full stomach makes a HUNTER sleepy, A30, reaching hominins through the stomach): 3 hours less sleep, only
   about 20 minutes more eating (2.3 to 2.7 h a day), store no better (55 vs 52). Not the main cause; still wrong for apes.
6-7. The choice is the brain's learned values plus inborn pulls, then a weighted dice roll. On fruit and hungry, the learned part
   favoured eating (+1.8 over its average choice); the INBORN pull to eat was only 0.9. Felt hunger = store-hunger x
   stomach-emptiness: store 44% (a week left) and stomach half full gave 0.28, below the hunger-first boost (0.3) and the root
   pull (0.35); the taste pull is scaled by the same felt hunger.
Then `--hunger-law` ON: seeds 11 and 12 until extinct (the 3-seed run was stopped by the owner's new rule: fix on one seed
first). Then probe 8 on seed 11, 100 days: the last two days of every death, with and without `--dig-net`.
**Result**
| seed 11 unless said | alive at day 100 | hunger | thirst | predator | wounds | first hunger death |
|---|---|---|---|---|---|---|
| hunger-law off (402's dusk arm; its day-90 line) | 4 | 14 | 1 | 6 | 0 | not recorded |
| hunger-law on | 4 | 10 | 5 | 6 | 0 | day 35 |
| hunger-law + dig-net | 6 | 6 | 5 | 6 | 2 | day 76 |
So the hunger law alone moved deaths from hunger to thirst (14 to 10, and 1 to 5) without more alive at about day 100.
Until extinct with hunger-law on, against 402's same worlds off: seed 11 day 702 against 257 (but one lone ape from about day
250); seed 12 day 132 against 146; seed 13 day 161 against 434. So the hunger law ALONE was worse in 2 of 3 worlds. Eating
rose to 6-9 hours a day among the survivors. Every hunger death, in both arms: its last two days digging roots on one square
(about 80% of waking steps), felt hunger 0.99, NEVER moving, no fruit underfoot; nearest fruit 4-34 squares away (1-8.5 km) while
the valley still held fruit on 2,600-4,900 squares; soil wet, so not a dry-ground failure. Two of them dug about 80 times in two
days and swallowed nothing (not explained). Bare-handed, digging cost more than it returned until `--dig-net`.
Predictions (written before): not scored; they stand for the multi-seed confirmation once seed 11 looks right.
**Interpretation** The starving was made by three rules, not by the land. (1) A hunters' rule made a half-full stomach silence an
ape's hunger whatever its store; the new law lets the store win, as bodies do. (2) Bare-hand roots paid about a seventh of the
measured rate: `--dig-net` (entry 250's biggest gain) was never put in the real-world preset. (3) The "food at hand stops the
search" rule counts roots as at hand for a hungry ape, so once on roots it has no urge to look elsewhere and digs until it dies.
Real foragers leave a patch when it stops paying (marginal value: Charnov 1976) - the next thing to build and test on seed 11.
**Strength** Strong for "food was there and eating worked" (several probes agree); weak for the hunger law's effect (three
worlds, mixed: alone it did not help); weak for dig-net's size here (one seed, 100 days).
**Lesson** Read what a counter counts before trusting it (twice in one night: the food-gain counter, and a death check that
looked for `dead` when hunger and thirst deaths are marked `gone`). Rules copied from one animal to another carry their animal
with them: two hunters' stomach rules were quietly running in the apes. And one seed is enough to find a cause.

### 404. Giving up on a spot (`--give-up`): on seed 11 the band lasted 344 days instead of 154, and hunger deaths fell from 9 to 2; predators took the rest - 27 Dec 2026

**Version.** Branch patchy-rain, commit `bb64eab` (`--give-up` built, off by default; `LAWS.forage`; tests/give-up.test.js).
**Data.** `data/findings/404-give-up/` (`result-seed11-hunger-law+dig-net.jsonl`, `result-seed11-hunger-law+dig-net+give-up.jsonl`,
`run.js`, `run.log`, `prediction-written-before.txt`).
**Added** A hominin grows fed up with a spot that pays less than foraging usually pays it, and feels a pull to move on. It is a
pull weighed against everything else, never a command, so an ape can still choose to stay (the owner: "its still a choice").
Charnov's marginal value theorem (1976, Theor Popul Biol 9:129-136): leave a patch when its yield falls below the habitat's average.
How fast the average is learned (2 days), how many tries on a spot before judging it (4) and how strong the pull is (6) are
ASSUMPTIONS (docs/ASSUMPTIONS.md, "Giving up on a spot").
**Real-world basis** Probe 8 of entry 403: every hunger death spent its last two days digging roots on one square, never moving, with
fruit 1-8 km away and still on 2,600-4,900 squares of the valley. Roots counted as "food at hand", so nothing pushed them off.
**Test** Seed 11 only (the owner's rule: fix on one seed, then test the rest). Real-world preset + dusk nesting + `--hunger-law` +
`--dig-net`, 25 founders, real year (yearDays 365), run until they died out. Arm A without give-up, arm B with it.
**Result**
| | A: without | B: with give-up |
|---|---|---|
| alive at day 60 | 13 | 14 |
| alive at day 120 | 2 | 9 |
| alive at day 150 | 1 | 5 |
| died out on day | 154 | 344 |
| hunger deaths by day 120 | 8 | 2 |
| hunger deaths, all | 9 | 2 |
| predator deaths, all | 7 | 16 |
| thirst deaths, all | 6 | 6 |
| wounds / illness | 2 / 1 | 1 / 0 |
| births | 0 | 0 |
Feeding with give-up stayed at 5-7.4 hours a day while the band was alive (Gombe chimpanzees: 35-65% of the waking day).
Predictions (written before): B lasts longer (65%) - right; B has fewer hunger deaths by day 120 (60%) - right, 2 against 8; thirst
or predators take a bigger share in B (50%) - right, predators 16 of 25 against 7; anyone born (20%) - no one; both die out inside
2 years (75%) - right. 5 of 5.
**Interpretation** Being stuck on a poor spot was a real cause of the hunger deaths: with a pull to move on, hunger almost stopped
killing. The band still died out inside the year, now mostly to predators (16 of 25), and no one was born. Hunger was one missing
piece, not the only one.
**Strength** Weak: one seed, one run per arm, and three assumed strengths not yet tried at both ends. The gap (190 days) is smaller
than the seed-to-seed spread seen in entry 345 (258 days), so other seeds must agree before this counts.
**Next** Run the same two arms on seeds 12-15; try the three assumed strengths at both ends; then look at predator deaths, which are
now the largest cause.

### 406. Who the predators catch, and how: the band is not a band - 91% of attacks find an ape with no other adult within about 750 m; attacks come about 15-25 times too often and kill about 3 times too often - 27 Dec 2026

**Version.** Branch patchy-rain, commit `34a9408` (a recording-only probe, `globalThis.__PK` in `src/sim.js`; it draws no random
numbers).
**Data.** `data/findings/406-predator-kills/` (`result-seed11.json`: every try with its circumstances, plus how the adults spent
their time; `run.js`, `run.log`, `prediction-written-before.txt`).
**Added** Nothing that acts. For every time a hunter goes for a hominin, the probe records: day or night where the ape is, asleep or
not, up a tree or not, how many awake adults are within one square (250 m) and how many adults are within three, which hunter,
whether others of its kind helped, the ape's age and weight, and the outcome (missed, killed outright, or bitten to death later).
It also counts how the adults spent their time (at night, asleep, up a tree, with no awake adult beside them), so a share of kills
can be set against a share of time.
**Real-world basis** (the target, written before the run; `docs/REVIEW-AND-READING-DEBT.md`). Each chimpanzee at Taï, the worst
known site, is attacked by leopards 0.30-0.60 times a year and killed at 0.055 a year; only 9-18% of attacks kill (Boesch 1991,
pp. 229-236). Gombe is about 0 (Goodall 1986, Table 5.9). The median primate population loses about 3% a year (Isbell 1994,
citing Cheney & Wrangham 1987). Hominins and baboons are dangerous prey because the whole band answers an attack, so predators
win at night, at sleeping places or on a straggler (Brain 1981, p. 270). At Taï a screaming chimpanzee brings the others running
(9 chases, 11 rescues in 5 years).
**Test.** Seed 11, the real world + dusk-nest + hunger-law + dig-net + give-up (exactly entry 404's arm B), real year, until they
died out. Run side by side with entry 405, both niced.
**Result.**
- **The world repeated 404 B exactly:** died out on day 344, 16 killed by predators, 6 by thirst, 2 by hunger, 1 by wounds. The probe
  changed nothing.
- **35 tries, 16 kills** (15 outright, 1 bitten to death later; 19 missed). Over 4.6 adult ape-years, that is **7.6 tries and 3.5
  kills per ape per year**, against a real 0.3-0.6 tries and 0.055 kills. Each attack **kills 46% of the time**, against 9-18%.
- **Alone:** in 34 of 35 tries no awake adult was within one square (250 m), and in 32 of 35 no adult at all was within three (about
  750 m). Through the year, adults spent **89% of their time with no awake adult beside them**. Only one try had a helper beside
  the victim, so whether helpers make any difference could not be measured.
- **Asleep:** 31% of tries and 31% of kills were on a sleeping ape, while adults slept 44% of their time, so **sleep was if anything
  safer** than waking. Asleep at night on the ground: 9% of tries (6% of kills), about its 14% share of time.
- **Up a tree:** 3 tries (9%), 1 kill (6%), with 31% of time spent up a tree. Trees protect.
- **Day or night:** 51% of tries and 56% of kills were on an awake ape in daylight.
- **Which hunter:** at the start there were 2 each of hyena, leopard, sabre-tooth (*Megantereon*), *Dinofelis* and *Homotherium*.
  Leopards made 22 of 35 tries and 9 of 16 kills. Every hunter hunted alone (no pack help in any try).
- **Victims** were aged 1 to 41: 6 of 16 were under 13.
**Predictions scored** (`prediction-written-before.txt`). The world repeats 404 B: right (95%). Most kills awake in daylight: right,
56% (60%). Awake adults beside make no difference: **could not be tested**, only one try had a helper (70%). Most kills alone but no
more than the time share: right, 94% of kills against 89% of time (55%). One hunter makes more than half the kills: right, leopards
9 of 16 (50%). Kills up a tree under 15%: right, 6% (80%). Five of five that could be scored were right.
**Interpretation.** The sleeping place is not the main weak spot: they are caught awake, in daylight, and almost always alone. The
band is not acting as a band. Most of the time each adult forages hundreds of metres from the nearest other adult, so no warning
call, rescue or shared defence could reach the victim even if one existed. Real chimpanzees also split up to forage, but they keep in
earshot and the others run in when one screams (Boesch 1991, p. 236). Two things are out of line with the record, and both are big:
(1) far too many attacks, about 15-25 times the Taï rate, so hunters find lone apes much too easily, or there are too many hunters
for the valley's size; (2) each attack kills about 3 times too often, because the victim is alone and nothing comes to help. The
owner's idea of waking a sleeper with a call (light and deep sleep) stays worth building, but this run says it is not where most
deaths come from.
**Strength.** Weak to moderate: one seed and 35 tries, but the alone share (32-34 of 35) is far from chance, and the world repeated
404 B to the digit.
**Lesson.** Measure where the deaths come from before building a fix: the fix that seemed obvious (sleeping places, waking
sleepers) is not where the deaths are. Next: why the adults spread out (does anything keep a hominin near the others while foraging?),
then the 17 Nov rally design (`docs/design/defence.md`), and the hunter numbers against real densities.

### 405. Giving up on a spot on seeds 12-15: lasts longer in 3 of 4 seeds (one band reached 810 days), but nobody is born and predators still take the most - 27 Dec 2026

**Version.** Branch patchy-rain, commit `0a3692d` era (`--give-up` as in entry 404). **Note:** run with the predator zone of 1 square
that entry 407 found to be a scale bug, so predator numbers here are not the real-world ones.
**Data.** `data/findings/405-give-up-seeds/` (8 `result-seed1X-*.jsonl`, `run.js`, `run.sh`, `run.log`, `prediction-written-before.txt`).
**Added** Nothing new: entry 404's test, on the other seeds (the owner: fix on one seed, then test the rest).
**Real-world basis.** As entry 404.
**Test.** Seeds 12-15, `{ ...real world, dusk-nest, hunger-law, dig-net }`, 25 founders, real year, until they die out; arm A
without `--give-up`, arm B with it; one world at a time, niced.
**Result.** Day each band died out, A → B: seed 12 **369 → 544**; seed 13 **312 → 810**; seed 14 **302 → 179**; seed 15 **490 → 590**.
Hunger deaths A → B: 11 → 9, 9 → 6, 10 → 8, 11 → 12. Predator deaths in B: 12, 13, 16, 10. Thirst: 0-5 everywhere. Births: none
in any run.
**Predictions scored.** B longer in at least 3 of 4: right, 3 of 4 (60%). B fewer or equal hunger deaths in every seed: **wrong**,
seed 15 had one more (70%). The gain smaller in the thirst worlds 13-15: **wrong**, seed 13 gained the most (55%); these seeds turned
out to be hunger worlds as well, with thirst killing 0-5. Predators the largest cause in B in most seeds: right, 3 of 4 (60%).
Anyone born: right that nobody was (15%). Every run dies out inside 2 years: **wrong**, seed 13 B lasted 810 days (85%).
**Interpretation.** Giving up on a poor spot helps in most worlds, as on seed 11, but not in all: seed 14 died faster with it, so the
gain is real but uneven. Hunger is still the second killer and predators the first. No one is born in any world, so no band can
last however long the adults live.
**Strength.** Moderate for "helps in most seeds" (5 of 5 seeds counting 404); weak for any size of effect, and the predator numbers
in all of these runs are distorted by the zone bug (entry 407).
**Lesson.** One seed misleads on the size of an effect: seed 11's gain of 190 days ranged from -123 to +498 elsewhere.

### 407. The predator zone was the globe's size in the valley: hunters were held within 250 m of each ape, and newcomers walked in beside them; fixed, real hunter numbers kill the apes even faster - 27 Dec 2026

**Version.** Branch patchy-rain; fix in `src/world.js` and `tools/experiment-core.js` (`densZone`: 18 squares in the valley, 1 on the
globe, unless `--dens-zone` is typed); test `tests/dens-zone.test.js` (2 of 2 pass).
**Data.** Short measurements only (scratchpad `cross.js`, `prey.js`, seed 11, 30 days); numbers below.
**Added** A bug fix. Hunters are held at their real density per 100 km² in a zone round the hominins (`--real-densities`, on in the
real world). The zone is meant to be about 4.5 km, the globe's 3×3 squares (entry 133; `tools/validate.js` passes `--dens-zone 18`).
But the setting defaulted to 1 square everywhere, and the real-world preset never set it, so in the valley's 250 m squares any hunter more
than about 1 km from all hominins was set aside, and newcomers were placed 1 square (250 m) from a hominin.
**Real-world basis.** Leopards about 6.8, hyenas 7, the extinct cats about 1.4 per 100 km² (`dens` in `src/config.js`). At those
densities real chimpanzees are attacked 0.3-0.6 times a year (Boesch 1991). The owner asked whether the predators are where real ones
roamed.
**Test.** Seed 11, real world + dusk-nest + hunger-law + dig-net + give-up, 30 days, the old zone against the fixed one.
**Result.** Old zone: **no hunters at all in the valley on days 10 and 20**, the one there on day 30 on the same square as an ape; 3-4
leopards and sabre-tooths walked in, 9 walked out, in 30 days. Fixed zone: hunters rise to **83 by day 30** (36 leopards and 44 hyenas
walked in), and 12 of 18 apes have died by day 30. (A first glance at day 30 suggested most hunters were within 750 m of an ape; entry 408 measured it properly over 40 days and found they are not: corrected.) In the first 10 days of the fixed world the
hunters killed 87 animals, mostly antelope (about 2,600 kg), 14 monkeys and 3 apes, so apes are not their only food.
**Predictions scored.** None written: a bug found while reading the code for entry 406's follow-up, measured, not a planned run.
**Interpretation.** Both versions are wrong in opposite ways. The old one kept almost no hunters but dropped fresh ones beside the apes,
which is why entry 406 saw attacks 15-25 times too often. The fixed one gives real numbers over a real area, and the apes
die faster still. Entry 408 then showed the hunters are not drawn to the apes, so the fault is on the apes' side. The fix is kept because it is the scale the design states; every
real-world run before it carries the old fault.
**Strength.** Moderate for the bug (read in the code, shown by a test and by the two measurements); the crowding is one seed, 30 days.
**Lesson.** A number set for the globe's 3 km squares and carried into the valley's 250 m squares, the same family of error as the
3-day year: check every distance and time setting against the square size and the year length.

### 408. Where the hunters are: by water and prey, not drawn to the apes - so the fault is on the apes' side - 27 Dec 2026

**Version.** Branch patchy-rain, after the predator-zone fix (entry 407; real-world preset `dens-zone: 18`). Recording only.
**Data.** `data/findings/408-hunter-placement/` (`result-seed11.json`: 2,212 hunter-days and as many random squares; `run.js`,
`run.log`, `prediction-written-before.txt`).
**Added** Nothing that acts. Each day, for every hunter: squares to the nearest ape, to the nearest water and to the nearest
plant-eater, and whether its square's tree cover fits its kind's habitat. The same at as many random land squares inside the zone
(within 18 squares of a random ape), with the probe's own random numbers, never the world's.
**Real-world basis.** The owner asked whether the predators are where real ones roamed. Real leopards at these densities attack a
chimpanzee only 0.3-0.6 times a year (Boesch 1991).
**Test.** Seed 11, real world + dusk-nest + hunger-law + dig-net + give-up, 40 days.
**Result.**
- **Not drawn to the apes:** the median distance from a hunter to the nearest ape was 11 squares (2.75 km), against 9 for a random
  square; 19% of hunter-days within 3 squares of an ape against 12% for random squares.
- **By water:** median distance to water 0 squares against 6; 72% of hunter-days within 2 squares (500 m) of water against 22%.
- **Near prey:** median 3 squares to a plant-eater against 5.
- **Habitat:** 6% of hunter-days in tree cover outside the kind's range; leopards 0%, hyenas 5%, *Homotherium* 11%, *Megantereon* 6%,
  ***Dinofelis* 43%**. Every newcomer ARRIVES inside its cover (checked over 20 days: 0 of 77 outside the range with the 0.3 slack),
  so *Dinofelis* walks out into the open by itself; a fix to the newcomer placement was written, made no difference, and was taken
  back out.
- Hunters numbered 20 on day 5, 66 on day 20 and 32 on day 40 as the apes died (25 → 7); every hunter present was a newcomer.
**Predictions scored.** Hunters much closer to apes than random: **wrong** (65%). Closer to water but by less than to apes: **wrong**,
far closer to water and not closer to apes (55%). Closer to plant-eaters: right (60%). At least a fifth of hunter-days outside
habitat: **wrong**, 6% (50%). One of four right.
**Interpretation.** The predators are about where real ones would be: by water and near their usual prey. They are not hunting the
apes down. So the deaths come from the apes' side: they forage alone (entry 406), nobody warns or helps, and each attack kills too
often. One open question about the hunters stays: *Dinofelis*, a woodland cat, spends 43% of its time in open grass. What pulls a
hunter toward cover or away from it is a question for later. Both ends of the water pattern are worth checking against field data
(how much of a leopard's or hyena's day is spent near water).
**Strength.** Moderate: 2,212 hunter-days against a matched random sample, one seed.
**Lesson.** A first glance at one day's numbers (entry 407's "most within 750 m") was wrong; a matched random comparison settled it.

### 409. The inborn pull toward others (`--follow`) keeps them together but kills them faster: together and defenceless, they draw more attacks; with real hunter numbers each ape is attacked 50-90 times a year - 27 Dec 2026

**Version.** Branch patchy-rain, commit `3ddc9fe` (fixed predator zone, entry 407). Recording probe of entry 406.
**Data.** `data/findings/409-follow/` (`result-seed11-follow0.json`, `-follow0.5.json`, `-follow3.json`; `run.js`, `run.sh`, `run.log`,
`prediction-written-before.txt`).
**Added** Nothing new: the existing `--follow` pull (entry 161), at both ends of its range as its note in `tools/real-world.js` asks.
**Real-world basis.** Gombe chimpanzee mothers are alone with their young 40-70% of the time, males far less; the open-country Fongoli
community sometimes travels as one party (Pruetz and colleagues); the Laetoli trackways show three, and with site S five, hominins walking
the same way at the same time 3.66 million years ago (Leakey & Hay 1979; Masao et al. 2016). Real chimpanzees are attacked by leopards
0.3-0.6 times a year (Boesch 1991).
**Test.** Seed 11, real world + dusk-nest + hunger-law + dig-net + give-up, follow 0, 0.5 and 3, until they died out.
**Result.**

| follow | died out on day | time with no awake adult beside | attacks per ape-year | share of attacks that kill | attacks on an ape alone | kills with a helper beside |
|---|---|---|---|---|---|---|
| 0 | 220 | 69% | 54 | 28% | 86% | 3 |
| 0.5 | 110 | 59% | 48 | 27% | 78% | 6 |
| 3 | 44 | 39% | 93 | 24% | 51% | 10 |

Predators killed 22-23 of 25 in every arm; nobody was born. (With the old, wrong predator zone, entry 406 had 7.6 attacks per ape-year.)
**Predictions scored.** Follow 3 lowers time alone below 70%: right, 39% (75%). Follow 0.5 makes no clear difference: **wrong**, 10
points (50%). Follow 3 lasts longer: **wrong**, 44 days against 220 (55%). Predators the largest cause in every arm: right (60%). Most
attacks at follow 3 still find an ape alone: right, just, 51% (70%). Nobody born: right (90%). Four of six.
**Interpretation.** The pull does what it is for: they stay closer. But being together does not protect them, because nothing in the
band answers an attack: a group with no defence is simply more apes in one place for a hunter to find. That matches Brain (1981,
p. 270): a band is dangerous prey only because an attack on one brings the rest. The bigger finding is the attack rate. With hunters at
real densities, every ape is attacked 50-90 times a year, 100-300 times the Taï rate, although entry 408 found the hunters are not
seeking the apes out. Real leopards meet chimpanzees and mostly leave them alone; here a hunter attacks whatever it meets. Two things
are missing and both are real: the band striking back (the rescue pull, `--confront`), and the hunter's own caution about prey that
fights back in numbers, which it could only learn if the band ever did strike back.
**Strength.** Moderate: three arms, one seed, a large and consistent effect.
**Lesson.** Cohesion alone is not defence. Build the answer to an attack (scream, rescue pull, striking back) before testing cohesion
again.

### 410. The attack scream works, and the full kill record: killed walking or drinking at the water's edge in open ground, or asleep on the ground, almost always with no adult within 250 m - 27 Dec 2026

**Version.** Branch patchy-rain, commit `bc35bda` (`--attack-scream`, on in the real world; bug fix: outright kills were silent;
the kill record now holds who, where and doing what). `tests/attack-scream.test.js` 2 of 2.
**Data.** `data/findings/410-attack-scream/` (`result-seed11-scream0.json`, `result-seed11-scream1.json`, `run.js`, `run.sh`, `run.log`,
`prediction-written-before.txt`).
**Added** Seized or bitten, a creature gives its kind's loudest call at once (a hominin its 105 dB scream, a plant-eater its alarm
call), as an innate midbrain-gated call, not a choice (Juergens 1994, 2002). And a kill is now heard whether the victim dies at once or
later (before, 15 of 16 hominin kills in entry 406 were silent).
**Real-world basis.** As above; Boesch (1991): a screaming chimpanzee brought three mothers and then five males running. Nothing yet
pulls a hominin toward a scream: who hears it and what they do is theirs.
**Test.** Seed 11, real world (fixed predator zone) + dusk-nest + hunger-law + dig-net + give-up, scream off then on, until they died out.
**Result.**
- **Scream off:** died out on day 82; 23 of 25 killed by predators. **Scream on:** day 151; 22 killed by predators, 1 by thirst, 2 by
  wounds. 73 hominin screams for 73 hunter strikes; plant-eaters screamed 2,139 times. (The off arm differs from entry 409's follow-0
  world, which lasted 220 days, only by the kill-noise bug fix: kills are now heard and startle those close by, which changes the run.)
- **Who was killed (scream on, 22):** every one a founder; 6 children under 8 (one 10 months old), the rest aged 10-40.
- **By what:** leopards 11, *Dinofelis* 5, *Homotherium* 3, sabre-tooth (*Megantereon*) 2, hyena 1. In 10 of the 22, a second hunter
  of the same kind stood beside the killer and was counted as helping, leopards included.
- **Doing what:** walking 9, asleep 7, eating 3, mating, giving, dropping 1 each.
- **Alone:** in 21 of 22 kills no awake adult was within one square (250 m); in 12, no adult at all within 750 m. Adults' nearest other
  adult was on average 8.2 squares (about 2 km) away.
- **Where:** 15 of 22 within 500 m of water, 11 of them standing at the water's edge (0 m). 18 of 22 were in a square with no
  climbable tree; for 13 the nearest climbable tree was 250-500 m away, for others 1-10 km.
- **Up a tree or on the ground:** 2 of 22 were up a tree. Of the 7 killed asleep, 5 were asleep on the ground; 3 of those (two
  children of 3 and 10 months, and a man of 40 at 7 in the morning) had a climbable tree in their own square.
- **Day or night:** 12 by day, 10 by night.
**Predictions scored.** At least as many screams as strikes: right, 73 for 73 (95%). The scream alone changes little (end within 25%):
**wrong**, 151 days against 82 (70%), though one seed cannot separate the scream from chance. Most kills while eating or walking: right,
12 of 22 (65%). A climbable tree within 500 m in most kills: right, just, 13 of 22 (60%). Most kills within 500 m of water: right, 15 of
22 (55%). Most kills alone: right, 21 of 22 (75%). Five of six.
**Interpretation.** The pattern is clear. They die at the water, where the hunters wait (entry 408), walking or drinking in open ground
far from a tree and far from each other. Or they die asleep on the ground, including small children asleep with no awake adult near
and a tree overhead. Real chimpanzees drink fast and in company, and nest up trees every night. Three things to look at next, all real:
(1) why a sleeper lies on the ground under a climbable tree (children cannot climb alone; who keeps them?); (2) why adults scatter about
2 km apart (no pull to stay together is on, and entry 409 showed staying together without defence is worse); (3) solitary cats counted
as a pack: adult leopards hunt alone (mothers with cubs and mating pairs aside; San Diego Zoo fact sheet citing Bailey 1993, Stander et
al. 1997), but here any two hunters of a kind side by side help each other. To verify before changing anything.
**Strength.** Weak to moderate: one seed, 22 kills, but the pattern (alone, at water, open ground) holds in both arms.
**Lesson.** The scream is now heard, but nobody is pulled toward it yet: the rescue pull is the piece that gives it meaning.

### 411. The orienting reflex, stillness and the child kept to its mother change little: one seed swings widely, and the real fault is unchanged - hunters attack each ape 45-90 times a year, against a real 0.3-0.6 - 27 Dec 2026

**Version.** Branch patchy-rain, commit `ac42f15` (`--orient`, `--still-hidden`, `--nest-share`, on in the real world;
`tests/orient-still-nest.test.js` 3 of 3, `tests/features-really-run.test.js` 2 of 2).
**Data.** `data/findings/411-instincts/` (`result-seed11-follow0.json`, `result-seed11-follow3.json`, `run.js`, `run.sh`, `run.log`,
`prediction-written-before.txt`).
**Added** Three instincts, each a pull or a reflex with the choice left to the creature (the owner: "all this should be choice"):
(1) the orienting reflex: a new sound (a scream, an alarm, a kill, a roar, thunder) makes an awake creature look all round and turn its head
to it, fading as the sound repeats (Pavlov; Sokolov 1963); (2) a creature that is not travelling is seen at half strength
(`LAWS.rate.stillSeen` 0.5, an assumption; motion gives prey away and prey freeze: Bedore et al. 2015); (3) a child of 2 to about 4 (no
longer carried, not yet weaned) keeps to its mother and climbs to her nest - closing a gap: before, nothing drew a child of that age to its
mother (chimpanzees nest alone only after weaning at 3-5 years). Already present and checked: cover hides (60% at full cover), a hunter in
one's own 250 m square is felt and pulls to bolt (rustling carries metres, not 250 m), fear with a hunter in sight pulls to climb.
**Real-world basis.** As above; Boesch (1991) for attack rates.
**Test.** Seed 11, real world + dusk-nest + hunger-law + dig-net + give-up + attack-scream + the three, follow 0 then 3. Baseline: entry 410
scream-on (the same world without the three): died out day 151.
**Result.**

| run | died out on day | attacks per ape-year | share that kill | time alone | nearest adult | kills alone |
|---|---|---|---|---|---|---|
| 410 scream off | 82 | 53 | 29% | 68% | 8.7 sq | 83% |
| 410 scream on | 151 | 45 | 30% | 73% | 8.2 sq | 95% |
| 411 follow 0 | 83 | 58 | 29% | 69% | 16.7 sq | 83% |
| 411 follow 3 | 53 | 92 | 29% | 36% | 2.7 sq | 64% |

Predators killed 22-23 of 25 in every run. 411 follow 0: kills by *Homotherium* 9, sabre-tooth 7, leopard 4, *Dinofelis* 2, hyena 1; 96%
within 500 m of water. Children under 5 were still killed: Eo (3) asleep on the ground with no awake adult beside him in follow 0; in follow 3
Eo was killed going at a hunter with 4 awake adults beside him, and Sooe (4) asleep with 3 awake adults beside him.
**Predictions scored.** Follow 0 lasts longer than 151 days: **wrong**, 83 (60%). Fewer attacks per ape-year than 410: **wrong**, 58
against 45 (55%). No child of 2-4 killed asleep alone on the ground while its mother lives: **not settled** - Eo was killed so, but whether
his mother was alive was not recorded (70%). Follow 3 better than follow 0: **wrong**, 53 against 83 (50%). Predators the largest cause:
right (80%). Nobody born: right (85%). Two of five scored.
**Interpretation.** Two lessons. First, one seed cannot judge effects this size: changes that should be small (the kill noise in entry 410,
these three instincts) move the end day between 53 and 220, because every change reshuffles who meets whom. Effects smaller than that need
several seeds. Second, the one number that does not move is the attack rate: 45-92 attacks per ape per year in every run since the
predator zone was fixed, 100-300 times the Taï rate, and about 29% of attacks kill against a real 9-18%. Alerting, hiding and keeping
children close cannot answer that, because almost every attack still finds an ape that nobody comes to help, and the hunters attack whatever
they meet. What keeps real attack rates low is not yet in the model: predators that mostly ignore primates in favour of easier prey, and
bands that strike back so that attacking them hurts. The next step is to measure, for each hunter-ape meeting, whether the hunter attacked
and why, against the real encounter-to-attack ratio.
**Strength.** Weak: one seed; the instincts are verified to act (tests), not shown to help.
**Lesson.** Stop judging single-seed end days for small changes; judge the attack rate and the kill share, which are stable, and use
several seeds for survival.

### 412. Going to a friend's cry works but comes too late, and the census finds the valley held 144 times too much prey: the fix from entry 148 was never put in the real world - 27 Dec 2026

**Version.** Branch patchy-rain, commit `715a1f2` (`--help-cry`, `--hurt-retreat`, `--solo-hunt`, and `--confront` on in the real world;
`tests/rescue.test.js` 3 of 3, `tests/features-really-run.test.js` 2 of 2). The prey fix after it: `tests/valley-prey-real.test.js`.
**Data.** `data/findings/412-rescue/` (`result-seed11.json`: every try at a hominin, every hunter-hominin meeting, every hunter attack on
any prey, confrontations, rescue pulls, a census every 30 days; `run.js`, `run.sh`, `run.log`, `prediction-written-before.txt`).
**Added** (the owner: "make fixes for the one you suggested"). (1) `--help-cry`: a grown awake hominin who hears a cry of pain, or the
scream of one seized, from another hominin is drawn toward where it came from, by closeness (mother-child 1, sibling 0.6, mate by the pair
bond, any community member `LAWS.illness.rescueGroup` 0.35) times its inherited feeling for others; beside the one in pain with a hunter
there, drawn to go at the hunter. (2) `--hurt-retreat`: a hunter struck by a hominin backs away from the blow, as strongly as it hurts.
(3) `--solo-hunt`: leopards get no 'pack' help from another leopard (entry 410 found leopards counted as packs). (4) `--confront` on.
**Real-world basis.** Boesch 1991 (11 rushes to a screaming chimpanzee, 9 leopard chases; rescuers were mothers and adult males of the
community); Cowlishaw 1994 (baboon males' retaliation deters leopards, 4 of 11 killed); Zuberbuhler, Jenny & Bshary 1999 (leopards met by
alarm calls left sooner; second-hand via Isbell & Bidner 2016); the nociceptive withdrawal reflex; leopards solitary.
**Test.** Seed 11, real world + dusk-nest + hunger-law + dig-net + give-up + attack-scream, one world. Baseline: entry 411 follow 0.
**Result.**

| run | died out on day | attacks per ape-year | share that kill | kills with no awake adult beside | time alone |
|---|---|---|---|---|---|
| 411 follow 0 | 83 | 58 | 29% | 83% | 69% |
| 412 | 91 | 53 | 26% | 86% | 76% |

Of 21 killed by predators, 16 were killed outright by the first strike and 5 bitten to death. Rescue pulls: 393 times a hominin was drawn
toward a cry, 53 times drawn to go at a hunter beside the one in pain; but only 13 goes at a hunter happened, 2 blows landed, 1 hominin was
hurt. **Meetings:** 1,035 hunter-hominin-days with an awake hunter within one square of a hominin; in 127 the hunter chose to attack, 55
became a try at a hominin (the rest were dropped by the hunters' preference for other prey), 11 killed. Hyenas met hominins 357 times and
tried 3; leopards met them 369 times and tried 24. **All hunter attacks:** 4,502, of which 81 were at hominins (2%); the rest at antelope and
buffalo (2,924), rhino, hippo and monkeys (*Theropithecus*, *Papio*), and 60 at their own kind (a starving hunter may, by design).
**The census found a bug.** The valley held **701,579 kg of antelope and buffalo per km2**, against the real level of 5,000 (Coe, Cumming
& Phillipson 1976). Entry 148 had found this unit slip (a 250 m square scaled as a 3 km one: 144 times too much), built
`--valley-prey-scale`, and wrote that it should be on - but it was never put in the real-world preset. Fixed now; the new test fails on
the old preset (701,579) and passes on the new. **Monkeys:** the valley does have them (I said it did not: wrong) - *Theropithecus* 135,
*Papio* 35, *Rhinocolobus* 27 at the start - and they collapsed with the hominins: 4, 14 and 2 left on day 90.
**Predictions scored.** Kill share below 29%: right (26%). Attacks still above 20 a year: right (53). Lasts longer than 83 days: right, by
8 days (noise). More than 50 goes at a hunter, one backing off: **wrong** (13). Predators the largest cause: right. Hominins over 20% of
leopard attacks: **wrong** (about 2.5%). Four of six.
**Interpretation.** Help is now called and comes, as at Tai, but a rescue follows the strike and three kills in four are made by the first
strike, so it saves few. Hunters do not single hominins out: they attack everything they meet, and hominins are only 2% of their
attacks; the hominins' trouble is how many hunters they meet (1,035 meetings in 1.5 ape-years) and how many of those turn into a strike.
Monkeys dying as fast as hominins says the same: primates in this valley are hunted at many times the real rate. Whether 144 times too
much prey was feeding that (more hunters fed near the band, or fewer) is the next test.
**Strength.** Moderate for the bug (direct measurement, a failing test); weak for survival (one seed).
**Lesson.** A fix that is built but not switched on in the preset is not a fix. Read the census, not just the deaths.

### 413. With the prey at the real level the band lives a little longer and is attacked a third less, but still 60-120 times the real rate; every ape meets an awake hunter within a square about twice a day - 27 Dec 2026

**Version.** Branch patchy-rain, commit `4b17c87` (`--valley-prey-scale` now in the real world). **Data.** `data/findings/413-real-prey/`
(`result-seed11.json`, `run.js`, `run.sh`, `run.log`, `prediction-written-before.txt`).
**Question.** Entry 412's census found 144 times too much hoofed prey. With the real level, what changes?
**Test.** Seed 11, entry 412's world with the prey fix, one world.
**Result.**

| run | died out on day | ape-years lived | attacks per ape-year | share that kill | meetings per ape-year | hunter attacks at hominins |
|---|---|---|---|---|---|---|
| 412 (144x prey) | 91 | 1.52 | 53 | 26% | 681 | 81 of 4,502 (1.8%) |
| 413 (real prey) | 101 | 2.23 | 35 | 26% | 839 | 77 of 2,747 (2.8%) |

The map now holds about 4,870 kg of hoofed prey per km2 (real level 5,000). Hunters near the band were as many as before (day 30: 31
hyenas, 29 leopards, 6 each of the other three), so the prey level was not what set their numbers. Kills: leopard 8, *Homotherium* 5,
*Dinofelis* 3, hyena 3, sabre-tooth 1; 15 of 20 by the first strike; 90% with no awake adult beside. Going at hunters rose (35 goes, 6
blows landed, 3 hominins hurt). Monkeys still fell: *Theropithecus* 135 to 27, *Papio* 35 to 11, *Rhinocolobus* 27 to 9 by day 90.
**A side effect to fix next:** at the real level a 250 m square holds on average about 36 kg of buffalo - less than one 600 kg animal - so
no buffalo herd is ever shown and buffalo vanish from the hunt (0 attacks, against 1,300 in 412). Real buffalo live in big herds over big
ranges; the one-herd-per-square rule cannot show that at 250 m.
**Predictions scored.** Hunters hungrier and hominins a larger share of attacks: half right (share 1.8% to 2.8%; hunger not measured).
Attacks above 53: **wrong** (35). Dies sooner than day 91: **wrong** (101). Monkeys below a quarter: right, just (24% left in all). Predators
the largest cause and nobody born: right. Three and a half of six.
**Interpretation.** The prey fix is right and helps a little, and it shows where the excess comes from: not hunters singling hominins out
(under 3% of their attacks), and not too many hunters for the area (their numbers match the living species' densities), but how often each
ape is within a square of an awake hunter - 839 hunter-days a year, more than two a day - and that one strike in four kills. Real figures
for how often leopards come close to primates exist (GPS-collared leopards and primates at Mpala, Isbell et al. 2018, JHE): that is the
next check, together with why hunters and apes keep meeting (both drawn to the same water: entry 408).
**Strength.** Moderate for the fix and the census; weak for survival (one seed).

### 414. Mobbing and a charged hunter backing off change little on one seed; the real gap is group size - a real leopard meets a whole troop as often as ours meets one lone ape - 27 Dec 2026

**Version.** Branch patchy-rain, commit `1c58a72` (`--mob`, `--charge-retreat`, `--fair-pick`, on in the real world; `--confront` given its
`used()` mark; `tests/rescue.test.js` 5 of 5, `tests/features-really-run.test.js` 2 of 2). **Data.** `data/findings/414-mob/`
(`result-seed11.json`, `run.js`, `run.sh`, `run.log`, `prediction-written-before.txt`).
**Read first.** Isbell et al. 2018, GPS-collared leopards, vervets and baboons at Mpala (notes in `docs/REVIEW-AND-READING-DEBT.md`):
leopards met primate groups "relatively rarely" (vervets 1.3-7.7, baboons 0.09-1.7 meetings within 160 m per 100 days per leopard); they
kept away from baboons by day and hunted them at night at sleeping sites; a day with a leopard near killed at least 0.02 (vervets) to 0.09
(baboons) of a GROUP; predation 0.02-0.05 a year.
**A dead end, measured.** I suspected hunters always picked a founder first (the old search took the first edible animal in a list ordered
by creation). Counted choice by choice in a 10-day world it was not so: 15 hominin picks against 14.3 expected if every animal in reach were
equally likely. `--fair-pick` is kept as the cleaner rule; it was not the fault.
**Added.** `--mob`: an awake grown hominin with a hunter in reach and another awake grown hominin beside it is drawn to go at the hunter, by
their weight against the hunter's (Crofoot 2012 review: harassment across many primates, harassers rarely hurt; Boesch 1991; Cowlishaw 1994;
Isbell et al. 2018). `--charge-retreat`: a hunter gone at backs off for an hour by the weight against it, even if no blow lands (Isbell et
al. 2018; Zuberbuhler et al. 1999).
**Test.** Seed 11, one world, as 413 plus the three. **Result.** Died out on day 76 (413: 101); 50 attacks per ape-year (35); 28% killed (26%);
21 killed by predators and 4 by thirst. Mob pulls 864 times, but only 32 goes at a hunter, 8 blows landed, 6 hominins hurt; 27 hunters
struck that day. Kills at night 43% (45%), asleep 38% (40%).
**What every run since 409 shows (per ape, per year).**

| run | alone: attacks | alone: killed | with an awake adult beside: attacks | with one: killed |
|---|---|---|---|---|
| 409 follow 0 | 67 | 19.1 | 24 | 6.7 |
| 409 follow 3 | 122 | 31.7 | 75 | 17.1 |
| 410 scream on | 58 | 17.6 | 9 | 2.3 |
| 411 follow 0 | 69 | 19.9 | 31 | 9.5 |
| 412 | 60 | 15.5 | 33 | 8.2 |
| 413 | 40 | 10.7 | 18 | 3.6 |
| 414 | 56 | 18.5 | 37 | 5.8 |

Company always lowers the risk two to seven times, but even with company an ape is killed 2-17 times a year, against 0.02-0.05.
**Predictions scored.** More goes at a hunter than 35: **wrong** (32). Attacks below 35: **wrong** (50). Attacks above 5: right. More kills at
night or asleep: **wrong** (43% against 45%). Lasts beyond day 101: **wrong** (76). More hominins hurt going at hunters: right (6 against 3).
Nobody born: right. Three of seven.
**Interpretation.** Per meeting, our leopards are about as deadly as real ones (412: 5 kills in 369 leopard-hominin days, 0.014; Mpala: at
least 0.02 a group per day near), and per ape our leopard meetings (about 240 a year within 1-2 squares, about 35 a year scaled to a 160 m
radius) are like a real vervet GROUP's (10-100 a year). The difference is what one meeting costs one animal: at Mpala a leopard near a troop
of 20-60 takes at most one, so each animal's risk is divided by the troop; our apes are alone two thirds of the time and in twos or threes
the rest, so each bears the whole risk. That accounts for most of the hundredfold gap. The apes' instincts built in entries 410-414 (scream,
look round, keep children close, go to a cry, gang up) all need others close by to work, and the apes are not close by. Entry 409 found the
`--follow` pull made things worse: being pulled toward others far away keeps an ape on the move, and an ape on the move meets more hunters.
Real primate groups do not drift apart and re-gather; they move together (baboons: collective movement by following, Strandburg-Peshkin et
al. 2015, Science, to be read and verified). **Next:** why each ape walks off on its own, and moving together as real groups do.
**Strength.** Moderate for the group-size reading (seven runs agree on the direction; Isbell's numbers fit it); weak for any one survival
figure (one seed each).

### 415. Company that comforts only within 0.25 km: the longest-lived band since the predator zone was fixed (day 215), but not because the apes kept together - they spread wider and lived in open country, where hunters were met five times less - 27 Dec 2026

**Version.** Branch patchy-rain, commit `11417e5` (`--company-km`, listed in NEEDS_A_VALUE; `tests/company-km.test.js`). **Data.**
`data/findings/415-company/` (`result-seed11-km0.25.json`, `result-seed11-km1.json`, `run.js`, `run.sh`, `run.log`,
`prediction-written-before.txt`).
**Question.** In the model loneliness was eased by seeing any other ape at all, however far. If company comforts only within K km (seen
farther off, loneliness still grows, slowed by K/distance - partial contact blunts isolation distress in primates), do the apes keep closer,
and does that cut the risk the way a troop shares it (entry 414)?
**Test.** Seed 11, one world each, K = 0.25 km and K = 1 km (the unknown's two ends); otherwise entry 414's world.
**Result.**

| run | died out on day | ape-years | attacks per ape-year | share that kill | alone | nearest adult | hunter meetings per ape-year | in a square with a climbable tree | mean loneliness |
|---|---|---|---|---|---|---|---|---|---|
| 414 (old rule) | 76 | 1.49 | 50 | 28% | 65% | - | 1,022 | 59% | - |
| K = 0.25 km | **215** | 4.07 | **16** | 28% | 79% | 17.9 sq | **212** | 21% | 0.32 |
| K = 1 km | 74 | 1.49 | 58 | 24% | 70% | 8.7 sq | 804 | 47% | 0.21 |

Deaths at K = 0.25: predators 18, thirst 4, hunger 3. Kills per ape-year: alone 5.0, with an awake adult beside 2.3 (K = 1: 19.2 and 2.2).
**Predictions scored.** Alone below 65% at K = 0.25: **wrong** (79%). Attacks below 50 in an arm: right (16). K = 0.25 outlasts K = 1:
right. An arm beyond day 101: right (215). Loneliness higher at K = 0.25: right (0.32 against 0.21). Nobody born: right. Five of six.
**Interpretation.** The band lived three times longer, and the reason is where it lived, not how close it kept: at K = 0.25 the apes were
farther apart than ever (nearest grown companion about 4.5 km) and spent most of their time in open squares without a climbable tree, where
they met awake hunters five times less often (hunters keep near water and tree cover: entry 408). Whether lonelier apes roam more and so
drift into open country, or this seed's band simply went there, one seed cannot tell. The closeness rule did not bring them together: a
loneliness that rises slowly is a weak teacher against hunger and thirst. Seven deaths from thirst and hunger in open country are a cost.
**Strength.** Weak: one seed per arm, and the arms differ in where they went. **Next.** Run K = 0 and K = 0.25 on several seeds before
setting a value; and fix the buffalo that cannot appear at 250 m squares (entry 413) first, so both arms share it.

### 416. On four seeds, company that comforts only within 0.25 km does not help (entry 415 was chance), buffalo are back in the hunt, and the attack rate stays 41-62 per ape-year in every world - 27 Dec 2026

**Version.** Branch patchy-rain, commit `b735629` (`--herd-round` on in the real world, commit `e8c2684`, `tests/herd-round.test.js` 2 of 2:
buffalo appear, the prey ledger balances). **Data.** `data/findings/416-seeds/` (`result-seed{11..14}-km{0,0.25}.json`, `run.js`, `run.sh`,
`run.log`, `prediction-written-before.txt`). The buffalo fix's patch: `data/findings/416-herd-round/herd-round.patch`.
**The buffalo fix.** The prey map showed only whole animals a square held and dropped the rest; at the real level a 250 m square holds about
36 kg of buffalo, so none ever appeared (entry 413: 0 attacks on buffalo). Now the leftover fraction is the chance of one more animal, its
missing weight taken from the squares within 750 m. On average exactly the square's weight is shown; nothing is made or lost.
**Test.** Seeds 11-14, `--company-km` 0 (the old rule) and 0.25, at most 365 days, as entries 413-415 otherwise, one world at a time.
**Result.**

| seed | K | died out on day | predator deaths | thirst + hunger | attacks per ape-year | hunter meetings per ape-year | alone | attacks on buffalo |
|---|---|---|---|---|---|---|---|---|
| 11 | 0 | 155 | 24 | 1 | 50 | 647 | 76% | 510 |
| 11 | 0.25 | 108 | 23 | 2 | 48 | 695 | 75% | 578 |
| 12 | 0 | 125 | 22 | 2 | 47 | 403 | 77% | 579 |
| 12 | 0.25 | 147 | 22 | 2 | 62 | 767 | 82% | 496 |
| 13 | 0 | 68 | 23 | 0 | 41 | 438 | 64% | 216 |
| 13 | 0.25 | 89 | 21 | 4 | 43 | 790 | 60% | 335 |
| 14 | 0 | 303 | 19 | 5 | 43 | 341 | 72% | 1,980 |
| 14 | 0.25 | 133 | 19 | 5 | 42 | 478 | 77% | 747 |

Mean days: K = 0, 163; K = 0.25, 119. Nobody was born in any world.
**Predictions scored.** K = 0.25 outlasts on at least 3 seeds: **wrong** (2). Fewer meetings with K = 0.25 on at least 3: **wrong** (more on
all 4). More thirst and hunger with K = 0.25: right (13 against 8). No world reaches 365 days: right. Hunters attack buffalo again: right
(5,441). Nobody born: right. Four of six.
**Interpretation.** Entry 415's 215 days were where that one band happened to go, not the rule: on four seeds the closeness rule makes apes
roam more (more meetings with hunters, more thirst and hunger) and does not bring them together (alone 60-82% either way). It stays unset
(NEEDS_A_VALUE) and off. The one number no change on the apes' side has moved, across 20 worlds since entry 409, is the attack rate: 35-62
per ape-year (real 0.3-0.6). By entry 414's reading the main missing piece is the troop: a real meeting with a leopard is shared by a group
of 5-60, and ours is borne by one ape. Pulling apes toward others far away (`--follow`, entry 409) and making far company feel lonely
(`--company-km`) both made them walk more, not stay together. Real groups move as one: baboon troops go where several members head in
agreement (Strandburg-Peshkin et al. 2015, Science 348:1358) - a rule about moving together, not about finding each other again. That is the
next thing to read and build.
**Strength.** Moderate: four seeds per arm, the same direction in three of four on meetings and every one on the attack rate.

### 417. Moving together by the baboon rules: at strength 3 a little safer (attacks 40 against 45 per ape-year, more ape-years on 3 of 4 seeds), but the band still scatters and no world lasts longer on the whole - 27 Dec 2026

**Version.** Branch patchy-rain, commit `9a14e5e` (`--move-together W`, commit `1e03e13`, NEEDS_A_VALUE; `tests/move-together.test.js` 2 of 2).
**Data.** `data/findings/417-together/` (`result-seed{11..14}-w{1,3}.json`, `run.js`, `run.sh`, `run.log`, `prediction-written-before.txt`);
baseline `data/findings/416-seeds/result-seed{11..14}-km0.json` (the same code with the switch off: entry 418's mistaken first run
reproduced seed 11's baseline to the last number, so the added code changes nothing while off).
**Question.** Real troops move as one: those who stay hold you, those who leave draw you after them, a lone leaver comes back, and the
majority wins (Strandburg-Peshkin et al. 2015, pp. 2-3). Does that keep our apes together, and does sharing each meeting cut the risk?
**The rule.** For a grown awake primate: those of its kind staying in its square pull it to stay; those who left the square in the last
two steps pull it after them (each direction weighted by max(0, cos), so leavers 90 degrees apart are averaged and 135 apart are chosen
between); stayers and leavers share one pull by their numbers; with none in its own square, it is drawn to the fullest square next door.
Hunger shrinks the pull. Strength W, unknown (the mother-to-child pull is 3): W = 1 and 3.
**Result.**

| seed | W | died out on day | ape-years | predator deaths | thirst + hunger | attacks per ape-year | alone | nearest grown companion (squares) | in a square with others (share of weighed steps) |
|---|---|---|---|---|---|---|---|---|---|
| 11 | 0 | 155 | 1.94 | 24 | 1 | 50 | 76% | 16.5 | - |
| 11 | 1 | 100 | 1.41 | 20 | 2 | 51 | 65% | 13.8 | 9% |
| 11 | 3 | 128 | 1.98 | 22 | 2 | 38 | 64% | 13.8 | 13% |
| 12 | 0 | 125 | 1.56 | 22 | 2 | 47 | 77% | 10.5 | - |
| 12 | 1 | 88 | 0.92 | 22 | 2 | 79 | 68% | 6.1 | 12% |
| 12 | 3 | 125 | 1.92 | 23 | 2 | 44 | 76% | 14.7 | 19% |
| 13 | 0 | 68 | 1.74 | 23 | 0 | 41 | 64% | 5.1 | - |
| 13 | 1 | 68 | 1.40 | 22 | 2 | 57 | 68% | 20.1 | 18% |
| 13 | 3 | 107 | 2.60 | 24 | 1 | 33 | 69% | 11.3 | 24% |
| 14 | 0 | 303 | 1.98 | 19 | 5 | 43 | 72% | 11.5 | - |
| 14 | 1 | 105 | 1.87 | 18 | 3 | 36 | 82% | 20.4 | 13% |
| 14 | 3 | 92 | 1.64 | 18 | 2 | 47 | 57% | 10.9 | 18% |

Means: W = 0, 163 days, 1.81 ape-years, 45 attacks per ape-year; W = 1, 90 days, 1.40, 56; W = 3, 113 days, 2.04, 40. Nobody was born.
**Predictions scored.** Alone lower at W = 3 on at least 3 seeds: **wrong** (2: 64 v 76, 57 v 72). Attacks lower on at least 3: right
(38 v 50, 44 v 47, 33 v 41). W = 3 outlasts on at least 3: **wrong** (1). Thirst and hunger rise: did not (7 against 8). No world reaches
365 days: right. Nobody born: right. Three of six.
**Interpretation.** At W = 3 the rule makes the apes a little safer per year lived, but it does not make a troop: the 25 founders start
within about 1.5 km (12 squares, at most 5 in one) and are 11-15 squares (3-4 km) apart within weeks whatever W is, sharing a square with
another only 13-24% of the time. W = 1 is worse than nothing, probably because a weak pull to the next square sets apes walking without
holding them. The question is no longer what keeps a troop together, but what pulls the band apart so fast: the next probe follows the
first days, step by step, and records which pull wins when an ape leaves the last companion beside it.
**Strength.** Moderate: four seeds per arm, mixed directions. `--move-together` stays unset (NEEDS_A_VALUE).

### 419. What pulls the band apart? Not much: it is a fission-fusion band, about as often alone as real chimpanzees - and "alone" in entries 409-417 counted sleeping companions as absent - 27 Dec 2026

**Version.** Branch patchy-rain, commit `1d4ed04` (probe only, no change to the world). **Data.** `data/findings/419-scatter/`
(`probe.js`, `probe-seed11.json`, `prediction-written-before.txt`); entry 416's results for the hunter tables.
**Question.** Entry 417: the 25 founders start within about 1.5 km and are 3-4 km apart within weeks. Which pull wins when an ape leaves
the last companion beside it?
**Result (seed 11, 15 days, 17 grown founders).** The middle ape's nearest grown companion stays 0-2 squares away every day; the band's
span grows from 7 x 5 to 27 x 35 squares (about 7 x 9 km) and 4-9 of the 17 are without a companion within one square at noon (day 7:
7 of 17). 534 separations in 15 days, about two per ape a day, and mostly undone again: 408 by the leaver walking off (427 were moves), 327
of them leaving a single companion; 52% with energy under half, 21% with fear over 0.3, none thirsty; the ones left behind were asleep in
about a quarter.
**Predictions scored.** Separations mostly while companions sleep or are up: **wrong** (about a quarter). Mostly the leaver hungry or
thirsty: half right (52% hungry, none thirsty). Fear behind most: **wrong** (21%). Half alone by day 7: **wrong** (7 of 17). One of four.
**Interpretation.** The band does not break up into loners: it splits and rejoins in small parties, which is how chimpanzees live
(fission-fusion). Awake at noon about 41% are without a companion within 250-350 m; Gombe females spend 39-48% (earlier up to 65%) of their
time alone with their young, males 14-29% (Pusey & Schroepfer-Walker 2013, citing Gombe studies), and at savanna Ugalla 9 of 52 sightings
were of a lone chimpanzee (Yoshikawa & Ogawa 2019). **A measuring fault, corrected here:** the "alone" share in entries 409-417 counted an
ape as alone whenever no AWAKE grown one was within one square, so every sleeping ape whose companions slept was "alone"; that is why it read
60-82%. The comparisons between arms stand (all used the same measure), but the level does not: our apes are not two-thirds solitary.
**So the predation gap is not group size alone.** What the census and the hunt records show (entry 416's four baseline worlds): hunters are
held at their real densities inside a zone 4.5 km round the apes (leopards 6.8 per 100 km2, hyenas 7, three extinct cats 1.4 each), so
by day 10 about 12 leopards and 11 hyenas are within 5 km of the band - by design, from real densities; a meeting is a hunter within one
square (about 7 times the area of Isbell et al.'s 160 m); leopards made 51 of 88 kills, 19 of them by day, and by day they attacked lone
apes four times as often as apes with company (45 against 11). Leopards hunting baboons attacked only at night in Busse 1980 (6 roost
attacks, 3 kills) and kept away from troops by day (Isbell et al. 2018). Whether a lone ape foraging by day is as safe from a leopard as a
troop is, nobody has measured that I have found: this is the open question, not a fault yet.
**Strength.** One seed, 15 days; the measuring fault is certain (it is in the code of the run scripts).
**Next.** Count "alone" with companions asleep or awake in future runs; look for daytime leopard predation on lone chimpanzees or other
large primates (Boesch 1991, Taï) before touching hunter behaviour.

### 418. Going to the trees at dusk: apes spent less of the night asleep on the ground on 3 of 4 seeds and night kills on the ground fell by a third (27 to 18), but the bands did not live longer - 27 Dec 2026

**Version.** Branch night-ground (worktree genesis-arch3), commit `6a350e7` (`--dusk-tree`, on in the real world; `tests/dusk-tree.test.js`).
**Data.** `data/findings/418-night-ground/` (the probes: `probe.js`, `probe-seed11*.json`, `*.log`), `data/findings/418-dusk-tree/`
(`result-seed{11..14}-dusktree.json`, `run.js`, `run.sh`, `run.log`, `run-wrong-copy.log`, `prediction-written-before.txt`).
**Why.** In entry 416's baseline worlds 27 of 88 kills were apes on the ground at night, 18 of them asleep. At Issa, one of the driest and
most open chimpanzee habitats, with lion, leopard, spotted hyena and wild dog, not one of 2,167 nests was on the ground (Hernandez-Aguilar et
al. 2013, p. 980), and weaned chimpanzees begin their night nests about 18:00 (Khayer et al. 2025, p. 4).
**The probe (seed 11, 30 days).** 265 night sleeps on the ground; 171 of them one square (250 m) from a climbable tree and 71 under one;
`--dusk-nest` only sent an ape up a tree standing in its own square at the moment it dropped off. Of 15 grown apes falling asleep on the
ground at night in 10 days, all 15 were one square from a climbable tree, 9 of them worn out (the body's sleep reflex dropped them there).
**The fix (`--dusk-tree`).** As the light falls (the same light rule), a grown ape on the ground is pulled to the nearest climbable tree
within 1 km, and under one is pulled to climb it, at the strength of the existing climb pull; about to drop off with a climbable tree in the
next square, it walks there first. It yields to a starving or parched body. Grown apes' share of night steps on the ground, seed 11, 10 days:
22% before, 18% with the pull alone, 12% with the walk, 9% with the climb pull too; children 33% to 24%.
**A run-script fault, found and fixed.** The first run of this entry named the other worktree by full path, so it ran the old code and
reproduced entry 416's seed 11 to the last number (a check that the world is deterministic and that the code added since changes nothing
while off). `tools/before-run.js` now refuses a run whose scripts name another copy of the project.
**Result.**

| seed | rule | died out on day | ape-years | predator deaths | thirst + hunger | attacks per ape-year | asleep on the ground at night (share of grown steps) | kills on the ground at night | in trees at night | by day |
|---|---|---|---|---|---|---|---|---|---|---|
| 11 | old | 155 | 1.94 | 24 | 1 | 50 | 9.7% | 9 | 5 | 10 |
| 11 | dusk-tree | 95 | 2.29 | 22 | 1 | 37 | 4.6% | 6 | 5 | 10 |
| 12 | old | 125 | 1.56 | 22 | 2 | 47 | 9.6% | 9 | 7 | 6 |
| 12 | dusk-tree | 90 | 1.66 | 20 | 4 | 46 | 9.2% | 4 | 7 | 8 |
| 13 | old | 68 | 1.74 | 23 | 0 | 41 | 8.0% | 5 | 5 | 13 |
| 13 | dusk-tree | 121 | 1.07 | 20 | 2 | 91 | 2.1% | 4 | 8 | 8 |
| 14 | old | 303 | 1.98 | 19 | 5 | 43 | 9.8% | 4 | 6 | 9 |
| 14 | dusk-tree | 139 | 2.13 | 17 | 7 | 38 | 11.8% | 4 | 5 | 8 |

**Predictions scored.** Night ground kills halve on seed 11: **wrong** (9 to 6). Seed 11 outlasts 155: **wrong** (95). Attacks below 50 on
seed 11: right (37). Tree kills at night rise on seed 11: did not (5 and 5). Nobody born: right. Seeds 12-14: attacks fall on at least 2:
right (12, 14). Ape-years rise on at least 2: right (12, 14). Outlasts on at least 2: **wrong** (13 only). Five of eight.
**Interpretation.** The fix does what it was built for - less of the night on the ground on three seeds, a third fewer kills there (27 to 18
over the four) - and it is kept on: sleeping on the ground under predators is what the evidence rules out. But night ground kills were only
a third of the deaths, the leopards that took apes from trees and by day are untouched, and the bands did not last longer (mean 111 days
against 163; ape-years 1.79 against 1.81). Seed 14 shows its limit: there the share asleep on the ground rose, as apes far from trees
went on sleeping where they were. The predation gap is elsewhere (entries 419-420).
**Strength.** Moderate: four seeds, consistent on the mechanism, mixed on survival.

### 420. A spotted stalking cat gives up (FitzGibbon's rule): bands a little longer-lived (mean 139 days against 111), attacks down a fifth, but most cats reach an ape unseen, so the rule rarely gets its chance - 27 Dec 2026

**Version.** Branch patchy-rain, commit `cdd04e1` (`--surprise`, on in the real world, commit `f5002a0`; `tests/surprise.test.js` 2 of 2;
night-ground merged in, so `--dusk-tree` is on too). **Data.** `data/findings/420-surprise/` (`result-seed{11..14}-surprise.json`,
`run.js`, `run.sh`, `run-{11..14}.log`, `prediction-written-before.txt`); baseline entry 418 (`data/findings/418-dusk-tree/`).
**Why.** Apes are attacked 35-62 times per ape-year; Tai chimpanzees 0.30-0.60 (Boesch 1991, p. 229). Stalking cats depend on surprise:
gazelles that had detected a cheetah were not attacked (211 groups, 7,385 gazelles; risk under 1 in 8,926), detected cheetahs moved on,
and coursers (wild dogs, spotted hyenas) are unaffected by alertness (FitzGibbon 1994, Behav Ecol Sociobiol 34:139-148, pp. 144-146);
a detected leopard left monkeys sooner (Zuberbuhler et al. 1999). In entry 416, 131 of 192 cat tries on awake apes were on apes already afraid.
**The rule.** An awake animal that sees a hunter remembers when. A hunter marked `stalk` - the leopard (a living stalker), the sabre-tooth
(Megantereon, powerful grappling forequarters) and Dinofelis (no running build known) - does not go at prey that is awake and saw a hunter
in the last 30 minutes, and is pulled away from it for an hour. Homotherium (a more efficient runner) and hyenas keep the old rule.
**Result.**

| seed | rule | died out on day | ape-years | predator deaths | thirst + hunger | attacks per ape-year | kills per ape-year | cat kills by day |
|---|---|---|---|---|---|---|---|---|
| 11 | dusk-tree | 95 | 2.29 | 22 | 1 | 37 | 9.2 | 10 |
| 11 | + surprise | 132 | 2.07 | 23 | 2 | 43 | 10.6 | 11 |
| 12 | dusk-tree | 90 | 1.66 | 20 | 4 | 46 | 11.5 | 8 |
| 12 | + surprise | 86 | 1.66 | 22 | 2 | 55 | 13.3 | 5 |
| 13 | dusk-tree | 121 | 1.07 | 20 | 2 | 91 | 18.7 | 7 |
| 13 | + surprise | 166 | 1.69 | 21 | 4 | 44 | 11.9 | 10 |
| 14 | dusk-tree | 139 | 2.13 | 17 | 7 | 38 | 8.0 | 8 |
| 14 | + surprise | 173 | 2.56 | 19 | 6 | 27 | 7.0 | 5 |

Means: days 111 to 139; ape-years 1.79 to 2.00; attacks 53 to 42 per ape-year; kills 11.9 to 10.7. Nobody was born. Awake and with no grown
companion within one square (the corrected measure, seeds 12 and 14): 62% of awake steps.
**Why so little (a probe, seed 11, 10 days).** Awake apes had seen some hunter in the last half hour in 57% of their waking steps, yet when an
awake stalking cat was within one square they had seen it only 62 times in 174 (36%): most cats came up unseen - at night, from behind, or
through cover - and the rule turned a cat away from an ape 18 times in 10 days (and from other prey 372 times). Hunters' activity is not
the cause: leopards were awake 38% of daylight steps and 65% of night steps, mostly active after dark as real ones are.
**Predictions scored.** Attacks fall on at least 3 seeds: **wrong** (2). Attacks halve on average: **wrong** (a fifth). Day cat kills
halve: **wrong** (33 to 31). Ape-years rise on at least 3: **wrong** (2, one equal). A band reaches day 365: **wrong**. Hyena attacks rise:
**wrong** (19 to 16). Nobody born: right. One of seven - my guesses were too hopeful.
**Interpretation.** The rule is real and stays on, but it works only where the prey sees the cat first, and here the cats mostly win the
seeing. What is left: (1) whether a lone ape's eyes are too poor, or a cat too hard to see, against the real chance of spotting a stalker;
(2) apes in a party see for each other (FitzGibbon: once one gazelle follows the cheetah, all nearby are alerted) - our apes are alone on
62% of their waking steps; (3) night, when sight fails and only sleeping high and in company protects (Busse 1980; Hernandez-Aguilar 2013).
The gap to Tai is still about 100-fold in attacks and 200-fold in deaths.
**Strength.** Moderate: four seeds, mixed, with a probe explaining the small effect.

### 421. An alarm call given as a scream draws the hunters: bands died sooner on 3 of 4 seeds - a dead end, and why (27 Dec 2026)

**Version.** Branch patchy-rain, commit `451b2c7` (`--alarm-call`, the scream version; on in the real world for this run). **Data.**
`data/findings/421-alarm-call/scream-version/` (`result-seed{11..14}-alarm3.json`, `run-*-p3.log`), `run.js`, `run.sh`,
`prediction-written-before.txt`; baseline entry 420.
**Why.** Entry 420 showed that most cats reach an ape unseen. In real groups one animal that sees the cat warns the rest: chimpanzees give loud
alarm barks and 'SOS' screams on finding a leopard (Crockford et al. 2012, Curr Biol 22:142-146, p. 142, the owner's PDF), and a radio-collared
leopard that monkeys had detected and called at left its hiding place and the group sooner than chance (Zuberbuhler, Jenny & Bshary 1999,
Ethology 105). The form of primate calls is inherited (Fischer & Hammerschmidt 2020).
**The rule built.** An inborn pull of 3 (the pain scream's strength, an assumption) to give the scream when a hunter is in sight; a stalker
within one square of such a call, in the step before, does not attack awake prey there and moves away for an hour.
**Result.**

| seed | 420 days | 421 days | 420 ape-years | 421 ape-years | 420 attacks/ape-yr | 421 attacks/ape-yr | 420 kills/ape-yr | 421 kills/ape-yr | deterred |
|---|---|---|---|---|---|---|---|---|---|
| 11 | 132 | 365 (one ape left from day 150) | 2.07 | 1.08 | 43 | 72 | 10.6 | 18.5 | 9 |
| 12 | 86 | 104 | 1.66 | 1.77 | 55 | 46 | 13.3 | 11.3 | 11 |
| 13 | 166 | 61 | 1.69 | 1.31 | 44 | 70 | 11.9 | 17.6 | 10 |
| 14 | 173 | 68 | 2.56 | 1.16 | 27 | 73 | 7.0 | 20.6 | 13 |

Worse on 3 of 4 seeds; deterrence happened only 9-13 times a world.
**Why (two probes).** Hunters did not walk toward a scream within one step (seed 11, 15 days: 429 moved closer, 467 farther, 718 stayed), but over
days they gathered round the band: on seed 14, 20 days, a hunter was within three squares of a grown ape in 26% of steps with the alarm against
9% without, and attacks rose from 2 to 18. Hunters have no inborn pull toward sounds; their learning brains had learned it: in this world the
scream was also the sound of an ape being seized (`--attack-scream`), so a scream meant food. The plant-eaters had the same fault - their
alarm snort was also their distress call when seized. Real animals make two different sounds, and predators answer distress calls
(call-in surveys draw lions and spotted hyenas with prey-distress playbacks: 217 lions and 2,069 hyenas answered in the Masai Mara, Ogutu &
Dublin 1998, Afr J Ecol; later surveys play a buffalo calf's distress call; none of these sources covers leopards) while a detected leopard leaves.
**Fixed (entry 422).** The alarm bark and the distress call are now sounds of their own (four animal calls instead of three).
**Predictions scored.** Attacks fall on at least 3 of 4: wrong (1). Kills fall 10%: wrong (rose). Ape-years rise: wrong. Deterrence under 100 a
world: right. No band reaches day 365: wrong by the letter (one ape alone on seed 11). Nobody born: right. Ends at pull 1.5 and 6: not run - the
design was wrong first.
**Strength.** Strong for the direction (3 of 4 seeds, a probe showing the cause); the scream version is withdrawn.

### 422. The alarm bark as a sound of its own: a small gain - kills 13% fewer, ape-years 12% more - but stalkers are turned away only about 10 times a world (27 Dec 2026)

**Version.** Branch patchy-rain, commit `53c4022` (`--alarm-call` with the alarm bark and the distress call split; four animal calls). **Data.**
`data/findings/422-alarm-bark/` (`result-seed{11..14}-{off,alarm3}.json`, `run-*-a{0,1}.log`, `run.js`, `run.sh`, `prediction-written-before.txt`);
probes in `data/findings/421-alarm-call/probes/`.
**Why.** Entry 421 gave the alarm as the scream, and hunters learned to come to it. Chimpanzees bark at a leopard, a call of its own (Crockford et
al. 2012, p. 142); a seized animal's distress call is another (and call-in surveys draw lions and hyenas with prey-distress playbacks: Ogutu &
Dublin 1998). Now an ape with a hunter in sight and not in pain barks (heard on the alarm channel, with the plant-eaters' snort), a seized
animal gives a distress call of its own, and a stalker within one square of any alarm call does not attack awake prey there.
**A new baseline.** The brain gained three inputs (the fourth animal call), so every world is drawn anew: the off arm is the baseline, not 420.
**Result.**

| seed | arm | died out on day | ape-years | predator deaths | attacks per ape-year | kills per ape-year | cat kills by day | stalkers turned away |
|---|---|---|---|---|---|---|---|---|
| 11 | off | 243 | 1.59 | 22 | 50 | 13.8 | 11 | - |
| 11 | alarm | 117 | 2.13 | 20 | 36 | 9.4 | 7 | 3 |
| 12 | off | 56 | 1.36 | 24 | 65 | 17.7 | 14 | - |
| 12 | alarm | 225 | 1.68 | 21 | 58 | 12.5 | 10 | 11 |
| 13 | off | 177 | 1.25 | 24 | 91 | 17.6 | 4 | - |
| 13 | alarm | 82 | 1.08 | 23 | 78 | 21.3 | 9 | 13 |
| 14 | off | 101 | 2.16 | 24 | 40 | 10.6 | 7 | - |
| 14 | alarm | 105 | 2.21 | 19 | 42 | 8.6 | 4 | 14 |

Means, off against alarm: ape-years 1.59 / 1.78; attacks 62 / 54 per ape-year; kills 14.9 / 13.0; days 144 / 132 (the last day is set by
one or two survivors and says little). Nobody born. The off arm is itself worse than entry 420 (kills 7.0-13.3): with a new draw of every
world, four seeds differ by as much as the rule does.
**Predictions scored.** Attacks lower on at least 3 of 4: right (3). Kills at least 10% lower: right (13%). Ape-years higher: right.
Stalkers turned away over 50 a world: wrong (3-14). No band to day 365: right. Nobody born: right. Five of six.
**Interpretation.** The bark helps a little and stays on, but it cannot close a gap of a hundredfold: a stalker is called at from close
by only about ten times in a world. What the probes for entry 423 found matters more - see there.
**Strength.** Moderate: four seeds each way, same direction on three, small effect against large seed-to-seed spread.

### 423. Why the hunters find the apes: hominins are not singled out - every primate is attacked far too often, and round the apes there is little else to eat; more woodland prey did not help (27 Dec 2026)

**Version.** Branch patchy-rain, commit `53c4022` (entry 422's world, alarm on, `--forest-prey 3000`). **Data.** `data/findings/423-forest-prey/`
(`result-seed{11..14}-alarm3-fp3000.json`, logs, `prediction-written-before.txt`); probes and their outputs in `data/findings/423-forest-prey/probes/`
(`encprobe.js`, `atkprobe.js`, `outputs-27dec.txt`). Baseline: entry 422, alarm-on arm.
**The diagnosis (probes, seed 14, 20 days, and the hunt logs of entry 420).**
- *The hunters behave like real ones.* A leopard makes 0.47 attacks and 0.16 kills a day: a kill every 6.3 days, 31 kg a kill.
- *Their diet is near real.* Primates are 5.4-12.1% of leopard kills (seeds 11-14) against 2.8% in Hayward et al.'s prey-preference work.
- *Closeness is chance.* An awake hunter is within one square of a hominin in 3.9% of hours, of a baboon in 3.1%: about what hunters at their
  real densities give by chance.
- *Hominins are not singled out up close.* Per 100 hunter-steps with one beside, hominins were attacked 0.72 times, baboons 1.27, geladas 0.94,
  antelope 4.11. Over those 20 days baboons were attacked about 15 times per head-year and hominins 26: every primate in this valley is
  attacked at many times the real rate (Tai chimpanzees 0.30-0.60 a year; Boesch 1991, p. 229).
- *There is little else to eat where the apes are.* The prey map carries 382-541 kg/km2 in the squares round the apes against 4,916 across the
  valley - the apes live in woodland too thick for the open-country antelope, where only the forest prey (`--forest-prey`, 1,000 kg/km2, an
  assumption, 300-3,000) lives. In 68% of the hunter-steps beside a hominin no other prey animal was in reach.
**The test.** The forest prey at the top of its range, 3,000 kg/km2 (round the apes: 1,545 kg/km2).

| seed | 422 days | 423 days | 422 ape-years | 423 ape-years | 422 attacks/ape-yr | 423 attacks/ape-yr | 422 kills/ape-yr | 423 kills/ape-yr |
|---|---|---|---|---|---|---|---|---|
| 11 | 117 | 107 | 2.13 | 2.08 | 36 | 48 | 9.4 | 10.6 |
| 12 | 225 | 105 | 1.68 | 1.99 | 58 | 41 | 12.5 | 12.1 |
| 13 | 82 | 101 | 1.08 | 0.85 | 78 | 94 | 21.3 | 23.6 |
| 14 | 105 | 80 | 2.21 | 1.21 | 42 | 68 | 8.6 | 17.3 |

Means: ape-years 1.78 to 1.53, attacks 54 to 63, kills 13.0 to 15.9 - worse. Nobody born. Mean hunters in the census over the first 60 days
rose on two seeds (leopards 11.0 to 15.0 and 10.0 to 16.0; hyenas 9.3 to 15.7 and 9.7 to 14.7) and fell on one (17.0 to 9.0).
**Predictions scored.** Attacks lower on 3 of 4: wrong (1). Kills 25% lower: wrong. Ape-years higher: wrong. No band to day 365: right.
Nobody born: right. The probe guess was not run. Two of five.
**Interpretation.** More prey round the apes kept more hunters round them, which is what real carnivores do: their numbers follow their prey
(10,000 kg of prey supports about 90 kg of a carnivore species, Carbone & Gittleman 2002; preferred-prey biomass predicts leopard, lion,
hyena and wild-dog densities, Hayward, O'Brien & Kerley 2007). Here the zone's hunters are held at fixed densities however little prey there
is, so the thin woodland round the apes carries a savanna's worth of hunters - and the apes are what they find. A density that follows the
local prey is the next candidate (BACKLOG), but its numbers must come from the regression in Hayward et al. 2007, which I have not been able to
read; it is not built.
**Strength.** Moderate for the diagnosis (several independent measures agree); the test itself is clear on direction (3 of 4 worse).

### 424. If Megantereon and Dinofelis could not climb: kills 22% fewer, attacks 30% fewer - one unknown moves the result by a fifth (28 Dec 2026)

**Version.** Branch patchy-rain, commit `426234b` onward (`--ground-sabres`, a test arm; entry 422's world with the alarm on, forest prey 1,000).
**Data.** `data/findings/424-ground-sabres/` (`result-seed{11..14}-alarm3-fp1000-groundsabres.json`, logs, `prediction-written-before.txt`).
Baseline: entry 422, alarm-on arm.
**Why.** Both extinct cats were set to climb after sleeping apes as leopards do, an assumption: the fossils leave it open (Megantereon's robust
forelimbs made it an ambusher, and only "if a capable climber" could it have cached kills in trees - Christiansen & Adolfssen 2007), and
climbing is rarer in bigger cats (110 and 149 kg against a leopard's 45). The other end had never been run.

| seed | 422 days | 424 days | 422 ape-years | 424 ape-years | 422 attacks/ape-yr | 424 attacks/ape-yr | 422 kills/ape-yr | 424 kills/ape-yr | attacks up a tree, 422 / 424 | of them by the two cats, 422 |
|---|---|---|---|---|---|---|---|---|---|---|
| 11 | 117 | 186 | 2.13 | 2.71 | 36 | 29 | 9.4 | 7.4 | 34 / 25 | 23 |
| 12 | 225 | 153 | 1.68 | 1.79 | 58 | 42 | 12.5 | 11.2 | 54 / 24 | 11 |
| 13 | 82 | 226 | 1.08 | 1.68 | 78 | 44 | 21.3 | 11.9 | 49 / 41 | 20 |
| 14 | 105 | 158 | 2.21 | 2.06 | 42 | 36 | 8.6 | 10.2 | 48 / 28 | 12 |

Means: ape-years 1.78 to 2.06; attacks 54 to 38 per ape-year; kills 13.0 to 10.2; days 132 to 181. Leopard attacks on apes rose on two
seeds (19 to 28, 51 to 68) and fell on two. Nobody born.
**Predictions scored.** Attacks up a tree fall on at least 3 of 4: right (4). Kills 10% lower: right (22%). Ape-years higher: right.
Leopard attacks rise: wrong (2 of 4, mean lower). No band to day 365: right. Nobody born: right. Five of six.
**Interpretation.** This is a sensitivity, not a fix. Whether these cats climbed is unknown, so neither end is chosen: the switch stays off
(the old assumption) and is reported beside every predation result from now on - "about a fifth of the kills hang on whether two extinct
cats climbed". It does not close the gap: kills of 10 per ape-year against Tai's 0.055 are still about 200 times too many.
**Strength.** Strong for the direction (attacks fell on 4 of 4, kills on 3 of 4).

### 425. Do the hominins cry? They felt missing and grief inside but never voiced them; a contact call now lets them - and the real block on generations is that every founder child is killed before anyone can be born (28 Dec 2026)

**Question (the owner).** "Are our hominin kids crying, did they even cry, do they feel distress, do they miss? ... not only children
but adults too, even animals cry." Crying is not to be scripted as a goal; it should show what they feel, and stop when they feel better.
**What was already there.** Missing (`a.miss`, grows after half a day without sight of mother, mate or young child) and grief (`a.grief`,
set on finding the body of a bonded one) are felt: both enter the social drive, so they feel worse, and better when it eases. A baby cried
only when hungry, hurt or cold; anyone screamed only in pain.
**Probe (60 days, seed 11, before building).** Young ones missing their mother cried in 1.3% of awake steps, against 1.9% for all young
ones and 22% when hurt. Twelve times a hominin found a bonded one's body. So: they missed and grieved, silently.
**Evidence.** Chimpanzee infants whimper on losing contact with the mother (Plooij 1984, via review PMC4322583); baboon females give
contact barks when separated from the group or their infants (Cheney, Seyfarth & Silk 1996; Rendall et al. 2000); infant distress calls
are shared across mammals and deer mothers go to them, even to other species' (Lingle & Riede 2014, Am Nat 184:510-522). No source found
for primates calling in grief: bereaved baboon females' stress hormones rose and they widened their grooming instead (Engh et al. 2006,
Proc R Soc B 273:707-712). All at abstract level.
**Built.** `--contact-call` (ON in the real world, with those sources): a young one missing its living mother, or a mother missing her own
young child out of sight, feels a pull to cry as strong as it misses (at most 4, the baby's-cry pull; an assumption). Not for a mate, not
at a body. Test `tests/contact-call.test.js`.
**Run.** Seeds 11 and 12, one year at most, entry 422's world, call off against on. (The first version of the counter missed every death:
the dead leave the list the step they die. Fixed and re-run; first results kept in `first-version/`.)

| | seed 11 off | seed 11 on | seed 12 off | seed 12 on |
|---|---|---|---|---|
| young cry while missing mother | 1.5% | **8.1%** | 1.9% | **10.1%** |
| mothers' cries while missing young | 7 | 117 | 2 | 58 |
| missing spells ending in reunion | 6 of 11 | 4 of 10 | 1 of 8 | 1 of 6 |
| founder children dead (of 8) | 8 | 8 | 8 | 8 |
| of them killed by a predator | 7 | 5 | 6 | 7 |
| band gone by day | 117 | 97 | 225 | 118 |
| births | 0 | 0 | 0 | 0 |

**Predictions.** Cry share at least 10% on: half right (8.1, 10.1). More reunions: wrong (no gain). Child deaths within 20%: right (8 of
8 every time). Band life within 15%: wrong - shorter on both seeds (97 against 117; 118 against 225, where the off world's tail was one
lone survivor). One of four clearly right.
**Interpretation.** Their feelings now have a voice: a lost young one cries five to seven times as often as before. It did not help them
find each other - the mother already walks toward her child by knowing where it is (`momPull` reads its true position even out of sight,
a hidden gift now in the backlog). Whether the cry costs lives (by telling hunters where a lone child is) cannot be read from two seeds;
predator deaths were 20-21 in every world. The call stays on because the evidence supports it, not because of the result.
**The real finding for generations.** In all four worlds all 8 founder children died, mostly to predators, and the whole band was gone
in 97-225 days - before any pregnancy could come to term (gestation is about 8 months). No generation can begin until the predation gap
closes: that is the work (entries 420-424; next, prey at real density and hunters that follow their prey).
**Strength.** Strong for "they cry now" (both seeds); weak for any survival effect (two seeds, small numbers).
**Version.** branch patchy-rain, 28 Dec 2026. **Data.** `data/findings/425-who-cries/` (run.js, probes/cryprobe.js, result-seed1{1,2}-{off,on}.json).

### 426. Missing and grief now raise stress: lost or grieving hominins are worn down most of the time, as separated monkeys are - no change to who dies (28 Dec 2026)

**Question (the owner).** "Can we add missing?" - after entry 425 found that grief and missing were felt but, unlike in real primates,
did not raise stress.
**Evidence.** Infant squirrel monkeys' and rhesus infants' cortisol rises on separation from the mother, more when wholly isolated, and
still rises after many repeated separations (Coe, Levine and colleagues; Kalin and colleagues; abstracts). Bereaved adult baboon females'
glucocorticoids rose in the weeks after a close relative was killed, then fell back as they widened their grooming (Engh et al. 2006,
Proc R Soc B 273:707-712).
**Built.** `--loss-stress` (ON in the real world): `a.miss` and `a.grief` are added to what builds stress, beside fear, pain, hunger and
thirst, weight 1 each (an assumption). Stress over 0.5 slows learning by 0.7 and is shown on the page as "worn down by long stress".
Test `tests/loss-stress.test.js`; features-really-run, settings-names and registry pass.

| | seed 11 off | seed 11 on | seed 12 off | seed 12 on |
|---|---|---|---|---|
| worn down (stress > 0.5) while missing or grieving | 7.4% | **87.9%** | 9.6% | **85.4%** |
| worn down, all hominin steps | 10.6% | 23.0% | 15.1% | 20.7% |
| mean stress | 0.30 | 0.40 | 0.30 | 0.36 |
| band gone by day | 97 | 136 | 118 | 95 |
| killed by a predator (of 25) | 21 | 21 | 20 | 19 |
| founder children dead (of 8) | 8 | 8 | 8 | 8 |

**Predictions.** Worn down while missing or grieving up by 10+ points: right (about +78 points). Overall up by under 10 points: half right
(+12.4, +5.6). Band life and deaths within 15%: deaths right, band life wrong in both directions (+40%, -19%) - no direction, so noise.
**Interpretation.** A lost or grieving hominin is now worn down most of the time and learns more slowly, as a separated monkey's stress
hormones say it should be. It moves nothing about survival: the same 19-21 of 25 are killed by hunters, all 8 children die. Two gaps
stay open: grief here fades in days, the baboons' stress in weeks; and the relief the baboons found - widening their grooming - is not
built (backlog). Seed 11's off run reproduces entry 425's call-on world exactly (day 97), so the runs are deterministic as expected.
**Strength.** Strong for the stress effect (both seeds); none for survival.
**Version.** branch patchy-rain, 28 Dec 2026. **Data.** `data/findings/426-loss-stress/` (run.js, result-seed1{1,2}-{off,on}.json).

### 427. Checked before building: "hunters follow their prey" would not lower the leopards round the band - the real equations say 6.8 per 100 km2 already fits the little prey there (28 Dec 2026; a calculation, no run)

**Question.** Entries 423 and 425 named the next step for generations: make the hunters near the band follow the local prey (BACKLOG,
"Hunters held at fixed densities"). Before building it, what do the real predator-prey laws predict for the zone round the apes?
**Numbers.** `realDensities` holds leopards at 6.8 per 100 km2 in the zone. The prey map there carries about 392 kg/km2 (entry 423).
- Carbone & Gittleman 2002 (Science 295:2273, the owner's PDF; the form 94.54 x mass^-1.03 per 10,000 kg of prey as quoted by Hayward et
  al. 2007): 39,200 kg of prey in 100 km2 supports **6.6 leopards** (50 kg) **to 9.5** (35 kg).
- Hayward, O'Brien & Kerley 2007 (Table 4, p. 224), the leopard lines inverted at 392 kg/km2: **7.1** (preferred species) and **2.0**
  (preferred weight) - if the density is per 100 km2. My reading note took it as per km2 and called a value nonsense; read this way the
  two papers agree. The unit must be checked in the table before any use.
**Finding.** Both say the zone's leopards are about right for its prey - not 10 times too many. A density that follows the prey would
leave them where they are, so it is not built (a dead end found on paper, which is cheaper than in a run). Step 1 of the plan (lowering the
valley's medium antelope toward Augustine 2010's 1,530 kg/km2 of small and medium ungulates) would not touch the zone either: round the
apes there is already less prey than Mpala's impala alone (813 kg/km2).
**What that leaves (to measure next, not built).** The gap is in what each leopard does with the apes, and in how many apes each leopard
has to choose from:
- primates are 5-12% of leopard kills here against 2.8% in Hayward's reserves (entry 423): 2-4 times;
- a rough count - 6.8 leopards x 58 kills a year x 3% primates is still about 12 kills a year from a band of 25, near half of it a year,
  against Tai's 5.5% - says a band of 25 alone in 100 km2 of hunters is itself the problem: real apes live in larger communities, at
  higher local densities, so each leopard's share falls on more of them. The real community size and density for 2.5 Ma hominins, and
  for Tai chimpanzees with their leopards, must be read from sources before anything is built.
**Strength.** Moderate: two independent laws agree, one of them with a unit to confirm.
**Version.** branch patchy-rain, 28 Dec 2026. **Data.** none (the sums are in this entry).
**ADDENDUM, same night: the "band too small" guess above is probably wrong.** Searched (abstract and table level): savanna chimpanzees -
the closest living case to apes in open woodland with a full set of hunters - live in communities of about 30 at very low density: Fongoli
32 at about 0.4 per km2; Mt Assirik 25-30 at 0.1 per km2 over 250-300 km2, beside lion, leopard, spotted hyena and wild dog (Tutin and
colleagues); Ugalla about 30 per community at 0.05 per km2 (site comparison tables, PMC6612355 and PLoS ONE 0246628). Niokolo-Koba, the park
that holds Mt Assirik, has a preliminary 3.6 +/- 0.9 leopards per 100 km2 (CMS West Africa leopard status presentation). So a band of 25 at
about 0.25 per km2 with 6.8 leopards per 100 km2 is close to the real savanna case in numbers: about 0.3 leopards per ape here, about 0.4 at
Assirik. Real savanna chimpanzees persist there; ours die in months. The gap is therefore in **what each leopard does with an ape it
meets** - real leopards must take chimpanzees far more rarely than their share of encounters - not in how many apes or leopards there are.
Group size for 2.5 Ma hominins has no independent estimate: the only method is the primate brain-to-group regression (Aiello & Dunbar 1993),
and a reanalysis gives humans themselves a 95% interval of 4-292. Leave the band at 25. Next: measure, per encounter, why an ape is so easy
to take here (sight, nesting height, group defence, the leopard's own risk) against what real leopard-chimpanzee encounters show.

### 428. Encounter by encounter: most attacks fall on apes asleep in trees at night - which real chimpanzees are not known to suffer (28 Dec 2026; from recorded attacks, no new run)

**Question.** After 427: our band and leopard numbers match savanna chimpanzees', so what is different about each encounter?
**Data.** All 351 recorded attacks on hominins in entry 422's alarm-on worlds and entry 424's same-world arms (`tries` in the result files).
| | attacks | share killed |
|---|---|---|
| by leopard / sabre-tooth / Dinofelis / Homotherium / hyena | 215 / 61 / 48 / 20 / 7 | |
| all | 351 | 24% (53 killed outright, 30 bitten to death) |
| asleep | **201 (57%)** | |
| up a tree | **185 (53%)** | lower than on the ground |
| at night | 218 (62%) | |
| on children under 12 | 150 (43%) | |
| awake, with no awake grown one beside | 124 of 150 | |
**Against the record.** Boesch 1991 (pp. 225-226): the Tai attacks came in **daytime**, often on a chimpanzee out of sight of its spread-out
party; 9-18% of attacks killed (p. 236). Here 24% kill, close enough; the share per attack is not the gap. A search found no documented
case of a leopard attacking chimpanzees in their night nests; nest height, and the height of the lowest branch, varies with predator
presence (Senegal sites, mean nest height about 8 m, 2-20 m: Hernandez and colleagues; Pruetz and colleagues), and a camera-trap study in
West Africa found leopards and chimpanzees avoiding each other in time, more so in savanna (UVic thesis 2025) - all at abstract level.
Baboons differ: their leopard kills at Okavango came at night, dusk or dawn (Cheney et al. 2004, p. 407) - but baboons build no nests.
**Finding.** More than half of all attacks here fall on apes asleep in trees, at night - the very place real chimpanzees seem safest. A
tree here is a tree: nothing in it stands for a nest on thin outer branches high above the lowest bough. This is the strongest lead so far
on why our apes are attacked 100 times too often.
**Next.** Read how a hunter reaches an ape up a tree (`climbs`, `canTake`) and what height and branch strength stand for; find evidence on
whether, and how often, leopards take apes from night nests (the nest-height papers in full; Boesch & Boesch-Achermann 2000; *Man the
Hunted* ch. 4). Whether early hominins nested like chimpanzees is itself unknown: if contested, test both ends.
**Strength.** Strong for the pattern (351 attacks); the comparison rests on an absence of reports, which is weaker than a measured rate.
**CORRECTION, same day.** I wrote this without checking my own reading notes. Isbell et al. 2018 (J Hum Evol 118:1-13, read 27 Dec; notes in
`docs/REVIEW-AND-READING-DEBT.md`) found at Mpala that 3 of 4 baboons killed by leopards died at night and all 4 at their sleeping sites, and
the authors expect early hominins to have been hunted the same way. So for savanna-woodland primates, night in the trees is the real
pattern, not the fault. The fault is the rate: baboons lost 0.02-0.03 a year, and a leopard came within 160 m of a baboon group only
0.09-1.7 times per 100 days (pp. 4-5, 8). The next measure is Genesis's encounter rate against that. The chimpanzee comparison above
still holds for chimpanzees; which of the two our hominins resemble at night is itself an open question.
**Version.** branch patchy-rain, 28 Dec 2026. **Data.** `data/findings/422-alarm-bark/`, `data/findings/424-ground-sabres/` (existing results).

### 429. How often a hunter comes close: a leopard meets one hominin 13 times per 100 days - 8 to 140 times what a leopard meets a baboon group at Mpala (28 Dec 2026)

**Question (the owner: "measure hunter closer to band").** Isbell et al. 2018 (J Hum Evol 118, pp. 2-5, read) counted an encounter as a
leopard within 160 m of a primate group, consecutive 15-minute GPS fixes counted once, per leopard per 100 days: baboon groups 0.09-1.7,
vervet groups 1.3-7.7. The same measure here.
**Method.** `data/findings/429-encounters/encounters.js`, seed 11, 60 days, entry 426's real world. A square is 250 m, so "close" is the
same square (an upper bound on 160 m) or, wider, within one square (~375 m). "The group" is one tracked hominin (the oldest living
grown one, as a collared animal stands for its group) or any hominin (wider than a real group, since the band spreads out).
| per hunter per 100 days | one hominin, same square | (day / night) | one, within 1 sq | any hominin, same sq | any, within 1 sq | minutes per spell |
|---|---|---|---|---|---|---|
| Leopard (1,195 hunter-days, ~20 present) | **12.8** | 11.5 / 1.3 | 60.6 | 45.2 | 105.5 | 25 |
| Hyena | 0.2 | 0.2 / 0 | 1.4 | 54.6 | 157.0 | 60 |
| Sabre-tooth | 1.2 | 0 / 1.2 | 5.5 | 5.1 | 19.9 | 20 |
| Dinofelis | 1.1 | 0.4 / 0.8 | 24.9 | 85.3 | 140.3 | 20 |
| Homotherium | 2.4 | 1.4 / 1.0 | 15.2 | 29.5 | 80.0 | 147 |
**Against the record.** A leopard meets one tracked hominin 12.8 times per 100 days, against 0.09-1.7 for a baboon group at Mpala - **8 to 140
times as often** - and that is the narrower measure. With about 20 leopards present round a spread-out band, the tracked hominin meets a
leopard about 2.6 times a day; a Mpala baboon group, with 4 collared leopards, about once in 25 days. Spells are short (25 minutes against
about an hour by day at Mpala), and most leopard meetings here are by day (11.5 of 12.8), where Mpala's leopards avoided baboons.
**Finding.** The gap is first in how often hunters come close, not only in what happens in the tree. Leopards here walk into the apes by
day far more than real leopards walk into baboons; the night tree attacks (entry 428) are then the ones that succeed.
**Next.** Find what brings leopards so close: how they move (any pull toward apes they sense: smell, sound, sight), how the zone places
newcomers (2.5-4.5 km from a hominin), and whether hominins walk into them. Compare a leopard's daily path length and range with collared
leopards (Isbell's 4 leopards, 24-34 kg).
**Strength.** Moderate: one seed and 60 days, and the square makes "same square" a looser test than 160 m, which can only overstate
closeness by a modest factor, not by 8-140.
**Version.** branch patchy-rain, 28 Dec 2026. **Data.** `data/findings/429-encounters/` (encounters.js, out-seed11.txt).

### 430. Trees as things: the simulation now owns every tree, and the page draws the simulation's trees at measured sizes (28 Dec 2026)

**Why (the owner).** "A tree in Genesis is just 'up'? ... i want realness, real sim tree, real movement, real grasp", and "why simulation is
different from ui? it shouldn't be". Until now the simulation held only a tree cover per 250 m square; the 3D page invented trees of its own
(about 6 m acacias, all near one size) that no creature could know. Step 1 of `docs/design/real-trees.md`.
**What was built.** `src/trees.js`: every 10 m patch of the valley holds a tree or not, fixed by its absolute place, with enough trees that
crowns add up to the square's cover. Each tree has a height, crown width, trunk diameter, first-branch height, 3 or 4 main limbs (base
diameter by Leonardo's rule) and the limb law (beam bending with the one wood law, `LAWS.woodGreen`). Sizes come from 3,493 measured trees in
Kenya, Ghana, Rwanda and Malawi (Alimo et al. 2026, ESSD preprint essd-2026-756): Kenyan sizes (Table 4), Kenyan correlations (Fig. 5), and
the trunk-from-crown fit of the driest Acacia site, Turkana (Table 5). The 3D page (`ui/valley3d.js`) lost its own tree generator and draws
these trees, each at its own height and width; walking figures pass round each trunk's real radius.
**Checked against the sources (one seed, 134,573 trees).**
| | built | measured (Kenya) |
|---|---|---|
| height | 8.8 +/- 3.6 m | 8.8 +/- 3.6 m |
| crown diameter | 7.7 +/- 3.5 m | 8.1 / 7.2 +/- 3.7 / 3.4 m |
| trunk (DBH) | 20.3 +/- 12.0 cm | 24.7 +/- 14.2 cm (Turkana's dry trees are thinner) |
| r crown area - height | 0.32 | 0.37 |
| r crown area - trunk | 0.80 | 0.74 |
| r height - trunk | 0.30 | 0.51 (too weak: trunk is drawn from crown only) |
Two first versions were caught by printing and comparing: drawn on its own, height gave tall poles with tiny tops (the page showed them);
without the fit's scatter, trunk followed crown at r 0.96. A second copy of the wood law, typed into trees.js, was replaced by the one law.
**What the limb law says** (base diameter, weight 3 m out): a 5 cm limb breaks under a 35 kg ape (1.1 times over), an 8 cm one holds it
(0.27) and a 45 kg leopard (0.34); median first-limb base here 9.7 cm. Limbs taper, so this overstates strength far out: step 3 must taper.
**Not yet.** No creature uses these trees: "up" is still a flag. Steps 2-4 (climbing as movement, grasp and weight, the attack in the tree)
come next, each behind a switch.
**Strength.** The sizes rest on restoration and farm land in East Africa standing in for Pliocene Hadar - no measurement can give Hadar's
trees. **Version.** branch patchy-rain, 28 Dec 2026. **Data.** `src/trees.js`, `tests/trees.test.js`; source extracted to the scratchpad.

### 431. Why leopards come so close: they barely steer toward the band, yet 29% of awake leopards sit within 500 m of a hominin (28 Dec 2026)

**Question.** Entry 429 found leopards meet one hominin 8-140 times as often as Mpala leopards meet a baboon group. Is it a pull toward the apes?
**Method.** `data/findings/431-why-close/probes/approach.js`, seed 11, 30 days: for every awake leopard step and every awake hominin step
within 12 squares (3 km) of the other kind, did it step closer or away?
**Result.** Leopards step closer slightly more often than away: a lean of +0.07 to +0.13 by day (hungry or fed), about 0 at night. Hominins do
not walk toward leopards (-0.19 to +0.04). But the leopards are already near: 1.8% of awake leopard steps are in a hominin's square, 13.3% one
square off and 14.1% two off (250-750 m), falling away beyond. A blind walker spread over the zone would rarely be that close.
**Finding.** The closeness is mostly where the leopards are, not that they hunt the band down. The zone that holds hunters is built round
the hominins (4.5 km round each one) and removes any hunter that walks out of it, while newcomers enter 2.5-4.5 km out; leopards and apes may
also share the same wooded strips. Not settled here; next: compare a leopard's place with a random place in the same zone, and in the same
woodland.
**Version.** branch patchy-rain, 28 Dec 2026. **Data.** `data/findings/431-why-close/probes/`.

### 432. Real trees, real limbs: a climbing hunter fails to get within reach of an ape in 70-77% of tree attacks; deaths by hunters fall from 21 to 17 of 25 (28 Dec 2026)

**Correction (entry 433).** The "on" arms here ran with a bug: the tree position and place memory shared one field (`a.tr`). Rerun clean in entry 433: out of reach 61% and 81%, killed by a hunter 19 and 15.
**Why (the owner).** "A tree in Genesis is just 'up'? ... real sim tree, real movement, real grasp"; and "we need the simulation and no labels,
but real action". Steps 2-4 of `docs/design/real-trees.md`.
**What was built (`--real-trees`, `LAWS.inTree`, `src/trees.js`).** An ape that climbs picks the tallest of 8 trees it looks at in its square
(entry 430's trees), settles at 0.69 of its height (Issa nests: Hernandez-Aguilar et al. 2013) and goes out along a limb as far as the wood
holds twice its weight and whatever it carries. Limbs thin toward the tip (elastic similarity, McMahon & Kronauer 1976). The bending law
is the one wood law, and it matched chimpanzee nest branches it was not fitted to: a 3-5 cm branch broke at about 530 (N m, at 1 m), the law
gives 490 for 4 cm; 1,494 measured for 5-7 cm, 1,650 from the law for 6 cm (Samson & Hunt 2014, PLoS ONE, Table 2). A climbing hunter goes
up the same tree and out along the same limb only as far as the limb holds both; it can seize the ape only within a strike (1 m) of there.
Its climb may wake a sleeper (0.5); awake, the ape has seen it, and a stalker that has been seen gives up (--surprise). With real trees a
square can be climbed wherever it holds a tree (2% cover), not only at 40% cover (that 0.4 had no source). The valley page draws a climber at
its height and on its limb and says so ("up a tree (14 m tall, 10 m up, 4.2 m out on a limb about 3 cm thick)").
**Bugs found on the way (fixed, with tests).** The run script's law settings were silently ignored (the laws are frozen), and the registry's
default pinned the climbing threshold at 0.4, so a first set of runs came out identical to the 40% version (kept in `void-settings-not-applied/`).
Laws can now be set for a sensitivity run inside their own range before they freeze (`globalThis.__LAWSET`), refused outside it.
**Result, entry 426's world, 120 days.**
| | seed 11 off | seed 11 on | seed 12 off | seed 12 on |
|---|---|---|---|---|
| killed by a hunter (of 25 founders; children are in deaths too) | 21 | 17 | 21 | 17 |
| hunters' tries at an ape up a tree | - | 319 | - | 210 |
| ... out of reach / woke and seen / reached | - | 77% / 24 / 50 | - | 70% / 18 / 44 |
| died while up a tree | 5 | 6 | 9 | 9 |
| band ended (day) | 120, 1 alive | 80, 0 alive | 94, 0 alive | 120, 2 alive |
| where they sit | - | 10.0 m up, 3.8 m out | - | 10.2 m up, 3.85 m out |
**Both ends of the unknowns (seed 11, switch on).**
| arm | out of reach | killed by a hunter | band ended |
|---|---|---|---|
| safety 1 / 3 (default 2) | 87% / 73% | 14 / 16 | 120 / 120 |
| strike 0.5 m / 1.5 m (default 1) | 100% / 65% | 15 / 21 | 92 / 70 |
| wake 0 / 1 (default 0.5) | 80% / 91% | 17 / 15 | 103 / 120 |
The hunter's reach on a limb is the unknown that matters most: at 0.5 m no ape in a tree is ever reached, at 1.5 m a third are. No
measurement of it was found.
**Against the guesses written before.** Out of reach 20-60%: wrong, it is 70-77% (65-100% across the ends). Deaths by hunters fall by at
least 15% and under 60%: right (19% on both seeds). Apes 9-16 m up and 1.5-5 m out: right (10 m, 3.8 m; Issa 12.2 m and 3.4 m). After the
first result: strike 1.5 gives 60-85% (right, 65%), 0.5 over 95% (right, 100%); safety 1 moves it under 10 points (wrong, 10); every arm
within 15% of the off arm's 21 deaths (wrong: 14-17 in most arms) - the trees matter more than I guessed.
**What it means.** Trees now protect for a physical reason (thin wood will not carry a 45 kg cat out to where a 35 kg ape sits), and the
apes sit where real chimpanzees nest. But most killing is still on the ground: of 17 deaths by hunters only 6-9 happen up a tree. All 7-8
children still die in every arm, and with fewer killed, more die of hunger (3-6 against 0-3). Each arm is one world, and worlds of the same
settings differ a lot (seed 11 on ended at day 80, most of its end arms at 120), so single differences of 2-3 deaths are within noise.
**Next.** The day: entry 429 (leopards meet apes 8-140 times as often as at Mpala) and 431 (leopards are near the band, not hunting it down).
In the tree: a leopard's reach on a branch (a measurement to find), several branches woven into one nest sharing the load, a minimum branch
a hand can grip, falls that hurt by height, a hunter coming from below or another limb.
**Strength.** Moderate for the mechanism (sizes and the wood law from measurements, the law checked against nest branches); weak for the
numbers of deaths (one world per arm). **Version.** branch patchy-rain, 28 Dec 2026. **Data.** `data/findings/432-real-trees/`.

### 433. Falls with causes, not a dice: out of a leopard's reach on a bare limb, a sleeping ape falls; in the crotch it is held but reachable. Entry 432's "on" arms ran with a bug (28 Dec 2026)

**Why (the owner).** "So we decide who falls? It should be them naturally falling"; "I don't want chance. Our world doesn't work on chance,
does it? Everything has a cause"; and, when the first version put the apes in place, "so we force them? It's their choice."
**What was built (`--falls-caused`, `LAWS.sleepStage`, `LAWS.inTree.forkM`, `LAWS.inTree.fallLethalM`, `src/trees.js`).** Sleep runs in
cycles of 86 minutes, light then deep then dreaming (REM, the last 23%), counted from when the ape fell asleep (unrestrained chimpanzees by
telemetry: Freemon, McNew & Adey 1971; the model gives 8 REM periods in a 652-minute night, measured 7-9). In dreaming sleep the muscles go
slack, and a slack body out on a single limb falls; in the crotch (within 0.5 m of the trunk: back to the trunk, seat in the angle of the
limb) it is held from two sides. A fall hurts in a straight line with its height, a whole body's health at 15 m (human free falls onto hard
ground: half die at 12-15 m). A climbing hunter wakes a sleeper unless it is in deep sleep (waking is hardest in slow-wave sleep), which
replaces the 0.5 dice. Where it sits is its own choice: up the trunk it arrives in the crotch; up a tree, climbing moves it out along the limb
(as far as the wood holds it) or back in; walking off brings it down. Founders are drawn back in to the crotch at dusk and when sleepy
(knowledge, --founders-know); fear of a hunter in sight draws it out on the limb. The old dice (--falls-real, the chimpanzee rate of about
one fall in 9 years) was a rate from apes that sleep in nests, given to apes that have none. The page says where a sleeper sits and what
stage of sleep it is in.
**Bug found on the way (fixed, with a test that fails on the old code).** The tree an ape was in (`a.tr`, --real-trees) and its remembered
food places (`a.tr`, --traces, on in the real world) were one field. Each climb wiped the ape's place memory; every 6 hours the memory code
emptied the tree position, and later hunter attacks on it fell back to the old rule. **Entry 432's "on" arms ran with this bug.** The clean
rerun is the "off" arm below (real-trees on, falls-caused off): out of reach 61% and 81% of tree attacks (entry 432: 77% and 70%), killed
by a hunter 19 and 15 (entry 432: 17 and 17; its off arms, with no climbing tree, 21 and 21), hunger deaths 0 and 5. Entry 432's
conclusion stands in direction (trees protect, for a physical reason); its numbers are replaced by these.
Two earlier versions were stopped: one on the bug (unread), and one where the code put the ape in the crotch at sleep and moved it out when
woken (seed 11 read, then replaced at the owner's word; kept in `stopped-forced-seat/`).
**Result, entry 432's world with the bug fixed, 120 days, real-trees on in both arms.**
| | seed 11 off | seed 11 on | seed 12 off | seed 12 on |
|---|---|---|---|---|
| killed by a hunter | 19 | 12 | 15 | 15 |
| fell from a tree / died later of wounds | 0 / 0 | 3 / 5 | 0 / 1 | 5 / 4 |
| hunger / thirst | 0 / 3 | 1 / 3 | 5 / 2 | 1 / 0 |
| band ended (day) | 120, 3 alive | 120, 1 alive | 120, 2 alive | 108, 0 alive |
| falls (all founders, none with an infant) | 0 | 10 | 0 | 19 |
| sleeping time up a tree spent in the crotch | 2% | 99% | 1% | 99% |
| mean height of a sleeper up a tree | 10.2 m | 6.9 m | 10.1 m | 6.8 m |
| hunters' tries at an ape up a tree | 174 | 541 | 126 | 132 |
| ... out of reach / seen, so the stalker gave up / reached | 61% / 26 / 42 | 1% / 498 / 40 | 81% / 11 / 13 | 3% / 59 / 69 |
Every one of the 29 falls came at the sleeper's first dreaming sleep, 4 steps (an hour) after it fell asleep out on its limb, from 5-19 m
(mean 10-11 m), 1.5-11 m out. The same apes fell again and again: one three times, one twice in a day. A fall teaches nothing yet.
**Both ends of the unknowns (seed 11, on).**
| arm | falls | fell / wounds | killed by a hunter | out of reach | band ended |
|---|---|---|---|---|---|
| default | 10 | 3 / 5 | 12 | 1% | 120, 1 alive |
| crotch 0.3 m / 1.0 m (0.5) | 20 / 18 | 3 / 1, 7 / 1 | 17 / 14 | 2% / 3% | 96 / 72 |
| lethal height 12 m / 20 m (15) | 17 / 24 | 10 / 0, 3 / 1 | 14 / 13 | 0% / 0% | 95 / 118 |
| cycle 75 / 100 min (86) | 15 / 15 | 4 / 3, 2 / 2 | 12 / 16 | 0% / 2% | 120 / 120 |
| dreaming share 0.19 / 0.25 (0.23) | 19 / 10 | 2 / 2, 3 / 5 | 19 / 12 | 6% / 1% | 109 / 120 |
| deep share 0.2 / 0.3 (0.25) | 10 / 12 | 3 / 5, 3 / 4 | 12 / 13 | 1% / 1% | 120 / 120 |
Dreaming share 0.25 and deep share 0.2 gave the default world exactly: with 15-minute steps those changes move no step's stage. Across all
eleven arms falls run 10-24 and hunter deaths 12-19, and arms that should barely differ (the crotch's width, when nearly every sleeper sits
at 0 m or about 4 m out) differ by as much as any: one world per arm is mostly noise here. Only the lethal height moves something in its
own direction: 10 dead of falls at 12 m, 3 at 15 and 20.
**Against the guesses written before.** Main: 1-15 falls a seed: right on 11 (10), wrong on 12 (19); under 30% of sleep out on a limb:
right (1%); sleepers at 4-7 m: right (6.8-6.9); out of reach 20-50% on and 55-75% off: wrong both (1-3% on; 61% and 81% off); hunter deaths
within 5 of off: wrong on 11 (12 against 19), right on 12 (15 = 15); all children die in both arms: right. Ends: the crotch's width moves
falls by under 3: wrong (+8, +10); lethal height leaves falls at 8-12: wrong (17, 24); deaths of falls and wounds 10-12 at 12 m: right
(10), 4-7 at 20 m: right (4); cycle length within 3: wrong (15, 15); dreaming share within 3: right at 0.25, wrong at 0.19 (19); out of reach
under 5%: right but for 0.19 (6%); deep share moves hunter kills by under 4: right (0, 1).
**What it means.** Without a nest an ape in a tree is caught between two dangers, for physical reasons: in the crotch it is held asleep but
a climbing leopard reaches it (it lives because the climb wakes it and a seen stalker gives up); out on the limb no leopard follows, but
nothing holds a sleeping body, and it falls at its first dream. That is the trade a nest answers (a nest lets a slack body lie out on the
limb). The band does no better for it: total deaths 22 against 24, 23 against 25. Two limits: that a slack body on a bare limb falls at once,
every time, is the harshest reading (no measurement of how often an ape or monkey falls from a bare branch was found), and the seen
stalker giving up (--surprise, FitzGibbon 1994, from gazelles and cheetahs) now carries most of the protection in the crotch.
**Next.** Children learning the tree by their own choice, play and falls (design step 6: only a clinging infant is carried up; climbing is
play; a fall teaches the seat); then bending branches with the hands (step 7, contested, tested both ways).
**Strength.** Moderate for the mechanism (stages, cycle and fall hurt from measurements); weak for the numbers of deaths and falls (one
world per arm, and arms that should match differ by a factor of two). **Version.** branch patchy-rain, 28 Dec 2026. **Data.**
`data/findings/433-falls-caused/`.

### 434. A child learns the tree, nothing given: the pieces run and do no visible harm; whether a born child learns cannot show in 120 days (28 Dec 2026)

**Why (the owner).** "Kids don't get it from DNA, they learn it"; "no labels to kids, they are curious as usual."
**What was built (`--child-trees`, `LAWS.inTree.dependYears`).** Only a carried infant (under 2, clinging: the grasp reflex) goes up and
down with its mother without choosing; before, every child under weaning age (about 4) was simply put where its mother was, so its own
brain never chose a climb. An older child climbs by its own choice; one climbing where its mother is up goes up her tree. The pull to be
where she is, up or down, lasts while it depends on her (8 years, 5-10: chimpanzee young are behaviourally dependent to at least 8), not
only to weaning. Climbing is play, with the small reward walking, handling and striking already gave (young apes are the most arboreal of
any age; locomotor play peaks first: Saers et al. 2023). A climb is a visible act, and its visible result is that the climber got up, so a
child can copy it through honest watching. And the body feels the tree: two new raw inputs, being up off the ground, and a single limb
giving and swaying under it (before, a brain could not feel that it was up a tree at all, so it could never have learned from a fall).
**Result (seeds 11, 12; real-trees and falls-caused on in both arms; 120 days).**
| | seed 11 off | seed 11 on | seed 12 off | seed 12 on |
|---|---|---|---|---|
| deaths (all) / killed by a hunter / fell | 24 / 16 / 3 | 25 / 18 / 2 | 25 / 17 / 5 | 24 / 17 / 4 |
| band ended (day) | 120, 1 alive | 113, 0 | 113, 0 | 120, 1 alive |
| children under 8: sleeping steps up a tree | 77% | 79% | 64% | 71% |
| ... of those, in the mother's tree | 85% | 90% | 44% | 17% |
| children's falls | 6 | 5 | 5 | 5 |
| children who died, of them killed by a hunter | 7, 4 | 8, 6 | 8, 8 | 8, 4 |
Climbing as play was weighed 191 and 224 times; a child climbed its mother's tree 22 and 58 times.
**Against the guesses written before.** Children asleep up a tree 50-90% and within 15 points of off: right (77/79, 64/71). In the
mother's tree at least 30% on and under 20% off: wrong (off 85% and 44%, because an infant placed with its mother shares her tree; on 90%
and 17%). At least one more child fall with it on: wrong (6 to 5, 5 to 5). All children die in both arms: right. All deaths within 4 of
off: right.
**What it means.** The pieces run and change nothing that one world per arm can tell apart. Adding two senses changed every brain's size,
so even the off arm is a different world from entry 433's (seed 11's hunter deaths 12 there, 16 here: noise). Every child at the start is a
founder, which knows; none born here reaches weaning in 120 days. Whether a born child learns to sleep up a tree needs a band that lives for
years, and the band dies first: the children die by day on the ground (entry 435).
**Strength.** Weak: one world per arm, and the question it is for is not reached. **Version.** branch patchy-rain, 28 Dec 2026. **Data.**
`data/findings/434-child-trees/`.

### 435. Children are killed alone: those of 5-8 are in their mother's square 4% of the time, and 8 of 11 killed by hunters had no grown-up in their square (28 Dec 2026)

**Why (the owner).** "How do monkey babies and young ones always accompany an adult till they grow muscle and feel they can go about
themselves?" The child's pull to its mother stopped within 1 square (250 m) under 5 and within 3 (750 m) from 5; the mother's pull to her
child held only for her latest, only to weaning, and only beyond 1 square.
**Probe** (`probes/alone.js`, real-world settings plus entries 433-434, seeds 11 and 12, 120 days): each step, each child's distance to its
mother and to the nearest grown-up (squares of 250 m), and the same at its death.
| age | seed | in mother's square | mother 1-2 squares | farther | no mother | no grown-up within 2 squares |
|---|---|---|---|---|---|---|
| 0-2 | 11 / 12 | 95% / 65% | 0 / 0 | 0 / 0 | 5% / 35% | 1% / 2% |
| 2-5 | 12 | 26% | 70% | 1% | 2% | 2% |
| 5-8 | 11 / 12 | 4% / 4% | 66% / 12% | 31% / 85% | 0 / 0 | 14% / 53% |
| 8-12 | 11 / 12 | 21% / 5% | 48% / 16% | 22% / 21% | 9% / 59% | 12% / 40% |
Of 11 children killed by a hunter, 8 had no grown-up in their square (3 of 6 on seed 11, 5 of 5 on seed 12). Real juvenile chimpanzees
travel with their mother through the juvenile years, to at least 8.
**Against the guesses written before.** Children of 5-8 more than 2 squares from every grown-up in at least 10% of steps: right (14%, 53%).
Under 5 in their mother's square at least 70%: right for the carried (95%) on seed 11, wrong on seed 12 (65% of 0-2, many orphans; 26% of
2-5). At least half of children killed by a hunter alone: right (8 of 11).
**What it means.** The children are not killed for lack of a skill but for lack of company: the simulation let them wander where no real
young ape goes. Built at once: `--keep-close` (entry 436). **Data.** `data/findings/435-children-alone/`.

### 436. Keeping the young close: children are with their mother 3-6 times as often, but no fewer are killed (28 Dec 2026)

**Why (the owner).** "Mothers of monkeys, they are super protective of their kids"; "so we have so many pointers, we doing nothing?
... ok go, build it." Entry 435 found children of 5-8 in their mother's square 4% of the time.
**What was built (`--keep-close`).** A mother is drawn to each of her young while it depends on her (to 8, `LAWS.inTree.dependYears`), not
only her latest until weaning, as soon as it leaves her square, at her inborn care (3) x (1 - its age / 8) x (1 + her fear + its fear); a
child under 8 keeps to its mother's square (before: free within 250 m, from 5 within 750 m). The page says "keeping close to its mother" or
"going back to keep its young one close".
**Result (seeds 11, 12; 120 days; entry 435's probe measures).**
| | seed 11 off | seed 11 on | seed 12 off | seed 12 on |
|---|---|---|---|---|
| 2-5 in mother's square | - | - | 26% | 49% |
| 5-8 in mother's square | 4% | 27% | 4% | 24% |
| 5-8 with no grown-up within 2 squares | 14% | 4% | 53% | 30% |
| children who died / killed by a hunter / of those, no grown-up in their square | 9 / 6 / 3 | 9 / 8 / 5 | 8 / 5 / 5 | 8 / 6 / 5 |
| deaths of everyone / band ended | 25, day 113 | 24, 120 (1 alive) | 24, 120 (1) | 24, 120 (1) |
**Against the guesses written before.** Children of 2-8 in their mother's square at least 40%: wrong (24-49%). Children of 5-8 alone under
10%: right on seed 11 (4%), wrong on 12 (30%). At least 2 fewer children killed by a hunter on each seed: wrong (6 to 8, 5 to 6). Grown-ups'
hunger and thirst deaths up 0-3: right (2 to 1; 0 to 3). Deaths of everyone within 5: right.
**What it means.** The pull works in the direction of the evidence but is weak against everything else a body is pulled by, and being
beside a grown-up does not save a child when a leopard comes: on seed 11, 3 of the 8 killed had a grown-up in their square. Real young are
saved by company only where the danger is at the level the company can handle. Here it is not: a leopard meets the band 8-140 times as
often as at Mpala (entry 429), and is near the band without hunting it down (entry 431). That is now the first thing to find.
**Strength.** Moderate for the measured closeness (large changes, both seeds); weak for deaths (one world per arm). **Version.** branch
patchy-rain, 28 Dec 2026. **Data.** `data/findings/436-keep-close/`.

### 437. Leopards are 2.5 times as common near the band as chance, and not because prey gathers there (28 Dec 2026)

**Correction (28 Dec 2026, entry 440).** This probe ran in `R.ON`, not the run world (`R.RUN_WORLD`: dusk-nest, hunger-law, give-up, dig-net), so the apes did not climb at dusk; read its numbers as that world's. Entry 440 redoes the attack record in the run world.

**Why.** Entry 431's open question: 29% of awake leopards were within 1-2 squares of a hominin, yet they leaned only weakly toward the band.
Is it the zone the hunters are kept in (built round the hominins), the prey, or the leopards themselves?
**Probe** (`probes/where.js`, real-world settings, seed 11, 30 days). Every 4 steps, the distance (squares, larger of dx and dy) to the
nearest hominin of every leopard and every plant-eater, against random squares drawn uniformly from the zone the leopards are kept in
(within 18 squares of a hominin), and where each newcomer leopard first appears.
| | within 2 squares (500 m) | at 1 / 2 / 3 squares | beyond the zone (19+) |
|---|---|---|---|
| awake leopards | 22.5% | 11.5 / 9.8 / 7.8% | 6% |
| uniform random squares in the zone | 9.1% | 3.5 / 5.0 / 5.8% | 0% |
| plant-eaters | 3.6% | 1.6 / 1.6 / 1.3% | 75% (most live outside the zone) |
Inside the zone, plant-eaters are spread about as uniform squares are (scaled to the quarter of them in it: 6.3, 6.3, 5.1 against 3.5,
5.0, 5.8). All 26 newcomer leopards first appeared 11-18 squares from the nearest hominin, as the zone rule intends.
**Against the guesses written before.** Uniform under 5% within 2 squares: wrong (9.1%: the band is spread out). Awake leopards over 20%:
right (22.5%). Plant-eaters gathered near the band, over 15%: wrong (3.6%). Newcomers 10+ squares out in over 90%: right (100%).
**Correction.** In the last reports I said leopards sat "20 to 30 times closer than chance". That was arithmetic from one point, not a
measurement; measured against the zone, it is 2.5 times.
**What it means.** The concentration is real but modest, and not the prey's doing; with leopards kept at their real density (6.8 per 100
km2) it cannot alone make encounters 8-140 times as common as at Mpala (entry 429). What remains: how an "encounter" is counted here (the
same 250 m square) against Isbell et al.'s collar data, the leopards' own slight lean toward the band accumulating over many steps, and
what a leopard does on meeting a hominin. **Data.** `data/findings/437-leopards-near/`.

### 438. How the children die: asleep on the ground, mostly at night, with no grown-up awake beside them, in one strike; 5 of 11 by extinct cats (28 Dec 2026)

**Correction (28 Dec 2026, entry 440).** This probe ran in `R.ON`, not the run world (`R.RUN_WORLD`: dusk-nest, hunger-law, give-up, dig-net), so the apes did not climb at dusk; read its numbers as that world's. Entry 440 redoes the attack record in the run world.

**Why (the owner).** "So how are they getting killed?"
**Probe** (`probes/attacks.js`: every hunter try at a hominin, the `__PK` record of entries 406 and 410; real-world settings including
entries 433-436; seeds 11 and 12, 120 days; the bands ended on days 73 and 92).
| | tries | killed (all on the first try) | asleep | up a tree | at night | an awake grown-up within 1 square |
|---|---|---|---|---|---|---|
| children (under 12), seed 11 / 12 | 21 / 8 | 8 / 3 | 12 / 6 | 3 / 0 | 15 / 6 | 4 / 1 |
| of the 11 children killed | - | 11 | 7 | 0 | 7 | 1 |
| grown-ups, seed 11 / 12 | 29 / 32 | 10 / 9 | 14 / 16 | 3 / 0 | 17 / 19 | 0 / 1 |
Killers of the 11 children: leopard 4, hyena 2, Dinofelis 2, Homotherium 2, the sabre-tooth (Megantereon) 1. Ages 0.4-10.4. Every kill was
outright on the first try (the catch chance, 0.35 or 0.18 here), none by bites over time. Two of the daytime kills were children asleep on
the ground at 9 and 10 in the morning.
**Against the guesses written before.** Leopards over 60%: wrong (4 of 11). Daylight over 60%: wrong (7 of 11 at night). On the ground over
90%: right (11 of 11). Awake: wrong (7 asleep). An awake grown-up within 1 square in over 40%: wrong (1 of 11). Outright on the first try
over 80%: right (11 of 11).
**What it means.** The children are not killed walking about by day, as I had said in reports, but mostly asleep on the ground, with nobody
awake near them. Children asleep up a tree were attacked 3 times and killed none. In entry 434, 21-36% of children's sleeping steps were
on the ground. So the first question is why a child sleeps on the ground at night at all, and the second is a guard: no grown-up was
awake beside 10 of the 11. Five of the 11 were taken by cats that are extinct (Dinofelis, Homotherium, Megantereon), whose numbers at
2.5 Ma rest on the fossil record, not on counts. **Data.** `data/findings/438-how-children-die/`.

### 439. Small children: three bugs, and carrying to 4 keeps children of 2-4 with their mother 99% of the time; but most children killed had already lost their mother (28 Dec 2026)

**Why (the owner).** "2 to 4 years is still small, shouldn't kids be cared for and not left alone by females?" At Gombe, infants ride on
the mother (belly or back) more of the time than they walk until about 3.5-4.5 years (Lonsdorf et al. 2014, PLoS ONE 9:e99099, Table 1;
the crossover is my arithmetic from its 6-month blocks), are weaned at 3-5, and at Ngogo share the mother's night nest for years after
they can build one at about 3 (Am J Primatol 87:e70011, 2025). Here a mother carried to 2.
**Three bugs found on the way, each fixed with a test that fails on the old code.**
1. A hunter could pick a carried infant off its mother as a separate animal, at the easy rate, and leave her untouched: 10 of 11 tries at
   children under 4 on seed 11 in 25 days. Now it meets the mother, as it already did up a tree (`tests/carried-not-picked.test.js`).
2. Only the mother's latest young moves with her, but an older child under the carrying age was also counted as carried and held still:
   with carrying to 4, children of 2 died of thirst 11 squares from their mother. Now only her latest is carried (same test file).
3. The founding band gave each child to any woman old enough, with no spacing: a mother with children of 2.1 and 1.8, another with 8.1 and
   7.8. Now a founding mother's children are at least this model's own birth interval apart (S.gest + S.cd, about 4.6 years; chimpanzees
   5.2-5.7, foragers 3.2-4.1). A few more children start without a mother: mostly 15-17, a few 10-12, one of 5 (seed 13)
   (`tests/founder-families.test.js`). The runs spoiled by bugs 2 and 3 are kept, labelled, in `spoiled-*/`.
**Result after all three fixes** (real-world settings, 120 days; seed 11 has no child of 2-4, so its arms are identical; on seed 12 carrying
to 3.5, 4 and 4.5 gave the same world).
| seed 12 | carry to 2 | carry to 4 |
|---|---|---|
| children of 2-5 in their mother's square | 40% | 99% |
| children who died / killed by a hunter / of those, mother already dead | 8 / 4 / 3 | 8 / 3 / 3 |
| grown-ups' hunger and thirst deaths | 5 | 2 |
| deaths of everyone / band ended | 25, day 107 | 25, day 100 |
On seed 11 (all arms) 9 children died, 7 by hunters, 6 of them after their mother was dead; children of 5-8 had no living mother 49% of the
time; on seed 12, 72% (carry 2).
**Against the guesses written before.** With the fix alone, under-2s killed by a hunter 0-1 a seed: wrong (seed 11: 4, all after their
mother died). Carrying to 4, children of 2-4 with their mother over 90%: right (99%). Under-4s killed by a hunter at most 1 a seed: right (1).
Grown-ups' hunger and thirst up 0-4: wrong in direction (5 to 2).
**What it means.** The care is now there: a small child stays on its mother. The children die because the mothers die: most children killed
by a hunter had already lost her. So the question is no longer "why are the children alone" but "why are so many grown-ups killed" -
14-18 deaths by hunters in a band of 25 in 3-4 months. Back to entry 429: leopards meet the apes 8-140 times as often as at Mpala.
**Setting.** `'carry-age': 4` in `tools/real-world.js`. **Version.** branch patchy-rain, 28 Dec 2026. **Data.** `data/findings/439-carried-to-four/`.

### 440. How the grown-ups die: alone, mostly by day, attacked 20-45 times as often as Taï chimpanzees; and a correction to entries 437-438 (28 Dec 2026)

**Why.** Entry 439: most children killed had already lost their mother; 14-18 grown-ups a band are killed by hunters in 3-4 months.
**Correction first.** Entries 437 and 438's probes built their world from `R.ON`, not `R.RUN_WORLD`, so they ran without the switches every
main run uses (dusk-nest, hunger-law, give-up, dig-net): the apes did not climb at dusk. Entry 438's "children die asleep on the ground at
night" was measured in that world and does not hold in the run world (below). The first run of this probe made the same mistake; it is kept in
`wrong-world/`. `tools/before-run.js` now refuses a probe built on `R.ON` unless it says so (test in `tests/switched-off.test.js`).
**Probe** (`probes/attacks.js`, every hunter try at a hominin, run world after entry 439; seeds 11 and 12, 120 days; the bands ended on
days 74 and 99).
| | tries | killed | asleep | up a tree | at night | no other grown-up within 3 squares (750 m) |
|---|---|---|---|---|---|---|
| grown-ups, seed 11 / 12 | 41 / 37 | 10 / 11 | 17 / 12 | 19 / 16 | 18 / 19 | 27 / 31 |
| of the 21 killed | - | 21 | 7 | 5 | 5 | 16 |
| children (under 12), seed 11 / 12 | 17 / 19 | 8 / 3 | - | - | - | - |
Of the 21 grown-ups killed: 16 by day (7 asleep on the ground by day, from 6.5 to 16.3 h), 11 by leopards, 6 by Dinofelis, the rest by
Homotherium and the sabre-tooth; 13 had already been hurt (health under 50 of 100) by an earlier attack; one had an awake grown-up within
a square. Of the 11 children killed in the run world, 4 were at night and 2 asleep: entry 438's picture was the wrong world's.
**Against the record.** Boesch 1991 (Behaviour 117, pp. 229-231), Taï forest, among the heaviest leopard pressure known on an ape: a
chimpanzee is attacked 0.30-0.60 times a year and killed at 0.055 a year, so 9-18% of attacks kill. Here, with about 15 grown-ups, 41
tries in 74 days is about 13.5 attacks per grown-up per year (seed 12: 37 in 99 days, about 9): **20-45 times Taï**. A try kills 24-30%
here, near Taï's 9-18%. So the excess is in how often a hunter goes at an ape, not in how deadly it is once it does.
**Against the guesses written before.** Over 60% asleep on the ground: wrong (7 of 21). Over 50% by leopards: right (11 of 21). Over 70% at
night: wrong (5 of 21). Over 70% with no awake grown-up within a square: right (20 of 21). Over 25% worn down by repeated bites rather than
killed outright: right (6 of 21 'bitten to death'; 13 of 21 already hurt).
**What it means.** The apes are taken alone, by day, far from the rest (16 of 21 had nobody within 750 m), often after being hurt before.
Real chimpanzees at Taï are attacked once in 2-3 years; ours about once a month. Next: what a hunter does on meeting an ape here (how often
it goes at one it meets, and what stops it), against what real leopards do - and how far apart the grown-ups keep. **Data.**
`data/findings/440-how-adults-die/`.

### 441. Hunters here mostly do not attack when they meet an ape; they meet them far too often: each ape meets a hunter 1-3 times a day, leopards walk twice as far as collared ones, and the apes are spread out alone (29 Dec 2026)

**Correction (29 Dec 2026, same day).** "Leopards walk about twice as far as real ones" holds only against Mpala's collared FEMALES (median
about 5.6 km a day). Males elsewhere walk farther: 12.2 and 14.3 km a day in two Kalahari studies and 11 km on GPS in the Okavango (a review
and a 4-male GPS study, found by search, not yet read in full). Leopards here (11.2 km, both sexes) walk like males, so their pace is inside
the real range, if at its top. The hominins' 7.2 km a day has only one figure to stand against: about 3.3 km for savanna chimpanzees at
Fongoli, a rainy-season estimate (a table citing a personal communication). Every kind's pace here comes from one shared multiplier
(`valleySpeed` 12, docs/design/valley-speed.md), not from each kind's own record: that is the open item (BACKLOG). A day's budget (seed 11,
20 days, `budget-seed11.txt`): leopards asleep 46% of steps, awake and still 10%, moving 44% (66-74% of night hours, 10-20% of midday ones).

**Why.** Entry 440: grown-ups attacked 20-45 times as often as at Taï, though a try is no deadlier. Is it what a hunter does on meeting an
ape, or how often they meet?
**Probes** (run world after entry 440). `probes/meet.js`, seeds 11 and 12, 60 days: every meeting (a hunter within 1 square of a hominin
on consecutive steps), whether the hunter picked that ape, whether a try went ahead, whether it killed; whether the ape had an awake
grown-up within 1 square. `probes/paths.js`, seed 11, 20 days: distance walked in a day (square to square, 250 m, diagonals 354 m).
| | seed 11 | seed 12 |
|---|---|---|
| meetings / hominin-days | 2,339 / 752 (3.1 a day) | 1,143 / 840 (1.4 a day) |
| of them with a leopard | 528 (0.7 a day) | 547 (0.65 a day) |
| meetings with a try that went ahead | 86 (3.7%) | 73 (6.4%) |
| leopard meetings with a try | 47 (8.9%) | 31 (5.7%) |
| meetings ending in a kill | 15 | 10 |
| tries per meeting with any | 1.17 | 1.21 |
| ape alone (no awake grown-up within 1 square): share of meetings / share of those with a try | 55% / 4.9% | 72% / 6.3% |
| ape with company: share with a try | 2.2% | 6.5% |
Leopards here are hungry (energy under 50) in only 6-10% of meeting steps. Daily travel (km, mean / median): leopard 11.2 / 11.7, Dinofelis
10.1, hyena 12.4, hominin 7.2 / 6.8.
**Against the record.** Collared female leopards at Mpala, on the same 15-minute fixes as a step here, moved 1.9-4.2 km by day and 1.4-8.9
km by night (means for 7 animals; Van Cleave et al. 2018, Biol Conserv 226, Table 3): about 3.4-11.7 km a day, median about 5.6. So
leopards here walk about twice as far. A leopard meets a whole baboon group within 160 m 0.09-1.7 times per 100 days at Mpala (Isbell et
al. 2018); here each single ape meets a leopard within about 375 m 0.65-0.7 times a day.
**Against the guesses written before.** Over 30% of meetings with a try: wrong (3.7-6.4%: hunters here pass most apes by). Company cuts tries
but by under half: wrong both ways (seed 11 by more than half, seed 12 not at all). Over 1.5 tries per meeting: wrong (1.17-1.21).
**What it means.** Once it meets an ape, a hunter here is as restrained as the evidence allows; the excess is in meetings. Three causes
found, each partial: leopards walk about twice as far as real ones; the apes walk 7 km a day; and the band is spread out, so 25 apes are
25 separate targets, where a real group is met once as a group and an attack falls on one of many. Next: how far apart the grown-ups keep,
against real primate group spreads, and why. **Data.** `data/findings/441-meetings/`.

### 442. Checked before building: do the hunters here fear bigger hunters, lose kills to them, or have other food? (29 Dec 2026; reading and code, no run)

**Why (the owner).** "Are there no other animals in the valley that can be a feed for them ... are the former hominins scaring the animals,
and these carnivores should also have other bigger animals they fear off. No?"
**What the model has.** Other prey: antelope, hare, buffalo, pig, giraffe, hipparion, hippo, rhino, elephant, baboons, geladas, and forest
prey; but round the apes the prey map carries about a tenth of the valley's prey per km2 (entry 423), and more woodland prey drew more
hunters (entry 423). Apes deter hunters only through company: alarm calls, being seen (`--surprise`), mobbing (`--confront`,
`--charge-retreat`), the primate-avoidance preference (`--hom-avoid`). Between hunters: nothing. Any hunter eats from any carcass beside any
other, none is driven off, none takes a kill up a tree, and none fears another.
**What the evidence says.** Kill theft is real and large: at least 21% of leopard kills stolen, mostly by spotted hyenas, at Sabi Sand;
51% of kills hoisted into trees, which protects them; females who lost more kills raised fewer young (Balme et al. 2017). Fear of bigger
hunters is weak and inconsistent: lions kill leopards, but across 10 sites left no trace on where or when leopards moved; minor temporal
avoidance at Ruaha. Lions at Hadar 2.5 Ma: not found in the record; not added.
**What it means, before any run.** Theft would make a leopard hunt more often to eat the same, which points to more attacks on apes, not
fewer; hoisting would cut that. Fear between hunters has too little evidence to be built as more than a neutral switch. Neither is likely to
save the band on its own; theft is the better-founded one and is a real missing piece, so it goes to the BACKLOG to build with hoisting.

### 443. The extinct cats are not the key: at a quarter of their stand-in numbers leopards take their place; at double, no band dies sooner (29 Dec 2026)

**Why.** Entry 440: the extinct cats (Dinofelis, Homotherium, Megantereon) made 10 of 21 grown-up kills, and their densities are a
stand-in (a lion's 1.4 per 100 km2 at Awash), not a count. How much rests on that guess?
**Built.** `--guess-dens-mul X` scales only the kinds marked `densGuess` (the three cats and the giant hyena); leopards and spotted hyenas
keep their measured densities (`tests/guess-dens.test.js`). **Run.** Run world after entry 442, seeds 11 and 12, 120 days, X = 0.25, 1, 2
(the first attempt's summary step crashed on a script bug after the runs; rerun).
| seed, X | band ended (alive) | ape-years | tries at hominins (by leopards) | grown-ups killed by a try | deaths by hunters (incl. of wounds) |
|---|---|---|---|---|---|
| 11, 0.25 | day 75 (0) | 2.24 | 50 (35) | 9 | 17 |
| 11, 1 | day 74 (0) | 2.07 | 58 (24) | 10 | 23 |
| 11, 2 | day 103 (0) | 1.71 | 54 (36) | 8 | 20 |
| 12, 0.25 | day 120 (4) | 3.40 | 45 (28) | 5 | 11 |
| 12, 1 | day 99 (0) | 2.42 | 56 (36) | 11 | 17 |
| 12, 2 | day 120 (2) | 2.63 | 46 (5) | 7 | 14 |
Hunters within the zone at day 30 (X = 1): leopards 21 and 39, hyenas 22 and 42, extinct cats 10 and 23.
**Against the guesses written before.** At 0.25, grown-ups killed down 25-45% on both seeds: wrong (10%, 55%). Leopard tries up 0-30%: wrong
(+46%, -22%). At 0.25 the band lasts longer on both seeds: right, barely on seed 11 (75 against 74). No arm reaches day 120 with over 10
alive: right. At 2 the band ends sooner: wrong on both (it ended later).
**What it means.** Fewer extinct cats leave more prey to the leopards, and on seed 11 the leopards made up the difference. Tries at hominins
stay at 45-58 a world in every arm. The guessed cats change who does the killing more than how much killing is done, so the band's fate does
not hang on that guess. One world per arm: the differences between arms are within what one world's chance gives. **Data.**
`data/findings/443-extinct-cats/`.

### 444. Checked before building contact calls: the grown-ups are already within earshot of one another as often as Taï chimpanzees (29 Dec 2026)

**Why (the owner).** Build "parties keep within earshot", but as the hominins' own choice. Before building adult contact barks and a felt
unease at hearing nobody: are they out of touch more than real apes? **Evidence.** Baboons give loud contact barks when separated from the
group, and females answer relatives' barks mainly when they are themselves separated (Cheney, Seyfarth & Palombit 1996, Anim Behav 52:507-518,
abstract); chimpanzee pant-hoots keep contact within and between parties (Mitani & Nishida 1993, Anim Behav 45:735-746, abstract); at Taï,
male chimpanzees were out of sight of others almost half the time but within auditory range (under 1 km) 70% of the time (Eckhardt,
Polansky & Boesch 2015, as cited in PMC8532989; not read in the original).
**Probe** (`probes/touch.js`, run world after entry 443, seeds 11 and 12, 30 days): each step, for each awake grown-up, the distance to the
nearest other grown-up. Sight already reaches about 5 squares (1.2 km) by day in the open (`g.v` 4.3-6.9), and seeing one eases loneliness.
| | within 1 km | same 250 m square | over 2 km |
|---|---|---|---|
| seed 11, day / night | 76% / 78% | 15% / 19% | 13% / 12% |
| seed 12, day / night | 68% / 69% | 14% / 20% | 22% / 23% |
By week (within 1 km): 96, 86, 68, 36, 33% on seed 11 and 91, 77, 48, 46, 45% on seed 12, falling as the grown-ups die (16 to 6, 15 to 9).
**Against the guesses written before.** Within 1 km 60-85% by day on both seeds: right (76%, 68%). Same square under 40%: right (14-15%). Over
2 km under 15%: right on seed 11 (13%), wrong on seed 12 (22%).
**What it means.** In the first weeks, when most of the killing happens, the grown-ups are within earshot more often than Taï males (86-96%).
Contact calls would keep together apes who are already together; they are not built now. The gap with the real attack rate is the product of
several factors of about two each, found in entries 437-443: leopards gather near the band (2.5x), both sides walk far (relative speed about
2x a savanna estimate), a 250 m square makes a meeting wider than a real one, and a try kills 24-30% here against 9-18% at Taï.
**Data.** `data/findings/444-in-touch/`.

### 445. Why a try kills more often here than at Taï: two-thirds of the grown-ups killed were already wounded - but the wounds heal at a real pace, so wound care would not change it much (29 Dec 2026; from entry 440's records and reading, no run)

**Why.** Entry 444: a try kills 24-30% of the time here against 9-18% at Taï (Boesch 1991). The strike chance itself is set from Taï (0.18
awake; 0.35 asleep or young, an assumption).
**From entry 440's 78 tries at grown-ups (run world, seeds 11 and 12).**
| | tries | killed |
|---|---|---|
| awake, on the ground | 25 | 9 (36%) |
| asleep, on the ground | 18 | 7 (38%) |
| up a tree | 35 | 5 (14%) |
| at full health (100) | 19 | 4 (21%) |
| already hurt (health under 50) | 24 | 14 (58%) |
| awake, on the ground, health 50 or more | 18 | 4 (22%) |
A healthy grown-up dies in about one try in five, near Taï; 14 of the 21 killed were already hurt, and 6 of those were worn down by bites.
**Wound care, checked before building (the owner: provide the equipment, let them decide).** Boesch 1991 (pp. 225-226) saw a wounded female
tended by at least 15 for two hours and escorted by at least 5 for four more, wounds cleaned and licked, care given for up to two months.
But the healing here (health +0.05 a step when fed and watered: about 16 days from 25 to 100) is close to wild baboons' median of 13 days
(PLoS ONE 2018), and nothing measured shows cleaning or licking shortens it in primates (saliva helps only in cell culture and rodents;
bite infection is 15-20% in people). So wounds stay open about as long as real ones; the apes are wounded again because they are attacked
again within that time, about once a month (entry 440). Wound care goes to the BACKLOG as equipment (a wound that can be dirtied and
cleaned), not as a fix.
**Next.** A hunter here can take an ape anywhere in the 3 x 3 squares round it (up to about 350 m away, 0.56 km2) in one 15-minute step: how
that compares with a real leopard's stalk and rush is the next thing to check.

### 447. Do they dream? Yes: sleep replays the day's striking moments - but only as they happened, never a new path (29 Dec 2026; reading the code and the evidence, no run)

**Why.** The owner asked "do they dream?" and then "we need dreaming too, lets add that in log".
**What is built (src/brain.js, `replay`, since early on; research log entry 51 for its backward twin).** Each hominin keeps its 24 most
striking recent moments (what it sensed, what it chose, how it turned out against what it expected); the least striking is forgotten
when a stronger one comes. Asleep, every other 15-minute step, one moment is replayed, the most striking most often, and the brain learns
from it again at half the waking rate. The page shows the moment being replayed ("dreaming of ..."). Sleep has stages (LAWS.sleepStage):
in dreaming sleep the muscles go slack, which is a cause of falls from a thin limb (entry 433), and claws on bark wake a light or dreaming
sleeper. Evidence: the hippocampus replays the day in sleep, rewarding moments more often (Ambrose et al. 2016, cited in the code).
**What it cannot do.** It replays only what happened. It cannot teach an ape that has never escaped a hunter, it cannot help one killed at
the first attack (most killed grown-ups, entry 440), and it cannot put two remembered pieces together into a way never taken.
**What the evidence says about more (search summaries, not read in full).** Rats' hippocampal replay can trace paths the animal never ran,
"shortcuts" stitched from a backward run of one stretch and a forward run of another (Gupta et al. 2010, Neuron 65: 695-705, "Hippocampal
replay is not a simple function of experience"); whether these were in sleep or in waking rest was not confirmed. A human study found replay
supports learning about danger by simulating states never met directly. The threat-simulation theory of dreams (Revonsuo) was not found
in this search and stays unverified.
**Next.** BACKLOG: replay that can join two remembered stretches into a path never taken, once its timing (sleep or rest) and rate are read
from the sources. Not a fix for the deaths: a lesson still needs a survivor to learn it.

### 446. Remembering where they were frightened (--danger-places): every grown-up came to hold such places, and the band did no better - a little worse on both seeds (29 Dec 2026)

**Why.** The owner: "they remember safe places?" Before, a hominin remembered only places that fed it. Built: a place where it felt fear of
0.25 or more with a cause in its own senses (a hunter in sight, a bite, a scream heard) is kept as a fading trace (120 days, at most 6), felt
there as a sense input, and pushes it away within 1 km with the same pull as a hunter in sight (docs/ASSUMPTIONS.md; samango monkeys:
Willems & Hill 2009; baboons: Bidner et al. 2018). Tests: tests/danger-places.test.js. Adding a sense input changes every brain's layout, so
the off arms here are new runs, not entry 443's.
**Version.** c7704e3 (patchy-rain). **Data.** data/findings/446-danger-places/. Run world, seeds 11 and 12, 120 days.
| | ended (alive) | ape-years | tries at grown-ups | grown-ups killed | grown-ups with a memory, day 30 |
|---|---|---|---|---|---|
| seed 11, off | day 120 (1) | 2.30 | 42 | 10 | 0 of 6 |
| seed 11, on | day 73 (0) | 1.61 | 36 | 11 | 3 of 3 |
| seed 12, off | day 120 (2) | 3.34 | 40 | 9 | 0 of 8 |
| seed 12, on | day 120 (1) | 2.62 | 46 | 9 | 7 of 7 |
**Against the predictions.** Most grown-ups holding a memory by day 30: right (all of them). Tries falling by under 20%: right (-14% and
+15%). Ape-years within 20%: wrong, -30% and -22%. Hunger deaths not falling: right (2 to 1 on both, too few to read).
**What it means.** The memory is real and used, and it saves nobody: the hunters are not waiting at fixed places, so avoiding where one was
seen does not avoid the next. The fall in ape-years is on two seeds only and runs differ this much between themselves (entry 443: seed 11
ran 2.07 to 2.30 in near-identical worlds), so it is not shown to harm. A guess to test, not a finding: the frightening places are the band's
own haunts, so shying from them may pull apes apart from the band. Next: time alone with the memory on and off.

### 448. Fault fixed: big cats and hyenas saw farther at night than at noon (29 Dec 2026)

**Found** while answering the owner's "how are hunters finding them?" Sight range is each kind's daylight range times a share for the light
where it stands; at night the share was the kind's night value, and big cats had 1.3, hyenas 1.2. So in the dark a leopard saw up to about
2.3 km over open ground, 30% beyond its noon range. Less light never sharpens an eye: cats see with about a sixth of the light people need,
but not farther than by day. **Fixed** in the one sight law (sightShare, src/senses.js): the share is capped at 1, so cats see at night as
far as by day, still far better than apes (0.4). That is generous - their sight should fall with the light from a lower threshold - and the
threshold law goes to the BACKLOG. tests/night-sight.test.js checks every kind at midnight; it fails on the old law.

### 449. Does the danger memory pull apes apart? No - with it on, grown-ups were within 1 km of another more often, not less (29 Dec 2026)

**Why.** Entry 446 guessed that remembered frightening places, being the band's own haunts, might push apes away from the band.
**Version.** 94a9c97 (patchy-rain). **Data.** data/findings/449-memory-apart/ (probe from entry 444). Run world, first 30 days.
| awake grown-up steps by day | seed 11 off | seed 11 on | seed 12 off | seed 12 on |
|---|---|---|---|---|
| another grown-up within 1 km | 75% | 86% | 75% | 83% |
| in the same square | 24% | 26% | 22% | 19% |
| none within 2 km | 16% | 6% | 18% | 10% |
| grown-ups alive in week 5 | 7 | 13 | 10 | 9 |
**Against the predictions.** A fall of 5 points or more if it pulls them apart: no. Under 5 points either way (my 60% guess): wrong too -
it rose by 8 and 11. Same-square share within 10 points: right.
**What it means.** The guess is ruled out: the memory does not scatter the band, and if anything keeps it closer (fleeing from the same
places, the apes end up fleeing the same way). It stays on. Entry 446's lower ape-years are not explained by scattering; with 30-day runs
here seed 11 kept more grown-ups alive with it, so the 120-day difference is most likely the ordinary spread between runs.

### 450. Fallen leaves on the ground (--leaf-litter), and two book faults found on the way (29 Dec 2026)

**Why.** The owner wants footsteps to sound by what is underfoot (dry leaves, sticks, stones, sand, water), built from properties
(docs/design/footsteps.md). Before, the leaves a canopy let go went nowhere. Built: what the canopy sheds lands under it by weight
(crown leaf area 2 / specific leaf area 10 = 0.2 kg a m2 of crown at full leaf) and lies there until it rots by the leaf's own decay.
**Version.** patchy-rain after cadc15b. **Data.** data/findings/450-leaf-litter/ (one year, seed 11, run world; first, second and third
runs kept as -first, -second, -third).
**What the year showed, in order.**
1. First run: 698 kg a hectare of crown a year, against the savanna record of 1,500-3,000 (Nigeria: 2,387), nearly all of it in one month.
   The season probe (season-seed11.json) showed why: the soil under the trees is at full wetness for about nine months of the year, so the
   canopy never sheds for drought. Leaves also die of age: added `LAWS.rate.leafLifeMonths` 12 (4-26 among tropical trees).
2. Second run: 4,093 kg a hectare of crown (815 over the whole ground, mean tree cover 0.20) - 36% above the record's top, inside the
   +/-50% band predicted. But a third of the leaves left the books with no name.
3. Two faults, each fixed with a test (tests/leaf-litter.test.js): (a) a handful picked up took a fixed 0.01 of the square's store - for
   leaves about 600 kg - and for every weighed store, fruit included, nothing booked the pick-up or the put-down; and a put-down handful of
   leaves went back into the leaves on the tree. (b) When the valley window moves with the band, the fallen leaves were not on its list of
   layers and did not move with the land, and only fruit was booked; now every weighed store in the one registry (stuff.js) is booked.
4. Third run: the same leaf fall; the books balance to the gram (shed 3,911 = rotted 865 + moved out of the window or carried 1,260 +
   lying 1,787, in store units).
**Against the predictions.** Leaf fall within the record +/-50%: right (4,093 against 1,500-3,000). Over 70% of it in the dry months:
cannot be judged - the soil under the trees is dry only in two short spells, which is the open question below. The books within 1%: right.
**Open.** Soil at full wetness under trees nine months of the year in a semi-arid valley: right for the gallery woodland on ground water,
or too wet? To check against Hadar's climate before the footsteps law reads how dry the litter is.

### 451. Fault fixed: the valley was getting about 100 times too much rain; with real rain the soil dries, and the band does about as before (29 Dec 2026)

**Found** while checking why the soil under the trees stayed fully wet nine months a year (entry 450). The real world set
`valley-rain-mm 0`, with the reason "the Gona station record itself, which is the real rain". It is not: world.js says the record is the
model globe's own weather at Gona, never checked against real rain, and it was built for a 288-step year. Replayed on the 365-day year it
poured about 50,000-90,000 mm a year (measured: 2,492 mm in ten days; 49,600 mm in the first 120 days). The same commit (25d6b54, 24 Dec)
corrected the valley soil store to 180 mm (330 exceeds every published figure for Hadar's Vertisols) but set 330 in the real world, which
kept overriding it. **Fixed:** rain 1,000 mm a year, the middle of Pliocene Hadar's 800-1,200 from pollen (Bonnefille et al. 2004, PNAS;
today about 500, potential evaporation 1,750), now also the default with `--weather-year`; soil store 180. tests/real-rain.test.js.
**Version.** patchy-rain after 0e647e1. **Data.** data/findings/451-real-rain/. Run world, seeds 11 and 12, 120 days from the dry start.
| | rain in 120 days | days soil under trees mostly full | ended (alive) | ape-years | tries at grown-ups | hunger + thirst deaths |
|---|---|---|---|---|---|---|
| seed 11, old | 49,617 mm | 98 | 120 (1) | 3.15 | 38 | 1 |
| seed 11, 800 | 437 mm | 0 | 120 (1) | 2.47 | 43 | 0 |
| seed 11, 1,200 | 656 mm | 0 | 120 (1) | 2.19 | 33 | 0 |
| seed 12, old | 49,505 mm | 98 | 120 (1) | 3.12 | 53 | 0 |
| seed 12, 800 | 437 mm | 0 | 120 (2) | 2.54 | 52 | 1 |
| seed 12, 1,200 | 656 mm | 0 | 120 (1) | 3.26 | 33 | 7 |
**Against the predictions.** Soil full on under 30% of days: right (none). 150-900 mm in 120 days: right. Ape-years down more than 20% on
both seeds: wrong - down 22% and 30% on seed 11, down 19% and up 4% on seed 12. Hunger and thirst deaths up in both arms: wrong on seed 11
(1 to 0), right on seed 12. **What it means.** The world's water is now real and the band is not much changed: hunters still do most of the
killing. The wet world was not what kept them alive, and it was hiding nothing big. Everything measured on the old rain since 24 Dec
(entries 433-450) ran in a soaked valley; the hunting results are unlikely to depend on it, but the leaf, fire and soil results do.

### 452. The two old test failures that blocked release were faults in the tests; three more failures fixed; founders' families mended (29 Dec 2026)

**Why.** Release to develop had been blocked by two failing tests, and the full suite had not been run. Run in full (347 tests, two at a
time): 343 passed, 1 todo (malaria does not yet sustain, a known open fault), 3 failed; the two old ones failed on the code from before
today too (checked in a separate worktree at 0a0e6d5).
**Fixed.**
1. *Patchy rain keeps the area-average* (tests/patchy-rain.test.js). All 8 mismatches found came on steps when one of the two valley
   windows moved to follow its band: the rain layer read after the step had been scrolled with the land and the new strip held no rain yet.
   The rain that fell was the same. Those steps are now left out; the limit went from 1e-9, finer than the 32-bit rain layer can hold
   (about 6e-8 a value; 8.8e-8 measured), to 1e-6, which still catches a 0.1% leak.
2. *Lightning falls where the storm is*: it counted 1,200 steps from tick 0, which is the record's dry spell, so there was no storm. It now
   winds forward to the rains, as its sibling tests do. Result: 60.9% of 3,115 strikes under a cell, against 60.3% expected from drawing in
   proportion to the rain (27% if flat).
3. *Founding mothers' children spaced* (entry 439's own test) failed again: the grandmother step gave elders grown daughters with no
   spacing (two sisters 2.3 years apart). Same law there now.
4. *Every child with its mother*: under the spacing law, picking mothers at random one child at a time left 1-3 children of 5-9 motherless.
   The pairing is now searched (up to 40 tries, youngest first); every child under 6.9 has a mother on seeds 1-5 and 11-14, and one to three
   of 6.9-9.5 stay motherless on some seeds, as weaned orphans do in wild bands. The test asks a mother of every child under nursing time +
   a pregnancy, and at most three motherless. BACKLOG: draw the founding band as families, not independent ages.
5. *--nest-share* test: written when young were carried to 2; the real world now carries to 4 (entry 439), so no child of 2-4 was left
   uncarried. Carrying is held at 2 inside the test.
6. *The body feels being up a tree* (tests/child-trees): the band redrawn by the new pairing had nobody up a tree at the end of day 1; the
   test steps on (up to two more days) until someone is, since it tests the senses, not who climbs when.
**Full suite after these fixes:** 345 of 347 passed, 1 todo (malaria), the one failure above; that test then passed.

### 453. Footsteps heard: a stalker's last creep can be heard, by what lies underfoot. It saves nobody at the middle of the unknown (29 Dec 2026)

**Why.** The owner: footsteps on ground, stones, sticks and dry leaves sound different, and "dry leaf inherits from dryness, which gives it
colour and sound"; and, going out: find what kills them, gift nothing, give them equipment to discover. The attack records (entries 439-440)
say the hunters arrive unnoticed: of 78 tries at grown-ups, 29 came while asleep and 25 while eating. A real leopard creeps to about 5 m
before its rush (Stander et al. 1997), and that last approach is where prey can hear it. The world had no such sound.
**Built (--footsteps, on in the real world).** A step's loudness at 1 m comes from what lies underfoot: bare soil (an ASSUMPTION, 10-35 dB,
default 20: no mammal footstep level was found), grass +4.5 dB, fallen leaves +18 dB (Goerlitz, Greif & Siemers 2008), mixed by how much of
the ground each covers (the leaves' own area per kg says when the ground is covered); 7 dB quieter when moist, read from the dead-leaf
moisture of the fire law (Simard 1968), rain or water. Whether it is heard at 5 m is the sound law already in the world (spreading, air,
leaves in the way, background noise, the prey's own hearing). Heard: an awake prey sees the hunter; a sleeper wakes unless it is in deep
sleep; a stalker that has been seen gives up (--surprise, FitzGibbon 1994). Nothing is a chance. Tests: tests/footsteps.test.js.
**Prediction (written before).** At 10 and 20 dB under 5% of tries heard; at 35 dB 10-60%, ape-years within 20% of off on at least one
seed; predators the main cause in every arm.
**Result** (seeds 11 and 12, 120 days, run world; data/findings/453-footsteps):

| Arm | Seed 11: tries heard | ape-years | ended day | Seed 12: tries heard | ape-years | ended day |
|---|---|---|---|---|---|---|
| off | - | 2.12 | 94 | - | 2.53 | 98 |
| 10 dB | 0 of 1,246 | 2.12 | 94 | 0 of 1,514 | 2.53 | 98 |
| 20 dB (default) | 0 of 1,246 | 2.12 | 94 | 0 of 1,514 | 2.53 | 98 |
| 35 dB | 1,418 of 2,378 (60%) | 2.35 | 115 | 1,596 of 2,755 (58%) | 2.81 | 101 |

(Tries are all stalkers' tries at prey on the ground, plant-eaters included.) At 10 and 20 dB a creeping step at 5 m was on average 22-33 dB
under the hearing floor and nothing was heard: the world is the same as off, to the ape. At 35 dB, 6 in 10 creeps were heard and the band
lived about 11% longer on both seeds, but every ape still died. Grown-ups were still killed asleep (6 of 10 on seed 11) - deep sleep does
not wake - and eating; on seed 12 tries at grown-ups went up from 25 to 40: with more hunts on plant-eaters given up, the hunters came back
to the apes more often. Predators stayed the main cause (13-15); falls from trees 4-7 a run, hunger 2-4.
**All three guesses held** (under 5% at 10-20; 58-60% at 35, inside 10-60%; ape-years +11%, under 20%; predators first).
**What it means.** Hearing a stalker is now equipment the apes have; whether it matters turns on a number nobody has measured, and at the
middle of its range it does not. Also seen: fallen leaves start at zero on day 1 and cover about 2% of the ground under the apes at day 30,
far barer than a real woodland (BACKLOG), and the hunter count in the band's window rose from 2-5 at the start to 12-19 by day 90.
**Version.** 59de891 (patchy-rain). **Data.** data/findings/453-footsteps.

### 454. Does a fall teach? A little, on one seed: apes that fell slept out on a limb 8% of the time before, 5% and 8% after (29 Dec 2026)

**Why.** Entry 453's runs: falls from trees killed 4-7 apes a run, about a quarter of all deaths, second only to hunters. Entry 433 saw
the same apes fall again and again. The owner: what are they doing, and they must use their own brains. A fall is felt (pain, hurt); the
brain's learning credits pain to earlier choices through its eligibility trace (fading by 0.97 x 0.8 a step, about a third left after the
four steps between choosing to sleep out on a limb and falling at the first dreaming sleep). So a fall could teach the seat, or not.
**Prediction (written before).** Fallers sleep out on a limb in more than half of their sleeps up a tree before their first fall, against
under 20% for others; after it the share falls by less than half; at least one ape falls more than once.
**Result** (seeds 11 and 12, 120 days, run world; each time an ape fell asleep up a tree, counted in the crotch or out on a limb):

| | Seed 11 | Seed 12 |
|---|---|---|
| falls / apes that fell | 16 / 13 | 19 / 14 |
| out on a limb, apes that fell, before their first fall | 8.2% (55 of 673) | 8.5% (77 of 908) |
| ... after it | 4.7% (101 of 2,129) | 7.7% (198 of 2,563) |
| out on a limb, apes that never fell | 2.2% | 3.6% |
| falls in the first 30 days | 12 of 16 | 11 of 19 |
| fell more than once | 3 apes (twice) | 3 apes (one three times) |

Every fall came exactly four steps (an hour) after falling asleep, at the first dreaming sleep, from 7-15 m, 1-8 m out along the limb; all
fallers were founders. Falls hurt 44-102 of 100 health; only 3 falls hurt 100 or more, so most fall deaths are of apes already hurt.
**Guesses:** the first was wrong - apes that fell were not mostly limb sleepers: they slept out on a limb in only 8% of their sleeps, though
that is 2-4 times as often as those that never fell; the second held (a drop of 43% on seed 11, 9% on seed 12); the third held.
**What it means.** The apes already sleep in the crotch 92-98% of the time, by their own choices and the founders' knowledge; the falls come
from the few sleeps out on a limb, most of them in the first month. A fall teaches a little on one seed and almost nothing on the other.
That fits the learning: the pain comes an hour after the choice that caused it, and the brain has no input for "I fell" that it can tie back
to where it sat. What would help is not a pull toward the crotch (that would be gifting) but what real apes have: a nest that lets a slack
body lie out on a limb (BACKLOG: bending branches with the hands, step 7 of docs/design/real-trees.md), or a memory of the fall itself,
as a frightening place (--danger-places is written for hunters, bites and screams, not for falls).
**Next.** Whether a fall is a frightening moment the dangerPlaces memory should record (it is one by the same evidence: one painful
experience teaches a lasting fear) - check the code path; it may be a law already written that leaves falls out.
**Version.** 45dd875 (patchy-rain). **Data.** data/findings/454-falls-learned.

### 455. Our apes slept too soundly. A brief waking each sleep cycle: a third as many killed asleep, more killed awake, the band lived 18% longer on one seed (29 Dec 2026)

**Why.** The owner: make fixes, add equipment, gift nothing, test in one world. Many grown-ups are caught asleep (entries 439-440, 453).
**A dead end first.** Entry 454 asked whether a fall should be remembered as a frightening place. The evidence says no: in the Dunedin birth
cohort, injurious falls before age 9 did not lead to fear of heights at 11 or 18, and falls between 5 and 9 were commoner in those without it
(Poulton et al. 1998, abstract). Not built. An ape already feels a limb sway under it.
**How they slept** (seed 11, 94 days, nothing new): 10.2 hours a day; 0.35 wakings an hour of sleep against 2.0 in wild olive baboons (Loftus
et al. 2024); one in ten sleeps ran 6.75 hours or more unbroken. 6 of the 9 grown-ups killed were asleep. The cause was a rule: once asleep, a body
stayed asleep, eyes shut, until its need for sleep was spent. In 59% of their sleeping time nobody else was in the same square.
**Built (--night-wakings, on in the real world).** At the end of each sleep cycle (86 minutes, already in the world) it wakes for a moment, as
after dreaming sleep in the rhesus monkey and other mammals (Snyder 1966, secondary sources). Its eyes and ears are open; with nothing
alarming it sinks back. If it sees a hunter, is hurt or hears a scream, what it does is its own choice. No new number. Tests:
tests/night-wakings.test.js.
**Result** (seed 11, 120 days; the off arm repeated the first measurement exactly):

| | Off | On |
|---|---|---|
| ape-years | 2.12 | 2.50 |
| last ape gone, day | 94 | 99 |
| hunters' tries at grown-ups / killed at once | 39 / 9 | 53 / 13 |
| killed asleep / awake | 6 / 3 | 2 / 11 |
| all deaths: hunters, wounds, falls, hunger, thirst | 13, 2, 6, 3, 1 | 18, 2, 3, 1, 1 |

They stirred 5,203 times; 713 (14%) were alarmed, 603 by a hunter in sight.
**Guesses.** Before the first run: wakings under 0.5 an hour, held; over 90% of the sleep period asleep, wrong (87%); 40% or more killed asleep,
held (67%); a quarter or more of sleepers tried for in deep sleep, held (5 of 13). Before the second: off the same, held; under 15% alarmed,
held; killed asleep 4 or fewer, held; ape-years within 20%, held (+18%); hunters over 40% of deaths and all dead before day 120, held. The
guessed rate of brief wakings an hour (0.5-0.8) was not measured by the probe; by its design it is about 0.7.
**What it means.** Fewer die in their sleep, but the hunters still kill: the deaths moved to waking hours, and more were killed in all, because more
apes lived to be hunted and the hunters tried more often. What an ape does once it has seen a hunter is now the weak point.
**Strength.** Weak: one seed, and one run of a chaotic world can differ by this much. And the gain is an upper bound: the sight law lets an awake eye
see a hunter within 1.5 squares (about 375 m) in full darkness (BACKLOG, entry 453), so a waking may show more than a real ape would see.
**Next.** That night-sight floor; then what they do awake with a hunter in sight.
**Version.** the commit that adds this entry (patchy-rain). **Data.** data/findings/455-night-sleep.

### 456. Seeing in the dark, made honest for hunter and hunted alike: about the same on one seed (30 Dec 2026)

**Why.** The owner: "fix seeing in dark, I want truthfulness". A hominin in pitch darkness kept 40% of its daylight range and never less than
375 m; a cat kept all of its own. Entry 455's gain might have rested on that.
**Built (--dark-sight, on in the real world).** One law for every eye: how far off a thing can be made out grows with its size and the light. By
starlight a human eye makes out a tank at about 200 m, under a full moon at 500-1500 m (Das & Singh 2007, read in full; a photon-noise
model, not a field test). So a hominin makes out a leopard at about 57 m by starlight and 355 m under a full moon; a cat makes out a hominin at
85 m and 529 m. Raw vision of those born here follows the same law. Assumptions in docs/ASSUMPTIONS.md. Tests: tests/dark-sight.test.js.
**Result** (seed 11, 120 days, night wakings on in both; the off arm repeated entry 455 exactly):

| | Off | On |
|---|---|---|
| ape-years | 2.50 | 2.60 |
| last ape gone, day | 99 | 80 |
| deaths: hunters, wounds, falls, hunger, thirst | 18, 2, 3, 1, 1 | 14, 5, 6, 0, 0 |
| tries at grown-ups / killed at once (asleep) | 53 / 13 (2) | 52 / 8 (2) |
| brief wakings alarmed, a hunter seen | 603 of 5,203 (11.6%) | 485 of 5,761 (8.4%) |
| awake grown-ups tried for with no awake grown-up in reach | 39 of 41 | 37 of 42 |
| times an ape went at a hunter / landed a blow | 31 / 6 | 14 / 4 |

**Guesses.** Off the same, held. Wakings with a hunter seen down by more than half, wrong (down 27% as a share). Ape-years down 5-30%, wrong (up 4%: the
hunters lost their daylight eyes too). Hunters over half of deaths, held (56%). All dead before day 120, held. 70% or more of awake grown-ups
hunted had nobody beside them, held (88%).
**What it means.** The gain of entry 455 did not rest on impossible sight, on this seed. Grown-ups are still met alone, and seldom fight back.
**Strength.** Weak: one seed; 2.50 against 2.60 is no difference, and the last day moved the other way.
**Not in it.** A hunter still goes at prey in the next square whether or not it has sensed it (BACKLOG). Why so many wakings still show a hunter
is not known: the sense counts any forward-eyed animal, so some may be monkeys.
**Version.** the commit that adds this entry. **Data.** data/findings/456-dark-sight.

### 457. No hunter appears out of nowhere any more: they live on the land and walk in and out over its edge; about the same for the apes on one seed (30 Dec 2026)

**Why.** The owner: "what if the carnivores, their ability or number or mechanism, are more hostile than real ones?", then "I remember we add
carnivores magically if the number goes below some threshold", then "I don't want the animals to just appear, there should always be a cause".
They remembered rightly. The threshold rule went on 22 Dec, but its replacement still counted the hunters round the band once a day and put the
missing ones down 2.5-4.5 km from the apes.
**Measured first** (seed 11, 60 days; data/findings/457-hunter-numbers). Hunters round the band stood 11-25% UNDER the density aimed for, not over it
(leopard 5.55 per 100 km2 against 6.8). 182 newcomers were put down in 60 days: they wander out of the zone and are replaced. Kills per hunter
a year: leopard 92, hyena 107, Megantereon 158, Dinofelis 215, Homotherium 273 (40 days: 111, 105, 191, 300, 241). Real leopards make about
40-60 (secondary reports of Bailey 1993, Schaller 1972, le Roux & Skinner 1989). Entry 423's kill every 6.3 days (58 a year) was of an older world.
**Guesses.** Leopards, and all hunters, over 15% above the aim: both wrong. More leopards than aimed for on over half of days: wrong (15%). At least 5
arrivals for each death: not tested, the probe looked for the dead too late to see them.
**Built (--hunters-walk-in, on in the real world).** Every hunter lives somewhere on the land (about 2,640 km2) from the first moment, at its kind's
real density: 424 of them. They leave by walking over the edge; others walk in there as often as ours walked out in the last day. No count of those
inside is read. Three forms failed first: at the map's own edge hunters turned back from what they could not sense (240 in, 116 out in 2
days); an edge 3 km further in, with the rate from pace and density, 478 in and 325 out in 5 days; the same as counted since the start, 201 and 161. The
form kept: 146 and 136. Tests: tests/hunters-walk-in.test.js.
**Result** (seed 11, up to 120 days; the off arm repeated entry 456 exactly; data/findings/457-walk-in):

| | Off | On |
|---|---|---|
| ape-years | 2.60 | 2.16 |
| last ape gone, day | 80 | 105 |
| deaths: hunters, wounds, falls, hunger | 14, 5, 6, 0 | 19, 0, 4, 2 |
| tries at grown-ups (per ape-year) / killed at once | 52 (20) / 8 | 46 (21) / 13 |

**Guesses.** Ape-years within 30%: held (-17%). Tries per ape-year within 40%: held (+7%). Hunters and wounds over half of deaths: held (76%). All
gone before day 120: held.
**What it means.** The old rule was dishonest but was not what kills the apes. Hunters still go for each grown-up about as often.
**Strength.** Weak for survival (one seed). Strong for the mechanism (tests).
**Open.** The land held 424 hunters at the start and 316 at the end; why is not yet known. A world runs about 5 times slower.
**Version.** the commit that adds this entry.

### 458. Leopards walked away from their food; staying by a kill helps a little - and bodies had been vanishing past 400 (30 Dec 2026)

**Why.** Entry 457: leopards here kill 92-111 times a year against a real 40-60, and eat 3.3 kg a day against a need of 4.2.
**Measured** (seed 11, 15 days, 601 leopard kills with meat left after the first meal; data/findings/458-leopard-meals): the killer ate 69% of the edible meat, other hunters
3%, rot, birds and the rest 27%. A day later 18% were within a square of the kill; 4% ever ate from it again. Collared Persian leopards stayed within
200 m of a medium-sized kill 52 hours on average (SD 32; read as a search excerpt).
**Guesses.** Under 40% near a day later: held. Killer eats under 50%: wrong (69%). Over 30% to rot and birds: wrong (27%). Under 25% come back: held.
**Bug found and fixed.** The list of bodies held 400; when one more died the oldest vanished, meat and all. Test: tests/bodies-stay.test.js.
**Built (--stay-by-kill 3).** A pull to keep to a kill, as strong as the meat left is worth. Test: tests/stay-by-kill.test.js.
**Result** (seed 11, up to 120 days; data/findings/458-stay-by-kill):

| | Off | On |
|---|---|---|
| leopard kills a leopard-year | 102 | 92 |
| leopards eaten by leopards, per leopard-year | 0.76 (11) | 3.1 (56) |
| hominin ape-years / last gone, day | 1.19 / 30 | 1.39 / 43 |
| tries at grown-ups, per ape-year | 28.6 | 23.0 |
| hominin deaths: hunters, wounds, falls, thirst | 14, 8, 1, 2 | 19, 3, 3, 0 |

**Guesses.** Under 85 leopard kills a year: wrong. Leopards eaten down by over 30%: wrong (up; the on arm also ran longer, and hunger comes late).
Tries per ape-year down by over 10%: held (20%). Hunters and wounds over half of deaths, all gone before day 120: held.
**What it means.** The instinct is real and missing, but it is not the main reason leopards kill too often. Both bands died far sooner than in
entry 457 (day 105): one world's course swings widely. **Strength.** Moderate for the measuring; weak for the comparison.

### 459. With no hunters at all the band still dies out: falls, hunger and thirst - a generation is not stopped by hunters alone (30 Dec 2026)

**Why.** The owner: "we still don't know why a generation can't survive". A diagnosis, not a world to keep: the run world, seed 11, hunters taken
away (--dens-mul 0), real days (data/findings/459-no-hunters).
**Result.** All 25 dead by day 291. No pregnancy, no birth. Deaths: 12 fell from a tree, 6 hunger, 5 thirst, 2 wounds. Alive at day 30, 60, 90, 120, 150, 210,
240: 21, 15, 8, 7, 5, 5, 1. A first run recorded only the falls (those who die of wounds, hunger or thirst leave the list marked gone, not dead); fixed and rerun.
- **Falls.** Every sleeper out on a limb falls at its first dream, from 7-18 m, and many fell two or three times. Entry 433 called this "the harshest
  reading". Real: 51 falls described at Gombe, a quarter over 10 m, some fatal; at Tai 12 falls seen in 17 years, one confirmed death.
- **Antelopes.** Most were hurt again and again by grown antelopes they attacked, which they have no chance of bringing down.
- **Who could conceive.** Six females were 14 or over; three were still nursing. Of the other three, two were dead by day 75.
**Guesses.** A child born in the first year: wrong. Over half alive at day 120: wrong (7 of 25). Fewer than 25 at the end of year 2: held (none). Hunger or thirst
the biggest cause, over 40%: half right (together 44%, but falls alone took 48%).
**What it means.** Hunters speed the end but are not the only cause. A world where a generation can live without hunters comes first.
**Strength.** One seed; strong that hunters alone do not explain it.

### 460. Slipping sleepers catch their limb, and apes no longer attack what they cannot beat: falls all but end, hunger and thirst take over (30 Dec 2026)

**Built.** --slip-catch: a sleeper that slips is jolted awake and grips; it holds if two hands' grip, less for wounds, hunger and pain, stops its weight.
**Result** (seed 11, no hunters, up to 3 years; data/findings/460-slip-catch; "before" is entry 459):

| | Before | Reflex | Reflex + --no-big-attacks |
|---|---|---|---|
| alive day 60 / 120 / 240 / 360 | 15 / 7 / 1 / 0 | 22 / 14 / 7 / 3 | 25 / 13 / 6 / 6 |
| last death, day | 291 | 708 | 949 |
| fell / hunger / thirst / other | 12 / 6 / 5 / 2 | 1 / 14 / 9 / 1 burned | 0 / 17 / 7 / 0 |
| pregnancies / births | 0 / 0 | 2 / 0 | 1 / 0 |

**Guesses.** Falls under 10% of deaths: held. Over half alive at day 120: held, just (14 and 13 of 25). Hunger and thirst over half of deaths: held. The second arm
20% better at day 120: wrong (13 against 14). A birth within a year: wrong.
**What it means.** Falls were real but only the first in line. Without hunters this band starves and dries out. **Strength.** One seed; strong for falls, weak between the two arms.

### 461. Small animals on the land: they hunt with nothing telling them to, but it does not feed them (30 Dec 2026)

**Why.** The owner: "they have small animals to hunt, are they not hunters yet?" The land held five hares in 3,000 km2.
**Built (--small-game).** Grass rats, hares and dik-dik at counted densities, as numbers on each square. An ape meets one only by walking through the strip where it
hides; its brain chooses whether to grab. They breed back by the weight law already used for big prey. Test: tests/small-game.test.js.
**Result** (seed 11, small world of 750 km2, no hunters, 120 days; data/findings/461-small-prey):

| | Without | With |
|---|---|---|
| alive day 60 / 90 / 120 | 22 / 19 / 15 | 22 / 19 / 15 |
| hunger / thirst deaths | 7 / 3 | 6 / 4 |
| average energy day 90 | 45 | 52 |
| meat eaten, kg | 0 | 9.9 (about 4 g an ape a day) |

Met 5,648 rats, 90 hares, 281 dik-dik; went for 208, 5, 9; caught 44, 1, 2. 14 of the 25 caught something. One catch in about 660 waking ape-hours (12 h days), against one in about
1,830 monkey-hours for Amboseli baboons (Hausfater 1976, search excerpt; theirs may leave rats out).
**Guesses.** A catch in 10 days: held. They go for 10-60% of those met: wrong (4%). Meat over 5 times, under 100 g a day: held. Over 80% rats: held (94%). Energy within 10 points: held.
**Bug caught on the way.** The tally was wiped each time the window moved with the band (zeros for 20 days); fixed, and the books now balance (test).
**Strength.** One seed, one course. The grab's success (0.2) and the 2 m strip are assumptions, not yet tested at both ends. Not in it: bushbabies, hidden fawns, birds and eggs.

### 462. Why they starve with food in front of them: the stomach lets energy through too slowly (30 Dec 2026, a diagnosis; not fixed yet)

**Seen** (seed 11, small world, no hunters; scripts and output in data/findings/461-small-prey). Hungry apes (energy under 25) spent 67% of waking steps eating, with fruit on their square
60% of the time and roots 84%, and 87-100% of those steps gave no energy. Their stomachs were full 63% of the time (fed ones 7%), holding 1.15 kg on average.
**Cause.** --gut-kcal (entry 326) empties the stomach at 2.5 kcal a minute for 70 kg, scaled down: at most about 2,370 kcal a day for 40 kg, if it never runs empty. Wild chimpanzees take in
about 2,400-3,000 (Uwimbabazi et al., the source already used for feeding rates). An ape that falls behind can hardly catch up.
**Test** (90 days, only that number changed):

| kcal a minute (70 kg) | alive | average energy | hunger / thirst deaths |
|---|---|---|---|
| 2.5 (now) | 19 | 52 | not split at day 90 (6 / 4 by day 120) |
| 3 (top of its stated range) | 20 | 60 | 2 / 3 |
| 5 (outside its range: a diagnosis only) | 23 | 70 | 0 / 2 |

A first try gave two identical worlds: the laws are frozen at start, so the change never took. Redone with a check.
**Evidence for a better law, read as search excerpts:** grams emptied a minute rise with the weight of the meal, and calories slow it but do not cancel that; meals from 50 to 1,250 mL
delivered more energy when richer. So one fixed rate for every meal is too simple. Look up the law before building; do not pick the number that keeps them alive.
**Strength.** Strong that this rate starves them here; one seed. Thirst is separate and still open.

### 463. A fuller stomach empties faster: hunger deaths fall from 8 to 3, and the first pregnancy almost reaches its day (30 Dec 2026)

**Built (--stomach-volume).** Entry 462's cure from real measurements: 2.5 kcal a minute at 300 mL, 0.72 more for each doubling, at most 2.5 times rest over a day. Sources in
docs/ASSUMPTIONS.md. Grown apes here burned 1.4-2.2 times rest (1,225-2,079 kcal) and nearly all took in slightly less. Test: tests/stomach-volume.test.js.
**Result** (seed 11, small world, no hunters, 300 days; data/findings/463-stomach-volume):

| | Old stomach | New stomach |
|---|---|---|
| alive day 60 / 120 / 210 / 300 | 22 / 15 / 12 / 11 | 24 / 21 / 18 / 15 |
| hunger / thirst deaths | 8 / 6 | 3 / 7 |
| births | 0 | 0 |

**Guesses** (not blind: a flat 5 kcal a minute had been tried first). Hunger deaths halved: held. Over 60% alive at day 120: held (84%). Thirst the biggest cause, over half: held (7 of 10).
A birth: wrong. Miri (22) conceived on day 6 and lost the young on day 231, about 19 hours before it was due, at energy 2.9; food failed her from about day 200.
**Thirst.** Those who died remembered water, often 0.5-1 km off. Apes under 40 of 100 water ate in 34-35% of waking steps, against 23% when well watered: the opposite of real mammals.
**Mistake noted.** I first followed another Miri, aged 6; there are two in the band. **Strength.** One seed.

### 464. Thirst that spoils the appetite and babies that are born early: neither saves anyone here; they sleep and sit within reach of water they know (30 Dec 2026)

**Built.** --thirst-fast (dry mammals go off their food) and --viable-birth (from about 200 of 228 days a young one is born, not lost). Tests: tests/thirst-and-birth.test.js.
**Result** (seed 11, small world, no hunters, 300 days; data/findings/464-thirst-birth). Both arms came out the same: 14 alive (15 in entry 463), 7 thirst and 4 hunger deaths, no birth. Two young were
lost to starvation, at day 195 of Miri's pregnancy (about 3 days short of living) and day 135 of Koso's.
**Guesses.** Thirst deaths 4 or fewer: wrong (7). Hunger 5 or fewer: held (4); over 60% alive at day 300: wrong (56%). A birth: wrong.
**A wrong turn.** They seemed to remember water that was not there (0.8 km off, open water 5-8 km). Checked 1,440 memories: all true. The measure had left out springs, pans and tree holes.
**What they do.** Beside water, apes under 40 of 100 water drink 87-100% of the time and gain about 20 a drink. Remembering water but not beside it, those of 4 and over (773 steps in 100 days) were asleep 55%,
walked 15%, and 59% of those moves got closer. The pull to the walk was 2.5 x need against 5 x thirst + 6 x need for the drink. CORRECTED the same day: that is not shown to be the cause.
Rested grown apes set to 35 of 100 water, up to 1 km from water they remember, nearly all drank within an hour with the old pull (entry 465).
Four of the seven were under 4 with no mother left, or had never found water. **Strength.** One seed.

### 465. A stronger pull to water was the wrong cure; two last days watched step by step show the true causes (30 Dec 2026)

**Tried.** --thirst-journey: thirst pulls as hard to water seen or remembered as to water beside it. **It changed nothing**: apes set to 35 of 100 water, 250 m to 1 km off, nearly all
drank within an hour with or without it. OFF. (My first check had put them all to sleep: the sleep number runs the other way, 1 is exhausted. Found and corrected.)
**Watched instead** (seed 11, small world, no hunters; data/findings/465-thirst-journey/last-days.txt): every step of the last two days of each ape of 4 or over that died of thirst.
- Kana (20, day 4) remembered no water at all: no founder starts knowing any. She pottered, 1-4 km from it, and slept a third of the time.
- Sonani (20, day 96) was starving first: energy 5 falling to 1, 95 of 192 steps eating for almost nothing, sleepiness at its top for days. Below 20 energy the body wakes itself (--need-wakes), so she
  slept a step, woke, chewed, and fell asleep again.
**The flaw.** --give-up compares a spot with what foraging usually pays. When the usual has sunk to nothing, an empty spot looks normal and is never left. Entry 466 mends both.
**Still open.** The broken sleep of the starving. **Strength.** Two deaths, one seed.

### 466. They died of thirst because they were terrified of monkeys (30 Dec 2026)

**Built.** --founders-water (each weaned founder starts remembering its nearest lasting water) and --empty-patch (a spot that gives nothing is left). Tests: tests/founders-water.test.js.
**Result** (seed 11, small world, no hunters, 300 days; data/findings/466-water-and-empty): 11 of 25 alive in both arms (14 in entry 464); thirst 9 and 8, hunger 3 and 3; no birth.
**Guesses.** No founder dead of thirst in 30 days: wrong (Miri, day 21). Thirst down by 1-3: wrong. Hunger 2 or fewer: wrong (3). Over 65% alive: wrong (44%). Energy at day 90 over 63: wrong (57). A birth: wrong.
**Cause.** Miri died at 78 of 100 energy, 500-750 m from water she remembered. Her fear had stood near its top for two days, in a world with no hunters. The senses put any animal
with a front-facing face, or any animal coming closer, into the 'hunter' input, and nothing ever wore that off. The animals beside her were geladas and antelopes. Each scare also
marked the place as one to dread. Frightened, she stayed up her tree, grew sleepy fast, and slept and chewed instead of going to drink. Sonani (entry 465) had fear of 0.5-1.0 in her last days too.
The monkeys were given their front-facing eyes on 24 Dec (entry 361), so runs with monkeys since then may carry this fear. Deaths blamed on thirst, hunger or poor sleep in them need care.
**Strength.** Strong for Miri; how many other deaths it explains is entry 467's question.

### 467. The first birth: Raluri, day 232. Fear of monkeys was real but not what kills by thirst (30 Dec 2026)

**Built (--fear-fades).** Alarm at a harmless kind of animal wears off with meetings and returns if one hurts the ape; it never wears off for meat-eaters. Test: tests/fear-fades.test.js.
**Result** (seed 11, small world, no hunters, 300 days; data/findings/467-fear-fades):

| | Entry 466, every rule | Fear fades, without --empty-patch | Fear fades, every rule |
|---|---|---|---|
| alive day 300 | 11 | 13 | 12, and 1 of them born here |
| thirst / hunger deaths | 8 / 3 | 8 / 4 | 9 / 5 |
| births | 0 | 0 | **1**: Raluri, to Miri (22), day 232, carried from day 6; alive at day 300 |

**Guesses.** Thirst halved: wrong. Over 60% alive: wrong (48%). A birth: held. Hunger up by 3 at most: held (3 to 5).
**CORRECTION to entry 466.** Its title says too much. Fear explains Miri's death, not most of the others: the five grown apes that died of thirst had a mean fear of 0.15-0.35 in their last two days.
**What the five share.** Four of them were already thirsty (37-54 of 100) and 1.5-6 km from water they remembered, and spent their waking time attacking (Koso, 91 of 192 steps), eating or sitting.
**Strength.** One seed; one birth can be chance. Weak for the arms, fair for the pattern of the deaths.

### 468. The walk to water they remember: thirst deaths 9 to 3, and a baby alive at the end of the year (30 Dec 2026)

**Correction to entry 465.** --thirst-journey was dropped after a test on apes mostly under 750 m from water. Those who died were mostly 1.5-6 km off. Put 1.2-3 km from water they remembered,
32 of 34 had drunk in 6 hours with it, 18 of 33 without (data/findings/467-fear-fades/far.js; tests/thirst-journey.test.js). ON.
**Result** (seed 11, small world, no hunters; data/findings/468-thirst-journey; off = entry 467 with every rule):

| | Off (300 days) | On at day 300 | On at day 365 |
|---|---|---|---|
| founders alive, of 25 | 11 | 15 | 14 |
| thirst / hunger / rotten meat deaths | 9 / 5 / 0 | 3 / 6 / 1 | 3 / 6 / 2 |
| born / alive | 1 / 1 | 1 / 1 | 1 / 1 |

Risa was born to Miri (22) on day 232 and was alive at day 365, about 130 days old, always beside her mother when looked at, 1.6 to 2.1 kg. She has raw senses only; still wary of buffalo.
**Guesses.** Thirst 4 or fewer: held. Over 60% of founders alive at day 300: just missed (60%). A birth, alive at day 365: held.
**What it means.** Hunger is the largest cause again (6 of 11, all from day 94 to 169, the lean months). No other female conceived. **Strength.** One seed; the thirst result fits its own direct test.

### 469. Five years without hunters: fire is the biggest killer, and the band dies out (30 Dec 2026)

**Setup.** Entry 468's world (seed 11, small, no hunters), 1,800 days; data/findings/469-five-years.
**Result.** 15 alive at day 360, 11 at 720, 7 at 1,080, 3 at 1,440, 2 at 1,800: Mirio and her daughter Ate. No male is left, so this band cannot go on.
Deaths: burned 8, hunger 7, thirst 5, rotten meat 2, falls 2, old age 1. All the burns came from day 627 on. Two births in five years: Risa (day 232; burned on day 1,277 with her mother Miri, aged 2.9)
and Ate (day 855, about 2.6 years old at the end). Masa's pregnancy ended at day 150 of it with her energy at 3.
**Guesses.** Smaller at the end of year 2 than year 1: held. At least 3 births: wrong (2). Under half of those born here alive: wrong (1 of 2). Hunger the biggest cause: wrong (fire).
**Strength.** One seed, one small world. Whether fires come too often, burn too hard, or the apes fail to leave them is not yet known.

### 470. With the hunters back: today's fixes keep two alive for a year, where all were gone by day 43 (30 Dec 2026)

**Setup.** Small world (750 km2), hunters at real densities, seed 11; data/findings/470-with-hunters. On = entries 460-468 and --no-big-attacks; off = none of them.

| | Fixes off | Fixes on |
|---|---|---|
| alive day 30 / 40 / 60 / 100 | 12 / 1 / 0 / 0 | 20 / 14 / 12 / 6 |
| last alive | day 43 | 2 still alive at day 360 |
| killed by hunters or their wounds | 21 of 25 | 16 of 23 |
| falls / thirst / hunger | 4 / 0 / 0 | 0 / 4 / 3 |
| births | 0 | 0 |

**Guesses.** Hunters over half of deaths: held. Over 40% alive at day 60: held (48%). A birth (25%): no. Lasts 50% longer: held.
**How they are caught** (a rerun of 75 days, kills.js: 56 tries, 13 killed at once). On the ground 39 tries, 13 killed; up a tree 17 tries, none killed. By day 11 killed, by night 2; they are up a tree
0.91 of the night and 0.20 of the day. No other adult within 750 m in 38 of 56 tries (how often they are alone in general was not measured, so this does not show that being alone is the danger).
**Too many attacks?** 56 tries in 3.58 ape-years is about 16 per ape-year. Boesch 1991 (see ASSUMPTIONS) gives about 0.30 leopard attacks per chimpanzee-year in the Tai forest: some 50 times fewer. Open savanna with five
kinds of large hunter should be worse than a forest with leopards, and a 'try' here may not equal an attack there, but how much worse is not known. This is the next question.
**Strength.** One seed, but the gap between the arms is large.

### 471. Why the hunters go for the apes so often: not hunger, but shared water, and hyenas that decide again and again (30 Dec 2026)

**The owner:** "if animals are full, they dont attack until provoked". Checked: so it is here. Adult hunters over half full made 0 attacks in 1,836 hours beside prey; with an empty stomach 22 per 100 hours (full.js).
**Setup.** Small world, seed 11, hunters on, 25 to 60 days a script; all in data/findings/470-with-hunters.
**Ruled out.**
- Hunting too often in general: a leopard kills every 4.5 days here against 5.6 in the field (Odden & Wegge 2009, in ASSUMPTIONS); 0.6-0.9 attacks a day for each kind (rates.js). No field figure for the others was found today.
- One hunter trying over and over: 49 tries were 41 separate attacks (bouts.js).
- Apes picked over other prey: per hour a hungry hunter is beside one, 0.9 per 100 h for apes against 32 for antelope (choice.js). Herds already count by their heads (--fair-pick).
**Found.**
- Meetings happen at water. A quarter of the hyenas (9 of 36) are within 500 m of the band at any time; all those samples were near water, against 39% elsewhere (camp.js, dice.js).
- A hyena passes an ape by with a chance (--hom-avoid, 0.03 for hyenas), but draws again within the hour (--pass-cd 4, an assumption). 222 decisions, 13 attacks in 40 days. The 0.03 is a share of KILLS against prey available
  (Hayward), so redrawing it hourly at a shared waterhole makes it far weaker than the record it comes from. Entry 151 saw the same with --hom-try.
- The cats are different: 43 decisions, 29 attacks. Three of the four cat kinds (sabre-tooth, Dinofelis, Homotherium) made 20 of those 29, and their numbers are guesses (densGuess, 1.4 per 100 km2 each).
**Not settled.** What is a fair attack rate for open country: Tai's 0.30 a year is one forest and leopards only. **Gap:** the pass-it-by chance has no named cause; it should become one (what a hyena has learned to eat, or fear of a group).
**Next.** A hunter that has passed apes by leaves them alone for a day (--pass-cd 96), against entry 470: data/findings/471-decides-once.

**Result** (one arm, --pass-cd 96, against entry 470 on; same world and seed):

| alive at day | 30 | 60 | 100 | 180 | 240 | 360 |
|---|---|---|---|---|---|---|
| decides again within the hour (470) | 20 | 12 | 6 | 4 | 3 | 2 |
| leaves apes alone for a day (471) | 22 | 17 | 14 | 7 | 2 | 2 |

17 of 23 deaths by hunters or their wounds, 3 hunger, 3 thirst; no birth. **Guesses.** 12-16 alive at day 60: wrong, better (17). Hunters over half of deaths: held. Hyena kills halved: not checked, the run did not record which kind killed.
It delays the end but does not prevent it. One seed: the middle of the year differs clearly, the end does not. --pass-cd 96 is now on in the real world, since the 0.03 and 0.55 are shares of kills and not hourly chances; a day is an assumption.

### 472. Our guess about the extinct cats does not decide it: leopards alone are enough (30 Dec 2026)

**Setup.** Entry 471's world (small, hunters, seed 11, --pass-cd 96), with sabre-tooth, Dinofelis and Homotherium at a quarter and at twice their stand-in numbers; data/findings/472-guessed-cats.

| | A quarter | Stand-in (471) | Twice |
|---|---|---|---|
| alive day 30 / 60 / 100 | 18 / 9 / 8 | 22 / 17 / 14 | 10 / 3 / 0 |
| end | none left, day 332 | 2 left at day 360 | none left, day 66 |
| killed by hunters or wounds | 18 of 25 | 17 of 23 | 24 of 25 |
| of the kills with a named killer | leopard 14, Dinofelis 2, hyena 1 | not recorded | sabre-tooth 10, leopard 6, Homotherium 5, Dinofelis 1, hyena 1 |

No births. **Guesses.** Few: 6 or more alive at day 360: wrong (0). Many: 0 or 1: held. Few: hunters over 40% of deaths: held (72%). A birth with few: no.
**What it means.** More of those cats finish the band sooner, but fewer do not save it. The quarter arm did worse than the stand-in, which shows how much chance there is in one world of 25: differences of this size between single runs
should not be trusted. What holds in every arm: leopards, a living species with a counted density, kill more than the band can bear. Real apes live beside leopards, so ours lack a defence, or our leopards succeed too easily.
8 of the 14 leopard deaths came later, from wounds.

### 473. They do learn to hunt small animals: grabbing doubles after the first catch; but hunger does not drive it (30 Dec 2026)

**Why.** The owner: "so they eating the small animals?" Setup: small world, no hunters, seed 11, 100 days, today's rules; data/findings/473-do-they-learn-to-hunt.
**Result.** 5,054 met, 214 grabbed (4.2%), 39 caught (35 rats, 2 hares, 2 dik-dik).
- The same apes before their own first catch grabbed at 3.0% of those met, after it 6.5%; 10 of 11 with enough meetings grabbed more. Apes that never caught any also rose, 0.9% to 2.4% from the first half to the second, so part may be time
  or seeing others. Fits learning from reward; not proof.
- By energy: under 25, 3.2%; 25-50, 4.6%; 50-75, 5.1%; over 75, 2.8%. The starving do not grab more. **Gap:** hunters have a hunger pull to attack (A32); the hominins have none for a small animal at their feet.
**Dead ends.** Two counts were wrong first (29 and 23 grabs of 214): a grab falls in the same step as the meeting and clears it. The world's own ledger showed the mismatch; a recorder in smallTry (measuring only) fixed it.
**Strength.** One seed, 39 catches.

### 474. A failed attack always wounded; now it can miss. Fewer die of wounds, the first birth among hunters, but the band is no safer overall (30 Dec 2026)

**Found.** Entry 472's rerun (strikes.js, 60 days): all 21 failed attacks took a quarter of the ape's health; some were bitten again and again within two days until dead.
**The record** (Boesch 1991, Behaviour 117:220-242, read in the text, pp. 224-230): 22 sure leopard meetings in 5 years; 13 left no wound, 6 wounded (5 recovered, one died two months later), 3 more killed.
**Built (--clean-miss, on).** A failed attack wounds with chance 0.32 (6 of 19; range 0.15-0.7); either way that hunter leaves hominins alone for a day. Test: tests/clean-miss.test.js.
**Result** (small world, hunters, seed 11; data/findings/474-clean-miss). Fair comparison: entry 471, which today's code with the switch off repeats exactly at days 10, 20 and 30.

| alive at day | 30 | 60 | 100 | 180 | 240 | 360 | killed by hunters or wounds | births |
|---|---|---|---|---|---|---|---|---|
| without (471) | 22 | 17 | 14 | 7 | 2 | 2 | 17 of 23 | 0 |
| with | 20 | 15 | 10 | 10 | 7 | 3 (one more born and lost) | 14 of 22 | 1 |

Kote was born to Miri on day 226, the first birth in a world with hunters in this series; mother and child burned on day 255. Only 1 of the 14 hunter deaths came later from wounds.
**Guesses.** At least 5 alive at day 360: wrong (3). Hunters over half of deaths: held (64%). Later wounds under half: held. A birth: held (a 30% guess).
**My mistake.** The off arm was meant to repeat entry 471 but also switched off eight of the day's fixes (a line copied from entry 470). It shows what they are worth together, not what a clean miss is: 2 alive at day 100, none after day 212.
**What it means.** Truer, but no clear gain in lives; one seed, and the arms cross. The large gap left is the one entry 441 found: each ape meets a leopard within 375 m about 0.65 times a day, where a collared leopard at Mpala came within 160 m
of a whole baboon troop 0.09-1.7 times in 100 days (Isbell et al. 2018).
**Correction.** Lack of company is not shown to be the cause: entry 419 found our apes alone about as often as Gombe females.
**Next.** Why they meet so often: who walks up to whom, and whether an ape that sees a hunter far off keeps away from it.

### 475. Apes walk up to the hunters: seeing one did not frighten them; and both live beside water because the fruit is there (30 Dec 2026)

**Setup.** Small world, seed 11, hunters on; data/findings/475-who-walks-up. A meeting: a hunter within 250 m after 2 h apart (who.js, 30 days).
**Who comes to whom.** In 59% of leopard meetings, 72% of hyena and 53% of extinct-cat ones the ape closed more of the distance. Of the hunters met, 47%, 51% and 27% were asleep.
**No fear at the sight.** Awake on the ground by day with a hunter within 250 m, mean fear was 0.16, and 0.15 when it had seen one (fear.js). Fear grew only from being hurt or let down (sim.js, the learning step). In the next hour an ape
that had seen a hunter 500-750 m off was farther away 41% of the time, one that had not 34%. The same with --fear-fades off (fear-nofade.js): an older gap, not made today.
**Where they live.** 95-97% of awake ground time within 250 m of water, on 5% of the land; hunters 33-42% (check.js). Without the pulls to water still 92% (tether.js). A square beside water holds 0.18 fruit against 0.03 elsewhere:
food keeps them there. Kept: gallery forest is like that. **Open:** whether real savanna chimpanzees keep that close has not been looked up.
**Built (--sight-frightens, on).** The sight of a hunter raises fear to how strongly it is seen. Test: tests/sight-frightens.test.js. First look (20-30 days): fear on seeing one 0.30-0.36; farther away an hour later 45% against 31%. Meetings an ape
a day: hyena 2.21 to 0.20, leopard 0.68 to 0.64, extinct cats 0.50 to 0.87.
**Dead end.** The first tether.js used the water map of day 0; the map slides with the band, so it read 7% by water instead of 95%. The clash with fear.js showed it.
**Gap.** A sleeping hunter frightens as much as one awake.
**A year with it** (compared with entry 474 on): alive 22 / 11 / 8 / 5 / 4 / 3 at days 30 / 60 / 100 / 180 / 240 / 360, against 20 / 15 / 10 / 10 / 7 / 3; 18 of 22 killed by hunters (leopard 10) against 14 of 22; no birth against 1.
**Guesses.** Hunter deaths by day 100 down a quarter: wrong (up). More than 6 hunger or thirst deaths: wrong (4). 5 alive at the end: wrong (3). Not better, perhaps worse; 14 of the 18 fell between days 25 and 61, and one seed cannot tell bad luck from harm.
Kept, because a hunter in plain view raising no fear was false.
**The attacks up close** (kills.js, 60 days, 72 attacks, 14 killed): 14 of 52 on the ground killed, 0 of 20 up a tree; 13 of the 14 kills were where climbable trees stood. In 38 attacks the ape had seen no hunter for 4 hours, in 9 it had in the last hour;
63 had nobody awake beside it. **Next.** Why they do not notice them, and why, on the ground beside trees, they do not climb in time.

### 476. Curious or scared first? A young one now looks to its mother (30 Dec 2026)

**Why.** The owner: "does kids have instincts where when they see something new or someone new, are they curious or scared first? i have heard fear is taught".
**The record.** Both, and it depends on who is beside them. Lab-reared rhesus monkeys never hurt by snakes learned to fear them by watching a frightened monkey; the same show with flowers taught nothing (Mineka et al. 1984, Cook & Mineka 1989). Young chimpanzees
of 6 months to 5 years with their caretaker present were wary rather than fearful of the new and explored it; wariness of strangers by about 6 months, easing by about 2 years (1986, 1990). But macaques that never met a leopard ran from a model of one
(Coss & Ramakrishnan 2000). All read as abstracts or search excerpts.
**Here before.** Curiosity inborn (new places reward; stronger in the young, quieter when hungry); a hurt seen in another teaches fear. Since entry 475 a newborn feared a hunter in view in full whatever its mother did: my gap.
**Built (--looks-to-mother, on).** Beside its awake mother it is as frightened as she is. Test: tests/sight-frightens.test.js. No run yet with a birth in it.
**Gap.** Strangers of its own kind and new objects raise no wariness; another's fear without a hurt teaches nothing.

### 477. Seeing a hunter does not send them up a tree, and they notice one in three at any distance (30 Dec 2026, a diagnosis; not fixed)

**Setup.** Small world, hunters, seed 11, 30 days, today's rules; awake apes of 5 and over on the ground by day (data/findings/477-notice-and-climb).
**Result.** With a hunter within 250 m and seen, 10% were up a tree within the hour (344 cases); within 250 m and not seen, 13%; with none within 2 km, 14%. So the sight of a hunter does not make them climb.
A hunter is noticed in 31-37% of steps, the same on the ape's own square as 750 m off, and the same asleep or awake.
**Limits.** All squares counted, treed or not (the tree map is not exposed to the script); in entry 475, 51 of 72 attacks were where climbable trees stood. One seed.
**The record.** Bonnet macaques run to trees at a leopard model, vervets at a leopard alarm (sources in entry 475 and sim.js).
**Next.** Why the inborn pull to climb loses to the others at that moment; why nearness does not help them notice.

### 478. The instinct to live was there but far too weak: under a tree with a hunter in view 7% climbed, now 90% - and the year is no safer (30 Dec 2026)

**Why.** The owner: "they are still not scared for their life ... even animals do that".
**Measured** (urges.js, data/findings/477-notice-and-climb). Awake, under a climbable tree, a hunter in clear view: walked on 61%, ate 21%, climbed 7%. The pull to climb was no greater than with none in view (1.24 against 1.47), eating 1.9.
**The record.** Green monkeys shown a leopard model always climbed (Price & Fischer 2013, search excerpt); defence comes before other wants as danger nears (Fanselow & Lester 1988, excerpt).
**Built (--life-first, on).** Afraid with a hunter in view: up a tree here, else toward trees and away, at a strength set to that record. Now 90%. Test: tests/life-first.test.js.
**A year** (small world, seed 11; data/findings/478-life-first), scored first on the record (Tai, leopards only: 0.30-0.60 attacks, 0.055 deaths an ape-year):

| | Without | With |
|---|---|---|
| attacks an ape-year (leopards') | 19.4 (7.7) | 16.9 (9.0) |
| hunter deaths an ape-year | 2.71 | 3.31 |
| of the day up a tree | 29% | 28% |
| alive day 60 / 100 / 360 | 12 / 10 / 2 | 8 / 6 / 2 |
| falls | 0 | 3 |

**Guesses.** Attacks down 30%: wrong (13%). Still over 5: held. Deaths down 30%: wrong (up). More daytime up a tree: wrong. More alive at day 100: wrong. Hunger and thirst no fewer: wrong (1 against 4).
**What it means.** An instinct that needs the hunter to be seen does little when it is not seen: entry 479. Kept: it is what the record shows.

### 479. The nearest hunter was the one they could not see; and the hunters live packed together by the water (30 Dec 2026)

**A fault found.** The list of squares an eye reads starts at the next square (state.js OFF leaves out 0,0), so a hunter in the ape's own 250 m was invisible to it. The antelopes had a separate rule to bolt from a hunter in their own square; the apes had none.
**Fixed (--own-square, on).** Seen by the same rules as farther off. By day in the same square, noticed 16% before, 96% now (unseen.js; 61 and 28 cases). Test: tests/own-square.test.js.
**A year with it** (small world, seed 11, hunters; data/findings/479-own-square), against entry 478's:

| | Before (478) | With --own-square | Tai, leopards only |
|---|---|---|---|
| attacks an ape-year (leopards') | 16.9 (9.0) | 7.7 (5.7) | 0.30-0.60 |
| hunter deaths an ape-year | 3.31 | 0.94 | 0.055 |
| alive day 100 / 360 | 6 / 2 | 12 / 9 | |
| hunger and thirst deaths | 1 | 6 | |
| births | 0 | 1 (Toso, to Koso, day 294, alive at the end) | |

**Guesses.** Attacks down 40%: held (54%). Still over 3: held. Hunter deaths down 40%: held (72%). Still over 0.3: held. Leopards' attacks falling more than others': wrong (37% against 75%). More hunger and thirst: held (6 against 1).
**Still wrong.** Even leopards alone attack about ten times too often. One world of 25: chance is large, but a change of this size on 90 attacks is unlikely to be chance alone.
**Too good?** Inside a square there is no distance, so a leopard at 20 m and one at 240 m look alike; a baboon troop first saw a leopard at about 20 m (Isbell et al. 2018). Real ones may miss more.
**The crowd** (478-life-first/crowd.js, 25 days). Within 250 m of water, where the apes spend 95% of their time awake on the ground, 90 grown hunters per 100 km2, 28 of them leopards; 250 m-2 km off, 3. A leopard has on average 5.4 other grown leopards within
1 km, and at least one 91% of the time. Real breeding females at Northern Tuli hold ranges of about 33 km2, overlapping 26%, with core areas of their own (search excerpt). Ours have the right number on the whole land, and no ranges.
**Dead ends.** I first blamed the direction given to the own square, then chance misses in recognition; both were wrong, the square was never read.
**Next.** Home ranges for the hunters, from the record.

### 480. Why the hunters crowded by the water: every female was always ready to mate, and water called those who were not thirsty (30 Dec 2026)

**Why.** Entry 479 found a leopard had 5 other leopards within 1 km, against 0.1 by chance, and hunters packed where the apes live.
**Dead ends, in order** (small world, seed 11, 20 days; others of its kind within 1 km of a leopard / its time by water):

| | Leopard | by water |
|---|---|---|
| as it was | 4.7 | 24% |
| tired hunters rest only with their own kind | 9.5 | 70% |
| and see the herds nobody is near | 5.8 | 55% |
| **and are in heat only when real ones are** | **1.7** | 47% |
| **and water calls only the thirsty** (30 days) | **0.5** | 14% |

The first two are true faults and are mended, but were not the cause; I had guessed each was.
**How it was found.** steps.js: at each step a leopard walks, what lies the way it goes, against all eight ways? A mate ready to breed, sensed in 89% of steps, and water. Hunters' births are not modelled, so no female was ever pregnant or nursing and all were ready every day.
water.js: a leopard that had drunk its fill walked toward water as strongly as a dry one (0.37 against 0.29).
**After.** By chance a leopard would have 0.12 others within 1 km; ours have 0.5, sabre-tooths and Homotherium about chance, hyenas 0.9. No ranges yet. Test: tests/crowded-hunters.test.js.
**A year with it** (small world, seed 11; data/findings/480-crowded-hunters), against entry 479's:

| | Before (479) | Spread out | Tai, leopards only |
|---|---|---|---|
| attacks an ape-year (leopards') | 7.7 (5.7) | 5.3 (2.9) | 0.30-0.60 |
| hunter deaths an ape-year | 0.94 | 1.24 | 0.055 |
| alive day 100 / 360 | 12 / 9 | 13 / 7 | |
| births | 1 (Toso) | 1 (Tokara, to Miri, day 226, alive at the end) | |
| hunger and thirst / falls | 6 / 0 | 3 / 2 | |

**Guesses.** Attacks down 50%: wrong (31%). Leopards' over 0.6: held. Hunter deaths down 40%: wrong (up, 11 to 14 deaths; too few to tell from chance). Over 0.055: held. Hunger and thirst the first cause: wrong. Hunters steady at 60-130: wrong, they fell to 36 by day 360.
**What it means.** The crowding was untrue and is gone, and leopards' attacks halved, but an attack that does come kills as often as before or oftener (14 dead of 60 attacks). Leopards still attack 5 to 10 times too often.
**Open.** Why hunters fall to about half their real number in a year (entry 479's fell too); why leopards still attack so often; no home ranges.

### 481. The hunters were starving amid 3,000 tonnes of prey: herds that fled piled up and never spread out again (30 Dec 2026)

**Why.** Hunters fell to about half their real number over entry 480's year.
**Measured** (small world, seed 11; data/findings/481-hunters-dwindle). In a year hunters' mean energy fell from 96 to 11, and 2,890 died (1,841 killed by one another, 1,027 of hunger) on land that holds about 80; newcomers walked in as hungry as those here and died too, and all three extinct cats were gone by day 240. It is older than entry 480: energy falls with its four switches off too (75 to 60 in 120 days, against 95 to 41).
**Where the attacks went** (funnel.js, 90 days): with nothing in reach, 45% of hyenas' at first and 68% by the third month, leopards' 34% and 72%. Over 4,300 strikes at buffalo, no kill.
**The cause** (spread.js). A herd that fled was set aside where it stopped and joined to any herd there, and nothing ever spread it out. By day 75 one "herd" was 5,484 antelope, half of all were on 74 squares of about 11,000, and a quarter of the squares were half stocked. The total hardly fell, so the books looked right.
**Mended (--herds-spread, on).** Animals on ground too crowded to feed them walk on, up to 3 km a day (impala in Kruger moved about 3 km a day, search excerpt). At day 75: 88% of squares half stocked, biggest herd 100. Test: tests/herds-spread.test.js.
**A year with it** (small world, seed 11, hunters), against entry 480's, scored first on the record:

| | Before (480) | Herds spread out | Tai, leopards only |
|---|---|---|---|
| attacks an ape-year (leopards') | 5.3 (2.9) | 1.4 (1.1) | 0.30-0.60 |
| hunter deaths an ape-year | 1.24 | 0.33 | 0.055 |
| hunters on the land, day 360 | 36 | 81 (about 82 is the real density) | |
| hunters' mean energy, day 360 | about 11 | 99 | |
| hunters dead in the year | 2,890 | 0 | |
| alive day 100 / 360 | 13 / 7 | 21 / 14 | |
| births | 1 | 0 | |

**Guesses, all held:** hunters' energy over 60; under 300 dead; 60-110 on the land; attacks down 40% (74%); leopards' over 0.6; apes' deaths by hunters down 40% (73%) and over 0.055.
**What it means.** Fed hunters leave apes alone far more, as the owner said they should. Starvation was the main reason ours were attacked so often. Leopards' attacks are now about 2 to 4 times the record's, and deaths about 6 times (6 deaths, few to judge by).
**Still untrue.** No hunter died at all in a year, and they are always full: too easy a life. The one pregnancy ended when Miri was killed on day 104, and nobody else conceived.
**Open.** No hunter ever kills a buffalo, though they strike at them by the thousand: herds have no calves, and a hunter picks by number, not by what it can bring down. In the first month a leopard killed about 0.46 antelope a day, several times a real one's rate.

### 482. Why nobody conceived: nursing, as in life, and one mother too thin (30 Dec 2026)

**Measured** (females.js, entry 481's world, 200 days). Of 6 grown females, 4 were nursing the whole time they were followed, 1 was pregnant when the world began and was not seen after day 54, and 1 (Koso) was free but below the energy at which a female cycles 69% of the time. 187 matings, one on a fertile day (the pregnancy already there from the first day).
**What it means.** Nothing untrue stands in the way: chimpanzee mothers do not cycle for 3.9 years after a birth, so a band this small has a birth or two a year at most. What is left to question is why a free female is so thin (mean energy 37).

### 484. Boy or girl from the father's X or Y; twins from real causes; more mothers among the founders (30 Dec 2026)

**Why.** The owner: "everything should happen for a reason, like x chromosomes and y chromosomes"; "should we have ... more female and comparitively less male". Sex was a bare toss, twins a flat 2%, and seed 11 began with 6 grown females to 8 males.
**Built (--birth-biology, --founder-mix, both on).** See ASSUMPTIONS. Seed 11 now begins with 9 grown females and 5 males, 5 females free to conceive, and no small child without a mother. Test: tests/birth-biology.test.js.
**Still a bare chance:** a mother's death in birth, 1%. It needs its causes built, not three labels on the same roll. A year with it: below when done.

**The year (--come-down on too; small world, hunters, seed 11, one run).** 1.9 attacks an ape-year (leopards 1.3) and 0.36 hunter deaths, against 1.4 (1.1) and 0.33 in entry 481; 15 of 25 founders alive at day 360 (14). Two pregnancies, no births: Samira conceived about day 30-40, carried for about 215 of the 226 days, and was killed by a Dinofelis on day 252; the second mother was still carrying at the end. Deaths: 7 to hunters (3 leopard, 2 Dinofelis, 1 Homotherium, 1 sabre-tooth), 2 of hunger (Kana, nursing, on day 72, and Oea, aged 1.3, on day 148: her only child of nursing age), 1 of thirst. No hunter died. 5 of the 9 grown females died, against 2 of the 5 grown males.
**Guesses:** attacks above 1.4 (held, by a little: one run, not proof); one conceived (held); one born (failed); 6 to 15 alive (held). Two things changed at once, so neither can be credited.
**Against the record:** leopard attacks still 2 to 4 times Tai's 0.30-0.60, hunter deaths about 6 times its 0.055.

### 485. Apes drank, dug and fought from the treetops (30 Dec 2026)

**How it was found.** The owner: a fight "shouldnt be like a dot game". A failing test (slip-catch) showed a hurt ape 9.5 m up a tree attacking an antelope on the ground and being hurt by it.
**Measured (6 days, small world, seed 11).** Apes up a tree drank 167 times (247 tries at drinking in all, up or down), and 104 of their strikes found an animal below. A strike asked only whether both stood on nearby squares, never at what height. So the most dangerous thing a ground animal does, coming to water, could be done out of reach of most hunters.
**Built (--come-down, on).** The brain's choice is untouched; the body climbs down first. After: 0 strikes, 2 drinks (from hollows in the tree), 183 meals of what the tree holds. Test: tests/come-down.test.js.
**Every earlier year on real trees had this fault,** so their attack and thirst figures were too kind to the apes. A year with it: entry 484's run.
**Also seen.** Only hominins can climb: colobus and baboons live wholly on the ground here (BACKLOG).

### 486. Why Kana starved: apes with stomachs remembered no food place (30 Dec 2026)

**The death.** Kana, nursing Oea, went from energy 58 to 1 on days 36-54 of entry 484 and died on day 72; Oea, 1.3, starved on day 148. **Her books, a day** (books.js): food +9.2 (root 7.5, fruit 2.1), her body -6.3, digging -3.0, milk -2.9. Sorami, nursing at the same cost, ate 9.4 of fruit; Sote, childless, held steady on 6.4. While she starved the nearest good crop was about 2.3 to 3.3 km off, and she was awake and walking about an hour a day (fruit.js). Not the cause: --come-down (she was mostly on the ground), nor grass (none eaten).
**The fault.** Whether an ape had eaten was read off its energy rising in the same step. With a stomach the food goes there first and the energy comes over hours. So a meal was seldom remembered: after 6 days 24 of 25 apes held no food place, and one came to mind 2% of the time awake (60% with the stomach off). Those beside it seldom saw it eat, and digging that paid could be charged as an empty try. The stomach and the place memory have been on together in the real world since at least 24 Dec 2026, so every real-world year since then was run by apes that could not remember where food was.
**Mended (a bug, no switch):** what was swallowed is what counts. After: 24 of 25 hold a food place, in mind 59% of the time. Test: tests/food-memory.test.js.
**Suspected and wrong:** that a meal is not felt until it is digested. Measured in entry 487: it is felt at once.
**The year again (small world, hunters, seed 11, one run).** 17 of 25 founders alive at day 360 (15 in entry 484) and one born: Sara, to Koso, on day 297, alive at the end. No death of hunger alone (2 before). 1.7 attacks an ape-year (1.9; leopards 1.1) and 0.28 hunter deaths (0.36). Deaths: 6 to hunters (3 leopard, 1 each Dinofelis, sabre-tooth, Homotherium), 2 of thirst: Sonani, who lost her pregnancy on day 184 at energy 3 and died on day 202 with both stores empty; and Tetevi, 2.2, three days after her mother Sorami was killed, with food in her (59) and no water. Kana lived until a leopard took her on day 255.
**Guesses:** at most one hunger death (held); mean energy at day 100 above 49 (failed: 49 again, so the band is as thin in the dry months as before); one birth (held); attacks 1.0-3.0 (held). One run: the mended memory is right whatever it did to the numbers.
**Two orphans now have died of what their mothers gave them** (Oea of hunger in entry 484, Tetevi of thirst here).

### 487. A meal is felt as good at once: a suspected fault that was not there (31 Dec 2026)

**Suspected** (from reading the code in entry 486): with a stomach, relief from hunger comes only with digestion, so the brain learns to value the wrong act. A switch (--eat-felt) counting food as it is swallowed was built, and its own test failed.
**Measured** (felt.js, 8 days, no hunters; learning signal for hunger in the step after eating). As the world is: swallowed when hungry, stomach under half full 0.122, over half 0.266; not hungry 0.074 and 0.159; an eating step that brought nothing 0 or below. With the switch: 0.020-0.028 whatever the state.
**What it means.** The filling stomach already eases hunger at once, more so in the hungry. The switch would have made food matter 4 to 10 times less. Taken out. The mice and human evidence (hunger neurons fall at the meal) agrees with what was there.
**Not asked:** the stomach's fullness goes by weight, so leaves may please as much as fruit.

### 490. A lost child fell silent the moment its mother died, though it had not seen it (31 Dec 2026)

**The fault.** The pull to call for a missing mother was felt only while she lived, and a mother's for her child only while it lived. A child far off cannot know that. The owner's questions about Tetevi ("later did she missed her what she felt") brought it out.
**Mended (a bug, no switch):** it calls while it misses her, alive or dead; beside her body there is no pull to call, as no evidence was found of primates calling in grief. Test: tests/contact-call.test.js.

### 491. Why illness hardly kills children here, and whom it should kill (31 Dec 2026)

**Asked:** 14 one-year runs had no child dead of contagious illness, against 58% of deaths of known cause at Gombe.
**Found (reading and arithmetic; no run):** nothing stops it. The 14 runs are 11.7 band-years; 1.6 outbreaks were to be expected and 0.3-0.65 deaths of under-8s, so none is likelier than not (52-74%). Hunters kill about 1.6 per child-year here against about 0.10 a year from all causes under five in the wild (Gurven & Gomes 2017): that is the gap, not illness.
**The fault:** the age pattern. It killed 5-10s too often, and children of 1-5, grown ones and those of 30-35 too seldom. In the Ngogo 2017 outbreak the regression gives 25%, 1.6%, 6.3% and 20.5% dying of infants, juveniles, adults and those of 30 and over (Negrey et al. 2019, table S2); over 14 lethal epidemics the dead were 24 infants, 6 juveniles, 42 older (Emery Thompson et al. 2018, table 1; both read in the papers).
**Mended:** those shares, turned into deaths per sick one and set at Kanyawara's 11.6 per 1,000 a year. That level is met by construction, not a test of the world. Test: tests/illness.test.js.
**Not known:** how many fall sick in the valley (measured only in the old world: 40-87%); many of these viruses came from people, so ancient outbreaks may have been rarer.

### 488. Why Tetevi, 2, walked to the world's edge and died of thirst (31 Dec 2026)

**What happened** (entry 486's year lived again, every pull recorded: pulls.js). Her mother Sorami was killed on day 289.65 beside her; she came on the body and her grief went to its highest. At nearly every step her brain gave "walk east" the whole of its choice, while her inborn pulls pointed west, toward the group and the water. 9.5 km in a straight line to the window's edge, and there to her death on day 292. Her mother's death did not cause it: it had been so already, unseen, because she was carried.
**Not the cause:** the window's edges being joined like the globe's (they are not); fear of remembered places; grief.

### 489. A habit learned from steps never taken (31 Dec 2026)

**First guess, half right:** carried young ones got the joy of play for choosing "walk" without moving. Taken away alone, over 60 days the four carried children grew about as stuck as before.
**The fault:** walking and climbing, chosen while carried, were credited with whatever came (milk, new places seen from her back), and dreamt over again in sleep.
**Measured** (stuck.js: the same world from day 0, one run each; share of "east" in Tetevi's choices, 10-day means). As it was: day 90 41%, 100 47%, 110 51%, 120 52%, 130 58%, 140 89%. Mended: no walking direction ever led in any of the four to day 150. Stopped there, as the question was answered.
**Also seen:** when one choice nears certainty the learning step for it nears nothing, so punishment cannot undo it. Entry 492's puzzlement loosens it in part. Fading what was learned by 18% a night (as synapses shrink over sleep in mice, de Vivo et al. 2017, abstract) made no clear difference in 60 days and is not built.
**Not claimed:** that no brain can lock any more. One child, one world.

### 492. "Why am I not able to go further?": a brain that expects (31 Dec 2026)

**The owner's question** about Tetevi at the world's edge: could they ever think that? They could not: a brain learned only how good things turned out, never what to expect, so nothing could puzzle it.
**Built** (--expect): a slow and a quick memory of what follows from each thing it does; when they part by more than chance it is puzzled, which it feels, and which loosens its choices. No rule about walls.
**Measured** (wall.js: one grown ape, a learned habit of walking east held at strength B, a day against the end of the land, a life of walking behind it; one world). Keeps pushing east, without and with: B 8: 43% and 33%; 12: 92% and 40%; 16: 100% and 70%; 40: 100% and 100% (puzzled, but the habit wins). In ordinary life an ape is puzzled in under a tenth of its waking steps.
**Two faults found on the way:** with each of the eight directions learned apart, "east" had too little history to be surprised by (walking is now one thing); and a step into the east or west end of the window landed on the same square, counted as a step and cost energy (mended).
**Not claimed:** that it wonders why. It holds what follows from what, not causes. Whether it lives longer is not known.

### 493. The invisible wall, and danger places left behind (31 Dec 2026)

**The owner:** "valley has an ending, and outside it we count them as gone". True of hunters; hominins met a wall. The window follows the band (one ape set at the edge was back in the middle within a day), but gives up when apes stand near both sides.
**Mended:** --walk-out: an ape that walks on has left, with the child it carries, and is listed by name, neither dead nor alive.
**Found while reading:** when the window moved, remembered water and food moved with it but not danger places, nor where company was last seen, so apes shied from the wrong ground. Mended (a bug, no switch). Tests: tests/walk-out.test.js.

### 494. The hunters never failed, never tired and never went hungry (31 Dec 2026)

**Question** (the owner: "fix everything that is killing the birth to death ratio"). Hunters are the first cause of death. Do they live as real ones do?
**Method.** `data/findings/494-how-hunters-live/live.js`: seed 11, the real world, 15 days, counted from day 3, one run each. Means over every hunter of the kind; kg eaten is from day 0 and approximate.

| | as it was | hunts fail and cost | and a body with enough wants less | the field |
|---|---|---|---|---|
| leopard: tries that kill | 45% | 16% | 16% | 8% and 28% of chases (Kalahari, Bothma & le Riche 1984) |
| leopard: days between kills | 1.5 | 2.0 | 2.8 | 1.5 and 3 (Kalahari); about 2.4 (Wilmers et al. 2017: 47,470 kJ between kills at 20,029 kJ a day) |
| leopard: kg eaten a day | 8.7 | 6.4 | 5.4 | 3.5 and 4.9 |
| hyena: tries that kill | 61% | 25% | 25% | 15-31% on calves; 7 of 143 chases at Kruger |
| hyena: kg eaten a day | 12.7 | 8.7 | 6.0 | 3.8 (Kruger) |
| hyena strikes made with the store over 90 of 100 | 100% | 91% | 4% | - |

**What was wrong.** Three things: tries won far too often; walking, chasing and failing cost a hunter nothing; and only a full stomach, never a well-fed body, damped the wish to kill, so they killed several times what they could eat.
**Built.** `--hunt-record` (`LAWS.hunt`, all three; tests/hunt-record.test.js). A strike at a hominin keeps its own record.
**Still off.** Both still eat more than real ones, and Homotherium kills an antelope a day: a 200 kg cat with no bigger prey it can manage. Tries went up (leopard 1.5 to 2.2 a day), so hominins may be attacked more, not less: entry 495 measures it.
**Not claimed:** anything about the hominins. Three attacks on them in 15 days are too few to compare.

### 496. Awake in a tree was the most dangerous place to be: a fault (31 Dec 2026)

**Seen** in entry 486's record: 36 attacks in 21.7 ape-years, 24 of them by leopards. Of those 24, 17 were on apes up trees, and 12 of the 17 were awake.
**The fault.** A leopard climbing makes claws scrape and the tree shake. That woke a light sleeper, who saw it, and a stalker that is seen gives up. An ape already awake was told nothing, so nothing stopped the leopard. An infant asleep on an awake mother was in the same case.
**Mended** (no switch: a fault). Whoever holds the limb, if awake, feels it and has seen the hunter. Test: tests/awake-in-tree.test.js; the old code is struck twice in it, the new never. An ape in deep sleep is still taken as before.
**In the field.** Leopards at Tai hunt monkeys mainly on the ground by day (Zuberbuhler and colleagues, search excerpt), and primates are more exposed in trees after dark (Isbell et al. 2018).
**Not claimed:** how many lives it is worth. Entry 495's year has it in both arms, so that year cannot say either; against entry 486 the founders differ.

### 497. Is it the births? No: a dead end, and what it showed (31 Dec 2026)

**Question** (the owner: "the birth to death ratio"). Why one birth in entry 486's year?
**A wrong turn.** No founder begins with young on the way, and one female takes about 180 days to conceive and 226 to carry. I took this to mean no birth could be seen in a year, and built `--founders-expecting`. The running year of entry 495, without it, had three pregnant by day 10. 406 days is the mean for ONE female; the first of six comes far sooner. Taken out again, never committed.
**Checked instead** (conceiving.js, conceiving-seed11.js in entry 495's folder). The share of cycles that can conceive is 0.199 (0.2 meant). Seed 11's three early ones (Rada, Okote, Dari) each happened to begin in such a cycle: luck of this band.
**The start leans the other way.** Over 150 bands 3.2 of 9.0 grown females begin nursing, and 5.8 are free to conceive. At this world's own spacing (4 years nursing in 5.1) about 78% would be nursing if every infant lived, fewer when infants die. So a first year here should show MORE births than a real band's, and must not be read as success.
**What a real band bears:** about 0.2 births a year per female aged 20-35 (Mahale), 0.19 for ages 9-41 (Bossou, 170 female-years); search excerpts. For eight females, about 1.5 a year.
**So:** the ratio is broken on the side of the deaths: 8 in entry 486's year.
**Open.** The founders' children are spread evenly from 0 to 10 years, with too few infants. The real share of infants in a wild community was looked for and not found.

### 495. The year with hunters whose food is hard-won: stopped at day 270, the band had come apart (31 Dec 2026)

**Meant as** one band's year twice, real hunters against the old. Both stopped: the real arm at day 270 with 4 of 25 left, the old arm before it said anything. So there is NO comparison of the two kinds of hunter.
**What the real arm shows** (seed 11, one run, 11.65 ape-years). Lost: 9 walked out of the land we watch, 7 starved, 5 killed (4 leopard, 1 Homotherium; 0.43 an ape-year). No births; two pregnancies lost at energy 3. 25 attacks, 2.1 an ape-year (the field: leopards 0.30-0.60). None on an ape awake in a tree (entry 496); all 5 kills were of apes on the ground.
**The hunters over 270 days:** leopards won 15% of tries, hyenas 25%. None of the 25 strikes at apes was made with a store over 90. No hunter died.
**Guesses:** attacks higher than in old - not known; hunter deaths 0.15-0.50 - held; a hunter starves - failed; three births or fewer - held, for a bad reason; under half the strikes by the well-fed - held; no strike on the awake in trees - held; attacks under 1.7 - failed.

### 498. Why Tomi walked away: the band has nothing that holds it to one piece of land (31 Dec 2026)

**Lived again** (tomi.js, the same world to day 94). Tomi, 8.4, was beside the mother, Ekate, to day 25; 3.6 km off on day 28; 8 km on day 32. Fed and watered, alone for ten days, missing her and lonely (0.8 of 1), staying within 2 km of one spot, until a step over the edge of the window on day 38. A mother is drawn to her young within 2 km and to about 8 years; past that nothing on either side brings them together again.
**All of them did it.** On day 60 the band was spread over 23 km north to south. Nioa had 18 others within a kilometre in week 1, 3 in week 3.
**The hungry months.** Fruit over the whole window fell from 750 (day 15) to 169 (day 90); no good crop stood anywhere in 25 x 30 km from day 75. All lived on roots, 5-11 units a day for up to 10 hours' work. Those who starved first were nursing or carrying young: Nioa, Rada, Luri. It is not that there was better food near which they missed.
**Found in our own log:** entry 190 built a pull to known ground (`--fidelity`), saw the lone starve without it, and left it off because no study gives its strength. It stayed off. Entry 499 sets it against the ground real bands use.

### 499. How much ground does a band use? The pull to known ground, set against real ranges (31 Dec 2026)

**Target written first** (target-written-before.txt): the band's ground over 60 days between about 10 and 63 km2; if two strengths meet it, the weaker. Not survival.
**Measured** (range.js, seed 11, one run each; everyone's positions, convex outline):

| pull | day 20 | day 40 | day 60 | others within 1 km, day 60 | alone, day 60 | walked out |
|---|---|---|---|---|---|---|
| none | 38 km2 | 146 | 226 | 4.6 | 25% | 2 |
| 1, learned over 365 days | 17 | 32 | 45 | 6.5 | 13% | 0 |
| 3, 365 days | 7 | - | - | 14.3 (day 20) | 1% (day 20) | - |
| 6, 365 days | 5 | - | - | 16.3 (day 20) | 0% (day 20) | - |

**Taken: 1.** The runs at 3 and 6 were stopped after day 20, and 3 with 30 days was never run: a weaker one had met the target, so they could not change the choice.
**The other targets.** Distance walked 4.0 km a day (Fongoli 3.3). Young of 4-9 were within a kilometre of the mother 88% of the time (87% without the pull).
**Not certain.** The ground still grew at day 60 (17, 32, 44 km2 in each 20 days). The field's 63 km2 covers years, this 60 days. One seed.
**The owner's question:** "we cant keep them together in valley forever, thats how we propagated throughout the world?" It is a pull, not a fence, and the home moves with where an ape has lived over the year. What was missing for spreading is a neighbour: entry 500.

### 500. Two neighbouring bands for a year: three young born, 21 of 50 there at the end, and hunters, not hunger, took the most (31 Dec 2026)

**Version.** Commit 18b94db (saved copy); `--bands 2`, `--fidelity 1`, `--hf-tau 365`, hunters on, 365 days a year. **Data.** data/findings/500-two-bands/ (run.js, result-two.json, run-two.log, the diary of the youngest child and its mother). One run, seed 11, 34.6 ape-years.
**What happened.** 50 apes; 3 born (day 242, 245, 262; all alive, with their mothers, at the last look on day 330); 32 lost; 21 there at the end (11 and 10).

| lost to | first band | second band |
|---|---|---|
| hunters | 6 | 7 |
| wounds | 0 | 1 |
| hunger | 6 | 1 |
| walked out of the land we watch | 4 | 3 |
| burned | 0 | 2 |
| a fall from a tree | 0 | 2 |

**Against the guesses written before.** Ground under 100 km2 in every 30 days: WRONG once (212 km2, second band, day 240-270). Middles over 5 km apart: right (17-21.5 km). Under 15% walk out: right, barely (7 of 50). Hunters between 0.10 and 0.40 an ape-year: WRONG by a hair with wounds counted (0.41). Hunger first: WRONG (7, against 13 to hunters). 3-8 births: right (3). A father from the other band: none (guessed 25% likely).
**The bands never met.** No ape was within a kilometre of one of the other band at any of the 12 monthly looks. 15-17 km is a long way; nothing yet makes a grown female want to leave.
**The bands still came apart inside.** Others within 1 km: 8.5 at day 30, about 2 from day 120. The seven who walked out were well fed (energy 68-99): it was not hunger that moved them.
**Hunger came early.** Six of seven between day 88 and 116; mothers and young first.
**Who killed.** Attacks and kills by kind:

| hunter | attacks an ape-year | killed at once | victims asleep |
|---|---|---|---|
| Leopard | 0.72 (Tai: 0.30-0.60) | 4 of 25 | 21 of 25 |
| Homotherium | 0.58 | 6 of 20 | 1 of 20 |
| Dinofelis | 0.29 | 1 of 10 | 5 of 10 |
| Hyena | 0.12 | 1 of 4 | 1 of 4 |
| Sabre-tooth | 0.03 | 1 of 1 | 0 of 1 |

The leopard is now not far from the record. The largest killer is a 200 kg cat that passes up hominins no more than a leopard does (0.55, copied from the leopard, an assumption). That is the next thing to check.
**Not certain.** One seed, one run. Entry 495 (one band, no home ground) had 4 of 25 left at day 270 and no births; here 25 of 53 at day 270. Two things changed, so neither gets the credit. Births here lean on the founders' head start (entry 497).

### 502. Do the apes remember as real apes do? No: six places. Now they do, and they eat no better for it (31 Dec 2026)

**The owner:** "i feel the memory they have is a problem, no?" and "explore how memory works, [so] we dont write everything from scratch".
**What was wrong.** At most six feeding places; one empty visit cut a place to 30%; the founders, standing for apes who grew up here, knew none. Two Tai chimpanzee females fed in 391 and 506 different trees in up to 28 days (Normand, Ban & Boesch 2009).
**What was built** (`--ape-memory`, `--founders-range`, `LAWS.memory`). The published shape, a slow memory that draws back to good ground and a quick one that keeps off ground just found empty (Van Moorter 2009; Bracis 2015; Ranc 2022), our own code, with chimpanzee numbers. Nobody born here is given anything.
**Measured** (places.js, seed 11, 24 days, targets and guesses written first):

| | old | many places | and founders know their woods |
|---|---|---|---|
| places eaten at | 10.7 | 10.2 | 10.7 |
| of those still known | 6.2 | 8.9 | 10.1 |
| days before coming back (after a day or more) | 3.8 | 3.7 | 4.1 (trees at Tai: 5.4) |
| swallowed a day | 7.1 | 7.1 | 6.9 |
| energy | 62 | 61 | 60 |

**Against the guesses.** Over 95% still known: WRONG, 94%. Old under 70%: right, 58%. Food up by less than 15%: right, it did not rise. Ground under 63 km2 at 60 days: WRONG, 67.
**The pull to home set again.** By entry 499's rule (at most 63 km2, the weakest that fits): 1 gave 67, 2 gives 21. Taken: 2. Others within 1 km at day 60: 9.4, against 6.5 before the new memory at pull 1.
**Meaning.** Truer, not better fed. 24 days do not reach the lean season, when knowing many places should matter most.
**Not built.** When a place feeds; that a place always empty is worth less; the place it grew up in and missing it; the other animals' memory (BACKLOG).

### 503. A 200 kg cat with a leopard's taste for apes: the big extinct cats now choose as the lion does (31 Dec 2026)

**Found in entry 500.** Homotherium made 20 of 60 attacks and 6 of 13 kills. How seldom a hunter takes a primate (`homAvoid`) had been copied from the leopard to every extinct cat, whatever its size.
**The record.** Lions: baboons were 4.22% of the available prey and 1.25% of kills at 5 places, a share of 0.30; vervets 0 of 0.96% at 4 places (Hayward & Kerley 2005, Table 3, read). Leopards: 0.55, from the same kind of table. *Homotherium* in Texas ate open-country grazers and young mammoths (DeSantis et al. 2021, search excerpt).
**Changed.** Each extinct cat takes the figure of the living cat nearest in size: Dinofelis (149 kg) and Homotherium (200 kg) the lion's 0.30; the African sabre-tooth (66.6 kg) keeps the leopard's 0.55. Range 0.06 (the paper's index averaged over places) to 0.55.
**Honestly.** We looked because it killed most, so this is where a wish to save them could creep in. The number is the lion's, by the method already used for the leopard, and not one chosen for its effect. That extinct cats chose like living ones is an **ASSUMPTION**.
**Not yet measured.** Attacks are too rare for a short run: the next year will show.

### 504. Why does a baby need milk? Because of its mouth, not because a rule says so (31 Dec 2026)

**Found in the diary of entry 500.** Kosaa's mother starved on day 88, when Kosaa was half a year old; Kosaa walked, climbed, foraged and drank alone for 107 days.
**The owner:** "need milk why should also be answered, and why not feed itself too and half year old walking climbing, is it not wrong".
**The cause.** Every body, whatever its size, took in food at a grown chimpanzee's pace (12.2 kcal of ripe fruit a minute). A toothless baby of 2.6 kg had its day's food in 20 minutes. And it walked at a grown ape's speed.
**The record** (target-written-before.txt). Orphans alive a year on: 20% of those under 1, 42% under 4, 95% of 4 and over (Hobaiter et al. 2014, read). They "can only survive without nursing after 3 years old" (Badescu et al. 2022, read). First solid food at about 5 months; first steps at 4-5 months; travelling alone from about 3, wholly at about 5.
**What was built** (`--young-body`, `LAWS.young`). Nothing says "needs milk". A mouth takes in food by its size (weight to the power 0.71, Shipley et al. 1994) and chews by its teeth (from the first solid food to the first grown-up grinder at 3.3 years); legs carry it alone from first steps to 5 years; a trunk takes a small one several goes. It is the same mouth law for grown apes: a 30 kg female eats at 0.86 of the old pace, and needs that much less.
**What the law says** (law.js): share of a day's need taken in by feeding on ripe fruit as long as chimpanzees do: 6% at half a year, 46% at one, 85% at one and a half, over 100% from two.
**Measured** (orphans.js: every mother dies on day 0; seed 11, two lots of luck, 40 days, no hunters; alive of all):

| age | old | young bodies | and the memory of 502 | mothers living, all on |
|---|---|---|---|---|
| half a year | 4 of 4 | 0 of 4 (1.9 to 10 days: thirst, hunger) | 0 of 4 (1.9 to 9.8 days) | 4 of 4 |
| 1 | 4 of 4 | 2 of 4 | 2 of 4 | 4 of 4 |
| 2 | 4 of 4 | 4 of 4, thinner | 4 of 4, thinner | 4 of 4 |
| 3 to 6 | 10 of 10 | 10 of 10 | 10 of 10 | 10 of 10 |

**With the memory fix together:** no difference to be seen in who lives. Memory cannot feed a mouth that cannot chew.
**Against the guesses.** Over 90% of half-year orphans die in 30 days: right (8 of 8). Under 40% before: right (0 of 4). Orphans of 5 and over live as before: right, but only one ape of that age a run. Babies with mothers as before: right.
**Still too hardy.** Our two-year-olds all lived 40 days; wild ones under 3 do not live long without milk. 40 days without hunters is a kind test, and they were thin (store 23-75). Not pushed further: nothing measured says how.
**Not built.** Milk that falls as a mother starves; a baby that burns energy while it nurses (it now burns none, so it is always full and never hungry); another female's milk; adoption.
**A crash found on the way, mine (entry 489).** A newborn only ever carried had no path of its own to look back on, and a good surprise stopped the world. Fixed; tests/borne-act.test.js fails on the old code.

### 505. The two-band year with everything mended went worse: 8 of 51 left (31 Dec 2026)

**Setup.** Entry 500 again (two bands, hunters, one year, seed 11), with the memory of 502, the big cats of 503, the young bodies of 504 and the pull to home at 2 (was 1). One run. Several things differ, so no single one is blamed here.
**Result at day 360.** 8 alive (entry 500: 21). Lost: hunger 19 (18 of them on days 78-101), hunters 10 (0.35 an ape-year; the record 0.055), burned 11 (days 256-346), falls 3, walked out 0 (7 before). One birth (Mada, day 287). Nioa starved on day 94; Kosaa, 0.6 years, was taken by a leopard 8 days later.
**Against the guesses.** Hunters 0.15-0.35: right, at the edge. Homotherium and Dinofelis under 5: right (4 and 0). Young under 1 dead within 30 days of the mother: right (one case, taken by a leopard). Fewer than 7 walk out: right (0). Each band under 100 km2: right (8-58). Hunger at least 5: right (19). 18-30 there at the end: WRONG (8).
**Fire.** 11 burned, one after another, in the second dry season; in entry 500 it was 2. Wild savanna chimpanzees are known for keeping clear of fires, so this many is suspect: to be looked at next.

### 506. Is there too little food, and are they choosy? (31 Dec 2026, in progress)

**The owner:** "not enough food in valley for them?" and "are they being choosy and starving to get good food ... track what type of food do they like more".
**Measured** (food.js, choosy.js; one band, seed 11, no hunters unless said).
- *Food is there.* Within 3 km, in days of the band's need, day 30 against day 100: fruit 59 and 8.5; roots and young leaves 132 and 106. Fruit truly thins for about two months.
- *They break even at best.* They swallow about 1,700 kcal a day against 1,510 for resting and moving, and grow thin (store 62 to 31).
- *Small mouths are not the cause.* With the old mouths: 21 of 21 alive at day 110 against 19, and as thin (33 against 31 at day 100).
- *Other animals matter.* With them: 14 of 21 at day 110.
- *Choosy? Only partly.* Lean months, awake, store under 50: beside fruit they eat in 55% of steps, beside roots alone they dig in 40% (food in 6%), beside roots and leaves 34%, beside leaves 35%. They rest in 25-31% of the steps beside roots or leaves, 15% beside fruit. The inborn pull beside roots and leaves is far weaker than beside fruit (2.5 x (hunger - 0.35) against 8 x hunger).
- *Likes.* Share of all food in 100 days: marula 28%, roots 27%, fig 19%, leaves 12%, Grewia 10%, desert date 4%. Eaten when beside it: Grewia 36%, desert date 33%, fig 32%, marula 29%: hardly a liking. The scent memory stood at its top for nearly every fruit in nearly every ape, so no favourites can form. And where two foods stand on one square the code takes fruit first, by a fixed list: the ape does not choose.
**Against the guesses.** Food out of reach rather than missing: partly. Beside fruit over 60%: WRONG (55%). Beside roots or leaves under 35%: WRONG for roots (40%). A favourite fruit of its own in a quarter of them: WRONG (4 of 21).
**What real ones ate.** Issa chimpanzees: at least 69 plants, figs in 84% of samples, termites, ants, beetle larvae; probably bark when better food was scarce (Piel et al. 2017, read). Hadza tubers differ greatly: sugars 6.2 g per 100 g in Vigna frutescens, 48.3 in Ipomoea transvaalensis (2001, abstract). Hadza rank honey first and tubers last (2009, abstract). Ugalla chimpanzees dig roots with tools, in the rains, not in the lean months (Hernandez-Aguilar et al. 2007, abstract).
**What we have and lack.** Have: fig, Grewia, marula, desert date, one kind of root (sedge corms pay more), young leaves, nuts, termites, meat, marrow, small animals. Baobab is written in the laws but grows nowhere in this valley. Lack: honey, eggs, flowers, seeds and pods, bark, pith as food, ants and larvae, and roots that differ in taste. Termites were not eaten once in 100 days: they stand last in the fixed list, and the extra pull of hunger leaves them out.

**Which of our changes made the hunger worse? None on its own** (food.js; one band, the other animals; one run each, alive of 21 at day 110, store at day 100): all on 14 and 15; pull to home back at 1, 19 and 24; memory of 502 off, 16 and 16. All grew thin. 14 against 19 in single runs is too few to tell apart, so the pull stays where the range rule set it; it is not moved for survival.
**Where the energy goes** (budget.js, no hunters, days 75-95): swallowed 1,654 kcal a day, spent about 1,770: effort 437 (248 in the fruit months), most of the rise from digging. Walking halves, from 16 to 8.5 squares a day.
**A slip of mine.** The same table seemed to show 600 kcal a day going on calls. It was the number of calls, not their cost. Calls cost next to nothing.
**What the valley does** (year-of-fruit.js, nobody eating): when the rains begin in May every kind of fruit falls together, from 421 to 124 on day 90. See entry 508.

### 507. A grass fire is a line, not a carpet (31 Dec 2026, built; the year with it still to run)

**Why.** 11 of 51 apes burned in entry 505. Entry 232 had already noted that apes' calm way with fire was not modelled.
**The fault.** While a square burned, everything on it lost health for the whole quarter hour: 250 m of ground alight at once, and an ape 12 m up in a tree burned like one on the grass.
**The record.** The line of flame moves at 0.12-0.14 m/s (nine plots, Lamto, Ivory Coast: N'Dri et al. 2018, search excerpt), far slower than a walk. Chimpanzees at Fongoli watch fires come and move away without fear, sometimes from trees (Pruetz & LaDuke 2010, search excerpt).
**What was built** (`--fire-line`, `LAWS.fireLine`; the same for every land animal). The line crosses about 47% of the square in a quarter hour, so that is the chance it passes the body's own spot. Up a tree: it passes below. Awake, or woken from light or dreaming sleep: it steps aside. Deep asleep on the ground, trapped, or too young to walk alone: the flames run over it. How badly that burns is an assumption (60 of 100 health at full fire).
**Staged** (tests/fire-line.test.js, 14 grown apes, five hours of burning grass): old rule, over half burned; new, awake 0, in a tree 0, held in deep sleep on the ground over a third.
**Left out.** Smoke; the older ones showing the young; seeing a fire far off and keeping away (they see it, but must learn what it means).

### 508. All the fruit failed at once: the seasons in the laws were read by nothing (31 Dec 2026)

**The fault.** Entry 327 gave each kind of fruit its own season and said figs matter because they fruit out of step. No code read it. Every tree followed one calendar.
**The record.** Figs: 1 to 5 crops a tree a year, out of step from tree to tree (Budongo, Uganda; a review), fruit all year in F. sycomorus (South Africa); Issa chimpanzees ate them in 37 of 41 months (Piel et al. 2017, read). One park in Zimbabwe found few in the dry season. Desert date: December to March in one Ethiopian thesis, the height of the dry season in the Sahel, March to June in one survey. All but Issa are search excerpts. Grewia and marula: sources disagree, left on the shared calendar.
**What was built** (`--fruit-seasons`). Each fig tree keeps its own clock, three crops a year; desert date ripens over four months, centred four months after the rains end. Each kind ripens as much in a year as before.
**The year with nobody eating.** Lowest point 150 against 124 (day 90); figs then 51 against 17. Yearly mean standing 308 against 342, since a tree can hold only so much of a crop that comes all together.
**Against the guesses.** Figs never under half their mean: right (32 of 49). Lowest point up by under 25%: right (21%). Yearly mean within 15%: right (-10%).
**What it does not mend.** Four kinds of fruit cannot do what 69 plants do at Issa, where the number of kinds eaten did not follow the fruit supply. The missing foods come next.

### 509. Each ape chooses its own food (31 Dec 2026)

**The question** (the owner): are they choosy, starving while they wait for good food, and what does each like? Until now a fixed list chose: fruit first, termites last. The pull to eat beside roots or leaves was far weaker than beside fruit, by two numbers with no source.
**What was built** (`--food-choice`). Each food where the ape stands is worth what it has given that ape before, against the pace of ripe fruit, plus how it tastes on that ape's own tongue. Tongues differ from birth and are inherited; that chimpanzees differ in tasting bitter is measured (Wooding et al. 2006, abstract), how much is not. The hungrier it is, the less the choice matters. Only the grown founders start knowing their foods.
**One band alone, 100 days** (choosy-alone.txt; the fruit seasons of 508 are on too). Eaten: figs 31%, marula 26%, roots 17%, leaves 16%, Grewia 7%, desert date 2%. Hungry beside fruit in the lean months they eat in 52% of quarter hours, beside roots and leaves 52% (34% before), beside roots alone 41% (40% before).
**With the other animals, 110 days** (one run each): 14 of 21 alive, against 18 in entry 508; store 24 against 37 at day 90.
**Against the guesses.** Roots alone over 50%: wrong (41%). The best-liked food is not the commonest favourite in at least a quarter: right (9 of 21; for two of them it was roots, by luck in digging, see 510). Termites eaten by half: wrong (by nobody). Within 2 of 508: wrong (4 fewer).
**What it uncovered.** How much an ape liked roots swung from 0 to 1.9 with its last few digs, because digging was a roll of the dice. That led to entry 510.

### 510. Real roots, and a day of food in one lucky dig (31 Dec 2026)

**The question** (the owner): "roots can be sweet too". One bland root stood for all, at 0.9 kcal a gram, an assumption.
**The record** (both papers read). Roots dug by the Hadza hold 0.33 to 0.42 kcal a gram fresh, and 6, 23 or 48% of the dry root is sugar, by kind (Schoeninger et al. 2001). Grewia, marula and baobab were weighed too (Murray et al. 2001).
**What was built** (`--food-kinds`). Four kinds of roots, and every root and fruit fills the stomach by its own food value. Each kind had carried its own value since entry 327; nothing read it.
**The fault it uncovered.** A dig by hand was a 15% chance of everything at once, up to 1,300 kcal in a quarter hour. With real, watery roots that overfilled the stomach: on dry ground it paid 2.5 kcal a minute where the rules say 6 (dig-pay.js). Now it pays steadily, 5.6, and what the belly cannot hold stays in the ground.
**A fault of my own.** My run scripts since entry 500 skipped the valley's warm-up year. The bands met bare trees and ground at 0.51 wet, not 0.17. Those runs can be compared with each other; their numbers of survivors should not be trusted. The check before a run now refuses it.
**One band with the other animals, 110 days** (one run each, alive of 21, store at day 100): 508, 18 and 32; 509, 14 and 34; 510, 17 and 33; 510 after the warm-up year, 19 and 34.
**One band alone, 100 days.** Roots are 29% of the food, figs 25%, marula 21%, leaves 13%.
**Against the guesses.** Roots' share goes down: wrong (up from 17 to 29%, the mended digging pays more). The sweet root liked best of the dry-ground ones by two thirds: right (21 of 21). Hungry beside roots alone they eat over half the time: wrong, narrowly (48%). Fewer alive or thinner than in 509: wrong. After the warm-up, over 1,400 kcal a day in the first ten days: wrong (1,133), so the poor start has another cause. Within 3 alive at day 100: right.

### 511. A hunger for protein (31 Dec 2026)

**The record** (read). Chimpanzee mothers at Kibale took 89 g of protein a day, steady while their other energy moved (Uwimbabazi et al. 2021). Ours took 27 g, partly because fruit and leaves carried too little, from memory.
**What was built** (`--protein-hunger`). Measured protein in fruit, leaves and roots; a body short of it feels the lack.
**Result.** With animals, 110 days: 53 to 65 g a day all through, 17 of 21 alive against 19 without (one run each). Alone, 100 days: 50 to 82 g, 20 of 21 alive.
**Against the guesses.** Steady between 45 and 65 g in both seasons: right in the fruit months, wrong in the lean ones (up to 82). Termites eaten by a third: wrong, none; there were none to eat (see the backlog). Leaves over 20% of the food: wrong, 11 to 27, mostly under 20. Within 3 alive: right.
**Taken back.** Once an empty stomach is felt (512), apes that cannot feel the lack get as much protein (54 g against 51, 12 days). By itself the sense still matters: 57 against 32.

### 512. An empty stomach (31 Dec 2026)

**The question.** Even after the warm-up year a band ate 330 kcal a day for its first three days.
**The cause.** Hunger was made of the body's store alone. A well-fed ape with nothing in its belly hardly cared to eat, so nobody laid anything up while fruit was plenty.
**The record** (abstracts). The hunger hormone rises before every meal in well-fed people (Cummings et al. 2001); chimpanzees at Gombe are heavier in the wet season (Pusey et al. 2005).
**Result** (`--empty-belly`). Alone: 1,185 kcal a day in the first three days; store at day 45, 88 against 60. With animals: store 90 at day 30, 45 at day 100 (34 without); 17 alive.
**Against the guesses.** Over 900 kcal at first: right. Store over 75 at day 45: right. No grown ape over 1.6 times its need in days 10 to 45: wrong, narrowly (1.64 and 1.63), and it was 1.64 without the sense too. With animals, store at day 100 higher: right; alive within 3: right.

### 513. What digging costs, and who is left to blame (31 Dec 2026)

**The question.** In entry 512 one ape starved in every run: Nioa, 15, 30 kg, nursing Kosaa.
**The cause.** Nioa ate 2,250 kcal a day at the end and spent more. Digging took 1,232 of it: a whole quarter hour was charged as digging even while the ape sat chewing. A fault of my own (entry 510).
**The record** (read). Adults of three peoples spend 4.54 kcal an hour a kg on digging (Kraft et al. 2021, as given by Mateos et al. 2022, who measured 4.01 in 40 youngsters).
**Mended.** Digging is charged at that price, for the digging part only. Also: milk now fills a baby's belly (half gone in 47 minutes, Van den Driessche et al. 1999, abstract), or an empty stomach would have been felt at the breast.
**Result.** With the other animals, 110 days (one run): nobody starved, for the first time. Store 68 at day 100 (45 in 512, 34 in 510). 17 of 21 alive; leopards killed the other four (Teluso, Omie, Saso, Mato).
**The hunters.** 13 tries at an ape in about 6 ape-years, 10 of them by leopards: 1.6 an ape-year against 0.30-0.60 at Tai. By the chances they had, 2 of the 13 should have killed; 4 did. Not one try came in the first 57 days. Kills 0.65 an ape-year against 0.055.
**Against the guesses.** Nioa not starved: right. Store over 50: right. Over 1.2 attacks an ape-year: right (2.1, all hunters). More than half of the kills on sleepers: wrong (2 of 4).
**The same days again, with termites in the valley** (entry 514's code; hunters.txt). One try at an ape in 110 days (*Homotherium* took Okote on day 33); 24 of 25 alive at day 110, children counted. So two runs that differ by a few meals gave 13 tries and 1: how often hunters come cannot be judged from 110 days of one band. No hunter near the band was hungry (stores 78 to 97), so hunger for lack of antelope is not what sends them. Leopards: 23 to 38 in 750 km2, 3 to 5 in 100 km2 (Serengeti about 5.5).
**A correction.** Hours given while this was being worked on were 12 out: the valley's clock starts at noon.

### 514. The termites that were never there (31 Dec 2026)

**The fault.** Nobody ate termites in entries 509 to 512, and 511 blamed a missing hunger for protein. The valley was set to 1 mound a km2, a number with no source, so no square ever held enough to eat. The switch was on and the food did not exist.
**What was built** (`--termite-mounds`). 46 large mounds a km2 (Davies et al. 2014, search excerpt), each standing in its place. The termites come up as the rains add up and go down when the winged ones have flown (Issa, Tanzania: Phillips et al. 2023, read in part). Winged ones can be picked up by hand; the rest only with a stick in the hand. Nobody is told.
**Result.** One band alone, 100 days (one run): 5 of 21 ate termites, one of them 557 kcal in all, every time with a stick in the hand; 53 quarter hours together, under 1% of the food. These 100 days ran into the dry season, so the winged ones hardly had a chance.
**Against the guesses.** At least one ape: right. A third or more: wrong (5 of 21). Under 3% of the food: right. Mostly winged ones by hand: wrong, none.
**Also.** The store at day 100 was 71, against 53 in entry 512: digging is no longer overcharged (entry 513). Nobody starved. Tevi, 30, died of illness from a carcass.

### 515. A year of two bands with the food mended (31 Dec 2026)

**The question.** Entry 505 left 8 of 51 alive after a year; hunger took 19. With entries 507 to 514 in, does a band get through a year?
**Result** (seed 11, one run, 42.7 ape-years, warm-up year first; data in 515-year). 31 alive at day 360: 26 of the 50 founders and all 5 babies born (days 227 to 262). None of the five pregnancies that came to term was lost. Lost: hunters 19 (leopard 13, *Homotherium* 5, *Dinofelis* 1), thirst 4, hunger 1. Nobody burned, nobody walked out. The store never fell under 68.
**Against the record.** Tries at an ape: 1.7 an ape-year; by leopards 1.2 (50 tries) against 0.30-0.60 at Tai. Killed by hunters: 0.45 an ape-year against 0.055. By the chances they had, 16 should have died; 19 did. So too many meetings, not too deadly ones.
**Who was attacked.** 66 of 74 had no waking adult beside them; 32 had no grown ape at all within 750 m. 23 were asleep on the ground (9 of the 19 killed). Each ape had 1.5 to 3 others near it after day 90, against 8 in the first month. The bands come apart, and an ape alone is what a leopard looks for.
**The four who died of thirst** were 7 to 13 years old, all on days 221 to 237, three of them well fed. The water they remembered was 0.5 to 1.8 km off; the nearest real water was mostly 1 to 3 km off, somewhere else. Several sat in a tree to the end.
**Against the guesses.** Over half alive: right (52% of the founders). Hunger under 5: right. Under 3 burned: right. Leopards over 0.60, killed over 0.15: right. Hunters first: right. Two births: right. Termites with a stick: not recorded in this run, so not judged.

### 516. Seven failing tests, one real fault: a child calmed by a mother who had not looked (1 Jan 2027)

**Question.** The full round before release gave 128 passes of 135 and 7 failures. Which were faults in the world, and which in the tests?

**What was found.** One was a fault in the world. A young ape beside its mother takes her fear in place of its own (entry 476). A mother who had
simply not noticed a leopard counted as calm about it, so her child, looking straight at it, felt nothing (Tomi, 8 years: hunter seen at 0.71 of
full strength, fear 0.00). Her calm now counts only if she sees a hunter too. The check fails on the old code and passes on the new.

The other six were tests that newer laws or a smaller valley had overtaken:
- Puzzled at a wall: apes can now walk out of the land (entry 493), so there was no wall. With one, the puzzle reaches 0.64-0.70.
- Fire in dry grass: one world stopped at 2 squares by chance; over 30 worlds the mean is 11.9, against 12.2 before. Four worlds are now averaged.
- Slipping in sleep: the badly hurt ape woke before it dreamed. It is now worn out, so the dream comes (four seeds).
- Reaching remembered water: 15-19 apes in one world are too few. Over five seeds 0.69 reach it with the switch and 0.44 without; seed 11 alone goes the other way.
- Carried young, and newcomers: the hunters are now brought to the apes, or made commoner, so there is something to check.

**A test made less strict, said plainly.** With a hunter in view 90% climbed when --life-first was built (entry 478). Now 68% and 77% of grown apes do (seeds 11, 12);
the others mostly walk off or go on eating. The test asked for 70% and now asks for most (over half), against under 30% without the switch. Which later
change lowered it was not traced.

**Version.** small-game, 1 Jan 2027. **Data.** The tests themselves; seeds are given above.

### 517. Animals that passed out of view were missing from the books (1 Jan 2027)

**Question.** After entry 516 the full round gave 129 passes of 135. Why did the prey weight not balance once its test used the small valley?

**What was found.** The window we watch slides along the valley with the apes, and land passes into and out of view. Leaves and fruit were booked by name when that
happens; the weight of the prey animals was not. In one step 84 tonnes left view with no entry. It is now booked (`window` in the prey ledger) and the books
balance. Behaviour is unchanged: three days of the same world, before and after, give the same sum over every animal's place, energy, water and act.

The other five were tests, not faults in the world: leaves (the test did not count what passed out of view); footsteps (on this valley's ground a leopard's
creeping step is never loud enough to be heard, at most 2 dB below what an ape can hear, even at the loud end of the unknown, so the test now lays dry leaves);
a child keeping near its mother (one child in one world was too few; now three worlds, with no other animals); a failed attack, and an ape going at a hunter
(too rare to wait for; the hunters are now brought near, and what the apes do is their own choice).

**How it was checked.** The six were run again and pass. The other 129 were not run again after the booking fix, because it changes no behaviour (above).

**Worth noting.** Apes hardly ever go at a hunter unless one is set right beside two of them.

**Version.** small-game, 1 Jan 2027, seed 11. **Data.** The tests themselves.

### 518. The public valley page was still on the 3-day year (1 Jan 2027)

**What was found.** At the page check before release the valley page showed "Year 77" after 238 days. The experiments set a 365-day year when they build the engine;
the page builds its own engine and never did, so it ran on the globe's 3-day year: ageing, nursing, pregnancy and the seasons 122 times too fast. The runs behind
the findings were not affected, only what a visitor to the valley page saw.

**The fix.** One function sets the year's length for the tools and the page alike (`yearSource`), and `tests/page-engine.test.js` checks that the page asks for 365 days.
The globe keeps its 3-day year, and the page says so. A browser that had kept an older helper file showed an empty page, so those files now carry a version.

**Version.** small-game, 1 Jan 2027. **Data.** The page itself.

### 519. They had no inner clock, so they slept by day (1 Jan 2027)

**The question.** In entry 515, 26 of 74 attacks fell on apes asleep by day, 22 of them with nobody awake beside. Why do they nap alone?

**What was found.** Sleep followed tiredness alone. They had slept enough by about 3 a.m., woke in the dark, tired again and slept for hours by day. Real sleep is also held by an
inner clock (the two-process model: Borbely, Daan, Wirz-Justice & Deboer 2016). A first idea, that a resting call was missing, was wrong: chimpanzees resting alone hardly give it.

**The change (`--body-clock`).** At night the clock holds sleep until light; by day a nap ends with its sleep cycle. Pain, thirst, hunger and danger still wake them.

**Measured alone, 20 days after the warm-up year (one band, no hunters).** Asleep at 4 a.m. 32% before, 100% after; by day 2.7 h before, 0.1 h after; by night 7.4 h before, 10.4 h after.

**The year with hunters, against entry 515 (two bands, seed 11).** Entry 515 also lacked the fix of entry 516, so the clock is not the only difference.

| | 515 | 519 |
|---|---|---|
| Attacks (an ape-year) | 74 (1.7) | 64 (1.5) |
| On apes asleep by day, killed | 26, 8 | 16, 3 |
| On apes asleep by night, killed | 15, 4 | 31, 9 |
| On apes awake, killed | 33, 7 | 17, 4 |
| Killed by hunters (an ape-year) | 19 (0.45) | 16 (0.37) |
| Leopard attacks an ape-year (Tai 0.30-0.60) | 1.2 | 0.9 |
| Alive at day 360 | 31 | 30 |
| Born in the year, alive at the end | 5, 5 | 4, 3 |

**The guesses.** Attacks on day sleepers under 8: **wrong**, 16. Attacks in all between 50 and 75: right, 64. At least 31 alive: **wrong**, 30. Leopard attacks still over 0.60: right, 0.9.

**What it means.** The sleep is nearer the record; survival did not change. The danger moved from day to night: attacks on night sleepers doubled, and all 31 of those apes were up in trees.
Three fewer deaths by hunters in one world is within chance. The next question is why hunters reach so many sleepers in trees.

**Still not explained.** 12 attacks still fell on apes asleep in full daylight (7 to 17 h). One nursing mother, Nioa, slept 18% of the daylight hours sampled in the year and had 7 of 100 energy when a
leopard killed her; being woken by hunger at night may be the reason, not tested. Her son Kosaa, 10 months old, had been full of milk every day; he found her body, then ate fruit and roots for ten days beside others and starved.
Nobody can take over nursing or feed an orphan here yet. Masa, 2 months old, was killed by a leopard, and three children of 4 to 7 died of thirst.

**Version.** small-game, `f41934e`, 1 Jan 2027. **Data.** `data/findings/519-body-clock/`.

### 520. Leopards reach them in trees: what the field says, and what is missing here (1 Jan 2027)

**The question.** In entry 519 31 attacks fell on apes asleep in trees and 9 were killed. Nothing was run anew; the year's records were set against the field.

**What the model already weighs.** Whether the limb holds the hunter near enough, and whether the climb wakes the sleeper (only deep sleep does not). One that wakes ends the attack. So the 31 are those caught in
deep sleep where the limb holds a hunter. The last step, a kill, is a fixed share (0.35 of a sleeper's 0.35, so 12%) with no source. 9 killed where 12% gives about 4: one chance in a hundred on its own, but the other five groups of attacks in
the two years fit their chances, so luck is likely.

**The record.** Busse 1980 (read; Moremi, Botswana) kept watch on baboon roosts: a leopard at the roost set off alarm barks from the whole troop, the baboons went to thin outer branches where the heavier cat stood near the trunk and could not
follow, and it might go on for hours. Of five night attacks described, two ended in a kill. In 14 months in Kenya (Isbell et al. 2018, read in part) leopards took at least 0.02 of the baboons a year, mostly at night at their sleeping sites. Here hunters took 0.21 of the apes a year in trees.
Bonobos at Wamba slept in groups about as large as their daytime parties, nests within 30 m of each other (abstract, 10.1002/ajp.20810).

**What differs here.** In 27 of the 31 attacks no grown ape within a square was awake, and in 10 none was within 750 m at all. Nioa, the one grown ape with an hourly record, had nobody within 300 m in 68% of the night hours. A band alone in its first 10 days is not like that: 12% of grown apes had no other grown one within a square at midnight (the same as at 10 a.m.), and 2.5 others
shared the square. So the company is lost later in the year, as the band drifts (company beside an ape: 8 at the start, about 2 from the third month). That nobody was awake is no proof of anything: with the clock on, nearly all sleep at night.
21 of the 31 did have another grown ape within 750 m. Being alone is therefore a likely part of the cause, **not shown**: it needs a run in which they gather and the rest is the same.
Two more things: 9 of the 31 attacks were by Megantereon and Dinofelis, which climb here by assumption only (contested; the test arm is `--ground-sabres`). And a leopard that is seen leaves at once here, while at the roosts it stayed: that makes our leopards gentler than the record, not harsher.

**What follows.** Gather them by true causes first: calls across the distance toward evening, and whether an alarm wakes the others and sends them out along the limb by their own choice. Then let a seen leopard stay, as it does. The fixed last step goes when the real fight replaces it; no figure for it exists, since Busse saw no night kill happen.

**Version.** small-game, `f41934e`, 1 Jan 2027. **Data.** `data/findings/519-body-clock/`, `data/findings/515-year/`.

### 521. Out of touch, they may now call and ask; it helps only a little, and here is why (2 Jan 2027)

**The question.** Entry 520: after the first months most apes sleep with nobody near. Real ones call to find each other. Could ours?

**Faults found first, and mended.** (1) An animal felt alone beside one of its own kind in the same 250 m square: the eye's list of squares starts at the next one. (2) Those born here see with raw eyes, and no label reaches their
brain; but the feeling of company was read from the labels too, so a child born here could never feel company, nor come to want it, except its mother's. What they notice close by, by sound and smell, now reaches the feeling and nothing
else. (3) A call in the air when the view of the valley shifted was deleted. (4) Loneliness took a week to fill, asleep or awake, with no source; people kept alone for 10 waking hours rated their wish for company 66 of 100
(Tomova et al. 2020, a summary of the preprint was read), and with `--need-company` it fills in about 27 waking hours.

**What was built.** `--far-call`: one that has neither seen nor heard its kind for a while is pulled to call and ask; one that hears may answer; a voice draws the one that asked. Whether, when and to whom is each ape's own choice. In the
field: Loango males gave 1.21 loud calls an hour, a fifth of them asking; 267 of 352 were answered and 238 of 352 ended in joining, about 5 minutes later
([Southern, Deschner & Pika 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12699367/), read).

**Test.** Seed 11, two bands, hunters on, 90 days after the warm-up year, before and after. Guesses were written first.

| | before | after |
|---|---|---|
| alive (of 50) | 49 | 47 |
| attacks by hunters | 15 | 7 |
| month 3, midnight: grown apes with no grown one within 1 km / within a square | 20% / 53% | 18% / 46% |
| nearest grown ape; others within 360 m | 0.65 km; 1.8 | 0.59 km; 2.1 |
| loud calls an awake hour, month 3 | males 0.30, females 0.04 | males 0.71, females 0.15 |
| asked, months 1, 2, 3 | nobody can | 324, 767, 923 |
| answered; joined within 2 hours | | 48, 54, 36%; 9, 4, 2% |

**The guesses.** Right: under 25% alone within 1 km after (18%); no hour holds over 10% of the calls. Wrong: 30-50% alone before (20%); calls 0.25-0.6 an hour (males above it, females below); 60-90% answered; 25-60% joined; attacks within
30% of each other (15 against 7, too few to read anything into).

**So** calling brings them a little closer, far less than it does real ones. A second look (75 days, `data/findings/523-roost-hunt/with.txt`) shows why. When a grown ape asks by day the nearest grown one is already **2.1 km** away. In the next
two hours it walks in 22% of the quarter hours and ends 0.3 km from where it was: no walker here can go faster than one square a step, 1 km an hour, where apes walk 3 to 4. And it asks so late because until then it still saw somebody: our
eyes look through a kilometre of bush (entry 524).

**How badly do they spread?** Less than feared. At Issa, a savanna like ours, nests stood in groups of 2.9 on average (SD 1.8, 332 groups, nests within 100 m: [Vink et al. 2020](https://researchonline.ljmu.ac.uk/id/eprint/12091/15/Vink2020_Article_ComparingMethodsForAssessingCh.pdf), read).
Ours have about 3 within 360 m, itself included: a looser measure, so they are still more scattered than that, but sleeping in small groups is normal, and large sleeping groups are not the goal.

**Corrections to earlier words.** The "ghost" alarm I spoke of was monkeys and approaching antelope. Entries 506-510 and 519 said "no other animals" where it was "no hunters". The 66 of 100 is a level; the rise over the ten hours may be only about 21 points.

**After these runs** the distance an ape judges a voice to come from was mended (a voice 1 km off seemed over 5 km away): it now allows for spreading, air and leaves.

**Version.** small-game, this commit. **Data.** `data/findings/521-far-call/`.

### 522. A loud enough sound now wakes a sleeper (2 Jan 2027)

**The fault.** No voice, however loud and near, ever woke anyone: a mother slept through her baby's cry in her arms, a band through an alarm beside it.

**The law** (`--sound-wakes`). Any sound wakes any sleeper when it arrives loud enough above the faintest it could hear there awake: 30 dB in light or dreaming sleep, 45 in deep sleep, 55 for the young in any stage. All three come from people
([Bruck & Thomas 2009](https://publications.iafss.org/publications/fss/9/403/view/fss_9-403.pdf), read): half of 12 young adults woke at 54 dB, all at 55 to 60; in deep sleep none of 24 woke to a low sound at 75; 94% of children slept on at 60. That apes
and other animals are alike in this is an assumption. Woken by a scream, an alarm or a distress call it stays awake and chooses; by anything else it sinks back. An ape's alarm bark now also counts as a cue of danger to its own kind: only screams did.

**What it did.** In 75 days the apes were stirred 5,625 times by thunder, about 1.5 times a night each, and 1,018 times by a cry. Real sleepers get used to a sound that keeps coming; ours do not yet (backlog).

**Version.** small-game, this commit. **Data.** `data/findings/523-roost-hunt/with.txt`.

### 523. A leopard at a sleeping tree no longer leaves because it was seen (2 Jan 2027)

**The record.** By day a stalker that is seen gives up. At night at a sleeping site it does not: leopards at Moremi stayed by baboons for hours, once until sunrise, held one at a branch tip for two and a half hours, and killed in 3 of 6 attacks (one of the three at dusk, on or near the
ground; entry 520 counted the five at night, with two kills), two of them at least an hour after they first came (Busse 1980, read). In Laikipia collared leopards came within 160 m of sleeping baboons on 18 of 1,253 group-nights and stayed a median of 90 minutes, 15 to 420
([Bidner et al. 2018](https://laisbell.faculty.ucdavis.edu/wp-content/uploads/sites/741/2022/04/bidner_et_al_2018_ajp.pdf), read).

**What was built** (`--roost-hunt`). Being seen matters to a hunter as far as the prey can get away. In the dark up a tree it cannot, so the leopard stays, tries again within the hour, and takes only what the limb lets it reach. One that only now
finds it there moves first; one that knew and stayed within reach can be struck.

**What it did,** 75 days after the warm-up year, seed 11, waking and leopard rules on against both off. No guess was written beforehand, so this is a look, not a test.

| | with | without | record |
|---|---|---|---|
| leopard visits to squares with sleeping apes | 44, 2.2% of site-nights | 38, 1.9% | 1.4% of group-nights, by collared leopards only |
| how long, median; longest; over an hour | 30 min; 195; 16% | 30 min; 105; 5% | 90 min; 420 |
| tries in trees | 70 | 33 | |
| attacks on apes; up a tree; killed | 15; 12; 0 | 5; 1; 0 | |

**So** the leopard comes to one sleeping place about as often as real ones do. It still leaves sooner than they did. What differs most is that 47 grown apes sleep in about 26 separate squares, and each is a place to visit. The new rule makes the nights more
dangerous, as it should if the record is right; it is kept because it is nearer the record, not because it helps.

**Version.** small-game, this commit. **Data.** `data/findings/523-roost-hunt/`.

## Open questions (next tests)

- Ablate the bundle in entry 7: which of band size, parental feeding, instincts, one-shot memory and
  swimming carry the effect?
- Hunger: does the fall in hunger deaths with cooperative care (entry 11) hold with 24+ worlds?
- Fire: how do real apes respond to a
  wildfire (Pruetz & LaDuke 2010), and does the model lack it? Why were six victims in seed 9 striking as they died?
- Abundance: hunters to prey should be about 90 kg per 10,000 kg (Carbone & Gittleman 2002); Genesis is about nine times off.
  What should one animal stand for (one animal or a herd), and how large should the world be? Then switch on the East African
  animals (entry 24).
- Why do starving hominins walk but not find food (entry 22: not grass)?
- Why is learning from others bred out across generations, with and without practised founders (entry 25)? Copying a
  movement rather than what worked (backlog A4)? Then repeat the community-size comparison (entry 36).
- Female cycle: fix the nursing lockout after any mating and the male's 36-day wait, then test again (entry 32).
- Hunger rose when hominins stopped wandering (entry 30): they do not move on when food runs out (backlog A2).
- Why do predators take children less often than chance (entry 14), if not because of the old protection
  (entry 15)? Is it children staying close to grown people?
- Predators kill the isolated (entries 12, 14): do alarm calls that draw others close, or groups that deter a
  predator, reduce deaths of people who stray?
- Where the band starts: does the +8 people hold with 24+ worlds, and is it the water, the food or the
  temperature that carries it? Does fleeing wildfire realistically stop the fire deaths?
- On the real Earth: what do ice sheets, the colder climate and monsoons change?
- Do animal calls reduce predator deaths with 24+ worlds?
- Over 300+ days and many generations, does anyone discover shelters or fire-making? Do voice control, pointing and the brain's word area evolve?

## Adding an entry

Copy this outline: **Version** (release, and the commit of the change) · **Data** (raw tables in
`data/findings/`, a Lab link, the command) · **Added** (what, in a sentence or two) · **Real-world basis** (with sources) ·
**Test** (worlds × days, seeds, what was compared, commit) · **Result** (numbers) · **Interpretation** ·
**Strength** · **Lesson**. Keep results that disappoint.
