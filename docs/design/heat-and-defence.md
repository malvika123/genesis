# Two missing pieces: heat from working, and acting against a predator (design, 13 Dec 2026)

Both are physics or abilities, not behaviour. Nothing tells a hominin when to rest or whom to fight; the brain chooses, the body pays.

## 1. Working makes heat (`--work-heat`, planned, off by default)

**Real.** Walking on the level costs about 270 W against 108 W sitting quietly and 72 W asleep for a 70 kg man: walking makes about 2.5 times the heat of sitting (ASHRAE table, via the MET literature). That heat has to be sweated away: walking at 5.6 km/h in the desert, sweat ran about 1.2 litres an hour (distance runners). Savanna chimpanzees rest 5-7 hours in the day (Fongoli) and baboons move activity out of midday (chacma baboons).

**Now.** `heatOf` (climate.js) uses air temperature, shade and water only; a walking body and a sleeping body get the same heat, so resting in shade at noon earns nothing.

**Plan.** Heat load gets a term for the body's own work: resting 0, walking and other effort in proportion to the step's extra energy over rest (from the walk-cost sum already in sim.js). How many degrees of "felt" heat that is: no source maps watts to the model's heat scale; it will be an assumption, tested at both ends. The water lost to heat stays the existing rule.

## 2. Going at a predator (`--confront`, planned, off by default)

**Real.** Chimpanzees mob, chase and sometimes rob leopards (Taï, Boesch 1991); a big male pulled an infant from a leopard at Gombe; a party with adult males "outnumbers a leopard" and can chase it off (Mahale, 2018 note). Leopards attack baboons mostly in low light, where they can avoid the troop's response (field accounts). Larger primate groups do not suffer fewer leopard attacks (Taï, Zuberbühler 2002): no "safety in numbers" rule.

**No rate found** of how often a harassed leopard gives up. So: a new action a hominin can choose when a hunter is near. It is a fight under the model's existing strike rules (body size, helpers close by, wounds both ways), and the hunter gives up its attack when hurt or faced by several awake adults; the give-up chance is an assumption, tested at both ends. No inborn pull to mob is added.
