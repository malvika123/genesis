#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/226b-rest
while [ $(grep -l '"seed"' ../227-dig-soil/b_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do nohup nice node who16.js $s 365 > r_$s.out 2>&1 & done
