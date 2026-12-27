#!/bin/bash
# Entry 424: the test arm --ground-sabres on entry 422's world (alarm on, forest prey 1000), SEEDS="11 12" etc., one year at most, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/424-ground-sabres
for S in ${SEEDS:-11 12 13 14}; do nice -n 15 node run.js $S 365 3 1 1000 2>> run-$S.log; done
echo "424 finished $SEEDS" >> run.log
