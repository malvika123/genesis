#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/209-fertile-by-energy
while [ $(grep -l seed ../210-when-females-die/w_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do FC=100 TB=4 nohup nice node who5.js $s 365 > d_$s.out 2>&1 & done
