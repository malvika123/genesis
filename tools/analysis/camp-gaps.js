// Genesis — how far apart can the camps of several bands be on the real Earth map? (entry 116, Opus 20 Nov: is the 7-8 square gap set by the homeland itself or by the rule that keeps camps 10 squares from every hunter?) Reads only; no world is run after the reset.
// For each seed: the homeland sites (as creatures.js homeSite: strict set first, then the wide one), then a greedy farthest-point choice of 4 camps (first camp = the world's own first camp), (a) with no hunter rule and (b) away from the world's hunters by 10 squares. Prints the least gap between the 4 camps and the number of sites.
// Usage: node tools/analysis/camp-gaps.js SEEDS      (SEEDS like 1-12)
// Copyright (c) 2026 Malvika Sen. MIT License.
const { engineSource } = require('../engine'), X = require('../experiment-core');
const S = X.fromArgs({ 'band-sites-africa': true }); S.cfg.siteProbe = true;
const seeds = X.seedList(process.argv[2] || '1-12');
const rows = [];
for (const seed of seeds) {
  const E = new Function(engineSource() + '\nreturn { setSeed, reset, ag: () => ag, sites: () => HOMESITES, W: () => W, BANDAT: () => BANDAT };')();
  E.setSeed(seed); E.reset(S.cfg);
  const wrap = E.W(), d = (a, b) => { let dx = Math.abs(a[0] - b[0]); if (dx > wrap / 2) dx = wrap - dx; return Math.hypot(dx, a[1] - b[1]); };
  const [strict, wide, afr] = E.sites(), hunters = E.ag().filter((a) => a.sp === 2).map((a) => [a.x, a.y]), first = E.BANDAT();
  const pick = (sites, ban) => {
    const pool = sites.filter((s) => !ban || !hunters.some((h) => d(s, h) < 10));
    const camps = [first];
    for (let k = 1; k < 4 && pool.length; k++) { let best = null, bd = -1; for (const s of pool) { const m = Math.min(...camps.map((c) => d(s, c))); if (m > bd) (bd = m), (best = s); } camps.push(best); }
    let least = 1e9; for (let i = 0; i < camps.length; i++) for (let j = i + 1; j < camps.length; j++) least = Math.min(least, d(camps[i], camps[j]));
    return { n: pool.length, least: camps.length === 4 ? least : NaN };
  };
  rows.push({ seed, strict: strict.length, wide: wide.length, a: pick(strict.length ? strict : wide, false), b: pick(strict.length ? strict : wide, true), aw: pick(wide, false), bw: pick(wide, true), af: pick(afr || [], false), afw: pick(afr || [], true), nAfr: (afr || []).length });
}
const f = (x) => (isNaN(x) ? '-' : x.toFixed(1));
console.log('seed | strict sites / wide sites / africa sites | least gap of 4 camps: strict, no hunter rule | strict, with the hunter rule (10 squares) | wide, no rule | wide, with rule | AFRICA, no rule | AFRICA, with rule');
for (const r of rows) console.log(`${r.seed} | ${r.strict} / ${r.wide} / ${r.nAfr} | ${f(r.a.least)} | ${f(r.b.least)} | ${f(r.aw.least)} | ${f(r.bw.least)} | ${f(r.af.least)} | ${f(r.afw.least)}`);
const med = (k) => { const v = rows.map((r) => r[k].least).filter((x) => !isNaN(x)).sort((a, b) => a - b); return v.length ? v[v.length >> 1] : NaN; };
console.log(`medians: strict no rule ${f(med('a'))}, strict with rule ${f(med('b'))}, wide no rule ${f(med('aw'))}, wide with rule ${f(med('bw'))}, AFRICA no rule ${f(med('af'))}, AFRICA with rule ${f(med('afw'))}`);
