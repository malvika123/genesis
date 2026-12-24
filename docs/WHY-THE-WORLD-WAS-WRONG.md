# Why the world was not right, and what changed when the real physics went in

**The owner, 22 Dec 2026:** *"so in read whatever is needed, right physics, chem maths, right world, better life. we will have reasons why
the world was not right and how after adding all these it got right."*

This is the claim the project is now making, and this file is the ledger that will either support it or sink it.

## The claim, stated so it can fail

> Bands die out in this world around year 4.6 not because the numbers are mistuned, but because **pieces of real physics, chemistry and
> biology are missing**. Put the real ones in, and survival follows without anything being tuned toward it.

That is a strong claim, and it is worth making only because it can be wrong. It would be wrong if: the physics goes in faithfully and the
bands still die; or survival improves only when a number is nudged rather than when a mechanism is added; or each addition helps a little
in a way that is indistinguishable from fitting.

## The trap, and the rule that avoids it

There is an obvious way to fake this result: keep adding mechanisms until the population survives, then stop and declare the cause found.
That is tuning with extra steps - selecting *mechanisms* by outcome instead of selecting *numbers* by outcome. CLAUDE.md already forbids the
second; this file extends it to the first.

**The rule: what goes in next is decided by what reality has and this world lacks - never by what would help.** The gap list in
`docs/design/physics-properties.md` is written from the books, not from the death causes. And every entry below records a prediction made
*before* the run, so that a mechanism which does nothing is recorded as doing nothing.

A mechanism that makes survival **worse** is as valuable a result as one that helps, and must be kept if it is real. The world is meant to
be right, not kind.

## The ledger

Each row: what was missing, what stood in its place, what the evidence says, and - the column that matters - **what measurably changed**.
A row with an empty last column is work done and nothing proven. Most rows start that way, and saying so is the point.

| # | what was missing | what stood in its place | source | built? | measured effect on survival |
|---|---|---|---|---|---|
| 1 | Picking a thing up is force against what holds it | an if-else ladder over seven named things, pyrite first | - | yes (entry 333) | **not measured** |
| 2 | Angle of repose: how steep a heap of grains stands | a cohesion gate I invented, which refused dry sand | Wikipedia / Engineering Toolbox tables; dry sand 34 deg, damp 40, soaked 22 | yes | **not measured** |
| 3 | Containment: a hollow holds what its shape allows | three separate hard-coded hollows (pans, tree holes, dug scoops) | depth x area; one law | partly - held things only | **not measured** |
| 4 | A film clings to what is drawn out of a liquid | nothing: sticky things could not be carried | Landau-Levich, film as viscosity^(2/3) | yes | **not measured** |
| 5 | Substances are mixtures of constituents | 741 hand-typed numbers on 29 substances, 126 of them assumptions | chemistry: pure substances and mixtures | layer built, world does not read it yet | **not measured** |
| 6 | Stiffness and strength come from porosity and load direction | `toughness`, an invented 0-5000 scale with no units | Gibson & Ashby ch. 11; USDA Wood Handbook table 5-11a | law built, not wired in | **not measured** |
| 7 | Wetting: whether a liquid clings to a solid at all | viscosity alone, anchored at honey | NCERT 9.6.3, angle of contact | **no** - needs interfacial tensions we do not have | - |
| 8 | A body losing heat to air, wet fur and the night sky | assorted numbers assembled from papers | NCERT ch. 10: Fourier, Stefan-Boltzmann, Newton cooling. Values still missing | laws read, values missing | - |
| 10 | A blow is force: momentum over contact time | `kg >= 0.3 && hard >= 0.6`, two chosen thresholds | nut forces measured on the nuts wild chimpanzees crack: Coula 2,720 N, Parinari 8,000 N, Panda 9,570-12,500 N | **yes - wired into `toolHammer`, entry 335** | behaviour **unchanged** (test asserts the old rule is exactly reproduced), so the reason moved from asserted to measured without moving the food supply |
| 11 | Friction, and what heat does to wood | nothing at all - there was no friction law, and fire-making has been broken since 14 Nov | dry wood on wood 0.25-0.50 (CRC); wood heat capacity `cp0 = 0.1031 + 0.003867T` kJ/kg/K and conductivity 0.10-0.14 W/m/K (USDA Wood Handbook) | laws added, **not yet wired into fire-making** | - |
| 9 | Mosquitoes seeking hosts | malaria needs a bite, but mosquitoes do not move toward people | Ross-Macdonald | **no** - transmission does not sustain | - |
| 12 | Where a snake can reach you | `SNAKE[i]` read as "an adder is at my feet", with a flat 0.02 chance every 15-minute step | the adder's own strike reach, 0.4 m, already a law and read by nothing but the stick path; and `biteRatePerYear` 0.0044 a person a year (Samburu), already a law | **yes - the chance is now swept corridor over the area of the square, entry 339** | **142 bites a person a year measured, against 0.0044 real: 32,000x too high.** Nine of 25 deaths in entry 338. After the fix: **0 bites in 1.78 person-years**, where the real rate predicts 0.008 |
| 13 | Whether a hand can choose to take a camouflaged ambusher | `pickUp` offered the adder as a loose find on every square that held one; `onGround: false` was declared in the registry and read only by the rotting process | a puff adder's living is not being seen; field reports put bites down to inadvertent treading and to hands reaching into cover | **yes - a means shorter than the strike reach is refused, entry 339** | this, not the treading, was the real killer: **26 bites a person a year, 38 of 38 in a 30-day world** |

**Almost every row's last column is still empty.** Eleven pieces identified, eight built, **one wired into the world so far** (row 10), and
not one yet measured against survival. That is the honest state on 22 Dec 2026.

Row 10 is the pattern the rest should follow, and it is worth spelling out because it is the only way this ledger stays honest. When a law
replaces a rule, the **first** test is not that the law is beautiful - it is that the world does not move. `tests/blow.test.js` walks every
form a hand can hold and asserts that the physics gives the same answer the old threshold gave, for every one of them. If it had disagreed,
the valley's food supply would have shifted inside a refactor instead of inside a finding, and no later survival number could be attributed
to anything. Wire first so nothing changes; then change things on purpose, one at a time, with a prediction written first.

A consequence that fell straight out of row 10, and is a finding waiting to be made: **nothing in this valley can crack a hard nut.** A
0.5 kg cobble delivers 4.3 kN, which opens Coula (2,720 N) and nothing above it. Wild chimpanzees use hammers of several kilograms for
Panda oleosa. So either this world's stones are too light, or its nuts are the easy kind - and which it is has never been decided, because
until now "can it crack a nut" was a threshold rather than a force.

## How a row gets filled

The same way every other finding here is made: a findings folder, a prediction written before the run, several seeds, and the result
recorded whichever way it falls. The measure is the one in `docs/HANDOVER.md` - bands die out around year 4.6, deaths 3-4x too high against
births that are about right - so a row's effect is the change in time-to-extinction and in the cause-of-death breakdown.

Two cautions for when the column starts filling:

- **One pattern is not enough.** Grimm et al. (2005): a single pattern can always be fitted by cheating. A mechanism counts when it moves
  several real patterns at once - survival *and* the death causes *and* the time budget.
- **A switch can be on while its code sleeps.** `used()` marks and `tests/features-really-run.test.js` exist because a result from a
  sleeping feature is a false positive. Every row above needs its mark before its number is believed.
