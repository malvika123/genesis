#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/226-energy-spending
for s in 1 2 3 4; do nohup nice node who15.js $s 365 > s_$s.out 2>&1 & done
