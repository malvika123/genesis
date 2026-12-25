# What the reviews and the reading say we must fix

One tracker for everything that came out of outside reviews and out of reading the books, so none of it is lost.
This is **not** a plan — `docs/MASTER-PLAN.md` is still the one plan. This is a debt list with a status against
each item, and it is to be kept current.

Status words: **NEXT** · **OPEN** · **BUILT (untested)** · **DONE** · **REFUTED** (checked and not true) ·
**DECISION** (waiting on the owner, not on work).

---

## READ THIS FIRST (25 Dec 2026, entry 389)

Every "year" figure produced on 25 Dec was **122x too large**: the runners passed `yearDays: 365`, which sets
`TY = 35,040` (`engine-api.js:91`), and then divided steps by a hand-typed 288. The band dies at **0.75 years**,
not 91.6. **Gestation is 0.62 years, so no run was ever long enough for a child to be born.** That, and not the
cycle or the conception chance, is why no child has ever appeared. Ratios between two arms of one experiment
still hold; every absolute year does not. **A runner must read `E.TY` and `E.DAY` from the engine.**

---

## The two that come before anything else

| | what | status | where |
|---|---|---|---|
| 1 | Cause of death, **with energy and water at the moment of death** — if they die with full stores, starvation and thirst die as theories in one number | **DONE 25 Dec** | entries 387, 388. **Depends on the preset:** with `--cross-alarm` on, predators 44% / hunger 32% / thirst 20%; with it off, **hunger 56%** and the band dies at year 45 instead of 92. 40% die with full stores. Ages in that output are wrong, ignore them |
| 2 | **ATTEMPTED AND VOID 25 Dec** - returned zero windows because its cycle constants used TY=288. The real window is **480 steps**, not 4, so the whole "she can never hit a 4-step window" story is withdrawn. Rerun with `E.TY`. Count **blocked cycles, not blocked steps** — a female ready 17.4% of the time still misses nearly every fertile window, because the window is under 4 steps long. I measured the wrong unit | **NEXT** | entry 383 |

---

## Done since this list was written

| what | status | where |
|---|---|---|
| **Cross-species danger learning measured** — built yesterday, never measured. **Halves the death rate and doubles the life of the band, 45 years to 92.** Per year: predation −32%, hunger −72%. Raw counts mislead (total deaths are fixed at 25, so a count can only move between causes) | **DONE 25 Dec** | entry 388 |
| Why hunger falls 72% when the feature is about danger — a guess worth testing: a hominin not fleeing spends more of its day feeding | **OPEN**, measure feeding time per day in both arms | from entry 388 |

---

## From the outside reviews

| what | status | note |
|---|---|---|
| **Agent order is a permanent hidden advantage** — `ag` is never sorted, only filtered, so creation order is destiny; the lowest-index hominin eats, drinks and mates first for life | **OPEN**, verified | entry 384. The best finding of the day. Measure the bias before attempting the two-phase fix, which touches every subsystem |
| **288 decisions a biological year, against 35,040 for a real animal** — a hominin gets ~1% of the experience, and the project's whole question is learning | **DECISION** | `TY` verified to be a clean knob: at 5x, gestation/maturity/interbirth come out identical in years. Costs compute only — 2.3 h per lifetime at 5x, 2 days at full |
| Valley rain falls on all 48,000 squares at once; lightning strikes a uniformly random square as a symptom | **MEASURED 25 Dec, DEFECT** — feature real (`used()` 37,920; wettest square doubles; 27.2% under a cell), but the area-average **moves by 0.14%** where the test demands 1e-9, cause not found. Entry 386. Not to be merged |  patchy-rain, with measured radar figures; the gate now declares what is missing |
| Predator numbers are topped up toward a target density, not migration — the code says so itself | **OPEN** | `creatures.js:354` |
| No omnivore class: Papio is filed as a plant-eater (`sp:1`) | **OPEN** | |
| `sim.js` is 3,621 lines doing metabolism, senses, learning, movement, mating, predation, death and society | **OPEN**, deferred | Real debt. Do **not** restructure while the population question is open: it would change the thing being measured |
| Reproduction has no pipeline counters, so six different failure modes look alike | **NEXT** | folded into entry 383 |
| 55 law-path forks; 23 of 24 substances still hand-typed | **OPEN** | already tracked in `CLAUDE.md`; the debt may only fall |
| Validation targets not checked automatically against real data | **OPEN** | the targets mostly exist and are sourced; nothing compares against them |
| "IQ" is a within-population score normalised to 100/15, not an absolute measure | **OPEN**, naming | |
| *"Docs are out of sync: FINDINGS stops at 148, README says modern-human bodies, master plan says no neutral marker"* | **REFUTED** | FINDINGS runs to **282**; `README.md:106` does distinguish early hominins from modern *H. sapiens*; the master plan uses the neutral marker as a standard of evidence, not as something absent. Checked each |

---

## From the reading

### Stearns, *Evolution and Medicine* (50 lectures)

| what | status | note |
|---|---|---|
| **Four conditions for natural selection** — and Genesis fails the first, variation in reproductive success, because no child is born | **OPEN** | lecture 1.2 |
| *"Selection acts directly via reproductive success and only indirectly via survival"* — **every measurement this project makes is a survival measurement** | **OPEN** | 1.2 |
| **Reaction norms**: "what evolves is not a fixed value of a trait but the entire plastic response". `S.mat` is a constant; our hominins mature at exactly ten years whether starving or thriving. 19th-c England vs Hutterites: 4-6 years' shift in age at first birth from nutrition alone | **OPEN** | 2.6 |
| **Y-allocation (van Noordwijk & de Jong)**: when individuals differ mainly in energy *acquired*, reproduction and survival correlate positively and trade-offs hide. **Ours differ hugely in food got and not at all in spending, so any trade-off we build would be invisible** | **OPEN** | 2.7 |
| Three missing conception filters: **oocyte atresia** (7M at 3 months to ~1M at birth, preferentially discarding mutated eggs); **30-75% of conceptions lost early**; **~70% of ultrasound twins born single** | **OPEN** | 7.4. All cut births further — build only after births exist |
| **`fertMax` 50 is right** — chimpanzees and both the !Kung and Ache stop at 45-50 | **DONE** | 7.5. Leave it alone |
| Menopause is an evolved change in **survival, not fertility**. Our 10 post-reproductive years may be an anachronism at 2.5 Ma if self-domestication is right | **DECISION** | 7.5 |
| Grandmothering is **not** established — "sometimes the presence of grandmothers improves the survival of grandchildren, in some societies it does not" | **OPEN**, caution | 7.5. If ever built, a switch tested both ways |
| **Optimal defence is not maximal defence**: fitness cost = cost of insult + cost of defence, and at the optimum defence can cost twice the insult | **OPEN** | 4.2 |
| Human urine concentrating ability ~4; Australian hopping mouse 26 | **OPEN**, minor | 4.3 |
| Safety factors: pancreas ~10, goose wing bone ~6, kidney ~4, ostrich leg bone ~2.5, small intestine ~2 | **OPEN**, minor | 3.2 |
| Chapters 5 and 6 (pathogen virulence, antibiotic resistance, cancer, chemotherapy) | **not read, judged irrelevant** | clinical medicine in modern humans; nothing bears on a band at 2.5 Ma. Say so rather than pretend |

### Falconer, *Introduction to Quantitative Genetics*

| what | status | note |
|---|---|---|
| **A band of 25 cannot evolve**: h² = 0.048 at N=25, and 0.02 at Falconer's measured Ne/N of 0.41. My arithmetic reproduces his printed values exactly (Ne 100 to 0.17, 1,000 to 0.67, 10,000 to 0.95) | **DECISION** | ch. 4-5. The valley needs high hundreds to low thousands |
| **"Effectively neutral" means Ne·s < 1** — at Ne=10, any advantage under 10% is invisible | **OPEN** | after Kimura 1983 |
| Wright & Kerr: at Ne~5, a deleterious allele fixed in 3% of lines **despite a 17% disadvantage** | **OPEN** | |
| One immigrant every other generation prevents most differentiation — migration depends on the **number** of immigrants, not the rate | **OPEN** | bears on the missing dispersal |
| **"Characters closely connected with fitness tend to have LOW heritabilities"** (Roff & Mousseau 1987) — life-history traits are the slowest things in a genome to respond | **OPEN** | ch. 20 |
| Fitness decomposes as (offspring born) x (quality weaned), with viability, mating success, litter size, milk yield, maternal behaviour, disease resistance and predator avoidance beneath — **a ready-made list of what to measure instead of head counts** | **OPEN** | ch. 20, fig 20.1 |
| Middle chapters 6-19 (variance, resemblance between relatives, selection response, inbreeding depression) | **unread** | the most valuable unread thing we own |

### Field data

| what | status | note |
|---|---|---|
| **Chimpanzee interbirth interval is 5.5-6 years** (Gombe 5 y 8 m, Tai 5.6, Mahale 6 median); **ours is 4** — so if births ever start we breed ~30% too fast | **OPEN** | Every pressure to loosen reproduction pushes further from reality, not toward it |
| Sexual coercion: real, with genetic paternity evidence (Feldblum 2014), but **forced copulation is uncommon** because females rarely resist. Needs male rank, hominin aggression, and a months-long memory | **BUILT (untested)** | entry 381. A realism debt, **not** a cure for the births problem |
| PanTHERIA downloaded (2.2 MB: body mass, age at first birth, gestation, interbirth interval, litter size, longevity, weaning) | **OPEN**, never used | would check our hominin against real mammals |
| Mangel 1996, *ferox trout* life-history invariants | **unread** | scanned images; needs reading page by page |
