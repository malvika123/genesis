#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/466-water-and-empty || exit 1
nice -n 15 node run.js 300 water > run-water.log 2>&1 &
nice -n 15 node run.js 300 both > run-both.log 2>&1 &
wait
