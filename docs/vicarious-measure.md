undefined
## Vicarious-danger measurement

Branch `codex/vicarious-measure` adds `globalThis.__VIC`, an opt-in counter at three points: a hominin watches harm, chooses an action, and dies. It records witnessed hurt/fear, awake and feeding/movement choices (including low-energy and fear-with-hunter subsets), and hominin deaths by cause. It does not change decisions or draw random numbers.

Run `tools/analysis/vicarious-measure.js` only when the machine is free:

```sh
node tools/analysis/vicarious-measure.js --seeds 1-3 --days 20
```

It runs the same seed once with vicarious danger learning on and once off, sequentially in one process. Death rates are per 100 hominin-years so different population sizes and exposure times are comparable. Interpret the action counters alongside cause-specific death rates: they can show whether the feature changes feeding or movement, but they do not by themselves prove the causal path. The two arms share their initial seed; after their behavior diverges, random-number consumption can diverge too. This estimates the total treatment effect across paired seeds, not a step-for-step replay with identical random events.
