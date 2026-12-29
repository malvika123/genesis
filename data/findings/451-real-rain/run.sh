#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/451-real-rain || exit 1
for m in old 800 1200; do
  nice -n 15 node run.js 11 120 $m > run-11-$m.log 2>&1 &
  nice -n 15 node run.js 12 120 $m > run-12-$m.log 2>&1
  wait
done
