#!/bin/sh
# Entry 330. Run from the frozen engine snapshot; results land in data/findings/330-feeding-hours.
cd /Users/malvikasen/genesis-arch2/data/findings/330-feeding-hours
for arm in off laws gut6 kcal; do
  for seed in 11 12; do
    nice -n 10 node /Users/malvikasen/genesis-arch2/data/findings/330-feeding-hours/feed.js "$arm" "$seed" >> results.jsonl 2>&1
  done
done
