#!/bin/bash
# Entry 404: giving up on a spot, seed 11 only (fix on one seed first). One world at a time, niced. Until extinct, 5 years or 2 hours.
cd /Users/malvikasen/genesis-arch2/data/findings/404-give-up
nice -n 15 node run.js 11 5 2 '{"hunger-law":true,"dig-net":true}' 2>> run.log
nice -n 15 node run.js 11 5 2 '{"hunger-law":true,"dig-net":true,"give-up":true}' 2>> run.log
echo "404 finished" >> run.log
