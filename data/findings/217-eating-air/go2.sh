#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/217-eating-air
while [ $(grep -l seed ../218-hunger-mate/m4_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do nohup nice node hun.js $s 365 > t_$s.out 2>&1 & done
