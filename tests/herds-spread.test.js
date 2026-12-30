// --herds-spread (entry 481): herds that fled do not stay piled up; no weight is made or lost by the spreading.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
function run(on) {
  const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
  E.setSeed(11);
  E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'herds-spread': on }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
  for (let s = 0; s < 96 * 8; s++) E.sim();
  const Q = E.prey();
  let big = 0, empty = 0, sq = 0;
  const has = Float32Array.from(Q.PREY[0]);
  for (const [k, a] of Q.PARK) if (!(k & 1)) { big = Math.max(big, a.head); has[k >> 1] += a.head * 30; }
  for (const a of E.state().ag) if (a.herd && a.pc === 0) has[a.y * 100 + a.x] += a.head * 30;
  for (let i = 0; i < has.length; i++) if (Q.PCAP[0][i] > 0) { sq++; if (has[i] < 0.4 * Q.PCAP[0][i]) empty++; }
  const S = Q.PREYSTAT, books = S.start + S.grown - S.died;
  return { big, empty: empty / sq, off: Math.abs(Q.preyTotal() - books) / S.start, shifts: S.start };
}
test('on: the land stays stocked and the books match; off: herds pile up and the land empties', () => {
  const on = run(true), off = run(false);
  assert.ok(on.empty < 0.15, 'on, share of land emptied: ' + on.empty);
  assert.ok(off.empty > 0.3, 'off: ' + off.empty);
  assert.ok(on.off < Math.max(0.002, 2 * off.off), 'books off by ' + on.off + ' (without: ' + off.off + ')');
});
