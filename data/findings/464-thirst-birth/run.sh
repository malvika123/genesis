#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/464-thirst-birth || exit 1
nice -n 15 node run.js 300 thirst > run-thirst.log 2>&1 &
nice -n 15 node run.js 300 both > run-both.log 2>&1 &
wait
