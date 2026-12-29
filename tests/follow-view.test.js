// Choosing a creature before the page has drawn it once (while the valley settles) must not break the view (29 Dec 2026).
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../ui/valley3d.js'), 'utf8');
test('the view follows a creature that has not been drawn yet by its square, and a drawn one by where it is drawn', () => {
  const m = src.match(/const followTo = (\(at, drawn, square\) => .*);/);
  assert.ok(m, 'followTo is in the page');
  const followTo = eval(m[1]);
  let at = 100;
  for (let i = 0; i < 200; i++) at = followTo(at, undefined, 116);
  assert.ok(Math.abs(at - 116.5) < 0.01, 'reaches its square: ' + at);
  for (let i = 0; i < 200; i++) at = followTo(at, 0, 116);
  assert.ok(Math.abs(at - 0.5) < 0.01, 'a drawn place of 0 is a place: ' + at);
  assert.match(src, /setSq\(followTo\(sqX\(\), sel\.rx, sel\.x\), followTo\(sqZ\(\), sel\.ry, sel\.y\)\)/, 'the follow uses it');
});
