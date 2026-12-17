// Genesis — The plant growth law (entry 289, with --laws): every plant part moves toward what soil water and warmth allow, rising and
// falling at its own pace in real days (laws.js). One law for trees, young leaves and roots; grass spreads from what is left.
// Copyright (c) 2026 Malvika Sen. MIT License.
// the share of the gap to the target closed in `steps` steps, at a pace of `days` (an exponential approach: 1 - e^(-t/tau))
const plantStep = (days, steps = 1) => 1 - Math.exp(-steps / (days * DAY));
