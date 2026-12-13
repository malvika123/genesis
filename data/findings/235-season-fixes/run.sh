#!/bin/bash
cd ~/genesis-dev/data/findings/235-season-fixes
arm=$1; seed=$2; out=${arm}_${seed}.out
export GEN=$HOME/genesis-dev
BODY="GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1"
case $arm in
 A1) export WS=1;;
 A2) export WS=1 VS=12;;
 A3) export WS=1 VS=12 $BODY;;
 A4) export WS=1 VS=12 $BODY IR=1;;
 B4) export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 $BODY IR=1;;
 B1) export PN=1 WY=1 FCK=1 EC=1 GF=1 LC=1 CAP=330 SU=365;;
 B2) export PN=1 WY=1 FCK=1 EC=1 GF=1 LC=1 CAP=330 SU=365 WS=1;;
 B3) export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 $BODY;;
 F3) export FH=1 PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 $BODY;;
 F4) export FH=1 PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 $BODY IR=1;;
esac
nice node who18.js $seed 365 > $out 2>&1
