// Entry 486: where the energy of Kana, Sorami (also nursing) and Sote (no child) went, days 36-54, by the line of code that charged it, units a day.
const G = require('path').resolve(__dirname, '../../..'), { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const F = E.state().ag.filter((a) => ['Kana', 'Sorami', 'Sote'].includes(a.name));
for (let s = 0; s < 96 * 36; s++) E.sim();
// the ledger adds up by line for everyone; a trap on each followed ape's energy splits it: whatever lines moved while hers changed
const L = new Map(F.map((a) => [a, {}])), e0 = new Map(F.map((a) => [a, a.e]));
let last = {};
const Q = (globalThis.__EL = new Proxy({}, { set(t, k, v) { const d = v - (t[k] || 0); t[k] = v; last = { k, d }; return true; } }));
for (const a of F) { let er = a._er || 0; Object.defineProperty(a, '_er', { configurable: true, get: () => er, set: (v) => { const d = v - er; er = v; const o = L.get(a); o[last.k] = (o[last.k] || 0) + d; } }); }
globalThis.__LED = {};
for (const a of F) { a._kc = {}; a._ot = {}; }
for (let s = 0; s < 96 * 18; s++) E.sim();
for (const a of F) { console.log(a.name, 'energy', Math.round(e0.get(a)), '->', Math.round(a.e), 'kg', E.body(a).kg.toFixed(0), '\n  per day by line:', Object.entries(L.get(a)).sort((p, q) => Math.abs(q[1]) - Math.abs(p[1])).slice(0, 14).map(([k, v]) => k + ' ' + (v / 18).toFixed(2)).join(', '), '\n  eaten by kind a day:', Object.entries(a._kc).map(([k, v]) => k + ' ' + (v / 18).toFixed(1)).join(', '), '\n  other:', JSON.stringify(a._ot).slice(0, 300)); }
