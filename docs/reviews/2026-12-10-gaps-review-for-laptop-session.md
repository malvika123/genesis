# Gaps review and ordered fix list (10 Dec 2026), written for the laptop Claude Code session

Written by Claude in a cloud chat at the owner's request ("check what lacks in our hominins, the sim hominins, even the animals, the whole world"). **Read from GitHub `develop` at `ce4c191` (Entry 205, 7 Dec). Docs were read and the code was grepped; the simulation and `npm test` were NOT run.** If the laptop holds newer work, trust it over this file. This is a reading of our own records, not new research: every item below still needs its sources checked online before building (`CLAUDE.md`).

## 1. The main finding: the survival loop, not a missing feature

Hunger still kills about 18 of roughly 60 hominins a year (entries 194-205). What the entries show together:

- Doubling plant food cut hunger deaths only 18 -> 15 a year (194). Food amount is not the main limit.
- A third of every waking day goes on the mate action (20-48% of steps); eating gets 4-18% (197).
- About 96% of mate tries do nothing (199); 76-88% are made while not ready, although the brain senses its own readiness (200).
- The mate action pays about 0.03-0.04 reward a step, more than eating or moving (200). The reward is a rare jackpot (`a.bonus[5] += pull`, near 1) with no cost for failed tries.
- Removing the inborn pull (`--lust 0`) does not remove the habit (198): it is learned. Cutting the bonus to 0.2 did not cut it (201); to 0.05 it did, but survival was split and then worse on new seeds (202-203).
- About half of all eat steps raise no energy, whatever the mating reward (204).
- Who starves: adult females neither pregnant nor nursing, 63% against 21% of adult males (205). Cause not shown.
- A protected year of practice made things worse (196).

Reading: the brains learn "try to mate" from a jackpot reward far more than "eat", and the mating reward size is not checked against the real record. Fixing this comes before adding more world.

## 2. Gaps by area (from `docs/GAPS.md`, `BUILD-PLAN.md`, `TEST-LEDGER.md` and the code)

**Hominins.** Brains: a bigger brain does not help (107); chains stop at 2-3 steps (87); learning from others is bred out (25). Body: growth is not held back by a poor diet (126, FAILED row in the ledger); the body model's survival cost is untested with a matched arm; strength is not used in the hold or in climbing (NOT BUILT). Social: grooming, play, comforting, making up (NOT BUILT). Senses: smell and taste memory (NOT BUILT). Groups: several bands exist but no moving between them (no dispersal code found). Time: a year is 3 days; at a real year a 60-person band dies out before a first birth (147, 154-157). Culture: no kept fire, no shelter; fire-making frozen; language not started.

**World and animals.** The default world has 6 kinds (antelope, hare, buffalo, hyena, leopard, sabre-tooth: `HKINDS`, `src/config.js`). Dinofelis, Homotherium, giant hyena and extra plant-eaters (giraffe, horse, pig, hippo...) exist but are off by default. No crocodiles or hippo danger (the code says "a later step"). No plant-eater can hurt anyone. Flora and small animals (insects, birds, frogs, fish in habitats) NOT BUILT; termites only. Seasons: one wet season against two rainy periods today (Pliocene unknown). Missing: water refuges, thunderstorms and fire in the valley, bones and healing.

**Checks.** Validation gate (192): none of 8 worlds passes the adult-loss or band-area bands. Reality checks 2 of 7 pass (B24). Ledger rows UNTESTED: tree-nest heights, body model on/off matched, more-herds persistence. Cloud runs (item 30) await the owner's decision.

## 3a. Do this FIRST (the owner, 11 Dec 2026): the fixed-habit probe, to split "the world" from "the brains"

The band cannot survive one year, and real weather killed more (laptop entries after 205, not yet on GitHub). Before any other fix, one diagnostic probe, labelled as such (like the chain probe and the brain-size probe; CLAUDE.md allows "diagnostic probes outside the world"; never a result, never the default):

- **Same world**: real weather, food, water, predators, seeds and settings as the current default; nothing else changed.
- **One arm**: the band's brains are bypassed by a fixed, simple habit: eat when hungry (the best food in reach, else move toward the nearest food seen), drink when thirsty, stay within reach of the group, sleep in a tree at night, flee a seen hunter. No learning. A switch (e.g. `--fixed-habit-probe`) that is off by default; the identical-worlds check must show the default unchanged.
- **Other arm**: the normal learning brains. Same seeds (at least 8), 365 days.
- **Prediction written before**, with the decision rule: if the fixed-habit band survives the year at a real-range rate (adult loss near wild chimpanzees') and the learning band does not, the world is livable and the fault is in the brains (rewards, the mate-versus-eat balance, step 1 below). If the fixed-habit band also dies, the world is too harsh or wrong somewhere: trace causes of death (`state().deaths`) and look at food, water, weather and predators before touching the brains.
- Report deaths by cause, by sex and age class (as entry 205), and energy over the year, for both arms.
- This probe never becomes the main scenario and is never used to tune numbers toward survival; it only says where to look.

## 3. Suggested order (after 3a) (each step: sources checked online first, one switch, prediction written before, paired seeds, both ends of any uncertain number, a ledger row)

1. **Mating reward against the real record.** Source how rewarding mating is to a chimpanzee against a meal; compare with the registered `mate bonus`; then arms: bonus paid only when ready; an empty try with a cost. (Next steps already named in entries 200 and 205.)
2. **Why do adult non-breeding females starve?** Trace them: age, body size, rank, food taken, energy in the 30 days before death, an earlier baby. Then, only if sourced, a test of food sharing to hungry grown females (see the male-provisioning note in `docs/design`).
3. **Why half of eat steps give nothing** (204): trace what the hominin tried to eat.
4. **Re-run the validation gate** (192) after 1-3; report all fails.
5. Grip and escape: strength in the hold, climbing as escape (items 23-24, 32).
6. Real predator guild and dangerous water (crocodile, hippo) switched on by default only after the identical-worlds check and a balance run.
7. Social behaviour (grooming etc.), smell and taste memory, flora and small animals, real-length year, several bands with dispersal (items 17-20, 25-26).

## 4. Hand-over note for the laptop session

Read `CLAUDE.md`, this file, then entries 194-205 in `docs/FINDINGS.md`. Do not start step 2 or later until step 1's prediction is written. Nothing here is tuned toward survival: the aim of step 1 is whether the reward size matches the evidence, and the answer may leave hunger unchanged.
