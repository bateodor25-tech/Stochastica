#!/bin/sh
# nohup sh tools/video/queue.sh id id ... > queue.log &
# Voices each film as soon as its script exists. Records a film when its id is written into work/go.txt (after you have looked at its contact sheet).
D=$(cd "$(dirname "$0")" && pwd); W=${VIDEO_WORK:-/home/claude/video/work}; cd "$D" || exit 1; : > $W/go.txt
(while :; do for i in $(cat $W/go.txt); do if [ ! -f ../../video/$i.mp4 ]; then echo "start $i"; sh make.sh $i 2>&1 | tail -2; echo "end $i"; fi; done; sleep 4; done) &
while :; do for i in "$@"; do if [ -f films/$i.json ] && [ ! -f $W/$i/timing.js ] && python3 -c "import json;json.load(open('films/$i.json'))" 2>/dev/null; then python3 voice.py $i 2>&1 | grep words; fi; done; sleep 5; done
