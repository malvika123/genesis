#!/bin/bash
# Entry 422: the alarm bark as its own sound, on (ALARM=1) and off (ALARM=0), SEEDS="11 12" etc., one year at most each, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/422-alarm-bark
P=${PULL:-3}; A=${ALARM:-1}
for S in ${SEEDS:-11 12 13 14}; do nice -n 15 node run.js $S 365 $P $A 2>> run-$S-a$A.log; done
echo "422 finished $SEEDS alarm $A" >> run.log
