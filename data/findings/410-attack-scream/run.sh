#!/bin/bash
# Entry 410: seed 11, attack scream off then on, one world at a time, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/410-attack-scream
for S in 0 1; do echo "== scream $S" >> run.log; nice -n 15 node run.js 11 1825 $S 2>> run.log; done
echo "410 finished" >> run.log
