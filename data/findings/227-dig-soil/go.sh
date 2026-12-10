#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/227-dig-soil
while [ $(grep -l '"seed"' ../226-energy-spending/s_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do DS=0.8 DB=0.19 nohup nice node who13.js $s 365 > a_$s.out 2>&1 & done
wait
for s in 1 2 3 4; do DS=0.8 DB=0.15 nohup nice node who13.js $s 365 > b_$s.out 2>&1 & done
wait
