#!/bin/sh
# sh make.sh id [id ...]   record the pictures of each film (two browsers at once), then join with the voice
cd "$(dirname "$0")"
for i in "$@"; do python3 rec.py $i 0 2 & a=$!; python3 rec.py $i 1 2 & b=$!; wait $a && wait $b && python3 join.py $i; done
