// A setting name nobody knows must be refused, never ignored (entry 399, 26 Dec 2026).
//
// fromArgs used to loop over the names it knew and never look at the rest. So a run that asked for '--real-world' got the plain default
// world with all 121 preset settings missing, and nothing said so: every "real world" run of that day was the default world. Making it
// strict found three more names in the tests themselves that had never existed ('dig-act', 'water-memory', 'berry-pull'), so those tests
// had never had those settings applied.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const X = require('../tools/experiment-core'), R = require('../tools/real-world');

test('a name nobody knows is refused, with the way to ask for the real world', () => {
  assert.throws(() => X.fromArgs({ 'real-world': true }), /no such setting: --real-world/);
  assert.throws(() => X.fromArgs({ 'dusk-nest': true, 'dusk-nets': true }), /--dusk-nets/, 'a misspelling must not pass in silence');
});

test('the real-world preset is made only of names that exist, and really changes the world', () => {
  const real = X.fromArgs({ ...R.ON }).cfg, plain = X.fromArgs({}).cfg;
  const differ = Object.keys({ ...real, ...plain }).filter((k) => JSON.stringify(real[k]) !== JSON.stringify(plain[k]));
  assert.ok(differ.length > 50, 'the preset changed only ' + differ.length + ' settings');
});

test('the names the command line uses for the run itself are still accepted', () => {
  assert.doesNotThrow(() => X.fromArgs({ seeds: '1-3', workers: 2, worker: true, out: 'x.csv', days: 10 }));
});
