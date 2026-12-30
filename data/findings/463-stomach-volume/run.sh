#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/463-stomach-volume || exit 1
nice -n 15 node run.js 300 off > run-off.log 2>&1 &
nice -n 15 node run.js 300 on > run-on.log 2>&1 &
wait
