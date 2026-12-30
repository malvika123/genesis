// Entry 486: what Kana ate on days 36-72, and what lay in reach, with --come-down on or off (argument). Per 3 days.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'come-down': process.argv[2] !== 'off' }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const K = E.state().ag.find((a) => a.name === 'Kana'), O = E.state().ag.filter((a) => a.sp === 0 && a.sex && a.age >= a.S.smat && a !== K);
const mk = () => ({ n: 0, eat: 0, up: 0, sleep: 0, bare: 0, ev: {}, sq: new Set(), got: 0, gut: 0, tried: {} });
let k = mk(), o = mk();
const see = (a, q) => { q.n++; q.sleep += a.asleep ? 1 : 0; q.gut += E.gutFill(a); if (!a.asleep) q.up += a.up ? 1 : 0; q.sq.add(a.x + ',' + a.y); q.got += a._got || 0; if (a.act === 9 && !a.asleep) { q.eat++; const e = (a.led && a.led.last) || (a._got > 0 ? 'food' : 'nothing'); q.tried[e] = (q.tried[e] || 0) + 1; if (a.up) q.upEat = (q.upEat || 0) + 1; } };
for (let s = 0; s < 96 * 72 && !K.dead; s++) {
  E.sim(); see(K, k); for (const a of O) if (!a.dead) see(a, o);
  if (s % 288 === 287) { const say = (n, q) => n + ' eats ' + ((24 * q.eat) / q.n).toFixed(1) + ' h/day (' + (((q.upEat || 0) / Math.max(1, q.eat)) * 100).toFixed(0) + '% up a tree), brought in ' + ((96 * q.got) / q.n).toFixed(0) + ' a day, with something ' + JSON.stringify(q.tried) + ', stomach ' + (q.gut / q.n).toFixed(2) + ', squares ' + q.sq.size;
    if (s > 96 * 30) console.log('day', (s + 1) / 96, 'Kana energy', Math.round(K.e), 'health', Math.round(K.hp), 'milk', K.milk ? 'yes' : 'no', 'at', K.x + ',' + K.y, 'fed up', +(K._gu || 0).toFixed(2), 'last', K.ev[2], '\n   ', say('Kana', k), '\n   ', say('others', o)); k = mk(); o = mk(); }
}
