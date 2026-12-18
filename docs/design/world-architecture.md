# World architecture: constants, state and processes (design, 17 Dec 2026)

Owner, 17 Dec 2026: "we need to fix the design of our world, like classes in Java. Physics, chemistry and biology are above time:
they are constants. Look up the best way to organise it, so we don't do this in an unorganised way."

## The problem

Today each behaviour of stuff is its own hand-written rule ("rain washes 3% of dirt a step", "water 15%", "leaves wipe half").
There are hundreds of these, scattered through one 3,000-line file, each with its own guessed number. Adding one thing means
writing new special cases, and nothing guarantees that water, mass or energy add up.

## What others use

- **Entity-Component-System (ECS)**, the standard in games and in large agent simulations (AtomECS, krABMaga; Wikipedia, "Entity
  component system"): an *entity* is only an id; *components* are plain data (what it has); *systems* are the only code that acts,
  each on every entity that has the components it needs. Behaviour comes from composition, systems can be switched on and off,
  and data kept as one array per component runs fast.
- **Earth-system model couplers** (NCAR CPL7, CMEPS, ClimaCoupler.jl): each process is a separate component with a declared
  interface; amounts move between them only as fluxes through one place, and a **conservation checker** logs global water and
  energy so nothing appears or vanishes.

Both match the owner's idea: the laws are fixed, the world's state changes, and processes apply the laws to the state.

## The design: three layers

### 1. Constants (the laws; never changed by time or by the run)

One read-only registry, `src/laws/`, each value with its source and allowed range (`docs/ASSUMPTIONS.md` is generated from it,
so the two can never disagree):

- **Physics**: gravity, water density, speed and absorption of sound, latent heat, specific heats.
- **Substances** (one record per substance, the "classes"): water, mud, dung, urine, blood, sand, leaf, grass, wood, stone, flake,
  bone, fat, meat, fruit, root, sweat. Properties: density, state (solid, liquid, gas at the local temperature), stickiness to
  skin and hair, how wetting loosens it, how much it soaks up, how fast it dries, hardness, edge, energy and water a gram,
  whether it burns.
- **Species** (bodies and lives): mass, growth, life history, gut, bladder, hearing curve, sight, heat tolerance, gait speeds.

### 2. State (what the world is right now; the only thing that changes)

- **Fields**: one array per quantity over the grid (height, surface water, soil water, sand water, air temperature and humidity,
  plants by kind, dung, urine, fire, sound).
- **Entities**: ids with components, composed, not inherited: Body (mass, heat), Water, Energy, Gut, Bladder, Coat (what is on
  the skin and hair: dirt, lice, ticks, wetness), Hand (holding an amount of a substance), Senses, Mind (the network), Memory.
  A hominin, a leopard, a carcass and a dropped stone are all entities with different components.

### 3. Processes (the laws acting; each a small module)

Each process declares what it reads, what it writes and what it conserves, and runs in a fixed order each step:

- **Contact**: when two surfaces touch (coat and water, coat and a held handful, hand and food, foot and mud), substances move
  between them by their stickiness, wetting and soaking up. This one law gives washing, wiping, getting muddy, dirt on food and
  sponging water, with no special rules.
- **Flow**: liquids run downhill and pool; any liquid, not only water.
- **Buoyancy**: density against water decides floating and sinking, for stones, logs and bodies.
- **Phase and drying**: evaporation and condensation by temperature, wind and humidity, for water on the ground, in the air,
  on skin and in a handful of leaves.
- **Heat**: sun, shade, air, sweat, body heat.
- **Sound**: sources, spreading, absorption and each species' hearing curve (exists: entries 265, 270).
- **Biology**: digestion, bladder, growth, reproduction, disease, parasites.
- **Minds** choose acts only. What an act does is decided by the processes above, never by the mind. This is the
  "nothing scripted" rule, built into the architecture.

A **ledger** after each step checks that water, energy and mass add up (as in the Earth-system couplers); a leak is a bug.

## How we get there without breaking anything

- The new layers grow beside the old code (the strangler pattern). A process is ported only when a test shows the new version
  gives the same results as the old rule with the switch off.
- Order: (1) constants registry and the generated ASSUMPTIONS file; (2) substances, coats, hands and the contact law,
  taking over dirt, stool, urine, washing, wiping and leaves; (3) tools by property (hardness, edge, weight); (4) flow, buoyancy
  and drying for all liquids; (5) the conservation ledger; (6) the remaining old rules, one at a time.
- The work is done in its own copy of the code (a separate worktree), so the tests running from the main folder are never touched.
- Each step: test suite, a page check in Chrome, and a comparison run before it is merged.

## Honest limits

- Squares stay 250 m and steps 15 minutes; amounts are per body, per hand and per square, not grains or droplets.
- Many substance properties were never measured; but each is one number used everywhere, registered with its range.
- Speed: the processes must stay light; a slower year is a real cost and will be measured at each step.

## Migration plan and switch-over (owner, 18 Dec 2026)

The owner approved the design: build it fully on the `world-architecture` branch (all behind `--laws`), then switch over once.
Each item below is done only when: its numbers live in `src/laws.js` with sources and ranges; one process acts on properties (no
one-off rule per substance or species); `--laws` off gives byte-identical results to the main branch; with `--laws` on the ledgers
show no leaks and no broken numbers; tests cover it.

| # | Area | Status |
|---|---|---|
| 1 | Laws registry: substance family tree, inherited properties, real-time rates, generated LAWS.md | done |
| 2 | Coat: washing, drying, grooming, wiping by properties | done |
| 3 | Tools by property: digging, cracking, cutting, wear, dulling | done |
| 4 | Liquids on the ground by viscosity (urine, blood); buoyancy of dropped things | done |
| 5 | Water and energy ledgers (all changes recorded; leaks flagged) | done |
| 6 | Body heat and water: sweat and evaporation from latent heat and humidity; thirst drain from real losses (urine, breath, skin, stool) as one water budget | done: water budget by its parts (body.js; adds up to the old drain at 40 kg); heat-balance constants in the laws |
| 7 | Food as substances: every food (fruit, leaf, root, meat, marrow, nut, termites) with energy, water, fibre, protein a gram; eating, the stomach, stool from the same records | done: energy, water, residue and protein a gram; food water, stomach kg, stool and protein all derived (identical to the old tables) |
| 8 | Water on the land as one process: river, pans, soil water, sand beds, tree holes, springs with one storage-and-flow law | done for loss: one evaporation law from the weather (hydro.js) and seepage by floor, for soil, pans, sand beds and tree holes; empties at the old rates at the reference weather; sand beds and tree holes fill by rain x catchment / depth; pans' catchment and depth in the laws |
| 9 | Plants: growth, fruiting, leaf flush and drying, roots, grass, by one plant law on soil water, heat and season | done for paces: trees, young leaves, roots and grass grow by one law at paces in real days (plants.js), equal to the old rates; fruiting keeps its calendar |
| 10 | Fire as chemistry: fuel by substance (dryness, energy a gram), ignition, spread, burning out | partly: fire's loads, burn rates and spread in the laws (same values); heat of combustion on grass, wood, leaves; fuel moisture by Simard's equilibrium and the cured share, Rothermel moisture damping and the moisture of extinction (fire.js); heat-driven spread rate still to do |
| 11 | Sound: sources and hearing curves in the laws (mostly done, entries 265-270) | done: hearing curves in the species tree; background, rain noise, startle and thunder in the laws |
| 12 | Species as a family tree too (mammal -> primate -> hominin; carnivore; grazer), inheriting body laws | done: Animal -> Mammal -> Primate -> Hominin, Herbivore, Carnivore; Fish; every kind of the hominin world joins the tree and inherits its family's laws (hearing, metabolic exponent, body water); body sizes and life histories listed from config.js in LAWS.md |
| 13 | Mass ledger (food in, stool and body change out) | done for coats, ground spills and stool (made in the gut, passed, on coats, broken down; daily check: gaps under 0.001 g); coat soiling now comes out of the stool (was added from nothing); food on the land is in abstract units, not yet grams |
| 14 | Old one-off rules retired, each checked against its replacement | to do at switch-over: remove the old code paths each law replaced (body water, food, water on land, plants, fire, tools, coat, sound), keeping `--laws-mask` for attribution until then. Behaviour and mind rules (instincts, predators, mating) are biology, not physics: they stay, each registered with evidence |
| 14b | Senses by property: smell (putrid decay chemicals, volatility), taste (sweet, bitter) on substances; inborn reactions to a few properties in the species tree (aversion to decay smells), everything else learned; disgust from the smell of decay wherever it comes from (smell.js), not from a list of things | done for putrid smell and disgust; sweet and bitter set on foods, their inborn pulls still to wire; colour later |
| 15 | Full-year comparison on 8 worlds, page check in Chrome, then switch-over: `--laws` on by default, old paths removed | to do |
