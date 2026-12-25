# Measuring vicarious danger learning

The optional `globalThis.__VIC` counters in `src/sim.js` record three things: a hominin witnesses harm, chooses an action, and dies. They collect witnessed hurt and fear, awake, eating, giving and movement choices (including low-energy and fear-with-hunter subsets), the exact fear-weighted directional pull for the selected move, observed action penalties, and hominin deaths by cause. The probe does not change decisions or draw random numbers.

Run `tools/analysis/vicarious-measure.js` only when the machine is free:

```sh
node tools/analysis/vicarious-measure.js --seeds 1-3 --days 20
```

The runner uses each seed once with vicarious danger learning on and once off, sequentially in one process. It counts births by newly seen agent IDs, and reports deaths per 100 hominin-years overall and in age bands, with the engine's `TY`, `DAY`, and implied model days per year beside them. It reads these from the engine, never from a hand-written constant, so rates are interpretable in the exact time scale used. Read the action counters beside cause-specific death rates: `flightBiasedMoveSteps` means the chosen direction received a positive pull from the implemented fear-flight rule; `fearClimbSteps` counts climbing while afraid with a hunter in view; `eatSteps`, low-energy actions and `giveSteps` show whether feeding or care changed. `penaltyByVictimAction` shows which observed actions got negative learning credit. These identify candidate pathways, but do not prove the causal path by themselves.

The two arms share their initial seed. Once behavior diverges, their random-number consumption can diverge too. This estimates the total treatment effect across paired seeds, not a step-for-step replay with identical random events.
