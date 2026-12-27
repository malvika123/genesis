#!/bin/bash
# Entry 413: seed 11, real prey level, real world (help-cry, hurt-retreat, solo-hunt, confront now on) + the 411 set, niced, one world.
cd /Users/malvikasen/genesis-arch2/data/findings/413-real-prey
nice -n 15 node run.js 11 1825 2>> run.log
echo "413 finished" >> run.log
