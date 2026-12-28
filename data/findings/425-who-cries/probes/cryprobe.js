// probe (entry 425): who cries, and when? Listens to every hominin call for N days in the real-world baseline (entry 422's set).
// For each awake hominin step: is it hungry, hurt, cold, missing someone (miss > 0.2), grieving (grief > 0.2)? Did it cry or scream?
const G = require('path').resolve(__dirname, '../../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 60);
const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': 0, 'alarm-call': true, 'alarm-pull': 3 };
E.reset({ ...X.fromArgs({ ...R.ON, ...SET }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const T = {};
const add = (g, st, cry, scream) => { const k = g + ' ' + st; const t = T[k] || (T[k] = { steps: 0, cry: 0, scream: 0 }); t.steps++; if (cry) t.cry++; if (scream) t.scream++; };
let griefEvents = 0, lastGrief = new Map();
for (let s = 0; s < DAYS * E.DAY; s++) {
  E.sim();
  const tk = E.state().tick;
  for (const a of E.state().ag) {
    if (a.sp !== 0 || a.dead || a.gone || a.asleep) continue;
    const g = a.age < a.S.mat ? 'young' : 'grown';
    const said = a.saidT === tk ? a.said : -1, cry = said === 0, scream = said === 1;
    if ((a.grief || 0) > 0.99 && lastGrief.get(a.id) !== tk) { griefEvents++; }
    lastGrief.set(a.id, tk);
    const hu = a.e < 40, hurt = (a.painA || 0) > 0.3, cold = (a.cold || 0) > 0.6, miss = (a.miss || 0) > 0.2, grief = (a.grief || 0) > 0.2;
    add(g, 'all', cry, scream);
    if (hu) add(g, 'hungry', cry, scream);
    if (hurt) add(g, 'hurt', cry, scream);
    if (cold) add(g, 'cold', cry, scream);
    if (miss) add(g, 'missing-someone', cry, scream);
    if (grief) add(g, 'grieving', cry, scream);
    if (miss && !hu && !hurt && !cold) add(g, 'ONLY-missing', cry, scream);
    if (grief && !hu && !hurt && !cold) add(g, 'ONLY-grieving', cry, scream);
  }
}
console.log('seed', SEED, 'days', DAYS, 'found-a-body events', griefEvents);
for (const [k, t] of Object.entries(T).sort()) console.log(k.padEnd(24), 'awake steps', String(t.steps).padStart(7), ' cried', (100 * t.cry / t.steps).toFixed(2) + '%', ' screamed', (100 * t.scream / t.steps).toFixed(2) + '%');
