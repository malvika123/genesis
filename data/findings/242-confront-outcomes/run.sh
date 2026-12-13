#!/bin/bash
cd ~/genesis-dev/data/findings/242-confront-outcomes
seed=$1; export GEN=$HOME/genesis-dev
export PN=1 WY=1 FCK=1 EC=1 LC=1 CAP=330 SU=365 WS=1 VS=12 GF=1 TD=5 CPH=1 NW=1 PR=0.25 SS=1 IR=1 WH=6.5 CF=1
nice node who20.js $seed 365 > H4_$seed.out 2>&1
