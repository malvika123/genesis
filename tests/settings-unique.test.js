// No two settings may share a key or a command-line flag: a clash silently overwrote nursing (entries 251-288) - found 18 Dec 2026.
const test = require('node:test'), assert = require('node:assert');
const X = require('../tools/experiment-core.js');
test('every setting has its own key and its own flag', () => {
  const keys = new Map(), flags = new Map(), dup = [];
  for (const s of X.SETTINGS) {
    if (keys.has(s.key)) dup.push('key ' + s.key);
    if (s.flag && flags.has(s.flag)) dup.push('flag ' + s.flag);
    keys.set(s.key, 1); if (s.flag) flags.set(s.flag, 1);
  }
  assert.deepStrictEqual(dup, []);
});
