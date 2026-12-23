# How to write for Stochastica

The reader is a motivated finance student. School algebra is assumed, nothing else: calculus, linear algebra and probability are taught in parts 1 and 2. The site must teach the subject **completely**: what, how and why.

Model chapter: `Q.theory('kelly-criterion', ...)` in `assets/js/theory/risk.js`. Match its depth, tone and structure. Model interactive pages: anything in `assets/js/concepts/`.

## 1. The two halves of a page

**The interactive half** lives in `assets/js/concepts/<part>.js` as `add({...})`.
**The written half** lives in `assets/js/theory/<part>.js` as `Q.theory('page-id', {...})`.
Page ids and order are fixed in `assets/js/manual.js`.

## 2. The interactive half

```js
add({id:'page-id', title:'Plain text', tease:'One plain line for the list.', lede:'Two or three sentences: the problem and why it matters.',
  random:true,                        // only if P.seed is used: shows "New random sample"
  seed:1,                             // optional default sample
  controls:[ {k:'s', name:'Volatility $\\sigma$', min:.05, max:.8, step:.01, val:.25, pct:true, tip:'@vol'},   // slider. pct shows 0.25 as 25%
             {k:'n', name:'Trades', set:[1,10,100,1000], val:100, fmt:x=>F.int(x)},                          // slider over a fixed list
             {k:'ty', name:'Type', val:'call', seg:[['call','Call'],['put','Put']]},                          // choice
             {group:'More', open:false, items:[ ...controls ]} ],
  compute(P){ return S; },            // P: control values and P.seed. Keep it under about 60 ms
  charts:[{h:440, drag:{k:'s', f:x=>x, hint:'Drag to ...'}, draw(g,P,S){ ... }}],   // 1 to 3 charts, the first is the important one
  stats:(P,S)=>[{l:'Label', v:'always a string', hot:1, tip:'...'}],                  // 3 to 6, one hot
  tries:[['Short name','What happens and why, one or two sentences.',{s:.4}]],        // 3 or 4 presets that each teach one thing
  see:['Three things to notice, each a full sentence.'],
  tex:'one key formula', where:'What each symbol means.', breaks:'Where the idea fails in reality.',
  src:'Source of the model and which numbers are our own illustrative choices.',
  thumb:{...optional parameter overrides for the small tile}, tc:0 /* which chart is the tile */ });
```

In these JS strings a backslash must be doubled (`'$\\sigma$'`).

A blocked input: `return {blocked:true, warn:{msg:'why this cannot exist', fix:[['Button text',{k:value}]]}}`.

### Drawing with `g` (assets/js/plot.js)

```
g.axes({x:[a,b], y:[a,b], xl:'x label', yl:'y label', xf:'num|pct|int|usd'|fn, yf:..., xlog:true, ylog:true, xt:[ticks]})   call first
g.axes({x,y, bare:true, equal:true})          no axes, for geometry. equal keeps circles round (also works with axes)
g.line(xs, ys|fn, {c, w, a, dash:true, step:true, name, tip, quiet:true})     name puts it in the legend and the hover box
g.fn(f, {…})   g.paths(xs, [ys,…], {name,a})   g.band(xs, lo, hi, {c,a,name})  lo/hi arrays or functions
g.hist(M.hist(data,lo,hi,n), {name, col:x=>colour})   g.bars(xs, ys, {w, col:(x,i)=>…, html:(x,y,i)=>…, hover:false})
g.dots(xs, ys, {r,c,a,col:i=>…, html:i=>…})   g.pt(x,y,{c,label,dx,dy,al,hollow,r,tip})   one emphasised point
g.vl(x,{c,dash,label,side:'l'|'r',row})   g.hl(y,{c,dash,label,left,below})   g.txt(x,y,s,{c,al,size,dx,dy})
g.seg(x1,y1,x2,y2,{c,w,dash})  g.circ(x,y,r,{c,fill})  g.rect(x,y,w,h,{c,fill,a,tip})  g.poly([[x,y],…],{c,fill,a,open})  g.clip(()=>…)
g.leg({name,c,tip},'line'|'box'|'dot'|'dash')   legend entry by hand
```
Colours have meaning: `'white'` theory or the truth, `'grey'` chance and background, `'amber'` what the reader controls or should look at, `'steel'` a comparison, `'dim'` helper lines. No other hues.

### Maths helpers `M` (assets/js/math.js)
`rng(seed)`, `gauss(seed|rng)`, `expo`, `poisson`, `trand`, `lin(a,b,n)`, `logspace`, `clamp`, `sum`, `mean`, `variance`, `sd`, `quantile`, `hist`, `pdf`, `cdf`, `inv`, `bisect`, `lgamma`, `betapdf`, `ibeta`, `betainv`, `tpdf`, `tcdf`, `tinv`, `bs(S,K,T,r,s,type)`, `iv`, `crr`, `mertonJump`, `ols`. Never `Math.random`. Moving a slider must bend the same sample, not draw a new one: draw the shocks first, then apply the parameters. If you need a new helper, define it at the top of your own file.

## 3. The written half

```js
Q.theory('page-id',{ needs:['earlier-page-ids'],          // 1 to 4 pages that must come earlier in the book
 body:String.raw`<h3>…</h3><p>…</p>…`,                     // single backslashes here. Never write a dollar sign followed by a brace
 ex:[[String.raw`<p>question</p>`, String.raw`<p>full solution</p>`], …],       // 3 to 5, from easy to hard
 f:[['Name', String.raw`tex`, String.raw`what the symbols mean`]],              // 1 to 5 entries for the formula sheet
 read:[['library key','Chapter 4, Stochastic Calculus','why read this']] });    // 2 to 4
```

Markup: `$…$` inline, `$$…$$` displayed (a displayed formula may stand inside a `<p>` or between blocks), `{{page-id}}` or `{{page-id|link text}}` links to another page, `[[key|label]]` hover term from the glossary. Blocks: `<div class="def">` definition, `<div class="thm">` result, `<div class="eg">` worked example, `<div class="trap">` common mistake, `<ol class="steps">` a derivation where every `<li>` is one justified step. Tables are plain `<table>`. A literal dollar sign is `&#36;`. Percent signs inside LaTeX are `\%`.

### What every chapter must contain
1. **The question.** What real problem forces this idea on us. Start there, never with a definition.
2. **Setting it up.** Every symbol defined before it is used, in words and in formula.
3. **The main result, derived.** Not quoted. Each step says what is done and *why it is allowed*. If a full proof needs tools beyond the book (measure theory, for example), give the honest version: a complete argument in a simpler setting (discrete, finite, coin flips), and say in one sentence what the general proof adds and where to find it.
4. **Why it is true, in plain words.** The picture or argument a teacher would give at the board.
5. **A worked example with numbers**, all arithmetic shown, using the default settings of the chart above whenever possible so the reader can see the same number on the page. Block class `eg`.
6. **How it is used in practice**, with the traps. At least one block of class `trap`.
7. **Exercises** with complete solutions: every step, why it is taken, and what the answer means. At least one exercise should surprise. The last one is harder and stretches the idea. A question names every number it needs, also those that stand in the chart, because the reader may have moved the sliders. Each exercise has a hint in `assets/js/study/<part>.js` (`docs/STUDY.md`). The steps of a derivation begin with their goal in bold, so that the reader can cover the rest and try.
8. **Reading.**

Length: usually 1,100 to 1,900 words of prose for an ordinary page, plus formulas and exercises. More when the subject needs it (Itô's lemma, Black-Scholes, linear regression). Never pad.

### One ordered story
- The chapter is one line of thought: a concrete problem, a first idea, where it fails, what repairs it, the result, what it is good for, where it breaks. Each section answers the question that the one before left open.
- Nothing is used before it is defined. Every abstract idea meets its number at once: worked numbers stand next to the idea they illustrate, and one running example carries the chapter where possible.
- Headings tell the story when read alone. Avoid empty ones ("Setting it up", "The model", "A worked example").
- The chapter ends by answering its opening question in 50 to 110 words, with the key number and nothing new.
- No filler: nothing said twice, no facts that nothing later uses, no announcements. Material taught in another chapter gets one linking sentence.
- Numbers told in a lesson film (`tools/video/films/<id>.json`) must stay in the chapter.

### Voice
Plain English, short sentences, British spelling (maximise, colour), active voice. Explain like a good teacher who respects the reader. Say “we” sparingly. No jokes, no hype, no emoji. **No em dashes or spaced en dashes.** Never “not just X but Y”. Do not start with “In this chapter”. Do not write “clearly”, “obviously”, “it is easy to see”.

### Notation, the same everywhere
$\mu$ drift or mean, $\sigma$ volatility or standard deviation, $\rho$ correlation, $r$ risk-free rate (continuously compounded unless said otherwise), $S$ price, $K$ strike, $T$ maturity, $W_t$ Brownian motion, $E[\cdot]$, $\operatorname{Var}$, $\operatorname{Cov}$, $N(\cdot)$ the normal distribution function and $\varphi$ its density, $\Sigma$ covariance matrix, $w$ weights, $\mathbf 1$ vector of ones, $\ln$ natural log, $x^\top$ transpose, risk-neutral measure $Q$, real-world measure $P$. In regression say **total, explained and residual variation** in words. Do not introduce SST, SSR or SSE, and give residuals as $y-\hat y$ without a separate symbol unless a derivation needs one.

## 4. Numbers and truth
- Compute every number you print. Run it in Python or Node, do not do it in your head.
- Every formula used by a chart or a chapter gets a check in `tests/<part>.test.mjs` by an **independent** route: simulation, brute force, numerical integration, finite differences, a published value. Copy the pattern of `tests/core.test.mjs` (`ok(name, a, b, tolerance)`, final line `N of M checks passed`, exit code 1 on failure). Fixed seeds.
- Say when a number is an illustration of ours and when it is a measured fact. Do not state empirical facts you are not sure of.

## 5. Sources
- Text is your own. Never copy or closely paraphrase a book.
- Cite library keys from `assets/js/library.js`. A new source goes at the top of your theory file: `Object.assign(Q.lib,{key:{a:'Authors',y:2001,t:'Title',p:'Journal vol(no), pages',k:'paper'}})`, and only after you have confirmed it exists with a search tool.
- Point to a chapter only if you are certain of it. Confirmed contents: **blitzstein** 1 Probability and counting, 2 Conditional probability, 3 Random variables and their distributions, 4 Expectation, 5 Continuous random variables, 6 Moments, 7 Joint distributions, 8 Transformations, 9 Conditional expectation, 10 Inequalities and limit theorems, 11 Markov chains, 12 MCMC, 13 Poisson processes. **hull** 4 Interest rates, 5 Determination of forward and futures prices, 7 Swaps, 10 Mechanics of options markets, 11 Properties of stock options, 12 Trading strategies involving options, 13 Binomial trees, 14 Wiener processes and Itô's lemma, 15 The Black-Scholes-Merton model, 19 The Greek letters, 20 Volatility smiles, 21 Basic numerical procedures, 22 Value at risk and expected shortfall, 23 Estimating volatilities and correlations, 24 Credit risk, 26 Exotic options, 27 More on models and numerical procedures, 28 Martingales and measures. **shreve2** 1 General probability theory, 3 Brownian motion, 4 Stochastic calculus (4.4 Itô-Doeblin formula, 4.5 Black-Scholes-Merton equation), 5 Risk-neutral pricing (5.2 risk-neutral measure and Girsanov, 5.4 fundamental theorems), 7 Exotic options, 8 American derivative securities, 10 Term-structure models, 11 Introduction to jump processes. For other books name the topic (“the chapter on cointegration”) unless you have checked the number.

## 6. Checking your work
```
node tools/build.mjs            node tools/check.mjs <part>            node tests/<part>.test.mjs
python3 /home/claude/tools/shot.py /tmp/<you> concepts/page-id.html:full        then look at the PNG. Add --mobile for a phone
```
`check.mjs` runs each page at every preset and both ends of every control. Look at a screenshot of every new page: labels must not collide, the chart must make its point at the default settings, the thumbnail must be readable.
