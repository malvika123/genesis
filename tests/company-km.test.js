// --company-km (entry 415): company comforts by closeness, not by mere sight. ON and OFF, so the test cannot pass with the feature removed:
// with it on, apes whose nearest grown companion is far off stay lonelier (a.lo) than in the same world with the old rule.
// Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

test('--company-km 0.25: company seen only far off no longer eases loneliness; off: any company in sight does', () => {
  const run = (km) => {
    globalThis.__USED = {}; globalThis.__CK = { far: 0, notEased: 0 };
    const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365 });
    E.setSeed(11);
    E.reset({ ...X.fromArgs({ ...R.ON, 'company-km': km }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
    for (let s = 0; s < 2 * E.DAY; s++) E.sim();
    const r = { used: globalThis.__USED.companyKm || 0, ...globalThis.__CK };
    delete globalThis.__USED; delete globalThis.__CK;
    return r;
  };
  const on = run(0.25), off = run(0);
  assert.ok(on.used > 0 && off.used === 0);
  assert.ok(on.far > 0, 'times company was seen only far off: ' + on.far);
  assert.strictEqual(on.notEased, on.far, 'loneliness never fell on those steps');
  assert.strictEqual(off.far, 0, 'with the old rule the far case never arises');
});
