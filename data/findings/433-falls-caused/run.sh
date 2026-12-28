#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/433-falls-caused || exit 1
for s in 11 12; do
  nice -n 15 node run.js $s 120 0 > run-$s-off.log 2>&1 &
  nice -n 15 node run.js $s 120 1 > run-$s-on.log 2>&1
  wait
done
