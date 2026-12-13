#!/bin/bash
cd ~/genesis-fix/data/findings/249-audit-fixes
arm=$1; seed=$2; export GEN=$HOME/genesis-fix
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1
case $arm in
 F) ;;
 BH0) export BH=0;;
 AR0) export AR=0;;
 GH0) export GH=0;;
 MH0) export MHC=0;;
esac
nice node who23.js $seed 365 > ${arm}_${seed}.out 2>&1
