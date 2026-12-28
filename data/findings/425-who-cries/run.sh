#!/bin/bash
# Entry 425: --contact-call on (C=1) and off (C=0) on SEEDS, one year at most, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/425-who-cries
C=${C:-1}
for S in ${SEEDS:-11}; do nice -n 15 node run.js $S 365 $C 2>> run-$S-c$C.log; done
echo "425 finished $SEEDS contact $C" >> run.log
