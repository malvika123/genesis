#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/515-year || exit 1
GEN=${GEN:-/Users/malvikasen/.claude/jobs/b11869f6/tmp/snap515} nice -n 15 node run.js ${DAYS:-365} two > run-two.log 2>&1
