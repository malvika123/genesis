#!/bin/bash
# Entry 403: hunger as felt. One world at a time, niced (the owner's laptop). Each world: until extinct, 5 years or 2 hours.
cd /Users/malvikasen/genesis-arch2/data/findings/403-hunger-law
for s in 11 12 13; do nice -n 15 node run.js $s 5 2 on 2>> run.log; done
nice -n 15 node run.js 11 5 2 on '{"hunger.deprivedDamp":0}' 2>> run.log
nice -n 15 node run.js 11 5 2 on '{"hunger.deprivedDamp":1}' 2>> run.log
nice -n 15 node run.js 11 5 2 on '{"hunger.fullFrom":0.2}' 2>> run.log
nice -n 15 node run.js 11 5 2 on '{"hunger.fullFrom":0.5}' 2>> run.log
echo "403 finished" >> run.log
