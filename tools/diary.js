// Genesis — The diary: follows chosen creatures through a run from outside and writes down everything about their lives, hour by hour and event by
// event (docs/stories/README.md). It only reads: it changes nothing, draws no random number, and the world is the same with or without it.
// Copyright (c) 2026 Malvika Sen. MIT License.
//   const D = require('./diary')(E, [child, mother]);  after each E.sim(): D.step();  at the end: D.save(folder)
const fs = require('fs'), path = require('path');
const ACT = ['stay', 'eat', 'drink', 'sleep', 'mate', 'attack', 'give', 'take', 'drop', 'strike', 'climb'];
const FEEL = { food: 'e', water: 'w', health: 'hp', tired: 'sl', fear: 'fear', grief: 'grief', missing: 'miss', lonely: 'lo', anger: 'rage', stress: 'stress', pain: 'painA', puzzled: 'puz', cold: 'cold', heat: 'heat', mood: 'mood', hopes: 'V' };
const r2 = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 100) / 100 : v);
// the youngest child at the start whose mother is in the band, and that mother: chosen before a run, by rule
function pair(E) {
  const c = E.state().ag.filter((a) => a.sp === 0 && !a.dead && a.mom && !a.mom.dead && !a.mom.gone).sort((a, b) => a.age - b.age)[0];
  return c ? [c, c.mom] : [];
}
function diary(E, who) {
  const D = who.map((a) => ({ a, hours: [], events: [], act: {}, was: null, ended: false })), seenLog = new Set();
  const land = () => (E.ov ? E.ov() : { OX: 0, OY: 0 });
  const far = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  const snap = (a) => ({ up: !!a.up, asleep: !!a.asleep, hand: a.hand || 0, hp: a.hp, grief: a.grief || 0, puzzled: (a.puz || 0) > 0.3, preg: !!a.preg, ev: (a.ev || []).slice() });
  for (const d of D) d.was = snap(d.a);
  function step() {
    const S = E.state(), t = S.tick, day = r2(t / E.DAY), o = land();
    const logs = (S.logs || []).filter((l) => !seenLog.has(l)); for (const l of logs) seenLog.add(l);
    for (const d of D) {
      if (d.ended) continue;
      const a = d.a, say = (kind, text, more) => d.events.push({ day, kind, text, at: [a.x + o.OX, a.y + o.OY], ...more });
      for (const l of logs) { const s = typeof l === 'string' ? l : l.t || l.text || l.s || JSON.stringify(l); if (a.name && new RegExp('\\b' + a.name + '\\b').test(s)) say('log', s); }
      const n = snap(a), w = d.was;
      n.ev.forEach((e, i) => { if (e && e !== w.ev[i]) say('own', e); });
      if (n.up !== w.up) say('tree', n.up ? 'up a tree' : 'down from a tree');
      if (n.asleep !== w.asleep) say('sleep', n.asleep ? 'fell asleep' : 'woke');
      if (n.hand !== w.hand) say('hand', 'hand: ' + w.hand + ' to ' + n.hand);
      if (n.hp < w.hp - 3) say('hurt', 'health ' + r2(w.hp) + ' to ' + r2(n.hp));
      if (n.grief > w.grief + 0.2) say('grief', 'grief ' + r2(w.grief) + ' to ' + r2(n.grief));
      if (n.puzzled !== w.puzzled) say('puzzled', n.puzzled ? 'puzzled' : 'no longer puzzled');
      if (n.preg !== w.preg) say('young', n.preg ? 'carrying a young one' : 'no longer carrying');
      d.was = n;
      const k = a.act < 8 ? 'walk' : a.asleep ? 'sleep' : ACT[a.act - 8]; d.act[k] = (d.act[k] || 0) + 1;
      if (a.dead || a.gone || !S.ag.includes(a)) { d.ended = true; say('end', a.crossed ? 'walked out of the land we watch' : 'died: ' + (a.cause || 'unknown'), { years: r2(a.age / E.TY) }); }
      if (t % 4 === 0 || d.ended) {
        const near = [], hunters = [];
        for (const b of S.ag) { if (b === a || b.dead || b.herd) continue; const f = far(a, b); if (b.sp === 0 && f <= 4) near.push([b.name, r2(f / 4)]); else if (b.sp === 2 && f <= 8) hunters.push([b.S.n, r2(f / 4)]); }
        const h = { day, at: [a.x + o.OX, a.y + o.OY], did: d.act, up: n.up ? 1 : 0, near, hunters };
        for (const [k2, f] of Object.entries(FEEL)) h[k2] = r2(a[f] || 0);
        if (a.mom) h.motherKm = a.mom.dead || a.mom.gone ? null : r2(far(a, a.mom) / 4);
        d.hours.push(h); d.act = {};
      }
    }
  }
  function save(dir, about = {}) {
    fs.mkdirSync(dir, { recursive: true });
    for (const { a, hours, events } of D) {
      const g = {}; for (const [k, v] of Object.entries(a.g || {})) if (typeof v === 'number') g[k] = r2(v);
      const head = { name: a.name, sex: a.sex ? 'female' : 'male', yearsAtEnd: r2(a.age / E.TY), mother: a.mom ? a.mom.name : null, born: g, ...about };
      fs.writeFileSync(path.join(dir, a.name + '.jsonl'), [head, ...events.map((e) => ({ event: e })), ...hours.map((h) => ({ hour: h }))].map((x) => JSON.stringify(x)).join('\n') + '\n');
    }
  }
  return { step, save, D };
}
module.exports = Object.assign(diary, { pair });
