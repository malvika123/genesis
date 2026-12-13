#!/bin/bash
cd ~/genesis-fix/data/findings/251-biology-physics
arm=$1; seed=$2; export GEN=$HOME/genesis-fix
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1
export CC=0.02 DN=1 DL=1 TR=1 MD=50
case $arm in
 X1) ;;
 X2) export FN=1 WC=3;;
 X3) export FN=1 WC=3 NY=3.9;;
 X4) export FN=1 WC=3 BH=0;;
esac
nice node who25.js $seed 365 > ${arm}_${seed}.out 2>&1
