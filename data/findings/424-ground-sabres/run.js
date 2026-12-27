// Entry 424: entry 422's world (alarm on) with the test arm --ground-sabres (Megantereon and Dinofelis do not climb). Entry 423: entry 422's world with --forest-prey FP (args: seed maxDays pull alarm(0|1) forestPrey). Entry 422: --alarm-call with the alarm bark and the distress call as sounds of their own, on and off (args: seed maxDays pull alarm(0|1)). Entry 421: entry 420's world with --alarm-call (args: seed maxDays pull; pull default 3). Entry 420: entry 418's world (dusk-tree on) with --surprise (args: seed maxDays). From entry 416: seeds 11-14, --company-km 0 against 0.25, with --herd-round now in the real world (args: seed maxDays K). From entry 415: Entry 414: entry 413's run with --mob, --charge-retreat and --fair-pick (now in the real world). Entry 413: entry 412's run with the valley's prey at the real level (--valley-prey-scale, now in the real world). Entry 412 (from 411's run): help-cry + hurt-retreat + solo-hunt + confront on (all in the real-world preset now); also records every
// hunter-hominin meeting (__ENC), every hunter attack on any prey (huntLog), confrontations (__CF), rescue pulls (__RSC) and a census of
// the valley's animals every 30 days. Args: seed maxDays. Entry 410: the attack scream (--attack-scream) on seed 11, and a full record of every kill: who, by what, where, alone or not, what it
// was doing, and why it was on the ground (was a climbable tree in its square or near it?). Recording only beyond the switch itself
// (globalThis.__PK and __SCR in src/sim.js draw no random numbers). Args: seed maxDays pull.
const G = require('path').resolve(__dirname, '../../..'); // this copy of the project, wherever it is (entry 418: a full path ran another copy's code)
const fs = require('fs');
globalThis.__ALM = {}; globalThis.__USED = {}; globalThis.__PK = []; globalThis.__SCR = { 0: 0, 1: 0 }; globalThis.__SS = {}; globalThis.__ENC = {}; globalThis.__CF = {}; globalThis.__RSC = { pulled: 0, atk: 0 }; globalThis.__MOB = { pulled: 0 };
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), MAX_DAYS = +(process.argv[3] || 1825), SCREAM = process.argv[4] !== '0';
const PULL = +(process.argv[4] || 3), ALARM = process.argv[5] !== '0', FP = +(process.argv[6] || 1000), KM = 0, FOL = 0, SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': true, 'company-km': KM, 'alarm-call': ALARM, 'alarm-pull': PULL, 'forest-prey': FP, 'ground-sabres': true };
const OUT = __dirname + '/result-seed' + SEED + (ALARM ? '-alarm' + PULL : '-off') + '-fp' + FP + '-groundsabres.json';
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
const cfg = X.fromArgs({ ...R.ON, ...SET }).cfg;
E.reset({ ...cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
E.startLog();
const CENSUS = [];
const census = (d) => { const st = E.state(), c = { day: d }; for (const a of st.ag) if (!a.dead && !a.gone && a.sp !== 3) { const n = a.S.n || (a.sp === 0 ? 'Hominin' : 'kind ' + a.k); c[n] = (c[n] || 0) + (a.head || 1); } const P = E.prey(); if (P && P.PREY) { c.mapAntelopeKg = Math.round(P.PREY[0].reduce((s, v) => s + v, 0)); c.mapBuffaloKg = Math.round(P.PREY[1].reduce((s, v) => s + v, 0)); } CENSUS.push(c); };
census(0);
const W = V.W, H = V.H, { tree } = E.forest(), TREEMIN = cfg.treeMin ?? 0.4;
const ACT = { 8: 'staying', 9: 'eating', 10: 'drinking', 11: 'sleeping', 12: 'mating', 13: 'attacking', 14: 'giving', 15: 'picking up', 16: 'dropping', 17: 'striking', 18: 'climbing' };
const ring = (x, y, test, max) => { for (let r = 0; r <= max; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const yy = y + dy; if (yy < 0 || yy >= H) continue; const i = yy * W + (((x + dx) % W) + W) % W; if (test(i)) return r; } return max + 1; };
const EXP = { steps: 0, alone: 0, nnSum: 0, nnN: 0, up: 0, asleep: 0, groundAsleepNight: 0, climbableHere: 0 };
const t0 = Date.now();
let day = 0, seenPK = 0;
while (day < MAX_DAYS) {
  for (let s = 0; s < E.DAY; s++) {
    E.sim();
    const ag = E.state().ag, hs = ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
    for (const a of hs) {
      if (a.age < a.S.mat) continue;
      EXP.steps++; EXP.loSum = (EXP.loSum || 0) + (a.lo || 0);
      if (a.up) EXP.up++;
      if (a.asleep) EXP.asleep++;
      if (tree[a.y * W + a.x] >= TREEMIN) EXP.climbableHere++;
      if (a.asleep && !a.up && E.isNightAt(a.x)) EXP.groundAsleepNight++;
      let nn = 99, near = 0, nearAny = 0;
      for (const o of hs) if (o !== a && o.age >= o.S.mat) { const d = Math.max(Math.abs(E.dxw(o.x - a.x)), Math.abs(o.y - a.y)); if (d < nn) nn = d; if (d <= 1 && !o.asleep) near++; if (d <= 1) nearAny++; }
      if (!near) EXP.alone++; if (!nearAny) EXP.aloneAny = (EXP.aloneAny || 0) + 1; if (!nearAny && !a.asleep) EXP.aloneAwake = (EXP.aloneAwake || 0) + 1; if (!a.asleep) EXP.awake = (EXP.awake || 0) + 1; // entry 419: 'alone' counted sleeping companions as absent; aloneAny and aloneAwake do not
      if (s % 8 === 0 && nn < 99) { EXP.nnSum += nn; EXP.nnN++; }
    }
    // complete each new record with where it happened (positions are this step's, the probe recorded them at the attack)
    const wat = E.state().water;
    for (; seenPK < globalThis.__PK.length; seenPK++) {
      const p = globalThis.__PK[seenPK];
      if (p.x == null) continue;
      p.treeHere = +tree[p.y * W + p.x].toFixed(2);
      p.climbableHere = p.treeHere >= TREEMIN ? 1 : 0;
      p.nearestClimbableSq = ring(p.x, p.y, (i) => tree[i] >= TREEMIN, 40);
      p.nearestWaterSq = wat ? ring(p.x, p.y, (i) => wat[i], 40) : null;
      p.doing = ACT[p.act] || (p.act < 8 ? 'walking' : 'act ' + p.act);
    }
  }
  day++;
  const alive = E.state().ag.filter((a) => a.sp === 0 && !a.dead && !a.gone);
  if (day % 30 === 0) census(day);
  if (day % 30 === 0) process.stderr.write('day ' + day + ' alive ' + alive.length + ' tries ' + globalThis.__PK.length + ' (' + Math.round((Date.now() - t0) / 60000) + ' min)\n');
  if (!alive.length) break;
}
const st = E.state(), deaths = {};
for (const k of Object.keys(st.deaths || {})) if (/^Person: /.test(k)) deaths[k.slice(8)] = st.deaths[k];
fs.writeFileSync(OUT, JSON.stringify({ seed: SEED, settings: SET, endedDay: day, deaths, screams: globalThis.__SCR, killNoises: globalThis.__SS.killMade || 0, exposure: EXP, alarm: globalThis.__ALM, used: { alarm: (globalThis.__USED || {}).alarmCall || 0, deterred: (globalThis.__USED || {})['alarmCall:deterred'] || 0 }, tries: globalThis.__PK, encounters: Object.values(globalThis.__ENC), confront: globalThis.__CF, helpCry: globalThis.__RSC, mob: globalThis.__MOB, census: CENSUS, huntLog: (E.huntLog() || []).map((h) => ({ k: h.k, prey: h.prey, kg: Math.round(h.kg), hit: h.hit ? 1 : 0, wound: h.wound ? 1 : 0 })) }, null, 1));
process.stderr.write('424 ground-sabres, forest prey ' + FP + ' alarm ' + (ALARM ? 'pull ' + PULL : 'off') + ' seed ' + SEED + ' done: day ' + day + ', tries ' + globalThis.__PK.length + '\n');
