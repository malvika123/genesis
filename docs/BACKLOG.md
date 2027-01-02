# Backlog — everything found, decided or verified but not yet done

Kept so that points raised in long discussions are not lost (the owner, 12 November 2026). Each item says what it is,
why (the evidence or the finding), and what it waits on. When an item is done, move it to the research log
(`docs/FINDINGS.md`) and the assumptions register (`docs/ASSUMPTIONS.md`) and delete it here.

Rules for every item: verify online first (the owner's ideas included); one change at a time, with a switch; a paired
test on the same worlds; never tune toward survival.


## 0. Fable's advice — every item a commitment (the owner, 16 Nov 2026: "whatever Fable said, we need to do it no matter what")

Source: `docs/reviews/2026-11-16-fable-big-picture.md` (every word kept); summary in `docs/HOMININ-PLAN.md` (THE ROADMAP and after).
Worked in the roadmap's order; status kept here.

| # | Commitment | Stage | Status |
|---|---|---|---|
| F1 | Detectable hunts: an alert prey that sees an attack makes it fail; detection and success sourced separately; a herd stays alert after a failed attack; vigilance tied to eating and sleeping; judged by kills per hunter per day | 0 | next (prey flight, entry 84, built) |
| F2 | Faithful-day table, frozen: the world checked against field data (life history, day, diet, danger, social life, learning times), shown with its fails | 0 | to do (~3 weeks) |
| F3 | Chain-learning probe: can the brain learn a multi-step chain (stone → strike → flake → carry → cut)? plus L0, a delayed-response probe | 0 | done (entry 87): 2 yes, 3 half, 4–5 no; memory 2–4 steps. Next: the probe with copying from a skilled elder |
| F4 | A second, real-length-year clock for learning questions (test A40, a 12-day year, first) | 0 | to do |
| F5 | Count repeats, not only firsts, for every discovery | 0 | done (entry 95, 17 Nov; `rep_X`/`who_X`/`whoF_X`, `tools/analysis/repeats.js`) |
| F6 | One hard skill with repeats and a mother-to-young advantage (milestone 3) | 0 | to do (~3 months) |
| F7 | Stop rules: stop if stage-0 milestones fail, or a month passes with no change in hominin behaviour | 0 | in force |
| F8 | Engine: profile, then speed (3× faster, identical worlds by seed) | 1 | to do |
| F9 | **A valley inside the globe**: one basin at 100–250 m squares within the planet, the planet supplying weather, rivers, edge densities; all brained creatures in the valley; leavers to a calculated "elsewhere"; short steps only where something happens | 2 | to do (4–8 weeks) |
| F10 | Three bands, knowing individuals (familiar, kin, what happened last time), females moving between bands | 3 | to do |
| F11 | Things as things: each stone, stick, bone an object with weight, hardness, an edge; two hands; then the tradition test (a habit that outlasts its inventor and differs between bands) | 4 | to do |
| F12 | Physics of amounts, not shapes: stone fracture, blow energy, edge wear, carrying load, digging, branch strength for nests, rain and cold on a sleeper; nests, not huts; weak throwing early | 2–4 | to do |
| F13 | Selection measured; a population-genetic bridge built and checked against a lived 2,000 years | 5 | to do |
| F14 | The relay: 100,000 years, then a million (no hand-written selection, no stretched measurements, no free brain growth, no cherry-picked windows) | 6 | to do |
| F15 | Path to words: L0 delayed-response probe; L1 speech in seconds and working memory; L2 learning by prediction (Saffran test); L3 first learned signals vs a deaf arm; L4 band conventions; L5 combining; L6 order. Never reward being understood, no language module, no human language. Start with mother and child; gestures may come first | 1–7 | to do |
| F16 | Senses: work towards fewer labelled inputs (raw senses where feasible); add smell (A45) | 2–4 | to do |
| F17 | Positioning: an open "what would it take?" world; the brain's limits on the front page; claim/never-claim rules; a three-line front page; a fair comparison page; "to our knowledge", never "first" | now | to do |
| F18 | Trusted tool: validation table with its fails in every release; one-command reproducibility with frozen releases; a one-page statement of limits; then a lab interface | now–0 | to do |
| F19 | "What we got wrong" page | this month | **done 17 Nov** (`docs/WHAT-WE-GOT-WRONG.md`; add to it when we find another) |
| F20 | Link each research-log entry to the commit holding its prediction | this month | **done 17 Nov** (`docs/PREDICTIONS.md`, from `tools/prediction-commits.js`; regenerate after each new entry) |
| F21 | Repeat-it guide and contributor guide | with stage 0 | to do |
| F22 | Preprint (one sharp question, e.g. "when does a skill become a tradition?"), a collaborator from cultural evolution or primatology, then a simulation-friendly journal; publish nulls; pre-register publicly | after stage 0 | to do |
| F23 | Stay MIT for code; writing under CC BY 4.0 | now | **done 16 Nov** (LICENSE-docs.md) |
| F24 | Release more often (frozen, dated releases) | now | started: v0.8.0 tagged 16 Nov |
| F25 | A distinctive public name with matching web address and GitHub name; trademark only if confusion appears | this week | **name chosen 16 Nov: Genesis Odyssey: Origins** (README, page title, citation updated); tagline "an open, sourced world of early hominins, 2.5 million years ago"; GitHub repository name and a web address still to decide with the owner (renaming changes the live URL) |
| F26 | Funding order: self-fund stage 0; GitHub Sponsors once releases are public; FOSS United and Emergent Ventures after a result and a preprint; cloud credits through a collaborator; never ask money for a result. A small second desktop for runs | ongoing | to do |
| F27 | No server: static website, worlds run in visitors' browsers, rented machines by the hour; later a seed-verifiable "run a world for science" button | ongoing | partly (static site, browser runs) |
| F28 | A "traces left" test against the Oldowan record; contact the 2023 stone-transport authors | 4+ | to do |
| F29 | Let go of for now: ice ages, pigment, *Paranthropus*, friction fire (A41 stays a broken behaviour to fix later); keep `--sapiens` as a labelled thought experiment; stay at 2.5 Ma | — | agreed |

## 1. Bugs and flaws in the code (fix first: other things rest on them)

| # | What | Why it matters | Status |
|---|---|---|---|
| B28 | **fixed 14 Nov** — the second hunter of a pair (or a pack member) was placed near its group's centre without the camp rule, so it could start beside the band (2 squares away in one world) | found when the prey map became default | `--old-hunter-placement` restores |
| B29 | **fixed 14 Nov** — the page froze some seconds after clicking a name: the Doing text had no words for climbing, and the error stopped the drawing loop | the owner | climbing has words; a drawing error can no longer stop the world |
| B27 | **fixed 14 Nov (entry 76)** — rot sickness by the kg eaten, not every bite (`--rot-per-bite` restores) | deaths by wounds fell in 4 of 4 worlds | done |
| B1 | **built 12 Nov** (`--old-mating`) — After **any** mating the female enters the 4-year nursing wait, even if she did not conceive (`src/sim.js`, mating: `fem.cd = S.cd`) | Harmless while every mating led to pregnancy; with the female cycle, most matings miss the fertile days and lock her out for 4 years with no baby — births fell to a third | to fix: the wait starts only with a pregnancy |
| B2 | **built 12 Nov as B7** — After mating, a male cannot mate again for 0.1 year (about 36 days) | No source; real chimpanzee males mate several times a day | verify online, then fix |
| B3 | **done** (merged into `percept` 12 Nov; `--people-cap` restores) — A fixed population cap blocks mating (`popK + kids < S.cap`) | Not biology: real populations are limited by food, disease and fertility | remove (audit, 11 Nov) |
| B4 | A comment above `child()` (`src/creatures.js`) says learned habits can pass on | The code passes on only inborn wiring (correct); the comment is wrong and misleading | correct the comment |
| B5 | **done** (merged 12 Nov) — A sudden jolt of discomfort below 15% energy | No source | **done** on branch `refeed-wip` (smooth hunger + refeeding signal at 20%); test running |
| B6 | **Two clocks** (review finding 1): a day is 96 steps, a year 288 (3 days). Hunger, decay, fire, mood run on the day clock; pregnancy, nursing, life on the year clock — a hominin starves in 14 days = 4.8 life-years; a female cycle lasts 7 hours | Not wrong in itself, but no rule says which process uses which clock, and reality checks "per year" mix them | Assign every duration to a clock, list them in `ASSUMPTIONS.md`, state each reality check with its clock |
| B7 | **built 12 Nov** (`--male-wait`) — The male's wait after mating (0.1 year = 28.8 steps) is as long as a whole female cycle (28.4 steps), so each male can mate about once per cycle; fix with B1 | Chimpanzee males mate several times a day (hours, not weeks) | Put the wait on the day clock (verify a number online first), with B1, then retest the cycle |
| B8 | **labelled 12 Nov** (page now says "not tested against chance" and "not compared with how often they do so anyway"; the real fix waits for the detector, B12) — The page's translator says a sound "means" something with no test of chance (≥25 uses, ≥25% in one situation, ≥1.6× baseline, over ~1,000 sounds) | Honest-minds rule | Use `talk-detector.js`'s tested result, or word it "used more often when… (not tested)" |
| B9 | About ten thresholds steer behaviour unregistered (ready to mate if energy > 45 and water > 40; gives food if > 40; feeds a child if > 45; conception cost; labour pain 0.6; 1% maternal death; lifespan draw 0.72 ± 0.2; forced sleep when exhausted) | Register rule | Add them to `ASSUMPTIONS.md` with ranges |
| B10 | **built 12 Nov** (`vf` split from `im`; `--one-social-gene`) — The `im` gene bundles copying others **and** feeling their pain/fear, so "copying is bred out" (entry 25) may really be "caught fear is bred out" | Review finding 10 | Correlate each hominin's `im` with surviving children on saved worlds; split the gene in two |
| B11 | Crash when a fish learns a lesson (`LG` in `src/state.js` had three slots for four kinds); the runner then wrote the surviving worlds and exited as if all was well | Found in the 100-year run (4 of 8 worlds lost) | **done** (`26a92dd`): fixed; the runner now warns and fails when worlds are missing |
| B12 | The communication detector's **planted-sound check fails**: a sound given a known strong effect in a copy of the brains ranked below all 200 random controls (seed 1, 20 days). Likely cause: the plant scales with how far a sound is from the average sound, so a common (near-average) sound gets a tiny effect and unusual control sounds a bigger one. Until the check passes, the hearer side ("nobody responds") means nothing. Also: the exchange test's null breaks who stood near whom, so an excess can be two hominins calling at the same thing (now said in the verdict) | First test, 12 Nov (`data/findings/talk-detector-first-test/`) | Plant an effect along the planted sound's own direction, normalised; check it is found; add a null that keeps positions (shift calls by a few hours, not anywhere); then run on long worlds (20 days had no sound said 25 times) |
| B13 | **Too safe over 100 years** (entry 37): bands grow about 3% a year (25 → 606), far faster than real chimpanzee communities; no disease, and hunters die out of whole worlds (4 of 8) | Gombe declined, Kanyawara grew modestly (reviews) | Disease (R9) and a hunter population that cannot vanish (A1) move up |
| B14 | **done 12 Nov: chance, not building (entry 41)** — Trace the first shelters (entry 37: worlds 1, 4, 5 or 8, days 170, 195 and 254): who carried the branches, on purpose or by chance, was the heap kept up? | Before calling it building | `tools/analysis/` shelter trace |
| B18 | **done 13 Nov (entry 50): 5 of 7 checks pass** — **Brains expect about ten times too much** (entry 49): value estimate V 2.3–3.1 against a true value of about 0.3; the learning signal is negative on average; likely cause: the one-try boost (up to ×4 for big good surprises) also trains the value estimate | Brains priority, step 2 | Boost only the policy, not the value estimate; check V matches rewards; re-measure eating and hunger |
| B17 | **cause found and fixed: entry 50 (the grass pull fixed too, entry 49); digging as its own action still open** — **Eating does not pay, so brains stop eating** (entry 48): the "try plants when hungry" pull fires on grass (indigestible for hominins); digging roots is hidden inside "eat" and its failures cost energy; eating when full counts as a failed eat | Brains learned "eat" below a fresh brain's chance, even on fruit | Research first; fix the rules (the pull only on plants that can give something; digging its own action); re-measure; brains priority step 2 |
| B19 | Fire causes 19% of hominin deaths (entry 52) — far too many for apes | Wildfires catching whole bands; hominins do not move away from an approaching fire (A3) | Trace; then A3 |
| B20 | **numbers registered and switch added 13 Nov; tested in entry 59 (the head start came from it); the owner decided 13 Nov: OFF by default; **done (entry 61)**: off by default, `--fire-watching` restores it (checked: identical worlds both ways)** — **Fire skill spreads by a built-in rule** (Fable review 2, finding 1): `fsk` sits outside the brains; `watchFire` raises it in every awake hominin within 2 squares when someone practises or makes fire; none of its numbers is registered | `src/sim.js` (firePractice, watchFire, fireMade) | Register every number; add a switch; re-run 25 vs 80 founders with it off (prediction first); consider moving fire skill into the network |
| B21 | **validated 13 Nov (entry 56): unbiased but noisy; next: more worlds or --born-only** — **The spreading measure is unvalidated** (review 2, finding 2): no positive or negative control, pooled rates, opportunity, survivorship and founder confounds | `tools/analysis/spread.js`, entry 54 | A no-copying switch; a planted behaviour learnable only by watching; per-world ratios; only hominins born in the run; risk time only with the means at hand; longer runs |
| B22 | **done (entry 57): copying by the visible result; `--copy-by-surprise` restores; entry 60: no difference to hunger** — **"Copy what worked" scales by the elder's surprise** (review 2, finding 3): a skilled elder is rarely surprised, so it teaches little | `src/sim.js` copying | Test weighting by the visible result (the elder's gain), as an observer can see |
| B23 | **Unpaired attributions** (review 2, finding 5): "hunger fell from 39% to 17%" and "bands discover more since entry 36" span many changes | paper, entries 50–53 | **Done (entry 60)**: paired, A→C hunger 39%→23%; expectations fix about half, the rest half; the discovery gain is labelled "after many changes" |
| B24 | **Reality-check bands wider than sources** (review 2, finding 6): against the sourced ranges 2 of 7 pass (checked 13 Nov: the review said 3) | `tools/analysis/reality-check.js` | **done 13 Nov**: the tool and the write-up report both scores |
| B25 | **Newcomer hunters arrive in a world set to no predators**: the rescue rule (entry 39) treats 0 hunters as rare and sends some, so a Lab world with predators 0 still gets hunters; it broke the partner-missing test after entry 57 changed the world's course (fixed in the test with `rescue: false`) | `src/creatures.js` rescue() | Should rescue skip worlds that start with no hunters? Decide at the scale step, when newcomers are switched off |
| B26 | **done 13 Nov** — **A founding woman could be her own mother** (about 15 of 300 worlds): founding women (18–46 "forager years") and grandmothers (45+) overlapped, so the grandmother pick could be the woman herself; the page's skin-colour code then followed the loop forever ("Maximum call stack size exceeded" on the live site). Since entry 11 | `src/world.js` makeBand | Fixed: a mother must be at least 15 years older and not herself; the colour code also stops after 50 generations |
| B16 | The "first shelter" milestone (`day_shelter`) counts any heap of 7+ branches slept on, even under trees that already give more cover (all three in entry 41) | Misleading measure | Count a heap only where it adds cover beyond the tree or cave (a measurement fix) |
| B15 | **done 12 Nov — newcomers are TEMPORARY: switch them off after the scale decision (plan, priority 4)** (entry 39: newcomers; entry 40: hunters live near prey — the 'more prey' plan was wrong: prey was plentiful but far away) — **Hunters die out of whole worlds** (the owner saw it on the live site; 4 of 8 worlds in entry 37). Each hunter kind is a population of 2–10 for the whole world (caps: 10 wolves, 8 big cats, 6 bears; about 2 of each at the start), so it dies out by chance; and they starve (3–10× too many hunters for the prey). Real: Serengeti leopards about 5.5 per 100 km² (Allen et al. 2020), hyenas 80–200 per 100 km²; an isolated puma population of a few dozen has a 16–21% chance of dying out in 50 years (Benson et al. 2019); immigration rescues small carnivore populations (Brown & Kodric-Brown 1977; one marten a year cut 100-year extinction risk below 1%) | The owner, 12 Nov: build both, one at a time | (1) trace which kinds die and of what; (2) newcomers from the wider population when a kind is rare or gone (rescue effect), tested; (3) more prey per hunter to the real ratio (A1), tested |

## 2. Built, tested, waiting (switched off or not merged)

| # | What | Result so far | Waits on |
|---|---|---|---|
| W8 | The prey map: antelope and buffalo as kg per square, one herd per square near hominins and hunters (`--prey-map`, off; entry 66) | Weight balances; hunters kill 38–95 kg a day (need about 4); fewer hominins alive in 3 of 4 worlds | A30 (hunters’ meals), then test again; then why hunters stay far from herds |
| W1 | **on by default since 12 Nov (entry 38)** — Female cycle: 36 days, receptive 13, fertile near ovulation (`--cycle`, off) | Births fell to a third — caused by B1 (and perhaps B2) | B1, B2; then test again |
| W2 | Animals of East Africa 2.5 million years ago (`--africa-animals`, off) | Hunters starved: Genesis has about 9× too many hunters for its prey | A1 |
| W3 | **off by default since 12 Nov** — Founders' practice before the world begins (on in the runner) | Did not reduce hunger; drowning doubled | review: learning by watching (A4) may be the real fix |
| W4 | **merged into `percept` 12 Nov, goes live with Phase A** — Mother's pull to keep her nursing child near | 31 alive vs 25, better in 9 of 12 worlds; fire deaths and drownings halved | log as an entry; merge |
| W5 | **merged into `percept` 12 Nov, goes live with Phase A** — Lasting mood | No clear effect (with the faulty cycle on); retest without the cycle running | results due |
| W6 | **merged into `percept` 12 Nov, goes live with Phase A** — Starving: smooth hunger + refeeding signal at 20% (and 25%) | 24 worlds: no measurable effect on survival or hunger at either end; 20% vs 25% within noise — keep, at 20% (evidence) | merge; then **each hominin inherits its own threshold in 20–25%** (the owner's idea: individuals differ; selection may favour one end) |
| W7 | **merged into `percept` 12 Nov, goes live with Phase A** — Ape-like care: only mothers feed their young (`--human-care` restores foragers') | test queued | results due |

**Roadmap (16 Nov 2026):** the staged plan to the owner's vision is in `docs/HOMININ-PLAN.md` ("THE ROADMAP"); the full advice in
`docs/reviews/2026-11-16-fable-big-picture.md`. Items below are worked in its order: stage 0 first.

## 3. Verified, not built yet (in a sensible order)

| # | What | Evidence | Note |
|---|---|---|---|
| A46 | **Bones and heads as things to carry (the owner, 15 Nov 2026)** — once a carcass is mostly eaten, its limb bones (with their marrow inside) and its head (with the brain) can be picked up, carried, put down and cracked with a stone anywhere; the marrow and brain go with them. Nothing tells anyone to carry them; a safer place to eat is something a brain may learn. Bone tools stay out (later than 2.5 Ma) | **2.5 Ma, Bouri** (Ethiopia): cut marks and the earliest percussion marks on antelope and horse bones — meat and marrow taken with stone tools (de Heinzelin et al. 1999, *Science* 284:625); where the bones were broken is not known, and some marks may be crocodile damage (a later reassessment). **2.0 Ma, Kanjera South** (Kenya): small antelope carried in whole and many heads of wildebeest-sized antelope carried some distance before being broken open — the earliest evidence of carrying animal parts (Ferraro et al. 2013, *PLoS ONE*). **Brain and marrow**: impala brain 102 g, marrow 154 g (Blumenschine & Madrigal 1993, via Kuipers et al. 2010). **Later, not for now**: bone tools to dig into termite mounds, Swartkrans and Sterkfontein about 1.8–1.0 Ma (Backwell & d'Errico 2001, *PNAS*); shaped bone tools at Olduvai 1.5 Ma (de la Torre et al. 2025, *Nature*) | carrying parts is firmly evidenced by 2.0 Ma, plausible at 2.5 Ma; build after the Oldowan steps; to source: how far parts were carried, how long a head stays edible (heads resist even lions and hyenas) |
| A45 | **Droppings (the owner, 14 Nov 2026: all three steps important)** — (1) every animal and hominin leaves droppings where it has been, at real daily rates for its kind, removed by dung beetles, sun and rain at real rates; (2) fresh droppings **and rotting carcasses** (the owner, 14 Nov: "bad smell keeps sims and animals away") can be smelled, by kind, carried downwind, with a direction — what they mean is learned, never told (hunters may learn trails lead to prey, hominins that hyena smell comes before pain); (3) faecal parasites: living near droppings carries a sourced infection risk, so cleanliness can pay without being taught | to source: carcass odour (putrescine, cadaverine) raises vigilance and escape in people even unnoticed (Wisman & Shrira 2015, to check: a possible inborn aversion); hyenas find carcasses by smell, vultures by sight; defecation rates (impala, buffalo, hyena, leopard, chimpanzee), dung-beetle removal rates in East African savanna by season, scent detection distances, faecal-oral parasite transmission in wild apes; apes do not soil their sleeping nests | after the Oldowan steps; step 2 adds senses to every brain (test that old worlds still work) |
| A43 | Rock quality by place from real geology (chert, fine lava, quartzite flake; coarse or weathered rock crumbles), visible and feelable so choosing good stone can be learned | Fable's Oldowan review (14 Nov): today all stones are identical | **waits for real geology** (the owner, 14 Nov); the 3 km squares are coarse |
| A44 | Holding a stick (or flake, or stone) makes digging for roots easier by itself (`SOC.digStick` etc.) — the same false link as holding a flake while eating (fixed in entry 82) | Fable's Oldowan review, finding on free tool use | make digging with a tool an act; source chimpanzee and baboon digging rates |
| A42 | **built 14 Nov (entry 81)** — only the edible flesh (half) is meat (`--whole-body-meat`) | less meat for hominins and leopards in 4 of 4 worlds | test 0.44 and 0.58 |
| A40 | Offered, not chosen yet (the owner, 14 Nov): test the length of the year once (3 against 12 days a year) for skill learning; more worlds for exposure; several bands with young adults moving between them (needs design) | Fable's review of fire and scale: the squeezed year gives each life about 122 times less practice and watching, so entries on learning (54–58, 62) carry a clock caveat | the owner decides when |
| A41 | **A broken behaviour to fix (the owner, 14 Nov 2026)** — fire-making made physically real (a rub act with no inborn pull, a notch cut with a flake, tinder brought to the spot, a motor skill grown only by own rubbing, the weather deciding); since entry 78 fire cannot be made at all | Fable: doable in about 3–4 days, but a 15-minute step cannot hold the minutes of drilling an ember needs; expected result "almost never" | after the remaining gaps and the year-length test; better with finer actions (drill, blow) |
| R1 | **done 14 Nov (entry 75)** — checkpoint big run, 24 × 100 days, map on and off | hominins alive in 16–17 worlds, median 2; hunters the main killer (31–39%); wounds 24% with the map on | next: B27, then predation rates |
| A38 | **built 14 Nov (entry 71)** — hunters remember where they ate meat (`--hunters-forget-kills`) | leopards ate more in 4 of 4 worlds, hyenas in 3; still under need | next: A36 (herds with young) |
| A39 | **built 14 Nov (entry 80)** — bigger carcasses rot more slowly, inside the studied 20–90 kg (`--one-rot-rate`) | more carcasses in sight, more meat eaten in 3 of 4 worlds | done |
| A35 | **built 14 Nov (entry 70), no difference** — a hunter resting at its kill keeps the birds off (`--unguarded-sleep`) | hunters walk away from kills; birds still take 25% and rot 32% of the meat | open question: why hunters do not stay with a kill (owner's call) |
| A36 | **built 14 Nov (entry 73)** — antelope herds with yearlings, females and males (`--adult-herds`) | no clear effect in 4 worlds (as large as world-to-world differences) | measure in the big run |
| A37 | **built 14 Nov (entry 74)** — hominins eat meat in kg with its real energy (`--meat-units`) | with the map on, 0.13–0.31 kg a day, in the chimpanzee range (was 0.3–1.1) | marrow still in the old units; a hominin stomach is a separate step |
| A34 | How easy a kill is (a 15-minute attack beside prey succeeds 37–49%; real hunts are stalks, 14–38%) | after entries 69–74 hyenas eat about their need, sabre-tooths a little over, leopards under for other reasons — no gap points here now | kept; look again after the checkpoint run |
| A32 | **built 14 Nov (entry 68)** — a hunter's inborn pull to attack grows with hunger, a quarter always there (`--fixed-hunt-pull` restores) | full hunters no longer kill; with the map on, half-fed ones still kill 15–45 kg a day | test the share at 0.1 and 0.5; then A34 |
| A33 | **checked 14 Nov** — a hunter lasts about 25 days from full | wolves: two weeks or more, months if necessary (Mech & Boitani 2003, secondary); lions 7–14 days (weak) | within the evidence; not changed |
| A31 | **built 14 Nov (entry 72)** — forest antelope at 1,000 kg/km² (`--forest-prey`) | herds back in forest worlds; fewer hominins taken in 3 of 4 | test 300 and 3,000; herds out to sight still open (cost: about a thousand herds); why hunters are still far from herds: trace |
| A30 | **built 14 Nov (entry 67)** — a hunter's stomach: a kill fills it, digested over a day, a full one is felt and makes it sleepy (`--instant-meals` restores) | kills with the map on fell only in 1 of 4 worlds; with the map off hunters go hungrier and take more hominins | next: A32 |
| A1 | Hunters to prey about 90 kg per 10,000 kg (more prey) | Carbone & Gittleman 2002 | measure the slow-down first; perhaps a rented server by the hour |
| A2 | Knowing when to move on when food around runs out | After "moving is one choice", hunger rose (80 → 115); real apes travel to known food | research foraging decisions first |
| A3 | Moving away from an approaching wildfire | Fongoli chimpanzees watch and anticipate fire (Pruetz & LaDuke 2010) | fire deaths are high |
| A4 | **built 13 Nov (entry 52)** — Learning by watching what others eat (not only copying movements) | Young chimpanzees learn much of their diet by peering, about 60% of it about food (Schuppli et al. 2026) | likely the root of hunger and of copying being selected against |
| A5 | **built 13 Nov in part: copy what worked (entry 52)** — Copy what worked, and copy those one trusts | Social learning strategies (Kendal et al. 2018); oxytocin and trust (Stallen 2012; mixed evidence) | after A4 |
| A6 | Lasting change of fear with experience (braver after moderate scares, more fearful after heavy ones) | Stress inoculation, J-shaped (Parker et al. 2006; 2019) | |
| A7 | Well-repeated learning becoming lasting; learning slows with age | Sensitive periods (songbirds); spacing and sleep (Mazza 2016); lifelong plasticity reduced with age | needs a memory mechanism |
| A8 | Young children kept out of deep water | 11 of 12 drowned in one world were children aged 1–9 | research how young apes avoid water (carried, near mother) — not yet verified |
| A9 | Driving off hunters together with sticks or branches (mobbing) | Chimpanzees threaten leopards with branches (Kortlandt); Gombe chimpanzees barked at and followed a leopard | no numbers: an assumption, tested at both ends |
| A10 | Mating during pregnancy | Gombe: swelling in 41% / 27% / 3% of the three trimesters (Wallis & Goodall 1993) | after B2; matters once male rivalry exists |
| A11 | Testosterone | Rises with male competition for mates (Muller & Wrangham 2004) | needs male rivalry first |
| A12 | Carrying food away from danger | Animals trade food against risk (squirrels eat under cover); no ape evidence found | verify more |
| A13 | Others holding (not feeding) infants | Ngogo: handling linked to faster weaning (Bădescu et al. 2016) | small |
| A14 | Sex ratio at birth about 105 boys : 100 girls (people) | Orzack et al. 2015; chimpanzees not found | small |
| A15 | Sedges and other C4 foods, insects | Early Homo about 35% C4 (Cerling et al. 2013) | diet patch 5, second part |
| A16 | Audit of food values (fruit 70, roots 80, meat 110…) | Hadza digging rates are in scanned papers (needs text recognition installed) | roots in Genesis are generous, not too hard |
| A17 | Disease | Not yet researched | |
| A18 | Sleep that reorganises memories into new insight (not only replays them) | Sleep tripled the chance of discovering a hidden shortcut (Wagner et al. 2004, *Nature*); replay of the day's routes during sleep (Wilson & McNaughton 1994) — Genesis already has replay | how the brain recombines is not well understood: research first, do not invent |
| A19 | **fixed 12 Nov: 5.3 years (entry 44)** — Birth spacing at both ends: Genesis minimum 4.6 years (nursing 4 + pregnancy 0.62) vs wild chimpanzees with a surviving infant 5.2–6.0 (Gombe 5.2: Deschner & Boesch 2007; Mahale 5.6–6.0). Measure the actual mean interval first (entry 19's trace gave 4.6–6.5) | Review finding 3 | |
| A20 | Mothers *tolerate* their young taking food rather than handing it over: captive mothers gave only unpalatable parts, infants initiated (Ueno & Matsuzawa 2004); Mahale mothers shared only when the infant asked | Review, question 1 | replace the push to give with tolerance of taking |
| A21 | Test the registered assumptions never tried at both ends: hunger-first 6, mother's pull 3, temperament/care spread, mood, leaf threshold 0.3, tree cover 0.4, catch × 0.35, fall rate, cold/heat 9/31 °C | Review finding 9 | |
| A22 | **done 12 Nov** — Fix register attributions: pregnancy (Gombe 225 d, not Emery Thompson 2007); brain at birth (45%/25%, Coqueugniot & Hublin 2007; 40% is DeSilva & Lesnik's australopith estimate); sabre-tooth 100 kg is a European specimen; leaf study is a preprint; Lucy's fall disputed; activity budgets weakly sourced; hunters ~3.4–10× too many, not ~9× | Review finding 6–7 | |
| A23 | Name one primary outcome before each test (12 outcomes give a chance "beyond noise" in about half of tests); align strength labels with the log's scale (entries 19, 32 → moderate; 25's copying → weak) | Review findings 4–5 | method |
| A24 | **done 13 Nov: table (entry 42), method guide (docs/METHOD.md), write-up draft (docs/paper/band-size.md)** — A short method guide (`docs/METHOD.md`) and the reality-check table with passes and fails on the Research page | Fable's opinion, adopted by the owner 12 Nov | after the reality-check suite |
| A25 | **postponed (the owner, 13 Nov)** — Website: a Discoveries panel (who found what, when, who learned it from whom) and a first-visit guide | The owner, 13 Nov: after the review fixes | 1–2 days |
| A26 | **Make nut cracking realistically hard** (Fable's step 3 toward a tradition; the owner, 13 Nov): today one strike with a stone on a nut always works, so nearly everyone finds it alone. Real: young chimpanzees start at 3.5–6 years and need 3–7 years to master it (Bossou), about 4 years of practice at Taï; efficiency keeps improving to about 11 and stays different between individuals; old age lowers it (Berdugo et al., Nature Human Behaviour; eLife 2025). Design: nobody is stopped or guided; a strike succeeds with a chance that grows with the hominin's own practice (its hands improvin| A27 | **in progress (entries 82–)** — Oldowan toolmaking as the stone allows (design `docs/design/oldowan-knapping.md`, review `docs/reviews/2026-11-14-fable-oldowan.md`): step 1 cutting is an act (82); step 2 flakes per bout from a core that runs out, with hammer weight and body strength; no skill counter (the owner) | Snyder et al. 2022: naive people get cutting flakes within 21–36 minutes; capuchins flake by accident (Proffitt et al. 2016) | rock quality waits for geology (A43) |
| A27 | **APPROVED 13 Nov (the owner): build next, after entry 62** — **Bodies that grow, and strikes with real physics** (the owner, 13 Nov: "we shouldn't hardcode stuff out of air") | Body mass by age from Gombe (Pusey et al. 2005: about 10 kg at 5, 21–24 kg at 10, adults 31–39); strike energy E = k·m_stone·g·h (capuchins: Liu et al. 2016); shell strength by nut (Peters 1987; Visalberghi et al. 2008). For today's nut it would block only infants under 1–2 years; it matters for hard nuts (Panda) and stone size. Missing: energy needed to crack Coula or oil palm, stone masses in Genesis | Then the 3.5-year limit can go, if practice alone puts first success near 3.5–5 years (test first: run without the limit) |
| A28 | **Realism audit (13 Nov, the owner's aim)**: 15 gaps from real 2.5 Ma hominins, ranked, with fixes and an order — `docs/reviews/2026-11-13-fable-realism-audit.md`. Biggest: ice-age animals by default; one body for all ages and sexes; human pair bonds; fire-making; unregistered flake/hunting/fishing numbers; diet; free walking; fur/sweat contradiction | Fable audit | Work through in the audit's order; verify each citation before building; one change at a time with a switch |
| A29 | **Insects in the diet** (realism audit, gap 6, not yet built): termites and other insects are part of the C4 signal and of every ape's diet; chimpanzees fish termites with probes (Gombe); bone tools at Swartkrans and Sterkfontein were used to dig termite mounds (Backwell & d'Errico 2001, about 1.8–1.0 Ma) | Needs a new food (mounds), a way to sense it, and probing as a use of a stick | After the scale step |

- **Night safety, what remains after --dusk-tree (entry 418, 27 Dec 2026).** (a) Grown apes still spend about 9% of the night on the ground
  (Issa chimpanzees: 0 of 2,167 nests on the ground; Hernandez-Aguilar et al. 2013), mostly asleep with no tree in reach or awake walking.
  (b) Children spend about 24%: under weaning (4 years) they share the mother's nest only if she is up in their own square (--nest-share);
  a child in another square from its mother sleeps where it is. (c) 23 of 88 kills in entry 416 were apes up a tree at night, 18 by
  leopards: real chimpanzees pick trees with high first branches (Issa: mean 8.1 m, 92% above 4 m), which a cat must climb the trunk to
  reach; the model's tree has no height or first branch, so a leopard reaches any sleeper. Read: leopard success on primates in trees at
  night (Isbell et al. 2018: baboons are killed at sleeping sites; Busse 1980; Cowlishaw 1994) before building anything.
- **Surprise lost: a spotted cat gives up (lead, 27 Dec 2026, entry 419).** The attack gap (35-62 attacks per ape-year against 0.30-0.60
  at Tai, Boesch 1991 p. 229; known since entry 150) is in how often a meeting becomes an attack. Cats hunt by surprise; a radio-collared
  leopard that monkeys detected and alarm-called at left its hiding place and the group sooner than chance (Zuberbuhler, Jenny & Bshary
  1999, Ethology 105:477, abstract); Tai chimpanzees chased leopards off 9 times (Boesch 1991). In the model a cat's try ignores whether its
  target has seen it: of 192 cat tries on awake apes in entry 416, 131 were on apes already afraid, and those were killed MORE often (28%)
  than unafraid ones (15%). Needed before building: a measured figure for how much detection cuts a stalking cat's success (FitzGibbon on
  cheetahs and gazelles; Caro 1994; the full text of Zuberbuhler et al. 1999 - the open copies found were other papers).

- **Group movement (--move-together, entry 417)** - built and being tested; the fitted numbers of Strandburg-Peshkin et al. 2015 (Table S2,
  troop spread) are in its free supplement, which Chrome shows only as images: the owner is asked to download it.

- **The climb to a nest (entry 428; Hernandez-Aguilar et al. 2013).** An ape up a tree is taken in the same step by any climbing hunter
  (`canTake`: `!o.up || climbs(a)`). Real nests are about 12 m up, above a bare trunk to about 8 m, 3.4 m out from it; a leopard can climb
  that (Gandini & Baldwin 1978) but must take time and make noise, during which the ape can hear it, flee or call. Build the climb as time
  and sound (a leopard's climbing speed and the sound of claws on bark must be found first), not as a lower chance. Whether 2.5 Ma hominins
  nested like chimpanzees is unknown: test both ends.
- **Cries and comfort (the owner, 28 Dec 2026: "not only children but adults too, even animals cry"; entry 425).** Leads, verified at abstract level:
  - *A mother finds her young by its call, not by knowing where it is.* `momPull` reads the child's true position even out of sight - a
    hidden gift. The honest version: she is drawn toward the cry of her own child she HEARS (Lingle & Riede 2014: mothers approach infant
    distress calls; baboon mothers answer, Rendall et al. 2000). Build as a switch that replaces the out-of-sight part of momPull.
  - *Grown ones separated from the band call* (baboon contact barks by females, Cheney, Seyfarth & Silk 1996; male "contact wahoos",
    Fischer et al. 2002). Built only for mothers missing their young so far.
  - *Grief is met by seeking company, not by calling*: bereaved baboon females' stress hormones rose, then they widened their grooming
    and the hormones fell back (Engh et al. 2006, Proc R Soc B 273:707-712). Lead: the loss should push the bereaved toward others.
  - *Animals*: infant distress calls are shared across mammals and deer mothers come to them (Lingle & Riede 2014). Herds here are maps
    with no mothers and young, so this waits for animal families.

## 3b. The real world of 2.5 million years ago — must be added (the owner, 12 Nov 2026)

Genesis must not be a safe world: the pressures that shaped hominins are what we are trying to understand. Each item is
verified online, built with a switch, and tested on its own before the next, in roughly this order (dependencies first).

| # | What | Why (to verify before building) | Depends on |
|---|---|---|---|
| R1 | A hungry season for hominins in the tropics | **Checked 12 Nov:** Genesis has a rain belt that follows the sun, and grass grows with rain, but fruit, roots and nuts grow with warmth only, so in the tropics hominin food barely changes through the year — no hungry season. Real savanna woodland: fruit peaks in the *late dry season*, scarce in the *early wet season* (Ugalla: chimpanzees fall back on fibrous foods, smaller parties); forests: fruit follows rain (Kalinzu); Fongoli: some fruit every month | find month-by-month fruit data for an African savanna woodland, so the lag after the rains is right — do not simply tie fruit to rain. **12 Nov:** Issa wet season Nov–Apr, dry May–Oct (Piel et al. 2017); Ugalla studies disagree on the scarcest time (early rains vs dry season); monthly tables are in the full papers — not yet built |
| R2 | The real East African landscape: the Rift, lakes that grow and shrink, volcanoes, spreading grassland | Patch 7 of the plan | climate data of the time |
| R3 | Long climate swings between wetter and drier periods | Plan, patch 7 | R2 |
| R4 | Crocodiles at rivers and lakes | **Researched 12 Nov:** the OH 8 Homo habilis foot (about 1.8 Ma) bears crocodile damage; some Oldowan sites lay near crocodile habitat (Njau); Nile crocodiles live throughout chimpanzee range and can kill one; chimpanzees rarely recorded as their prey; small crocodiles flee. **No attack rate found** | build second, the attack rate an assumption tested at both ends |
| R5 | Eagles taking small children | The Taung child (Berger & Clarke 1995) | birds as agents |
| R6 | Lions, and the hunters balanced against prey | | A1 |
| R7 | Venomous snakes | Primates detect snakes fast (snake detection theory) | |
| R8 | Dangerous large plant-eaters: elephants, hippos, buffalo | They kill when threatened | A1 |
| R9 | **built 12 Nov (entry 46)** — Disease and parasites | **Researched 12 Nov:** at Gombe illness caused 58% of chimpanzee deaths with known cause, mostly in respiratory epidemics; aggression 20% (Williams et al. 2008); Kanyawara: respiratory illness the top cause, 27% of deaths over 31 years. Genesis has none — its hunger deaths may stand in for deaths that were mostly disease | **high priority**; research how illness spreads between apes and how deadly it is, then build |
| R10 | Violence between groups (raids) and infanticide by males | Chimpanzees raid neighbours and kill; males kill infants not theirs | several groups (R14); male rivalry (R13) |
| R11 | Bone marrow from bones broken with stones | **Researched 12 Nov:** Oldowan hominins certainly broke bones with hammerstones for marrow; Nyayanga (2.9 Ma) tools used for marrow and roots (Plummer et al. 2023); Dikika (3.4 Ma) disputed; wild chimpanzees break bones or use sticks for marrow; fresh tibia and femur about 664–685 kJ per 100 g of bone | **build first**: bones already lie where animals died; striking one with a stone cracks it for marrow, as with nuts — physics, not scripted |
| R12 | Termites and other insects, eggs, honey, small animals; sedges and grass seeds | Diet evidence | A15 |
| R13 | Males competing for rank and mates (and testosterone) | Chimpanzee males; Muller & Wrangham 2004 | B2 |
| R14 | Several groups, and females moving between them at adolescence | **Researched 12 Nov:** males stay; many females leave about a year after first full swelling (9–12 years): about half at Gombe's Kasekela, four in five at Mitumba; never seen mature males immigrate at Mahale in 34 years (Pusey & Schroepfer-Walker 2013 and others). Several groups of 25–40 that exchange females make a bigger connected population — the owner's "bigger is the key" | after the community test; the laptop handles 80+ hominins |
| R15 | Grooming, alliances, making up after fights | Primate social life | |
| R16 | Specific alarm calls for different dangers | Vervet monkeys' leopard / eagle / snake calls (Seyfarth et al. 1980) | |
| R17 | Paranthropus: a second hominin species living alongside | **Researched 12 Nov:** earliest probable *P. aethiopicus* about 2.66 Ma (Laetoli), a 2.5 Ma cranium west of Turkana (not all researchers accept it as a separate species); *P. boisei* after about 2 Ma lived alongside early Homo in eastern Africa; by about 2 Ma Turkana Homo ate about 65% C3 / 35% C4 foods but *P. boisei* about 25% / 75% — C4 grasses or sedges (Cerling et al. 2013); microwear suggests it did not chew much abrasive food, so soft, brittle C4 plants (2016 study). *Australopithecus garhi* (about 2.5 Ma, Ethiopia) not checked | needs a second hominin kind with its own body, big chewing teeth and a sedge diet (R12/A15), and the landscape and climate that split the two species' food (R2, R3) |
| R18 | Baboons competing for the same foods | | A1 |
| R19 | Scavenging contests with hyenas at carcasses | | A1, W2 |
| R20 | Carrying things over long distances (stones carried kilometres to Oldowan sites) | Oldowan sites | |
| R22 | Hair and sweat as inherited, evolvable traits: how furry vs. how many sweat glands, with real costs and benefits (the owner's question: how did hominins become hairless?) | **Researched 12 Nov:** permanent dark skin (so functional hairlessness) by about 1.2 Ma or earlier from the MC1R gene (Jablonski & Chaplin; Rogers 2004) — Homo erectus; some genetic dates much later (about 240–350 ka), so disputed; humans have about 10× the sweat glands of chimpanzees and macaques; hair follicles and sweat glands come from the same embryonic skin layer and share switches (the gene *En1* increases sweat glands, reduces hair); leading explanation: cooling during walking and running in hot open country, which may have let the brain grow (Wheeler 1984, revised by Ruxton & Wilkinson 2011); also fewer ectoparasites (Pagel & Bodmer 2003) and sexual selection. Genesis today: cold and heat thresholds fixed (9 °C and 31 °C, assumptions), nothing can change | needs: heat that builds with activity in the open, water to sweat with, night cold, sunburn, later parasites (R9). Then hairlessness can spread by selection — never set by hand |
| R23 | Regional differences between groups: skin pigment, and later hair and sweat-gland traits (the owner's question: how did we become different in skin, eyes, hair across continents?) — long-term, research only | **Researched 12 Nov:** all living people descend from Africa (exit within about 55–200 ka; main spread into Eurasia over by about 43.5 ka, 2024); more genetic variety inside Africa than anywhere else; dark skin first (UV protection, folate), light skin later with weak sun (vitamin D) — skin colour follows latitude (Jablonski & Chaplin); Europeans and East Asians lightened separately with mostly different genes (SLC24A5, SLC45A2, TYRP1 vs OCA2, DCT, ATRN; KITLG shared); timing recent: KITLG about 30 ka, European-specific genes about 11–19 ka (Beleza et al., wide uncertainty); EDAR 370A selected in East Asians about 10 ka (hair thickness, sweat glands, teeth; Bryk et al. 2008); the eyelid fold has no solid explanation (snow-glare idea unverified) | needs: several isolated groups in different latitudes (R14), a UV and latitude climate (R2, R3), an inherited pigment trait with real costs (sunburn and folate loss vs vitamin D), hair and sweat (R22), and about 1,000+ generations — at today's speed roughly a week of computing per world (a generation of about 20 years is 60 simulated days; about 11 seconds per simulated day), so a much faster engine first. Conditions only, never the outcome |
| R24 | Chimpanzees | **Researched 12 Nov:** not part of the East African world at 2.5 Ma — chimpanzees are a forest species of West and Central Africa; the only fossil chimpanzees ever found are three teeth about 500,000 years old at Kapthurin, Kenya, in the Rift Valley beside an extinct Homo (McBrearty & Jablonski 2005); the Rift was thought a barrier to them. So not added as a species of this world; they stay our yardstick for numbers | maybe later: a separate forest world with chimpanzee traits as a comparison |
| R21 | Stone tools already existing (2.6–3.3 million years ago): say on the Research page that "discover them" is an experiment | Lomekwi, Gona, Nyayanga | — |
| R25 | Rain and sleep (the owner's question, 13 Nov: should rain bother a sleeper?) | **Checked 13 Nov:** apes do sleep through rain but choose where: before rainy nights Nyungwe chimpanzees pick taller trees with denser canopy and build thicker, deeper nests in cooler or wetter weather (Current Biology 2026; UWA release); Fongoli savanna chimpanzees adjust nest building to the weather (Stewart et al. 2018); bonobos and orangutans may roof nests, chimpanzees build open ones. Not found: measured sleep disruption by rain. Genesis today: rain feels about 5 °C colder unless under cover (`coldOf`), and a sleepy hominin's pull toward cover is 2.5× stronger in rain; nothing wakes a sleeper in rain, and nests are not modelled (only heaps of branches, A-shelter) | maybe: rain on an uncovered sleeper chills it more (and may wake it); nests as something to discover. Research the size of the effect first; not under the freeze |

## 4. Open questions and measurements

- **A communication detector (the owner's idea, 12 Nov): did they start to exchange words and understand each other?**
  Genesis already has a partial one (`src/talk.js`, `meaning()`: a sound counts as meaning something when it is used at
  least 25 times, at least a quarter of those in one situation, at least 1.6 times as often as people are usually in it;
  hearers' reactions: come closer, move away, answer). Weaknesses: a fixed threshold with no statistical test and no
  correction for the thousand sounds tried (chance alone will label some as meaningful); it records hearers' reactions
  but cannot show that they *use* the sound (Lowe et al. 2019: a signal can carry information without the listener using
  it); nothing measures exchanges or shared understanding. Build as an analysis tool (no change to the world):
  (1) speaker side — sound vs situation with a binomial test and a false-discovery correction, plus mutual information;
  (2) hearer side — a playback experiment as in vervet research: replay the sound into a hominin's brain in a neutral
  moment against silence and against another equally common sound, read-only, and see whether its action odds change,
  and consistently across hearers (Macedonia & Evans 1993 criteria: production specificity and perception specificity);
  (3) exchange — call-and-answer chains within a few steps, against chance; (4) shared code — how many hominins both
  use and respond consistently to the same sound, and whether children pick it up; (5) controls — it must report
  nothing on blank brains and shuffled data. Report in plain words, never more than the data support: none / sounds
  spreading but no meaning / speaker-side meaning / meaning with response / exchange. Expect nothing for a long time:
  voice control starts ape-like.

- **Are discoveries repeated and passed on, or one-offs?** The counts so far are the *first time* something happened
  (cracking a nut, a sharp flake, cutting meat, a fire); many happen by chance on day 1. Measure how often each is
  repeated, by how many hominins, and whether it spreads from one to others — that is what culture is.
- Why are cutting meat (2 of 12 worlds) and starting fires (6 of 12) rare? Each needs two chance events at once, and a
  discovery cannot spread by watching (A4). More hominins and longer runs (A1, speed) give more chances — never make them
  artificially easier.

- Why is learning from others bred out across generations (0.76 → 0.42 and 0.90 → 0.31 in two worlds)? Check again
  with practised founders (results saved, unread) and after A4.
- How long do bands last beyond 67 years? Long runs after the current fixes.
- Children aged 1–4 out of their mother's sight 17% of the time (real infants almost never): re-measure with W4.
- What does one creature in Genesis stand for — one animal or a herd? (A1)
- The Research page should say that "tools must be discovered" is an experiment: hominins made stone tools by 2.6–3.3
  million years ago.

## Follow-ups from entry 86 (16 Nov 2026)

- **Why does learning from others fall?** It fell in 17 of 18 worlds beside a neutral marker that drifted 9 up / 8 down. Split the
  change into deaths and births (founders who died vs lived; children vs their parents), by age and cause of death; then test with
  the mutation rule 10 × slower (`SOC.mutP` 0.02). No change to the world until the cause is measured.
- Report every inherited trait beside `neutral_marker` in every future entry about evolution (master plan, test E1).

## Parked 17 Nov 2026 (the owner: go on with the plan; the paper may be downloaded by hand later)

- Hunters, digestion by size and the leopard's stomach share: need De Cuyper et al. 2019, *Oikos* 128:13–22 (gut capacity and kill
  frequency by body mass; "above 30 kg, predators can afford to hunt every second day", as summarised). Both open copies refuse automated
  download. Then the energy cap (fat from a gorge), then F1 detection.
- Unexplained from entry 93: hominins burned to death fell 90 → 36 with the satiety brake.

- **De Cuyper reference, exact (from a Wiley citation export the owner saved, 17 Nov):** De Cuyper A, Clauss M, Carbone C, Codron D, Cools A, Hesta M, Janssens GPJ (2019) Predator size and prey
  size–gut capacity ratios determine kill frequency and carcass production in terrestrial carnivorous mammals. *Oikos* 128(1):13–22. doi:10.1111/oik.05488. Not open access (the owner's download of
  `oik.05151`, an unrelated parasitoid paper, came from the same list). **What the abstract alone supports (qualitative, no numbers):** small carnivores may have to eat to full stomach capacity
  repeatedly a day, needing fast digestion; large carnivores need not eat to full capacity every day, or every day at all, which lowers kill frequency and drives scavenging and partial carcass
  consumption; the model uses carnivore mass, prey mass, pack size, partial consumption and gut capacity, with a negative size–kill-frequency relation for large prey-feeders. That backs the
  direction of the satiety brake (entries 92–94) but gives no stomach share, digestion time or leopard figure: those need the full text, the Dryad data (doi 10.5061/dryad.n23q7q1, assumed
  to be this paper's) or the companion gut-fill paper (De Cuyper et al. 2020, *Comp Biochem Physiol A*, LJMU repository record 12632).

- **De Cuyper et al. 2020 read (17 Nov; the owner downloaded the LJMU copy; text decoded by a plain-text extractor with garbled capitals and digits 2, 3, 6, 7, not checked against the page images: re-check
  Table 3 by eye, e.g. after `brew install poppler`).** *Comp Biochem Physiol A* 2020 (doi 10.1016/j.cbpa.2020.110683): dry-matter gut contents for 25 Carnivora species by the occupancy principle.
  Abstract (clean text): across Carnivora and herbivores dry matter intake ~ BM^0.75, digestibility ~ BM^0, retention time ~ BM^0.11, dry-matter gut contents ~ BM^0.88; carnivores' intake level reached
  77%, their retention time about 32% and their dry-matter gut contents only 29% of the herbivores'. **Table 3 (carnivores, as decoded):** mean retention time RT (h) = 8.1 × BM(kg)^0.14 (phylogenetic fit; 95% interval of the
  intercept 3.5–18.9, of the exponent −0.04–0.31), or 6.7 × BM^0.23 (ordinary fit): about 14–16 h for a 50 kg leopard or a 60 kg hyena; dry-matter gut contents DMC (kg) = 0.009 × BM^0.77 (phylogenetic; intervals wide)
  or 0.006 × BM^0.98. **What it supports for the sim:** the digestion time (`SOC.digestH` = 24 h to empty a full stomach, sim.js:114) looks long against a mean retention time of about 14–16 h for hunter-sized carnivores
  — test both ends (14–16 h and 24 h) with a prediction first; mean retention time is not the same as time to empty a full stomach, so say so. **What it does not give:** the largest stomach a hunter can fill at one gorge
  (the sim's `SOC.gutShare` 0.25 of body weight, spotted hyena 14.5 of 60 kg): that is stomach *capacity*, which the 2019 kill-frequency paper (Zurich accepted manuscript) uses; this paper gives the average content
  (wet gut contents of a dog and of a smaller carnivore about 13.9% and 0.7% of body mass as decoded; one citation of wolves eating up to 22% of body mass at a meal).

## Follow-ups from entry 95 (17 Nov 2026)

- **Entry 96 (17 Nov): the mother's pull explains part of it** (butchery 32 → 43% female, burning sticks 30 → 44% without it; weak evidence). Still open: why the band is smaller without the pull (births? not measured), and why hunting leans female. Original item: Why do butchery, burning sticks and marrow lean male, and hunting a little female? Test the mother's pull (`--no-mother-pull`) with the repeat counts; measure where mothers of young infants spend their time against carcasses and fires.
- The hunting lean rests on 37 hunters in 6 worlds: count again over more worlds before reading anything into it.
- Split the other learning measures by sex (step 0.6, second half): the chain probe, copying from others, fire skill.
- The shared-word count (2,791 in 24 worlds) is far above the prediction: check what "three say it, ten times" means against the
  word list (`words_shared`) before treating it as language.


## Follow-ups from Fable on labelled senses (17 Nov 2026; `docs/reviews/2026-11-17-fable-labelled-senses.md`) — the owner decides
- Honest-label fixes (smallest step toward F16): (1) remove the hunger/thirst multipliers from the food and water channels (`src/senses.js`
  lines ~236–276; need already reaches the brain at `x[IB]`, `x[IB+1]`); (2) mate channel from sight and visible cues only (not `o.rd`, not 6 × range
  through hills); (3) family by familiarity; (4) founders' recognition skill 0.9 → test about 0.5. Each with a switch restoring the old rule,
  identical-worlds check, prediction first. Test: labels / honest labels / blind control (/ raw `retina()`), 24 worlds.
- Smell (A45) before raw vision. Not: raw vision as default, heritable eye traits (ape eye was fixed at 2.5 Ma), a bigger brain for raw light.
- `retina()` has never been measured in an entry: run it once as a blind-or-raw reference.

## Smell design note (17 Nov 2026): `docs/design/smell-droppings.md`
- Sourced as far as the literature goes: qualitative yes, distances and rates mostly not (hyena range, wind limits, dung output, removal by sun and rain,
  carcass smell duration, parasite risk: all unverified). Today's `near` (2 squares = about 6 km) is hyena range, not primate range; smell cannot be honest on
  a 3 km grid, so **build it with the fine valley (F9)**, not before. The owner decides; a Fable review of the note comes first.

## Nuts and roots by season (17 Nov 2026): `docs/reviews/2026-11-17-nuts-roots-seasons-sources.md`
- No honest seasonal rule for nuts (no savanna data) or for roots' size of swing; Ugalla roots are dug in the rains, **not** as a lean-season fallback. Do not
  build a seasonal nut/root rule; register the root swing as an assumption (1× to mild wet-season rise) or leave it flat.
- **Check entry 89**: "lowest late in the rains" was not found in Piel et al. 2017's text (inverse to rainfall, peak early dry, Figure 3 only). If it is
  not in the paper, correct the wording (second correction of a citation after the Guinea-Bissau one).

## The page must show what the sim does (the owner, 17 Nov 2026: "the UI needs to be accurate")
The owner cannot run the sim to check, so what is drawn is what is believed. Audit of a seed-3 world, 20 days, people sampled every 4th step:
- **Sleeping on a river square (0.3% of sleeping samples; 12 of 4,291)**: the sim treats a river square as mostly bank, but the page drew the sleeper on the river line.
  Fixed on branch `ui-actions` (drawn 0.3 of a square beside the channel, on one bank by id); verified by the drawn coordinates, not by eye.
- **In water (577 samples, none in deep water)**: wading and swim practice were not drawn at all. Built on `ui-actions`: body below the surface, arms reaching in
  turn, ripples. Verified on a test canvas (the flat-map and figure drawing); the globe's ripple rings **seen by eye on 17 Nov** (a person in the sea: body below the surface, arm in a stroke, a ring on the water); released with the river fix.
- **Striking is 23% of all person samples (3,299): stick 1,502, stone 973, empty hand 813, flake 11.** The page draws the swing but not what is struck or what comes of it
  (a nut cracking, a flake coming off, a root dug, a bone broken, soil flying). Needs a drawing-only record in the sim of what each strike hit (no random numbers) so the page
  can show it. **Built 17 Nov** (nut, bone, stone, flake, dig, cut, poke, spark, rub, hit; seen on a test canvas; identical worlds).
- Still to audit action by action against the 19 actions (`src/config.js` A_*): climbing a tree (is the climber drawn up it?), mating, attack on prey, giving, carrying a burning
  stick, running or fleeing, drinking from a river square, a mother nursing; and a newborn (carried until 2 years: drawn riding on the mother, `ui/app.js` ~2490; the owner saw
  one walking at birth — not reproduced; ask which view and which baby).
- Check that every Doing text matches the drawn pose.

## Hominin voice (17 Nov 2026): `docs/design/hominin-voice.md`
- Sourced partly. First step (built on branch `ui-voice`, audio only, nothing in the sim changes): ape-like calls in the page's Listen sound — grunt, hoo, scream — with every
  F0, duration and noise share registered as an assumption. **Open (a design question, Fable review first):** the sim's words are human consonant-vowel syllables; apes use few,
  graded, context-bound calls. Not changed.

## Human-style words (Opus, 17 Nov 2026): `docs/reviews/2026-11-17-opus-human-style-words.md` — the owner decides
- **Measurement-only first:** make `words_shared` band-local (speakers heard each other) and report its excess over a shuffled-speaker baseline and over the deaf arm; re-measure
  entry 95's worlds to see how much of 116 shared words a world was chance. Rename `words_said` (calls made).
- Rename in the log and page: an abstract call space with ape-limited control, shown as grunt variants rather than "de" (no change to the creatures).
- At the language stage (L0–L3): a graded call space (F0, duration, noisiness, rise/fall) in place of CV syllables, with a switch (`--cv-voice`) restoring today's model; three arms
  (graded, CV, deaf); founder `vl` 0–0.05 and 0–0.3. Not: a smaller syllable set, letting `vl` evolve CV syllables, any reward for convergence.

## Follow-ups from entry 97 (17 Nov 2026)
- Trace why, with the honest eye, leaf eating fell 91% and picking things up 45%; why deaths from wounds fell about two thirds; why predator deaths of hominins rose by half; why thirst
  deaths went to zero. Measure hunters' attacks while full (`tools/analysis/hunt-measure.js`) in both arms.
- Every earlier table used the old eye: re-run the headline baselines (reality-check rows, hunger, learning) with the default, before the faithful-day table is frozen (step 0.8).
- Fable's next honest-label steps (labelled-senses review): the mate channel (`o.rd`, 6 × range through hills), family by familiarity, founders' recognition skill 0.9 → test 0.5.
- **Sleep is fragmented in the sim** (17 Nov, seed 3, 10 days): 641 sleep periods among about 25 hominins, median 3.25 hours, 46% an hour or less. Real chimpanzees sleep about
  ten hours in one night nest; check against sources (is a doze by day real? how long are bouts?) before trusting the sleep numbers. The page now holds sleepers still.
- **Seen by eye:** the baby clinging to its mother was seen on a drawing canvas (2D figure code), not on the globe (a thinking bubble covered the figure); the globe lifts it by the same fraction.

## Follow-ups from entry 98 (17 Nov 2026)
- Both eyes fail the population row (−2.0% and −3.1% a year), babies dying (too few), age at first birth (too high): the first fails of the faithful-day table. Why do infant deaths halve with the honest eye (wounds among babies? births per
  mother?) — trace with the per-world files in `data/findings/98-baselines-honest-eye/`.
- Why the world shrinks even with the old eye: births per mother-year against real chimpanzees (the birth spacing passes), deaths of adults by predators (32–44% of all deaths).


## How a hominin "sees" another's actions (read 17 Nov 2026, the owner's question: senses connect a creature to the world) — the owner decides
Social learning is not perception in the code (`src/sim.js` ~616–700, ~531–535; `src/brain.js` `imitate`, `imitateAt`, `copySequence`):
- **The elder's choice and its reward are read straight out of its mind.** The copier gets the elder's chosen act as an exact number (`tch.daAct`, one of 19) and the elder's own reward (`tch.lastR`), and both are
  written into the copier's brain weights as a training target (`imitate`). No sense is involved: a real youngster sees hands and food, not a choice or a reward.
- **Watching a whole path uses the elder's own senses** (`copySequence`: "the elder's own record of each moment stands for what it saw"): the youngster is trained on the elder's input vectors, including the elder's
  hunger, thirst and short-term memory, not on what the youngster itself saw.
- **Whom it watches:** anyone within its sight range in squares (`a.g.v`, several 3 km squares), with no check of field of view, hills, trees or night; the "follow the crowd" count reads every one of those elders'
  exact acts. Copying a choice needs the same square (about 0.5 km apart in this model; real peering is within arm's reach), but **voice copying is not limited to the same square** and copies the elder's mouth
  commands (`tch.vc`), not the sound heard.
- **"Copy the successful"** reads the elder's hidden health and energy (`hp + e`).
- What is fair: mothers first, elders only, more copying when unsure, the youngster's own inputs used for single-choice copying (`imitate` uses `a.xi`).
**Smallest honest steps (each with a switch, identical worlds, a prediction):** (1) copy only from an elder actually in view (field of view, line of sight, daylight); (2) replace the act number and reward with what is visible:
what the elder holds and does with its hands, and whether it then eats or is hurt; (3) watching a path: train on the youngster's own view, not the elder's inputs; (4) voice copied from the sound heard, within earshot.
Expect learning from others to fall a lot. Entries resting on copying (48–60, 86) would need re-reading. Real apes copy with low fidelity (emulation vs imitation: to be sourced before building).
- **Done 17 Nov — intervals for the reality rows (entry 100):** the population row moved −3.1% → −4.8% a year between two 24-world runs of nearly the same code. Add a bootstrap over worlds to `reality-check.js --summary`, so a change can be read against run-to-run spread.

- **Decided 17 Nov (entry 102): experiments default to the real Earth.** Was: the page and the experiments simulate different planets (found 17 Nov from the owner's observation: 43 hominins at year 19 on the page).** The page's Land menu defaults to "Earth, 70,000 years ago" (`index.html`
  `#land`, first option); `tools/experiment-core.js` defaults to `earth: false` (a made-up planet). Every table so far was measured on made-up planets. Next: the reality checks with `--earth` (24 worlds), then the owner
  decides whether experiments default to the real Earth (recommended: the aim is East Africa), and the baselines are made again on it.

## Startle, staying on guard, vigilance, alarm calls — under F1 (17 Nov 2026; evidence: `docs/reviews/2026-11-17-startle-vigilance-alarm-sources.md`; the owner: only what the evidence supports)
- **Model (each a close hypothesis):** (a) a startle to any sudden loud sound, a reflex of seconds that fades with harmless repeats (the 15-minute step can show it only as one interrupted step; say so); (c) vigilance as a cost to
  feeding on the ground, nearly free at rest, more on the ground than in trees, less with close neighbours; (d) an alarm call with an inborn sound whose triggers are learned, given more when others near have not seen the threat.
- **Do not model:** staying guarded for hours after a scare (baboons return to normal looking within about 5 minutes: Allan et al. 2024); sentinels; a strong many-eyes effect; vigilance while asleep.
- **A finding against the present model:** fear now halves about every 1.5 hours, far longer than the evidence for vigilance (minutes). Separate fast vigilance (minutes) from slow stress (days to weeks, hormones and grooming) and test a
  short half-life for the fast part; with a prediction, both ends, one switch.
- **How these are built (the owner, 17 Nov):** each behind its own switch, off by default until measured, identical worlds with the switch off, a prediction first that names what result would show it adds something
  artificial (then it stays off and the reason is written here); each registered as **inferred from living primates** (which species, how safe: startle very safe, alarm calls fairly safe, vigilance moderate, minutes-long
  watchfulness weak — one baboon study).

## The second question (the owner, 17 Nov 2026): does rich food make a bigger brain pay? (brain–diet selection; after honest watching)
- **Why:** a leading explanation of the human line: meat, marrow and later cooking supplied the spare energy that made larger brains affordable, and larger brains then paid for themselves (tools, food, social learning)
  — debated in its parts (Aiello & Wheeler 1995, the expensive gut; Wrangham, cooking; Pontzer et al., higher total energy use). Sources to be checked before building.
- **Cheap first measurement, no change to the world:** in short runs, the selection gradient — inherited brain size (the grown units and layout genes) against surviving young raised per hominin — with rich foods available (as now)
  and without (`--no-marrow` and the equivalent for meat), same seeds. Bigger-brained hominins leaving more young only when rich food is there would be step 4's mechanism in one generation: a direction, not evolution.
- **Known obstacles:** a bigger brain must actually help (README: "bigger brains on their own made things worse"); brains cost energy (`SOC.brainF`, registered); evolution itself needs the long runs (stage 6 relay).
- Prediction first, both ends, no tuning toward bigger brains.

## Defence and lasting as a population (17 Nov 2026; the owner: "they barely climb trees, share space with predators, never chase them off"; evidence: `docs/reviews/2026-11-17-defence-and-persistence-sources.md`)
Approach (the owner agreed in principle: inborn pulls sized by evidence, then learning decides; one switch each; a prediction first; inferred from living primates):
1. **More than one band** — the most important missing piece (no documented primate group wiped out by predators; shrunken groups merge; populations persist through many groups). Fable's F10 brought forward for this reason.
2. **Hunter numbers held to total prey mass (about 1:111, Carbone & Gittleman 2002)**, hominins a small part of their diet (leopards about 10% primates): the page's 6 → 18 hunters on one band has no support. Entry 103 (the long run, queued) measures it first.
3. **Rally and chase** (Boesch 1991: about one rescue or chase per leopard attack; about 45% of attacks still wound or kill).
4. **Sleep high, and leave a site after a kill** (chimpanzee nests higher where predators are; baboon cliff sites). Measure first how often our hominins sleep up a tree.
5. **Small bands merge** (vervets: at about 3–6 members or under 2 adults).
6. Second: avoid learned dangerous places (weak evidence). **Not:** weapons for defence; predators giving up on large groups; prey switching.
Then a design note for Fable's review, before building.

## FIRST TOMORROW (found 17 Nov late): the feeding time budget is far off
Adults in the sim eat or strike in only **5–6% of waking steps**; wild chimpanzees feed about **36–37%** of the day (Waibira, Budongo; bonobos at Lomako about 40%). A 15-minute eating step seems to give far too much food at once.
It shapes everything: time left for travel and danger, and how much there is for the young to watch (honest-watching bouts run at 0.06–0.13 an hour against the registered 0.3–1.5 because elders are rarely foraging).
Next: source intake rates (grams per minute by food: fruit, leaves, roots, meat, nuts) and daily feeding hours; find why the sim's are fast; fix behind a switch with a prediction; this is the faithful-day table's first row (hours
feeding, resting, travelling). Then test honest watching again.

## Does a bigger brain open possibilities and pay? (the owner, 18 Nov 2026: "if they somehow started to expand their brains, they will have potential to be different than apes"; extends the second question)
A bigger brain is necessary but not enough: its extra capacity must be usable and must pay for itself. Three measurements, in order, all measuring-only or one test switch, each with a prediction first:
1. **Selection trace (entry 105, queued):** the slope of children borne on inherited brain size, against the neutral marker's drift. Small real effects can be missed with a few hundred adults: "no sign" is never "no effect".
2. **A controlled founder comparison:** a test switch for founders' brain-size trait `bs` (today 0.27–0.36 of the 64-unit ceiling, about 17–23 units; arms about 0.45–0.55 and 0.6–0.7), everything else the same; measure survival, children raised, skills, repeats.
   It answers "does a bigger brain pay here, and how much" in one run, without waiting for evolution.
3. **The potential, directly:** `tools/analysis/chain-probe.js` (entry 87: chains of 2 learned, 3 by half, 4–5 none, a cue held 2–4 steps) with brains of different sizes. If extra units lift the chain length or memory, bigger brains really open what can be learned
   (the "potential"); if not, size alone is not the limit and the missing thing is elsewhere (the learning rule, the world's rewards).
Not: raising the 64-unit ceiling (that is the modern ceiling; the early–modern range fits inside it; beyond it there is no evidence, and runs slow).

## The brain question is now the master plan's frame (the owner, 18 Nov 2026: "do as Opus suggested"; `docs/MASTER-PLAN.md` section 1 and step 0.11; review `docs/reviews/2026-11-18-opus-brain-question.md`)
To do, in Opus's order, after slow eating (entry 104) and the gene trace (entry 105): (a) **the chain probe at brain sizes 0.3, 0.5, 0.7** (the probe may need a way to set the brain's size: check `tools/analysis/chain-probe.js`), prediction first: extra units will not lift chain length;
(b) honest watching again once feeding time is fixed (milestone 2, the tradition question); (c) defence and several bands (without them no band lasts long enough for selection); (d) **the mother's share of a child's brain cost** — today a flat transfer of 0.03 whatever the infant's
`bs` (`src/sim.js` ~111), which makes the life-history and cooperative-breeding ingredients test nothing; (e) only then the controlled founder arms (mixed bands, brain cost crossed on/off, a learning-frozen arm). Register the mutation rate (20% a birth, ±15% is far above real mutation: Houle) and
run both ends before the relay. Sources to read before any number goes in code: Pontzer et al. 2016, Muthukrishna et al. 2018, Hrdy 2009, Hawkes 1998, Isler & van Schaik, Kuzawa et al. 2014, MacLean et al. 2014, Deaner et al. 2007, and endocranial volumes.


## Caves (the owner, 18 Nov 2026: "factual reality over anything"; evidence `docs/reviews/2026-11-18-caves-sources.md`)
At 2.5 Ma there is no evidence that hominins used caves (South African cave sites are predator lairs; first solid habitual use about 1 Ma). The sim gave caves strong cover (like a big tree, 0.9) and so a pull for sleepers and for shelter from rain and wind (`src/forest.js` `cover`).
Caves are about 0.5% of land squares, usually none near the band (3 worlds, 30 days: 0–2% of sleeping steps in a cave). Built on branch `no-caves` behind `--no-cave-shelter` (default old until measured, then flipped: factual reality first): caves keep only the modest thermal effect (`src/climate.js`).
**Not built:** a predator pull to caves (leopards and hyenas den in caves: Brain; but no rates), the cool-off use by choice when hot (an inference from Fongoli chimpanzees). Both are candidates with their own prediction.
- **Swimming rates to check against evidence (the owner's question, 18 Nov):** skill starts at 0 and is learned by practice (+0.004 a step wading, +0.02 in deep water, children ×2; `SOC.swimShallow`, `SOC.swimDeep`): an adult wading reaches "can swim" after about 170 steps, roughly 3½ days of waking time. The rates are a registered assumption; the evidence is that apes avoid deep water and can drown and two captive apes raised by
  people learned to swim (Bender & Bender 2013); no hominin evidence; whether a few days of wading is realistic is **not checked** (look for how fast young apes and children learn to swim). The page now shows the stroke only for those with skill 0.5 or more (18 Nov).
- **A tool that ignores an unknown flag hides mistakes (found 18 Nov):** `fromArgs` in `tools/experiment-core.js` silently drops an unknown `--flag`, so a queued arm ran the default (entry 105: slow-100 was a duplicate of default-100). Make an unknown flag an error in `experiment.js`, `reality-check.js`, `trace-eye.js`, `watch-trace.js`, `gene-trace.js`, `long-run.js`; and have every summary print the switches it ran with.
- **Nutrition-dependent brain growth (the owner, 18 Nov: "brain adapts and grows"):** real brains do not grow because they were used hard (traits change only by inheritance and selection: CLAUDE.md), but **a child's nutrition affects how far its brain grows** within a life (malnutrition reduces head circumference and brain volume; not inherited). The sim's brain growth (`grownUnits`, `src/brain.js`)
  depends only on age and the inherited ceiling `bs`. Candidate (a switch, a prediction first, sources to check before building, including the size of the effect): growth through childhood reaches the ceiling only as far as the child was fed. It makes diet matter twice: within a life by growth, across generations by selection. Part of the brain-question ingredients (energy supply, life history).
- **A time-scale mismatch to settle before the learning-rule decision (found 18 Nov, from the comparative evidence):** the sim's brain acts once per 15-minute step, so the probe's "cue held 2–4 steps" means 30–60 minutes and "a chain of 3 acts" 45 minutes of decisions, while real primates hold a cue for tens of seconds to minutes and
  learn tool sequences of many small actions over years. The chain and delay figures cannot be compared with ape data until a sim step is related to real seconds of decision (ask Opus). Also: the sim learner's chain limit (2–3) is at or below chimpanzee lab performance (4–5), so the learner may be weaker than a real chimpanzee — that, not brain size, may be the gap.

## The learner and the brain question (Opus, 18 Nov: `docs/reviews/2026-11-18-opus-learner.md`) — two decisions for the owner
Step 1, no decision needed: **fix the probe** (neutral inputs, random act assignment, starting choice probabilities, 20 brains per size): entry 108, queued. Then, **the owner decides**: (1) whether the scaling `k = min(1, S.nh/nh)` in `learnStep` and `replayOne` (our own rule, which cancels any gain from size by design and has no source) becomes a registered
assumption with two ends, `S.nh/nh` and `1`, both reported, never chosen by outcome; (2) whether short-term memory should come from the inherited memory region (a new mechanism of ours, supported only indirectly: Hopkins, Russell & Schaeffer 2014, heritability of chimpanzee spatial cognition) with founders' default giving the same echo as today (8 units) so an ape-like hominin stays at chimpanzee level.
Also: note in `docs/ASSUMPTIONS.md` that one 15-minute step is far from the 0.3–2 s of dopamine credit at a synapse (Yagishita et al. 2014): not to be fixed now (a sub-step model is a big change). Gate for any change: at 19 units chain length stays within the chimpanzee range (no more than about 5) and cue holding no better than today.

## After entry 104 (Opus, 18 Nov)
- Merge `slow-eating` into `percept` and flip the defaults (`slowEat` and `berryDose` on; flags `fast-eating`, `fixed-berry-dose`; identical-worlds check against the old behaviour) **after the queue finishes** (entry 108 probe runs from the main folder).
- New entry: meat. Re-run the default trace with `meatKgPeople` (is the excess old?); raw-meat chewing rate ~6–7 kcal/min as a registered hypothesis (verify Wrangham & Conklin-Brittain 2003 first); log meat by age, sex and source (hunted or scavenged). **Owner decides the band first.**
- Berry avoidance learned in one try after one illness (conditioned taste aversion): separate hypothesis.


## Digestive system for hominins (owner asked 18 Nov; checked in the code)
- **Hominins have no gut in the sim.** `gutOn(a)` (src/sim.js) is true only for the hunter species (`a.sp === 2`); eating gives hominins energy directly. The 24-hour emptying (`SOC.digestH`, tested 12–48) applies only to the predators; the chimpanzee retention time of about 14–16 h (De Cuyper et al. 2020) is a figure to compare with a hominin gut if one is ever built, not a mismatch in today's hominins. (An earlier answer in the session said hominins already have a simple gut: that was wrong.)
- Decision: not now. A hominin gut needs a stomach capacity, emptying time and fullness limit with no hominin numbers (invented mechanism); slow eating (entry 104) already makes feeding take real time. Revisit with the expensive-tissue idea (gut size as an inherited trait trading against brain size: Aiello & Wheeler 1995, contested by Navarrete et al. 2011), only with sources and a switch, after the learner questions.

## Brain question: next tests (Opus, 18 Nov, after entry 108)
- **Conjunctive probe (entry 112, next build, measuring only).** The right act depends on a combination of two inputs (cue A with context 1 asks X, A with 2 asks Y, B with 1 asks Y …); P = 2, 4, 8, 16 combinations, chosen at random per brain from neutral inputs; a single-input control; sizes 19–64 units; both ends of `k`. Prediction first: (a) today's `k`: flat or falling with size; (b) `--size-learning`: rises by at least one P level from 19 to 64 units, control flat; (c) gate: 19 units must learn P = 2 (otherwise a bug). Not held if (b) shows no gain (capacity does not pay even when needed: an honest result) or the control also gains (a generic speed effect). Primates do such conditional-discrimination tasks (verify sources before the entry).
- Rerun the chain and cue pair at both `k` ends and with `--memory-from-layout` (probe `--force-memory 0/3/6`); chains expected unchanged (a control).
- Second candidate task: overriding an inborn pull (MacLean et al. 2014: absolute brain volume predicts it; verify). Skills learned per life by brain size, measured in the world, after the probes (noisy, confounded).
- Memory cap: `--memory-from-layout` keeps 8 slots; a longer memory needs more input slots (changes every world): a separate sourced decision for the owner.

## Defence: next (Opus, 18 Nov, after entry 110)
- **Build `--bands N`** (dispersal of young females between bands, merging of small bands), prediction first; arms: 1 band of 25, 4 bands of 25, 1 band of 100; held: whole populations ending within 33 years from 5 of 24 to at most 1; per-person predation 2–4% a year; not held low end: predation under about 1.5% a year (then caps from field density first); not held high end: the whole population still shrinking by 1% a year or more (births and deaths are the drain: bands do not cure it).
- A deaths-by-cause table per 1,000 hominin-years (predators, wounds, hunger, illness) in the design; why the band shrinks about 1% a year (entry 102) and why first-year deaths are only 4% (real 10–25%): not yet traced.
- `--no-rescue` as a test arm (do not switch it off by default: rescue is sourced); `defence-measure.js`: the label "hurt or killed" counts deaths only (rename), split deaths asleep/awake and adult/child, count founding hunters separately.
- Owner: fix infant deaths and births alongside bands? The missing predators (lions, Homotherium, Dinofelis, Chasmaporthetes, crocodiles) still your decision.

## The missing predators — evidence checked 18 Nov (`docs/reviews/2026-11-18-predator-guild-sources.md`); owner said yes to adding what the evidence supports, after bands
- Supported at about 2.5 Ma in East Africa: *Homotherium* (the sim's "sabre-tooth"), *Dinofelis*, *Pachycrocuta* (giant hyena); *Chasmaporthetes* low–moderate. **Lions: not supported** (do not add). Crocodiles: present, no hominin predation at 2.5 Ma (a water danger at most). The real guild had 15–17 large species (Werdelin & Lewis 2013) against the sim's 3.
- Order: bands first; then the infant and birth trace; then each verified kind behind its own switch with a prediction (one at a time). Check *Megantereon* and *Chasmaporthetes* dates before adding.

## A body layer for hominins (owner asked 18 Nov; design: `docs/design/body-layer.md`)
Long-term goal. Smallest evidence-backed pieces in order: body mass by sex and age; one climbing-against-walking trade-off (about 6 J/kg/m, speed cap about 1.3 m/s); relative muscle strength (one tunable setting 1.35–1.5 × modern); learned swim stroke as a brain action (Opus first); fracture risk later. Not yet: Lucy's death, limb lengths, muscle fraction, throwing power, swimming buoyancy. Order against bands and the brain probes: the owner's call.

## Work order (the owner, 18 Nov: "append it, don't disturb the order")
1. Running now: swimming rate test (entry 109) and the conjunctive probe (entry 112), both until about 00:30.
2. Several bands (`--bands N`, dispersal, merging), with the deaths-by-cause table.
3. The infant and birth trace (why first-year deaths are only 4–5% against 10–25%).
4. The missing predators, each verified kind behind its own switch, one at a time (Homotherium, Dinofelis, Pachycrocuta; not lions).
5. **The body layer, appended last** (`docs/design/body-layer.md`): body mass by sex and age; walking-against-climbing trade-off; muscle strength setting; learned swim stroke; fracture risk.
The brain-question work (entries 108, 111, 112 and the learner switches) continues alongside when workers are free, and the default flip of slow eating plus the berry dose waits for the queue to clear.

## Fixing the dying: diagnosis so far (18 Nov, from entry 104's traces; 24 worlds, about 15,600 hominin-years; deaths per 1,000 hominin-years)
Default: predators 27.1, old age 12.2, hunger 9.1, wounds 5.6, illness 4.6, other 1.3: total 60.0 (6% a year). Slow eating + berry dose: predators 32.3, old age 12.2, hunger 10.6, illness 7.3, wounds 4.1, other 0.8: total 67.2. Total mortality is about 6–7% a year, not obviously unrealistic; predators are about half.
**Inference (not measured):** with population change about −2.7% a year, births are only about 3.3% a year, against 4% or more in real chimpanzees: the decline is more likely a **births** shortfall than a deaths excess. Suspect: age at first birth 15.5 years in the sim against 13–14.6 in real chimpanzees (Gombe 13.3, Taï 13.7, Mahale 14.6). Next: measure births per adult female, age at first birth, and birth gaps directly (a births table with the deaths-by-cause table), then several bands.
Rule: find what is missing; do not tune survival.

## FOCUS (the owner, 18 Nov, 23:40: "lets take things one by one ... focus on stabilising the population. freeze everything else")
**One problem: a population that lasts, without tuning.** Everything below is FROZEN until it is settled (nothing deleted; each item keeps its note): swimming rate test (entry 109, stopped at the first arm; `--swim-rate` built, off); conjunctive probe results (entry 112: arms running, results not to be read yet) and the learner switches (`--size-learning`, `--memory-from-layout`); the missing predators; the body layer; the default flip of slow eating plus berry dose; the meat rate; the brain question as a whole; README text refreshes.
**Success target for "stable" (to fix before any run; sourced bands only where they exist):** in 24 real-Earth worlds × 100 days: at most 1 world emptied; median population change within −1.0% to +1.5% a year (the assumed band of reality-check.js); births per adult female and age at first birth inside the sourced ranges (age at first birth 12.5–15.5 years, birth gaps 5.0–6.5 years); first-year deaths inside 10–25% or explained. No survival number is tuned.
**Order, one at a time (each step reported before the next):**
1. **Births and deaths diagnosed:** births per adult female, age at first birth, birth gaps, fertile-female share, first-year deaths with the mother alive or dead, by class (tool + a table; reads data, no change).
2. **Whatever step 1 shows is missing or wrong, fixed behind a switch** (prediction first; evidence first; both ends).
3. **Several bands with dispersal and merging** (`--bands N`; arms 1 × 25, 4 × 25, 1 × 100).
4. **Attack escape** (a wounding phase, flee, climb, rally) only if deaths by predators still end bands after steps 1–3, measured first (asleep or awake, adult or child, helpers near).
5. **Habitat and avoidance** (where bands live; avoiding hunters' hours and fresh kills) only if still needed.
If a realistic closed band still cannot last: that is the finding (populations need several bands, as in nature), recorded as the result.

## Found by entry 109 (frozen; for after the population is stable)
Hominins enter deep water unskilled in numbers that real apes would not (wild apes avoid deep water): at one tenth of the swim practice rate 44 drowned in 24 worlds × 100 days (2.8 per 1,000 hominin-years against 0.8). The missing piece is avoidance of deep water (a judgement the brain should learn or an inborn wariness), not only the practice rate. Merge `swim` only with that question settled.

## Found by entry 112 (frozen; for after the population is stable)
`--size-learning` (k = 1) breaks learning outright (0–2 of 20 learn even the lookup control, at all sizes including 19 units where k is only 0.84 today): check for instability (weights clipped at ±6; step size) or a fault in the switch before reading it; ask Opus; then rerun at a milder removal (for example k = S.nh/nh halfway). Also the gate failure: 19 units learned P = 2 in 18 of 20 under today's rule: why do two brains not learn a linear task (a stuck policy? the 75% criterion?). Then the brain question's next test.

## After entry 113 (population plan)
Step 1 done: births at the real pace (0.186 per adult female per year; crude 4.4%), deaths 6.0%, net about −1.6% a year; the earlier "births 3.3%" inference was wrong. Nothing single is wrong, so step 2 has nothing to fix yet; go to step 3, several bands (design reviewed by Opus first). Open numbers to check later, not now: nursing period `cd` 2.25 years (forager value) against wild chimpanzees' 4–5 years; age at first birth 15.5 (mating age 14 is registered from first-BIRTH sources); the ready window 6.8% of adult time with a ready male near only 25.5% of it.

## After entry 114 (population plan, step 3)
Done: `--bands N` founding (worktree `~/genesis-wt/bands`, not merged). Result: four separate bands lose deaths by about 12% and halve the decline; one band of 100 does not: cause not shown (hunters may not reach every camp). Next, in order: (1) deaths by cause per arm (add to bands-measure); (2) `--hunters-per-band` (hunters scaled with the bands; prediction first; both reported: the owner agreed to run both); (3) dispersal of young females as an inborn pull the brain can override (design in `docs/design/bands.md`; f tested at 1 and 0); (4) count whether remnants of 5 or fewer join another band; (5) 8 worlds × 160 years for the best arm. Open: the age-14 mating threshold (real females leave at 11–13).

## Entry 116 (interim, 20 Nov 00:30; Opus's read, `docs/design/bands.md` thread): the stop rule fired (7 of 12 worlds emptied at F = 4, predicted 0–2, stop above 6)
Opus: in the four-band arm the bands are not separate: in C4 all four bands lived or died together (7 worlds lost all four, 5 kept all four); the emptied worlds were emptied by hunters (predators about 110 per 1,000 hominin-years against about 5 in surviving worlds), not by hunger; the 7 vs 3 of 12 gap against the one band of 25 on the same seeds may be chance (Fisher p about 0.21). Hunger rises with crowding (9, 16, 23 per 1,000 hominin-years for 1 × 25, 4 × 25, 1 × 100): the plant food is per square, so four bands 7–8 squares apart share the same squares. `--guild-per-band` does not scale the main prey (the prey map in kg per square): four times the hunters hunt the same prey at four times the density (more hunters per area, not more bands); B4 and C4 differ in the starting animals (inside `if (nbands > 1)`).
Next (not yet built or run): (1) a no-run check: for seeds 1–12, the largest gap four camps in the African homeland can have with and without the rule that keeps camps 10 squares from every hunter; (2) if 20 squares or more is possible, 12 worlds of 4 × 25 at F = 4 with `--band-dist 20` (prediction: some worlds lose only some bands; hunger about 9–10; predation about 25–35; per-band loss near 25%; 0–2 of 12 emptied); (3) if the map cannot separate bands: a population of bands across regions (a larger build: the owner's call). Do not scale the plant food. Owner: what a square stands for; whether a metapopulation is in scope.

## Camp gaps measured (20 Nov, `tools/analysis/camp-gaps.js`, worktree `bands`; seeds 1–12)
The homeland (the strict and the wide site sets of `homeSite` in `src/creatures.js`) has only 51–81 squares on the whole map; the least gap of four camps on it is a median 8.1 squares with no hunter rule at all (7.8 with the 10-square rule): **the land, not the hunter rule, caps the gap**. So every several-bands arm so far (entries 114–116) was four neighbours in one small area sharing food and hunters; all four bands lived or died together. Proposed next (the owner's go needed): place extra bands on any suitable African land (fresh water near, lat limit, within Africa), not only the narrow homeland, behind a switch with a prediction first, checked with the camp-gaps tool; if gaps of 20 squares or more are impossible, a population of bands across regions (bigger build: the owner's call).

## Camp gaps with any suitable African land (20 Nov; `--band-sites-africa`, worktree `bands`, off by default)
About 220 suitable squares in Africa (fresh water near, tropics) against 51–81 for the homeland; four camps at most a median **11.7** squares apart (11.3 with the 10-square hunter rule), against 8.1: not enough (a hominin ranges about 5.6 squares a year; the target was 20 or more). Placement cannot separate bands on this map: the globe is 128 × 80 squares and Africa spans about 25 columns. **Options for the owner:** (1) the fine valley inside the globe (the owner's 16 Nov vision; finer resolution: room for several bands; a larger project; my recommendation); (2) a metapopulation of linked worlds; (3) accept the limit: a closed band of 25 declines and ends in decades (the honest result today). Nothing else is built; everything else stays frozen.

## FOCUS update (the owner, 20 Nov: option 1, the fine valley; Opus decided the scale)
The population plan's step 3 (several bands) now waits on the valley (Stage 2), then bands (Stage 3). Order: Stage 1 measuring (profile one globe world; time a W×H-swapped engine with no creatures; count herds shown per watcher) → `--valley` first build (one band) → checks → two bands ~20 km apart → four → dispersal. Decisions and rules in `docs/design/valley-spec.md` ("DECIDED"). Everything else stays frozen.

## Work order change (the owner, 20 Nov: "please do"): attack escape moves up, ahead of hunters-by-area
Reason (the owner): real primates survived 2.5 Ma of predators by many groups, sleeping in trees, vigilance, alarm calls and group defence, not by fast breeding or weak predators; our hominins sleep in trees about 4% of the time and about 70% of attacks end in death (entry 110; the Taï comparison of about 44% is unverified). Order now: (1) read entry 120 (the valley measuring, running); (2) **attack escape**: evidence (lethality of predator attacks on primates; escape, rescue, mobbing, alarm calls, vigilance; hominin-specific limits: running speed about 4.9 m/s at most) → Opus design reading the attack, flight and climb code → a wounding phase and survival skills the brain can learn, one at a time, each behind a switch with a prediction; (3) V2a the SQM constant; (4) the hunters-by-area scan; (5) food per hectare; (6) hunters at field density; (7) several bands in the valley. Never: weaken the predators.

## From ChatGPT's hominin survival review (read 23 Nov; `docs/reviews/2026-11-21-chatgpt-hominin-survival-review.md`; discovery claims unverified)
Backlog only, nothing built: (1) water refuges: springs and shallow groundwater as stable dry-season water in the valley (verify the 2026 *Hydrogeology Journal* paper first); (2) record counts by age and sex, breeding adults and infant and juvenile survival in the population tools; (3) grooming, social play, reassurance and consolation, reconciliation, wound tending are not explicit in the code (the review's audit): not before the population is stable, and only with costs, evidence and falsification first; `a.play` means the object held (a naming trap); (4) several hominin taxa may have coexisted in the valley's region at 2.6–2.5 Ma (unverified); (5) the review's evidence-ledger fields (claim, taxon and date, evidence type, direct or inferred, alternatives, confidence, variable, prediction, falsification) as a template for `docs/ASSUMPTIONS.md` entries.

## Work order change (the owner, 23 Nov: "yes do it"): body strength moves up, right after the hold test
Reason (the owner): apes are strong and their hominin descendants probably were too (chimpanzee muscle about 1.35–1.5 times human muscle per unit: O'Neill et al. 2017; early hominins kept climbing arms and hands); the sim gives hominins no strength at all: a fight is a dice roll and breaking free of a grip is a fixed chance. Order now: (1) the hold test (entry 122, running); (2) **strength**: one registered range (relative strength about 1.35–1.5 times modern human; whether australopiths sat nearer chimpanzees or humans is unverified), used first for breaking free of a grip and for climbing speed, by body size and sex; Opus designs it first; behind a switch, prediction first, both ends tested; (3) climbing as escape and the same-square fix; (4) group rescue; (5) V2a and the rest of the valley order. The rest of the body layer (limb lengths, bones, fractures) stays last. Not to build: a strength used to make hominins beat predators in a fight (a 30 kg hominin cannot beat a leopard bare-handed): strength helps getting away, not winning.

## Strength, stage 2 (the owner's point, 23 Nov; `docs/design/strength.md`): muscle that responds to daily effort and food (protein), with an inherited ceiling that can drift over generations; needs a protein-aware food model and a muscle/fat state (the body layer); evidence note first (muscle growth and loss rates, protein, chimpanzee and forager muscle against activity); only if stage 1 (strength follows body weight) shows strength changes outcomes.

## Strength is built in full now (the owner, 23 Nov): see `docs/design/strength.md` DECIDED, and the plain-language gap list `docs/GAPS.md` (kept current; shown to the owner at each milestone).

## After entry 122 (the hold)
The hold lowers predator deaths about 25% but about three quarters of seizures end with the hunter not pressing again within 3 steps (well-fed hunters attack on a weak pull): too forgiving. Next: check the evidence on whether predators that have seized prey usually kill it (the grip as a continuing physical state with release a separate pull); the same-square blind spot fix and climbing as escape (step b); group rescue (step c); strength from the body model feeds the break-free chance (entries 123 on). Switch off by default until the hunter's follow-up is realistic.

## Found by Opus's design read (23 Nov): a small bug, not fixed (fixing it changes every world)
`src/sim.js` about 233 sets `a.bored = 0` before about 236 uses it, so the curiosity term `(1 + 2 * a.bored)` is always 1 (boredom never raises curiosity). Decide whether to fix it as a switch with its own prediction.

## Added 11 Dec 2026 (the owner): a fuller genome, selected by the world (AFTER the band survives)

The owner: "what they do, body and brain evolve like that, it happens itself". Real example to verify and cite before building: the Bajau sea nomads have spleens about 50% larger than nearby land people, from inherited variants (PDE10A among them; Ilardo et al. 2018, *Cell*) that spread because diving fed families better. Behaviour makes the pressure; genes follow by selection.

- Inherited genes with real costs and trade-offs (each sourced or registered with a range): breath-holding/diving, leg length and walking cost (longer legs with *Homo erectus* about 1.9 Ma), body size, hair and sweating (hair loss about 1.2 Ma), gut size, heat and cold tolerance; brain size already exists (`bs`).
- Mutation at a registered rate, tested at both ends; nothing chosen by the hominin, nothing steered toward an outcome.
- A lifetime can change its own body (muscle from use) but never its children's genes (CLAUDE.md rule).
- Measure: does a gene spread in bands that live by water and not in inland bands? Needs many generations, several bands and a faster engine (F13, F14). Not before the one-year survival baseline (gaps review section 3a).
- Evolving upright walking itself would need a separate, much earlier scenario (6-7 Ma) and a skeleton model: left for much later, if ever.

## Added 13 Dec 2026 (survival scans)
- Feeding-speed cap for meat, nuts and marrow under `--intake-rate`: needs a measured eating rate (Boesch & Boesch 1983; Günther & Boesch 1993).
- Wells in dry riverbeds (Semliki, Mahale, Assirik): only matters if valley rivers can dry.
- Caves as cool shelter (Fongoli): revisit the "no caves in the valley" rule.
- Page views for the new switches (walk-square, give-fair, leaf-cal, spin-up, thirst-days, climb-physics, need-wakes, preg-real, sound-square, intake-rate, pans, work-heat, confront).
- Fixed-habit probe too crude for the fixed world (entry 240b): fix its water rule if the probe is needed again.
- Release of season-fixes to develop: tests pass and worlds are identical; page check still to do.
- Page settling year is slow (13 Dec): about 2 s a day on the valley page (0.5 s headless), so about 12 minutes before the band moves (it now uses messages, not timers, so a tab in the background is not slowed to a crawl). Ideas: run the settling year in a Web Worker, skip drawing while settling, or keep a settled landscape per seed. The world must stay the same.
- Next after entry 244 (13 Dec, from the research report `reports/Hominin survival rates and math.md`):
  - Switch on and test `--act-physics` (entry 245, built): calls and matings cost their seconds (old 0.02 and 0.5 units, about 5 and 115 kcal; about 2.8 of 12.5 units a day).
  - Measure mating frequency: about 3.3 matings per adult per day in the model; Gombe about 2-3 a day for a whole community (1,137 in 16 months). Check whether nursing mothers cycle (real: years of lactational pause).
  - Test `--sun-heat` 5 and 10 and `--water-cool` 0 (entry 246, built, off).
  - Store size: a lean ape-like body should last about 3-6 weeks without food (now about 18 days at rest with --pal-rest); fat share 2-21% unknown, register and test.
  - Check when predators kill (real: night, dusk, dawn, sleeping sites, in bursts).
  - Measure weaned children's foraging by age (real: near-adult on fruit and leaves by 4-6 years).
- From the code audit of 14 Dec (`research_notes/Open survival questions/code_audit_brain_predators_mating.md`), ranked; each to be built as a switch with a written prediction:
  1. Learning signal: after real feeding speed (entry 239) one eating step rewards about 0.01-0.05, a mating 1.0 to both partners; replay, path credit, one-try learning and copying act only above a fixed 0.3, so the brains learn mating, not eating (107 of 109 big rewards were matings). Candidate fixes (evidence first): a hominin stomach so a meal is felt (as hunters have); replay threshold relative to the creature's own usual surprise (adaptive coding of reward: Tobler et al. 2005); mating reward falls with hunger (CLAUDE.md "hunger first", Burnett et al. 2016).
  2. The partner's share of a mating reward is credited to whatever the partner was doing (sim.js about line 1341): `--mate-credit`.
  3. Gifts: a mother pays 12 store units (about 1.7 days of food, about 2,300 kcal) per gift, about 1.15 gifts a day, even to a nearly full child; all 12 "other females" starved in N_1. Real: chimpanzee mothers share small items. Candidate: a gift is one handful (one step's intake), only to a hungry child.
  4. About 10% of waking time is spent on attacks that cannot happen (prey over 15 kg are cancelled by --no-big-attacks but still sensed as prey): `--small-prey-sense`.
  5. Predators: passing up a hominin blocks a hunter's attacks on all prey for a day; hunters are born pulled toward people; a failed attack costs the target 25 health (no source); a bite's "rage" pulls toward futile attack; hom-try 0.01 was fitted at the old walking speed (re-measure against 0.082% attacks a person-day); leopard need 4.2 kg a day in code against about 2.2 (Mills & Biggs 1993).
  6. Novelty reward uses 1 km blocks in the valley (144 km2 on the globe) and the visited map is not moved with the window.
- Mating frequency (14 Dec): the model's 110 matings a day in the first 60 days is mostly the starting state, not a bug: about 18 founder females are all cycling at once (none pregnant or nursing), each mating about 16 times on a receptive day (13 of 36 days), which is inside the real 0.5-1 an hour at swelling (about 6-12 a day). Real averages are low because a mother cycles only about 5-9 times in a 5.7-year birth interval. Built `--founder-nursing` (entry 251, off): starting mothers of young children are nursing and do not cycle (1 of 6 mothers in seed 1). To check: matings per female-day after year 2 of a long run. Also open: the model's birth interval is about 3 years (nursing wait 2.25 y plus gestation), real chimpanzees 5.7 years (amenorrhea 3.9-4.6 y at Gombe and Mahale): a longer wait would lower births, so run as an honest test, not a survival fix.
- Not built on 14 Dec although the research report asked for it, with why: (a) a starvation store sized from real fat and lean tissue (3-8 weeks): food and caps are in store units tied to dE, so changing the store size needs the unit system reworked, not a switch; the slowdown part is built (--starve-slow). (b) real illness (symptoms, duration, spread): no measured per-day rates found; current outbreaks kill about 1% a year or less against about 3% at Gombe, which favours survival. (c) male guarding cost when a swollen female is near: should emerge from learned pulls, not be coded. (d) valley temperature about 25-26 C against Hadar 27-29 C (preliminary clumped isotopes, Upadhyay et al. 2017): open.

## Added 14 Dec 2026 (the owner: "how about gut ... can it evolve too?")
- An inherited gut trait (part of the fuller genome above; AFTER the band survives several generations). A bigger gut gets more energy from leaves, roots and other fibrous plants but costs more energy to run each day; the world decides which wins. Evidence to verify and cite before building: expensive-tissue trade-off between gut and brain (Aiello & Wheeler 1995, Current Anthropology); funnel-shaped rib cage and large gut in Australopithecus afarensis against a smaller gut in Homo erectus about 1.9 Ma; gut microbes that shift with the season in Hadza foragers (Smits et al. 2017, Science), which is within a lifetime, not inherited. The gut's own nerve net (enteric nervous system, about 500 million neurons) runs digestion reflexes and sends hunger and fullness signals; it does not plan, so no second brain is to be modelled.
- Now (population first): check that energy got from leaves and roots matches measured values, since too little would cause the early starving (see entry 250).

## Added 15 Dec 2026 (the owner: calls and diet)
- Calls (probe of one world, 30 days, record in the session notes): a sound in 78% of awake steps; nearly the same share in every context (mating 93%, hungry 90%, afraid 89%, eating 77%, walking 76%; lowest when attacking 30% or hurt 54%); 9,544 different "words", inborn cries only 6%. Likely cause: the voice chooses from 4 modes (silent, cry, scream, speak), so an undecided brain makes a sound 3 times in 4, the same flaw the one-move rule fixed for walking (8 walk choices against 1 stay). Candidate switch: silent against "a sound" as one choice (each sound mode loses ln 3). Real: chimpanzee calls are tied to context (pant hoots at food and on joining others, travel hoos before leaving, alarm calls at predators: Fedurek et al.; Clark & Wrangham); vocal learning of new sounds is rare in primates, so the inborn babbling and word-making should be checked against what is known for 2.5 Ma.
- Diet against fossil teeth: hominins after about 3.5 Ma ate a large share of C4/CAM foods (sedges, grass-eating animals, termites), A. afarensis "significant" (Wynn et al. 2013), early Homo about 35% and Paranthropus about 75% C4 by about 2 Ma (Cerling et al. 2013); chimpanzees, even savanna Fongoli, almost none. The model's adults eat about 60% fruit, so they eat like chimpanzees. Measure the model's C4 share (sedge tubers, meat of grazers, termites, grass seeds) as an independent check, not a target to tune to; then check whether the valley's sedges and grazers are realistic.
- Why the diet is C3 (probe, seed 1, 20 days, 15 Dec): in the code a square by fresh water gets root food max(open-ground roots 0.5, sedge 0.5), so on open ground sedge edges are no richer than any other open square; sedge corms are not a food of their own. Most energy eaten was fruit (87%) and nuts (12%); C4 share about 0. Real: Macho 2014 (PLoS ONE, PMC3885648) from Amboseli baboon feeding: a 34-49 kg hominin could meet about 80% of its energy and all its protein from C4 foods (mostly sedge corms) in 37-42% of its feeding time. Next: read Macho's corm intake rates (kcal a minute) and wetland corm density, then build sedge corms as their own food, a switch with a prediction. The voice note: the inborn voice pulls are only a young child's cry (hungry, hurt, cold), a scream when badly hurt, and a young child's babbling; calls when afraid are not inborn.
- Water (the owner, 15 Dec: "what happens when they cross a river?"). In the code a river square is "mostly bank": never deep, so every river is waded at half speed and nobody can drown in one; deep water is only the middle of big lakes and the sea. A non-swimmer in deep water loses 3 health a 15-minute step, so it lasts about 8 hours before drowning (real: a person who cannot swim drowns within minutes; apes cannot swim and drown in zoo moats). To check and build as switches with evidence: (1) drowning within a step for a non-swimmer in deep water, with clinging and wading back as its own choice; (2) big rivers with deep channels (the Omo and Awash about 2.5 Ma) and seasonal depth; (3) crocodiles at crossings and pools (a known killer of baboons and people at water). Fish: in the valley they swim and breed; hominins do not catch them (no fish eating before about 1.95 Ma: Braun et al. 2010, Koobi Fora), which matches the record.

## From the realism audit, 16 Dec 2026 (`docs/reviews/2026-12-16-realism-audit.md`)
- Leaf water by leaf age and season (dry-season leaves are older and drier; Gorongosa antelope diets 2025); doubt entry 263 until then.
- Tree holes: give each a volume that drinking uses up; find a measured volume.
- Herd kills make no sound (herds are a density field); give them a sound (Kruuk 1972: hyenas find kills by sound).
- Predators and prey ignore stone, kill and thunder sounds; let predators turn toward kills, prey startle.
- Valley lightning is sound only; harm and fire later (A41).
- Stomach (--hom-gut): find why thirst deaths rose (record food water a day).
- Hearing a river 500 m unseen: find a source or test both ends.

## Drives that change with age (owner's idea, 16 Dec 2026; evidence checked)
- BUILT 16 Dec as --infant-pull (entry 274). Young females' pull toward infants (infant handling), from the juvenile years and strongest in adolescence: bonobos (2018, adolescent females handle most; mothers later back them), rhesus macaques (juvenile females very interested from early on); "learning to mother" (Maestripieri & Roney review). Check chimpanzee data before building; first-infant survival is the link to the population goal.
- Old age: interest in new objects gone by early adulthood (already: curiosity fades from 2 to 8 years); the oldest stay interested in others but keep fewer companions (Almeling et al. 2016, Barbary macaques). Not built.

- Prey-map herd deaths (away from hominins) make no kill sound; only drawn herds do (entry 270: 15-31 kill sounds a world a year).

## Founding band age structure (found 18 Dec 2026, entries 274 and 282)
- The founding band has almost no unweaned infants: children's ages are spread evenly from about 1 to 10 years (modern-forager ages scaled), so few fall under weaning (0.4 of maturity, about 4 years); a 200-day probe of entry 282's world found none at all. With about 8 months of pregnancy, new infants appear only late in a one-year run. So --infant-pull had nothing to act on. Fix: build the founding band from a real age structure (wild chimpanzee community and forager demography: infants and toddlers a sizeable share), behind a switch; then retest --infant-pull.

## Nursing was off in runner tests since entry 251 (found 18 Dec 2026)
- Two settings in tools/experiment-core.js shared the key `nursingYears` (entry 251 added a second, default 0), so every test run through the runner since then set weaning age 0 and no pause after a birth. Fixed by renaming the second `cycleWaitYears`; a test now forbids shared keys and flags. Entries 251-288 compare arms fairly against each other, but their absolute survival was measured with no nursing. Re-baseline queued (entry 289). Write this into FINDINGS when 289 is in.
- Patchy storm rain in the valley (owner's realism rule, 19 Dec 2026): the station record's rain falls on every square at once; real storms are cells a few km across, so most of the valley stays dry while one part is soaked, and lightning often strikes outside the rain (dry lightning at the end of the dry season). Biases natural fire low (entry 302) and makes water appear everywhere at once.
- Valley soil water: the 330 mm root-zone store stays full from February to mid-July with this rain record; check the record and the store against real Afar/Gona rainfall before the switch-over.
- The millennial fast transitions (entry 309): the lake record shows wet or dry phases turning over about 1,400-1,700 years, like Dansgaard-Oeschger events (Wilson et al. 2014). The slow cycle is in (`--orbital`); the fast turns are registered (`orbitalFastYears`) but not yet built, and would matter for whether a band can carry habits through a sudden change.
- **The rest of the plant books** (entry 314): fruit is now accounted for gram by gram, but grass, roots, nuts, leaves and termites are not - they still grow from nothing and vanish into nothing. The same pattern applies: a named source (built from soil water and sunlight) and named sinks (eaten, rotted to soil, taken by animals we do not model, beyond the window). Fruit's books found four real bugs, so the others probably hide some too.
- **Snow falls but nothing happens** (entry 319, found 20 Dec 2026): `snowing()` is defined in weather.js and never called. Rain below freezing is soaked into the soil instantly as liquid water, with no snowpack and no melt feeding the streams later. It never arises in the valley (11 N, never below freezing) but it is wrong on the globe, and it breaks the rule that nothing happens without a cause: snow must lie, then melt into water.
- **The rest of the land's water books** (entry 319): the soil's store is now accounted for millimetre by millimetre, but the pans, the sand beds, the tree holes, the springs and the river are not yet in the books. Same pattern: named sources and named sinks, and the standing water must match. The soil's books found the window shift; the others will probably find more.
- **Valley rain comes from a record, not a cycle** (declared, not a bug): a 50 km valley's weather is made by an atmosphere we do not simulate, so rain enters from outside by the Gona record. What is missing is the return leg - water evaporating from the valley should at least be recorded as going back to that outside air, so the whole cycle is named even where it is not modelled.
- **Seed dispersal: the band shaping its own forest** (declared gap, 21 Dec 2026): nothing germinates in this world - tree cover follows the climate alone, so no fruit eaten here ever becomes a tree somewhere else. Frugivores are among the main seed dispersers of the trees they feed on, which makes a real feedback we lack: a band could improve or exhaust its own future food supply, and over the long generational runs that is exactly the kind of thing worth seeing. The honest minimum at 250 m squares: fruit eaten carries seeds that are passed later where the eater then is, raising that square's tree capacity a little over years - with the books kept, since a seed is matter too.
- **One kind of every food, so no food tradition is possible** (the owner asked, 21 Dec 2026): the world holds one generic fruit, one leaf, one root; every fruit tastes the same and ripens the same. Real chimpanzees eat scores of plant species, each with its own taste, season, place and risk. This may be a precondition for the traditions this project exists to look for: "fruit is food" is not knowledge worth passing to a child, while "these berries are poison, that tree fruits after the first rains, this bitter pith helps when your guts hurt" is. The tongue (sweet, bitter, savoury by property) and the young's curiosity about unfamiliar food are already built - there is simply nothing for them to be curious ABOUT. The honest minimum: several kinds within each food, differing in the properties we already carry (sweet, bitter, kcal a gram, water, season, where it grows), so that knowing which is which is worth something.
- **Nothing in the world is medicine** (same conversation): at Mahale an ailing chimpanzee chewed the bitter pith of Vernonia amygdalina and recovered within a day; the behaviour is tied to nematode worm infection and rises in the rainy season as parasite loads climb (Huffman & Seifu 1989; CHIMPP). They also swallow whole leaves to scour worms out. We added gut worms with a wet-season rise on 19 Dec, so the conditions for self-medication now exist in our world and the plant does not. It needs a bitter plant whose property lowers the worm load, used more when infected - and it would be a strong candidate for something learned and passed on, since the plant is bitter and the benefit comes days later.

- **Four of the five fruit kinds are placed by a hash, and the baobab cannot exist at all** (found 22 Dec 2026, entry 327's placement): the rule in `src/items.js` reads `MOISTY[i]`, the year-mean soil moisture of each square, to decide which kind of tree stands there - figs by the water or on wet ground, marula in thick woodland, Grewia in open bush, desert date on the dry flats, baobab scattered on the driest. But `MOISTY` is only built when `SOC.earth` is on (the globe runs its weather for three years first and keeps the last year's mean); in the valley - the main scenario - it is `null`, so `wet` falls back to the constant **0.4** on every square. With 0.4 everywhere, `wet > 0.6` and `wet < 0.3` are both impossible: **baobab (kind 4) never grows anywhere in the valley**, and desert date never grows on dry flats - it only appears as the 30% remainder of a position hash. The tree-kind tally in `tests/fruit-kinds.test.js` shows exactly that (fig 476, Grewia 32,495, marula 754, desert date 13,823, baobab 0) and the test passes because it asks only for three kinds or more. So a feature built to give the young something worth being curious about silently offers one kind fewer than it claims, in places it did not choose. **The fix:** the valley's spin-up already runs a full year of weather (365 days = one year of steps), so the year-mean moisture can be measured during it at no cost, and the kinds placed from the real map; for a short spin-up (the tests use 30 days) a year must be completed, before the spin-up and with the calendar restored, so the world does not start in a different season. Then a test must insist that **every** kind appears, and that the driest squares really are drier than the wettest - the thing the rule claims to read.

## Fingers, not hands: the precision grip (22 Dec 2026)

**The owner:** *"to write in future they need finger, not hands."* Right, and it matters long before writing. A **power grip** closes the
whole hand round a thing and puts the body's force behind it; a **precision grip** holds between thumb and fingertip, with little force but
fine control. Shaping a flake, picking a termite out of a hole, and anything later that needs a point held steady all need the second.
This world has one undifferentiated `a.hand`, and `gripForceN` computes a power grip only.

**The evidence is contested at 2.5 Ma, which decides how it must be built.** *Australopithecus africanus* (3-2 Ma) already shows thumb and
palm bone structure consistent with forceful thumb-to-finger opposition (Skinner et al. 2015), though the authors stress the evidence is
indirect and no stone tools are found at most early Australopithecus sites. The traditional earliest precision grip is the OH 7 hand bones
of *Homo habilis* at about 1.8 Ma, found with stone tools - and that reading is now questioned from the other side too, by a 6 Ma Orrorin
thumb suggesting a human-like grasp appeared early, became less dexterous in Ardipithecus and Australopithecus, and reappeared in Homo.
*A. afarensis* (3.9-2.9 Ma) shows power-grip capability but lacks the robust fifth metacarpal a modern power grip is thought to need. The
fossils are sparse and most of this literature is 5-12 years old.

So by the rule in CLAUDE.md, a precision grip at 2.5 Ma is a **contested** question: the default must be neutral, the range must allow
both, and the run must decide. That makes it an **inherited trait**, not a switch - which is why it is in the backlog and not built:
a new trait touches breeding, mutation, the brain's inputs and the page, and it is a milestone of its own.

What it would need: the trait itself; a second grip in `src/items.js` with its own (much smaller) force and its own (much smaller) contact
area, so that small things become takeable and large ones do not; and a real cost, so that having it is not free. Then the run says whether
it pays at 2.5 Ma, instead of us saying so.

## Female breeding age is the male's (found 23 Dec 2026, entry 340, while answering "why is no one born?")

`a.rd` — the readiness to conceive, `src/sim.js:69` — tests `a.age >= S.smat` for **both sexes**. `S.smat` is 16 and is declared as the male
age; `S.mat` is 12 and is declared as the female one, but `S.mat` is used only for "is this a child" (brain growth, being carried, being fed).
So a hominin female cannot conceive before 16.

**What the evidence says, and why the fix is not simply to use `S.mat`:**

| | wild chimpanzees | this engine |
|---|---|---|
| menarche / sexual maturity | 11.2–11.5 y (Gombe, known-age females) | `mat` 12 ✓ |
| adolescent sterility after it | median 26 months (Gombe) | **not modelled** |
| age at first birth | 14.6–14.9 y (Gombe, range 11.1–22.1); 14.3 pooled (Hill et al. 2001); ~15 (Kanyawara) | — |
| **first conception** (first birth − 0.75 y) | **about 13.9–14.2 y** | **16** |

So 16 is about two years late, and 12 would be about two years early — the real number sits between menarche and adulthood **because of
adolescent sterility**, which is a mechanism this engine does not have. Setting the age to 14 on its own would be a number without its cause,
which CLAUDE.md forbids; the thing to build is the sterile interval after menarche, and the age then follows from it.

**It did not affect entry 340.** Of 12 founder females, 6 were already over 16; the two under it who would be fertile under the real figure
were 13 and 14, and at a first conception of ~14 only the 14-year-old is marginally excluded. The band's failure to breed is not this.

## Fish starving is 63% of all deaths in the world and has never been looked at (23 Dec 2026)

94 of 150 deaths in entry 340's year were `Fish: hunger`, and the same pattern is in entries 331, 338 and 339. Nothing has ever investigated
it. It is the largest single cause of death in the world by a wide margin.

## A dominant animal is missing from the world: Theropithecus (24 Dec 2026, entry 356)

Found while reviewing `more-hunters` and `more-herds` against the record. The world holds 24 kinds of animal
(config.js) and **not one primate besides the hominins** - no Theropithecus, no baboon, no monkey.

The closest assemblage in time and place, **Maka'amitalu in the Hadar area, about 2.35 Ma** (Bouroukie Tuff 3;
authors' likely range 2.4-1.9 Ma), reports that **"bovids, suids, and *Theropithecus* dominate"** out of at
least 20 large mammal taxa. *Theropithecus* was a large, abundant, terrestrial, grass- and seed-eating monkey.

Why it matters, and why its effect is NOT obviously bad for the hominins:
- it is a **competitor** for the same foods at a similar body size, which makes food scarcer;
- it is also **prey for the same carnivores**, which spreads predation off the hominins;
- and it is another **social primate** in the same landscape, so it bears on whether anything about hominin
  sociality is special or merely what a primate does there.

Net effect unknown, which is the right reason to build it and measure rather than argue about it. Needs: body
mass, diet and group size for *Theropithecus oswaldi*, then a density anchor, then a run with and without.

### The numbers, researched 24 Dec 2026

Primary source: **Getahun, Delson & Seyoum 2023, J Hum Evol 180:103373**, http://pages.nycep.org/ed/download/pdf/2023a.pdf

- **WHICH ANIMAL.** *T. oswaldi oswaldi* is "widespread across southern, eastern, and parts of northern Africa
  **from ca. 2.5 to 1.4 Ma**" - that is ours. The earlier Hadar form is *T. o. ecki* (ca. 3.45-2.90 Ma). 2.5 Ma
  sits exactly on the transition: "the interval between 2.9 and 2.5 Ma is complex in the evolution of *T. oswaldi*."
- **THERE MAY BE TWO.** *T. brumpti* also lives at 2.5 Ma (West Turkana ca. 3.36-2.50 Ma; Shungura ca. 2.95-2.00
  Ma), a distinct lineage, reconstructed as more woodland-associated. If the valley is Turkana-like there were
  **two** large *Theropithecus* species, not one.
- **MALE BODY MASS at 2.5 Ma: about 42-50 kg.** Do NOT use the famous giant figures (85-100 kg) - those are
  *T. o. leakeyi* at about 1 Ma, and "tooth and body size increases steadily along this lineage".
- **FEMALE BODY MASS: NOT FOUND.** No usable sex-split figure exists in what was searched. The genus is strongly
  dimorphic, so any female value is an INFERENCE (a gelada-like 1.8-2:1 ratio would give roughly 20-27 kg) and
  must be registered as one.
- **DIET: the best-evidenced attribute. About 80% C4**, i.e. grass. Koobi Fora enamel d13C mean -0.7 +/- 1.5 permil
  (n=29). Reconstructed as gelada-style plucking of the aerial parts of herbaceous monocots and dicots. Swartkrans
  microwear suggests a somewhat more mixed diet than isotopes alone imply. Stated limit in the literature: isotopes
  "cannot, by themselves, give an indication of the relative importance of leaves, seeds, or underground storage organs."
- **GROUP SIZE: NO FOSSIL EVIDENCE.** Gelada analogue only: one-male unit = 1 male + 2-10 females plus young; band
  averaged 45.0 +/- 2.53 in one Ethiopian population; herds up to about 1,200. An animal two to three times gelada
  size need not keep gelada group sizes. Register as an assumption with its analogue named.
- **ABUNDANCE - this is the striking part.** "Fossils of this genus occur more broadly and in larger numbers than
  any other primate in the African fossil record" (Jablonski & Frost 2010). Koobi Fora: the *T. oswaldi* sample is
  "significantly larger (over 230 specimens) than that of any other taxon". Olduvai Bed I: "by far the most abundant
  cercopithecid". East Africa overall: at least 300 specimens against only 21 *Papio*. FOR SCALE AGAINST OUR SUBJECT:
  hominin relative abundance peaks at about **2%** in Shungura Members D and F. CAVEAT recorded by the sources
  themselves: suids and cercopithecids "may be over-represented by collection bias".
- **NOT FOUND:** any NISP or MNI share of total mammalian fauna, which would need the Shungura monograph tables.


## Hominins cannot learn from any other species, and the evidence says they should (24 Dec 2026, the owner)

The owner, on the missing *Theropithecus*: "hominins can learn from them as well, their primate cousins."
Checked, and it holds - this is a second gap stacked on the missing animal.

**THE CODE SHUTS THE DOOR.** Every social-learning path tests for hominins only:
`src/sim.js:2331` teaching needs `o.sp === 0`; `src/sim.js:2963` watching skips anything with `o.sp !== 0`.
So no hominin can learn anything from any other creature in the world, however close, however often seen.

**THE EVIDENCE SAYS OTHERWISE, and is unusually direct.** Wild sooty mangabeys at Tai spend about **60% of
their time in mixed-species associations** with other primates (10-15% with Diana monkeys). A 2023 study of
wild juveniles and adults found alarm-call comprehension is **socially learned during the juvenile stage**,
with **"no difference between learning their own species' and other species' alarm calls"** (Behav Ecol
Sociobiol 77:56). Bonnet macaques flee at playback of Nilgiri or Hanuman langur alarm calls **only where that
langur is common**, so the recognition must be learned. Birds respond strongly to the alarm calls of species
they co-occur with and weakly to those they do not.

**SCOPE, and the limit of the evidence.** What is well evidenced is learning about DANGER from other species -
alarm calls, and fear by social referencing. CLAUDE.md already holds the matching principle ("Fear is the
teacher"; monkeys learn to fear snakes from one sight of another's fear: Mineka). What was NOT found is
evidence that monkeys copy other species' FORAGING or follow them to food, so that should not be built on this.

**WHY IT MATTERS HERE.** Predators took 5 of 25 in the entry 342 autopsy and 8 in entry 343, and 80% of those
deaths happened while the victim was ASLEEP. A valley full of antelope, pig and monkey that all call when a
big cat appears is a warning system our hominins are deaf to by construction.

**BUILD:** let the existing alarm/fear channel (`noises`, `ears`, `ears-all`, `one-voice`, `strike-sound`)
carry across species for DANGER only, keeping every honest-watching constraint (same square or within
earshot, awake, by day for sight). Leave foraging copying hominin-only until there is evidence. Then measure
whether predator deaths fall. Needs *Theropithecus* first to be worth much, but antelope and pig are already
there.

## Theropithecus starts as "a pair", and it was the commonest primate in the record (24 Dec 2026, entry 357)

Built and switched on today. The smoke test shows it alive and its `used()` mark made. But it starts with
**2 individuals**, because `extraHerdN` / `extraN` default to "a pair" for every extra animal.

That is odd twice over:

- The evidence is that this was **the most abundant primate in the African fossil record** - over 230 specimens
  at Koobi Fora, more than any other taxon; "by far the most abundant cercopithecid" at Olduvai Bed I. Two
  individuals in a 3,000 km2 valley is the opposite of dominant.
- It is a **band-living monkey**. The only analogue, the gelada, has one-male units of 1 male plus 2-10 females,
  bands averaging 45, and herds to 1,200. A pair is not a social unit for this animal.

AND IT MATTERS FOR WHY IT WAS ADDED. The owner's reason was "so our homins have more species to learn from".
With two monkeys in the whole valley the hominins will almost never see one, so the cross-species danger channel
(`--cross-alarm`, built the same day) will rarely have a monkey to learn from - though it already fires on the
other animals, its mark being made within 3 days.

NOT CHANGED SILENTLY: the starting number is a shared convention across every extra animal, and raising it for
one species is a decision with its own consequences (food competition scales with it). Needs: a starting number
argued from the abundance evidence, or a declared assumption with a range, then a run at both ends.

## Theropithecus has no picture (24 Dec 2026)

`look: 'Herbivore'` is a placeholder - there is no monkey sprite. The owner's standing rule is that every new
mechanism gets its page view in the same step, and this one is owed one. It should not look like an antelope.

## The band holds together on its own; the follow pull does not help (24 Dec 2026, entry 357)

Measured while fixing the Theropithecus starting number. Two things worth keeping, one of them a correction of
my own reasoning.

**1. ANIMALS COULD NEVER FEEL THE FOLLOW PULL, and now they can.** `--follow` is described as the pull "toward
others of its own kind", and `own` is computed for every species (src/sim.js: fish 8, plant-eater 3, person 4,
hunter 5). But the block that used it sat inside the `else` of `if (a.sp !== 0)`, so it ran for people only - no
antelope could form a herd and no monkey stay in a band by any pull of its own. The guard is now lifted, with
`used('follow')`. Hominin behaviour is unchanged: the block keeps its own `!a.asleep` test, the only thing the
branch it sat in added. **The setting stays OFF** - see below.

**2. I MEASURED THE WRONG THING AND DREW THE WRONG CONCLUSION.** I reported that the band "dissolves into 45
loners", from the spread of the band about its own centre: 4.5 km across on day 0, 24.9 km by day 10. That
metric measures the group's FOOTPRINT, not whether anyone is alone. The right measure is nearest-neighbour
distance, and it says the opposite:

| | nearest other monkey, median | with one within sight (5 sq) |
|---|---|---|
| day 0 | 1.0 squares (250 m) | 45 of 45 |
| day 10, follow = 1 | 1.4 squares (350 m) | 37 of 45 |
| day 10, follow = 0 | 1.4 squares (350 m) | 39 of 45 |

So the band IS a proper band - neighbours a few hundred metres apart - and it stays one **without any pull at
all**, because its members begin together and want the same things. The follow pull changes nothing and is
marginally worse. It was switched on in the preset to fix this and has been taken back out; its strength is
unmeasured and belongs in a run at both ends (0.5 and 3), not in a default.

**3. WHAT IS ACTUALLY UNSOLVED: the hominins still never meet them.** 0 of 21 hominins had a monkey within 5
squares on day 10. That is not a cohesion problem but an ENCOUNTER problem: one band of 45 in a 3,000 km2 valley,
and a band of hominins that covers 0.58 km of net distance a day (1.59 km of path). Either there should be
several bands - the record calls this the most abundant primate in Africa, so one band is arguably too few - or
the question is why the hominins barely move. Both belong in the same experiment.

## Adding one real animal tripled the thirst deaths — the water cannot carry a real fauna (24 Dec 2026, entry 358)

Three bands of Theropithecus were added at the owner's instruction ("several bands shoould be there no?"), which
the record supports: this was "more abundant than any other primate in the African fossil record". The bands
form and hold (135 in 3 bands of 45 at day 0; at day 10, 134 alive in 3 main clusters of 47, 38 and 34 with a
few drifters - fission-fusion, which is realistic), and the hominins now MEET them: 2 of 8 had a monkey within
5 squares on day 10, against 0 of 21 with a single band.

**BUT, like for like, same seed 11, 10 days:**

| | hominins alive day 10 | how they died |
|---|---|---|
| monkeys OFF | **20** | thirst 5 |
| monkeys ON (135) | **8** | thirst 16, wounds 1 |

**Thirst deaths tripled.** Not hunger - THIRST. The likely mechanism is competition for water: 135 monkeys at
35 kg is about 4,725 kg of animal against 900 kg of hominin, drinking from a valley where only 0.9% of squares
hold water. INFERENCE, NOT YET MEASURED: the next step is to count what the monkeys drink and whether pans,
springs and sand water run down faster with them present.

**WHAT THIS MEANS, and it is not that the monkey is wrong.** A real East African valley held Theropithecus AND
bovids AND suids AND hominins, all drinking. If adding ONE real species collapses our band, the fault is in our
water, not in the animal. CLAUDE.md: "If realistic numbers fail, something real is missing: find it." So the
monkey stays and the water is the thing to fix - which is where three sourced mechanisms switched on the same
day (`springs`, `water-roots`, `sand-streams`) and the open question of why 0.9% of squares hold water all point.

**CAVEATS:** one seed, ten days. The between-seed spread in this project has reached 258 days where an arm
difference was 21, so a single seed proves little. Needs five seeds and a full year before it is believed.

**COST:** 17 s a simulated day with 135 monkeys, so a 365-day run takes about 104 minutes.

## No other apes is RIGHT; other monkeys are missing (24 Dec 2026, the owner: "we only have monkeys? no other types of apes?")

Checked. The answer splits in two.

**APES: leaving them out is the record, not a simplification.** The African ape fossil record is described in
review as "almost nonexistent": there is exactly ONE fossil chimpanzee, three teeth from the Kapthurin
Formation, Kenya, at about 545 ka (Nature 2005, "First fossil chimpanzee"), whose authors note the outright
"lack of a fossil record for the Pliocene and Pleistocene for chimpanzees in the region". Sources disagree even
on the count and age of those teeth (three or four; 545 ka or a 545-284 ka range), which shows how thin it is.
So at 2.5 Ma in the Afar **the only ape in the valley was the hominin**. The chimpanzee and gorilla lineages
existed - molecular divergence puts them earlier - but lived in forest, where bones do not preserve. Adding a
chimpanzee here would be the same kind of error as fire-making at 2.5 Ma: contradicting the record by a million
years or more.

**MONKEYS: two groups are missing and both are in the record.**
- **Colobines** - *Rhinocolobus*, an extinct colobine, "lived in eastern Africa during the Plio-Pleistocene,
  existing as recently as 1.5 million years ago", closely allied with living colobus and with the extinct
  *Paracolobus*. These are ARBOREAL LEAF-EATERS, a different niche from Theropithecus: they would sit in
  riparian woodland rather than open grass, compete with the hominins far less, and drink less.
- ***Papio*** - present but much rarer than Theropithecus: about 21 specimens against at least 300 across East
  Africa (excluding isolated teeth), and 60 molars against 154 in one Shungura microwear study.
- ***Theropithecus brumpti*** - a second large Theropithecus, Turkana Basin, about 3.36-2.50 Ma, a distinct and
  more woodland-associated lineage. If the valley is Turkana-like there were TWO large Theropithecus species.

**DO NOT ADD THEM YET, and this is the important part.** Adding three bands of one monkey TRIPLED the hominin
thirst deaths on seed 11 (5 -> 16; 20 survivors to 8) - see the entry above. Until the water is understood,
every real animal added makes the band die faster, and the additions will look like a fault in the animals
rather than in the valley. Order of work: fix the water, re-run Theropithecus against five seeds, then add the
colobines (whose arboreal leaf diet should cost the hominins least).

## CORRECTION to entry 358: those thirst numbers were measured in a world that started bone dry (24 Dec 2026)

Entry 358 above reported that three bands of Theropithecus tripled the hominin thirst deaths (5 -> 16, and 20
survivors down to 8). **Do not rely on those numbers.** Every run behind them passed `spinupDays: 0`, and
`src/world.js:26` says a valley's default is `REAL_SPINUP = 365` - a FULL YEAR of weather, soil and plant growth
before the band arrives. The scripts overrode that to zero, so the band walked into a world with empty sand
beds, empty pans and nothing but rivers.

**How much that matters, from the water census (seed 11):**

| day | river/lake | pans | springs | sand beds DRINKABLE | ANY DRINKABLE |
|---|---|---|---|---|---|
| 0 | 0.87% | 0.00% | 0.06% | 0.00% | **0.93%** |
| 20 | 0.87% | 0.00% | 0.06% | 41.40% | **42.29%** |
| 40-100 | 0.87% | 2.88% | 0.06% | 41.40% | **42.71%** |
| 120 | 0.88% | 2.97% | 0.05% | 52.37% | **53.35%** |

The valley fills from under 1% to over 40% in about twenty days, and **every thirst death happened inside that
filling window**. So the figure the whole session has been built on - "0.9% of squares hold water" - is the
EMPTY-WORLD figure, not the valley's. A real run starts after a year of weather, with the sand beds full.

**TWO FURTHER THINGS THE CENSUS FOUND, both needing their own work:**

1. **Sand beds are 41-52% of the valley**, because `--sand-streams 12` is a flow-accumulation threshold - any
   square with 12 or more upstream squares becomes a sand bed (`src/world.js:574`). Twelve is a very low
   threshold and gives a drainage network covering half the land. Sand rivers are linear features; half a
   valley is not a stream bed. Persistent water in sand IS real - about half of 116 Kitui sand dams still held
   water at the end of a 120-day dry season - but the AREA is the question. Run the threshold at 12, 100 and 400.
2. **The "drinkable" and "merely damp" columns were identical at every reading**, so `SUB` sits at or above 0.9
   wherever a sand bed exists: inflow is `r * 1.2 * soilCapMm / 20`, which at soilCapMm 180 is about 10.8 per mm
   of rain into a value clamped at 1, so any rain at all fills a bed completely. With `sand-days 120` to drain
   it, a bed never empties if rain falls more often than every 120 days. Whether that is right depends on the
   area question above, and it is the same shape of fault as the bottomless tree holes of entry 348.

**ALSO CORRECTED HERE: my first census was wrong too.** It tested `SUB > 0.05` and so counted damp sand as a
drink. The engine's own test is `SUB > 0.9 || SEEP > 0` (`src/weather.js:400`) - nearly full just after rain, or
a dug scoop hole. The table above uses the engine's test. Measuring code should CALL the engine's function, not
reimplement it; reimplementing it is what produced the error.

## RETRACTED: the monkeys do not hurt the hominins at all (24 Dec 2026, entry 358 withdrawn)

Entry 358 is now **withdrawn, not merely qualified**. Re-run on the same seed with the valley's real default
spinup of 365 days instead of the `spinupDays: 0` the scripts had been passing:

| | hominins alive day 10 | how they died |
|---|---|---|
| monkeys OFF | 23 of 25 | thirst 1, killed by a predator 1 |
| monkeys ON (135, three bands) | **24 of 25** | thirst 1 |

**No harm, and a difference of one animal in the monkeys' favour - which is noise, not a benefit.** The claim
that three bands of Theropithecus tripled the thirst deaths (5 -> 16; 20 survivors to 8) was entirely an
artifact of starting the world with empty sand beds and empty pans. Adding a real, abundant, water-drinking
animal to the valley costs the hominins nothing measurable.

**WHAT THIS CHANGES about the plan.** The order of work set out earlier that day - "fix the water first, because
every real animal added makes the band die faster" - rested on the retracted figure and no longer holds. There
is no water crisis of that kind. The colobines and *Papio* can be added without waiting for a water fix, and
the water questions (the 41-52% sand-bed area, the never-emptying beds, the unsupported 3% pan coverage) are
real but are now ordinary open questions rather than a blocker.

**THE LESSON, which is the part worth keeping.** Two findings in one day were produced by measuring code rather
than by the model: a census that reimplemented `drinkable()` and got its threshold wrong, and a whole series of
runs that overrode a default they should have left alone. Both looked like discoveries about the world. The
rule that follows: a harness must leave defaults UNSET unless the run is about that default, and measuring code
must call the engine's own functions instead of copying them.

## Rhinocolobus and Papio added; three primate species now, and they cost the hominins nothing (24 Dec 2026, entry 359)

Built at the owner's instruction, with the valley's real 365-day spinup (not the dry start that produced the
retracted entry 358). Seed 11, 10 days:

| | day 0 | day 10 |
|---|---|---|
| Theropithecus (ground grazer) | 135 in 3 bands | 135 in 18 groups |
| Rhinocolobus (tree leaf-eater) | 27 in 3 groups | 27 in 16 groups |
| Papio (mixed feeder) | 35 in 1 troop | 35 in 3 groups |
| hominins alive | 25 | **23** |
| hominins with a monkey within 5 squares | 25 | **12 of 23** |

**NOT ONE ANIMAL OF THE 197 DIED, and the hominins are unchanged at 23 of 25 - the same as with no monkeys at
all.** Adding three real primate species, 197 animals drinking and eating in the valley, costs the hominins
nothing measurable. All three `used()` marks fire.

**The encounter problem is solved.** It began the day at 0 of 21 hominins ever near a monkey with a single band.
It is now 12 of 23. There is something for the cross-species alarm channel to work on.

**TWO THINGS TO WATCH, neither fixed:**
1. **The groups fragment.** Theropithecus goes from 3 clusters to 18 in ten days, Rhinocolobus from 3 to 16 -
   and 27 animals in 16 groups is mostly pairs and singles. Earlier measurement showed the large bands keep a
   core (47, 38, 34) with drifters, which is fission-fusion and realistic, but a group of 9 has no core to keep.
   Whether a 9-strong colobus group should hold together is the question; `--follow` is the switch built for it
   and it is off, unmeasured, and showed no effect on the big bands.
2. **Day 0 shows 25 of 25 hominins already next to a monkey**, falling to 5 on day 1. That is a PLACEMENT
   artifact - new kinds are spawned near where the band starts - and it should not be read as an encounter rate.
   Only the day-10 figure means anything.

**STILL OWED on all three:** a sprite (all three use `look: 'Herbivore'`), and runs at both ends of every
assumed number - mass 20 and 50 for Rhinocolobus, group 3 and 15, troop 30 and 200 for Papio, total 45 and 270
for Theropithecus. Nothing here has been run at both ends yet.

**ALSO: the model has no omnivore class.** Papio is registered as sp 1, the plant-eater, because a baboon is
not a hunter either; but a baboon takes small prey, and nothing in the model can express that. Recorded rather
than hidden.

## Two tests had been failing for two days, from a measurement nobody followed through (24 Dec 2026, entry 360, FIXED)

Found by actually reading a test run instead of assuming it passed. `tests/hydro.test.js` had two failures:

```
the stores empty at about the old rates at the reference weather    tree hole 35 days (old 30)
the stores fill by one rule: rain x catchment / depth               holeDepthMm / holeCatch !== 10
```

**Neither was today's doing.** Entry 347 (23 Dec 2026) replaced an ASSUMED tree-hole depth of 150 mm, over a
50-400 range, with a MEASURED 175 mm from surveyed tree-hole water depths. That is a real improvement. But both
consequences went unnoticed:

| | before | after the measurement |
|---|---|---|
| days to evaporate dry | 150 / (5.5 x 0.9) = 30.3 | **175 / (5.5 x 0.9) = 35.4** |
| rain needed to fill one | 150 / 15 = 10.0 mm | **175 / 15 = 11.67 mm** |

Both tests existed to prove the law-based rewrite reproduced the old hard-coded rates, which it did. They then
went on asserting the OLD numbers after a measurement superseded them, and failed for two days unnoticed.

**FIXED by moving the expectations to what the measured depth implies - not by bending `holeCatch` or
`holeShade` until 30 and 10 reappeared.** Changing a law to keep a test green is tuning, and the measurement is
the better evidence. Both assertions now carry the arithmetic and the reason in a comment, so the next person
does not undo it.

**THE PROCESS FAULT, which matters more than the two lines.** A test suite that nobody reads to the end is not
a safety net. These failures sat in every run for two days while work continued on top of them, and today a
whole session of water reasoning was done without anyone noticing that the water tests were red. Any run whose
result is claimed must have its failures read, not just its exit.

## The three monkeys are primates wearing herbivore eyes (24 Dec 2026, entry 361)

The owner's understanding, written down so it can be corrected: "when we add a new animal or item entity it will
be easy with new design and consistent due to inheritence design". The inheritance IS real - `src/laws.js:490`
builds Animal -> Mammal -> Primate / Herbivore / Carnivore, and `Hominin = kind(Primate, ...)`. But it is
attached at the level of the four CLASSES, not the individual kinds:

```
LAWS.species has 4 entries, one per class:
  sp 0  Hominin     eyesForward = 1    sp 2  Carnivore  eyesForward = 1
  sp 1  Herbivore   eyesForward = 0    sp 3  Fish       eyesForward = 0
```

**Theropithecus, Rhinocolobus and Papio are all sp 1, so all three inherit the HERBIVORE branch - eyes on the
sides of the head, "wide view for watching for hunters".** They are primates. Primates have front-facing
stereoscopic eyes, and the tree already says so: `Primate = kind(Mammal, { eyesForward: 1 })`. That family is
defined, exported in `LAWS.families`, and used by nothing but the hominin.

**SO THE CLAIM IS HALF TRUE AND THE HALF THAT IS FALSE IS THE USEFUL HALF.** Adding the three monkeys today did
not inherit anything. Each is a flat table of about 35 hand-typed numbers in `EXTRA_PRIMATES` (src/config.js),
wired through four files - config.js, world.js, experiment-core.js, real-world.js. Nothing checked that a
primate got primate properties, because nothing connects a KIND to a family at all. The next animal will be the
same copy-paste unless this is built.

**WHAT TO BUILD, and it is the right next piece of architecture:**
1. Let a KIND name its family (`family: 'Primate'`), so eyesForward, coreT, hearing and the rest come from the
   tree instead of being re-typed per animal or silently taken from the wrong branch.
2. Make `sp` mean only what it is used for - how the engine treats the animal in code paths - and stop it
   doubling as the body-law family. A baboon is an omnivore in a plant-eater's slot (entry 359) for the same
   reason: the two meanings are conflated.
3. A test that every KIND's family properties match its declared family, so a primate cannot get herbivore eyes
   again.

**HOW MUCH IT CHANGES NOW: CHECKED, and it is LIVE, not latent.** `eyesForward` is read at `src/senses.js:330`,
inside the `LW('perceive')` path, and it decides WHICH SENSE CHANNEL another creature fills:

- `eyesForward = 1` fills input **5** - "front-facing eyes (hunters judge distance with them) or coming closer"
- `eyesForward = 0` fills input **3** - "a large animal with eyes on the sides"

The value taken is that of the SEEN creature's class (`SPo = LAWS.species[o.sp]`), so every hominin in the
valley perceives Theropithecus, Rhinocolobus and Papio as **side-eyed grazers, in the same channel as an
antelope**. A monkey's face is not an antelope's. The path is on in every real-world run: `laws: true` is in the
preset, `LAWBITS.perceive = 512`, and the default `lawsMask` is 1023, so `1023 & 512` is non-zero.

What the right answer is needs thought rather than a quick fix, and that is why it is written here and not
patched: channel 5 is described as the hunter/looming channel, so simply making the monkeys `eyesForward = 1`
would put a monkey in the same channel as a leopard. Both of those are raw perception with "whether it is
dangerous or good to eat left to learning", so it may be correct - a forward-facing face IS what a hominin sees
on a monkey - but it is a change to what every hominin sees, and it belongs in a measured run with a prediction
written first, not in a commit about adding animals.

## I gave three primates grazers' eyes twice over, and hominins have a neck they can only use standing still (24 Dec 2026, entry 362)

The owner, reading entry 361: *"wait what? front-facing eyes is what monkeys have, they have neck too, do hominins
have neck, do they use it?"* Both halves are right and the second is the more interesting.

**FIRST HALF: the field of view, which is MY error and not an old one.**

| | fov | |
|---|---|---|
| Person | 200 | "about 120 of it seen with both eyes" |
| Herbivore | 310 | "eyes on the sides of the head see almost all the way round" |
| **Theropithecus, Rhinocolobus, Papio** | **300** | **typed by me on 24 Dec, essentially the grazer's number** |

So the primates were given side-eyed vision in TWO independent places on the same day: through `sp: 1`, which
hands them the Herbivore branch's `eyesForward: 0` (entry 361), and through a hand-typed `fov: 300` here. The
second is a plain mistake with no argument for it.

THE EVIDENCE, such as it is: a comparative mammal study gives *Macaca mulatta* a maximum binocular visual field
of **140 degrees** (Ross 2000), and a facial-topography study reports **larger binocular overlap in chimpanzees
and baboons than in humans - 125 vs 90 degrees**. Both say a cercopithecine's eyes are if anything MORE forward
than ours, not less. NOT FOUND: a total horizontal field of view for any monkey, so the person's 200 is the
anchor and the monkeys' value should be 200 with that stated, not a number of its own invention. TO FIX: set all
three to 200 and declare it as taken from the person's figure.

**SECOND HALF: hominins have a neck, and they can only use it by standing still.**

`src/senses.js:218`: `look = a.sp === 3 || a.act === A_STAY`, commented *"Having just stood still, a creature has
looked all around."* A creature sees `fov` degrees around its heading `a.hd`, one of eight directions - EXCEPT
that performing A_STAY makes it see all the way round for that step.

So looking behind you costs a whole action. A real neck turns almost for free and is turned constantly while
walking, feeding and carrying; scanning does not require stopping. The model makes a backward glance as
expensive as standing still for a step, which among other things means a creature can never check behind itself
while fleeing. Whether that matters is measurable: it should fall out of how often A_STAY is chosen by someone
who is not resting, and it bears directly on predation, since the standing four include `confront` and the
predator-death numbers are already suspect (`atk-hom-easy` 0.9 is unsourced and carries almost every predator
death).

NOT FIXED HERE, and deliberately: the fov change is a one-line fix but the test suite was mid-run, and editing
source under a running suite is exactly what produced three retractions earlier the same day. The neck is a
design question and needs a prediction written before any run.

## ELEVEN FEATURES ARE STRANDED ON BRANCHES AND ARE NOT IN develop (24 Dec 2026, entry 363)

The owner asked whether the 56 branches could be deleted. **Most can; eleven must not be, and finding out why
was worth the asking.** Checking each branch against develop by flag name rather than by commit count:

| flag | branch | what it does | in develop? |
|---|---|---|---|
| `--no-cave-shelter` | no-caves | a cave is no cover and no shelter - "no evidence of cave use by hominins at 2.5 Ma" | **MISSING** |
| `--more-cover` | cover | tall grass, shrub understory and rocks as cover | **MISSING** |
| `--hold`, `--hold-break` | escape | a predator's bite and grip, and breaking free; plus the attack-measure tool | **MISSING** |
| `--slow-eating` | slow-eating | a hominin eats only as fast as wild apes take food in | **MISSING** |
| `--berry-dose` | slow-eating | poison harm by the amount eaten, as for rotten meat | **MISSING** |
| `--conj` | learner | conjunctive probe, 75% criterion | **MISSING** |
| `--memory-from-layout` | learner | memory read from the brain's layout; also `memEcho` | **MISSING** |
| `--guild-per-band` | bands | animal numbers scale with the number of bands | **MISSING** |
| `--band-sites-africa` | bands | band placement restricted to suitable African land | **MISSING** |
| `--swim-rate` | swim | the practice rate at which swimming is learned | **MISSING** |
| `--cycle` | refeed-wip | the female cycle (its finding: births fell to a third, below real chimpanzee spacing) | **MISSING** |

`season-fixes` also holds unmerged work: it makes entry 244's researched values (`--pal-rest` 1.33,
`--meat-same`, `--food-water` 0.55) the valley DEFAULT, where in develop all three are still `undefined`.

**WHY THIS MATTERS RIGHT NOW, not someday.** Four of these bear directly on questions open today:
- `--hold` / `--hold-break` and `--more-cover` are predation mechanics, and predation is where the numbers are
  weakest: `atk-hom-easy` is 0.9, unsourced, and carries almost every predator death. They are also what the
  neck fix (entry 362) will be measured against - whether looking around while walking saves anyone depends on
  what a predator does once it has hold of you.
- `--slow-eating` is the intake-rate question that the flag review left open.
- `--swim-rate` matters because the owner's standing instruction is never to stop the swimming test.

**SO: 45 branches carry nothing that develop does not already have and are safe to delete. These 11 are not,
and deleting them would destroy work.** Each needs its feature brought forward - rebased or re-implemented on
the new architecture - and only then can the branch go. `docs/BRANCHES-BEFORE-CLEANUP.md` records every branch
and its commit first, so that even a deletion made in error can be undone.

**A NOTE ON HOW THIS WAS NEARLY GOT WRONG.** Counting commits alone said 45 branches were empty and 11 were not,
which is true but useless on its own: `survival-fixes` has 8 unmerged commits and is nonetheless redundant (its
findings, entries 288-304, are already in develop's ASSUMPTIONS.md and BACKLOG.md, and the branch LACKS 1.1
million lines develop has - it is an older line, not a newer one). Commit counts measure divergence, not value.

## The inheritance design exists and reaches 7 of 20-odd kinds (24 Dec 2026, entry 365)

The owner: *"everything in homisim world need to follow the inheritance design."* Checked properly, and the
earlier note (entry 361) was too pessimistic. The per-KIND tree is already built, at `src/laws.js:505`:

```js
if (typeof HKINDS !== 'undefined') for (const K of Object.values(HKINDS)) if (K && K.n) kinds[K.n] = kind(species[K.sp] || Animal, own(K));
```

and its own comment states the intent exactly: *"Every animal kind of the hominin world joins the tree under its
family and inherits the family's laws; its own numbers come with it."* So the design is right and is partly
built. What it actually contains:

| kind | inherits from | eyesForward |
|---|---|---|
| Antelope, Hare, Buffalo | Herbivore | 0 |
| Hyena, Leopard, Sabre-tooth | Carnivore | 1 |
| Hominin | Hominin | 1 |

**Seven kinds. Theropithecus, Rhinocolobus and Papio are not in it at all,** and neither is any other "extra"
animal - the giant hyena, Dinofelis, Homotherium, the extra herbivores. They live in EXTRA_PRIMATES,
EXTRA_HERBIVORES and EXTRA_HUNTERS, and only HKINDS is walked.

**FOUR GAPS, each small and each worth closing:**

1. **The extras never join the tree.** One loop over the EXTRA_* tables as well as HKINDS fixes it.
2. **A kind cannot name its family.** It inherits from `species[K.sp]`, the CLASS, so a monkey filed as sp 1
   gets Herbivore. `Primate` is defined (`eyesForward: 1`), exported in `LAWS.families`, and used by nothing but
   the hominin. A `family: 'Primate'` field on the kind, preferred over `species[K.sp]` when present, fixes it -
   and then `sp` goes back to meaning only how the engine routes the animal in code, which is the conflation
   behind Papio being filed as a plant-eater (entry 359).
3. **Perception does not read the per-kind entry.** `src/senses.js:325` uses `LAWS.species[o.sp]`, the class,
   not `LAWS.kinds[o.S.n]`. So even the seven kinds that ARE in the tree have their per-kind values ignored when
   another creature looks at them. This is the line that gives the monkeys grazers' eyes in the sense channels.
4. **Nothing checks any of it.** A test that every kind's family properties match its declared family would have
   caught the monkeys on the day they were added.

**THIS IS THE RIGHT NEXT PIECE OF WORK** and it is bounded: one loop, one field, one line in senses.js, one
test. It also makes the owner's claim true - that adding an animal is easy and consistent - which it is not yet,
since each of the three monkeys added on 24 Dec is about 35 hand-typed numbers.

## The neck is built, and it does nothing for hominins - because hominins hardly ever walk (24 Dec 2026, entry 364)

The owner: *"fix the neck thing, they should look around while walking."* Built as `--look-walking`: a creature
sees all round while MOVING or standing, not only while standing (`src/senses.js`). The line is drawn at
handling food, because the trade-off the literature names is between vigilance and FEEDING, not travel. One step
is 15 minutes, long enough to look everywhere while walking. The prediction was written first and is kept at
`docs/design/prediction-look-walking.txt`.

**EVERY PREDICTION IN IT WAS WRONG.** Three seeds, 60 days, the real-world preset:

| seed | predator deaths off -> on | survivors off -> on |
|---|---|---|
| 11 | 1 -> 3 | 11 -> 11 |
| 12 | 5 -> 8 | 8 -> 6 |
| 13 | 2 -> 9 | 11 -> 7 |
| **total** | **8 -> 20** | **30 -> 24** |

I predicted fewer predator deaths; they went up two and a half times. I predicted standing still would become
less attractive; it moved both ways and settled nowhere.

**THE CAUSE, FOUND BY ONE MORE RUN.** `--look-walking` has no species guard, so it gives a neck to every
creature - leopards, hyenas and sabre-tooths included. Restricting it to hominins on seed 13:

| who gets the neck | survivors | predator deaths |
|---|---|---|
| nobody | 11 | 2 |
| everyone | 7 | 9 |
| **hominins only** | **11** | **2** |

**Hominins-only is bit-for-bit identical to nobody** - every cause of death, and the standing-still share to two
decimals. So the neck does nothing whatever for a hominin, and the entire effect was predators hunting better
with an all-round view. That is not a bug: a hunter gains more from seeing everywhere than its prey does.

**WHY IT DOES NOTHING FOR A HOMININ, which is the real finding.** The `used()` mark fired **4,726** times for
hominins against **791,389** for everyone. Against roughly 52,000 awake hominin steps over the three runs, that
is about **9%**: a hominin is MOVING in only about one awake step in eleven. It is standing, eating, drinking or
handling something the rest of the time. A neck that works while walking is worth almost nothing to a creature
that hardly walks. This also matches the 0.58 km of net daily distance measured earlier, and it is the same
question as why the band never met the monkeys.

**SO THE NEXT QUESTION IS NOT THE NECK. It is why a hominin moves in one step in eleven**, and whether that is
right. Chimpanzees travel 2-4 km a day. If the model's hominins are nearly sessile, that bears on everything:
encounters, foraging range, water, and whether any of the predation numbers mean anything.

**LEFT ON, and that is a judgement the owner can overrule.** Every mammal has a neck and turns it while walking;
the evidence for the mechanism is anatomy, not a measured vigilance rate. Switching it off because it costs
hominins lives would be tuning toward survival, which CLAUDE.md forbids. What it exposes - that our predators
were being held back by an unrealistic restriction on their vision - is worth knowing.

### Why the hominins die, answered properly (24 Dec 2026, added to entry 364)

The owner asked *"why are hominis dying because of the neck?"* The first answer given - "predators hunt better"
- was asserted, not tested: the hominin-only run proved only that the effect came from NON-hominins, not which
ones. Taking the classes apart on seed 13, 60 days, everything else identical:

| who gets the neck | survivors | killed by a predator |
|---|---|---|
| nobody | 11 | 2 |
| hominins only (sp 0) | 11 | 2 |
| plant-eaters only (sp 1) | 11 | 2 |
| predators only (sp 2) | 10 | 4 |
| **everyone** | **7** | **9** |

**THE HOMININS ARE NOT DYING BECAUSE OF THEIR OWN NECK. Their neck changes nothing at all** - that arm is
bit-for-bit identical to no neck. Nor does giving every antelope, buffalo, hare and monkey a neck touch them.

**The parts do not add up, and that is the finding.** Predators alone cost 2 extra deaths; prey alone cost
none; both together cost 7. An interaction, not a sum. The explanation that fits: when prey can see all round
they escape more, so the predators go hungry - and a hungry predator that can also see all round turns to the
hominins, who gained nothing from their own necks because they are moving in only one awake step in eleven. The
hominins are the prey that cannot run away from a change that helped everything else.

**CAVEAT, and it is a real one: one seed per arm.** The 9 stands out clearly, but 4 against 2 is two deaths and
proves little on its own. The interaction is the interesting claim and it is the least established: it needs the
five-seed set before it is believed. Written down now so the claim is on record with its weakness attached,
rather than repeated later as though it had been measured properly.

## "Animals cannot watch each other": what it means, and what is already there (24 Dec 2026, entry 366)

The owner's design: *"all living animals should inherit from evolution too, but how they attain it is as per
their learning."* Checked properly, because that design is two-thirds built already.

**WHAT IS THERE, VERIFIED BY MEASUREMENT AND NOT BY READING CODE.** Every creature has a brain and every one
learns from what happens to IT. Sum of |a.lw| over three days, seed 11:

| | brain change in 3 days |
|---|---|
| Person | 20.72 |
| Theropithecus | 1.67 |
| Rhinocolobus | 1.32 |
| Hare | 0.73 |
| Papio | 0.13 |
| Hyena | 0.02 |

So "attain it by learning" already holds for animals, about an order of magnitude slower than for a person.
(An earlier probe of this read `a.w` and got 0.00 for everyone including the Person, which would have been
reported as "animals do not learn". The weights are `a.lw`. Checking a probe against a case whose answer is
already known - the Person - is what caught it.)

**WHAT IS NOT THERE: an animal is never an OBSERVER.** `src/sim.js:3001`, in `watchOthers()`:

```js
for (const o of ag) {
  if (o === v || o.sp !== 0 || o.dead || o.gone || o.asleep || !o.has) continue;
```

`o` is the watcher and `v` the one hurt. `o.sp !== 0` skips every non-hominin. When something is hurt the model
lists it, and then every PERSON near enough to see learns that it was dangerous. No animal is ever in that loop.
**A monkey watches a leopard kill its own band-mate in front of it and learns nothing** - next day, same place,
same leopard, same mistake, for ever. Teaching is the same: it runs only between hominins.

`--cross-alarm`, built earlier today, widened only the other side of this: the VICTIM may now be any species, so
a hominin can learn from seeing a monkey die. The monkeys still learn nothing from each other, and nothing from
the hominins.

**SO THE PIECE TO BUILD, after the inheritance fix:** let `watchOthers()` run for every species, so a young
monkey learns from its band as a child learns from the camp. Then `--cross-alarm` stops being a special case and
becomes what it should always have been - a consequence of the design, not an exception to it.

**WHAT TO WATCH WHEN IT IS BUILT.** Today's neck result is the warning: giving every species an all-round view
helped the PREDATORS most and cost the hominins 2.5x their predator deaths. Social learning across all species
may do the same - a leopard that learns from another leopard's failures hunts better too. Predict it first, run
both arms, and expect the hominins' advantage to be smaller than it looks.

## Evolution in this world has never run once, and the theory says less than hoped about learning feeding back into it (24 Dec 2026, entry 367)

The owner asked whether the evolution side could be learned properly - "can you read books on it... what PhD
holders study" - because the design is *"all living animals should inherit from evolution too, but how they
attain it is as per their learning."* Two answers, and the first outranks the second.

**1. THE GENETIC SYSTEM IS COMPLETE AND HAS NEVER OPERATED.** Inherited, mutated at each birth: `vl` vocal
control, `pg` the urge to point, `sh` the pleasure of shared attention, `al` care for others' young, `pb` whom
one copies, `cf` how far one follows the crowd, `nm` a neutral marker read by nothing (the drift control), and
the brain LAYOUT itself, which "is inherited and can evolve: units move, regions can be copied". That is
heritable variation plus mutation plus differential survival - natural selection, fully built.

And from the test suite's own output, unprompted: **"nobody was born in 120 days in this world."** Selection
needs generations and there have been ZERO. Gestation is 226 days; the band is down to about 10 of 25 by day 60.
**No reading list changes this: evolution cannot run in a world where nothing is born.** That is the binding
constraint on the whole evolutionary half of the design, and it is the same constraint as entry 355.

**2. ON THE THEORY, AND IT IS MORE SCEPTICAL THAN EXPECTED.** The body of work that bears on "inherit from
evolution, attain by learning" is the Baldwin effect and genetic assimilation. What the current literature
actually says:

- The two are **different mechanisms and are routinely confused** (Crispo 2007, *Evolution*). The Baldwin effect
  retains or INCREASES plasticity; genetic assimilation DECREASES it. They point opposite ways.
- Waddington's own 1959 experiment, the classic demonstration, "does not conclusively demonstrate genetic
  assimilation, but rather appears to demonstrate the Baldwin effect" (Crispo 2007).
- **"At present there appears to be no clear empirical evidence for the Baldwin effect."**
- Scheiner et al. 2017 simulated genetic assimilation as Waddington posited it and found it "will not occur or is
  unlikely to occur", because replacing plasticity with fixed genetic effects takes far longer than an
  environment stays stable.

**WHAT THAT MEANS FOR THE DESIGN, and it is a correction worth making before building.** There are two readings
of "inherit from evolution, attain by learning":

- **Inherit the CAPACITY, learn the CONTENT.** Standard, well supported, and *already what this model does*:
  `pb`, `cf`, `vl` and the brain layout are inherited; what a creature actually knows is learned in its lifetime.
- **Learned things becoming inherited.** Seductive, and NOT supported - no clear evidence for the Baldwin effect,
  and genetic assimilation unlikely on real timescales. Building this would be building something the evidence
  does not have.

So the design is right as it stands and should not be extended toward the second reading. CLAUDE.md: verify
every claim before building, **including the owner's own ideas**. This is one of those.

**WHAT A PROPER GROUNDING WOULD ADD** (none of it blocked by the above): population genetics (selection, drift,
mutation-selection balance - the `nm` neutral marker is already the drift control), quantitative genetics and
heritability, the Price equation for partitioning selection, life-history theory, levels of selection, and
niche construction. Of these, **life-history theory is the one that bites now**: gestation, weaning and maturity
are exactly the numbers standing between this band and a single birth.

## What Stearns 1977 says about how we are working (24 Dec 2026, entry 368)

The owner downloaded Stearns, S.C. 1977, "The Evolution of Life History Traits: A Critique of the Theory and a
Review of the Data", *Ann. Rev. Ecol. Syst.* 8:145-171 (JSTOR scan, complete, 27 pages). Read for what bears on
this project. Four things, and three of them are about METHOD rather than about hominins.

**1. PREDICTION OVER COMPARISON - the project's own rule, stated as the field's weakness.**
> "The logic of comparison is weaker than the logic of prediction, which should be used wherever feasible.
> Placing evolutionary predictions at risk has not been popular. Evolution moves slowly and biologists are
> impatient."

CLAUDE.md already demands a prediction written before a run. Stearns is saying the field mostly does not do
this. It is worth knowing that the practice is a strength and not an overhead - today it is what forced the
record that every prediction about `--look-walking` was wrong.

**2. MANY REPLICATES, OR NOTHING - a theoretical basis for the five-seed rule.**
> "The results obtained from any particular experiment that appears to settle down to 'good' behavior may stem
> from a series of random events converging on a unique endpoint. Each repetition of the experiment will give a
> different result. In such cases, order and generality only emerge when one deals with the distribution of
> results from a large number of replicates."

This is about life histories with multiple stable equilibria, which is exactly what a band that sometimes dies
out and sometimes does not looks like. It is a reason to distrust the three-seed neck result and the one-seed
class-by-class breakdown, both recorded today with that caveat attached.

**3. A COMMON CURRENCY FOR LIFE-HISTORY TRAITS, which is the tool this project lacks.** Lewontin, via Stearns:
an increase in *r* from 0.30 to 0.33 took either 780 -> 1350 eggs, OR a drop in age at maturity from 12 to 9.8
days with no change in fecundity. "Thus an additional 570 eggs were equivalent to 2.2 fewer days maturation
time; both added 0.03 units of *r*." Traits become comparable in units of *r* through Lotka's equation,
`1 = integral from A to W of e^(-mx) lx bx dx`, where A is age at maturity and W age at last reproduction.

**WHY THIS MATTERS HERE:** our 226-day gestation, 4-year weaning and 10-year maturity are each defended
SEPARATELY by chimpanzee analogy, and nothing checks whether they are mutually consistent, or which of them the
band's survival is most sensitive to. This gives a way to ask that instead of guessing.

**4. r- AND K-SELECTION IS NOT SOMETHING TO BUILD ON.**
> "In short, the theory of r- and K-selection contains a serious, and to my way of thinking fatal, flaw."

"K is not a population parameter, but a composite of a population, its resources, and their interaction. Calling
K a population trait is an artifact of logistic thinking, an example of Whitehead's Fallacy of Misplaced
Concreteness." Worth recording because r/K is the version of life-history theory taught at school level, and it
is the one a non-specialist would most likely reach for.

**5. AND A PROBLEM WE ALREADY HAVE, NAMED AS A KNOWN AMBIGUITY: choice of time scale.** Stearns asks whether to
use relative (generation time) or absolute (solar time) scales, and shows two barnacles that look quite
different in absolute time and quite similar in generation time. This project has an open audit saying slow
environment rates run about 122x too fast in a valley year
(`docs/design/environment-timescales.md`), and a hominin whose generation time is ten valley years. The
mismatch is not a bug peculiar to us; it is a recognised ambiguity in the field, and it should be decided
deliberately rather than inherited from whichever unit each law was written in.

## TIME SCALE: a year is 3 simulated days for a hominin and 365 for the weather (24 Dec 2026, entry 369)

Found while checking our life-history numbers against PanTHERIA. `docs/ASSUMPTIONS.md:16` says it plainly and
it had not been carried through into how results are read:

> "A year is squeezed into 3 simulated days (`TY` = 288 steps), but each day keeps a real day's 24 hours
> (`DAY` = 96 steps of 15 min)"

**So `TY` is 288 STEPS, not days.** Every life-history number is in years and is correctly scaled:

| | in the config | in years | in SIMULATED days |
|---|---|---|---|
| gestation | 0.62 x TY = 179 steps | 0.62 | **1.9** |
| weaning | 0.4 x mat | 4.0 | 12 |
| maturity | 10 x TY | 10 | 30 |
| able to conceive (smat) | 14 x TY | 14 | 42 |
| lifespan | 60 x TY | 60 | 180 |

**TWO CONSEQUENCES, both of which change how today's work should be read.**

**1. "No child has ever been born because gestation is 226 days and mean survival is 184" is a UNITS
CONFUSION and should not be repeated.** `src/sim.js:1659` sets `fem.preg = { due: tick + Math.round(S.gest) }`
and `tick` counts STEPS, so a pregnancy lasts 179 steps - under two simulated days. There is nothing
arithmetically impossible about it. Something else stops births, and the real cause is still unknown. A run is
under way to find whether anyone conceives at all.

**2. Every "60-day run" in this session was 20 HOMININ YEARS.** The neck arms, the monkey arms, the water
census - all of them. "11 of 25 alive after 60 days" means eleven alive after twenty years, which is a very
different statement and a far less alarming one. The deaths-per-arm comparisons still stand, because both arms
used the same scale; the plain-language summaries given during the session do not.

**3. AND THIS IS THE 122x, EXACTLY.** `docs/design/environment-timescales.md` records that slow environment
rates run about 122 times too fast in a valley year. 365 / 3 = 121.7. The weather, soil and plants run on a
365-day year while a hominin's year is 3 simulated days, so a hominin lives sixty years inside half a weather
year. That audit item is not a collection of separate rate errors; it is one time-scale decision, visible as a
single ratio.

**STEARNS 1977 NAMED THIS AS A STANDING AMBIGUITY OF THE FIELD** (entry 368): whether to use a relative
(generation time) or absolute (solar time) scale, with two barnacles that look different in absolute time and
alike in generation time. We are running both at once, on the same world, and that is the choice to make
deliberately.

## Stearns' Evolution and Medicine course, lectures 1-7 (24 Dec 2026, entry 370)

Owner copied out the transcript. SAME AUTHOR as entry 368: Stephen C. Stearns, who wrote the 1977 review and
*The Evolution of Life Histories* (1992) - the book named as most useful and not obtainable. The life-history
lecture is that book's argument, given free. Four things in it bear on this project.

**1. THE FOUR CONDITIONS FOR NATURAL SELECTION, as a checklist we fail.** Selection operates only when all four
hold: (a) variation in reproductive success, (b) variation in the trait, (c) a non-zero correlation between
them, (d) the trait is heritable. Genesis has (b) and (d) built and working - the genetic system, mutation at
each birth, an evolvable brain layout. It has NEITHER (a) NOR (c), because no child has ever been born: with
every hominin's reproductive success at zero there is no variation in it, so no correlation with anything is
possible. **Evolution in this world is not slow or weak. It is switched off at the first condition.** That is a
sharper statement of entry 367 and it says where to look.

**2. "SELECTION ACTS DIRECTLY VIA REPRODUCTIVE SUCCESS AND ONLY INDIRECTLY VIA SURVIVAL."** Every measurement
this project makes is a SURVIVAL measurement - 11 of 25 alive, deaths by thirst, deaths by predator, arms
compared on who lived. On Stearns' account survival counts only as far as it feeds reproduction, and he notes
it is exactly this distinction that lets one see how ageing evolves. Our whole yardstick measures the indirect
thing. Flagged as a method problem, not a bug.

**3. WHAT EVOLVES IS A REACTION NORM, NOT A FIXED VALUE.** His central life-history claim: age and size at
maturity are not a number but a plastic response - grow fast, mature young and large; grow slow, mature old and
small. Verified in our code: `S.mat` is a constant used as a threshold throughout `src/sim.js`, and a search
for any reaction norm or life-history plasticity in `src/*.js` returns nothing (the "plastic" hits are brain
learning rate and material science). **Our hominins mature at exactly ten years whether starving or thriving.**
Supporting data he gives: the 19th-century England/Scotland women against 20th-century Hutterites, a shift of
4-6 years in age at first birth from nutrition alone, matching an optimal-reaction-norm model.

**4. A TEMPLATE FOR TESTING A TRADE-OFF: the kestrel clutch experiment.** Reduced / control / enlarged broods.
Enlarged fledged 5.8 against 2.6, so more grandchildren from that brood - but parent survival fell from 65% to
43% a year, and total reproductive value came out BELOW the control either way. That is how to show a number is
adaptive rather than assumed, and it is the shape a birth model needs: offspring number traded against the
mother's own survival.

Also usable: heritabilities (age at first birth 0.11, cholesterol ~0.4, age at menopause ~0.6, height ~0.75);
infant mortality against mother's age, minimum near 22, sharply higher below 15 and above 35 (US 1961, n>100k).
And his warning, which is this project's own rule in his words: there was no single environment of evolutionary
adaptation, and "any argument that invokes an imagined past to support a favored hypothesis is suspect."

NOT USEFUL, about 40% of what was sent: pharmacogenomics (CYP2D6, NAT1/NAT2), GWAS, cancer clonal evolution,
drug metabolism, human genetic diversity and race, mismatch to modernity. Good science, nothing we would use.

## What Stearns' seven key lectures say about our hominin (24 Dec 2026, entry 371)

Read 1.2, 2.6, 2.7, 2.8, 2.9, 7.1, 7.3 in full from the course transcript the owner obtained. Six findings,
ranked by what they change. 7.1 turned out NOT to be useful: it is developmental genetics - Hox genes and a
transposon rewiring the endometrium - and says nothing about gestation length or any number we set.

**1. OUR LIFE HISTORY IS A CHIMPANZEE'S, AND THAT IS PROBABLY RIGHT.** Lecture 2.9 gives the comparison
directly, through two mothers: Emma Darwin had 10 children in 17 years, interbirth interval 1.8 y, first birth
at 31, died at 88. Fifi, a Gombe chimpanzee, had 9 in 31 years, interbirth interval 3.9 y, **first birth at
13**, died at 46. Against ours:

| | our hominin | chimpanzee | human |
|---|---|---|---|
| first able to conceive | 14 y | **13** | later than apes |
| interbirth interval | 4 y | **3.9** | 1.8 |
| weaning | 4 y | ~4-5 | EARLIER than apes |
| lifespan | 60 y | ~46 | 88 |

Every number is chimp-like but lifespan, which sits between. For 2.5 Ma that is defensible and was not obvious:
**the numbers are not the reason nothing is born.** Worth stating plainly after two days of suspecting them.

**2. OUR MORTALITY AND OUR LIFE HISTORY CONTRADICT EACH OTHER.** 2.8: "if adult mortality rates increase then
organisms should evolve more rapid aging... why should you invest in maintaining a body that will be dead
anyway for some other reason over which you have no control - better to invest in reproduction while you can."
In our world a little over half the band is dead inside 20 years. A world that lethal selects for a FAST life
history - breed early, breed fast, die young. We have fixed, slow, chimp-like values in it. The values cannot
respond because they are constants, so the contradiction simply sits there. This is the deepest thing the
lectures say about us and it is not a bug to fix: it is a question about which of the two is wrong.

**3. TWENTY-FIVE IS TOO FEW FOR SELECTION TO BEAT CHANCE.** 1.2, the concept missing from the first copy:
"correlations decrease in small samples. If selection is really there but it's rather weak then it can only be
effective in a large population because in a small population the correlation of reproductive success with the
trait will just be eroded by sampling error." Even with births working and all four conditions met (entry 370),
drift would swamp selection at this band size. **Population size is not a detail of this project, it is a
precondition.** Nothing is recorded anywhere about how large a founding population must be.

**4. TRADE-OFFS WOULD BE INVISIBLE IN OUR WORLD AS IT STANDS.** 2.7 gives the Y-allocation model of van
Noordwijk and de Jong: when individuals vary mainly in how much energy they ACQUIRE, reproduction and survival
come out POSITIVELY related - the well-fed do both - and the trade-off is hidden. It shows only when variation
in acquisition is small and variation in ALLOCATION is exposed, "which is why we think that trade-offs are
expressed under food stress." Our hominins vary hugely in food got and not at all in how they divide it. So
any trade-off we build would not show up in a measurement, and its absence would prove nothing.

**5. A FILTER WE DO NOT HAVE: 60-70% of human conceptions are lost before the next menses** (2.9), with
evidence they are preferentially the defective ones - the reproductive tract as "a quality control device, a
selection arena". Also: ovaries start with ~7 million oocytes at three months and keep ~1 million by birth.
Nothing in Genesis loses a pregnancy for quality.

**6. A SHORT INTERBIRTH INTERVAL REQUIRES SOCIAL CHILD CARE.** 2.9: humans bear infants needing MORE care yet
wean them EARLIER, which "implies that in humans childcare is a social endeavor - one person alone, a mother
alone, could not rear this many children this fast." Our hominins are at the chimp interval of 4 years, so this
does not bite yet; it is the constraint that binds the moment anything shortens it.

Also recorded for later: the Framingham cost of reproduction - the first two children LOWER a woman's mortality
risk and the third, fourth and fifth raise it linearly, with a genetic correlation between children ever born
and lifespan of **-0.88** (2.7); and Hamilton's rule b x r > c with Trivers' parent-offspring conflict, the
offspring selected to demand more than the parent is selected to give (7.3).

## Falconer gives the number: our band CANNOT evolve, and here is the arithmetic (24 Dec 2026, entry 372)

Read Falconer, *Introduction to Quantitative Genetics* (the scan is the THIRD edition, 1989, Falconer alone -
the cover says 4th/Mackay but the printing history inside does not). Chapters 4 (effective population size) and
20 (metric characters under natural selection) answer the question entry 371 raised.

**THE DECISIVE RESULT (ch.20, p.348).** Genetic variance kept by the balance between new mutation and loss to
drift is `2.Ne.Vm`, and measured mutational variance for metric characters is about `Vm = 1e-3 x VE` (Lynch
1988, several species). So the heritability a population can hold is

```
h2  =  2.Ne.Vm / (2.Ne.Vm + VE)  =  0.002.Ne / (1 + 0.002.Ne)
```

Falconer prints Ne = 100 -> 0.17, Ne = 1,000 -> 0.67, Ne = 10,000 -> 0.95. Our formula reproduces all three
exactly, so it is being applied correctly. Now our valley:

| founding band | Ne (best case) | h2 it can hold | s below which drift wins |
|---|---|---|---|
| **25 (ours)** | 25 | **0.048** | 0.020 |
| 100 | 100 | 0.167 | 0.005 |
| 500 | 500 | 0.500 | 0.001 |
| 1000 | 1000 | 0.667 | 0.001 |

**And Ne is always BELOW the head count.** Falconer's measured ratios: women 0.69-0.94, Drosophila females
0.71, males 0.48, the whole USA population 0.41. At the human ratio our 25 founders give **Ne = 10, h2 = 0.02**.

**So two per cent.** Real traits run 0.11 (age at first birth) to 0.75 (height) - entry 370. A world that can
hold 0.02 has, for practical purposes, no heritable variation for selection to act on. This is not a tuning
problem and it cannot be fixed by running longer.

**THREE INDEPENDENT CONFIRMATIONS, same chapter and the one before:**
1. **"Effectively neutral"** means `Ne.s < 1` (ch.4, after Kimura 1983). At Ne = 10 any selection coefficient
   under 10% is invisible; at Ne = 25, under 4%.
2. **"a large amount of local differentiation will take place if the effective number in the neighbourhoods is
   of the order of 20, a moderate amount if it is of the order of 200, but a negligible amount if it is larger
   than about 1,000"** (ch.4, neighbourhood model). Our band sits exactly on the worst number.
3. **Drift fixes bad genes outright.** Wright & Kerr's Drosophila: 108 lines of 4 pairs, Ne about 5 - and
   **despite a 17% selective disadvantage the deleterious allele fixed in 3% of lines.** Falconer: in small
   populations "all populations must tend to decline in natural fitness over a long period of time."

**WHAT THIS MEANS FOR GENESIS.** A founding band of 25 is below the size at which evolution of quantitative
traits is possible at all. For heritabilities anywhere near the real ones, the valley needs a breeding
population in the **high hundreds to low thousands**, not twenty-five. That is a world-design decision for the
owner, not a number to quietly change. It also does NOT explain why no child is born - births come first, and
population size only matters once they do.

**AND ONE WARNING THAT LANDS ON OUR METHOD** (ch.20): "characters closely connected with fitness tend to have
LOW heritabilities and to be severely affected by inbreeding depression" (confirmed across many species by Roff
& Mousseau 1987). Life-history traits - gestation, age at maturity, the ones we have been arguing about - are
exactly those. They are the SLOWEST things in a genome to respond to selection, not the fastest.

Also taken: fitness for a mammal decomposes as (number of offspring born) x (quality of offspring weaned), with
viability, mating success, litter size, milk yield, maternal behaviour, disease resistance and predator
avoidance beneath (fig 20.1) - a ready-made list of what Genesis should be measuring instead of head counts;
Fisher's fundamental theorem, the gain in fitness per generation equals the additive genetic variance of
fitness; and the finding that "experimental selection for metric characters almost always results in a
reduction of one or more of the major components of fitness" - 5 generations of bristle selection in Drosophila
cost 21% and 35% of fitness.

## WHY NO CHILD IS EVER BORN: the rate is 8x below replacement, and it is not one bug (24 Dec 2026, entry 373)

Entry 369 reopened this after showing the old answer was a units confusion. Found by reading the code and the
mating autopsy already in the scratchpad, with no new run - the laptop was overheating.

**THE MEASUREMENT (seed 11, 60 simulated days = 20 HOMININ YEARS, whole band):**

```
932 matings  ->  104 of them in the fertile window  ->  1 conception
```

| | per year |
|---|---|
| conceptions the world produced | **0.05** |
| needed just to replace deaths (25 founders, 60 y life) | 0.42  (**8x short**) |
| what its own numbers call for (6 mature females, 4 y interbirth) | 1.50  (**30x short**) |

**TWO SUSPECTS CLEARED, both by reading rather than guessing.**
- `sim.js:1684` sets `fem.cd = S.cd` - a FOUR-YEAR wait - on the `else` branch, unconditionally, after any
  mating. That would be fatal. But `SOC.newMating = cfg.oldMating !== true` defaults ON, so the live branch is
  `if (fem.preg) fem.cd = S.cd` and she waits only when she actually conceived. **Correct as written.** The
  dead `else` branch is reachable only with `--old-mating` and is a trap for later.
- `conceptive()` multiplies by an energy factor `cf` that is zero at body condition 45. But
  `SOC.fertCond = cfg.fertCond ?? 0` and the preset never sets it, so `cf = 1`. **No energy gate is active.**
  (The preset file carries a LABEL for `fertile-by-energy` with no value - worth not mistaking for a setting.)

**WHAT IS ACTUALLY WRONG: the fertile window is minutes long and the matings land at the wrong end of it.**
The cycle is scaled to the COMPRESSED year (entry 369), `CYC = (36/365) x TY`:

| | steps | simulated time |
|---|---|---|
| whole cycle | 28.4 | 0.30 days |
| receptive (`cyclePos < SWELL`) | 10.3 | 0.11 days |
| **fertile (`SWELL-FERT .. SWELL`)** | **3.95** | **under 1 hour** |

Fertility is the LAST 38% of the window in which she will mate at all. The autopsy's histogram puts the
matings at cycle position 1-4 - the FIRST part - so the two systematically miss each other. A likely mechanism,
NOT yet tested: the male's wait after mating (`maleWaitH`, about 1 h = 4 steps) is the same size as the whole
fertile window, so the first mating of each cycle takes the males out of circulation exactly when it would
count. **This is the hypothesis to test next, and it needs a run.**

**THE HONEST SHAPE OF THE ANSWER.** No single line is wrong. A band of 25 holds only 6 mature females; each is
fertile for about four steps in twenty-eight; one cycle in five can conceive at all (`SOC.conceive = 0.2`,
sourced to chimpanzee cycles-to-conception); and the matings fall in the wrong part of the window. Multiply
those together and births arrive about once per band per twenty years, against a need of one and a half a year.
**The world is not infertile by a bug; it is infertile by a product of four factors, every one defensible on
its own.** That is also why no single fix will do it, and why entry 372's population-size result matters: more
mature females is the one factor that multiplies everything else.

## STEARNS 7.4 AND 7.2: what the cycle lectures say about our fertile window (24 Dec 2026, entry 374)

Read for the birth failure of entry 373. **The structure of our cycle is right and the timing of matings inside
it is wrong**, and the lecture says why that matters.

**OUR MODEL** (`sim.js:2790`): cycle 36 days, she will mate on days 0-13, she can conceive on days 8-12.
So ovulation sits at the END of the receptive window. **That part is correct** and matches the real pattern:
in chimpanzees ovulation falls in the last days of maximal swelling, and the swelling is precisely an advertisement
of it. Stearns 7.4: the human cycle runs "menstruation starts on day one... ovulation occurs on day 14" - mid-cycle,
at the end of the follicular phase, never at its start.

**WHAT IS WRONG.** Our females become willing to mate at cycle position 0 - the menstrual end of the cycle - and
the autopsy shows the matings pile up there (position 1-4), while the fertile days 8-12 go mostly unused, 104 of
932. In a real chimpanzee the opposite happens: copulation rates PEAK at maximal tumescence, which is when she is
fertile. **Our swelling does not swell.** `receptive()` is a flat yes/no over days 0-13, so a female is exactly as
attractive on day 1 as on day 11, and the males take the first chance they get. The sexual swelling exists to
concentrate mating on the fertile days and ours does not do its one job. Mating propensity should track swelling
intensity and peak at ovulation. **That is the fix to build, and it is a mechanism, not a tuned number.**

**THREE FILTERS WE DO NOT HAVE** (7.4), all of which cut births further once births exist - so they are to be
built only after the gap is closed, and they argue against ever tuning conception upward to compensate:
- **oocyte atresia**: about 7 million oocytes at 3 months of gestation, about 1 million at birth, nearly none
  by menopause - and it preferentially eliminates eggs carrying nuclear and mitochondrial mutations.
- **spontaneous abortion**: "estimates of the proportion of pregnancies that end in early unrecognized abortion
  range from 30 to 75%"; 10-20% of clinically recognised pregnancies miscarry, most with chromosomal abnormalities.
- **the vanishing twin**: "about 70% of gestations diagnosed with ultrasound as twins are singletons when they are
  delivered." Our `gl` litter list has no such filter.

**WHY MENSTRUATION AT ALL** (7.4): it evolved at least three times - primates, some bats, elephant shrews - always
in lineages with invasive haemochorial placentas, spontaneous ovulation and extended mating periods. It is best
explained as a byproduct of SPONTANEOUS DECIDUALIZATION (the endometrium prepares without an embryo, under
maternal control), which protects the mother against an invasive embryo and lets her discard defective ones.
**Relevant to us only as a reason the fertile window is narrow and the mating period is long** - which is exactly
the shape our model has and fails to use.

## STEARNS 7.5: our fertMax 50 is right, our 10 post-reproductive years are the open question (24 Dec 2026, entry 375)

**The headline, and it is counter-intuitive: "menopause results from an evolved change in SURVIVAL not fertility."**
Chimpanzees begin at 10-12 years and "continue to reproduce right through until they're about 50 years old",
dying at about the same age. The !Kung and Ache hunter-gatherers stop reproducing at **the same age, 45-50** -
the reproduction curves are "in broad outline pretty similar" to the chimpanzee's. What is derived in humans is
that they then live "several decades" past the last birth.

**WHAT THIS SETTLES.** Our `fertMax = 50` is not a guess that happens to work: it is the value shared by
chimpanzees and by both of the hunter-gatherer populations Stearns plots. **Leave it alone.**

**WHAT IT OPENS, and it is a realism question for 2.5 Ma, not a bug.** Our hominin has `fertMax` 50 and a lifespan
of 60 - ten post-reproductive years. Of the five hypotheses, the **self-domestication** one places post-reproductive
life *after* cultural evolution improved survival, around the Agricultural Revolution, with grandparental behaviour
shaped only afterwards. If that is right, a 2.5 Ma hominin should look like a chimpanzee - reproducing to the end
of life - and our ten spare years are an anachronism. The other four hypotheses (mother, grandmother, reproductive
conflict, oocyte quality control) are "not mutually exclusive" and some would allow it earlier. **Not to be changed
without evidence on early Homo lifespan: recorded as a question, since CLAUDE.md says verify before building.**

**A caution against a feature we might have been tempted by:** the grandmother hypothesis is NOT established -
"evidence on this is mixed; sometimes the presence of grandmothers improves the survival of grandchildren, in some
societies it does not." If grandmothering is ever built here it goes in as a switch with both ends tested, never as
an assumed good.

## RETRACTION of entry 374's central claim, and what the two-arm run actually showed (25 Dec 2026, entry 376)

**WITHDRAWN: "our swelling does not swell - the matings pile up at cycle position 1-4 and the fertile days go
unused."** I wrote that from the older autopsy's histogram and it does not survive a measurement. The prediction
in `docs/design/prediction-mate-timing.txt` was written first; here is the result against it.

| arm | matings | on fertile days 8-12 | `ovulating()` true | conceptions |
|---|---|---|---|---|
| A: male wait 1 h (default) | 669 | **267 = 39.9%** | **0** | 0 |
| B: male wait 0.25 h | 613 | 100 = 16.3% | **0** | 0 |

**39.9% is almost exactly the 38% that uniform mating across the receptive window predicts.** The matings are
spread properly; the mean cycle day is 6.49, in the middle of the window, not at its start. So the timing of
matings is NOT the fault, and the fix I proposed in 374 - make mating propensity track swelling - would have
changed nothing. The three missing filters in 374 (atresia, early loss, the vanishing twin) and all of entry 375
stand; only the diagnosis is withdrawn.

**H1 IS ALSO REFUTED, as predicted.** Shortening the male's wait made timing WORSE, not better (39.9% -> 16.3%,
mean cycle day 6.49 -> 4.11). The default wait is doing no harm and may be helping: a male freed four steps after
mating returns just as fertility begins. **The prediction said "I expect H1 to FAIL" and it failed.**

**THE REAL FAULT, now isolated: `ovulating()` returned true ZERO times in 669 matings, 267 of which were on
fertile cycle days.** Checked and cleared since, without a run: the hash in `conceptive()` is sound (19.9% over
400 ids x 200 cycles, 11-16 conceptive cycles per female in 68); and the live preset resolves to `conceive` 0.2,
`cycle` true, `cycleChance` on, `fertCond` 0 so the energy factor is 1. Those should give about one conceptive
cycle in five. **Something between "cyclePos is in the window" and "ovulating() is true" is wrong, and a run with
the sub-conditions recorded separately is now in flight to say which.**

**One inconsistency found by reading, not yet shown to matter:** `receptive()` tests `SOC.cycle && a.sp === 0 &&
a.sex` but `ovulating()` tests only `SOC.cycle && a.sp === 0`. For a male, or for a female whose `sex` is not
truthy, the two disagree about whether the cycle applies at all. Both are called on `fem` here, so this is not
yet implicated - recorded so it is not lost.

## THE MECHANISM FOUND: 932 matings are not 932 chances at a child (25 Dec 2026, entry 377)

Follows 376. Measured by extending the `__MATE` diagnostic only - behaviour untouched - and reading the internals
of `conceptive()` at the moment of mating.

**WHAT THE ENGINE PRINTED.** Twelve consecutive matings inside the fertile window:

```
id 21  cycle#10  h=0.9640  conceptive=false     x12, identical
```

**The same female, the same cycle, the same hash, twelve times.** `conceptive()` is deliberately a hash of
(who she is, which cycle it is) so that no random number is drawn and worlds stay reproducible - see the comment
at `sim.js:2800`. The consequence was not intended: **once a cycle is decided not-conceptive, every mating in
that cycle is refused.** Her 0.9640 lost a single coin flip and stays lost for the whole cycle.

**SO THE HEADLINE NUMBER WAS MEANINGLESS.** "932 matings, 104 in the fertile window" (entry 373) counts the same
opportunity over and over. The real currency is **distinct (female, cycle) pairs** - one ovulation, one chance -
and a run with 267 window-matings may hold only a handful. A measurement counting the distinct pairs is in flight.
**This also means the 34-vs-1 arithmetic in entry 373 was wrong**: it multiplied cycles by matings as if each
mating were an independent trial, which `conceptive()` guarantees it is not. The biology of one chance per cycle
is right; the bookkeeping that reported it was not.

**CORRECTION, mine, from this same run.** I said in entry 377's predecessor that `tick` includes the 365-day
spinup and so cycle numbers start near 1233. **It does not** - the engine printed `cycle#10` three simulated days
in. The spinup does not advance the mating clock. Nothing rests on it (the hash tests 19.9% in both ranges), but
it was stated as fact and was not checked.

**WHAT IS STILL OPEN.** Whether the number of distinct female-cycles is itself too low. Two to four females of
six mature ever mate at all, and that - not the mating rate - is what bounds births. If the distinct-pair count
comes back near 20 with 0 conceptive, the hash is unlucky on this seed and more seeds are needed; if it comes
back near 2, the band is mating in almost no distinct cycles and the question becomes why so few females breed.

## THE ANSWER: there is no reproduction bug. The band gets TWO chances a decade. (25 Dec 2026, entry 378)

Measured, seed 11, 20 simulated days = 6.7 hominin years:

```
matings inside the fertile window        : 267
DISTINCT (female, cycle) pairs among them:   2   <- the real number of chances at a child
matings per chance                       : 133.5
of those chances, conceptive             :   0   (expected about 0.4 at 20%)
```

**Zero births is exactly what the model predicts.** Two chances at 20% gives an expectation of 0.4 conceptions.
Observing none is the ordinary outcome, not a fault. Everything hunted since entry 340 - the gestation figure,
the female cooldown, the energy gate, the hash, the male wait, the timing of matings in the cycle - **is working
as designed. The reproduction code is not broken.** Four separate diagnoses of mine (373's arithmetic, 374's
swelling, and the cooldown and hash suspicions) are now all withdrawn.

**THE REAL CONSTRAINT IS UPSTREAM.** A mature female has about 67 fertile windows in this run and used ONE. She
never conceived, so no nursing cooldown applies; 133 matings piled into the single window she did use, which shows
the males are willing and present. Something outside reproduction keeps her out of the other 66. `a.rd`
(`sim.js:69`) also demands `a.e > 45` and `a.w > 40` - **a hungry or thirsty female is never ready to mate** - and
this project has known for weeks that its hominins die of thirst and hunger. A diagnostic counting which of the
five conditions fails, and how often, is in flight.

**IF THAT CONFIRMS IT**, the standing instruction is already right: stabilise the population - food and water -
before anything else. Births are not a reproduction problem to be fixed in `sim.js`; they are the first visible
symptom of a valley its hominins cannot yet live in. **And it argues strongly against ever raising `conceive`
above 0.2 to force births: the parameter is sourced to wild chimpanzee cycles-to-conception (Gombe 4.7,
Kanyawara, Mahale 8.9, Tai 12-19 cycles - Deschner & Boesch 2007) and is not the thing that is wrong.**

**WHAT TO BUILD, AND IT IS A MEASUREMENT, NOT A FEATURE.** The engine reports head counts and mating counts, both
of which misled this investigation for weeks. It should report **distinct female-cycles per year** - the true
count of chances at a child - beside births. Falconer's ch. 20 fig 20.1 decomposes fitness exactly this way
(offspring born x quality weaned, with litter size, viability and maternal behaviour beneath) and Stearns 1.2 is
blunt that "selection acts directly via reproductive success and only indirectly via survival". **A world that
cannot count its chances at a child cannot be said to model reproduction at all.**

## THE SUITE NEVER TESTS A BIRTH IN THE WORLD WE ACTUALLY RUN (25 Dec 2026, entry 379)

Found by asking what 251 passing tests prove about survival and births. **They prove almost nothing about either.**

Of 59 test files, 15 tests name a birth or a death, and all but two test a MECHANISM given a birth (the baby's
brain grows, gestation runs its full term, a newborn misses what it sees) rather than whether a birth happens.
The two outcome tests are `'nobody is quietly starving a month in'` and `'ready adults are drawn to mate:
conception comes sooner with the inborn pull'`.

**THE SECOND ONE IS THE ONLY TEST IN THE PROJECT THAT PROVES A CONCEPTION HAPPENS, AND IT SWITCHES THE CYCLE OFF:**

```js
E.reset({ predators: 0, people: 60, lust, cycle: false });
for (const a of ad) if (!a.preg) Object.assign(a, { cd: 0, e: 95, w: 95 });   // every step
```

60 people not 25, no predators, energy and water force-fed to 95 every step, cooldowns cleared - and `cycle: false`,
which makes `ovulating()` return true unconditionally (`!(SOC.cycle && a.sp === 0)`). Its own comment is honest
about why: "with the cycle on (since entry 44) whether a woman conceives within one day depends mostly on her
cycle, which hides the pull's effect." Fair for testing the pull. **But it means no test has ever checked that a
child is born with the cycle ON, which is how every real run is configured** (`SOC.cycle = cfg.cycle !== false`,
on by default since 12 Nov 2026). **A green suite is compatible with a world where no child is ever born, and
that is exactly the world we have.**

**A CLAIM NOW IN DOUBT.** `world.js:218` says the cycle is "on by default since 12 Nov 2026: with mating fixed it
costs about 17% of births, as waiting for fertile days should". Entry 378 measured **2 distinct chances at a child
in 6.7 hominin years**. A 17% cost and a near-total cost cannot both be true. Either the 17% was measured before
some later change, or under a configuration like this test's, or it is wrong. **It is a sourced-sounding number
sitting in the engine with nothing currently supporting it: it needs re-measuring or removing.**

**WHAT TO BUILD** (this is the test the project is missing, and entry 378 asked for the same measurement):
- a test that FAILS when no child is born over a run in the real configuration - cycle on, no force-feeding;
- a test that FAILS when the band gets too few distinct female-cycles, the true count of chances at a child;
- both on several seeds, since one band's few women are too few to show anything reliably - a caution the existing
  test already states and acts on, averaging over four seeds.

## THE ONE-YEAR RUN: extinct at 91.6 hominin years, never one conception (25 Dec 2026, entry 380)

Prediction written first (`docs/design/prediction-one-year.txt`). Seed 11, real-world preset, valley,
365 simulated days asked for = 121 hominin years.

```
day   0 (hominin year  0): 25 alive       day 150 (year 50): 3 alive
day  30 (hominin year 10): 15 alive       day 180 (year 60): 3 alive
day  60 (hominin year 20):  9 alive       day 210 (year 70): 1 alive
day  90 (hominin year 30):  4 alive       day 270 (year 90): 1 alive
day 120 (hominin year 40):  3 alive       EXTINCT at day 274 = 91.6 hominin years

conceptions 0        matings 901        distinct females that mated 4
```

**MY PREDICTION WAS WRONG.** I predicted about 7 conceptions over the year, reasoning from entry 378's rate
of 0.30 chances a year. **Zero.** The reason is the one the prediction named as the failure case: the band
collapses first - 22 of 25 dead by hominin year 30 - so the mature females that rate assumed were never there
to use their cycles. **The run therefore CANNOT answer whether conception works, and must not be read as
evidence that it does not.** It answers a different and more urgent question.

**901 MATINGS AND NOT ONE CHILD IN 91.6 YEARS.** Four females mated at all, out of twelve founders. This is
entry 377's point in its sharpest form: matings are not chances, and 901 of them bought nothing.

**THE REAL RESULT IS THE DYING, AND IT IS FAST.** Twelve of 25 gone in ten hominin years, 22 of 25 in thirty.
A band losing its members this fast cannot be rescued by any change to reproduction: even a perfect fertile
window needs two adults alive at once. **This vindicates the standing instruction - stabilise the population
before anything else - and retires reproduction as the thing to work on.**

**A DEFECT IN MY OWN MEASUREMENT, recorded so it is fixed before the next run.** The script reported
`deaths: 0`, which is plainly false after 25 hominins died. It read `a.death || a.dcause` on `state().ag`,
and neither field exists or dead agents do not stay in that list. **So this run produced no causes of death -
the single most useful number it could have given - and the next run must take the causes from wherever the
engine really records them.** No conclusion about thirst or hunger can be drawn from this run.

## SEXUAL COERCION: real, missing, and it needs two mechanisms we do not have (25 Dec 2026, entry 381)

Raised by the owner, who is right on the principle: it is real, and CLAUDE.md says factual reality first -
leaving out something real is the owner's call, and they have made it. Verified before building, as required.

**WHAT THE EVIDENCE ACTUALLY SUPPORTS - and it is NOT forced copulation.**
- Muller, Kahlenberg, Emery Thompson & Wrangham (Kanyawara, Uganda; 10 years of data): male aggression is
  directed at the most fecund females and tracks higher male mating success, at a cost to the females. Sexual
  coercion is the probable primary function of male aggression against females.
- Muller et al. 2011: restrictive female mating around ovulation, long read as female CHOICE, may instead be
  coercive mate-guarding. Male aggression must be accounted for before any mating preference is inferred.
- **Feldblum et al. 2014 (Gombe), genetic paternity - the key result and a counter-intuitive one:** aggression
  toward SWOLLEN females raised copulation frequency but **did not predict paternity**. What predicted paternity
  was aggression by high-ranking males toward females during their **NON-swollen** periods. First genetic
  evidence of sexual coercion as an adaptive strategy in a social mammal.
- **Forced copulation itself is uncommon**: direct coercion is usually unnecessary because female chimpanzees
  rarely resist copulation attempts. So a per-mating "override her readiness" rule would be the WRONG model -
  it would encode the rare form and miss the one with paternity evidence behind it.

**WHY IT WILL NOT FIX THE BIRTH PROBLEM, and must not be sold as a fix.** Our blocker was never female refusal:
she is ready 17.4% of steps and hunger and thirst block 3.0% and 1.8%. Entry 377 showed matings are not chances;
distinct female-cycles are. Coercion adds matings. **It is a realism debt to pay, not a cure for entry 380.**

**WHAT IT NEEDS, none of which exists** (checked, not assumed - the engine's only `rank` hits are food-ranking and
"dominant large mammals", and `--confront` is a hominin going at a PREDATOR, not at another hominin):
1. **a dominance rank among males** - Feldblum's result is specifically about high-ranking males;
2. **hominin-on-hominin aggression**, with its cost to the victim;
3. **memory of who pressed whom, over months**, since the paternity signal is long-term aggression outside her
   swelling, not an act at the moment of mating.
Each goes in as a switch, off by default, testable at both ends, per the project's rules. **Three mechanisms,
and the third needs a months-long social memory the engine has no equivalent of.**

## NEXT, AND BEFORE ANYTHING ELSE: measure the deaths properly (25 Dec 2026, entry 383)

The owner's call, and it is the right one: **two measurements, one run.** Entry 380's run produced no causes of
death at all because the counter I wrote read fields that do not exist, so every claim about why the band dies -
mine, and both of the owner's other assistants' - is still unsupported.

**1. CAUSE OF DEATH, WITH ENERGY AND WATER AT THE MOMENT OF DEATH.** Find where the engine really records a death
(not `a.death` or `a.dcause` on `state().ag`, which do not exist) and report cause x hominin-year, plus age at
death. **The energy and water at death are the sharp part of this**: if they die with full stores, starvation and
thirst are ruled out in one number instead of being argued about. Credit where due - that refinement came from the
owner's other assistant, not from me.

**2. COUNT BLOCKED CYCLES, NOT BLOCKED STEPS. I MEASURED THE WRONG UNIT.** Entry 378's "ready 17.4% of steps,
hunger 3.0%, thirst 1.8%" answers a question nobody asked. **A female can be ready 17.4% of the time and still
miss nearly every fertile window, because the window is under 4 steps long and readiness scattered across the
other 24 is worth nothing.** The unit of opportunity is the CYCLE. For every mature female, count her fertile
windows and how many were lost to each cause - asleep, hungry, thirsty, on cooldown, no ready male in reach -
and how many ended in conception. That is the pipeline entry 378 should have measured and did not.

**The denominator chain to report** (mature females -> cycling -> ovulating cycles -> a mating in the window ->
conceptions -> carried to term -> infants surviving), so the six biologically different failure modes stop being
confused for one another.

## AGENT ORDER IS A HIDDEN, PERMANENT ADVANTAGE (25 Dec 2026, entry 384)

Found by the owner's other assistant, verified here. **The best finding of the day and neither I nor this project
had noticed it.**

`sim.js:64` builds the spatial grid `G` by walking `ag`, then every later loop walks `ag` again in the same order,
acting on a world that earlier agents have already changed. **And `ag` is never sorted or shuffled**: it is only
ever `filter`ed (`creatures.js:392`, `openvalley.js:204`, `preymap.js:154`, `sim.js:2262`), which preserves
relative order, and newcomers are `push`ed to the end (`creatures.js:340`, `:417`, `sim.js:2336`).

**So processing order is creation order, for life.** The first-created founder eats, drinks and mates before the
others on every step it ever lives. Two hungry hominins on one patch of food are not competing: the one with the
lower index always wins. Its discoverer put the objection exactly right - this **might** be a fair competition
rule, "but it should be intentional rather than an accidental consequence of array ordering". Nobody chose it.

**Worth testing against today's puzzle**: only 4 of 12 founder females ever mated (entry 380). If the four are
systematically the low-index ones, order bias is doing work we have been attributing to biology. Against that,
the autopsy's repeat conceiver was id 21, not a low id - so this is a hypothesis to measure, not a conclusion.

**The fix is a two-phase step** - every agent reads one snapshot and chooses, then all actions resolve together
with stated rules for conflicts - which is a real change to the engine's core and must not be attempted while the
population question is open. **Record, measure the bias first, then decide.**

## FALCONER CH. 14: inbreeding hits fertility and viability FIRST, and we model none of it (25 Dec 2026, entry 385)

Read while the suite ran, costing nothing. **The direction of this one is counter-intuitive and must not be lost:
the missing mechanism would make survival WORSE, not better.**

**WHAT FALCONER SAYS** (ch. 14, inbreeding depression): "inbreeding tends to reduce fitness. Thus, characters that
form an important component of fitness, such as **litter size or lactation** in mammals, show a reduction on
inbreeding; whereas characters that are not closely connected with fitness show little or no change. In Drosophila,
for example, bristle number and body weight do not change (Kidwell and Kidwell, 1966) but **fertility and viability
do** (Tantawy and Reeve, 1956)."

Put beside ch. 20 ("characters closely connected with fitness tend to have LOW heritabilities and to be severely
affected by inbreeding depression", Roff & Mousseau 1987) it gives one rule with two edges: **fitness traits are
the slowest to respond to selection AND the first to be damaged by inbreeding.** Both edges cut against a band of 25.

**WHAT GENESIS HAS: nothing.** Checked, not assumed - `grep` for inbreed/inbred/kinship/relatedness/consanguin
across `src/*.js` returns **0 files**, and there is no check anywhere on who mates with whom. **Brothers mate with
sisters and fathers with daughters, freely, and no depression is applied.** `bondOf` picks the strongest bond among
neighbours of the right sex, and kin are exactly who a young hominin is most bonded to.

**SO OUR 25-FOUNDER BAND IS FLATTERED, NOT PUNISHED.** This is NOT a cause of entry 380's extinction - a missing
penalty cannot kill anyone. It means the opposite: the real band would do **worse** than ours, and the gap between
our valley and the real world is wider than the extinction already suggests. Anyone tempted to read "they died even
without inbreeding" as reassurance has it backwards.

**WHAT TO BUILD, AND IN WHICH ORDER** (not now - entry 383's measurements come first):
1. **Track kinship.** `mom` and `dad` are already on every animal, so the inbreeding coefficient F is computable
   from the pedigree the world already keeps. Nothing new needs inventing.
2. **Apply depression to fitness traits only**, per ch. 14 - fertility and viability, not body size or brain size.
   Falconer's table gives the magnitude per 10% rise in F, and it must be read from the table rather than guessed.
3. **Do not add an incest taboo.** Avoidance of close kin is real in chimpanzees (females transfer between
   communities at maturity), but that is DISPERSAL, which this world also lacks - the honest fix is immigration,
   which Falconer ch. 4 says needs only one migrant every other generation to prevent most differentiation.
   **A taboo would be a rule wearing a law's clothes; dispersal is the cause that produces the same result.**

## PATCHY RAIN: the feature works, the books are out by 0.14%, and that is unexplained (25 Dec 2026, entry 386)

The agent building this was stopped mid-sentence when the laptop overheated, so its four tests had never run once.
Finished here.

**THE FEATURE IS REAL AND VERIFIED**, measured with the switch off and on over 30 simulated days:

| | off | on |
|---|---|---|
| `used('patchyRain')` fired | 0 | **37,920** |
| total rain | 561,560 | **561,560** |
| average wettest square | 0.0061 | **0.0136** |

and its own test reports **27.2% of the valley under a cell at a time** against a setting of 0.27.

**A CORRECTION OF MINE.** I first measured only the TOTAL rain, found it identical, and reported that the feature
did nothing. **That was wrong: preserving the total is the whole point** - the area-average is the station record
and is not ours to change. The feature redistributes within it. Measuring the total to test a redistribution was a
bad diagnostic, and the fifth wrong call I made in this session.

**THE TESTS: 3 of 5 now pass (was 0 of 4).** They failed because `pair()` sets `spinupDays: 0`, which starts the
clock at the top of the station record, and the record opens on a dry spell - six rainless days in East Africa is
nothing unusual, so there was no rain to judge. Fixed by winding BOTH worlds forward in lockstep until the record
rains, which weakens no assertion: the two advance by the same number of steps, so their averages must still agree.

**TWO FAILURES REMAIN.**
1. **`the area-average moved: worst relative error 0.0014` - A REAL LEAK, CAUSE NOT FOUND.** The test demands
   1e-9 and gets 0.14%, which is far above floating-point noise. **This breaks "nothing is created and nothing is
   destroyed".** The redistribution arithmetic is provably exact - `SRK = n / sum` makes both totals `VRAIN x n`,
   and `RAIN[i] = r` with nothing downstream - so the leak is NOT in the field. A suspicion, recorded as a
   suspicion and not as a finding: patchy lightning calls `rnd()` up to 64 times per strike (`weather.js:326`), so
   the two worlds draw different random numbers and may have diverged for real, in which case the test's premise
   that they can be compared step for step is what is wrong, not the rain. **Measure before believing that.**
2. **`too few strikes to say anything: 0`** - no lightning in the sampled window, the same sampling problem as
   above rather than a fault in the mechanism.

**NOT TO BE MERGED until the 0.14% is explained.** A feature that quietly moves the station record is worse than
no feature, and this project's rule is that the books must balance.

## ANSWERED: PREDATORS KILL THEM, NOT HUNGER OR THIRST (25 Dec 2026, entry 387)

Entry 383's measurement, done. Seed 11, real-world preset, valley, to extinction at hominin year 91.6.

```
killed by a predator  11   44%        average energy at death : 44.2  (hungry, <=45: 44%)
hunger                 8   32%        average water  at death : 71.7  (thirsty, <=40: 20%)
thirst                 5   20%        DIED WITH FULL STORES   : 40%
its wounds             1    4%
TOTAL                 25
```

**PREDATION AND WOUNDS ARE 48% OF ALL DEATHS**, and the two measurements agree independently: 40% died with both
stores full, which is the same population as the predator kills. **Thirst kills a fifth and they die at an average
water of 71.7, far above the thirst line of 40.** Hunger is a third.

**THIS OVERTURNS THE DAY'S WHOLE ASSUMPTION.** Three separate diagnoses - mine, and both of the owner's other
assistants' - argued about food and water. Entry 378 measured hunger blocking 3.0% of a female's readiness and
thirst 1.8% and still concluded the ecology of food and water was the constraint. **The biggest killer is being
eaten, and nobody was looking at it.** The predator work (`--real-dens`, the three monkeys as alternative prey,
`--confront`, `look-walking` which the backlog notes gives predators an advantage hominins gain nothing from) is
now the first place to look, not the plants and the water.

**HOW I FOUND IT, AND HOW I MISSED IT TWICE.** `state().deaths` is a tally by species and cause, and **CLAUDE.md
says in plain words: "Trace causes of death (`state().deaths`) before tuning."** Entry 380 reported "deaths: 0"
because I invented `a.death` and `a.dcause` on `state().ag` instead of reading the instructions. Then this run
reported none again because the key is **`Person: <cause>`**, not `Hominin:`. Two runs and most of a day were lost
to not reading what the project already told me. **The hominin's species name in the deaths tally is `Person`.**

**ONE NUMBER IN MY OUTPUT IS WRONG, do not use it.** Ages at death came out as 160 to 4,860 years, median 2,091,
where a hominin lives 60. `a.age / TY` was correct in a non-valley probe earlier the same session and is wrong
here, so either age does not advance one per step in a valley or founders are initialised differently.
**The cause tally and the energy and water at death come from the engine's own counters and stand; the ages do
not.** Finding why is the next small job, because age at death is exactly what tells a predation story from a
starvation one.

## CROSS-ALARM DOUBLES SURVIVAL: 45 years to 92 (25 Dec 2026, entry 388)

The backlog asked yesterday (entry 357/679) to build cross-species danger learning and "then measure whether
predator deaths fall". It was built; nobody measured it. Measured now, seed 11, real-world preset, valley.
Prediction written first in `docs/design/prediction-cross-alarm.txt`.

```
cross-alarm  extinct(yr)  predator  hunger  thirst  wounds  used()
OFF          45.1          8         14       3       0        0
ON           91.6         11          8       5       1      261
```

**READ THE RAW COUNTS AND YOU GET IT BACKWARDS.** No child is ever born, so all 25 founders die in both arms and
**the total is fixed at 25** - a count can only move between causes, never fall. Predator deaths "rose" 8 to 11
purely because the band lived twice as long. Per year:

| per year | off | on | |
|---|---|---|---|
| predator | 0.177 | 0.120 | **-32%** |
| hunger | 0.310 | 0.087 | **-72%** |
| thirst | 0.067 | 0.055 | -18% |
| **all** | **0.554** | **0.273** | **-51%** |

**The feature halves the death rate and doubles the life of the band.** Prediction 1 (predator deaths fall) holds
per year and fails on raw counts. Prediction 2 (the band still dies out) holds: both arms end empty, so this is not
the thing that saves them. Prediction 3 is untestable as written, because the total cannot move.

**A CORRECTION TO ENTRY 387.** Its numbers (11/8/5/1, extinct 91.6) are **identical to the ON arm**: the real-world
preset already switches cross-alarm on, so "predators kill 44%" was measured in a world that already had this
feature. **Without it the top killer is HUNGER at 56% (14 of 25) and the band dies at year 45.** Both are true of
different worlds; entry 387 should have named its preset before naming a killer.

**WHY HUNGER FALLS MOST, unexplained and worth a look.** A feature about danger cuts starvation deaths by 72% per
year, far more than it cuts predation. A guess to test, not a finding: a hominin that is not fleeing or being
chased spends more of its day feeding. Measure feeding time per day in both arms before believing that.

**ONE SEED.** An effect this large needs more seeds before it is believed, and the backlog's own warning applies:
this is the same shape of result as entry 358, which was retracted when a second look showed the world had started
bone dry.

## CORRECTION: every "year" figure of 25 Dec is wrong by 122x, and it changes the answer (entry 389)

`tools/engine-api.js:91`:

```js
if (opts.yearDays) src = src.replace('TY = 288,', 'TY = ' + Math.round(96 * opts.yearDays) + ',');
```

Every runner I wrote today passed `yearDays: 365`, which sets **TY = 35,040**. I then divided steps by **288**
anyway, in each script, by hand. 35040 / 288 = 121.67 - the same "122x" this project has been calling the
two-clock discrepancy. I was reading the discrepancy back out of my own arithmetic.

**CORRECTED**

| reported | real |
|---|---|
| extinct at hominin year 91.6 (entries 380, 387, 388 ON arm) | **0.75 years** |
| extinct at hominin year 45.1 (entry 388 OFF arm) | **0.37 years** |
| "no child in 91 years" | **no child in nine months** |
| "~2 chances at a child per 6.7 years" | meaningless, built on the same error |

**THIS CHANGES THE ANSWER TO THE QUESTION THAT STARTED ALL OF THIS.** Gestation is 0.62 years. The band died at
0.75 years. **No child was born because no run was ever long enough for one** - not because the cycle is
mistimed, not because the conception hash is unlucky, not because matings miss the window. Entry 378's
"two chances at 20% gives 64% odds of zero" was arithmetic on a window length that was 122x too short.

**WHAT STILL STANDS.** Causes of death (counts, from the engine's own tally): predation 44%, hunger 32%, thirst
20% with `--cross-alarm` on; hunger 56% with it off. The cross-alarm effect as a RATIO: survival doubles
(0.37 to 0.75 years), all-cause death rate down 51%, hunger down 72% per unit time. Ratios between two arms of
one experiment are untouched by a wrong unit on both sides.

**WHAT DIES.** Every absolute year and per-year figure in entries 380, 387 and 388. Entry 383's blocked-cycle
measurement returned zero windows because its CYC/SWELL/FERT were computed from TY=288 (28.4 / 10.3 / 4.0 steps)
when the world's real values are **3,456 / 1,248 / 480 steps**. A fertile window is 480 steps long, not 4. Every
statement that the window is "under 4 steps" and therefore nearly impossible to hit is withdrawn.

**AND ONE THING IS BETTER THAN WE THOUGHT.** With `yearDays: 365` a hominin year IS the weather year: 365 days of
96 steps. **The two-clock problem does not exist in the world these runs were in.** It exists in the TY=288
default. Which of the two the project should use is now a real decision, with a real cost: one hominin year is
35,040 steps = about 56 minutes on this laptop, so a 60-year life is 56 hours and the --dream-years founders'
generation is weeks.

**HOW IT HAPPENED.** Six scripts, each with `const TY = 288` hand-typed at the top, none of them asking the
engine. `E.TY` was exposed the whole time. **A runner must read `E.TY` and `E.DAY` from the engine, never declare
them.** That is the fix, and it is the same class of error as reading `a.death` instead of `state().deaths`:
inventing a value the engine was already telling me.

## STALE GRID: real in the code, never seen in the world (25 Dec 2026, entry 390)

An outside review said predators attack through the tick-start grid `G` without revalidating distance, so a
hominin that moved away could be struck where it used to be, at any range. **The code half is true.**
`sim.js:2024` read `G[...]`, built once at `sim.js:61` before any agent moves, and the `find` predicate never
compared the prey's position with the attacker's. Fixed: the predicate now tests
`Math.abs(dxw(o.x - a.x)) <= 1 && Math.abs(o.y - a.y) <= 1`, the same wrap-aware test already used at
`sim.js:280`.

**BUT THE EFFECT IS NOT THERE.** Buggy copy against fixed engine, same seed, 120 days each:

```
BUGGY : 41 attacks in 120 days, 0 landed with the nearest possible attacker more than 3 squares away
FIXED : 73 attacks in 120 days, 0 landed with the nearest possible attacker more than 3 squares away
```

The grid is rebuilt every tick and an agent moves about a square in a step, so the staleness is bounded at
roughly one square - not "any distance". **No attack was ever observed landing out of reach.**

**THE TEST I WROTE WAS VACUOUS AND IS DELETED.** It asserted "no attack beyond 3 squares", which is true of the
BROKEN code as well, so it passed on both arms and could never have caught the thing it was written for. A test
that cannot fail is worse than no test, and this project has shipped one before. Deleted rather than weakened.
An honest test needs the predicate itself, which means the engine exposing the attack decision - not worth
building for a fault with no measured effect.

**41 vs 73 attacks is NOT a finding.** Adding a condition changes the random stream, so the two worlds diverged
into different histories. Nothing may be read into the difference.

**THE FIX IS KEPT**, as correctness only: it enforces an invariant the code plainly intended, for two
comparisons. **No claim is made that it changes any death.** The review's three follow-ups (which predator
species, detection and defence, predator density) are unaffected by it and still stand on their own.

**STILL UNCHECKED from the same review:** whether mating, carrying and pack hunting also read stale positions.
Those were not examined.

## THERE IS NO ATTRACTION: a mate is chosen by bond alone (25 Dec 2026, the owner, entry 391)

The owner, in plain words: *"dont they feel attraction or somethin, i wont goto an old man just to hit"*. Checked,
and it holds. `sim.js:2957`:

```js
function mateWeight(p, q) {
  const w = bondOf(p, q);
  if (!SOC.coerce || !SOC.coercePat || p.sp !== 0 || p.sex === q.sex) return w;   // the only other term, off by default
```

**Bond is the whole of it.** Not age, not condition, not health, not size, not rank (unless `--coercion` is on,
which it is not by default). A bond is built by time spent together, so a female goes to whoever she has been
NEAR most - her mother's kin, or whoever loiters beside her. **A frail old man she grew up with outranks a healthy
young stranger.** The one defence is that readiness carries a hard `fertileAge` cutoff, so the very old are not
eligible at all; but among the eligible there is no preference of any kind.

**THIS IS THE SAME HOLE AS ENTRY 385.** Real female primates choose, and part of what they choose is
*unfamiliarity* - the reared-together aversion that makes kin unattractive without anyone understanding kinship.
Our bond rule does the exact opposite: it steers her toward the people she grew up with. So "no incest avoidance"
and "no mate choice" are not two gaps but one, and a single mechanism - preference weighted against familiarity -
would close both.

**IT PROBABLY DOES NOT EXPLAIN THE MISSING BIRTHS** (901 matings happened regardless), **but it may explain their
SHAPE.** Entry 380's one-year run: **901 matings among only 4 distinct females, out of about 12 mature ones.**
Eight women never took part at all. Bond-only choice concentrating the same few pairings is a candidate for that,
and it is testable: count matings per female against her bond ranking.

**NOT TO BE BUILT YET.** The owner's instruction is babies first: *"we will add it next, but we need to make them
baibies rn"*. Registered here so it is not lost.

## THE PREMISE WAS FALSE: 48 CHILDREN ARE BORN (25 Dec 2026, entry 392)

Counted by identity, not by a counter - every hominin id ever seen alive in one 365-day run, seed 11,
real-world preset, valley:

```
founders                 : 25
hominins EVER seen alive : 73
children born            : 48
pregnancies EVER started : 48      <- matches the births exactly, so these are births, not arrivals
highest population       : 31
```

**"No child has ever been born" is wrong, and has been wrong since 14 Nov 2026.** Reproduction works close to
design: entry 383's pipeline counted **304 real chances** (a fertile window she was ready for with a mature male
in reach) which predicts **~60 children at a 20% conception chance**. Forty-eight were born. That is agreement,
not failure.

**WHERE THE FALSE PREMISE CAME FROM.** `sim.js:1678` carries this project's own warning, written at entry 340:

> *"The counter above read `M.conceived = (M.conceived || 0) + 0`, so it added nothing and every run this
> diagnostic has ever been asked reported 'conceived: 0' however many children were on the way."*

Entry 380's "0 conceptions, 901 matings" is that counter. **I quoted it all day without checking which counter
produced it**, and built entry 378 ("THE ANSWER: two chances at 20% gives 64% odds of zero") on top of it. Entry
378 is **WITHDRAWN**. So is the memory note recording it as answered.

**THE REAL FAULT IS THE OPPOSITE ONE.** The population peaks at **31** and then falls to extinction. Children are
born and do not survive. Every measurement today - the death causes, cross-alarm, the blocked cycles - was aimed
at the wrong half of the problem. The question is not why they do not breed. **It is why 48 children leave a
population of 31.**

**WHAT TO MEASURE NEXT, and it is a short list now.** Age at death for the 48, separately from the founders;
cause of death by age; how many reach weaning; how many reach `smat` (14 years). The death tally already
distinguishes causes and `state().deaths` works - it was only ever my filter that was broken.

**THE LESSON, and it is the same one four times today.** `a.death` did not exist. The deaths key is `Person:`,
not `Hominin:`. `a.h` is the brain's hidden state, not health. `TY` was 288 in one engine and 35,040 in another.
And "conceived: 0" came from a counter the codebase had already documented as broken. **Every one of these was a
value I assumed instead of reading, and each produced a confident zero that looked like a finding.** Count by
identity, not by counters: ids are the engine's own truth and cannot silently add nothing.

## THE REAL TARGET FOR CHILD SURVIVAL, which we have never had (25 Dec 2026, the owner, entry 394)

The owner asked the question that gives us a measuring stick: *"then how the apes even today are alive, what
measures they took years back"*. Researched, and the answer reframes the whole problem.

**WILD CHIMPANZEE MORTALITY IN THE FIRST YEAR, by site:** Kibale 5%, Kanyawara 11%, Tai 11%, Ngogo 15%,
Gombe 21%, Mahale 28%. **Pooled across wild populations: 17 +/- 7% in the first year, and 39 +/- 11% by age five.**
Kanyawara life expectancy at birth is almost 20 years, and overall mortality there is significantly lower than at
Gombe, Tai and Mahale.

**SO LOSING CHILDREN IS NOT THE FAULT. Real apes lose nearly FOUR IN TEN before age five and persist.** What
carries them is the other end of life: a female breeds for about thirty years, so she gets five or six chances
rather than one or two, and those who survive childhood live to forty or fifty.

**THIS IS THE VALIDATION TARGET, and the review asked for exactly this** ("establish quantitative targets from
appropriate primate and ecological evidence"; `REVIEW-AND-READING-DEBT.md` lists "validation targets not checked
automatically against real data" as OPEN). Written down BEFORE the measurement, so the run cannot be fitted to it:

```
died in the first year  : target 17% (range 5-28% across real sites)
died by age five        : target 39% (+/- 11%)
life expectancy at birth : target ~20 years (Kanyawara)
reached sexual maturity : implied ~50-60% of those born
```

**WHAT THE RUN DECIDES.** If our child loss is near 39% by five, children are NOT the problem and the fault is
adult lifespan and the length of a female's breeding life. If it is near 95%, infants are the problem and we now
know by how much. Either way the question stops being "are too many dying" and becomes a number against a number.

**Source:** pooled wild-population figures and the site-by-site first-year rates, via the Kanyawara mortality
work (Muller & Wrangham, J Hum Evol 2014) and Gurven & Gomes 2017 on mortality and life span; Gombe's older
Goodall-era figures run higher (27.3% in the first year, 38.2% by five) and are consistent with the pooled range.

## ANSWERED: THE CHILDREN ARE FINE. ADULTS ARE KILLED HALFWAY THROUGH LIFE (26 Dec 2026, entry 395)

Entry 394's target was written before this run. Seed 11, real-world preset, valley, 365 days = 121 hominin years.

```
founders 25   children born 48   children that died 46

                        ours        real wild chimpanzees (entry 394)
died before age 1        2%         17%  (5-28%)
died before age 5       10%         39%  (+/-11%)
reached maturity (14)   69%         ~50-60%
```

**THE CHILDREN SURVIVE BETTER THAN REAL APES, at every stage.** Child survival is not the fault and never was.
Nor is the length of life as configured: `lf` is **46.6 years**, maturity 14.0, `fertMax` 50, giving a female
**32.6 breeding years** against the real 30. Those settings are right.

**WHAT IS WRONG IS THAT THEY DO NOT LIVE TO USE THEM. Median age at death: 25.5 years, against a lifespan of
46.6.** They are killed at about half their natural life.

```
killed by a predator  24  34%
hunger                22  31%
old age               20  28%
illness                3   4%
wounds / thirst        2   2%
```

**65% die before old age.** A female who should breed from 14 to 46 dies around 25, so she uses roughly a third
of her breeding life. That roughly halves her children, and that is what takes the band below replacement: 48
children, a peak of 31, then extinction.

**A CORRECTION MADE IN THE SAME HOUR.** On first reading this output I said "they die of old age at 25, the
lifespan is too short". Wrong: 25.5 is the MEDIAN AGE AT DEATH of children who died, and the lifespan is 46.6.
The 20 old-age deaths are the ones who got through. Checked by reading `lf`, `smat` and `fertMax` off the engine
before saying anything further.

**SO THE WORK GOES BACK TO PREDATION AND FOOD**, which entry 387 pointed at, but now as the measured bottleneck
rather than a guess - and with reproduction, gestation, the cycle, conception and child survival all cleared.
**Two features built for exactly this are off by default:** `--cross-alarm`, measured in entry 388 to halve the
death rate, and `--confront`, which lets a hominin go at a predator with help from those beside it. Neither is a
gift if the run that uses them says so; the question is what the band looks like with its defences switched on.

**NEXT:** causes of death split by age (adults apart from children), and the same run with `--cross-alarm` and
`--confront` on, against the same seed. Entry 394's targets stand for the children and are now met.

## THE 0.14% RAIN LEAK, FOUND: SRK is normalised against a sum the field does not hold (26 Dec 2026, entry 396)

Entry 386 recorded this as "cause not found" and wrongly suspected the test. **The test was right throughout.**
Reproduced at seed 3: worst relative error **1.439174e-3 at raining step 94**, matching the test's figure to
seven digits.

**WHAT IS TRUE, measured, not reasoned:** at the bad step both worlds draw the SAME `VRAIN`
(1.2301168804e-5, logged from inside an instrumented copy), the field is built and applied exactly once, and the
field's own normalisation checks out - `mean * SRK = 1.000000000000`.

**WHERE IT GOES WRONG.** The delivered rain holds exactly two values, as designed:

```
dry  6.6892508e-6  x 34962      ratio dry/wet = 0.24400 = stormBg, correct
wet  2.7414962e-5  x 13038      48,000 squares in total, none missing
```

Those counts give a true field sum of **21,568.73**. The `sum` that `SRK = n / sum` was computed from was
**21,537.73** - short by **31.0**, which is about **41 squares**. And
`2.228646906 / 2.22544 = 1.001440`, **exactly the observed error**.

**So `SRK` is normalised against a sum that is not the sum of the field it is then applied to.** Too much rain
when the stored sum runs low, too little when it runs high - which is why entry 386 saw the error in both
directions and could not read it as a leak.

**WHAT IS RULED OUT, each checked:** the rain loop covers all n squares with no `continue` and writes every one;
`RAIN` is written in exactly one place (`weather.js:388`); all four factors of `VRAIN` are deterministic
(record by tick, a settings scale, a cached constant, the orbital cycle); the field is built once per step;
float32 rounding is ~1e-8, four orders too small; and no code writes `SRAIN` after `stormRainField` returns.

**WHAT I HAVE NOT FOUND:** which 41 squares, and why the accumulated `sum` disagrees with the stored field when
the accumulation reads the values back out of the store on purpose (`weather.js:293`, with a comment saying so).
That is the next person's starting point, and it is a narrow one.

**TWO WRONG CALLS OF MINE ON THIS ONE DEFECT, both withdrawn.** First: "patchy rain does nothing" - measured only
the total, which the feature preserves BY DESIGN. Second: "the test is wrong, the worst error is 4e-8" - my probe
was broken by a `sed` edit that stopped its loop after two steps, so it never reached step 94. **The test said
the area-average moves, and the area-average moves.**

**STILL NOT TO BE MERGED.** This is the only thing holding back attraction (393), the stale-grid fix (390), both
Codex branches, and entries 386-396. If it is not worth another night, the honest alternative is to mark these
two tests as known failures WITH THE MEASURED SIZE AND CAUSE RECORDED HERE, release the rest, and return to it -
not to loosen the tolerance, which would hide a real 0.14% behind a number chosen to pass.

## treeMin is NOT the main reason they sleep on the ground - prediction falsified (26 Dec 2026, entry 397)

Prediction written first: `docs/design/prediction-tree-min.txt`. Honest clock (`yearDays: 365`), seed 11, 60 days
(0.16 hominin years), real-world preset, 25 people.

```
tree-min   valley climbable   nights up a tree   alive at end   deaths   causes
  0.4           3.0%               9.2%            15 of 25       10     predator 3, hunger 6, thirst 1
  0.1          99.0%              23.4%             9 of 25       16     predator 2, hunger 11, thirst 2, wounds 1
  0.05         99.1%              23.4%             9 of 25       16     (identical to 0.1)
```

**Prediction 1 FAILED:** I said nights up a tree would pass 60% at 0.1. They reached 23.4%. With 99% of the valley
climbable they still sleep on the ground three nights in four. So the threshold was a small part, not the cause.
My own falsification line applies: "nights up a tree stay low at 0.1 - then nestPull or the climb action is the
blocker, not the threshold."
**Prediction 4 held:** 0.05 is identical to 0.1.
**Prediction 2 (predator deaths fall):** 3 to 2 - too few deaths to read.
**Not predicted, and against the fix:** deaths rose 10 to 16, hunger 6 to 11. One seed, small counts, so not proven,
but the direction is plain. A suspect, unchecked: the dusk pull to climb (`sim.js:738`, `RF[A_CLIMB] += 2*k*nestPull`)
now fires on 99% of squares and may take time or energy from eating.
**Prediction 3 (median age at death) unreadable:** the runner reported "none died" beside 10-16 deaths - dead
agents are not kept in `state().ag`. A runner bug, not an engine one; age at death must come from elsewhere.

**treeMin stays 0.4. Nothing in the engine changed.** Next: read why an ape standing under a climbable tree at
dusk does not climb (the brain's choice against the reflex, falling asleep first, or `act < 8` taking it down),
and why climbing would cost them food.

## Nesting at dusk, `--dusk-nest` (26 Dec 2026, entry 398) - built, off by default, first run pending

The owner, after entry 397: "when its starts to get dark, animals goes in their hiding, not eating, cuz then eating<survival.
why our hominins are not climbing trees?" Read in the code: the only pull up a tree was TIREDNESS (`a.sl > 0.45`), only a nudge,
outranked by the hunger reflex, and a worn-out ape fell asleep where it stood (`sim.js`, `a.sl >= 1 -> A_SLEEP`).

**Evidence.** Fongoli, Senegal: nest building starts on average 27 min after sunset (53 min before to 195 min after); Goodall 1962:
usually just before sunset; building takes 5-10 min; savanna chimpanzees nest up trees nightly as an anti-predator adaptation
(Pruetz et al. 2008, Am J Primatol 70(4):393-401, doi 10.1002/ajp.20508, citation checked).

**Built** (`LAWS.nest`: leadMin 60 [0-120], pull 3.3 [1.65-6.6, ASSUMPTION], hungerYield 1 [0-1]): the urge rises over the hour before
sunset and is full till sunrise (curve printed at 0, 60 and 120 and read); it pulls an ape up the tree it stands under, or toward tree
cover; the hunger-first boost to eating gives way after dark except for a starving body (energy < 20, the --need-wakes line); an ape
about to drop off under a climbable tree climbs first; once up at night it stays unless hurt, starving or parched. `used()`: duskNest,
duskNestClimb, duskNestStay. Page: the creature panel says "dusk is falling: it wants to climb this tree for the night" and "keeping
its nest for the night"; the log marks the first nest of the light.

**Fixed on the way:** `withLawValues` (tools/engine.js) matched only `key: v(value,` on one line, so laws written over two lines -
all of `attract` and `nest` - could not be run at their ends (fixed: whitespace allowed). `ui/app.js:87` said "no tree here" by a
hard-coded 0.4 instead of `SOC.treeMin` (fixed). Patchy rain, attraction and nesting were missing from
`tests/features-really-run.test.js` (added; all three leave their mark). Attraction tests now use the real year.

**Not yet decided, flagged:** whether this belongs in the real-world preset. It is kept OUT until measured, because a preset switch
silently turns on in a control arm that only says `--real-world` (cross-alarm caught me three times).

## A setting name nobody knew was ignored in silence - every "real world" run of mine was the default world (26 Dec 2026, entry 399)

`X.fromArgs` looped over the names it knew and never looked at the rest. My runners asked for the real world as
`{ 'real-world': true }`, a name that does not exist; the tool ignored it and gave the plain default world, with all 121
preset settings missing. Measured: `fromArgs({'real-world': true})` and `fromArgs({})` differed in **0** settings.
**So entry 397 (and the nests probe before it) ran the DEFAULT world, not the real one.** Its finding - lowering treeMin
alone does not get them up trees - stands for that world; it was never measured in the real one. The right way is
`{ ...require('./tools/real-world').ON }`, as the year runs of entries 331-353 do.
**Fixed:** `fromArgs` now refuses any name that is not a setting (the four run-only names `seeds`, `workers`, `worker`, `out`
excepted), and says how to ask for the real world. Test: `tests/settings-names.test.js`. Making it strict at once found three
more names in the TESTS that had never existed in all of git history - `dig-act` (effort, features-really-run),
`water-memory` (water-camp, features-really-run) and `berry-pull` (poison) - so those tests had never had those settings
applied. `water-memory` was corrected to the real `water-mem-days` (what the tests meant); the other two match no setting
and were removed.

## Only true instincts are born in: --founders-know (26 Dec 2026, entry 400) - on in the real world

The owner: "i dont want things that are not insticts built it to be handed to kids born ... only founders should have the
pull towards the cave, the kids will be the real experiment." Asked earlier the same day what the labels exception meant, they
chose: the founders come knowing; everyone born in the world learns from raw senses.
**Senses.** `--learned-eyes` (entry 312) already did this - founders keep the labelled view, children see raw - and it was in
the preset. But the preset ALSO set `--retina`, which takes labels from everyone, founders too, and it won
(`senses.js:361`, `RETINA || a.raw`). `--retina` is out of the preset now and labelled a test arm.
**Pulls.** One rule, written once: `knows(a)` (sim.js) is false for a hominin born in the world when `--founders-know` is on.
Gated by it: the heat pull toward cover (that shade or a cave cools you), the tired pull toward cover and up a tree, and every
piece of `--dusk-nest`. NOT gated - instincts, kept for all: felt heat itself, sleepiness rising at night, the pull toward
company and family when tired, a baby going up with its mother, hunger first.
**Fair only if they can find it:** felt heat is drive 8 (`1.5 * (cold^2 + heat^2)`), and the brain is rewarded when a drive
falls - so getting cooler teaches a child where it is cooler. Checked in `tests/founders-know.test.js`.
**Still to sort (the audit):** flight to cover when a hunter is seen (vervet alarm responses improve with age - partly
learned?), the water-camp pull (already founders-only by its own rule), whether stopping eating at dusk is instinct (diurnal
animals stop at dark: circadian) - gated with nesting for now, to be checked. Each against evidence before it moves.

## Real light: --daylight (26 Dec 2026, entry 401) - built, on in the real world

The owner: "and how do they know its dark or light or sunset" - then "do it". Before: the brain's only sense of light was
`x[IB+5] = night ? 1 : 0`, a switch at 18:00 and 06:00 every day of the year; eyes dimmed by the same switch; no twilight, moon,
season or cloud. The new dusk urge (entry 398) read the clock.
**Built** (`LAWS.light`, sim.js): light on the ground in lux. The sun's height from latitude (`latOfRow`), declination by day of year
(Cooper 1969) and hour angle; above the horizon the luminous solar constant (133.8 klx, Darula et al. 2005) through a clear sky
(airmass by Kasten & Young 1989; `clearTau` an assumption) on top of the sky's sunset light; below the horizon the measured twilight
levels in log-light (500, 2.7, 0.008, 6e-4 lux at 0, -6, -12, -18 degrees; AMS Glossary of Meteorology 2000); the moon by phase
(Krisciunas & Schaefer 1991) and height; a quarter through where it rains (Kasten & Czeplak 1980). Printed and read: sunset 17:40 on
1 January at 11 N, noon sun 56 degrees, full moon 0.23 lux at midnight, starlight at new moon, quarter moons down at midnight.
**The dusk urge now follows the light** (`nest.startLux` 8000, `nest.fullLux` 500; `nest.cloudCounts` 0.5, CONTESTED: light-driven
rest in a wild loris, Reinhardt et al. 2019, Sci Rep 9:9939; sleep before lights-off in captive macaques, Hsieh, Robinson & Fuller
2008, Sleep 31:1239-1250). Only FALLING light counts: once the sun is up in the morning the urge is gone (caught by printing the
curve - the first version pulled them up trees again at 07:00).
**With --daylight:** the brain feels darkness graded (0 at sunset's light, 1 under stars); sight fades through twilight and returns
under a bright moon (`seeFullLux`, `seeDimLux`, assumptions); raw-eye colours fade with it; in the valley night is when the sun is
down (sunset moves with the season). Page: each creature's panel says the light in words and lux; the page's sight range now
matches the senses (forest and firelight were missing there before - fixed).
**Not built:** shade under trees (dark under a canopy at dusk); real cloud cover apart from rain; the sky's own light above sunset
level (so midday is about 30% dark against real skies - registered).

## Real world, real year: dies out in 4-14 months (26 Dec 2026, entry 402) - THE problem now

Six worlds (seeds 11-13, dusk-nest off/on), `{...R.ON}`, 365-day year: every band dead in 116-434 days, nobody born, hunger the
first cause in all six (11-17 of 25), predators second (4-13). Dusk nesting lengthens life (median 0.70 v 0.40 years) but not
enough. Next: why do adults starve within months in a valley where real apes live? Start from entries 217b/219 (hungry eat steps
find nothing; failed bare-hand digs) with a probe on the real year; and why no conception in up to 14 months.

## Hunger as felt: --hunger-law (27 Dec 2026, entry 403) - built, off, first run going
Why 402 starved: not short food. Probes (scratchpad, 27 Dec): eat tries succeed (the old "food gain" counter misses food that goes into
the stomach first); hungry apes stand on or beside fruit nearly all day; they eat about 2.4 h a day against 5-8 h at Gombe (Goodall 1986,
pp.240-241). The learned brain favours eating; the INBORN pull was weak (median 0.9): felt hunger = store-hunger x stomach-emptiness, a
hunters' rule (A30), halved hunger at a half-full stomach, below the hunger-first (0.3) and root-pull (0.35) lines.
Still open, found on the way:
- `SOC.mealSleep` (a full stomach makes a hunter sleepy, lions 20 h a day) also reaches hominins through gutFill. With it at 0 they slept
  3 h less but fed only about 20 min more. Needs a primate source or removal for hominins (a separate switch, run at both ends).
- The taste pull (tastePref) is scaled by felt hunger, so a sweet fruit tempts nothing when full. The owner: "if food is there, i keep on
  stuffing". Sensory-specific satiety (Rolls et al. 1981) says other foods stay pleasant after a meal; worth its own switch after 403.
- The fruit taste gate reads tree fruit only (`taste = max(fruit, cook, meat)`), not fallen fruit, though `good` counts fallen fruit.
- Infants mouthing everything (the owner): check `--taste-curious` is on for children born in the world under the real-world preset.


## Temptation: eating when not hungry (the owner, 27 Dec 2026) - next after 403, its own switch
The owner: "even when im not hungary i want to eat, if it looks yummy. only when my stomach is too full i have had enough of one food...
and i've heard the stomach also widens if we keep putting more food". Checked (search snippets, papers not yet read whole):
- Eating past hunger for palatable food: sated people eat when food cues are put before them (Cornell, Rodin & Weingarten 1989, Physiol
  Behav 45:695-704); a cue paired with food keeps sated rats feeding (Weingarten 1983). Sweet preference is inborn (Steiner 1979, already
  in LAWS.species tastePref), so a sweet taste IN REACH may pull everyone; wanting a tree SEEN from afar is learned (cue conditioning).
- Tiring of one food, not of food: sensory-specific satiety (Rolls, Rolls, Rowe & Sweeney 1981, Physiol Behav 27:137-142); a third more
  eaten with four sandwich fillings than one (Rolls et al. 1981, Physiol Behav 26:215-221); 60% more in a varied four-course meal (Rolls,
  Van Duijvenvoorde & Rolls 1984). Wild chimpanzees: feeding time on fruit and figs rises with how much there is (long-term data; Tai:
  scarcity means less travel and more feeding).
- The stomach stretching with use: bulimic women have larger gastric capacity and binge intake tracks it (Geliebter et al. 1992); obese
  binge eaters resemble them, obese non-bingers do not (Geliebter & Hashim 2001, Physiol Behav). CORRELATION only - no study found that
  makes a stomach bigger by feeding it more. Hold until a causal source is found.
Design to check before building: the taste pull (tastePref x taste) no longer scaled by felt hunger; damped by a near-full stomach and by
recent eating of the SAME food kind (a per-kind satiety that fades over hours); a new food kind is fresh. Laws path, off by default,
both ends run. Instinct for all (taste in reach); nothing learned is handed to the born-here.

## Giving up as an inherited trait (the owner, 27 Dec 2026) - after 404
The owner: "its still a choice, that how some people dont give up and achieve success". --give-up is already a pull, not a command,
and the learned brain can outweigh it. Next: make its strength (forage.giveUpPull) vary by an inherited persistence gene, mutated
like the others, so selection decides between stubborn and easy-quitting apes. To verify first: individual and heritable differences in
persistence (animal temperament studies; human twin estimates of grit, recalled as about a third heritable - not yet checked).

### Hunters held at fixed densities whatever the prey (found 27 Dec 2026, entry 423 probes)
- **28 Dec 2026, entry 427: checked on paper, do not build as it stands.** Carbone & Gittleman 2002 and (if per 100 km2) Hayward et al.
  2007 both put 2-10 leopards per 100 km2 on the zone's 392 kg/km2 - the 6.8 used now. Next: the size and density of the ape community
  each leopard hunts among (Tai chimpanzees; 2.5 Ma hominins), and why primates are 2-4 times their real share of leopard kills.
  **Addendum:** savanna chimpanzees live ~30 to a community at 0.05-0.4 per km2 beside ~3.6 leopards per 100 km2 (Assirik, Niokolo-Koba):
  our numbers match. The gap is per encounter - why a leopard that meets an ape here takes it so often.
- `realDensities` keeps each hunter kind at its real density (leopard 6.8 per 100 km2, hyena 7, extinct cats 1.4) inside the zone round
  the apes, however little prey is there. Round the apes the prey map carries 392 kg/km2 against a valley mean of 4,916, and in 68% of
  the hunter-steps beside a hominin no other prey animal is in reach. Real carnivore numbers follow prey: 10,000 kg of prey supports about
  90 kg of a given carnivore species (Carbone & Gittleman 2002, Science 295:2273), and the preferred-prey biomass predicts the densities of
  lion, leopard, spotted hyena and wild dog (Hayward, O'Brien & Kerley 2007, Biol Conserv 139:219). Later work finds the slope varies a
  lot between populations. Candidate law: a hunter kind's density in the zone scaled by the zone's prey biomass over the valley mean (a
  leopard's home range, 10-60 km2, is about the zone's size; a hyena clan's is larger, so for hyenas the valley mean is the right scale).
  Verify the regression before building; entry 423 first tests the woodland prey level (an unknown) at its top end.

### Too much medium-sized prey? (lead, 27 Dec 2026; not yet verified from a paper read in full)
- The valley's antelope classes (19-49 kg) hold about 4,300 kg/km2 (entry 416). Hayward et al. 2007 (read, Table 2): the richest South African
  reserve, Shamwari, carries impala, bushbuck and common duiker at about 5 per km2 each - a few hundred kg/km2 in a leopard's 10-40 kg range.
  A search snippet of Augustine 2010 (Afr J Ecol, Laikipia, Kenya, semi-arid savanna; NOT read in full): native ungulates averaged 5,282 kg/km2,
  dominated by elephant, impala and dik-dik, impala 12-29 per km2 (about 500-1,300 kg/km2). Coe 1976's 1,000-20,000 kg/km2 counts all large
  herbivores, mostly big ones. So our medium antelope may be 3-8 times too dense, the big herbivores too few. Read Augustine 2010 and a
  size-class table (Lake Nakuru counts; Sinclair, Mduma & Bukombe) before changing anything; this feeds every hunter in the valley.

## Real trees: what is left (entry 432, 28 Dec 2026)

- **Who is who is given, not recognised (the owner, 28 Dec: "they have no face, then how will the kids recognise each other").**
  The senses mark mother, own child and own mother's child by the program's own link (senses.js: o === a.mom, o.mom === a), and
  bonds, copying and grief all key on that link. Only the skill of seeing a kind (perception channel 7, 'the mother') is learned.
  Real apes recognise individuals by face, voice and smell; chimpanzees match unfamiliar mothers to their sons' faces, so faces
  carry family likeness (Parr & de Waal 1999, Nature; replicated with human judges, Vokey et al. 2004). voiceGenes already give
  each a voice. Build: inherited face traits (and a smell), drawn on the page; a child ties a face and voice to what that one
  does for it (fed, carried, groomed); mix-ups at a distance and in the dark; family likeness inherited, so it can be seen.
- **Falls borrow a nest-sleeper's rate (found 28 Dec, the owner: "why don't they fall while sleeping?").** --falls-real gives every
  sleeper up a tree the wild chimpanzee rate (LAWS.illness.fallPerNight, about one fall in 9 years), and chimpanzees sleep in NESTS.
  So a hominin sitting on a bare limb falls as rarely as a chimpanzee lying in a nest, and every fall costs 12 hp whatever the height.
  That hides the very cost a nest is thought to answer (REM sleep relaxes the muscles; a branch sleeper risks falling: Fruth et al.
  2018 review; baboons sleep sitting upright on their seat pads and add nothing: baboon sleep study). The simulation cannot show that
  nests are unneeded while this stands. Build: the fall chance from what holds the body (bare limb, sitting, against a
  platform), with the bare-limb rate CONTESTED (no measured number found yet: test both ends), and the hurt from the height (m g h).
- **Weaving as a hand action (the owner, 28 Dec: "it should be an action, not just a label").** A body in a tree bends a branch it can
  reach (armReachM) if its arm and grip can supply the bending moment the wood law gives for that branch at that reach; the bent
  branch stays and shares the load, so a platform of bent branches holds more, farther out, and lets the body lie down. Founders' brains
  start knowing it (--founders-know); a child sees the bending and the platform and practises, as chimpanzee young do from about year 1.
  Needs real numbers: grip and pulling force for a 30-45 kg hominin, branches per nest (Samson & Hunt 2014), minutes to build.
  Weaving itself is CONTESTED for 2.5 Ma hominins (the owner): a switch, tested on and off. Comes after the falls above, since
  without a real cost to a bare limb no brain would ever learn to weave.
- **A born child never learns to nest (the owner, 28 Dec: "if it's to the founders, kids have to learn it, right?").** Under
  --founders-know, every dusk pull to climb (dusk-nest, dusk-tree, the sleepy climb pull) goes through knows(), so only founders get it.
  An unweaned child sleeps in its mother's tree only through the attachment pull (nest-share). After weaning (about 3-4 years) a
  born ape has no pull to go up at dusk, and no route to learn one by watching: honest watching copies eating and striking only. Its
  only routes are trial and error and fear of a hunter it can see. In 120-day runs no born child reaches weaning, so this has never shown.
  The evidence: chimpanzee young practise nest building from about year 1 and get better with age; captive-born ones raised without
  the experience never build full nests (Videan 2006, as cited by the Kyoto bed-building study; Fongoli review). Build: learning to
  sleep up a tree from sleeping beside the mother and from practice, not given.
- **A leopard's reach on a branch** decides the most (0.5 m: no ape in a tree ever reached; 1.5 m: a third). Find a measurement (forelimb length
  of Panthera pardus; video studies of leopards in trees).
- **A nest is several branches woven together** (Samson & Hunt 2014: frame branches 4.1 cm, bent and interwoven): the load shared would let an
  ape sit farther out. Not modelled: one limb carries it.
- **Grip:** the smallest branch a hand or foot can hold (and a cat's claws on a thin one); **falls** that hurt by height (a tree is now 5-27 m);
  a hunter coming from **below or another limb**.
- **Ground deaths:** most killing is still on the ground by day (entries 429, 431).
- **Each kind's pace from its own record (entry 441).** Every kind's valley speed is the globe's speed x one shared `valleySpeed` (12). Leopards then walk 11.2 km a day (collared Mpala females about 5.6, males elsewhere 11-14), hominins 7.2 (savanna chimpanzees at Fongoli about 3.3, one rainy-season estimate). Needs: hominin/chimpanzee day-range lengths read in full (Pontzer & Wrangham 2004, J Hum Evol 46:317, paywalled), and leopard by sex.
- **Kill theft and hoisting (entry 442).** A stronger hunter drives a weaker one off its kill (Sabi Sand: at least 21% of leopard kills stolen, mostly by hyenas); leopards hoist about half their kills into trees, which protects them (Balme et al. 2017). Now any hunter feeds beside any other. Expect leopards to hunt more where theft is common.
- **Fear between hunters (entry 442).** Weak and inconsistent in the record (lions leave no trace on leopard movement across 10 sites; minor at Ruaha). Only as a neutral switch, tested both ways.
- **Wounds as things (entry 445).** A wound with a size that heals at the real rate (wild baboons: median 13 days; primates about 0.6 mm a day), that dirt can foul and hands or a mouth can clean (Boesch 1991: chimpanzees clean and lick each other's wounds). Equipment only: whether they tend the wounded is their choice. Evidence that cleaning speeds healing in primates is thin.
- **Dreams that join memories (entry 447; the owner, 29 Dec 2026: "we need dreaming too").** Sleep replay is built but replays only moments as they happened. Rat replay can stitch a path never taken from two remembered stretches (Gupta et al. 2010, Neuron); read whether this is in sleep or waking rest, and how often, before building. Threat-simulation theory of dreams (Revonsuo) still to verify.
- **Night sight from a light threshold (entry 448).** Each eye sees by the light it gets: cats need about a sixth of the light people need (nearly one log unit lower threshold), so their range should fall with darkness from a lower threshold, not sit at their daylight range all night. Find leopard and hyena figures.
- **Footsteps and what is underfoot (the owner, 29 Dec 2026).** A step sounds by the properties of what it lands on: dry, brittle plant matter crackles, moist does not (Goerlitz, Greif & Siemers 2008, J Exp Biol 211: rustling is louder and broader on dry litter; louder with walking speed; 6 dB less halves the distance it is heard). The owner's design: a dry leaf is a leaf in a dry state, and dryness gives it its colour and its sound, inherited by every plant substance, not built per thing. Needs a leaf-litter store on the ground (shed leaves now leave the young-leaf store without a record) and the hearing of a stalker's last approach.
- **A real, changing wind (the owner, 29 Dec 2026, leaves on the air).** `windAt` is one steady breeze by latitude: no calm nights, afternoon gusts or storm squalls. Needed for leaves blowing (docs/design/footsteps.md), and it would also change branch fall, scent carrying and fire spread, which all read it.
- **Soil under the trees wet nine months a year (entry 450).** MOIST stays at 1 under trees for most of the year in the valley: check against Hadar's semi-arid climate and the gallery woodland's ground water.
- **Founders drawn as families (entry 452).** The founding band's ages are drawn independently and mothers are found afterwards, so under the birth-spacing law some weaned children of 7-9 start motherless. Draw mothers first and their children at real birth intervals.
- **A stick in the hand when confronting a hunter (29 Dec 2026).** Chimpanzees are reported to wield branches against leopards; --confront ignores what is held. Verify (Kortlandt) before building: the blow laws already read a held thing's mass and stiffness.
- **Fallen leaves start at zero on day 1 (entry 453).** Runs begin with no litter and it builds up from leaf fall, so early in a run (day 30: about 2% of the ground under the apes covered) the floor is far barer than a real woodland's. A start at the standing crop (leaf fall x how long a leaf lies before rotting) would come from the laws already there. Verify the savanna woodland litter standing crop first.
- **Footsteps on stones, sand and in water; a heavier walker (entry 453).** Not in --footsteps: no measured levels found. Goerlitz et al. 2008 had sand the quietest; insects louder with size.
- **Seeing a hunter in the next square in full darkness (entry 453).** The sight law gives every awake eye at least 1.5 squares (about 375 m) whatever the light, as 'near enough to hear or smell'. So an ape that hears a stalker is counted as seeing it even on a moonless night. Check against primate night vision and split hearing/smelling from seeing.
- **A sleeper's arousal threshold (entry 453).** A heard step wakes any sleeper outside deep sleep, however faintly heard; real arousal needs a sound some dB over the waking threshold, higher in deeper stages. Find primate or human arousal thresholds by sleep stage.

- **Neighbours stirring each other at night (entry 455).** Baboon groups wake together (Loftus et al. 2022, 2024). Not built: no measured loudness of a shifting body, and the grid does not say how far apart sleepers in one square lie.
- **Sleep: read the baboon papers in full (entry 455).** Loftus et al. 2022 (eLife 73695) and 2024 (Proc R Soc B) were read as abstracts and search excerpts only; Snyder 1966 through secondary sources.
- **Awake with a hunter in sight, they still die (entry 455).** With the night wakings on, 11 of 13 grown-ups killed were awake. Look at what they chose and what they could have done.
- **A hunter takes prey it has not sensed (entry 456).** Prey in the next square (up to about 375 m) can be attacked in full darkness whether or not the hunter saw, heard or smelled it. It should need a sense of it.
- **Firelight as sight (entry 456).** By a fire an eye keeps 80% of its daylight range; real firelight shows only some metres round the fire.
- **What counts as 'a hunter seen' (entry 456).** Any forward-eyed animal fills that sense, monkeys included; count how many alarms are monkeys.
- **Throwing and threat display (the owner, 29 Dec 2026).** Chimpanzees shout and throw stones or branches at leopards (Nakamura et al. 2019; Kortlandt's stuffed leopard). Hominins here can strike only what is beside them. Build as equipment: a throw from the arm's strength and the thing's mass, and a display whose loudness and size the hunter senses; no pull to use either. Gorilla chest beats are signals to rivals and females (Wright et al. 2021), not shown to deter hunters: not to be built as a defence.
- **Hunters kill too often (entry 457).** Leopards here make 92-111 kills a year against a real 40-60; Dinofelis and Homotherium 200-300. Find the cause (meals left half eaten, hunger while fed, no return to a kill), do not lower a chance.
- **Hunters have no home (entry 457).** Real leopards are residents with ranges; ours wander. And none is born while --real-densities is on.
- **Speed (entry 457).** With hunters across the whole land a day takes about 25 s against 5 s. Find where the time goes before thinning anything.
- **The generation born here (the owner, 30 Dec 2026: they are the ones with raw senses, "I'm interested how they learn and survive").** On the real year no child has been born in recent worlds: carrying a child takes 226 days, nobody in the seed 11 band starts pregnant, and the band is gone by day 80-105. Two pieces: (1) keep the grown-ups alive past a birth, by causes; (2) check the starting band against real ones: with 7 grown females and years between births, a real band would often hold a pregnant one. Look up the real share first; it is who they are on day 0, not a gift, but only at the real rate.
- **Leopards go hungry (entry 457).** They eat about 3.3 kg a day against a need of 4.2, and 35 were eaten by starving leopards in 17.7 leopard-years (protected real leopards: 12% die a year of all causes, Swanepoel et al. 2015). Earlier traces (entry 70): hunters walk away from a kill, and rot and birds take over half. Real leopards stay with a kill or come back to it.
- **Almost no small animals to hunt (the owner, 30 Dec 2026: "they have small animals to hunt, are they not hunters yet?").** Counted on seed 11: 5 hares on the whole watched land (about 3,000 km2); every other plant-eater is 17 kg or more, and the most a hominin can bring down is 15 kg. An awake ape had a hare within a square 3.3% of the time; 2 hares were caught in 12 days, 0.75 kg eaten (data/findings/461-small-prey/probe.js). Real record: small young bovids at Kanjera (about 2 Ma, plausibly hunted: Ferraro et al. 2013), small bovids at Ain Boucherit (2.4 Ma), Fongoli chimpanzees hunting bushbabies with sticks (Pruetz et al. 2015). To build, at real densities looked up first: hares, newborn antelopes lying hidden, bushbabies in tree holes, tortoises, ground birds and eggs, lizards, rodents. Nothing tells them to hunt.

## Realness, not survival: the day's changes checked (30 Dec 2026, the owner: "we will not try to make them survive, we will find ways by which real ones would have survived with realness")
- **--no-big-attacks** is on in every small-world run of entries 460-475 but off in the real world: the runs and the real world differ. Look up what size of prey apes go at, then settle it one way for both.
- **--pass-cd 96** (a day): its length has no source. **--thirst-journey**: that thirsty mammals travel to known water is sourced, its strength is not; it was dropped and brought back on tests of whether they drank, not on a field figure.
- **--empty-patch**: the rule is Charnov's; the "usual" it compares with here is an assumption.
- Score runs first against field figures written beforehand (leopard attacks 0.30-0.60 and leopard deaths 0.055 an ape a year at Tai; birth spacing; time near water; diet), and only then by how many live.

## From entries 478-481 (30 Dec 2026)
- Hunters strike at buffalo thousands of times and never kill one: no calves in the herds, and prey is picked by number, not by what the hunter can bring down (entry 481).
- Hunters kill antelope several times oftener than real ones (a leopard 0.46 a day in the first month): check kills a week against field figures (entry 481).
- A newcomer copies the energy of a hunter already here, so hunger inside spreads to the land outside; it should come from that land's own state (entry 481).
- Hunters' home ranges and scent marks (Rafiq et al. 2020); rival males; how far a female in heat is sensed (entry 480).
- No distance inside a 250 m square: a leopard at 20 m and one at 240 m look alike to an ape (entry 479).
- Ate died of thirst 14 km from water knowing of none (entry 479); six hunters died of thirst on days 35-37 (entry 481).

## Every animal's life made true (the owner, 30 Dec 2026: "hominins are not special, everything in this world is special and there for a reason")
Measured over 4 days (data/findings/483-every-animal/animals.js, small world, seed 11). Each kind: field figures written down first, then built, tested, compared.
1. **No young.** No hunter, monkey, antelope, buffalo or big plant-eater has any young (share 0.00): the land's animals are all grown. So no calves for hyenas to take, no cubs to feed or guard.
2. **Hunters never breed, and in entry 481 none died in a year.** Births, cubs, old age, injury.
3. **Every other plant-eater and monkey starts childless and conceives at once** (35-50% pregnant within 4 days): their waits and seasons.
3b. **Monkeys cannot climb.** Being up a tree exists for hominins only: a colobus, a tree monkey, never leaves the ground.
4. **Sleep.** Baboons 3.8 h, geladas 4.0 h, colobus 3.7 h a day; compare with wild figures. Hunters 12-14 h.
5. **Feelings.** Fear stays near 0 in every animal (0.01-0.05), hunters beside them or not; mother and young, loss, play.
6. **Strength.** Buffalo and the other big plant-eaters hurt nobody; buffalo mob and gore. No hunter ever kills one either (entry 481).
7. **Hunters' food.** Kill rates against the field; prey chosen by number, not by what can be brought down; home ranges.
Order: hunters first (they kill most hominins), then antelope and buffalo, then the monkeys, then the rest.

## Birth biology (the owner, 30 Dec 2026)
- Sex is a coin toss at conception: make it the father's X- or Y-bearing sperm. Twins (a flat 2%) and a mother's death in birth (a flat 1%, more when thin) need causes.
- Founders: 6 grown females to 8 males; a Gombe community had 13-26 females to 10-13 males (search excerpt).

## A fight is an event with steps, not one roll (the owner, 30 Dec 2026: "it shouldnt be like a dot game ... a real action in jungle")
Design and figures: docs/design/real-fights.md.
Now a strike is one draw against a chance: dead, bitten, or untouched, inside one 15-minute step and one 250 m square. To build, for every kind and by body, not by name:
- **Its own short clock** (seconds and metres) opened only while a fight lasts: stalk and distance, noticed or not, rush, flight or up a tree, contact, grip, struggle, let go or kill.
- **What decides it:** weight, muscle, teeth and claws, speed and stamina, surprise, who else is there, what is in the hand, fear, hunger, old wounds. The hunter risks its own body too, and breaks off when that costs more than the meal.
- **The brain chooses every move (the owner, 30 Dec 2026: "all is brains choice, again we will give equipments, they will use it").** We build the equipment: the moves a body can make (creep, rush, bite, claw, grip, kick, gore, shake off, climb, hold a stone, scream, let go) and what it feels (pain, grip, breath, fear). No script says which move comes next or who wins. Inborn pulls only where the record shows them, for each kind; the rest is learned by doing and watching.
- **What it leaves:** wounds by kind and place (bruise, cut, puncture, broken bone), each with bleeding, pain, limping, infection, healing and scars; fear and memory in those who lived or watched.
- **The page:** the fight can be watched, move by move, with why it ended as it did.
- **Check against the record first:** success per hunt by kind; Tai outcomes (Boesch 1991: 22 leopard meetings, 13 unhurt, 6 wounded, 3 more killed); injuries to hunters. Nothing tuned toward survival.

## Nursing as a real act (the owner, 30 Dec 2026: "what kind of nursing she doing, what actions, milk and?")
Now milk flows whenever mother and young share a square, awake or asleep, at 0.03 of her energy a step (2.88 a day beside a day's need of about 7), however starved she is and however old the young. To build: the young seeks and sucks; the mother offers, allows or pushes away; milk is made from what she eats and falls when she starves (figures first); solid food takes over as it grows; weaning quarrels. For every mammal here, not hominins alone.

## Food and children (30 Dec 2026, entry 486)
- ~~Eating must be felt when it is eaten.~~ It already is (entry 487).
- **Illness kills almost no child here** (1 of 89 deaths under 8 in 14 runs with hunters: 67 to hunters, 18 of hunger or thirst, 2 falls, 1 burned, 1 bad meat); at Gombe illness was 58% of deaths with a known cause (R9). Find out why.
- **Choking** is not in the world. **Defending a young one** and **taking in an orphan** have no equipment: build what the body can do, the brain decides. Orphans are often taken in by older siblings (chimpanzees, search excerpt).

## A whispering helper, as its own experiment (the owner, 31 Dec 2026)

- **The idea, the owner's:** an AI that whispers to animals through emotions, memories and feelings until they learn language, trying to save
  them and keep a balance. Never in the main world: it would gift survival and hide whether they could have lived by true causes.
- **As an experiment, once the normal world is right:** two copies of one world, with and without whispers. Do the whispered ones live longer?
  When the whispers stop, do they keep what they learned, and do their children learn it from them? src/whispers.js already turns words into
  a small push in a brain, felt as its own hunch; no run setting uses it (searched real-world.js and experiment-core.js, 31 Dec).

## Homesick, then a new home, and the old one remembered (the owner, 31 Dec 2026)

- **The owner's words:** "we also feel home sick ... no matter where we go ... but then we make home in new place and call it home, sometime or never vists the home we grown in, just remember it sometimes".
- **What is there already** (`--fidelity`, entry 499): the pull is to the mean of where an ape has been over a year. One that moves far is drawn back, less each month, until the new place is home. To be checked in a run, not assumed.
- **What is missing:** the place it grew up in is forgotten altogether as the mean moves on. And being away from home is a pull only: it is not FELT (no missing, no stress), so the record cannot say it was homesick.
- **To build, as instruments:** (1) a slow memory of the place of its early years, laid down by living there, never told; (2) being far from home felt as a mild missing, as for a lost companion, fading as the new home forms, differing from ape to ape; (3) what it does with them is its brain's choice. No rule to visit.
- **Evidence so far (search excerpts):** in many mammals the place of early life shapes the land they choose later (natal habitat preference induction: rodents, canids, ungulates; expected in large mammals whose young stay long with the mother). NOT found: homesickness in apes; visits of moved females to their birth community. So (2) would be an **ASSUMPTION**.
- **When:** with young ones leaving for the neighbouring band (entry 500's next step), where it first matters.

## Every animal's memory (the owner, 31 Dec 2026: "and how about other animals, we need everything correct no?")

- **Now (src/config.js `mem`, src/senses.js):** every animal but the ape holds ONE feeding place and ONE water place, and forgets each after a fixed time: plant-eaters 4 days, hunters 8, fish 2. Danger places, home ground and `--ape-memory` are for apes only (`a.sp === 0`). Those day counts carry no source.
- **Evidence (search excerpts, to be read before building):** bison remember where meadows are and how good (Merkle, Fortin & Morales 2014, Ecology Letters); zebra and mule deer migrate by memory; wolves' choices of where to hunt were predicted 20-50% better with memory, some going back to where they had killed, others switching (Gurarie et al. 2022, Frontiers); steers remember food patches (Ksiksi & Laca: how long, to be read); roe deer (Ranc et al. 2022, entry 502). NOT found: leopards, hyenas, colobus; how long prey avoid a place of attack.
- **To build:** the instrument of entry 502 for every warm-blooded animal, one law, with each kind's own numbers where measured and the nearest measured relative's, labelled ASSUMPTION, where not. Then water places, danger places and home ground the same way.
- **Watch for:** prey that remember danger and hunters that remember kills act on each other: kill rates must be set against the field again (entry 494). Speed too: thousands of animals.
- **Hunters, read 31 Dec (Gurarie et al. 2022, eight summers of GPS-followed wolves in Finland):** a recent kill moved where the next trip went for only about 1.25-4 days, and each wolf its own way: one was drawn back (4 days; perhaps to meat it had stored), another stayed away (1.25 days). Territory edges mattered at lags of 3-8.5 days. They cite lions that change ground after a hunt because prey there are now wary (Valeix et al. 2011, to be read). So our hunters' one kill place for 8 days is NOT too short by this measure; what is missing is that they differ, that prey get wary, and any lasting knowledge of their own range.
- **Order:** apes first (entry 502, being measured), then hunters, antelope and buffalo, then monkeys.

## A baby cannot live without milk (31 Dec 2026, found in entry 500's diary; NEXT)

- **Seen:** Kosaa's mother starved on day 88, when Kosaa was about half a year old. Kosaa then walked, climbed, foraged and drank alone for 107 days (food 4 to 85) until a hyena killed it at 0.8 years. No wild ape that young could.
- **Cause:** nothing in src/ limits what an unweaned body can eat, digest, walk or climb; weaning age only decides who nurses and who is carried. So a dead mother costs a baby far too little.
- **Also seen:** the baby's own store stood at 100 through its mother's last month while hers ran to nothing. Whether a real starving mother gives less milk is to be read before touching it.
- **Evidence (search excerpts, to be read):** solid food first at 2-5 months (Ngogo, few newborns); milk falls gradually after 1-2 years, much less at about 3; weaned by about 4.5 (Badescu et al. 2016, 2017). Gombe daughters orphaned before 5 survived less (Stanton et al. 2020). Orphans are sometimes adopted, often by older siblings.
- **To build:** the share of its needs a body can meet from adult food, growing with age; steps and climbs of its own growing with age; an orphan's life then hangs on milk or care from another, which stays a choice. This will make survival HARDER, and that is right.

## Milk itself (from entry 504, 31 Dec 2026)

- A nursing baby burns no energy and drinks a fixed amount whatever its mother has: its store stood at 100 while Nioa's ran to nothing. Real milk costs the mother and must run low when she starves. How it falls in a starving ape was **not found** yet: look again (captive baboon and rhesus work on food-restricted mothers).
- Orphans of 2 still live 40 days alone, though thin; wild ones under 3 do not live long without milk. Find what else is missing (warmth, fear, sleep, weak digestion of fibre) before touching a number.
- Adoption and another female's milk, as choices: 33 orphans at four sites (Hobaiter et al. 2014).

## Teeth wear out (from a question of the owner's, 31 Dec 2026)

- Teeth now come in with age (entry 504) but never wear down: an old ape chews as well as a young one. Real teeth stop growing once they are through, and grind away on gritty food. Find measured wear and its effect on old apes' feeding (wild chimpanzees; antelope and other grazers too, for every animal) before building.

## Food as real ones had it (entry 506, 31 Dec 2026; the owner asked)

1. Which of memory or home pull made the lean months worse (runs going on).
2. The ape chooses among the foods on its square by its own liking and hunger, instead of a fixed list (fruit first, termites last).
3. Roots of several kinds, each with its own taste and sugar (Vigna 6%, Ipomoea 48%), as fruits have.
4. Likes that differ: the scent memory fills to its top for every fruit; it should weigh how good each was against the others.
5. Missing foods, each from a source: honey, flowers, seeds and pods, bark, pith, ants and larvae, eggs. Baobab grows nowhere in this valley: check whether it should.
6. Fire: 11 of 51 burned in entry 505. How real savanna apes act near fire, and what ours sense.

## Found while building entries 509 and 510 (31 Dec 2026)
- Nobody eats termites even when free to: by food a minute they are the poorest thing on the square. Real chimpanzees eat them all the same. What is missing may be a hunger for protein and fat: the body's protein is counted already (`PROT`), but nothing feels the lack of it. Check the evidence first.
- Root depth: the roots the Hadza dig lie up to 3 m down (Schoeninger et al. 2001); one site's chimpanzee digging holes averaged 11 cm. Which roots can bare hands reach?
- 33 numbers in the laws are read by nothing (list from a sweep on 31 Dec). Most are records of a source. `sour`, `nutCoulaN`, `nutPandaN`, `nutParinariN`, `wetGrainHoldN` and `openVesselLossPerStep` look like features that were never joined up.
- A run with `spinupDays: 0` starts with no fruit on any tree; it takes about 8 days to fill, and the band eats 1,000 kcal a day meanwhile.
- Bark, flowers, seeds and pith as foods: what wild chimpanzees got from each on days they ate it is measured (Uwimbabazi et al. 2021, Table 1): bark 9.7 g protein, 43.5 fibre, 1.2 sugar and starch; flowers 19.8, 41.4, 11.1; seeds 18.1, 26.3, 9.5; pith 4.9, 36.5, 16.0. Bark was eaten most in the late wet season at Issa, when fruit was lowest.
- Apes get energy from fibre (1.6 kcal a gram, same paper); the Hadza tables count none. Our roots may be a little too poor for an ape.
- **Termites were never in the valley (31 Dec 2026, found while checking entry 511).** `moundDens` was 1 mound a km2, "no source", and the stock a square can hold is 0.1 a mound: at most 0.006 on a 250 m square, against 0.05 needed before an ape can eat any. So "nobody eats termites" in entries 509 and 510 was not a choice, and the hunger for protein could not have changed it. `--termites` was ON and never ran, and the features test does not list it. Real counts: 0.46 large mounds a hectare on average, up to 2, in the Kruger region (Davies et al. 2014, search excerpt), so 46 a km2 or about 3 a square; 2.75 to 8.25 mounds a hectare, living and dead together, on black cotton soil at Mpala, Kenya, mostly other termites (Charles et al. 2021, read). To build: mounds as real things on the ground; termites near the surface only once the rains have begun (Issa, Tanzania: about 50 to 200 mm fallen, then a sharp drop; Phillips et al. 2023, read in part, those figures from a summary); winged ones taken by hand on flight days, the rest only by whoever finds out what a stalk can do. Grams a minute not found yet (the Gombe study is not open).
- **Fights that build a character (the owner, 1 Jan 2027: "no use of muscle, technique, fights, confrontations, that builds character, confidence no?").** Now: an ape can go at a hunter, but the blow is one roll by body weight; its muscle (`g.st`, stage 2) is not read there, no way of fighting is learned, no ape ever strikes another, and winning or losing leaves only a trace in the brain's habits, no sense of "I can". To build with docs/design/real-fights.md, right after the lone naps and the drifting bands: muscle in every hold and blow; skill that comes from having done it; play-fighting in the young; rivals of one's own kind; and what a win or a defeat does to the next meeting (the winner and loser effect in animals: from memory, check the evidence first). As a sense and a memory, never a score that decides.
- **Why the band drifts apart (1 Jan 2027, from the entry 515 year).** All three pulls that could hold the band together are off in the real-world settings (--company, --follow, --move-together: strengths unknown, and entries 160, 161, 417 found little or only a fitted effect).
  Measured on Nioa (one ape, 8,640 hours, her baby left out): nobody within 250 m 62% of hours, nobody within 1 km 15%. Tai males were out of sight of others almost half the time but within hearing (under 1 km) 70% (Eckhardt, Polansky & Boesch 2015, cited in Crunchant et al. 2021, PeerJ 9:e12326).
  So being spread out is near the record, on this one comparison (a mother against males, squares against sight). What looks missing is calling: long calls keep parties in touch and coordinate movement, notably before they reach their nesting sites (Fischer & Zinner 2011, cited there). Next: check what our long calls do, then gathering for the night by call, with a guess written first.
- **Calls that keep company, two of them (researched 1 Jan 2027).** (a) A quiet "rest hoo": male chimpanzees of Budongo gave it towards the end of silent rests, called more in small parties and with close partners, and rested longer after calling, after being answered and after hearing others' (Bouchard & Zuberbuhler 2022, PMC9334450, abstract). Quiet hoos have separate forms for travel, rest and alert, each to avoid breaking up the group (Crockford et al. 2018, PMC5990785, abstract). (b) Long calls between parties, before the nesting sites (see the line above). To build as an inborn call with what it does learned or chosen: 26 of the 74 attacks in entry 515 fell on apes asleep by day. Still to find: how often per hour, how far a rest hoo is heard, how long and where chimpanzees nap. One pull stays honest: an ape that hears another resting may rest longer; nobody is moved.
- **The resting call would not cure lone naps (read 1 Jan 2027, corrects the line above).** In Bouchard & Zuberbuhler 2022 (PMC9334450) males gave a rest hoo in 9 of 334 rests when alone (2.7%) and 136 of 1,066 with others there (12.8%); rests last 10 minutes on average (15 seconds to 132 minutes). It keeps a resting party together; it does not bring a lone ape company. The lone day sleeps came from a missing inner clock (entry 519). Calls across the distance are still to do, for the drifting band.
- **The other animals' sleep:** the inner clock (entry 519) is for hominins only; the monkeys, also awake by day, still sleep by tiredness alone.
- **Day naps may now be too rare:** about 5% of days on the first measure, against 41% in wild orangutans. Not tuned; see whether short nights bring them back in the year with hunters.
- **Fruit that ferments, and what it does to whoever eats it (the owner, 1 Jan 2027: ease, risk, doing it somewhere safe, ritual, and for every animal).** Now fallen fruit only loses its worth in about 4 days; it never turns to alcohol.
  Evidence (press releases and abstracts, search excerpts): chimpanzees at Ngogo and Tai take in about 14 g of alcohol a day from ripe fruit at about 0.3% by weight, with no clear sign of being drunk, and it is not known whether they seek it (Maro et al. 2025, Science Advances); chimpanzees in Cantanhez shared fermented breadfruit, at most 0.61%, on 10 occasions (2025, Current Biology);
  an enzyme change about 10 million years ago let our ancestors break alcohol down far better (Carrigan et al. 2015, PNAS), so hominins of 2.5 Ma had it. Elephants drunk on marula: unlikely (Morris et al. 2006), still argued (2020). Reindeer on fly agaric, jaguars on yage: stories, no good study found, so nothing that gives visions goes in without a source.
  **How it must be built (the owner, 1 Jan 2027: "things with their properties will behave on itself ... we wont do it for each fruit").** One process beside `rotEverything`, sweeping `stuffHere()`; no fruit is named and no "can ferment" label is given, since a label is a list again.
  It reads what the thing is made of (sugar, water) and the warmth of its square; whatever has both ferments, whatever lacks one does not. Sugar used up and alcohol made must balance in the books. A body meets alcohol the same way: by what is in the mouthful, not by which food it was.
  In the way today: fallen fruit is registered as plain `fruit`, so a fallen marula and a fallen fig rot alike (`src/stuff.js`; the kind is known by `fruitSub(i)` and the sweep does not ask); 23 of 24 substances still carry typed numbers, not a recipe. Mend the first with this.
  Sugar on the ground turns to alcohol by warmth, damp and days; it has a smell; each kind breaks it down at its own inherited pace; enough of it calms, and dulls balance, grip and watchfulness. Whether an animal likes it, seeks it or does it somewhere safe is its own brain's. A ritual is never built: if the same ones keep returning to one place and the young learn it from them, we measure that as a tradition. To find first: how fast fallen fruit ferments in the heat, the dose that affects an ape, and which other kinds have the enzyme.
- **Looked into in entry 520 (many sleep alone once the band drifts, a likely cause, not shown; next: evening calls, alarms that wake neighbours, a seen leopard that stays).** Before: why hunters reach so many apes asleep in trees. 31 attacks in the year, 9 killed (15 and 4 the year before). Check against the record how often a leopard climbs to a sleeping ape, how high they sleep and on what branches, and whether the branch shakes them awake. An attack up a tree now succeeds at a fixed 0.35 of the chance on the ground (`src/sim.js`, no source beside it). That is a patch of the same sort: it should follow from the leopard's weight, its climbing, the branch's strength and height, and whether the sleeper feels the branch move.
- **Orphans:** Kosaa, 10 months, starved ten days after a leopard killed his mother, with others beside him. Find what wild apes do for an orphan that still needs milk before building anything.
- **Found on 2 Jan 2027 while looking into why calls do not gather them (entries 521-523):**
  - **Everybody sees through the bush** (being built as entry 524): an ape sees 91% of the squares 250 m off, 87% at 500 m, 85% at 750 m, 39% at 1 km; a hunter 97% at 750 m (`data/findings/524-clear-line/how-far-they-see.js`). Plants block only when the summed cover passes 1.4, and a hill only when it stands 80 m above the line: neither number has a source.
  - **Mother and child know each other's exact place up to 2 km away, unseen and unheard** (`keepClose`, the attachment pull in `src/sim.js`), and a mother starts to call only when her child is farther off than she could see over open ground (about 1.2 km). Nobody can know that: seen, heard, or remembered where it last was. With entry 524.
  - **One ready to mate is noticed at six times the sight range** (`hr = r * 6` in `src/senses.js`), some 7 km, with no cue named. Find what carries it (a swelling seen, a call, a scent) and how far.
  - **No walker goes faster than one square a step, 1 km an hour** (`a.mvv`); apes walk 3 to 4. Needs several squares a step (`docs/design/valley-speed.md`, "Not yet").
  - **Grass hides nothing.** A grown ape on all fours or a crouching leopard vanishes in grass a metre high; at Issa it passes a metre early in the rains (Vink et al. 2020).
  - **A sleeper does not get used to a sound that keeps coming:** thunder stirs each ape about 1.5 times a night (entry 522).
  - **A mother's ear for her own young:** it is often said that a mother wakes to her own infant's cry sooner than to another's. Not looked up: find the evidence before building.
  - **The other animals' loneliness** still takes a week to fill, asleep or awake, with no source (`loneK` in `src/sim.js`).
  - **A check to hold us to:** savanna chimpanzees nest in groups of 2.9 (SD 1.8, monthly means 1.0 to 8.5, nests within 100 m: Vink et al. 2020).

### Found on 2 Jan 2027, in the evening (entries 524-525)
- **The young of every other animal have no pull to their mother at all.** The bond between mother and young (attachment, keeping close, following, crying when lost) is written for hominins only. Cubs, calves, fawns and baby monkeys
  walk wherever they please from birth. With --stay-close the law is there to be used for all; belongs to "the other animals' lives".
- **Huddling for warmth counts anyone in the neighbouring squares**, up to 350 m away (src/sim.js, about line 300). Only those in the same nest or touching can warm each other.
- **Adults side by side also came apart by our counting of steps** (each one's way across a square is counted for itself). Mended for all under --stay-close.
- **The step is a quarter of an hour and nobody covers more than 250 m in it** (1 km/h). Real apes walk at 3-4 km/h when they travel. A lost child, a mother going to a cry and a leopard are all slower than they should be.
- **The other animals' walking to food and water still has a part that does not go by need** (the fixed leanings in `newW`, src/brain.js, that --need-pulls takes out for hominins, entry 527). Real animals that are full are not drawn by food in sight. Belongs to "the other animals' lives".
- **An act with nothing to act on is still offered to the brain:** striking with empty hands, putting down when holding nothing, giving with nobody near. They do nothing and take about 3 hours of a day, as rest does. In real brains the moves the world offers at that moment compete, not all moves there are (Cisek's "affordance competition": look it up before building). Belongs to the real fights, where the moves open to a body are the heart of it.
- **Stool water is the largest loss of water of all in our apes** (about 0.65 L a day for a grown one, entry 526's books). The 0.16 g of dry stool for each kcal of fruit is ours. Find a measured stool weight for chimpanzees.
- **A mating takes a whole quarter of an hour of our time**, seconds in life.
- **The biggest cats take only small prey** (entry 528): Dinofelis and Homotherium (149 and 200 kg) kill antelopes of 19-49 kg and no buffalo in 47 tries, where lions prefer 190-550 kg. A cat of 200 kg that can only take small prey must kill every second day. Belongs to the real fights: size, weight and grip should
  decide what each can bring down.
- **A hominin gets only the lean half of a body** (`SOC.fleshShare`): no organs beyond that, no skin. Chimpanzees eat nearly all of a small monkey, bones and skin included. Look up what they leave before changing it.
- **Hunters give and mate for three hours a day between them** (probe of entry 528: 'give' 2 h, 'mate' 0.6 h): acts with little behind them. See the note on acts with nothing to act on.
