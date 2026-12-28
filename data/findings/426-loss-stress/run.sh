#!/bin/bash
# Entry 426: --loss-stress on (L=1) and off (L=0) on SEEDS, one year at most, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/426-loss-stress
L=${L:-1}
for S in ${SEEDS:-11 12}; do nice -n 15 node run.js $S 365 $L 2>> run-$S-l$L.log; done
echo "426 finished $SEEDS loss $L" >> run.log
