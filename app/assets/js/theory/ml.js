/* Theory for part 9, pages 1 to 9. Format explained in docs/AUTHORING.md. Inside String.raw a backslash is a backslash: write \frac, not \\frac. */
/* Sources used in this part. Papers confirmed in OpenAlex, chapter numbers against the published tables of contents. */
Object.assign(Q.lib,{
 murphy:{a:'Murphy',y:2022,t:'Probabilistic Machine Learning: An Introduction',p:'MIT Press',k:'book',url:'https://probml.github.io/pml-book/book1.html',free:1},
 goodfellow:{a:'Goodfellow, Bengio and Courville',y:2016,t:'Deep Learning',p:'MIT Press',k:'book',url:'https://www.deeplearningbook.org',free:1},
 gkx:{a:'Gu, Kelly and Xiu',y:2020,t:'Empirical Asset Pricing via Machine Learning',p:'Review of Financial Studies 33(5), 2223–2273',k:'paper'},
 campbell08:{a:'Campbell and Thompson',y:2008,t:'Predicting Excess Stock Returns Out of Sample: Can Anything Beat the Historical Average?',p:'Review of Financial Studies 21(4), 1509–1531',k:'paper'},
 welch08:{a:'Welch and Goyal',y:2008,t:'A Comprehensive Look at The Empirical Performance of Equity Premium Prediction',p:'Review of Financial Studies 21(4), 1455–1508',k:'paper'},
 robbins:{a:'Robbins and Monro',y:1951,t:'A Stochastic Approximation Method',p:'Annals of Mathematical Statistics 22(3), 400–407',k:'paper'},
 polyak:{a:'Polyak',y:1964,t:'Some methods of speeding up the convergence of iteration methods',p:'USSR Computational Mathematics and Mathematical Physics 4(5), 1–17',k:'paper'},
 adam:{a:'Kingma and Ba',y:2014,t:'Adam: A Method for Stochastic Optimization',p:'arXiv 1412.6980',k:'paper',url:'https://arxiv.org/abs/1412.6980',free:1},
 tibshirani:{a:'Tibshirani',y:1996,t:'Regression Shrinkage and Selection via the Lasso',p:'Journal of the Royal Statistical Society B 58(1), 267–288',k:'paper'},
 zou:{a:'Zou and Hastie',y:2005,t:'Regularization and variable selection via the elastic net',p:'Journal of the Royal Statistical Society B 67(2), 301–320',k:'paper'},
 fawcett:{a:'Fawcett',y:2006,t:'An introduction to ROC analysis',p:'Pattern Recognition Letters 27(8), 861–874',k:'paper'},
 hanley:{a:'Hanley and McNeil',y:1982,t:'The meaning and use of the area under a receiver operating characteristic (ROC) curve',p:'Radiology 143(1)',k:'paper'},
 brier:{a:'Brier',y:1950,t:'Verification of forecasts expressed in terms of probability',p:'Monthly Weather Review 78(1), 1–3',k:'paper'},
 bergmeir:{a:'Bergmeir and Benítez',y:2012,t:'On the use of cross-validation for time series predictor evaluation',p:'Information Sciences 191, 192–213',k:'paper'},
 cortes:{a:'Cortes and Vapnik',y:1995,t:'Support-vector networks',p:'Machine Learning 20(3), 273–297',k:'paper'},
 boser:{a:'Boser, Guyon and Vapnik',y:1992,t:'A training algorithm for optimal margin classifiers',p:'Proceedings of the 5th Annual Workshop on Computational Learning Theory, 144–152',k:'paper'},
 cart:{a:'Breiman, Friedman, Olshen and Stone',y:1984,t:'Classification and Regression Trees',p:'Wadsworth',k:'book'},
 breiman96:{a:'Breiman',y:1996,t:'Bagging predictors',p:'Machine Learning 24(2), 123–140',k:'paper'},
 breiman01:{a:'Breiman',y:2001,t:'Random Forests',p:'Machine Learning 45(1), 5–32',k:'paper'},
 buhlmann:{a:'Bühlmann and Yu',y:2002,t:'Analyzing bagging',p:'Annals of Statistics 30(4), 927–961',k:'paper'},
 ohlson:{a:'Ohlson',y:1980,t:'Financial Ratios and the Probabilistic Prediction of Bankruptcy',p:'Journal of Accounting Research',k:'paper'},
 shumway:{a:'Shumway',y:2001,t:'Forecasting Bankruptcy More Accurately: A Simple Hazard Model',p:'Journal of Business',k:'paper'},
 gneiting:{a:'Gneiting and Raftery',y:2007,t:'Strictly Proper Scoring Rules, Prediction, and Estimation',p:'Journal of the American Statistical Association 102(477), 359–378',k:'paper'},
 elkan:{a:'Elkan',y:2001,t:'The Foundations of Cost-Sensitive Learning',p:'Proceedings of the International Joint Conference on Artificial Intelligence',k:'paper'},
 geurts:{a:'Geurts, Ernst and Wehenkel',y:2006,t:'Extremely randomized trees',p:'Machine Learning 63(1), 3–42',k:'paper'}
});

Q.theory('learning-from-data',{needs:['linear-regression','bias-variance','alpha-and-breadth'],
body:String.raw`
<h3>The question</h3>
<p>Newton wrote down a law and then checked it. Most financial questions have no such law. Nobody can derive from first principles how next month’s return depends on valuation, momentum and debt. What we do have is a long list of examples: what was known at the time, and what happened next. <b>Supervised learning</b> turns such a list into a rule. The approach raises three questions at once. What does “best rule” mean? Why should a rule that worked on old examples work on new ones? And is there any point when the best possible rule explains only 1% of what happens?</p>

<h3>A rule, a price for mistakes, an average</h3>
<p>“Best” needs a list of ingredients first.</p>
<ul>
<li>$x$ is what you know when you must decide: one number, or a list of numbers called <b>features</b>.</li>
<li>$y$ is what you want to know, the <b>target</b>: next month’s return, or whether a borrower defaults.</li>
<li>$f$ is a rule that turns $x$ into a prediction $f(x)$.</li>
<li>$L(y,f(x))$ is the <b>loss</b>: a number that says how much a mistake costs. Squared loss is $(y-f(x))^2$, absolute loss is $|y-f(x)|$.</li></ul>
<p>Assume that pairs $(x,y)$ come from some unknown probability distribution. The quality of a rule is its average loss on pairs it has never met.</p>
<div class="def"><p><b>Definition: true risk and empirical risk.</b></p>$$R(f)=E\big[L(y,f(x))\big],\qquad R_n(f)=\frac1n\sum_{i=1}^nL\big(y_i,f(x_i)\big)$$<p>The first is what you care about and cannot see. The second is what you can calculate from $n$ examples.</p></div>
<p>Learning means picking, from a chosen family of rules, the one with the smallest empirical risk. Straight lines with squared loss give {{linear-regression}}. Other families and other losses give every method in this part of the book. The recipe always has the same three ingredients: <b>a family, a loss, and a way to search</b>.</p>

<h3>What each loss is looking for</h3>
<p>The loss is a choice, and it decides what you will learn. Suppose first that there is no $x$, and you must predict $y$ with a single number $c$.</p>
<div class="thm"><p><b>Result 1.</b> The $c$ that minimises $E[(y-c)^2]$ is the mean of $y$.</p></div>
<ol class="steps">
<li><p><b>Insert the mean.</b> Let $\mu=E[y]$ and write $y-c=(y-\mu)+(\mu-c)$. Adding and subtracting the same number changes nothing.</p></li>
<li><p><b>Square and average.</b> $$E[(y-c)^2]=E[(y-\mu)^2]+2(\mu-c)\,E[y-\mu]+(\mu-c)^2$$ The factor $\mu-c$ is a fixed number, so it may leave the expectation.</p></li>
<li><p><b>The middle term vanishes</b> because $E[y-\mu]=0$. What remains is $\operatorname{Var}(y)+(\mu-c)^2$. The first part does not depend on $c$ and the second is zero exactly when $c=\mu$.</p></li></ol>
<div class="thm"><p><b>Result 2.</b> The $c$ that minimises $E|y-c|$ is the median of $y$.</p></div>
<ol class="steps">
<li><p><b>Move $c$ up by a tiny amount $h$.</b> For every outcome below $c$ the distance grows by $h$. For every outcome above $c$ it shrinks by $h$. Outcomes that lie between $c$ and $c+h$ behave in a mixed way, but their probability goes to zero with $h$ when $y$ has a density.</p></li>
<li><p><b>Average the changes.</b> With $F(c)=P(y\le c)$ the slope is $$\frac{d}{dc}E|y-c|=F(c)-\big(1-F(c)\big)=2F(c)-1$$</p></li>
<li><p><b>Read the sign.</b> The slope is negative while less than half of the probability lies below $c$, and positive afterwards. The minimum is where $F(c)=\frac12$, which defines the median.</p></li></ol>
<p>In words: under absolute loss every observation pulls with the same force, whatever its distance, so the balance point has equal numbers on both sides. Under squared loss the pull grows with the distance, so one crash pulls as hard as many small gains.</p>
<div class="eg"><p><b>Loss by hand.</b> Five months return $-20\%$, $1\%$, $2\%$, $3\%$, $4\%$. The mean is $-2\%$ and the median $2\%$. Predicting $-2$ gives squared losses $324,9,16,25,36$ with average $82$. Predicting $2$ gives $484,1,0,1,4$ with average $98$. For absolute loss the order flips: the averages are $\frac{18+3+4+5+6}{5}=7.2$ and $\frac{22+1+0+1+2}{5}=5.2$. The absolute loss recommends a cheerful 2%, although anyone who held this asset lost money.</p></div>
<p>Now bring $x$ back. The average over all pairs is an average over $x$ of the average given $x$, by the rule of iterated expectations. A rule may choose a different number for each $x$, so it can solve each of these small problems separately. Therefore:</p>
<div class="thm"><p><b>Result 3.</b> The best possible rule is the conditional mean $f^*(x)=E[y\mid x]$ under squared loss, and the conditional median under absolute loss.</p></div>
<table><tr><th>Loss</th><th>What it estimates</th><th>Typical use</th></tr>
<tr><td>Squared, $(y-c)^2$</td><td>the mean</td><td>expected returns, anything you will add up</td></tr>
<tr><td>Absolute, $|y-c|$</td><td>the median</td><td>typical values, data with wild errors</td></tr>
<tr><td>Tilted absolute: $\tau$ per unit when $y>c$, $1-\tau$ when $y<c$</td><td>the $\tau$ quantile</td><td>{{value-at-risk}}</td></tr>
<tr><td>Log loss, for yes or no</td><td>the probability</td><td>defaults, up or down ({{logistic-regression}})</td></tr></table>
<p>For a trader the mean is usually the right target, because the profit of many trades is their sum. Robust losses are tempting when returns have fat tails. They steady the estimate, and they also change the question that is being answered.</p>

<h3>Why a low error on old data proves little</h3>
<p>The best rule is now defined, but through an expectation that nobody can calculate. We minimise the average over old examples in its place. What does the replacement cost? Fix a rule before looking at the data. Then $R_n(f)$ is a plain average of losses, and the {{law-of-large-numbers|law of large numbers}} takes it to $R(f)$. There is no illusion. The illusion starts when the rule is <em>chosen</em> because its empirical risk was low.</p>
<div class="thm"><p><b>Result: training error is optimistic.</b> Let $\hat f$ minimise $R_n$ over a family, and let $f^\circ$ be the member of the family with the lowest true risk. Then, averaged over samples,</p>$$E\big[R_n(\hat f)\big]\le R(f^\circ)\le E\big[R(\hat f)\big]$$</div>
<ol class="steps">
<li><p><b>Left side.</b> On every single sample $R_n(\hat f)\le R_n(f^\circ)$, because $\hat f$ is the winner on that sample. Take averages. $f^\circ$ does not depend on the sample, so $E[R_n(f^\circ)]=R(f^\circ)$.</p></li>
<li><p><b>Right side.</b> $f^\circ$ has the lowest true risk in the family, so $R(\hat f)\ge R(f^\circ)$ whatever $\hat f$ turned out to be.</p></li></ol>
<p>The old error sits below the best achievable error, the new error above it. {{bias-variance}} measured the gap for linear models: with $p$ fitted numbers, $n$ observations and noise variance $\sigma^2$, the expected new error is about $\sigma^2(1+\frac pn)$. This has a consequence that is brutal when patterns are weak. Measure $R^2$ against a forecast of zero. A perfect rule scores $R^2$. The rule you fit gives back the share $\frac pn$:</p>
$$\text{expected }R^2\text{ on new data}\;\approx\;R^2-(1-R^2)\,\frac pn$$
<p>To beat silence you need about $n>\frac{p}{R^2}$ observations. For a pattern of 1% and two fitted numbers, that is 200 months just to break even.</p>
<div class="eg"><p><b>The default chart.</b> The pattern has $R^2=1\%$. The rule is learned from $n=240$ months with two fitted numbers, so its expected $R^2$ on new data is $1\%-0.99\times\frac{2}{240}=0.18\%$ instead of 1%. The chance that even the sign of its slope is wrong is $N\big(-\sqrt{240\times0.01/0.99}\big)=N(-1.557)=6.0\%$.</p></div>
<p>The same comparison tells how rich the family should be. Split the distance to the best rule of all:</p>
$$R(\hat f)-R(f^*)=\underbrace{R(f^\circ)-R(f^*)}_{\text{the family is too poor}}+\underbrace{R(\hat f)-R(f^\circ)}_{\text{the data are too few}}$$
<p>A richer family lowers the first part and raises the second. If the first dominates the rule <b>underfits</b>, if the second dominates it <b>overfits</b>. With 240 months each extra fitted number costs about $\frac{0.99}{240}=0.41\%$ of explained variation. A curve in place of the line must add more than that, or it makes the forecast worse.</p>

<h3>Three piles of data</h3>
<p>To see which part dominates we need data that took no part in the choice. That gives each pile one job.</p>
<ol class="steps">
<li><p><b>Training set.</b> The rule is fitted here. Its error says nothing about the future.</p></li>
<li><p><b>Validation set.</b> You compare families and settings here: how many terms, how strong a penalty, how deep a tree. Because you pick the best, this error becomes optimistic too, only more slowly.</p></li>
<li><p><b>Test set.</b> Used once, at the end, for a single final rule. Only this number may be reported.</p></li></ol>
<p>How slowly does a validation set wear out? For losses between 0 and 1, Hoeffding’s inequality says that one average of $n$ independent losses misses its true value by more than $t$ with probability at most $2e^{-2nt^2}$. The chance that at least one of $M$ rules misses by more than $t$ is at most the sum, $2Me^{-2nt^2}$. Setting this equal to $\delta$ and solving for $t$:</p>
$$t=\sqrt{\frac{\ln(2M/\delta)}{2n}}$$
<p>With $M=1000$ rules, $n=250$ days and $\delta=5\%$ this is $\sqrt{\ln(40000)/500}=\sqrt{10.60/500}=0.146$. All 1,000 measured hit rates are guaranteed to be right only to within 14.6 points. A best hit rate of 58% then proves nothing. The number of tries enters through a logarithm, which is kind. The number of days enters through a square root, which is not. In time series the three piles must also respect the calendar: {{time-series-validation}}.</p>

<h3>Why finance is harder than cats and dogs</h3>
<p>All this holds for photographs as well as for returns. Finance adds four difficulties.</p>
<ul>
<li><b>Almost everything is noise.</b> A person can label a photograph correctly nearly every time. For monthly returns of single stocks, Gu, Kelly and Xiu report out-of-sample values of 0.33% to 0.40% for their best trees and neural networks. If more than a small part were predictable, someone would trade on it until it was gone.</li>
<li><b>Few independent examples.</b> The $t$-value of a pattern is about $\sqrt{nR^2/(1-R^2)}$. For $R^2=1\%$ a $t$-value of 2 needs 396 months, or 33 years. Many stocks help less than it seems, because they move together. An average over $N$ stocks whose noise has correlation $\rho$ is worth $\frac{N}{1+(N-1)\rho}$ independent ones. With $N=500$ and $\rho=0.3$ that is 3.3. Removing the common market move before learning is therefore half the work.</li>
<li><b>The rules change.</b> The distribution of $(x,y)$ was assumed fixed. Regulation, technology and other traders move it. A pattern can disappear because you found it.</li>
<li><b>No second history.</b> Another million photographs can be taken. Another twentieth century cannot.</li></ul>

<h3>Why 1% can still be worth a lot</h3>
<p>If at most a small part can be predicted, is it worth the trouble? Take an investor who chooses a position $w$ to maximise expected return minus a price for risk, $w\,m-\frac\gamma2w^2v$, where $m$ is the expected excess return, $v$ its variance and $\gamma$ the dislike of risk. The derivative $m-\gamma wv$ is zero at $w=\frac{m}{\gamma v}$.</p>
<ol class="steps">
<li><p><b>Without the signal.</b> $m=\mu$ and $v=\sigma^2$ always. The position is constant and earns on average $w\mu=\frac{\mu^2}{\gamma\sigma^2}=\frac{S^2}{\gamma}$, with $S=\mu/\sigma$ the Sharpe ratio per period.</p></li>
<li><p><b>With the signal.</b> $m(x)$ varies around $\mu$. The signal explains a share $R^2$ of the variance, so $\operatorname{Var}(m)=R^2\sigma^2$ and the risk that remains is $v=(1-R^2)\sigma^2$.</p></li>
<li><p><b>Average the profit.</b> It is $E\big[\frac{m^2}{\gamma v}\big]$. Since $E[m^2]=\mu^2+\operatorname{Var}(m)=\sigma^2(S^2+R^2)$, $$\text{expected excess return}=\frac{1}{\gamma}\cdot\frac{S^2+R^2}{1-R^2}$$</p></li></ol>
<div class="thm"><p><b>Result (Campbell and Thompson).</b> A small $R^2$ must be compared with $S^2$, not with 100%. The expected return is multiplied by $\frac{S^2+R^2}{S^2(1-R^2)}$.</p></div>
<div class="eg"><p><b>One market.</b> The yearly Sharpe ratio is 0.40, so per month $S^2=\frac{0.40^2}{12}=0.01333$. A signal explains $R^2=0.5\%$ of monthly returns. The multiplier is $\frac{0.01333+0.005}{0.01333\times0.995}=1.38$. With $\gamma=3$ the investor earned $\frac{0.01333}{3}=0.444\%$ a month without the signal, and earns $\frac{0.01833}{3\times0.995}=0.614\%$ with it. A pattern that no eye could see in a scatter plot raises the expected return by 38%, partly because more risk is taken when the odds are good.</p></div>
<p>A second lever is repetition. The correlation between forecast and outcome is $\sqrt{R^2}$, so $R^2=1\%$ is a correlation of 0.10. By the fundamental law in {{alpha-and-breadth}}, the yearly Sharpe ratio is about $\sqrt{R^2}\times\sqrt{\text{independent bets per year}}$.</p>
<div class="eg"><p><b>Many bets, the default chart.</b> $R^2=1\%$ and 25 independent bets a month, so 300 a year. The expected Sharpe ratio is $0.10\times\sqrt{300}=1.73$. The exact value on the page, 1.72, includes the small extra risk from positions that vary in size.</p></div>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Choosing a loss because the software offers it. If you train on absolute loss and then buy whatever has a positive forecast, you will like assets that usually rise a little and sometimes collapse. Selling insurance looks wonderful under this loss. Set “crashes in the noise” high on the chart to watch it happen.</p></div>
<div class="trap"><p><b>Common mistake.</b> Dismissing a model because its $R^2$ is 0.5%, or trusting one because its $R^2$ is 30%. In monthly return forecasting the first is realistic and the second is nearly always a leak: some feature already contained the answer.</p></div>
<div class="trap"><p><b>Common mistake.</b> Counting rows. Ten years of daily data on 500 stocks are more than a million rows. If the target is a yearly return and the stocks share one market, the number of independent lessons is closer to ten.</p></div>

<h3>Three answers</h3>
<p>The best rule is the one with the smallest average loss on cases it has never met, and the loss decides whether it aims at the mean, the median or something else. A rule that worked on old examples works on new ones only as far as it was not chosen for its luck: every fitted number costs about $\frac1n$, and data kept aside show the bill. And 1% is worth having. It is small next to 100% and large next to the squared Sharpe ratio, and used 300 times a year it gives a Sharpe ratio of about 1.7.</p>`,
ex:[
[String.raw`<p>Five past outcomes are $-9,-1,0,2,3$ (in percent). Which constant forecast minimises the average squared loss, and which the average absolute loss? Compute both losses for both forecasts.</p>`,
 String.raw`<p>The squared loss wants the mean: $\frac{-9-1+0+2+3}{5}=-1$. The absolute loss wants the median, the third value in order: $0$.</p><p>Squared loss at $-1$: $\frac{64+0+1+9+16}{5}=18$. At $0$: $\frac{81+1+0+4+9}{5}=19$. The difference is exactly $(\mu-c)^2=1$, as Result 1 says.</p><p>Absolute loss at $-1$: $\frac{8+0+1+3+4}{5}=3.2$. At $0$: $\frac{9+1+0+2+3}{5}=3.0$.</p><p>Each forecast wins under its own loss. “Which forecast is better?” has no answer until someone says what a mistake costs.</p>`],
[String.raw`<p>A risk manager sets aside capital $c$ against an uncertain loss $y$. Every unit too little costs 19, every unit too much costs 1. Which $c$ is best, in terms of the distribution of $y$?</p>`,
 String.raw`<p>Move $c$ up by a small $h$. If $y>c$ (probability $1-F(c)$) the shortage shrinks and we save $19h$. If $y<c$ (probability $F(c)$) the excess grows and we pay $h$. So the slope of the expected cost is $F(c)-19\big(1-F(c)\big)=20F(c)-19$.</p><p>It is negative while $F(c)<0.95$ and positive after. The minimum is at $F(c)=\frac{19}{20}=0.95$, the 95% quantile.</p><p>So the 95% {{value-at-risk|value at risk}} is what an honest forecaster reports when shortages are 19 times as expensive as excesses. Choosing a confidence level and choosing a loss function are the same decision. This is also how one trains a model to forecast value at risk: use this tilted loss instead of the squared one.</p>`],
[String.raw`<p>You regress monthly market returns on 10 signals plus nothing else (returns are measured from their mean). All ten together truly explain $R^2=2\%$. How many months do you need before the fitted model can be expected to beat a forecast of zero? What $R^2$ on new data do you expect after 60 years?</p>`,
 String.raw`<p>Set the expected $R^2$ on new data to zero: $R^2=(1-R^2)\frac pn$, so $n=\frac{p(1-R^2)}{R^2}=\frac{10\times0.98}{0.02}=490$ months, about 41 years.</p><p>After 60 years, $n=720$: $0.02-0.98\times\frac{10}{720}=0.02-0.0136=0.0064$. You keep 0.64% of the 2% that is there. Two thirds of the pattern is paid away as estimation error.</p><p>Two ways out: use fewer fitted numbers, or hold them back with a penalty, which is the subject of {{regularization}}. This arithmetic is the main reason why simple models survive in finance.</p>`],
[String.raw`<p>A colleague tests 200 rules on a validation set of 500 independent days. The best one has a hit rate of 56%. Use the bound of this chapter with $\delta=5\%$ to say what is guaranteed. Then estimate, with the normal distribution, what hit rate the best of 200 coin flippers would reach.</p>`,
 String.raw`<p>The bound: $t=\sqrt{\frac{\ln(2\times200/0.05)}{2\times500}}=\sqrt{\frac{\ln 8000}{1000}}=\sqrt{\frac{8.987}{1000}}=0.0948$. With 95% confidence, the true hit rate of every rule lies within 9.5 points of the measured one. For the winner that means at least $56-9.5=46.5\%$. It could be worthless.</p><p>The coin flippers: one hit rate has standard error $\sqrt{0.25/500}=2.24$ points. The best of 200 lies near the quantile $1-\frac1{200}$ of the normal distribution, which is $2.58$ standard errors. So expect about $50+2.58\times2.24=55.8\%$ from luck alone.</p><p>The colleague’s winner scored 56%. That is what 200 people without any skill would produce. The bound is cautious because it holds for every distribution, and the estimate shows that here it is not cautious for nothing.</p>`],
[String.raw`<p><b>Harder.</b> A market has a yearly Sharpe ratio of 0.5. A model predicts its monthly return with $R^2=1\%$. By what factor does the expected return of the mean-variance investor grow? Show that the same signal has a much bigger relative effect for an asset with $S=0$, and explain what the formula says about a hedge fund that removes the market from every position.</p>`,
 String.raw`<p>Per month $S^2=\frac{0.25}{12}=0.02083$. The factor is $\frac{0.02083+0.01}{0.02083\times0.99}=1.495$. The expected return grows by half.</p><p>With $S=0$ the investor without the signal holds nothing and earns nothing, so the ratio is infinite. The absolute numbers tell more: the expected return becomes $\frac{R^2}{\gamma(1-R^2)}$. With $\gamma=3$ this is $\frac{0.01}{2.97}=0.337\%$ a month, about 4% a year, from one asset that has no premium at all.</p><p>A fund that hedges out the market gives up $S^2$ and keeps only the $R^2$ part of the formula. In exchange its positions share no common factor, so it can run the same faint signal on hundreds of assets whose remaining noise is nearly independent. The contributions $R^2$ then add up over assets, while a market view can be used only once a month. That is why faint signals are traded across many stocks and why the market is removed first.</p>`]],
f:[['Learning as minimising average loss',String.raw`\hat f=\arg\min_{f}\frac1n\sum_{i=1}^nL\big(y_i,f(x_i)\big)`,'A family of rules, a price for mistakes, a search.'],
 ['What the loss estimates',String.raw`\arg\min_cE(y-c)^2=E[y],\qquad\arg\min_cE|y-c|=\text{median}(y)`,'With features the same holds for the conditional mean and median.'],
 ['What is left on new data',String.raw`R^2_{\text{new}}\approx R^2-(1-R^2)\frac pn`,String.raw`$p$ fitted numbers, $n$ independent observations, $R^2$ measured against a forecast of zero, family without bias.`],
 ['Worth of a small $R^2$',String.raw`\frac{\text{return with signal}}{\text{return without}}=\frac{S^2+R^2}{S^2(1-R^2)}`,String.raw`Mean-variance investor. $S$ is the Sharpe ratio per period, the same period as $R^2$.`],
 ['Worst gap over many rules',String.raw`t=\sqrt{\frac{\ln(2M/\delta)}{2n}}`,String.raw`Hoeffding with $M$ rules, losses in $[0,1]$, $n$ independent cases, confidence $1-\delta$.`]],
read:[['isl','Chapter 2, Statistical Learning','The best gentle introduction to the whole subject. Free from the authors.'],['campbell08','','Where the comparison of $R^2$ with the squared Sharpe ratio comes from, applied to the stock market.'],['gkx','','The reference study of machine learning for stock returns: 60 years, many methods, honest splits.'],['murphy','Chapter 5, Decision Theory','Losses, risks and what each one estimates, in more generality.']]});

Q.theory('gradient-descent',{needs:['learning-from-data','derivatives','eigenvalues','optimization'],
body:String.raw`
<h3>The question</h3>
<p>Learning means finding the settings with the smallest average loss. For {{linear-regression}} there is a formula. For logistic regression, neural networks and most other models there is none. With a million settings we cannot try them all either: ten values for each would already give $10^{1000000}$ combinations. What we can do cheaply is ask, at the place where we stand, which direction goes down. Is that enough to reach the bottom, and how fast?</p>

<h3>The loss as a landscape</h3>
<p>Collect the settings in a vector $w$. The loss $L(w)$ is a landscape above the space of settings. The <b>gradient</b> $\nabla L(w)$ is the vector of partial derivatives from {{derivatives}}. For least squares with $n$ examples in the rows of $X$,</p>
$$L(w)=\frac1{2n}\|y-Xw\|^2,\qquad\nabla L(w)=-\frac1nX^\top(y-Xw)$$
<p>The factor $\frac12$ only removes a 2 later. Each entry of the gradient is an average of residual times feature: it asks whether the current mistakes still move together with that feature.</p>

<h3>Which way is down?</h3>
<p>From the place where we stand we may move in any direction. The gradient picks the best one.</p>
<ol class="steps">
<li><p><b>Look at a tiny move.</b> For a small vector $d$ the {{taylor-series}} gives $L(w+d)\approx L(w)+\nabla L(w)^\top d$.</p></li>
<li><p><b>Compare directions fairly.</b> Allow all moves of the same length $\|d\|=h$. The dot product equals $\|\nabla L\|\,h\cos\theta$, where $\theta$ is the angle between the two vectors.</p></li>
<li><p><b>Make it as negative as possible.</b> The cosine is smallest, $-1$, when $d$ points exactly against the gradient. So the fastest way down is $-\nabla L$.</p></li></ol>
<div class="def"><p><b>Definition: gradient descent.</b> Start at some $w_0$ and repeat $$w_{t+1}=w_t-\eta\,\nabla L(w_t)$$ The number $\eta>0$ is the <b>step size</b> or <b>learning rate</b>.</p></div>
<p>“Fastest” is a local statement. It is true for an infinitely small step. Along a level ring the loss does not change, so the gradient stands at right angles to the ring. In a long valley that direction points at the opposite wall, hardly at the bottom.</p>

<h3>How long should a step be? One dimension</h3>
<p>The direction is settled and the length is open. Take $L(w)=\frac\lambda2(w-w^*)^2$. The number $\lambda$ is the curvature, the second derivative. The gradient is $\lambda(w-w^*)$, so the distance to the bottom, $e_t=w_t-w^*$, obeys</p>
$$e_{t+1}=e_t-\eta\lambda e_t=(1-\eta\lambda)\,e_t\qquad\Longrightarrow\qquad e_t=(1-\eta\lambda)^te_0$$
<table><tr><th>Step</th><th>Factor $1-\eta\lambda$</th><th>What happens</th></tr>
<tr><td>$0<\eta<\frac1\lambda$</td><td>between 0 and 1</td><td>creeps towards the bottom from one side</td></tr>
<tr><td>$\eta=\frac1\lambda$</td><td>0</td><td>lands on it in one step</td></tr>
<tr><td>$\frac1\lambda<\eta<\frac2\lambda$</td><td>between $-1$ and 0</td><td>jumps across, closer each time</td></tr>
<tr><td>$\eta>\frac2\lambda$</td><td>below $-1$</td><td>jumps across, further each time: explodes</td></tr></table>

<h3>Many dimensions: every direction has its own speed</h3>
<p>So with one setting there is a perfect step, one divided by the curvature. With several settings there are several curvatures. For least squares the loss is exactly quadratic. Its matrix of second derivatives, the <b>Hessian</b>, is $H=\frac1nX^\top X$, and with $e_t=w_t-w^*$ the gradient is $He_t$.</p>
<ol class="steps">
<li><p><b>Write the recursion.</b> $e_{t+1}=(I-\eta H)e_t$.</p></li>
<li><p><b>Use the eigenvectors.</b> $H$ is symmetric, so by {{eigenvalues}} it has perpendicular eigenvectors $v_i$ with eigenvalues $\lambda_i\ge0$. Write the starting error as $e_0=\sum_ic_iv_i$. Each eigenvector is only stretched: $(I-\eta H)v_i=(1-\eta\lambda_i)v_i$.</p></li>
<li><p><b>Repeat $t$ times.</b> $$e_t=\sum_i(1-\eta\lambda_i)^t\,c_i\,v_i,\qquad L(w_t)-L(w^*)=\frac12\sum_i\lambda_i(1-\eta\lambda_i)^{2t}c_i^2$$</p></li></ol>
<p>The problem has split into independent one-dimensional problems that share a single step size. That is the difficulty. The steepest direction forbids $\eta\ge2/\lambda_{\max}$. The flattest direction then has to live with a step that is far too small for it.</p>
<div class="thm"><p><b>Result.</b> The error in the worst direction shrinks per step by the factor $\max(|1-\eta\lambda_{\min}|,|1-\eta\lambda_{\max}|)$. The best step and the best factor are</p>$$\eta^*=\frac{2}{\lambda_{\min}+\lambda_{\max}},\qquad\frac{\kappa-1}{\kappa+1},\qquad\kappa=\frac{\lambda_{\max}}{\lambda_{\min}}$$</div>
<ol class="steps">
<li><p><b>Only the extremes matter.</b> As a function of $\lambda$, $|1-\eta\lambda|$ is a V. On an interval its largest value is at one of the ends.</p></li>
<li><p><b>Balance the two ends.</b> Growing $\eta$ lowers $1-\eta\lambda_{\min}$ and raises $\eta\lambda_{\max}-1$. The larger of the two is smallest when they are equal: $1-\eta\lambda_{\min}=\eta\lambda_{\max}-1$, which gives $\eta^*$.</p></li>
<li><p><b>Insert.</b> $1-\frac{2\lambda_{\min}}{\lambda_{\min}+\lambda_{\max}}=\frac{\lambda_{\max}-\lambda_{\min}}{\lambda_{\max}+\lambda_{\min}}$. Divide above and below by $\lambda_{\min}$.</p></li></ol>
<p>$\kappa$ is the <b>condition number</b>, the elongation of the valley. For large $\kappa$ the factor is about $1-\frac2\kappa$, so the number of steps grows in proportion to $\kappa$.</p>
<div class="eg"><p><b>The default chart.</b> The features are uncorrelated with standard deviations 1 and 3, so $\lambda=1$ and $9$, and $\kappa=9$. The largest stable step is $\frac29=0.222$. The slider at 0.9 gives $\eta=0.2$, which is $\frac{2}{1+9}$, the best step.</p>
<p>The start is $(-2,2)$ and the bottom $(1,1)$, so $e_0=(-3,1)$. The loss above the minimum is $\frac12(1\times9+9\times1)=9$.</p>
<p><b>Step 1.</b> The gradient is $(1\times(-3),\ 9\times1)=(-3,9)$. Move by $-0.2$ times that: $w_1=(-2+0.6,\ 2-1.8)=(-1.4,0.2)$. The error is now $(-2.4,-0.8)$. Both parts have 80% of their old size and the second has changed sign: that is the zigzag.</p>
<p><b>After 10 steps</b> both parts have shrunk by $0.8^{10}=0.107$, and the loss is $9\times0.8^{20}=0.104$. The chart shows the same number.</p></div>

<h3>Scale the features</h3>
<p>Before looking for a better method, ask what made the valley long. Often it is only the units. Suppose one feature is a price-to-book ratio with standard deviation 1 and another is company size in billions with standard deviation 100. With uncorrelated, centred features $H$ is diagonal and holds the variances: $1$ and $10{,}000$. Then $\kappa=10{,}000$ and each step leaves 99.98% of the error in the flat direction. Divide each feature by its standard deviation and all diagonal entries become 1. Without correlation $\kappa=1$ and one step of size 1 solves the problem. The regression has not changed. We changed the units, and with them the shape of the valley. In the default chart, with scaled features and $\eta=1$, the first step is $w_1=w_0-(w_0-w^*)=w^*$. Finished.</p>
<p>Correlation cannot be removed in this way. Two standardised features with correlation $\rho$ have eigenvalues $1+\rho$ and $1-\rho$, so $\kappa=\frac{1+|\rho|}{1-|\rho|}$. At $\rho=0.99$ this is 199. Nearly identical signals make both estimation and optimisation hard, for the same reason: the data say little about the difference between them.</p>

<h3>Momentum: let the steps remember</h3>
<p>In a zigzag, successive steps cancel across the valley and agree along it. Averaging them should help. Polyak’s idea keeps a share $\beta$ of the last step:</p>
$$v_{t+1}=\beta v_t-\eta\nabla L(w_t),\qquad w_{t+1}=w_t+v_{t+1}$$
<ol class="steps">
<li><p><b>One direction.</b> Since $v_t=w_t-w_{t-1}$, the error in a direction with curvature $\lambda$ satisfies $e_{t+1}=(1+\beta-\eta\lambda)e_t-\beta e_{t-1}$.</p></li>
<li><p><b>Try $e_t=z^t$.</b> This works when $z^2-(1+\beta-\eta\lambda)z+\beta=0$. The product of the two roots is $\beta$.</p></li>
<li><p><b>Complex roots.</b> If $(1+\beta-\eta\lambda)^2<4\beta$ the roots are a conjugate pair, so both have size $\sqrt\beta$. The error then shrinks by $\sqrt\beta$ per step, <em>whatever</em> $\lambda$ is.</p></li>
<li><p><b>Cover the whole range.</b> The condition reads $(1-\sqrt\beta)^2<\eta\lambda<(1+\sqrt\beta)^2$. Fit $\lambda_{\min}$ and $\lambda_{\max}$ on the two ends and divide: $\sqrt\kappa=\frac{1+\sqrt\beta}{1-\sqrt\beta}$, so the factor is $$\sqrt\beta=\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$$ (exactly at the ends there is a double root, which adds a factor $t$ but does not change the rate).</p></li></ol>
<p>The square root is a big prize:</p>
<table><tr><th>$\kappa$</th><th>Factor, plain</th><th>Steps to shrink the error 1,000 times</th><th>Factor, momentum</th><th>Steps</th></tr>
<tr><td>9</td><td>0.8000</td><td>31</td><td>0.500</td><td>10</td></tr>
<tr><td>100</td><td>0.9802</td><td>345</td><td>0.818</td><td>34</td></tr>
<tr><td>10,000</td><td>0.9998</td><td>34,539</td><td>0.980</td><td>345</td></tr></table>

<h3>A few examples at a time</h3>
<p>Momentum needs fewer steps. The other saving is to make each step cheaper. The full gradient reads all $n$ examples before it takes one step. <b>Stochastic gradient descent</b> draws a random batch of $b$ examples and uses the average of their gradients $g_i=\nabla L_i(w)$.</p>
<ul>
<li><b>It is right on average.</b> Each example is drawn with probability $\frac1n$, so $E[g]=\frac1n\sum g_i=\nabla L$.</li>
<li><b>Its noise falls with the batch.</b> The covariance of an average of $b$ independent draws is $\frac{1}{b}$ times that of one draw. Its size is only $\frac1{\sqrt b}$, so sixteen times the work buys a direction that is four times as precise. Early on, when any rough direction will do, small batches win easily.</li></ul>
<p>The noise does not vanish near the bottom. In one dimension $e_{t+1}=(1-\eta\lambda)e_t-\eta\xi_t$, with $\xi_t$ of variance $\frac{s^2}b$. When things have settled, the variance $V$ of the error repeats itself: $V=(1-\eta\lambda)^2V+\eta^2\frac{s^2}b$. Solve for it:</p>
$$V=\frac{\eta\,s^2}{b\,\lambda\,(2-\eta\lambda)}$$
<p>For small steps the cloud around the bottom has variance proportional to $\frac\eta b$. A smaller step or a bigger batch shrinks it. To arrive exactly, the step must fade: Robbins and Monro showed in 1951 that steps with $\sum\eta_t=\infty$ and $\sum\eta_t^2<\infty$, such as $\eta_t=\frac ct$, are enough under mild conditions. The first sum says that you can reach any distance, the second that the total noise stays finite.</p>

<h3>Adam: a step size for every weight</h3>
<p>Dividing each feature by its deviation works when the features are fixed before the training starts. Inside a neural network the scales change while the network learns. Adam gives every weight its own step size, estimated on the way. It keeps running averages of the gradient and of its square, for each weight separately:</p>
$$m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\qquad s_t=\beta_2s_{t-1}+(1-\beta_2)g_t^2$$
$$w_t=w_{t-1}-\alpha\,\frac{m_t/(1-\beta_1^t)}{\sqrt{s_t/(1-\beta_2^t)}+\epsilon}$$
<p>The divisions by $1-\beta^t$ repair the start. With $m_0=0$ and a constant gradient $g$, summing the geometric series gives $m_t=(1-\beta_1^t)g$, which is too small by exactly that factor. The ratio is mean over root mean square, so it lies near $\pm1$ when the gradient keeps its sign and near 0 when it only fluctuates. A weight moves by about $\alpha$ per step, whatever its units. That is automatic feature scaling with momentum. The authors suggest $\beta_1=0.9$, $\beta_2=0.999$ and $\alpha=0.001$ as starting values. Adam does not remove correlation between weights, because it looks at them one by one.</p>

<h3>When the landscape is not a bowl</h3>
<p>Everything so far used a loss with one bottom. Gradient descent stops where the gradient is zero, and it cannot tell which kind of place that is. If the loss is convex, as for least squares and {{logistic-regression}}, every such place is the lowest point ({{optimization}}). Otherwise it may be the bottom of a smaller valley, or a saddle, which goes down in one direction and up in another.</p>
<div class="eg"><p><b>Two valleys.</b> Take $L(w)=\frac{w^4}4-\frac{w^2}2+0.1w$ with gradient $w^3-w+0.1$ and $\eta=0.1$. A start at $w=2$ ends at $0.946$ with loss $-0.153$. A start at $w=-2$ ends at $-1.047$ with loss $-0.352$. Between them, at $w=0.101$, the gradient is zero as well, on top of the hill.</p></div>
<p>So for such models the start matters. In practice one trains from several random starts and compares them on validation data. The noise of small batches helps a little too, because it pushes the path off a saddle or a hilltop, where the exact gradient would leave it standing.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Computing the mean and the standard deviation for scaling on the full history. The test period has then helped to prepare the training data. Compute them on the training set and apply the same numbers to the rest.</p></div>
<div class="trap"><p><b>Common mistake.</b> Reading a flat loss curve as “converged”. It can mean that the step is too small, or that the flat directions have hardly moved. Raise the step size by a factor of three and watch.</p></div>
<div class="trap"><p><b>Common mistake.</b> Thinking that reaching the exact minimum matters. The minimum of the training loss is itself only an estimate. Beyond the point where the optimisation error is small against the sampling error, further steps fit noise. Stopping early is a form of {{regularization}}, as the last exercise shows.</p></div>

<h3>Is down enough?</h3>
<p>For a bowl, yes. With any step below $\frac2{\lambda_{\max}}$ the path reaches the bottom. How fast depends on the shape of the valley, measured by $\kappa$. For $\kappa=9$ the best step removes 20% of the error each time. For $\kappa=100$ a thousandfold improvement takes 345 steps. Scaling the features makes the valley rounder, momentum replaces $\kappa$ by its square root and needs 34 steps, and small batches make each step cheap. For a landscape with several valleys, down leads to a bottom, and which one depends on the start.</p>`,
ex:[
[String.raw`<p>Minimise $L(w)=2(w-3)^2$ from $w_0=0$. Do three steps with $\eta=0.1$, then with $\eta=0.25$, then with $\eta=0.6$. Explain the three behaviours.</p>`,
 String.raw`<p>The derivative is $4(w-3)$, so $\lambda=4$ and the error is multiplied by $1-4\eta$ each time. The start error is $-3$.</p><p>$\eta=0.1$: factor $0.6$. Errors $-1.8,-1.08,-0.648$, so $w=1.2,\ 1.92,\ 2.352$. Steady approach.</p><p>$\eta=0.25=\frac1\lambda$: factor 0. $w_1=3$ and the gradient is zero from then on.</p><p>$\eta=0.6$: factor $-1.4$. Errors $4.2,-5.88,8.232$, so $w=7.2,\ -2.88,\ 11.232$. Each jump lands higher on the other side. The limit is $\frac2\lambda=0.5$, and we are beyond it.</p>`],
[String.raw`<p>Two standardised signals have correlation 0.8. What is the condition number? What is the best factor per step for plain gradient descent, and with momentum? How many steps does each need to reduce the error by a factor of 100?</p>`,
 String.raw`<p>The eigenvalues are $1.8$ and $0.2$, so $\kappa=9$. This is the same valley as in the default chart, only turned by 45 degrees.</p><p>Plain: $\frac{9-1}{9+1}=0.8$. We need $0.8^t=0.01$, so $t=\frac{\ln100}{-\ln0.8}=\frac{4.605}{0.2231}=20.6$, thus 21 steps.</p><p>Momentum: $\frac{3-1}{3+1}=0.5$, and $t=\frac{4.605}{0.6931}=6.6$, thus about 7 steps (a few more because of the double root).</p><p>Scaling had already been done here. What remains is the difficulty from correlation, and momentum is a cheap answer to it.</p>`],
[String.raw`<p>Stochastic gradient descent in one dimension with $\lambda=1$, gradient noise of variance $s^2=4$ per example, batch 16 and $\eta=0.1$. How far from the bottom does it wander? You want to halve this distance. Compare the two ways to do it.</p>`,
 String.raw`<p>$V=\frac{\eta s^2}{b\lambda(2-\eta\lambda)}=\frac{0.1\times4}{16\times1.9}=0.01316$, so the typical distance is $\sqrt V=0.115$.</p><p>Halving the distance means a quarter of the variance. Either the batch grows from 16 to 64, which makes every step four times as expensive, or the step falls to about $0.026$: solving $\frac{4\eta}{16(2-\eta)}=0.00329$ gives $\eta=\frac{0.02632}{1.01316}=0.0260$. Then the error shrinks by 2.6% per step instead of 10%, so the approach takes about four times as many steps.</p><p>Both routes cost four times the computing. This is the usual exchange rate: precision grows with the square root of the work, in optimisation as in statistics.</p>`],
[String.raw`<p>Show that a step with $0<\eta<\frac2M$ always lowers the loss, for any smooth function whose curvature is at most $M$ in every direction. The function need not be a quadratic or convex.</p>`,
 String.raw`<p>Walk along the step: let $\phi(u)=L(w-u\,\eta g)$ for $0\le u\le1$, with $g=\nabla L(w)$. Then $\phi'(0)=-\eta\,g^\top g=-\eta\|g\|^2$, and the second derivative is the curvature in this direction times the squared length of the step, so $\phi''(u)\le M\eta^2\|g\|^2$.</p><p>Integrate twice: $\phi(1)\le\phi(0)+\phi'(0)+\frac12M\eta^2\|g\|^2$, that is $$L(w_{\text{new}})\le L(w)-\eta\Big(1-\frac{\eta M}{2}\Big)\|g\|^2$$</p><p>The bracket is positive exactly when $\eta<\frac2M$. So the loss falls at every step until the gradient is zero. The guarantee is about going down. It does not say that the place where the gradient vanishes is the lowest one. For that we need convexity, as in {{optimization}}.</p>`],
[String.raw`<p><b>Harder.</b> Start least squares at $w_0=0$ with step $\eta$ and stop after $t$ steps. Show that in the direction of an eigenvector with eigenvalue $\lambda$ the result equals the final answer times $1-(1-\eta\lambda)^t$. Ridge regression multiplies it by $\frac{\lambda}{\lambda+k}$. For $\eta=0.1$, $t=20$, find the $k$ that agrees for very small $\lambda$, and compare the two multipliers at $\lambda=0.1$ and $\lambda=2$.</p>`,
 String.raw`<p>The error after $t$ steps is $(1-\eta\lambda)^te_0$ and $e_0=0-w^*$. So $w_t=w^*+e_t=w^*\big(1-(1-\eta\lambda)^t\big)$ in this direction.</p><p>For small $\lambda$, $(1-\eta\lambda)^t\approx1-t\eta\lambda$, so the multiplier is about $t\eta\lambda$. Ridge gives about $\frac\lambda k$. They agree when $k=\frac1{t\eta}=\frac1{2}=0.5$.</p><p>At $\lambda=0.1$: stopping early gives $1-0.99^{20}=0.182$, ridge gives $\frac{0.1}{0.6}=0.167$. At $\lambda=2$: $1-0.8^{20}=0.988$ against $\frac{2}{2.5}=0.8$.</p><p>Both keep the directions that the data describe well and hold back the ones they describe badly. Early stopping is therefore a penalty in disguise, with strength $\frac{1}{t\eta}$. This explains why training a network for fewer steps can make it predict better, and why the number of steps must be chosen on validation data like any other setting.</p>`]],
f:[['Gradient descent',String.raw`w_{t+1}=w_t-\eta\nabla L(w_t)`,String.raw`Stable on a quadratic when $\eta<2/\lambda_{\max}$, the largest eigenvalue of the Hessian.`],
 ['Best step and rate on a quadratic',String.raw`\eta^*=\frac{2}{\lambda_{\min}+\lambda_{\max}},\qquad\text{factor}=\frac{\kappa-1}{\kappa+1}`,String.raw`$\kappa=\lambda_{\max}/\lambda_{\min}$, the condition number. With the best momentum the factor is $\frac{\sqrt\kappa-1}{\sqrt\kappa+1}$.`],
 ['Momentum',String.raw`v_{t+1}=\beta v_t-\eta\nabla L(w_t),\quad w_{t+1}=w_t+v_{t+1}`,String.raw`$\beta$ is the share of the last step that is kept.`],
 ['Wandering of stochastic descent',String.raw`V=\frac{\eta s^2}{b\lambda(2-\eta\lambda)}`,String.raw`Long-run variance around the minimum in a direction of curvature $\lambda$, batch size $b$, gradient noise $s^2$ per example.`],
 ['Adam',String.raw`w_t=w_{t-1}-\alpha\frac{\hat m_t}{\sqrt{\hat s_t}+\epsilon}`,String.raw`$\hat m_t$ and $\hat s_t$ are bias-corrected running averages of the gradient and of its square.`]],
read:[['goodfellow','Chapter 8, Optimization for Training Deep Models','Momentum, Adam and what changes when the landscape is not a bowl. Free online.'],['boyd','Chapter 9, Unconstrained minimization','Convergence proofs for convex functions, and Newton’s method, which removes the condition number.'],['polyak','','The origin of the momentum method.'],['adam','','A short and readable paper. The algorithm fits in a box on page 2.']]});

Q.theory('regularization',{needs:['gradient-descent','bias-variance','eigenvalues','bayesian-updating'],
body:String.raw`
<h3>The question</h3>
<p>You have eight signals for next month’s return, or eighty. Each has a story. Least squares will use them all, because each one lowers the error on the old data at least a little. {{learning-from-data}} showed the bill: with $p$ fitted numbers and $n$ months the forecast loses about $\frac pn$ of explained variation on new data. Dropping signals by hand is one answer, but which ones? Trying all $2^{80}$ subsets is impossible, and picking the best subset is itself a way to fit noise. <b>Regularisation</b> offers a smoother deal: keep every signal, and charge a price for every coefficient.</p>

<h3>A price for every coefficient</h3>
<p>Let $X$ hold $n$ rows of $p$ features, each centred and scaled to standard deviation 1, and let $y$ be the centred target. We minimise</p>
$$\frac1{2n}\|y-X\beta\|^2+\lambda\,\Omega(\beta),\qquad\lambda\ge0$$
<ul>
<li><b>Ridge:</b> $\Omega=\frac12\sum\beta_j^2$, the squares.</li>
<li><b>Lasso:</b> $\Omega=\sum|\beta_j|$, the absolute sizes.</li>
<li><b>Elastic net:</b> $\Omega=\alpha\sum|\beta_j|+\frac{1-\alpha}2\sum\beta_j^2$, a mixture.</li></ul>
<p>Books scale $\lambda$ in different ways, with or without the factors $n$ and 2. Before copying a value from anywhere, check which form it belongs to.</p>
<div class="def"><p><b>A price is the same as a budget.</b> Let $\hat\beta$ solve the problem with price $\lambda$ and call its penalty $t=\Omega(\hat\beta)$. Then $\hat\beta$ also has the smallest squared error among all $\beta$ with $\Omega(\beta)\le t$. Suppose some $\beta$ within the budget had a smaller error. Its penalty would be no larger, so its total would be smaller, and $\hat\beta$ would not have been the solution.</p></div>
<p>That is why the third chart can draw the problem as a shape. The amber region is the budget. The white rings are points of equal error. The solution is where the smallest possible ring touches the region.</p>

<h3>Ridge: shrink most where the data say least</h3>
<p>Begin with the squares, because there everything has a formula. {{bias-variance}} derived it and proved that some shrinkage always helps. In the present scaling, with $G=\frac1nX^\top X$ and $c=\frac1nX^\top y$,</p>
$$\hat\beta_\lambda=(G+\lambda I)^{-1}c$$
<p>What does it do when signals are correlated? Use the eigenvectors of $G$.</p>
<ol class="steps">
<li><p><b>Choose the natural axes.</b> $G$ is symmetric, so $G=VDV^\top$ with perpendicular unit eigenvectors in $V$ and eigenvalues $d_1\ge\dots\ge d_p\ge0$ on the diagonal of $D$. Because $VV^\top=I$, we have $G+\lambda I=V(D+\lambda I)V^\top$.</p></li>
<li><p><b>Invert.</b> $(G+\lambda I)^{-1}=V(D+\lambda I)^{-1}V^\top$, and a diagonal matrix is inverted entry by entry.</p></li>
<li><p><b>Compare with least squares.</b> There $c=G\hat\beta=VDV^\top\hat\beta$. Insert this: $$V^\top\hat\beta_\lambda=(D+\lambda I)^{-1}D\,V^\top\hat\beta\qquad\text{so in direction }j:\quad\frac{d_j}{d_j+\lambda}$$</p></li></ol>
<div class="thm"><p><b>Result.</b> Along the $j$-th principal direction of the features, ridge multiplies the least squares answer by $\frac{d_j}{d_j+\lambda}$. Directions with much variation are left almost alone. Directions with little variation are pressed towards zero.</p></div>
<p>The variance of the least squares estimate in direction $j$ is $\frac{\sigma^2}{nd_j}$. The weak directions are therefore exactly the ones where the estimate is mostly noise. The sum $\sum_j\frac{d_j}{d_j+\lambda}$ is called the <b>effective number of parameters</b>. It falls smoothly from $p$ to 0.</p>
<div class="eg"><p><b>Two versions of value.</b> Price-to-book and price-to-earnings have correlation 0.9, so $d_1=1.9$ (their sum) and $d_2=0.1$ (their difference). Least squares returns $3.0$ and $-2.5$: buy one, sell the other. The sum direction holds the average $\frac{3-2.5}2=0.25$, the difference direction holds $\frac{3+2.5}2=2.75$.</p>
<p>With $\lambda=0.1$ the factors are $\frac{1.9}{2.0}=0.95$ and $\frac{0.1}{0.2}=0.5$. The new coefficients are $0.2375\pm1.375$, or $1.61$ and $-1.14$. With $\lambda=1$ the factors are $0.655$ and $0.091$, and the coefficients become $0.164\pm0.250$, or $0.41$ and $-0.09$. The strange long-short bet between two near copies has almost gone, and the shared value effect has kept two thirds of its size. The effective number of parameters fell from 2 to $0.95+0.5=1.45$, and then to $0.75$.</p></div>

<h3>Lasso: why some coefficients become exactly zero</h3>
<p>Ridge shrinks every signal and removes none. After paying, eighty signals are still eighty signals, each to be collected, updated and explained. Charging for the absolute size does remove them. There is no formula for the general case, because $|\beta|$ has a corner at zero. When the features are uncorrelated, $G=I$, everything can be seen.</p>
<ol class="steps">
<li><p><b>Separate the coefficients.</b> With $G=I$ the least squares solution is $z=c$, and expanding the square gives $\frac1{2n}\|y-X\beta\|^2=\frac12\sum_j(\beta_j-z_j)^2+\text{constant}$. So each coefficient solves its own problem: minimise $\frac12(\beta-z)^2+\lambda|\beta|$.</p></li>
<li><p><b>Try a positive solution.</b> For $\beta>0$ the derivative is $\beta-z+\lambda$, zero at $\beta=z-\lambda$. This is positive only if $z>\lambda$.</p></li>
<li><p><b>Try a negative one.</b> For $\beta<0$ the derivative is $\beta-z-\lambda$, zero at $\beta=z+\lambda$, which is negative only if $z<-\lambda$.</p></li>
<li><p><b>Otherwise.</b> If $|z|\le\lambda$, the slope just right of zero is $-z+\lambda\ge0$ and the slope just left of it is $-z-\lambda\le0$. The function falls until zero and rises after it. The minimum is at the corner, $\beta=0$.</p></li></ol>
<div class="thm"><p><b>Result: soft thresholding.</b> For uncorrelated standardised features</p>$$\hat\beta_j=\operatorname{sign}(z_j)\,\max(|z_j|-\lambda,\,0)\ \ \text{(lasso)},\qquad\hat\beta_j=\frac{z_j}{1+\lambda}\ \ \text{(ridge)}$$</div>
<div class="eg"><p><b>Three uncorrelated signals</b> have least squares coefficients $1.2$, $-0.3$ and $0.1$. The price is $\lambda=0.25$.</p>
<table><tr><th></th><th>Signal 1</th><th>Signal 2</th><th>Signal 3</th></tr>
<tr><td>Least squares</td><td>1.200</td><td>$-0.300$</td><td>0.100</td></tr>
<tr><td>Ridge: divide by 1.25</td><td>0.960</td><td>$-0.240$</td><td>0.080</td></tr>
<tr><td>Lasso: subtract 0.25</td><td>0.950</td><td>$-0.050$</td><td>0</td></tr></table>
<p>The large coefficient is treated alike by both. They differ in what they do with small ones. Ridge takes the same percentage from everybody, lasso the same amount.</p></div>
<p>Why this difference? Look at the start. The first small amount of $\beta$ costs ridge almost nothing, because the slope of $\frac\lambda2\beta^2$ at zero is zero. So any trace of correlation is worth using. Lasso charges the full price $\lambda$ from the first cent. A signal must bring at least that much or stay out.</p>
<p>The same argument works with correlated features, one coordinate at a time. If all other coefficients are held fixed, $z_j$ is replaced by $\frac1nx_j^\top r_j$, the covariance of feature $j$ with what the others leave unexplained. Cycling through the coordinates with this rule is called coordinate descent. It is how the chart is computed. Two facts follow at once:</p>
<ul>
<li>A signal is out exactly when its covariance with the current residual is at most $\lambda$ in size.</li>
<li>If $\lambda\ge\max_j|c_j|$, everything is zero. That is where every lasso path starts.</li></ul>
<p>In the picture: a diamond has corners on the axes, and a ring that grows from outside usually hits a corner first. On an axis the other coefficient is zero. In many dimensions there are many more corners and edges, so many zeros at once.</p>

<h3>Elastic net: a compromise for twins</h3>
<p>Removing signals has a weakness of its own. Give lasso two identical signals. Only their sum matters for the error, and $|\beta_1|+|\beta_2|$ is the same for every split with equal signs. Lasso cannot decide, and with near copies the choice depends on noise. Squares are different: for a fixed sum, $\beta_1^2+\beta_2^2$ is smallest when both are equal. A little ridge therefore makes twins share the work. In the uncorrelated case the two effects simply follow each other:</p>
$$\hat\beta_j=\frac{\operatorname{sign}(z_j)\max(|z_j|-\alpha\lambda,\,0)}{1+(1-\alpha)\lambda}$$
<p>For the three signals above and $\alpha=\frac12$, subtract 0.125 and divide by 1.125. The result is $0.956$, $-0.156$ and $0$: still a selection, and gentler with the middle one.</p>

<h3>Many small effects or a few large ones?</h3>
<p>Which penalty forecasts better depends on a fact about the world that nobody tells you: how the truth is spread over the signals.</p>
<div class="eg"><p><b>Two worlds.</b> Ten uncorrelated signals, each estimated with standard error 1. In world A every true coefficient is 1. In world B one coefficient is $\sqrt{10}=3.16$ and nine are zero. The sum of squares is 10 in both. Least squares makes a total squared error of $10\times1=10$ in both.</p>
<p><b>Ridge</b> multiplies by $k$. Its error is $10k^2$ from noise and $(1-k)^2\times10$ from shrinking, lowest at $k=\frac12$, where it is $2.5+2.5=5$. Only the sum of squares enters, so ridge cannot tell the two worlds apart.</p>
<p><b>Lasso</b> at its best $\lambda$ makes an error of 7.0 in world A and 3.2 in world B. It wins when few signals matter and loses when all matter a little.</p></div>
<p>If you believe that return signals are many and weak, choose ridge or a mixture with a small $\alpha$. If you believe in a few strong ones, choose lasso. The data can choose $\alpha$ in the same way as they choose $\lambda$, below.</p>

<h3>What the price means: a belief about size</h3>
<p>So far $\lambda$ was simply given. A Bayesian can say where it comes from. Suppose that before seeing data you believe each coefficient is a draw from a normal distribution with mean 0 and variance $\tau^2$, and that the noise in $y$ is normal with variance $\sigma^2$.</p>
<ol class="steps">
<li><p><b>Multiply prior and likelihood</b> as in {{bayesian-updating}}: $$\text{posterior}\ \propto\ \exp\Big(-\frac{\|y-X\beta\|^2}{2\sigma^2}\Big)\exp\Big(-\frac{\|\beta\|^2}{2\tau^2}\Big)$$</p></li>
<li><p><b>Take minus the logarithm and multiply by $\frac{\sigma^2}n$.</b> Neither step moves the location of the peak. The result is $\frac{1}{2n}\|y-X\beta\|^2+\frac{\sigma^2}{n\tau^2}\cdot\frac12\|\beta\|^2$.</p></li></ol>
<div class="thm"><p><b>Result.</b> Ridge is the most probable $\beta$ under a normal prior, with $\lambda=\frac{\sigma^2}{n\tau^2}$. Lasso is the most probable $\beta$ under the prior density $\frac1{2s}e^{-|\beta|/s}$, with $\lambda=\frac{\sigma^2}{ns}$.</p></div>
<p>This gives a starting value from common sense. Say the $p$ signals are uncorrelated and together explain a share $R^2$ of the variance of $y$. Then $p\tau^2=R^2\operatorname{Var}(y)$ and $\sigma^2=(1-R^2)\operatorname{Var}(y)$, so</p>
$$\lambda=\frac{1-R^2}{R^2}\cdot\frac pn,\qquad\text{and every coefficient is multiplied by}\quad k=\frac{1}{1+\lambda}$$
<p>In this setting the expected $R^2$ on new data becomes $kR^2$ instead of $R^2-(1-R^2)\frac pn$. The first is never negative. With the right penalty, weak signals help a little on average and never cost anything.</p>
<p>Why $kR^2$? A coefficient with prior variance $\tau^2$ is estimated with error variance $\frac{\sigma^2}n$. The updated uncertainty is $\tau^2(1-k)$ with $k=\frac{\tau^2}{\tau^2+\sigma^2/n}$. Relative to forecasting zero, each signal therefore removes $\tau^2-\tau^2(1-k)=k\tau^2$ of variance.</p>
<div class="eg"><p><b>A price from common sense.</b> For the default chart $p=8$, $n=120$ and the true $R^2$ is $7.0\%$. If the signals were uncorrelated, $\lambda=\frac{0.93}{0.07}\cdot\frac8{120}=0.886$ and $k=0.530$. Expected on new data: $0.530\times7\%=3.7\%$ with ridge, against $7\%-93\%\times\frac8{120}=0.8\%$ with least squares.</p></div>

<h3>Choosing the price from the data</h3>
<p>A belief gives a starting value. Honest tests on the data refine it.</p>
<ol class="steps">
<li><p><b>Standardise</b> each feature with the mean and deviation of the training data, or a signal in small units will pay a different price. Never penalise the intercept.</p></li>
<li><p><b>Take a grid</b> of $\lambda$ on a logarithmic scale, from $\max_j|c_j|$ downwards.</p></li>
<li><p><b>Cross-validate</b> in blocks that respect time, as in {{time-series-validation}}, and average the error for each $\lambda$.</p></li>
<li><p><b>Lean to the simple side.</b> The error curve is flat around its minimum and noisy. A common rule takes the largest $\lambda$ whose error lies within one standard error of the best.</p></li>
<li><p><b>Fit once more</b> on all training data with that price, and only then touch the test set.</p></li></ol>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Reading a lasso model as a list of what is true. With correlated signals the selected set can change completely in the next sample. The forecast may be stable although the selection is not. Look at how often each signal is chosen over many resamples before telling a story about it.</p></div>
<div class="trap"><p><b>Common mistake.</b> Running an ordinary regression on the signals that lasso kept, and quoting its $t$-values. The signals were kept because they looked strong in this sample, so their $t$-values are inflated. Test them on data that played no part in the selection.</p></div>
<div class="trap"><p><b>Common mistake.</b> Using the shrunk coefficient as an estimate of the effect. It is deliberately too small. A penalty trades a wrong coefficient for a better forecast.</p></div>

<h3>Back to the eight signals</h3>
<p>All eight may stay on the list, as long as each pays for its place. Ridge charges by the square. It shrinks everything, and most where the data say least. Lasso charges by the size, and whatever brings less than $\lambda$ gets exactly zero. Elastic net does some of both. The right price rises with the noise and falls with more data or larger true effects, and cross-validation checks it. For eight signals and ten years of months, the expected share explained on new data went from 0.8% to 3.7%. The forecast is better. Which signals are real is still an open question.</p>`,
ex:[
[String.raw`<p>Four uncorrelated signals have least squares coefficients $0.9,\ -0.5,\ 0.2,\ -0.05$. Compute the lasso and the ridge solution for $\lambda=0.3$. For which $\lambda$ does lasso keep exactly one signal?</p>`,
 String.raw`<p>Lasso subtracts 0.3 from each size and stops at zero: $0.6,\ -0.2,\ 0,\ 0$.</p><p>Ridge divides by 1.3: $0.692,\ -0.385,\ 0.154,\ -0.038$. Nobody leaves.</p><p>A signal survives when its size exceeds $\lambda$. The largest is 0.9 and the second 0.5, so exactly one remains for $0.5\le\lambda<0.9$. At $\lambda\ge0.9$ the model is empty.</p>`],
[String.raw`<p>You believe that a typical signal moves next month’s return by 0.5% per standard deviation. The noise in monthly returns is 5% and you have 120 months. Which ridge penalty expresses this belief? What does it do to an uncorrelated signal with a least squares coefficient of 1.0%, and what would change with 1,200 months?</p>`,
 String.raw`<p>$\tau=0.5$ and $\sigma=5$ in percent, so $\lambda=\frac{\sigma^2}{n\tau^2}=\frac{25}{120\times0.25}=0.833$. The coefficient becomes $\frac{1.0}{1.833}=0.545\%$.</p><p>In words: the estimate has a standard error of $\frac{5}{\sqrt{120}}=0.456$, about as large as the range of coefficients you consider plausible. So prior and data get similar weight and the estimate is roughly halved.</p><p>With 1,200 months $\lambda=0.0833$ and the coefficient is $0.923\%$. The belief has not changed. Ten times the evidence simply outweighs it. Notice that the right $\lambda$ depends on $n$. A value tuned on ten years is too strong for a hundred.</p>`],
[String.raw`<p>Two signals are exact copies of each other, $x_1=x_2$, standardised. The covariance of each with $y$ is $c=1$. Find the ridge solution for $\lambda=0.5$ and describe all lasso solutions for $\lambda=0.5$. Why does least squares fail here?</p>`,
 String.raw`<p>The forecast is $(\beta_1+\beta_2)x$. With $s=\beta_1+\beta_2$ the error part is $\frac12s^2-s+\text{constant}$.</p><p><b>Least squares:</b> $s=1$, and any split will do, for example $\beta_1=1000$ and $\beta_2=-999$. The matrix $G$ has eigenvalues 2 and 0 and cannot be inverted.</p><p><b>Ridge:</b> for a given $s$ the sum of squares is smallest at $\beta_1=\beta_2=\frac s2$, where it equals $\frac{s^2}2$. Minimise $\frac12s^2-s+\frac{0.5}2\cdot\frac{s^2}2$: derivative $s-1+0.25s=0$, so $s=0.8$ and each coefficient is $0.4$. Check with the eigenvalue rule: the factor is $\frac{2}{2.5}=0.8$.</p><p><b>Lasso:</b> with equal signs the penalty is $0.5s$, so $s=1-0.5=0.5$. Every split with $\beta_1,\beta_2\ge0$ and $\beta_1+\beta_2=0.5$ is a solution. The forecast is unique and the coefficients are not. A report that says “lasso chose signal 1” reports a coin toss.</p>`],
[String.raw`<p>A hundred useless, uncorrelated signals are tested on 120 months with noise of 5%. How many survive lasso with $\lambda=0.9$? Which $\lambda$ would you need so that typically none survives? What happens at that price to a real signal with true coefficient 1.2?</p>`,
 String.raw`<p>The least squares coefficient of a useless signal is roughly normal with mean 0 and standard error $\frac{5}{\sqrt{120}}=0.456$. It survives if its size exceeds 0.9, which is $1.97$ standard errors: probability $0.0486$. Expect about 5 of the 100 to survive, each with a story ready to be told.</p><p>The largest of $p$ such numbers grows like $\sqrt{2\ln p}$ standard errors. With $p=100$ this is $3.03$, so $\lambda=3.03\times0.456=1.385$. The survival probability is now $0.0024$, or $0.24$ expected survivors in 100.</p><p>The real signal has an estimate around 1.2 with the same standard error. It exceeds 1.385 with probability $N\big(\frac{1.2-1.385}{0.456}\big)=N(-0.405)=34\%$. So the price that keeps the crowd out also stops the real signal in two samples of three, and if it gets in, its coefficient is cut to almost nothing.</p><p>No choice of $\lambda$ solves this. With ten years of data, a real effect of this size cannot be told apart from the best of a hundred accidents. The cure is more independent data or fewer candidates, chosen for reasons that exist before the data are seen.</p>`],
[String.raw`<p><b>Harder.</b> Show that ridge equals least squares on enlarged data: add $p$ artificial observations to the sample, one for each coefficient. What are they, and what do they say in words? Use this to argue why the solution is unique even when $p>n$.</p>`,
 String.raw`<p>Multiply the ridge objective by $2n$: $\|y-X\beta\|^2+n\lambda\|\beta\|^2$. The second term is a sum of squares too: $\sum_j(0-\sqrt{n\lambda}\,\beta_j)^2$. So the whole expression is the squared error for $$\begin{pmatrix}y\\0\end{pmatrix}\quad\text{on}\quad\begin{pmatrix}X\\\sqrt{n\lambda}\,I\end{pmatrix}$$</p><p>The $j$-th artificial observation has feature $j$ at the value $\sqrt{n\lambda}$, all other features at zero, and a return of exactly 0. In words: “I have already seen a case in which signal $j$ was strong, and nothing happened.” That is the prior belief, written as data.</p><p>Uniqueness: the enlarged matrix contains $\sqrt{n\lambda}\,I$, whose columns are independent. So the enlarged columns are independent for every $\lambda>0$, whatever $X$ looks like, and least squares with independent columns has exactly one solution. In direction $j$ the artificial data contribute information $\lambda$ next to the real information $d_j$, which is the factor $\frac{d_j}{d_j+\lambda}$ again.</p>`]],
f:[['Penalised least squares',String.raw`\min_\beta\frac1{2n}\|y-X\beta\|^2+\lambda\Big(\alpha\|\beta\|_1+\frac{1-\alpha}2\|\beta\|^2\Big)`,String.raw`$\alpha=0$ ridge, $\alpha=1$ lasso. Features standardised, intercept free.`],
 ['Ridge along principal directions',String.raw`\hat\beta_\lambda=(G+\lambda I)^{-1}c,\qquad\text{factor }\frac{d_j}{d_j+\lambda}`,String.raw`$G=\frac1nX^\top X$ with eigenvalues $d_j$, $c=\frac1nX^\top y$.`],
 ['Soft thresholding',String.raw`\hat\beta_j=\operatorname{sign}(z_j)\max(|z_j|-\lambda,0)`,String.raw`Lasso for uncorrelated features. $z_j$ is the least squares coefficient.`],
 ['Ridge as a prior',String.raw`\lambda=\frac{\sigma^2}{n\tau^2}=\frac{1-R^2}{R^2}\cdot\frac pn`,String.raw`Prior variance $\tau^2$ per coefficient. Second form: $p$ uncorrelated signals that together explain $R^2$.`]],
read:[['isl','Chapter 6, Linear Model Selection and Regularization','Ridge, lasso and cross-validation with the diamond picture. Free from the authors.'],['esl','Chapter 3, Linear Methods for Regression','The same material with proofs and with the algorithms.'],['tibshirani','','The original lasso paper, clear and well illustrated.'],['zou','','Why lasso stumbles over correlated signals, and the elastic net as the remedy.']]});

Q.theory('logistic-regression',{needs:['learning-from-data','gradient-descent','estimation','conditional-probability'],
body:String.raw`
<h3>The question</h3>
<p>A bank asks whether a borrower will default. A trader asks whether tomorrow is an up day. The target is no longer a number such as a return. It is one of two labels, coded $y=1$ for “it happened” and $y=0$ for “it did not”. We could run an ordinary regression on these zeros and ones. For a very safe company it would predict a default probability of minus 8%, and for a very weak one 130%. We need a model that speaks the language of probability. And we need to know what to <em>do</em> with a probability once we have it.</p>

<h3>From a line to a probability: odds and log-odds</h3>
<p>The line runs out of the range from 0 to 1. Instead of cutting it off, change the scale on which probability is measured. Let $p=P(y=1\mid x)$.</p>
<div class="def"><p><b>Definition.</b> The <b>odds</b> are $\frac{p}{1-p}$, the number of defaults per non-default. The <b>log-odds</b> or <b>logit</b> is $\ln\frac p{1-p}$.</p></div>
<table><tr><th>Probability</th><th>1%</th><th>10%</th><th>50%</th><th>80%</th><th>99%</th></tr>
<tr><td>Odds</td><td>0.0101</td><td>0.111</td><td>1</td><td>4</td><td>99</td></tr>
<tr><td>Log-odds</td><td>$-4.60$</td><td>$-2.20$</td><td>0</td><td>1.39</td><td>4.60</td></tr></table>
<p>A probability lives between 0 and 1. Odds live between 0 and infinity. Log-odds can be any number, positive or negative. A straight line can also be any number. So we let the straight line describe the log-odds:</p>
$$\ln\frac{p}{1-p}=\beta_0+\beta^\top x$$
<p>Solve for $p$. With $s=\beta_0+\beta^\top x$ we have $p=(1-p)e^s$, so $p(1+e^s)=e^s$ and</p>
$$p=\frac{e^s}{1+e^s}=\frac1{1+e^{-s}}$$
<p>This S-shaped function is the <b>logistic function</b> $\sigma(s)$. Its derivative has a neat form that we shall need: $\sigma'(s)=\frac{e^{-s}}{(1+e^{-s})^2}=\sigma(s)\big(1-\sigma(s)\big)$.</p>

<h3>What a coefficient says</h3>
<p>The slope $\beta_j$ now acts on log-odds, and nobody thinks in log-odds. Translate it twice.</p>
<ul>
<li><b>On the odds.</b> If $x_j$ rises by 1, the log-odds rise by $\beta_j$, so the odds are multiplied by $e^{\beta_j}$. This factor is the same for every firm.</li>
<li><b>On the probability.</b> The change depends on where you are: $\frac{\partial p}{\partial x_j}=\beta_j\,p(1-p)$. It is largest at $p=\frac12$, where it equals $\frac{\beta_j}4$. Ten more points of debt hardly matter for a very safe firm and matter a lot for a doubtful one.</li></ul>
<div class="eg"><p><b>The default chart.</b> At 50% debt the true probability is 10%, so the odds are $\frac{0.1}{0.9}=\frac19$. Every 10 points of debt double them, so $\beta=\ln2=0.693$ per 10 points.</p>
<p><b>At 70% debt</b> the odds are $\frac19\times2^2=\frac49$ and $p=\frac{4/9}{13/9}=\frac4{13}=30.8\%$. <b>At 30%</b> they are $\frac19\times\frac14=\frac1{36}$ and $p=\frac1{37}=2.7\%$. The same 20 points of debt add 21 percentage points on one side and remove 7 on the other.</p></div>

<h3>Why the log-odds should be a straight line</h3>
<p>Many curves stay between 0 and 1. This one is more than a convenient bend. Suppose that defaulters have debt levels with a normal distribution around $m_1$, survivors around $m_0$, both with variance $s^2$, and that a share $\pi$ of all firms default. {{conditional-probability|Bayes’ rule}} for odds says: odds after seeing $x$ = odds before × ratio of the two densities.</p>
<ol class="steps">
<li><p><b>Take logs.</b> $\ln\frac{p}{1-p}=\ln\frac{\pi}{1-\pi}-\frac{(x-m_1)^2}{2s^2}+\frac{(x-m_0)^2}{2s^2}$. The constants in front of the two densities are equal and cancel.</p></li>
<li><p><b>Expand the squares.</b> The terms $x^2$ cancel because the variances are equal. What remains is $$\Big[\ln\frac{\pi}{1-\pi}-\frac{m_1^2-m_0^2}{2s^2}\Big]+\frac{m_1-m_0}{s^2}\,x$$ which is a constant plus a slope times $x$.</p></li></ol>
<p>Evidence adds up in log-odds. Each feature contributes its own number of points, which is why credit scores are sums. Notice also where the base rate $\pi$ appears: only in the intercept. If the variances of the two groups differ, an $x^2$ remains and the model needs a squared term.</p>
<p>A second S-curve is in common use: $p=N(s)$, with the normal distribution function. That is the <b>probit</b> model. $N(s)$ and $\sigma(1.7s)$ differ by less than 0.01 everywhere, so the choice rarely changes a forecast. The logistic form has the simple reading in odds.</p>

<h3>Fitting: likelihood becomes cross-entropy</h3>
<p>The form is settled. The coefficients must come from old loans, of which we know only the labels and never the true probabilities. So choose the $\beta$ that makes the observed labels most probable.</p>
<ol class="steps">
<li><p><b>Probability of one label.</b> It is $p_i$ if $y_i=1$ and $1-p_i$ if $y_i=0$. Both cases in one formula: $p_i^{y_i}(1-p_i)^{1-y_i}$.</p></li>
<li><p><b>Probability of the whole sample.</b> For independent loans, multiply. This is the likelihood of {{estimation}}.</p></li>
<li><p><b>Take minus the log and divide by $n$.</b> Products become sums and maximising becomes minimising: $$L(\beta)=-\frac1n\sum_{i=1}^n\Big[y_i\ln p_i+(1-y_i)\ln(1-p_i)\Big]$$</p></li></ol>
<p>This loss is called <b>log loss</b> or <b>cross-entropy</b>. Its price list is severe. If the event happens, you pay $-\ln p$: nothing for having said 100%, 0.69 for 50%, 4.6 for 1%, and an infinite amount for having called it impossible.</p>
<div class="thm"><p><b>Result: the gradient.</b> With $x_i$ extended by a 1 for the intercept,</p>$$\nabla L(\beta)=\frac1n\sum_{i=1}^n(p_i-y_i)\,x_i=\frac1nX^\top(p-y)$$</div>
<ol class="steps">
<li><p><b>Rewrite one term.</b> $\ln p_i=s_i-\ln(1+e^{s_i})$ and $\ln(1-p_i)=-\ln(1+e^{s_i})$. So the loss of one loan is $\ln(1+e^{s_i})-y_is_i$.</p></li>
<li><p><b>Differentiate by $s_i$.</b> $\frac{e^{s_i}}{1+e^{s_i}}-y_i=p_i-y_i$.</p></li>
<li><p><b>Chain rule.</b> $s_i=\beta^\top x_i$ has gradient $x_i$ with respect to $\beta$.</p></li></ol>
<p>This is the gradient of ordinary regression, with $p$ in the place of $\hat y$. At the solution it is zero. For the intercept this says $\sum p_i=\sum y_i$: <b>the average predicted probability equals the observed share</b>. For every feature it says that the remaining errors are uncorrelated with that feature. In ordinary regression these conditions can be solved by a formula. Here $p$ depends on $\beta$ through the S-curve, so we have to search. Can a search get stuck?</p>
<div class="thm"><p><b>Result: one valley only.</b> The matrix of second derivatives is $\frac1nX^\top WX$, where $W$ is diagonal with entries $p_i(1-p_i)$. The log loss is convex.</p></div>
<ol class="steps">
<li><p><b>Differentiate again.</b> $\frac{\partial(p_i-y_i)}{\partial\beta}=p_i(1-p_i)x_i$, by the derivative of $\sigma$. So the second derivative of the sum is $\frac1n\sum p_i(1-p_i)\,x_ix_i^\top$.</p></li>
<li><p><b>Check the sign in any direction $v$.</b> $v^\top\big(\frac1nX^\top WX\big)v=\frac1n\sum p_i(1-p_i)(x_i^\top v)^2\ge0$, because every factor is at least zero. By {{optimization}} a function with this property has no false valleys.</p></li></ol>
<p>So {{gradient-descent}} finds the best answer from any start. Newton’s method, $\beta\leftarrow\beta-\text{(second derivatives)}^{-1}\nabla L$, needs only a handful of steps.</p>
<div class="eg"><p><b>Four loans by hand.</b> $x=1,2,3,4$ and $y=0,1,0,1$. Newton’s method gives $\beta_0=-2.270$ and $\beta_1=0.908$, so the odds multiply by $e^{0.908}=2.48$ per unit. The fitted probabilities are $0.204,\ 0.388,\ 0.612,\ 0.796$. Check the two conditions: they sum to $2.000$, the number of ones. And $\sum x_ip_i=0.204+0.777+1.835+3.185=6.00$, which equals $\sum x_iy_i=2+4$. No other pair of numbers satisfies both.</p></div>
<p>The squared error of the S-curve does not share this property. The third chart shows it flattening out far from the solution, where a search would get stuck.</p>
<p>The matrix of second derivatives also gives the error bars, because it is the curvature of {{estimation}}. The estimated covariance of $\hat\beta$ is $(X^\top WX)^{-1}$. In the default sample of 500 loans the slope is 0.593 with standard error 0.087. Their ratio, 6.8, is read like the $t$-value of {{linear-regression}}. The 95% range $0.593\pm1.96\times0.087$ becomes, after taking exponentials, an odds factor between 1.52 and 2.15. The true factor 2 lies inside.</p>
<p>A loan with $p$ near 0 or 1 contributes almost nothing to $W$. A sample of 10,000 loans with 30 defaults holds roughly as much information as its 30 defaults do.</p>

<h3>From a probability to a decision</h3>
<p>The model’s job ends with $p$. What should the bank do with a borrower at 12%? The decision needs prices. Say refusing a good borrower costs the missed profit $c_0$, and accepting a defaulter costs the loss $c_1$.</p>
<ol class="steps">
<li><p><b>Cost of refusing:</b> with probability $1-p$ the borrower was good, so $(1-p)c_0$.</p></li>
<li><p><b>Cost of lending:</b> $p\,c_1$.</p></li>
<li><p><b>Refuse when lending costs more:</b> $pc_1>(1-p)c_0$, which rearranges to $$p>\frac{c_0}{c_0+c_1}$$</p></li></ol>
<div class="thm"><p><b>Result.</b> The right threshold depends only on the ratio of the two costs. It is 50% only when both mistakes are equally expensive.</p></div>
<p>A fixed threshold for $p$ is a fixed value of the score $\beta_0+\beta^\top x$. So with several features the border between “lend” and “refuse” is a straight line or a plane. A change in prices shifts it without turning it.</p>
<div class="eg"><p><b>The decision.</b> A default costs 10 for every 1 earned on a good loan. The threshold is $\frac{1}{1+10}=9.1\%$, which means odds of $\frac1{10}$. Starting from $\frac19$ we need $2^k=0.9$, so $k=\frac{\ln0.9}{\ln2}=-0.152$ steps of 10 points: refuse above 48.5% debt. The borrower at 12% is refused. With the usual 50% threshold, odds of 1, $k=\log_29=3.17$ and the bank would lend up to 81.7%. With the debt levels of the chart the first rule earns 22.8 per 100 applications and the second loses 42.3, both calculated with the true probabilities.</p></div>

<h3>More than two outcomes</h3>
<p>So far there were two labels. With classes $1,\dots,K$ (down, flat, up) give each class its own score $s_k=\beta_k^\top x$ and let the odds between two classes be $e^{s_k-s_l}$. Probabilities that sum to 1 and have these odds are</p>
$$p_k=\frac{e^{s_k}}{\sum_{l=1}^Ke^{s_l}}$$
<p>This is the <b>softmax</b>. Adding the same number to all scores changes nothing, so one class can be given the score 0. With $K=2$ that leaves exactly the logistic function. The loss is $-\ln p_{\text{true class}}$. Its derivative with respect to $s_k$ is again “predicted minus observed”, $p_k-\mathbf 1\{y=k\}$, since $\frac{\partial}{\partial s_k}\ln\sum e^{s_l}=p_k$. The last layer of a neural network that classifies is this formula.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Judging a default model by the share of correct answers at a threshold of 50%. When 2% of firms default, “nobody defaults” is 98% correct and worthless. Better measures are the subject of {{judging-a-classifier}}.</p></div>
<div class="trap"><p><b>Common mistake.</b> Rebalancing the sample to half defaults and half survivors, and then using the probabilities as they come. The slopes survive this treatment, the intercept does not. Every probability is far too high until it is corrected (third exercise).</p></div>
<div class="trap"><p><b>Common mistake.</b> Ignoring exploding coefficients. If some combination of features separates the two groups perfectly, the likelihood keeps rising as the coefficients grow and no finite solution exists. Small samples with many features do this all the time. The remedy is a penalty as in {{regularization}}.</p></div>
<div class="trap"><p><b>Common mistake.</b> Predicting up or down when the size matters. A model that is right on many small days and wrong on the few large ones has good probabilities and loses money. Labels throw away the size of the move.</p></div>

<h3>Back to the bank</h3>
<p>The straight line that promised minus 8% now lives on the scale of log-odds, where every number is allowed, and the S-curve brings it back between 0 and 1. Each coefficient multiplies the odds by a fixed factor: 2 for every 10 points of debt. Maximum likelihood finds the coefficients, and the search has only one valley. The model then stops at the probability. Prices decide the rest. When a default costs ten times what a good loan earns, the bank refuses above 9.1%, and this one number separates a profit of 22.8 per 100 applications from a loss of 42.3.</p>`,
ex:[
[String.raw`<p>A firm has a default probability of 20%. The model has $\beta=0.7$ per 10 points of debt. What are its odds and log-odds? What is its probability after taking on 20 more points of debt? Compare with the shortcut $\beta p(1-p)$.</p>`,
 String.raw`<p>Odds: $\frac{0.2}{0.8}=0.25$. Log-odds: $\ln0.25=-1.386$.</p><p>Two steps of 10 points add $1.4$: the new log-odds are $0.014$, the odds $0.25\times e^{1.4}=1.014$, and $p=\frac{1.014}{2.014}=50.3\%$.</p><p>The shortcut gives a slope of $0.7\times0.2\times0.8=0.112$ per step, so $20\%+22.4\%=42.4\%$. It is a tangent line to the S-curve and misses its bend upwards. Use it for small changes only.</p>`],
[String.raw`<p>A bank earns a margin of 3% on a loan that is repaid and loses 45% of the amount when the borrower defaults. Above which default probability should it refuse? By how much would the answer change if competition cut the margin to 1%?</p>`,
 String.raw`<p>$c_0=3$ and $c_1=45$, so the threshold is $\frac{3}{48}=6.25\%$. Check: at $p=6.25\%$ the expected profit is $0.9375\times3-0.0625\times45=2.8125-2.8125=0$.</p><p>With a margin of 1%: $\frac{1}{46}=2.17\%$. The same model with the same probabilities now refuses everybody between 2.2% and 6.25%.</p><p>The model did not change and the decisions did. This is why the probability and the threshold should be kept apart. A model that was trained to say only yes or no would have to be trained again whenever the margin moves.</p>`],
[String.raw`<p>In reality 2% of firms default. To “help” the model, an analyst trains it on 500 defaulters and 500 survivors. It gives a firm a probability of 80%. What is the correct probability?</p>`,
 String.raw`<p>By Bayes’ rule, posterior odds = prior odds × evidence. The training sample has prior odds of 1, so the model’s odds, $\frac{0.8}{0.2}=4$, are the pure evidence of the features.</p><p>The real prior odds are $\frac{0.02}{0.98}=0.0204$. The correct odds are $4\times0.0204=0.0816$, and $p=\frac{0.0816}{1.0816}=7.5\%$.</p><p>In the formula, only the intercept is wrong. Add $\ln0.0204=-3.89$ to it and leave the slopes alone. A firm rated at 80% is in fact a firm with a risk of one in thirteen: four times the average, but far from a likely default.</p>`],
[String.raw`<p>A softmax model gives tomorrow’s scores $0.2$ for up, $0$ for flat, $-0.1$ for down. Compute the probabilities. The day turns out flat. What is the loss, and in which direction does each score move in the next gradient step?</p>`,
 String.raw`<p>$e^{0.2}=1.2214$, $e^0=1$, $e^{-0.1}=0.9048$, sum $3.1262$. Probabilities: $39.1\%$, $32.0\%$, $28.9\%$.</p><p>The loss is $-\ln0.320=1.14$. Pure guessing with one third each would cost $\ln3=1.10$, so on this day the model did slightly worse than silence.</p><p>The derivatives are “predicted minus observed”: $+0.391$ for up, $0.320-1=-0.680$ for flat, $+0.289$ for down. Gradient descent moves against them: the score of flat rises, the other two fall, the more confident one by more. The three derivatives add up to zero, since a common shift of all scores has no effect.</p>`],
[String.raw`<p><b>Harder.</b> In a sample every loan with $x>0$ defaulted and every loan with $x<0$ did not. Show that the log loss of the model $p=\sigma(bx)$ has no minimum. What happens when you add the penalty $\frac\lambda2b^2$? Show that a finite solution then exists, and find it for two loans, $x=1,y=1$ and $x=-1,y=0$, with $\lambda=0.1$.</p>`,
 String.raw`<p>For a default with $x>0$ the loss is $-\ln\sigma(bx)=\ln(1+e^{-b|x|})$. For a survivor with $x<0$ it is $-\ln(1-\sigma(bx))=\ln(1+e^{bx})=\ln(1+e^{-b|x|})$, the same form. So $L(b)=\frac1n\sum\ln(1+e^{-b|x_i|})$.</p><p>Every term falls as $b$ grows and tends to zero without reaching it. There is no best $b$: any candidate is beaten by a larger one. Software then stops at some huge number and prints it with a huge standard error.</p><p>With the penalty the function goes to infinity on both sides, because $\frac\lambda2b^2$ grows without limit. It is continuous, so it has a lowest point, and it is strictly convex, so there is only one.</p><p>For the two loans $L(b)=\ln(1+e^{-b})+0.05b^2$. The derivative is $-\frac{1}{1+e^{b}}+0.1b=0$, that is $b(1+e^b)=10$. Trial: $b=1.6$ gives $1.6\times5.953=9.52$, $b=1.65$ gives $1.65\times6.207=10.24$, and $b=1.633$ gives $9.99$. So $b\approx1.63$ and the model says $\sigma(1.63)=84\%$ for $x=1$.</p><p>Two loans cannot justify certainty, and the penalty says so. In the Bayesian reading it is the opinion that enormous effects are rare.</p>`]],
f:[['Logistic regression',String.raw`P(y=1\mid x)=\frac{1}{1+e^{-(\beta_0+\beta^\top x)}}`,String.raw`Log-odds are linear in $x$. One more unit of $x_j$ multiplies the odds by $e^{\beta_j}$.`],
 ['Log loss (cross-entropy)',String.raw`L=-\frac1n\sum_i\big[y_i\ln p_i+(1-y_i)\ln(1-p_i)\big]`,String.raw`Gradient $\frac1nX^\top(p-y)$, second derivatives $\frac1nX^\top WX$ with $W_{ii}=p_i(1-p_i)$. Convex.`],
 ['Softmax',String.raw`p_k=\frac{e^{s_k}}{\sum_le^{s_l}}`,'Several classes, one score each.'],
 ['Threshold with unequal costs',String.raw`\text{act when }p>\frac{c_0}{c_0+c_1}`,String.raw`$c_0$ is the cost of a false alarm, $c_1$ the cost of a missed event.`]],
read:[['isl','Chapter 4, Classification','Logistic regression from the start, with a credit default data set. Free from the authors.'],['murphy','Chapter 10, Logistic Regression','Gradients, Newton’s method and the multiclass case in full.'],['ohlson','','The study that brought this model to bankruptcy prediction.'],['shumway','','Why one observation per firm and year works better than one per firm.'],['elkan','','A clear paper on thresholds when mistakes have different prices.']]});

Q.theory('judging-a-classifier',{needs:['logistic-regression','conditional-probability','confidence-and-tests','sharpe-and-drawdown'],
body:String.raw`
<h3>The question</h3>
<p>Two reports lie on your desk. The first says: “Our default model is 87% accurate.” The second says: “Our trading model is right 53% of the time.” The first may be worthless, since a model that never predicts a default would be 90% accurate on the same firms. The second may be worth a fortune, or nothing, depending on costs. A single percentage cannot tell. We need measures that separate three things: how well the model <b>orders</b> the cases, where we put the <b>threshold</b>, and whether its <b>probabilities</b> can be believed.</p>

<h3>Four kinds of outcome</h3>
<p>Start with the default model and take its 87% apart. An <b>event</b> is the thing you look for, such as a default. The model gives each case a score $s$. You raise an alarm when $s>t$.</p>
<table><tr><th></th><th>Alarm</th><th>No alarm</th></tr>
<tr><td>Event</td><td>hit (true positive)</td><td>miss (false negative)</td></tr>
<tr><td>No event</td><td>false alarm (false positive)</td><td>correct silence (true negative)</td></tr></table>
<p>This table is called the <b>confusion matrix</b>. Everything else is a ratio of its cells.</p>
<ul>
<li><b>Recall</b>, or true positive rate: $\text{TPR}=P(\text{alarm}\mid\text{event})$. Of all events, how many were caught?</li>
<li><b>False positive rate</b>: $\text{FPR}=P(\text{alarm}\mid\text{no event})$. Its complement $1-\text{FPR}$ is called specificity.</li>
<li><b>Precision</b>: $P(\text{event}\mid\text{alarm})$. Of all alarms, how many were right?</li>
<li><b>Accuracy</b>: the share of all cases that were treated correctly.</li></ul>
<p>Recall and precision look alike and are different conditional probabilities. Mixing them up is the error of {{conditional-probability}} in a new dress.</p>

<h3>The base rate decides what an alarm is worth</h3>
<p>Let $\pi$ be the share of events. Among many cases, a share $\pi\,\text{TPR}$ are hits and a share $(1-\pi)\,\text{FPR}$ are false alarms. So by Bayes’ rule</p>
$$\text{precision}=\frac{\pi\,\text{TPR}}{\pi\,\text{TPR}+(1-\pi)\,\text{FPR}}$$
<p>TPR and FPR are properties of the model and the threshold. Precision also depends on the world in which you use it.</p>
<div class="eg"><p><b>The default chart.</b> $\pi=10\%$, and the threshold gives $\text{TPR}=29.2\%$ and $\text{FPR}=6.7\%$. Take 10,000 firms.</p>
<table><tr><th></th><th>Alarm</th><th>No alarm</th><th>Total</th></tr>
<tr><td>Default</td><td>292</td><td>708</td><td>1,000</td></tr>
<tr><td>No default</td><td>601</td><td>8,399</td><td>9,000</td></tr></table>
<p>Precision is $\frac{292}{893}=32.7\%$: two alarms in three are false. Accuracy is $\frac{292+8399}{10000}=86.9\%$, <em>below</em> the 90% of a model that never raises an alarm. Yet the model is useful. Among the flagged firms defaults are 3.3 times as frequent as in the whole group.</p>
<p>Now use the same model where only 1% default. Precision falls to $\frac{0.01\times0.292}{0.01\times0.292+0.99\times0.0668}=4.2\%$. With $\pi=50\%$ it would be $81.4\%$. Same model, same threshold.</p></div>

<h3>All thresholds at once: the ROC curve</h3>
<p>Those numbers belong to one threshold. To judge the model and not our choice of threshold, look at all of them. Lower the threshold and you catch more events and raise more false alarms. Plot TPR against FPR for every threshold. The result is the <b>ROC curve</b> (receiver operating characteristic, a name from radar engineering). It runs from $(0,0)$, never alarm, to $(1,1)$, always alarm. A model that guesses has $\text{TPR}=\text{FPR}$, the diagonal. The base rate appears nowhere, since both rates are measured inside their own group.</p>
<p>The area under this curve, the <b>AUC</b>, sums up the ordering in one number. It has a meaning that needs no curve at all.</p>
<div class="thm"><p><b>Result.</b> The AUC is the probability that a randomly chosen event gets a higher score than a randomly chosen non-event.</p></div>
<ol class="steps">
<li><p><b>Build the curve from a sample</b> with $n_1$ events and $n_0$ non-events. Sort all cases by score, highest first, and lower the threshold past one case at a time. Passing an event moves the point up by $\frac1{n_1}$. Passing a non-event moves it right by $\frac1{n_0}$.</p></li>
<li><p><b>Cut the area into columns.</b> Each step to the right belongs to one non-event and adds a column of width $\frac1{n_0}$. Its height is the TPR reached so far, that is, the number of events with a higher score than this non-event, divided by $n_1$.</p></li>
<li><p><b>Add the columns.</b> $$\text{AUC}=\frac{1}{n_0n_1}\sum_{\text{non-events}}\#\{\text{events that score higher}\}=\frac{\text{pairs in the right order}}{\text{all pairs}}$$ A tie moves the point diagonally and counts as half a pair.</p></li>
<li><p><b>Go to the limit.</b> With large samples the share of pairs becomes the probability.</p></li></ol>
<p>If the scores are normal, $N(d,1)$ for events and $N(0,1)$ for the rest, the difference $s_1-s_0$ is normal with mean $d$ and variance 2, so $\text{AUC}=N\big(\frac{d}{\sqrt2}\big)$. The chart uses this link. Its default AUC of 75% means $d=0.95$: defaulters score on average about one standard deviation higher. Banks often quote $2\,\text{AUC}-1$, here 50%, under the name accuracy ratio or Gini coefficient.</p>
<p>The AUC comes with an error bar like every estimate. Under pure guessing all orderings of the scores are equally likely, and the standard error is $\sqrt{\frac{n_0+n_1+1}{12\,n_0n_1}}$ (the variance of the Mann-Whitney rank test). For 200 firms with 20 defaults that is 0.068. A measured AUC of 60% is then only 1.5 standard errors from guessing.</p>
<p>For a rare event the ROC curve can flatter, because a small FPR of a huge group is still a large number of false alarms. Then plot precision against recall for every threshold. A model that guesses has precision $\pi$ at every recall, so here the base rate is the line to beat. One number that needs both to be high is their harmonic mean, $F_1=\frac{2\cdot\text{precision}\cdot\text{recall}}{\text{precision}+\text{recall}}$. At the default threshold it is $\frac{2\times0.327\times0.292}{0.327+0.292}=0.31$. It treats precision and recall as equally important. If you know the costs, use them.</p>

<h3>Are the probabilities honest?</h3>
<p>The AUC looks only at the order. Replace every probability by its square and the AUC does not move, although the probabilities are now wrong. If you price loans or size bets with them, their level matters. Two losses check it:</p>
$$\text{log loss}=-\frac1n\sum\big[y\ln q+(1-y)\ln(1-q)\big],\qquad\text{Brier score}=\frac1n\sum(q-y)^2$$
<div class="thm"><p><b>Result: both reward honesty.</b> If the true probability is $p$, the expected loss is smallest when you state $q=p$.</p></div>
<ol class="steps">
<li><p><b>Log loss.</b> The expectation is $-p\ln q-(1-p)\ln(1-q)$. Its derivative in $q$ is $-\frac pq+\frac{1-p}{1-q}=\frac{q-p}{q(1-q)}$: negative below $p$, positive above.</p></li>
<li><p><b>Brier.</b> $p(1-q)^2+(1-p)q^2=(q-p)^2+p(1-p)$. Multiply out both sides to verify. The first part is zero only at $q=p$.</p></li></ol>
<p>Losses with this property are called <b>proper</b>. Accuracy is not proper: with $p=0.6$ it is as happy with “99%” as with “60%”.</p>
<p>Group the cases by the stated probability $q$, and let $o(q)$ be the share of events in the group. The same algebra inside each group gives</p>
$$\text{Brier}=\underbrace{\text{average of }(q-o(q))^2}_{\text{dishonesty}}+\underbrace{\text{average of }o(q)\big(1-o(q)\big)}_{\text{lack of separation}}$$
<p>A model is <b>calibrated</b> if $o(q)=q$: of all days with a stated 70%, about 70% are up days. The first part can be repaired without a new model: plot $o$ against $q$ on validation data and use the curve to translate. The second part cannot. A forecaster who always quotes the base rate is perfectly calibrated and useless. You need both.</p>
<div class="eg"><p><b>Two groups of loans</b>, equally large. The model says 5% for the first, and 10% default. It says 40% for the second, and 30% default. Dishonesty: $\frac{0.05^2+0.10^2}2=0.00625$. Lack of separation: $\frac{0.1\times0.9+0.3\times0.7}2=0.150$. The Brier score is $0.156$. Quoting the base rate of 20% for everybody scores $0.2\times0.8=0.160$. After translating 5% into 10% and 40% into 30% the model scores $0.150$.</p></div>

<h3>What is a hit rate of 53% worth?</h3>
<p>The second report is still open. Its events are up days, which are not rare, and its mistakes are paid in money. Let a trade win $b$ with probability $h$ and lose 1 with probability $1-h$. Costs take $c$ per trade, measured in units of the average loss.</p>
<ol class="steps">
<li><p><b>Mean per trade:</b> $m=hb-(1-h)-c$.</p></li>
<li><p><b>Standard deviation:</b> the outcome takes two values that lie $1+b$ apart, so it is $(1+b)$ times a yes-or-no variable, with deviation $(1+b)\sqrt{h(1-h)}$.</p></li>
<li><p><b>One year:</b> with $N$ independent trades the mean grows with $N$ and the deviation with $\sqrt N$: $$\text{Sharpe}=\sqrt N\;\frac{hb-(1-h)-c}{(1+b)\sqrt{h(1-h)}}$$</p></li>
<li><p><b>Break-even:</b> $m=0$ at $h=\frac{1+c}{1+b}$.</p></li></ol>
<div class="eg"><p><b>The default trades.</b> $h=53\%$, $b=1$, one trade a day, $N=252$. Without costs $m=0.06$, the deviation is $2\sqrt{0.53\times0.47}=0.998$, and the Sharpe ratio is $\frac{0.06}{0.998}\sqrt{252}=0.95$. That is better than most stock markets. With costs of 3% of the average loss, half of the edge is gone: $\frac{0.03}{0.998}\times15.87=0.48$. At 6% nothing is left. If a typical daily move is 1%, a cost of 6% of it is 6 basis points.</p>
<table><tr><th>Hit rate</th><th>Win per 1 lost</th><th>Mean per trade</th><th>Sharpe, 252 trades, no costs</th></tr>
<tr><td>53%</td><td>1.0</td><td>0.060</td><td>0.95</td></tr>
<tr><td>40%</td><td>2.0</td><td>0.200</td><td>2.16</td></tr>
<tr><td>60%</td><td>0.6</td><td>$-0.040$</td><td>$-0.81$</td></tr></table>
<p>The hit rate alone says nothing. The trader who is wrong 60% of the time wins, and the one who is right 60% of the time loses.</p></div>
<p>How long until you know? The standard error of a hit rate is about $\frac{0.5}{\sqrt n}$. To place 53% two standard errors above 50% you need $n=\big(\frac{2\times0.5}{0.03}\big)^2=1{,}111$ trades, or 4.4 years of daily trading. That is the reason why a thin edge is only believable when it is used often.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Choosing the threshold on the test set and then reporting precision from the same test set. The threshold is a fitted parameter. Choose it on validation data, or calculate it from costs as in {{logistic-regression}}.</p></div>
<div class="trap"><p><b>Common mistake.</b> Celebrating a high AUC for a rare event. With $\pi=0.1\%$, a model with an impressive AUC of 95% can still produce fifty false alarms for each hit. Read the precision at the thresholds you could really use.</p></div>
<div class="trap"><p><b>Common mistake.</b> Averaging up days and down days as if they paid the same. A hit rate counts days, an account counts money. Weight each case by the size of the move before deciding whether the model is good.</p></div>

<h3>Back to the two reports</h3>
<p>The default model is 87% accurate, less than a model that never raises an alarm. It is useful all the same: it orders the firms with an AUC of 75%, and among those it flags defaults are 3.3 times as frequent as usual. Whether its probabilities can be used for prices is a separate question, answered by calibration. The trading model with 53% has a Sharpe ratio of 0.95 before costs, 0.48 with costs of 3% of the average loss and nothing at 6%, and it takes 1,111 trades to tell it from a coin. Neither percentage had told us any of this.</p>`,
ex:[
[String.raw`<p>Of 1,000 firms 40 default. A model flags 100 firms, and 28 of these default. Compute recall, false positive rate, precision and accuracy. How accurate is a model that flags nobody? Which of the two would you want?</p>`,
 String.raw`<p>Recall: $\frac{28}{40}=70\%$. False alarms: $100-28=72$ among 960 healthy firms, so $\text{FPR}=\frac{72}{960}=7.5\%$. Precision: $\frac{28}{100}=28\%$. Correct cases: $28+(960-72)=916$, so accuracy is $91.6\%$.</p><p>Flagging nobody is right for all 960 healthy firms: $96.0\%$.</p><p>By accuracy the empty model wins. By usefulness it cannot: checking 100 firms finds 28 of the 40 defaults, against 4 if the 100 had been drawn at random. The model is seven times better than chance at the job that matters. Accuracy treats a missed default and a needless check as equally bad, and nobody in the bank does.</p>`],
[String.raw`<p>Three events have scores $0.9,\ 0.6,\ 0.4$ and four non-events $0.7,\ 0.5,\ 0.3,\ 0.2$. Find the AUC by counting pairs, and again by drawing the staircase.</p>`,
 String.raw`<p>There are $3\times4=12$ pairs. The score 0.9 beats all 4 non-events, 0.6 beats 3 (all but 0.7), and 0.4 beats 2. Total 9, so $\text{AUC}=\frac9{12}=0.75$.</p><p>Staircase: sorted from the top the cases are event, non, event, non, event, non, non. The heights at the four steps to the right are $\frac13,\frac23,1,1$. Each column has width $\frac14$: area $=\frac14\big(\frac13+\frac23+1+1\big)=\frac34$.</p><p>Both give 0.75, as the proof promised. With so few cases the standard error under guessing is $\sqrt{\frac{8}{144}}=0.24$, so this result means very little.</p>`],
[String.raw`<p>Half of all days are up days. Forecaster A says 50% every day. Forecaster B says 90% on half of the days, of which 70% turn out up, and 10% on the other half, of which 30% turn out up. Compare the two by accuracy, Brier score and log loss. How would you repair B?</p>`,
 String.raw`<p><b>Accuracy</b> (predict the likelier side): A 50%, B 70%.</p><p><b>Brier:</b> A: $0.25$. B: with probability 0.7 the error is 0.1, with 0.3 it is 0.9: $0.7\times0.01+0.3\times0.81=0.25$. A tie.</p><p><b>Log loss:</b> A: $\ln2=0.693$. B: $-0.7\ln0.9-0.3\ln0.1=0.074+0.691=0.765$. B is worse than saying nothing.</p><p>B orders the days well and shouts. Split B’s Brier score: dishonesty $(0.9-0.7)^2=0.04$, lack of separation $0.7\times0.3=0.21$. Translating 90% into 70% and 10% into 30% removes the first part. Then the Brier score is 0.21 and the log loss $-0.7\ln0.7-0.3\ln0.3=0.611$, clearly better than A.</p><p>So calibrate on validation data before you use the probabilities. No new information was needed, only honesty about the old.</p>`],
[String.raw`<p>An options seller wins 85% of trades. The average win is 0.15 for every 1 lost on average. There are 100 trades a year. What are the mean, the Sharpe ratio and the break-even hit rate? After 20 wins in a row, how surprised should you be?</p>`,
 String.raw`<p>Mean: $0.85\times0.15-0.15=-0.0225$ per trade. Deviation: $1.15\sqrt{0.85\times0.15}=0.4106$. Sharpe: $\frac{-0.0225}{0.4106}\times10=-0.55$.</p><p>Break-even: $h=\frac1{1.15}=87.0\%$. The trader is two points short of it.</p><p>Twenty wins in a row have probability $0.85^{20}=3.9\%$ from any given start. Somewhere in three years of 100 trades each it occurs with probability 85%, and in five years with 96%. During the streak the account shows a smooth rise and no visible risk, while every trade loses money on average.</p><p>High hit rates with small wins are the hardest strategies to judge, because the losses that decide everything are rare. Insist on many losses in the sample before believing the average loss.</p>`],
[String.raw`<p><b>Harder.</b> A contract pays 1 if the event happens and costs $q$, the market’s probability. You believe $p>q$ and bet by the {{kelly-criterion}}. Show that your wealth is multiplied by $\frac pq$ if the event happens and by $\frac{1-p}{1-q}$ if not. Conclude that your long-run growth equals the market’s log loss minus yours. The market says 50% every day and the truth is 53%. What is the growth per bet if you say 53%, 55%, or 58%?</p>`,
 String.raw`<p>The stake $f$ of your wealth buys $\frac fq$ contracts. Win: $1-f+\frac fq$. Loss: $1-f$. The odds are $\frac{1-q}q$, so Kelly gives $f=p-\frac{(1-p)q}{1-q}=\frac{p-q}{1-q}$.</p><p>Loss: $1-f=\frac{1-p}{1-q}$. Win: $1+f\cdot\frac{1-q}{q}=1+\frac{p-q}{q}=\frac pq$. (If $p<q$, bet on the opposite event and the same two factors appear.)</p><p>The log of your growth on a case is $\ln p-\ln q$ when it happens and $\ln(1-p)-\ln(1-q)$ when not. The average over cases is exactly (log loss of the market) minus (log loss of your model).</p><p>With truth 53% and $q=0.5$: saying 53% gives $0.53\ln1.06+0.47\ln0.94=0.00180$ per bet. Saying 55% gives $0.53\ln1.10+0.47\ln0.90=0.00099$. Saying 58% gives $0.53\ln1.16+0.47\ln0.84=-0.00328$.</p><p>All three models have the same hit rate and the same ordering. The honest one grows by 57% over 250 bets, the slightly proud one by 28%, and the overconfident one loses more than half of its money. Log loss is money, for anyone who bets by the book.</p>`]],
f:[['Precision from the base rate',String.raw`\text{precision}=\frac{\pi\,\text{TPR}}{\pi\,\text{TPR}+(1-\pi)\,\text{FPR}}`,String.raw`$\pi$ share of events, TPR share of events caught, FPR share of non-events that trigger an alarm.`],
 ['Area under the ROC curve',String.raw`\text{AUC}=P(s_1>s_0),\qquad\text{s.e. under guessing}=\sqrt{\frac{n_0+n_1+1}{12n_0n_1}}`,String.raw`$s_1$ score of a random event, $s_0$ of a random non-event. For normal scores with distance $d$: $N(d/\sqrt2)$.`],
 ['F1 score',String.raw`F_1=\frac{2\cdot\text{precision}\cdot\text{recall}}{\text{precision}+\text{recall}}`,'Harmonic mean of precision and recall. It ignores the correct silences and weighs both mistakes alike.'],
 ['Brier score and its parts',String.raw`\overline{(q-y)^2}=\overline{(q-o(q))^2}+\overline{o(q)(1-o(q))}`,String.raw`$q$ stated probability, $o(q)$ observed share among cases with that $q$.`],
 ['Sharpe ratio of a hit rate',String.raw`\sqrt N\,\frac{hb-(1-h)-c}{(1+b)\sqrt{h(1-h)}}`,String.raw`Hit rate $h$, win $b$ per 1 lost, cost $c$ per trade, $N$ independent trades a year. Break-even $h=\frac{1+c}{1+b}$.`]],
read:[['fawcett','','The standard introduction to ROC curves, with the algorithms.'],['hanley','','The meaning of the area as a probability, and its standard error.'],['brier','','A two-page note by a weather forecaster that started the subject of honest probabilities.'],['gneiting','','The theory of scoring rules that reward honesty.'],['isl','Chapter 4, Classification','Confusion matrix, thresholds and ROC on credit data.']]});

Q.theory('time-series-validation',{needs:['learning-from-data','bias-variance','time-series','backtest-overfitting'],
body:String.raw`
<h3>The question</h3>
<p>You follow the textbook. You cut the data into five random parts, train on four, test on the fifth, and rotate. The model predicts the next month with a correlation of 0.70. You trade it and it knows nothing. What went wrong is not the model and not the software. The test broke its only promise: that the hidden data are new. In a time series almost nothing is new to somebody who has seen the days on both sides.</p>

<h3>When is the answer of a row decided?</h3>
<p>To see what is new we need dates. Let $r_t$ be the return of day $t$. A row of the data set belongs to one day $t$. It holds features $x_t$, known at the end of day $t$, and a target (also called label) that looks ahead $h$ days:</p>
$$y_t=r_{t+1}+r_{t+2}+\dots+r_{t+h}$$
<p>The row is <em>dated</em> $t$, but its answer is decided over the interval from $t+1$ to $t+h$. That interval is the key to everything on this page.</p>
<p>{{bias-variance}} explained why cross-validation is honest: the noise in the test answers is independent of the fitted model. So the question is how independent the answers of two rows are.</p>

<h3>How much do two neighbouring answers share?</h3>
<div class="thm"><p><b>Result.</b> If daily returns are independent with equal variance $\sigma^2$, then</p>$$\operatorname{Corr}(y_t,y_{t+k})=\frac{h-k}{h}\quad\text{for }k<h,\qquad 0\ \text{for }k\ge h$$</div>
<ol class="steps">
<li><p><b>Find the common days.</b> $y_t$ uses days $t+1,\dots,t+h$ and $y_{t+k}$ uses $t+k+1,\dots,t+k+h$. The days in both are $t+k+1,\dots,t+h$. There are $h-k$ of them.</p></li>
<li><p><b>Covariance.</b> Independent days contribute nothing across. Each common day contributes its variance: $\operatorname{Cov}=(h-k)\sigma^2$.</p></li>
<li><p><b>Divide.</b> Both targets have variance $h\sigma^2$.</p></li></ol>
<p>For 20 days ahead, tomorrow’s answer has correlation 0.95 with today’s, although the returns themselves are pure noise.</p>

<h3>Why shuffling leaks, in one calculation</h3>
<p>Shuffle into $K$ folds. Hide day $t$. Each neighbour is also hidden with probability about $q=\frac1K$, so the training set nearly always contains the day before or the day after. Let $D$ be the distance to the nearest training day. It exceeds $d$ only if all $2d$ days within distance $d$ are hidden as well, so $P(D>d)=q^{2d}$ and</p>
$$E[D]=\sum_{d\ge0}q^{2d}=\frac{1}{1-q^2}$$
<p>With $K=5$ this is $1.04$ days. A “model” that simply copies the answer of the nearest training day reaches an expected correlation of about $1-\frac{E[D]}{h}=1-\frac{1.04}{20}=0.95$ on noise.</p>
<p>A real model does not know the date. But it knows the features, and slow features give the date away. A valuation ratio, a yearly volatility or a macro series hardly moves overnight. Two rows with nearly equal features are nearly always neighbours in time. A flexible model such as a nearest-neighbour rule, a deep tree or a network can use this. A straight line with two coefficients can use it less. So the leak is largest for exactly those models that people buy for their flexibility.</p>
<p>The default chart shows such a model. It forecasts with the average answer of the ten most similar rows. The returns are pure noise, so the true score is 0. Over many simulated histories the shuffled test reports 0.70 on average.</p>

<h3>Purging: a rule for overlap</h3>
<p>The first repair is to stop shuffling. Cut time into five blocks and hide one whole block at a time. Neighbours now stay together, and the average score falls from 0.70 to 0.07. It is still not zero, because the rows at the edges of a block have neighbours on the other side. Let the test block hold the days $a$ to $b$. Its answers are decided on the days $a+1$ to $b+h$. A training row $j$ is decided on $j+1$ to $j+h$.</p>
<ol class="steps">
<li><p><b>When do two intervals overlap?</b> When each begins before the other ends: $j+1\le b+h$ and $a+1\le j+h$.</p></li>
<li><p><b>Solve for $j$.</b> The row must go if $a-h+1\le j\le b+h-1$.</p></li>
<li><p><b>Read the result.</b> Besides the test block itself, $h-1$ rows before it and $h-1$ rows after it are deleted from training. This is the <b>purge</b>.</p></li></ol>
<div class="def"><p><b>Embargo.</b> Also leave out a further $e$ rows after each test block. Reason: the features of those rows are often built from a trailing window that contains test days, and volatility spreads over weeks. López de Prado suggests about 1% of the sample as a small safety margin. Before the test block no embargo is needed, because information flows forward.</p></div>
<div class="eg"><p><b>The default chart, by hand.</b> 300 days, 5 folds of 60, $h=20$, embargo 5. Take the middle test block, days 121 to 180.</p>
<ul><li>Training rows before it must satisfy $j\le121-20=101$. Rows 102 to 120 are purged: 19 rows.</li>
<li>Training rows after it must satisfy $j\ge180+20=200$. Rows 181 to 199 are purged: 19 rows. The embargo removes 200 to 204.</li>
<li>Training set: $101+(300-204)=197$ rows of the 240 that ordinary cross-validation would use.</li></ul>
<p>The honest test costs 18% of the training data. It also makes clear how little there is: 300 days hold about $\frac{300}{20}=15$ answers that do not overlap. The standard error of a correlation from 15 independent cases is about $\frac1{\sqrt{15}}=0.26$. This is why the dots in the chart scatter so widely.</p></div>

<h3>Three honest designs</h3>
<p>The rule says which rows to delete around a test block. It does not say how to lay out the blocks. That depends on what you want to know.</p>
<p><b>Purged blocks.</b> Every row is tested once and most data are used for training. The model is sometimes trained on the future of the test period. That is legitimate for the question “does this pattern exist?” It is not a simulation of trading.</p>
<p><b>Walk forward.</b> Train on the past, test on the next period, move on. This answers the question “what would I have earned?” The training window can grow or roll. A growing window has less variance, a rolling one adapts faster. The last $h-1$ rows before each test period must still be purged, which is often forgotten. Its weaknesses: the early tests rest on little data, and there is only <em>one</em> path through history. With a single path you can improve the backtest by hand until it is lucky.</p>
<p>On the noise of the default chart both designs find what is there, which is nothing:</p>
<table><tr><th>Test</th><th>Average score</th><th>Truth</th></tr>
<tr><td>Shuffled</td><td>0.70</td><td>0</td></tr>
<tr><td>Five blocks in time order</td><td>0.07</td><td>0</td></tr>
<tr><td>Blocks with purge and embargo</td><td>0.00</td><td>0</td></tr>
<tr><td>Walk forward with purge</td><td>0.00</td><td>0</td></tr></table>
<p><b>Combinatorial purged cross-validation</b> answers the last weakness. Cut time into $N$ blocks and hide $k$ of them at once, in all possible ways, with purge and embargo at every edge.</p>
<ol class="steps">
<li><p><b>Number of tests:</b> $\binom Nk$ ways to choose the hidden blocks.</p></li>
<li><p><b>Number of block forecasts:</b> each test produces $k$, so $k\binom Nk$ in total. By symmetry each block receives $\frac kN\binom Nk$.</p></li>
<li><p><b>Number of complete histories:</b> one history needs one forecast for each block. So there are $$\varphi=\frac kN\binom Nk=\binom{N-1}{k-1}$$</p></li></ol>
<p>With $N=6$ and $k=2$: 15 tests and 5 complete out-of-sample histories. Instead of one Sharpe ratio you get five and can see their spread. The five are not independent, since they share the same days, so the spread is a lower limit for your uncertainty.</p>

<h3>Leaks that no split can repair</h3>
<p>So far the leak came through the answers. It can also come through the features, or through you, and then every one of these designs passes it on.</p>
<ul>
<li><b>Scaling with the future.</b> Standardising a feature with the mean of the whole history puts the future into every row. The effect is large even on pure noise. Take a random walk $x_0,\dots,x_T$ and buy whenever $x_t$ is below the average $\bar x$ of the whole sample. The next step $x_{t+1}-x_t$ is contained in each of the $T-t$ later values, so it enters $\bar x$ with weight $\frac{T-t}{T+1}$ and $$E\big[(\bar x-x_t)(x_{t+1}-x_t)\big]=\sigma^2\,\frac{T-t}{T+1}>0$$ In simulations of ten years of pure noise this rule earns an average yearly Sharpe ratio of 0.33, and it makes money in 91% of the histories.</li>
<li><b>Numbers that did not exist yet.</b> Earnings are published weeks after the quarter ends. Economic data are revised. Use the first published value and the date of publication.</li>
<li><b>Survivors only.</b> Today’s index members are the winners of the past. A test on them rewards buying whatever fell, since everything on the list came back.</li>
<li><b>Choosing features on all data.</b> Picking the 20 best of 1,000 signals by their correlation in the full sample, and cross-validating afterwards, tests nothing. Every choice that looks at $y$ belongs <em>inside</em> the training part of each fold.</li></ul>

<h3>The last pile, opened once</h3>
<p>All designs above lose their honesty when they are used to choose. If you try 50 settings and keep the best cross-validated one, its score is the maximum of 50 noisy numbers. {{backtest-overfitting}} calculates how large that is.</p>
<p>The first defence is to put the choice inside the test. For each outer test block, compare the 50 settings by a second, purged cross-validation that uses only the training rows of that block. Fit the winner on those rows and score it on the outer block. This is <b>nested cross-validation</b>. The outer score then judges the whole procedure, choice included. With five outer and five inner blocks it costs $5\times(5\times50+1)=1{,}255$ fits instead of 250.</p>
<p>The second defence covers the choices that no code records. Keep the most recent stretch of data, longer than $h$ days after everything else, in a drawer. Decide on one model. Write down what result would make you stop. Then open the drawer once. If you look, change something and look again, it has become training data, and no new drawer can be made except by waiting.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Trusting the default of the software. Many functions shuffle unless told otherwise, and a time-ordered splitter usually has no idea that your target looks 20 days ahead.</p></div>
<div class="trap"><p><b>Common mistake.</b> Forgetting the other stocks. In a panel, all stocks on the same day share the market move. If Tuesday’s row for one bank is in training and Tuesday’s row for another bank is in the test, the answer leaks sideways. Always split by date, for all assets together.</p></div>

<h3>Back to the 0.70</h3>
<p>The model had read the answers next door. A target over 20 days shares 95% of its content with the target of the next day, and slow features told the model which rows were neighbours. Whole blocks brought the score down to 0.07. Deleting every row whose interval touches the test block, plus a short embargo, brought it to 0.00. Nothing was lost on the way. You have learned for free what the market would have charged for. What remains is modest and true: 300 days hold about 15 separate answers, and each look at the last pile uses it up.</p>`,
ex:[
[String.raw`<p>You predict the return over the next 5 days. What is the correlation between the answers of Monday and Wednesday of the same week, if daily returns are independent? And between the answers of days that are one week (5 trading days) apart? What changes if you keep only every fifth row?</p>`,
 String.raw`<p>Monday to Wednesday is $k=2$, so $\frac{5-2}{5}=0.6$. The answers share three days.</p><p>Five trading days apart, $k=5=h$: no common day, correlation 0.</p><p>With every fifth row the targets do not overlap at all, and ordinary error bars and tests become valid. You keep only a fifth of the rows, but you lose much less than four fifths of the information, because the other rows were mostly repetitions. Many people keep all rows for fitting and use non-overlapping ones to check how sure they can be.</p>`],
[String.raw`<p>1,000 days, 5 blocks, target 10 days ahead, embargo of 1% of the sample. Which rows may be used to train when days 401 to 600 are the test block? How many are they, and how many would you have in a walk-forward test with the same test block?</p>`,
 String.raw`<p>Before: $j\le401-10=391$, so rows 1 to 391. After: $j\ge600+10=610$ from the purge, and the embargo of 10 rows moves this to 620. So rows 620 to 1000, which are 381.</p><p>Together $391+381=772$ rows, compared with 800 without purge and embargo. The cost is 3.5%.</p><p>Walk forward may use only the past: rows 1 to 391. That is half as much. The purge on the left side is needed in both designs: on day 401 the answers of days 392 to 400 were not yet known. A trader could not have trained on them either.</p>`],
[String.raw`<p>You cut ten years into $N=8$ blocks and hide $k=2$ at a time. How many tests do you run, how many complete histories do you get, and which share of the data trains each model (before purging)? Compare with $k=4$.</p>`,
 String.raw`<p>$\binom82=28$ tests. Histories: $\binom71=7$, or $\frac28\times28=7$. Training share: $\frac68=75\%$.</p><p>With $k=4$: $\binom84=70$ tests and $\binom73=35$ histories, each model trained on 50% of the data.</p><p>More hidden blocks give more histories, but each model learns from less, so it is weaker than the one you will finally use. The histories also overlap more, so 35 of them do not carry five times the information of 7. Small $k$, usually 2, is a sensible choice.</p>`],
[String.raw`<p>A team has a drawer with 5 years of untouched data. They open it ten times, each time with a different useless strategy, and report the best Sharpe ratio. What do you expect them to report? (The expected maximum of ten standard normal numbers is 1.54.)</p>`,
 String.raw`<p>For a strategy without skill the yearly Sharpe ratio measured over 5 years has standard error of about $\frac1{\sqrt5}=0.447$, as in {{backtest-overfitting}}.</p><p>The best of ten: $1.54\times0.447=0.69$.</p><p>A Sharpe ratio of 0.69 “on completely untouched data” sounds like a proof. It is what ten openings of the drawer produce from nothing. Had they opened it once, the expected value would have been 0. The honesty is in the number of openings, and only the team knows that number.</p>`],
[String.raw`<p><b>Harder.</b> Prove the formula $E\big[(\bar x-x_t)(x_{t+1}-x_t)\big]=\sigma^2\frac{T-t}{T+1}$ for a random walk with independent steps of mean zero and variance $\sigma^2$. Then explain why the rule “buy below the average <em>so far</em>” does not have this problem.</p>`,
 String.raw`<p>Write $x_s=\sum_{u=1}^sd_u$ with independent steps $d_u$ and $x_0=0$. The step in question is $d_{t+1}$.</p><p>$x_t$ contains only $d_1,\dots,d_t$, all independent of $d_{t+1}$ and with mean zero, so $E[x_td_{t+1}]=0$.</p><p>The average is $\bar x=\frac{1}{T+1}\sum_{s=0}^Tx_s$. The step $d_{t+1}$ is contained in $x_s$ exactly for $s\ge t+1$, which are $T-t$ of the $T+1$ values. All other steps are independent of it. So $E[\bar x\,d_{t+1}]=\frac{T-t}{T+1}E[d_{t+1}^2]=\sigma^2\frac{T-t}{T+1}$.</p><p>In words: if the next step is up, the whole later path is lifted, and with it the average. “Below the average” is partly the statement “it will rise”. The leak is strongest at the start of the sample, where nearly the whole average is still in the future.</p><p>The average so far, $\frac{1}{t+1}\sum_{s\le t}x_s$, contains only steps up to $t$. Its product with $d_{t+1}$ has expectation zero, and the rule earns nothing on a random walk, as it should. The two rules look the same in a sentence and differ in one word of code.</p>`]],
f:[['Overlap of two targets',String.raw`\operatorname{Corr}(y_t,y_{t+k})=\frac{h-k}{h}`,String.raw`Targets over $h$ periods, independent returns, $k<h$.`],
 ['Purge and embargo',String.raw`\text{train on }j\le a-h\ \text{ or }\ j\ge b+h+e`,String.raw`Test rows $a$ to $b$, target over the $h$ periods after each row, embargo $e$.`],
 ['Combinatorial purged cross-validation',String.raw`\binom Nk\text{ tests},\qquad\binom{N-1}{k-1}\text{ complete histories}`,String.raw`$N$ blocks, $k$ hidden at a time.`]],
read:[['lopez','Chapter 7, Cross-Validation in Finance, and chapter 12, Backtesting through Cross-Validation','The source of purging, embargo and the combinatorial method, with code.'],['bergmeir','','A systematic comparison of block designs for time series, by simulation and on real data.'],['isl','Chapter 5, Resampling Methods','Ordinary cross-validation, including the mistake of selecting features first.'],['bailey','','What to do with a result once many strategies have been tried.']]});

Q.theory('support-vector-machines',{needs:['logistic-regression','regularization','optimization','vectors-and-matrices'],
body:String.raw`
<h3>The question</h3>
<p>You have a list of stocks with two features each, and you know which ones beat the market afterwards. Suppose a straight line separates winners from losers. Then infinitely many lines do, and they disagree about the next stock. Which one deserves trust? Vapnik’s answer is geometric: choose the line that keeps the greatest distance from both groups, because it leaves the most room for small changes. This idea leads to three others that spread far beyond it: a loss that ignores easy cases, a solution that depends on a few points only, and a way to compute in huge spaces without ever going there.</p>

<h3>The widest street between two groups</h3>
<p>To choose the line with the most room we must first measure room. Code the groups as $y_i=+1$ and $y_i=-1$. A border is the set of points with $w^\top x+b=0$, and we predict the sign of $f(x)=w^\top x+b$.</p>
<ol class="steps">
<li><p><b>$w$ is perpendicular to the border.</b> For two points $u,v$ on it, $w^\top(u-v)=-b+b=0$.</p></li>
<li><p><b>Distance of a point.</b> Walk from the border point $x_0$ along the unit vector $\frac{w}{\|w\|}$ for a distance $r$ to reach $x$. Then $f(x)=w^\top\big(x_0+r\frac w{\|w\|}\big)+b=r\|w\|$. So $r=\frac{f(x)}{\|w\|}$, with a sign that tells the side.</p></li>
<li><p><b>Fix the scale.</b> $(w,b)$ and $(5w,5b)$ describe the same border. We remove this freedom by demanding $y_if(x_i)=1$ for the closest points. Their distance is then $\frac1{\|w\|}$, and the empty street between the groups has width $\frac{2}{\|w\|}$.</p></li></ol>
<div class="def"><p><b>The maximum margin problem.</b> The widest street is the shortest $w$:</p>$$\min_{w,b}\ \tfrac12\|w\|^2\quad\text{subject to}\quad y_i(w^\top x_i+b)\ge1\ \text{ for all }i$$</div>
<p>A bowl-shaped goal with linear conditions: one valley, no false answers. $\frac12\|w\|^2$ is also exactly the ridge penalty of {{regularization}}. A wide street and small coefficients are the same wish.</p>
<div class="eg"><p><b>Three stocks, solved by hand.</b> Winners at $(3,1)$ and $(3,-1)$, a loser at $(1,0)$. By symmetry the border is vertical, halfway between $x_1=1$ and $x_1=3$: $w=(1,0)$, $b=-2$. Check: $f=1,1,-1$. All three lie on the edge, and the street is $\frac{2}{1}=2$ wide.</p></div>

<h3>The dual problem: only the kerb counts</h3>
<p>Three stocks can be solved by looking. For many we need the conditions of an optimum, and they reveal which points matter. Use a multiplier for every condition, as in {{optimization}}. With $\alpha_i\ge0$,</p>
$$\mathcal L=\tfrac12\|w\|^2-\sum_i\alpha_i\big[y_i(w^\top x_i+b)-1\big]$$
<ol class="steps">
<li><p><b>Derivative in $w$ equal to zero:</b> $w=\sum_i\alpha_iy_ix_i$. The border direction is a weighted sum of the data points.</p></li>
<li><p><b>Derivative in $b$ equal to zero:</b> $\sum_i\alpha_iy_i=0$. Both groups pull with the same total force.</p></li>
<li><p><b>Insert both.</b> The term with $b$ vanishes. $\frac12\|w\|^2-w^\top\sum\alpha_iy_ix_i=-\frac12\|w\|^2$. What remains is to maximise $$\sum_i\alpha_i-\frac12\sum_{i,j}\alpha_i\alpha_jy_iy_j\,x_i^\top x_j,\qquad\alpha_i\ge0,\ \sum_i\alpha_iy_i=0$$</p></li>
<li><p><b>Which multipliers are positive?</b> At the solution, a condition that holds with room to spare has multiplier zero: $\alpha_i\big[y_if(x_i)-1\big]=0$. So $\alpha_i>0$ is possible only for points exactly on the edge of the street.</p></li></ol>
<div class="thm"><p><b>Result.</b> The border depends only on the points with $\alpha_i>0$, the <b>support vectors</b>. Every other point can be moved (without crossing the edge) or deleted, and nothing changes. New points are classified by</p>$$f(x)=\sum_i\alpha_iy_i\,x_i^\top x+b$$</div>
<div class="eg"><p><b>The three stocks again.</b> Multipliers: the two winners share by symmetry, $\alpha_1=\alpha_2=a$, and $\sum\alpha_iy_i=0$ gives $\alpha_3=2a$. The first coordinate of $w=\sum\alpha_iy_ix_i$ is $3a+3a-2a=4a=1$, so $a=\frac14$ and $\alpha_3=\frac12$. The second coordinate is $a-a=0$. Correct.</p>
<p>Check the value: $\sum\alpha_i-\frac12\|w\|^2=1-\frac12=\frac12$, equal to $\frac12\|w\|^2$. Both problems agree, as they must.</p></div>
<p>Look at where the data appear: only in products $x_i^\top x_j$. The kernel trick below rests on this.</p>

<h3>When the groups overlap: slack and the hinge</h3>
<p>So far a clean line had to exist. Real groups overlap and no street is empty. Allow each point a violation $\xi_i\ge0$ and charge $C$ for each unit:</p>
$$\min_{w,b,\xi}\ \tfrac12\|w\|^2+C\sum_i\xi_i\quad\text{subject to}\quad y_if(x_i)\ge1-\xi_i,\ \ \xi_i\ge0$$
<p>For a given border nobody pays more than necessary, so $\xi_i=\max(0,1-y_if(x_i))$. Insert this and the conditions disappear:</p>
$$\min_{w,b}\ \tfrac12\|w\|^2+C\sum_i\max\big(0,1-y_if(x_i)\big)$$
<p>The second term is the <b>hinge loss</b>. The support vector machine is therefore a penalised classifier like those of the last chapters, with another loss. Divide by $nC$ and you see a ridge penalty with $\lambda=\frac{1}{nC}$. A large $C$ is a weak penalty. In the default chart, $C=1$ gives a street 0.81 wide with 24 support vectors among 80 stocks. With $C=100$ the street narrows to 0.44, with $C=0.05$ it widens to 2.01.</p>
<table><tr><th>Margin $m=yf(x)$</th><th>Hinge $\max(0,1-m)$</th><th>Log loss $\ln(1+e^{-m})$</th></tr>
<tr><td>3 (far on the right side)</td><td>0</td><td>0.049</td></tr>
<tr><td>1 (edge of the street)</td><td>0</td><td>0.313</td></tr>
<tr><td>0 (on the border)</td><td>1</td><td>0.693</td></tr>
<tr><td>$-2$ (clearly wrong)</td><td>3</td><td>2.127</td></tr></table>
<p>Both grow like a straight line for bad mistakes. They differ on the right: the hinge is exactly zero from 1 on, so easy points have no influence at all. {{logistic-regression}} always listens a little to everybody, and in return it delivers probabilities. In the dual the only change is an upper limit, $0\le\alpha_i\le C$. Points with $\alpha_i=C$ are the ones inside the street or on the wrong side.</p>

<h3>The kernel trick</h3>
<p>Slack forgives points on the wrong side of a line. It does not help when a line is the wrong shape. A ring cannot be separated by a line in the plane. It can be separated in a richer space. Send each point $(x_1,x_2)$ to</p>
$$\phi(x)=\big(x_1^2,\ \sqrt2\,x_1x_2,\ x_2^2\big)$$
<p>In this space the circle $x_1^2+x_2^2=r^2$ is the flat plane “first plus third coordinate equals $r^2$”. We could compute $\phi$ for all points. The surprise is that we need not. The method uses only products, and</p>
$$\phi(x)^\top\phi(z)=x_1^2z_1^2+2x_1x_2z_1z_2+x_2^2z_2^2=(x_1z_1+x_2z_2)^2=(x^\top z)^2$$
<p>The product in three dimensions costs one product in two dimensions and a square.</p>
<div class="def"><p><b>Definition.</b> A <b>kernel</b> is a function $k(x,z)$ that equals $\phi(x)^\top\phi(z)$ for some map $\phi$. Replace every $x_i^\top x_j$ in the dual by $k(x_i,x_j)$ and the machine works in the space of $\phi$.</p></div>
<ul>
<li>$k(x,z)=(1+x^\top z)^2$ contains all products up to degree 2, including the plain features. This is the “quadratic” setting of the chart.</li>
<li>$k(x,z)=e^{-\gamma\|x-z\|^2}$ is the Gaussian kernel, the “flexible” setting. In one dimension $e^{-\gamma(x-z)^2}=e^{-\gamma x^2}e^{-\gamma z^2}e^{2\gamma xz}$, and the series $e^{2\gamma xz}=\sum_k\frac{(2\gamma)^k}{k!}x^kz^k$ is an infinite sum of products. So $\phi$ has infinitely many coordinates, $e^{-\gamma x^2}\sqrt{\frac{(2\gamma)^k}{k!}}\,x^k$. We calculate in an infinite space with one exponential.</li></ul>
<p>Not every function is a kernel. For any numbers $c_i$ we need $\sum_{i,j}c_ic_jk(x_i,x_j)=\big\|\sum_ic_i\phi(x_i)\big\|^2\ge0$. The table of all $k(x_i,x_j)$ must be positive semidefinite, like a covariance matrix. This condition is also sufficient (Mercer’s theorem gives the general statement).</p>
<p>With the Gaussian kernel $f(x)=\sum\alpha_iy_ie^{-\gamma\|x-x_i\|^2}+b$ has a simple reading. Each support vector votes for its own group, and its vote fades with distance. $\gamma$ sets how fast.</p>
<div class="eg"><p><b>A kernel, solved by hand.</b> One feature: a winner at $x=0$, losers at $x=-2$ and $x=2$. No single cut separates them. With $k(x,z)=(xz)^2$ the hidden map is $\phi(x)=x^2$, and the points become $0$ and $4$. The widest gap has its middle at $x^2=2$. So $f=1-\frac{x^2}2$: at 0 it is $+1$, at $\pm2$ it is $-1$. In the original feature the border consists of two cuts, at $x=\pm\sqrt2=\pm1.41$. “Beats the market when the signal is moderate” has become a linear rule.</p></div>
<p>On the chart, choose the ring. The straight border is wrong for about 45% of new stocks. With the quadratic kernel the error falls to 14%, and the rest is mostly the noise that was built in.</p>

<h3>How it is used, and where it goes wrong</h3>
<ul>
<li><b>Standardise</b> the features first. The width of a street has no meaning when one axis is in dollars and the other in percent.</li>
<li><b>Choose $C$ and $\gamma$</b> together, on a logarithmic grid, with the honest splits of {{time-series-validation}}.</li>
<li><b>Good fit:</b> a few hundred to some ten thousand cases, clean labels, more features than cases, for example text of company reports.</li>
<li><b>Poor fit:</b> very noisy labels, millions of rows (the table of kernels has $n^2$ entries), a need for probabilities or for an explanation. For forecasting returns, penalised regression and trees are used far more often.</li>
<li><b>More than two classes.</b> Train one machine for each class against the rest and take the class with the largest $f(x)$, or one for each pair of classes and let them vote.</li>
<li><b>Regression.</b> The same idea with a tube around the curve, inside which errors are free, is called support vector regression.</li></ul>
<div class="trap"><p><b>Common mistake.</b> Taking $f(x)$ for a probability or for conviction. It is a distance in units that depend on $C$ and the kernel. If you need a probability, fit a logistic curve to $f(x)$ on validation data, and check its calibration.</p></div>
<div class="trap"><p><b>Common mistake.</b> Reading a border through clean training data as skill. With a large $\gamma$ every set of distinct points can be separated without error, coin tosses included. The last exercise shows what such a machine has learned.</p></div>

<h3>Which line deserves trust?</h3>
<p>The one with the widest street, which is also the one with the smallest coefficients. It rests on the few points at the kerb, and all others could be deleted. When the groups overlap, the price $C$ decides how much a violation costs, and the machine becomes a ridge-penalised classifier that ignores easy cases. When no line fits, a kernel replaces the product of two points and the same calculation draws a curve: on the ring the error falls from 45% to 14%. Width is a promise about new data only if $C$ and $\gamma$ were chosen on data kept aside.</p>`,
ex:[
[String.raw`<p>A border has $w=(3,4)$ and $b=-5$. How wide is the street? Give $f$, the distance from the border and the hinge loss for a winner at $(3,1)$, a winner at $(1,0.6)$ and a loser at $(1,1)$.</p>`,
 String.raw`<p>$\|w\|=\sqrt{9+16}=5$, so the street is $\frac25=0.4$ wide.</p><p>$(3,1)$: $f=9+4-5=8$, distance $\frac85=1.6$. The margin is 8, the hinge loss 0.</p><p>$(1,0.6)$: $f=3+2.4-5=0.4$, distance $0.08$. It is on the correct side but inside the street. Loss $1-0.4=0.6$.</p><p>The loser $(1,1)$: $f=3+4-5=2$. The margin is $yf=-2$, wrong side, distance $0.4$ from the border, loss $1+2=3$.</p><p>Only the last two would influence the border. The first could move anywhere further out without any effect.</p>`],
[String.raw`<p>Verify for $x=(1,2)$ and $z=(3,-1)$ that $(1+x^\top z)^2$ equals the product of the maps $\phi(x)=(1,\sqrt2x_1,\sqrt2x_2,x_1^2,x_2^2,\sqrt2x_1x_2)$. How many coordinates would the map need for 100 features?</p>`,
 String.raw`<p>Kernel: $x^\top z=3-2=1$, so $(1+1)^2=4$.</p><p>Map: $1\cdot1+2(1)(3)+2(2)(-1)+1\cdot9+4\cdot1+2(1\cdot2)(3\cdot(-1))=1+6-4+9+4-12=4$. Equal.</p><p>With $p=100$ features there is 1 constant, 100 plain terms, 100 squares and $\binom{100}2=4950$ products: 5,151 coordinates. The kernel still needs 100 multiplications, one addition and one square. For degree 5 the map would have $\binom{105}{5}\approx96.6$ million coordinates, and the kernel costs the same as before.</p>`],
[String.raw`<p>Leave one point out, train on the rest, and test on the point. Repeat for all $n$ points. Show that the share of errors is at most $\frac{\text{number of support vectors}}{n}$. What does this say about a model with 73 support vectors among 80 points?</p>`,
 String.raw`<p>Take a point with $\alpha_i=0$. Removing it does not change the solution: the remaining multipliers still satisfy all conditions of the smaller problem and still give the same border. This point lies on the correct side with margin at least 1. So it is classified correctly when left out.</p><p>Errors can therefore only occur when a support vector is left out. There are at most as many errors as support vectors. Divide by $n$.</p><p>With 73 of 80 the bound says “at most 91% errors”, which is no comfort at all. The bound is useful in the other direction: 8 support vectors among 80 points guarantee a leave-one-out error of at most 10%, whatever the dimension of the space. Few support vectors mean that the data can be summarised briefly, and brief summaries tend to generalise.</p><p>The points must be independent for this to mean anything. In a time series the left-out point has neighbours, and the estimate leaks.</p>`],
[String.raw`<p>Show that the dual of the soft margin problem differs from the hard one only by the condition $\alpha_i\le C$.</p>`,
 String.raw`<p>Add multipliers $\alpha_i\ge0$ for $y_if(x_i)-1+\xi_i\ge0$ and $\mu_i\ge0$ for $\xi_i\ge0$: $$\mathcal L=\tfrac12\|w\|^2+C\sum\xi_i-\sum\alpha_i\big[y_if(x_i)-1+\xi_i\big]-\sum\mu_i\xi_i$$</p><p>The derivatives in $w$ and $b$ are as before. The derivative in $\xi_i$ is $C-\alpha_i-\mu_i=0$, so $\mu_i=C-\alpha_i$.</p><p>Collect all terms with $\xi_i$: $(C-\alpha_i-\mu_i)\xi_i=0$. They vanish, and the function to maximise is the same as in the hard case. The only trace left is $\mu_i\ge0$, that is $\alpha_i\le C$.</p><p>Meaning: $\alpha_i$ is the force with which a point pushes the border. In the hard problem a single outlier may push with any force. Now no point can push harder than $C$. This cap is what makes the method robust to a few wild labels.</p>`],
[String.raw`<p><b>Harder.</b> Take the Gaussian kernel with $\gamma\to\infty$, distinct points, $n_1$ winners and $n_0$ losers, and no limit on $\alpha$. Find the solution. What does the machine say about a new stock?</p>`,
 String.raw`<p>In the limit $k(x_i,x_j)=0$ for $i\ne j$ and $k(x_i,x_i)=1$. So on the training points $f(x_i)=\alpha_iy_i+b$.</p><p>By symmetry all winners share one multiplier $a$ and all losers another, $c$. Suppose every point is on the edge: $a+b=1$ for winners and $-c+b=-1$ for losers. The balance $\sum\alpha_iy_i=0$ gives $n_1a=n_0c$.</p><p>Adding the first two: $a+c=2$. With the third: $a=\frac{2n_0}{n}$ and $c=\frac{2n_1}{n}$, where $n=n_0+n_1$. Both are positive, so all conditions hold and this is the solution. Then $b=1-a=\frac{n_1-n_0}{n}$.</p><p>Training error: zero, and every point is a support vector. For a new stock all kernels are zero, so $f=b=\frac{n_1-n_0}n$: the machine names the larger group, whatever the features say.</p><p>So the perfect record on old data was a list of names and answers. On new data the machine knows one number, the base rate. Everything between this extreme and a straight line is controlled by $\gamma$ and $C$, which is why they must be chosen on data that were not used for fitting.</p>`]],
f:[['Support vector machine',String.raw`\min_{w,b}\tfrac12\|w\|^2+C\sum_i\max\big(0,1-y_if(x_i)\big)`,String.raw`$f(x)=w^\top x+b$, labels $\pm1$. Street width $2/\|w\|$. Ridge penalty with $\lambda=1/(nC)$ and hinge loss.`],
 ['Dual form',String.raw`\max_\alpha\sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_jk(x_i,x_j)`,String.raw`With $0\le\alpha_i\le C$ and $\sum\alpha_iy_i=0$. Points with $\alpha_i>0$ are the support vectors.`],
 ['Prediction with a kernel',String.raw`f(x)=\sum_i\alpha_iy_i\,k(x_i,x)+b`,String.raw`$k(x,z)=\phi(x)^\top\phi(z)$. Examples: $(1+x^\top z)^2$ and $e^{-\gamma\|x-z\|^2}$.`]],
read:[['isl','Chapter 9, Support Vector Machines','The geometry in pictures, step by step. Free from the authors.'],['cortes','','The paper that introduced the soft margin. The first pages are easy to follow.'],['boser','','The short paper that first combined the widest street with the kernel trick.'],['esl','Chapter 12, Support Vector Machines and Flexible Discriminants','The link to penalised losses, and regression with the same idea.']]});

Q.theory('decision-trees',{needs:['learning-from-data','bias-variance','logistic-regression'],
body:String.raw`
<h3>The question</h3>
<p>Ask an experienced credit officer how she decides, and you will hear no equation. “If debt is above 60%, I look at the interest cover. If that is below two, I refuse.” Such rules have two advantages over a straight line. They can treat the same feature differently in different situations, and a human can check them. Can a machine learn a checklist of this kind from data? It can, and the method is almost embarrassingly simple. The difficult part is knowing when to stop.</p>

<h3>A checklist is a set of boxes</h3>
<p>A <b>decision tree</b> asks a sequence of questions of the form “is feature $j$ below $c$?”. Each answer leads to the next question, until a <b>leaf</b> is reached. The questions cut the space of features into boxes $B_1,\dots,B_L$, one for each leaf. All cases in one box receive the same prediction:</p>
$$\hat f(x)=\sum_{l=1}^L\hat y_l\,\mathbf 1\{x\in B_l\}$$
<p>With squared loss the best constant for a box is the average of the training targets in it. That is Result 1 of {{learning-from-data}}. For yes-or-no targets this average is the share of “yes”, an estimate of the probability. So once the boxes are known, there is nothing left to fit. Everything is in the choice of the cuts.</p>

<h3>The gain of one cut</h3>
<p>Start with a single question. How much does it help? Take a group of $n$ cases with average $\bar y$. Its variation is $V=\sum(y_i-\bar y)^2$. A cut sends $n_L$ cases to the left and $n_R$ to the right.</p>
<div class="thm"><p><b>Result.</b> The variation left inside the two groups is $V_L+V_R=V-G$ with the gain</p>$$G=\frac{n_Ln_R}{n}\,(\bar y_L-\bar y_R)^2$$</div>
<ol class="steps">
<li><p><b>Split the variation of the left group.</b> With $y_i-\bar y=(y_i-\bar y_L)+(\bar y_L-\bar y)$, the cross term sums to zero because deviations from the group’s own mean do. So $\sum_L(y_i-\bar y)^2=V_L+n_L(\bar y_L-\bar y)^2$. The same holds on the right.</p></li>
<li><p><b>Add.</b> $V=V_L+V_R+n_L(\bar y_L-\bar y)^2+n_R(\bar y_R-\bar y)^2$. The last two terms are the gain.</p></li>
<li><p><b>Simplify.</b> $\bar y=\frac{n_L\bar y_L+n_R\bar y_R}{n}$, so $\bar y_L-\bar y=\frac{n_R}{n}(\bar y_L-\bar y_R)$ and $\bar y_R-\bar y=-\frac{n_L}{n}(\bar y_L-\bar y_R)$. Insert: $\frac{n_Ln_R^2+n_Rn_L^2}{n^2}(\bar y_L-\bar y_R)^2$, and $n_Ln_R(n_R+n_L)=n_Ln_Rn$.</p></li></ol>
<p>The formula shows what the tree is looking for: two groups with different averages, both of reasonable size. The gain is never negative. Every cut makes the fit on old data at least as good, useful or not.</p>
<div class="eg"><p><b>Six companies</b>, ordered by debt, with next year’s excess return in percent: $2,\ 1,\ 3,\ -2,\ -3,\ -1$. The mean is 0 and the variation is $4+1+9+4+9+1=28$. Try all five cuts:</p>
<table><tr><th>Cut after</th><th>Left average</th><th>Right average</th><th>Gain</th><th>Variation left</th></tr>
<tr><td>1</td><td>2.0</td><td>$-0.4$</td><td>$\frac{1\cdot5}6(2.4)^2=4.80$</td><td>23.20</td></tr>
<tr><td>2</td><td>1.5</td><td>$-0.75$</td><td>$\frac{2\cdot4}6(2.25)^2=6.75$</td><td>21.25</td></tr>
<tr><td><b>3</b></td><td>2.0</td><td>$-2.0$</td><td>$\frac{3\cdot3}6(4)^2=\mathbf{24.00}$</td><td><b>4.00</b></td></tr>
<tr><td>4</td><td>1.0</td><td>$-2.0$</td><td>$\frac{4\cdot2}6(3)^2=12.00$</td><td>16.00</td></tr>
<tr><td>5</td><td>0.2</td><td>$-1.0$</td><td>$\frac{5\cdot1}6(1.2)^2=1.20$</td><td>26.80</td></tr></table>
<p>The third cut wins and leaves 14% of the variation. Check: left group $2,1,3$ around 2 has variation 2, the right group also 2, together 4.</p></div>

<h3>Growing: one greedy step after another</h3>
<p>One question gives two answers. For a whole checklist, repeat the same search inside each part.</p>
<ol class="steps">
<li><p>For each feature, sort the cases by its value. Slide the cut from left to right, updating the two sums, and note the largest gain. After sorting, this needs one pass.</p></li>
<li><p>Take the best feature and the best cut. Divide the cases.</p></li>
<li><p>Repeat in each part, until a part is too small or the tree is deep enough.</p></li></ol>
<p>With the six companies the second round offers little. In the left group $2,1,3$ the cut after the second company separates averages of $1.5$ and $3$, a gain of $\frac{2\cdot1}3(1.5)^2=1.5$. In the right group $-2,-3,-1$ the best gain is again $1.5$. After 24 for the first question, that is very little. Keep these two numbers in mind.</p>
<p>The procedure is <b>greedy</b>. It takes the best next cut and never reconsiders. Finding the best tree as a whole would mean trying an astronomical number of combinations. Greed can fail: the third exercise shows a perfect pattern that no single first cut can see.</p>
<p>Only the <em>order</em> of a feature’s values matters for the search. Replacing company size by its logarithm gives the same groups. Trees therefore need no scaling and do not care about outliers in the features, which is a relief after {{gradient-descent}}.</p>

<h3>Yes-or-no targets: Gini and entropy</h3>
<p>The credit officer asks whether a borrower defaults, not how large a return will be. The same search works once we can measure how good a group is. Let $p$ be the share of defaults in a group. How mixed is it?</p>
$$\text{Gini}=2p(1-p),\qquad\text{entropy}=-p\ln p-(1-p)\ln(1-p)$$
<ul>
<li><b>Gini is squared error.</b> For zeros and ones with average $p$ the variation per case is $p(1-p)$. Gini is twice that.</li>
<li><b>Entropy is log loss.</b> It is the average log loss when you state $p$ for every member of the group.</li></ul>
<p>With more than two classes and shares $p_1,\dots,p_K$ the general forms are $\sum_kp_k(1-p_k)$ and $-\sum_kp_k\ln p_k$.</p>
<p>A cut is judged by the average impurity of the two parts, weighted by their sizes. Because both functions bend downwards, the weighted average of two different groups is always lower than the impurity of the group they came from. The simple error rate, $\min(p,1-p)$, consists of two straight lines and misses progress. Take 80 good and 80 bad loans. Cut A gives groups (60 good, 20 bad) and (20, 60). Cut B gives (40, 80) and (40, 0). Both leave 40 mistakes in 160. But B has isolated 40 loans that never failed, and Gini notices: $0.375$ for A, $\frac{120}{160}\times\frac49=0.333$ for B.</p>

<h3>Knowing when to stop</h3>
<p>The search always finds something, also where there is nothing. Shuffle the six returns at random and try again: the best of five cuts will still show a gain. With 120 observations of pure noise, one cut fixed in advance explains $\frac1{119}=0.8\%$ of the variation on average. The best of the 119 possible cuts explains about 4%, almost five times as much.</p>
<p>A tree that grows until each leaf holds one case has no error on old data. It has written down the data set. Averages over many samples, with the settings of the chart (150 observations, noise variance 1.44, at least 5 cases per leaf), show the usual picture from {{bias-variance}}:</p>
<table><tr><th>Depth</th><th>Error on old data</th><th>Error on new data</th></tr>
<tr><td>0</td><td>3.76</td><td>3.84</td></tr>
<tr><td>1</td><td>1.72</td><td>1.88</td></tr>
<tr><td><b>3</b></td><td>1.27</td><td><b>1.73</b></td></tr>
<tr><td>5</td><td>1.03</td><td>1.83</td></tr>
<tr><td>8</td><td>0.98</td><td>1.88</td></tr></table>
<p>One can stop early, with a limit on depth or a minimum size of the leaves. A stop at the first useless-looking cut is dangerous, because a poor cut may prepare a very good one. The alternative is to grow a large tree and cut it back, called <b>pruning</b>.</p>
<ol class="steps">
<li><p><b>Charge rent for leaves.</b> Minimise $V(T)+\alpha L(T)$: remaining variation plus a price $\alpha$ for each of the $L$ leaves. This is {{regularization}} for trees.</p></li>
<li><p><b>When does a branch pay?</b> Let a branch have $L_b$ leaves and variation $V_b$, and variation $V_0$ if collapsed into one leaf. Keep it when $V_b+\alpha L_b<V_0+\alpha$, that is $$\alpha<\frac{V_0-V_b}{L_b-1}$$ the gain per extra leaf.</p></li>
<li><p><b>Cut the weakest link first.</b> Raise $\alpha$ from zero. The branch with the smallest gain per leaf goes first, then the next. This gives a short sequence of nested trees, and cross-validation picks one of them.</p></li></ol>
<p>The six companies again, with four leaves after two rounds. Each second-round cut gains 1.5 for one extra leaf, the first cut gains 24. So for every $\alpha$ between 1.5 and 24 the pruned tree keeps exactly one question: is debt above the third company’s?</p>

<h3>What trees cannot do</h3>
<p><b>They are unstable.</b> A few changed observations can move an early cut, and everything below it then changes too. Switch on the trees from other samples in the chart. The predictions wobble, and the <em>explanations</em> wobble even more. A tree is easy to read, which makes it tempting to believe the story. {{random-forests}} turns this weakness into a strength.</p>
<p><b>They cannot extrapolate.</b> Every prediction is an average of training targets. So it always lies between the smallest and the largest target ever seen. Beyond the last cut the answer is a constant for ever. In the chart the truth at momentum 3 is $4.8\%$, while the default tree continues with the average of its last group. In finance this matters whenever a feature or a target has a trend. Feed a tree the level of a stock index and soon all new days fall into the last box. Give it ratios and changes, which return to familiar values.</p>
<p><b>They draw slopes badly.</b> A straight relation needs a long staircase, and each step has to be paid for with data. The last exercise calculates how expensive that is.</p>
<div class="trap"><p><b>Common mistake.</b> Reading the first cut as “the most important cause”. Of two features with correlation 0.95 one wins the first cut by a hair and the other seems to be useless. In the next sample it may be the other way round.</p></div>
<div class="trap"><p><b>Common mistake.</b> Giving the tree a feature with many different values next to one with few. The first offers hundreds of cuts to try and the second perhaps one. By luck alone the first wins more often, as in the noise calculation above. A date or an account number is the extreme case: it can separate everything and predicts nothing.</p></div>

<h3>Back to the credit officer</h3>
<p>A machine can learn such a checklist. It asks the question that separates the averages most, then repeats the search in each part. For the six companies one question left only 14% of the variation. The search never says “enough”, because every cut lowers the error on old data. So we grow first, charge rent for every leaf, and let new data choose. In the chart’s setting three rounds of questions gave the lowest error on new data, 1.73 against 1.88 at depth 8. The result can be read and checked like the officer’s rules. It should not be believed too quickly, because another sample would have produced other questions.</p>`,
ex:[
[String.raw`<p>Four stocks ordered by valuation have returns $1,\ 5,\ 6,\ 8$. Find the best cut and the prediction of the tree with one question. How much variation remains?</p>`,
 String.raw`<p>The mean is 5 and the variation $16+0+1+9=26$.</p><p>After 1: averages $1$ and $\frac{19}3=6.333$. Gain $\frac{1\cdot3}4(5.333)^2=21.33$.</p><p>After 2: $3$ and $7$. Gain $\frac{2\cdot2}4\cdot16=16$.</p><p>After 3: $4$ and $8$. Gain $\frac{3\cdot1}{4}\cdot16=12$.</p><p>The first cut wins: predict 1 below it and 6.33 above it. The variation left is $26-21.33=4.67$, which you can check as $(5-6.33)^2+(6-6.33)^2+(8-6.33)^2=1.78+0.11+2.78=4.67$.</p><p>The winning group contains a single stock. On so few data the tree has probably found one unusual company, not a rule. A minimum leaf size of 2 would have chosen the middle cut.</p>`],
[String.raw`<p>Ten loans, four of them defaulted. A cut on debt gives one group of 5 without defaults and one group of 5 with 4 defaults. Compute the drop in Gini impurity and in entropy.</p>`,
 String.raw`<p>Before: $p=0.4$. Gini $=2(0.4)(0.6)=0.48$. Entropy $=-0.4\ln0.4-0.6\ln0.6=0.367+0.306=0.673$.</p><p>Left group: $p=0$, both impurities are 0. Right group: $p=0.8$, Gini $=2(0.8)(0.2)=0.32$, entropy $=-0.8\ln0.8-0.2\ln0.2=0.179+0.322=0.500$.</p><p>Weighted by size: Gini $\frac5{10}\cdot0+\frac5{10}\cdot0.32=0.16$, a drop of $0.32$. Entropy $0.250$, a drop of $0.423$.</p><p>In words, the average log loss of an honest forecast falls from 0.673 to 0.250. Both measures remove about two thirds of the uncertainty. In practice they choose the same cut most of the time.</p>`],
[String.raw`<p>A stock does well when momentum and value agree (both high or both low) and badly when they disagree: returns are $+1$ in two quadrants and $-1$ in the other two, with equal numbers of stocks spread evenly. Which first cut does the greedy tree choose? What does this teach about stopping rules?</p>`,
 String.raw`<p>Cut momentum at any place $c$. On both sides, half of the stocks have high value and half have low value. So both sides contain as many $+1$ as $-1$ and both averages are 0. The gain is $\frac{n_Ln_R}n\cdot0^2=0$ for every $c$. The same holds for value. The tree sees nothing worth doing.</p><p>Two questions would solve the problem completely: first momentum at its middle, then value at its middle on each side. After the first, useless-looking cut, the second one gains everything.</p><p>So the rule “stop when the best gain is small” would give up at the start. This is the reason for growing first and pruning afterwards. In real samples the averages are never exactly equal, so the tree cuts somewhere by accident, usually at a bad place, and needs extra depth to repair it. Patterns that exist only in combination are the hard case for greedy methods.</p>`],
[String.raw`<p>A branch has 4 leaves with a total variation of 30. Collapsed into one leaf it would have 48. Inside it, a small pair of leaves has variation 9, and collapsed 11. In which order does pruning remove them, and at which prices $\alpha$?</p>`,
 String.raw`<p>Gain per extra leaf for the pair: $\frac{11-9}{2-1}=2$. For the whole branch: $\frac{48-30}{4-1}=6$.</p><p>The pair is the weakest link. It goes as soon as $\alpha>2$. The branch then has 3 leaves and variation $30+2=32$.</p><p>Now recompute for the branch: $\frac{48-32}{3-1}=8$. It survives until $\alpha=8$.</p><p>So there are three candidate trees: full for $\alpha<2$, medium for $2<\alpha<8$, small for $\alpha>8$. Note that the value for the branch rose from 6 to 8 after the useless pair was gone. The weak part had been hiding behind the average. Pruning step by step finds such things, and a single threshold on the full tree would not.</p>`],
[String.raw`<p><b>Harder.</b> The truth is a straight line, $y=bx+\varepsilon$ with $x$ spread evenly over $[0,1]$ and noise variance $\sigma^2$. A tree has $L$ leaves of equal width and $n$ cases. Find the expected error above the noise and the best $L$. Express it through the $R^2$ of the line. How many leaves are worth having for $R^2=1\%$ with $n=240$ months, and with $n=100{,}000$ stock-months?</p>`,
 String.raw`<p><b>Bias.</b> In a leaf of width $\frac1L$ the line runs evenly around its average. An even spread over width $d$ has variance $\frac{d^2}{12}$, so the squared bias is $\frac{b^2}{12L^2}$.</p><p><b>Variance.</b> Each leaf averages about $\frac nL$ cases, so its noise has variance $\frac{\sigma^2L}{n}$.</p><p><b>Balance.</b> Minimise $\frac{b^2}{12L^2}+\frac{\sigma^2L}n$. The derivative $-\frac{b^2}{6L^3}+\frac{\sigma^2}n=0$ gives $L^3=\frac{nb^2}{6\sigma^2}$.</p><p><b>In terms of $R^2$.</b> The line explains the variance $\frac{b^2}{12}$, so $\frac{R^2}{1-R^2}=\frac{b^2}{12\sigma^2}$ and $$L^*=\Big(\frac{2nR^2}{1-R^2}\Big)^{1/3}$$</p><p>For $n=240$, $R^2=1\%$: $\big(\frac{4.8}{0.99}\big)^{1/3}=1.69$. The data can pay for one single cut, perhaps not even that. For $n=100{,}000$: $\big(\frac{2000}{0.99}\big)^{1/3}=12.6$ leaves, a tree of depth 3 to 4, and that only if the stock-months were independent.</p><p>With the signal strength of finance, trees must be small. The cube root means that eight times the data allow only twice as many leaves. A straight line, by contrast, spends just two numbers on the same relation.</p>`]],
f:[['Gain of a cut',String.raw`G=\frac{n_Ln_R}{n_L+n_R}(\bar y_L-\bar y_R)^2`,'Reduction of the squared variation. The tree takes the cut with the largest gain.'],
 ['Impurity for yes or no',String.raw`\text{Gini}=2p(1-p),\qquad\text{entropy}=-p\ln p-(1-p)\ln(1-p)`,String.raw`$p$ is the share of “yes” in the group. Average the two parts of a cut with weights $n_L/n$ and $n_R/n$.`],
 ['Pruning rule',String.raw`\text{keep a branch while }\alpha<\frac{V_0-V_b}{L_b-1}`,String.raw`$V_0$ variation if the branch becomes one leaf, $V_b$ variation with its $L_b$ leaves, $\alpha$ price per leaf.`],
 ['Useful number of leaves for a straight relation',String.raw`L^*=\Big(\frac{2nR^2}{1-R^2}\Big)^{1/3}`,String.raw`$n$ independent cases, evenly spread feature, $R^2$ of the true line.`]],
read:[['isl','Chapter 8, Tree-Based Methods','Growing and pruning with pictures. Free from the authors.'],['cart','','The book that founded the method. Still the most careful treatment of pruning.'],['murphy','Chapter 18, Trees, Forests, Bagging, and Boosting','A compact modern version. Free online.']]});

Q.theory('random-forests',{needs:['decision-trees','bootstrap','bias-variance','time-series-validation'],
body:String.raw`
<h3>The question</h3>
<p>A deep decision tree has little bias: it can follow any shape. It has a terrible variance: another sample gives another tree. {{diversification}} teaches what to do with many risky things of the same kind. Do not search for the best one. Hold all of them. The difficulty is that we have a single data set, so we have a single tree. Where do the others come from? And how much does averaging help, when all the trees have learned from the same history?</p>

<h3>Many trees from one sample: bagging</h3>
<p>The {{bootstrap}} creates new samples from one sample by drawing $n$ rows with replacement. <b>Bagging</b> (bootstrap aggregating) grows one large tree $T_b$ on each of $B$ such samples and averages:</p>
$$\hat f(x)=\frac1B\sum_{b=1}^BT_b(x)$$
<p>For yes-or-no targets, average the probabilities of the trees or let the trees vote. The average keeps the bias of a single tree, because the expectation of an average of equally distributed trees is the expectation of one. All the gain must come from the variance.</p>

<h3>Why averaging helps trees and not straight lines</h3>
<p>So bagging can only help a method that has variance to give away. Bag a sample mean and you get the sample mean back, because the average of many bootstrap means is the original mean. The same is nearly true for linear regression. Averaging helps when the method is <em>jumpy</em>: when a small change of the data flips a decision. A tree is made of such decisions. The last exercise shows for a single cut that bagging reduces its variance to a third at the most uncertain point. The hard step becomes a soft slope, as in the first chart.</p>

<h3>The variance of an average of correlated trees</h3>
<p>Trees do have variance. How much of it does the average remove?</p>
<div class="thm"><p><b>Result.</b> If every tree has variance $\sigma^2$ at $x$ and every pair has correlation $\rho$, then</p>$$\operatorname{Var}\Big(\frac1B\sum_{b=1}^BT_b\Big)=\rho\,\sigma^2+\frac{1-\rho}{B}\,\sigma^2$$</div>
<ol class="steps">
<li><p><b>Pull out the constant.</b> The variance is $\frac1{B^2}\operatorname{Var}\big(\sum T_b\big)$.</p></li>
<li><p><b>Expand the variance of a sum.</b> It contains $B$ variances $\sigma^2$ and $B(B-1)$ ordered pairs with covariance $\rho\sigma^2$: $$\frac{1}{B^2}\Big[B\sigma^2+B(B-1)\rho\sigma^2\Big]=\frac{\sigma^2}B+\frac{B-1}{B}\rho\sigma^2$$</p></li>
<li><p><b>Sort by $B$.</b> $\frac{\sigma^2}{B}+\rho\sigma^2-\frac{\rho\sigma^2}{B}=\rho\sigma^2+\frac{1-\rho}B\sigma^2$.</p></li></ol>
<p>This is the formula for the risk of a portfolio of $B$ equal stocks. The second part can be diversified away with more trees. The first part is the common risk, the “market” of the forest, and no number of trees removes it.</p>
<p>The same algebra holds for squared errors. Let $\sigma^2$ be the average squared error of one tree and $\rho\sigma^2$ the average product of the errors of two trees. Then the expected squared error of the forest follows the same line, bias included. That is how the chart measures $\rho$ and draws its dashed curve.</p>
<div class="eg"><p><b>Bagging on the data of the chart:</b> 150 observations, 8 features of which 5 matter, noise variance 9, averaged over many samples. One tree misses the true curve by a mean square of about $8.1$. The product of the errors of two trees is on average $1.33$. So ten trees reach about $1.33+\frac{6.77}{10}=2.0$, a hundred reach $1.40$, and no number gets below $1.33$.</p></div>

<h3>Making the trees disagree</h3>
<p>What remains is the common part. Trees from bootstrap samples are similar. If momentum is the strongest feature, nearly every tree cuts on momentum first, and their errors are alike. Breiman’s second idea attacks $\rho$ directly.</p>
<div class="def"><p><b>Random forest.</b> Bagging with one change: at <em>every cut</em>, draw $m$ of the $p$ features at random and look for the best cut among these only.</p></div>
<ul>
<li>With $m=p$ it is bagging. With smaller $m$ the strong feature is missing from a share $1-\frac mp$ of the cuts, and other features get their turn.</li>
<li>The gain: the trees share less of their errors, so $\rho\sigma^2$ falls. The price: single trees miss good cuts. If the pattern is clear and $m$ is very small, the added bias outweighs the gain. The third chart shows the balance.</li>
<li>Usual starting values are $m\approx\frac p3$ for numbers and $m\approx\sqrt p$ for classes. Treat $m$ as a setting to be tuned.</li></ul>
<div class="eg"><p><b>The default chart:</b> the same data with $m=3$. One tree misses the true curve by a mean square of $7.4$. The product of the errors of two trees is on average $1.15$, so $\rho=\frac{1.15}{7.4}=0.16$.</p>
<table><tr><th>Trees</th><th>Formula</th><th>Error above the noise</th></tr>
<tr><td>1</td><td>$1.15+6.25$</td><td>7.40</td></tr>
<tr><td>10</td><td>$1.15+0.625$</td><td>1.78</td></tr>
<tr><td>100</td><td>$1.15+0.0625$</td><td>1.21</td></tr>
<tr><td>endless</td><td>$1.15$</td><td>1.15</td></tr></table>
<p>One hundred bad trees make a forecast that is six times better than one bad tree. And the limit has moved from $1.33$ to $1.15$, which more trees could never have achieved.</p></div>
<p>A cousin goes further. <b>Extremely randomised trees</b> also draw the position of each cut at random and keep the best of the few drawn, which lowers $\rho$ again and saves the search.</p>

<h3>A free test: out-of-bag error</h3>
<p>Drawing with replacement leaves some rows out. How many?</p>
<ol class="steps">
<li><p><b>One draw</b> misses row $i$ with probability $1-\frac1n$.</p></li>
<li><p><b>$n$ independent draws</b> all miss it with probability $\big(1-\frac1n\big)^n$.</p></li>
<li><p><b>Take the logarithm.</b> $n\ln\big(1-\frac1n\big)=n\big(-\frac1n-\frac1{2n^2}-\dots\big)\to-1$. So the probability tends to $e^{-1}=0.368$.</p></li></ol>
<p>Each tree sees about <b>63.2%</b> of the different rows. The other 36.8% are <b>out of bag</b> for it. For every row, average only the trees that did not see it and compare with the truth. The mean squared error of these forecasts is the <b>out-of-bag error</b>. It works like cross-validation and costs nothing extra. With $B=100$ trees each row is judged by about 37 of them, so the estimate is slightly pessimistic for small forests. In the default chart it averages about $10.2$, which matches the error of $1.21$ plus the noise of $9$.</p>

<h3>How many trees?</h3>
<p>The formula falls with $B$ and never turns up. More trees do not overfit. This differs from the other settings and from {{gradient-boosting}}, where trees build on each other. So $B$ is not tuned. It is chosen large enough. The part that is left to gain, relative to the limit, is $\frac{1-\rho}{\rho B}$. To bring it below 1% you need $B>100\,\frac{1-\rho}{\rho}$. With $\rho=0.16$ that is $100\times\frac{0.84}{0.16}=525$ trees.</p>
<p>“Does not overfit in $B$” does not mean “does not overfit”. The limit $\rho\sigma^2$ depends on the depth of the trees and on $m$, and with very noisy targets the limit itself can be worse than a constant forecast. For returns, use large leaves.</p>

<h3>Forests in financial time</h3>
<p>Both random ingredients assume independent rows. Overlapping targets destroy that assumption twice.</p>
<ul>
<li><b>The out-of-bag error lies.</b> Leave out Tuesday and keep Monday, and the tree has practically seen Tuesday’s answer. On pure noise with 20-day targets, 300 days and three slow features, we measured an average out-of-bag correlation of 0.68 between forecast and outcome. The truth is zero.</li>
<li><b>The trees are too alike.</b> If ten rows tell the same story, 63% of the rows contain nearly all stories, and $\rho$ rises.</li></ul>
<p>The remedy is the <b>block bootstrap</b> from {{bootstrap}}: draw whole stretches of time, clearly longer than the target horizon, and leave out whole stretches. In the same experiment blocks of 50 days lowered the false score from 0.68 to 0.14. The rest leaks at the edges and needs the purge of {{time-series-validation}}. In a panel of stocks, draw dates and take all stocks of a date together. Another remedy, proposed by López de Prado, draws rows with a probability that reflects how unique their target is.</p>
<div class="trap"><p><b>Common mistake.</b> Trusting out-of-bag error for daily data with a monthly target because “the software reports it as a test error”. It is a shuffled cross-validation in disguise.</p></div>

<h3>How it is used, and where it goes wrong</h3>
<p><b>In practice</b> a forest is an excellent second model. It needs little tuning, takes any mixture of features, and shows quickly whether there is something beyond a straight line. If it does not beat {{regularization|ridge}} in an honest test, the data probably do not hold more. Which features it relies on is the subject of {{feature-importance}}.</p>
<div class="trap"><p><b>Common mistake.</b> Expecting a forest to extrapolate. An average of averages still lies inside the range of the old targets, as explained in {{decision-trees}}.</p></div>
<div class="trap"><p><b>Common mistake.</b> Growing full trees with one row per leaf on returns, since “forests do not overfit”. Each tree then memorises its noise. The average removes only the part of the noise that differs between the trees, and the rows they share are the same.</p></div>

<h3>Back to the single data set</h3>
<p>The other trees come from the same sample, drawn again with replacement. Averaging keeps their bias and removes the part of the variance in which they differ. In the example one tree has an error of 7.4, a hundred trees 1.21, and endless trees 1.15. That last number is what the trees have in common, and only disagreement lowers it: other rows for each tree, other features for each cut. The rows left out give a free test. With overlapping targets this test is false, 0.68 on pure noise, unless whole blocks of time are drawn.</p>`,
ex:[
[String.raw`<p>Forest A has trees with variance 4, correlation 0.3 and 10 trees. Compute its variance, and the limit for endless trees. Forest B draws fewer features: its trees have variance 5 and correlation 0.1, and there are 100 of them. Which is better?</p>`,
 String.raw`<p>A: $0.3\times4+\frac{0.7\times4}{10}=1.2+0.28=1.48$. Limit: $1.2$.</p><p>B: $0.1\times5+\frac{0.9\times5}{100}=0.5+0.045=0.545$. Limit: $0.5$.</p><p>B is far better although each of its trees is worse. For a large forest only the product $\rho\sigma^2$ counts, and B cut the correlation to a third while the variance rose by a quarter.</p><p>The lesson for research teams is the same. Ten mediocre signals that disagree beat ten excellent versions of one signal.</p>`],
[String.raw`<p>What is the expected share of different rows in a bootstrap sample for $n=5$, and for $n=150$? How many trees judge a given row out of bag when $B=100$? What is the chance that a row is never out of bag when $B=10$?</p>`,
 String.raw`<p>$n=5$: $1-0.8^5=1-0.328=67.2\%$. $n=150$: $1-\big(\frac{149}{150}\big)^{150}=1-0.3666=63.3\%$. The limit 63.2% is reached quickly.</p><p>Each tree misses a row with probability of about $0.367$, so on average $36.7$ of 100 trees can judge it.</p><p>Never out of bag in 10 trees: $(1-0.367)^{10}=0.633^{10}=1.0\%$. For ten trees about one row in a hundred has no judge at all, and many have only one or two. Out-of-bag errors of small forests are therefore rough. The curve in the chart starts high for this reason.</p>`],
[String.raw`<p>Trees have correlation $\rho=0.2$. How many are needed so that the forest’s variance is within 1% of its limit? A colleague proposes 5,000 trees “for more accuracy”. What does this buy, and what would you do with the computing time instead?</p>`,
 String.raw`<p>Relative excess: $\frac{(1-\rho)\sigma^2/B}{\rho\sigma^2}=\frac{0.8}{0.2B}=\frac4B$. Below 1% means $B>400$.</p><p>With 5,000 trees the excess is $0.08\%$. The gain over 400 trees is less than one percent of the error, invisible next to the uncertainty of any financial test.</p><p>The remaining error is $\rho\sigma^2$. It can be reduced by other means: different $m$, larger leaves, block sampling, features that carry new information, or averaging with a model of another type, whose errors have a lower correlation with those of the trees.</p>`],
[String.raw`<p>Show that the prediction of a forest is a weighted average of the training targets, $\hat f(x)=\sum_iw_i(x)y_i$, with weights that are not negative and sum to 1. What are the weights? What follows for the largest possible prediction, and how does this connect to nearest neighbours?</p>`,
 String.raw`<p>In tree $b$ let $\ell_b(x)$ be the leaf of $x$, let $c_{ib}$ be the number of times row $i$ was drawn for this tree, and $N_b(x)=\sum_{i\in\ell_b(x)}c_{ib}$. The tree predicts $\sum_{i\in\ell_b(x)}\frac{c_{ib}}{N_b(x)}y_i$.</p><p>Average over the trees: $$w_i(x)=\frac1B\sum_{b=1}^B\frac{c_{ib}\,\mathbf 1\{i\in\ell_b(x)\}}{N_b(x)}$$ Each tree distributes a total weight of 1 over the rows in its leaf, so the average also sums to 1, and nothing is negative.</p><p>A weighted average cannot exceed the largest target. So the forest cannot predict a loss worse than the worst in its data. That matters when it is used for risk.</p><p>$w_i(x)$ is high when row $i$ often shares a leaf with $x$. The forest is a nearest-neighbour method that has learned what “near” means: features that do not help are rarely cut and so hardly count for the distance. You can also read the weights as an answer to the question “which past days does the model think of today?”</p>`],
[String.raw`<p><b>Harder.</b> A tiny “tree” says 1 if the sample mean $\bar X$ is below a threshold $c$, and 0 otherwise. Let $\bar X$ be normal with mean $\mu$ and standard error $s$, and take the most uncertain case, $c=\mu$. Compute the variance of the hard decision. Then show that bagging turns it into $N(-Z)$ with $Z$ standard normal, and compute the new variance. (Bühlmann and Yu studied bagging in this way.)</p>`,
 String.raw`<p><b>Hard decision.</b> $\bar X<\mu$ has probability $\frac12$. A yes-or-no variable with probability $\frac12$ has variance $\frac14$.</p><p><b>Bagged decision.</b> Given the sample, bootstrap means are approximately normal around $\bar X$ with standard error $s$. The average of the decisions over many bootstrap samples is the probability that such a mean is below $c$: $$N\Big(\frac{c-\bar X}{s}\Big)=N(-Z),\qquad Z=\frac{\bar X-\mu}{s}$$</p><p>$-Z$ is standard normal, and a variable put into its own distribution function is uniform on $[0,1]$: $P(N(-Z)\le u)=P(-Z\le N^{-1}(u))=u$.</p><p>A uniform variable has mean $\frac12$ and variance $\frac1{12}$.</p><p>The mean has not changed and the variance has fallen from $\frac14$ to $\frac1{12}$, a third. Averaging replaced a coin toss by a graded opinion. Away from the threshold, where the hard decision was nearly always right, bagging blurs a little and adds some bias. So it helps where trees are nervous, and it costs little elsewhere.</p>`]],
f:[['Variance of a forest',String.raw`\rho\sigma^2+\frac{1-\rho}{B}\sigma^2`,String.raw`$\sigma^2$ variance of one tree, $\rho$ correlation between two trees, $B$ number of trees.`],
 ['Rows left out of a bootstrap sample',String.raw`\Big(1-\frac1n\Big)^n\to e^{-1}=36.8\%`,'Each tree sees about 63.2% of the different rows. The rest gives the out-of-bag error.'],
 ['Trees needed',String.raw`B>100\,\frac{1-\rho}{\rho}`,'To come within 1% of the limit of an endless forest.'],
 ['Forest as a weighted average',String.raw`\hat f(x)=\sum_iw_i(x)\,y_i,\quad w_i\ge0,\ \sum_iw_i=1`,String.raw`$w_i(x)$ grows with the share of trees in which $x$ and row $i$ lie in the same leaf.`]],
read:[['isl','Chapter 8, Tree-Based Methods','Bagging, forests and out-of-bag error with pictures. Free from the authors.'],['breiman01','','The original. Section 1 and 2 explain the trade between strength and correlation.'],['breiman96','','Bagging, and why it helps unstable methods only.'],['esl','Chapter 15, Random Forests','The variance formula and what drives the correlation.'],['lopez','Chapter 4, Sample Weights, and chapter 6, Ensemble Methods','Overlapping targets inside a forest, and what to do about them.'],['geurts','','The variant with random cuts.']]});
