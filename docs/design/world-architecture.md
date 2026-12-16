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
