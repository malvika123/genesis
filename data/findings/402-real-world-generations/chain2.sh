#!/bin/bash
# Amendment arms of entry 402, one world at a time, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/402-real-world-generations
for arm in "12 off" "13 off" "11 dusk" "12 dusk" "13 dusk"; do set -- $arm; nice -n 15 node run.js $1 60 3 $2 > /dev/null 2>> run2.log; done
echo "amendment arms finished"
