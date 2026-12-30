#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/478-life-first || exit 1
nice -n 15 node run.js 365 on > run-on.log 2>&1 &
nice -n 15 node run.js 365 off > run-off.log 2>&1 &
wait
