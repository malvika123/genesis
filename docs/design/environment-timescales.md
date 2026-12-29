# Environment timescales: does each slow process run at a real speed? (owner's question, 10 Dec 2026; audit started)

**Why.** Most per-step rates in the environment were set when a year was 288 steps (3 days). The valley runs a 365-day year (35,040 steps), about 122 times longer. A rate left as it was runs about 122 times too fast against the seasons. Entries 228-229 found the first case (the weather replay). This file lists every slow process, its speed in the model against what is real, and what is done. Do not close an item without a source.

| Process | Where | Model speed now (365-day year) | Real speed | Status |
|---|---|---|---|---|
| Rain and humidity seasons | `weather.js` `vfIdx`, `valleyforce.js` | a recorded 288-step year replayed one step per step: seasons last hours, soil never dries (entry 228: soil moisture 0.94-0.96 all year) | monsoon: June-September 50-80% of rain, dry October-March today (Afar); Pliocene Hadar wetter, 800-1200 mm a year, still monsoonal | **Fixed as a switch** (`--weather-year`, `--valley-rain-mm`, `--soil-cap-mm`). Entry 451: the real world had `valley-rain-mm 0` ('as recorded') and soil 330, so the season's shape was right but the amount about 100 times too much (2,492 mm in ten days); now 1,000 mm (800-1,200) and 180 mm, and 1,000 is the default |
| Soil water drain, evaporation | `weather.js` ~192-227 (0.0006 a step; evaporation by heat and dryness) | drains 6% of the store a day; 0.0006 has no source in `docs/ASSUMPTIONS.md` | root-zone water lasts weeks to months in the dry season | **Open**: look up; check after the moisture run |
| Tree cover growth and die-back | `forest.js` `updateForest` (0.003 and 0.006 every 8 steps) | regrowth time constant about 28 days, die-back about 14 days | savanna woody cover changes over years to decades | **Fixed with `--weather-year`** (rates scaled by 288 over the year length: about 9 years to regrow, 5 to thin); source for the real figure still to add |
| Root (USO) regrowth after eating | `items.js:109` (0.0016 x cap a step) | back to full in about a week of growing weather | no source found; tubers need a growing season at least | **Open**: no change without evidence (roots are 40-50% of energy, entry 225; roots above 0.05 on 99% of land, entry 228) |
| Root supply and density | `items.js` `rootCap` | roots above the eatable amount on 99% of land squares | no density figures found (search found only woody root biomass) | **Open** |
| Grass regrowth | `sim.js` ~21-27 (logistic 0.006 a step) | doubles in about two days at full growth | weeks after grazing in the rains | **Open**: check |
| Young leaves | `forest.js` `updateDiet` (`ylRate` 0.03, die-down 0.05 a step) | regrow in about 8 hours, thin in 5 hours | a flush follows the rains over weeks | **Open** (marked an assumption already) |
| Termites | `termRate` 0.05 a step | back within hours | mound supply used by hand: hours to days is plausible | **Open**, low priority |
| Nuts | `items.js:117` | decay 0.9998 a step (about 52 days), growth with trees | nuts fall in a season, rot or are eaten over weeks to months | **Open** |
| Soil settling after trampling | `sim.js` 0.0002 a step | about 52 days | months | looks right |
| Fruit | `forest.js` fruit calendar | scaled by the year length already (`TY`) | | looks right |

**Rule.** When a rate is a time over days to years, give it in days (or in years), source it, and convert with `TY`; no raw per-step number for anything that has a season.

## Added 11 Dec 2026 (entry 230b): the first things the real-weather world exposed
- **Fire and trees.** `fire.js` takes 0.02 of tree cover per burning step; one dry-season grass fire took tree cover to 0.001 across four worlds and killed 62 people. Real savanna trees mostly survive grass fires (top-kill and resprout; Laikipia, Kenya). **Open:** set from sources.
- **Fire avoidance.** Fongoli chimpanzees stay clear of fire calmly (Pruetz and Herzog 2017). **Open:** why 62 burned in the model.
- **Dry-month intake.** A 10-15% fall in fruit and leaf gain in the first dry month starves a quarter of the band, because the band is at break-even. **Open:** real fruit and leaf seasonality, real dry-season fallback foods.
