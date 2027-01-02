#!/bin/sh
# sh run.sh <before|after> <copy of the code> : 90 days after the warm-up year, seed 11, hunters on
cd /Users/malvikasen/genesis-wt/small-game/data/findings/521-far-call || exit 1
GEN=$2 nice -n 15 node measure.js 90 $1 > run-$1.log 2>&1
