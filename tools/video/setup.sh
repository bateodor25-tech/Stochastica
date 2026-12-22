#!/bin/sh
# sh tools/video/setup.sh   prepares a fresh machine for making films (voice model, Python packages, work folder)
V=/home/claude/video; U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
mkdir -p $V/work; for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $V/$f ] || curl -fL -o $V/$f $U/$f; done
pip install --break-system-packages kokoro-onnx soundfile playwright pillow numpy faster-whisper
# old films: the timing is in tools/video/timing, the voice can be taken from the film itself
#   ffmpeg -i video/ID.mp4 -vn -ac 1 -ar 24000 $V/work/ID/voice.wav
