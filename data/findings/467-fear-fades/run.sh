#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/467-fear-fades || exit 1
nice -n 15 node run.js 300 noempty > run-noempty.log 2>&1 &
nice -n 15 node run.js 300 all > run-all.log 2>&1 &
wait
