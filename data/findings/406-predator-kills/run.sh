#!/bin/bash
# Entry 406: waits for entry 405 to finish (one world at a time on this laptop), then runs the predator-kill probe on seed 11, niced.
cd /Users/malvikasen/genesis-arch2/data/findings/406-predator-kills
until grep -q "405 finished" /Users/malvikasen/genesis-arch2/data/findings/405-give-up-seeds/run.log 2>/dev/null; do sleep 60; done
nice -n 15 node run.js 11 1825 2>> run.log
echo "406 finished" >> run.log
