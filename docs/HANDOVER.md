# Handover — read this first

## Update, 28 Dec 2026 night (entries 425-427; branch patchy-rain)

- **The owner's ladder** is in `docs/MASTER-PLAN.md` (grow up, learn, tradition, meaningful calls, care and grief). Step 1, generations, is
  blocked by predation: all 8 founder children die in every world, the band is gone in 95-225 days, before any birth.
- **On in the real world now:** `--contact-call` (425: a lost young one or a mother missing her young cries) and `--loss-stress` (426:
  missing and grief raise stress). Neither changes who dies.
- **Do not build "hunters follow prey" as planned** (427): Carbone & Gittleman and Hayward both fit the zone's 6.8 leopards per 100 km2 to its
  392 kg/km2. Next: the ape community size and density each leopard hunts among (Tai; 2.5 Ma hominins), and why primates are 2-4x their real
  share of leopard kills. Check Hayward Table 4's density unit first.
  Same night: savanna chimpanzees (~30 per community, 0.05-0.4 per km2, ~3.6 leopards per 100 km2 at Assirik) match our numbers - so the gap is
  per encounter, not in band size or leopard count (427 addendum).
- **Strongest lead (428):** 57% of attacks fall on apes asleep, 53% up a tree, 62% at night; Tai's attacks came by day and no night-nest
  attack on chimpanzees was found. Next: how a hunter reaches an ape up a tree (`climbs`, `canTake`), and evidence on nests.
- `momPull` lets a mother walk to her child out of sight (a hidden gift; BACKLOG "Cries and comfort").
- *Man the Hunted* is on the owner's Perlego loan until about 27 Jan 2027 (ch. 3 noted; ch. 3 end and ch. 4 to read).

## Update, 27 Dec 2026 evening (entries 411-420; branch patchy-rain, night-ground merged in)

**The one gap that matters now: predation.** Our apes are attacked 35-62 times per ape-year and killed about 12 times; Tai chimpanzees,
where leopards are already the first cause of death, are attacked 0.30-0.60 times and killed 0.055 times per year (Boesch 1991, p. 229,
read from the PDF). Bands of 25 founders die out in 70-300 days. Nobody has been born in any world since entry 409.
**What has been ruled out, by measurement:** too few herbivores (hunters' attacks are 66% antelope, 20% buffalo, 2% apes; prey 4,870 kg/km2,
mid-range for East African savanna; the "decline" in the map census is kg moving into herds - entry 420 notes); too many hunters (held at
real densities in a 4.5 km zone, entry 419); a biased target pick (entry 414); apes too solitary (the "alone" share counted sleeping
companions as absent; awake at noon about 41% are alone, within the chimpanzee range - entry 419).
**What was built and is on in the real world:** buffalo herds can form (`--herd-round`, 416); apes go to trees at dusk (`--dusk-tree`, 418:
night ground kills 27 to 18); a spotted stalking cat gives up (`--surprise`, 420, FitzGibbon 1994: detected cheetahs did not attack, under
1 in 8,926) - being tested on seeds 11-14 in `data/findings/420-surprise/`.
**Built, needs a value (off):** `--company-km` (415-416: does not help), `--move-together` (417: strength 3 a little safer, band still splits).
**Fixed:** the valley held 144x too much prey (413); a run script that named the other worktree ran its code (418; the gate now refuses it).
**Late 27 Dec (entries 421-424):** the alarm call as a scream drew hunters (421, withdrawn); as a bark of its own, with a separate distress call
(four animal calls - every world redrawn, so 422's off arm is the new baseline), kills fell 13% (422, on). The main diagnosis (423): hominins are
not singled out up close - baboons are attacked as often per head - but round the apes the prey map holds 392 kg/km2 against 4,916 in the valley,
and in 68% of hunter-steps beside a hominin nothing else is in reach; hunters are held at fixed densities whatever the local prey. More woodland
prey (3,000) kept more hunters there and was worse. If Megantereon and Dinofelis could not climb, kills fall 22% (424; an unknown, left off).
**Next:** a hunter density that follows local prey, from Hayward et al. 2007's Table 4 (read; notes in REVIEW-AND-READING-DEBT) - but its lines
must not be used outside their data; and check the valley's medium-antelope biomass, which looks 3-8 times real (BACKLOG).
**Books the owner can borrow:** Man the Hunted (Hart & Sussman 2005, archive.org) - its predation-rate tables; Brain 1981, The Hunters or
the Hunted? (Swartkrans). Reading notes for every paper read are in `docs/REVIEW-AND-READING-DEBT.md`.

Last written 22 Dec 2026, 09:00, at the end of a long session. Everything below is committed and pushed.

## Where the work stands

**Stage 1, a world that obeys its own laws: about 95% done.** Stage 2, a population that does not collapse: **not there**.
Stages 3 and 4 (generations, traditions, anything like language): **never reached**.

The hard number, measured 21 Dec (entry 320): **every band dies out between year 3.9 and 5.7**, median about 4.6 years.
Births are about right (4 a year per band of 60, real chimpanzees 2–3); deaths are 3–4× too high. Over 18 years, 4 worlds:
260 people ever lived, **0 alive at the end**, predators the largest cause (93), then hunger (83) and thirst (78).
Nothing the project exists to look for can start until a band lasts longer: a child needs 12 years to grow up and teach.

## The one thing blocking the switch-over

With the laws on, starvation is **145 against 65** over 8 worlds (entry 310). Everything else in the new design is equal or
better — thirst halved (87 → 34), predators down (47 → 39), ledgers clean, 141 tests passing.

What is established:
- 41 of those deaths were **a bug of mine** (the taste change gated eating; fixed, with a regression test).
- It is **less food going in**, not more energy out: intake 0.0889 against 0.0937 per person-step, which turns a small
  surplus into a slow deficit — about a third of an energy store over 100 days. That matches the deaths being in months 1–4.
- Not less food in the valley, and not lower food energy values: both measured identical.
- Under the laws they eat **more nuts and half the meat**, but the attribution test says tools alone *reduced* hunger, so
  that chain is not the main cause.
- **The likely real answer, found 21 Dec:** hominins feed about **1.8 hours a day** against **314 minutes (5.2 h) for wild
  chimpanzees at Kanyawara**, who take in about 2,433 kcal. Felt hunger is `(1 − store) × (1 − stomach full)`, so a full
  stomach switches hunger off entirely however empty the body is, and bulky plant food fills the stomach without feeding
  the body. `--gut-kcal` (entry 326) was built to fix this: the stomach empties at a steady **2.5 kcal a minute**
  (measured in humans, PMC1330851), so a belly of fruit clears in hours and hunger returns, while nuts and meat keep them
  full far longer. Scaled to a 40 kg body it gives **~2,350 kcal a day**, within 4% of the chimpanzee figure, from a
  constant nobody fitted. **It has not been tested yet.**

**Next step:** run `--gut-kcal` and measure feeding hours a day against the 5.2 h target
(`/Users/malvikasen/.claude/jobs/*/tmp/feed.js` does this; it was interrupted). If feeding time comes up and the deficit
closes, the blocker is gone and the switch-over can proceed: rerun entry 310's 8-world comparison, explain any remaining
difference, retire the old code paths (52 `LW('...')` branches), full suite, then the Chrome page check **with the owner**.

## Rules added this session (now in CLAUDE.md — read them)

1. **Nothing happens without a cause**, and the cause must be visible, not traced to atoms. A bare `rnd() < p` with no
   named cause means a reason is missing. Nothing is created or destroyed, only moved — and what leaves the model must
   leave **by name**, recorded.
2. **Laws act on properties, not named things.** `src/stuff.js` is the one place that says what stuff the world holds and
   what it is made of; processes sweep it and read properties. A process naming fruit or wood is a rule in a law's clothes.
3. **Before any test run:** `node tools/before-run.js <findings folder>`. It refuses a run when a law number has no real
   source, a contested number has been given a side, a switch is on by default, a store is missing from the registry, the
   prediction is missing or too thin to falsify, `run.sh` would write to the wrong folder, or a law number is read from the
   wrong group. Every one of those has actually happened here.
4. **Tests run from a frozen snapshot** (`~/genesis-frozen`, with a COMMIT file) and each run records the engine commit as
   its first line — after five commits landed in the copy a 16-world queue was already running from.
5. **Every feature calls `used('name')` where it really acts**, and `tests/features-really-run.test.js` fails if any
   switch is on while its code sleeps. `LW()` does the same for all ten law areas, after entry 288 found FIRE and SOUND
   byte-identical to the laws being off — those laws never ran and nobody noticed for days.

## Built this session, all behind switches, all off by default

Illnesses of the time (malaria, gut worms, snakebite, carcass-borne illness, seasonal outbreaks, real fall rates), cancer,
natural lightning fire with grass curing, fire crackle, taste by property, the unseen-animal fix, one falling law (weight +
wind drag against what holds it), one rotting law (Q10 and moisture), the plant books and the land's water books, the stuff
registry, fallen fruit, work that accumulates at a place, heard distress of kin, the orbital climate cycle, calorie-paced
digestion, **five real kinds of fruit** (fig, Grewia berry, marula, desert date, baobab — each with its own taste, colour,
scent and season), **smell memory** (a scent recalls what that kind did for this one before), and **Vernonia bitter pith**
that clears worms, which nothing pushes them toward.

**Last known failing test:** the scent-memory test in `tests/fruit-kinds.test.js` failed on a crash (a law number read from
the wrong group); the cause is fixed and the gate now catches it, but **the test has not been rerun**. Do that first.

## The owner's design for senses, not labels (entry 312)

One continuous world. The founders keep the labelled view — they stand for hominins raised by ape parents, a childhood we
do not simulate — and live until a real death; nobody is removed. **Everyone born in the world, and all who descend from
them, get senses only, never labels.** Any names for things they must make up themselves. Built and verified correct, and
**untestable until bands last longer**: the 18-year test raised zero children in all three worlds.

## Open questions worth more than more mechanisms

- **One kind of every food meant no food tradition was possible.** Partly fixed above. "Fruit is food" is not knowledge
  worth passing to a child; "this bitter pith helps when your guts hurt" is. The pith is the best candidate we have for a
  real tradition, because it is unpleasant and the benefit comes days later, so it would almost have to be copied.
- **How inborn pulls combine**: they all add to one score, so a weak permanent urge taxes every decision.
- **Seed dispersal**: nothing germinates, so a band cannot shape its own forest.
- **Snow falls but never lies or melts** (`snowing()` is defined and never called).
- **Nuts, grass, roots and leaves are still outside the plant books**, which found four real bugs for fruit alone.
