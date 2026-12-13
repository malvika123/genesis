# Survival scan, 13 Dec 2026

The owner asked for a scan of the code for bugs and gaps that could stop the hominins surviving the way real hominins did. This scan covered every place energy or water enters or leaves a hominin's body (`src/sim.js`), the walking code, per-step chances that are not tied to the clock, pregnancy and nursing, and the settings for each kind (`src/config.js`). It did **not** cover the brain and learning code (`brain.js`, `lessons.js`), how predators choose what to do, or the mating reward (cloud review step 1).

## Bugs (units wrong)

| # | What | Where | Size | Switch (off by default) |
|---|---|---|---|---|
| 1 | Walking one valley square is charged as walking 3 km (the globe's square). A valley square is 250 m, so walking costs 12 times too much. | `walkCost`, sim.js | Effort was about 2.3 of about 12 units a day (entry 226), most of it walking; fixed, about 0.2 | `--walk-square` (entry 236) |
| 2 | When a mother gives food she loses 12 units and the child gains 12. But units are relative to body size, so the same food is worth several times more to a small child. Most of the food was lost. | A_GIVE, sim.js | Gift cost mothers more than it helped (entries 226b, 233) | `--give-fair` (entry 235) |
| 3 | Walking speed is set in globe squares per step, so in the valley a hominin walks about 150 m an hour (about 12 times too slow). Known (entry 138), but entry 138's verdict that faster walking kills was measured with bug 1 in place: at 12 times the speed it also paid 12 times too much per km. That verdict needs re-running with `--walk-square`. | `mvv`, sim.js | Large: slow to reach food and water | `--valley-speed` (exists) |
| 4 | Fixed-habit probe (my own): v1 ignored river water and v2 fled every hunter in sight. Both are fixed (v3). | `fixedHabit` | The probe only | `--fixed-habit-probe` |

## Gaps (numbers far from the real record)

| # | What | Direction |
|---|---|---|
| 5 | Pregnancy costs 8.8 units in all (real: roughly 10-20% more energy a day for about 7 months, well over 100 units). Milk's fixed cost is 13 units over 4 years. The real nursing cost is the 0.03 per nursing step paid by the mother (about 3 units a day). | Too easy on mothers |
| 6 | Water: 4 units a day out of 100, so about 25 days without drinking (real: a few days in heat). | Too easy |
| 7 | Hunger and thirst do not wake a sleeper; only pain does. | Small |
| 8 | Climbing a tree costs 0.2 units (about 14 times the physics). | Small (about 2% of a day) |
| 9 | Falling out of a tree asleep: 0.00005 per step, about one fall per sleeper in two years, 12 hp each. | Probably high; unsourced |
| 10 | Full to dead after 10-14 days without food (entry 164); real primates last weeks. `--fat-f` did not fix female starvation (entry 213). | Too harsh |
| 11 | Hearing and "close enough to watch" assume 3 km squares (`talk.js`, `--honest-who`). | Not checked for effect |
| 12 | Environment timescales (entries 229-233): fixed behind switches. Leaf calendar, soil store of 330 mm and a year's spin-up were built in entry 235. | Being tested |

## Fixed 13 Dec (all switches, off by default; entry 237)

- 3: `--valley-speed 12` (exists): every kind at the globe's km per step, capped at one 250 m square per 15 minutes.
- 5: `--preg-real 0.25`: gestation raises the daily need by 25% (primates: Key & Ross 1999). Lactation (about 32% more while nursing) left as is. Corrected 13 Dec: the earlier note said the primate range is 50-100% (Key & Ross 1999), but I could not find that figure. Mammals need 66-188% more while nursing, primates sit at the low end of that range (Dufour & Sauther 2002, cited in Murray et al. 2009, Behav Ecol), and chimpanzee mothers do not feed much longer while nursing (54% against 59% of the day, Gombe; Murray et al. 2009). 32% is not clearly wrong, so it is not changed.
- 6: `--thirst-days 5`: a full body lasts 5 days without drinking before heat; the heat drain makes it about 3-4 days in heat (Tipton 2025: about 3 days in heat, a week or more in comfort).
- 7: `--need-wakes`: below 20 energy or 20 water a hominin does not sleep on (an assumption).
- 8: `--climb-physics`: climbing to a nest 12 m up costs what lifting the body costs at 25% efficiency (nest height an assumption).
- 9 (tree falls) and 10 (days to starve): not changed. No evidence found for fall rates, and chimpanzees are lean with a small fat margin (Pontzer et al.), so 10-14 days may be close; kept as open questions.
- 11: `--sound-square` (entry 238): sound distances in the valley use 250 m squares. Before, a call one square away was worked out as 3 km away, so voices were heard only inside the same square; now a calling voice carries about 1.3 km (5 squares), a roar about 7 km. `--honest-who` (watching only within the same square) is fine in the valley: a 250 m square is within sight.

## Tests queued (prediction in `data/findings/235-season-fixes/prediction-written-before.txt`)

Seeds 1-4, 365 days: A0 (old world), A1 (+walk-square), A2 (A1 + real speed), A3 (A2 + all body fixes), B1 (corrected world + give-fair, leaf-cal, soil 330, spin-up), B2 (B1 + walk-square), B3 (B2 + real speed + body fixes). The identical-worlds check for the new switches runs before any merge to develop.

## Found later, 13 Dec

- **Feeding speed (fixed behind `--intake-rate`, entry 239).** One 15-minute bite of fruit could give a 30 kg female about 49 units (about 9,000 kcal, six days of food). Wild chimpanzees take in ripe fruit at 12.2 kcal a minute, young leaves 7.8, pith 6.0, seeds 2.8, and feed about 304 minutes a day (Kibale; Uwimbabazi et al.). With the switch one step gives at most about 1 unit of fruit. Meat, nuts and marrow are not capped yet: no measured eating rate (kcal a minute) was found for chimpanzee meat eating or nut cracking (searched 13 Dec; Boesch & Boesch 1983 and Günther & Boesch 1993 may hold one but could not be read). Nuts give 0.3-1.0 of about 12 units a day (entry 225), so the hole is small. Left open rather than guessed.
- **Sleep length (not changed).** Hominins sleep about 8 hours; chimpanzees sleep about 9.7 (Samson & Nunn 2015) and spend about 11-12 hours in the nest. Small effect on energy; listed.

## How real apes and hominins lived through harsh valleys, against the code (13 Dec, second scan)

| How the real ones coped | Evidence | In the model? |
|---|---|---|
| Rest through the midday heat (savanna chimpanzees rest 5-7 hours a day; baboons shift activity to morning and afternoon) | Fongoli (Wessling et al. 2018); chacma baboons (Sci Rep 2025; McFarland et al.) | **Missing in effect.** Heat load (`heatOf`, climate.js) depends on air temperature, shade and water, not on whether the body is working: walking in the noon sun costs the same water as resting in shade, so there is nothing to learn from resting. |
| Stay close to reliable water in the dry season; drink daily | Fongoli (Wessling et al. 2018) | Partly: pans (entry 240), site fidelity (`--fidelity`, off by default). |
| Dig wells in dry sandy riverbeds | Semliki (91 wells in two days, 2006), Mahale, Assirik | Missing. Rivers in the valley never dry, so not urgent yet. |
| Mob and chase leopards; big males pull an infant from a leopard | Taï (Boesch 1991), Gombe | **Missing.** A hominin cannot act against a predator at all (only flee, climb, call), so defence cannot be learned. Note: bigger groups do not get fewer leopard attacks (Zuberbühler 2002 found the opposite), so no "safety in numbers" rule should be added. |
| Caves and pools to cool off | Fongoli | Caves removed from the valley ("no habitual cave use at 2.5 Ma"); chimpanzees do use them, so this may be worth revisiting. |
| Learn foraging from the mother over about 5 years | Budongo, Gombe | Present (copying, mother pull). Founders arrive trained; children born blank. |
| Underground foods, sedges, termites, marrow, scavenging | Isotopes (P. boisei C4), USO reviews | Present. |
