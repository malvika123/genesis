// Entry 418 probe: why do apes sleep on the ground at night with a climbable tree in or next to their square (entry 416: 16 of 27 night
// ground kills)? Seed 11, entry 416's K = 0 world, 30 days. Records every onset of sleep on the ground (awake -> asleep, not up) and every
// ape found asleep on the ground at the first night step. Diagnostics only. Copyright (c) 2026 Malvika Sen. MIT License.
const fs = require('fs');
const { createEngine } = require('../../../tools/engine'), X = require('../../../tools/experiment-core'), R = require('../../../tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 30);
const SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, ...(process.argv[4] ? JSON.parse(process.argv[4]) : {}) };
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
const cfg = X.fromArgs({ ...R.ON, ...SET }).cfg;
E.reset({ ...cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const W = V.W, H = V.H, { tree } = E.forest(), TM = cfg.treeMin ?? 0.4;
const nearT = (x, y) => { for (let r = 0; r <= 20; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const yy = y + dy, xx = ((x + dx) % W + W) % W; if (yy >= 0 && yy < H && tree[yy * W + xx] >= TM) return r; } return 99; };
globalThis.__DT = { pulled: 0 };
const prev = new Map(), wasNight = new Map(), EV = [];
for (let s = 0; s < DAYS * E.DAY; s++) {
  E.sim();
  const st = E.state(), day = Math.floor(s / E.DAY);
  for (const a of st.ag) {
    if (a.sp !== 0 || a.dead || a.gone) continue;
    const night = E.isNightAt(a.x), p = prev.get(a.id), wn = wasNight.get(a.id);
    const rec = (kind) => { const m = a.mom && !a.mom.dead && !a.mom.gone ? a.mom : null; EV.push({ kind, day, step: s % E.DAY, name: a.name, age: +(a.age / (365 * E.DAY)).toFixed(1), grown: a.age >= a.S.mat, founder: !!a.founder, night, treeHere: +tree[a.y * W + a.x].toFixed(2), climbable: tree[a.y * W + a.x] >= TM, nearT: nearT(a.x, a.y), prevAct: p ? p.act : null, e: Math.round(a.e), w: Math.round(a.w), hp: Math.round(a.hp), dk: +E.duskK(a).toFixed(2), sl: +(a.sl || 0).toFixed(2), wn: +(a.S.mat * a.S.wn / (365 * E.DAY)).toFixed(1), fear: +(a.fear || 0).toFixed(2), motherUp: m ? !!m.up : null, motherSameSq: m ? m.x === a.x && m.y === a.y : null }); };
    if (a.asleep && !a.up && p && !p.asleep) rec('fell asleep on ground');
    if (night && !wn && a.asleep && !a.up && p && p.asleep) rec('asleep on ground as night came');
    prev.set(a.id, { asleep: a.asleep, act: a.act, up: a.up });
    wasNight.set(a.id, night);
  }
}
fs.writeFileSync(__dirname + '/probe-seed' + SEED + (process.argv[4] ? '-' + Object.keys(JSON.parse(process.argv[4])).join('+') : '') + '.json', JSON.stringify(EV));
const g = (A, f) => { const o = {}; for (const t of A) { const k = f(t); o[k] = (o[k] || 0) + 1; } return JSON.stringify(o); };
console.log('events', EV.length, g(EV, (t) => t.kind + (t.night ? ' (night)' : ' (day)')));
const N = EV.filter((t) => t.night);
console.log('night ground sleep: climbable here', g(N, (t) => t.climbable), 'nearest tree sq', g(N, (t) => Math.min(t.nearT, 5)), 'grown', g(N, (t) => t.grown), 'founder', g(N, (t) => t.founder));
console.log('night: prev act', g(N, (t) => t.prevAct), 'kids: mother up', g(N.filter((t) => !t.grown), (t) => t.motherUp + '/same' + t.motherSameSq ));
console.log('night with tree here: e<20 or w<20', g(N.filter((t) => t.climbable), (t) => t.e < 20 || t.w < 20), 'hp<40', g(N.filter((t) => t.climbable), (t) => t.hp < 40));
console.log('dusk-tree pulled', globalThis.__DT.pulled);
const A = EV.filter((t) => t.grown);
console.log('grown onsets: duskK', g(A, (t) => t.dk === 0 ? '0' : t.dk < 1 ? 'part' : '1'), 'sleep pressure', g(A, (t) => (t.sl >= 1 ? 'forced>=1' : t.sl >= 0.45 ? '0.45-1' : '<0.45')), 'night', g(A, (t) => t.night));
console.log('grown onsets with duskK 0: night?', g(A.filter((t) => t.dk === 0), (t) => t.night), 'kid weaning age (yr)', EV.find((t) => !t.grown)?.wn);
