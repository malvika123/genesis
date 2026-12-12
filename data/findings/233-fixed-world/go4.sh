#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/233-fixed-world
for s in 1 2 3 4; do WY=1 RMM=1000 FCK=1 CR=1 nohup nice node who17.js $s 60 > r60_$s.out 2>&1 & done
wait
for s in 1 2 3 4; do WY=1 RMM=1000 FCK=1 CG=1 nohup nice node who17.js $s 60 > gr60_$s.out 2>&1 & done
wait
for s in 1 2 3 4; do WY=1 RMM=1000 FCK=1 CL=1 nohup nice node who17.js $s 60 > l60_$s.out 2>&1 & done
wait
for s in 1 2; do WY=1 RMM=1000 FCK=1 nohup nice node ../232-fire-clock/who17.js $s 260 > ../232-fire-clock/g3_$s.out 2>&1 & done
wait
echo SPLIT_AND_FIRE3_DONE
