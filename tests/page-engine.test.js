// The page builds its OWN engine: index.html holds a hand-written list of src files that it fetches and concatenates, separate from src/ORDER.
// WHY THIS TEST EXISTS (24 Dec 2026): the two lists had drifted apart. src/stuff.js and src/illness.js were in ORDER and absent from the page, so
// the published page threw `ReferenceError: rotEverything is not defined` on its very first step - rotEverything is called unconditionally in the
// spinup loop (src/sim.js) and is defined in stuff.js. Every test passed throughout, because the tests build the engine from ORDER and never from
// the page's list. Nothing checked the thing people actually look at.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const pageFiles = () => JSON.parse('[' + fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/var files = \[([^\]]+)\]/)[1] + ']');
const orderFiles = () =>
  fs
    .readFileSync(path.join(root, 'src', 'ORDER'), 'utf8')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((n) => 'src/' + n.replace(/\.js$/, '') + '.js');

test('the page loads every engine file, in the order the engine itself declares', () => {
  const page = pageFiles(), order = orderFiles();
  const missing = order.filter((f) => !page.includes(f));
  const spare = page.filter((f) => !order.includes(f));
  assert.deepStrictEqual(missing, [], 'in src/ORDER but the page never loads it: ' + missing.join(', '));
  assert.deepStrictEqual(spare, [], 'the page loads a file src/ORDER does not list: ' + spare.join(', '));
  // Order matters as well as membership: these files are concatenated into one script, so a file that defines what an earlier one calls at load
  // time must come first. Comparing the sequences catches a reordering that comparing sets would let through.
  assert.deepStrictEqual(page, order, 'the page loads the right files in the WRONG order');
});

test('every name the page calls is defined somewhere the page loads', () => {
  // The real failure was not a missing file as such; it was a name called with no definition. This checks the consequence directly, so it still
  // catches the fault if the lists are made to agree in some other way.
  const page = pageFiles();
  const defined = new Set();
  for (const f of page) for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/^(?:const|function|let|var)\s+([A-Za-z_$][\w$]*)/gm)) defined.add(m[1]);
  const all = fs.readFileSync(path.join(root, 'src', 'ORDER'), 'utf8').trim().split(/\s+/).filter(Boolean);
  const outside = all.map((n) => 'src/' + n + '.js').filter((f) => !page.includes(f));
  for (const f of outside) {
    for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/^(?:const|function)\s+([A-Za-z_$][\w$]*)/gm)) {
      const name = m[1];
      if (defined.has(name)) continue;
      for (const g of page) {
        const body = fs.readFileSync(path.join(root, g), 'utf8');
        assert.ok(!new RegExp('(?<![\\w$.])' + name + '\\s*\\(').test(body), g + ' calls ' + name + '(), which only ' + f + ' defines, and the page does not load ' + f);
      }
    }
  }
});

test('the valley page runs on the real year of 365 days, as every experiment does', () => {
  // Until 1 Jan 2027 it ran on the globe's 3-day year: everyone aged 122 times too fast on the one page people look at, and no test noticed.
  assert.match(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), /src = GenesisEngineAPI\.yearSource\(src, 365\);/);
  const { yearSource } = require('../tools/engine-api');
  assert.match(yearSource(fs.readFileSync(path.join(root, 'src', 'config.js'), 'utf8'), 365), /TY = 35040,/);
  assert.throws(() => yearSource('no year here', 365));
});
