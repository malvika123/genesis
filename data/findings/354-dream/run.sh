#!/bin/bash
# Entry 354: one year of the dream on seed 11 — does a labelled band raise any children at all?
# One run only. The fifteen-year run is about 6 hours and is not attempted until this says children exist.
cd /Users/malvikasen/genesis-arch2/data/findings/354-dream
nice -n 10 node year12.js 11 365 2.5 1 > result-seed11-dream1.json 2>err-seed11-dream1.txt
echo "dream run finished"
