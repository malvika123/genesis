# Patchy storm rain in the valley (`--patchy-rain`)

Written 25 Dec 2026, **before any measurement run**. Backlog item "Patchy storm rain in the valley" (19 Dec 2026) and
`docs/CAUSE-AUDIT.md` fault 2.

## The fault

`src/weather.js` had, for every square of the valley:

```js
if (SOC.valley) r = VRAIN;   // the valley: the globe's rain at Gona, the same everywhere
```

The Gona station record's total for the step fell on all 48,000 squares at once. The audit calls this one fault seen from two
ends: because there is no storm anywhere in particular, the uniformly-random lightning placement at `weather.js:258-259`
cannot be fixed on its own — *"a real storm is a cell a few kilometres across; most of a 50 km valley stays dry while one part
is soaked, and dry lightning often strikes outside the rain altogether."* The backlog adds that it biases natural fire low and
makes drinkable water appear everywhere at once.

## What real convective rain looks like

| What | Figure | Source |
| --- | --- | --- |
| East African convective systems | most under 400 km² (about 20 km across), most lasting under an hour | Hill et al. 2023, *Q J R Meteorol Soc* 149, "Convective systems and rainfall in East Africa" (six-year satellite climatology; about 59% of the region's rain comes from the tracked systems) |
| Long-lived MCSs over Ethiopia | effective diameter about 300 km, about 10 hours | Monthly Weather Review 146 (2018), convection-permitting study of northern Africa |
| Convective cells, radar, dry climate | about 90 km² (roughly 10 km across), moving about 13 m/s, living about 18 minutes | Belachsen et al. 2017, *Hydrol Earth Syst Sci* 21, 5165-5180 (Dead Sea region) |
| Daily gauge rain, semi-arid southern Africa | carries only about 10 km from the gauge for isolated summer convection | Sharon 1987, *Agric For Meteorol* 39 |
| Dense gauge network, SW Niger | treats the convective scale as 7.5-15 km | Niger gauge-network study (over 100 gauges) |
| Tropics, 20 N - 20 S, TRMM radar | stratiform rain covers 73% of the rain-covered area (so convective cores 27%) and the convective rain rate is 4.1 times the stratiform one | Schumacher & Houze 2003, *J Climate* 16, 1739-1756 |

The valley window is 50 km across (200 squares of 250 m) by 60 km. A single weather system covering all of it is wrong by a
factor of several in each direction, and it is wrong in the direction that matters: it removes dry ground next to wet ground,
which is where fire starts and where a band's choice of where to walk gets its information.

## What was built

A field over the valley that redistributes the step's recorded rain and **does not change its area-average**:

1. The pattern is the drifting one the model already has for rising air (`PATCH`): the same two sines, the same 3:2
   wavenumbers, the same tilt down the rows — at the storm's own scale and speed instead of `PATCH`'s fixed three cycles
   across the world. `PATCH` itself is untouched, so no existing run changes. The two components drift against each other, so
   cells build and fade rather than merely translating; that is what the short observed lifetimes describe.
2. Their direction is the prevailing wind the model already computes (`windAt`), not a new choice. At Gona's latitude that is
   easterly, so cells travel west.
3. The pattern is cut at the level that puts `--storm-cover` of the ground under a cell, read off the field's own
   distribution each step. Under a cell the field is 1; between cells it is `--storm-bg`.
4. The field is scaled so its mean over all 48,000 squares is **exactly** 1, and `VRAIN` is multiplied by it. The station
   record is not ours to alter, so nothing is created or destroyed: what one square gains another loses in the same step.
5. **Lightning falls where the cell is.** The count already followed the rain; the place is now drawn in proportion to the
   rain on each square (rejection against the field's top value of 1). This is behind the *same* switch, because the audit
   says it is the same fault: with the rain uniform there is nothing to draw a place from. Cells take most of the strikes and
   the ground between them still takes some — dry lightning away from the rain is real, and it is where the first fires of a
   season start.

### The four numbers, and which are assumptions

| Flag | Default | Status |
| --- | --- | --- |
| `--storm-cell-km` | 10 | **Assumption** for Gona 2.5 Ma; set from the radar figure of about 10 km across. Range 1-25 covers the East African 400 km² systems (about 20 km) and `PATCH`'s own scale in the valley (16.7 km). |
| `--storm-speed-ms` | 13 | **Assumption** for Gona; the radar figure for cells in a dry climate. Range 0-30. At 15-minute steps, 13 m/s is 47 squares a step, so a square is under a cell for about one step at a time — which is the right order for rain at a point from a passing cell. |
| `--storm-cover` | 0.27 | **Measured** for the tropics as a whole (convective cores, 27% of the rain-covered area). |
| `--storm-bg` | 0.244 | **Measured** for the tropics as a whole (1 / 4.1, the convective-to-stratiform rate ratio). |

The last two were not fitted to each other, and together they reproduce a third figure from the same study that was **not**
used in setting them: 0.27 × 1 against 0.73 × 0.244 puts 40% of the rain in the stratiform part, which is what Schumacher &
Houze measured. That agreement is the evidence that the pair is right; either one alone would not be.

**What is assumed and is not small:** that the whole 50 km window is under the system at all when the record says rain fell.
That is the same assumption the uniform rain made. Relaxing it needs a third, dry zone, and no measurement of the rain-covered
share of a 3,000 km² box was found. `--storm-bg 0` is that end of it: bare ground between the cells.

Both measured numbers degenerate to the old behaviour at one end of their range, which is how the feature is tested at both
ends: `--storm-cover 1` or `--storm-bg 1` gives uniform rain again, bit for bit.

## Prediction, written before any run

Copied to `data/findings/382-patchy-rain/prediction-written-before.txt`.

1. **The area-average is preserved exactly.** At every step, the mean of `RAIN` over all 48,000 squares with `--patchy-rain`
   equals the uniform run's value to within floating-point rounding (relative error below 1e-9). — 95%
2. **Less water reaches the soil.** Rain concentrated at about 2.2 times the mean on 27% of the ground overflows a soil store
   that is capped at full, and the overflow is recorded as runoff; the ground between cells gets about 0.54 times the mean and
   keeps all of it. So over a year the valley's mean soil moisture **falls**, and the water books stay balanced with more in
   `ranOffTheSoil`. Guess: mean moisture down between 1% and 15%; runoff up by more than 20%. — 70%
3. **Lightning concentrates in the cells.** About 60% of valley strikes fall on the 27% of ground under a cell
   (0.27 / (0.27 + 0.73 × 0.244) = 0.603), and about 40% on the 73% between them. — 85%
4. **The strike count does not change.** It follows `VRAIN`, which is untouched; over a year the counts of the uniform and the
   patchy run differ only by sampling noise (under 10%). — 80%
5. **The valley's grass and food barely move (under 5% over a year), while tree cover and leaves do move.** Grass growth reads
   temperature only (`growthAt` in `src/climate.js`), which is the stage-0 gap `docs/MASTER-PLAN.md:90` names; trees and young
   leaves read `MOIST` (`src/forest.js:81`, `:186`) and so will follow the patchiness. If grass moves more than 5%, something
   reads moisture that I have not found. — 65%
