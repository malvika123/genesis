#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/233-fixed-world
while [ $(grep -l '"seed"' ../232-fire-clock/g_*.out 2>/dev/null | wc -l) -lt 2 ]; do sleep 20; done
for s in 3 4; do WY=1 RMM=1000 FCK=1 EC=1 WC=1 nohup nice node who17.js $s 365 > h_$s.out 2>&1 & done
