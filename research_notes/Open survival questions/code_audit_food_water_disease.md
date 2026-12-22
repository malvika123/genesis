# Code audit: plant food, water, disease, sleep and senses (14 Dec 2026)

**Scope.** Areas not covered by `docs/reviews/2026-12-13-survival-scan.md`, `reports/Hominin survival rates and math.md` or `code_audit_brain_predators_mating.md`:

- plant food: `src/forest.js`, `src/items.js`, the eating chain in `src/sim.js`, and `src/weather.js`;
- water and drinking;
- disease (`src/creatures.js`);
- sleep, nests, falls and cold;
- how far hominins see and sense things in the valley.

Nothing in the repo was changed. The only new file is this note.

**How I checked.** I read the code and then ran five short probes under `nice`, each under a minute. They use the entry 249 setup (`data/findings/249-audit-fixes/run.sh`: the validate bundle plus pans, intake rate, real speed 12, walk-square, env-clock, leaf calendar and the other valley defaults), seed 1. To keep under a minute they ran without the 365-day settling year: they show the world at day 0, and after 22-25 days of weather. The probe scripts are outside the repo, in the session scratchpad: `mk.js` and `t2.js` to `t5.js`.

**Unit key (worked out from the code, body-independent).**

- One store unit is about 190 kcal for a 30 kg female. The scale is 1.7 × 70 × kg^0.75 kcal = `S.dE × BURN` units (`sim.js:2185-2187`).
- One unit of `fruit` = 70 × MEAL store units, which comes to about **23,100 kcal** for any body size.
- One unit of `ROOT` is about **26,400 kcal** (`rootVal` 80).
- One unit of `YL` is about **14,800 kcal** (`leaf` 0.64).
- One unit of `TERM` is about **39,500 kcal** (`termVal` 120).
- A valley square is 6.25 ha.

## Ranked findings (largest likely effect on survival first)

### 1. Fruit, leaves and nest trees use cut-offs set for the globe's 3 km squares, so only about 10% of the valley can feed a hominin

- **Where.**
  - `forest.js:94`: no fruit at all where tree cover is below 0.25.
  - `sim.js:2320` (`leafy`): no leaves where cover is 0.3 or less.
  - `world.js:332`: `treeMin` 0.4 is needed to climb.
- **What the code does.** On the globe a 3 km square with cover 0.25-0.4 meant "a forest". In the valley, cover is the crown share of a 6.25 ha square: a square at 0.2 cover holds about 1.25 ha of tree crowns, which is dozens of trees.
- **Probe (seed 1, `t2.js`, `t5.js`).** The valley's land mean cover is 0.21.
  - Shares of land squares: **13%** reach 0.25 (fruit), **8.5%** pass 0.3 (leaves) and **2.5%** reach 0.4 (nests).
  - By distance from the river: 88-97% of squares within 1.5 km can bear fruit. Beyond 3 km, where 80% of the land lies, it is **1%**.
  - So all fruit and leaves sit in a 2-3 km strip along one river.
- **Real.** Savanna chimpanzees feed in open woodland, not only in gallery forest. At Fongoli they fed in woodland more than in forest, partly because of very productive woodland trees such as baobab, and ripe fruit was *more* available there than at Taï ([Lindshield et al. 2021 review](https://researchonline.ljmu.ac.uk/id/eprint/15593/1/Chimpanzees%20(Pan%20troglodytes)%20in%20savanna%20landscapes.pdf)). Ugalla chimpanzees range widely because favoured fruit trees are scattered ([Yoshikawa & Ogawa 2015](https://jambo.africa.kyoto-u.ac.jp/kiroku/asm_normal/abstracts/pdf/36-3/3.yoshikawa.pdf)).
- **Effect.** Large.
  - It packs the band's fruit and leaf supply into a strip where 60 hominins and every herd eat it down, while the other 90% offers only bare-hand roots (finding 2).
  - Entry 233 already found the band "at break-even" in that strip.
  - My estimate: about 200 gallery squares within reach yield roughly 80,000-340,000 kcal a day in fruit and leaves, against about 70,000 kcal a day of need. In the late-rains months, when fruit ripening is near zero (`FRUITCAL`: December 0, November 0.09, March 0.18), it falls to about leaf regrowth alone.
- **Fix (switch, off by default).** `--valley-cover-cut`:
  - Fruit and leaf production are already proportional to `tree[i]` (`forest.js:100`, `forest.js:155`), so drop the 0.25 and 0.3 cut-offs in the valley.
  - Keep only a small floor of about 0.02, meaning "a few trees in 6.25 ha".
  - Set `treeMin` from a tree count per square: savanna woodland tree density per ha, a figure to look up and register.
  - This is a unit correction, not a tuned number. Entry 139 found the nest cut-off but left the default at 0.4.

### 2. Digging roots by hand is penalised twice: 15% success × the 6 kcal a minute cap gives about 0.9 kcal a minute

- **Where.**
  - `sim.js:1193-1209`: a dig succeeds with chance `digBare` 0.15 (`world.js:299`, an assumption).
  - On success the gain is capped by `eatCap(a, u0, SOC.rateRoot)` at 6 kcal/min × 15 = 90 kcal (`sim.js:2183-2188`; `world.js:284`). The 6 kcal/min is the Kibale *pith* rate, already a feeding rate over time spent.
- **What the code does.** The expected return is 13.5 kcal per 15-minute step. A 30 kg female needing about 1,300 kcal a day would have to dig **about 96 steps, the whole day**, more than her waking time.
  - Fruit takes about 7 steps a day and leaves about 11.
  - Before entry 239 the success roll was the only brake, because a successful bite gave about 7,900 kcal. Entry 239 added the rate cap but kept the roll.
- **Seen in data.** In the entry 241 run H4 (`data/findings/241-practice-heat/H4_1.out`) the counts were `T_root_none` 2,502 against `T_root_gain` 408: 86% of bare-hand digs gave nothing.
- **The eye adds to it.** Roots count as food seen at a distance (`0.6 * ROOT[i]`, `senses.js:278`). They lie above the 0.05 cut-off on 100% of land, so the eye shows food in every direction. Most of that food takes all day to dig for a day's need.
- **Real.**
  - Macho (2014) used Altmann's baboon data to model a 34-49 kg *Paranthropus* feeding by hand on C4 foods, mostly sedge corms. It met about 80% of a 9,700 kJ day (7,760 kJ, about 1,850 kcal) in **about 133-150 minutes**, of which corms took 94-112 minutes ([Macho 2014, PLoS ONE](https://pmc.ncbi.nlm.nih.gov/articles/PMC3885648)). That is roughly **12 kcal a minute**, about 13 times the model's net rate.
  - Hadza children digging with sticks: 267-436 kcal an hour (4.5-7 kcal/min; Hawkes et al. 1995, already cited in the survival report).
- **Effect.** Large for hunger away from the river strip. It also makes roots a trap: food seen everywhere that cannot pay.
- **Fix.** `--dig-net`: with `intakeRate` on, treat `rateRoot` as the net rate per step of digging.
  - Either drop the success roll for bare hands, or keep the roll and set the rate on success to `rateRoot / digBare`, so the expected rate equals the registered one.
  - Register `rateRoot` for bare hands as a range: 3 kcal/min (the low end of Hadza children) to 12 kcal/min (Macho's baboon-based model). Test both ends.
  - The same double count probably applies to nuts (`nutP0` 0.02 per strike), but nuts are not rate-capped yet (13 Dec scan).

### 3. Root stocks are about 100 times below the one field figure, and regrowth takes about 7.5 years, not the 2 years the comment says

- **Where.** `items.js:95-102` (`rootCap`) and `items.js:109` (regrowth).
- **Density.** Mean `ROOT` is 0.38 units per land square (probe, and entry 241 `env` series). That is about 10,000 kcal per square, or **about 1,400-1,600 kcal per ha**.
  - Vincent (1985) found tubers eaten by Hadza averaging **40,000 kg/km² (400 kg/ha)** in Mangola savanna woodland, about 500 mm of rain ([Laden & Wrangham 2005, JHE](https://gregladen.com/blog/wp-content/uploads/2023/01/Laden_Wrangham_Roots.pdf)).
  - Mole-rat USO biomass in Kenyan savanna is 203,000 kg/km² (Brett 1991, same source).
  - Edible energy per kg varies about five-fold between tubers ([Schoeninger et al. 2001](https://anthropology.ucsd.edu/_files/Faculty%20Files/schoeninger-publications/Marlett%20etal.2001.pdf)). Even at a low 0.3-0.5 kcal per g of whole tuber (my assumption, unverified), 400 kg/ha is 120,000-200,000 kcal/ha, about **100 times the model**.
  - Caveat: Hadza tubers are deep and dug with sticks. The share a bare hand can reach (corms, bulbs, sedges) is unknown and must be registered.
- **Regrowth.** Per year: `ROOT += 0.0016 × cap × growthAt (1.15 in the valley) × 288/TY` every 4 steps, which is 8,760 × 1.51e-5 = **13% of the cap a year**. Refilling from empty takes about 7.5 years, not "about two years".
  - The sources quoted in the comment point the other way. Cape geophyte biomass fell only after three years of *full* harvest (Botha et al. 2022). That says the stocks resist harvest; it does not say they regrow slowly.
  - Regrowth also ignores the season: `growthAt` depends only on temperature, and is 1.15 all year in the valley.
- **Effect.** Medium. One person's digging is limited by finding 2, not by stock. But a 60-person band strips the river strip's roots within weeks and they do not come back for years, so the band has to walk further.
- **Fix.**
  - `--root-kgha K`: a registered kg/ha range with kcal per kg (a bare-hand share of Vincent's 400 kg/ha). Convert with the unit key above.
  - `--root-regrow-years Y`: a sourced recovery time, through `TY`, with an arithmetic test.
  - Correct the comment at `items.js:109` either way.

### 4. Each drink from a pan takes 10 mm of water off a whole 6.25 ha square, about 600,000 litres

- **Where.** `sim.js:1281-1287`: `PW[j] -= 0.03` per drink, for any kind of animal.
  - `PW` is in soil-store units, where 1 = `soilCapMm` (330 mm) (`weather.js:285`). So 0.03 = **9.9 mm** over the square, as much as the pan's whole daily loss (`panLossMm` 10 mm a day).
  - A pan holds at most 1,000 mm (`panMaxMm`), so 50-100 drinks empty a typical pan. A pan stops counting as water below `PW` 0.1, about 33 mm.
- **Probe (`t4.js`, 3 days after 22 days of weather).** About **30 drinks a day** from pans by the band and the animals near it. Spread over 1,383 wet pans that does no harm. In the dry season, at the few pans near the band, it is about 300 mm a day against 10 mm of evaporation: pans would empty about 30 times faster than nature empties them.
- **Real.** A hominin drinks litres, not hundreds of cubic metres. Open water's loss is evaporation and seepage, about 5-6 mm a day at the PET used (the comment at `weather.js:282-284`).
- **Effect.** Medium to large for thirst in the dry season, once pans matter (entry 240: thirst became the killer when pans were the only water away from the river).
- **Fix.** `--drink-litres`: remove the litres actually drunk (the 20 units = 0.2 × 0.09 × kg litres, `sim.js:2160` scale) divided by the pan's water area. In practice that is nil. This is a unit correction.

### 5. Hominins remember a place as food when its *grass* is thick, and forget it when the grass is thin

- **Where.**
  - `sim.js:1100`: `if (f > 0.3 && ...) a.mf = here`, where `f = food[i]`, the grass.
  - `senses.js:370`: the memory is dropped on arrival when `food[...] < 0.15`, again grass.
  - Both apply to hominins unless `--traces` is on. It is not in the entry 249 setup.
- **What it does.** The brain's "remembered food" direction (`IB+14/15`) points at grassy squares. Under trees, grass is shaded, so this points *away* from fruit and leaves. Hominins cannot eat grass (`sim.js:1250-1254`).
- **Real.** Chimpanzees remember fruit trees and revisit them by their fruiting state (Janmaat et al. 2013, cited in entry 168).
- **Effect.** Medium. Entry 168 found that the `--traces` memory gave about 3-4 more alive in a year and somewhat fewer hunger deaths. The old rule it replaces is not only cruder: it points at the wrong food.
- **Fix.** `--hom-food-memory`: for hominins, set `a.mf` when eating real food (`realFoodAt`, `sim.js:2441`) and clear it when none is left. Or make `--traces` a valley default.

### 6. Termites can never be eaten in the valley (unit bug), and mound density is 50-600 times too low

- **Where.** `forest.js:141-146`: `TERMCAP = min(1, moundDens × km² × 0.1)`. In the valley that is 1 × 0.0625 × 0.1 = **0.00625**, but eating needs `TERM > 0.05` (`sim.js:1238`). The probe confirmed the maximum `TERMCAP` is 0.00625.
- **Real.**
  - `moundDens` is 1 per km² ("no source", `world.js:195`).
  - Measured densities: 0.46 per ha, up to 2 per ha in Kruger ([Davies et al. 2014](https://repository.up.ac.za/bitstream/handle/2263/39724/Davies_Spatial_2014.pdf?sequence=1)); 5.5-6.1 per ha in Zimbabwe (Muvengwi et al. 2018). So 46-600 per km².
- **Effect.** Small for energy: termites by hand are a minor food, and termite fishing is a later step. But a whole food in the diet is silently off.
- **Fix.** `--mounds-per-ha` with the measured range. Scale the cap so that one square's harvest is per mound, not tied to the globe's square area.

### 7. Young leaves: a small standing crop and a 30-day regrowth, both unsourced, in the food entry 233 found matters most

- **Where.** `forest.js:151-157`: target = tree × (0.15 + 0.85 × moisture, or the leaf cue). Regrowth runs at 1/(30 days) a step toward the target and die-down at 1/(15 days) (`SOC.clkLeaf`, an assumption).
- **Size.** A full gallery square (tree 0.85) holds about 0.85 units, about 12,500 kcal or 2,000 kcal per ha. Regrowth after being eaten is about 400 kcal a day per square. The probe's land-wide mean was 240-345 kcal per ha.
- **Real.** I found no kg/ha figure for palatable young leaves in savanna woodland (searched; unverified). Whole-canopy leaf production in savanna woodland is far larger (tonnes of dry matter per ha a year, unverified), but only a share is young and palatable.
- **Effect.** Medium and uncertain. Entry 233: the leaf clock alone added 29 hunger deaths in 60 days.
- **Fix.** Research the young-leaf standing crop and flush timing, then register both as ranges and test both ends. No change without a source.

### 8. Disease is too weak, too short and too local in the valley

This works against survival in reality. It does not explain the 90% loss, but it will matter once other causes are fixed.

- **Where.** `creatures.js:441-497`, `DIS = { beta: 0.02, days: 1, cfr: [0.3, 0.1, 0.02, 0.1] }`.
- **What is right.** The outbreak start rate is `diseaseRate × DAY / TY` per day (`creatures.js:467`). It is tied to the year, so one outbreak per 7 years holds in the valley.
- **What is wrong.**
  - (a) Illness lasts **one day** (`days: 1`). Respiratory epidemics in wild chimpanzees run for weeks, and individuals are sick for days to weeks (unverified for exact length; Köndgen et al. 2010 measure outbreak duration from first to last symptoms).
  - (b) A sick hominin has **no symptoms**: it feeds, walks and mates as normal, then dies by a dice roll at the end. Real sick apes rest and feed less, and that interacts with hunger.
  - (c) It spreads within 2 squares (`creatures.js:479`): 6 km on the globe, **500 m** in the valley.
  - (d) There is no illness outside outbreaks.
- **Arithmetic.** Even if the whole band falls ill, one outbreak kills about 4-5 of 60 (infants 0.3, juveniles 0.1, adults 0.02), so about 1% a year at one outbreak in 7 years. The valley's 500 m reach makes it less.
- **Real.** At Gombe, illness caused 58% of deaths with a known cause, mostly in epidemics, mostly respiratory: 130 deaths among 220 chimpanzees over 47 years ([Williams et al. 2008](https://experts.umn.edu/en/publications/causes-of-death-in-the-kasekela-chimpanzees-of-gombe-national-par/)). That is roughly 3% a year from illness against about 5% mortality overall (my arithmetic). Taï outbreaks killed up to 19% of a community, but many were human viruses.
- **Effect on today's 90% loss.** Small: it removes almost nobody.
- **Fix.** `--disease-real`:
  - The illness length in days, from a source.
  - While sick, the drive to feed and walk is reduced (sickness behaviour), and the body costs more (fever).
  - Spread distance in metres (a band's sleeping cluster, about 0.5-1 km), not in squares.
  - A small endemic death rate from illness, registered.
  - Target: illness as the leading cause of death at about 3% a year, compared cause by cause with the life tables.

### 9. Sleep, nests, falls, cold

- **Nests.** `treeMin` 0.4 leaves 2.5% of squares climbable (finding 1; entry 139). Still the valley default.
- **Falls.** `sim.js:992`: 0.00005 a step while asleep up a tree, 12 hp per fall. That is about 0.6 falls per tree-sleeper a year, never fatal on its own (hp regrows 0.05 a step). Gombe's cause-of-death list names injury but not falls separately. Effect: negligible. Left open, as in the 13 Dec scan.
- **Cold.** At the band's squares the felt temperature ran **18-29 °C** over a day (probe `t3.js`; hominins feel cold below 9 °C). `coldOf` was 0 throughout, so cold costs nothing in the valley now. No change needed. A wet, windy, cloudless night at 600 m might reach the threshold, but the current temperature function never does.
- **Sleep length.** 8 hours (`sleepH`; chimpanzees about 9.7). Already listed in the 13 Dec scan.

### 10. Senses and ranges in 250 m squares (mostly in the hominins' favour)

- **Sight.** Range `r = g.v` squares (the gene runs 2-10; founders 4-7), × 0.4 at night, × (1 − 0.35 × cover) (`senses.js:214`). In the valley that is 1-1.75 km in the open by day and 0.4-0.7 km at night.
  - That is fine for a river or a big herd.
  - It is generous for fruit on a tree, which apes find by memory, not sight at 1.5 km (unverified).
  - It is generous for a cryptic leopard.
  - Hidden roots are also "seen" at that distance (finding 2).
- **Hearing and smell.** Anything within 2 squares is sensed even **asleep or behind the hominin** (`senses.js:236-238`; the creature loop at `senses.js:313` runs for `near` squares). That is 500 m in the valley; on the globe it was 6 km. Moremi baboons fled up trees when lions came within about 100 m (Cheney et al. 2004). Effect: it favours survival against predators. Fix: `--near-m` in metres (about 50-100 m asleep, sourced).
- **Water memory.** One remembered water point, the nearest seen, kept for 60 days (`senses.js:343-357`). This is fine in the valley.
- **Speed cap.** At most one square (250 m) per 15-minute step, so at most 1 km an hour: walking 5 km to water takes 5 hours, and flight runs at 0.28 m/s (`sim.js:1019-1020`). This is already in `docs/design/valley-speed.md`.

## Ruled out or checked as fine

- **Distance to water is not what kills.** One permanent river (416 squares, none deep, all drinkable) runs through the valley. The band starts **0.25-0.75 km** from it (probe `t2.js`, `t5.js`).
  - Without pans the middle land square is 8.75 km from water (at most 21.75 km). After 25 days of rain, pans bring that to 2 km.
  - Real dry-season apes stay near reliable water (Fongoli, Wessling et al. 2018, already cited). The model's band starts beside it.
  - So thirst deaths come from behaviour (not going back to drink), heat drain, or pans emptied by drinking (finding 4), not from geography.
- **How a hominin drinks.** +20 units a step (about 0.5 L in 15 minutes at 30 kg) when water lies in the 3×3 squares (`sim.js:1278-1279`, `senses.js:393-406`). One step a day balances the 5-day thirst drain. This is plausible and not limiting.
- **Fruit timing.** Fruit is tied to the year (`keep` and `rip` through `TY`; `fruitHang` 1/12 year). It is concentrated in the dry season, following Uvinza's rain (Issa, Piel et al. 2017). That matches "few ripe fruits in the first half of the rainy season" at Ugalla ([Yoshikawa & Ogawa 2015](https://jambo.africa.kyoto-u.ac.jp/kiroku/asm_normal/abstracts/pdf/36-3/3.yoshikawa.pdf)).
  - The model makes about 100 kg of fruit per ha a year in the gallery strip (my conversion at about 1 kcal/g, unverified). The standing crop is about 2,000 kcal per ha at most. I found no kg/ha figure to check these against: this stays open. The lack of fruit in November-April is evidence-based.
- **Nuts.** `items.js:117` ripens nuts every step all year (temperature only) and rots them with a 36-day half-life. They refill in about 3 weeks with no season. This is unrealistic, but nuts need a skill that starts at 2% (`nutP0`), so the effect is small. A seasonal crop would fix it.
- **Disease clock.** Correctly tied to `TY` (finding 8 lists the other problems).
- **Slope cost.** `sim.js:1036-1037`, 1.5 units per km climbed. This is about the physics for 30 kg at 25% efficiency (about 280 kcal). Fine.

## Sources

- Laden G, Wrangham R (2005) J Hum Evol, quoting Vincent (1985) and Brett (1991): [PDF](https://gregladen.com/blog/wp-content/uploads/2023/01/Laden_Wrangham_Roots.pdf)
- Vincent AS (1985) World Archaeology 17(2): 131-148: [doi](https://doi.org/10.1080/00438243.1985.9979958). Not read directly.
- Schoeninger MJ et al. (2001) J Food Compos Anal 14: 15-25: [PDF](https://anthropology.ucsd.edu/_files/Faculty%20Files/schoeninger-publications/Marlett%20etal.2001.pdf)
- Macho GA (2014) PLoS ONE 9: e84942: [PMC3885648](https://pmc.ncbi.nlm.nih.gov/articles/PMC3885648)
- Lindshield S et al. (2021) Evol Anthropol, savanna chimpanzees review: [PDF](https://researchonline.ljmu.ac.uk/id/eprint/15593/1/Chimpanzees%20(Pan%20troglodytes)%20in%20savanna%20landscapes.pdf)
- Yoshikawa M, Ogawa H (2015) African Study Monographs 36(3), Ugalla diet: [PDF](https://jambo.africa.kyoto-u.ac.jp/kiroku/asm_normal/abstracts/pdf/36-3/3.yoshikawa.pdf)
- Davies AB et al. (2014), termite mound spatial pattern in Kruger: [PDF](https://repository.up.ac.za/bitstream/handle/2263/39724/Davies_Spatial_2014.pdf?sequence=1)
- Muvengwi J et al. (2018), mound densities in Zimbabwe (via search summary, not read directly)
- Williams JM et al. (2008) Am J Primatol, causes of death at Gombe: [record](https://experts.umn.edu/en/publications/causes-of-death-in-the-kasekela-chimpanzees-of-gombe-national-par/)
- Köndgen S et al. (2008) Curr Biol; (2010) EcoHealth 7: 332-341: outbreak losses up to 19% at Taï (via review). Durations not read.
- Cheney DL et al. (2004), Moremi baboons, and Hawkes et al. (1995), Hadza children: as cited in the survival report.

**Unverified figures (marked in the text):**

- kcal per g of whole tuber;
- the young-leaf standing crop;
- fruit kg/ha;
- how long an individual illness lasts;
- how far fruit can be seen.
