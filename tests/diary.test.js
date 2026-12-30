// tools/diary.js: it follows two lives, changes nothing in the world, and keeps every hour.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), os = require('os'), path = require('path');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world'), diary = require('../tools/diary');
function run(keep) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 }); E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'no-big-attacks': true }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const p = diary.pair(E), D = keep ? diary(E, p) : null;
  for (let s = 0; s < 96; s++) { E.sim(); if (D) D.step(); }
  return { E, D, p, mark: E.state().ag.map((a) => [a.x, a.y, a.act, a.e, a.w].join()).join(';') };
}
test('the diary keeps every hour of the youngest child and its mother, and the world is the same without it', () => {
  const a = run(true), b = run(false);
  assert.equal(a.mark, b.mark);
  assert.equal(a.p[0].mom, a.p[1]);
  assert.equal(a.D.D[0].hours.length, 24); assert.ok(a.D.D[1].events.length > 0);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'diary-')); a.D.save(dir, { seed: 11 });
  const L = fs.readFileSync(path.join(dir, a.p[0].name + '.jsonl'), 'utf8').trim().split('\n').map(JSON.parse);
  assert.equal(L[0].seed, 11); assert.equal(L.filter((l) => l.hour).length, 24);
  console.log(JSON.stringify(L[0]).slice(0, 400)); console.log(L.slice(1, 14).map((l) => JSON.stringify(l)).join('\n')); console.log(JSON.stringify(L[L.length - 1]));
});
