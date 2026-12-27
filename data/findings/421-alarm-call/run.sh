#!/bin/bash
# Entry 421: --alarm-call on entry 420's world. SEEDS="11 12" (pull 3 by default, PULL=1.5 or 6 for the two ends), one year at most each, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/421-alarm-call
P=${PULL:-3}
for S in ${SEEDS:-11 12 13 14}; do nice -n 15 node run.js $S 365 $P 2>> run-$S-p$P.log; done
echo "421 finished $SEEDS pull $P" >> run.log
