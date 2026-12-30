#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/465-thirst-journey || exit 1
nice -n 15 node run.js 300 on > run-on.log 2>&1
