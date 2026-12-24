# Entry 346 — why they die of thirst in a valley with water in it

Seed 15, where 18 of 25 died of thirst. Entry 345 showed that six of ten runs are thirst worlds, not hunger worlds, and that
entries 339-344 were all run on the one seed in five that kills by hunger.

## They cannot find water, and there are four separate reasons, none of which is a bug

**1. They cannot see it.** Measured on seed 15 at the start:

| | |
|---|---|
| water squares | 427 of 48,000 = **0.9% of the valley** |
| sight radius (median `a.g.v`) | 4.9 squares = **1,220 m** |
| distance to the nearest water (median) | 7.1 squares = **1,768 m** |
| founders who could see water at all | **9 of 25** |
| person-steps where the water channel lit, over 3 days | **0 of 7,105** |

The sight radius itself is reasonable for open savanna. The water is simply further away than that, for most people, most of the
time — and in practice the channel never lit once, so even the 9 who were nominally in range saw nothing usable.

**2. They cannot hear it.** `water-hear` — *"A river is heard within this many squares, seen or not"* — is not set.

**3. They cannot remember where it was.** `water-strength` (*"a thirsty drink strengthens a place"*) and `water-trust`
(*"remembered water seen wet long ago is trusted less"*) are both not set.

**4. The water that never dries does not exist.** `springs` (*"they never dry"*, Cuthbert et al.) and `tree-holes`
(*"chimpanzees at Taï"*) are both not set.

**So a person who drank at a river yesterday has no way to go back to it.** Every drink is found by luck, in a valley where
water covers under one square in a hundred and is invisible from where they stand.

## The thing worth taking away

Every one of those four is a **declared gap** in `NEEDS_A_VALUE`, each honestly stating the number that is missing, each with a
real source behind the mechanism. Not one of them is forgotten in the way `berry-aversion` was. The preset is behaving exactly as
designed.

**But nobody ever added them up.** Four individually honest "we have no number for this" entries combine into one unstated fact:
*hominins have no means whatever of finding water.* The gate reports gaps one at a time, so a capability can be wholly absent
while every single entry about it reads as careful and deliberate.

That is a gap in how the gaps are reported, and it is the next thing to fix — not another number.

## What is NOT concluded

No value is proposed for any of the five settings. Three of them (`springs`, `tree-holes`, `water-hear`) have real literature
behind the mechanism and would need a figure found and registered with a range before anything is switched on. Choosing numbers
now, with thirst deaths as the target, would be tuning toward survival.
