// Diagnostic probe (outside the world's results): where does a hominin's energy go on the real year? Recording only.
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 90);
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.ON, 'dusk-nest': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const names = ['N0','N1','N2','N3','N4','N5','N6','N7','STAY','EAT','DRINK','SLEEP','MATE','ATK','GIVE','TAKE','DROP','STRIKE','CLIMB'];
let win = 15;
function fresh() { globalThis.__EL = {}; globalThis.__HUN = {}; globalThis.__EAT = {}; globalThis.__FOOD = {}; return { pd: 0, act: {}, e: 0, n: 0, hungry: 0, hungryEat: 0 }; }
let W = fresh();
for (let day = 1; day <= DAYS; day++) {
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    for (const a of E.state().ag) {
      if (a.sp !== 0 || a.dead) continue;
      W.act[names[a.act] || a.act] = (W.act[names[a.act] || a.act] || 0) + 1;
      W.e += a.e; W.n++;
      if (a.e < 50) { W.hungry++; if (a.act === 9) W.hungryEat++; }
    }
  }
  const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead).length;
  W.pd += alive;
  if (day % win === 0 || alive === 0) {
    const pd = W.pd || 1, el = {};
    for (const k in __EL) el[k] = +(__EL[k] / pd).toFixed(2);
    const act = {}; for (const k in W.act) act[k] = +(100 * W.act[k] / W.n).toFixed(1);
    console.log(JSON.stringify({ day, alive, meanE: +(W.e / W.n).toFixed(1), hungryShare: +(100 * W.hungry / W.n).toFixed(1),
      hungryStepsEating: +(100 * W.hungryEat / (W.hungry || 1)).toFixed(1), eatPerPD: __EAT, hun: __HUN, foodUnitsPerPD: +((__FOOD.units || 0) / pd).toFixed(2),
      ledgerPerPersonDay: el, actPct: act }));
    W = fresh();
  }
  if (alive === 0) break;
}
