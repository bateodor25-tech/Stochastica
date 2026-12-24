# Lesson videos

One film per chapter, about two and a half minutes, in English. It sits at the top of the lesson page and plays in place.

`node tools/video/status.mjs` lists the lessons that have a film and the ones that still need one.

## Files

```
video/<id>.mp4       the film: 1920x1080, 30 fps, about 6 MB
video/<id>.webp      the picture on the lesson page (python3 tools/posters.py makes it from the .jpg)
video/<id>.jpg       the same picture for link previews, search engines and app version 7
video/<id>.js        length and subtitles, read by the page
video/<id>.vtt       the same subtitles, for YouTube
video/films.json     the list of films, read by the phone app, so an installed app finds new films by itself
tools/video/films/<id>.json   narration: [sentence group, pause after it], and the moment used as the picture
tools/video/films/<id>.js     the drawing, a pure function of time
tools/video/kit.js            shared drawing tools
```

## Making one

1. Read the page and the chapter. The film may only say what they say, with their numbers. Anything invented to make a picture is labelled "illustration".
2. Write `films/<id>.json`: 18 to 20 groups, 400 to 430 words, plain sentences. Order: a question, the obvious wrong answer or the surprise, why it happens, the formula, one worked example, where it breaks, one line to remember, "Now open the chapter, and ...".
3. Check every name and technical term with `python3 tools/video/voice.py --phones "..."`. If the sounds are wrong, add the word to `tools/video/lexicon.json` first (stochastic, vega, Itô and about fifty others are there). A wrong word in a finished film is corrected with `voice.py --patch <id> <line>` and `join.py <id>`, without recording again.
4. `python3 tools/video/voice.py <id>` reads it aloud (Kokoro, voice am_michael) and writes the timing.
5. Write `films/<id>.js`. Use the lesson's own functions, seed and settings, so the numbers on screen are computed and match the page. Every film needs its own pictures. White is theory, grey is chance, amber is what the reader controls, steel is the comparison.
6. `python3 tools/video/look.py <id>` names text over text, text over a curve, text outside the frame and dark starts of lines; it works before the voice exists. `python3 tools/video/gaps.py <id>` names moments when the screen is almost empty; fix them by showing something from the first word of the line.
7. `python3 tools/video/shot.py <id> sheet.png 0:0.9 1:0.9 ...` draws the end of each line. Look for overlaps and check every number against the chapter.
8. `sh tools/video/make.sh <id>` records and joins (about two to four minutes: repeated frames are photographed once, see same.js), then `node tools/build.mjs`.

No web address, price or date appears in a film, so it never has to be made again when one of them changes.
The voice model is not in this repository: put `kokoro-v1.0.onnx` and `voices-v1.0.bin` in a folder and set `KOKORO` to it.

## The short film about the site

`tools/video/site/film.js` draws it (62 beats at 84.8 a minute, 44 seconds, 60 pictures a second, long exposure), a pure function of time. No voice, no exact counts ("More than 100 lessons"). `render.py`: `collect` (pictures from the site), `sheet out.png 9 17 28 ...` (moments in beats; `STILL=0` shows the motion blur), `half 0` and `half 1` side by side (about 15 minutes; `half 3 8` makes only the fourth of eight parts), then `join` (music of `score.py`) or `song file.wav 15.6205 out` (a private copy with a song).
The picture was cut to "get away (slowed)" by dxxm and Raingen, which he brought. The artists gave their written permission by mail to the owner on 23 December 2026 (a share of income in the first year if the promotion brings any), so the film on the site carries the song. `score.py` plays an own piece with the same turns and stays as a spare. To rebuild: song from 15.62 s, 43.85 s long, low-pass at 15 kHz, peak under -2 dB, picture copied.
His taste, said after four cuts: smooth, long exposure, no bursts of rays ("cheap"), no shaking camera (follow a curve smoothed at every step, never a coarse average), one picture must turn into the next, the name only at the end with learnstochastica.com under it.

## The vertical film for TikTok (23 December 2026)
`tools/video/tiktok/`: 1080x1920, 60 pictures a second, 49 seconds, written in C because it draws 1500 threads of 96 points seven times for every picture (about 7 minutes on two cores). One bundle of threads is always the same and becomes everything: the futures of a price, a bell, the volatility surface, two markets, a network, the real map of the chapters, an eye, the name. Order: `data.mjs` (prices, map), `text.py` (words), `shapes.py` (network, map, and which thread goes where, by least distance), then compile `film.c`, `run.sh`, join and add the music. Time is counted in beats of 0.6865 s, beat 0 is second 8.32 of the song. Cut to "addiction (Slowed)" (LONOWN), which the owner brought: that song is not in this repository and not on the site. He likes: his own opening (a price, then the ride), no burst of rays, no shaking, threads that fold into the next picture, few words.
