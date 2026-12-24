# Entry 345 — the starvation override across five seeds: entry 344's gain was noise

Seeds 11-15, 365 days, real-world preset, on top of entry 343. Both arms at the same five seeds.

| seed | days off | days at 5 | diff | person-yrs off | at 5 | diff | thirst deaths |
|---|---|---|---|---|---|---|---|
| 11 | 158 | 239 | **+81** | 3.50 | 4.76 | +1.25 | 2 |
| 12 | 108 | 127 | +19 | 2.68 | 3.79 | +1.10 | 6 |
| 13 | **352** | 104 | **−248** | 3.68 | 1.71 | −1.97 | 15 |
| 14 | 210 | 221 | +11 | 2.68 | 3.05 | +0.37 | 13 |
| 15 | 94 | 127 | +33 | 1.12 | 1.27 | +0.15 | 18 |
| **mean** | **184** | **164** | **−21** | 2.73 | 2.92 | +0.18 | |

## The answer: noise

```
SPREAD BETWEEN SEEDS, days survived:  258  (off: 94 to 352)
GAP BETWEEN ARMS, days survived:       21  (and it favours OFF)
```

**The spread between seeds is twelve times the gap between arms.** Entry 344's +81 days on seed 11 was one draw from a
distribution 258 days wide. Seed 11 is also the seed that MOTIVATED the test, and it turns out to be the most favourable of the
five — the classic way a result selects itself.

The two measures disagree, which is itself the signal: person-years favour 5 (4 of 5 seeds, +0.18 mean) while days survived
favour off (−21 mean), because seed 13 off ran 352 days. When two reasonable measures of the same thing point opposite ways on
five samples, there is no effect to report.

**Entry 344 is recorded as unconfirmed. `starve` is not set, at either value.** Five seeds on one laptop is a small sample and
that limit is part of this result; the answer is not "run more seeds until it reaches significance", which is the same error
wearing a bigger number.

## The larger finding: this week rested on one seed, and that seed is unusual

| | hunger largest | thirst largest |
|---|---|---|
| of the ten runs | **4** | **6** |

Seed 11 has **2** thirst deaths. Seeds 13, 14 and 15 have **15, 13 and 18**. These are not the same world with different dice —
some of these valleys kill by thirst and some by hunger, and the character is set by where the founders begin relative to water.

Entries 339 to 344 were all run on seed 11, and all of them reasoned about hunger: the gut, the mate cost, the autopsy that found
people starving on top of food, the poison berries, this override. **That whole chain was built on the one seed in five that is a
hunger world.** Nothing in it is thereby wrong, but none of it has been shown to hold in a world that kills by thirst, and in six
of ten runs here thirst is what kills.

That is the thing to fix next, and it is a method, not a mechanism: a finding on one seed is a hypothesis.

## Scoring the nine guesses written before the run

**8 right, 1 wrong.**

- RIGHT: 5 beats 0 on person-years in at least 4 of 5 seeds (exactly 4). RIGHT: the median gain is smaller than seed 11's +81
  (median +19). RIGHT: at least one seed where 5 is worse (seed 13, by 248 days). RIGHT: the spread between seeds is larger than
  the gap between arms (258 against 21) — seed noise dominates. RIGHT: no band survived the year in either arm at any seed (the
  best was 352 of 365). RIGHT: zero births in all ten runs. RIGHT: striking rises at 5 in most seeds (3 of 5). RIGHT: the energy
  ledger destroys nothing in all ten (unrecorded 0, leakSteps 0, every run).
- **WRONG:** "hunger is the largest single cause in most of the ten runs" — thirst was, in 6 of 10. This is the wrong guess that
  matters most, and it is what produced the finding above.
