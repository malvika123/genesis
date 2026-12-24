# Genesis — guidance for working on this project

## The guiding principle

**The world should be as close as possible to how Earth really was from the beginning of time for
humans and animals.** Every new feature is judged against that. When there is a choice, pick what
matches real Earth — its physics, climate, geography, biology and the evidence about early humans and
animals — over what is convenient or looks nice. Research it when unsure (biology, anthropology,
climate science) rather than guessing.

That means, for example:

- The first humans start with nothing: no clothes, no tools, no fire, no language, no shelters. Any of
  these must be *discovered* by the creatures themselves, not given to them.
- Nature works the way it does on Earth: a round planet with local day and night, seasons by latitude,
  the water cycle, prevailing winds, mountains that are colder and wring rain from the wind, salty
  seas, rivers that run downhill, forests where it is warm and wet enough.
- Bodies and lifespans follow real species: how fast they grow, when they can breed, how many young,
  what they eat, how they sense the world, how cold or heat affects them.
- Where the simulation must simplify (a coarse grid, a year squeezed into 3 days, exaggerated mountain
  heights on the globe), say so honestly in the README and the About tab.

## The other rules the owner has set

- **Autonomous.** Nobody scripts behaviour. Creatures have their own neural networks and learn by
  reinforcement from what their bodies feel. Teaching, sharing, cooperation, tools, culture — all must
  emerge on their own. Survival needs (food, water) may be hard-wired like a brainstem; everything else
  is learned.
- **Honest minds.** What the page shows a creature thinking must come from its real network, translated
  into plain words — never invented text.
- **Whispers** (the owner's "god speaking through intuition") are the only outside influence: small
  nudges to a creature's brain, delivered in sleep or quiet moments, never commands.
- **Grow in patches.** Start simple and add realism step by step, checking after each step that the
  world still works.

## Realism rules (the owner, Nov 2026)

- Every number in the model comes from research, or is recorded in `docs/ASSUMPTIONS.md` as an
  assumption with the range research allows. Do not invent mechanisms of our own.
- **Never tune a number toward an outcome** (survival, "becoming human"). If realistic numbers fail,
  something real is missing: find it. Test uncertain numbers at both ends of their range.
- Traits change only through inheritance and selection, never by use or disuse in a lifetime.
- **Nothing is gifted, above all the brain** (the owner, 18 Nov 2026): every run of the main scenario starts with ape-sized brains (the inherited size trait `bs` of the founders, about a third of the modern ceiling) and the trait changes only by
  inheritance and mutation, generation by generation; whatever grows, grows on its own, and the result is read from what the world did, never from what we handed it. Exceptions are labelled, never the main result: **controlled test arms**
  (for example founders with a different `bs`, to measure whether a bigger brain pays: they are comparisons, not discoveries), **diagnostic probes outside the world** (the chain probe by brain size), and the `--sapiens` option (a labelled
  thought experiment with a modern brain). Nothing is steered toward the outcome: not the learning rule, not the rewards, not the mutation rate (registered, tested at both ends).
- The main scenario is early hominins, East Africa, about 2.5 million years ago (`docs/HOMININ-PLAN.md`);
  the aim is to run down the generations and compare with the real record.

## Nothing happens without a cause (the owner, 20 Dec 2026)

Every change in the world must be caused by something in the world — and the cause must be *visible*, not traced down to atoms.

- A stone lies there because the ground it eroded from is above it, or a river carried it; a stone moves because somebody picked
  it up. Fruit falls because its weight and the wind beat what held it. A branch comes down in a storm, not on a flat chance.
- Nothing is created and nothing is destroyed, only moved or changed. Matter that leaves the model (fruit taken by birds we do not
  simulate, leaves rotting into soil) must leave **by name**, recorded, never by vanishing. The books must balance — `plantLog`
  and `plantCheck_` in `src/ledger.js`, with the water, energy and matter ledgers.
- **Where to stop:** at causes a person standing there could see. Wind, weight, animals, hunger, illness, rot. Not molecules, not
  chemistry below what the evidence gives us.
- A bare `rnd() < p` with no named cause is the smell of a missing reason. The chance is fine; what it stands for must be stated.

## Before any test run (the owner, 21 Dec 2026)

Run `node tools/before-run.js <findings folder>` and fix whatever it names. It refuses a run when:

- a number in the laws has no real source or reason, or sits outside its own range;
- a **contested** number has been given a side: where the evidence points both ways the default must be neutral, the range must
  allow both, and the run decides — not us;
- a switch is ON by default (nothing may be gifted to a run that did not ask for it);
- a per-square store is missing from `src/stuff.js`, so the property-driven processes would silently skip it;
- there is no `prediction-written-before.txt`, or it is too thin to be falsifiable, or it makes fewer than two guesses — one
  pattern is too weak a constraint, because a single pattern can always be fitted by cheating (Grimm et al. 2005,
  pattern-oriented modelling: use several real patterns at once);
- `run.sh` changes into the wrong folder and would write its results somewhere else (this has happened).

**Against false positives:** a switch can be ON while its code never runs — the fallen-fruit store existed only when sand streams
were switched on, so the feature did nothing for a day while every check passed. Each feature calls `used('name')` where it really
acts, and `tests/features-really-run.test.js` runs one world with them all on and fails if any made no mark. **Add a `used()` call
to every new feature**, or a result from it may be a false positive.

## Build it in the new design, or it is debt (the owner, 22 Dec 2026)

"We need the new design, it's the right way; new things should be built this way else we will keep accumulating debt."

- **A new mechanism is built in the laws path alone.** Not in both, and never in the old path "for now". A feature written twice is a
  feature with two answers, and the comparison between the two worlds stops meaning anything.
- `LW('area')` marks a place where the two worlds still fork: the laws one way, an old hard-coded rule the other. **There were 55 on
  22 Dec 2026, and the number may only fall.** `tools/before-run.js` counts them before every run and refuses one that raises the
  count. Lower the budget there when forks are retired; never raise it.
- If a new feature seems to need an old-path twin, that is the sign to **retire that fork**, not to add one.
- This is separate from the switch-over. Building new work on the laws is a decision for today; making the laws the *default* waits
  until the starvation gap is explained, because nothing may be made default that kills three times as many people without a reason.

## A wrong law is worse than a wrong feature (the owner, 22 Dec 2026)

"So far I have felt that the wronger the laws that need to be constant, the wronger the world, and the more chances of collapse."

The laws are load-bearing. A wrong feature spoils one thing; a wrong law spoils everything that reads it, and the world falls over for a
reason nobody can trace back. So:

- **A law gets more checking than a feature, not less.** Before it goes in: a source, a range, and - where one can be had - a check at the
  far end that was not fitted. The clinging-film law was anchored at honey (about a millimetre, which anybody can see) and then gave water
  1.6 micrometres on its own, which is what a water film on skin really is. That agreement is the evidence; the anchor alone was not.
- **A number I reason out is not a law.** Twice in one session a guess of mine stood where a measured law belonged: grains had to stick
  together before a hand could hold them (dry sand plainly sits on a palm), and a solid's sentinel viscosity of 1e12 was read as a real
  measurement (it gave a stone a film 170 metres thick). Both were caught by printing what the law said and looking at it, not by the code
  failing. **Print what a new law claims, across its whole range, and read the numbers before trusting it.**
- **Where the evidence points both ways, the law stays neutral and the run decides** - already the rule for contested numbers in
  `tools/before-run.js`, and it applies hardest to the laws everything else stands on.
- **One law, written once.** A law written twice has two answers; the same law written per-thing is a list wearing a law's clothes. Both
  have happened here (see `docs/CAUSE-AUDIT.md`, faults 7 and 8: `pickUp`'s list of seven named things, and "a hollow holds water" written
  separately for pans, tree holes and dug scoopholes).

## A substance declares what it is made of (the owner, 22 Dec 2026)

"Let's have the code structured in this way only so you follow this - not labels at one place, something at another. Consistency, like big
orgs or companies have."

A convention is something people mean to follow. This one did not survive a single session: the design document saying substances must be
derived from what they are made of was written, and two hours later `modulusGPa: 12.3` was hand-typed onto wood in the same file, to get a
blow law working. Nothing objected. So the rule is no longer written only in a document - it is **enforced in three places**:

- **The builder refuses it.** `madeOf(parent, recipe, structure, own)` derives `density`, `kcalPerG` and `modulusGPa` from the recipe and
  **throws** if any of them is passed in by hand.
- **An override must argue for itself.** Where a measurement beats the derivation the measurement wins - that is the rule - but it goes in as
  `measured: { ... }` with a source that says *what the recipe gave and why it is being overridden*. The gate fails an override whose reason
  does not mention the recipe. Every override is recorded on the substance in `overrides`, so they can be counted.
- **The debt may only fall.** `tools/before-run.js` counts substances still declared as a bag of hand-typed numbers (**23 of 24 on
  22 Dec 2026**) and refuses a run that raises the count - the same ratchet as the `LW()` forks. Lower the budget as substances migrate;
  never raise it.

`tests/matter.test.js` tests the enforcement, not the intention: that the builder throws, that an override is recorded, and that the gate
still ratchets.

**Migrating a substance must not move the world.** Wood's recipe (cellulose 45 / hemicellulose 30 / lignin 25, USDA Forest Service) gives a
cell wall of 1,445 kg/m3 against 1,430-1,530 measured, and at 48.4% solid a density of **700 kg/m3 - the same 700 that was typed there
before**. Check that equality before trusting a migration; if the derived number differs, say so and leave the measurement in place with its
reason, rather than letting a refactor quietly change what things weigh.

## Laws act on properties, not on named things (the owner, 20 Dec 2026)

A law is written once and applied to everything that carries the property, never called thing by thing.

- `src/stuff.js` is the one place that says what stuff the world holds and what substance each is made of. Processes sweep it and
  read properties: rotting reads `decayDaysAt20`, falling reads `density` and `holdN`, burning reads `heatMJkg`.
- Add a new kind of stuff there once, and every property-driven process picks it up. A process that names fruit, nuts or wood is a
  rule wearing a law's clothes — that is how fallen fruit came to sit outside the weather for a day.

## Principles of the mind (the owner, Nov 2026; checked against evidence)

- **Fear is the teacher.** One painful experience can teach a lifelong fear (single-trial fear learning; monkeys learn
  to fear snakes from one sight of another's fear: Mineka). Some things are feared far more readily than others.
- **Help is survival.** Lasting social bonds raise survival: baboon mothers with strong bonds raise more surviving
  infants (Silk et al. 2003) and live longer (Silk et al. 2010).
- **Hunger and thirst come first.** A starving or parched body thinks of little else: hunger overrides thirst, anxiety,
  fear of predators and the wish for company (mice: Burnett et al. 2016), and shuts down play. It wins most when food
  is within reach; a predator about to strike can still win over it.
- Only true reflexes are automatic (blinking, a startle, an infant's grip). Running, climbing, hiding are choices with
  inborn pulls. **Verify every claim online before building it** — the owner's ideas included.

## How to work on it

- Keep `docs/BACKLOG.md` current: every bug, idea or verified fact that is not yet built goes there, so nothing is lost
  in long discussions (the owner, Nov 2026).

- After any change to the world, run `npm test` and check balance across seeded worlds (e.g.
  `npm run worlds`, or the 60-day comparison used during development): people should survive and have
  children, herbivores and predators should not routinely die out. Trace causes of death
  (`state().deaths`) before tuning.
- Log every survival test in `docs/FINDINGS.md` (outline at its end, including the **Version.** and
  **Data.** lines), keep result tables in `data/findings/`, and keep `CHANGELOG.md` current: the Research
  page (`research.html`) is built from these files, so it updates itself.
- Keep the engine (`src/`) free of browser code so it runs headless.
- Develop on a branch, merge to `develop` when balanced; `develop` is what GitHub Pages serves live.
- Copyright (c) 2026 Malvika Sen, MIT licence. Commit as the owner with a co-author line for Claude.
