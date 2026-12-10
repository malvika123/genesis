#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/225-energy-sources
for s in 1 2 3 4; do nohup nice node who14.js $s 365 > l_$s.out 2>&1 & done
