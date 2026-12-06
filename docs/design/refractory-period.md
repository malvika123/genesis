# The male refractory period: what is known, and what Genesis assumes (6 Dec 2026)

**Status.** Two searches; summaries and abstracts only; nothing read in full. Asked by the owner on 6 Dec.

**What was found.**
- Men have a refractory period after ejaculation, on average about half an hour in one general source, with some men showing little or none ([Wikipedia, to be replaced by primary sources](https://en.wikipedia.org/wiki/Refractory_period_(sex))). Its length varies and grows with age.
- The best-known mechanism, a rise in prolactin, is doubtful: a 2020 mouse study found that raising or blocking prolactin did not change the refractory period ([PMC7782750](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7782750/)); a 2009 review said little had been learned about the human refractory time beyond the prolactin idea. Oxytocin and a peripheral nerve-feedback mechanism are other proposals.
- Why it exists is not known. Popular coverage offers: replenish sperm, avoid exhaustion and exposure; it is stated by the sources as not settled ([Discover coverage](https://www.discovermagazine.com/health/the-weird-quirks-of-the-male-libido)).
- Non-human primates: rhesus macaque copulation is a series of mounts ending in an ejaculatory mount, followed by a refractory period; one stumptail male had a mean interval between ejaculations of about 13 minutes over ten hours ([Nature 1967](https://www.nature.com/articles/214425a0.pdf), [Erasmus repository](https://repub.eur.nl/pub/14924/2008120300317.pdf)). No chimpanzee-specific interval was found.
- Women: no firm refractory period in many, but not established here; the one source found on this was not well sourced. Needs primary literature.

**In Genesis.** After a real mating the male waits `SOC.maleWaitH` = 1 hour and loses 0.5 energy units; the female is either made not ready (if she conceived, for the nursing wait) or stays ready (`src/sim.js`, mating). The 1 hour is a registered assumption; the sources above are consistent with minutes to an hour for monkeys and about half an hour for men. There is no change in how the brain decides after mating: the wait is a timer only.

**Not decided.** Whether to add a drop in the mate drive after mating that the brain feels (rather than only a timer), and any difference by sex. Wait for entry 199 and 200 (are the mate steps real matings, and what rewards them).

**Candidate research arm (owner's idea, 6 Dec): is a refractory period needed for survival?** Arms with the wait after mating at 0, 1 hour (now), several hours and a day, in a calibrated world; measure survival, the share of the day on mating, feeding time, wounds and predator deaths, and the births. A stronger version: make the wait a heritable trait and see where selection puts it. Cautions: a result holds only under the model's assumptions (it would be an explanation consistent with the model, not proof of the real reason); needs the mate action's time cost to be realistic first (entries 199-200); prediction written before each run; report it whichever way it goes.
