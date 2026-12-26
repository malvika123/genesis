// Only true instincts are born in (--founders-know; entry 400; the owner, 26 Dec 2026: "i dont want things that are not insticts
// built it to be handed to kids born ... only founders should have the pull towards the cave, the kids will be the real experiment").
//
// Knowledge built into a pull - that tree shade or a cave cools you, that a tree is where you sleep - goes to the founders only, standing
// for the ape upbringing we do not simulate. Everyone born in the world keeps the instincts (felt heat, sleepiness at dark, clinging,
// hunger first) and must find the rest. That is fair only if they CAN find it: felt heat is one of the drives whose fall the brain is
// rewarded for (sim.js, drive 8), which the last test here checks is still true.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

const VALLEY = { W: 200, H: 240, lat: -0.122 };
function world(on) {
  const E = createEngine({ valley: VALLEY, yearDays: 365 });
  E.setSeed(5);
  E.reset({ ...X.fromArgs({ 'founders-know': on }).cfg, valley: true, openValley: true, spinupDays: 0 });
  return E;
}

test('off unless asked for; on in the real world', () => {
  assert.strictEqual(X.fromArgs({}).cfg.foundersKnow, false, 'nothing may be gifted to a run that did not ask');
  assert.strictEqual(X.fromArgs({ ...R.ON }).cfg.foundersKnow, true, 'the owner put it in the real world');
});

test('a founder knows; a child born in the world does not - and with the switch off, everyone does', () => {
  const on = world(true), off = world(false);
  const founder = { sp: 0, found: 1 }, child = { sp: 0, found: 0 }, monkey = { sp: 1, found: 0 };
  assert.strictEqual(on.knows(founder), true);
  assert.strictEqual(on.knows(child), false, 'a child born in the world was handed the knowledge');
  assert.strictEqual(on.knows(monkey), true, 'the rule is about hominins; other animals keep their pulls');
  assert.strictEqual(off.knows(child), true, 'with the switch off nothing may change');
});

test('every pull that carries knowledge asks, and the heat itself is still felt and still teaches', () => {
  const s = fs.readFileSync(path.join(__dirname, '..', 'src', 'sim.js'), 'utf8');
  assert.match(s, /a\.heat > st && knows\(a\)/, 'the heat pull to cover no longer asks knows()');
  assert.match(s, /tree\[here\] >= SOC\.treeMin && kn\) RF\[A_CLIMB\]/, 'the tired climb into a tree no longer asks knows()');
  assert.match(s, /kn \? 1\.4 \* wet \* x\[s \* NCH \+ 12\]/, 'the tired pull to cover no longer asks knows()');
  assert.ok((s.match(/SOC\.duskNest[^\n]*knows\(a\)/g) || []).length >= 3, 'the dusk-nest pieces no longer ask knows()');
  // felt heat stays a drive for everyone: a fall in it is a reward, so a child can learn where it is cooler
  assert.match(s, /1\.5 \* \(a\.cold \* a\.cold \+ a\.heat \* a\.heat\)/, 'felt heat is no longer a drive: a child could never learn where it is cooler');
});
