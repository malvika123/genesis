#!/bin/bash
# Entry 353: the body-reserve law at both ends of its measured fat range, five seeds each.
# Four workers and nice, because eight overheats the owner's only laptop.
cd /Users/malvikasen/genesis-arch2/data/findings/353-body-reserve
for F in 0.036 0.086; do
  for S in 11 12 13 14 15; do
    while [ "$(jobs -rp | wc -l)" -ge 4 ]; do wait -n; done
    nice -n 10 node year11.js "$S" 365 2.5 "$F" > "result-seed$S-F$F.json" 2>"err-seed$S-F$F.txt" &
  done
done
wait
echo "all ten runs finished"
