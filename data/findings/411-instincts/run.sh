#!/bin/bash
# Entry 411: seed 11, the new instincts on, follow 0 then 3, one world at a time, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/411-instincts
for F in 0 3; do echo "== follow $F" >> run.log; nice -n 15 node run.js 11 1825 1 $F 2>> run.log; done
echo "411 finished" >> run.log
