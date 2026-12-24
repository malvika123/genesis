# Does everything have a cause? — a line-by-line audit before the switch-over

The owner, 22 Dec 2026: *"i think this is the best time before switchover, that we go through the code and check if everything
has a cause, dont skim, do it really, that everything that happens has a visible cause, not atom level. so if a glass fell cus
someone pushed, cus that someone moved, that someone moved cus its living being and has means to move. this kinda chain."*

## How this was done

Every `rnd()` in `src/` was read with the code around it — **181 of them** — and each was judged by one question: *if you were
standing there, could you point at what made this happen?* A chance is not the problem. A chance standing in for a reason that
was never written down is the problem.

| File | Chances | File | Chances |
|---|---|---|---|
| creatures.js | 43 | illness.js | 8 |
| sim.js | 39 | fire.js | 6 |
| world.js | 17 | state.js | 4 |
| weather.js | 16 | forest.js | 3 |
| terrain.js | 14 | senses, preymap, lessons, openvalley | 2 each |
| items.js | 11 | stuff.js, coat.js | 1 each |
| brain.js | 10 | **total** | **181** |

## The five kinds of chance

Not every chance is a missing reason. Sorting them first is what makes the real faults visible.

**A — The world as it was found (initial conditions).** The land, where the stones and caves and poison berries lie, the
founders' ages and inherited traits, the first scatter of nuts and roots. A chance here stands for the million years that shaped
this valley, which we do not simulate. **Legitimate, if declared.** About 70 of the 181 are this.

**B — Inheritance and mutation.** Which parent a gene came from, a copying error, the sex of a child. Genuinely random at the
level the evidence gives us, registered as rates, tested at both ends. **Legitimate.** About 20.

**C — An event with a cause read from the world.** The good case: the chance is the last step, and everything before it is read
off the square, the body or the weather. About 75.

**D — A cause named in the comment, but nothing in the world is read.** The code looks caused and is not. **A fault.**

**E — No cause at all.** **A fault.**

## What is already right, and worth saying

- **Stones** lie thicker on high ground and beside water, because they eroded from above or were carried by the river
  (`items.js:92-100`) — which is the rule's own example, already honoured.
- **Sticks** lie under trees in proportion to the cover above them; **pyrite** only in rocky, hilly ground.
- **Gut worms** are picked up from the dung on the square you ate on. **Carcass illness** comes from a carcass that really
  carries a germ, eaten by somebody who really ate from it. **Diarrhoea** comes from the dirt on a body.
- **Contagious outbreaks** (entry 318) already refuse to start unless somebody has really been exposed — and if nobody has,
  the illness does not start at all. This is the pattern the rest should follow.
- **Malaria and snakebite** were in class E and were rebuilt this session (entry 332): water raises mosquitoes, a mosquito can
  only carry what it took from somebody who had it, and an adder must be lying on the square before it can strike.
- **Prey fighting back**, **a strike landing**, **fire from rubbing**, **a flake coming off a core**: all read skill, weapon,
  mass or dryness from the world first.

## The faults, worst first

### 1. Storms are born out of nothing — `weather.js:145`

```js
if (STORMS.length < 9 && rnd() < 0.02) { ... band: rnd(), x: rnd() * W, r: 2.5 + rnd() * 3, life: DAY * (0.6 + rnd() * 1.5) ... }
```

**Class E.** A storm appears on a 2% chance, anywhere, at a random size, for a random lifetime — and only if fewer than nine
already exist. Nothing about heat, moisture or convergence is read, though the model carries all three (`CONV`, `HUM`, `MOIST`).
The cap of nine is a queue limit standing in for a law of the atmosphere. **This is the globe's weather**; the valley runs on the
Gona record instead, so the main scenario is not affected — but the globe is where the climate comes from.

**The fix:** a storm forms where warm moist air is already converging, at a rate and size that follow how much of it there is.

### 2. Lightning strikes a uniformly random square — `weather.js:258-259`

```js
let lam = (SOC.cgDensity * W * H * 0.0625 * VRAIN) / (...);   // the count follows the rain: correct
const sx = (rnd() * W) | 0, sy = (rnd() * H) | 0;             // the place does not
```

**Class D.** How *many* strikes fall is properly caused — it follows the rain, and the slow orbital cycle divides out of it. But
*where* each one falls is drawn uniformly over the whole valley, so lightning falls as readily on ground with no storm over it as
under the cell that is raining. The model already marks convective squares (`THUNDER[i]`), and a second lightning path at
`weather.js:324` does use it. Two paths, one caused and one not.

**Checked further, and the fault is deeper than it first looked.** The obvious fix — draw the place from `THUNDER`/`CONV`, as the
globe's path does — cannot be applied, because in the valley there is nothing to draw from. `weather.js:314` reads:

```js
if (SOC.valley) r = VRAIN;   // the valley: the globe's rain at Gona, the same everywhere
```

Rain in the valley is **spatially uniform**: the station record's daily total falls on all 48,000 squares at once. So there is no
storm anywhere in particular, and the uniform strike placement is not the fault itself but a symptom of it. A real storm is a cell
a few kilometres across; most of a 50 km valley stays dry while one part is soaked, and dry lightning often strikes outside the
rain altogether.

**The real fix, and it is one fix not two:** give the valley moving rain cells that share out the day's recorded total, then
lightning falls where the cell is. This is already in the backlog as "patchy storm rain in the valley", logged 19 Dec, where it
was noted to bias natural fire low — natural fire being the only way fire enters this world at all. The two entries are the same
fault seen from two ends, and the backlog item should be read as covering both.

### 3. Animals appear because their kind has got rare — `creatures.js:346-358`

```js
if (KINDS[k].sp !== 2 || (n[k] || 0) >= SOC.rescueBelow) continue;   // fewer than 4 of this kind
if (rnd() >= (SOC.rescueRate * DAY) / TY) continue;
spawnKind(2, k, 1, true);                                            // one appears
```

**Class E, and the worst kind.** A hunter appears *because the model noticed there were fewer than four left*. That is a
god's-eye view: a leopard wandering into a valley does not know the local leopard count. The newcomer is flagged
(`c.newcomer = true`) and the comment calls them newcomers, so immigration is the intent — and immigration into a 50 km window
of a wider world is perfectly real. But the trigger is a statistic about the world, not anything in it, and entry 106 already
found that this floor, not the hunters' own success, is what sets their numbers.

**The fix:** animals cross the valley's edge at a rate set by the density of the land outside it (which `--real-densities`
already models), not by how few are inside. Recorded as crossing in, by name, like any other matter entering the model.

### 4. An undecided body wanders — `sim.js:2773`

```js
return rnd() < 0.5 ? A_STAY : (rnd() * 8) | 0;
```

**Class E.** When a hominin is near its band and its network has no preference, it stands still or walks off in one of eight
directions on a coin toss. Real animals with nothing pressing still move for reasons — an itch, a sound, a better patch, the
shade. This is small, but it is the project's own example in reverse: something moved and nothing pushed it.

**The fix:** make the fallback the body's own state (restlessness from time spent still, heat, a remembered patch) rather than a
coin.

### 5. Rockfall sparks are tested on four random squares — `fire.js:135-144`

```js
for (let k = 0; k < 4; k++) { const i = (rnd() * n) | 0; ... if (steep > 0.6 && dryness(i) > 0.7 && rnd() < 0.002) ignite(i, 0.1); }
```

**Class D, minor.** The cause is named and two real conditions are read (steepness, dryness), but no rock actually falls: the
rockfall is asserted, and four squares are sampled per eight steps as a shortcut, so the rate silently depends on the size of
the map. There is now a falling law (`LAWS.fall`) that could do this honestly.

**The fix:** sweep steep dry squares that hold loose stone, and let the falling law decide.

### 6. Death in childbirth is a flat 1% — `sim.js:3097`

**Class C with an unsourced number.** The cause is right there (she gave birth), but `0.01` carries no source, where the rest of
the body's numbers do. Real figures exist for foragers and for great apes.

### 7. Stores that still have no books

Separate from the chances, and the other half of "nothing is created or destroyed": fruit is now accounted for gram by gram, and
so is the soil's water. **Grass, roots, nuts, young leaves and termites still grow from nothing and vanish into nothing**, and
the pans, sand beds, tree holes, springs and the river are not yet in the water books. Already in the backlog; repeated here
because it is the same rule.

### 8. Two paths, one of them uncaused

`--effort-counts` makes digging, shell-cracking and loosening depend on **work that really accumulated at a place**; with it off,
the same lines fall back to `rnd() < p`. Likewise `--outbreak-source` requires real exposure, and without it the illness starts in
somebody picked at random. These are forks (`sim.js:1444, 1845, 1868`, `creatures.js:494`), and the uncaused branch is the old
one. Retiring the forks removes them.

## The count

| Class | What it is | How many | Verdict |
|---|---|---|---|
| A | The world as it was found | ~70 | Legitimate, to be declared |
| B | Inheritance and mutation | ~20 | Legitimate |
| C | Caused, read from the world | ~75 | Right |
| D | Cause named, world not read | 3 | **Fault** |
| E | No cause at all | 3 | **Fault** |

Six faults in 181, four of them small and two — storms and newcomer animals — going to the root of how the weather and the
animal numbers work. Faults 1 and 2 turn out to be the same fault: the valley has no storms in it to hang either on. The two biggest illness faults were found and fixed earlier in the same session.

## What this does not cover

Only `rnd()` was swept, and only in `src/`. A thing can be uncaused without a chance in it — a value simply assigned, a store
reset, a flag cleared — and that sweep has not been done. `snowing()` is the known example: it is defined and never called, so
snow falls and nothing lies. The next pass should follow each per-square store from where it is created to where it is removed,
which is the same work as putting the rest of the plant and water books in place.

## Faults found after the first pass (22 Dec 2026)

These are in the **new** design, which is where they matter most: a fault in the laws path spreads to everything that reads the law.

**Fault 7 — a list wearing a law's clothes: `pickUp`.** *Fixed, with `tests/pickup.test.js`.* Picking something up was an if-else ladder over
seven named things, pyrite checked first, so a hominin standing on pyrite could not take the stick beside it however much it wanted one.
Sand was not a substance at all. This is the same fault as "a process that names fruit, nuts or wood", one level down: not a rule wearing a
law's clothes, but a *list* wearing them. It is now three properties meeting — a body's grip and carry, a means' shape and gaps, and the
thing's own `holdN`, `density`, `grainMm`, `reposeDryDeg`, `absorb`, `alive` and `strikeReachM`.

**Fault 8 — one law written three times, on the landscape.** *Open.* A hollow holds water in three separate places, each with its own code
and its own units: pans in the ground (`PW`, mm over a 250 m square), holes in trees, and scoop holes dug in sand beds. They are the same
sum — depth times area — with the numbers rearranged, which `cavityLitres` now states once and the held-things path reads. The three should
come to read it too. Until they do, "what a hollow holds" has four answers in this world, and only one of them is tested.

**Fault 9 — mosquitoes do not seek hosts.** *Open, and marked `todo` on the test that catches it (`tests/illness.test.js`).* Malaria now needs
a bite from a mosquito carrying a ripened parasite, which is right, but mosquitoes do not move toward people. The share of them carrying the
parasite settles at 0.002% against a real 1-5%, so transmission does not sustain: the only malaria in the world is the founders' declining
40%. The cause is named and the world is read, so it is not an honesty fault — it is an incomplete one, which is worse in a different way,
because the number it produces looks like a measurement.

**Fault 10 — a cohesion gate I invented.** *Fixed in the same pass that found it.* My first property-driven `pickUp` required grains to stick
together before a hand could hold them, so it refused dry sand outright. Nothing in the evidence says that. What actually limits a heap is
the angle of repose, which is measured (dry sand 34 degrees, damp 40, soaked about 22), and a flat hand holds a heap of dry sand perfectly
well. The gate was a guess of mine standing where a measured law belonged, and it took the owner pointing at a flat surface to see it.

**What is still not caused, in the new work.** Which of several graspable things a creature reaches for is settled by a physical tie-break
(fewest newtons to free, then lightest). That is not wanting. Preference has to be learned from what feeding and pain taught, and until it
is, every choice of what to pick up is uncaused in the sense this audit means. It is the next thing.

**What a vessel still cannot do.** A hollow holds water, and the load is named and weighed on the body carrying it, but nobody can drink from
what they carry or pour it out for anyone else. Eating also still reads a form's nominal weight rather than the load actually taken, so the
two can disagree. Carrying water is the link that would let a band leave the river, and it is not finished.

## 11. The list was hiding a missing registration (22 Dec 2026, entry 336)

**Found by:** rewriting `pickUp` to read `src/stuff.js` instead of its hard-coded list of seven named things (fault 7).

**The fault:** **stone was never registered in `src/stuff.js` at all** — nor sharp stone, nor pyrite. CLAUDE.md calls that file "the one place
that says what stuff the world holds", and `tools/before-run.js` refuses a run when a per-square store is missing from it. The three mineral
stores had been absent since the file was written, and every check passed, because the old `pickUp` named stone directly and so could pick it
up *despite* the registry not knowing about it.

This is the real cost of a list wearing a law's clothes, and it is worse than untidiness: **the list was load-bearing cover for a hole in the
architecture.** Removing the list did not cause the bug, it revealed it — a person could no longer pick up a stone, in a world whose only
tools are stones. Every property-driven process that sweeps the registry — rotting, wetting, the laws of mass — had also been skipping stone
in silence the whole time.

**Fixed:** the three stores are registered, with their masses read from `FORMS` rather than typed a second time. **Status: fixed, with a test**
(`tests/items.test.js`, "a person can pick up a stone from the ground", which failed for exactly this reason).

**What it says about the other lists:** a hard-coded list anywhere else in this engine may be covering a similar gap. The lists should be
retired to find out, not trusted because things currently work.

## 12. Which thing is wanted is still uncaused — and the stand-in removed the technology (22 Dec 2026, entry 336)

**The fault:** `pickUp` finds everything a hand could close on and must choose one. The brain has a single `A_TAKE` output and no way to name
a target, so it can want *to reach down* but not *for what*. The sort in `pickUp` therefore decides, and the first version sorted by weight
alone — which reads as neutral and is not. Grass weighs less than a stone and grows nearly everywhere, so **a stone could never be picked up
at all**, which silently deletes stone tools from a world that has no others.

**Narrowed, not fixed:** a whole object now comes before a handful of loose stuff, which is the inborn pull `src/brain.js` already models —
it biases `A_TAKE` from the senses of a nearby object because small children are drawn to objects. The same evidence, applied to which thing
rather than whether to reach.

**Still open:** the choice *between* objects — a stone or a stick, to crack or to dig — is still made by a sort and not by a mind. This wants
an `A_TAKE` the brain can aim, not a longer sort. Until then no run may be read as showing a preference between tools: that is this sort.

## 13. A square was used as the point of contact (22 Dec 2026, entry 339)

**The owner:** *"snakes shouldn't be every where, no?"*

**The fault:** an adder lies in ambush on about a third of the valley's squares, and that part is right — the Lamto density is one adder per
13 hectares and a square is 6.25 hectares, so a third of them holding one is what that density *means*. What was wrong is that the bite code
read `SNAKE[i]` as *an adder is at my feet* rather than *an adder is somewhere in these 62,500 square metres*, and gave a flat 2% chance of
being struck every 15-minute step. Ninety-six times a day on a third of the valley, that came to **142 bites a person a year against a real
0.0044 — 32,000 times too high**, and it was nine of the 25 hominin deaths in entry 338.

This is the grid-coarseness fault in its purest form, and the same shape as the fallen fruit: a per-square store answering a question about a
place a person is actually standing. The engine already held the number that settles it — `subst.adder.strikeReachM`, 0.4 m — and the bite
path never read it. Only the stick-lifting path did.

**The law had a note saying it had been checked.** *"the yearly bite rate it produces is CHECKED against the real one (0.0044 bites a person a
year, Samburu) rather than fitted to it."* Nothing had ever checked it. A claim of having checked is not a check, and this one stood for days.

**Fixed:** the chance of coming within reach is now geometry — the corridor a walk sweeps (distance × twice the strike reach) over the area of
the square, about one square in 300 — and it is **zero for somebody who crossed no ground**, because an ambusher bites what comes to it. One
unknown is left, `snakeStrikeShare`, the share of close passes that end in a bite; it is fitted to `biteRatePerYear` and recorded as a fit
(`docs/ASSUMPTIONS.md`). **Status: fixed, with a test** (`tests/snakebite.test.js`), which measures the rate a world really produces — the
check the old note claimed.

## 14. `onGround` was declared and only one process read it (22 Dec 2026, entry 339)

**The fault:** with the treading fixed, 38 bites of 38 remained in a 30-day world, all of them **hominins picking up adders with their bare
hands — 26 a person a year**. `src/stuff.js` declares `add('adders', SNAKE, 'adder', false, 0)`: that `false` is `onGround`, and it is read by
the rotting process alone. `pickUp` carries the field through into its options and never filters on it, so a camouflaged ambusher was offered
as a loose find on every square that held one, and `takeBy` returned *the snake plus a bite*.

Nobody can choose to pick up an animal whose whole living is not being seen. The fault is not that the bite was too likely — a hand that closes
on a puff adder is struck, and that part was right — it is that the hand was *choosing* to close on it.

**Fixed:** a means shorter than the strike reach is refused outright, so only a stick lifts an adder, which is what `src/items.js`' own header
had claimed all along. The bite from a hand reaching into grass **for something else** is kept, and moved to where the reach really happens: a
circle of the snake's reach over the area of the square, about eight millionths, with the strike itself near-certain because a grab is not a
near-pass. After both fixes: **0 bites in 1.78 person-years, where the real rate predicts 0.008.**

**What it says about the other declared fields:** `onGround` was declared, carried around, and acted on once. Any field a registry declares
should be checked against every process that ought to read it, not only the one that does.

## 15. Four causes of death were worked out and never written down (22 Dec 2026, entry 339)

**The fault:** `src/sim.js` derives a death's cause at the filter that removes the body — wounds, thirst, hunger, old age are all decided
there — and wrote it into `st.deaths` without ever setting it on the one who died. Anything reading `a.cause` saw nothing for those four.
On 22 Dec 2026 that produced a wrong report to the owner: **15 of 25 deaths called "NOT RECORDED"** when every one was in fact named. The
books balanced; the body did not carry its own reason.

**Fixed:** `a.cause = c` at the filter, so the cause is on the body for every path. **Status: fixed.** One line, and it had been wrong since
the causes were written.

## 16. The stomach destroyed food while the hominins starved (22 Dec 2026, entry 339)

**The owner:** *"hunger"* — after the year run showed 11 of 25 dying of it.

**The fault:** `ledgerEat` ran these three lines in this order.

```js
a.e -= units;            // the FULL mouthful leaves the body's store
units *= fit;            // THEN it is capped by the room left in the stomach
a.gutE += units;         // only the capped amount arrives
```

Whatever the stomach had no room for was taken off the square, debited from the body, and **put nowhere**. The energy ledger
(`globalThis.__EL`, keyed by the source line that moved the store) named it in one reading: after the resting burn, the largest entry in the
whole budget was the stomach, taking **11.32 store units a person a day and giving back 7.60**. The missing 3.7 units — about **1,000 kcal a
day, half the resting requirement** — were destroyed outright, every day, while the band starved to death.

The fruit was already gone from the square by then (`fruit[i] -= b`, logged to `plantLog` as *eaten*), so the plant ledger balanced and the
energy ledger balanced line by line. Nothing in the engine was positioned to notice that what one ledger called eaten never arrived anywhere.

**Why nobody saw it:** the energy ledger has existed for weeks and nothing had ever read it. It is on only when a runner sets `__EL`, and no
test and no finding had done so. It took one run with it on.

**Fixed:** a full stomach now stops the meal before the food is taken — `eatCap` gained the food's class and caps the mouthful by the room
left, so the uneaten part stays where it is (the callers already scale what they take from the square by the cap, a pattern that was there
all along and that the gut simply bypassed). `ledgerEat` debits only what it swallows, as a backstop. The nut path never called `eatCap` at
all and had no cap of any kind; it does now. **Status: fixed, with a test** (`tests/gut.test.js`), which states the conservation directly:
everything the stomach is given must come back out or still be in there. Before the fix a third of it was neither.

**Measured, same seed, same 133 days:**

| | before | after |
|---|---|---|
| taken into the stomach | −11.32 units/day | −7.42 |
| given back to the body | +7.60 | +7.29 |
| **destroyed** | **3.72** | **0.13** (food still in stomachs) |
| feeding | 3.89 h/day | 2.96 |
| person-years lived | 3.02 | 3.67 |

**What it does NOT fix:** the band still runs a deficit of 0.88 units a day (237 kcal) and still dies out. Absorption is now the binding
constraint — see the open question on `phys.gastricKcalPerMin` below.

## Open: a law whose own range spans survival and starvation (22 Dec 2026, entry 339)

With the destruction stopped, the hominins are no longer short of food in the world — they are short of **stomach**. The gut can pass
`gastricKcalPerMin` (2.5 kcal/min at 70 kg, scaled by mass^0.75), which for a 40 kg hominin is a ceiling of **2,366 kcal a day**, and they
spend **2,325**. There is no margin: anyone who walks further, falls ill or has a poor day cannot catch up, because absorption is capped.
That is why the band's mean store sits at 60–70 while individuals crash to 1 and die one at a time.

The 2.5 kcal/min is well sourced for a 70 kg human (mean of 1,134 meals in 21 men). Two things about it are not:

- **The range decides the outcome.** The law declares 2–3. At 2 the ceiling is 1,893 kcal/day — below what they spend, so the band cannot
  survive at all. At 3 it is 2,839 — a comfortable surplus. **The law has never been run at either end**, though CLAUDE.md requires it.
- **The mass scaling is an assumption.** `(kg/70)^0.75` cuts a 40 kg hominin to 66% of the human rate. Gastric emptying is reported per
  minute and sometimes per kg of body weight; no source has been found for scaling it by metabolic mass, and the literature also says the
  rate *rises* with meal volume and energy density, which this law does not represent.

Expenditure is the other side of the same question: 2,325 kcal/day for a 40 kg hominin is a PAL of about 2.16, above wild chimpanzees
(Pontzer's low great-ape totals) and above most foragers. Both sides are registered assumptions. Neither may be moved to make the band
survive — they are to be run at the ends of their ranges with the prediction written first.

## 17. Mating was the one free act (23 Dec 2026, entry 342)

**The owner:** *"mating on hungary stomach is not how bodies work. it needs energy too."*

**The fault:** an `A_MATE` step cost **nothing**. Digging cost 0.15 of a day's need, climbing 0.2, swimming 0.15, walking its own distance — of
every act a body could choose, this was the only one charged to no one. A step that moves a body, competes for a mate and makes children was
free. Entry 341 measured **1.97 hours of it a day** in a band starving to death, against 2.90 hours of eating.

**Fixed:** a mating step costs `rate.moderateWorkPerStep`, a new law. Moderate activity is about 3–6 METs against a resting 1 (Compendium of
Physical Activities: digging about 5, sexual activity about 3–6, walking about 3.5), so a quarter-hour of it costs roughly three times resting
for that quarter-hour. The law is **set to the same 0.15 that digging, climbing and swimming were already hand-typed at**, so naming it moves
nothing else in the world — and those three should now come to read it instead of carrying their own copies, which is the next fork to retire.

## 18. Two brakes on breeding-while-starved, both dead, one of them documented in the preset that did not set it (23 Dec 2026, entry 342)

**The fault:** `SOC.hungerMate` lowers the pull to mate as energy falls — registered, sourced, with a range of 0–20 — and it defaults to 0.
`SOC.starve`, the starvation override, likewise. Neither has ever been on. Worse, `tools/real-world.js`, the preset that calls itself the real
world, **lists `'hunger-mate': 'how much hunger suppresses mating beyond mate-ready'` among its own descriptions and never sets it**. It sets
`mate-ready: 20`, the neighbouring brake, so this was not ignorance of the mechanism — one of a pair was wired and the other left.

Meanwhile `SOC.lust` (2) sets a **floor** on the pull to mate whenever a ready body sees a mate: `RF[A_MATE] = Math.max(RF[A_MATE], lust)`. That
is a hard-wired drive learning cannot reduce, with nothing graded standing against it. CLAUDE.md's own principle says the opposite: *"hunger
overrides thirst, anxiety, fear of predators and the wish for company."*

**The evidence** (checked, and it does not say what was first claimed): 72 hours of fasting in healthy young men drops leptin far below what fat
loss predicts and blunts GnRH pulsing and testosterone with it; leptin given during the fast prevents nearly all of it, placing leptin upstream
of GnRH (Wong 2019, *Clin Endocrinol*; *JCEM* 2021). Male athletes in chronic deficit show blunted LH pulses and suppressed testosterone
(*Endocrine Reviews*, REDs). Reviews describe energy-sparing suppression that "alters steroid output and sexual behavior", and it is **graded**.

**What the evidence does NOT support, and the owner caught it:** an *empty stomach* does nothing to the axis — *"ED doesnt happen on empty
stomach"* — and no primary source was found for an effect on erectile function at all; those claims live on consumer health sites. The
distinction decides what the mechanism may read. It reads `a.e`, the body's energy **store**, which drains about 6.7 units of 100 a day and is
therefore roughly a fortnight's reserve; what is in the stomach is `a.gk` / `a.gutE`, separate variables it does not touch. So this is
sustained deficit, which is evidenced, and not momentary hunger, which is not.

**Fixed:** `hunger-mate: 6` in the real-world preset. The size is not chosen for survival: CLAUDE.md's principle makes the pull hunger takes
off mating match the pull it adds to eating (`hunger-k` = 6), and at 6 the graded drive reaches zero at about a store of 45 — the same store at
which `sim.js:69` already refuses readiness outright, so the two mechanisms stop contradicting each other. Before, there was full drive at a
store of 46 and none at 45.

**A false alarm worth recording, so nobody chases it again:** the hunger boost to eating is applied only `if (close < 0.6)`, and this looked at
first like "being near other people switches off hunger". Channel 5 is the **predator** channel (`src/config.js:23`), not the person channel. The
rule is "hunger boosts eating unless a predator is right there", which is correct and is what CLAUDE.md says — *"a predator about to strike can
still win over it"*.
