#!/usr/bin/env node
// The gate before any test run (entry 324; the owner, 21 Dec 2026: "add these steps to validation before any test runs so we catch such
// practices later"). It checks the practices that keep a simulation honest, taken from how this is done in the field:
//
//   1. The hard core is never tuned. Physics, chemistry and conservation are fixed; if the books do not balance it is a bug, not a result.
//   2. Every number is declared. Measured values carry their source; uncertain ones carry the range the evidence allows and must be run at
//      both ends; genuinely unknown ones are marked as assumptions, and there should be as few as possible.
//   3. A contested number starts at nothing. Where the evidence points both ways, the default must be neutral and the run must decide, not us.
//   4. Nothing is gifted. A new switch is off by default, so no run quietly gains a help nobody asked for.
//   5. The prediction is written first, and wrong ones are reported (pattern-oriented modelling: several real patterns at once, because one
//      pattern is too weak a constraint to stop you fitting it by cheating — Grimm et al. 2005).
//
// Use: node tools/before-run.js [path/to/findings/folder]
// It exits non-zero if anything fails, so a queue can refuse to start.
//
// Copyright (c) 2026 Malvika Sen. MIT License.

const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

const problems = [], notes = [];
const fail = (s) => problems.push(s);
const note = (s) => notes.push(s);

// --- the laws ---------------------------------------------------------------------------------------------------
const ctx = { clamp: (v, a, b) => Math.max(a, Math.min(b, v)), DAY: 96 };
vm.createContext(ctx);
vm.runInContext(read('src/laws.js').replace(/^const /gm, 'var '), ctx);
const LAWS = ctx.LAWS;

let numbers = 0, assumptions = 0, contested = 0;
const walk = (o, where) => {
  for (const [k, v] of Object.entries(o || {})) {
    if (!v || typeof v !== 'object') continue;
    if (typeof v.v === 'number' && 'src' in v) {
      numbers++;
      const at = where + '.' + k;
      if (!v.src || v.src.length < 10) fail(at + ' has no real source or reason');
      if (!(v.lo <= v.v && v.v <= v.hi)) fail(at + ' sits outside its own range (' + v.lo + '–' + v.hi + ', value ' + v.v + ')');
      const isAssumption = /assumption/i.test(v.src), isContested = /contested/i.test(v.src);
      if (isAssumption) assumptions++;
      if (isContested) {
        contested++;
        // where the evidence points both ways the default must be neutral and the range must allow both
        if (v.v !== 0 && !(v.lo < v.v && v.v < v.hi)) fail(at + ' is marked contested but its value is not neutral: a run should decide it, not us');
        if (!(v.lo < 0 && v.hi > 0) && v.v !== 0) fail(at + ' is marked contested but cannot be tested both ways');
      }
    } else walk(v, where + '.' + k);
  }
};
for (const part of ['phys', 'rate', 'fall', 'illness', 'subst', 'species', 'kinds', 'families', 'hunger', 'forage']) walk(LAWS[part], part);
note(numbers + ' numbers in the laws, of which ' + assumptions + ' are assumptions and ' + contested + ' openly contested');

// --- the switches -----------------------------------------------------------------------------------------------
const X = require('./experiment-core');
const REG = read('docs/ASSUMPTIONS.md');
let on = 0;
for (const s of X.SETTINGS) {
  if (s.kind === 'on' && s.def === true) { fail('the switch --' + s.flag + ' is ON by default: nothing may be gifted to a run that did not ask'); on++; }
  if (s.kind === 'num' && typeof s.def === 'number' && s.def !== 0 && !REG.includes('`SOC.' + s.key + '`') && !REG.includes('--' + s.flag)) note('--' + s.flag + ' has a non-zero default and no row in ASSUMPTIONS.md');
}
note(X.SETTINGS.length + ' settings, ' + X.SETTINGS.filter((s) => s.kind === 'on').length + ' of them switches');

// --- properties read from the wrong place -------------------------------------------------------------------
// A number put in one group and read from another crashes the moment that law runs. The scent law read phys.aromaCarryKm as rate.aromaCarryKm
// and so threw the first time anything smelled anything (21 Dec 2026), which only a test that ran the law caught.
{
  const groups = { phys: LAWS.phys, rate: LAWS.rate, fall: LAWS.fall, illness: LAWS.illness };
  const srcAll = ['src/laws.js', 'src/stuff.js', 'src/sim.js', 'src/illness.js', 'src/items.js', 'src/forest.js', 'src/weather.js', 'src/fire.js', 'src/senses.js', 'src/coat.js', 'src/body.js', 'src/hydro.js', 'src/plants.js', 'src/tools.js', 'src/spills.js']
    .map((f) => { try { return read(f); } catch (e) { return ''; } }).join('\n');
  for (const [g, obj] of Object.entries(groups))
    for (const k of Object.keys(obj || {})) {
      for (const other of Object.keys(groups))
        if (other !== g && new RegExp('LAWS\\.' + other + '\\.' + k + '\\b').test(srcAll))
          fail('LAWS.' + g + '.' + k + ' is read as LAWS.' + other + '.' + k + ' somewhere: that law will throw the moment it runs');
    }
}

// --- the stuff registry -----------------------------------------------------------------------------------------
// every per-square store the world keeps must be in the registry, or the processes that sweep by property will silently skip it
const stuffSrc = read('src/stuff.js');
for (const store of ['food', 'fruit', 'YL', 'nut', 'ROOT', 'FALLEN', 'DUG', 'stick', 'COOK', 'DUNG', 'TERM'])
  if (!stuffSrc.includes(store)) fail('the store ' + store + ' is not in the stuff registry, so property-driven processes will skip it');

// --- the debt of two worlds (the owner, 22 Dec 2026: "we need the new design, it's the right way; new things should be built this
// way else we will keep accumulating debt") ---------------------------------------------------------------------
// Every LW('area') call site is a fork in the road: the laws one way, the old hard-coded rule the other. While both exist, every new
// mechanism has to be written twice or silently works in only one of the two worlds, and every comparison has two answers. The forks may
// only ever go DOWN. A new feature is built in the laws path alone; if it seems to need an old-path twin, retire that fork instead.
{
  const srcFiles = fs.readdirSync(path.join(ROOT, 'src')).filter((f) => f.endsWith('.js'));
  let forks = 0;
  const byArea = {};
  for (const f of srcFiles)
    for (const m of read('src/' + f).matchAll(/LW\('([a-z]+)'\)/g)) { forks++; byArea[m[1]] = (byArea[m[1]] || 0) + 1; }
  const BUDGET = 55; // measured 22 Dec 2026. Lower this when forks are retired; never raise it.
  if (forks > BUDGET)
    fail('the old world and the new one now fork in ' + forks + ' places (' + BUDGET + ' before): a new mechanism must be built in the laws path alone, not in both. Retire a fork instead of adding one. By area: ' +
      Object.entries(byArea).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
  else note(forks + ' forks between the old world and the laws still to retire (budget ' + BUDGET + ', may only fall): ' +
    Object.entries(byArea).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
}

// --- substances still declared as a bag of numbers (the owner, 22 Dec 2026: "lets have the code structed in this way only so you
// follow this, not labels at one place something at other, consistency like big orgs or companies have") ------------
// A substance should declare WHAT IT IS MADE OF and let its density, energy and stiffness come out of the recipe. One declared with
// `kind(...)` and a hand-typed density is the old way: a label with numbers stapled to it. Both shapes exist while the migration runs, so
// the count of old ones is budgeted and MAY ONLY FALL - the same ratchet as the LW() forks above. A convention nobody enforces is a
// convention nobody follows: within one session the design document was written and then broken, in this file's own laws.
{
  const laws = read('src/laws.js');
  const open = laws.indexOf('const subst = {');
  const body = open < 0 ? '' : laws.slice(open);
  const byHand = [], derived = [];
  for (const m of body.matchAll(/^    ([a-zA-Z][a-zA-Z0-9]*): (kind|madeOf)\(/gm))
    (m[2] === 'madeOf' ? derived : byHand).push(m[1]);
  // 23 Dec 2026: this read `byHand.length`, so the test was `byHand.length > byHand.length` — always false. The ratchet CLAUDE.md
  // describes ("the debt may only fall", counted and refused) has never been able to fire since it was written. A safety check that
  // measures itself passes for ever. 23 is the count measured on 22 Dec 2026, written down so it cannot drift.
  const BUDGET = 23; // measured 22 Dec 2026. Lower this as substances move to madeOf(); never raise it.
  if (byHand.length > BUDGET)
    fail(byHand.length + ' substances are still declared as a bag of hand-typed numbers (' + BUDGET + ' before): a new substance is ' +
      'declared with madeOf(recipe), so its density and energy come out of what it is made of. ' + byHand.join(', '));
  else note(derived.length + ' of ' + (byHand.length + derived.length) + ' substances declare what they are made of (' +
    (derived.join(', ') || 'none yet') + '); ' + byHand.length + ' still hand-typed (budget ' + BUDGET + ', may only fall)');
  // and every override of a derived property must say what the recipe gave: that is what keeps the measurement honest rather than quiet
  for (const m of body.matchAll(/measured: \{([\s\S]*?)\n        \}/g))
    if (!/recipe/.test(m[1])) fail('a substance overrides a derived property without saying what the recipe gave and why the measurement wins');
}

// --- the prediction ---------------------------------------------------------------------------------------------
const folder = process.argv[2];
if (folder) {
  const pred = path.join(folder, 'prediction-written-before.txt');
  if (!fs.existsSync(pred)) fail('no prediction-written-before.txt in ' + folder + ': write what you expect BEFORE the run');
  else {
    const t = fs.readFileSync(pred, 'utf8');
    if (t.trim().length < 200) fail('the prediction in ' + folder + ' is too thin to be falsifiable');
    if (!/%/.test(t)) fail('the prediction in ' + folder + ' gives no confidence for any guess, so none of it can be scored');
    const guesses = (t.match(/^\s*-\s/gm) || []).length;
    if (guesses < 2) fail('the prediction in ' + folder + ' makes fewer than two guesses: one pattern is too weak a constraint');
    else note(guesses + ' guesses written before the run');
  }
  // 31 Dec 2026 (entry 510): entries 500 to 509 all began with `spinupDays: 0`, so every band walked into bare trees and ground three times too wet.
  // The valley must have lived its year first. A script that measures the bare start on purpose says so in a comment: // no warm-up on purpose
  for (const f of fs.existsSync(folder) ? fs.readdirSync(folder).filter((n) => /\.js$/.test(n)) : []) {
    const src = fs.readFileSync(path.join(folder, f), 'utf8');
    if (/spinupDays\s*:\s*0\b/.test(src) && !/\/\/ no warm-up on purpose/.test(src)) fail(f + ' skips the valley\'s warm-up year (spinupDays: 0): the band would meet bare trees and wet ground. Leave spinupDays out');
  }
  const runSh = path.join(folder, 'run.sh');
  if (fs.existsSync(runSh)) {
    const r = fs.readFileSync(runSh, 'utf8');
    const cd = r.match(/^cd (.+)$/m);
    if (cd && !cd[1].includes(path.basename(folder))) fail('run.sh changes into ' + cd[1] + ', not this folder: it will write its results somewhere else');
    if (cd && path.isAbsolute(cd[1]) && !path.resolve(cd[1]).startsWith(path.resolve(ROOT) + path.sep)) fail('run.sh changes into ' + cd[1] + ', which is outside this copy of the project (' + ROOT + '): it would run there');
  }
  // the run's own scripts must load THIS copy's code (entry 418: a run.js copied from another worktree named it by full path, so a test of a
  // new fix ran the old code and reproduced the baseline to the last number)
  const scripts = (fs.existsSync(folder) ? fs.readdirSync(folder).filter((n) => /\.(js|sh)$/.test(n)) : []).concat(
    fs.existsSync(path.join(folder, 'probes')) ? fs.readdirSync(path.join(folder, 'probes')).filter((n) => /\.js$/.test(n)).map((n) => 'probes/' + n) : []);
  for (const f of scripts) {
    const t = fs.readFileSync(path.join(folder, f), 'utf8');
    // entry 440: a probe built on R.ON runs without the switches every main run has (RUN_WORLD: dusk-nest, hunger-law, give-up, dig-net),
    // so apes did not climb at dusk and entries 437-438 measured a different world from the runs they were read against
    if (/\bR\.ON\b/.test(t) && !/RUN_WORLD/.test(t) && !/'dusk-nest'/.test(t) && !/world: ON on purpose/.test(t))
      fail(f + ' builds its world from R.ON, not R.RUN_WORLD: it would run without the switches every main run uses (write "world: ON on purpose" in it if that is meant)');
    for (const m of t.matchAll(/['"`](\/Users\/[^'"`]*?genesis[^/'"`]*)/g)) if (path.resolve(m[1]) !== path.resolve(ROOT) && !path.resolve(m[1]).startsWith(path.resolve(ROOT) + path.sep)) fail(f + ' names ' + m[1] + ', another copy of the project: it would run that copy\'s code, not this one');
  }
}

// --- every switch the real world leaves off must say why (the owner, 23 Dec 2026: "why are good thing switched off?") ----------------
//
// The gate could only ever look one way. It refuses a switch that is ON by default, because nothing may be gifted to a run that did not ask
// for it — and that is right. But nothing checked the other direction: that the preset meaning "real Earth" turns on everything real Earth
// HAS. So a mechanism could be built, sourced, tested, and then sit switched off, and every check would still pass. Two did
// (hunger-mate and berry-aversion), and both were found by autopsying corpses rather than by any check here.
//
// The preset already had the honest machinery for this — NEEDS_A_VALUE names gaps on purpose, each with its reason. What was missing was
// anything forcing the lists to AGREE. On 23 Dec 2026 two flags were given values while the same file went on declaring them unfilled gaps,
// and nothing objected. So:
{
  const RW = require('./real-world');
  const reg = [];
  for (const v of Object.values(X)) if (Array.isArray(v) && v.length > 20 && v[0] && v[0].flag) for (const d of v) reg.push(d);
  const flags = new Set(reg.map((d) => d.flag));
  const ON = RW.ON || {}, GAP = RW.NEEDS_A_VALUE || {}, CHOSE = RW.CHOSEN_INSIDE_A_GAP || {};
  const SETTLED = RW.SETTLED_BY_EVIDENCE || {};

  // 1. a flag cannot be an unfilled gap and carry a value at the same time, unless it is declared as a value chosen INSIDE a gap
  for (const k of Object.keys(ON)) {
    if (k in GAP && !(k in CHOSE))
      fail('real-world.js sets ' + k + ' = ' + JSON.stringify(ON[k]) + ' and declares it an unfilled gap at the same time. Either take it out '
        + 'of NEEDS_A_VALUE, or move it to CHOSEN_INSIDE_A_GAP and say there what measurement is still missing');
  }
  // 2. a value chosen inside a gap must actually be set, and must say what is still missing
  for (const [k, why] of Object.entries(CHOSE)) {
    if (!(k in ON)) fail(k + ' is declared as a value chosen inside a gap but the preset does not set it');
    if (!/not measured|no measured|no primate|no published|no source|still to be run|does not exist/i.test(String(why)))
      fail('CHOSEN_INSIDE_A_GAP[' + k + '] does not say what measurement is still missing, so the gap could close by being overwritten');
  }
  // 2b. a switch called SETTLED must cite what settled it, and must not also be a gap: otherwise "settled" is a nicer word for off
  for (const [k, why] of Object.entries(SETTLED)) {
    if (k in GAP) fail(k + ' is listed both as an unfilled gap and as settled by evidence');
    if (!/\d{4}|et al|JASA|measured|MEASURED/i.test(String(why)))
      fail('SETTLED_BY_EVIDENCE[' + k + '] cites no source, so nothing can be checked: say what was measured and where');
  }

  // 3. no entry may name a switch that no longer exists, or the lists rot into decoration
  for (const [name, o] of [['NEEDS_A_VALUE', GAP], ['CHOSEN_INSIDE_A_GAP', CHOSE], ['SETTLED_BY_EVIDENCE', SETTLED]])
    for (const k of Object.keys(o)) if (!flags.has(k)) fail(name + ' names ' + k + ', which is not a registered switch any more');

  // 4. every switch that is off by default and that the real world does not set must be accounted for. Most rightly are: they are old rules
  //    we replaced, test controls, diagnostics, or the wrong place and time. Those are recognised from their own labels and only counted.
  //    What is left is the real list: things that are off and that nobody has given a reason for.
  // 23 Dec 2026: this read `d.def === 0 || d.def === false` and so never looked at a switch registered with NO default at all. Seventeen are,
  // and the engine reads each as `cfg.x ?? 0`, so an absent default IS off. One of the seventeen was tree-hole-litres, whose zero means a
  // tree hole is never drawn down by drinking: entry 348 bought two year-long survivals with water created from nothing, and this check
  // passed the run. A check that is not looking is worse than no check, because it reports a number that reads like the whole picture.
  const off = reg.filter((d) => (d.def === 0 || d.def === false || d.def === undefined) && !(d.flag in ON));
  const label = (d) => String(d.label || '');
  const excused = (d) => /old rule|the old |bug B|off since|kept so older|test control|test arm|test switch|a test:|DIAGNOSTIC|Diagnostics|measuring only|thought experiment|negative control|dose-matched|for a fair comparison|Ice-age|not found at the Awash|70,000 years ago|the record:|experiment against the record/i.test(label(d));
  // An INVERSE switch takes an ability away: no-hominin-swimming, no-voice-copy, no-big-attacks. Off is the state where they CAN, so off is
  // the realistic setting and turning it on would be the loss. Counted, not blamed.
  const inverse = (d) => /^no-/.test(d.flag) && !excused(d);
  // And a switch whose zero IS the real record ("0 = as recorded"), or whose on-state would hand something over that must be discovered.
  const offIsReal = (d) => !excused(d) && !inverse(d)
    // ...or whose zero is not absence at all: croc-share's "off = 0: every stretch" makes crocodiles MORE widespread, not fewer
    && (/0 = as recorded|0 = none|otherwise only|otherwise as|Everyone starts with|off = 0: every/i.test(label(d)));
  // A DIAL on another switch, not a thing in the world: it only means anything when that other switch is on, and its zero is a valid
  // setting rather than "off". laws-mask picks which areas run under the laws (its real default is 1023, all of them); orbital-phase says
  // where in the orbital cycle a run begins. Neither is a mechanism that can be missing from the world.
  const dial = (d) => !excused(d) && !inverse(d) && !offIsReal(d) && /^With --/.test(label(d));
  const unexplained = off.filter((d) => !excused(d) && !inverse(d) && !offIsReal(d) && !dial(d) && !(d.flag in GAP) && !(d.flag in CHOSE) && !(d.flag in SETTLED));
  // 23 Dec 2026: four. MAY ONLY FALL — the same ratchet as the LW() forks and the hand-typed substances. These are not gaps in the evidence
  // and not old rules: they are real mechanisms, written and switched off, that nobody has given a reason for. The gate names them before
  // every single run so they cannot go on being found by autopsy.
  const OFF_BUDGET = 3;
  notes.push(off.length + ' switches are off and not set by the real world; ' + off.filter(excused).length + ' are old rules or test arms, '
    + off.filter(inverse).length + ' take an ability away, '
    + off.filter(dial).length + ' are dials on another switch, ' + off.filter(offIsReal).length + ' are off because off is the real record, '
    + Object.keys(GAP).length + ' are declared gaps, ' + Object.keys(CHOSE).length + ' are values chosen inside a gap, '
    + Object.keys(SETTLED).length + ' are settled by evidence that ruled them out, '
    + unexplained.length + ' have no reason given (budget ' + OFF_BUDGET + ')');
  if (unexplained.length > OFF_BUDGET)
    fail(unexplained.length + ' switches are off with no reason given, over the budget of ' + OFF_BUDGET + '. Each must be set, listed in '
      + 'NEEDS_A_VALUE with what is missing, or marked in its own label as an old rule or a test arm: '
      + unexplained.map((d) => d.flag).join(', '));
  else if (unexplained.length) notes.push('OFF WITH NO REASON GIVEN: ' + unexplained.map((d) => d.flag).join(', '));
}

// --- the verdict ------------------------------------------------------------------------------------------------
for (const n of notes) console.log('  · ' + n);
if (problems.length) {
  console.log('\nSTOP — ' + problems.length + ' thing' + (problems.length > 1 ? 's' : '') + ' to put right before running:');
  for (const p of problems) console.log('  ✗ ' + p);
  process.exit(1);
}
console.log('\nReady to run: the laws are declared, nothing is gifted, the registry is complete' + (folder ? ', and the prediction is written' : ''));
