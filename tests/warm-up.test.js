// entry 510: a run that skips the valley's warm-up year is refused, unless it says it means to
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const gate = (line) => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gate-')); fs.writeFileSync(path.join(d, 'run.js'), line); const r = spawnSync(process.execPath, [path.join(__dirname, '../tools/before-run.js'), d], { encoding: 'utf8' }); fs.rmSync(d, { recursive: true }); return r.stdout; };
test('spinupDays: 0 is refused', () => assert.match(gate("E.reset({ people: 25, spinupDays: 0 });"), /skips the valley's warm-up year/));
test('left out, or meant, it is not', () => { assert.doesNotMatch(gate('E.reset({ people: 25 });'), /warm-up year/); assert.doesNotMatch(gate("E.reset({ spinupDays: 0 }); // no warm-up on purpose"), /warm-up year/); });
