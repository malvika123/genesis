// --fear-fades (entry 467): alarm at a harmless kind wears off with meetings and comes back; never for hunters; founders already know, nurslings do not.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core'), R = require('../tools/real-world');
const E = createEngine({ valley: { W: 100, H: 120, lat: -0.122 }, yearDays: 365 });
E.setSeed(11);
E.reset({ ...X.fromArgs({ ...R.RUN_WORLD, 'dens-mul': 0 }).cfg, valley: true, openValley: true, people: 25, spinupDays: 0 });
const people = E.state().ag.filter((a) => a.sp === 0), gelada = { sp: 1, S: { n: 'Theropithecus' } }, leopard = { sp: 2, S: { n: 'Leopard' } };
test('the grown know geladas; a nursling and one born here start wary and learn; a leopard always alarms', () => {
  const old = people.find((a) => a.age > 20 * E.TY), small = people.find((a) => a.famOld === 0), born = { sp: 0 };
  assert.equal(E.alarmAt(old, gelada, true), 0);
  for (const a of [small, born]) {
    assert.equal(E.alarmAt(a, gelada, true), 1);
    for (let k = 0; k < 31; k++) E.alarmAt(a, gelada, true);
    const left = E.alarmAt(a, gelada, true);
    assert.ok(left > 0.3 && left < 0.45, 'left after 8 hours: ' + left);
  }
  for (let k = 0; k < 99; k++) assert.equal(E.alarmAt(old, leopard, true), 1);
});
