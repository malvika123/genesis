// Attraction, not bond alone (--mate-choice; BACKLOG entry 393; LAWS.attract).
//
// A mate used to be chosen by `bondOf` and nothing else, so a female went to whoever she had stood beside most -
// which in a band that grew up together is her own family. The rule steered her toward kin.
//
// Two measured effects replace it, both from wild chimpanzees. Pusey 1980 (Anim Behav 28:543-552): sexual activity
// is "very infrequent" between maternal siblings and between mothers and sons at Gombe, and females transfer
// communities because they are drawn to UNFAMILIAR males - inbreeding avoided "as a consequence of reduced sexual
// attraction between individuals who were familiar with each other in immaturity". Muller, Thompson & Wrangham 2006
// (Curr Biol 16:2234-2238): male chimpanzees prefer OLD females, the opposite of the human pattern.
//
// These tests stage the comparison rather than running a world to see what emerges: the effect is a weighting
// between two candidates, so it is read where it is applied. Each one is checked with the switch OFF as well, so
// none of them can pass with the feature removed.
//
// Copyright (c) 2026 Malvika Sen. MIT License.
const test = require('node:test'), assert = require('node:assert');
const { createEngine } = require('../tools/engine'), X = require('../tools/experiment-core');

const VALLEY = { W: 200, H: 240, lat: -0.122 };
function world(on) {
  const E = createEngine({ valley: VALLEY, yearDays: 365 });
  E.setSeed(5);
  E.reset({ ...X.fromArgs({ 'mate-choice': on }).cfg, valley: true, openValley: true, spinupDays: 0 });
  return E;
}

test('the switch is off unless asked for, and reaches the world both ways', () => {
  assert.strictEqual(X.fromArgs({}).cfg.mateChoice, false, 'nothing may be gifted to a run that did not ask');
  assert.strictEqual(X.fromArgs({ 'mate-choice': true }).cfg.mateChoice, true);
});

test('the laws it reads are declared, sourced, and inside their own ranges', () => {
  const { LAWS } = require('../src/laws.js');
  const A = LAWS.attract;
  for (const k of ['famAversion', 'famYears', 'oldFemaleBonus']) {
    assert.ok(A[k], 'no such law: attract.' + k);
    assert.ok(A[k].lo <= A[k].v && A[k].v <= A[k].hi, k + ' sits outside the range it declares');
    assert.ok(/\d{4}/.test(A[k].src), k + ' cites no dated source: ' + A[k].src);
  }
  // the direction Muller et al. measured, which is the opposite of the human intuition that prompted this work
  assert.ok(A.oldFemaleBonus.lo >= 0, 'the pull toward an older female may not be negative: that would invert the finding');
});

test('growing up together cancels attraction, and only with the switch on', () => {
  for (const on of [true, false]) {
    const E = world(on);
    const h = E.state().ag.filter((a) => a.sp === 0);
    const male = h.find((a) => !a.sex), fems = h.filter((a) => a.sex);
    assert.ok(male && fems.length >= 2, 'need a male and two females to compare');
    const [near, far] = fems;
    // stage the childhood: he grew up beside `near` for a full childhood, and never met `far`.
    // Equal bonds to both, so a bond cannot be what separates them - only the childhood can.
    male.fam = [{ o: near, s: 10 ** 9 }]; // far beyond famYears * TY: a whole childhood together
    male.bonds = [{ o: near, s: 0.8 }, { o: far, s: 0.8 }];
    const wNear = E.mateWeight(male, near), wFar = E.mateWeight(male, far);
    if (on) assert.ok(wNear < wFar * 0.75,
      'with the switch ON the one he grew up with should attract him far less: got ' + wNear.toFixed(3) + ' against ' + wFar.toFixed(3));
    else assert.strictEqual(wNear, wFar,
      'with the switch OFF childhood must count for nothing - got ' + wNear.toFixed(3) + ' against ' + wFar.toFixed(3) + ', so the test would pass with the feature removed');
  }
});

test('a male is drawn to the older female, as Muller et al. measured, and only with the switch on', () => {
  for (const on of [true, false]) {
    const E = world(on);
    const h = E.state().ag.filter((a) => a.sp === 0);
    const male = h.find((a) => !a.sex), fems = h.filter((a) => a.sex);
    const [young, old] = fems;
    const S = young.S;
    young.age = S.smat + 1;
    old.age = Math.round((S.fertMax || S.smat * 2) - 1);
    male.fam = [];
    male.bonds = [{ o: young, s: 0.5 }, { o: old, s: 0.5 }]; // equal bonds: age is the only difference left
    const wYoung = E.mateWeight(male, young), wOld = E.mateWeight(male, old);
    if (on) assert.ok(wOld > wYoung,
      'with the switch ON the older female should attract him more (Muller et al. 2006): got old ' + wOld.toFixed(3) + ' against young ' + wYoung.toFixed(3));
    else assert.strictEqual(wOld, wYoung, 'with the switch OFF age must count for nothing');
  }
});
