#!/bin/bash
# arg: arm (AL, AF, BL, BF) seed
cd ~/genesis
arm=$1; seed=$2; out=data/findings/234-fixed-habit/${arm}_${seed}.out
[ "${arm:1:1}" = F ] && export FH=1
[ "${arm:0:1}" = B ] && export WY=1 FCK=1 EC=1
nice node data/findings/234-fixed-habit/who17.js $seed 365 > $out 2>&1
