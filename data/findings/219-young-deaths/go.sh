#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/219-young-deaths
while [ $(grep -l seed ../217-eating-air/t_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do nohup nice node who12.js $s 365 > j_$s.out 2>&1 & done
