#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/213-female-fat
while [ $(grep -l seed ../212-which-females/g_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do FT=1.6 nohup nice node who5.js $s 365 > t16_$s.out 2>&1 & done
while [ $(grep -l seed t16_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do FT=2.5 nohup nice node who5.js $s 365 > t25_$s.out 2>&1 & done
