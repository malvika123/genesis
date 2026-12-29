#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/454-falls-learned || exit 1
nice -n 15 node run.js 11 120 > run-11.log 2>&1 &
nice -n 15 node run.js 12 120 > run-12.log 2>&1
wait
