#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/469-five-years || exit 1
nice -n 15 node run.js 1825 on > run-on.log 2>&1
