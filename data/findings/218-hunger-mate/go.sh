#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/218-hunger-mate
while [ $(grep -l seed ../217-eating-air/e_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do HM=4 nohup nice node who5.js $s 365 > m4_$s.out 2>&1 & done
