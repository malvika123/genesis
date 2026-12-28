#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/439-carried-to-four || exit 1
for s in 11 12; do
  nice -n 15 node run.js $s 120 2 > run-$s-carry2.log 2>&1 &
  nice -n 15 node run.js $s 120 4 > run-$s-carry4.log 2>&1
  wait
done
nice -n 15 node run.js 12 120 3.5 > run-12-carry3.5.log 2>&1 &
nice -n 15 node run.js 12 120 4.5 > run-12-carry4.5.log 2>&1
wait
