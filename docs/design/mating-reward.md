# How strong should the reward for mating be? (6 Dec 2026)

**Status.** Two searches; abstracts and excerpts only, not read in full. Asked by the owner on 6 Dec ("nothing is more rewarding than life and food; not everyone has the same sex drive").

**Problem (entries 199-200).** A quarter of the waking day goes to the mate action, 96% of tries do nothing, and the average try pays about 0.034 a step against about 0.02 for a meal, because one try in 25 finds a partner and the reward for a mating is large (`src/sim.js`: `a.bonus[5] += pull`, about 1).

**What the record says.**
- **Hunger lowers the motivation to mate.** Reviews of food-versus-sex trade-offs in animals describe forfeiting sex for feeding when energy is scarce; neuropeptides such as RFRP-3 and NPY are implicated; in hamsters RFRP-3 lowers sexual motivation and raises food hoarding ([2017 review, PMC5886337](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5886337/); [Frontiers in Endocrinology 2012](https://www.frontiersin.org/journals/endocrinology/articles/10.3389/fendo.2012.00026/full)). The effect is mainly on appetitive behaviour (seeking), less on consummatory (the act); the authors call this a hypothesis, not settled.
- Fed mice prefer sex pheromones; hungry mice do not, and mice without NPY lose that food-odor bias ([Harvard Medical School news](https://hms.harvard.edu/news/hunger-cues)).
- **No absolute size found.** Food and sex both raise dopamine in the rat nucleus accumbens, reward-evoked dopamine scales with reward size, and one 2026 rat study found rats strongly preferring palatable food over social contact ([PMC6575745 and others, excerpts only](https://pmc.ncbi.nlm.nih.gov/articles/PMC6575745)). No primate study comparing sex and food reward side by side was found, so the old bonus of 1 has no source: it is an assumption, and the size is to be tested over a range.
- Differences between individuals in sex drive exist (general knowledge, not searched): a heritable "drive" trait with a spread is a candidate; no real figure for the spread found.

**Decisions.**
1. Entry 201, arm A and B: the size of the reward as a multiple (0.2, 0.05), a diagnostic of how much the size matters.
2. Arm C (to build if A or B is not enough): the reward for a mating and the inborn pull are scaled by the energy state, falling as the person gets hungry (the direction is sourced; the thresholds are assumptions to register). This is the evidence-backed form of "nothing is more rewarding than life and food".
3. Arm D: a heritable drive trait with a spread around the average (the spread an assumption), after C.
