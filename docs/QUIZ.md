# Three questions at the end of a chapter

One file per part in `assets/js/quiz/`: `Q.quiz('page-id',[ three questions ]);`. They decide whether a chapter counts as understood, so they must be fair, exact and answerable from the chapter alone.

```js
Q.quiz('kelly-criterion',[
 {k:'idea', q:R`A coin …?`, o:[R`the right answer`,R`wrong`,R`wrong`,R`wrong`], why:R`<p>Why it is right. Why the most tempting wrong one is wrong.</p>`},
 {k:'use',  q:R`…compute…?`, o:[R`About 0.67`,…], why:R`…`, calc:'8/12'},
 {k:'limit',q:R`…when does it fail…?`, …}]);
```

1. **idea**: does the reader have the picture? Not a definition by heart: a small situation.
2. **use**: one short calculation that can be done on paper or in the head, with fresh numbers (not those of the chapter's exercises). `calc` is a JavaScript expression that gives the number in the right answer (helpers: `M` from math.js, `Math`). In percent answers `calc` gives the number that is written: for `25%` write `25`. Leave `calc` out only when the answer is not a number.
3. **limit**: a mistake people make, or where the idea stops working.

Rules
- `o[0]` is the right answer; the page shuffles. Exactly one answer may be right. Each wrong one comes from a real mistake (forgot the square root, mixed up the sign, took the average instead of the product). No "all of these", no jokes.
- The right answer must not be the longest one more often than one time in four. Same grammar and about the same length for all four.
- A question under 45 words, `why` between 30 and 80 words. Plain English, short sentences, no em dashes, no exclamation marks, no emoji. A number always has its unit. No advice to buy anything.
- Maths between `$…$` in KaTeX; `const R=String.raw;` at the top of the file, inside an IIFE with `'use strict'`. In `String.raw` never write a dollar sign followed by a brace. Money in words ("100 dollars"), because the dollar sign starts maths.
- Never refer to "the chapter above", to a figure or to the order of the answers.
