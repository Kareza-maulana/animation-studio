#!/bin/bash
set -eu
node offline.mjs
export WIDTH=1600 OPENBLAS_NUM_THREADS=1 LP_NUM_THREADS=8
python render.py 1-660
