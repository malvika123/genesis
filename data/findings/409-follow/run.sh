#!/bin/bash
# Entry 409: --follow at 0, 0.5 and 3 on seed 11, one world at a time, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/409-follow
for F in 0 0.5 3; do echo "== follow $F" >> run.log; nice -n 15 node run.js 11 1825 $F 2>> run.log; done
echo "409 finished" >> run.log
