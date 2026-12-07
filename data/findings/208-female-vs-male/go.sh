#!/bin/zsh
cd /Users/malvikasen/genesis/data/findings/208-female-vs-male
while [ $(grep -l seed ../207-feed-adult/f035_*.out 2>/dev/null | wc -l) -lt 4 ]; do sleep 20; done
for s in 1 2 3 4; do nohup nice node who7.js $s 200 > m_$s.out 2>&1 & done
