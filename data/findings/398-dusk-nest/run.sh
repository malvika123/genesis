#!/bin/bash
# Entry 398: nesting at dusk, six arms, real year, seed 11, 60 days. One arm at a time, gentle on the laptop.
cd /Users/malvikasen/genesis-arch2/data/findings/398-dusk-nest
nice -n 10 node run.js > result.jsonl 2> run.log
echo "dusk-nest run finished"
