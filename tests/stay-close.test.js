// --stay-close (entry 525): a mother and the young that still depends on her stay together: by pulls, never by order.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function world(on) {
  globalThis.__USED = {}; globalThis.__PK = [];
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true, 'stay-close': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  return E;
}
const pairs = (E) => E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.mom && !a.mom.dead && a.age > 4 * E.TY && a.age < 8 * E.TY);

test('what draws it is to be nearer: from the next square only the step that gets there counts; beside her, every step away costs', () => {
  const E = world(true), { pullNear } = E.stay(), P = (dx, dy) => { const r = new Array(18).fill(0); pullNear(r, dx, dy, 1); return r.slice(0, 8).map((v) => +v.toFixed(2)); };
  const next = P(1, 0), top = Math.max(...next); assert.equal(next.filter((v) => v === top).length, 1); assert.ok(top > 0.99); assert.ok(next.filter((v) => v !== top).every((v) => v <= 0), 'a step to either side does not get there: ' + next);
  assert.ok(P(0, 0).every((v) => v === -1), 'beside her: ' + P(0, 0));
  const far = P(20, 0); assert.ok(Math.max(...far) > 0.99 && far.filter((v) => v > 0.6).length === 3, 'far off, the steps to either side bring it nearer too: ' + far);
});

test('a small body walks at the pace its legs allow: a child of four to eight keeps up with a mother who strolls', () => {
  const E = world(true), { sizeShare } = E.stay(), L = E.laws().young.paceBySize.v;
  for (const a of pairs(E)) { const s = sizeShare(a) ** L; assert.ok(s > 0.7 && s < 1, a.name + ' ' + s); }
  const old = E.state().ag.find((a) => a.sp === 0 && a.age > a.S.mat * 1.5); assert.ok(sizeShare(old) ** L > 0.97, 'grown: full pace');
});

test('the young have their turn after their mothers, and nobody is lost or doubled by it', () => {
  const E = world(true), before = new Set(E.state().ag); E.stay().atHerHeels();
  const ag = E.state().ag, at = new Map(ag.map((a, i) => [a, i])); assert.equal(ag.length, before.size); assert.equal(at.size, before.size);
  for (const a of ag) { assert.ok(before.has(a)); if (a.mom && at.has(a.mom)) assert.ok(at.get(a.mom) < at.get(a), a.name + ' before its mother'); }
});

// how much of two days a child of 4 to 8 is out of its mother's 250 m; and how soon a lost one is heard
function days(on) {
  const E = world(on); let n = 0, out = 0, far = 0;
  for (let s = 0; s < 192; s++) { E.sim(); for (const a of pairs(E)) { n++; const d = Math.max(Math.abs(a.x - a.mom.x), Math.abs(a.y - a.mom.y)); if (d) out++; if (d > 2) far++; } }
  return { E, n, out: out / n, far: far / n, used: { ...globalThis.__USED } };
}
test('a child of 4 to 8 is with its mother nearly always, as real ones are; with the switch off, half the time or less', () => {
  const on = days(true), off = days(false);
  if (process.env.SAY) console.log('on', on.out.toFixed(3), on.far.toFixed(3), 'off', off.out.toFixed(3), off.far.toFixed(3));
  assert.ok(on.n > 300 && on.out < 0.12, 'out of her square ' + on.out); assert.ok(on.far < 0.02, 'over 500 m ' + on.far); assert.ok(off.out > 0.4, 'off: ' + off.out);
  for (const k of ['stayClose:follows', 'stayClose:holds', 'stayClose:waits', 'stayClose:together']) { assert.ok(on.used[k], k + ' never ran'); assert.ok(!off.used[k], k + ' ran with the switch off'); }
});

test('a child that has lost its mother cries within the hour (before, after twelve hours), and the ache fades with the weeks', () => {
  const lost = (on) => { // every mother is set down 3 km from her child of 4 to 8: in how many of the next eight quarters of an hour does a child cry?
    const E = world(on); for (let s = 0; s < 4; s++) E.sim();
    const seen = new Set(), ps = pairs(E).filter((a) => !seen.has(a.mom) && seen.add(a.mom)); let cries = 0, n = 0, late = 0, ln = 0; // the chance it cries, added up (steadier than counting the draws); 'late': in the second hour
    for (const a of ps) if (a.knw) { const p = a.knw.get(a.mom.id); if (p) p.none = true; }
    for (let s = 0; s < 8; s++) {
      for (const a of ps) { const m = a.mom; m.x = a.x > 50 ? a.x - 14 : a.x + 14; m.y = a.y; a.asleep = false; a.sl = 0; a.e = a.w = 95; a.painA = a.cold = a.fear = 0; }
      E.sim(); for (const a of ps) { const c = a.zv ? a.zv[1] : 0; n++; cries += c; if (s >= 4) { late += c; ln++; } }
    }
    return { first: (cries - late) / (n - ln), late: late / ln, n, E, a: ps[0], m: ps[0].mom };
  };
  const on = lost(true), off = lost(false);
  if (process.env.SAY) console.log('chance of a cry in a quarter of an hour, first hour and second: on', on.first.toFixed(3), on.late.toFixed(3), 'off', off.first.toFixed(3), off.late.toFixed(3), 'n', on.n);
  assert.ok(on.n >= 24 && on.late > 0.15 && on.late > 3 * off.late, 'second hour ' + on.late + ', off ' + off.late); assert.ok(on.first > off.first && on.first < on.late, 'it grows within the hour: ' + on.first);
  const { lostFor } = on.E.stay(), t = on.E.state().tick, at = (h) => { on.a.ntc = undefined; on.a.knw = new Map([[on.m.id, { x: 0, y: 0, t: t - h * 4, o: on.m }]]); return lostFor(on.a, on.m); };
  assert.ok(at(0.5) > 0.3 && at(0.5) < 0.7, 'half an hour ' + at(0.5)); assert.equal(at(3), 1); assert.ok(at(24 * 12) > 0.3 && at(24 * 12) < 0.7, 'twelve days ' + at(24 * 12)); assert.equal(at(24 * 25), 0);
});

// A dry place some squares from drinking water that the two know, with no water in between within sight of where they stand
function dryPlace(E, from) {
  const G = E.grid(), water = (x, y) => E.drinkable(G.idx ? G.idx(x, y) : y * 100 + x), wet = (x, y) => x >= 0 && y >= 0 && x < 100 && y < 120 && water(x, y), land = (x, y) => !E.state().water[y * 100 + x];
  for (let R = 4; R <= 6; R++) for (const p of from) for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== R) continue; const x = p.x + dx, y = p.y + dy; if (x < 5 || y < 5 || x > 94 || y > 114 || !land(x, y)) continue;
    let dry = true; for (let b = -3; b <= 3 && dry; b++) for (let c = -3; c <= 3; c++) if (wet(x + c, y + b) || !land(x + c, y + b)) { dry = false; break; }
    if (dry && wet(p.x, p.y)) return { x, y, p };
  }
  return null;
}
test('thirst comes before the bond: a parched child beside its mother cries, she feels it, and it reaches the water they know within the day, she with it', () => {
  const E = world(true); for (let s = 0; s < 70; s++) E.sim(); // to the morning after
  const got = [];
  for (const k of pairs(E).slice(0, 4)) {
    const m = k.mom, places = [...(m.wp || []), ...(k.wp || [])], at = dryPlace(E, places); if (!at) continue;
    for (const o of [k, m]) { o.x = at.x; o.y = at.y; o.up = 0; o.asleep = false; o.sl = 0.05; o.fear = 0; o.e = 90; o.hp = 100; } k.w = 20; m.w = 95; k.fear = 0.6;
    for (const o of [k, m]) if (!(o.wp || []).some((q) => q.x === at.p.x && q.y === at.p.y)) (o.wp = o.wp || []).push({ x: at.p.x, y: at.p.y, t: E.state().tick, f: E.state().tick - 960, s: 0.9 });
    got.push({ k, m, at, least: 20, t: null });
  }
  assert.ok(got.length >= 2, 'found places for ' + got.length); globalThis.__USED = {};
  for (let s = 0; s < 96; s++) { E.sim(); for (const g of got) { g.least = Math.min(g.least, g.k.w); if (g.t === null && (g.k.w > 60 || g.k.dead)) { g.t = s; g.dead = g.k.dead; g.apart = Math.max(Math.abs(g.k.x - g.m.x), Math.abs(g.k.y - g.m.y)); } } }
  if (process.env.SAY) console.log(got.map((g) => g.k.name + ' ' + (g.k.age / E.TY).toFixed(1) + ' y: drank after ' + (g.t === null ? 'never' : (g.t / 4).toFixed(1) + ' h') + ', least ' + g.least.toFixed(0) + ', mother ' + g.apart + ' squares off').join(' | '), JSON.stringify(Object.fromEntries(Object.entries(globalThis.__USED).filter(([c]) => c.startsWith('stayClose')))));
  for (const g of got) assert.ok(g.t !== null && !g.dead, g.k.name + ' did not reach water in a day'); assert.ok(got.filter((g) => g.apart <= 1).length >= got.length / 2, 'the mothers stayed behind');
  for (const k of ['stayClose:thirstyCry', 'stayClose:kidThirst', 'stayClose:needFirst']) assert.ok(globalThis.__USED[k], k + ' never ran');
});
