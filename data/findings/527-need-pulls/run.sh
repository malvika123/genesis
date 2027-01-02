#!/bin/sh
# sh run.sh <copy of the code> <arm> '<flags>' : 75 days after the warm-up year, seed 11, hunters on
cd /Users/malvikasen/genesis-wt/small-game/data/findings/527-need-pulls || exit 1
GEN=$1 nice -n 15 node measure.js 75 $2 "$3" > run-$2.log 2>&1
