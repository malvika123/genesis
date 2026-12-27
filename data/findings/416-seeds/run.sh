#!/bin/bash
# Entry 416: seeds 11-14 x company-km 0 and 0.25, one year at most each, one world at a time, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/416-seeds
for S in 11 12 13 14; do for K in 0 0.25; do nice -n 15 node run.js $S 365 $K 2>> run.log; done; done
echo "416 finished" >> run.log
