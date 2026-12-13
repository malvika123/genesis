# Age-specific mortality and population growth in wild apes, baboons and human foragers (targets for a band of ~60 early hominins, ~2.5 Ma, East Africa)

Units used throughout: **q = probability of dying within one year** (fraction per year); **e0 = life expectancy at birth (years)**; **l15 = fraction of newborns still alive at age 15**; **r = population growth rate (% per year)**; **λ = annual multiplication factor (1.00 = no change)**.

Headline for the simulation: every real population in this note loses **about 2–9% of its members per year**, not 90%. A hunter-gatherer band of 60 with a normal age structure should see **about 2 deaths a year** (chimpanzee-like mortality: about 4.6), with births roughly matching. Long-run growth stays within a few percent of zero.

---

## 1. Wild chimpanzee life tables: annual mortality by age, e0, survival to 15

### Takeaway
Classic wild chimpanzee data, pooled across five sites, give e0 ≈ 13 y, l15 ≈ 0.37 and adult mortality of roughly 4–10% per year. The best-fed, predator-poor community (Ngogo) reaches e0 = 32.8 y, which is inside the human forager range. Across chimpanzee sites, infants die at 11–21% in their first year.

### Cited Findings
- **Hill et al. 2001** (Hill, Boesch, Goodall, Pusey, Williams, Wrangham, "Mortality rates among wild chimpanzees", *J Hum Evol* 40(5):437–450, doi:10.1006/jhev.2001.0469). This is a synthetic life table from 5 sites (Gombe, Taï, Kibale, Mahale, Bossou), covering 3,711 chimpanzee-years at risk and 278 deaths. Wild chimpanzees "generally have a life expectancy at birth of less than 15 years", and in some populations fewer than 50% survive to age 5 (citing Nishida et al. 1990) — [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/11322804/); [MPG listing](https://pure.mpg.de/pubman/item/item_1556100_3)
- The Hill 2001 chimpanzee table, as refitted with the Siler model in Gurven & Kaplan 2007 Table 2 (row "Wild chimpanzees (e0=13)"), gives **e0 = 13; l15 = 0.37; l45 = 0.03; e15 = 14.0 y; e45 = 5.0 y**. Siler parameters are a1=0.248, b1=0.608, **a2 (age-independent mortality) = 0.028/yr**, a3=7.53E-03, b3=0.063, with mortality-rate doubling time 11.0 y. Captive chimpanzees: e0 = 26, l15 = 0.64 — [Gurven & Kaplan 2007, PDR 33(2):321–365, Table 2](https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf)
- Ngogo (Kibale, Uganda) is reported in **Wood et al. 2017** ("Favorable ecological circumstances promote life expectancy in chimpanzees similar to that of human hunter-gatherers", *J Hum Evol* 105:41–56):
  - Sample: 306 individuals, 3,108 chimpanzee-years, 84 deaths (42 male, 42 female); the community had 204 members in May 2016.
  - **e0 = 32.8 y for both sexes** (35.8 female, 29.6 male); e5 = 36.5 y.
  - **First-year q0 = 0.15** (0.17 female, 0.12 male).
  - **Mean annual q from age 1 to 10 ≈ 0.01**.
  - About 70% of females survive to adulthood (age 14) and about 80% of males (age 16).
  - l45 = 0.35 (0.51 female, 0.20 male); median survival 34.5 y.
  - For ages 15–30, males have 4.2 times the yearly odds of death of females.
  - The paper says the community is growing but gives no numeric r.
  — [Wood et al. 2017, PMC5526083](https://pmc.ncbi.nlm.nih.gov/articles/PMC5526083)
- Comparison figures quoted in Wood et al. 2017:
  - **Kanyawara** (Muller & Wrangham 2014): e0 ≈ 20 y (21.6 F, 17.1 M); q0 = 0.11; mean annual q from age 1 to 10 = 0.05; only 50% of females and 37% of males reach adulthood.
  - **Four-site Hill 2001 sample:** e0 ≈ 13 y (14.6 F, 11.2 M); first-year mortality 21%.
  — [Wood et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5526083)
- **Muller & Wrangham 2014** ("Mortality rates among Kanyawara chimpanzees", *J Hum Evol*): mean mortality is **3.9% per year over ages 10–35** at Kanyawara, against **6.8% per year** for the same ages pooled from other long-term sites — [PubMed 24374229](https://www.ncbi.nlm.nih.gov/pubmed/24374229)
- Taï: **9.9% average mortality per year over ages 10–35**, the lowest survivorship of the sites reviewed (as cited in Gurven & Gomes 2017, from a search snippet; full sentence truncated) — [Gurven & Gomes 2017 chapter](https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/gurvengomes2017.pdf)
- **Bronikowski et al. 2011** ("Aging in the natural world", *Science* 331:1325–1328): individual-based data on nearly 3,000 animals from 7 wild primate species (sifaka, muriqui, capuchin, baboon, blue monkey, chimpanzee, gorilla). A Gompertz model fit best in all but 2 of 13 species-sex cases. Human aging falls within the primate continuum, and males tend to have higher adult mortality — [Duke news](https://today.duke.edu/2011/03/primateage); [Dryad data](https://datadryad.org/stash/dataset/doi:10.5061/dryad.8682)
- **Bronikowski et al. 2016** ("Female and male life tables for seven wild primate species", *Sci Data* 3:160006): every population was monitored for at least 29 years. The paper gives female life tables with bootstrapped R0, λ and generation time; the numbers are in the Dryad file Bronikowski.LifeTables.SciData2016.xlsx — [PMC4772651](https://pmc.ncbi.nlm.nih.gov/articles/PMC4772651); [Dryad v28t5](https://datadryad.org/dataset/doi:10.5061/dryad.v28t5)
- Gombe chimpanzee **R0 = 0.745 (95% CI 0.537–0.998)** daughters per female from Bronikowski et al. 2016, meaning decline. Mountain gorilla **R0 = 1.918 (95% CI 1.541–2.365)** — as quoted in [Greater Gombe review, PMC7743041](https://pmc.ncbi.nlm.nih.gov/articles/PMC7743041/)

### Inferences
- I refit the Siler model with Gurven & Kaplan's chimpanzee parameters (my calculation, which reproduces their e0 ≈ 13 and l15 ≈ 0.36–0.37). Annual q comes out at:
  - age 0: 0.20
  - age 1: 0.13
  - ages 5–10: ≈ 0.04–0.05
  - age 20: 0.054
  - age 30: 0.076
  - age 40: 0.12
  - age 50: 0.19

  This is the "harsh" chimpanzee benchmark. Ngogo (q ≈ 0.01 for ages 1–10) is the "good" benchmark.
- A defensible target range for a 2.5 Ma hominin is between these two:
  - first-year mortality 0.11–0.25
  - juvenile (1–10) 0.01–0.05 per year
  - prime adult 0.01–0.07 per year

### Gaps
- I could not retrieve the full text of Hill et al. 2001. The eva.mpg.de PDF returned 404/HTML. Its own age-by-age qx table, site-specific e0 values, and the exact adult rate are therefore not quoted directly; the l15/e0/Siler numbers above come from Gurven & Kaplan's refit. A search snippet suggested "≈8.5% per year" mortality in Hill 2001, but the text was garbled and I could not confirm what age range it covers, so it is not used.
- I could not download the Bronikowski 2016 Dryad spreadsheet (the API requires a token). Per-species λ and first-year q for Gombe chimpanzees and Amboseli baboons are therefore not quoted.

---

## 2. Baboon life tables (Amboseli, Okavango/Moremi, Gombe): adult and infant mortality, growth, drought

### Takeaway
- **Amboseli:** first-year mortality averages about 23% (range 0–60% by year), and adult females historically died at 10–15% per year.
- **Okavango:** most adult female deaths come from predation.
- **Predation alone** removes 1–9% of a baboon population per year, depending on site.
- **Droughts** mainly cut reproduction; they did not kill most animals.

### Cited Findings
- **Amboseli first-year mortality: 23% ± 2% (mean ± SE), ranging from 0% to 60% when calculated year by year** (N = 46 years, 1,299 live-born infants) — [Alberts 2019, *J Anim Ecol*, "Social influences on survival and reproduction"](https://besjournals.onlinelibrary.wiley.com/doi/full/10.1111/1365-2656.12887) (from search snippet; the full text returned 403). An earlier popular article by the same project says ~30% over the first four decades, rising to ~50% in hard years — [Alberts 2016, American Scientist reprint](https://amboselibaboons.nd.edu/assets/214729/alberts_2016_the_challenge_of_survival_for_wild_infant_baboons.pdf)
- **Amboseli adult female mortality "has been 10–15% per annum"** (1963–1983 data) — ["Demography of Amboseli baboons, 1963–1983"](https://amboselibaboons.nd.edu/assets/83379/64.pdf) (search snippet; older estimate)
- Amboseli female baboons: residual life expectancy at age 5 is 7.1 y, average adult female lifespan is 12.1 y, and the record is 27 y — [Bronikowski et al. 2002, PNAS "The aging baboon"](https://www.pnas.org/doi/10.1073/pnas.142675599) (search snippet)
- Amboseli population trend: a dramatic decline in the 1960s at the onset of woodland die-off, then recovery and "moderate" increase over subsequent decades — [Princeton Amboseli project page](https://princeton.edu/~baboon/change.html)
- **Drought, Amboseli 2009** (worst in >4 decades): "Most baboons made it, but the drought left them underweight and many females stopped ovulating" — [Duke Today 2015](https://today.duke.edu/2015/04/droughtbaboons). Females born in low-rainfall years were reported to be 60% less likely to become pregnant — [EurekAlert release](https://www.eurekalert.org/news-releases/773558)
- **Okavango (Moremi), chacma baboons:** "The majority of deaths among adult females and juveniles were due to predation, while infants were more likely to die of infanticide". Mortality peaks during the flood season — [Cheney et al. 2004, *Int J Primatol*](https://doi.org/10.1023/B%3AIJOP.0000019159.75573.13). An earlier study found lion and leopard predation to be the main cause of adult mortality there — [Busse 1980](https://curtbusse.com/wp-content/uploads/2026/02/Busse1980.pdf)
- **Annual predation rate** (proportion of animals killed by predators per year), from Hill & Dunbar 1998, *Behaviour*, Table 1 (compiled mainly from Cheney & Wrangham 1987):

  | Site | Predation rate |
  |---|---|
  | *Papio anubis*, Gombe | 0.01 |
  | *P. anubis*, Mara | 0.03 |
  | *P. cynocephalus*, Amboseli | 0.06 |
  | *P. cynocephalus*, Tana River | 0.15 |
  | *P. ursinus*, Moremi | 0.09 |
  | *Pan troglodytes*, Taï | 0.033 |
  | *Cercopithecus aethiops*, Amboseli | 0.15 |

  — Hill R.A. & Dunbar R.I.M. 1998, "An evaluation of the roles of predation rate and predation risk as selective pressures on primate grouping behaviour", *Behaviour* 135 (text read from a local PDF extract; no web URL retrieved)
- Baboon growth rate is a modelling figure, not Amboseli data: the maximum λ from older life tables (Altmann et al. 1977; Strum & Western 1982) is 1.204, falling to ≈1.10 with sex ratio and fecundity included. The geometric-mean λ from total counts is **1.025 (2.5%/yr)** — [arXiv 1508.06309](https://arxiv.org/pdf/1508.06309) (a crop-raiding baboon modelling paper; not Amboseli-specific)

### Inferences
- An open-savanna primate with lions and leopards present (Moremi) loses about 9%/yr to predation at most. The worst cases in the table (Tana River baboons, Amboseli vervets) reach 15%/yr. Predation in the model should therefore sit roughly at **1–10% of the band per year**, not dominate a 90% loss.
- **Drought response:** real baboons respond mainly with lower fertility and weight loss; only a minority die.

### Gaps
- I found no recent per-year adult female survival figure for Amboseli, and no measured population decline for the 2009 drought.
- I did not retrieve λ figures from Alberts & Altmann 2003 ("Matrix models for primate life history analysis") or from Bronikowski 2016.
- I found no separate life table for Gombe baboons.

---

## 3. Human forager life tables (Gurven & Kaplan 2007): infant mortality, survival to 15, adult mortality, causes of death

### Takeaway
Traditional foragers average **l15 = 0.57** and **e0 = 21–37 y**. Adults die at **≈1% per year from maturity to about age 40**, after which mortality doubles every 6–9 y. Illness causes about 70% of deaths, violence and accidents about 19–20%, and degenerative disease about 9%. Predation and starvation are minor categories.

### Cited Findings
All figures in this section are from Gurven & Kaplan 2007, "Longevity among hunter-gatherers: a cross-cultural examination", *Population and Development Review* 33(2):321–365 ([PDF](https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf)).

**Table 2: Siler model fits per population**

| Population | e0 | l15 | l45 | e15 | e45 | a2 (age-indep. q/yr) |
|---|---|---|---|---|---|---|
| Hadza | 34 | 0.57 | 0.40 | 42.5 | 24.2 | 0.011 |
| Ache forest | 37 | 0.66 | 0.43 | 38.5 | 21.1 | 0.013 |
| Hiwi | 27 | 0.53 | 0.29 | 32.2 | 17.9 | 0.020 |
| !Kung | 36 | 0.59 | 0.39 | 38.1 | 19.7 | 0.010 |
| Agta | 21 | 0.45 | 0.26 | 28.6 | 13.7 | N/A |
| **Average hunter-gatherer** | — | **0.57** | **0.36** | **37.7** | **20.7** | **0.013** |
| Average forager-horticulturalist | — | 0.64 | 0.39 | 36.4 | 19.8 | 0.012 |
| Wild chimpanzee | 13 | 0.37 | 0.03 | 14.0 | 5.0 | 0.028 |

**Survival and adult mortality (text)**
- "On average 57 percent, 64 percent, and 67 percent of children born survive to age 15 years among hunter-gatherers, forager-horticulturalists, and acculturated hunter-gatherers." Of those reaching 15, 64% of traditional hunter-gatherers reach 45.
- Among traditional hunter-gatherers, e0 ranges 21–37 y, survival to 45 ranges 26–43%, and e45 ranges 14–24 y.
- "Mortality rates remain stable and fairly low at around **1 percent per year** from the age of maturity until around age 40." After that, mortality rises exponentially, with a mortality-rate doubling time of about 6–9 y.

**Infant mortality**
- Wood et al. 2017 quote Hewlett 1991: **20.3%** of hunter-gatherer children die in their first year ([PMC5526083](https://pmc.ncbi.nlm.nih.gov/articles/PMC5526083)).
- In Gurven & Kaplan, the Ache have about half the immature mortality (a1) of other foragers, and the Agta 2–3 times as much.

**Causes of death (Table 5, 3,328 deaths across groups)**
- **All ages:** illness 70.1%, degenerative 9.2%, accidental 8.1%, homicide 6.3%, warfare 5.2%, all violence 12.5%, violence plus accidents 18.8%.
- **Under 15** (all-group totals): illness 65.3%, degenerative 9.5%, accidents 8.1%, violence 17.1%.
- **Ages 15–59:** illness 60.5%, degenerative 9.2%, accidents 12.9%, violence 17.4%.
- **Ages 60+:** illness 54.6%, degenerative 28.2%, accidents 10.3%, violence 6.9%.
- **Hadza (all ages):** illness 66.7%, degenerative 12.0%, accidental 0.8%, violence 3.2%, other 17.3%.
- **!Kung (all ages):** illness 79.3%, degenerative 9.0%, violence + accidents 11.7%.
- **Ache forest (pre-contact):** illness 23.8%, all violence 55.5%, accidents 13.1%.

**Predation and starvation**
- "Animal predation" appears only as one component of the accidental category, alongside falls, drownings, poisonings, burns and getting lost.
- "Only one Hadza death (1 percent) was accidental."
- Across groups, 4–13% of deaths are accidental.
- No separate starvation category is reported in Table 5.

### Inferences
- If the simulation's three killers (hunger, thirst, predators) are meant to stand in for real forager mortality, then predators plus accidents should be at most about 8–13% of deaths, i.e. about **0.3–0.4% of the band per year**. Illness is the dominant real killer, and violence is next.
- At e0 ≈ 31, a 2.5 Ma hominin was probably closer to the chimpanzee–forager midpoint. Plausible targets: l15 = 0.37–0.57; prime-adult q = 0.01–0.04/yr.

### Gaps
- Gurven & Kaplan do not tabulate starvation as a cause, and give no separate predation percentage.
- I found no Hadza-specific age-by-age qx table beyond the Siler parameters.

---

## 4. Population growth rates and inter-birth intervals; causes of death in chimpanzees

### Takeaway
- **Wild chimpanzee communities:** r ranges from about −7% to +2.4% per year over a decade, and long-run averages are close to zero (Kasekela +0.27%/yr over 55 y).
- **Foragers:** the average is about +1%/yr, but long-run prehistory must have been ≈0, through boom-and-crash cycles.
- **Chimpanzee births:** mothers whose infant survives wait a median 5.7–6 y before the next birth.
- **Gombe causes of death:** illness causes 58% of known-cause deaths and intraspecific aggression about 20%.

### Cited Findings
- **Gombe growth rates:**
  - Kasekela: mean **+0.27%/yr (1966–2020)**; median 52 individuals, range 39–62 over 55 years.
  - Mitumba: **+0.81%/yr (1996–2020)**; median 25, range 20–29.
  - Kalande: **−6.12%/yr (2002–2020)**, falling to 5 individuals by 2020 (linked to SIVcpz).

  — [Greater Gombe review, PMC7743041](https://pmc.ncbi.nlm.nih.gov/articles/PMC7743041/)
- **Gombe 2002–2009:** Mitumba **+1.9%/yr**, Kasekela **+2.4%/yr**, Kalande −6.5% to −7.4%/yr — [Rudicell et al. 2010, PLoS Pathog, "Impact of SIV infection on chimpanzee population dynamics"](https://journals.plos.org/plospathogens/article?id=10.1371%2Fjournal.ppat.1001116) (search snippet)
- Ngogo grew, as noted under Section 1, but no numeric r is given. Taï communities "experienced significant population declines", partly from human-origin epidemics — [PMC7743041 / search snippet](https://pmc.ncbi.nlm.nih.gov/articles/PMC7743041/)
- **Chimpanzee inter-birth intervals** (Emery Thompson et al. 2007, *Curr Biol* 17:2150–2156, Table 1). These are median intervals in months when the previous offspring survived:

  | Site | Median IBI (months) |
  |---|---|
  | Gombe | 67.4 |
  | Mahale | 71.9 |
  | Kibale | 79.1 |
  | Budongo | 62.7 |
  | Bossou | 63.9 |
  | Gambia | 67.2 |
  | **Composite** | **68.9 (≈5.7 y)** |

  When the previous offspring died, the composite median is 26.6 months. Completed intervals range from 21.7 to 132 months — [Emery Thompson et al. 2007](https://web.stanford.edu/~jhj1/papers/emery_etal2007.pdf)
- **Gombe causes of death** (Williams et al. 2008, "Causes of death in the Kasekela chimpanzees of Gombe National Park", *Am J Primatol*; 47 years, 220 chimpanzees, 130 deaths):
  - **illness 58% of deaths with known cause**, mostly in epidemics, with respiratory illness the most common;
  - **intraspecific aggression 20%**.

  Intercommunity aggression killed at least 5 adult males and 2 adult females in Kasekela and Kahama — [Duke Scholars / abstract](https://scholars.duke.edu/publication/718467); [UMN Experts](https://experts.umn.edu/en/publications/causes-of-death-in-the-kasekela-chimpanzees-of-gombe-national-par/). In the 2020 review, 48% of illness deaths showed respiratory symptoms — [PMC7743041](https://pmc.ncbi.nlm.nih.gov/articles/PMC7743041/)
- **Foragers:**
  - "The average observed forager population shows a growth rate of about **1 percent per year**."
  - Just under half of foraging populations show growth near zero.
  - At the forager average l15 of 0.55, zero growth requires a TFR of about 4. At the average TFR of 5.7, zero growth requires l15 = 0.41.
  - Long-run dynamics were plausibly a "saw-tooth" of rapid increases and crashes. One Nunamiut group perished entirely when snowed in without food.

  — [Gurven & Kaplan 2007](https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf)

### Inferences
- **Normal years:** a realistic target band should fluctuate between about −7% and +3% per year, with a long-run mean close to 0.
- **Crashes:** whole-group loss does happen in reality (Nunamiut case; Kalande chimpanzees), but as a rare catastrophe over years to decades, not as the normal annual rate.
- **Birth spacing:** with an IBI of about 5–6 y for chimpanzees (foragers are shorter, ≈3–4 y), a band of 60 with about 15–20 adult females produces about 3–5 births per year. That roughly matches about 2–5 deaths per year.

### Gaps
- I found no numeric r for Ngogo or Mahale.
- The forager IBI figure (≈3–4 y) is general knowledge from the literature and is not cited here from a fetched source; verify it before use.
- I found no chimpanzee cause-of-death fractions for predation specifically, beyond Taï's 3.3%/yr predation rate (Hill & Dunbar 1998 table).

---

## 5. Expected deaths per year in a band of 60 (the math)

### Takeaway
In a stable band with a forager-like life table, about **3% of members die per year, i.e. about 2 deaths (SD ≈ 1.4)**. Chimpanzee-like mortality gives about **7.7%, i.e. about 4.6 deaths (SD ≈ 2.1)**. If deaths are independent, the chance of losing ≥ 54 of 60 in a year is about 10⁻⁵³ to 10⁻⁷³, effectively zero. A 90%-per-year loss is therefore **about 12–30 times higher than any observed population**.

### Cited Findings
- I used the Siler parameters from Gurven & Kaplan 2007 Table 2 for the average hunter-gatherer, Hadza, !Kung and wild chimpanzees — [Gurven & Kaplan 2007](https://gurven.anth.ucsb.edu/sites/secure.lsit.ucsb.edu.anth.d7_gurven/files/sitefiles/papers/GurvenKaplan2007pdr.pdf)
- The Ngogo e0 of 32.8 y comes from [Wood et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5526083)

### Inferences (my calculations; method shown)

**Method**
- Hazard (instantaneous death rate) at age x:
  h(x) = a1·e^(−b1·x) + a2 + a3·e^(b3·x)
- Survivorship (fraction alive at age x):
  l(x) = exp(−∫₀ˣ h)
- Stable age distribution at growth rate r:
  c(x) ∝ l(x)·e^(−r·x)
- Crude death rate:
  CDR = ∫ c(x)·h(x) dx
- Crude birth rate:
  CBR = 1 / ∫ l(x)·e^(−r·x) dx
- Expected deaths in a band of N = 60 per year = N × CDR, with binomial SD = √(N·CDR·(1−CDR)).
- In a stationary population (r = 0), CDR = 1/e0. Check: 1/30.8 = 3.25%. 1/32.8 (Ngogo) = 3.0%. 1/13 (chimpanzee) = 7.7%.

**Results** (numerically integrated, 0.01-y steps; the script reproduces Gurven & Kaplan's e0 and l15):

| Life table | e0 | l15 | CDR (r=0) | CBR at r=+1% | Deaths/yr in 60 | SD | P(≥6 deaths) |
|---|---|---|---|---|---|---|---|
| Avg hunter-gatherer | 30.8 | 0.56 | 3.26%/yr | 4.27%/yr | 1.95 | 1.37 | 1.3% |
| Hadza | 34.4 | 0.57 | 2.91%/yr | 3.92%/yr | 1.75 | 1.30 | 0.8% |
| !Kung | 32.3 | 0.59 | 3.11%/yr | 4.07%/yr | 1.86 | 1.34 | 1.1% |
| Wild chimp (Hill 2001) | 13.1 | 0.36 | 7.66%/yr | 8.72%/yr | 4.59 | 2.06 | 31% |

**Age structure** (stationary, average hunter-gatherer): age <1: 2.8%; 1–14: 28.5%; 15–44: 44.6%; 45+: 24.1%. With r = +1%: 3.6%, 34.6%, 44.0%, 17.7%. For the chimpanzee table: <1: 6.8%; 1–14: 54.8%; 15–44: 37.3%; 45+: 1.1%.

**Implied annual q by age** (average hunter-gatherer Siler):

| Age | 0 | 1 | 5 | 10 | 20 | 30 | 40 | 50 | 60 |
|---|---|---|---|---|---|---|---|---|---|
| q | 0.235 | 0.091 | 0.014 | 0.013 | 0.014 | 0.015 | 0.018 | 0.024 | 0.039 |

**Who dies** (average hunter-gatherer, r = 0): 23% of deaths are infants (<1), 20% are aged 1–14, 21% are 15–44, and 35% are 45+. In a band of 60 that is roughly: one infant death every 2 years, one child death every 2–3 years, and one prime-adult death every 2–3 years.

**Suggested acceptance tests for the simulation (band of 60, multi-year averages):**
- annual deaths 1.5–5 (2.5–8% per year);
- first-year infant mortality 0.10–0.30;
- juvenile mortality 0.01–0.05 per year;
- prime-adult mortality 0.01–0.07 per year;
- l15 between 0.35 and 0.65;
- e0 between 13 and 37 y;
- long-run r within about ±1% per year, single-year swings about −7% to +3%;
- predation ≤ ~1–9% of members per year (baboon/chimpanzee predation rates), and in forager-like terms a small share of deaths.

**Caveat:** the binomial tail assumes independent deaths. Real bad years (epidemics, droughts, raids) cluster deaths: Amboseli infant mortality reached 60% in a single year, and Kalande lost about 6%/yr for nearly two decades. Rare correlated catastrophes should be modelled explicitly, but they do not make 90% the typical annual loss.

### Gaps
- The calculation assumes the Siler fits describe a stable age structure. Real bands of 60 have lumpy age structures, so year-to-year deaths will vary more than the binomial SD suggests.
- There are no direct demographic data for 2.5 Ma hominins. All targets here are analogies from living primates and humans.
