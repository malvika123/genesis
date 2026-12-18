#!/bin/bash
cd ~/genesis-fix/data/findings/288-laws-attribution
arm=$1; seed=$2; export GEN=$HOME/genesis-arch
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1
export CC=0.02 DN=1 DL=1 TR=1 MD=50
export BR=0.036 MRK=20 FC=75 OV=1 SR=17 WPN=12 WMD=1095 WHR=2 WRC=2.5
export FEC=36 FNT=1 SOI=1 MAT=1 URI=1 WLED=1
case $arm in
 OFF) ;;
 ALL) export LAW=1;;
 BODY) export LAW=1 LMASK=1;;
 FOOD) export LAW=1 LMASK=2;;
 HYDRO) export LAW=1 LMASK=4;;
 PLANTS) export LAW=1 LMASK=8;;
 FIRE) export LAW=1 LMASK=16;;
 TOOLS) export LAW=1 LMASK=32;;
 COAT) export LAW=1 LMASK=64;;
 SOUND) export LAW=1 LMASK=128;;
esac
nice node who25.js $seed 365 > ${arm}_${seed}.out 2>&1
