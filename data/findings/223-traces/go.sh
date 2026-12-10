#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/223-traces
while [ $(grep -l '"seed"' ../222-air-senses/a_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do TR=1 nohup nice node who13.js $s 365 > t_$s.out 2>&1 & done
