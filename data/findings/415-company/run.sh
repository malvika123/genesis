#!/bin/bash
# Entry 415: seed 11, company comforts within 0.25 km, then within 1 km; one world at a time, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/415-company
for K in 0.25 1; do nice -n 15 node run.js 11 1825 $K 2>> run.log; done
echo "415 finished" >> run.log
