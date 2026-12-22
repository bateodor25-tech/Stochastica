#!/bin/sh
# sh make.sh id [id ...]   record each film in 8 parts (two browsers at once), then join with the voice.
# To change a part of a finished film:  python3 rec.py id 8 3 && python3 join.py id
cd "$(dirname "$0")"; W=${VIDEO_WORK:-/home/claude/video/work}
for i in "$@"; do rm -f $W/$i/p*.mp4; python3 rec.py $i 8 0 2 4 6 & a=$!; python3 rec.py $i 8 1 3 5 7 & b=$!; wait $a && wait $b && python3 join.py $i; done
