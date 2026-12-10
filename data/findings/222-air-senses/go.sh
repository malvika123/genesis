#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/222-air-senses
for s in 1 2 3 4; do nohup nice node hun.js $s 365 > a_$s.out 2>&1 & done
