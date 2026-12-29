#!/bin/sh
cd /private/tmp/claude-501/s/076485953003/scratchpad/dark-sight/data/findings/458-stay-by-kill || exit 1
nice -n 15 node run.js 11 120 off > run-11-off.log 2>&1 &
nice -n 15 node run.js 11 120 on > run-11-on.log 2>&1 &
wait
