// Every animal sound has a word on the page (30 Dec 2026): a caught animal's distress call was drawn as "undefined".
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const read = (f) => fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8');
test('each sound in SND.animal has its word in CALLWORD', () => {
  const words = eval(read('ui/app.js').match(/const CALLWORD = (\[.*?\]);/)[1]),
    block = read('src/talk.js').match(/animal: \[([\s\S]*?)\n {2}\],/)[1], sounds = block.match(/\{ L: /g);
  assert.strictEqual(words.length, sounds.length);
});
