#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/216-hunger-search
while [ $(grep -l seed ../215-hungry-adults/u_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do HS=3 nohup nice node who5.js $s 365 > k3_$s.out 2>&1 & done
