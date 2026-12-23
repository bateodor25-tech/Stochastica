# The laboratory: how to write a simulator

The manual explains one idea at a time. In the laboratory the reader **decides**, lives with the result, and then sees what a careful player would have done. The goal is the quality of a university manual with the interactivity of a research lab.

One simulator is one file in `assets/js/sims/` (a classic script, no imports, wrapped in an IIFE). The first letters of the file name give the order. Models to read first: `f-kelly-game.js` (short) and `c-execution.js` (rich).

```js
Q.sims.push({id:'the-id', cat:'desk', title:'Two or three words', tease:'One line for the tile.', lede:'Two or three sentences: who you are, what you must do, why it is hard.',
  links:['chapter ids, 2 to 5'], read:[['key in Q.lib','where','why']], how:['3 to 5 steps'], theory:String.raw`<h3>…</h3>…`,
  mins:10,                            // honest time for one round
  goal:'After this you can …',        // what the reader takes away, one sentence, checked by the debrief
  thumb(g){…},                        // small static picture, drawn with the real maths
  mount(root,ui){…}});                // ui: {el,Chart,controls,stats,T,tex,…} from assets/js/lab.js
```

`cat`: `desk` trading desk, `risk` portfolios and risk, `model` models and data, `skill` games of skill, `3d` experiments in three dimensions.

## What every simulator must have

1. **A decision with a consequence.** If the reader can only move sliders and watch, it belongs in a chapter, not here. (3D experiments may be open explorations, but they still give a task and check it.)
2. **A first screen that works without reading anything.** One sentence says what to do now, one amber button does it. No wall of controls: at most 5 controls visible, the rest behind "More".
3. **A debrief** that uses the reader's own choices and the same random numbers: what you did, what a good rule would have got on the same path, what was luck and what was skill, one or two notes about the reader's habits. Never "well done" without a reason.
4. **Levels or presets** where they help (easy, real, hard), and "New round" and "Same round again" so that a second try is a fair comparison.
5. **Correct maths, tested.** Expose the pure functions (for example `Q.creditPool={…}`) and check them in `tests/sims-*.test.mjs` against closed formulas or known limits. Everything on the screen that is a number must be recomputable.
6. **Honest text.** Which numbers are real, which are ours. No invented facts, no invented sources: `read` uses only keys that exist in `assets/js/library.js`. No advice to buy anything.
7. **Theory** of 500 to 900 words with derivations of the rule that the debrief uses, and at least one `<div class="trap"><p><b>Common mistake.</b> …</p></div>`. `{{chapter-id|text}}` links to a chapter, `$…$` is maths.

## Hard rules

- Works from `file://`: classic scripts, no CDN, no network. Never `Math.random`: use `M.rng(seed)`; the seed may come from the clock when a round starts and must be kept, so that "same round again" is exact.
- Colours have meaning (`docs/AUTHORING.md`): white truth, grey chance, amber what the reader controls, steel comparison. No other hues. Loss is not red, gain is not green: write the sign.
- No em dashes, no emoji, no exclamation marks. Plain English, short sentences. A number always has its unit.
- Phone first class: works at 360 px width with a finger, targets at least 44 px high, nothing wider than the screen, no hover-only information. Keyboard works. `Q.calm()` true means no animation.
- Smooth: an interaction answers within 50 ms; heavy sums run in slices or once; stop every timer and frame loop when the page is hidden or the canvas is off screen.
- Do not use the CSS class names `top`, `wrap`, `on`, `row` for new meanings. Styles for one simulator go in a `<style>` inside its own root, with a prefix.
- Do not save reader data except with `Q.mem.set(key,value)` (best score at most).

## Three dimensions

Three.js, bundled into `assets/vendor/three.min.js` as a classic script and loaded only by the pages that use it, through `assets/js/stage.js` (`Q.stage`). Use a third dimension only where the idea **has** three quantities and a flat picture hides something. Say in the lede what the third dimension shows.

## Checking

`node tools/build.mjs && node tools/check.mjs && node tests/run.mjs`, then open the page in Chrome at 1280 and at 360 px, play a whole round with the mouse, look at the screenshots, and read the console.
