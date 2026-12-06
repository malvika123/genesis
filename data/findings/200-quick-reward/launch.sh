#!/bin/sh
# waits until entry 199's four outputs are complete (by content, not by process name), then runs entry 200's four worlds
cd ~/genesis/data/findings
until [ "$(grep -l '"seed"' 199-mate-count/m_*.out 2>/dev/null | wc -l)" -ge 4 ]; do sleep 30; done
cd 200-quick-reward
for s in 1 2 3 4; do nohup nice node who3.js $s 365 > w_$s.out 2>&1 & done
wait
