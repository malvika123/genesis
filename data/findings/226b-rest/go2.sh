#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/226b-rest
for s in 1 2 3 4; do nohup nice node who16.js $s 365 > r_$s.out 2>&1 & done
