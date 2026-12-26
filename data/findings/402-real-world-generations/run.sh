#!/bin/bash
# Entry 402: the real world until they die out (cap 60 years / 12 hours). One process, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/402-real-world-generations
nice -n 15 node run.js 11 60 12 > /dev/null 2> run.log
echo "real-world generations run finished"
