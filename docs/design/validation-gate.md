# The validation gate (5 Dec 2026)

**Why.** A researcher asked "can you reproduce what is known?" before "what does your experiment show?". Until a world passes this list, evolution results from it are not taken as findings. The wall in the 200 x 240 window (entry 188) trapped the band for 30 entries of year-long results; a fixed list run on every release would have shown it.

**How it is used.** Written before any further experiment (owner and Claude, 5 Dec 2026). Each line has a source, a pass line and the measure. A world "passes" only if every line is inside its band in at least 18 of 24 seeded worlds (24 is the minimum for a headline: MASTER-PLAN). The lines marked TO SOURCE must be filled from the paper before they count; until then the gate is "provisional". Change a pass line only with a new source, never to make a world pass.

## A. Demography (sources checked on 5 Dec unless marked)

| # | Measure | Real record | Pass line (provisional) | Our latest |
|---|---|---|---|---|
| A1 | Adult loss per year (age 15+), all causes | Ngogo about 2% a year (the mean of its single-year ages 15-34, computed from Table 2 of Wood et al. 2017 by an agent; not stated by the paper); other sites higher: expectancy at birth 20 (Kanyawara), 18 (Gombe), 13 (Taï), 33 (Ngogo) (Wood et al. 2017, Table 1; the Taï row has an internal inconsistency in the paper). Earlier target 4-7% (Hill et al. 2001, via review) | 2-8% a year | 17% in 330 days with home range 3 (entry 190, 2 worlds) |
| A2 | First-year loss of infants | 0.11-0.18 (Wood et al. 2017, Table 1: Ngogo 0.15, Kanyawara 0.11, Gombe 0.18, Taï 0.08-0.12) | 0.08-0.20 | not measured (first births at day ~275 only) |
| A3 | Share of newborns reaching age 15 | Ngogo 0.76 (Table 2); Kanyawara, Gombe, Taï lower, TO SOURCE | 0.4-0.8 | cannot be measured in a year |
| A4 | Age at first birth; interbirth interval | about 14 years; 5-6 years (general values quoted in Wood et al. 2017 introduction; primary sources TO SOURCE) | 12-16 years; 4.5-6.5 years | 7 births in 330 days among 60 (entry 190), no intervals yet |
| A5 | Births per adult female per year | follows from A4: about 0.15-0.22 | 0.12-0.25 | TO MEASURE (needs a multi-year run) |
| A6 | Causes of death | mostly unknown; disease and senescence assumed common, infanticide, intercommunity attacks, falls, respiratory infection (Wood et al. 2017, section 3.7). Gombe: illness 58% of known deaths (earlier note) | illness is not 0; predators not the main killer | hunger 8-11, predators 7 of 60 in 330 days; illness about 0 (open gap) |

## B. Ranging and the day (provisional: two sources partly read)

| # | Measure | Real record | Pass line | Our latest |
|---|---|---|---|---|
| B1 | Community territory | typically 10-40 km2; Gombe 12 km2 in 1975-78, 5.4 km2 in 1979-82 ([Herbinger et al. 2001 / Gombe record](https://link.springer.com/article/10.1023/A:1005663212997), not read in full) | the middle 80% of the band's positions fit in 100 km2 (1,600 squares) (NOTE 5 Dec: savanna-mosaic chimpanzee ranges are 80-200 km2, and the Issa community of at least 67 uses about 85 km2 (search summaries only); the ceiling may be raised to 200 km2 once read in full) at every 55-day mark | day 220 about 10 x 9 km = 90 km2 with fidelity 3; 3,000 km2 (the whole window) without |
| B2 | Daily travel | Fongoli 3.3 km, Sonso 2.1 km (Gruber et al. 2016 eLife table as read from a search summary; the page could not be fetched: TO SOURCE) | 1.5-4 km a day | TO MEASURE |
| B3 | Share of the day travelling | Fongoli 11%, Sonso 7.5% (same, TO SOURCE) | 5-20% | moving 21-23% of all steps late (includes bumps into walls) |
| B4 | Community size | 25-30 at Assirik (old estimate); Ngogo the largest known (Wood et al. 2017; number TO SOURCE) | 20-150 | 60 (an assumption) |
| B5 | Nobody pinned to a wall | the world has none | under 5% of late steps within 5 squares of a window edge, in every world | 3% and 11% with fidelity 3; 78-83% without |

## C. Diet and energy (TO SOURCE before they count)

C1: share of calories from ripe fruit (Kibale, Budongo, Taï), C2: fallback foods in lean months (leaves, pith, figs; Kibale, Budongo found: [Kanyawara and Ngogo differ](https://link.springer.com/doi/10.1007/s10764-013-9683-y)), C3: daily energy intake against need, C4: share of time feeding and resting. Not yet sourced: a primate-diet review and a time-budget table are needed.

## D. Things the model must not show that the real record does not (checked by looking)

- No termite fishing without tools; no fire (not modelled; open: A41).
- No band size above the supply a valley can feed (B4 against fruit per km2; fruit supply per km2 has never been fitted to real data: open).
- The band never sits at a wall (B5), and never runs the window's whole width in 110 days.

## How to run it

One script (to write): `tools/validate.js`, a fixed 24-seed run of 3 simulated years for the standard bundle, reading A1-A6, B1-B5 into one table with pass/fail. Output kept in `data/validation/`. Run before every release that changes behaviour and after each new switch.
