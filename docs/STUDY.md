# Studying: exercises, derivations, notebook, plan, exams

This is a book to work through with paper, so the site helps with work, not with streaks. Four rules: nothing is added to a chapter that the reader did not ask for (everything new is a quiet line until it is opened); no points, no guilt, no reminders; the reader judges their own paper; what is saved is small and stays editable.

## What there is
- **Exercises** (`assets/js/study.js`, `assets/js/study/<part>.js`): hint, how it starts, full solution. Afterwards the reader says how it went: *on my own*, *with help*, *again later*. *Again* comes back after 7 days, *with help* after 21, *on my own* is finished.
- **Derivations**: every `<ol class="steps">` whose steps begin with a bold goal can be covered. The reader sees the goal of the next step, does it on paper, then uncovers it. No extra text is needed; a list that is a procedure and not a derivation stands in `PLAIN` in `study.js`.
- **Notebook**: a note and a mark "not clear yet" at each section heading; all of it on `study.html`, printable.
- **Plan**: hours a week, along the path or goal the reader already chose. A week is fixed on its Monday. Nothing is ever late: what is left moves to the next week.
- **Exams** (`assets/js/exams/<part>.js`): one for each part, on paper, marked by the reader with a marking scheme. The result names the chapters to reread.

Saved through `Q.mem`: `ex-<chapter>` {index or "d"+index: [2 own, 1 help, 0 again, day]}, `nt-<chapter>` {heading: {t, n, q}}, `stop`, `plan`, `exam-<part>`. Each note and each mark has a time of its own, so that two devices merge entry by entry (docs/ACCOUNTS.md).

Changing an exercise: change its hint in the same place, keep the order (marks refer to the position), and add new exercises at the end.

## Hints
```js
Q.hints('kelly-criterion',[ [R`hint for exercise 1`, 1], [R`…`, 0], … ]);   // as many as the chapter has exercises, same order
```
- The hint says **which idea to use or what to look at first**, and why it fits this question. It never gives a result, a number from the solution or the complete formula with the numbers in it. One or two sentences, 10 to 38 words. A reader who is stuck must be able to go on after it; "use the formula from the chapter" is no hint, name the idea.
- The number says how many opening blocks (`<p>`, `<table>`, `<ol>`, `$$…$$` standing alone) of the written solution are shown under "How it starts". 1 is usual. 0 when the first block already gives the answer away, or when nothing useful would remain.
- For a question in parts (a), (b), (c), the hint covers the part where people get stuck.

## Exams
```js
Q.exam('risk',{mins:120,items:[
 {t:'A short title', q:R`<p>…</p><p>(a) … (b) … (c) …</p>`,
  marks:[[5,R`what earns the points, with the number`,'chapter-id'], …],      // 3 to 6 rows, together 20 points
  sol:R`<p>(a) …</p>…`}, … ]});                                              // 5 items, together 100 points
```
- Each problem joins **at least two chapters** of the part in one situation, with fresh numbers. It is not an exercise, a quiz question or a puzzle of the site with other numbers. From one problem to the next they get harder. Together they touch at least two thirds of the chapters (a part with more than 12 chapters: at least 9).
- Solvable with paper, a pocket calculator and what the part and earlier parts teach. Values of $N(x)$ or quantiles that are needed are given in the question. State every assumption (compounding, independence, days in a year) and how to round.
- 120 minutes for a good student who writes everything down. At least one problem ends in a judgement ("would you…, and why?") whose points are for the reason.
- A row of the marking scheme can be ticked by the reader alone: it names the step and its result. A wrong number that is carried forward correctly still earns the later points; the page says so once.
- `sol` is a full solution in the style of the exercises: every step, why it is allowed, what the answer means.
- `tests/exam-<part>.test.mjs` recomputes every number in marks and solutions by an **independent** route.

Language, notation and typesetting: `docs/AUTHORING.md` (Voice, Notation, Numbers and truth). Money in words or with `&#36;`. In `String.raw` never a dollar sign followed by a brace.
