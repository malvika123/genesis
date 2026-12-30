#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/470-with-hunters || exit 1
nice -n 15 node run.js 365 $1 > run-$1.log 2>&1
