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
for (const part of ['phys', 'rate', 'fall', 'illness', 'subst', 'species', 'kinds', 'families']) walk(LAWS[part], part);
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
  const runSh = path.join(folder, 'run.sh');
  if (fs.existsSync(runSh)) {
    const r = fs.readFileSync(runSh, 'utf8');
    const cd = r.match(/^cd (.+)$/m);
    if (cd && !cd[1].includes(path.basename(folder))) fail('run.sh changes into ' + cd[1] + ', not this folder: it will write its results somewhere else');
  }
}

// --- the verdict ------------------------------------------------------------------------------------------------
for (const n of notes) console.log('  · ' + n);
if (problems.length) {
  console.log('\nSTOP — ' + problems.length + ' thing' + (problems.length > 1 ? 's' : '') + ' to put right before running:');
  for (const p of problems) console.log('  ✗ ' + p);
  process.exit(1);
}
console.log('\nReady to run: the laws are declared, nothing is gifted, the registry is complete' + (folder ? ', and the prediction is written' : ''));
