// Entry 411 (from 410's run): orient + still-hidden + nest-share on, follow 0 or 3. Entry 410: the attack scream (--attack-scream) on seed 11, and a full record of every kill: who, by what, where, alone or not, what it
// was doing, and why it was on the ground (was a climbable tree in its square or near it?). Recording only beyond the switch itself
// (globalThis.__PK and __SCR in src/sim.js draw no random numbers). Args: seed maxDays scream(0|1).
const G = '/Users/malvikasen/genesis-arch2';
const fs = require('fs');
globalThis.__PK = []; globalThis.__SCR = { 0: 0, 1: 0 }; globalThis.__SS = {};
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
const V = { W: 200, H: 240, lat: -0.122 }, SEED = +(process.argv[2] || 11), MAX_DAYS = +(process.argv[3] || 1825), SCREAM = process.argv[4] !== '0';
const FOL = +(process.argv[5] || 0), SET = { 'dusk-nest': true, 'hunger-law': true, 'dig-net': true, 'give-up': true, 'attack-scream': SCREAM, orient: true, 'still-hidden': true, 'nest-share': true, ...(FOL ? { follow: FOL } : {}) };
const OUT = __dirname + '/result-seed' + SEED + '-follow' + FOL + '.json';
const E = createEngine({ valley: V, yearDays: 365 });
E.setSeed(SEED);
const cfg = X.fromArgs({ ...R.ON, ...SET }).cfg;
E.reset({ ...cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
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
      EXP.steps++;
      if (a.up) EXP.up++;
      if (a.asleep) EXP.asleep++;
      if (tree[a.y * W + a.x] >= TREEMIN) EXP.climbableHere++;
      if (a.asleep && !a.up && E.isNightAt(a.x)) EXP.groundAsleepNight++;
      let nn = 99, near = 0;
      for (const o of hs) if (o !== a && o.age >= o.S.mat) { const d = Math.max(Math.abs(E.dxw(o.x - a.x)), Math.abs(o.y - a.y)); if (d < nn) nn = d; if (d <= 1 && !o.asleep) near++; }
      if (!near) EXP.alone++;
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
  if (day % 30 === 0) process.stderr.write('day ' + day + ' alive ' + alive.length + ' tries ' + globalThis.__PK.length + ' (' + Math.round((Date.now() - t0) / 60000) + ' min)\n');
  if (!alive.length) break;
}
const st = E.state(), deaths = {};
for (const k of Object.keys(st.deaths || {})) if (/^Person: /.test(k)) deaths[k.slice(8)] = st.deaths[k];
fs.writeFileSync(OUT, JSON.stringify({ seed: SEED, settings: SET, endedDay: day, deaths, screams: globalThis.__SCR, killNoises: globalThis.__SS.killMade || 0, exposure: EXP, tries: globalThis.__PK }, null, 1));
process.stderr.write('410 seed ' + SEED + ' scream ' + (SCREAM ? 1 : 0) + ' done: day ' + day + ', tries ' + globalThis.__PK.length + '\n');
