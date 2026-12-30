#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/495-year-real-hunters || exit 1
GEN=${GEN:-/Users/malvikasen/.claude/jobs/b11869f6/tmp/snap496} nice -n 15 node run.js 365 "$1" > "run-$1.log" 2>&1
