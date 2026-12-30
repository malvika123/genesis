# The hunters' lives (31 Dec 2026: evidence and code reading by a helper; not built)

P passages of the paper read, T full text through a page tool, E excerpt or abstract, S second-hand. Not aimed at the hominins' survival: hungrier hunters may attack them MORE (starving ones did, entry 481).

## Why ours are always full and never die (reading only, no run)
- **Killing is easy:** a strike succeeds at 0.6 (awake) or 0.9 (asleep or young) before size (sim.js, near line 2704); a leopard on a 50 kg adult about 0.38 / 0.58, and it can strike again after an hour.
- **It costs nothing:** travel is charged only to hominins (sim.js ~1750); flat walking, chases and failed strikes are free. A full store lasts about 33 days; newcomers copy the energy of a hunter already here (creatures.js ~421). Starvation itself works (entry 481).
- **No causes of death:** every hunter arrives at 1.0-1.3 times maturity (creatures.js ~373), a stay is about 2-3 days, no killing by rivals or other hunters (senses.js ~35), prey hurts it only if heavier and only on 30% of failed strikes, no illness; --real-densities blocks mating (sim.js ~2068).

## The record
- **Leopard, protected land** (P, Swanepoel et al., repository.up.ac.za/handle/2263/41997): yearly survival adults 0.88 (males 0.94, females 0.86), subadults 0.80 male / 0.93 female, cubs under a year 0.39. Deaths: other leopards 43% of females' and 20% of males', other species 21% and 30%; cubs 76% by other leopards.
- Litter 1.9 (1-3), about 25 months apart if cubs live, 11 if lost, independent at about 19 months, 37% of cubs survive (E, Balme 2013).
- Kalahari (T, Bothma & le Riche 1984): males a kill per 3 days, mothers per 1.5; 3.5 and 4.9 kg eaten a day; 8% and 28% of chases succeed; 14.3 and 13.4 km a day. At least 21% of kills stolen, mainly by hyenas (E, Balme 2017).
- **Spotted hyena:** adults 0.86, subadults 0.99, cubs 0.75 where lions are few (P, Liuwa 2025); 35.6% (Serengeti) and 37% (Mara) reach age 2 where lions are common (S). Kruger (P, Henschel thesis): 3.8 kg a day; 18 of 55 nights with nothing or a morsel; 7 of 143 chases surely killed; half the chases end within 100 m. Hunted / scavenged 43/33 to 85/15% (S).
- **Injury** (T, Van Valkenburgh & White 2021, PMC8063872; skulls, so lifetime marks): blow from prey, lion 52% and 30%, leopard 22% and 19%; bite or claw from its own kind, leopard 44% and 41%; broken tooth, hyena 77%.
- **Not found:** canine bite force in newtons; measured throat-hold times; how often leopards go hungry; share of cubs in a population; hyena litter size and interval (not looked up).

## The build, in order, each with what it is checked against
1. **Food is hard-won:** walking, chasing and failed strikes cost energy; success comes from stalk, distance and flight. Check: leopard 3.5-4.9 kg a day, 8-28% of chases; hyena 3.8 kg a day, about a third of nights nearly empty.
2. **Real ages, home ranges and deaths:** mixed ages, rivals, other hunters, lasting wounds. Check: adult survival 0.88 leopard, 0.86 hyena, with the leopard causes above.
3. **Births and cubs,** fed and guarded by the mother, killed by strange males. Only after 2, or numbers only grow. Check: litter 1.9; cubs 0.37-0.39 leopard.
Then real fights (docs/design/real-fights.md).
