#!/bin/bash
# Entry 405: give-up on seeds 12-15, both arms. One world at a time, niced. Until extinct, 5 years or 2 hours.
cd /Users/malvikasen/genesis-arch2/data/findings/405-give-up-seeds
for s in 12 13 14 15; do
  echo "== seed $s A" >> run.log
  nice -n 15 node run.js $s 5 2 '{"hunger-law":true,"dig-net":true}' 2>> run.log
  echo "== seed $s B" >> run.log
  nice -n 15 node run.js $s 5 2 '{"hunger-law":true,"dig-net":true,"give-up":true}' 2>> run.log
done
echo "405 finished" >> run.log
