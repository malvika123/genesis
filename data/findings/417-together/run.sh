#!/bin/bash
# Entry 417: seeds 11-14 x move-together 1 and 3, one year at most each, one world at a time, niced. Baseline: entry 416 K = 0 (same code, switch off).
cd /Users/malvikasen/genesis-arch2/data/findings/417-together
for S in 11 12 13 14; do for W in 1 3; do nice -n 15 node run.js $S 365 $W 2>> run.log; done; done
echo "417 finished" >> run.log
