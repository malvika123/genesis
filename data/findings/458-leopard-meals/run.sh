#!/bin/sh
cd /Users/malvikasen/genesis-arch2/data/findings/458-leopard-meals || exit 1
nice -n 15 node run.js 11 15 > run-11.log 2>&1
