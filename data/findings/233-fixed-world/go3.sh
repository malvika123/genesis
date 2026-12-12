#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/233-fixed-world
while [ $(grep -l '"seed"' b60_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 15; done
for s in 1 2 3 4; do WY=1 RMM=1000 FCK=1 WC=1 nohup nice node who17.js $s 60 > c60_$s.out 2>&1 & done
