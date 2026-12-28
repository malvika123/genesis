#!/bin/sh
# both ends of the in-tree unknowns, seed 11, switch on (written after the first result, before these runs: see prediction-ends.txt)
cd /Users/malvikasen/genesis-arch2/data/findings/432-real-trees || exit 1
nice -n 15 node run.js 11 120 1 safety=1 > run-ends-1.log 2>&1 &
nice -n 15 node run.js 11 120 1 safety=3 > run-ends-2.log 2>&1; wait
nice -n 15 node run.js 11 120 1 strikeM=1.5 > run-ends-3.log 2>&1 &
nice -n 15 node run.js 11 120 1 strikeM=0.5 > run-ends-4.log 2>&1; wait
nice -n 15 node run.js 11 120 1 wake=0 > run-ends-5.log 2>&1 &
nice -n 15 node run.js 11 120 1 wake=1 > run-ends-6.log 2>&1; wait
