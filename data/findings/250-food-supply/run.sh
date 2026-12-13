#!/bin/bash
cd ~/genesis-fix/data/findings/250-food-supply
arm=$1; seed=$2; export GEN=$HOME/genesis-fix
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1
case $arm in
 C) export CC=0.02;;
 D) export DN=1;;
 L) export DL=1;;
 T) export TR=1;;
 M) export MD=50;;
 ALL) export CC=0.02 DN=1 DL=1 TR=1 MD=50;;
esac
nice node who24.js $seed 365 > ${arm}_${seed}.out 2>&1
