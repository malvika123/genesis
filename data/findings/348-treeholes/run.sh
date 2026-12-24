#!/bin/sh
# The folder is spelled out so tools/before-run.js can check this line; it cannot evaluate $(dirname "$0").
cd /Users/malvikasen/genesis-arch2/data/findings/348-treeholes || exit 1
# Four at a time with nice: the owner has one laptop and 8 workers overheats it.
N=0
for s in 11 12 13 14 15; do
  nice -n 10 node year10.js $s 365 2.5 0 > result-seed$s.json 2>&1 &
  N=$((N+1))
  if [ $((N % 4)) -eq 0 ]; then wait; fi
done
wait
echo "all five finished"
