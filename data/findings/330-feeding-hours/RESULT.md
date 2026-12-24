# Entry 330 — what the feeding-hours run actually said (read 22 Dec 2026)

The three arms were run at 10:03 on 22 Dec, after the handover was written at 09:00, so the handover's "it has not been
tested yet" is out of date. The fourth arm (**D, laws off**) was never run, so there is still no baseline here.

| arm | feeding h/day | intake (units/day) | store 80 → | net/day | alive | hunger deaths |
|---|---|---|---|---|---|---|
| laws (no stomach) | 1.88 | 8.72 | 73.0 | −0.175 | 23 | 0 |
| gut6 (6 h stomach) | 2.79 | 12.10 | 64.6 | −0.385 | 22 | 3 |
| kcal (`--gut-kcal`) | **2.86** | 11.10 | 67.7 | −0.307 | **17** | **4** |

Target: **5.2 h** (Kanyawara chimpanzees, 314 min/day). `gutKcalMark` was 66,196 in the kcal arm, so the feature really ran.

## Against the predictions written before

- **A feeds under 3 h — right** (1.88).
- **B feeds longer than A, not shorter — right** (2.79 > 1.88). The worry that a stomach switches hunger off was indeed
  backwards, as the prediction argued.
- **C beats B by at least half an hour — WRONG.** 2.86 against 2.79 is **four minutes**. The calorie-paced stomach is
  very nearly indistinguishable from a flat six-hour one.
- **No arm reaches 5.2 h — right** (best 2.86, still 45% short).
- **The intake ranking follows the feeding-time ranking — WRONG**: gut6 took in the most (12.10) on less feeding time
  than kcal.

## The headline kcal number is an artifact — do not quote it

`results.jsonl` reports 139–193 **kcal a day** against a 2,350 target, which would read as a 13-fold shortfall and would
fire the prediction's own falsification clause ("the shortfall is in what a feeding step yields"). It is a unit bug.
`feed.js` converts with `86 × mass^0.792 / 100` ≈ **15.98 kcal per store unit**, but a hominin's base cost is `dE: 7`
units a day (`src/config.js`), so a whole day of living would be 112 kcal — impossible. One unit is of the order of
**300+ kcal**, roughly 21× what the script used. **Nothing about calories may be concluded from this run.** The feeding
hours and the store are sound; the kcal column is not.

## What the run does establish, and it is not what was hoped

**`--gut-kcal` is not the fix for the switch-over blocker.** It buys four minutes of feeding over a plain six-hour
stomach, leaves feeding 45% short of a real chimpanzee's day, and **makes survival worse**: 17 alive against 23, and 4
hunger deaths against 0.

The sharper point is a contradiction that rules out the handover's whole diagnosis. The stomach arms **take in 25–39%
more food** and **feed about 50% longer**, and their energy store **falls twice as fast** (−0.385 and −0.307 against
−0.175 a day). More food in, more time feeding, worse balance. So "less food going in" cannot be the binding constraint
it was taken for: raising intake by 39% made the deficit bigger, not smaller.

That points at the **cost** side, not the intake side — feeding is itself work, and a stomach that holds food back makes
a body spend while full. Note too that every one of these means is of **survivors only**: whoever ran out is not in the
mean, so the true balance is worse than the table shows.

**Next, and it is a different question from the one the handover asked:** measure what a feeding step *costs* against
what it *yields*, and fix `feed.js`'s kcal conversion from `dE` before any calorie claim is made again. Arm D (laws off)
still needs running for a baseline.
