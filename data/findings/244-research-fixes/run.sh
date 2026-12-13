#!/bin/bash
cd ~/genesis-dev/data/findings/244-research-fixes
arm=$1; seed=$2; export GEN=$HOME/genesis-dev
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1
case $arm in
 B5) ;;
 P) export PRS=1.33;;
 M) export MS=1;;
 W9) export FW=0.9;;
 W2) export FW=0.2;;
 K) export AH=0.18 AHE=0.35;;
 A9) export PRS=1.33 MS=1 FW=0.9 AH=0.18 AHE=0.35;;
 A2) export PRS=1.33 MS=1 FW=0.2 AH=0.18 AHE=0.35;;
esac
nice node who22.js $seed 365 > ${arm}_${seed}.out 2>&1
