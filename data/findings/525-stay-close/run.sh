#!/bin/sh
# sh run.sh <copy of the code> [arm] : 75 days after the warm-up year, seed 11, hunters on
cd /Users/malvikasen/genesis-wt/small-game/data/findings/525-stay-close || exit 1
GEN=$1 nice -n 15 node measure.js 75 ${2:-with} '{}' > run-${2:-with}.log 2>&1
