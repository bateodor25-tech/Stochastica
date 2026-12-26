# Where the project stands (24 December 2026)

Live: https://learnstochastica.com/ (GitHub Pages from the branch main, file `CNAME`; the old github.io address redirects). A push to main is live after a few minutes.

**What is published:** everything except the list in `_config.yml` (docs, tests, tools, mobile-app and the files about the project). A new folder that is not part of the site goes into that list. GitHub Pages builds with Jekyll for this, so no file of the site may begin with `_`, `.` or `#`, and no page with three dashes (`tests/pages.test.mjs` looks). The repository itself is public: nothing private belongs in it. The licences of the fonts and of KaTeX are published as `assets/vendor/LICENSES.txt`.

**Done:** 103 chapters (theory revised into one ordered story, see "One ordered story" in AUTHORING.md), 100 puzzles, a laboratory of 20 (eight older simulators audited, six new ones, six 3D experiments with Three.js), level test (108 questions, measured), accounts (Supabase), phone app (APK version 11), 103 lesson films (every lesson has one), nine learning paths, nine exams, a hint for each of the 468 exercises, and the page My study.

**Finished on 23 December: a film for every lesson** (`node tools/video/status.mjs`). If a chapter changes its numbers, its film must be made again. The films take about 540 MB; GitHub Pages allows about 1 GB for a site.

## Accounts put right, and app version 11 (26 December)
Deleting an account now empties the browser too, so that nothing goes into the next account opened there; a begun test or exam goes as well. A link for a new password asked for in the app works (`first.js`, `back()` in cloud.js). Version 11 of the app has all of this. **The next number is 12.**

## Emails (24 December)
Own texts for a new password and for thanking a new reader: `docs/emails`, `docs/welcome.sql` (tried on a local database: without a key nothing leaves, an error never stops an account from being made, at most 50 a day). The page behind a link in an email shows the address on a line of its own (`.mailof`); a long one used to run into the box beside it.

## A film made again, and app version 10 (24 December)
The film of ml-portfolios said that a result has a 98% chance of being real. It now says what the deflated Sharpe ratio means, as the chapter does. An app plays the films from the site but took the subtitles from itself, so a film made again had the old words under it. Since version 10 the app takes the subtitles and the length from the site, and its own copy only when the site does not answer. **A film can now be made again without a new app.** Versions 7 to 9 show the old subtitles in the last half minute of that one film.

## The mark, and app version 9 (24 December)
A normal density in the yellow of the site with its right tail cut off in white, on black. `node tools/icons.mjs` draws it from the formula and writes every icon: tab, search engines, iPhone, Android (also the one-colour icon of Android 13). Below 100 pixels it uses a larger form whose edges lie on whole pixels. Never edit an icon by hand. The version before is the branch `inainte-de-sigla`. App version 9 differs from version 8 only in its icon. Search engines need days or weeks before they show a new icon.

## App version 8 (24 December)
It holds everything the site has today, both repairs after the audit included. The version before is the branch `inainte-de-aplicatia-8`. The certificate is f954cf51, as before, so it installs over version 7 and keeps the progress.
- Built with `KEY=… PASS=… SDK=… mobile-app/tools/make-apk.sh 8` (build-tools 35.0.1, platform 35). The key and its password stand outside the repository and never enter it.
- `make-www.mjs` now copies `assets/dist` only and empties `www` first. `app/` is `www` plus the APK: replace the whole folder, do not copy over it, or files of an older version stay behind.
- The version for iPhone asks for fresh files when it updates (`cache:'reload'` in sw.js). Tried from version 7 to 8, then without a connection.
- Not tried: a real phone.

## Lighter pages, keyboard, phone (24 December, second part of the audit)
The version before is the branch `inainte-de-pasul-2`.
- **The pages load `assets/dist`, not `assets/js`.** The build joins and shrinks the sources (`tools/pack.mjs`) and writes a mark of the content into every address (`?v=…`). So nothing changes on the page until `node tools/build.mjs` has run, and `assets/dist` is committed. A new file of the engine goes into the list in `build.mjs`. A file that is fetched later goes through `Q.js('dist/…')`, which knows its mark.
- **An open tab and a new version:** router.js compares the marks. If the next page asks for another version of a file that is already loaded, it is an ordinary visit.
- **Lists are light:** titles and lines come from `dist/lists.js` (`Q.list`), formulas from `dist/formulas.js`, sources from `dist/library.js`. The small pictures are recorded once in the build (`tools/pics.mjs`) and replayed by `pics.js`, fetched a group at a time. `Q.puzzles` and `Q.sims` hold only what the page itself needs. Compressed: formulas 1024 KB before, 329 after; puzzles 463 and 191; manual 529 and 189, with 8 requests instead of 48.
- **KaTeX** is loaded only where a page has formulas. `tex()` writes an error to the console when it is missing.
- **Keyboard:** after a change of page the focus is on the title or on the place the address names. "Skip to content" is the first stop on every page. While the menu of the phone is open, everything behind it is `inert`.
- **`Q.tell(key, html)`** (flow.js): one line at the bottom for what the reader must know wherever they are. Used when the browser has no room left and when the notebook is larger than the account can hold. `Q.mem.set` answers false when nothing was kept, and the note then stays open.
- **Contact form:** an unfinished message waits in this browser (`draft`, never synced).
- **Search engines:** real icons in the root, descriptions of at most 155 characters made of whole sentences (`brief` in build.mjs stops the build above that), plain text for about, privacy, get-app and level-test. The description of a chapter begins with its line in `tools/search-words.mjs` (the words people search for; not shown on the page, and the link previews keep their own text). A new chapter needs a line there. `/concepts/` leads to the manual. `robots.txt` asks robots that train AI models to stay out (list `trainers` in build.mjs) and every page carries `tdm-reservation`; search engines and search assistants are not blocked.
- **3D on a phone:** the main button brings the figure back into sight (`R.show` in stage.js).
- **First page on a phone:** the floating button waits until nothing lies under it (`over`, `settle` in home.js).
- **Number rows** (`.nums`, `.stats`): three in a row on a narrow screen, two when there are four. A new row with another count: look at it at 390 and 768 px.

## Repairs after an audit (24 December)
The version before is the branch `inainte-de-reparatii`. The app has these repairs since version 8.
- A chapter lost its chart and controls on a second visit when the reader had stopped in the middle (study.js looked for a line that no longer exists).
- **Two kinds of observers.** Those that watch every page (`widgets.js`, `flow.js`) use the browser's own `MutationObserver`, kept in `MO` before router.js wraps it. Everything a page creates itself is still taken back when it leaves. `leave()` first calls the page's own `pagehide` listeners.
- router.js: every file is loaded once even with two clicks, ten seconds without an answer end in an ordinary visit, and "back, then forward" during a slow load stays on the right page.
- Accounts: notes and marks merge entry by entry, links in emails ask before they open an account, signing out waits for a running save, wrong clocks are corrected (docs/ACCOUNTS.md, `tests/cloud.test.mjs`).
- `Q.twice(button, words, f)` in widgets.js: a button that asks before it does something final. Used for the exam, the level test and deleting the account.
- `Q.parse` reads a decimal comma: 0,667 is a decimal, 1,000 is a thousand.
- Fonts are files in `assets/vendor/fonts`; only Epilogue and Geist are fetched in advance. First picture on a slow phone line (simulated): about 1.1 s instead of 3.4 s. A copy opened from a folder uses `embedded.css`. A page may meet a KaTeX font for the first time long after the first visit, so whatever depends on the width of a formula listens to `loadingdone`.
- **`node tests/browser.mjs`** is new: pages reached by a click and opened directly, with their buttons. Run it after any change to the interface.

## One document for the whole site, and the launch on the first page (24 December, after midnight)
- **There was still a dark moment between pages on some computers**: with ordinary visits the browser decides what stands on the screen in between. So the site now does what large sites do: `assets/js/router.js` fetches the next page while the old one stays, and puts its content in place in one step. The line at the top (`#pass`) runs from the click to the change, the curve joins it after 0.7 s. A direct visit, a reload, the app, a folder and search engines do not use it, and any failure ends in an ordinary visit.
- **What this asks of new code:** a page may listen to window and document, use timers and observers freely after `Q.begin()`; router.js takes them back when the page leaves. Code at the top of a file runs once and stays. A file must not count on being loaded again, nor on being the only one: `Q.sims` and `Q.puzzles` may already hold more (use `Q.simIds` for the order). A timer that must survive a change keeps the browser's own `setTimeout`, as cloud.js does. No element may have the id `pass`.
- **How it was checked:** 75 pages reached by clicking and opened directly show the same words, title and pictures, without errors; back, forward, reload and scroll places work; no dark frame in films of the change, with a fast and a slow server.
- The prepared pages of the browser (speculation rules) are gone; router.js fetches when the pointer rests on a link.
- **First page, flat experiment:** `launch` in home.js. 100, 250 or 500 futures walk through the year and fall into the bars, then the exact curve is drawn. No slider: small buttons and a new launch at each click.
- Nine sources that the laboratory cites were known only to the theory files and showed as bare keys on simulator pages. They stand in library.js now.

## Smooth pages, short addresses, app version 7 (late night of 23 December)
- **Between two pages** the old page stays whole and the new one fades in over it (`::view-transition-*` in noir.css, "flow"). Before, both were half faded at the same moment and the black ground showed. Everything that must be right before a page is first seen registers with `Q.before(f)` (flow.js); the last line of every page calls `Q.shown()`. Class `in` on `<html>` means "came from another page of the site": no arrival effects for what is in view, the pictures do not grow, `#boot` is off.
- Pages prepared in advance by the browser (speculation rules, `prerender`) were used for one night and are gone: router.js fetches the next page itself. What changed in another tab or on another device is picked up through `Q.onsync`.
- **Addresses** have no `.html`: `Q.tidy` (flow.js) shortens links on learnstochastica.com only, a line in the head shortens an old address, `build.mjs` writes short canonical links and sitemap. The source keeps full names, because the folder and the app need them. For a local test use a server that answers `/manual` with `manual.html`. The links in account emails still go to `/account.html` (`back()` in cloud.js), because that address is on the allow list of Supabase.
- **Groups of links** are never a sentence with commas: `Q.also([[name,[links]]],down)` in site.js. Small facts of a tile stand on their own line (`.tm`).
- **Pictures of the laboratory** (`thumb(g)` in each file of `sims/`) were drawn again from the models themselves; `Q.kit.land` draws a lit surface.
- First page: the flat experiment is now 500 futures with where they end and the exact curve (`FAN` in home.js, tested in site.test.mjs).
- **App:** no caption and no film on Home, "Exercises" without a number, nothing yellow between screens, strips as wide as the screen, and a layout for unfolded phones (`@media (min-width:600px)` in app.css). The knowledge map shows its small form up to 900 px.

## Second round of the look, and app version 6 (night of 23 December)
- Strips that stick (`.jump`, `.lanes`, `.exam .clock`) are as wide as the window and get their veil from `flow.js` (class `stuck`) only while they stick. A new strip of this kind goes into the same three places.
- The first page has no question any more; the laboratory section shows one flat picture (`Q.ui.Chart`: futures of a share) and one in space (`Q.terrain` in `relief.js`: gradient descent, with named axes). Rule: pictures whose axes can be read at once.
- Between two pages: `#boot` in every page. A line at the top from the click on, the bell curve when it takes longer than half a second or on a first visit. `rel=expect` is only written when the visitor comes from the site itself.
- Notes: a visible button at each heading and "Write a note here" beside the contents. They were hard to find when they only appeared under the pointer.
- Pictures: `tools/thumb.py` (film), `tools/phones.py` (phones on get-app.html: real screens in a drawn phone, with room for the round corners).

## The look (late evening of 23 December)
The aim: nothing left in the browser's own style, a ground that is not plain black, and movement where it fits. The version before is the branch `inainte-de-fundal`. What to know:
- **Ground**: black with a little light in two corners and a fine grain (`body::before`, `body::after`). Pictures are drawn on black and laid on with `mix-blend-mode:screen`, so their black disappears. Strips that stick (header, contents, clock) use `--veil`, never `#000`.
- **Panes** (`.pane`): for things that stand on their own (study page, exams, forms, the invitation). Not for the text of chapters.
- **Own controls** (`widgets.js`): every `<select>` is turned into our list by itself, with search when it is long; `Q.player` for films; ticks, folding arrows, writing fields in CSS. Use the plain elements, the look follows.
- **Movement**: class `up` (arrives once, `--i` for the order), `data-n` (counts), `Q.ring`. All of it stops with "prefers reduced motion".
- **First page**: hero with the invitation to register, what it is, film with a picture (`tools/thumb.py`), level test, paths, two landscapes with one slider each, map, the invitation, app. On the right the names of the sections; on a phone one button to the next section. No explanations or tasks in the laboratory section.
- **Contact form** (`about.html#contact`): Supabase function `send_message`, table `messages`, only readable in the dashboard (`docs/messages.sql`). At most five messages an hour from one sender and 300 from everybody. Nobody is notified yet when one arrives. "Ask us about it" in the notes leads there with the section filled in.
- A class named `open` on its own made the menu jump: `.drop.open` uses it. Do not style `.open` alone.

## Studying (night of 23 December)
The version before this is kept as the branch `inainte-de-studiu`.
The principle: this is long-form study, not five minutes a day. So no streaks, no points, no leagues. What was built, and its rules: `docs/STUDY.md`. Exercises have a hint, an opening and the full solution, and the reader says how it went; what did not work comes back after 7 days, what needed help after 21. Derivations can be covered and done step by step (code only, no extra text). Notes stand at every section heading. `study.html` shows what to do now, the week, what to repeat, the notebook and the exams. The plan follows the path or the goal the reader already has, so `Q.advise` and the plan never disagree. Section addresses are now made of the words of the heading (`#s-…`). The merge of two devices keeps the better result of the three questions.
On the way all 468 exercises were recomputed by a second pair of eyes: 21 corrections, among them seven questions that needed numbers standing only in the chart. The nine exams were solved again from the questions alone by examiners who had not seen the solutions. Also repaired: the right column of the laboratory faded out (class `wide` had two meanings).
App: the bar at the bottom now has Study instead of Formulas; the formulas stand under Learn, the exams under Practice. The iPhone and browser version (`app/`) has all this; so has the APK since version 6.
Not started: statistics of visits and a feedback button (a note marked "not clear yet" offers "Ask us about it" by mail).

## The interface (23 December)
The aim: more flow, same colours, neither loaded nor bare, and fast. The version before is kept as the branch `interfata-veche` (50bec86). What moves: `assets/js/flow.js` (header, letters that light up under the pointer, dots, contents marker) and the block "flow" in `noir.css`; `assets/js/home.js` (the first page); `hero.js` (`Q.surface` with a reading under the pointer, `Q.market`: a live share with its possible futures, which replaced a slow drawing of 170 paths). Everything stops with "prefers reduced motion" and when it is out of view. Do not name a class `top`: the labels of the sliders use it.

## Menus, search, map, next lesson (evening of 23 December)
The version before this is kept as the branch `versiunea-23-decembrie`. `assets/js/site.js`: the menu (Learn, Practice, Android app), the footer, the names of the rooms of the laboratory (`Q.labs`), the search (`Q.lookup` is pure; synonyms and Romanian words stand in `SAME`; the index `assets/js/search-index.js` is generated and loaded when the search is first opened). `assets/js/guide.js`: the graph of dependencies from the `needs` of the chapters (`Q.graph`), what a reader has (`Q.known`: marked chapters, everything under them, what the level test says can be skipped), the way to a goal (`Q.wayTo`), the next lesson with its reason (`Q.advise`) and the map (`map.html`). Order of the advice: the path you follow, then the goal you set on the map, then missed test questions, then what follows from the last chapter and what opens most. A goal set on the map stays marked, with the way to it drawn, until it is changed or removed; a new goal takes over from a followed path. `tests/site.test.mjs` lets random readers follow the advice. Scroll bars are our own thin ones (end of `noir.css`); headless Chrome hides scroll bars unless it is started without `--hide-scrollbars`. Formulas that are a little too wide are made smaller (`flow.js`). The first page is now: surface, film, level test (with one question), paths, laboratory, map, app. The laboratory: rules in `docs/SIMULATORS.md`; a page loads only its own simulator file (`tools/build.mjs`, `simFiles`), `0-kit.js` is shared. 3D: `assets/js/stage.js` and `assets/vendor/three.min.js` (382 KB, 106 KB compressed, made by `tools/three.mjs`), loaded only on the 3D pages. React Three Fiber was not used: it needs React and a build for the same picture. Not checked on a real phone: speed of WebGL. Known limits: the freest trees of `train-a-model` take 0.3 to 0.4 s; the depositors of `the-bank` follow a rule of our own.

## Three questions, the map in one look, who we are (night of 23 December)
Every chapter ends with three questions (`assets/js/quiz/<part>.js`, rules in `docs/QUIZ.md`, page part `assets/js/check.js`, tests `tests/quiz.test.mjs`). Three right marks the chapter as understood; results in `Q.mem` 'quiz' (0 to 3), `Q.proven()` lists the full ones: this is the base for a later daily review. The map: one row holds at most one chapter of each part, short names in `SHORT` (guide.js). The goal is marked in the drawing and in the line of the selector, without a box (keep it simple). `about.html` and the contact: address and LinkedIn stand in `assets/js/config.js`. In the phone app a chapter has four views (Explore, Theory, Exercises, Check), simulators show a short introduction that opens on tap, and charts are at least 170 px high.

## The level test (23 December)
`assets/js/level-test.js`: 108 questions (nine parts, three difficulties, four each) from 91 chapters. For each part the test keeps a probability for every possible level (three-parameter model, `Q.testCore`), asks the most telling question, and stops when it is sure enough: 3 to 5 questions a part in the full test, 2 or 3 in the short one. The result shows the estimate with its uncertainty, chapters to read and to skim, and what each path still holds. `tests/level.test.mjs` recomputes the answers and lets thousands of simulated readers take the test. The difficulties are judgement: real answers of real readers would be needed to calibrate them. New questions go to the end of the list, saved results refer to their position.

## Being found (23 December)
`tools/build.mjs` writes into every page: the full text in plain HTML with MathML (block `<!--text-->`, hidden as soon as JavaScript runs, left out of the phone app), canonical address, link preview, structured data, and it writes `sitemap.xml`, `robots.txt` and `404.html`. The public address stands once, in `assets/js/config.js` (`Q.site`). Preview pictures: `python3 tools/covers.py` makes the missing ones in `assets/cover`. A verification file for a search console goes next to index.html.

## Learning paths (23 December)
`assets/js/paths.js` holds nine paths, each step with a reason. `node tools/check.mjs paths` proves that no step stands before a chapter it needs. Three chapters were added because paths needed them: 2.11 optimal-stopping, 5.8 company-accounts, 7.15 long-run-investing. New chapters go to the end of a part, because the films show the chapter number.

## How a series is made
1. Clone the repository, then `sh tools/video/setup.sh` (about 350 MB of voice model). The scripts expect the clone at `/home/claude/stochastica`.
2. Scripts and drawings: follow `tools/video/WRITERS.md`. Lessons of the same part go together.
3. Read every script against the chapter. Check new terms with `voice.py --phones`, add wrong ones to `lexicon.json` before the voice runs.
4. `look.py --sheet <ids>` names overlaps, dark moments and errors by itself, before the voice exists; look at the sheets once. `queue.sh` voices and records; write an id into `work/go.txt` once its voice is ready.
5. `transcribe.py` compares voice and text. Then build, check, tests, commit, push, look at the live page.
   The repository download is about 240 MB: fetch it alone, test it with `gzip -t`, then unpack.

## Decisions about the films
Voice stays Kokoro am_michael. English. Correct pronunciation of every term (vega = "veiga"). No link at the end. The films live on the site. The older films stay as they are, without "illustration" labels added afterwards.

## Open points
Try the app on a real phone. Two additions without a new source: the Basel move to expected shortfall (extreme-values / value-at-risk) and the later Fama-French factors (factor-models).
