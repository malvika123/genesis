#!/bin/bash
# Entry 423: forest prey at the top of its range (3,000 kg/km2) on entry 422's world; ALARM=0|1, SEEDS="11 12" etc., one year at most, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/423-forest-prey
P=${PULL:-3}; A=${ALARM:-1}; F=${FP:-3000}
for S in ${SEEDS:-11 12 13 14}; do nice -n 15 node run.js $S 365 $P $A $F 2>> run-$S-a$A-fp$F.log; done
echo "423 finished $SEEDS alarm $A fp $F" >> run.log
