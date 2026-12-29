// Entry 457: how many hunters stand round the band, against the density the code aims for. Measuring only. Args: seed days.
const fs = require('fs'), G = require('path').resolve(__dirname, '../../..');
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const SEED = +(process.argv[2] || 11), DAYS = +(process.argv[3] || 60), W = 200, H = 240, RZ = 18;
const E = createEngine({ valley: { W, H, lat: -0.122 }, yearDays: 365 }); E.setSeed(SEED);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
E.startLog();
const DENS = { Hyena: 7, Leopard: 6.8, 'Sabre-tooth': 1.4, Dinofelis: 1.4, Homotherium: 1.4 }, days = [], ids = new Map(), died = {}, life = {};
for (let d = 0; d < DAYS; d++) {
  for (let q = 0; q < E.DAY; q++) { E.sim(); for (const a of E.state().ag) if (a.sp === 2) { if (a.dead && !ids.get(a.id)?.dead) { died[a.S.n + ':' + a.cause] = (died[a.S.n + ':' + a.cause] || 0) + 1; ids.set(a.id, { dead: 1 }); } else if (!ids.has(a.id)) ids.set(a.id, { n: a.S.n, nc: !!a.newcomer }); } }
  const S = E.state(), alt = E.alt(), hum = S.ag.filter((a) => a.sp === 0 && !a.dead && !a.gone); if (!hum.length) break;
  const inn = new Uint8Array(W * H); let Z = 0;
  for (const h of hum) for (let y = h.y - RZ; y <= h.y + RZ; y++) for (let x = h.x - RZ; x <= h.x + RZ; x++) if (x >= 0 && x < W && y >= 0 && y < H) inn[y * W + x] = 1;
  for (let i = 0; i < W * H; i++) if (inn[i] && !S.water[i] && !S.rock[i] && !S.pit[i] && alt[i] < 1.5) Z++;
  const km2 = Z * 0.0625, n = {}, near = {}; let young = 0;
  for (const a of S.ag) if (a.sp === 2 && !a.dead && !a.gone) { life[a.S.n] = (life[a.S.n] || 0) + 1; if (inn[a.y * W + a.x]) { n[a.S.n] = (n[a.S.n] || 0) + 1; if (a.age < a.S.mat) young++; } }
  days.push({ d, apes: hum.length, km2: +km2.toFixed(0), n, young });
}
const use = days.filter((x) => x.d >= 5), out = { seed: SEED, days: days.length, kinds: {} };
for (const k of Object.keys(DENS)) { const area = use.reduce((t, x) => t + x.km2, 0), cnt = use.reduce((t, x) => t + (x.n[k] || 0), 0);
  out.kinds[k] = { aim: DENS[k], found: +((100 * cnt) / area).toFixed(2), ratio: +((100 * cnt) / area / DENS[k]).toFixed(2), daysOver: +(use.filter((x) => (x.n[k] || 0) > (DENS[k] * x.km2) / 100).length / use.length).toFixed(2) }; }
const log = E.huntLog() || []; out.hunts = {};
for (const h of log) { const o = out.hunts[h.k] || (out.hunts[h.k] = { tries: 0, kills: 0, hominins: 0 }); o.tries++; if (h.hit || h.wound) o.kills++; if (h.prey === 'Hominin') o.hominins++; }
for (const k in out.hunts) { const y = (life[k] || 0) / 365; out.hunts[k].hunterYears = +y.toFixed(2); out.hunts[k].triesPerYear = +(out.hunts[k].tries / y).toFixed(0); out.hunts[k].killsPerYear = +(out.hunts[k].kills / y).toFixed(0); }
out.newcomers = [...ids.values()].filter((v) => v.nc).length; out.died = died; out.perDay = days;
fs.writeFileSync(__dirname + '/result-seed' + SEED + '.json', JSON.stringify(out, null, 1));
const s = { ...out }; delete s.perDay; console.log(JSON.stringify(s)); console.log(days.filter((x) => x.d % 5 === 0).map((x) => 'd' + x.d + ' ' + x.apes + ' apes ' + x.km2 + 'km2 ' + JSON.stringify(x.n) + ' young ' + x.young).join('\n'));
