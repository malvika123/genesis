#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/457-hunter-numbers || exit 1
nice -n 15 node run.js 11 60 > run-11.log 2>&1
