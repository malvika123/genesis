#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/228-soil-moisture
while [ $(grep -l '"seed"' ../226b-rest/r_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
nohup nice node m.js 1 365 > m_1.out 2>&1 &
