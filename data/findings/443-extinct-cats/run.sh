#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/443-extinct-cats || exit 1
for m in 0.25 1 2; do
  nice -n 15 node run.js 11 120 $m > run-11-$m.log 2>&1 &
  nice -n 15 node run.js 12 120 $m > run-12-$m.log 2>&1
  wait
done
