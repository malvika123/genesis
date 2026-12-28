#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/433-falls-caused || exit 1
set -- inTree.forkM=0.3 inTree.forkM=1.0 inTree.fallLethalM=12 inTree.fallLethalM=20 sleepStage.cycleMin=75 sleepStage.cycleMin=100 sleepStage.remShare=0.19 sleepStage.remShare=0.25 sleepStage.deepShare=0.2 sleepStage.deepShare=0.3
i=0
while [ $# -gt 0 ]; do
  i=$((i+1)); nice -n 15 node run.js 11 120 1 $1 > run-ends-$i.log 2>&1 &
  shift
  if [ $# -gt 0 ]; then i=$((i+1)); nice -n 15 node run.js 11 120 1 $1 > run-ends-$i.log 2>&1; shift; fi
  wait
done
