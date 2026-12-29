#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/456-dark-sight || exit 1
nice -n 15 node run.js 11 120 off > run-11-off.log 2>&1 &
nice -n 15 node run.js 11 120 on > run-11-on.log 2>&1
wait
