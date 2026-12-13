#!/bin/bash
cd ~/genesis-heat/data/findings/241-practice-heat
arm=$1; seed=$2; out=${arm}_${seed}.out
export GEN=$HOME/genesis-heat
B4="PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1"
case $arm in
 P4) export $B4 PD=365;;
 H4) export $B4 WH=6.5 CF=1;;
 PH4) export $B4 PD=365 WH=6.5 CF=1;;
esac
nice node who19.js $seed 365 > $out 2>&1
