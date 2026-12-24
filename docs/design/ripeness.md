# One law for ripening, not five (entry 337)

The owner, 22 Dec 2026: *"fruits and everything, not just food, but other things that grow, has stages — some are bitter when
young, then sweet when ripe, and then tastes bad when it goes stale or bad."*

## What exists now

Nothing. `fruit` is declared in `src/forest.js` as "ripe fruit on those trees": it **appears already ripe**, and the only later
change is rotting once it has fallen (`decayDaysAt20`). There is no unripe stage and no overripe stage. Young leaves (`YL`) and
mature leaves are two separate stores, which is a crude two-stage model written as two things rather than one property.

## The law

A growing thing carries **one property, `stage`**: 0 at set, 1 at ripe or mature, above 1 past its best. Taste and nutrition are
read from it by laws that name no thing, so the same law serves unripe fruit, ripe fruit, overripe fruit, young and mature
leaves, and green against cured grass.

| what changes with stage | direction | evidence |
|---|---|---|
| **bitter / astringent** | **falls** as it ripens | unripe fruit carries condensed tannins that cause astringency and reduce protein availability; tannins lose their astringency during ripening, as they polymerise and as acetaldehyde binds them to each other |
| **sweet** | **rises** as it ripens | the starch reserve is converted to soluble sugars while dry matter stays about the same — in mango tied to amylase activity. Final soluble solids ≈ **14–20%** in mango, **15–25%** in banana |
| **sour** | **CONTESTED — stays neutral** | mango acidity "declined linearly with advancement in ripening period"; a Kluai Khai banana "maintained a high level during the ripening process" and may accumulate acids. The evidence points both ways, so the law must not pick a side |
| **past its best** | tastes bad | reuse the rot law already here (`decayDaysAt20`, Q10 and moisture), rather than writing a second one |
| **young leaves** | less tannin, more protein | there is less tannin in young leaves than in old; Bai Hokou gorillas relied on highly proteinaceous young leaves, low in fibre and tannins, in the low-fruit season; astringency is what sends leaf-eaters after sweet young leaves |

**Sourness is the interesting one.** By this project's own rule a contested number stays neutral and the run decides, so `sour`
does **not** get a ripening direction. It becomes a per-kind property with a range that allows both, and whether a sour fruit
gets sweeter or stays sharp is a property of the kind, not of ripening.

## Why this is worth building, beyond realism

Three properties that are already declared and read by nothing (`sour`, `season`, and taste as a *sensation* rather than a
nudge) are all waiting on this. A fruit that is bitter young and sweet ripe is the first food in this world where **when** you
eat it matters — which is the first thing worth a creature learning, and the first worth passing to a child. Until now every
fruit was equally good whenever it was there.

## What must be true before any of it is believed

Run a year and compare against the real record: ripe fruit preferred over unripe (primate frugivores prefer mature or ripe
fruit), young leaves eaten in the low-fruit season, and feeding time unchanged or closer to the 5.2-hour chimpanzee day — not
further from it. A prediction goes in `data/findings/337-ripeness/prediction-written-before.txt` **before** the run.
