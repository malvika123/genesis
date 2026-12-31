// --herd-round (entry 416): a part-animal left in a square is the chance of one more being shown, its weight borrowed from the squares
// around. Without it, at the real prey level a 250 m square holds about 36 kg of buffalo (a sixteenth of one), so no buffalo herd ever
// appeared and buffalo left the hunt (entry 413). ON and OFF; and the prey map's weight must still balance (nothing made or lost).
// Real year only.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');

function world(on) {
  globalThis.__USED = {};
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.ON, 'herd-round': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  const P0 = E.prey().preyTotal();
  let buffalo = 0;
  for (let s = 0; s < 2 * E.DAY; s++) {
    E.sim();
    for (const a of E.state().ag) if (a.herd && !a.dead && a.S.n === 'Buffalo') buffalo++;
  }
  const P = E.prey(), used = globalThis.__USED.herdRound || 0;
  delete globalThis.__USED;
  return { buffalo, used, stat: P.PREYSTAT, total: P.preyTotal(), P0 };
}

test('--herd-round on: buffalo herds appear at the real prey level; off: none', () => {
  const on = world(true), off = world(false);
  assert.ok(on.used > 0 && off.used === 0);
  assert.strictEqual(off.buffalo, 0, 'the old rule shows no buffalo at 250 m squares');
  assert.ok(on.buffalo > 0, 'buffalo shown (herd-steps): ' + on.buffalo);
});

test('--herd-round: the prey weight still balances - borrowing moves kg, it does not make it', () => {
  const on = world(true), S = on.stat;
  // start + grown - died - eaten-by-nobody... the ledger the prey-map test uses: the total now equals the start plus growth minus deaths
  const expect = S.start + S.grown - S.died + S.window; // and what came into or left view as the window moved (84 tonnes in one step here, unbooked before 1 Jan 2027)
  assert.ok(Math.abs(on.total - expect) / expect < 1e-4, 'total ' + Math.round(on.total) + ' against the ledger ' + Math.round(expect));
});
