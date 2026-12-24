# Entry 344 — the starvation override, at both ends of its range

Seed 11, 365 days, real-world preset, on top of entry 343. The 0 end is entry 343 itself: same seed, same code, this switch off.

| | **0 — off** (entry 343) | **5** | **20 — the far end** |
|---|---|---|---|
| died out on day | 158 | **239** | 141 |
| person-years lived | 3.51 | **4.76** | 4.50 |
| net energy | −1.07 | **−0.81** | −0.91 |
| hunger deaths | 14 | **13** | 16 |
| killed by a predator | 7 | 10 | 7 |
| thirst | 2 | 2 | 2 |
| born | 0 | 0 | 0 |

Hours a day (see the caveat below before reading these):

| | 0 — off | 5 | 20 |
|---|---|---|---|
| eat | 3.47 | 2.84 | 3.30 |
| mate | 0.96 | **0.59** | 1.12 |
| give | 0.77 | 0.71 | 0.78 |
| stand still | 1.67 | 1.81 | 2.09 |
| strike | 1.97 | **3.28** | 1.83 |

## The result: the middle beat both ends

At 5 the band lived **81 days longer than with the switch off, and 98 days longer than at full strength**. The effect is not
"more override is better" — it is a hump, and nobody testing a single value would have seen it. This is the case CLAUDE.md's rule
is for: *test uncertain numbers at both ends of their range*.

## What goes wrong at the far end

At 5 the behaviour moves the way the label says: mating falls (0.96 → 0.59) and striking rises sharply (1.97 → 3.28), which is
nut cracking — the food they are actually standing on. At 20 all of it reverses: mating RISES to 1.12, standing still RISES to
2.09, striking FALLS to 1.83.

The likely reason is saturation. The override subtracts `strength x need` from three actions, so at 20 with an empty body it
subtracts up to 20 from mating, giving and standing still. That is not a pull any more, it is a veto — and a veto on three
actions at once distorts what is left regardless of merit. A motivation that large stops being motivation. This is a reading of
the numbers, not a measurement: it has not been tested directly.

## What was already known to be missing, and was written down before the run

`prediction-written-before.txt` flagged it in advance: the eat-pull at `sim.js:672` fires for fruit, cooked food, meat, roots,
leaves and termites — **not nuts**. That is physically right, since an uncracked nut cannot be eaten. But the override also gives
no pull to STRIKE, and entry 342 measured that hominins are standing on nuts for **83.8%** of their blows. So for the commonest
food under their feet the override can neither feed them nor send them to crack it. That is a real hole in the mechanism, not a
number to adjust.

## Caveat on the hours

The hours are averaged over every person-step in the run, and the three arms have different numbers of people alive, of different
ages and health, for different lengths of time. Comparing hours BETWEEN arms is therefore confounded — a band with more healthy
adults alive mates more per step whatever the override does. The days survived, the person-years and the causes of death are the
solid part of this table; the hours are a hint.

## Scoring the ten guesses written before the run

**3 right, 7 wrong** — and the wrong ones are the useful ones.

- WRONG: at 20, eating rises (it fell, 3.47 → 3.30). WRONG: at 20, mating falls (it rose, 0.96 → 1.12). WRONG: at 20, giving
  falls (unchanged, 0.77 → 0.78). WRONG: at 20, hunger deaths fall below 14 (they rose to 16). WRONG: at 20, the band lives
  longer than day 158 (it died on 141). WRONG: arm B sits between arm A and the 0 end on person-years (4.76 is above both).
  WRONG: thirst deaths rise above 2 (they stayed at 2 in all three arms).
- RIGHT: the band still dies out inside the year at every strength. RIGHT: total deaths barely move (25 in each arm).
  RIGHT: the energy ledger destroys nothing at either end (unrecorded 0, leakSteps 0, both arms).

I predicted the override would work in the direction written on its label, most strongly where it is strongest. At its strongest
it did the opposite of all four of its stated effects.

## What is NOT concluded

5 is not adopted. One seed, one year, no measurement behind the number — it is the best of three points on a curve, which is a
reason to run more seeds and more of the range, not a value to set. Picking 5 because the band lived longest would be tuning
toward survival, which CLAUDE.md forbids.
