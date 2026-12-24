# Entry 355 — why no child has ever been born: 226 is bigger than 184

**Run.** Seed 11, real-world preset, 60 days, `--hunger-mate` at 6 and at 0, with a diagnostic probe at the
conception gate (guarded by `__MATE`, never a result).
**Data.** `/private/tmp/.../mate-6.txt`, `mate-0.txt`, `mate-hist.txt`; prediction-free (an autopsy, not an arm).

## The chain, measured

| gate | hunger-mate 6 | hunger-mate 0 |
|---|---|---|
| founders old enough to breed | 14 of 25 (**6 female**) | same |
| matings that happened | 932 | 1,483 |
| of those, in the fertile days 8-12 | **104** | — |
| conceptions | **1** | 0 |
| days when ANY mature female could mate | **15 of 60** | — |

Her cycle day across all matings: `d0=54 d1=78 d2=168 d3=201 d4=102 d5=111 d6=96 d7=18 d8=23 d9=25 d10=34 d11=14 d12=8`

## Nothing in the mating path is broken

Every gate matches its evidence:
- cycle 36 days, swelling 13, ovulation near its end, fertile window 5 days (Deschner et al. 2003, 2004;
  Emery Thompson 2005) - and the 5-day window ending at ovulation is the sperm-survival fact expressed as
  something observable, so no sperm model is needed;
- 20% of cycles conceptive, from the cycles-to-conception counts in wild chimpanzees (about 4.7 at Gombe,
  8.9 at Mahale, 12-19 at Tai: Deschner & Boesch 2007);
- 4 distinct females over about 1.7 cycles at 20% each = **1.4 conceptions expected. One happened.**

`hunger-mate` is innocent: switching it off made them mate MORE and conceive LESS.

## The cause

```
gestation            226 days   (gest 0.62 years, src/config.js)
mean band survival   184 days   (entry 345, five seeds: 158, 108, 352, 210, 94)
```

| seed | died out | window to conceive in | birth possible? |
|---|---|---|---|
| 11 | 158 | none | **no** |
| 12 | 108 | none | **no** |
| 13 | 352 | 126 days | yes |
| 14 | 210 | none | **no** |
| 15 | 94 | none | **no** |

**In four of five seeds a birth is arithmetically impossible.** The band dies before any pregnancy can
finish. Thirty-six runs of zero births across entries 343, 344, 345, 348, 351, 353 and 354 have one cause,
and it is subtraction.

## What this settles

- The dream (entry 354) failed for the same reason, one level down: its labelled band died inside its own
  year, so there were no children to hand anything to.
- Every mechanism chased on 22-24 December was downstream of this: poison berries, futile striking, thirst
  search, dehydration weakness, the lean reserve, tree holes.
- **The only number that matters is how long a band survives.** Nothing can produce a second generation
  until bands reliably pass about 250 days - gestation plus time to conceive.

## What it does NOT say

It does not say the band should be made to survive by softening the world. The survival shortfall is the
finding; the cause of the deaths (thirst in 6 of 10 runs, hunger in 4) is where the work goes.

## Left in place

A diagnostic at the conception gate in `src/sim.js`, guarded by `globalThis.__MATE`, recording the cycle-day
histogram and whether the female was fertile. It is a probe, not a feature, in the same style as the
diagnostics already there. Said so rather than removed quietly.
