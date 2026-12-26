// Loads the Genesis engine (src/*.js) so it can run without a browser.
// Used by the tests, the experiment runner and the build script.
//
// Copyright (c) 2026 Malvika Sen. MIT License.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ORDER = fs
  .readFileSync(path.join(ROOT, 'src', 'ORDER'), 'utf8')
  .split('\n')
  .map((s) => s.trim())
  .filter(Boolean);

function engineSource() {
  return ORDER.map((n) => fs.readFileSync(path.join(ROOT, 'src', n + '.js'), 'utf8')).join('\n');
}

const { build } = require('./engine-api');

// Run a law at a different value (CLAUDE.md: "Test uncertain numbers at both ends of their range"). The laws are deep-frozen on purpose and
// a test enforces it, so an arm cannot patch them at runtime: it is done here, in the source, before the engine is built — which is also
// honest, because the laws are above time and nothing in a run may change them.
//
// The new value MUST sit inside the range the law declares for itself. An arm is a test of the evidence, not an escape from it, and without
// this check "testing the range" would quietly become tuning.
function readLaws() {
  const vm = require('vm'), ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'src', 'laws.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
  return ctx.LAWS;
}
function withLawValues(src, overrides) {
  const LAWS = readLaws();
  for (const [name, value] of Object.entries(overrides)) {
    let node = LAWS;
    for (const part of name.split('.')) node = node && node[part];
    if (!node || typeof node !== 'object' || !('v' in node)) throw new Error('no such law: ' + name);
    if (!(node.lo <= value && value <= node.hi))
      throw new Error('law ' + name + ' = ' + value + ' is outside the range it declares (' + node.lo + ' to ' + node.hi + '): an arm tests the evidence, it does not leave it');
    const key = name.split('.').pop(),
      re = new RegExp('(\\b' + key + ': v\\(\\s*)(-?[0-9.eE+]+)(,)', 'g'), // a law may put its value on the next line
      hits = [...src.matchAll(re)];
    if (hits.length !== 1) throw new Error('law ' + name + ': ' + hits.length + ' declarations found in the source, expected exactly one');
    if (Number(hits[0][2]) !== node.v) throw new Error('law ' + name + ': the source says ' + hits[0][2] + ' but the laws read ' + node.v);
    src = src.replace(re, '$1' + value + '$3');
  }
  return src;
}

// Returns a fresh, independent world: every call gets its own copy of all engine state.
// opts.brain: the most thinking units a person's brain can grow (64 normally) — for brain-size experiments
function createEngine(opts = {}) {
  // the valley engine also carries the recorded weather of the globe at Gona (src/valleyforce.js, not part of the page's engine order)
  let src = opts.valley ? engineSource() + '\n' + fs.readFileSync(path.join(ROOT, 'src', 'valleyforce.js'), 'utf8') : engineSource();
  // opts.laws: { 'phys.gastricKcalPerMin': 2 } — run an arm at one end of a law's own declared range
  if (opts.laws && typeof opts.laws === 'object') src = withLawValues(src, opts.laws);
  return build(src, opts);
}

module.exports = { createEngine, engineSource, withLawValues, readLaws, ORDER, ROOT };
