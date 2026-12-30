#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/460-slip-catch || exit 1
nice -n 15 node run.js 11 1095 slip > run-11-slip.log 2>&1 &
nice -n 15 node run.js 11 1095 prey > run-11-prey.log 2>&1 &
wait
