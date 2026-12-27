#!/bin/bash
# Entry 418: seed 11 with --dusk-tree, one year at most, niced. Baseline: entry 416 seed 11 K = 0 (day 155).
cd /Users/malvikasen/genesis-arch3/data/findings/418-dusk-tree
nice -n 15 node run.js 11 365 0 2>> run.log
echo "418 finished" >> run.log
