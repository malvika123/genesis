#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/220-empty-eat
for s in 1 2 3 4; do EE=2 nohup nice node who13.js $s 365 > e2_$s.out 2>&1 & done
