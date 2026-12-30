#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/461-small-prey || exit 1
nice -n 15 node run.js 120 $1 > run-$1.log 2>&1
