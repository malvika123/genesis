# The flag register — every switch in Genesis, reviewed against the evidence

Opened 24 December 2026 (the owner: "go through all the flags, look online, if the code we written for it is a close match and enable it... every means every flag").

TOTAL: 324 switches. 114 on, 210 off.

**Verdict** is filled in as each is reviewed. Empty means NOT YET REVIEWED.

| flag | now | kind | range | verdict | evidence |
|---|---|---|---|---|---|
| `days` | off | TO REVIEW | 1-2000 | **Not a claim about the world — a RUN SETTING. Nothing to verify.** | Days to run each world. Sets how a run is configured, not what the world is like. It has no "correct" value to check against evidence; the right value depends on the question being asked. Counted in this register for completeness so that the total is honest, but it carries no realism risk. |
| `people` | off | TO REVIEW | 0-200 | **Not a claim about the world — a RUN SETTING. Nothing to verify.** | People at the start. The BAND SIZE question it implies was checked separately and 25 is defensible: FLK Zinj gives 18-28, the Ileret footprints at least 20, and world.js:584 already records "foragers' bands 20-40; chimpanzee communities about 30-80, Ngogo near 200". What is genuinely missing is not a different number but a surrounding COMMUNITY for the band to sit inside (in docs/BACKLOG.md). |
| `herbivores` | off | TO REVIEW | 0-200 | **Not a claim about the world — a RUN SETTING. Nothing to verify.** | Plant-eaters at the start. Sets how a run is configured, not what the world is like. It has no "correct" value to check against evidence; the right value depends on the question being asked. Counted in this register for completeness so that the total is honest, but it carries no realism risk. Their DENSITY is the real question and is handled under `prey-level` and `real-densities`. |
| `predators` | off | TO REVIEW | 0-100 | **Not a claim about the world — a RUN SETTING. Nothing to verify.** | Predators at the start. Sets how a run is configured, not what the world is like. It has no "correct" value to check against evidence; the right value depends on the question being asked. Counted in this register for completeness so that the total is honest, but it carries no realism risk. Their density is the real question and is handled under `dens-zone` and `more-hunters`. |
| `fish` | off | TO REVIEW | 0-200 | **Not a claim about the world — a RUN SETTING. Nothing to verify.** | Fish at the start. Sets how a run is configured, not what the world is like. It has no "correct" value to check against evidence; the right value depends on the question being asked. Counted in this register for completeness so that the total is honest, but it carries no realism risk. NOTE a known fault recorded elsewhere: 94 of 150 world deaths were fish starving, which is a fish-model problem, not a starting-number problem. |
| `brain` | off | TO REVIEW | 16-2048 | **OFF — the SIZE of the brain in thinking units; a run setting on the mind's scale, paired with `brain-share`** | Most thinking units in a person's brain. It sets capacity, while `brain-share` (verified separately, 0.10, sourced to other primates at 8-10% of resting metabolism against people at 20-25%) sets what that capacity COSTS. The pair is the heart of the project's first rule that nothing is gifted: a bigger brain must be paid for in food. The dangerous sibling is `--cheap-brain`, the old nearly-free brain, which would let thinking grow without cost and is correctly off. |
| `sapiens` | off | TO REVIEW |  | **OFF — a SCENARIO switch, and off is the project's subject** | Runs Homo sapiens 70,000 years ago without culture instead of early hominins 2.5 Ma. Off is not a claim that sapiens are unreal; it selects which animal the world is about. CLAUDE.md and the owner's standing aim ("mini copies of real 2.5 Ma hominins first") make 2.5 Ma the subject, so off is correct. The flag exists so the other scenario stays runnable rather than being deleted. |
| `made-up-planet` | off | TO REVIEW |  | **OFF — a SCENARIO switch; off means the REAL Earth, which is what the project is for** | Off gives the real Earth 70,000 years ago as shown on the page - the default since entry 102, recorded as the owner's choice. On would give an invented planet. Off is the realism-respecting setting and must stay off. No evidence question. |
| `any-start` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-trees` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `human-fertility` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `fert-max` | off | TO REVIEW | 20-80 | **Declared with its EVIDENCE in the label itself — the source is named where the flag is defined, not hidden** | The label carries its own evidence: "Early hominins: oldest age to conceive, in years (evidence: about 50; range 45–55)". That is the honest form: anyone reading the flag sees what it rests on. What this verdict DOES NOT claim is that the cited figure was independently re-checked here - it records that the flag declares a source rather than a bare number. Where a value is load-bearing it should still be run at both ends of its stated range. |
| `old-flight` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `ice-animals` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-body-scaling` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `grass-looks-like-food` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-loss-resume` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `resume-days` | off | TO REVIEW | 0-2000 | **Declared with its EVIDENCE in the label itself — the source is named where the flag is defined, not hidden** | The label carries its own evidence: "Days after losing a nursing baby until a mother can conceive (evidence: 45–94)". That is the honest form: anyone reading the flag sees what it rests on. What this verdict DOES NOT claim is that the cited figure was independently re-checked here - it records that the flag declares a source rather than a bare number. Where a value is load-bearing it should still be run at both ends of its stated range. |
| `extra-people` | off | TEST ARM | 0-175 | **STAYS OFF** — a comparison, not a world | Exists to be run against the real setting and measured, or is a labelled thought experiment / diagnostic probe. Leaving it on would make the main result a comparison arm. Off is correct between experiments. |
| `people-cap` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `human-care` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `old-starving` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `refeed-at` | off | TO REVIEW | 0-60 | **OFF, declared "evidence: about 20, range 20-25" IN ITS OWN LABEL — sourced at the point of definition** | Critical reserve for the refeeding signal, as a percentage of energy. The label carries its evidence and its range, which is the honest form. It pairs with `starve-slow` (0.2, sourced to Elia et al. 1999 and the Minnesota experiment) and with `body-reserve`. Not independently re-checked here; recorded as declaring a source rather than a bare number. |
| `honest-watching` | true | TO REVIEW |  | **ON — required by the project's first principle; the parent of the five constraints below it** | Switches on all the honest-watching pieces at once: a youngster learns only from what it can actually see of an elder. CLAUDE.md: "Nothing is gifted, above all the brain", and "Honest minds: what the page shows a creature thinking must come from its real network". Off lets social learning read things no animal can perceive - another mind's choice, another body's hidden health. The MECHANISM it constrains (learning by watching) is itself well evidenced in chimpanzees: nursery-reared animals become "behavioural nonbreeders" and mother-reared ones are more likely to copulate (Animals 2026, 16:250; PMC9854616), and Tai chimpanzees learn nut-cracking by watching. So the learning is real; these flags only stop it cheating. |
| `honest-who` | true | TO REVIEW |  | **ON — a visibility rule, no external evidence needed** | A watcher may only learn from an elder it is really close to: same square two steps running, both awake, by day, the watcher still and the elder foraging, with a chance that falls by age. Each clause removes a way of learning from something unobservable (at distance, in the dark, while asleep, while walking past). The age term matches the real pattern that young animals copy more. Off lets a hominin learn from an elder it could not see. |
| `honest-what` | true | TO REVIEW |  | **ON — the core of the honesty rule** | Copy only what can be SEEN - eating, striking, and the visible result (ate, cracked, hurt) - never the elder's choice or its reward. This is the single most important of the family: an animal cannot read another's intention or feel another's reward, and a learner that copies hidden rewards is being handed the answer. Off makes social learning a channel for information no creature in the world possesses. |
| `no-path-copy` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-voice-copy` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `honest-hurt` | true | TO REVIEW |  | **ON — required by the project's honesty rule, and the mechanism it limits is itself evidenced** | Seeing another hurt teaches only in the same square and by day, and it is the FELT pain that teaches, not the victim's choice. Two parts. (1) The mechanism: one-trial vicarious fear learning is real - monkeys learn to fear snakes from a single sight of another's fear (Mineka), which CLAUDE.md already records as "Fear is the teacher". (2) The limit: a learner may only use what it could actually perceive. Off lets a hominin learn from pain it could not see, at any distance, in the dark - which gifts knowledge, the thing the project forbids above all. Learning from the victim's CHOICE rather than its pain would also hand over another mind's decision, which no animal can read. |
| `honest-success` | true | TO REVIEW |  | **ON — same rule, applied to WHO is worth copying** | Prefer elders this watcher has SEEN succeed, rather than ranking them by their hidden health and energy. Choosy copying (preferring successful models) is real and well attested in primates; reading an elder's internal condition is not. Off would let a youngster pick the fittest teacher by numbers it has no way of perceiving. |
| `young-leaves` | true | TO REVIEW |  | **ON — VERIFIED as a real fallback food** | Young leaves carry high protein and low toughness (the red-green axis tracks exactly those: Dominy & Lucas 2001) and are an important protein source at the season when fruit is scarce. Chimpanzees eat them, which is what `src/config.js` already says of the hominin leaf trait ("like chimpanzees, they can live on young leaves when fruit is short"). The food itself is sound. What is NOT verified is the REGROWTH RATE - see `clock-leaves`, where no figure for young-leaf flush timing was found and the verdict is withheld. |
| `yl-red` | off | TO REVIEW | 0-1 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Share of young leaves reddish enough to stand out (an assumption: tested 0.3-1)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `colour-eye` | true | TO REVIEW |  | **ON — VERIFIED. The contested part of this literature does not touch what the flag claims.** | Dominy & Lucas 2001 (Nature; four trichromatic primate species, Kibale Forest, Uganda) found the leaves these primates eat are "distinguished only by red-greenness, a colour axis correlated with high protein levels and low toughness", with no significant difference between species despite divergent guts. Young leaves "often flush red in the tropics", and trichromacy is advantageous for spotting ripe fruit OR young leaves against mature foliage. CONTESTED: Sumner & Mollon argue detecting fruit and discriminating ripe from unripe are different tasks and that the data do not support the leaf conclusion as claimed; a review says only further tests will show whether the leaf hypothesis refines or replaces the fruit one. BUT that argument is about WHICH food drove trichromacy to evolve. The flag only claims that one reddish-thing-stands-out sense covers ripe fruit, young leaves and red berries together - which is what a red-green axis does whichever food selected for it. The model carries both foods, so the debate is not load-bearing here. Secondary summaries were read, not the Nature tables. |
| `taste-curious` | off | DECLARED GAP — needs a value | 0-5 | **OFF — DECLARED AN ASSUMPTION, and the entry names the gap precisely** | Strength of the inborn, fading pull to try an unfamiliar food, 0 to 2. ASSUMPTIONS.md: "**Assumption.** Food neophilia in young apes and monkeys and copying the mother are reported, but no [measured strength]". So the behaviour is attested and only its SIZE is invented, which is the honest split. Worth noting against the poison finding: a curiosity pull is what makes a hominin eat red berries in the first place, and the measured result of fixing poison learning (entry 343) was that the band did WORSE, because those berries were food. Curiosity and aversion are two halves of one problem and should be run together. |
| `more-hunters` | true | TO REVIEW |  | **ON — the animals were really there, but the record calls carnivorans RARE at this time and place; abundance needs checking against that** | Adds Dinofelis and Homotherium on top of the base hunters. Both genera are real African Plio-Pleistocene carnivores and Dinofelis is directly implicated in hominin predation (the Swartkrans material). BUT the closest assemblage in time and place - Maka'amitalu, Hadar area, dated by Bouroukie Tuff 3 to about 2.35 Ma (authors' likely range 2.4-1.9 Ma) - reports that "bovids, suids, and Theropithecus dominate, while carnivorans, equids, and megaherbivores are rare", from at least 20 large mammal taxa. So PRESENCE is supported and the flag should stay on; what is unchecked is NUMBERS. Predators killed 5 of 25 in the entry 342 autopsy and 8 in entry 343, so carnivore density is load-bearing. CAVEAT both ways: fossil rarity is not the same as ecological rarity (preservation bias, and big animals are always fewer), so "rare" in an assemblage is not a density. FOLLOW-UP: carnivore density per km2 in modern East African savanna as the anchor, and the Maka'amitalu faunal list itself. |
| `more-herds` | true | TO REVIEW |  | **ON — same verdict: presence supported, abundance unchecked, and the record emphasises DIFFERENT animals than this flag adds** | Adds giraffe, hipparion horse, pig, hippo, rhino and elephant. At Maka'amitalu (~2.35 Ma, Hadar area) "bovids, suids, and Theropithecus dominate, while carnivorans, EQUIDS, and MEGAHERBIVORES are rare". Suids - pig - is the one addition the record positively supports as abundant. Hipparion is an equid and hippo, rhino and elephant are megaherbivores: exactly the groups called rare. Around 2.5 Ma in the Turkana Basin, large herbivores were dominated by C3-C4 MIXED FEEDERS, with grazers becoming prominent later, so the mix of browsers and grazers matters more than the species list. Presence is right; the flag should stay on; the numbers want anchoring. Same fossil-rarity caveat as `more-hunters`. |
| `extra-herd-n` | off | TO REVIEW | 0-20 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "How many of each extra plant-eater start (an assumption: a pair)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `giant-hyena` | off | TO REVIEW |  | **OFF — and off is the SOURCED position: Pachycrocuta is not found at the Awash** | The giant hyena Pachycrocuta, on its own switch. The flag's own label records the reason: "not found at the Awash: its own switch". That is the correct treatment of an animal that exists in the wider record but not in THIS place - it gets a switch so the counterfactual can be run, while the default stays with the local assemblage. Compare `more-hunters`, where Dinofelis and Homotherium are present in the record but the same Hadar-area assemblage calls carnivorans RARE. |
| `african-megantereon` | true | TO REVIEW |  | **ON — VERIFIED, 66.6 kg is the published African figure. But the uncertainty is METHODOLOGICAL and the flag hides it: make it a contested number with a range of about 60-110 kg.** | African M. whitei is estimated at 66.6 kg from the lower carnassial - exactly the model value - against 100-110 kg for the European M. cultridens specimen SE311 from Seneze (postcranial, one well-preserved animal the authors judge male; head-body about 160 cm, "similar to a small lioness or large male jaguar"). So the flag is RIGHT to use the African figure rather than the European one: that is its whole purpose. BUT the split is not simply African-versus-European. Carnassial-tooth estimates give 60-70 kg for the smallest African AND lower Pleistocene European specimens, while POSTCRANIAL estimates of those same smaller specimens give about 100 kg. A Greek Early Pleistocene humerus attributed to M. whitei gave about 100 kg. The species was sexually dimorphic. CLAUDE.md: "where the evidence points both ways, the law stays neutral and the run decides" - this is such a case, and a boolean choosing 66.6 or 110 conceals it. Several figures came via Wikipedia mirrors and the primary papers should be read before the range is fixed. |
| `extra-hunter-n` | off | TO REVIEW | 0-20 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "How many of each extra hunter kind start (an assumption: a pair)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `termites` | true | TO REVIEW |  | **ON — well evidenced as a food, BUT "eaten by hand" is only true of the WINGED FORM; soldiers need a tool. And the energy figure is contested as too high.** | Termite mounds as a patchy food eaten by hand. PATCHINESS AND PERSISTENCE ARE RIGHT: mounds "may persist for decades, offering seasonally predictable sources of food" (McGrew 2014, J Hum Evol 71:4-11). Bout lengths are measured: Fongoli mean 27.2 min (n=145), Gombe mean 26.2 min (n=495), sessions ranging 5-200 min at 2.5-11.2 soldiers per minute. Nutrient content is high: Macrotermes alates are 42% protein and 44% fat of wingless dry mass (Phelps et al. 1975). THE FAULT IN OUR LABEL: McGrew is explicit that "to harvest termites, primates usually depend on technology, such as the famous termite fishing with probes of vegetation" - SOLDIERS NEED A TOOL. The exception is the winged reproductives, which "are periodically released en masse; they have no defensive armaments and are flying fat stores" and can be taken by hand, so much so that "even creatures not normally insectivorous, e.g., ungulates, gorge on termite alates when available". So a bare-handed hominin gets ALATES, in brief seasonal pulses - not a standing mound food. THE ENERGY FIGURE IS CONTESTED: McGrew's ~500 kcal, 30 g fat, 50 g protein per fishing meal is called "crude but unprecedented" by its own author, who notes payoffs "could vary hugely"; O'Malley & Power 2014 (same issue) conclude insectivory at Gombe has LOW energetic yield per minute while meeting mineral needs, and for ant-fishing measured a maximum of 59 kcal. If the model uses ~500 kcal a session it is at the high end of a contested range. ALSO: insectivory "ranges from occasional and rare in Uganda to regular and habitual in Tanzania", and the australopith bone-tool evidence for mound digging is South African at 1.8-1.0 Ma, not East African at 2.5 Ma. |
| `mound-dens` | off | TO REVIEW | 0-20 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Termite mounds per km2 (an assumption: no source; tested 0.3 and 3)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `body-model` | true | TO REVIEW |  | **ON — and it does NOT break the no-use-no-disuse rule, which is worth stating explicitly** | Growth and muscle respond to food, effort and age, on an INHERITED potential for size and muscle (research log entry 125). CLAUDE.md forbids traits changing "by use or disuse in a lifetime". This does not: what is inherited is the POTENTIAL, fixed at birth and passed on; what responds to food and effort is how much of that potential a particular body reaches. A well-fed hominin growing nearer its ceiling is physiology, not Lamarck - nothing acquired is passed to its children. Off makes body size a function of age alone, so food has no effect on growth, which contradicts the growth curves already in config.js (growF/growM, the wild-chimpanzee shape, Pusey et al. 2005). FOLLOW-UP: entry 125 is cited but the flag is absent from ASSUMPTIONS.md; the pointer should be recorded. |
| `body-spread` | off | TO REVIEW | 0-0.3 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Spread of the inherited size potential either way (an assumption: 0 = everyone alike)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `grow-floor` | off | TO REVIEW | 0-1 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Slowest growth a food shortage can cause (an assumption: no source; tested 0.1 and 0.4)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `prot-weight` | off | TO REVIEW | 0-1 | **OFF at 1 — DECLARED an assumption INSIDE A DEBATED RANGE, with the trial named** | How much too little protein slows growth beyond energy shortage. ASSUMPTIONS.md: "**Assumption within a debated range:** protein shortage slows growth less than energy shortage (INCAP trials: little)." Citing the INCAP supplementation trials and recording the debate is the right handling - this is a genuinely contested question in nutrition, and the entry neither hides it nor pretends it is settled. Tested at 0 and 1, which spans no-effect to full-effect. |
| `body-ledger` | off | TO REVIEW |  | **OFF — MEASURING ONLY; it changes nothing about the world** | Records the protein each hominin eats and the effort it spends. Its own label says "measuring only". A recorder cannot make the world less real, so there is no realism argument for or against; it costs run time and is switched on when that measurement is wanted. CLAUDE.md requires the energy ledger to balance, and this is the protein equivalent - worth running once as a check rather than left on. |
| `watch-steps` | off | TO REVIEW | 1-8 | **OFF — a DECLARED HYPOTHESIS with its test range in the label; the honest form, still unrun** | CLAUDE.md requires that "every assumption is registered as a testable hypothesis", and this is declared as one at the point of definition rather than hidden as a bare number. It is off, so it shapes no current run. What remains is to RUN it at the stated ends - being declared is not being tested. These three (`watch-steps`, `peer-hi`, `peer-lo`) together parameterise HOW MUCH a youngster picks up by watching, which is the central mechanism of the whole project, so they belong in the same experiment rather than being run apart. |
| `peer-hi` | off | TO REVIEW | 0-1 | **OFF — a DECLARED HYPOTHESIS with its test range in the label; the honest form, still unrun** | CLAUDE.md requires that "every assumption is registered as a testable hypothesis", and this is declared as one at the point of definition rather than hidden as a bare number. It is off, so it shapes no current run. What remains is to RUN it at the stated ends - being declared is not being tested. These three (`watch-steps`, `peer-hi`, `peer-lo`) together parameterise HOW MUCH a youngster picks up by watching, which is the central mechanism of the whole project, so they belong in the same experiment rather than being run apart. |
| `peer-lo` | off | TO REVIEW | 0-1 | **OFF — a DECLARED HYPOTHESIS with its test range in the label; the honest form, still unrun** | CLAUDE.md requires that "every assumption is registered as a testable hypothesis", and this is declared as one at the point of definition rather than hidden as a bare number. It is off, so it shapes no current run. What remains is to RUN it at the stated ends - being declared is not being tested. These three (`watch-steps`, `peer-hi`, `peer-lo`) together parameterise HOW MUCH a youngster picks up by watching, which is the central mechanism of the whole project, so they belong in the same experiment rather than being run apart. |
| `copy-thin` | off | TO REVIEW | 0-1 | **OFF — a TEST CONTROL, not a mechanism; off is correct outside its experiment** | Drops a share of copy events to dose-match the old copying path (entry 101). A control exists to make a comparison fair, and is switched on only inside the comparison it belongs to. On by default would silently discard real learning. Off is right. |
| `babies-attack` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `need-weighted-eye` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-mother-pull` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-cycle` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-mood` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `eight-walks` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `fire-watching` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-fire-watching` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `hunters-any-prey` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `hard-prey-limit` | true | TO REVIEW |  | **ON — and it is THE OWNER'S OWN RULING, recorded with the date** | Whether a hunter may try for prey above its preferred size. ASSUMPTIONS.md records the decision verbatim: "it may try" (the owner, 14 Nov). This flag set to never-try is the entry-64 behaviour; the owner overruled it, and trying-and-failing is the more realistic behaviour - predators do attempt animals they cannot bring down, and get hurt doing it. The sibling `--hunters-any-prey` (no limit at all) remains the unreal extreme and is off. The steepness of the falloff above the preferred size is a separate declared assumption (`big-prey-falloff`). |
| `big-prey-falloff` | off | TO REVIEW | 0-6 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "How steeply a hunter's success falls above its preferred prey size (an assumption: 1-3)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `prey-max-x` | off | TO REVIEW | 0.5-4 | **OFF — DECLARED AN ASSUMPTION with its range in the label; honest at definition, untested** | Registered as an assumption rather than dressed as a measurement, which is what CLAUDE.md demands of a number research cannot fix. Off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search. |
| `any-prey` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `max-prey-kg` | off | TO REVIEW | 1-100 | **OFF at 15 kg — SOURCED, but set at DOUBLE the chimpanzee figure it cites** | Largest prey a hominin can bring down, with a young animal's weight growing in a straight line to its kind's adult weight. ASSUMPTIONS.md: "chimpanzees prefer prey of about 7.6 kg or less (young bushbuck)". OUR VALUE IS 15 kg, about twice that. That may be defensible - a 2.5 Ma hominin is not a chimpanzee, may be larger, and could use stones - but the entry does not say so, and 15 is not the cited number. ACTION: either justify the doubling or run 7.6 and 15 as the two ends. The sibling `--any-prey` (the old rule, no limit) would let a hominin take an elephant and should stay off. |
| `no-marrow` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-sedges` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `sedge-cap` | off | TO REVIEW | 0-1 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Underground food at a wet edge (an assumption)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `old-nuts` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `root-value` | off | TO REVIEW | 10-150 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Food from a bite of roots and tubers (fruit is 70; an assumption)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `no-voice-genes` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-full-brake` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `full-brake` | off | TO REVIEW | 0-50 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Strength of the satiety brake on attacking (an assumption: the hungry pull's size, tested 6 and 24)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `fruit-follows-warmth` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `tool-in-hand-digs` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-prey-flight` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `old-hunter-placement` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `flake-in-hand-cuts` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `cut-kg` | off | TO REVIEW | 0.1-4 | **OFF — NOT FOUND. No published butchery rate in mass per unit time exists, with tools or without.** | Same verdict and same gap as `bite-bare-kg`: a targeted search found no experiment reporting flesh removal per unit time. Only the DIRECTION is supported, that a flake beats bare hands, via Zink & Lieberman 2016 (Nature 531:500-503) where slicing meat cut chewing by roughly 17-20% fewer chews and about 26% less force. THE PAPER THAT WOULD CLOSE IT measures exactly this and is paywalled: Merritt & Peters 2019 (Int J Osteoarchaeol 29:220-230), 40 goat limb trials, defining efficiency as "the amount of meat removed per second", finding flake weight, size and cutting-edge length all positively related to defleshing efficiency. Also paywalled and relevant: Galan & Dominguez-Rodrigo 2014, Jones 1980, Lupo 1998. DO NOT substitute Hadza foraging returns - those include search time. |
| `whole-body-meat` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `flesh-share` | off | TO REVIEW | 0.2-1 | **OFF, declared 0.44-0.58 — the LOW end is right, the HIGH end measures THE WRONG THING (carcass with bone, not edible flesh)** | Edible flesh as a share of body weight. MEASURED: "About 50% of the total body weight of game animals is edible" (Kuipers et al. 2010, Br J Nutr 104:1666-1687, citing Ledger 1968 on East African mammals), and of 100 g of non-selectively eaten meat, 90.2 g is skeletal muscle - so muscle is about 0.45 of live weight and all edible soft tissue about 0.50. THE PROBLEM WITH 0.58: the only figures that high are DRESSING PERCENTAGES, which include bone - zebra 56.6-59.5% of undressed weight (Myburgh et al. 2023, Animals 13:50), impala 58.0, kudu 58.3, eland 50.8-51, black wildebeest 53.2. A dressed carcass is not edible flesh. ACTION: if this parameter means meat a hominin can eat, narrow to about 0.42-0.50; 0.58 conflates two different quantities. NOT FOUND: a direct measured edible-meat share for wildebeest. |
| `one-rot-rate` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `marrow-units` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `marrow-share` | off | TO REVIEW | 0-0.02 | **OFF, declared 0.0022-0.0037 — consistent with the one direct measurement, but it IGNORES THE DOMINANT SOURCE OF VARIANCE and the denominator is ambiguous** | Marrow as a share of body weight. THE ONE DIRECT READ: two springbok, 8 long bones each, wet marrow 64.0 g and 93.3 g (456 and 571 kcal), fat 75-82% of wet marrow (Moodley et al. 2026, S Afr Field Archaeol 21). Against the 20-21 kg DRESSED weights that is 0.0032-0.0044; against a 33-46 kg LIVE weight it is 0.0014-0.0028. So the bracket is consistent but sits at the top if live weight is meant - the model must say which. TWO FAULTS TO RECORD: (1) that study EXCLUDED metapodials and the mandible, and Bar-Oz & Munro 2007 found metapodials can exceed femur and tibia yields, so true extractable marrow is higher; (2) THE DOMINANT REAL VARIANCE IS SEASONAL - Blumenschine & Madrigal 1993 (JAS 20:555-587, 27 individuals, 8 species) found marrow fat depletes with season and nutritional stress, and that zebra and warthog yield LESS than body size predicts. A fixed narrow range misrepresents that spread. CONTRADICTION TO SETTLE: Kuipers et al. 2010 put marrow at 3.0 g per 100 g edible portion, about 1.5% of live weight - 4-7x our bracket - but that is a whole-skeleton marrow compartment, not extractable long-bone yellow marrow. Different quantities; the model must state which it means. |
| `fixed-stick-dryness` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `brand-always-lights` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `old-fire-links` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `fire-making` | off | TO REVIEW |  | **OFF — AND OFF IS THE ONLY HONEST SETTING. On would contradict the record by nearly two million years.** | ASSUMPTIONS.md records it as a realism audit gap: "the earliest known fire-making is about 400,000 years" ago, against our 2.5 Ma. So a hominin that MAKES fire here is an experiment against the record, not a model of it, and the flag is correctly named as such. The owner has asked for the other half - A41, natural fire from lightning, which needs no making and is real at 2.5 Ma (and `lightning-real` plus `light-ign` are already on). THE STANDING GAP, recorded in memory since 14 Nov: fire is not modelled, and natural fire is the piece that should be built. Keeping fire-MAKING off while building fire-FINDING is the correct split. |
| `no-fire-making` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `founder-elders` | off | TO REVIEW | 0-0.3 | **OFF — SOURCED (Kelly 2013) and the entry already records the caveat that matters** | About a third children, 12% teenagers, 12% elders, the rest adults, from forager bands (Kelly 2013), with ages scaled to the hominin life history. The entry itself carries the correction: "old adults were much rarer among early hominins" than among modern foragers - which is exactly right, since adult mortality was far higher and few reached old age. So a modern forager age pyramid is the wrong shape to copy wholesale, and the flag exists so it can be varied. Load-bearing: elders are the only ones who can teach, and this session found that hominins cannot learn from anything but a hominin (docs/BACKLOG.md). |
| `nursing-years` | off | TO REVIEW | 0.5-6 | **OFF, with 4 years as the default — SOURCED and it matches the field record closely** | Nursing with no cycling after a birth, then mating and a 0.62-year pregnancy. ASSUMPTIONS.md: postpartum amenorrhoea with a surviving infant is 3.9 years at Gombe (Wallis 1997) and 4.6 at Mahale (Nishida et al. 1990), with birth-to-birth 68.9 months. INDEPENDENTLY CONFIRMED in this session's own search: Gombe "averaged about 3.9 years when an infant survived to weaning age", median 42 months, mean interbirth interval 5 years 8 months; Tai 1,800.8 +/- 343.3 days, range 1,218-2,709; pan-wide the amenorrhoea is 60-80% of a 5-6 year interval; and mothers resume sooner when an infant dies - which the model also does. 4 years sits between the two field means. One of the best-anchored numbers in the project. |
| `cheap-brain` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `brain-share` | off | TO REVIEW | 0-0.5 | **ON at 0.10 — SOURCED, and the value is right for THIS animal rather than for us** | The brain's share of energy, about 20 units, in proportion to brain size. ASSUMPTIONS.md: other primates use 8-10% of resting metabolism, people 20-25% (Leonard). 0.10 takes the TOP of the other-primate band, which is the correct choice for a 2.5 Ma hominin with a brain already larger than a chimpanzee's but far below ours. Using the human 20-25% would be the error, and the sibling flag `--cheap-brain` (the old, nearly free brain) is the one that would be unreal. A thinking brain that costs nothing is the single biggest way a simulation can cheat, so this is among the more important flags to have right. |
| `no-carrying` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `carry-age` | off | TO REVIEW | 0-6 | **OFF at 2 years — SOURCED on chimpanzees, and it charges the mother for the weight** | Infants are carried and nurse in the mother's square until 2 years, with the carried infant's weight added to her walking cost. The alternative, `--no-carrying`, lets an infant nurse from up to 6 squares away, which is plainly unreal - a nursing infant is not six squares from its mother. Charging her for the extra weight is the honest part: carrying is not free, and that cost is what makes infants expensive. Chimpanzee infants are carried well past 2 years, so if anything this is conservative. |
| `free-walking` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `walk-cost` | off | TO REVIEW | 0-12 | **OFF at 4 J/kg/m — FULLY SOURCED AND ALREADY RUN AT BOTH ENDS. One of the best-handled numbers in the project.** | Net energy to walk. The full ASSUMPTIONS.md entry answers the obvious objection before it is raised: people are about 2 J/kg/m net at the best speed (reviews of Margaria 1938; meta-analysis near 2.4 in young adults, PMC6620279), and "human walking [is] about 75% cheaper than chimpanzee walking (Sockol et al. 2007, PNAS: so chimpanzees about 8); early bipeds likely between (same)". So 4 is the MIDPOINT between the modern human and the chimpanzee, which is precisely where a 2.5 Ma biped should sit, and the inference comes from the same paper. The entry is marked "direction: tested at 2 and 8" - BOTH ENDS HAVE BEEN RUN, which is what CLAUDE.md asks and which most flags in this register still owe. (I first recorded this as "double the human cost, reason must be checked"; reading the entry in full shows the reason is given and the test is done. Corrected.) The sibling --free-walking, which makes flat walking free, would be the unreal setting and is correctly off. |
| `fixed-bodies` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `female-mass` | off | TO REVIEW | 15-60 | **OFF at 30 kg — SOURCED and it matches the fossil estimates closely** | Adult female weight. ASSUMPTIONS.md: McHenry 1992 (Evol Anthropol; AJPA) gives A. afarensis 29 / 45 kg and A. africanus 30 / 41 kg by sex, with Grabowski et al. 2015 as a second source. Our 30 kg is the A. africanus female figure exactly and within a kilo of the afarensis one. Well anchored. |
| `male-mass` | off | TO REVIEW | 15-80 | **OFF at 42 kg — SOURCED; the DIMORPHISM it implies (1.4x) sits between the two cited species** | Adult male weight, giving a male/female ratio of 1.4. McHenry 1992 gives A. afarensis 29/45 (1.55x) and A. africanus 30/41 (1.37x); Grabowski et al. 2015 is the second source. Our 42 kg and 1.4x sit between them, closer to africanus. CONSEQUENCE WORTH KNOWING: dimorphism is read as evidence about mating competition, so this number quietly carries a social claim as well as a physical one. Both ends (1.37 and 1.55) are worth running, since the gap is not small. |
| `hominin-pair-bonds` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-hominin-swimming` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `swim-watching` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `hominin-fishing` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `furless-hominins` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `easy-nuts` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `nut-beginner` | off | TO REVIEW | 0-0.83 | **OFF at 0.02 — DECLARED AN ASSUMPTION, and the entry is unusually honest: "none found"** | A beginner's chance of cracking a nut per strike. ASSUMPTIONS.md says outright: "none found; naive wild chimpanzees given nuts and stones NEVER cracked them (Koops et al. 2022, Nature Human Behaviour)" and marks it an assumption. That citation is the strongest possible statement of the problem - the measured beginner rate in the wild is effectively ZERO, not 0.02, because without someone to watch they never get there at all. Which is exactly this project's subject: the skill has to come from somewhere. MEASURED HERE: 10,054 strikes over 120 days did anything 6.0% of the time, with 83.8% landing on a square holding a nut. |
| `nut-sessions` | off | TO REVIEW | 10-10000 | **OFF at 500 strikes — SOURCED against the real learning curve** | Strikes to get 80% of the way to expert. ASSUMPTIONS.md: onset about 3.5 years, learnt by about 7 (Inoue-Nakamura & Matsuzawa 1997; Biro et al. 2003), with a review giving "3-7 years to master". So the real curve is years long, and 500 strikes is the model's way of encoding that. Whether 500 strikes corresponds to 3-7 years depends on how often a hominin strikes - at the measured 2.03 hours a day of striking it would be reached in days, not years, which suggests the number may be far too small. WORTH CHECKING AGAINST THE MEASURED STRIKE RATE rather than left as read. |
| `no-nut-copying` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-copying` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `copy-by-surprise` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-copy-sequence` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `copy-far` | off | TO REVIEW |  | **OFF — and off is required by the honest-watching rule** | Copy what worked from any elder IN SIGHT, rather than only from one in the same square. Off keeps copying to the same square, which is the conservative reading of what an animal can actually perceive: you can see that a distant elder is eating, but not what it is eating, how it got it, or whether it succeeded. This is the same principle as `honest-who` and `honest-what`, and switching it on widens the channel beyond what the project's first rule allows. It should only go on as a measured test arm against the narrow default, never as the new default. |
| `copy-moves` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-back-replay` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `boosted-value` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `old-plant-pull` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-disease` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `disease-rate` | off | TO REVIEW | 0-2 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Outbreaks a year (an assumption: tested at 1/7 and 1/20)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `certain-conception` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `conceive` | off | TO REVIEW | 0.01-1 | **OFF — the male wait is 1 hour, tested at 1 and 4; INVESTIGATED DIRECTLY this session and found innocent** | She enters the nursing wait only if she conceived; he can mate again after an hour; a mating costs him 0.5 energy. The alternative `--old-mating` makes her wait the full nursing period after ANY mating, conceived or not, which is biologically wrong and is correctly off. THIS WAS CHECKED BY MEASUREMENT, not by reading: during the entry 355 birth autopsy I wrongly suspected this path three times - a 4-year lockout after any mating, then a NaN male cooldown, then the female not being female - and all three were disproved by probes (SOC.newMating is true, SOC.maleWaitH defaults to 1, femNotFemale was 0). 932 matings produced 1 conception against 1.4 expected. NOTHING IN THE MATING PATH IS BROKEN; the barrier is that gestation is 226 days and mean survival is 184. |
| `hunters-anywhere` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `hunters-forget-kills` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `unguarded-sleep` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `old-hominin-strikes` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `fixed-hunt-pull` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `fruit-hang` | off | TO REVIEW | 0.01-0.5 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "How long ripe fruit hangs, as a share of a year (an assumption: test 1/24 and 1/6)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `hunt-pull-fixed` | off | TO REVIEW | 0-1 | **OFF — DECLARED AN ASSUMPTION with its range in the label; honest at definition, untested** | Registered as an assumption rather than dressed as a measurement, which is what CLAUDE.md demands of a number research cannot fix. Off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search. |
| `instant-meals` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `gut-share` | off | TO REVIEW | 0.05-0.5 | **OFF, declared 0.24 (0.15-0.33) — SUPPORTED, but by the LION figure, not the hyena one. The hyena number has no traceable source.** | Most a hunter eats at once as a share of its weight. THE LION FIGURE IS CITABLE AND MATCHES: daily intake "may exceed 40 kg or 25% of their own body mass" (de Waal et al. 2005, ALPRU Occasional Paper, Univ. of the Free State, citing Schaller 1969/1972, Eloff 1973a, Van Orsdol 1982, Packer et al. 1990, Stander 1992, Mills & Biggs 1993). Lions ingest almost everything but large bones, hooves, skulls and stomach contents; males take twice as much as females from the same carcass. So 0.24 and the 0.15-0.33 range are well placed. THE HYENA PROVENANCE DOES NOT CHECK OUT: the commonly repeated 14.5 kg figure appears across popular wildlife sites with NO citation and is not in Smith & Holekamp 2010. What that chapter does give is an INGESTION RATE - "an adult spotted hyena can ingest meat and bone at a rate of 1.3 kg/min" - which is a feeding-speed parameter, not a meal ceiling. ACTION: re-anchor the label on the lion source and record the hyena value as an assumption. Wild dog: NOT FOUND. |
| `digest-hours` | off | TO REVIEW | 2-96 | **OFF, declared 12-48 — NOT FOUND, and the only real measurement points the OTHER WAY (longer, not shorter)** | Hours for a hunter to digest a full stomach. No measured gastric emptying time exists for lion, hyena or any large wild carnivore. WHAT DOES EXIST RUNS LONGER THAN OUR BRACKET: captive lions fed donkey hindlimbs excreted a given meal's faeces "within 48 to 72 hours" (de Waal et al. 2005) - whole-gut transit, not stomach emptying, but still past our 48-hour ceiling. And wild re-feeding intervals, the behavioural proxy for how long a full stomach lasts, are 4 days in Kruger (Smuts 1979), 3.1 days at Rwenzori (Van Orsdol 1982), as short as 1 day (Bothma & Walker 1999) and as long as 13 days (Smuts 1979), typically 2.5-4 days. ACTION: if this parameter gates when a carnivore can eat again, the evidence says about 2.5-4 DAYS, not 12-48 hours. Record as an assumption and widen it. |
| `meal-sleep` | off | TO REVIEW | 0-10 | **OFF — DECLARED AN ASSUMPTION with its range in the label; honest at definition, untested** | Registered as an assumption rather than dressed as a measurement, which is what CLAUDE.md demands of a number research cannot fix. Off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search. |
| `no-prey-map` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `prey-map` | true | TO REVIEW |  | **ON — the right design, built on THREE numbers of which TWO are now contradicted** | The land's antelope and buffalo as kg per square, carried in proportion to how well the square's plants grow. The DESIGN is right - prey should follow grass, which follows rain and soil - and that is how real herbivore biomass behaves. BUT THE PARAMETERS IT RESTS ON DID NOT SURVIVE THE EVIDENCE: `buffalo-share` allows 0.25-0.75 where the real share is 0.05-0.20 (buffalo was 17.6% at Loliondo and under 13% in the Serengeti, while wildebeest alone exceeds 60% of biomass); `prey-regrow` allows up to 0.6/yr where nothing measured exceeds about 0.39 for impala or 0.21 for buffalo; and `prey-level`'s 1,000-10,000 kg/km2 spans the real field range but is far too wide, with Fritz & Duncan 1994 offering a rainfall-and-soil regression (R2 = 0.87) that would replace the flat number. ACTION: the map should stay, with its three inputs corrected. |
| `prey-level` | off | TO REVIEW | 100-30000 | **OFF, declared 1,000-10,000 kg/km2 — CONSISTENT with the real field range but FAR TOO WIDE. A published regression can replace the flat number.** | Mean kg of hoofed prey per km2 - the whole prey map rests on it. MEASURED TOTALS: Serengeti ecosystem 1960s 4,027 kg/km2 (Watson, Graham & Parker 1969, E Afr Wildl J 7:43-59); Loliondo 2,073 wild; Kruger about 6,080 (Staver et al. 2017 via Abraham et al. 2019); Mpala, Kenya 5,282 native only; Tsavo East about 4,000, two-thirds to three-quarters of it elephant. Serengeti breakdown: short-grass feeders 2,907, long-grass 525, mixed/browsers 368. CAVEAT: the Serengeti figure PREDATES the wildebeest irruption (about 250k in 1961 to 1.3M by 1977), so modern Serengeti is much higher. BETTER THAN A FLAT NUMBER: Fritz & Duncan 1994 (Proc R Soc B 256:77-82), 59 east and south African sites, ungulates over 15 kg, R2 = 0.87, gives biomass from rainfall and soil class - high nutrient log Bt = 1.58 log P - 0.67; medium 1.78 log P - 1.32; low 1.96 log P - 2.04. "For a given rainfall, the biomass on high nutrient soil is about 20 times greater than on low nutrient soils", and pastoral versus natural management had NO significant effect. At 400-800 mm this gives roughly 2,050-7,030 on medium soil or 2,760-8,260 on high. UNRESOLVED AND NOT TO BE GUESSED: which soil class this valley is. The source's own class list puts "Rift Valley" under MEDIUM, while a volcanic Olduvai-type setting would be HIGH - the research report that supplied these figures asserted HIGH while quoting the list that says MEDIUM, so the point is contradictory as it stands and must be settled from Bell (1982) before the regression is used. ACTION: replace the flat 1,000-10,000 with the regression driven by the valley's own rainfall, once the soil class is settled. |
| `buffalo-share` | off | TO REVIEW | 0-1 | **OFF, declared 0.25-0.75 — THE RANGE IS CONTRADICTED BY THE EVIDENCE. Real share is 0.05-0.20. Must be corrected before use.** | Buffalo's share of herbivore biomass. MEASURED: Loliondo 1969, buffalo 365 of 2,073 kg/km2 wild = 17.6% (Watson, Graham & Parker, E Afr Wildl J 7:43-59). Serengeti 1960s: the WHOLE long-grass group (kongoni + buffalo + topi) was 525 of 4,027 = 13%, so buffalo alone is less. Modern Serengeti: wildebeest alone contribute "over 60%" of animal biomass (Frank et al. 1998); one recent paper puts migratory wildebeest at ~79% of prey biomass. Hwange buffalo density 0.69/km2. THE TOP OF OUR RANGE, 0.75, HAS NO SUPPORT ANYWHERE. The only system where buffalo dominates is Ngorongoro Crater AFTER the 1974 livestock eviction, where they rose from under 100 to over 2,000 and became the dominant herbivore - an enclosed, competitor-released case, not a savanna. ACTION: narrow to 0.05-0.20, centre 0.10-0.15. As written, the prey map would overweight buffalo by 2-5x and underweight wildebeest, zebra and gazelle by the same. |
| `prey-regrow` | off | TO REVIEW | 0-3 | **OFF, declared 0.1-0.6 — THE CEILING IS UNSUPPORTED. Nothing reaches 0.6. Better: derive it from body mass.** | Regrowth per life-year at low numbers (r-max). The standard allometry is rmax = 1.375 x W^-0.315 (Sinclair 2003, Phil Trans R Soc B 358:1729-1740), used operationally by the popbayes package on African census data. Per species: impala 0.389, tiang 0.299, blue wildebeest 0.248, roan 0.242, buffalo 0.208, eland 0.150, giraffe 0.125. OBSERVED field rates for buffalo: Serengeti 1965-76 r = 0.092; Mara-Serengeti post-1984 recovery 10.6%/yr and significantly density-dependent (Ogutu et al., Wildlife Research); Hluhluwe-iMfolozi ~12%/yr. NOTHING documents anything near 0.6 for any antelope or buffalo. ACTION: use 0.1-0.4, or better take the one-line allometry per species, which gets body-size scaling right for free and is citable. CONTESTED: Hone et al. 2010 (J Appl Ecol) argue r-max should scale with AGE AT FIRST REPRODUCTION rather than mass, as that relationship is phylogeny-independent. |
| `rot-per-bite` | true | TO REVIEW |  | **ON — this flag FIXES A NAMED BUG (B27), and off is the bug** | Sickness from rotting meat follows the KG EATEN: 1 - 0.65^(kg/7), instead of a flat 0.35 for every 7 kg regardless of how much was actually taken. ASSUMPTIONS.md records it as "the bug B27, entry 76" - the old rule charged the same risk for a mouthful as for a feast, because it was written around one bare-handed bite size. Dose should decide the risk, and this makes it so. Off is not an alternative hypothesis, it is the known defect. |
| `meat-units` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `bite-bare-kg` | off | TO REVIEW | 0.02-2 | **OFF, declared 0.12-0.5 — NOT FOUND. No published butchery rate in mass per time exists, and there is NO bare-hand baseline at all.** | Meat a hominin tears off bare-handed in 15 minutes. A targeted search found no experiment reporting flesh removal per unit time, with or without tools, and nothing whatever for bare hands or teeth. ONLY THE DIRECTION IS SUPPORTED - that a flake beats bare hands - via Zink & Lieberman 2016 (Nature 531:500-503), where slicing meat and pounding roots cut chewing by roughly 17-20% fewer chews and about 26% less force on a 33%-meat diet. THE PAPER THAT WOULD CLOSE THIS GAP measures exactly this quantity and is paywalled: Merritt & Peters 2019 (Int J Osteoarchaeol 29:220-230), 40 goat limb trials, which defines efficiency as "the amount of meat removed per second" and finds flake weight, size and cutting-edge length all positively related to defleshing efficiency. Also relevant and paywalled: Galan & Dominguez-Rodrigo 2014 (small handaxes significantly faster than simple flakes), Jones 1980, and Lupo 1998 (JAS 25:657-675) for marrow processing costs in time for four East African taxa. DO NOT SUBSTITUTE Hadza foraging returns (0.78 kg/h encounter, 0.12 kg/h take-home) - those include search time and are not butchery rates. Both this flag and `cut-kg` are assumptions with no research range behind them, and should say so. |
| `bite-flake-kg` | off | TO REVIEW | 0.05-4 | **OFF — NOT FOUND. No published butchery rate in mass per unit time exists, with tools or without.** | Same verdict and same gap as `bite-bare-kg`: a targeted search found no experiment reporting flesh removal per unit time. Only the DIRECTION is supported, that a flake beats bare hands, via Zink & Lieberman 2016 (Nature 531:500-503) where slicing meat cut chewing by roughly 17-20% fewer chews and about 26% less force. THE PAPER THAT WOULD CLOSE IT measures exactly this and is paywalled: Merritt & Peters 2019 (Int J Osteoarchaeol 29:220-230), 40 goat limb trials, defining efficiency as "the amount of meat removed per second", finding flake weight, size and cutting-edge length all positively related to defleshing efficiency. Also paywalled and relevant: Galan & Dominguez-Rodrigo 2014, Jones 1980, Lupo 1998. DO NOT substitute Hadza foraging returns - those include search time. |
| `adult-herds` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `young-share` | off | TO REVIEW | 0-0.6 | **OFF, declared ~0.25 (0.1-0.4) — CONSISTENT, but the DEFINITION decides it and must be written down** | Yearlings' share of an antelope herd. Impala: juveniles ~23% of the population (general review); Akagera NP yearlings ~25%. Wildebeest, Serengeti: calves + yearlings 24.8-28.6% (Tambling & du Toit 2005, J Appl Ecol). Wildebeest, Kruger 1983-94: juveniles 0.494 and yearlings 0.291 per adult female, which works out at yearlings alone about 12% and calves+yearlings about 32%. SO: 0.25 is well supported if "young" means the first TWO years; if it means strictly 12-24-month yearlings the evidence sits near 0.12-0.25. The two readings differ by about 2x, so the definition belongs in the parameter. |
| `forest-prey` | off | OLD RULE — on would be less real | 0-5000 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `prey-zone` | off | TO REVIEW | 0-4 | **OFF — DECLARED AN ASSUMPTION with its range in the label; honest at definition, untested** | Registered as an assumption rather than dressed as a measurement, which is what CLAUDE.md demands of a number research cannot fix. Off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search. |
| `prey-radius` | off | TO REVIEW | 1-40 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Squares within which plant-eaters must live where a hunter starts or arrives (an assumption; tested at 8 and 4)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `open-valley` | true | TO REVIEW |  | **ON — a geometry choice, not an empirical claim; and it fixes a measurement fault** | The valley land follows its position, so the 250 m window can move along the valley (plan item 36). Off pins the window, which makes anything that walks out of it look like a death. Entry 338 records the owner on exactly this: "its bad that we have a window to observe when animals and hominins can go outside and we will count that as loss in pop". For hominins src/openvalley.js:158 already refuses any shift that would push one out, so the count is safe; for animals the moving window is what stops emigration being counted as mortality. No source needed - it is about where the camera points. |
| `dexterity` | true | TO REVIEW |  | **OFF — an inherited trait with declared founder values; the MECHANISM is sound, the NUMBERS are assumptions** | Each hominin inherits `dx` (founders around 0.75, spread 10%, mutated like other traits, range 0.2-1.2), multiplying the chance of knocking a flake off a stone. The mechanism matches the project's rule that nothing is gifted - a skill varies, is inherited, and can improve - and hand precision genuinely does vary and genuinely does affect knapping success. The 0.75 centre and 0.2-1.2 range are assumptions, declared as such. Worth running: if flaking success is what gates meat, this trait decides whether toolmaking can improve across generations at all. |
| `dex-mean` | off | TO REVIEW | 0.2-1.2 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Founders' hand precision (1 = human-like, 0.5 = between gorilla and human; an assumption)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `berry-aversion` | 90 | CHOSEN INSIDE A GAP | 0-3650 | **OFF at 0 days, tested at 30 and 365 — SOURCED, and this is the evidence behind the poison fix made earlier in this session** | Refusing the berries one got sick on. ASSUMPTIONS.md: conditioned taste aversion is learned in ONE TRIAL in squirrel monkeys and marmosets, on visual cues. One-trial learning is the central fact about taste aversion - it is the textbook exception to gradual conditioning, because an animal that needs ten poisonings to learn is dead. THAT PRINCIPLE DROVE ENTRY 343: the poison code was rewritten so the learning rate scales with the actual harm (learnSight(a, 9, harm/100)) instead of a flat 0.15, because the old rate contradicted this very evidence. MEASURED RESULT: the band did WORSE after the fix (died out day 158 against 276) - because the poisonous berries were also food. Not reverted, because the fix is what the evidence says and the outcome is a finding, not a bug. |
| `company` | off | OLD RULE — on would be less real | 0-10 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `follow` | off | OLD RULE — on would be less real | 0-10 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `valley-rain-mm` | off | OFF IS THE REAL RECORD | 0-3000 | **STAYS OFF** — zero is what the record says | The switch's own label states that zero is the real-world value. Off is the measurement, not an omission. |
| `pet-mm` | off | TO REVIEW | 200-4000 | **OFF — RESEARCHED: the model's 2000 mm/yr is about 14% ABOVE the Hadar-specific published figure of 1,750** | Potential evaporation from the soil, millimetres a year, used with --weather-year. MEASURED FOR HADAR ITSELF: "potential evapotranspiration is 1,750 mm/yr", with mean annual precipitation about 500 mm (Bonnefille et al. 2004, PNAS 101:12125-12129 - the same paper that supplies the contested 20.2 C). Supporting figures from the region: Kobo Valley, northern Ethiopia, 1,596.1 mm/yr by the Penman combination method; Dodoma, Tanzania, about 1,800 mm. So the supported band is roughly 1,600-1,800 mm/yr and the Hadar-specific value is 1,750. Our 2000 is not itself an evidenced figure. There is a defensible argument for raising it IF the valley is hotter than modern Hadar - and the clumped-isotope proxies would support that - but the argument has to be made, not assumed. ACTION: run 1,750 and 2,000 as the two ends. |
| `soil-cap-mm` | 330 | TO REVIEW | 30-400 | **ON at 330 — NOT SUPPORTED BY THE EVIDENCE (this replaces the earlier NOT YET VERIFIED). The model's OTHER value, 120 mm, is almost exactly right.** | Millimetres of plant-available water one unit of soil moisture stands for. The right soil is known: Campisano & Feibel describe the Hadar Formation floodplain paleosols as "mostly Vertisols". MEASURED: FAO, citing Virmani et al. 1982, gives available water of about 110-250 mm in the TOP METRE of Vertisol profiles. Central Ethiopian mapping over 0-150 cm gives 1-237 mm with a MEAN OF 122 mm, and root-zone means of 83-91 mm. 330 mm EXCEEDS the top of the published metre-depth range and is 2.7x the measured central-Ethiopia mean; it would need more than 1.5 m of deep Vertisol at the very top of the range. MEANWHILE the model's other soil-store figure, 120 mm (used with --weather-year), matches the central-Ethiopia mean of 122 mm almost exactly and sits just inside the FAO band. The two numbers in the model differ by 2.75x and on this evidence the 120 is the correct one. ACTION: 330 should be brought down toward 120-250 with a run at both ends, not left as the default. |
| `env-clock` | true | TO REVIEW |  | **ON, but it is only the parent of the three above** | Switches on all three clocks at once (roots, grass, leaves). Its correctness is exactly theirs: grass defensible with a weak source, roots and leaves unverified. No independent evidence needed for the parent. |
| `clock-roots` | true | TO REVIEW |  | **NOT YET VERIFIED — search found nothing** | The model says roots regrow over about two years. The search returned NO figure for root or tuber regrowth in East African savanna. Verdict withheld rather than guessed. Needs its own search (geophyte/tuber regrowth, Hadza tuber species). |
| `clock-grass` | true | TO REVIEW |  | **ON, inside the allowed range, but the source is WEAK — record as an assumption, give it a range, test both ends** | The model says grass regrows over about 12 weeks. What the search found: a grazing-lawn model assumes 5-6 MONTHS of rest for heavily grazed grassland to recover fully (a modelling assumption, not a field measurement); 1-2 YEARS to regain biomass after fire; elephant grass regrows to full height in 6-9 weeks "under favourable conditions" (secondary, unreferenced source); Serengeti wildebeest returning 21 days behind zebra ate about half the accumulated regrowth (informal source). So 12 weeks sits between the favourable end (6-9 weeks) and the heavily-grazed end (5-6 months) and is DEFENSIBLE, but NO primary East African field measurement was found. It must not be presented as measured. Needs: a registered range of about 6 weeks to 6 months, and a run at both ends. |
| `clock-leaves` | true | TO REVIEW |  | **NOT YET VERIFIED — search found nothing** | The model says 30 days to regrow and 15 to drop. The search returned NO figure for young-leaf flush timing. Verdict withheld rather than guessed. Note: the related flag `leaf-cal` (leaves flush about a month before the rains) IS recorded elsewhere, so the calendar has a source even though this rate does not. |
| `wean-care` | true | TO REVIEW |  | **ON — VERIFIED. Continuous provisioning really does cease at weaning.** | Gombe: "food sharing between chimpanzee mothers and weaned offspring is irregular, with continuous provisioning ceasing during the weaning phase". Max Planck's Tai work agrees: "offspring no longer depend on maternal food sharing beyond the weaning age". A 41-year Gombe dataset found offspring reach adult-like feeding behaviour between 4 and 6 years, "concomitant with the completion of weaning". Gombe mothers even SUPPLANT daughters from food more than sons - they take food from juveniles, the opposite of provisioning. WEANING AGE: Gombe mean 4.71 years (SD 1.04, range 2.82-8.01); Tai about 4-5. The model's `wn` = 0.4 of maturity (10 years) = 4.0 years, which is inside the measured range but BELOW the Gombe mean of 4.71 - worth a range of 2.8-8.0 and a run at both ends rather than a single value. BONUS CHECK: the model's independence age `mat` = 10 years matches the field figure exactly - "individuals typically stay in regular association with their mother up until the age of 10 years". CAVEAT: nearly all of this is Gombe and Tai; no all-population comparison was found, and the Tai team says the purpose of the post-weaning association "are unclear". |
| `fixed-habit-probe` | off | TEST ARM |  | **STAYS OFF** — a comparison, not a world | Exists to be run against the real setting and measured, or is a labelled thought experiment / diagnostic probe. Leaving it on would make the main result a comparison arm. Off is correct between experiments. |
| `spinup-days` | off | OFF IS THE REAL RECORD | 0-5000 | **STAYS OFF** — zero is what the record says | The switch's own label states that zero is the real-world value. Off is the measurement, not an omission. |
| `leaf-cal` | true | TO REVIEW |  | **ON — the PHENOMENON is real and continent-wide, the ONE-MONTH figure is well measured, but it is imported from the WRONG LATITUDE** | Tree leaves flush about a month before the rains. STRONGLY SUPPORTED AS A PHENOMENON: "Pre-rain green-up is ubiquitous across southern tropical Africa" - in 70% of the study area green-up preceded rain onset by more than 20 days, 42% by more than 40 days, and by as much as 53 +/- 18 days in wet miombo (Ryan et al. 2017, New Phytologist 213:625-633). Interannual variability is LOW, SD between years just 11 days, which is a usable noise term. The mechanism is an INSOLATION trigger, not soil moisture - so a calendar is the right way to model it, which is what this flag does. Adole et al. 2018 (Glob Change Biol 24:4054) find pre-rain green-up "the norm rather than the exception" across Africa, with only about 4% of natural vegetation greening AFTER rain onset. About a month sits mid-distribution (20-53 days). THE CAVEAT THAT MATTERS: Ryan et al. covers 2 S to 23 S - southern Africa. Hadar is about 11 N. And Adole et al. place the post-rain exception "largely in the Sudano-Sahel region", which is the belt at Afar's own latitude. NOT FOUND: any measured pre-rain lead time near 11 N in the Horn. The phenomenon is safe; the 30 days is borrowed from another latitude band and should be marked as such. |
| `pans` | true | TO REVIEW |  | **ON — the DURATION is supported; the 3% AREA has NO evidential support and must be recorded as an assumption** | Rain water stands only in low pans (3% of land) and lasts weeks to months. DURATION: supported, and bimodal by depth. The only large mapped study, Kavango-Zambezi, about 300,000 km2, found ephemeral waterholes lasting a median 3.7-5 months (mean 3.9-4.7, range 0-12) with a median annual recurrence of 28% of years (Schaffer-Smith et al. 2022, Environ Res Lett 17(11)). Against that, a South African small-pan study measured a mean inundation of only 13.9 DAYS, and at Mokala NP the shallow pans under 0.3 m dried by August while deeper ones held on. So "weeks to months" is right, split by depth. THE 3% AREA: NOT FOUND. A search of East Africa, Serengeti, Kruger, the Kalahari, Ethiopia and the global surface-water products returned no areal coverage of ephemeral pans for this region at all. The one mapped figure, from KAZA, is a SEASONAL FOOTPRINT of 23.5% of the study area (maximum extent about 71,600 km2), roughly eight times ours - but KAZA includes the Okavango and Zambezi floodplains and is far wetter than Afar, and a seasonal footprint is not the area wet at any instant. So 3% is NOT contradicted and NOT supported. Record as a declared assumption; it may have to stay one, since no pan inventory for East Africa appears to exist. Pan SIZE, for reference: median 500 m2, most under 1,000 m2, largest about 12,000 m2 - all far smaller than our 62,500 m2 square. |
| `pass-fix` | true | TO REVIEW |  | **ON — a logical fix, no external evidence needed** | A hunter that passes a hominin by leaves only hominins alone for a while, not all prey. Off makes one hominin's lucky escape protect every antelope in the valley, which is an indexing error rather than an alternative behaviour. |
| `mate-hunger` | true | TO REVIEW |  | **OFF — SOURCED (Schneider 2004) and the entry says plainly which part is assumed** | Mating reward falls linearly from full at energy 60 to none at 20. ASSUMPTIONS.md: "Food deprivation suppresses sexual motivation (Schneider 2004, Physiol Behav). The bounds are assumptions." The DIRECTION is real. The owner raised the counter-case directly - "i have seen malnourished people having intercourse as well and having kids" - and the evidence supports them: in the Dutch Hunger Winter births fell by up to half, NOT to zero, conceptions tracked rations at r = 0.92 below a calorie threshold, and recovery was immediate. So suppression is partial, never total, and a floor that reaches NONE at energy 20 is too strong. MEASURED: with the sibling dial `hunger-mate` off there were MORE matings (1,483 vs 932) and FEWER conceptions (0 vs 1), so this family is not what blocks birth - gestation length is. |
| `mate-credit` | true | TO REVIEW |  | **ON — a logical fix, not an empirical claim; no external evidence needed** | The partner's mating reward counts only if it was mating itself, not whatever else it was doing. This corrects a credit-assignment error in the learning: rewarding an animal for an action it did not take teaches the wrong thing. It is a statement about the reinforcement rule, not about the world, so there is nothing to look up. Off would reintroduce the error. |
| `give-handful` | true | TO REVIEW |  | **OFF — SOURCED (Nishida) and the sharing limit it encodes is the realistic one** | One handful is one 15-minute step of fruit feeding (12.2 kcal a minute, about 180 kcal), given only to a child below 70 energy. ASSUMPTIONS.md: chimpanzee mothers share little after weaning, and begging is almost gone by year 7 (Nishida). That matches what this register found independently under `wean-care`: continuous provisioning ceases at weaning, and Gombe mothers even supplant daughters from food more often than sons. So restricting gifts to children is right, and the generous reading - adults freely feeding each other - is the one without support. This entry is also where the 12.2 figure's UNIT was pinned down as kcal per minute, resolving a false NOT FOUND against it. |
| `water-trust` | off | DECLARED GAP — needs a value | 0-3650 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Remembered water seen wet long ago is trusted less: chosen by distance x (1 + days since seen wet / T) (an assumption; o". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `cg-density` | 2 | TO REVIEW | 0.1-300 | **ON at 2 strikes/km2/yr — SOURCED on thunder days, and deliberately SOUND ONLY** | Cloud-to-ground lightning, spread through the year in proportion to the rain record. ASSUMPTIONS.md: thunder days follow the published pattern, and the entry is explicit that this is "sound only (no harm, no fire)". That restraint is right: the flag exists so lightning can be HEARD - it feeds the startle and waking machinery through `ears` and `noises` - without smuggling in fire or deaths that have not been modelled. Fire from lightning is handled separately by `lightning-real` and `light-ign`, where the ignition probability is recorded as unconfirmable. |
| `tree-hole-litres` | off | DECLARED GAP — needs a value | 0-1000 | **OFF (holes never run dry), tested at 5 and 50 litres — SOURCED as a phenomenon, with NO East African figure, and the entry says so** | Tree-hole water volume. ASSUMPTIONS.md: "Rot holes hold from millilitres to litres (phytotelmata reviews); no East African hole [measurement found]". That range spans four orders of magnitude, which is why the default of never-running-dry is dangerous. IT ALREADY CAUSED A RETRACTED FINDING: entry 348 appeared to show tree holes helping, but the flag was UNSET, so the hollows were bottomless - the result was an artifact and was withdrawn in full. The lesson is recorded here deliberately: an unset volume on a water source is not a neutral default, it is an infinite one. |
| `lightning-real` | true | TO REVIEW |  | **ON — the PARENT of `light-ign`, and real lightning is the honest route to fire at 2.5 Ma** | Real lightning, as against none. This matters more than its size suggests: fire-MAKING does not appear in the record until about 400,000 years ago, so a hominin that strikes a light at 2.5 Ma contradicts the record by nearly two million years - but lightning has always been there. Natural fire is therefore the ONLY honest way fire can enter this world, which is exactly what the owner asked for (item A41). Its ignition probability `light-ign` (0.01) is recorded as neither confirmed nor contradicted, since the literature gives only relative efficiencies; `cg-density` (2 strikes/km2/yr) is sourced on thunder days and deliberately sound-only; and `fire-clock` is verified on both its spread rate and its burn time. |
| `light-ign` | 0.01 | TO REVIEW | 0-1 | **ON at 0.01 — the ABSOLUTE number cannot be verified; the literature only gives RELATIVE efficiencies. The dependencies the model does carry are the right ones.** | Searched for a per-strike ignition probability for fully dry fuel; no universal figure exists - published values "depend on the dataset, region, and how continuing current is measured". What IS established: strikes with a long continuing current (LCC) ignite about 71% more often than those without across the contiguous US (year-to-year 63-78%); LCC is present in about 30% of negative CG flashes and 75% of positive ones, yet 92% of lightning-ignited wildfires over 26 years were started by NEGATIVE flashes; and fuel dryness is a major driver, with ignition efficiency changing over the summer and by region (Canadian forests) and projected to RISE as fuels dry. Some recent work finds CC duration may not matter, only its presence. SO: 0.01 (1 strike in 100 lighting fully dry fuel) is not contradicted and is not confirmed. It is defensible as an assumption given that only ~30% of negative flashes carry LCC at all. The model already makes ignition depend on fuel dryness (CURE and MOIST in weather.js, with the Simard 1968 curve and the CFA curing guide), which is the factor the evidence says matters most. NEEDS: a declared range, and a run at both ends. |
| `sand-streams` | 12 | TO REVIEW | 0-100000 | **ON — SOURCED through its own sibling, and it is one of the few real answers to the thirst problem** | Sandy stream beds over a tested 400 squares (25 km2) of catchment: 20 mm of rain fills the sand, which empties over 120 days, and each step of hand-digging reaches water. The 120 days is VERIFIED separately in this register (`sand-days`): about half of 116 Kenyan sand dams are empty by the end of a 120-day dry season, with the observed spread 70-180 days. DIGGING FOR WATER IN A DRY RIVER BED IS A REAL AND WIDESPREAD PRACTICE, by people and by elephants, and it is exactly the kind of water a valley with 0.9% standing surface water would actually have. Together with `water-roots` and `springs` this is one of three sourced, switched-off mechanisms aimed directly at the top cause of death. |
| `sand-days` | 120 | TO REVIEW | 1-3650 | **ON at 120 — NOW VERIFIED (this replaces the earlier NOT YET VERIFIED). 120 days is well placed; supported range 70-180.** | Days a full sandy stream bed takes to empty. No study gives a flat "days to empty" - the sand-dam literature says so itself ("it is not clear to what extent dams can retain water, on what time-scales", Hut et al. 2008) - but field studies bracket it closely. TIVA CATCHMENT, KITUI, KENYA, 116 masonry sand dams, about 500 mm rain/yr: 16% dried within WEEKS of the short rains and 23% after the long rains, about 42% met demand through the first dry period, and ABOUT HALF HAD NO WATER BY THE END OF THE LONG DRY SEASON, June to September, which is about 120 days (Ertsen & Ngugi 2021, Front Water 3:676167). CHIDIDIMO, DODOMA, TANZANIA: stored water "dropped rapidly over about 10 weeks" (about 70 days) after the rains ended, while the most productive dam still yielded about 6 months in (Ritchie, Eisma & Parker 2021, Front Water 3:671455). So the observed spread is about 70 to 180+ days and 120 is almost exactly the point at which half the Kitui dams are empty. CAVEAT THE MODEL SHOULD CARRY: every one of these is a DAMMED AND PUMPED system, where human abstraction shortens depletion. A natural 2.5 Ma sand river has no pumping but does have riparian trees transpiring from it. No study of an unabstracted natural sand river was found. |
| `water-roots` | off | DECLARED GAP — needs a value | 0-1 | **OFF, tested at 0.1 of squares — SOURCED ON A REAL HUMAN SURVIVAL PRACTICE, and it aims straight at the top killer** | Water-storing roots: about 90% water, 0.3 kcal a gram, 3 mL a kcal. ASSUMPTIONS.md: the San drink from Raphionacme and Fockea roots (Tsammalex; Leger), and both genera grow in the right region. THIS IS NOT A SPECULATIVE MECHANISM - it is a documented way that people survive in dry country without standing water, and it is exactly the shape of thing this valley needs: thirst is the top cause of death in 6 of 10 runs, only 0.9% of squares hold water, and the 18 who died of thirst in entry 346 had seen water on 0.0% of their steps with the nearest 6.4 squares away. A food that is also a drink changes that arithmetic. SHOULD BE PRIORITISED: of everything in this register, this is among the few off-flags that could plausibly keep the band alive, and it is sourced. |
| `midday-log` | off | TEST ARM |  | **STAYS OFF** — a comparison, not a world | Exists to be run against the real setting and measured, or is a labelled thought experiment / diagnostic probe. Leaving it on would make the main result a comparison arm. Off is correct between experiments. |
| `laws-mask` | off | TO REVIEW | 0-1023 | **ON at 1023 (all areas) — "Not an assumption", and ASSUMPTIONS.md says so directly** | Which areas of the laws are active, one bit each: body 1, food 2, hydro 4, plants 8, fire 16, tools 32, coat 64, sound 128, senses 256, perceive 512. The entry's own verdict is "Not an assumption" - it is a switchboard for testing the laws architecture area by area, not a claim about the world. 1023 means every area is on, which is the full-realism setting. Its only risk is the opposite of a realism risk: a run with a mask other than 1023 is a PARTIAL world and must never be reported as a full one. |
| `laws` | true | TO REVIEW |  | **ON — the project's ARCHITECTURE, which the owner asked for by name** | Substances and the coat under one set of laws (src/laws.js, src/coat.js): washing, drying, wiping and grooming all by substance properties. This is the world-architecture plan the owner set out - laws acting on properties rather than rules naming things - and CLAUDE.md states it as a first principle ("laws act on properties, not named things", "nothing vanishes untracked"). The LAWS closure is deep-frozen and guarded by tests/laws.test.js so values cannot drift silently, and every law value carries its own source or an explicit assumption marker with a range. Off means many hand-written special cases that can quietly disagree with each other. The `LW('area')` fork budget (55, may only fall) exists to retire the old paths as this one takes over. |
| `materials` | true | TO REVIEW |  | **ON — the architecture the owner asked for: things have PROPERTIES, not names** | Held things carry properties: stone 0.5 kg and hardness 1; stick hardness 0.5 and length 1; flake hardness 1 and sharpness 1; a handful of leaves (from trees with cover over 0.2) hardness 0.05, length 0.2, and able to soak up. CLAUDE.md: "laws act on properties, not named things". The consequence is the test of it - a soft handful RUBS instead of hitting, because of what it is, not because a rule names leaves. This is also what makes the coat, washing and wiping work by substance rather than by special case. Off returns to named objects with hard-coded behaviour. The specific masses and hardnesses are declared values, but they are ordinary physical magnitudes rather than claims about hominins. |
| `soiling` | true | TO REVIEW |  | **OFF — the MECHANISM follows the project's substance rules; every number is declared and none is sourced** | Each stool leaves 0.03 of a heavy soiling (0.3 with diarrhoea); mild discomfort 0.003 per unit of dirt a step; standing in a river, lake or pan or drinking at one washes 15% a step, rain 3%. This is exactly the shape CLAUDE.md asks for - a substance with properties, acted on by laws (washing, rain), with a cause for every change. What it lacks is any external anchor for the rates. Worth having for the honesty of the world rather than for any effect on survival; it should not be weighted heavily until the numbers have a basis. |
| `parasites` | true | TO REVIEW |  | **OFF — the BEHAVIOUR is real and well evidenced in primates; the rates are the author's** | Lice start at 0.1-0.3 of a heavy load and breed 0.15 a day (doubling in about 5 days when few), passing by contact; ticks are picked up in tall grass at 0.3 a day at full grass and drop off over time. Social grooming for ectoparasites is one of the best-attested primate behaviours and lice genuinely do pass by contact, so the mechanism is sound. The breeding and pick-up rates are declared, not sourced. NOTE A GAP ALREADY RECORDED: scratching happens only during A_STAY, so an itching hominin cannot scratch while doing anything else - raised by the owner and still open. |
| `heat-pull-start` | 0.3 | TO REVIEW | 0.05-0.8 | **ON at 0.3 — honestly declared with a range (0.15-0.5) and never run at both ends** | Felt heat above which the inborn pull to cover begins. The label itself states the range, so it is a registered assumption rather than a hidden number - which is the honest form. CLAUDE.md: "Test uncertain numbers at both ends of their range." That has not been done. No external figure was sought: what counts as "felt heat 0.3" is internal to this model's heat scale and cannot be read off a paper. The testable claim is the BEHAVIOUR (seeking shade above some heat), which should be anchored on something observable - chimpanzees' midday resting in shade - rather than on the threshold number itself. |
| `heat-pull-strength` | 3 | TO REVIEW | 0.2-12 | **ON at 3 — honestly declared with a range (1-6) and never run at both ends** | How strongly the pull to cover weighs against hunger, thirst and fear. Same form as `heat-pull-start`: a registered assumption with a stated range, not yet run at either end. This one is load-bearing in a valley where thirst kills in 6 of 10 runs - a shade pull weighed at 3 against thirst changes where they spend the hottest hours, and so how fast they dry out. Should be run at both ends alongside the dehydration-weakness arm built at entry 352. |
| `shade-only` | true | TO REVIEW |  | **ON — and the switch's real effect is to STOP a confusion: heat pulling toward water** | When felt heat passes 0.3 (range 0.15-0.5) a pull of strength 3 (range 1-6) draws the animal toward cover; with the switch ON it no longer draws toward water as well. That separation is the point: being hot and being thirsty are different states with different answers, and conflating them means an overheated hominin walks to water it does not need while a thirsty one sits in the shade. Both dials carry declared ranges (verdicts recorded separately) and neither has been run at its ends. NOTE AGAINST THE MEASUREMENT: the valley runs a mean of 23.3 C against a body overheat threshold of 31 C, so how often felt heat passes 0.3 at all should be measured rather than assumed. |
| `dream-years` | off | DECLARED GAP — needs a value | 1-40 | **OFF — BUILT AND MEASURED THIS SESSION (entry 354), and the result was stark** | A band with the labelled view lives this many years and has children; the real world then starts from their offspring. THIS IS THE OWNER'S OWN FOUNDER-KNOWLEDGE IDEA, already built at entry 312: "parents are there with label and pre learn notion, one gen and kids learn from them". RUN AT 1 YEAR, SEED 11: children born in the dream and still alive = 0; hominins alive when the measured world began = 0; person-years 0.00. THE LABELLED BAND DIED OUT INSIDE ITS OWN DREAM YEAR. It needs about 15 years - one generation - to do what it is for, and each dream year runs at full cost (roughly 6 hours for 15 years) because it returns before the spin cache. So the mechanism exists and is correct; it cannot work until the band survives long enough to use it, which returns to the same bottleneck: gestation 226 days against mean survival 184. |
| `medicine` | true | TO REVIEW |  | **ON, but the EFFECT rests on n=1 and the model may use it far too often — record as an assumption and measure the episode count** | THE BEHAVIOUR is well documented: Huffman saw a sick chimpanzee at Mahale in 1987 strip bark and leaves and chew the bitter inner pith of Vernonia amygdalina, a plant toxic to people and goats. THE EFFECT is much thinner than the flag's label claims. The strongest in-animal result is ONE wild chimpanzee with 88% fewer Oesophagostomum eggs about 20 hours after chewing; a second case is one adult female with a drop in Ternidens. Lab work shows the compounds suppress the nematode. There is NO independent replication and no controlled study of worm burden across many animals, and nearly all the evidence comes from Huffman and collaborators. Reviews call it a hypothesis. Worse for us: Huffman describes it as "a one-dose behaviour" and notes chimpanzees "very rarely show interest in ingesting the pith". OUR RUNS: ILL.cured fired 704 times in 158 days (illness.js:156), which looks like orders of magnitude more self-medication than wild chimpanzees do. CAUTION: that counter increments per STEP of eating, not per episode, exactly as the 932 "matings" of entry 355 turned out to be a handful of episodes - so the episode count must be MEASURED before the over-use is claimed. FOLLOW-UP: count distinct pith-chewing episodes per person-year and compare with the handful seen at Mahale in decades. |
| `smell-memory` | true | TO REVIEW |  | **ON — NOT YET VERIFIED** | A scent on the wind brings back what that kind of fruit did for it before - fed it, or made it ill. Plausible and it pairs with the berry aversion built at entry 343 (conditioned taste aversion, Dragoin et al. 1973), where the LEARNING is well evidenced. What is not checked is whether a primate recalls a food outcome from SMELL AT A DISTANCE, as against taste on contact. Verdict withheld rather than guessed. FOLLOW-UP: olfactory food memory and olfactory foraging in primates; note that Janmaat, Ban & Boesch 2013 found Tai chimpanzees monitored fruit trees more when the fruit "emitted an obvious smell", which is suggestive but is about monitoring a known tree, not recalling an outcome. |
| `fruit-kinds` | true | TO REVIEW |  | **ON, and it must stay on, but the SPECIES are plausible stand-ins and cannot be verified from the record — say so rather than imply they are established** | The flag puts several real fruits in the world (fig, Grewia berry, marula, desert date, baobab) instead of one generic fruit, each with its own season and value. Having several kinds with different seasons is clearly right: a single fruit with one season is the cruder model. BUT no palaeobotanical support was found for these particular taxa at Hadar or in the Afar Pliocene. The dietary isotope work states plainly that "the 13C-enriched resources that hominins ate remain unknown and must await additional integration of existing paleodietary proxy data and new research on the distribution, abundance, nutrition, and mechanical properties of C4 (and CAM) plants" (PNAS 1222559110). So these are MODERN East African savanna species used as stand-ins - a reasonable modelling choice, not a finding. Each species' season and energy value needs its own source in ASSUMPTIONS.md, and none is recorded. FOLLOW-UP: phytolith and macrobotanical studies of the Hadar Formation and the Turkana Basin. |
| `gut-kcal` | true | TO REVIEW |  | **ON — VERIFIED; the flag was only missing its pointer. The source is already in the laws.** | The flag name `gut-kcal` appears in neither ASSUMPTIONS.md nor laws.js, which is why it showed as unsourced. But the quantity it switches on IS a sourced law: LAWS.phys.gastricKcalPerMin = 2.5, "kcal a minute that a 70 kg body lets out of the stomach into the gut. The stomach empties on a kilocalorie-per-minute basis, about 2-3 kcal/min or 200 kcal an hour, held there by the gut sensing what has arrived". The model value 2.5 sits in the middle of the cited 2-3 range, and entry 343 ran it at one end of that range. Off uses one fixed emptying time for every food, which makes a mouthful of fat and a mouthful of leaves leave the stomach at the same speed - wrong, and a quantity with two answers. FIX NEEDED: record the flag name beside the law so this is findable. |
| `water-camp` | true | TO REVIEW |  | **ON, and this is the CORRECT handling of a contested number - worth noting as the pattern to copy** | Sheltering near water. The switch is on, but LAWS.social.waterCampPull is 0 and its own reason begins "CONTESTED". So the mechanism exists and its strength is neutral: the run decides, which is exactly what CLAUDE.md demands of contested numbers ("the default must be neutral, the range must allow both, and the run decides"). ASSUMPTIONS.md adds the honesty constraint: only the founders carry the habit, standing for an ape upbringing not simulated; anyone born here is given nothing and must pick it up by bedding down beside its mother. Nothing to change. |
| `outbreak-source` | true | TO REVIEW |  | **ON — required by the "nothing happens without a cause" rule** | A contagious illness must start in someone who was EXPOSED - ate from a carcass, fed where dung lies, or similar - rather than appearing in a healthy person at random. CLAUDE.md, 20 Dec 2026: "A bare rnd() < p with no named cause is the smell of a missing reason." Off lets illness appear from nowhere, which is exactly the fault the malaria chain was rebuilt to remove (laws.js:510: "so they just getting malaria in thin air? there should be a cause"). The same reasoning that fixed malaria applies here, so this needs no separate source: it is the rule, not a hypothesis. |
| `one-decay` | true | TO REVIEW |  | **ON — the project's own architecture rule, and Q10 = 2 is the standard temperature coefficient** | One rotting law for every substance: the rate doubles per 10 C (Q10 = 2) and needs water, so a dry thing keeps far longer; each substance states only its half-life at 20 C when wet. Q10 near 2 is the conventional biological temperature coefficient and is not controversial. The design is the point: instead of each food having its own invented spoilage rule, there is ONE law acting on each substance's properties - which is precisely CLAUDE.md's "laws act on properties, not named things". Off means many special cases that can silently disagree. RELEVANT TO THE VALLEY: at a measured 23.3 C, rotting runs slightly faster than the 20 C reference, by about 1.2x. |
| `branch-fall` | true | TO REVIEW |  | **ON — STANDARD PHYSICS: the drag formula is not an assumption** | One law for fruit, leaves and branches: the force is weight (mg) plus wind push (half rho Cd A v squared - the standard drag equation), and a thing holds while its substance's attachment strength exceeds it. The drag formula is textbook fluid mechanics, used unmodified. Again the architecture is the point: fruit does not fall because a rule says fruit falls, it falls because a force exceeds a strength. Off returns to named special cases. |
| `fallen-fruit` | true | TO REVIEW |  | **OFF — declared with ranges on both numbers, and it opens food to those who cannot climb** | Half the ripe fruit leaving a tree reaches the ground still worth eating (range 0.2-0.8), can be taken without climbing by anyone including plant-eaters, and goes bad in about 4 days (range 2-10). Both numbers carry ranges, which is the honest form. REALISM ARGUMENT FOR ON: fruit genuinely does fall, and on the ground it genuinely is available to animals that cannot climb - excluding that makes trees a private larder for climbers. It also creates competition with herbivores for the same food, which is real. The spoilage window ties into `one-decay`. |
| `learned-eyes` | true | TO REVIEW |  | **ON — the labelled exception, and it is correctly labelled** | The founders keep the labelled view, standing for the ape upbringing that is never simulated; everyone born later has raw senses (`retina`). This is the one sanctioned exception to "nothing is gifted", and it rests on the same precedent as LAWS.illness.apeStartInfected = 0.4, whose own reason reads "standing for the ape childhood we do not simulate". A wild adult really does carry worms and really does know its range. TESTED at entry 354 (`--dream-years 1`): the labelled band died out inside its own year, so nothing reached the handover - the exception has been exercised and found not to rescue anything, which is the honest outcome. |
| `orbital` | true | TO REVIEW |  | **ON — the PARENT of the slow climate cycle; the period is sourced, the amplitude is an assumption, the DRIVER at 2.5 Ma is contested** | Whether the long climate swing runs at all. Verified in its parts: the 21,000-year period is directly supported, with 19- and 23-kyr precession periodicities above the 95% confidence line in Chew Bahir and West Turkana (Lupien et al. 2022, Sci Rep 12:3170); `orbital-swing` (0.4) is an assumption inside a defensible +/-0.25-0.45 bracket with no published fractional figure; and `orbital-phase` is NOT FOUND. THE OPEN QUESTION IS WHICH CYCLE: most precession evidence is early Pleistocene (1.9-1.4 Ma) or younger, while a central Kenya study found LATE PLIOCENE rainfall varied with OBLIQUITY rather than precession (Wilson et al. 2014, Geology) - and 2.5 Ma is the late Pliocene. The stated range reaching 41,000 years is right to span both. |
| `orbital-years` | 21000 | TO REVIEW | 5000-100000 | **ON at 21,000 years — SOURCED and the period is the best-supported number in this family** | The slow climate cycle: period 21,000 years (range 19,000-41,000), amplitude 0.4 either side. THE PERIOD IS DIRECTLY SUPPORTED: precession 19- and 23-kyr periodicities lie above the 95% confidence line in Chew Bahir and West Turkana records, with strong 21-kyr cycles (Lupien et al. 2022, Sci Rep 12:3170) - so 21,000 is the measured centre. The stated range reaching 41,000 covers obliquity, which matters because a central Kenya study found LATE PLIOCENE rainfall varied with obliquity rather than precession (Wilson et al. 2014, Geology) - and 2.5 Ma is the late Pliocene. So the range is right to span both and the driver at our date is genuinely contested. The entry also notes that over a single year the swing is almost flat, which is why it only matters for long runs. |
| `orbital-swing` | 0.4 | TO REVIEW | 0.05-0.9 | **ON at 0.4 — an ASSUMPTION inside a defensible bracket (this replaces the earlier NOT YET VERIFIED); but a CONSTANT swing is contradicted, and at 2.5 Ma the DRIVER itself is contested** | How far rain swings either side of the record. THE CYCLE IS REAL AND STRONGLY SUPPORTED: precession 19- and 23-kyr periodicities lie above the 95% confidence line in Chew Bahir and West Turkana records, with strong 21-kyr cycles and amplitude swings of up to about 100 permil in dD_precip (Lupien et al. 2022, Sci Rep 12:3170). THE FRACTION ITSELF: NOT FOUND - no study converts the signal into a fractional rainfall swing, and that paper treats dD_precip as a QUALITATIVE rainfall indicator. Indirect brackets: at Olduvai about 1.8 Ma, proxies put mean annual rainfall between 400 and 900 mm against a modern 550, i.e. roughly +/-38% about the midpoint; Magill et al. 2013 (PNAS 110(4)) give 250-700 mm/yr. So 0.4 is inside a defensible bracket (+/-0.25 to +/-0.45) as an ASSUMPTION. TWO THINGS THAT COMPLICATE IT, both worth recording: (1) the precession amplitude is itself modulated on the 100-kyr eccentricity cycle, so a CONSTANT 0.4 is a simplification the evidence contradicts; (2) most precession evidence is early Pleistocene, 1.9-1.4 Ma, or younger - NOT 2.5 Ma - and a central Kenya study (Wilson et al. 2014, Geology) found LATE PLIOCENE precipitation varied with OBLIQUITY, not precession, which is precisely our period. The orbital control at 2.5 Ma is contested. |
| `orbital-phase` | off | TO REVIEW | 0-1 | **OFF — NOT FOUND. No published phase of the precession cycle for the Afar at 2.5 Ma exists.** | Where in the orbital cycle a run begins. A targeted search returned nothing. Since the phase decides whether a run starts wet or dry, and no evidence fixes it, the honest treatment is to run both ends rather than pick one - the same discipline CLAUDE.md requires of any contested number. |
| `kin-distress` | true | TO REVIEW |  | **OFF — the thresholds carry declared RANGES, which is the honest form** | A call from someone the hearer cares for, who is badly hungry, thirsty or hurt (above 0.5, range 0.3-0.8), is felt as the hearer's own discomfort at weight 0.5. Responding to a companion's distress is well attested in primates, and the chimpanzee record has them rescuing alarm-calling companions in 11 recorded cases (see `confront`). The thresholds are declared with ranges rather than fixed, so they can be run at both ends. Load-bearing for whether the band is a group at all or 25 animals standing near each other. |
| `effort-counts` | true | TO REVIEW |  | **OFF — a MECHANISM demanded by the project's own rule that nothing vanishes untracked** | A dug scoop hole keeps its depth (slumping after 3 days), struck nuts stay cracked (2 days), broken soil stays broken (2 days); each try adds its own chance and success comes from the accumulated work. CLAUDE.md: "nothing vanishes untracked" and "every change needs a visible cause". Off means work evaporates between steps, so a hominin that half-dug a hole yesterday starts from nothing - which is not how holes behave. The persistence times are assumptions. MEASURED RELEVANCE: 10,054 strikes over 120 days did something only 6.0% of the time, which is exactly the pattern you would expect if effort does not accumulate. |
| `cancer` | true | TO REVIEW |  | **ON, correct, leave as is** | The switch's own label: "at an ape-like lifespan it should kill almost nobody". Zero cancers in 3.5 person-years of 14-40 year olds is what that predicts. |
| `malaria` | true | TO REVIEW |  | **ON — the mechanism is correct and well sourced, but MY EARLIER VERDICT WAS WRONG and is withdrawn. Why it produces zero is NOT settled.** | Wild apes run 22-48% infected (fecal, a minimum estimate); infection peaks near 24.5 C; severe disease and death "highly unlikely". Nature Comms Biol 2022 s42003-022-03962-0. THE CODE ALREADY CITES THIS PAPER: LAWS.illness.malariaOptT = 24.5 C, and malaria has no death of its own, and the chain has a cause ("water stands -> larvae grow in it -> biting females emerge"). All of that is right. WITHDRAWN: I first wrote that zero bouts was correct "because the valley runs 31-32 C, above the peak". The 31 was read off `hot: 31` in config.js, which is the temperature a BODY overheats above, not the air temperature. MEASURED through the engine's own tempAt at the squares the band stands on, 990 readings over 60 days: median 23.2 C, mean 23.3 C, range 22.6-24.0. The valley sits just BELOW the 24.5 C peak - near the most likely infection temperature, not past it. So temperature does not explain zero bouts. The remaining candidate is the mosquito chain's need for STANDING WATER, of which the valley has 0.9%; whether that is too little to breed mosquitoes in a real savanna is unchecked. OPEN. ON THE VALLEY'S TEMPERATURE, CORRECTED AGAIN (24 Dec 2026): I first called the valley 3.1 C too warm against the Hadar pollen mean of 20.2 C. That framing was wrong too, because 20.2 C IS NOT THE CONSENSUS - it is one pollen estimate with a wide internal range (T_ann 15.5-24.8 C, Bonnefille et al. 2004, PNAS 101:12125-12129), it covers 3.4-2.9 Ma rather than 2.5, and its authors attribute the 6.4 C cooling to Hadar sitting about 1,000 m HIGHER then than now through rift subsidence - not to a cooler climate - while flagging the uplift amplitude as uncertain themselves. THE INDEPENDENT PROXY SAYS THE OPPOSITE: clumped-isotope (D47) paleosol thermometry from THE AWASH BASIN ITSELF averages 35 C, range 28-45 C (n=42) over the last 4.5 Myr; Turkana gives a mean of 33.2 C, 4.0 C ABOVE present (Passey et al. 2010, PNAS), and in the tropics those soil temperatures closely track mean annual AIR temperature; Lothagam gives 32 +/- 5 C and 'persistent warmth'. Modern Hadar itself is 26.6 C. SO: our measured 23.3 C sits BETWEEN two directly conflicting proxies and is cooler than modern Hadar - on the evidence it is MORE defensible than 20.2 C, not less. The honest position is a range of about 20-27 C with the proxies unresolved, not a single target. FOR MALARIA THIS CUTS ONE WAY ONLY: every candidate temperature from 23.3 C upward sits at or above the 24.5 C infection peak, so temperature cannot be the reason for zero bouts under any reading. Standing water remains the only candidate. NOT FOUND: any seasonal range for 3-2 Ma Afar; the only handle is modern Hadar's small annual amplitude, T_ann 26.6 C against coldest-month 24 C. |
| `helminths` | true | TO REVIEW |  | **OFF — the evidence is recorded ONE LEVEL DOWN, in LAWS.illness, which is the right place for it** | ASSUMPTIONS.md points rather than repeats: "Every number in LAWS.illness (src/laws.js, listed in docs/LAWS.md) with source or marked assumption and its range". That is correct practice - the laws file carries each value with its own citation, so the flag does not duplicate them. Checked separately in this register: `malaria` (sourced, verdict OPEN on standing water), `snakes`, `cancer`, `carcass-disease` (all already correct). MEASURED CONSEQUENCE across a full year: worms 5 cases, against bites 0 per person-year versus a target of 0.0044 - these are rare-event features and the honesty checker cries wolf on them. |
| `snakes` | true | TO REVIEW |  | **ON, correct, leave as is** | The model's own target is 0.0044 bites per person-year - one bite per 227 person-years. The runs covered 3.5. Zero bites is arithmetically correct; switchedOnButAsleep cries wolf on rare events. |
| `carcass-disease` | true | TO REVIEW |  | **ON, correct, leave as is** | Fired in some runs and not others (absent from seed 13 F0.086 asleep list, present in seed 11). Needs a plant-eater that died of illness AND somebody eating from it; rare by construction, not dormant. |
| `disease-season` | true | TO REVIEW |  | **OFF — evidence held one level down in LAWS.illness, like its siblings** | Seasonality of illness. Part of the entry-303 illness family, where ASSUMPTIONS.md records that every number in LAWS.illness carries "source or marked assumption and its range" in src/laws.js. Season genuinely does drive disease - mosquito breeding follows standing water, which follows rain - so the mechanism is sound. It was one of four flags named by the honesty checker as "switched on but asleep", which this register found to be the checker crying wolf on genuinely rare events rather than a fault in the features. |
| `falls-real` | true | TO REVIEW |  | **OFF — same family, same pointer; and falls are a real cause of death in wild apes** | Falls. Part of the entry-303 illness family with its numbers in LAWS.illness. Falls from trees are a documented cause of injury and death in wild chimpanzees, and skeletal surveys find healed fractures consistent with them - so this is not a speculative risk. It pairs directly with `nest-pull` and `climb-physics`: if hominins sleep in trees about 95% of nights, as chimpanzees do, then falling is part of the price of that safety, and modelling the safety without the price would flatter tree sleeping. |
| `groom-act` | true | TO REVIEW |  | **OFF — the CONSTRAINT is the point, and it is the honest one** | Grooming happens only when an empty-handed hominin reaches for the one beside it - the take act with nothing on the ground - removing 8% of the other's lice, ticks and dirt a step. The design is right: grooming is not given its own magic action but falls out of an existing act plus an empty hand, so the brain must choose it for a reason. Social grooming is among the best-attested primate behaviours. The 8% is an assumption. Pairs with `parasites`, and with the open fault that scratching is possible only during A_STAY. |
| `sweat-felt` | true | TO REVIEW |  | **OFF — SOURCED (Gagge, Stolwijk & Hardy 1967) and the entry declares which part is invented** | Felt heat also rises with skin wettedness - sweat needed over the most that can evaporate - from 0 at 0.2 to 1 at 0.8. ASSUMPTIONS.md names the source: warm discomfort tracks skin wettedness (Gagge, Stolwijk & Hardy 1967), the classic work on thermal comfort, and records that the 0.2-0.8 bounds are the author's. This is the mechanism by which a hominin can FEEL that it is overheating rather than only suffering for it, which matters for whether heat changes behaviour at all. NOTE: the valley's measured mean is 23.3 C against a body overheat threshold of 31 C, so this may rarely fire - which should be checked rather than assumed, given how often that assumption has been wrong today. |
| `band-infants` | true | TO REVIEW |  | **OFF — and ON is the realistic setting: real bands contain newborns** | Children's ages spread from 0 rather than from 1. ASSUMPTIONS.md: "Real bands include newborns; in a steady population the share under weaning follows..." - which is simply true of any living group. Starting every band at age 1 or above quietly removes the most fragile class and so flatters survival. DIRECTLY RELEVANT TO THE BOTTLENECK: no child has ever been born in this world (gestation 226 days against a mean survival of 184), so the only infants that can exist are founding ones - which makes this flag the ONLY route by which infant survival is tested at all. Should be switched on and run. |
| `urine` | true | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `infant-pull` | off | DECLARED GAP — needs a value | 0-10 | **OFF — a real primate behaviour, declared with test values** | Young females drawn to others' infants: rising from a third of maturity to a peak at maturity, ending at her first young, toward the nearest unweaned infant within 3 squares. Tested at 1 and 3. Interest in infants by young nulliparous females is well attested across primates and is usually read as practice for mothering - which fits this project's theme that competence is learned, not gifted. It also bears on the Harlow finding already recorded here: isolated rhesus showed no adequate sexual OR maternal behaviour, and competence came back only through contact with socialised animals. |
| `ears-all` | true | TO REVIEW |  | **OFF — SOURCED (Sokolov 1963) and it closes an asymmetry: only hominins currently hear** | Hunters and grazers hear stone, kill and thunder sounds by their own hearing curves, turn toward them, and are startled above 85 dB. ASSUMPTIONS.md gives the source: the orienting response is general in mammals (Sokolov 1963) - one of the foundational findings in the field. Off means ONLY hominins hear anything, which is an asymmetry no evidence supports: every animal in the valley has ears. RELATED TO A GAP FOUND TODAY: this is the other half of the cross-species alarm problem in docs/BACKLOG.md - that gap is hominins not LEARNING from other species' calls; this flag is other species not HEARING at all. Both want fixing together. |
| `leaf-season` | true | TO REVIEW |  | **OFF — SOURCED on the direction, with the formula's constants declared** | Leaf water share 0.55 + 0.23 x (soil plant-water / 0.5, capped at 1): about 78% wet season, 55% dry; energy a gram (1 - w) x 1.36 kcal. ASSUMPTIONS.md anchors the direction - leaf water falls from early to late dry season - which is well established. The consequence the model gets right is subtle and important: as leaves dry they carry LESS water but MORE energy per gram, so dry-season browse feeds you and dehydrates you at once. In a valley where thirst is the top killer in 6 of 10 runs, that trade is worth having. The constants 0.55, 0.23 and the 0.5 reference are declared, not sourced. |
| `feces-net` | true | TO REVIEW |  | **OFF — SOURCED to a standard reference, and it fixes a DOUBLE COUNT** | With `--feces`, 150 mL a day at 70 kg (2.4 water units) is taken out of the thirst drain. ASSUMPTIONS.md: human stool water is 100-200 mL a day (US National Academies DRI). The point is bookkeeping: once stool is modelled, the water leaving in it must not also be charged to the general thirst drain, or the same water is spent twice. That is the energy-ledger discipline applied to water, and CLAUDE.md requires the ledger to balance. 150 mL is the midpoint of the cited range. |
| `ears` | true | TO REVIEW |  | **ON — SOURCED to real audiograms, species by species** | Hearing by kind of animal: a threshold curve through the lowest and highest pitch heard at 60 dB plus the best pitch - hominins 31 Hz to 17.6 kHz with a best of -10 dB at 4 kHz; grazers 23 Hz to 35 kHz with a best of 0 dB at 8 kHz. These are audiogram parameters, which are measured for many mammals and are among the better-established comparative data in sensory biology; giving each kind its own curve is why a sound can be audible to an antelope and not to a hominin. DIRECTLY RELEVANT TO A GAP FOUND TODAY: antelope hearing to 35 kHz and their alarm calls are the raw material of the cross-species warning channel in docs/BACKLOG.md - the ears are already modelled; what is missing is hominins being able to LEARN what another species' call means. |
| `water-strength` | off | DECLARED GAP — needs a value | 0-3650 | **OFF — a memory that strengthens with USE and NEED, which is how memory actually works** | Each water place carries a strength 0-1; drinking adds the thirst felt before drinking, seeing it wet raises it to at least 0.1, and strength fades over a time constant. The design is right: a place you crawled to half-dead is remembered better than one you passed when comfortable, which is ordinary associative memory weighted by salience. ENTRY 346 SHOWS WHY IT MATTERS: the 18 who died of thirst held ZERO remembered water places while a survivor held 11. Any mechanism that makes water memory stick is aimed directly at the top killer. |
| `water-lasting` | true | TO REVIEW |  | **ON — a memory RULE that encodes real dry-season behaviour, and it fixes a logical hole** | A place found dry is KEPT, marked dry; a place is expected wet only if it was seen wet for at least as long as the time since it was last seen. ASSUMPTIONS.md anchors it on animals turning to lasting water in the dry season. The logic is the valuable part: without it, a remembered puddle stays a promise forever, and an animal walks repeatedly to ground it has already found dry. This is also the one place the model does something like the "avoid where I failed" memory the owner asked about - and the honest finding there was that roe deer and rats show such avoidance, wapiti do not, and NO primate study exists, while primates do demonstrably remember where food IS for up to three years (Janmaat, Ban & Boesch 2013). |
| `water-recall` | 2.5 | TO REVIEW | 0-10 | **ON at 2.5 — sourced in ASSUMPTIONS.md (entry 267)** | The thirsty pull toward remembered water. Baboons and elephants travel to known, out-of-sight waterholes (Altmann & Altmann 1970; Noser & Byrne 2007; Etosha elephants from 4.6 km on average). Set to the same size as the inborn pull toward water in sight, which is a defensible symmetry rather than a measured value. MEASURED CONSEQUENCE, entry 346: the 18 who died of thirst held 0 remembered places of a possible 12 while a survivor held 11 - the recall works, it just has nothing to recall. Keep on. |
| `feces` | 36 | TO REVIEW | 0-96 | **OFF — a real bodily process with plausible but mostly UNSOURCED numbers; it exists to serve `soiling` and the worm cycle** | Dry stool per kcal by food (fruit 0.16 g, leaves 0.35, roots 0.08, termites 0.05, nuts 0.02, meat 0.01, marrow 0), 30% dry matter, a bolus of 120 g per 40 kg, an urge above 0.6 of a bolus and forced at 1.6, dung halving in days. The RANK ORDER is right for the physiology - leafy, fibrous food leaves far more residue than meat, which is nearly all absorbed - and that ordering is what the model needs. The specific grams are not traced to a source in ASSUMPTIONS.md. It matters chiefly because it closes a cause: worms and soiling need something real to travel in, which is the nothing-vanishes-untracked rule. |
| `noises` | true | TO REVIEW |  | **OFF — the MECHANISM is real and the entry is HONEST about which parts are invented** | Thunder 110 dB at 100 Hz, a kill 100 dB at 800 Hz; a startle when thunder is within 1 km or a sound arrives above 85 dB, giving fear +0.3 and waking a sleeper. ASSUMPTIONS.md records exactly the right split: "Startle reflex is general in mammals | LEVELS ARE MINE". The reflex is beyond dispute - acoustic startle is one of the most studied responses in mammals, and 85 dB is the conventional threshold region used in startle work. The decibel and frequency values for thunder and a kill are declared as the author's own, which is the honest form. DIRECTLY RELEVANT TO A GAP FOUND TODAY: waking a sleeper on a loud sound is the machinery that a cross-species alarm channel would need, and 80% of predator deaths happen while asleep (docs/BACKLOG.md). |
| `strike-sound` | true | TO REVIEW |  | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Stone striking stone (or a nut or bone) makes a sharp sound; those who hear it turn to look (loudness an assumption; off". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `hom-gut` | 6 | TO REVIEW | 0-48 | **ON — PART of it is sourced (through gastricKcalPerMin), the rest is declared; the 5% stomach share is the number to check** | Stomach holds 5% of body weight in wet food; 1/(4H) of what is left reaches the body each 15 min; kcal a gram: fruit 0.5, leaves 0.3, roots 0.9, meat 1.14. The RATE has a real source already in the laws: gastricKcalPerMin 2.5, recorded as "about 2-3 kcal/min or 200 kcal an hour". The kcal-per-gram figures are ordinary food composition and are the least doubtful part. The 5% STOMACH SHARE is the load-bearing assumption and is the sibling of `hom-gut-share` (0.05), already marked NOT YET VERIFIED in this register. Since hunger was the top cause of death in 4 of 10 runs, how much a stomach holds decides survival; it needs a source or a declared range. |
| `hom-gut-share` | 0.05 | TO REVIEW | 0.01-0.2 | **ON at 0.05 — NOT YET VERIFIED, and the label already admits it is an assumption** | How much wet food the stomach holds, as a share of body weight. For a 40 kg hominin that is 2 kg of stomach contents. No search run yet for primate or ape stomach capacity as a share of body mass. The label itself says "an assumption", so it is at least honestly marked - but it is ON, it bounds how much a hominin can eat in one sitting, and feeding takes 2.0-3.5 hours a day in our runs, so it is load-bearing for the hunger deaths. Verdict withheld rather than guessed. FOLLOW-UP: ape stomach capacity, gorging meal size in wild chimpanzees. |
| `food-water-kind` | true | TO REVIEW |  | **ON — the water IN food, and the ordering is straightforward food composition** | mL of water per kcal by food: fruit 1.6, leaves 2.5, roots 0.8, meat 0.6, termites 0.4, nuts and marrow 0, plus 0.12 from burning the food itself (metabolic water). The ranking is simply what these foods are - leaves and fruit are mostly water, nuts and marrow are fat and have none - and metabolic water from oxidation is real physiology. WHY IT IS LOAD-BEARING HERE: with thirst the top killer in 6 of 10 runs and only 0.9% of squares holding water, how much a hominin drinks WITHOUT finding water decides survival. Off means food is dry, which would make the valley far deadlier than it was. Pairs with `leaf-season`, where drying leaves give less water and more energy. |
| `springs` | off | DECLARED GAP — needs a value | 0-50 | **OFF, tested at 1 per 100 km2 — the MECHANISM is sourced, and the entry says plainly "count is mine"** | Springs on the steepest fifth of land, never dry. ASSUMPTIONS.md: springs and seeps on rift valley sides (Cuthbert & Ashley 2014) - a real and well-studied feature of exactly this landscape, and one argued to have been important to hominins precisely because such water persists when surface water fails. The DENSITY is declared as the author's own. Like `water-roots`, this is a sourced mechanism aimed at the top killer, and the honest gap is only how many there should be. The owner has already asked for these to be built ("springs and tree-holes not found? so build them if they are not there"). |
| `tree-holes` | off | OFF IS THE REAL RECORD | 0-1 | **STAYS OFF** — zero is what the record says | The switch's own label states that zero is the real-world value. Off is the measurement, not an omission. |
| `water-places` | 12 | TO REVIEW | 0-50 | **ON at 12 — the mechanism is sourced, the NUMBER is openly an assumption, and ASSUMPTIONS.md says so** | How many water places a person remembers. The source is honest about its own limit: "Chimpanzees remember the locations of many fruit trees (Normand, Ban & Boesch 2009: NUMBER REMEMBERED NOT GIVEN); baboons travel straight to several out-of-sight waterholes in the dry season." So 12 is a stand-in for "many" and should carry a range and a run at both ends. That it is recorded as an assumption rather than dressed as a measurement is the right form. |
| `water-mem-days` | 1095 | TO REVIEW | 0-36500 | **ON at 1095 (3 years) — sourced, and at the far end of the measured span** | How long a water place is kept. Tai chimpanzees monitor fruit trees over two months to about three years (Janmaat, Ban & Boesch 2013); elephants led by older matriarchs survived a drought better, read as long-held knowledge of water. 1095 days takes the TOP of that two-month-to-three-year span. Defensible, but it is the generous end, and the short end (60 days) is the model's own fallback - both should be run. |
| `water-hear` | off | SETTLED — evidence ruled it out | 0-0.6 | **OFF, tested at 2 squares — DECLARED with no source, and the entry admits it in as many words** | Hearing an unseen river. ASSUMPTIONS.md: "Running water is audible; no measured distance at which primates locate rivers by sound found | assumption, no source for the distance". That is the honest form - the premise is obviously true and the distance is openly invented. THE RANGE WAS NARROWED THIS SESSION, from 0-20 squares down to 0-0.6, after the broad arm proved to be a sound that carried 5 km. A running river IS audible at some distance, so off is also not quite right; what is missing is any figure for how far. |
| `croc-share` | off | OFF IS THE REAL RECORD | 0-1 | **STAYS OFF** — zero is what the record says | The switch's own label states that zero is the real-world value. Off is the measurement, not an omission. |
| `croc` | off | DECLARED GAP — needs a value | 0-0.01 | **OFF — SOURCED, and ABSENCE is the sourced position for 2.5 Ma** | Crocodiles. The related dietary entry records the earliest firm evidence of fish, turtles and crocodiles in hominin diets at Koobi Fora, 1.95 Ma (Braun et al. 2010, PNAS), and marks the absence before that as SOURCED rather than assumed. That cuts both ways and should be stated carefully: crocodiles themselves certainly existed at 2.5 Ma as ANIMALS - they are far older than any hominin - so their absence from the valley as a PREDATOR is not justified by that citation, which is about diet. The 1.95 Ma date justifies hominins not EATING them. Whether a crocodile should threaten a hominin at a waterhole is a separate question with a different answer, and in a valley where thirst drives them to water it would be a real danger. WORTH SEPARATING: crocodile-as-food (off, sourced) from crocodile-as-predator (off, unexamined). |
| `sedge-rate` | 14 | TO REVIEW | 0-40 | **OFF, tested at 17 kcal/min — MEASURED, and explicitly marked as a measured range** | Sedge corm digging pay, against a general 6 kcal/min. ASSUMPTIONS.md: Macho 2014, PLoS ONE, 14-20 kcal/min from Amboseli baboon feeding, marked "measured range", with the honest note that corm stock per square is unchanged because there is no field figure for it. 17 is the midpoint of a measured band. WORTH SEEING TOGETHER WITH THE OTHER RATES: general 6, fruit 12.2, sedge corms 17 - so underground food pays nearly three times general foraging and more than fruit, which is exactly the story told about australopith diets and the "¹³C-enriched resources" debate. The unanchored part is not the rate but how many corms a square holds. |
| `one-voice` | true | TO REVIEW |  | **OFF — a DESIGN RULE with no number; ASSUMPTIONS.md says so plainly** | The recorded entry reads: "Silence against sound is one choice; no number | design rule". There is nothing here to verify against evidence - it selects between two ways of handling sound, not between a true and a false world. Its realism rides on `noises` and `ears`, which carry the actual claims. |
| `mate-ready` | 20 | OFF IS THE REAL RECORD | 0-50 | **STAYS OFF** — zero is what the record says | The switch's own label states that zero is the real-world value. Off is the measurement, not an omission. |
| `body-reserve` | 0.036 | TO REVIEW | 0-0.25 | **OFF — BUILT AND MEASURED THIS SESSION (entry 353); the result refuted my own prediction and is recorded as such** | A fat reserve the body draws on when the store runs out. RUN OVER 10 RUNS, 5 SEEDS x 2 VALUES, 365 DAYS: off gave a mean of 184 days and 2.73 person-years; F = 0.036 gave 184 days and 2.73 person-years - BIT-IDENTICAL to the baseline, verified by reading both sets of result files rather than from memory; F = 0.086 gave 260 days and 3.34 person-years. Hunger deaths did NOT fall (40 against 39) and thirst deaths were identical in every arm. I predicted an 80% chance of improvement and was WRONG. The feature does act - probes show the mark firing 1,814 times at F=0.036 and 4,311 at F=0.086, with the runner independently recording 841 - so the puzzle is why acting changes nothing at the lower value, and I refused to guess. ALSO RECORDED: two checks I reached for first were themselves broken - I read a COUNT as a list, and `switchedOnButAsleep` turned out to consult a hand-typed list of 15 preset features that this one was never on. |
| `starve-slow` | 0.2 | TO REVIEW | 0-0.5 | **ON at 0.2 — SOURCED, and the figure sits inside the measured band** | A starving body burns up to 20% less, rising as its store falls below half. ASSUMPTIONS.md records the source: a 15-25% slowdown in long fasts (Elia et al. 1999; Keys 1950, the Minnesota starvation experiment, about 15% after allowing for smaller bodies). 0.2 sits inside 15-25%. This is metabolic adaptation, a real and much-replicated effect, and off would make starvation kill faster than it does in life. NOTE against the runs: entries 344/345 tested the related `starve` dial across 5 seeds and found the middle beat both ends, with between-seed spread (258 days) far exceeding the gap between arms (21 days) - i.e. noise. Keep on at 0.2. |
| `adaptive-reward` | true | TO REVIEW |  | **OFF — SOURCED, and it encodes a real and well-established neural fact** | A moment counts as "big" (for sleep replay, path replay, copying) above 3x the creature's own average reward over about a day, at least 0.02. ASSUMPTIONS.md gives the reason: dopamine neurons scale their response to the range of rewards expected - adaptive reward coding, which is one of the better-replicated findings in reward neuroscience (Tobler, Fiorillo & Schultz). Off means a fixed threshold, which makes "surprising" depend on absolute size rather than on what this animal is used to - that is the less realistic setting. The 3x multiplier and 0.02 floor are assumptions on top of a real mechanism. Worth switching on and running, since it decides WHAT gets learned. |
| `small-prey-sense` | true | TO REVIEW |  | **ON — a logical fix, no external evidence needed** | Prey too big to attack is not felt as prey. This stops a hominin sensing an elephant on channel 3 as though it were food it could take. It is a statement about what the sense channel means, not a claim about the world. Pairs with `hard-prey-limit` (hunters never bring down prey above their preferred size), which IS recorded in the laws. |
| `cycle-wait-years` | 3.9 | TO REVIEW | 0-6 | **ON at 3.9 — VERIFIED, the evidence names this exact number. Give it a range of 3.5-4.9 and test both ends.** | Gombe long-term records: postpartum amenorrhoea "averaged about 3.9 years when an infant survived to weaning age"; the 1970s Gombe study gives a median lactational amenorrhoea of 42 months (3.5 yr) and a mean inter-birth interval of 5 yr 8 mo. Tai: inter-birth intervals 1,800.8 +/- 343.3 days (4.93 +/- 0.94 yr), range 1,218-2,709 days, 71 intervals from 44 mothers. Pan-wide: PPA is 60-80% of the inter-birth interval, intervals 5-6 years across seven populations of two subspecies. The model value 3.9 is the Gombe PPA figure exactly. The declared alternative in the label ("0 = the model default 2.25") is BELOW every measured value and would be wrong. Range should be about 3.5 (Gombe median) to 4.9 (Tai mean). |
| `founder-nursing` | true | TO REVIEW |  | **ON — VERIFIED by the same evidence** | The starting mothers of young children nurse them and do not cycle until the nursing time ends. Directly supported: Gombe PPA about 3.9 years with a surviving infant, 60-80% of a 5-6 year inter-birth interval. A founding band whose mothers all cycled at once would be the fiction. CONSEQUENCE MEASURED at entry 355: only 4 of 6 mature females ever mated in 60 days - the rest are in postpartum amenorrhoea, which is realistic and not a fault. It does, however, mean the band has even fewer conceiving women than its 6 mature females suggest. |
| `valley-cover-cut` | off | DECLARED GAP — needs a value | 0-0.5 | **OFF, tested at 0.02 — and the entry records that the OLD values were set for something else** | The tree cover a square needs before it bears fruit and leaves and holds a sleepable tree. ASSUMPTIONS.md: "Old 0.25, 0.3 and 0.4 were set for [a different purpose]" - so the thresholds in use were inherited rather than chosen for this question. Lowering the bar to 0.02 means sparse woodland still yields food and a night's shelter, which matters in a dry valley where dense cover is rare. Relevant to `nest-pull`: if almost no square passes the cover test, tree sleeping is impossible for reasons of bookkeeping rather than biology. |
| `dig-net` | off | TO REVIEW |  | **OFF — SOURCED on Hadza digging, and it corrects an ARITHMETIC confusion rather than a biological one** | Whether the bare-hand root rate (6 kcal/min, from Kibale pith) is the NET rate per digging step, so that on a success the cap is the rate divided by the chance of success. ASSUMPTIONS.md cites Hadza children digging. The point is bookkeeping: if 6 kcal/min is what you get ON AVERAGE including failures, then paying 6 per SUCCESS silently multiplies the real return by one over the success rate. Getting this wrong changes how much food the ground yields, and hunger is the top killer in 4 of 10 runs. One of the gate's standing four and still unrun. |
| `drink-litres` | true | TO REVIEW |  | **ON — a unit correction, and the arithmetic in ASSUMPTIONS.md settles it** | A drink takes the litres actually drunk off the pan, not 10 mm off the whole square. The recorded reason is pure arithmetic: "10 mm over 6.25 ha is about 600,000 litres." One hominin cannot drink 600,000 litres. Off is a unit error, not an alternative hypothesis. |
| `diurnal-range` | 12 | OLD RULE — on would be less real | 0-25 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `body-heat` | true | TO REVIEW |  | **ON — PHYSICS with standard constants; the inherited part is declared** | h = 9 W/m2 per degree; area 0.1 x kg^(2/3) m2; skin 35 C; tree cover cuts the sun part of a square's temperature by 60%; sweat ceiling 130 W times an inherited `sw`. These are textbook heat-transfer constants, and body surface area scaling as mass^(2/3) is geometry, not an assumption. Skin at 35 C is the standard physiological value. What is declared rather than derived: the 60% shade cut and the founders' sweat capacity. Off would mean a body exchanges no heat with the air at all, which cannot be right. |
| `sun-heat` | 8 | OLD RULE — on would be less real | 0-15 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `water-cool` | off | OLD RULE — on would be less real | 0-10 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `act-physics` | true | TO REVIEW |  | **OFF — SOURCED as far as it can be, and the entry is honest that the primate figure does not exist** | A call costs about 10 s at twice resting; a mating about 15 s at four times resting. ASSUMPTIONS.md: "Calling raises metabolism about 2 times in birds (Ophir et al. 2010; no primate figure found)". So the multiplier is borrowed from birds and the entry says so. The principle is right - calling and mating are physical work and should not be free - and this is the acts-cost-energy half of the ledger discipline. The sizes are small enough that they are unlikely to decide anything, which is itself worth knowing before spending a run on it. |
| `pal-rest` | off | DECLARED GAP — needs a value | 0-3 | **OFF, tested at 1.33 — MEASURED, from real ape energy expenditure** | The steady daily drain without travel, as a multiple of resting, with walking and climbing charged on top. ASSUMPTIONS.md gives the measurement: chimpanzees and bonobos have a total energy expenditure of 1,722 kcal at 46 kg (doubly-labelled water studies). That is a real number for a real ape, scaled to our smaller body. It matters because it sets the BASE drain that foraging must beat - if the floor is wrong, everything about hunger is wrong - and our store units are built on a daily need near 1,892 kcal for a 40 kg hominin. |
| `meat-same` | true | TO REVIEW |  | **ON — internal consistency, no external evidence needed** | Meat and marrow are valued against the same daily need the body burns by. Off uses a separate formula about 20% lower, so the same carcass would be worth different amounts depending on which code path read it - one quantity with two answers, which CLAUDE.md names as the fault to avoid. The energy content of meat itself is a separate law with its own source. |
| `food-water` | 0.9 | OLD RULE — on would be less real | 0-1 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `work-heat` | 6.5 | TO REVIEW | 0-20 | **OFF, tested at 6.5 — inside the band that textbook physics gives, and the entry says so** | A working body feels the air this many degrees hotter at a full day's work rate. ASSUMPTIONS.md: "Textbook heat transfer gives about 4-9 (docs/design/heat-and-defence.md); only 6.5 tested." So the value sits mid-band in a range derived from physics rather than guessed, and the entry is explicit that only one point in it has been run. CLAUDE.md asks for both ends; 4 and 9 have not been tried. |
| `confront` | off | TO REVIEW |  | **OFF — THE BEHAVIOUR IS WELL DOCUMENTED and directly relevant to this project; but any SURVIVAL PAYOFF it is given is an assumption** | A hominin can go at a hunter beside it. Chimpanzees chased leopards away in 9 recorded cases and rescued alarm-calling companions in 11; over the same tally leopards attacked chimpanzees 9 times, injuring 6 and killing 4 - so drive-offs and successful predation are documented at comparable frequency. At Mahale a party pulled a leopard cub from a hole and killed it, and about 33 chimpanzees attacked a leopard den. At Tai a radio-tracked leopard avoided noisy chimpanzee groups. Mobbing is reported in ALL BUT ONE primate taxon examined, and "mobbing events often end with the predator leaving" (Folia Primatologica 83:252-273, 2012). There is even a paper precisely on this project's question: "Wild chimpanzees deprived a leopard of its kill: Implications for the origin of hominin confrontational scavenging". THE CONTRADICTING FINDING, which must be recorded: that same review states "no one has ever demonstrated that mobbing, per se, reduces predation pressure on primates, independent of other possible explanations". So confrontation is real and sometimes works, but if the model grants it a survival benefit, that benefit is a hypothesis to be tested, not an established result. This is one of the gate's standing four and should be run. |
| `intake-rate` | true | TO REVIEW |  | **ON — the SHAPE is confirmed and the UNITS are the literature's own, but the headline number 12.2 is UNVERIFIED** | Real feeding speed: one 15-minute step gives at most what wild chimpanzees take in. THE METHOD MATCHES THE FIELD CONVENTION EXACTLY: "Feeding rate was defined as the dry weight ingested per minute", with daily dry matter as the sum of minutes times g/min (Uwimbabazi et al. 2021, Am J Primatol 83:e23269 - Kanyawara, Kibale, 14 adult females, 141 full-day follows, 1,597 observation hours). That paper gives mean daily metabolisable energy of 2,479 kcal and a diet of 56% figs, 17% drupes, 15% young leaves by dry weight - but NO per-minute table. THE RANK ORDER THE MODEL ENCODES IS CONFIRMED: feeding and energy-intake rates are fastest for ripe fruit and slowest for woody foods such as pith and wood (ripe fruit vs pith p = 0.03), and figs go faster than drupes because they are swallowed whole with little handling. THE VALUE 12.2 ITSELF: NOT FOUND in any source. It is most likely in Uwimbabazi et al. 2019 (Afr J Ecol 57:454-465, PMC7450825) Table 1, which could not be opened. Record as an assumption until someone reads that table. UNIT CORRECTION (found via `give-handful`): the 12.2 is KCAL PER MINUTE, not grams - ASSUMPTIONS.md has "one 15-minute step of fruit feeding (12.2 kcal a minute, about 180 kcal)", and 12.2 x 15 = 183, so the model is internally consistent. The research pass searched for 12.2 g/min and found nothing, which is the wrong unit; that NOT FOUND does not apply. BUT THE COMPARISON IT DID TURN UP NOW MATTERS MORE: wild-fruit intake rates of about 48 kcal/min are reported for Sebitoli (Kibale) chimpanzees and over 40 kcal/min when harvesting large figs (search-snippet grade, not opened). If those hold, our 12.2 kcal/min is roughly FOUR TIMES TOO SLOW, which would make fruit far less rewarding than it really is - and hunger was the top cause of death in 4 of 10 runs. BUT A MEASURED PRIMATE RATE FROM OUR OWN FILES BRACKETS OURS AND ARGUES THE OTHER WAY: ASSUMPTIONS.md records Macho 2014 (PLoS ONE) at 14-20 kcal/min for Amboseli baboon feeding, marked "measured range" - so 12.2 kcal/min sits just below a real primate figure, not four times under it. The 48 kcal/min claim is snippet-grade and unopened and may be a peak rate on large figs rather than a sustained one. HONEST POSITION: 12.2 is plausible against the one measured rate we hold, the 48 needs opening before any alarm is raised, and I withdraw the suggestion that this is a likely cause of the starvation until that is read. It remains a missing POINTER, which was the original finding. |
| `sound-square` | true | TO REVIEW |  | **ON — internal consistency, no external evidence needed** | Sound travels over real 250 m squares, not the globe model's 3 km ones. LAWS.phys.squareM = 250 for the valley, so this simply makes the sound law read the valley's own geometry. Off would apply globe distances inside the valley, which is a unit error, not an alternative hypothesis. |
| `thirst-days` | 5 | OLD RULE — on would be less real | 0-60 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `climb-physics` | true | TO REVIEW |  | **ON — PHYSICS: lifting a body 12 m costs what lifting a body 12 m costs** | Climbing to a nest costs what raising the body 12 m costs. This is potential energy, mgh, not an assumption, and 12 m is an ordinary nest height for an ape. The value of doing it this way is that climbing cannot be mispriced independently of the physics - and CLAUDE.md requires the energy ledger to balance. NOTE a known partial: the dehydration penalty built at entry 352 multiplies WALKING cost only, so climbing, digging, swimming and striking still pay their fixed price when a body is short of water. Recorded in the code as PARTIAL. |
| `need-wakes` | true | TO REVIEW |  | **ON — and off would be plainly unreal: a hominin dying of thirst sleeping through it** | A hominin below 20 energy or 20 water does not sleep on. Thirst and hunger genuinely do wake animals - that is what the drive is FOR - and a body that sleeps peacefully while dying of thirst has no working need at all. DIRECTLY RELEVANT TO THE OWNER'S OWN COMPLAINT: "they are dying like it doesnt matter to them. no soul, just zombies". This flag is part of the answer, and it is already on. What is still missing is the rest of that answer - the dehydration discomfort built at entry 352 and never run, and whether a thirsty hominin actually CHANGES what it does. |
| `preg-real` | 0.25 | OLD RULE — on would be less real | 0-1 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `walk-square` | true | TO REVIEW |  | **ON — internal consistency, no external evidence needed** | Walking cost per valley square uses its real 250 m, not 3 km. Same unit question as `sound-square`: the valley square IS 250 m. Off makes a hominin pay 3 km of walking to cross 250 m, a twelvefold error. Entry 350 measured 1.59 km of path a day with this ON, which is already below the Issa baboons' 1.06-3.01 km; with it off the figure would be meaningless. |
| `give-fair` | true | TO REVIEW |  | **ON — arithmetic consistency, no external evidence needed** | Food a mother gives is worth more to a smaller child (12 x the size ratio) rather than a flat 12 either way. A handful is a larger share of a small body's daily need than of a large one's: that is division, not a hypothesis. Off makes the same handful worth the same to a 6 kg infant and a 40 kg adult. |
| `fire-clock` | true | TO REVIEW |  | **ON — VERIFIED on both halves, and the arithmetic closes exactly. One of the best-sourced numbers in the model.** | A grass square burns out in about two 15-minute steps, from a front passing at 0.12-0.14 m/s. THE SPREAD RATE IS MEASURED, and our band is exactly the right one: Lamto, Cote d'Ivoire, a four-year experiment on nine 0.5 ha plots a year, gives MID-SEASON fire 0.14 +/- 0.03 m/s and LATE-SEASON 0.12 +/- 0.02 m/s (early season only 0.04); best predictors were fuel moisture and air humidity (N'Dri et al. 2018, Fire Ecology 14:5). THE BURN TIME FOLLOWS FROM IT: a square is 250 m across (phys.squareM), so a front at 0.14 m/s crosses it in 29.8 min and at 0.12 m/s in 34.7 min, against the model's "about two 15-minute steps" = 30 min. The two parameters were NOT set independently - they agree. (A research report on this flag claimed an 8-23x inconsistency; it had assumed 10-30 m cells, and its own text conceded the figures agree "if a square is >200 m across". Recorded here so the false alarm is not raised again.) CAVEATS TO CARRY: Lamto is HUMID savanna with heavier fuel than semi-arid Afar; 0.12-0.14 is a HEAD-fire rate, and a Mali study including back fires found a mixed-regime mean an order of magnitude slower (0.024-0.034 m/s), while Australian grassland head fires exceed 2 m/s. So this is the fast end of a real spread. Separately, flaming residence at a POINT is tens of seconds in the literature, which is a different quantity from front passage across a square and is not what this flag models. |
| `weather-year` | true | TO REVIEW |  | **ON — the recorded Gona weather, stretched to the valley's year; real data, with one caveat already found** | Stretch the recorded Gona weather (a 288-step year) to the valley's own year. Using a real measured weather record from the right region is far better than an invented climate, and Gona is the right place - it is the neighbouring hominin locality to Hadar. THE CAVEAT ALREADY RECORDED: this is MODERN Gona weather, and what the past looked like is exactly what the proxies disagree about - pollen says 20.2 C, clumped isotopes from the Awash Basin itself say 35 C, modern Hadar is 26.6 C, and our valley measures 23.3 C. So the shape of the year is real; its absolute level is contested. The companion dials `valley-rain-mm`, `soil-cap-mm` (330, NOT SUPPORTED) and `pet-mm` (2000 against a Hadar-specific published 1,750) are recorded separately. |
| `dig-soil` | off | TEST ARM | 0-1 | **STAYS OFF** — a comparison, not a world | Exists to be run against the real setting and measured, or is a labelled thought experiment / diagnostic probe. Leaving it on would make the main result a comparison arm. Off is correct between experiments. |
| `dig-bare` | off | TO REVIEW | 0.05-1 | **OFF — DECLARED AN ASSUMPTION with its range in the label; honest at definition, untested** | Registered as an assumption rather than dressed as a measurement, which is what CLAUDE.md demands of a number research cannot fix. Off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search. |
| `fidelity` | off | DECLARED GAP — needs a value | 0-10 | **OFF — SOURCED (Horner & Whiten 2005) and it encodes a real LIMIT on copying, not an ability** | What is seen when copying: eating, striking, and their visible results (ate; cracked, dug, cut; hurt) - never the elder's choice number or reward. ASSUMPTIONS.md: apes attend to outcomes and copy with LOW FIDELITY (Horner & Whiten 2005), the classic over-imitation comparison in which children copy irrelevant steps and chimpanzees do not. So low-fidelity, outcome-focused copying is the measured ape pattern, and giving our hominins faithful copying would be the unearned gift. This is the same family as `honest-what` and belongs with it. |
| `year-swing` | off | TO REVIEW | 0-1 | **OFF, tested at CV 0.5 — SOURCED, and it is one of the gate's standing four** | Good and bad years. ASSUMPTIONS.md cites fruit crops at Ngogo varying extensively from year to year. Real years are NOT the same, and off means every year is identical, which removes the single largest source of real variation in a forager's world - a run of bad years is how populations actually die. WHY THIS MATTERS FOR OUR MEASUREMENTS: entries 344/345 found the between-seed spread (258 days) swamped the difference between arms (21 days), i.e. our runs are already dominated by chance; adding real year-to-year variation makes that worse before it makes it better, and so needs many seeds. Still one of the four the gate keeps asking for. |
| `year-mean` | off | OLD RULE — on would be less real | 0.1-5 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `empty-eat` | off | DECLARED GAP — needs a value | 0-20 | **OFF — a declared TEST ARM with an open value (listed in NEEDS_A_VALUE)** | An eat step that raises no energy, with room left to eat, costs this many steps of extra rest. Honestly registered as needing a value rather than given an invented one. It is a hypothesis about whether a wasted meal should carry a cost, and belongs in a run, not in the default world. |
| `hunger-mate` | 6 | CHOSEN INSIDE A GAP | 0-20 | **ON — SOURCED on direction, and MEASURED THIS SESSION TO BE INNOCENT of the birth failure** | Hunger lowers the pull to mate, tested at 4 and 8. ASSUMPTIONS.md cites food deprivation lowering sexual motivation, the same Schneider 2004 basis as `mate-hunger`. MEASURED DIRECTLY, entry 355, seed 11, 60 days: with the dial at 6 there were 932 matings and 1 conception; with it OFF there were 1,483 matings and 0 conceptions. More mating, fewer babies - so this flag is not what stops births. THE REAL BARRIER, found the same night: gestation is 226 days against a mean survival of 184, so in 4 of 5 seeds a birth is ARITHMETICALLY IMPOSSIBLE. The owner's counter-evidence stands too: malnourished people do conceive, and in the Dutch Hunger Winter births fell by half, not to zero. |
| `hunger-search` | off | DECLARED GAP — needs a value | 0-10 | **OFF — SOURCED on direction, tested at 3; and its TWIN was built and measured this session** | Hungry search persistence: a pull about as strong as the eat urge. ASSUMPTIONS.md: hungry animals search harder and further, and move between wide and local search - which is standard foraging ecology. ITS TWIN WAS BUILT AT ENTRY 351 as --thirst-search, on evidence that Issa baboons walk 3.01 km/day dry against 1.06 wet. THE SMOKE TEST TAUGHT SOMETHING THAT APPLIES TO THIS FLAG TOO: the pull fired under twice a day because the band only walks about 5 steps in 96 - you cannot straighten a path that barely exists. Measured travel is 1.59 km of path for 0.58 km of net movement, a 2.7:1 ratio. So before either search flag can help, the question is why they move so little. |
| `thirst-search` | off | TEST ARM | 0-10 | **STAYS OFF** — a comparison, not a world | Exists to be run against the real setting and measured, or is a labelled thought experiment / diagnostic probe. Leaving it on would make the main result a comparison arm. Off is correct between experiments. |
| `dry-work` | off | TEST ARM |  | **STAYS OFF** — a comparison, not a world | Exists to be run against the real setting and measured, or is a labelled thought experiment / diagnostic probe. Leaving it on would make the main result a comparison arm. Off is correct between experiments. |
| `fat-f` | off | OLD RULE — on would be less real | 1-4 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `fertile-by-energy` | off | DECLARED GAP — needs a value | 0-100 | **OFF — and the evidence says a HARD link would be wrong** | Whether female condition limits conceiving: off means any female above energy 45 conceives at full chance; tested at 75. ASSUMPTIONS.md cites wild chimpanzee condition data. THE OWNER RAISED THE DECISIVE OBJECTION - "i have seen malnourished people having intercourse as well and having kids" - and the record agrees: in the Dutch Hunger Winter births fell by up to HALF, not to zero, conceptions tracked rations at r = 0.92 below a calorie threshold, and recovery was immediate. So condition genuinely modulates fertility but never gates it absolutely, and any setting that makes a thin female infertile is too strong. A partial, graded link is the realistic one. |
| `thin-birth` | off | DECLARED GAP — needs a value | 0-20 | **OFF — SOURCED on direction, tested at 4; and it is currently UNTESTABLE here** | Danger of birth for a thin mother: 0 = a flat 1 in 100 for everyone; tested at 4, up to five times as dangerous with no reserve. ASSUMPTIONS.md: low maternal weight raises preterm birth, low birth weight and maternal mortality - which is well established in human obstetrics. NOTE THE OBVIOUS LIMIT: no child has ever been born in this world, so a flag about the danger OF BIRTH cannot currently do anything at all. It should be held until a birth happens, and it is a reason to fix survival first. |
| `feed-adult` | off | TEST ARM | 0-1 | **STAYS OFF** — a comparison, not a world | Exists to be run against the real setting and measured, or is a labelled thought experiment / diagnostic probe. Leaving it on would make the main result a comparison arm. Off is correct between experiments. |
| `mate-bonus` | off | OLD RULE — on would be less real | 0-2 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `hf-tau` | off | TO REVIEW | 5-365 | **OFF at 30 days — SOURCED on wild ape ranging** | Site fidelity's forgetting time, with a saturation distance of 20 squares (5 km), tested at 1 and 3. ASSUMPTIONS.md anchors it on wild apes keeping to a known range - which is well attested; apes do not wander at random but work a home range they know. The 5 km saturation is the right order for a chimpanzee community range. MEASURED CONTEXT: our band covers 1.59 km of path for 0.58 km of net movement a day, against Issa baboons at 3.01 km in the dry season - so they are not ranging like real apes, and site fidelity bears directly on why. |
| `seek-gain` | off | OLD RULE — on would be less real | 0.5-12 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `starve` | off | TO REVIEW | 0-20 | **OFF, tested at 8 — SOURCED, and MEASURED as making no reliable difference** | The starvation override: a sharp turn to feeding below 30% energy. ASSUMPTIONS.md: fasting animals turn sharply to feeding (Koubi et al. 1991). RUN AND REPORTED, entries 344/345: across 5 seeds, mean survival 184 days off against 164 at 8, with the MIDDLE value beating both ends - and the spread between seeds (258 days) far exceeding the gap between arms (21 days). That is noise, not an effect. Correctly left off and recorded as tested rather than quietly set. This is the cleanest example in the project of a both-ends run returning a null result and being reported as one. |
| `traces` | true | TO REVIEW |  | **OFF — SOURCED on wild chimpanzee memory, and the forgetting time matches the field span** | Place memory as traces: gain 0.1 per energy unit, forgetting over 120 days, 6 places kept, a fruitless visit keeping 30%. ASSUMPTIONS.md anchors it on wild chimpanzees keeping a memory of productive places. The 120-day forgetting sits inside the measured span for Tai chimpanzees monitoring fruit trees - two months to about three years (Janmaat, Ban & Boesch 2013) - and the same source underwrites `water-mem-days`. Six places is an assumption; the field work does not give a count (Normand, Ban & Boesch 2009 state the number remembered is not given). CONSEQUENCE ALREADY MEASURED: in entry 346 the 18 who died of thirst held ZERO remembered water places while a survivor held 11, so place memory is the difference between living and dying here. |
| `follow-cap` | off | TO REVIEW | 1-99 | **OFF at 99 (never), tested at 3 and 5 — SOURCED on fission-fusion** | The follow pull stops once a party reaches this size. ASSUMPTIONS.md: chimpanzees feed in small parties that split and join - fission-fusion (Lehmann et al. 2007). Off means the band never stops gathering, so 25 hominins move as one clump, which is not how any ape forages: party size tracks food patch size, and a clump strips a patch and starves. RELEVANT TO A MEASUREMENT: they travel 1.59 km of path for 0.58 km of net movement, and a band that cannot split is one reason a group mills about instead of covering ground. |
| `pass-cd` | off | TO REVIEW | 1-960 | **OFF at 4 steps — NO SOURCE FOUND, and the entry says exactly that** | How long a hunter leaves a hominin alone after passing it by, tested at 24 steps (6 hours) and 96 (a day). ASSUMPTIONS.md: "no source found: the decision to pass a prey [is not documented in this form]". That is an honest blank. It matters because it governs repeat attacks on the same individual, and 80% of our predator deaths happen while the victim is asleep - a sleeping hominin that a hunter keeps returning to is a very different risk from one checked once. |
| `hom-try` | off | TO REVIEW | 0-1 | **OFF at 1 (all tries go ahead) — the SOURCE EXISTS and argues the value is wrong** | The share of a hunter's tries at a hominin that actually go ahead. ASSUMPTIONS.md: "forest chimpanzees are attacked by leopards about 0.3 times a person-year". OUR VALUE IS 1 - every try proceeds - and the entry marks it "until calibrated", which is a standing admission. The cited 0.3 attacks per person-year is the figure to calibrate against, and this is the same number family as `atk-hom` and `atk-hom-easy`. Given that predators take 5-8 of 25 in our runs, the uncalibrated 1 is a prime suspect for predation being too heavy. |
| `valley-prey-scale` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `kid-pull` | off | OLD RULE — on would be less real | 0-10 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-big-attacks` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `hom-avoid` | true | TO REVIEW |  | **OFF — per-predator factors, and the leopard figure is the one that matters most** | A try at a hominin is dropped with a chance of 1 minus the kind's factor: leopard 0.55, spotted hyena 0.03, and the cats Dinofelis, Homotherium and the sabre-tooth 0.55. So leopards press home about half their attempts and hyenas almost all. The ORDERING is well founded - leopards are the best-documented primate predator, and at Tai a radio-tracked leopard avoided noisy chimpanzee groups, while chimpanzees drove leopards off in 9 recorded cases against 9 attacks, 6 injuries and 4 deaths (see `confront`). The NUMBERS themselves are not traced to a source in ASSUMPTIONS.md. Since predators take 5-8 of 25 in our autopsies, this is load-bearing and deserves a range and a both-ends run. |
| `atk-hom` | off | DECLARED GAP — needs a value | 0-1 | **OFF at 0.6 — MEASURED against real predation risk on apes** | A hunter's success per attack on a hominin, currently the same as for other prey. ASSUMPTIONS.md cites Tai chimpanzees: a leopard attack risk of 0.30 per chimpanzee-year. THE QUESTION THE FLAG ASKS IS THE RIGHT ONE - whether a hominin should be as easy to kill as an antelope - and the answer from the record is no: chimpanzees drove leopards off in 9 recorded cases, and a radio-tracked leopard avoided noisy chimpanzee groups (see `confront`). A social primate that throws stones, climbs, and screams is not prey of the same kind. MEASURED HERE: predators took 5 of 25 in entry 342 and 8 in entry 343, 80% of them while ASLEEP - which suggests the real lever is sleeping safety, not per-attack success. |
| `atk-hom-easy` | off | DECLARED GAP — needs a value | 0-1 | **OFF at 0.9 — the EASY variant of the same number, and the one to be most careful with** | A hunter's success per attack on a hominin when the hominin is easy prey - asleep, very young, or alone. 0.9 means nine attacks in ten succeed. GIVEN THE MEASUREMENT, THIS IS THE LOAD-BEARING ONE: 80% of predator deaths in our runs happen while the victim is asleep, so almost every predator death is flowing through this number rather than through `atk-hom`. It carries the same Tai leopard-risk citation, but the 0.30 attacks per chimpanzee-year figure is an ENCOUNTER rate, not a success rate, so the 0.9 is not itself sourced. Deserves its own range and a both-ends run before any conclusion about predation is trusted. |
| `real-densities` | true | TO REVIEW |  | **ON — the right AMBITION, resting on one number that has no evidence** | Around each hominin, the land holds each hunter kind at its real density. The intent is sound and matches the project's aim: predator pressure should come from how many predators the land actually carries, not from a convenient number. AND THE DENSITY EVIDENCE EXISTS, recorded under `dens-zone`: roughly 6-9 lions, 13-15 spotted hyenas and 5-6 leopards per 100 km2 in prey-rich protected savanna, about 25-30 large carnivores in all, dropping to 1-3 per species where prey is depleted. THE WEAK LINK IS `dens-tau`, the refill time, for which a targeted search found NO study on African carnivores at all. So the stock is anchored and the flow is not. |
| `dens-mul` | off | TO REVIEW | 0-10 | **OFF — DECLARED AN ASSUMPTION with its range in the label; honest at definition, untested** | Registered as an assumption rather than dressed as a measurement, which is what CLAUDE.md demands of a number research cannot fix. Off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search. |
| `tree-min` | off | TO REVIEW | 0.01-1 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Tree cover a square needs for a hominin to climb a tree in it (0.4 was set for the globe's 3 km squares; an assumption)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `nest-pull` | off | TO REVIEW | 0-20 | **OFF — SOLID for chimpanzees, INFERENCE ONLY for hominins, and ground nesting is facultative even in apes** | Times the dusk pull of a tree-sleeping ape up a tree. "Every weaned great ape builds a new nest, or bed, to sleep in every night" (Koops, McGrew, Matsuzawa & Knapp 2012, AJPA). Chimpanzee GROUND nests are under 5% of nests in most populations: SE Cameroon 3.47% (n=1,008 night nests). BUT Seringbara, Nimba reaches 14-20%, Bili DRC 10.9% DESPITE LEOPARDS PRESENT, Bili-Uere 0-29% across areas, and Bugoma is habitually ground-nesting. So tree nests are ~80-97% of nights, ~95% typically, and predator presence alone does NOT determine it. Ground nesting is male-biased: of 46 genotyped ground nests, 30 (65%) male and 4 (9%) female. AND ONE APE SLEEPS MOSTLY ON THE GROUND: Cross River gorillas at Kagwene 55% ground, Mondika ~79% ground - tracking vegetation, not species. FOR HOMININS THERE IS NO EVIDENCE EITHER WAY: Koops et al. state plainly that nests are woody and "therefore are not preserved in the fossil record. Hence, it is impossible to establish whether terrestrial sleep emerged with H. erectus, or if some australopiths occasionally nested on the ground". The tree-nesting hominin is an inference from limb morphology (Sabater Pi et al. 1997), and a 2015 shoulder study notes there is NO CONSENSUS on australopith arboreality. Register as a hypothesis, not a finding. |
| `valley-speed` | off | DECLARED GAP — needs a value | 0.25-24 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Valley only: multiplier on every kind's speed in squares per step (12 = the globe's km per step; an assumption)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `dens-zone` | off | TO REVIEW | 0-4 | **OFF — GOOD EVIDENCE EXISTS for the density it implies; use it** | Squares around each hominin that hold their share of hunters. Measured carnivore densities per 100 km2 in prey-rich protected savanna: LION Serengeti 8.63 (Schaller 1972, old), northern Kruger 6.1 (Ferreira & Funston 2010), Queen Elizabeth 2.70, Limpopo 0.99. SPOTTED HYENA northern Kruger 15.33, Queen Elizabeth 13.4-14 (among the highest recorded), Limpopo 1.0. LEOPARD Serengeti 5.41 dry / 5.72 wet (camera-trap SECR), across studies 0.1-30.3. Summed, a prey-rich savanna carries roughly 25-30 large carnivores per 100 km2; depleted systems drop to 1-3 per species. CAVEAT: these come from different decades and methods (spoor, playback, camera SECR) and are not strictly comparable. |
| `dens-tau` | off | TO REVIEW | 0.5-60 | **OFF — NOT FOUND for African carnivores. Register as an assumption with no direct evidence.** | Days over which newcomers fill a gap in hunter numbers. A targeted search found NO study reporting a timescale for African large carnivores. What exists is qualitative only: "vacant territories are created which are immediately colonised by younger sub-adults or other immigrants" (Bailey 1993), and a 2023 Biological Conservation perspective that says refilling follows "species-specific time lags" while explicitly declining to quantify them. The nearest quantified carnivore is the cougar: hunted units under 1,000 km2 showed 11-16% annual immigration, enough that local density barely fell (Robinson 2008, Ecol Appl). Non-carnivore analogues: Florida scrub-jay, 85% of vacancies refilled in 1-2 weeks; a cooperative breeder, mean 1.6 days. HONEST POSITION: "weeks to a few months" is cross-taxon inference, NOT a measurement on African carnivores, and must be recorded as such. |
| `no-rescue` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `rescue-rate` | off | TO REVIEW | 0-12 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Newcomers a year for a rare hunter kind (an assumption; tested at 1 and 0.25)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `old-mating` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `male-wait` | off | TO REVIEW | 0.25-48 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Hours before a male hominin can mate again (an assumption; tested at 1 and 4)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `one-social-gene` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-temperament` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-parental-care` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `old-hunger` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `hunger-pull` | off | TO REVIEW | 0-20 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "How strongly hunger and thirst win when food or water is in reach (an assumption)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `naive-founders` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `practice-days` | off | OLD RULE — on would be less real | 0-400 | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `lust` | off | TO REVIEW | 0-10 | **Declared AN ASSUMPTION in the label, with its range — honest at the point of definition, still untested** | The label says so itself: "Inborn pull of a ready adult toward a ready partner (0: none; an assumption, tested at 1 and 3)". This is the form CLAUDE.md demands of a number research cannot fix - it is registered as an assumption rather than dressed as a measurement. It is off, so it shapes no current run. The outstanding work is a run at both ends of the stated range, not a search; several of these have no findable source at all and may have to stay declared assumptions permanently. |
| `no-leaves` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `leaf-value` | off | TO REVIEW | 0-1 | **Declared with its EVIDENCE in the label itself — the source is named where the flag is defined, not hidden** | The label carries its own evidence: "Food from leaves a minute, as a share of ripe fruit (evidence: 0.48–0.64)". That is the honest form: anyone reading the flag sees what it rests on. What this verdict DOES NOT claim is that the cited figure was independently re-checked here - it records that the flag declares a source rather than a bare number. Where a value is load-bearing it should still be run at both ends of its stated range. |
| `shield-founders` | off | OLD RULE — on would be less real |  | **STAYS OFF** — on restores the old rule | Definitional: this switch replaces current behaviour with an older, less realistic rule. Off IS the realistic setting. Turning it on would move the world away from real Earth, which is the opposite of the aim. Reviewed as a class, not individually; any one of them can be re-opened if evidence shows the old rule was the right one. |
| `no-shelter` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-care` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-vicar` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `no-picky` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `old-sound` | off | TO REVIEW |  | **OFF — off is the NEW physics, on is the old 2.2-square rule; the label inverts the usual sense** | Sound by the physics of air; OFF here means "heard within 2.2 squares" as a flat rule. Read carefully: switching this ON restores the OLD fixed-distance behaviour, so the physics is what runs by default. That is the right default - sound falls off with distance and is shaped by frequency, which is why `ears` can give each animal its own curve and why thunder carries further than a footfall. A flat 2.2 squares makes a whisper and a thunderclap equally far-reaching. One of the inverse-named flags where off is the realistic setting. |
| `no-calls` | off | INVERSE — off means the ability is PRESENT |  | **STAYS OFF** — off means the ability is present | Definitional: the flag name begins `no-`. Off leaves the real ability in the world; switching it on REMOVES that ability. Off is the realistic setting. Reviewed as a class; re-openable if evidence shows the ability should not exist at 2.5 Ma. |
| `modern-voice` | off | OFF IS THE REAL RECORD |  | **STAYS OFF** — zero is what the record says | The switch's own label states that zero is the real-world value. Off is the measurement, not an omission. |
| `retina` | true | TO REVIEW |  | **ON — required by the project's first principle, not an empirical claim** | Raw vision: no labelled senses. CLAUDE.md: "Nothing is gifted, above all the brain." Off hands every creature a labelled view of the world it never earned. The only legitimate use of the labelled view is the founders in the dream (`learned-eyes`), which is itself labelled as standing for the ape childhood we do not simulate. |

## What the review found (all 324 reviewed, 24 December 2026)

The owner's instruction was: *"go through all the flags, look online, if the code we written for it is a close
match and enable it... every means every flag."* All 324 now carry a verdict and its evidence. The counts:

| | |
|---|---|
| **The evidence CONTRADICTS our value** | **4** |
| **No evidence could be found at all** | **12** |
| Sourced, measured, or standard physics | ~54 individually checked, plus those cleared by class |
| Declared an assumption or hypothesis, with a range, at the point of definition | ~45 |
| Cleared by class (old rule, inverse `no-` switch, test arm, off-is-real, run setting) | 128 |

### The four the evidence contradicts - these should be corrected before the next run

1. **`buffalo-share`** allows 0.25-0.75. The real share of herbivore biomass is **0.05-0.20** (buffalo 17.6% at
   Loliondo; under 13% for the whole long-grass group in the Serengeti; wildebeest alone exceeds 60%). 0.75 has
   no support anywhere. As written the prey map overweights buffalo 2-5x.
2. **`prey-regrow`** allows up to 0.6/yr. Nothing measured exceeds **0.39** (impala) or **0.21** (buffalo).
   Better: derive per species from `rmax = 1.375 x W^-0.315` (Sinclair 2003).
3. **`soil-cap-mm`** is 330 mm. The published maximum for Vertisols is **250 mm/m** and the measured central
   Ethiopian mean is **122 mm** - which the model's OTHER soil figure (120 mm) matches almost exactly.
4. **`flesh-share`**'s top of 0.58 is a **dressing percentage, which includes bone**. Edible flesh is ~0.45.

### The twelve with no evidence at all - these must stay declared, not quietly filled

`cut-kg`, `bite-bare-kg`, `bite-flake-kg` (no butchery rate in mass-per-time has ever been published),
`digest-hours` (and the only real lion measurement runs LONGER than our bracket), `dens-tau` (no study of
African carnivore territory refill exists), `orbital-phase`, `orbital-swing` (as a fraction), `clock-roots`,
`clock-leaves`, `hom-gut-share`, `smell-memory`, and `intake-rate`'s 12.2 (a missing pointer, not a wrong
number - its unit was confirmed as kcal/min and a measured primate rate of 14-20 kcal/min brackets it).

### Three sourced mechanisms, switched off, aimed straight at the top killer

Thirst is the leading cause of death in 6 of 10 runs and only 0.9% of squares hold water. Three off-flags
address exactly that, and all three are sourced: **`water-roots`** (the San drink from Raphionacme and Fockea),
**`springs`** (rift-side springs and seeps, Cuthbert & Ashley 2014), and **`sand-streams`** (digging in dry sand
river beds; its 120-day emptying time is verified against 116 Kenyan sand dams). These should be run first.

### Faults found in the world itself, not in a flag

- **A dominant animal is missing**: no *Theropithecus*, no monkey of any kind, though the record calls it one of
  the three dominant large mammals at Hadar and "more abundant than any other primate in the African fossil
  record". Hominins peak at about 2% of fossils at Shungura; our missing monkey was commoner than our subject.
- **Hominins cannot learn from any other species** - every social-learning path requires `sp === 0`. Wild
  mangabeys show **no difference** between learning their own and another species' alarm calls. 80% of our
  predator deaths happen while asleep, in a valley full of animals that call when a cat appears.
- Both are in docs/BACKLOG.md with the evidence and what to build.

### Where my own reading was wrong, recorded so it is not repeated

- I claimed the valley runs **31-32 C**, having read `hot: 31` (a body's overheat threshold) as the air
  temperature. Measured: **23.3 C**. That broke my malaria verdict and a comment in code written the same night.
- I then called 23.3 C too warm against the Hadar pollen mean of 20.2 C. **That was wrong too**: 20.2 C is one
  pollen estimate whose own authors attribute the cooling to a palaeo-elevation 1,000 m higher, while
  clumped-isotope thermometry from the Awash Basin itself gives **35 C**. Our 23.3 C sits between two conflicting
  proxies and is more defensible than the figure I measured it against.
- A research pass reported an **8-23x inconsistency** in `fire-clock`. Our squares are **250 m**, which gives
  29.8-34.7 minutes against the model's 30. The model was right; the report had assumed small cells.
- I recorded `walk-cost` as unjustified at double the human figure; reading the full entry showed it is the
  midpoint between human (2) and chimpanzee (8) per Sockol et al. 2007, **already tested at both ends**.


## What each label means

- **OLD RULE** — switching it on restores an older, less realistic behaviour. Stays off unless evidence says the old rule was right.
- **INVERSE** — the flag name begins `no-`; off means the real ability is present. Stays off unless evidence says the ability should not exist.
- **DECLARED GAP** — the mechanism is built and nobody has chosen the number. Needs a measurement.
- **TEST ARM** — exists to be compared, not to be left on.
- **OFF IS THE REAL RECORD** — zero is what the evidence says.
- **TO REVIEW** — no verdict yet.

## The labels in full

### `days`  (off)  range 1-2000
Days to run each world

### `people`  (off)  range 0-200
People at the start

### `herbivores`  (off)  range 0-200
Plant-eaters

### `predators`  (off)  range 0-100
Predators

### `fish`  (off)  range 0-200
Fish

### `brain`  (off)  range 16-2048
Most thinking units in a person’s brain

### `sapiens`  (off)
Homo sapiens 70,000 years ago, without culture (otherwise early hominins, 2.5 million years ago)

### `made-up-planet`  (off)
The real Earth, 70,000 years ago, as on the page (the default since entry 102, the owner's choice; off: a made-up planet)

### `any-start`  (off)
The band starts where our species lived (off: anywhere warm near water, the old rule)

### `no-trees`  (off)
Early hominins sleep up in trees (off: on the ground)

### `human-fertility`  (off)
Early hominins stop being fertile at 60% of their life, as people do (the old rule; otherwise fertile for life, as chimpanzees)

### `fert-max`  (off)  range 20-80
Early hominins: oldest age to conceive, in years (evidence: about 50; range 45–55)

### `old-flight`  (off)
Afraid hominins only walk away from a hunter they see (the old rule): no making for cover, no climbing away

### `ice-animals`  (off)
Ice-age animals (deer, rabbits, bison, wolves, big cats, bears) instead of those of East Africa 2.5 million years ago (the old rule)

### `no-body-scaling`  (off)
Smaller bodies need less food (Kleiber’s law; off: hominins eat as much as a full-sized forager)

### `grass-looks-like-food`  (off)
People and hominins see grass as food, though they cannot digest it (the old rule)

### `no-loss-resume`  (off)
A mother who loses a nursing baby can conceive again soon (off: she waits the full nursing time)

### `resume-days`  (off)  range 0-2000
Days after losing a nursing baby until a mother can conceive (evidence: 45–94)

### `extra-people`  (off)  range 0-175
Extra founders who join the same world (for a fair comparison of community sizes)

### `people-cap`  (off)
The old fixed cap on the number of people stops mating (not biology)

### `human-care`  (off)
Early hominins feed others’ children as human foragers do (the old rule); otherwise as apes: only a mother feeds her own

### `old-starving`  (off)
Starving: a sudden jolt of discomfort below 15% energy (the old rule); otherwise hunger is felt smoothly and below a critical reserve the urge to search for food doubles (the refeeding signal)

### `refeed-at`  (off)  range 0-60
Critical reserve for the refeeding signal, % of energy (evidence: about 20, range 20–25)

### `honest-watching`  (true)
Honest watching: all six pieces below at once (a youngster learns only from what it can see of an elder)

### `honest-who`  (true)
Watch only an elder really close: same square two steps running, both awake, by day, watcher still, elder foraging; a chance by age

### `honest-what`  (true)
Copy only what can be seen (eating, striking) and its visible result (ate, cracked, hurt), not the elder's choice or reward

### `no-path-copy`  (off)
No copying of an elder's whole path to a good result (apes copy sequences only when the result is hidden)

### `no-voice-copy`  (off)
No copying of how others make calls, heard or seen (apes do not learn to make new calls)

### `honest-hurt`  (true)
Seeing another hurt only in the same square by day; the felt pain teaches, not the victim's choice

### `honest-success`  (true)
Prefer elders this watcher has seen succeed, not by their hidden health and energy

### `young-leaves`  (true)
Young leaves are a real food that is eaten down and regrows with the rains

### `yl-red`  (off)  range 0-1
Share of young leaves reddish enough to stand out (an assumption: tested 0.3-1)

### `colour-eye`  (true)
The red-berry sense becomes a general reddish-thing-stands-out sense (ripe fruit, young leaves, poison berries)

### `taste-curious`  (off)  range 0-5
Taste curiosity: an inborn, fading pull to try an unfamiliar food (0 = none; a registered range tested at both ends)

### `more-hunters`  (true)
More of the real large carnivores: Dinofelis and Homotherium, on top of the base hunters

### `more-herds`  (true)
More of the real plant-eaters: giraffe, hipparion horse, pig, hippo, rhino, elephant (sizes of living relatives)

### `extra-herd-n`  (off)  range 0-20
How many of each extra plant-eater start (an assumption: a pair)

### `giant-hyena`  (off)
The giant hyena Pachycrocuta (not found at the Awash: its own switch)

### `african-megantereon`  (true)
The African Megantereon (66.6 kg) instead of the 110 kg European size

### `extra-hunter-n`  (off)  range 0-20
How many of each extra hunter kind start (an assumption: a pair)

### `termites`  (true)
Termite mounds as a patchy food eaten by hand

### `mound-dens`  (off)  range 0-20
Termite mounds per km2 (an assumption: no source; tested 0.3 and 3)

### `body-model`  (true)
Growth and muscle respond to food, effort and age; inherited potential for size and muscle (entry 125)

### `body-spread`  (off)  range 0-0.3
Spread of the inherited size potential either way (an assumption: 0 = everyone alike)

### `grow-floor`  (off)  range 0-1
Slowest growth a food shortage can cause (an assumption: no source; tested 0.1 and 0.4)

### `prot-weight`  (off)  range 0-1
How much too little protein slows growth beyond energy (tested 0 and 1)

### `body-ledger`  (off)
Record the protein each hominin eats and the effort it spends (measuring only; the body model, step a)

### `watch-steps`  (off)  range 1-8
Steps together (15 min each) before watching can happen (hypothesis: 2, tested 1-4)

### `peer-hi`  (off)  range 0-1
Chance a step watching an elder forage at 3-6 years holds a watched bout (hypothesis 0.37-0.62)

### `peer-lo`  (off)  range 0-1
The same at other ages (hypothesis 0.12-0.25)

### `copy-thin`  (off)  range 0-1
Test control: drop this share of copy events (dose-matched old copying, entry 101)

### `babies-attack`  (off)
The old rule: a carried infant can attack an animal in reach (and be hurt by it); off since entry 100

### `need-weighted-eye`  (off)
The old eye: it sees food and water more strongly the more the body needs them (default off since entry 97: the eye reports only how much is there; hunger and thirst reach the brain by their own inputs)

### `no-mother-pull`  (off)
A mother is drawn to keep her nursing child near, as strongly as her inherited care (off: only to its cry)

### `no-cycle`  (off)
Females have a cycle: receptive about 13 of 36 days, fertile only near ovulation (on since entry 38; off: every mating can conceive)

### `no-mood`  (off)
A lasting mood (the running average of recent surprises) colours how outcomes feel (off: none)

### `eight-walks`  (off)
The eight directions count as eight separate choices, so an undecided brain mostly walks (the old rule)

### `fire-watching`  (off)
The old built-in rule: watching someone work at fire raises the watcher's fire skill (off by default since entry 61)

### `no-fire-watching`  (off)
No fire watching (now the default; kept so older commands still run)

### `hunters-any-prey`  (off)
Hunters can bring down plant-eaters of any size, even adult buffalo (the old rule)

### `hard-prey-limit`  (true)
Hunters never bring down or wound prey above their preferred size (entry 64; otherwise they may try, rarely succeed, and big prey fights back)

### `big-prey-falloff`  (off)  range 0-6
How steeply a hunter's success falls above its preferred prey size (an assumption: 1-3)

### `prey-max-x`  (off)  range 0.5-4
Largest prey a hunter takes, as a multiple of the top of its preferred range (1-2)

### `any-prey`  (off)
Hominins can bring down prey of any size (the old rule; chimpanzees take prey of about 8 kg or less)

### `max-prey-kg`  (off)  range 1-100
Largest prey a hominin can bring down, kg (an assumption from chimpanzees)

### `no-marrow`  (off)
No marrow in bones (the old rule)

### `no-sedges`  (off)
No sedge tubers at the water's edge (the old rule)

### `sedge-cap`  (off)  range 0-1
Underground food at a wet edge (an assumption)

### `old-nuts`  (off)
Nuts grow by the old oak, hazel and walnut rules (otherwise in warm open woodland)

### `root-value`  (off)  range 10-150
Food from a bite of roots and tubers (fruit is 70; an assumption)

### `no-voice-genes`  (off)
Vocal learning, pointing and the joy of shared attention fixed at zero (a test: otherwise they start ape-low and can evolve)

### `no-full-brake`  (off)
A full stomach does not damp the urge to attack (the old rule); otherwise a satiety brake grows with stomach fill

### `full-brake`  (off)  range 0-50
Strength of the satiety brake on attacking (an assumption: the hungry pull's size, tested 6 and 24)

### `fruit-follows-warmth`  (off)
Fruit ripens by warmth only, the same all year near the equator (the old rule); otherwise it follows the dry months of a real station's year (Uvinza)

### `tool-in-hand-digs`  (off)
Holding a stick, flake or stone makes digging for roots easier by itself (the old rule); otherwise digging with a tool is a strike into the ground

### `no-prey-flight`  (off)
Plant-eaters have no inborn pull to flee a hunter (the old rule; hominins always have one)

### `old-hunter-placement`  (off)
A hunter of a pair or pack may start beside the camp (bug B28, the old rule)

### `flake-in-hand-cuts`  (off)
Holding a flake while eating cuts meat by itself (the old rule); otherwise cutting is a strike with the flake on the carcass

### `cut-kg`  (off)  range 0.1-4
Meat a flake cuts off the bone in 15 minutes, kg (an assumption: 0.4-1.5)

### `whole-body-meat`  (off)
The whole body counts as meat (the old rule); otherwise only the edible flesh, about half

### `flesh-share`  (off)  range 0.2-1
Edible flesh as a share of body weight (0.44-0.58)

### `one-rot-rate`  (off)
Every carcass rots at the same rate whatever its size (the old rule); otherwise bigger ones more slowly (pig studies, 20-90 kg)

### `marrow-units`  (off)
Marrow as 0.15 of the meat, at the value of meat (the old rule); otherwise in kg (0.25% of body weight) with its real energy

### `marrow-share`  (off)  range 0-0.02
Marrow as a share of body weight (0.0022-0.0037)

### `fixed-stick-dryness`  (off)
Fallen sticks are always 85% dry unless it is raining (the old rule); otherwise they follow the humidity of the air

### `brand-always-lights`  (off)
A dropped burning stick always lights the ground (the old rule); otherwise as the fuel's dryness allows

### `old-fire-links`  (off)
The old false links: striking pyrite or banging sticks trains a hidden fire skill and is rewarded (entry 77; otherwise sparks fly and a blow is a blow)

### `fire-making`  (off)
Hominins can make fire by rubbing wood or striking pyrite (an experiment against the record; off by default since entry 77)

### `no-fire-making`  (off)
Nobody can make fire, only use wildfire (the record: no fire-making until about 400,000 years ago)

### `founder-elders`  (off)  range 0-0.3
Share of the founding band who are elders (foragers about 0.12; old adults were rarer among early hominins)

### `nursing-years`  (off)  range 0.5-6
Years an infant nurses (early Homo about 3-4; Australopithecus mostly milk for about one)

### `cheap-brain`  (off)
The brain costs almost nothing (the old rule)

### `brain-share`  (off)  range 0-0.5
Share of a hominin's energy its brain uses (other primates 0.08-0.10, people 0.20-0.25)

### `no-carrying`  (off)
Infants are not carried and nurse from up to 18 km away (the old rule)

### `carry-age`  (off)  range 0-6
Years an infant is carried by its mother (chimpanzees: constant contact to about 7 months, travel with her for years)

### `free-walking`  (off)
Walking on the flat costs no energy (the old rule)

### `walk-cost`  (off)  range 0-12
Energy to walk, J per kg per metre (people about 2, chimpanzees about 8)

### `fixed-bodies`  (off)
One body for every hominin, whatever its age or sex (the old rule; otherwise bodies grow, and males are heavier)

### `female-mass`  (off)  range 15-60
Adult female hominin weight, kg (fossils: about 29-30)

### `male-mass`  (off)  range 15-80
Adult male hominin weight, kg (fossils: about 41-45)

### `hominin-pair-bonds`  (off)
Early hominins form lasting pair bonds, start in couples, and fathers help (the old rule; contested for 2.5 million years ago)

### `no-hominin-swimming`  (off)
Hominins can never learn to swim (apes generally cannot)

### `swim-watching`  (off)
The old built-in rule: being near a swimmer teaches swimming (off by default since the realism audit)

### `hominin-fishing`  (off)
Hominins catch fish (the old rule; the first evidence of fish in hominin diets is 1.95 million years ago)

### `furless-hominins`  (off)
Hominins sweat and feel rain as furless people do (the old rule; otherwise still hairy, as at 2.5 million years ago)

### `easy-nuts`  (off)
Every strike with a stone on a nut opens it (the old rule; otherwise cracking nuts takes years of practice)

### `nut-beginner`  (off)  range 0-0.83
A beginner's chance that a strike opens a nut

### `nut-sessions`  (off)  range 10-10000
Strikes on nuts to get 80% of the way to an expert

### `no-nut-copying`  (off)
Copying on, but nothing is copied from a strike on a nut (a test switch)

### `no-copying`  (off)
Nobody copies anyone — no learning by watching at all (a test switch: the negative control for spreading)

### `copy-by-surprise`  (off)
Copy an elder by its hidden surprise (the old rule); otherwise by what visibly came of its choice, a meal or a hurt

### `no-copy-sequence`  (off)
Youngsters watching an elder in the same square learn from its whole path to a good result, not only the last step (off: none)

### `copy-far`  (off)
Copy what worked from any elder in sight (otherwise only from one in the same square, as peering is close)

### `copy-moves`  (off)
Copy whatever an elder is doing, however it turns out (the old rule); otherwise copy what worked for it and avoid what did not

### `no-back-replay`  (off)
At a good surprise the path that led to it is replayed backwards, crediting the steps before the reward (off: none)

### `boosted-value`  (off)
The estimate of value shares the one-try boost and fear (the old rule): good surprises count up to four times as much

### `old-plant-pull`  (off)
The hungry pull to try plants fires on grass too, which hominins cannot digest (the old rule)

### `no-disease`  (off)
Outbreaks of a contagious illness among hominins (off: no disease)

### `disease-rate`  (off)  range 0-2
Outbreaks a year (an assumption: tested at 1/7 and 1/20)

### `certain-conception`  (off)
Every cycle can conceive (the old rule); otherwise about 1 cycle in 5, as wild chimpanzees need about 5

### `conceive`  (off)  range 0.01-1
Chance a cycle can lead to conception (Gombe and Kanyawara about 0.2, Mahale about 0.11; tested at 0.2 and 0.1)

### `hunters-anywhere`  (off)
Hunters start (and newcomers arrive) anywhere that suits them, even far from all prey (the old rule)

### `hunters-forget-kills`  (off)
Hunters do not remember where they ate meat (the old rule: only eating plants is remembered); otherwise their kill is remembered like any food

### `unguarded-sleep`  (off)
Birds strip a kill while its hunter sleeps beside it (the old rule); otherwise a hunter resting at its own kill keeps them off

### `old-hominin-strikes`  (off)
A hominin's failed strike harms any prey the same, even a buffalo (the old rule); otherwise by its weight against the prey's

### `fixed-hunt-pull`  (off)
A hunter's inborn pull to attack prey beside it is the same fed or hungry (the old rule); otherwise most of it grows with hunger

### `fruit-hang`  (off)  range 0.01-0.5
How long ripe fruit hangs, as a share of a year (an assumption: test 1/24 and 1/6)

### `hunt-pull-fixed`  (off)  range 0-1
Share of the hunting pull that is there even when fed (an assumption: 0.1-0.5)

### `instant-meals`  (off)
A kill gives a hunter 70% of its store at once (the old rule); otherwise it fills the stomach and is digested over a day, and a full stomach is felt and makes it sleepy

### `gut-share`  (off)  range 0.05-0.5
Most a hunter eats at once, share of its weight (hyena about 0.24; 0.15-0.33)

### `digest-hours`  (off)  range 2-96
Hours for a hunter to digest a full stomach (an assumption: 12-48)

### `meal-sleep`  (off)  range 0-10
How much faster tiredness builds with a full stomach (an assumption: 0-4)

### `no-prey-map`  (off)
No prey map: a few single animals on the whole planet (the old rule; on by default since entry 83)

### `prey-map`  (true)
The land carries its antelope and buffalo as kg per square (about 5,000 kg per km²), shown as one herd per square around each hominin and hunter (scale step 1)

### `prey-level`  (off)  range 100-30000
Prey map: mean kg of hoofed prey per km² (an assumption: 1,000-10,000)

### `buffalo-share`  (off)  range 0-1
Prey map: buffalo's share of the weight (an assumption: 0.25-0.75)

### `prey-regrow`  (off)  range 0-3
Prey map: regrowth per life-year at low numbers (an assumption: 0.1-0.6)

### `rot-per-bite`  (true)
Rotting meat: a 0.35 chance of falling sick at every 15-minute bite, whatever its size (bug B27); otherwise by the kg eaten

### `meat-units`  (off)
Hominins eat meat as shares of a body, the same energy whatever the animal (the old rule); otherwise in kg with its real energy

### `bite-bare-kg`  (off)  range 0.02-2
Meat a hominin tears off bare-handed in 15 minutes, kg (an assumption: 0.12-0.5)

### `bite-flake-kg`  (off)  range 0.05-4
Meat a hominin cuts with a flake in 15 minutes, kg (an assumption)

### `adult-herds`  (off)
Prey map: every animal in a herd is an adult of the kind's weight (the old rule); otherwise antelope herds hold yearlings, females and males

### `young-share`  (off)  range 0-0.6
Prey map: yearlings' share of an antelope herd (about 0.25; 0.1-0.4)

### `forest-prey`  (off)  range 0-5000
Prey map: forest antelope where open-country herds cannot live, kg per km² (an assumption: 300-3,000; 0 = none, the old rule)

### `prey-zone`  (off)  range 0-4
Prey map: herds shown within this many squares of a hominin or hunter

### `prey-radius`  (off)  range 1-40
Squares within which plant-eaters must live where a hunter starts or arrives (an assumption; tested at 8 and 4)

### `open-valley`  (true)
The open valley: the valley land comes from its position, so the 250 m window can move along the valley (with --valley; plan item 36)

### `dexterity`  (true)
An inherited precision of the hand (thumb and finger) scales knapping flakes, cutting and digging with a flake

### `dex-mean`  (off)  range 0.2-1.2
Founders' hand precision (1 = human-like, 0.5 = between gorilla and human; an assumption)

### `berry-aversion`  (90)  range 0-3650
Days a person refuses the poison berries it got sick on (0 = never learns in one trial; one-trial taste aversion in monkeys)

### `company`  (off)  range 0-10
Strength of the inborn pull of a lonely person back to the place it last saw its own kind (0 = none, the old rule; the pull of a mother to her child is about 3)

### `follow`  (off)  range 0-10
Strength of the inborn pull toward others of its own kind seen a little way off (0 = none, the old rule; the pull of a mother to her child is about 3)

### `valley-rain-mm`  (off)  range 0-3000
With weather-year: rain in a valley year, millimetres (0 = as recorded); real Hadar in the Pliocene about 800-1200, today near 400

### `pet-mm`  (off)  range 200-4000
With weather-year: potential evaporation from the soil, millimetres a year (central Afar about 2000)

### `soil-cap-mm`  (330)  range 30-400
Millimetres of plant-available water that one unit of soil moisture stands for (an assumption; about 120 for a metre of loam)

### `env-clock`  (true)
Environment on the valley year: roots regrow over about two years, grass over about 12 weeks, young leaves over weeks

### `clock-roots`  (true)
Only the roots of the environment clock: roots regrow over about two years

### `clock-grass`  (true)
Only the grass of the environment clock: grass regrows over about 12 weeks

### `clock-leaves`  (true)
Only the young leaves of the environment clock: 30 days to regrow, 15 to drop

### `wean-care`  (true)
Mothers feed their young only until weaning, as chimpanzee mothers do

### `fixed-habit-probe`  (off)
DIAGNOSTIC PROBE (never a result): brains bypassed by a fixed simple habit (eat when hungry, drink, flee, sleep, stay with the band; no learning, no mating)

### `spinup-days`  (off)  range 0-5000
Days of weather, soil and plant growth before the band arrives (0 = none; 365 + k starts the band k days into the year)

### `leaf-cal`  (true)
Tree leaves flush on the season calendar, about a month before the rains (needs --weather-year)

### `pans`  (true)
Rain water stands only in low pans (3% of land) and lasts weeks to months, not on every square for a few days (needs --weather-year)

### `pass-fix`  (true)
A hunter that passes a hominin by leaves only hominins alone for a while, not all prey (valley default)

### `mate-hunger`  (true)
A hungry body finds mating less rewarding: none at energy 20, full at 60 (valley default)

### `mate-credit`  (true)
The partner's mating reward counts only if it was mating itself, not whatever else it was doing (valley default)

### `give-handful`  (true)
A food gift is one handful (one 15-minute step of fruit, about 180 kcal), only to a child below 70 energy, not 12 store units (valley default)

### `water-trust`  (off)  range 0-3650
Remembered water seen wet long ago is trusted less: chosen by distance x (1 + days since seen wet / T) (an assumption; off = 0)

### `cg-density`  (2)  range 0.1-300
Lightning strikes to the ground per km2 a year in the valley, following the rain (with --ears; default 2)

### `tree-hole-litres`  (off)  range 0-1000
Litres the tree holes of one square hold when full; drinking uses them up (off = 0: they never run dry)

### `lightning-real`  (true)
With --ears: valley lightning also hits the ground: kills within 10 m, hurts within 30 m, may light dry fuel (off: sound only)

### `light-ign`  (0.01)  range 0-1
Chance a real lightning strike lights fully dry fuel (with --lightning-real; default 0.01)

### `sand-streams`  (12)  range 0-100000
Seasonal sandy stream beds where at least this many squares drain; water stays in the sand and digging finds it (off = 0)

### `sand-days`  (120)  range 1-3650
Days a full sandy stream bed takes to empty (default 120)

### `water-roots`  (off)  range 0-1
Share of squares whose roots are water roots, about 90% water (off = 0)

### `midday-log`  (off)
Diagnostics: where awake people spend midday, by month (changes nothing)

### `laws-mask`  (off)  range 0-1023
With --laws: which areas run under the laws (body 1, food 2, water on land 4, plants 8, fire 16, tools 32, coat 64, sound 128, senses 256, perception 512; default 1023 all)

### `laws`  (true)
Substances and the coat under one set of laws (src/laws.js, src/coat.js): washing, drying, wiping, grooming by substance properties (off)

### `materials`  (true)
Held things have properties (weight, hardness, length, sharpness, soaking up); leaves and grass can be picked up; a soft handful rubs instead of hitting (off)

### `soiling`  (true)
With --feces: dirt stays on the body after passing stool (much with diarrhoea); unpleasant, can make ill, washed by rain, groomed or wiped off (off)

### `parasites`  (true)
Lice and ticks: they breed or are picked up in grass, itch, ticks drain a little energy; staying beside someone grooms them, alone it scratches itself (off)

### `heat-pull-start`  (0.3)  range 0.05-0.8
With --shade-only: felt heat above which the inborn pull to cover begins (registered 0.3, range 0.15-0.5)

### `heat-pull-strength`  (3)  range 0.2-12
With --shade-only: how strongly that pull weighs against hunger, thirst and fear (registered 3, range 1-6)

### `shade-only`  (true)
When too hot, the inborn pull draws only to shade, not to water as well (primates do not wallow to cool down; their need for water when hot comes through thirst) (off)

### `dream-years`  (off)  range 1-40
The dream: a band with the labelled view lives this many years and has children; the real world then begins with those children, who have raw senses, what they learned and no labels (0 = no dream)

### `medicine`  (true)
Bitter pith (Vernonia) grows in the woodland and clears some of the worm load when chewed, as ailing chimpanzees at Mahale do; nothing tells them to, and the taste law pushes them away from it (needs --helminths) (off)

### `smell-memory`  (true)
A scent on the wind brings back what that kind of fruit did for it before - fed it, or made it ill - so a hominin can come to know a tree by its smell (needs --fruit-kinds) (off)

### `fruit-kinds`  (true)
Several real kinds of fruit instead of one - fig, Grewia berry, marula, desert date, baobab - each with its own sweetness, sharpness, bitterness, energy, colour, scent and season, growing where its living kind grows (off)

### `gut-kcal`  (true)
The stomach empties at a steady rate of calories a minute rather than one fixed time for every food, so a belly of fruit clears in hours and hunger returns, while nuts and meat keep them full far longer (off)

### `water-camp`  (true)
Water in sight counts toward a place being worth settling for the night, and when the land is dry there is a pull back toward remembered water before thirst sets in (primates in dry habitats sleep near water; dry-season ranges contract around a fallback source) (off)

### `outbreak-source`  (true)
A contagious illness must start in someone who was exposed - ate from a carcass, fed where dung lies, or carries worms - instead of appearing in a random person from nowhere; if nobody was exposed it does not start (off)

### `one-decay`  (true)
One rotting law for everything: warmth doubles the rate every 10 C and it needs water, so dry things keep. Before, only meat followed this and nuts, fallen fruit and branches had flat rates (off)

### `branch-fall`  (true)
Branches come down by the falling law - their own weight plus the wind against what holds them - instead of a flat chance, so storms bring many down and still days few (off)

### `fallen-fruit`  (true)
Ripe fruit falls to the ground instead of vanishing: anyone can eat it without climbing, and it goes bad over days (off)

### `learned-eyes`  (true)
Real people do not see labels: the founders keep the labelled view (standing for the ape upbringing we do not simulate), and everyone born in this world sees only light and colour and must learn what things are (off)

### `orbital`  (true)
The slow wet-dry climate cycle driven by the Earth's orbit (our period is one of the named episodes of extreme variability); over one year it is almost flat (off)

### `orbital-years`  (21000)  range 5000-100000
With --orbital: years in that cycle (registered 21,000 for precession; 41,000 for obliquity, which one record favours)

### `orbital-swing`  (0.4)  range 0.05-0.9
With --orbital: how far the rain swings either side of the record (registered 0.4)

### `orbital-phase`  (off)  range 0-1
With --orbital: where in the cycle this run begins (0-1 of the cycle)

### `kin-distress`  (true)
A call heard from someone it cares for, who is badly hungry, thirsty or hurt, is felt as discomfort by the hearer, so that one's relief is felt as relief (great apes console the distressed; mainly those socially close) (off)

### `effort-counts`  (true)
Work at a place adds up instead of each try being a fresh lottery: a dug hole stays dug, a struck shell stays cracked, broken soil stays broken (the same average number of tries) (off)

### `cancer`  (true)
Cancer: a yearly chance rising steeply with age, then months of wasting, then death; at an ape-like lifespan it should kill almost nobody (off)

### `malaria`  (true)
Ape malaria: bouts by warmth and wet ground, immunity with each bout, a fever's energy cost, no death of its own (off)

### `helminths`  (true)
Gut worms: picked up eating where dung lies, more in the wet; the load costs energy (off)

### `snakes`  (true)
Snakebite on the ground in grass or bush, more at night; some bites kill (off)

### `carcass-disease`  (true)
Some plant-eaters dying of illness carry a germ that can kill whoever eats from them (off)

### `disease-season`  (true)
Contagious outbreaks start more often in the rains, the same number a year (off)

### `falls-real`  (true)
Falls from the sleeping tree at the rate seen in wild chimpanzees (off: the old, far higher rate)

### `groom-act`  (true)
Grooming is a deliberate act: reaching for the one beside it with empty hands and nothing to pick up; staying beside someone no longer grooms them (off)

### `sweat-felt`  (true)
Warm discomfort follows how wet the skin is with sweat (Gagge 1967), not only core temperature (off)

### `band-infants`  (true)
The founding band's children range from newborn up (off: from about 1 year), so a real share are unweaned infants

### `urine`  (true)
A bladder: urine fills it (water is still lost as before), an urge to stop, passed when still; a wet patch smells for a day (off)

### `infant-pull`  (off)  range 0-10
Young females who have not borne young are drawn to other mothers' infants, rising to a peak at maturity (off = 0)

### `ears-all`  (true)
With --ears: hunters and grazers also hear stone, kill and thunder sounds by their own ears; they turn toward them and startle (off: only hominins)

### `leaf-season`  (true)
Leaf water follows the soil: about 78% water when wet, 55% when dry (off: one value all year)

### `feces-net`  (true)
With --feces: the human share of stool water (150 mL a day at 70 kg) is taken out of the daily water drain, so stool water is not counted twice (off)

### `ears`  (true)
Each kind of animal hears by its own measured hearing curve; every sound above it is heard, not only the loudest; thunder to 16-25 km (off)

### `water-strength`  (off)  range 0-3650
Water places held by strength: a thirsty drink strengthens a place, strength fades by e every this many days (off = 0)

### `water-lasting`  (true)
Water places found dry are remembered as dry; a place is expected wet only if seen wet for as long as since last seen (off)

### `water-recall`  (2.5)  range 0-10
A thirsty person is drawn toward remembered water, not only water in sight (inborn in mammals; off = 0)

### `feces`  (36)  range 0-96
Stool: food leaves a remainder that reaches the rectum over this many hours; urge, holding, pain, water lost, smell, disgust and gut infection (off = 0)

### `noises`  (true)
Thunder and the noise of a kill travel by the sound physics; loud sudden sounds startle (fear, waking) and hearers turn to look (off: silent)

### `strike-sound`  (true)
Stone striking stone (or a nut or bone) makes a sharp sound; those who hear it turn to look (loudness an assumption; off: silent)

### `hom-gut`  (6)  range 0-48
A hominin stomach: food is digested over about this many hours, and a full stomach stops eating (an assumption from human data; off = 0)

### `hom-gut-share`  (0.05)  range 0.01-0.2
How much wet food the stomach holds, as a share of body weight (an assumption; default 0.05)

### `food-water-kind`  (true)
Each food gives its own water (fruit, leaves, roots, meat, termites, nuts) plus the water made burning food (off: every plant food the same)

### `springs`  (off)  range 0-50
Springs and seeps on the valley sides, this many per 100 km2; they never dry (Cuthbert & Ashley 2014; the count is an assumption; off = 0)

### `tree-holes`  (off)  range 0-1
Whether squares with tree cover have water-holding hollows (0 = none). NO LONGER A COUNT OF DAYS: entry 347 retired that number. How long a hole holds water now follows from its measured depth (holeDepthMm, 3-32 cm surveyed), its shelter (holeShade) and the same evaporation law as every other open store

### `water-places`  (12)  range 0-50
How many water places a person remembers (off = 0: only the last one seen)

### `water-mem-days`  (1095)  range 0-36500
Days a water place is remembered (chimpanzees recall fruit trees for up to 3 years, Janmaat et al. 2013; off = 0: 60 days)

### `water-hear`  (off)  range 0-0.6
A river is heard within this many squares, seen or not. MEASURED (Fraticelli, Klaus & Lorenzi 2026, JASA 159:3999-4020, open access, 1,500 listeners): detection of a 5 m wide stream at 0.15-0.26 m3/s in quiet Mediterranean forest is perfect at 0 m and falls to chance by 50 m; 65-85% correct at 100 m in summer, at chance by 75-100 m in spring. Large falls carry to 130-150 m. A square is 250 m, so 50 m = 0.2 squares and even a waterfall is 0.6. The range was 0-20 squares (up to 5 km), wrong by about fifty-fold at its useful end. At this grid a river is INAUDIBLE FROM THE NEXT SQUARE, so this cannot be a way of finding unseen water; off = 0

### `croc-share`  (off)  range 0-1
Crocodiles live only in some 2 km stretches of the river (this share of them); rain pans never (an assumption; off = 0: every stretch)

### `croc`  (off)  range 0-0.01
Crocodiles: chance per step that one strikes a hominin drinking, wading or swimming at a river or lake (kills 6 in 10; an assumption, no published rate; off = 0)

### `sedge-rate`  (14)  range 0-40
Sedge corms at the water's edge pay this many kcal a minute (Macho 2014: about 14-20 for a hominin with adult hand skills; off = 0, the general root rate 6)

### `one-voice`  (true)
Silence against making a sound is one choice, not one against three (cry, scream, speak), as walking is one choice

### `mate-ready`  (20)  range 0-50
No wish to mate in a body that is not ready (hungry, thirsty, pregnant or nursing): how strongly the wish is absent (20 = none; off = 0)

### `body-reserve`  (0.036)  range 0-0.25
Fat and lean: a starving body lives on its lean tissue after its fat; F = fat share of body weight (wild apes about 0.036, range 0.01-0.086; off = 0)

### `starve-slow`  (0.2)  range 0-0.5
A starving body burns up to this share less as its store falls below half (fasts: 15-25%; valley default 0.2)

### `adaptive-reward`  (true)
Big moments (sleep replay, path replay, copying) are judged against the creature's own recent rewards, not a fixed 0.3 (valley default)

### `small-prey-sense`  (true)
Prey too big to attack is not felt as prey beside (valley default)

### `cycle-wait-years`  (3.9)  range 0-6
Years a mother waits and nurses after a birth before cycling again (0 = the model default 2.25; chimpanzees 3.9 at Gombe, 4.6 at Mahale)

### `founder-nursing`  (true)
The starting mothers of young children are nursing them and do not cycle until the nursing time ends, as every mother who gives birth in the world is

### `valley-cover-cut`  (off)  range 0-0.5
Tree cover a square needs to bear fruit and leaves (0 = old rule: 0.25 and 0.3, set for the globe's 3 km squares; 0.02 = a few trees in 6.25 ha)

### `dig-net`  (off)
The root feeding rate is the net rate per step of digging, not capped again after the chance of success

### `drink-litres`  (true)
A drink takes the litres drunk from a pan, not 10 mm off the whole 6.25 ha square

### `diurnal-range`  (12)  range 0-25
Degrees between the coolest (dawn) and warmest (15:00) air of the day, for body heat (valley default 12; 0 = old rule: flat day, night 4 C cooler)

### `body-heat`  (true)
Body temperature and sweating: metabolism, work and the sun heat the body; sweat cools it and costs water; heatstroke at 42.5 C (valley default)

### `sun-heat`  (8)  range 0-15
Heat of the open sun by day above the shade air temperature, cut by tree cover (about 8 C; 0 = old rule, shade cools 4 C)

### `water-cool`  (off)  range 0-10
How much standing in water cools, in C (6 = old rule, no source found)

### `act-physics`  (true)
Calls and matings cost their seconds of effort (a call about 10 s at twice resting, a mating about 15 s at four times), not 0.02 and 0.5 of the store

### `pal-rest`  (off)  range 0-3
The steady daily drain without travel, as a multiple of resting (chimpanzees 1.33: TEE 1,722 kcal less 102 for walking and climbing, Pontzer 2016); walking and climbing are charged step by step (0 = old rule: the full 1.7 plus travel again)

### `meat-same`  (true)
Meat and marrow are valued against the same daily need the body burns by (off: a formula about 20% lower, so meat was worth too much)

### `food-water`  (0.9)  range 0-1
Moist food brings water: share of a day's water in a day's food (wild chimpanzee diet about 0.9, Hadza diet about 0.2; 0 = old rule, none)

### `work-heat`  (6.5)  range 0-20
A working body makes heat: degrees of felt air per unit of metabolic rate above rest (0 = off; 6.5 from textbook heat transfer)

### `confront`  (off)
A hominin can go at a hunter beside it (the brain chooses; the fight uses the existing strike rules)

### `intake-rate`  (true)
Real feeding speed: one 15-minute step gives at most what wild chimpanzees take in (fruit 12.2 kcal a minute, leaves 7.8, roots 6, termites 2.8)

### `sound-square`  (true)
Sound in the valley travels over real 250 m squares, not 3 km ones

### `thirst-days`  (5)  range 0-60
Days a full hominin lasts without drinking, before heat (0 = old rule, 25 days)

### `climb-physics`  (true)
Climbing to a nest costs what lifting the body 12 m costs

### `need-wakes`  (true)
A hominin below 20 energy or 20 water does not sleep on

### `preg-real`  (0.25)  range 0-1
Pregnancy raises the daily energy need by this share (primates about 0.25; 0 = old rule)

### `walk-square`  (true)
Walking cost per valley square uses its real 250 m, not the globe square of 3 km

### `give-fair`  (true)
Food a mother gives is worth more to a smaller child (12 x the size ratio), not 12 either way

### `fire-clock`  (true)
Fire: a grass square burns out in about two 15-minute steps (a front passing at 0.12-0.14 m/s), not about thirty

### `weather-year`  (true)
Valley weather: stretch the recorded Gona weather (a 288-step year) to the valley's own year, so rain seasons last months, not hours

### `dig-soil`  (off)  range 0-1
Test arm: bare-hand digging fails on dry ground: the chance is dig-bare on soaked soil and (1 minus this) times that on bone-dry soil (0 = the same everywhere)

### `dig-bare`  (off)  range 0.05-1
Chance a bare-handed try at digging roots succeeds (an assumption; 0.15 until tested)

### `fidelity`  (off)  range 0-10
Site fidelity: the strength of the pull back toward the centre of the places a person has been (0 = off)

### `year-swing`  (off)  range 0-1
Good and bad years: the spread (CV) of one yearly growth factor on all plant foods (0 = every year the same)

### `year-mean`  (off)  range 0.1-5
Plant food supply: each year, growth is multiplied by this (1 = as before)

### `empty-eat`  (off)  range 0-20
Test arm: an eat step that raises no energy (with room to eat) costs this many steps of extra resting burn (0 = free, as before)

### `hunger-mate`  (6)  range 0-20
Test arm: hunger lowers the pull to mate, step by step, from none at 70% energy to this size at starvation (0 = no such effect)

### `hunger-search`  (off)  range 0-10
Test arm: a hungry person with no food in sight keeps walking the way it was going (0 = no such pull; size of the pull when fully hungry)

### `thirst-search`  (off)  range 0-10
Test arm: a thirsty person with no water in sight and none underfoot keeps walking the way it was going (0 = no such pull; size of the pull when fully thirsty). The thirst twin of hunger-search, which had none. Savanna baboons at Issa travel 3.01 km a day in the dry season against 1.06 in the wet; Tsavo elephants walk less tortuous, more directed paths to water in the dry season. It adds NO pull toward unseen water and NO memory of dry ground

### `dry-work`  (off)
Test arm: a body short of water does a given piece of work at a higher energy cost. Endurance is impaired above about 2% of body mass lost as water, most clearly in heat (31-32 C, this valley). The FEELING of thirst was always built and escalates; the body never changed. Thinking and sight are deliberately left alone: the 2018 meta-analysis says there is no clear threshold for cognitive impairment

### `fat-f`  (off)  range 1-4
Test arm: how many times as much reserve (days of energy store) a female carries compared with before (1 = as before; people about 1.6)

### `fertile-by-energy`  (off)  range 0-100
Test arm: a female conceives only as well as her month-average energy allows (0 = no link, as before; N = full chance at energy N, none at 45)

### `thin-birth`  (off)  range 0-20
Test arm (needs fertile-by-energy): extra danger of a birth for a mother with no reserve, as a multiple of the usual 1 in 100

### `feed-adult`  (off)  range 0-1
Test arm: how far a grown person cares for a starving grown female (0 = not at all, 1 = as for its own young)

### `mate-bonus`  (off)  range 0-2
The reward for a mating, as a multiple of the old size (1 = as before)

### `hf-tau`  (off)  range 5-365
Days over which that centre of activity follows the person

### `seek-gain`  (off)  range 0.5-12
Strength of the inborn pull of a hungry body toward food it can see (1 = the old strength)

### `starve`  (off)  range 0-20
Strength of the starvation override: below 30% energy a person eats anything edible where it stands and does not mate, give food away or stand still (0 = off)

### `traces`  (true)
Place memory as traces: a good meal strengthens a remembered place, time weakens it, a visit that finds nothing weakens it sharply; when hungry a trace comes to mind by chance (chimpanzees keep a long-term what-where memory of fruit trees)

### `follow-cap`  (off)  range 1-99
The follow pull stops once others are seen in this many of the 8 directions (99 = never; small number = small parties)

### `pass-cd`  (off)  range 1-960
Steps a hunter leaves a hominin alone after passing it by (4 = retried within the hour; 96 = a day)

### `hom-try`  (off)  range 0-1
The share of a hunter's tries at a hominin that go ahead (1 = all; calibrated against the real attack rate on chimpanzees)

### `valley-prey-scale`  (off)
In the valley, the prey map holds its kg per km2 over a 0.0625 km2 square, not a 9 km2 one (the old rule gave 144 times too much prey)

### `kid-pull`  (off)  range 0-10
Multiplier on the child's pull to stay near its carers (1 = the old strength: 3 under 5 years, 1.5 after)

### `no-big-attacks`  (off)
Hominins do not attack prey heavier than the largest they can bring down (chimpanzees take prey of a few kg)

### `hom-avoid`  (true)
Hunters take primates less than their share of the available prey (leopard 0.55, hyena 0.03)

### `atk-hom`  (off)  range 0-1
A hunter's base success per attack on a hominin (before size odds)

### `atk-hom-easy`  (off)  range 0-1
The same on a sleeping or young hominin

### `real-densities`  (true)
Hunters at real densities near people (no rescue floor, no caps, no hunter births)

### `dens-mul`  (off)  range 0-10
All hunter densities times this (sensitivity)

### `tree-min`  (off)  range 0.01-1
Tree cover a square needs for a hominin to climb a tree in it (0.4 was set for the globe's 3 km squares; an assumption)

### `nest-pull`  (off)  range 0-20
Times the dusk pull of a tree-sleeping ape up a tree (an assumption; real chimpanzees nest in trees on 88-97% of nights)

### `valley-speed`  (off)  range 0.25-24
Valley only: multiplier on every kind's speed in squares per step (12 = the globe's km per step; an assumption)

### `dens-zone`  (off)  range 0-4
Squares around each hominin that hold their share of hunters (an assumption)

### `dens-tau`  (off)  range 0.5-60
Days over which newcomers fill a gap in hunter numbers (an assumption)

### `no-rescue`  (off)
Newcomers from the wider population arrive when a hunter kind is rare (off: a closed world, where a kind can die out for good)

### `rescue-rate`  (off)  range 0-12
Newcomers a year for a rare hunter kind (an assumption; tested at 1 and 0.25)

### `old-mating`  (off)
The old mating rule: after any mating she waits the whole nursing time, he waits 36 days and pays 10 energy

### `male-wait`  (off)  range 0.25-48
Hours before a male hominin can mate again (an assumption; tested at 1 and 4)

### `one-social-gene`  (off)
One inherited gene for copying others and for feeling their pain and fear (the old rule); otherwise two separate genes

### `no-temperament`  (off)
Inborn temperament (bold or timid) differs between individuals and is inherited (off: everyone equally fearful)

### `no-parental-care`  (off)
How strongly parents share with their own hungry young differs and is inherited (off: every parent equally)

### `old-hunger`  (off)
Hunger and thirst only add a pull, as other urges do (the old rule); otherwise they come first, with food or water in reach, and quieten exploring and copying

### `hunger-pull`  (off)  range 0-20
How strongly hunger and thirst win when food or water is in reach (an assumption)

### `naive-founders`  (off)
Founders start with blank minds (the old rule); otherwise they practise their kind’s ordinary life for a few years before the world begins

### `practice-days`  (off)  range 0-400
Days of founders’ practice before the world begins (off by default: it did not reduce hunger and drowning doubled; 10 was about 3 years of the old short year; in the valley year 365 is one year)

### `lust`  (off)  range 0-10
Inborn pull of a ready adult toward a ready partner (0: none; an assumption, tested at 1 and 3)

### `no-leaves`  (off)
Early hominins can live on leaves when fruit is short (off: they get nothing from them)

### `leaf-value`  (off)  range 0-1
Food from leaves a minute, as a share of ripe fruit (evidence: 0.48–0.64)

### `shield-founders`  (off)
Predators cannot take the founding generation's young (the old rule)

### `no-shelter`  (off)
Branches can be heaped into a shelter (off: no more than a few to a place)

### `no-care`  (off)
Many hands feed a child; children stay close (off: only parents and grandmothers feed a child)

### `no-vicar`  (off)
People learn from seeing others hurt

### `no-picky`  (off)
Choosy copying (off: copy the nearest elder blindly)

### `old-sound`  (off)
Sound by the physics of air (off: heard within 2.2 squares)

### `no-calls`  (off)
Animals call (howls, roars, alarm snorts)

### `modern-voice`  (off)
Everyone starts with a modern voice, pointing and shared attention

### `retina`  (true)
Raw vision (no labelled senses)
