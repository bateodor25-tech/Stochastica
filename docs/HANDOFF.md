# Where the project stands (23 December 2026)

Live: https://learnstochastica.com/ (domain bought at Namecheap on 23 December, DNS points to GitHub Pages, file `CNAME`; the old address bateodor25-tech.github.io/Stochastica redirects) · repository bateodor25-tech/Stochastica (branch main, GitHub Pages) · owner's folder: `quant-site` on his computer (same files, plus `_archive` and `mobile-app/android/signing`, which are private and never go to the repository).

**Done:** 103 chapters (theory revised into one ordered story, see "One ordered story" in AUTHORING.md), 100 puzzles, a laboratory of 20 (eight older simulators audited, six new ones, six 3D experiments with Three.js), level test (108 questions, measured), accounts (Supabase), phone app (APK version 4), 103 lesson films (every lesson has one), nine learning paths.

**Finished on 23 December: a film for every lesson** (`node tools/video/status.mjs`). If a chapter changes its numbers, its film must be made again. The films take about 540 MB; GitHub Pages allows about 1 GB for a site.

## The interface (23 December)
He asked for more flow, same colours, neither loaded nor bare, and fast. The version before is kept as the branch `interfata-veche` (50bec86); "da inapoi interfata" means going back to it, whole or in part. What moves: `assets/js/flow.js` (header, letters that light up under the pointer, dots, contents marker) and the block "flow" in `noir.css`; `assets/js/home.js` (the first page); `hero.js` (`Q.surface` with a reading under the pointer, `Q.market`: a live share with its possible futures, which replaced a slow drawing of 170 paths). Everything stops with "prefers reduced motion" and when it is out of view. Do not name a class `top`: the labels of the sliders use it.

## Menus, search, map, next lesson (evening of 23 December)
The version before this is kept as the branch `versiunea-23-decembrie`. `assets/js/site.js`: the menu (Learn, Practice, Android app), the footer, the names of the rooms of the laboratory (`Q.labs`), the search (`Q.lookup` is pure; synonyms and Romanian words stand in `SAME`; the index `assets/js/search-index.js` is generated and loaded when the search is first opened). `assets/js/guide.js`: the graph of dependencies from the `needs` of the chapters (`Q.graph`), what a reader has (`Q.known`: marked chapters, everything under them, what the level test says can be skipped), the way to a goal (`Q.wayTo`), the next lesson with its reason (`Q.advise`) and the map (`map.html`). Order of the advice: the path you follow, then the goal you set on the map, then missed test questions, then what follows from the last chapter and what opens most. A goal set on the map stays marked, with the way to it drawn, until it is changed or removed; a new goal takes over from a followed path. `tests/site.test.mjs` lets random readers follow the advice. Scroll bars are our own thin ones (end of `noir.css`); headless Chrome hides scroll bars unless it is started without `--hide-scrollbars`. Formulas that are a little too wide are made smaller (`flow.js`). The first page is now: surface, film, level test (with one question), paths, laboratory, map, app. The laboratory: rules in `docs/SIMULATORS.md`; a page loads only its own simulator file (`tools/build.mjs`, `simFiles`), `0-kit.js` is shared. 3D: `assets/js/stage.js` and `assets/vendor/three.min.js` (382 KB, 106 KB compressed, made by `tools/three.mjs`), loaded only on the 3D pages. React Three Fiber was not used: it needs React and a build for the same picture. Not checked on a real phone: speed of WebGL. Known limits: the freest trees of `train-a-model` take 0.3 to 0.4 s; the depositors of `the-bank` follow a rule of our own.

## The song of the film
"get away (Slowed)" by dxxm and Raingen, from 0:15.6. The owner has the written permission of the artists by mail (23 December 2026) and agreed to give them a share of income in the first year if the promotion brings any. The own music (`tools/video/site/score.py`) remains as a spare.

## The level test (23 December)
`assets/js/level-test.js`: 108 questions (nine parts, three difficulties, four each) from 91 chapters. For each part the test keeps a probability for every possible level (three-parameter model, `Q.testCore`), asks the most telling question, and stops when it is sure enough: 3 to 5 questions a part in the full test, 2 or 3 in the short one. The result shows the estimate with its uncertainty, chapters to read and to skim, and what each path still holds. `tests/level.test.mjs` recomputes the answers and lets thousands of simulated readers take the test. The difficulties are judgement: real answers of real readers would be needed to calibrate them. New questions go to the end of the list, saved results refer to their position.

## Being found (23 December)
`tools/build.mjs` writes into every page: the full text in plain HTML with MathML (block `<!--text-->`, hidden as soon as JavaScript runs, left out of the phone app), canonical address, link preview, structured data, and it writes `sitemap.xml`, `robots.txt` and `404.html`. The public address stands once, in `assets/js/config.js` (`Q.site`). Preview pictures: `python3 tools/covers.py` makes the missing ones in `assets/cover`. The owner still has to register the site in Google Search Console and send the sitemap; the verification file goes next to index.html.

## Learning paths (23 December)
`assets/js/paths.js` holds nine paths, each step with a reason. `node tools/check.mjs paths` proves that no step stands before a chapter it needs. Three chapters were added because paths needed them: 2.11 optimal-stopping, 5.8 company-accounts, 7.15 long-run-investing. New chapters go to the end of a part, because the films show the chapter number.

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
He asked to leave the older films as they are, without adding "illustration" labels afterwards. Phone app: version 4 is published (built here, signed on his computer with his key, which never leaves it; next number is 5). Keep a safe copy of the signing folder. Try a real registration and the app on a phone. Listen to a few films: nobody has judged the voice by ear except him. Two additions without a new source: the Basel move to expected shortfall (extreme-values / value-at-risk) and the later Fama-French factors (factor-models).
