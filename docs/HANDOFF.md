# Where the project stands (22 December 2026)

Live: https://bateodor25-tech.github.io/Stochastica/ · repository bateodor25-tech/Stochastica (branch main, GitHub Pages) · owner's folder: `quant-site` on his computer (same files, plus `_archive` and `mobile-app/android/signing`, which are private and never go to the repository).

**Done:** 100 chapters (theory revised into one ordered story, see "One ordered story" in AUTHORING.md), 100 puzzles, 8 simulators, level test, accounts (Supabase), phone app (APK version 3), 45 lesson films.

**In progress: a film for every lesson.** `node tools/video/status.mjs` lists the 55 that remain. Next five, already proposed: principal-components (3.6), volatility-clustering (4.9), mean-reversion (4.7), monte-carlo-pricing (6.7), volatility-smile (6.8).

## How a series is made
1. Clone the repository, then `sh tools/video/setup.sh` (about 350 MB of voice model). The scripts expect the clone at `/home/claude/stochastica`.
2. Scripts and drawings: follow `tools/video/WRITERS.md` (one helper agent for two lessons works well; he agreed to agents).
3. Read every script against the chapter. Check new terms with `voice.py --phones`, add wrong ones to `lexicon.json` before the voice runs.
4. `queue.sh` voices and records. For each film: `gaps.py`, a contact sheet with `shot.py`, fix overlaps, then write its id into `work/go.txt`.
5. `transcribe.py` compares voice and text. Then build, check, tests, `node mobile-app/tools/make-www.mjs && cp -r mobile-app/www/. app/`, commit, push, copy the changed files into his folder (compare first: he may have edited), look at the live page.
   The repository download is about 240 MB: fetch it alone, test it with `gzip -t`, then unpack.

## His decisions about the films
Voice stays Kokoro am_michael. About five at a time unless he says otherwise. English. Correct pronunciation of every term (vega = "veiga"). No link at the end. The films live on the site; he may upload them to YouTube himself. Be careful with usage.

## Open points for him
Keep a safe copy of the signing folder. Try a real registration and the app on a phone. Listen to a few films: nobody has judged the voice by ear except him. Two additions without a new source: the Basel move to expected shortfall (extreme-values / value-at-risk) and the later Fama-French factors (factor-models).
