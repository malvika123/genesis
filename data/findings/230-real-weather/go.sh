#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/230-real-weather
for s in 1 2 3 4; do WY=1 RMM=1000 nohup nice node who13.js $s 365 > rw_$s.out 2>&1 & done
