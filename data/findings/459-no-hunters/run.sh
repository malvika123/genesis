#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/459-no-hunters || exit 1
nice -n 15 node run.js 11 1095 > run-11.log 2>&1
