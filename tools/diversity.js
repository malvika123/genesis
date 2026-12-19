#!/usr/bin/env node
// What did this world do DIFFERENTLY? (entry 308)
//
// Until now every test was judged by one number: how many were alive at the end. That is exactly the trap Lehman & Stanley
// described (Abandoning Objectives, Evolutionary Computation 19(2) 2011): the obvious objective is often deceptive, and a search
// that keeps only the best throws away the odd runs that were the way through. Their reason is worth keeping in mind - there are
// only so many simple behaviours, so looking for what is NEW pushes complexity up by itself.
//
// So this tool reads a findings folder and describes each run by WHAT ITS PEOPLE DID, not by how many lived: what they ate, how
// they drank, what they made, how they treated each other, what killed them. Then it says which runs are unlike all the others.
// Nothing here changes the world or the runs; it only changes what we look at.
//
// Use: node tools/diversity.js <findings folder> [more folders...]
//
// Copyright (c) 2026 Malvika Sen. MIT License.

const fs = require('fs'), path = require('path');

// Each run becomes a list of plain numbers between 0 and 1: its behaviour, not its score. Shares are already 0-1; counts are
// turned into a rate per person per day so that runs of different length and band size can be compared at all.
function traits(j) {
  const people = Object.values(j.byClass || {}).reduce((s, c) => s + (c.people || 0), 0) || 1,
    days = j.days || 1,
    per = (n) => Math.min(1, (n || 0) / (people * days)), // per person per day, capped at 1
    d = j.diet || {},
    t = {};
  // what they ate
  for (const k of ['fruit', 'root', 'leaf', 'meat', 'insect', 'nut', 'marrow', 'c4']) t['eat_' + k] = d[k] || 0;
  // how they got water
  t.drinks = per(j.ws && j.ws.drinks);
  t.sandDig = per(j.ws && j.ws.sandDig);
  t.wells = per(j.ws && j.ws.seepsOpened);
  // what they made and used
  t.toolUse = per(j.tl && j.tl.uses);
  t.toolBreak = per(j.tl && (j.tl.broke_grass || 0) + (j.tl.broke_wood || 0));
  // how they treated each other
  t.confront = per(j.confronts);
  t.grooming = per(j.pa && j.pa.groomSteps);
  t.fights = per(j.sc && j.sc.fights);
  t.theft = per(j.sc && j.sc.atFood);
  t.infantTime = per(j.ih && j.ih.steps);
  // their bodies and their habits
  t.wipes = per(j.so && j.so.wipes);
  t.shade = j.md ? (() => { let n = 0, s = 0; for (const v of Object.values(j.md)) { n += (v.n || 0) - (v.asleep || 0); s += v.shade || 0; } return n ? s / n : 0; })() : 0;
  t.malaria = per(j.ill && j.ill.malaria);
  t.worms = per(j.ill && j.ill.worms);
  // what killed them, as shares of all deaths (the SHAPE of mortality, not its size)
  const by = {}, bins = j.deathsBy30Days || {};
  let dead = 0;
  for (const [k, v] of Object.entries(bins)) { const c = k.split(/:(.*)/)[1] || 'other'; by[c] = (by[c] || 0) + v; dead += v; }
  for (const c of ['hunger', 'thirst', 'predator', 'illness', 'snakebite', 'cancer', 'its wounds', 'killed by another hominin']) t['died_' + c] = dead ? (by[c] || 0) / dead : 0;
  return t;
}

function readRuns(dirs) {
  const runs = [];
  for (const dir of dirs)
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.out')).sort()) {
      const text = fs.readFileSync(path.join(dir, f), 'utf8').split('\n').filter(Boolean);
      let j = null;
      for (let i = text.length - 1; i >= 0 && !j; i--) { try { const o = JSON.parse(text[i]); if (o && o.byClass) j = o; } catch (e) {} }
      if (!j) { runs.push({ name: path.basename(dir) + '/' + f, broken: true }); continue; }
      runs.push({ name: path.basename(dir) + '/' + f, t: traits(j), alive: Object.values(j.byClass).reduce((s, c) => s + (c.alive || 0), 0) });
    }
  return runs;
}

// How far apart two runs behaved, over the traits both recorded (each trait scaled by its own spread across all runs, so a
// trait that barely varies cannot drown out one that does).
function distance(a, b, spread, keys) {
  let s = 0, n = 0;
  for (const k of keys) { if (!(k in a.t) || !(k in b.t) || !spread[k]) continue; s += Math.abs(a.t[k] - b.t[k]) / spread[k]; n++; }
  return n ? s / n : 0;
}

function main() {
  const dirs = process.argv.slice(2);
  if (!dirs.length) { console.log('Use: node tools/diversity.js <findings folder> [more folders...]'); process.exit(1); }
  const runs = readRuns(dirs), ok = runs.filter((r) => !r.broken);
  for (const r of runs.filter((r) => r.broken)) console.log('(could not read: ' + r.name + ')');
  if (ok.length < 2) { console.log('Need at least two readable runs to compare.'); process.exit(0); }
  const keys = [...new Set(ok.flatMap((r) => Object.keys(r.t)))], spread = {};
  for (const k of keys) { const v = ok.map((r) => r.t[k] ?? 0); spread[k] = Math.max(...v) - Math.min(...v) || 0; }
  // each run's novelty: how far it is from the three runs most like it (the usual novelty measure: distance to nearest neighbours)
  const K = Math.min(3, ok.length - 1);
  for (const r of ok) {
    const ds = ok.filter((o) => o !== r).map((o) => distance(r, o, spread, keys)).sort((x, y) => x - y);
    r.novelty = ds.slice(0, K).reduce((s, d) => s + d, 0) / K;
  }
  const sorted = [...ok].sort((a, b) => b.novelty - a.novelty);
  console.log('\nWhat each world did differently (most unlike the others first)\n');
  console.log('run'.padEnd(34) + 'unlikeness'.padEnd(12) + 'alive'.padEnd(7) + 'what stands out');
  for (const r of sorted) {
    // name the traits where this run is furthest from the middle of the pack
    const marks = keys
      .filter((k) => spread[k] > 0)
      .map((k) => { const v = ok.map((o) => o.t[k] ?? 0).sort((x, y) => x - y), mid = v[Math.floor(v.length / 2)]; return { k, z: ((r.t[k] ?? 0) - mid) / spread[k] }; })
      .sort((a, b) => Math.abs(b.z) - Math.abs(a.z))
      .slice(0, 3)
      .map((m) => m.k + (m.z > 0 ? ' high' : ' low'));
    console.log(r.name.padEnd(34) + r.novelty.toFixed(3).padEnd(12) + String(r.alive).padEnd(7) + marks.join(', '));
  }
  const best = [...ok].sort((a, b) => b.alive - a.alive)[0], odd = sorted[0];
  console.log('\nMost survivors: ' + best.name + ' (' + best.alive + ' alive)');
  console.log('Most unlike the rest: ' + odd.name + ' (' + odd.alive + ' alive)');
  if (best !== odd) console.log('These are different runs. Judging only by survivors would have thrown the odd one away.');
  else console.log('The same run is both; this time the objective and novelty agree.');
}

if (require.main === module) main();
module.exports = { traits, readRuns };
