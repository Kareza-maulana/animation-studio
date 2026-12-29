#!/bin/bash
set -eu
cd "$(dirname "$0")"
mkdir -p frames
g++ -O3 -march=native -ffast-math -fopenmp -fPIC -shared paint.cpp -o paint.so
OPENBLAS_NUM_THREADS=1 FULL=1,661 WIDTH=1280 blender -b Pulau_Misterius.blend -t 5 -P redo.py
bash encode.sh
