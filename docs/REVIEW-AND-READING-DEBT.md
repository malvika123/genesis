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

## Sources the owner offered to fetch (26 Dec 2026) - for the group defences and the instinct-or-learned sort

The owner: "if you need books give me names or links i'll try to get you sources." Ranked by what they would settle.
Titles are as I know them; the first column says how sure I am the reference is exact.

| sure? | source | what it would settle |
|---|---|---|
| yes | Gursky, S. & Nekaris, K.A.I. (eds.) 2007. *Primate Anti-Predator Strategies*. Springer. (incl. Treves & Palmqvist, hominins and carnivores 6.0-1.8 Ma) | the whole menu - vigilance, group size, mobbing, calls - with rates |
| yes | Hart, D. & Sussman, R.W. 2005 (expanded 2009). *Man the Hunted: Primates, Predators, and Human Evolution*. Westview Press | how often early hominins were taken, and what they did about it |
| fairly | Willems, E.P. & van Schaik, C.P. 2017. The social organization of Homo ergaster: inferences from anti-predator responses in extant primates. *Journal of Human Evolution* 109 | group size and mobbing in open country |
| fairly | Boesch, C. 1991. The effects of leopard predation on grouping patterns in forest chimpanzees. *Behaviour* 117 | how chimps answer leopards: bigger groups, mobbing |
| yes | Crockford, C., Wittig, R., Mundry, R. & Zuberbuhler, K. 2012. Wild chimpanzees inform ignorant group members of danger. *Current Biology* 22 | alarm calls: who calls, and to whom |
| yes | Cheney, D.L. & Seyfarth, R.M. 1990. *How Monkeys See the World*. University of Chicago Press | which part of an alarm call is inborn and which is learned (vervet infants) |
| yes | Goodall, J. 1986. *The Chimpanzees of Gombe: Patterns of Behavior*. Harvard University Press | nesting, alarm, mobbing, mothers and infants - the base reference |
| yes | Fruth, B. & Hohmann, G. 1996. Nest building behavior in the great apes: the great leap forward? In McGrew, Marchant & Nishida (eds.), *Great Ape Societies*. Cambridge University Press | is nest building learned? (instinct-or-learned sort) |
| fairly | Videan, E.N. 2006. Bed-building in captive chimpanzees: the importance of early rearing. *American Journal of Primatology* 68 | chimps raised without mothers build poor nests: learned |
| yes | Mineka, S. et al. 1984. Observational conditioning of snake fear in rhesus monkeys. *Journal of Abnormal Psychology* 93 | which fears are learned from others, and how fast |
| yes | Brain, C.K. 1981. *The Hunters or the Hunted?* University of Chicago Press | hominins as leopard prey at Swartkrans |
| yes | McGrew, W.C. 1992. *Chimpanzee Material Culture*. Cambridge University Press; Whiten, A. et al. 1999. Cultures in chimpanzees. *Nature* 399 | traditions: what counts, how they pass down |
| unsure | Kortlandt, A., 1960s field experiments with a stuffed leopard (chimps attacked it with clubs) | throwing and clubbing at a predator - find the exact paper |

### Read 26 Dec 2026 (PDFs the owner downloaded) - facts in my own words, with pages

**Crockford, Wittig, Mundry & Zuberbuhler 2012, Current Biology 22:142-146** (Budongo, Uganda; snake-model field experiment).
- Wild chimpanzees have two kinds of danger sounds: loud alarm barks and "SOS" screams, given to a deadly ambush threat (leopard,
  python, a neighbouring community), and quiet "alert hoos" for lesser threats such as vipers or leopard dung (p.142).
- 33 individuals, 111 encounters with a model viper: 22 of 33 gave alert hoos (46 of 111 encounters, 41%); alarm barks in 3 of 111
  (2.7%); only 1 of 21 called after merely hearing others, without seeing the snake (p.143).
- They called MORE when nearby group members had not seen the snake, less when those had heard a call, least when they had seen it;
  more when a close bond partner was there and when startled. Age and sex made no difference (p.143-144).
- Hearing an alert hoo makes others go quiet and careful: silent approach or silent avoidance (p.142).
- For us: the call is given by an animal that SEES the danger and is aimed at those who have not. Says nothing on inborn vs learned.

**Cheney & Seyfarth 1992, precis of How Monkeys See the World, Behavioral and Brain Sciences 15:135-182** (vervets).
- Three different alarm calls for leopard, eagle and snake; each sends hearers to a different escape (trees; looking up / into bush;
  standing up to peer into the grass).
- Young monkeys seem born ready to sort events into broad kinds that call for a grunt, a scream, an alarm call or nothing; with age
  their calls get cleaner and they narrow WHICH things deserve which call. Understanding comes before producing.
- Infants call at harmless things; adults stay silent after a wrong call and call again after a right one, which may shape them.
- They do not use secondary signs of a predator (python tracks, a carcass in a tree) - visual clues go unused.
- Commentary: monkeys can learn fear of a predator by watching another monkey's fear or call; no teaching.
- For us, the sort: the URGE to cry out when badly frightened = instinct (everyone); WHAT to call at, and what others' calls mean =
  learned (born-in-world must find it).

**Fruth & Hohmann 1996, Nest building behavior in the great apes: the great leap forward?** (in Great Ape Societies, Cambridge).
- Chimpanzee night nests mostly 10-20 m up (range 0-50 m); built in 1-7 minutes.
- Young apes practise day nests most in their first and second year; they build their own night nests at 3-4 years (orangutans,
  gorillas) or a little later (chimpanzees, bonobos). "Ontogeny is similar in all species" (p.230-231).
- "All apes usually rest from dusk to dawn. If light is reduced by rain or clouds, they may leave their nests later in the morning and
  start to build new ones earlier in the evening" (p.231). EVIDENCE ON THE CONTESTED nest.cloudCounts: in WILD apes, cloud counts.
  A third source on that side (with Reinhardt 2019), against one captive study (Hsieh 2008). Still a "may", from questionnaires.
- The more familiar two apes, the closer their nests; nest groups mirror day parties.
- Nesting is old and the same across all great apes: "phylogenetically conservative", evolved in the Miocene (p.237). Nests put
  sleep out of reach of ground predators, so less watchfulness is needed asleep.
- For us, the sort: the urge to go up at dusk looks inborn (all apes, all populations, the same development); the building skill
  needs years of practice. Neither settles it alone - Videan 2006 (rearing) is still wanted.

**Goodall 1963, My Life Among Wild Chimpanzees, National Geographic 124(2):272-308** (Gombe).
- Every chimpanzee builds its own nest every night, except infants, who sleep with their mothers until about three years (p.282).
- A nest takes a couple of minutes; sometimes 80 feet up (p.282-283). "At twilight the tired wanderers begin to seek lodging."
- One evening: the group fed until the sun had almost gone behind the mountains; then the mother looked for a nest site, and the
  others followed one by one; her nest was finished as the sun went down (p.284-285). Matches nest.startLux/fullLux.
- In the dry season they nap in tree shade by day; in rain they rest in day nests but do not shelter from the rain.
- She wrote that a chimpanzee suddenly facing danger gives NO alarm call and runs off silently (about p.293) - but this was about
  her, early in habituation, and later work (Crockford 2012 and before) found alarm barks, SOS screams and alert hoos. Superseded.
- Adult males stood upright and charged teasing baboons, swinging their arms over their heads, while females screamed from low
  branches: group display against another species, no blows (about p.306).
- For us: infants should sleep against their mothers to about 3 (check whether ours do).

**Hart & Sussman, Man the Hunted (3rd ed., Routledge, preview: chapters 1-2 only).**
- Leopards, sabre-toothed cats, false sabre-tooths, hunting and spotted hyenas all left hominin and baboon remains; South African
  evidence of heavy leopard predation on hominins and baboons 1-2 million years ago (Brain 1981) (ch.1, p.5-6).
- The Taung child was killed by a large eagle (Berger & Clarke) (ch.1).
- Cavallo: early hominin adults could defend themselves fairly well by DAY; at night leopards ruled (ch.1, p.8).
- Baboons: males rush predators by day; of 11 written-up baboon retaliations against leopards, the leopard died in 4. At night,
  in trees and cliffs, they are nearly helpless; Busse at Moremi: at least 8% of baboons killed a year by lions and leopards (p.8-9).
- For us: a yearly predation target (~8% for baboons) and a day/night split - the group defends by day, the trees by night.
  Chapter 8 ("We Weren't Just Waiting Around to Be Eaten!") is the defences chapter and is NOT in the preview.

**McClain & McGrew 1995, Human Evolution 10:177-184** - a count of how often textbooks cite Goodall. No behaviour facts.

**Goodall 1986, The Chimpanzees of Gombe: Patterns of Behavior (Belknap/Harvard)** - read 26 Dec 2026 through the owner's
borrowed Internet Archive copy (in-book search snippets plus pp.555-556 read whole).
- Warning calls (pp.133-136): the loud "wraaa" is given on meeting a leopard, a buffalo, a python or any unfamiliar, possibly
  dangerous creature (and, early on, Goodall herself); it has two jobs - it tells others where the danger is, and it scares or drives
  off the danger. SOS screams bring help from distant allies. A soft "huu" goes to small snakes, unknown rustlings and dead animals,
  and is made even when alone (p.131) - an instinctive-looking sound of puzzlement.
- On finding a spear-killed bushpig, chimpanzees stared with hair on end, gave huu calls and sniffed the ground and nearby trees, as
  if looking for signs of a leopard (p.295).
- Predators (p.555): very few wild encounters seen; four reports of chimpanzees meeting leopards, all in Tanzania. Sticks were used
  in displays in two of them, never as clubs. At Gombe an adolescent female threw a branch at a lame leopard passing beneath her;
  at Mahale a young male threw small branches at a leopard in the undergrowth. Encounters with lions and leopards at Gombe and
  Mahale included brandishing branches, hurling rocks and sticks, and intimidation displays (p.334).
- Kortlandt's stuffed-leopard experiments (pp.555-556): wild adults displayed round the dummy, dragging, flailing and throwing
  sticks, and often clubbed it. Chimpanzees caught young in leopard-rich West African savanna, kept in an enclosure, attacked a
  stuffed leopard holding a doll baby chimpanzee and landed four blows with clubs laid out for them; one club hit at about 50 mph.
- Weapon use 1977-1982 (Table 18.x, p.553): throwing, flailing and clubbing were done FAR more by immature males than by adults
  (immature males threw 23-85 times a year; mature males 0-18). So the young practise it - it looks learned or practised, with an
  inborn urge to display. Throwing at the camera by young Flint (p.555 photo).
- Party size (p.155): no clear evidence yet that predators make chimpanzee parties bigger, but she thinks it likely (hamadryas
  baboons travel in smaller groups where there are almost no predators, Kummer et al. 1981).
- Nests: a youngster makes its own night nest in the juvenile stage, after weaning (p.81). Infants share their mother's nest;
  Flint still did at eight, which she calls abnormal (p.204). An orphaned infant shared an elder sister's or brother's nest
  (pp.74, 102). Example bedtimes: a female nested at 17:45 and a male at 18:15 (p.462); a male made his nest at 17:23 (p.610).
  "As the quick, tropical dusk settles" the last youngster stops feeding and joins its mother's nest (p.594). Nest sites near a
  rich food crop may be used several days running, and again the next year (p.208).
- For our sort (owner's rule): INSTINCT for everyone - the alarm/startle sound (huu, wraaa) and the urge to display at a big
  danger; LEARNED, to be found - what deserves a call, throwing and clubbing as skills (practised by the young for years), where
  to nest. The "Kortlandt" reference in the list above is now found: Kortlandt 1962, 1963, 1967; Albrecht & Dunnett 1971.
- Feeding (ch.10, pp.236-242, read 27 Dec 2026 for the hunger question, notes in my own words):
  - Time spent feeding (p.240, Fig.10.3 p.241): in full-day follows (nest to nest) during 1978, adult males and females fed
    about 35-65% of the day, month by month, highest in May-July when the main foods needed long handling. Riss & Busse
    1977: one adult male fed 67.5% of the time over 20 days on slow foods (hard pods, palm nuts, tiny berries) and 49.8% over
    the next 30 days on quick foods (figs, other soft fruit, leaves). So a wild chimpanzee feeds roughly 5-8 hours of a
    12-13 hour waking day.
  - What lowers feeding time (p.241): large parties (adult males), the first day of a consortship, competition over a female
    in oestrus, boundary patrols; very sick animals and new mothers eat little or nothing.
  - Finding food (pp.236-237): they mostly return to foods eaten that day or the day before; they find "new" ripe foods while
    travelling, by fallen fruit on the ground, by hearing others feed or call, by watching baboons, birds or monkeys; they keep
    good mental maps and go straight to known trees and termite mounds; food calls draw others to a rich tree.
  - Handling (pp.237-240): fruit picked by colour, softness and smell, often squeezed or sniffed first; a wadge of skin and
    seeds sucked for ten minutes or more; hard shells smashed on a branch or rock; palm pith needs much effort. Most food is
    eaten where it is found; near the end of a bout some carry a laden branch to a comfortable spot (p.240).
  - For our sort (owner's rule): the drive to eat when hungry and food is in reach = INSTINCT; which foods, where the trees are,
    and how to open hard foods = LEARNED. Our hominins feed about 2.3-2.7 hours a day (probe, 27 Dec 2026): under half of this.

### Goodall 1986, *The Chimpanzees of Gombe: Patterns of Behavior* - deaths and predators (read 27 Dec 2026, borrowed copy, archive.org)

Notes in my own words, with page numbers, for the predator work after entry 404.

- **Causes of death at Gombe, 1963-1983 (pp. 109-112, Table 5.9).** 66 chimpanzees of the Kasakela and Kahama communities died or
  vanished and were presumed dead; a cause was known or presumed for 51. Disease accounted for or contributed to 28 of the 51 (55%;
  respiratory disease and the 1966 polio epidemic stand out). Injuries from fights and falls, 10 (19.6%). The rest: infants killed and
  eaten by two females (3 certain, 3 inferred), loss of the mother (6), old age, one infant from poor care. Table 5.9 has no row for
  predators at all: in twenty years, no Gombe death in it is put down to a leopard or a lion.
- **Injuries that killed (p. 111, Table 5.10):** fights with other chimpanzees, falls from trees (one in excitement when two parties met,
  one infant blown from a 14 m palm in a gale), and unknown causes. None from a predator.
- **Death rates by age (p. 112, Fig. 5.7):** high in the first year, lowest in late adolescence, rising through prime and middle age.
  Total deaths by stage, for males / females: baby 7/9, infant 4/3, juvenile 2/2, late adolescent 1/1, young adult 3/2, prime 4/1,
  middle-aged 6/5, old 7/4.
- **Meeting big predators (p. 334, "Interspecific Aggression"):** a few encounters with lions and leopards were seen at Gombe and
  Mahale. The chimpanzees waved branches, threw rocks and sticks, and made intimidation displays. Shown a stuffed leopard (Kortlandt's
  field experiments), they displayed at it and some hit it with sticks used as clubs. Smaller predators may be attacked outright, and
  pythons and monitor lizards are met with swaying branches, hitting with sticks and throwing.
- **Clubs and throwing (pp. 549-550, "Intimidation", "Whipping, Flailing, and Clubbing"):** males make a charge look bigger by dragging
  and waving branches and rolling or throwing rocks. Brandishing a stick ("flailing") is very good at intimidating; one example given:
  an adult male baboon that ignores a chimpanzee's threat tends to back off from one waving a large stick. 22% of 188 flailing
  incidents (1977-1982) ended in actual clubbing.

**What it means for us.** Gombe is a forest-edge site with few big cats, so it is a low bound, not the rule (Boesch 1991 puts leopards
behind almost 40% of adult deaths at Tai). But it shows apes are not easy prey: they mob big cats with sticks and stones. Our seed-11
band lost 16 of 25 to predators in under a year, with no group mobbing at all. Check against `--confront` (off, no reason given) and
the group-defence item in BACKLOG.

### Brain 1981, *The Hunters or the Hunted? An Introduction to African Cave Taphonomy* (University of Chicago Press) - ch. 14 (read 27 Dec 2026, borrowed copy, archive.org)

Notes in my own words, with page numbers. Chapter 14, "Who Were the Hunters and Who the Hunted?", pp. 266-274.

- **Who did the eating (p. 266, Fig. 219).** Brain concludes that the hominin and monkey remains in the three Sterkfontein-valley caves
  are carnivore food remains, not animals that went there to die. At each site the possible killers are the same set: leopard
  (*Panthera pardus*), the false sabretooth *Dinofelis*, the sabretooth *Megantereon*, "normal" hyenas (brown and spotted) and the
  long-legged "hunting" hyenas. Remains counted: Sterkfontein Member 4, 47 australopithecines (17 young); Swartkrans Member 1, 87 (58
  young); Kromdraai B, 6 (all young).
- **The leopard skull (pp. 266-269, Figs 221-222).** The two holes in the skull of a hominin child (SK 54, Swartkrans) match the spacing
  of a fossil leopard's lower canines from the same deposit (SK 349). Leopards harried by hyenas carry prey up trees; trees grew over
  the cave shafts, so the remains fell in.
- **The young were taken most (p. 268, Fig. 224).** The bigger the primate species, the larger the share of young among its remains:
  about 25% for the small monkeys, rising to 66.7% for *Australopithecus robustus* (36-68 kg adults). Brain reads this as a predator
  choosing primates of about 13-45 kg, so adult hominins were mostly too big and their young were not.
- **Primates are usually a small part of a leopard's diet (p. 270).** In a later layer (Swartkrans Member 2), with leopards hunting
  normally on grassland, small antelope dominate and baboons are only 3% of the animals. The exception is sleeping sites.
- **Why a band is dangerous prey (p. 270).** Hominins and baboons are dangerous to any predator, not because one of them is strong,
  but because an attack on one brings the whole band down on it, unless the predator hunts at night or quietly takes a straggler
  from the edge of the group.
- **Sleeping sites are where primates die (pp. 271-273).** On Mount Suswa, Kenya, leopards kill baboons that sleep at the edges of
  sinkholes. Baboons on the Transvaal highveld sleep in caves on cold winter nights and are afraid to leave them in the dark. Where
  there are no sheltered sleeping sites, there are no resident troops.
- **The turn came much later (p. 273).** By Swartkrans Member 5 (much later than 2.5 Ma) people had driven the cats out and lived in the
  same chamber where their ancestors had been eaten, probably helped by fire and simple weapons. Robust australopithecines never made
  that step.

**What it means for us.** At 2.5 Ma our hominins belong to the hunted phase: no fire and no weapons, but a band that strikes back
together. Predators should mostly win (1) at night, (2) at sleeping places, (3) against a lone or straggling ape, and (4) against the
young. A predator walking up to a band in daylight should usually be driven off. Test this against our deaths: when, where, alone or
not, adult or young. Our seed-11 band has no children, yet lost 16 of 25 adults. Brain's numbers say adults were mostly too big.

### Boesch 1991, "The effects of leopard predation on grouping patterns in forest chimpanzees", *Behaviour* 117:220-242 (read 27 Dec 2026, free PDF from the author's institute)

Notes in my own words, with page numbers. Taï forest, Ivory Coast, Nov 1985 - Oct 1990, a community of about 60-80.

- **How often (pp. 229-230).** 22 sure leopard-chimpanzee encounters in 5 years: 4 chimpanzees certainly killed, 6 adults wounded.
  After correcting for the observers seeing only 36% of daylight, Boesch estimates each chimpanzee is **attacked 0.30-0.60 times a
  year** and **killed at 0.055 a year (5.5%)**. Only **9-18% of attacks kill** (p. 236). Leopards would then cause 16-17 of 43 deaths
  in 5 years (39%), the first cause of death at Taï. He says this is a high-predation site: the other study sites (Gombe, Mahale,
  Wamba) report far fewer or no kills, partly because of lower leopard numbers (p. 235).
- **Who (pp. 225-230).** Wounded: 2 adult males and 5 females (4 adult, 1 adolescent). Killed: an infant of 2, a juvenile female with
  misshapen hands, and an old, sick adult female who had just lost her baby. The weak and the young are over-represented.
- **When and where (pp. 225-226).** In daytime, often while a big, noisy group was spread over the forest. In 5 of 9 wounded or
  killed, the victim belonged to a large party but was out of sight of the others when struck. One was attacked away from the group.
- **Defence (pp. 223-226, 237).** Chimpanzees search for a leopard when they hear one, move towards it together and silently, and
  chase it off noisily: 9 chases seen, and 11 rushes to help a chimpanzee giving alarm calls. In one case three mothers, then five
  adult males, ran at once to a screaming female. She had 19 wounds but survived, and her 5-year-old son was untouched. The group then
  licked and cleaned her wounds for hours. A rescue comes after the strike, so it can be too late against an ambush.

### Isbell 1994, "Predation on primates: ecological patterns and evolutionary consequences", *Evolutionary Anthropology* 3(2):61-71 (free PDF on the author's university page)

- **The usual rate (p. 62).** Citing Cheney & Wrangham (1987), the **median yearly predation rate in 24 primate populations was
  about 3%** (range 0 to about 15%). Very high rates exist only in small species or special years: vervet monkeys at Amboseli at
  least 45% in 1987 (p. 63), and grey mouse lemurs about 25% (p. 69).
- **Big bodies (p. 63).** Great apes are not safe from predators, but their predation rates are quite low. The scanned PDF reads
  "15%"; from "quite low" this is almost certainly "≤5%". Rates fall as body size rises.
- **Who eats primates (p. 65).** Among the big carnivores of the Serengeti, only leopards made terrestrial primates a large share
  (about 10%) of their diet. No primate was killed in more than 3 years of a lion study.

**The real-world target this gives us (written 27 Dec 2026, before entry 406 runs).** For an ape the size of ours, predators should
kill **about 0-6% of the adults a year**. Gombe is about 0 (Goodall 1986). Taï, the worst known chimpanzee site, is 5.5% (Boesch
1991). The median for primates is about 3% (Isbell 1994). Entry 404 (seed 11, with give-up) lost 16 of 25 adults to predators in
344 days, **about 64% in under a year, roughly 12 times Taï**. Most real attacks fail (Boesch: 82-91%), and the band runs in to help.

### Isbell, Bidner, Van Cleave, Matsumoto-Oda & Crofoot 2018, "GPS-identified vulnerabilities of savannah-woodland primates to leopard predation and their implications for early hominins", *J Hum Evol* 118:1-13 (read 27 Dec 2026, free PDF on the first author's university page)

Notes in my own words, with page numbers. Mpala, Laikipia, Kenya (0.29 N; 443 mm rain in 2014), Dec 2013 - Jan 2015.

- **Design (pp. 2-3).** GPS collars every 15 min on 4 leopards (24-34 kg), 12 vervets in 5 groups and 6 olive baboons in 4 groups (groups
  of 43-65). An encounter = a leopard within 160 m of a group (about a group's spread; primates saw a leopard model at 163 m).
- **How often they meet (pp. 4-5).** 688 leopard-primate days: 142 encounters with vervet groups, only 49 with baboon groups. Allowing
  for range overlap: 1.3-7.7 encounters per 100 days per leopard for vervets, 0.09-1.7 for baboons. Leopards and primates met "relatively
  rarely" (p. 9). Note: these are counts per GROUP, and only for the 4 collared leopards (more lived there: p. 9).
- **Who avoids whom (pp. 4-5).** By day, baboons, not leopards, made almost all the changes in distance (Brown index 10); leopards stayed
  put when baboons came near (18 of 21) - hiding to avoid being found, since baboons attack and kill leopards. Adult male baboons chased a
  leopard from bushes near their sleeping site by day. No female leopard hunted baboons by day.
- **When they kill (pp. 4-8).** All 3 vervet kills by day in open bushland or a glade; 3 of 4 baboon kills at night and all 4 at sleeping
  sites. One leopard began approaching a vervet at 234 m, closed 144 m in 15 min to 9 m, and struck at 12:48 (Fig. 2).
- **How deadly a meeting is (p. 8).** Per day with a leopard near: vervets at least 0.02 (3 deaths in 118 days near), and 0.05 per daytime
  near; baboons at least 0.09 (4 in 45), and 0.18 per night near.
- **Predation rates (p. 8).** Vervets 0.02-0.05 a year; baboons 0.02-0.03 a year (minimum, the whole population 0.02).
- **What did not matter (pp. 1, 9-10).** Group size, body size, encounter rate and distance to refuges did not predict who was killed;
  larger groups did not detect leopards more often ("more eyes" may fail against an ambush hunter). In trees helps vervets; once on the
  ground distance to a tree matters little.
- **For hominins (pp. 9-10).** Hominins of 28-52 kg sat in the leopard's preferred prey range (10-40 kg, Hayward et al. 2006, p. 2).
  Like baboons they were probably fairly safe by day, able to attack a leopard, and most at risk at night. The authors propose ground
  sleepers later built thorny Acacia enclosures ('bomas'); that is a hypothesis, and for about 1.8 Ma Homo, not 2.5 Ma.
- **Against Genesis.** Our apes are within a square of an awake hunter about 839 hunter-days a year EACH, most of them alone; a real
  baboon GROUP meets a given leopard a few times a year. Our hunters have nothing that makes them keep away from apes by day (entry 414
  builds that from mobbing and backing off).

### Man the Hunted (Hart & Sussman 2005): the local file is not the book

`~/Downloads/MAN_THE_HUNTED_..._2005.txt` (17 KB) is an automatic transcript of a YouTube reading of the preface and blurbs only
(Tattersall's preface, pp. 1-16). No data in it. The book's content is still unread; Boesch 1991, Isbell 1994 and Isbell et al. 2018 cover
the numbers needed so far.

### Strandburg-Peshkin, Farine, Couzin & Crofoot 2015, "Shared decision-making drives collective movement in wild baboons", *Science* 348:1358-1361 (read 27 Dec 2026, the NIH author manuscript the owner downloaded, nihms764616.pdf)

Notes in my own words, with manuscript page numbers.

- **Design (p. 2).** One troop of olive baboons at Mpala, Kenya; 25 GPS collars (about 80% of adults and subadults) logging every second.
  Troops of up to 100 stay "highly cohesive", travelling long distances each day as a unit while foraging on scattered food (p. 2).
- **What a decision is (p. 2).** One animal moves away from another. Either the other follows (a "pull") or it does not, and the one who
  left comes back (an "anchor"). Failed initiators end up moving the majority's way, keeping the troop together (p. 3).
- **Who is followed (pp. 2-3, Fig. 2).** Following rises with the number of initiators AND their agreement (1 minus the circular variance
  of the directions from the follower to each initiator). With low agreement, more initiators make following less likely: decisions wait
  when opinion is split. Animals moving in a directed way are followed more (Fig. S2).
- **No leader (p. 3).** The dominant male was not followed most; rank did not predict success; no sex difference.
- **Compromise or choose (p. 3, Fig. 3).** Two initiators less than about 90 degrees apart: followers go between them. More than about
  90 degrees: followers pick one, more often the larger subgroup, the more so the bigger the difference (Fig. 4), moving or resting (Fig. S6).
- **Not in this file.** The fitted coefficients (Table S2) and group spread are in the online supplement
  (https://www.science.org/doi/suppl/10.1126/science.aaa5099/suppl_file/aaa5099-strandburg-peshkin-sm.pdf; it is free, but Chrome shows it
  only as images, so the owner is asked to download it). Isbell et al. 2018 (p. 3) gives
  the spread for Mpala: collared baboons in a group averaged 40-52 m apart; a group's mean diameter about 59-68 m; vervet groups about 160 m.
- **For Genesis.** A rule about moving together, not finding each other again: others who leave pull you after them, others who stay hold
  you, and you go where most go. At 250 m squares, "together" is the same square.

### (Done 27 Dec 2026, see above) Wanted: Strandburg-Peshkin, Farine, Couzin & Crofoot 2015, "Shared decision-making drives collective movement in wild baboons", *Science* 348:1358-1361

Needed before building "moving together" (entry 416's next step). Both open copies (Konstanz KOPS, Smithsonian repository) refused
automated access (403); PMC (PMC4801504) blocks the fetch agent. **The owner is asked to fetch the PDF.** Known only from the abstract
and press summaries so far (not yet usable as numbers): baboons follow when several initiators agree rather than following dominant
ones; with initiators less than about 90 degrees apart they compromise, with more they pick one side; directed movers are followed more.
Wanted from the full text: troop size and collar count, the follow probability by number of initiators and angle, group spread while
moving, and what an unfollowed initiator does.

### Night sleeping places (read 27 Dec 2026, entry 418)

- **Hernandez-Aguilar, Moore & Stanford 2013, *Am J Primatol* 75:979-994 (Issa, Ugalla, Tanzania).** One of the driest, most open,
  most seasonal chimpanzee habitats, with lion, leopard, spotted hyena and wild dog (p. 981). 2,167 nests: mean height 12.15 m
  (SD 4.19, range 1.17-33.0; only 16 at 4 m or less, p. 983); ground nests never found (p. 980); nesting trees' lowest branch averaged
  8.11 m and only 4% of nests were in trees with a branch under 3 m (Assirik 33%) (p. 988). At every dry site with predators nests are
  higher than at Fongoli, where predation is almost absent and the only dry site with night ground nests (p. 987).
  *Added 28 Dec 2026 (entry 428), on leopards:* nests are 3.42 m out from the trunk (Table I, p. 983); primates pick sleeping places a
  predator finds hard to reach, as far from the trunk as body weight allows (Anderson 1984, p. 980). Chimpanzees have met leopards in trees,
  and a young leopard was seen climbing a bare trunk to a first branch at 8 m (Gandini & Baldwin 1978) (pp. 980, 988-989). The authors'
  reasoning, not a measurement: a cat must work harder up a high bare trunk, and the higher it climbs the longer the ape has to hear it and
  flee or confront it. No rate of attacks on nests is given. **For us:** in Genesis an ape "up" is reached in the same step by any climbing
  hunter; the climb itself - time and sound in which the ape can wake - is missing.
- **Khayer et al. 2025, *Am J Primatol* 87:e70011 (Ngogo, 72 immatures).** Infants start nest-building practice around 6 months and can
  build well by about 3 years, but keep sharing their mother's night nest at least until weaned, 4-5 years in chimpanzees
  (van Lawick-Goodall 1968; Fruth & Hohmann 1996) (p. 2); weaning at Ngogo by 4-4.5 years (p. 3); weaned chimpanzees start their night
  nests around 18:00 (p. 4). Females build more and earlier than males.
- **For Genesis.** A grown ape should not sleep on the ground at night where predators live; a child under weaning age sleeps in its
  mother's nest, not at the foot of her tree.
- **Busse 1980, *Botswana Notes & Records* 12 (Moremi, chacma baboons, 30 months).** Lions and leopards are the main cause of adult
  deaths: 14 attacks seen, 5 kills (abstract). Lions attacked 8 times, by day, on the ground, 2 kills, and gave up after a failed ambush;
  leopards attacked sleeping roosts 6 times at night and killed 3, staying all night at a roost, two kills an hour or more after the first
  attack (pp. 1-3). Baboons flee to the outer, thin end branches of the tallest trees, where a leopard on a thick branch near the trunk could
  not follow; one kill was 15 m up. One roost: 3 attacks and 1 kill in 45 nights. Troops 20-100.
- **Bidner et al. 2018, *Am J Primatol* 80:e22932 (Mpala, Kenya; 4 leopards and 6 baboons collared, 14 months, fixes every 15 min).**
  Baboons are most often killed by leopards at or near sleeping sites; they prefer cliffs; leopards stayed longer near occupied sites than
  empty ones (abstract).
- **For Genesis.** Per attack on a tree roost our leopards kill about 20% of the time (entry 416: 23 of 115 tree attacks at night); Busse's
  roosts lost one baboon in half the attacks, but out of a troop of 20-100. The per-attack figure is not too high; again the gap is that a
  troop shares each attack, and our apes sleep one or two to a tree.
### Boesch 1991, "The effects of leopard predation on grouping patterns in forest chimpanzees", *Behaviour* 117:220-242 (read 27 Dec 2026, the author's PDF; this is the source of the "0.3-0.6 attacks per ape-year" figure used since entry 409)

- **Attacks seen (pp. 224-227).** In 5 years, 7 chimpanzees bore fresh leopard wounds (5-19 each); 4 of them were attacked while in a party
  within a large, noisy group; one female was attacked when out of sight of others with her 5-year-old son, and the leopard took the son.
  Others were killed outright (a juvenile female by a throat bite; an adult female of 32 kg). Chimpanzees chased leopards away 9 times.
- **The rates (pp. 228-229).** Predation risk 0.30 attacks per individual per year (0.30-0.60 allowing for unseen failed attacks); mortality
  0.055 per individual per year - attacked once in 3 years 4 months, killed within 18 years. Group of about 60 (72% in earshot of each other),
  corrected for observers' presence (x1.08) and for being watched only 36% of daylight time (x2.78). Leopards were the first cause of death
  at Taï, about 16-17 of 43 deaths in 5 years (39%) (p. 230).
- **Grouping (pp. 231-233, Table 1).** Under more predation, Taï chimpanzees foraged less alone and in larger, more mixed parties.
- **For Genesis.** The model's apes are attacked 35-62 times per ape-year and killed about 12 times (entries 413-417): 100-200 times Taï,
  where leopards were already the main killer. Neither the hunters' numbers (held at real densities, entry 419) nor the per-attack kill share
  (about 25%, near Taï's 2 deaths in 7 wounded plus the outright kills) is off by that much; the gap is in how often a meeting becomes an
  attack.
- **Fruth & Hohmann 1996, "Nest building behavior in the great apes: the great leap forward?", in *Great Ape Societies* (McGrew,
  Marchant & Nishida, eds; Cambridge UP), pp. 225-240 (the owner's PDF).** Chimpanzees: night nests in trees only, 10-20 m up, built daily by
  all weaned individuals (table, p. 228); infants start practising in their first years, and gorilla and orangutan infants make their own
  night nests at 3-4 years, a little earlier than chimpanzees and bonobos (p. 227); all apes rest from dusk to dawn.
- **Goodall 1963 (the owner's PDF) is a scan without a text layer**; the carrying age of infants (`--carry-age`, 2 years, tested 0.6-4)
  still has no source in hand.
- **Hayward, O'Brien & Kerley 2007, "Carrying capacity of large African predators: predictions and tests", *Biol Conserv* 139:219-229 (the
  owner's PDF, read 27 Dec 2026).** Ten fenced South African reserves (15-3,410 km2). Preferred prey (Table 1, p. 221): leopard - impala,
  bushbuck, common duiker, and prey of 10-40 kg (3/4 of adult female mass); spotted hyaena - no preferred species, 56-182 kg; lion - wildebeest,
  buffalo, gemsbok, giraffe, zebra, 190-550 kg. Table 4 (p. 224): log10 prey biomass (kg/km2) against log10 predator density (per km2):
  leopard, preferred species y = 2.248 + 0.405x (r2 0.833, n 11), preferred weight y = 2.455 + 0.456x (r2 0.775); hyaena, weight
  y = 2.195 + 0.467x (r2 0.487, n 17); lion, species y = 2.158 + 0.377x (r2 0.626, n 23). The paper also gives Carbone & Gittleman's form,
  predator density = (94.54 x^-1.03) x prey biomass / 10,000 (in a table note; page not checked). **Range matters:** the sites' prey in the
  leopard's weight range is in the low hundreds of kg/km2 (Table 2, p. 223: the richest, Shamwari, has impala 2.5-5.2, bushbuck about 5,
  common duiker about 5 per km2); inverting the leopard line at 1,000 kg/km2 gives about 16 leopards per km2, which is nonsense - it must
  not be applied far outside its data. **For us:** the valley holds about 4,300 kg/km2 of 19-49 kg antelope - roughly ten times the richest
  site's prey of that size. Whether that is real for Pliocene East Africa needs checking by size class (Coe 1976's 1,000-20,000 is all
  large herbivores together, mostly in big animals). Baboon density at the Greater Addo site: 1.58 per km2; vervets 26 per km2 (Table 2).
- **Augustine 2010, "Response of native ungulates to drought in semi-arid Kenyan rangeland", *Afr J Ecol* 48:1009-1020 (the owner's PDF,
  read 28 Dec 2026).** Mpala, Laikipia, Acacia bushland, five surveys 2000-2002 (Table 1, p. 1013): native ungulates 5,282 kg/km2, of it
  elephant 2,882; impala 20.3 per km2 (813 kg/km2), dik-dik 138.7 (693), warthog 9, bushbuck 6, steenbuck 5 - **all ungulates of 5-60 kg
  together about 1,530 kg/km2**; zebra 263, giraffe 244, eland 125, buffalo 51. Impala 12-16 per km2 in drought, 24-29 after rains (abstract).
  **For us:** the valley's 19-49 kg antelope at about 4,300 kg/km2 are near three times Mpala's small-and-medium total, and Mpala is a rich
  site for impala. Big grazers and browsers are where real biomass sits.
- **Carbone & Gittleman 2002, "A common rule for the scaling of carnivore density", *Science* 295:2273-2276 (the owner's PDF).** 25 carnivore
  species: about 90 kg of a carnivore species per 10,000 kg of its prey, whatever its size; carnivores per 10,000 kg of prey fall as
  (carnivore mass)^-1.03 (R2 0.83); unadjusted density per 100 km2 = 197.6 x mass^-0.88 (R2 0.63). Prey biomass here is the carnivore's own
  main prey, per site.
- **Cheney et al. 2004, "Factors affecting reproduction and mortality among baboons in the Okavango Delta, Botswana", *Int J Primatol* 25:401-428
  (the owner's PDF).** A high-predation site. Adult females, 1992-2002: annual mortality 0.09 (sd 0.04; 0.04-0.16 by year), almost all from
  predation (Table I, p. 414: of 24 adult female deaths, 4 confirmed and 6 suspected predation, 13 disappeared healthy, 1 ill); in 2002, 7 of
  29 females (24%), apparently all to predators, in a year of drought and fires. Juveniles 0.04 a year (p. 416). All 7 confirmed or suspected
  leopard kills came at night, dusk or dawn; one midday kill, of a lone male (p. 407). **For us:** a second real yardstick beside Tai's
  0.055 a year for chimpanzees: our baboons are killed about 0.7 times per head-year (entry 423), our hominins about 10.
- **Goodall 1986, *The Chimpanzees of Gombe: Patterns of Behavior* (Harvard UP) - borrowed by the owner on archive.org
  (`chimpanzeesofgom0000good`), NOT YET READ (28 Dec 2026).** The search-inside tool failed for the borrowed copy; read by page. From the
  contents (the owner's screenshots): ch. 5 Demographic Changes p. 79 - Age at Reproductive Maturity 84, Gestation and Birth 85, Health and
  Morbidity 92, Mortality Rates 109 (Causes of Death; Differential Mortality); ch. 7 A Unique Society - Sociability 159 (Changes over the Life
  Cycle); ch. 9 Ranging Patterns - Daily Travel Patterns 209; ch. 12 Aggression - Causes 319 (Interspecific Aggression); ch. 13 Friendly
  Behavior - Helping and Altruism 376; Index of Subjects 663 (look up weaning, dorsal riding, nest, infant). Wanted: the age riding ends, the
  age a child first sleeps in its own nest, weaning age, the age of travelling alone (`--carry-age` still unsourced), and Gombe's causes of
  death. Tell the owner when done so the book can be returned.
- **Hart & Sussman 2005, *Man the Hunted* (Westview; the owner's Perlego loan, read 28 Dec 2026), ch. 3 "Who's Eating Whom?"** (ebook; print
  pages not shown, so cited by chapter and section). Notes in my own words:
  - *Rates on apes (section "A Tale of Two Families").* Lions killed an estimated 6% of Tsukahara's Mahale chimpanzees a year (chimpanzee
    remains in 4 of 11 lion scats); Boesch's Tai leopards over one in twenty (5.5%) a year. Assirik chimpanzees, with lion, leopard, hyena
    and wild dog about day and night, nested higher, never hunted, and were nervous on the ground (Tutin's team).
  - *Predators hunt when hungry and do not kill more than they eat; prey numbers set predator numbers, not the reverse* ("The Prey Flee").
  - *The key point for us ("The James Carville Approach").* A predator's range covers many groups of many primate species, so a study group is
    attacked only now and then: one fossa cycled through four sifaka groups, each over 1 km apart, taking a year; Mahale's lions pass through the
    park as part of a larger range. Leopard ranges 4-8 to 250 square miles (one Kalahari male 500); hyena clans 6-25 square miles.
  - *Their survey (same section).* About 3,600 predation records, over 550 eyewitness accounts; 176 predator species; raptors 41% of records, wild
    cats 35%, dogs and hyenas 7%, reptiles 5%. No primate free of predation in any region. Estimated predation rates up to 25% a year, higher in
    small, nocturnal, arboreal species than in large, diurnal, terrestrial ones. Primates may be as much a food source as ungulates sharing the
    same predators. The leopard is one of four "primate specialists".
  - *Rates and reproduction ("Predation Risk versus Predation Rate").* Terborgh: a capuchin troop can sustain about one loss to predators a year
    (its births are one or two). The mouse lemur bears 25% a year only because it breeds fast (about four young per female per year).
  - **For us:** real big-bodied, diurnal apes lose about 5-6% a year to predators (Tai, Mahale), and a primate group cannot sustain more than
    about its yearly births. Our band loses its whole number in months. The book's argument - a predator spreads its hunting over many groups -
    matches entry 423: our hunters near the band have one primate group to find.

### Boesch 1991, leopard predation on Taï chimpanzees (Behaviour 117:220-242; read 28 Dec 2026, pp. 229-231)

A community of 51-68 chimpanzees in Taï forest, followed 5 years. Boesch corrects his encounter and death counts for time not watched
(they saw the chimpanzees 36% of daylight) and for parties his team's presence protected. His estimates: a chimpanzee is attacked by a
leopard 0.30-0.60 times a year (once every 1.7-3.3 years) and killed by one at 0.055 a year, so 9-18% of attacks kill. Leopards were the
first cause of death there: about 16-17 of 43 deaths in 5 years (39%). Taï is among the heaviest leopard pressures known on an ape, so
these are a high target, not a typical one. Attacks happened by day while the team watched; nights were not observed.

### Isbell et al. 2018, leopards and primates at Mpala, section 3.7 (J Hum Evol 118, about p. 8; read 29 Dec 2026)

GPS collars on leopards, vervets and baboons together. Yearly leopard predation: vervets 0.02-0.05 a head, baboons 0.02-0.03 a head (as low
as 0.02 over the whole baboon population). Measured only over the times a collared leopard was close: for vervets, at least a 1 in 20
chance of a death on a day a leopard was near; for baboons, at least 1 in 6 on a night one was near. All baboon kills happened at their
sleeping refuges, one of them by day. So a savanna primate loses 2-5% a year to leopards; Taï chimpanzees (Boesch 1991) lose about 5.5%.

### Van Cleave et al. 2018, leopard movement at Mpala (Biol Conserv 226:224-237; read 29 Dec 2026, Table 3)

Seven female leopards with GPS collars fixing every 15 minutes. Distance moved, summed fix to fix, per 12 hours: by day means 1.9-4.2 km,
by night 1.4-8.9 km (one female much more at night). Per 24 hours that is about 3.4-11.7 km, median about 5.6. Much of the spread is within
each animal from day to day, not between animals.

### Balme, Miller, Pitman & Hunter 2017, leopards caching kills (J Anim Ecol 86:634-644; abstract read 29 Dec 2026)

Sabi Sand, South Africa: 2,032 prey items killed by 104 leopards, 2013-2015. Leopards hoisted 51% of kills into trees. At least 21% of
kills were stolen, mostly by spotted hyenas. Theft was more likely for bigger prey, kills left on the ground, cooler weather, and where
hyenas were most likely to be met. Hoisted kills were fed on longer. Females who lost more kills raised fewer young each year. Full text
paywalled: what a leopard does when a hyena arrives is not in the abstract.

### Lions and leopards: avoidance is weak and inconsistent (search summaries, 29 Dec 2026; not read in full)

Ruaha (Searle et al. 2021, PLoS ONE): minor temporal avoidance of lions, absent where people disturb most. Hwange camera survey: same
places, different times. A 3-year, 10-site study (USGS-listed, "lions and leopards coexist without spatial, temporal or demographic
effects"): lions kill leopards but leave no trace on where or when leopards move. Madikwe: no lion-leopard partitioning. So "a leopard
keeps away from bigger hunters" is contested: small at most. Lions at 2.5 Ma in East Africa: the record is a few late Pliocene finds, and
the oldest Panthera (P. principialis, Laetoli, 3.7 Ma) was once called lion; nothing found for Hadar.

### Wound healing and care: what is measured (search summaries, 29 Dec 2026; not read in full)

Wild male anubis baboons in Kenya: median healing 13 days over 16 measured wounds; larger wounds took longer, a knocked-off scab set it
back; wounds under 800 mm2 had little effect on survival (PLoS ONE 2018, PMC6177146). Across vervets, Sykes' monkeys, baboons and
chimpanzees healing rates did not differ, about 0.6 mm a day, wild baboons the same as captive ones; humans about 0.25 mm a day (an
inter-species comparison, Montpellier). Bite wounds in people: 15-20% of dog bites become infected (AAFP review 2001), cleaning is
recommended but no measured reduction was found. Saliva closes scratch wounds in cell culture through histatins (Oudhoff et al. 2008,
FASEB J), and helps in rodent models; no clinical evidence that licking speeds healing. Boesch 1991 saw chimpanzees clean and lick wounds
and wrote that this healed head and back wounds fast, an observation without a comparison.

### Goerlitz, Greif & Siemers 2008, J Exp Biol 211: 2799-2806 (read through a fetch, 29 Dec 2026; figures 2 and 5 not readable)

Beetles and cockroaches walking on natural ground, recorded and converted to 10 cm. Rustling is a train of clicks from foot on ground,
body on ground and pieces of the ground moving against each other. Dry ground was 6-8 dB louder than the same ground wetted. On dry ground,
leaf litter beat cut meadow by 12-15 dB and bare soil by about 18 dB; leaves beat bark by 4-6; meadow beat soil by 3-4; sand was quietest
(its grains barely move against each other). Walking twice as fast added 3-8 dB; heavier animals were louder, most of all on leaves.
Detection distance by spherical spreading plus air absorption (about 0.1-0.25 dB a metre at 12 kHz) down to a threshold 10 dB under the
background: a 60 dB source at 10 cm carries about 8 m in a quiet night (30 dB background) and under 1 m in noisy tropical forest (50 dB).
6 dB less halves the distance. Not found anywhere yet: the level of a mammal's footstep on these grounds, and of wading.
