#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/449-memory-apart || exit 1
for m in 0 1; do
  nice -n 15 node probes/apart.js 11 30 $m > probe-11-$m.log 2>&1 &
  nice -n 15 node probes/apart.js 12 30 $m > probe-12-$m.log 2>&1
  wait
done
