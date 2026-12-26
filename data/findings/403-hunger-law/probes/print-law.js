// Print what the hunger law says across its range, against the old rule (the owner's rule: print a law before trusting it).
const G = '/Users/malvikasen/genesis-arch2';
const { createEngine } = require(G + '/tools/engine'), X = require(G + '/tools/experiment-core'), R = require(G + '/tools/real-world');
for (const [ff, dd] of [[0.36, 0.5], [0.2, 0], [0.2, 1], [0.5, 0], [0.5, 1]]) {
  for (const on of [false, true]) {
    if (!on && !(ff === 0.36 && dd === 0.5)) continue;
    const E = createEngine({ valley: { W: 200, H: 240, lat: -0.122 }, yearDays: 365, laws: { 'hunger.fullFrom': ff, 'hunger.deprivedDamp': dd } });
    E.setSeed(1);
    E.reset({ ...X.fromArgs({ ...R.ON, 'hunger-law': on }).cfg, valley: true, openValley: true, people: 3, spinupDays: 0 });
    const a = E.state().ag.find((b) => b.sp === 0), cap = 0.05 * E.body(a).kg;
    const rows = [];
    for (const store of [90, 60, 44, 20, 5]) { const r = []; for (const fill of [0, 0.25, 0.5, 0.75, 1]) { a.e = store; a.gk = fill * cap; r.push(E.feltHunger(a).toFixed(2)); } rows.push('store ' + String(store).padStart(2) + ': ' + r.join('  ')); }
    console.log((on ? 'NEW fullFrom ' + ff + ' deprivedDamp ' + dd : 'OLD rule') + '   (columns: stomach 0, 25, 50, 75, 100% full)\n  ' + rows.join('\n  '));
  }
}
