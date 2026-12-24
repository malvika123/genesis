#!/bin/bash
cd ~/genesis-dev/data/findings/244-research-fixes
arm=$1; seed=$2; export GEN=$HOME/genesis-dev
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1
case $arm in
 N) ;;
 NP) export PRS=0;;
 NM) export MS=0;;
 NK) export AH=0.6 AHE=0.9;;
 W0) export FW=0;;
 W2) export FW=0.2;;
 W9) export FW=0.9;;
esac
nice node who22.js $seed 365 > ${arm}_${seed}.out 2>&1
