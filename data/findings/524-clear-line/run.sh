#!/bin/sh
# sh run.sh <before|after> <copy of the code> [flags JSON] : 75 days after the warm-up year, seed 11, hunters on
cd /Users/malvikasen/genesis-wt/small-game/data/findings/524-clear-line || exit 1
F=$3; [ -z "$F" ] && F='{}'
GEN=$2 nice -n 15 node measure.js 75 $1 "$F" > run-$1.log 2>&1
