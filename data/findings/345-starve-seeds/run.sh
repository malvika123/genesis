#!/bin/sh
# The folder is written out in full on purpose. tools/before-run.js checks this line textually and cannot evaluate
# $(dirname "$0"), so a clever path defeats the very check that exists because results have been written to the wrong
# folder before. Verifiable beats clever.
cd /Users/malvikasen/genesis-arch2/data/findings/345-starve-seeds || exit 1
# Four at a time with nice: the owner has one laptop and 8 workers overheats it.
N=0
for s in 11 12 13 14 15; do
  for k in 0 5; do
    nice -n 10 node year9.js $s 365 2.5 $k > result-seed$s-starve$k.json 2>&1 &
    N=$((N+1))
    if [ $((N % 4)) -eq 0 ]; then wait; fi
  done
done
wait
echo "all ten finished"
