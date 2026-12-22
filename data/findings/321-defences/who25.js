// Entry 205: who dies of hunger, by sex, age and nursing? Each person is classed by the last state seen (every 4th step): juvenile (below maturity), adult male, adult female pregnant, adult female nursing (a.milk with milk left), adult female other, elder (age past 0.8 of lifespan). For each class: people, hunger deaths, predator deaths, alive at the end. Standard settings, normal supply, mating reward as default.
globalThis.__TDW = []; globalThis.__WS = {};
const H = (process.env.GEN || process.env.HOME + '/genesis') + '/', fs = require('fs');
const { createEngine } = require(H + 'tools/engine'), X = require(H + 'tools/experiment-core');
if (process.env.SPINCACHE) require(H + "tools/spincache").install(process.env.SPINCACHE);
const bundle = fs.readFileSync(H + 'tools/validate.js', 'utf8').match(/const bundle = '([^']+)'/)[1].split(/\s+/);
const f = {};
for (let i = 0; i < bundle.length; i++) { if (!bundle[i].startsWith('--')) continue; const k = bundle[i].slice(2); f[k] = i + 1 < bundle.length && !bundle[i + 1].startsWith('--') ? (isNaN(+bundle[i + 1]) ? bundle[i + 1] : +bundle[i + 1]) : true; }
f['valley-speed'] = 1; f['dens-tau'] = 1; f.fidelity = 3; f['berry-aversion'] = 30; f.gam = 0.97;
if (process.env.PD) f['practice-days'] = +process.env.PD; if (process.env.WH) f['work-heat'] = +process.env.WH; if (process.env.CF) f['confront'] = true; if (process.env.PN) f['pans'] = true; if (process.env.IR) f['intake-rate'] = true; if (process.env.SS) f['sound-square'] = true; if (process.env.TD) f['thirst-days'] = +process.env.TD; if (process.env.CPH) f['climb-physics'] = true; if (process.env.NW) f['need-wakes'] = true; if (process.env.PR) f['preg-real'] = +process.env.PR; if (process.env.WS) f['walk-square'] = true; if (process.env.VS) f['valley-speed'] = +process.env.VS; if (process.env.SU) f['spinup-days'] = +process.env.SU; if (process.env.LC) f['leaf-cal'] = true; if (process.env.GF) f['give-fair'] = true; if (process.env.CAP) f['soil-cap-mm'] = +process.env.CAP; if (process.env.FH) f['fixed-habit-probe'] = true; if (process.env.FC) f['fertile-by-energy'] = +process.env.FC; if (process.env.TB) f['thin-birth'] = +process.env.TB; if (process.env.FT) f['fat-f'] = +process.env.FT; if (process.env.HM) f['hunger-mate'] = +process.env.HM; if (process.env.FA) f['feed-adult'] = +process.env.FA; if (process.env.WY) f['weather-year'] = true; if (process.env.FCK) f['fire-clock'] = true; if (process.env.EC) f['env-clock'] = true; if (process.env.WC) f['wean-care'] = true; if (process.env.CR) f['clock-roots'] = true; if (process.env.CG) f['clock-grass'] = true; if (process.env.CL) f['clock-leaves'] = true; if (process.env.RMM) f['valley-rain-mm'] = +process.env.RMM; if (process.env.DS) f['dig-soil'] = +process.env.DS; if (process.env.DB) f['dig-bare'] = +process.env.DB; if (process.env.EE) f['empty-eat'] = +process.env.EE; 
if (process.env.PRS) f['pal-rest'] = +process.env.PRS; if (process.env.MS) f['meat-same'] = process.env.MS === '0' ? 'false' : true; if (process.env.FW) f['food-water'] = +process.env.FW; if (process.env.AH) f['atk-hom'] = +process.env.AH; if (process.env.AHE) f['atk-hom-easy'] = +process.env.AHE;
if (process.env.CC) { f['valley-cover-cut'] = +process.env.CC; f['tree-min'] = +process.env.CC; } if (process.env.DN) f['dig-net'] = true; if (process.env.DL) f['drink-litres'] = true; if (process.env.TR) f['traces'] = true; if (process.env.MD) f['mound-dens'] = +process.env.MD;
if (process.env.FN) f['founder-nursing'] = true; if (process.env.WC) f['water-cool'] = +process.env.WC; if (process.env.NY) f['nursing-years'] = +process.env.NY;
const off = (k) => process.env[k] === '0'; if (off('BH')) f['body-heat'] = 'false'; if (off('AR')) f['adaptive-reward'] = 'false'; if (off('GH')) f['give-handful'] = 'false'; if (off('MHC')) { f['mate-hunger'] = 'false'; f['mate-credit'] = 'false'; } if (off('AP')) f['act-physics'] = 'false';
if (process.env.MB) f['mate-bonus'] = +process.env.MB;
if (process.env.MB) f['mate-bonus'] = +process.env.MB;
if (process.env.VS) f['valley-speed'] = +process.env.VS;
if (process.env.BR) f['body-reserve'] = +process.env.BR;
if (process.env.MRK) f['mate-ready'] = +process.env.MRK;
if (process.env.CAR) f['carry-age'] = +process.env.CAR;
if (process.env.OV) f['one-voice'] = true;
if (process.env.SR) f['sedge-rate'] = +process.env.SR;
if (process.env.CROC) f['croc'] = +process.env.CROC;
if (process.env.CRS) f["croc-share"] = +process.env.CRS;
if (process.env.WTR) f["water-trust"] = +process.env.WTR; if (process.env.WRC) f["water-recall"] = +process.env.WRC; if (process.env.WLA) f["water-lasting"] = true; if (process.env.WST) f["water-strength"] = +process.env.WST; if (process.env.EAR) f["ears"] = true; if (process.env.EAA) f["ears-all"] = true; if (process.env.LRL) f["lightning-real"] = true; if (process.env.LSN) f["leaf-season"] = true; if (process.env.FOL) f["follow"] = +process.env.FOL; if (process.env.IPL) f["infant-pull"] = +process.env.IPL; if (process.env.URI) f["urine"] = true; if (process.env.SND2) f["sand-streams"] = +process.env.SND2; if (process.env.WRT) f["water-roots"] = +process.env.WRT; if (process.env.MDL) f["midday-log"] = true; if (process.env.PAR) f["parasites"] = true; if (process.env.MAT) f["materials"] = true; if (process.env.SOI) f["soiling"] = true; if (process.env.LAW) f["laws"] = true; if (process.env.LMASK) f["laws-mask"] = +process.env.LMASK; if (process.env.FEC) f["feces"] = +process.env.FEC; if (process.env.FNT) f["feces-net"] = true; if (process.env.FCP) f["follow-cap"] = +process.env.FCP; if (process.env.THL) f["tree-hole-litres"] = +process.env.THL; if (process.env.NOI) f["noises"] = true; if (process.env.CONF) f.confront = true; if (process.env.DRM) f["dream-years"] = +process.env.DRM; if (process.env.LEY) f["learned-eyes"] = true; if (process.env.ILLS) { f.malaria = true; f.helminths = true; f.snakes = true; f["carcass-disease"] = true; f["disease-season"] = true; f["falls-real"] = true; } if (process.env.SSD) f["strike-sound"] = true;
if (process.env.FEC) f["feces"] = +process.env.FEC; if (process.env.NOI) f["noises"] = true;
globalThis.__FC = {};
if (process.env.HG) f["hom-gut"] = +process.env.HG; if (process.env.SSD) f["strike-sound"] = true;
globalThis.__SS = {}; globalThis.__IH = {}; globalThis.__UR = {}; globalThis.__MD = {}; globalThis.__PA = {}; globalThis.__SO = {}; if (process.env.WLED) { globalThis.__WL = {}; globalThis.__EL = {}; } globalThis.__TL = {}; globalThis.__NAN = {};
if (process.env.FWK) f["food-water-kind"] = true;
if (process.env.SPR) f["springs"] = +process.env.SPR; if (process.env.THD) f["tree-holes"] = +process.env.THD; if (process.env.WPN) f["water-places"] = +process.env.WPN; if (process.env.WMD) f["water-mem-days"] = +process.env.WMD; if (process.env.WHR) f["water-hear"] = +process.env.WHR;
const S = X.fromArgs(f), DAYS = +process.argv[3];
for (const seed of process.argv[2].split(',').map(Number)) {
  const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, gam: 0.97 }); E.setSeed(seed); E.reset({ ...S.cfg, valley: true, openValley: true });
  globalThis.__HUN = {}; globalThis.__LED = 1; globalThis.__MO = []; const dday = new Map(); const cls = new Map(), seen = new Set(), cause = new Map();
  const classOf = (a) => (a.age < a.S.mat ? 'juvenile' : a.age > 0.8 * a.lf ? 'elder' : !a.sex ? 'adultMale' : a.preg ? 'femalePregnant' : a.milk && a.milk.left > 0 ? 'femaleNursing' : 'femaleOther');
  for (let t = 1; t <= E.DAY * DAYS; t++) {
    E.sim();
    // how long does a band last? report what is left at the end of each year, and the day it dies out (entry 320)
    if (t % (E.DAY * 365) === 0) {
      const liv = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
      const born = liv.filter((a) => !a.found), grown = born.filter((a) => a.age >= a.S.mat);
      console.error('year ' + (t / (E.DAY * 365)) + ': alive ' + liv.length + ' (born here ' + born.length + ', of them grown ' + grown.length + ')');
    }
    if (!E.state().ag.some((a) => a.sp === 0 && !a.dead && !a.gone)) { console.error('the band died out on day ' + Math.floor(t / E.DAY)); break; }
    if (t % 4) continue;
    for (const a of E.state().ag) if (a.sp === 0 && !a.dead && !a.gone) cls.set(a, classOf(a));
    for (const a of cls.keys()) if ((a.dead || a.gone) && !seen.has(a)) { seen.add(a); dday.set(a, Math.floor(t / E.DAY)); cause.set(a, a.dead ? a.cause || 'unknown' : a.hp <= 0 ? 'wounds' : a.w <= 0 ? 'thirst' : a.e <= 0 ? 'hunger' : 'other'); }
  }
  const out = {};
  for (const [a, c] of cls) { const o = out[c] || (out[c] = { people: 0, hunger: 0, predator: 0, other: 0, alive: 0 }); o.people++; if (!seen.has(a)) o.alive++; else { const ca = cause.get(a); if (ca === 'hunger') o.hunger++; else if (ca === 'killed by a predator') o.predator++; else o.other++; } }
  const bins = {}; for (const [a, d] of dday) { const k = Math.floor(d / 30) + ':' + cause.get(a); bins[k] = (bins[k] || 0) + 1; }
  console.log(JSON.stringify({ seed, days: DAYS, ill: E.illness ? E.illness() : null, dreamKids: E.dreamKids ? E.dreamKids() : null, byClass: out, deathsBy30Days: bins, env: globalThis.__MO, hun: globalThis.__HUN, confronts: globalThis.__CONF || 0, cf: globalThis.__CF || {}, heatDeaths: 0, croc: globalThis.__CROC || {}, tdw: globalThis.__TDW, ws: globalThis.__WS, ss: globalThis.__SS, ih: globalThis.__IH, ur: globalThis.__UR, md: globalThis.__MD, pa: globalThis.__PA, so: globalThis.__SO, wl: globalThis.__WL, el: globalThis.__EL, tl: globalThis.__TL, nan: globalThis.__NAN, fc: globalThis.__FC, diet: (() => { const D = {}; let c4 = 0, t = 0; for (const a of cls.keys()) { for (const k in a._kc || {}) { D[k] = (D[k] || 0) + a._kc[k]; t += a._kc[k]; } c4 += a._c4 || 0; } for (const k in D) D[k] = +(D[k] / Math.max(1, t)).toFixed(3); D.c4 = +(c4 / Math.max(1, t)).toFixed(3); return D; })() }));
}
