#!/bin/sh
# version 2 (28 Dec 2026): with --real-trees a square can be climbed wherever it holds a tree (cover >= 2%), not only at 40% cover.
# The first runs (climbing only at 40% cover) are kept in first-version/. The off arms do not change, so only the on arms are rerun.
cd /Users/malvikasen/genesis-arch2/data/findings/432-real-trees || exit 1
mkdir -p first-version && mv result-seed1?-on.json run-1?-on.log first-version/ 2>/dev/null
nice -n 15 node run.js 11 120 1 > run-11-on.log 2>&1 &
nice -n 15 node run.js 12 120 1 > run-12-on.log 2>&1; wait
./run-ends.sh
