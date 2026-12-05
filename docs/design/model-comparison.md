# Genesis against the published models of brain expansion (5 Dec 2026)

**Status.** From a first search on 5 Dec; only titles and abstracts seen. Items marked MEMORY are from Claude's memory and must be checked before they are cited anywhere. Aim: say honestly what Genesis adds, and name the published results it should reproduce or contradict.

| Model | What it assumes | What it predicts | What Genesis can do with it |
|---|---|---|---|
| Cultural brain hypothesis: Muthukrishna, Doebeli, Chudek, Henrich, PLoS Comput Biol 2018 ([PMC6224031](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6224031/)): analytic model plus agent-based simulation | brains store and manage information from individual and social learning; costs from energy; group size, mating structure and the length of the juvenile period co-evolve with brain size | larger groups, more social learning and longer juvenile periods go together with larger brains | the ingredients are the ones listed in MASTER-PLAN as untested here (learning from others, juvenile length, group size). Genesis has the embodied world they lack. The test: vary group size and juvenile length as controlled arms, see whether brain size pays in the same direction |
| Machiavellian intelligence: Gavrilets and Vose, PNAS 2006 ([arXiv](https://arxiv.org/pdf/q-bio/0610002)): individual-based genetic model | genes control brains that invent and learn strategies used by males to compete for mates | brain size can grow quickly if the cost of a large brain can be reduced by other mechanisms; larger brains cost viability | Genesis has an energy cost for brain tissue (`brainCost`) but no mate competition on strategies: not testable now; a possible later arm |
| A 2018 Nature paper with a metabolic model ([s41586-018-0127-x](https://www.nature.com/articles/s41586-018-0127-x)); authors and details not checked | metabolic constraints on brain size, as a causal test of social hypotheses | argued that brain expansion in Homo was driven by ecological rather than social challenges, probably promoted by culture (search summary only) | direct comparison: Genesis's food supply, meat and marrow ingredients are the ecological arm |
| Expensive-tissue hypothesis, Aiello and Wheeler 1995 (MEMORY) | a bigger brain is paid for by a smaller gut, helped by a richer diet | diet quality and brain size go together | the arms: meat and marrow versus plant diet; brain cost as measured |
| Social brain hypothesis, Dunbar (MEMORY) | brain size tracks social group size | primates' neocortex ratio and group size | group size is an assumption here (60); would need a group-size arm |

## What Genesis adds, and what it does not

- **Adds:** one embodied world (space, food, predators, bodies, energy, birth, death) where the learning rule is fixed and the same for all arms, so the question "does a bigger brain leave more surviving young" is asked in a body, not as a parameter. Nothing is gifted or scripted; every inborn pull is registered as an assumption.
- **Does not add yet:** a result. Until the validation gate (docs/design/validation-gate.md) passes and a band lasts many generations, the comparison with these models is a plan, not a finding.
- **A fair thing to publish early:** the method (predictions before runs, honest log of wrong predictions, assumption register) and the negative results; not the evolution claim.

## First comparisons to run (each with a prediction written first)

1. **Group-size arm** (the cultural brain and social brain models both predict it matters): founders at ape size, group sizes 20, 40, 80; measure the pay-off of a larger `bs`, not the final size.
2. **Juvenile length arm**: the cultural brain model predicts a longer juvenile period lets a bigger brain pay (needs the childhood mechanism: learning from the mother, TO BUILD).
3. **Diet-quality arm**: the expensive-tissue and metabolic accounts predict that more meat and marrow lets a bigger brain pay; Genesis has meat and marrow now.
