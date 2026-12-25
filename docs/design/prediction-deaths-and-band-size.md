# Prediction, written BEFORE the run: how the band dies, and whether 25 founders is the cause

Written 25 Dec 2026, before any simulation was started. Seed 11 and others, real-world preset, valley,
open valley, `yearDays: 365`, `gam: 0.97`, 365 simulated days.

## What is being measured

1. Every hominin death, by cause, age and tick — read off `a.cause` and `a.age`, which `src/sim.js`
   writes onto the body **before** removing it from `ag`. No engine patching: the script keeps its own
   references to the person objects and notices when one leaves `ag`.
2. The same world with founding bands of 25, 100 and 200, using `cfg.extraPeople`, which
   `src/world.js` provides for exactly this comparison and which draws from a separate random stream so
   the rest of the world is bit-for-bit identical.

## A units question this run will settle

`tools/engine-api.js:91` rewrites `TY = 288` to `96 x yearDays` when `yearDays` is passed. Every test in
the repo, and `tools/validate.js`, pass `yearDays: 365`, which makes **TY = 35040 steps, so one hominin
year = 365 simulated days**. Entry 380 reported its 274-day run as "91.6 hominin years", a conversion
that only holds for the *default* TY = 288 (3 simulated days a year).

**Prediction 0.** Both cannot be true. I predict entry 380's timeline is wrong by the factor 365/3 =
121.7, and the band in fact died out in **under one hominin year**, not 91.6.
*Falsified if* ages at death show founders crossing a 60-year lifespan inside the run, or if any death is
recorded with cause `old age`.

## The predictions

**Prediction 1 — thirst leads.** Thirst will be the single largest recorded cause of hominin death, at
**35% or more** of all hominin deaths, with hunger second. Reason: `tools/real-world.js:39` records that
"thirst is the leading cause of death in 6 of 10 runs", and only 0.9% of squares hold surface water.
*Falsified if* thirst is under 35%, or is not the largest cause.

**Prediction 2 — the young die.** More than **40%** of deaths will be hominins below maturity (10 years).
Reason: the founding band is 32% children, who cannot forage or seek water as well as adults.
*Falsified if* under-maturity deaths are 40% or less of the total.

**Prediction 3 — band size is NOT the cause.** A 200-founder band will still lose the great majority of
its members: fewer than **25%** of its founders alive at the end of the run.
*Falsified if* the 200-founder band holds 50% or more of its starting number, or stabilises.

**Prediction 4 — per-capita mortality is flat.** Deaths per founder-year will be within **±30%** across
the three band sizes. This is the real test of prediction 3: if the cause is ecological or individual,
adding founders adds deaths proportionally and changes nothing.
*Falsified if* the 200-band's per-capita death rate is more than 30% below the 25-band's.

**Prediction 5 — reproduction unblocks with numbers, and still does not save them.** The 200-founder band,
with about eight times the mature females, will record **at least one conception**. But it will still be in
steep decline, because conception is not what is killing them.
*Falsified if* 200 founders still produce zero conceptions (which would reopen the reproduction question),
or if the band stops declining.

## What would change my mind about band size

If extinction were a small-numbers accident, the 200-founder band would survive at a similar per-capita
death rate simply by having more people between it and zero. If instead the per-capita rate is flat and
every band collapses, the valley is killing them at a rate no founding number can absorb, and the
founding band size is a symptom, not the cause.

Nothing here is tuned. No parameter is changed to make anybody survive.
