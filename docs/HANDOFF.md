# Where the project stands (23 December 2026)

Live: https://learnstochastica.com/ (domain bought at Namecheap on 23 December, DNS points to GitHub Pages, file `CNAME`; the old address bateodor25-tech.github.io/Stochastica redirects) · repository bateodor25-tech/Stochastica (branch main, GitHub Pages) · owner's folder: `quant-site` on his computer (same files, plus `_archive` and `mobile-app/android/signing`, which are private and never go to the repository).

**Done:** 103 chapters (theory revised into one ordered story, see "One ordered story" in AUTHORING.md), 100 puzzles, a laboratory of 20 (eight older simulators audited, six new ones, six 3D experiments with Three.js), level test (108 questions, measured), accounts (Supabase), phone app (APK version 6), 103 lesson films (every lesson has one), nine learning paths, nine exams, a hint for each of the 468 exercises, and the page My study.

**Finished on 23 December: a film for every lesson** (`node tools/video/status.mjs`). If a chapter changes its numbers, its film must be made again. The films take about 540 MB; GitHub Pages allows about 1 GB for a site.

## Second round of the look, and app version 6 (night of 23 December)
- Strips that stick (`.jump`, `.lanes`, `.exam .clock`) are as wide as the window and get their veil from `flow.js` (class `stuck`) only while they stick. A new strip of this kind goes into the same three places.
- The first page has no question any more; the laboratory section shows one flat picture (`Q.ui.Chart`: futures of a share) and one in space (`Q.terrain` in `relief.js`: gradient descent, with named axes). He wants pictures whose axes can be read at once.
- Between two pages: `#boot` in every page. A line at the top from the click on, the bell curve when it takes longer than half a second or on a first visit. `rel=expect` is only written when the visitor comes from the site itself.
- Notes: a visible button at each heading and "Write a note here" beside the contents. He had not found them when they only appeared under the pointer.
- Pictures: `tools/thumb.py` (film), `tools/phones.py` (phones on get-app.html: real screens in a drawn phone, with room for the round corners).
- **App version 6 is published.** Built in the cloud with build-tools 35 and platform 35 (steps of `make-apk.sh` without the signature), then signed on his computer in `_archive/sign` with `apksigner.jar` and his key. The next number is 7. The certificate must stay f954cf51.

## The look (late evening of 23 December)
He found the pages a little blank and wanted nothing left in the browser's own style, a ground that is not plain black, and movement where it fits. The version before is the branch `inainte-de-fundal`. What to know:
- **Ground**: black with a little light in two corners and a fine grain (`body::before`, `body::after`). Pictures are drawn on black and laid on with `mix-blend-mode:screen`, so their black disappears. Strips that stick (header, contents, clock) use `--veil`, never `#000`.
- **Panes** (`.pane`): for things that stand on their own (study page, exams, forms, the invitation). Not for the text of chapters.
- **Own controls** (`widgets.js`): every `<select>` is turned into our list by itself, with search when it is long; `Q.player` for films; ticks, folding arrows, writing fields in CSS. Use the plain elements, the look follows.
- **Movement**: class `up` (arrives once, `--i` for the order), `data-n` (counts), `Q.ring`. All of it stops with "prefers reduced motion".
- **First page**: hero with the invitation to register, what it is, film with a picture (`tools/thumb.py`), level test, paths, two landscapes with one slider each, map, the invitation, app. On the right the names of the sections; on a phone one button to the next section. He does not want explanations or tasks in the laboratory section.
- **Contact form** (`about.html#contact`): Supabase function `send_message`, table `messages`, only readable in the dashboard (`docs/messages.sql`). At most 30 messages an hour. Nobody is notified yet when one arrives. "Ask us about it" in the notes leads there with the section filled in.
- A class named `open` on its own made the menu jump: `.drop.open` uses it. Do not style `.open` alone.

## Studying (night of 23 December)
The version before this is kept as the branch `inainte-de-studiu`.
He said it plainly: this is long-form study, not five minutes a day. So no streaks, no points, no leagues. What was built, and its rules: `docs/STUDY.md`. Exercises have a hint, an opening and the full solution, and the reader says how it went; what did not work comes back after 7 days, what needed help after 21. Derivations can be covered and done step by step (code only, no extra text). Notes stand at every section heading. `study.html` shows what to do now, the week, what to repeat, the notebook and the exams. The plan follows the path or the goal the reader already has, so `Q.advise` and the plan never disagree. Section addresses are now made of the words of the heading (`#s-…`). The merge of two devices keeps the better result of the three questions.
On the way all 468 exercises were recomputed by a second pair of eyes: 21 corrections, among them seven questions that needed numbers standing only in the chart. The nine exams were solved again from the questions alone by examiners who had not seen the solutions. Also repaired: the right column of the laboratory faded out (class `wide` had two meanings).
App: the bar at the bottom now has Study instead of Formulas; the formulas stand under Learn, the exams under Practice. The iPhone and browser version (`app/`) has all this; so has the APK since version 6.
Not started: the puzzle of the day for TikTok; statistics of visits and a feedback button (a note marked "not clear yet" offers "Ask us about it" by mail).

## The interface (23 December)
He asked for more flow, same colours, neither loaded nor bare, and fast. The version before is kept as the branch `interfata-veche` (50bec86); "da inapoi interfata" means going back to it, whole or in part. What moves: `assets/js/flow.js` (header, letters that light up under the pointer, dots, contents marker) and the block "flow" in `noir.css`; `assets/js/home.js` (the first page); `hero.js` (`Q.surface` with a reading under the pointer, `Q.market`: a live share with its possible futures, which replaced a slow drawing of 170 paths). Everything stops with "prefers reduced motion" and when it is out of view. Do not name a class `top`: the labels of the sliders use it.

## Menus, search, map, next lesson (evening of 23 December)
The version before this is kept as the branch `versiunea-23-decembrie`. `assets/js/site.js`: the menu (Learn, Practice, Android app), the footer, the names of the rooms of the laboratory (`Q.labs`), the search (`Q.lookup` is pure; synonyms and Romanian words stand in `SAME`; the index `assets/js/search-index.js` is generated and loaded when the search is first opened). `assets/js/guide.js`: the graph of dependencies from the `needs` of the chapters (`Q.graph`), what a reader has (`Q.known`: marked chapters, everything under them, what the level test says can be skipped), the way to a goal (`Q.wayTo`), the next lesson with its reason (`Q.advise`) and the map (`map.html`). Order of the advice: the path you follow, then the goal you set on the map, then missed test questions, then what follows from the last chapter and what opens most. A goal set on the map stays marked, with the way to it drawn, until it is changed or removed; a new goal takes over from a followed path. `tests/site.test.mjs` lets random readers follow the advice. Scroll bars are our own thin ones (end of `noir.css`); headless Chrome hides scroll bars unless it is started without `--hide-scrollbars`. Formulas that are a little too wide are made smaller (`flow.js`). The first page is now: surface, film, level test (with one question), paths, laboratory, map, app. The laboratory: rules in `docs/SIMULATORS.md`; a page loads only its own simulator file (`tools/build.mjs`, `simFiles`), `0-kit.js` is shared. 3D: `assets/js/stage.js` and `assets/vendor/three.min.js` (382 KB, 106 KB compressed, made by `tools/three.mjs`), loaded only on the 3D pages. React Three Fiber was not used: it needs React and a build for the same picture. Not checked on a real phone: speed of WebGL. Known limits: the freest trees of `train-a-model` take 0.3 to 0.4 s; the depositors of `the-bank` follow a rule of our own.

## Three questions, the map in one look, who we are (night of 23 December)
Every chapter ends with three questions (`assets/js/quiz/<part>.js`, rules in `docs/QUIZ.md`, page part `assets/js/check.js`, tests `tests/quiz.test.mjs`). Three right marks the chapter as understood; results in `Q.mem` 'quiz' (0 to 3), `Q.proven()` lists the full ones: this is the base for a later daily review. The map: one row holds at most one chapter of each part, short names in `SHORT` (guide.js). The goal is marked in the drawing and in the line of the selector, without a box (he wants it simple). `about.html` and the contact: address and LinkedIn stand in `assets/js/config.js`. In the phone app a chapter has four views (Explore, Theory, Exercises, Check), simulators show a short introduction that opens on tap, and charts are at least 170 px high.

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
He asked to leave the older films as they are, without adding "illustration" labels afterwards. Phone app: version 6 is published (built here, signed on his computer with his key, which never leaves it; next number is 7). Keep a safe copy of the signing folder. Try a real registration and the app on a phone. Listen to a few films: nobody has judged the voice by ear except him. Two additions without a new source: the Basel move to expected shortfall (extreme-values / value-at-risk) and the later Fama-French factors (factor-models).
