# Entry 343 — poison is a property, and one sickening meal teaches

Seed 11, 365 days, real-world preset. Compared with entry 342 (day 276), which is the same world without this change.

## The fix did exactly what it was built to do

| | entry 342 | entry 343 |
|---|---|---|
| deaths from poisoned berries | **5 of 25** | **0** |
| refusals of a food that made them ill | 0 (the mechanism was off) | **3,176** |
| poison acting through the substance property | — | 89 times |

## And the band did worse

| | entry 342 | entry 343 |
|---|---|---|
| died out on day | 276 | **158** |
| person-years lived | 4.32 | 3.51 |
| hunger deaths | 11 | **14** |
| net energy | −0.68 units/day | **−1.07** |
| feeding | 3.10 h/day | 3.47 h/day |

## Why, and it is not a bug

**The poisonous berries were food.** Eating them gives `b × 10 × MEAL(a)` of store — the same line that takes the health away gives
energy. Refusing them for 90 days after one sickening meal removes a calorie source from a band that was already 0.68 units a day short.
The poison was killing people who were close to starving; taking the poison away made them starve instead, sooner.

**The law is not reverted.** CLAUDE.md: never tune a number toward survival, and `prediction-written-before.txt` said so before the run —
*"If deaths do not fall at all, say so: the poison may simply have been taking people who were about to die of hunger, which is worth
knowing and is not a reason to undo any of this."* Harm following dose, poison being a property, and a lesson as large as the wound are
right whatever they do to the population.

## What the result argues for next, and it is a new thought

Now that **harm follows the dose**, an all-or-nothing refusal is the wrong shape. A nibble costs a tenth of what a mouthful costs, so the
behaviour that pays is to eat a little, not to refuse for three months. Real primates do eat mildly toxic plants, in small amounts.
`--berry-aversion` is a binary switch written when the harm was a flat 22 whatever the dose; the two changes have not been made consistent
with each other. The honest next arm is the aversion length at both ends of its registered range (0–3,650 days), with the dose-dependence
now in place.

## Scoring the nine guesses written before the run

6 right, 2 wrong, 1 not measured.

- RIGHT: poison deaths fall to one or none (0); the band still dies inside the year; hunger is still the largest cause; total deaths stay at
  25; the aversion fires more than once (3,176); the ledger destroys nothing (unrecorded 0, leakSteps 0).
- **WRONG:** "the band lasts longer than day 276" — it died on day 158. **WRONG:** "feeding barely moves from 3.1 h" — it rose to 3.47 h.
- Not measured: the share of deaths that are children; this runner does not record ages.
