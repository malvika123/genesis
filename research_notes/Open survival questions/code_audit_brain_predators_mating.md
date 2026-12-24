# Code audit: brain, predators, mating (14 Dec 2026)

Read-only audit of branch `season-fixes` in `~/genesis-dev`. I edited no code. The 13 Dec scan (`docs/reviews/2026-12-13-survival-scan.md`) covered energy and water, and I have not repeated it. Line numbers are for today's `src/`.

**How I checked.** I read `src/brain.js`, `src/lessons.js`, the reward, choice, mating, attack and cycle parts of `src/sim.js`, `realDensities` in `src/creatures.js`, `src/senses.js` and `src/mind.js`. I then ran four short probes, each 2-5 valley days with `nice` and under a minute. They used the entry 244 setup with the realistic-valley defaults, but without the settling year (`spinupDays: 0`), so they show the first days only. The scripts are outside the repo, in the session scratchpad: `rew.js`, `rew2.js`, `atk.js`, `give.js` and `hunt.js`.

**Clock check.** On both the globe and the valley a step is 15 minutes (`DAY = 96`). Only the year (`TY`) and the square size change: 288 steps and 3 km on the globe, 35,040 steps and 250 m in the valley. So per-step rates set for the globe are correct per hour and per day. They go wrong only when they stand for something yearly or something tied to the square size.

## Ranked findings (largest likely effect on survival first)

### 1. Since the real feeding-speed fix, eating gives about 1/40 of the reward of a mating, so the brain's special learning tools learn almost nothing about food

- **Where.** The reward is the drop in each drive plus bonuses (`sim.js:323-342`). Hunger's drive is `3*hu^2` on the 0-100 store (`sim.js:328`). The mating bonus is `SOC.mateBonus * pull` = 1.0, given to both partners (`sim.js:1340-1341`). Four tools act only on rewards above a fixed 0.3:
  - sleep-replay memory (`sim.js:659`, `|r| > 0.3`);
  - backward replay of the path that led to a reward (`sim.js:663`, `r > 0.3`);
  - the path youngsters copy from an elder (`sim.js:665-668`);
  - copying by visible result (`sim.js:836`, `lastR / 0.3`). Its comment assumes "a good meal is a reward of about 0.3".
- **Why it is wrong now.** Entry 239 (`--intake-rate`, now a valley default) correctly capped a 15-minute bite at the Kibale rates. My arithmetic for a 30 kg female:
  - 1 store unit is about 190 kcal.
  - A fruit step gives about 0.96 units; a root step about 0.47.
  - The hunger reward for one fruit step is 0.011 when nearly full, 0.029 at half and 0.052 when starving. A root step gives about half that.
  - A 42 kg male gets about 30% less.
  - Before entry 239, one bite could give up to 48 units, a reward near 1. That is why the 0.3 thresholds made sense for food.
- **What the probes showed (seed 1, 2 days, 11,520 hominin-steps).**
  - The average reward for a step that relieved hunger was 0.027. The largest was 0.28, probably meat. None passed 0.3.
  - Of the 109 rewards above 0.3, 107 were matings (mean 1.05, largest 2.0).
  - After 2 days on seed 2, the sleep-replay memories held 243 "mate, good" moments, 252 "move, good" moments (see finding 2) and only 10 "eat, good" moments.
  - Among adults awake on seed 3, 10.5% of steps went to the mate action and 6.5% to eating.
- **Why this matters.** A whole day of eating at half hunger is worth about 0.3-0.4 in reward, less than half of one mating. Replay, backward replay, the one-try boost (`d > 0.5`, `sim.js:690`) and copying by result now carry mating almost only. Entries 201-202 already showed that the size of the mating reward moves the eating share from about 10% to 33-57% of steps.
- **Likely effect.** Large. I think this is the main reason the band does not learn routes to food (see also finding 9 on the reach of learning).
- **Suggested fixes (switches, off by default; no number tuned toward survival).**
  - **a) `--hom-gut`.** Give hominins the stomach that hunters already have (`gutOn`, `feltHunger`, `sim.js:2081-2086`; backlog A30). Hunger would then be felt from stomach fill as well as from the 14-day store, so a meal becomes a felt event, as it is in real animals. Gut-fill and stomach-stretch satiety signals are well documented (textbook; the code already cites this for hunters). The stomach size and emptying time for a 30-40 kg ape need research and registering. Chimpanzee food takes about 24-48 h to pass through the gut (unverified).
  - **b) `--replay-rel`.** Trigger memory, backward replay and path copying on the surprise relative to the creature's own recent spread of surprises, not on a fixed 0.3. Replay is driven by reward relative to what was expected (Ambrose et al. 2016, already cited at `brain.js:440`). The scaling factor is an assumption to register.
  - **c) Energy-gated mating reward** ("arm C" in `docs/design/mating-reward.md`). The direction is sourced: hunger lowers the wish to mate. Not yet built.

### 2. The partner's half of the mating reward is credited to whatever the partner happened to be doing

- **Where.** `sim.js:1341`: `b.bonus[5] += SOC.mateBonus * pull(b, a)`. `b` is whichever ready partner stood within the 3×3 squares. It did not have to choose to mate. Its next reward is credited to its own last action (`a.rk`, then `learnStep`, `remember` and `notePath`, `sim.js:659-706`), which may have been walking, eating or anything else.
- **Evidence.** In the seed 2 probe, 252 of the 495 mating-sized memories (about half) were stored under a move action, not a mate action. These are replayed in sleep as "walking here paid 1.0".
- **Likely effect.** Medium to large. It adds noise to the value estimate and teaches random actions with the strongest signal in the model.
- **Suggested fix.** `--mate-credit`: the partner's reward counts only if the partner also chose to mate that step, or is credited as a mate action. This is a credit-assignment correction, not a tuned number.

### 3. A mating costs the male about 200 times its physical cost, and a call about 40 times; the physics version is built but off

- **Where.**
  - Mating: `sim.js:1326`, `mal.e -= SOC.actPhys ? actCost(mal, 3, 15) : 0.5`.
  - Calls: `sim.js:919`, `a.e -= SOC.actPhys ... : 0.02`.
  - `SOC.actPhys` is off even in the valley (`world.js:268`; entry 245).
- **Size.**
  - For a 42 kg male, 0.5 units is about 133 kcal. Fifteen seconds at four times resting costs about 0.6 kcal.
  - A call costs 0.02 units, about 4-5 kcal. The physics value is about 0.1 kcal.
  - At the measured 3.3 matings a day, a male pays about 1.65 units, about 440 kcal a day. That is roughly 29% of his travel-free daily burn of about 5.8 units.
  - In the probe, adults called about 14 times a day, which is 0.28 units (about 60 kcal) a day. At 55 calls a day it would be 1.1 units, about 15% of the burn.
- **Likely effect.** Large for adult males: 10 of 17 starved in `N_1`.
- **Fix.** Make `--act-physics` a valley default. It is physics-based, like `--walk-square`. The 4× and 2× effort factors are registered assumptions; the result barely depends on them.
- **Ledger bugs found on the same line.**
  - The ledger line for the male's mating cost (`O['mate'] += 0.5`) sits after a `//` on `sim.js:1326`, so it never runs. Ledger totals after entry 247 leave out the mating cost.
  - `sim.js:1350-1351` writes every food gift twice, to both `give12b` and `give12`. A sum over `_ot` counts gifts twice.

### 4. (Outside my brief but large; measured) Mothers hand over 12 units a gift, about 1.15 gifts a day: more than their whole day's burn

- **Where.** `sim.js:1346-1351`: `a.e -= 12` for every gift. The only check is that the mother has energy above 40. The child may be nearly full: its gain is capped at 100 and the rest is lost.
- **Probe (seed 1, 2 days).** The 10 mothers made 23 gifts, 1.15 a day each. That is 13.8 units, about 2,600 kcal a day, against a travel-free burn of about 6.3 units. Averaged over all adults it is 3.4 units per adult-day.
- **Why this is not the earlier scan.** The 13 Dec scan (bug 2, `--give-fair`) fixed what the child receives. It did not size the gift itself or limit how often it can happen.
- **Real value.** Chimpanzee mothers pass infants small amounts, mostly hard-to-process foods. I found no kcal figure (unverified).
- **Likely effect.** Large for mothers. In `N_1`, 12 of 12 "female other" died of hunger.
- **Suggested fix.** `--give-size`: a gift is one step's worth of what the mother could feed herself (the `eatCap` rate), and only up to the child's room to eat. The size of a gift is an assumption to research.

### 5. Adult hominins spend about 10% of waking time on attacks that cannot happen

- **Where.** The "prey beside" sense counts any plant-eater for a hominin (`senses.js:30-35`, used at `senses.js:396-407`). The inborn pull to attack follows from it (`brain.js:120-124`). But `--no-big-attacks` (part of the bundle) drops any target over 15 kg (`sim.js:1595`), and then nothing happens.
- **Probe (seed 3, 2 days).** A_ATK took 563 of 5,565 adult waking steps (10.1%). In 543 of them a plant-eater was within the 3×3 squares, but in none was one of 15 kg or less.
- **Second bug.** The 15 kg filter reads `preyKg(o)` before a herd's young are drawn (`drawHerdKg`, `sim.js:1675`). A hominin therefore never reaches the herd's small young.
- **Real value.** Chimpanzees spend far below 1% of their time hunting (unverified).
- **Likely effect.** Medium: about 10% of waking time is lost, close to all the time spent eating.
- **Suggested fix.** `--small-prey-sense`: when `noBigAtk` is on, "prey beside" counts only prey the hominin could take, and the young are drawn before the filter. This makes the sense match the switch's own intent.

### 6. Predators

- **6a. Passing up a hominin stops the hunter from attacking anything for a day.**
  - `sim.js:1650` and `1654` set `a.kcd = SOC.passCd` (96 steps in the bundle). Any attack needs `a.kcd === 0` (`sim.js:1587`).
  - The intent (entries 151-153; `ASSUMPTIONS.md:337`) was to leave *that hominin* alone. In fact, a hunter beside the band cannot take antelope either, so it goes hungry. Its pull to attack is `10.25 × hunger` (`sim.js:496`), and hunger makes it chase. Entry 243 measured 77-85% of hunters still beside the band hours later.
  - Effect: medium, sign uncertain.
  - Fix: `--pass-target`, a pass memory per target (that hominin's id until a set step).
- **6b. Hunters have an inborn pull toward people (weight 4, against 6 for plant-eaters; `brain.js:162-165`). The "hunters pass up primates" rule acts only at the final strike (`sim.js:1653`).**
  - Prey-preference indices (Hayward et al.; leopard 0.55, hyena 0.03) compare kills with what is available, so they cover searching and stalking as well as striking.
  - With `realDensities` filling a 4.5 km zone around every hominin (`creatures.js` `realDensities`; the probe held 30-37 hunters near 60 hominins), hunters gather at the band.
  - Fix: `--avoid-approach`, which scales the inborn pull toward people by each kind's `homAvoid`.
- **6c. A failed attack always takes 25 of 100 health from a hominin (`sim.js:1767-1768`). No source.**
  - Four misses kill. Health returns at only 0.05 a step, about 4.8 a day (`sim.js:252`).
  - Wound deaths are recorded as "killed by a predator", so the real share of encounters that kill is above the 0.18 / 0.35 now set from Boesch.
  - The bite also sets `rage = 1`, and rage is an inborn pull to attack (weight 2.5, `brain.js:119`). With `--confront` off, that attack has nothing to hit. So a bitten hominin is pulled toward a no-op as hard as toward flight.
  - Fix: register the wound size as an assumption to research (injury rates in Boesch 1991 and Cheney et al. 2004). Add `--no-rage-atk` for hominins without `--confront`.
- **6d. `--hom-try 0.01` was fitted at the old speed.**
  - It was fitted in entries 151-153 at valley speed 1. The valley now runs at speed 12, so hunters cover 2-8 times more ground per step.
  - The probe saw no attacks on hominins in the first 5 days, but that is too short to judge.
  - Fix: re-measure attacks per person-day against the target of 0.082% (Boesch 1991) under today's defaults before trusting the fit. This is a measurement, not a new number.
- **6e. Leopard food need.** The code uses `need: 4.2` kg a day (`config.js:362`). The report cites about 2.2 kg a day (Owen-Smith & Mills 2008). A higher need means hungrier hunters and a stronger pull to attack. The real figure needs a check (unverified). Effect: small to medium.
- **Day and night.** Hunters are more awake at night (`circ -0.6`), and a sleeping hominin is easier to take (`atkHomEasy`). That fits the record (Moremi leopard kills all at night, dawn or dusk). No bug.

### 7. Exploration reward: the "new place" block is 1 km² in the valley against 144 km² on the globe, and it is not moved when the window moves

- **Where.** `sim.js:267-277`. The block is 4×4 squares. Each new block gives 0.12 × curiosity × 1.6 × (1 + 2 × boredom), about 0.19-0.58. Above 0.3, it also triggers memory and backward replay.
- At one square a step, a walking hominin finds a new block about every 4 steps. On the globe it was about every 27.
- `shiftWindow` (`openvalley.js`) moves the remembered places `mw`, `mf`, `hf` and `tr`, but not `a.vis`. It does not move `a.cx` / `a.cy` either; those are only used with `--company`, off by default. After a shift, the visited-place map no longer matches the land, and "new place" rewards fire again.
- **Likely effect.** Small to medium: it pulls the band to spread out against `--fidelity`.
- **Fix.** `--novel-km K`, a block size in km. Keep the globe's meaning or register a sourced home-range scale. Shift `vis` (and `cx` / `cy`) with the window.

### 8. Mating rules

- **Nursing mothers do not cycle.** This is correct. Conception and birth set `cd = S.cd` (4 years, `config.js` HOMININ), and `cd` does not count down while pregnant (`sim.js:102`, `1332`, `2554`). Readiness needs `cd === 0` (`sim.js:60-69`). Losing an infant resumes cycling after 74 days (`sim.js:113`; sourced 45-94).
- **Cycle.** `CYC`, `SWELL` and `FERT` are tied to `TY` and are correct in the valley (36, 13 and 5 days; `sim.js:2148`).
- **Hunger does not lower the mating reward or pull above 45 energy.** `--hunger-mate` (entry 218, direction sourced) is off by default (`world.js:292`). Fix: make it a valley default together with finding 1c.
- **Each try takes a whole 15-minute step**, successful or not. A chimpanzee copulation lasts seconds (unverified, about 7-15 s). In the probe, 10.5% of adult waking steps went to the mate action.
- **A ready partner is sensed from 6 times the sight range** (`senses.js:322-334`), about 4.5 km in the valley, asleep or awake and through hills. Small effect.
- **The founders all start cycling at once.** In a real community most adult females are pregnant or nursing at any time; cycling is perhaps 15-20% of adult female life (unverified). This inflates mating in the first months. That is founder set-up, outside the code audited here.
- **Real mating rates (unverified, from memory).** Chimpanzee females in full swelling mate up to several times an hour (Tutin; Goodall). Averaged over all adult-days the rate is far below 3.3 a day, because so few females are cycling.

### 9. How far ahead learning reaches (`GAM` 0.97, `LAM` 0.8 per step)

- `config.js:56-59`.
- **Not a unit error.** A step is 15 minutes on both maps.
- The horizon is about 33 steps, roughly 8 hours. The credit trace halves in about 2.7 steps, roughly 40 minutes.
- With food rewards of about 0.03 (finding 1), walking 8 steps to a fruit tree is credited about 0.13 × 0.03 ≈ 0.004. Without backward replay, routes to food are not learned; the inborn pulls do that work.
- Entries 180-181 tested 0.90-0.99.
- `ASSUMPTIONS.md:230` files the learning settings as "model settings, not biology". Fix 1 matters more than the value of `GAM`.

### 10. Smaller items

- **Thirst has a sudden jump in discomfort below 15** (`+1`, `sim.js:329`); hunger's was removed (`SOC.refeed`). So dropping below 15 water is a −1 event, and drinking back above it a +1 event that triggers replay. Hunger has no such event. No source either way. Fix: treat both drives the same, as a switch.
- **`imitate`, `imitateAt` and `imitateVoice` add to the weights without the ±6 clamp** used everywhere else (`brain.js:509-577`). Small.
- **Stress (`stress > 0.5`) cuts learning to 0.7×** (`sim.js:691`). A starving body therefore learns food a little slower. The "cortisol" direction is sourced in the comment; the size is not.
- **`lessons.js` only reports.** It probes the brain and logs; it does not change the world. No issues.
- **`mind.js` holds only display text.** No clock or square-size numbers.
- **Every use of `TY` in `sim.js`, `senses.js`, `creatures.js` and `items.js` is right for the valley year:**
  - cycle and resume times;
  - pregnancy loss at `0.2 TY`;
  - carrying age;
  - the rates of newcomer arrivals and of disease;
  - age in years.

  One exception: `--old-mating`'s male wait of `0.1 TY` becomes 36 days in the valley. It is off by default.
- **Fixed per-step chances** (falls from trees, lightning, whispers, animal calls) are per 15 minutes on both maps. The valley has no thunderstorms (entry noted in FINDINGS), so the lightning rule's 3 km assumption does not matter now.

## What to test first (cheap, measurement only)

1. **Reward histogram by action under today's defaults, after the settling year.** Prediction: under 5% of replayed memories are eating.
2. **Ledger day for adult males and mothers** once the commented-out `mate` line and the double-counted gift are fixed. Prediction: matings, calls and gifts together exceed 20% of outflow for males and 50% for mothers.
3. **Attacks on hominins per person-day** with the 6d defaults, against 0.082%.
