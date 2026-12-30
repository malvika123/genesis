// Entry 488: does losing the mother send a small child off in a straight line? Two small children, their mothers killed on day 1; the world without hunters. Where each goes.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const K = E.state().ag.filter((a) => a.sp === 0 && a.age > 1.2 * E.TY && a.age < 8 * E.TY && a.mom);
for (let s = 0; s < 96; s++) E.sim();
const from = K.map((a) => [a.x, a.y]); const Ms = new Set(K.map((a) => a.mom)); for (const m of Ms) { m.dead = true; m.cause = 'test'; }
const acts = K.map(() => ({}));
for (let s = 0; s < 96 * 3; s++) { E.sim(); K.forEach((a, i) => { if (!a.dead && !a.asleep) acts[i][a.act] = (acts[i][a.act] || 0) + 1; }); if (s % 32 === 31) console.log('hours after', (s + 1) / 4, K.map((a) => a.name + ' ' + (a.age / E.TY).toFixed(1) + ' ' + a.x + ',' + a.y + (a.dead ? ' dead' : '') + ' w' + Math.round(a.w)).join(' | ')); }
console.log('began', JSON.stringify(from)); K.forEach((a, i) => console.log(a.name, 'acts', JSON.stringify(acts[i]), 'mom at', a.mom && a.mom.x + ',' + a.mom.y, 'gone', a.mom && a.mom.gone, 'mf', JSON.stringify(a.mf), 'mw', JSON.stringify(a.mw), 'cx', a.cx, a.cy));
