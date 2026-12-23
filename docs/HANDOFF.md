# Where the project stands (23 December 2026)

Live: https://bateodor25-tech.github.io/Stochastica/ · repository bateodor25-tech/Stochastica (branch main, GitHub Pages) · owner's folder: `quant-site` on his computer (same files, plus `_archive` and `mobile-app/android/signing`, which are private and never go to the repository).

**Done:** 100 chapters (theory revised into one ordered story, see "One ordered story" in AUTHORING.md), 100 puzzles, 8 simulators, level test, accounts (Supabase), phone app (APK version 3), 70 lesson films.

**In progress: a film for every lesson.** `node tools/video/status.mjs` lists the 30 that remain. Every lesson of the parts Probability and Statistics now has one. Next, proposed: numerical-methods (1.10), complex numbers and Fourier (1.11), Siegel paradox (4.6), forward rates and swaps (5.6), factor-based and risk lessons (7.6, 7.7, 7.12, 7.13, 7.14), alpha and breadth (8.3), Kalman filter (8.5), clustering (9.12).

## How a series is made
1. Clone the repository, then `sh tools/video/setup.sh` (about 350 MB of voice model). The scripts expect the clone at `/home/claude/stochastica`.
2. Scripts and drawings: follow `tools/video/WRITERS.md`. He agreed to agents. One agent for four lessons of the same part is the cheapest split (20 films were made with five agents, about 50,000 tokens a film, against 80,000 with two lessons each). Give them the chapter texts as files.
3. Read every script against the chapter. Check new terms with `voice.py --phones`, add wrong ones to `lexicon.json` before the voice runs.
4. `look.py --sheet <ids>` names overlaps, dark moments and errors by itself, before the voice exists; look at the sheets once. `queue.sh` voices and records; write an id into `work/go.txt` once its voice is ready.
5. `transcribe.py` compares voice and text. Then build, check, tests, `node mobile-app/tools/make-www.mjs && cp -r mobile-app/www/. app/`, commit, push, copy the changed files into his folder (compare first: he may have edited), look at the live page.
   The repository download is about 240 MB: fetch it alone, test it with `gzip -t`, then unpack.

## His decisions about the films
Voice stays Kokoro am_michael. About five at a time unless he says otherwise. English. Correct pronunciation of every term (vega = "veiga"). No link at the end. The films live on the site; he may upload them to YouTube himself. Be careful with usage.

## Open points for him
Keep a safe copy of the signing folder. Try a real registration and the app on a phone. Listen to a few films: nobody has judged the voice by ear except him. Two additions without a new source: the Basel move to expected shortfall (extreme-values / value-at-risk) and the later Fama-French factors (factor-models).
