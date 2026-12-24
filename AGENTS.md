# Working on Stochastica

A quant manual in English: 9 parts, one live chart per page, full theory, solved exercises, simulators, puzzles. The goal is that a motivated student can start at 1.1 and reach the end without needing another source to understand it.

**Start with `docs/HANDOFF.md`** for the current state. **Read `docs/AUTHORING.md` before writing any content.** It holds the page format, the drawing API, the writing standard and the source policy.

```
assets/js/manual.js              the table of contents: parts, page order
assets/js/concepts/<part>.js     the interactive pages of a part (a big part may continue in <part>-2.js)
assets/js/theory/<part>.js       the written chapters of a part (same)
assets/js/paths.js               the learning paths: ordered walks through the chapters
assets/js/library.js             every source, once
assets/js/glossary.js            hover terms
assets/js/puzzles, sims          puzzles and simulators (rules for simulators: docs/SIMULATORS.md)
assets/js/level-test.js          the placement test
assets/js/study.js, study/      hints, marks, derivations to redo, notes, the weekly plan (docs/STUDY.md)
assets/js/study-page.js, exam.js, exams/   the page My study; one exam for each part
assets/js/site.js, guide.js      menu, search, footer; knowledge map and the next lesson for a reader
assets/js/stage.js               Three.js scenes for the 3D experiments, loaded only there
assets/js/math.js, markowitz-math.js   shared maths, no DOM
assets/js/plot.js                canvas plotter
assets/js/lab.js, pages.js       page builders: chapters and puzzles; welcome, manual, formulas, library, simulators
assets/js/hero.js                the 3D surface (index.html) and the live share with its possible futures (manual.html)
assets/js/widgets.js            our own list to choose from, film player, progress ring, arriving elements and counting numbers
assets/js/relief.js              small landscapes of lines to turn (first page, level test, 404)
assets/js/cloud.js, account.js   saved progress, merging, sign in; config.js holds the two public keys (docs/ACCOUNTS.md)
assets/css/noir.css              the whole design
assets/vendor/                   KaTeX, Three.js and the fonts (fonts/*.woff2; embedded.css holds the same fonts for a copy opened from a folder)
assets/js/first.js               first in the engine: a tab from before assets/dist opens the page again
assets/js/pics.js                replays the small pictures of the lists, recorded in the build
assets/dist/                     what the pages really load: joined, minified, with a mark of the content in the address (generated)
tools/build.mjs                  writes the HTML shells, assets/js/index.js and assets/dist (tools/pack.mjs joins and shrinks, tools/pics.mjs records the pictures; esbuild comes from package.json and installs itself on the first run)
tools/posters.py                 the pictures of the films as WebP
tools/icons.mjs                  the mark, and every icon of the site and the app made from it
tools/covers.py                  pictures for link previews (assets/cover)
tools/check.mjs [part]           content checks: LaTeX, links, limits, presets, length
video/, tools/video/             the lesson films and how they are made (docs/VIDEOS.md)
mobile-app/                      the phone app: a layer over the same pages (see its README)
tests/run.mjs                    maths checks, one *.test.mjs per part
tests/pages.test.mjs             the generated pages as files: descriptions, icons, missing or outdated files
tests/browser.mjs                pages reached by a click and opened directly, and their buttons (needs Playwright; run it after any change to the interface)
```

`_config.yml` lists what stays in the repository and is not published on the site.

After any change: `node tools/build.mjs && node tools/check.mjs && node tests/run.mjs`.

Hard rules: works from `file://` (classic scripts, no CDN; the only network calls are in cloud.js and only when accounts are switched on); no framework; never edit generated HTML in `concepts/`, `puzzles/`, `simulators/`, `assets/dist/`, `assets/js/index.js` or `assets/js/search-index.js` by hand; save reader data only through `Q.mem.set`, so that it syncs; seeded random numbers only; every formula has an independent check.
