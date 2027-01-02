// Entries 525-527: the same measurements as entry 524, and how far they walk, what they do with the day, their water, gut upsets and matings. node measure.js <days> <arm> [flags JSON]; GEN = a copy of the code to run.
const fs = require('fs'), G = process.env.GEN || require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const DAYS = +(process.argv[2] || 75), ARM = process.argv[3] || 'after', FLAGS = JSON.parse(process.argv[4] || '{}');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
globalThis.__PK = []; globalThis.__FC = []; globalThis.__USED = {}; globalThis.__TREES = {}; globalThis.__MATE = {};
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, bands: 2, ...FLAGS }).cfg, valley: true, openValley: true, people: 25 });
const apes = (S) => S.ag.filter((a) => a.sp === 0 && !a.dead && !a.gone), km = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) / 4, pc = (v, n) => (n ? Math.round((100 * v) / n) + '%' : '-'), r = (v, n, d = 2) => (n ? (v / n).toFixed(d) : '-');
const med = (L) => { const q = [...L].sort((a, b) => a - b); return q.length ? q[q.length >> 1] : null; };
const out = { arm: ARM, flags: FLAGS, alive0: apes(E.state()).length, deaths: [], born: 0, months: [], visits: [], attacks: 0, hunters: [], hunts: {}, hunterDeaths: {}, asked: [], childOut: 0, childN: 0, childFar: 0, seesHunter: 0, apeAwake: 0 };
const life = (out.life = { n: 0, km: 0, back: 0, acts: {}, water: [0, 0], dry: [0, 0], upsets: 0, sick: 0, steps: 0, femReady: 0, kidWater: [0, 0], kidDry: 0 }), ACT = ['walk', 'walk', 'walk', 'walk', 'walk', 'walk', 'walk', 'walk', 'stay', 'eat', 'drink', 'sleep', 'mate', 'grab', 'give', 'pick up', 'put down', 'strike', 'climb'], last = new Map(), sickWas = new Map();
const voice = new Map(), heardBy = { siteSteps: 0, siteStepsAfterCall: 0, visits: 0, visitsAfterCall: 0 }; // a call from a sleeping square in the two hours before: as often before a visit as at any other time?
let m, known = new Set(E.state().ag.filter((a) => a.sp === 0)); const open = new Map(), asks = [], sites = { n: 0, steps: 0 };
E.startLog();
for (let s = 0; s < DAYS * 96; s++) {
  if (s % (25 * 96) === 0) out.months.push((m = { n: 0, alone250: 0, alone1km: 0, km: [], party: 0, lonely: 0, lonelyN: 0, energy: 0, energyN: 0 }));
  const was = E.state().ag.filter((a) => a.sp === 0 && !a.dead), cats = E.state().ag.filter((a) => a.sp === 2 && !a.dead); E.sim();
  const S = E.state(), A = apes(S), grown = A.filter((a) => a.age >= a.S.mat), now = new Set(S.ag), h = (S.tick / 4 + 12) % 24, night = h >= 18 || h < 5.75;
  for (const a of was) if (a.dead || !now.has(a)) out.deaths.push({ day: Math.floor(s / 96), name: a.name, years: +(a.age / E.TY).toFixed(1), cause: a.crossed ? 'left the land' : a.cause, by: a.killedBy || null, mother: a.mom ? (a.mom.dead ? 'dead' : Math.max(Math.abs(a.x - a.mom.x), Math.abs(a.y - a.mom.y)) * 250 + ' m off') : 'none' });
  for (const a of S.ag) if (a.sp === 0 && !known.has(a)) { known.add(a); out.born++; }
  for (const c of cats) if (c.dead) { const k = c.S.n + ': ' + (c.cause || '?'); out.hunterDeaths[k] = (out.hunterDeaths[k] || 0) + 1; }
  for (const a of A) {
    life.steps++; const was = sickWas.get(a) || 0; if (a.diar > was) life.upsets++; if (a.diar > 0) life.sick++; sickWas.set(a, a.diar || 0);
    if (a.age < a.S.mat) { if (a.age > 2 * E.TY) { life.kidWater[0] += a.w; life.kidWater[1]++; if (a.w < 30) life.kidDry++; } continue; }
    life.n++; const act = a.asleep ? 'sleep' : ACT[a.act]; life.acts[act] = (life.acts[act] || 0) + 1; life.water[0] += a.w; life.water[1]++; if (a.w < 30) life.dry[0]++; if (a.sex && !a.asleep && (a.rd || a.act === 12)) life.femReady++;
    const q = last.get(a) || [], p = q[q.length - 1]; if (p && (p[0] !== a.x || p[1] !== a.y)) { const d = Math.hypot(a.x - p[0], a.y - p[1]) / 4; if (d < 1) { life.km += d; if (q.length > 1 && q[0][0] === a.x && q[0][1] === a.y) life.back += d; } }
    if (!p || p[0] !== a.x || p[1] !== a.y) { q.push([a.x, a.y]); if (q.length > 2) q.shift(); } last.set(a, q);
  }
  for (const a of A) { m.lonely += a.lo; m.lonelyN++; m.energy += a.e; m.energyN++; if (!a.asleep) { out.apeAwake++; let v = 0; for (let k = 0; k < 8; k++) v = Math.max(v, a.xi[k * E.NCH + 5]); if (v > 0) out.seesHunter++; } }
  // a child of 2 to 8 years with a living mother: how often is she out of its square, and how often more than 500 m off
  for (const a of A) if (a.age > 2 * E.TY && a.age < 8 * E.TY && a.mom && !a.mom.dead && !a.mom.gone) { out.childN++; const d = Math.max(Math.abs(a.x - a.mom.x), Math.abs(a.y - a.mom.y)); if (d >= 1) out.childOut++; if (d > 2) out.childFar++; }
  if (h === 0) for (const a of grown) { const d = grown.filter((o) => o !== a).map((o) => km(a, o)), near = Math.min(50, ...d); m.n++; m.km.push(near); m.alone1km += near > 1; m.alone250 += near > 0.36; m.party += 1 + d.filter((v) => v <= 0.36).length; }
  // one that asked who is there: how far was the nearest grown one, and was anyone with it within half an hour, two hours
  for (const c of globalThis.__FC.splice(0)) { const d = Math.min(50, ...grown.filter((o) => o !== c.a).map((o) => km(c.a, o))); asks.push({ t: S.tick, a: c.a, d0: d, night }); }
  for (let i = asks.length - 1; i >= 0; i--) {
    const q = asks[i], dt = S.tick - q.t; if (q.a.dead || q.a.gone) { asks.splice(i, 1); continue; }
    if (!q.ans && grown.some((o) => o !== q.a && o.ansT !== undefined && o.ansT >= q.t && o.askedT >= q.t)) q.ans = dt + 1;
    if (!q.j && grown.some((o) => o !== q.a && km(o, q.a) <= 0.36)) q.j = dt + 1;
    if (dt >= 8) { out.asked.push([+q.d0.toFixed(2), q.night ? 1 : 0, q.ans && q.ans <= 4 ? 1 : 0, q.j && q.j <= 3 ? 1 : 0, q.j ? 1 : 0]); asks.splice(i, 1); }
  }
  for (const a of A) if (!a.asleep && a.saidT === S.tick && (a.said === 1 || a.said === 2)) voice.set(a.x + a.y * 1000, S.tick);
  const called = (k) => { for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) { const t = voice.get(k + xx + yy * 1000); if (t !== undefined && S.tick - t <= 8) return true; } return false; };
  // a hunter in a square where a grown ape sleeps or sits in a tree at night, and how long it stays
  const seen = new Set();
  if (night) {
    const at = new Set(grown.filter((a) => a.asleep || a.up).map((a) => a.x + a.y * 1000)); sites.n += at.size; sites.steps++; for (const k of at) { heardBy.siteSteps++; if (called(k)) heardBy.siteStepsAfterCall++; }
    for (const c of S.ag) if (c.sp === 2 && !c.dead && !c.gone && !c.asleep && at.has(c.x + c.y * 1000)) { const key = c.id + ':' + (c.x + c.y * 1000); seen.add(key); if (!open.has(key)) { heardBy.visits++; if (called(c.x + c.y * 1000)) heardBy.visitsAfterCall++; } const v = open.get(key) || { who: c.S.n, n: 0 }; v.n++; open.set(key, v); }
  }
  for (const [key, v] of open) if (!seen.has(key)) { out.visits.push([v.who, v.n * 15]); open.delete(key); }
  if (s % 96 === 95) {
    for (const k of E.huntLog()) { const o = out.hunts[k.k] || (out.hunts[k.k] = { tries: 0, kills: 0, atApes: 0 }); o.tries++; if (k.hit) o.kills++; if (k.prey === 'Hominin') o.atApes++; } E.startLog();
    if (s % 480 === 479) { const H = S.ag.filter((a) => a.sp === 2 && !a.dead), by = {}; for (const c of H) { const o = by[c.S.n] || (by[c.S.n] = [0, 0]); o[0]++; o[1] += c.e; } out.hunters.push({ day: (s + 1) / 96, by: Object.fromEntries(Object.entries(by).map(([k, [n, e]]) => [k, [n, Math.round(e / n)]])) }); }
    out.mate = { n: (globalThis.__MATE.wasFertile || 0) + (globalThis.__MATE.notFertile || 0), conceived: globalThis.__MATE.conceived || 0 }; out.heardBy = heardBy; out.alive = A.length; out.days = (s + 1) / 96; out.attacks = globalThis.__PK.length; out.sites = +(sites.n / Math.max(1, sites.steps)).toFixed(1); out.trees = globalThis.__TREES; out.used = Object.fromEntries(Object.entries(globalThis.__USED).filter(([k]) => /clearLine|farCall|soundWakes|roostHunt|stayClose|needPulls/.test(k)));
    out.pk = globalThis.__PK.map((k) => [k.day, k.localHour, k.hunter, k.name, k.victimAge, k.up ? 1 : 0, k.asleep ? 1 : 0, k.res, k.adultsWithin3]);
    fs.writeFileSync(__dirname + '/result-' + ARM + '.json', JSON.stringify(out));
  }
}
const yrs = (out.alive0 * DAYS) / 365, L = out.visits.filter((v) => v[0] === 'Leopard').map((v) => v[1]), Q = out.asked;
console.log(ARM, JSON.stringify(FLAGS), '|', DAYS, 'days | alive', out.alive0, '->', out.alive, '| born', out.born, '| deaths', out.deaths.map((d) => d.day + ':' + d.name + ' (' + d.years + ') ' + (d.by || d.cause)).join(', ') || 'none');
console.log('attacks on apes', out.attacks, '=', (out.attacks / yrs).toFixed(2), 'an ape-year; up a tree', out.pk.filter((k) => k[5]).length, 'asleep', out.pk.filter((k) => k[6]).length, '; by', JSON.stringify(out.pk.reduce((t, k) => ((t[k[2]] = (t[k[2]] || 0) + 1), t), {})));
console.log('an awake ape has a hunter in view', pc(out.seesHunter, out.apeAwake), 'of the time');
out.months.forEach((o, i) => console.log('days', i * 25 + 1 + '-' + (i + 1) * 25, '| midnight: nobody within a square', pc(o.alone250, o.n), ', within 1 km', pc(o.alone1km, o.n), ', nearest (median)', (med(o.km) || 0).toFixed(2), 'km, together', r(o.party, o.n, 1), '| lonely', r(o.lonely, o.lonelyN), '| energy', r(o.energy, o.energyN, 0)));
console.log('a child of 2-8 with a living mother: not in her square', pc(out.childOut, out.childN), ', more than 500 m off', pc(out.childFar, out.childN));
for (const [n, f] of [['all', () => true], ['by day', (q) => !q[1]], ['in the dark', (q) => q[1]]]) { const q = Q.filter(f); console.log('asked', n, q.length, '| nearest then (median)', med(q.map((v) => v[0])), 'km | answered in 45 min', pc(q.filter((v) => v[2]).length, q.length), '| somebody with it in 30 min', pc(q.filter((v) => v[3]).length, q.length), ', in 2 h', pc(q.filter((v) => v[4]).length, q.length)); }
console.log('sleeping squares', out.sites, '| leopard visits', L.length, '=', pc(L.length * 10, out.sites * DAYS * 10), 'of site-nights, median', med(L), 'min, longest', Math.max(0, ...L), ', over an hour', pc(L.filter((v) => v > 60).length, L.length), '| all hunters', out.visits.length);
console.log('a call within 250 m in the two hours before: at any sleeping square', pc(heardBy.siteStepsAfterCall, heardBy.siteSteps), 'of the time; when a hunter came', pc(heardBy.visitsAfterCall, heardBy.visits), 'of', heardBy.visits);
console.log('the grown walk', ((96 * life.km) / life.n).toFixed(1), 'km a day,', pc(life.back, life.km), 'of it straight back to the square just left | hours a day:', Object.entries(life.acts).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + ((24 * v) / life.n).toFixed(1)).join(', '));
console.log('water, grown', r(life.water[0], life.water[1], 0), ', very dry', pc(life.dry[0], life.n), '| the young over 2', r(life.kidWater[0], life.kidWater[1], 0), ', very dry', pc(life.kidDry, life.kidWater[1]), '| gut upsets', life.upsets, '=', ((365 * 96 * life.upsets) / life.steps).toFixed(2), 'an ape-year,', pc(life.sick, life.steps), 'of the time sick');
console.log('matings', out.mate.n, '=', ((4 * out.mate.n) / Math.max(1, life.femReady)).toFixed(2), 'an hour for a waking female who is ready; conceived', out.mate.conceived);
console.log('the young who died:', out.deaths.filter((d) => d.years < 8).map((d) => d.day + ' ' + d.name + ' (' + d.years + ') ' + (d.by || d.cause) + ', mother ' + d.mother).join('; ') || 'none', '| attacks on those under 8:', out.pk.filter((k) => k[4] < 8).length, ', by day', out.pk.filter((k) => k[1] >= 6 && k[1] < 18).length);
console.log('hunts:', Object.entries(out.hunts).map(([k, o]) => k + ' ' + o.tries + ' tries ' + o.kills + ' kills').join('; '));
console.log('hunters, number and energy, every 15 days:', out.hunters.filter((_, i) => i % 3 === 2).map((o) => 'day ' + o.day + ' ' + Object.entries(o.by).map(([k, v]) => k + ' ' + v.join('/')).join(', ')).join(' | '));
console.log('hunters dead:', JSON.stringify(out.hunterDeaths), '| marks', JSON.stringify(out.used));
// After the results are written: three more days, by daylight, in which every waking grown ape and hunter is asked whom it notices, by how far off the other stands. (Asking takes from the world's luck, so it comes last.)
const on = !!(E.sight && R.RUN_WORLD['clear-line'] && FLAGS['clear-line'] !== false), T = {};
for (let s = 0; s < 288; s++) {
  E.sim(); const st = E.state(), h = (st.tick / 4 + 12) % 24; if (h < 8 || h > 16) continue;
  for (const a of st.ag) {
    if ((a.sp !== 0 && a.sp !== 2) || a.dead || a.asleep || a.age < a.S.mat) continue;
    E.watch(a); a.view = []; const keep = { hd: a.hd, ntc: a.ntc && new Map(a.ntc), knw: a.knw && new Map(a.knw), stT: a.stT, besideOwn: a.besideOwn, besideFam: a.besideFam, nearOwn: a.nearOwn, nearFam: a.nearFam, orKeys: a.orKeys };
    E.sense(a, new Float32Array(a.xi.length), false); const V = new Set(a.view); E.watch(null);
    for (const o of st.ag) {
      if (o === a || o.dead || o.sp === 3) continue; const d = Math.hypot(o.x - a.x, o.y - a.y); if (d > 8.49) continue;
      const k = (a.sp ? 'hunter' : 'ape') + ' sees ' + (o.sp === a.sp && o.k === a.k ? 'its own kind' : o.sp === 0 ? 'ape' : o.sp === 2 ? 'hunter' : 'other animal'), q = (T[k] || (T[k] = Array.from({ length: 9 }, () => [0, 0])))[Math.round(d)];
      q[1]++; if (on ? E.sight().noticed(a, o) : d === 0 || V.has(o.y * 100 + o.x)) q[0]++;
    }
    Object.assign(a, keep);
  }
}
out.sees = T; fs.writeFileSync(__dirname + '/result-' + ARM + '.json', JSON.stringify(out));
console.log('who is noticed, by distance, in daylight:'); for (const [k, q] of Object.entries(T)) console.log('  ' + k + ':', q.map(([n, t], i) => (i * 0.25).toFixed(2) + ' km ' + (t > 30 ? pc(n, t) : '-')).join(', '));
