# Open-question probes

The optional probes in `src/sim.js` are off unless the corresponding global is set. They only collect records; they do not change agent decisions or draw random numbers. Set a probe to an empty object before resetting/running a world, then read that object after the run.

```js
globalThis.__AGE = {};
globalThis.__MOVE = {};
globalThis.__ORDER = {};
globalThis.__VIC = {};
```

## Age counter

`__AGE.firstById` records the first raw age, `TY`, lifespan and species seen for each individual. `increments` counts executed age increments. `steps` counts calls to `sim()`. `discontinuities` records an agent whose age differs from its prior observed age plus one. Compare raw values, not only `age / TY`. A large value in `firstById` localizes the problem to initialization or loading; a discontinuity localizes it to a later mutation.

## Vicarious danger

`__VIC.observedEvents`, `hurtSum`, and `fearAdded` describe witnessed-harm updates. `awakeSteps`, `eatSteps`, and `moveChoiceSteps` count hominin actions; `deathsByCause` counts hominin deaths by recorded cause. Run matched seeds with the feature enabled and disabled and compare rates per hominin-year, plus care time from existing diagnostics. These counters report association; they do not isolate the causal pathway on their own.

## Movement

`__MOVE.awakeSteps` counts awake hominin decisions, `moveChoices` counts direction actions, and `completedMoves` counts successful grid-square moves. Report both `moveChoices / awakeSteps` and `completedMoves / awakeSteps`: the first is the decision rate, the second includes speed accumulation and blocked moves.

## Turn order

`__ORDER.byRank` accumulates hominin turns at each live-agent processing rank, with age in years, energy, eat choices, movement choices and other choices. This is a low-cost diagnostic for an association between rank and state/action. It is not a causal estimate: rank is correlated with age and history, and earlier agents can change the state seen by later agents. A causal order experiment needs matched snapshots and random draws attached to agents, or should explicitly report the RNG/order changes as a combined perturbation.

## Rain normalization

The current `develop` source has no `SRAIN` or `SRK` storm-cell normalization path. This branch therefore does not alter rain code. Apply the conservation probe to the branch that contains that implementation: sum the stored field before scaling, sum the stored result after scaling, and separately compare RNG state / weather inputs at the first paired-run divergence.
