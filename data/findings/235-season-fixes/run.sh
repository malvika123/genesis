#!/bin/bash
cd ~/genesis-dev/data/findings/235-season-fixes
arm=$1; seed=$2; out=${arm}_${seed}.out
export GEN=$HOME/genesis-dev
case $arm in
 A1) export WS=1;;
 B1) export WY=1 FCK=1 EC=1 GF=1 LC=1 CAP=330 SU=365;;
 B2) export WY=1 FCK=1 EC=1 GF=1 LC=1 CAP=330 SU=365 WS=1;;
esac
nice node who18.js $seed 365 > $out 2>&1
