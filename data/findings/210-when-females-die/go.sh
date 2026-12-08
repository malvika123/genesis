#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/210-when-females-die
while [ $(grep -l seed ../209-fertile-by-energy/c_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do nohup nice node who9.js $s 365 > w_$s.out 2>&1 & done
