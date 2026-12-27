#!/bin/bash
# Entry 420: --surprise with dusk-tree, seeds 11-14 (two at a time: SEEDS="11 12" and "13 14"), one year at most each, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/420-surprise
for S in ${SEEDS:-11 12 13 14}; do nice -n 15 node run.js $S 365 0 2>> run-$S.log; done
echo "420 finished $SEEDS" >> run.log
