#!/bin/bash
# Entry 412: seed 11, real world (help-cry, hurt-retreat, solo-hunt, confront now on) + the 411 set, niced, one world.
cd /Users/malvikasen/genesis-arch2/data/findings/412-rescue
nice -n 15 node run.js 11 1825 2>> run.log
echo "412 finished" >> run.log
