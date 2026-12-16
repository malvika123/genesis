#!/bin/bash
cd ~/genesis-fix/data/findings/272-realism-fixes
arm=$1; seed=$2; export GEN=$HOME/genesis-fix
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1
export CC=0.02 DN=1 DL=1 TR=1 MD=50
export BR=0.036 MRK=20 FC=75 OV=1 SR=17 WPN=12 WMD=1095 WHR=2
export WRC=2.5
case $arm in
 LS) export LSN=1;;
 TH0) export THD=30;;
 TH5) export THD=30 THL=5;;
 SND) export NOI=1 SSD=1 EAR=1 EAA=1 LRL=1;;
esac
nice node who25.js $seed 365 > ${arm}_${seed}.out 2>&1
