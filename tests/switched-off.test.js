// The gate must look BOTH ways (entry 344; the owner, 23 Dec 2026: "why are good thing switched off?").
//
// tools/before-run.js refuses a run where a switch is ON by default, because nothing may be gifted to a run that did not ask for it. That is
// right, and it is one-sided: nothing checked that the preset meaning "real Earth" turns on everything real Earth HAS. So a mechanism could
// be built, sourced, given a test, and then sit switched off while every check passed. Two did — hunger-mate and berry-aversion — and both
// were found by autopsying the dead, not by any check here.
//
// These tests check the enforcement, not the intention.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const RW = require('../tools/real-world'), X = require('../tools/experiment-core');

const registry = () => { for (const v of Object.values(X)) if (Array.isArray(v) && v.length > 20 && v[0] && v[0].flag) return v; return []; };
const gate = (folder) => {
  try { return { ok: true, out: execFileSync('node', [path.join(ROOT, 'tools', 'before-run.js'), folder], { encoding: 'utf8', cwd: ROOT }) }; }
  catch (e) { return { ok: false, out: String(e.stdout || '') + String(e.stderr || '') }; }
};

test('a flag cannot be an unfilled gap and carry a value at the same time', () => {
  const both = Object.keys(RW.ON).filter((k) => k in RW.NEEDS_A_VALUE && !(k in RW.CHOSEN_INSIDE_A_GAP));
  assert.deepStrictEqual(both, [], 'these flags are set AND declared unfilled gaps: ' + both.join(', '));
});

test('a value chosen inside an open gap is set, and says what is still missing', () => {
  const C = RW.CHOSEN_INSIDE_A_GAP;
  assert.ok(Object.keys(C).length > 0, 'the third state exists but holds nothing, so it is decoration');
  for (const [k, why] of Object.entries(C)) {
    assert.ok(k in RW.ON, k + ' is a value chosen inside a gap but the preset does not set it');
    // without this, the gap closes silently the next time somebody overwrites the number
    assert.match(String(why), /not measured|no measured|no primate|no published|no source|still to be run|does not exist/i,
      'CHOSEN_INSIDE_A_GAP[' + k + '] does not say what measurement is still missing');
  }
});

test('a switch called settled cites what settled it, and is not also a gap', () => {
  // "settled" must not become a politer word for "off". Entry 346 settled water-hear by measurement: a 5 m stream is at chance by 50 m
  // (Fraticelli, Klaus & Lorenzi 2026, JASA 159:3999-4020) and a square is 250 m, so the mechanism cannot reach the next square.
  const S = RW.SETTLED_BY_EVIDENCE || {};
  for (const [k, why] of Object.entries(S)) {
    assert.ok(!(k in RW.NEEDS_A_VALUE), k + ' is both an unfilled gap and settled by evidence');
    assert.match(String(why), /\d{4}|et al|JASA|measured|MEASURED/i, 'SETTLED_BY_EVIDENCE[' + k + '] cites no source');
  }
});

test('a measured range is not left wider than the measurement allows', () => {
  // water-hear was registered at 0-20 squares, which is 5 km, against a measured ceiling under one square. A range that wide invites a
  // run at "both ends" where one end is physically impossible.
  const d = registry().find((x) => x.flag === 'water-hear');
  assert.ok(d, 'water-hear is gone');
  assert.ok(d.max <= 0.6, 'water-hear may reach ' + d.max + ' squares = ' + (250 * d.max) + ' m, past the 150 m a large waterfall carries');
  assert.match(String(d.label), /Fraticelli|JASA|3999/, 'the registration no longer names the measurement that set its range');
});

test('neither list names a switch that no longer exists', () => {
  const flags = new Set(registry().map((d) => d.flag));
  for (const [name, o] of [['NEEDS_A_VALUE', RW.NEEDS_A_VALUE], ['CHOSEN_INSIDE_A_GAP', RW.CHOSEN_INSIDE_A_GAP]])
    for (const k of Object.keys(o)) assert.ok(flags.has(k), name + ' names ' + k + ', which is not a registered switch any more');
});

test('the gate names every switch that is off with no reason given, on every run', () => {
  const r = gate(path.join(ROOT, 'data', 'findings', '343-poison'));
  assert.match(r.out, /switches are off and not set by the real world/, 'the gate no longer reports what the real world leaves off');
  assert.match(r.out, /have no reason given \(budget \d+\)/, 'the gate no longer counts the ones with no reason, against a budget');
  // and it must print their names, not just a number: a count nobody can act on is not an accusation
  if (/OFF WITH NO REASON GIVEN/.test(r.out)) assert.match(r.out, /OFF WITH NO REASON GIVEN: \S/, 'it says there are some and names none');
});

test('a switch registered with NO default is counted as off', () => {
  // The first version of this check read `def === 0 || def === false` and so never looked at a switch registered without a default. 17 are,
  // and the engine reads each as `cfg.x ?? 0`, so an absent default IS off. One of the 17 was tree-hole-litres, whose zero means a tree hole
  // is never drawn down by drinking: entry 348 bought two year-long survivals with water created from nothing while this check passed.
  const src = fs.readFileSync(path.join(ROOT, 'tools', 'before-run.js'), 'utf8');
  assert.match(src, /d\.def === undefined/, 'the gate is blind to switches with no default again');
  const undef = registry().filter((d) => d.def === undefined);
  assert.ok(undef.length > 0, 'no switch lacks a default, so this test is guarding nothing');
  const r = gate(path.join(ROOT, 'data', 'findings', '348-treeholes'));
  const m = r.out.match(/(\d+) switches are off and not set by the real world/);
  assert.ok(m, 'the gate no longer reports the count');
  assert.ok(+m[1] >= 110, 'only ' + m[1] + ' switches are being examined; it was 111 once the blind spot closed, and the number may not fall '
    + 'by narrowing what counts as off');
});

test('tree holes stay off while a hole cannot be drunk dry', () => {
  // Not a preference: at tree-hole-litres 0 the code that draws a hole down never runs, so drinking creates water. Off is the safer wrong.
  if (RW.ON['tree-holes']) {
    assert.ok(RW.ON['tree-hole-litres'] > 0,
      'tree holes are on with no litre capacity: a hollow is bottomless and every survival number from the run is a fiction');
  }
  assert.ok('tree-hole-litres' in RW.NEEDS_A_VALUE, 'the missing capacity is no longer recorded as the gap that keeps tree holes off');
});

test('the budget may only fall, and the gate refuses a run that raises it', () => {
  const src = fs.readFileSync(path.join(ROOT, 'tools', 'before-run.js'), 'utf8');
  const m = src.match(/const OFF_BUDGET = (\d+);/);
  assert.ok(m, 'the switches-off budget is gone, so nothing ratchets (it is OFF_BUDGET, kept distinct from the LW() fork budget on purpose)');
  assert.ok(+m[1] <= 4, 'the budget was raised to ' + m[1] + ' from 4. It may only fall: raising it is how a forgotten mechanism becomes permanent');
  assert.match(src, /MAY ONLY FALL/, 'the ratchet is no longer written down beside the number');
});

test('an invented switch with no reason is caught, and the gate stops the run', () => {
  // prove the check bites rather than decorating the output: add a switch that is off, unexplained, and not excused by any category
  const p = path.join(ROOT, 'tools', 'experiment-core.js');
  const before = fs.readFileSync(p, 'utf8');
  const reg = registry(); assert.ok(reg.length, 'no registry to add to');
  const anchor = "{ key: 'berryAversion'";
  assert.ok(before.includes(anchor), 'the anchor for this test has moved');
  const planted = before.replace(anchor,
    "{ key: 'zzTestOnlyUnexplained', kind: 'num', def: 0, flag: 'zz-test-only-unexplained', label: 'A thoroughly good mechanism that nobody set', min: 0, max: 1 },\n    " + anchor);
  try {
    fs.writeFileSync(p, planted);
    const r = gate(path.join(ROOT, 'data', 'findings', '343-poison'));
    assert.ok(!r.ok, 'the gate let a run through with an unexplained switch over budget');
    assert.match(r.out, /zz-test-only-unexplained/, 'the gate refused the run without naming the switch that caused it');
  } finally { fs.writeFileSync(p, before); }
  // and the file is back as it was, or every later run is wrong
  assert.strictEqual(fs.readFileSync(p, 'utf8'), before, 'the test did not restore experiment-core.js');
});

// entry 440: probes for entries 437-438 built their world from R.ON, without the switches every main run uses (RUN_WORLD), so they measured
// a world where apes did not climb at dusk. The gate now refuses such a probe unless it says the choice is meant.
test('the gate refuses a probe built on R.ON instead of R.RUN_WORLD', () => {
  const os = require('os'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gate-world-'));
  fs.mkdirSync(path.join(dir, 'probes'));
  fs.writeFileSync(path.join(dir, 'prediction-written-before.txt'), 'A test folder for the gate.\n\n- guess one, over 50% of something measurable in the run, written down before it.\n- guess two, under 10% of something else measurable, also written down before it, so that there are two.\n');
  fs.writeFileSync(path.join(dir, 'probes', 'p.js'), "E.reset({ ...X.fromArgs({ ...R.ON }).cfg });\n");
  const bad = gate(dir);
  assert.ok(/builds its world from R\.ON/.test(bad.out), bad.out);
  fs.writeFileSync(path.join(dir, 'probes', 'p.js'), "E.reset({ ...X.fromArgs({ ...R.RUN_WORLD }).cfg });\n");
  assert.ok(!/builds its world from R\.ON/.test(gate(dir).out));
  fs.rmSync(dir, { recursive: true });
});
