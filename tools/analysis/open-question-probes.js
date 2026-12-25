// Measurement runner for the opt-in probes documented in docs/open-question-probes.md.
// Usage: node tools/analysis/open-question-probes.js [--seeds 1-3] [--days 20] [--no-vicar] [--valley]
// One process, no workers: keep the default single-threaded while the laptop is busy.
const { createEngine } = require('../engine');
const X = require('../experiment-core');

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const k = process.argv[i].replace(/^--/, ''), v = process.argv[i + 1];
  if (v !== undefined && !v.startsWith('--')) (args[k] = v), i++;
  else args[k] = true;
}
const settings = X.fromArgs(args), seeds = X.seedList(String(args.seeds || '1')), days = +(args.days || 20);
if (!Number.isFinite(days) || days < 1) throw new Error('--days must be a positive number');

for (const seed of seeds) {
  globalThis.__AGE = {};
  globalThis.__MOVE = {};
  globalThis.__ORDER = {};
  globalThis.__VIC = {};
  const E = createEngine(args.valley ? { valley: { W: 200, H: 240, lat: -0.122 } } : {});
  E.setSeed(seed);
  E.reset({ ...settings.cfg, ...(args.valley ? { valley: true } : {}) });
  const TY = E.TY;
  let homininYears = 0, stepsRun = 0;
  for (; stepsRun < days * E.DAY; stepsRun++) {
    E.sim();
    homininYears += E.state().ag.filter((a) => a.sp === 0).length / TY;
  }
  const ages = Object.values(globalThis.__AGE.firstById || {}).filter((a) => a.species === 0);
  const rank = (globalThis.__ORDER.byRank || []).map((r, i) => r && r.turns ? ({
    rank: i, turns: r.turns, meanAgeYears: +(r.ageYears / r.turns).toFixed(2),
    meanEnergy: +(r.energy / r.turns).toFixed(2), eatRate: +(r.eat / r.turns).toFixed(3),
    moveChoiceRate: +(r.moveChoice / r.turns).toFixed(3)
  }) : null).filter(Boolean);
  console.log(JSON.stringify({
    seed, days, valley: !!args.valley, vicar: !args['no-vicar'], homininYears: +homininYears.toFixed(2),
    age: {
      observedHominins: ages.length,
      maxFirstRawAge: ages.length ? Math.max(...ages.map((a) => a.age)) : null,
      maxFirstAgeYears: ages.length ? +(Math.max(...ages.map((a) => a.age / a.TY))).toFixed(2) : null,
      increments: globalThis.__AGE.increments || 0,
      simCalls: globalThis.__AGE.steps || 0,
      discontinuities: (globalThis.__AGE.discontinuities || []).length
    },
    movement: { ...globalThis.__MOVE,
      choicePerAwake: globalThis.__MOVE.awakeSteps ? +((globalThis.__MOVE.moveChoices || 0) / globalThis.__MOVE.awakeSteps).toFixed(4) : null,
      completedPerAwake: globalThis.__MOVE.awakeSteps ? +((globalThis.__MOVE.completedMoves || 0) / globalThis.__MOVE.awakeSteps).toFixed(4) : null
    },
    vicarious: globalThis.__VIC,
    turnOrderFirst20: rank.slice(0, 20),
    turnOrderLast20: rank.slice(-20)
  }));
}
