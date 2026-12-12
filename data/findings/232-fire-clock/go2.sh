#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/232-fire-clock
while [ $(grep -l '"seed"' ../233-fixed-world/c60_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2; do WY=1 RMM=1000 FCK=1 nohup nice node who17.js $s 260 > g2_$s.out 2>&1 & done
