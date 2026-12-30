#!/bin/sh
cd /Users/malvikasen/genesis-wt/small-game/data/findings/472-guessed-cats || exit 1
nice -n 15 node run.js 365 few > run-few.log 2>&1 &
nice -n 15 node run.js 365 many > run-many.log 2>&1 &
wait
