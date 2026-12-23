N=2937; M=1420
half(){ mkfifo p$3 2>/dev/null; ./film $1 $2 1 p$3 & ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 60 -i p$3 -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -g 60 t$3.mp4 && mv t$3.mp4 h$3.mp4; wait; }
rm -f h0.mp4 h1.mp4; half 0 $M 0 & half $M $N 1 & wait; echo done > done.txt
