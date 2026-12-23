/* Theory for part 4, random processes. Format explained in docs/AUTHORING.md. Inside String.raw a backslash is a backslash. */
Object.assign(Q.lib,{
 morters:{a:'Mörters and Peres',y:2010,t:'Brownian Motion',p:'Cambridge University Press',k:'book'},
 williams:{a:'Williams',y:1991,t:'Probability with Martingales',p:'Cambridge University Press',k:'book'},
 donsker:{a:'Donsker',y:1951,t:'An invariance principle for certain probability limit theorems',p:'Memoirs of the American Mathematical Society 6',k:'paper'},
 li80:{a:'Li',y:1980,t:'A Martingale Approach to the Study of Occurrence of Sequence Patterns in Repeated Experiments',p:'Annals of Probability 8(6), 1171–1176',k:'paper'},
 merton80:{a:'Merton',y:1980,t:'On estimating the expected return on the market: An exploratory investigation',p:'Journal of Financial Economics 8(4), 323–361',k:'paper'},
 kendall:{a:'Kendall',y:1954,t:'Note on bias in the estimation of autocorrelation',p:'Biometrika 41(3–4), 403–404',k:'paper'},
 phillipsyu:{a:'Phillips and Yu',y:2005,t:'Jackknifing Bond Option Prices',p:'Review of Financial Studies 18(2), 707–742',k:'paper'},
 gjr:{a:'Glosten, Jagannathan and Runkle',y:1993,t:'On the Relation between the Expected Value and the Volatility of the Nominal Excess Return on Stocks',p:'Journal of Finance 48(5), 1779–1801',k:'paper'},
 nelson91:{a:'Nelson',y:1991,t:'Conditional Heteroskedasticity in Asset Returns: A New Approach',p:'Econometrica 59(2), 347–370',k:'paper'},
 abdl:{a:'Andersen, Bollerslev, Diebold and Labys',y:2003,t:'Modeling and Forecasting Realized Volatility',p:'Econometrica 71(2), 579–625',k:'paper'},
 girsanov:{a:'Girsanov',y:1960,t:'On Transforming a Certain Class of Stochastic Processes by Absolutely Continuous Substitution of Measures',p:'Theory of Probability and Its Applications 5(3), 285–301',k:'paper'}
});

Q.theory('random-walk',{needs:['random-variables','joint-and-correlation','central-limit-theorem'],
body:String.raw`
<h3>The question</h3>
<p>A share price moves all day long, by amounts nobody can predict. To price an option, size a position or set a stop-loss we need a precise model of random movement in continuous time. How far will the price be in a month if we know how much it moves in a day? How likely is it to touch a certain level on the way? And what kind of object is a path that is random at every instant?</p>
<p>We start with a random thing everybody understands, a coin, and then flip it faster and faster.</p>

<h3>Adding coin flips: distance grows like a square root</h3>
<p>Let $\varepsilon_1,\varepsilon_2,\dots$ be independent coin flips, each $+1$ or $-1$ with probability one half. The <b>symmetric random walk</b> is the running total</p>
$$S_n=\varepsilon_1+\varepsilon_2+\dots+\varepsilon_n,\qquad S_0=0$$
<p>One flip has mean $E[\varepsilon]=\frac12(1)+\frac12(-1)=0$ and variance $E[\varepsilon^2]-0^2=1$. Expectations always add, so $E[S_n]=0$. Variances add when the terms are independent, as shown in {{joint-and-correlation}}, so</p>
$$\operatorname{Var}(S_n)=1+1+\dots+1=n$$
<p>and the standard deviation is $\sqrt n$.</p>
<p>After 100 flips the typical distance from the start is about 10, not 100. The reason is cancellation. To get to $+100$ every flip must agree, while around zero the ups and downs undo each other. Distance grows with the <em>square root</em> of the number of steps.</p>
<p>This is the <b>square-root-of-time rule</b> used on every trading desk. If daily returns are uncorrelated and have standard deviation $\sigma_d$, the return over $n$ days has standard deviation $\sigma_d\sqrt n$. With 252 trading days, a daily volatility of 1.3% becomes $1.3\%\times\sqrt{252}=20.6\%$ a year.</p>

<h3>Smaller and faster steps, until the coin disappears</h3>
<p>A coin moves once per flip, while a price can move at any moment. So fit $n$ flips into each unit of time and let every step have size $h$. After time $t$ there have been $nt$ flips, so the variance of the position is $nt\,h^2$. What should $h$ be when $n$ becomes very large?</p>
<table><tr><th>Step size $h$</th><th>Variance at time $t$</th><th>As $n\to\infty$</th></tr>
<tr><td>$1/n$</td><td>$t/n$</td><td>goes to 0, the motion freezes</td></tr>
<tr><td>$1$</td><td>$nt$</td><td>explodes</td></tr>
<tr><td>$1/\sqrt n$</td><td>$t$</td><td>stays exactly $t$</td></tr></table>
<p>Only $h=1/\sqrt n$ gives a limit that is alive and finite. That is the scaling in the chart above:</p>
$$W^{(n)}_t=\frac1{\sqrt n}\sum_{i=1}^{nt}\varepsilon_i$$
<p>By the {{central-limit-theorem|central limit theorem}} the sum of many small independent flips becomes normal, so $W^{(n)}_t$ approaches a normal variable with mean 0 and variance $t$. The same holds for the change between any two dates $s$ and $t$, which uses only the flips in between and is therefore independent of everything before $s$. These facts survive in the limit and become a definition.</p>
<div class="def"><p><b>Definition: Brownian motion.</b> A process $W_t$, $t\ge0$, with</p><ul>
<li>$W_0=0$;</li><li>independent increments: $W_t-W_s$ does not depend on anything that happened up to time $s$;</li><li>normal increments: $W_t-W_s\sim N(0,\,t-s)$;</li><li>continuous paths: no jumps.</li></ul></div>
<p>Donsker proved in 1951 that the whole path of $W^{(n)}$, with its maximum, its crossings and everything else, converges to this object. The individual steps may have any distribution, as long as they are independent with mean 0 and variance 1. That is why one model serves for so many different markets.</p>
<p>One consequence is used all the time. For $s\le t$ write $W_t=W_s+(W_t-W_s)$. The second part is independent of the first, so</p>
$$\operatorname{Cov}(W_s,W_t)=\operatorname{Var}(W_s)+0=s=\min(s,t)$$

<h3>Quadratic variation: the squares settle down</h3>
<p>We have the process. What does one of its paths look like from close by? Cut the interval from 0 to $t$ into $n$ equal pieces of length $\Delta=t/n$ and let $\Delta W_i$ be the change over piece $i$. Add up the <em>squares</em> of all the changes:</p>
$$Q_n=\sum_{i=1}^n(\Delta W_i)^2$$
<div class="thm"><p><b>Result.</b> $E[Q_n]=t$ and $\operatorname{Var}(Q_n)=\dfrac{2t^2}{n}$. So as the pieces shrink, $Q_n$ converges to $t$, a number with no randomness left in it.</p></div>
<ol class="steps">
<li><p><b>The mean of one square.</b> $\Delta W_i\sim N(0,\Delta)$ has mean zero, so $E[(\Delta W_i)^2]$ is its variance, $\Delta$. Adding $n$ of them gives $n\Delta=t$.</p></li>
<li><p><b>The variance of one square.</b> Write $\Delta W_i=\sqrt\Delta\,Z$ with $Z$ standard normal. Then $(\Delta W_i)^2=\Delta Z^2$ and $\operatorname{Var}=\Delta^2\operatorname{Var}(Z^2)=\Delta^2\big(E[Z^4]-E[Z^2]^2\big)$.</p></li>
<li><p><b>The fourth moment of a normal is 3.</b> Because $\varphi'(z)=-z\varphi(z)$, integration by parts gives $E[Z^4]=\int z^3\cdot z\varphi(z)\,dz=3\int z^2\varphi(z)\,dz=3$. So the variance of one square is $\Delta^2(3-1)=2\Delta^2$.</p></li>
<li><p><b>Add up.</b> The pieces are independent, so variances add: $\operatorname{Var}(Q_n)=n\cdot2\Delta^2=n\cdot\frac{2t^2}{n^2}=\frac{2t^2}{n}$, which goes to zero.</p></li>
<li><p><b>Conclude.</b> By Chebyshev's inequality from {{law-of-large-numbers}}, a variable with mean $t$ and vanishing variance is within any small distance of $t$ with probability tending to 1.</p></li>
</ol>
<p>In plain words: each squared step is random, but there are so many independent ones that their total is not. For the coin walk the statement is exact for every $n$, since each squared step is $1/n$ whichever way the coin falls. In the default chart, 64 flips give steps of $1/\sqrt{64}=0.125$, and $64\times0.125^2=1$. That is the constant 1.000 under the chart.</p>
<p>A smooth function behaves in the opposite way. If $x(t)$ has a derivative bounded by $c$, each change is at most $c\Delta$ and the sum of squares is at most $n\,c^2\Delta^2=c^2t^2/n\to0$. Ordinary calculus can ignore squared changes. Calculus with Brownian motion cannot, and {{ito-lemma}} is built on that difference.</p>

<h3>The length and the slope do not settle</h3>
<p>The squares add up to a fixed number. What about the total distance travelled, $L_n=\sum|\Delta W_i|$? Bound the sum of squares by pulling out the largest step:</p>
$$Q_n\le\max_i|\Delta W_i|\cdot L_n$$
$$\text{so}\quad L_n\ge\frac{Q_n}{\max_i|\Delta W_i|}$$
<p>The path is continuous, so its largest step over tiny pieces goes to zero, while $Q_n$ stays near $t>0$. The right side goes to infinity. <b>A Brownian path has infinite length over any interval</b>, however short. On the chart this is the figure “distance walked”. For $n$ flips it is $n\cdot\frac1{\sqrt n}=\sqrt n$: 8 for the default 64 flips, and it never stops growing.</p>
<p>Nor does the path have a slope. The average slope over a small interval is $\Delta W/\Delta\sim N(0,1/\Delta)$, with standard deviation $1/\sqrt\Delta$. For a derivative to exist this ratio should settle as $\Delta\to0$. It spreads out without limit. Zooming in never reveals a straight line: by the scaling rule, a piece of duration $c$, stretched by $1/c$ in time and by $1/\sqrt c$ in height, is again a Brownian motion, just as rough as the whole. Mörters and Peres prove the full statement, that with probability 1 there is no slope at any instant.</p>

<h3>Touching a level on the way: the reflection principle</h3>
<p>So far we know where the path ends and how rough it is. The last part of the question is about the journey. A barrier option, a stop-loss and a margin call all depend on the highest or lowest point of the path, never on the end alone. Let $M_t=\max_{s\le t}W_s$ and take a level $a>0$. When does the path reach $a$ before time $t$?</p>
<div class="thm"><p><b>Result: the reflection principle.</b> For $a>0$ and $b\le a$,</p>
$$P(M_t\ge a)=2\,P(W_t\ge a)$$
$$P(M_t\ge a,\;W_t\le b)=P(W_t\ge 2a-b)$$</div>
<ol class="steps">
<li><p><b>Wait for the first touch.</b> Let $\tau$ be the first time the path is at $a$. From then on the future steps are independent of the past and symmetric. (That this holds at the random time $\tau$, as it does at a fixed time, is called the strong Markov property. For the coin walk it is immediate: the next flip does not know why you started watching.)</p></li>
<li><p><b>Reflect.</b> Take any path that touches $a$ and flip every step after $\tau$. You get another path that touches $a$ at the same moment and is exactly as likely. This is the blue line in the second chart. A path that ended at $b\le a$ now ends at $a+(a-b)=2a-b$.</p></li>
<li><p><b>Match them.</b> So the paths that touch $a$ and end at or below $b$ pair up one to one with the paths that touch $a$ and end at or above $2a-b$. But a path that ends at or above $2a-b\ge a$ must have touched $a$, because it is continuous, so the condition can be dropped. This is the second formula.</p></li>
<li><p><b>Add the two cases.</b> With $b=a$: $P(M_t\ge a,W_t\le a)=P(W_t\ge a)$. Paths ending above $a$ have touched it for certain and contribute $P(W_t>a)$. The total is $2P(W_t\ge a)=2\big(1-N(a/\sqrt t)\big)$.</p></li>
</ol>
<p>So <b>touching a level is twice as likely as ending beyond it</b>. Two further facts drop out. $P(M_t\ge a)=P(|W_t|\ge a)$, so the maximum has the same distribution as the size of $W_t$, with average $E[M_t]=\sqrt{2t/\pi}$. And as $t\to\infty$ the probability of touching goes to $2(1-N(0))=1$: every level is reached sooner or later, however far away.</p>
<p>It may be much later. The chance of still waiting at time $t$ is $P(\tau>t)=2N(a/\sqrt t)-1\approx0.8\,a/\sqrt t$. For $a=1$ it is 8.0% after 100 units of time and still 0.8% after 10,000. The average wait is the area under this curve, and because $1/\sqrt t$ falls so slowly the area is infinite. Certain to arrive, with no finite average waiting time: remember this pair when somebody promises that a price will “come back”.</p>
<div class="eg"><p><b>How many walks touch level 1 on the default chart?</b> With steps of 0.125 this is 8 steps up. The mirror argument for the walk gives $P(\text{touch})=P(S_{64}\ge8)+P(S_{64}>8)$, where the second term is strict because a walk that ends exactly on the level is its own mirror image. The binomial distribution gives $0.1909+0.1302=0.3211$. In the limit the answer is $2(1-N(1))=2\times0.1587=0.3173$. Compare both with the share measured on the chart, which comes from 4,000 simulated walks.</p></div>
<div class="eg"><p><b>A stop-loss.</b> A share has a volatility of 20% a year. Ignore drift. Over three months the standard deviation is $20\%\times\sqrt{0.25}=10\%$. The chance of being more than 10% down at the end is $N(-1)=15.9\%$. The chance that a stop placed 10% below is hit at some point is twice that, 31.7%. With the stop at 20%, two standard deviations away, about one path in 44 ends beyond it and one in 22 touches it.</p></div>

<h3>In practice, and the traps</h3>
<p>Brownian motion is the shock term of nearly every model that follows. {{geometric-brownian-motion}} feeds it into percentage returns, {{mean-reversion}} ties it to a normal level, and the reflection principle returns in {{exotic-options}} to price barriers. On its own it leaves out what real prices also do: they jump, they pause at night, and their volatility changes.</p>
<div class="trap"><p><b>Common mistake.</b> Scaling volatility by $\sqrt n$ when returns are correlated. If neighbouring returns have correlation $\rho$, the two-day variance is $2\sigma^2(1+\rho)$ and not $2\sigma^2$. Smoothed prices, such as those of property funds or illiquid bonds, have positive correlation, so the rule makes them look safer than they are.</p></div>
<div class="trap"><p><b>Common mistake.</b> Treating $\Delta W/\Delta t$ as a speed. It does not settle when the step shrinks. The next chapters write $dW$ as shorthand for the change over a very small step, to be added up. Dividing it by $dt$ produces nonsense.</p></div>
<div class="trap"><p><b>Common mistake.</b> Checking a barrier only at daily closing prices and using the continuous formula. The true maximum lies between the closes, so the observed maximum is lower and is hit less often.</p></div>

<h3>Back to the question</h3>
<p>How far in a month? Independent moves add their variances, so a daily volatility of 1.3% becomes $1.3\%\times\sqrt{21}=6.0\%$ over 21 trading days. What kind of object is the path? The limit of ever faster coin flips with steps $1/\sqrt n$: continuous, without a slope, infinitely long, and with squared steps that add up to the elapsed time. How likely is it to touch a level on the way? Twice as likely as ending beyond it. A stop one standard deviation away is hit 31.7% of the time, although only 15.9% of the paths finish there.</p>`,
ex:[
[String.raw`<p>A fund has daily volatility 1.3%. (a) What is its weekly volatility (5 days) under the square-root rule? (b) Suppose neighbouring daily returns have correlation 0.2. What is the two-day volatility, and what does the rule say?</p>`,
 String.raw`<p>(a) Variances of uncorrelated returns add, so five days have variance $5\times0.013^2$ and volatility $0.013\sqrt5=2.91\%$.</p><p>(b) For two returns with the same variance, $\operatorname{Var}(r_1+r_2)=\sigma^2+\sigma^2+2\rho\sigma^2=2\sigma^2(1+\rho)$. With $\rho=0.2$ this is $2.4\times0.013^2$, so the volatility is $0.013\sqrt{2.4}=2.01\%$. The rule gives $0.013\sqrt2=1.84\%$ and understates the risk by about 9%.</p><p>The rule is not a law of nature. It is the statement “the returns are uncorrelated with equal variance”, and it is as good as that statement.</p>`],
[String.raw`<p>Brownian motion is at $W_1=1.5$. What is the distribution of $W_4$ given this information, and how likely is it that $W_4$ is positive?</p>`,
 String.raw`<p>Write $W_4=W_1+(W_4-W_1)$. The first part is now known, 1.5. The second is independent of the past and $N(0,3)$, because three units of time remain. So $W_4\sim N(1.5,\,3)$.</p><p>$P(W_4>0)=P\big(Z>\frac{0-1.5}{\sqrt3}\big)=N(0.866)=0.807$.</p><p>Note what did not matter: how the path got to 1.5. A process whose future depends on the past only through the present is called Markov, and you met the discrete version in {{markov-chains}}.</p>`],
[String.raw`<p>A trader places a stop-loss below the market and is stopped out. Assume the price is a Brownian motion without drift. What is the probability that at the planned closing date the price would have been back <em>above</em> the stop? Does it depend on how far away the stop was?</p>`,
 String.raw`<p>By the reflection principle $P(\text{touch})=2P(\text{end beyond the stop})$. So $$P(\text{end beyond}\mid\text{touch})=\frac{P(\text{end beyond})}{P(\text{touch})}=\frac12$$ and the chance of being back on the good side is also one half.</p><p>It does not depend on the distance, on the volatility or on the date. After the touch the price is a fresh fair game that starts at the stop, and by symmetry it finishes on either side equally often.</p><p>This surprises most traders, who remember the trades that “would have recovered”. Half of them always do. It is not evidence that the stop was badly placed, and equally the stop does not add value by itself in a market without drift. What it does is limit the size of the loss.</p>`],
[String.raw`<p>In a walk of 10 fair flips, what is the exact probability of being at $+4$ or higher at some moment? Use the mirror argument, not simulation.</p>`,
 String.raw`<p>The mirror argument for a walk gives $P(\max\ge4)=P(S_{10}\ge4)+P(S_{10}>4)$: paths that end at or above 4 have touched it, and paths that touched it and ended below 4 match those ending above 4.</p><p>With $u$ ups, $S_{10}=2u-10$. So $S_{10}\ge4$ means $u\ge7$, which happens in $\binom{10}7+\binom{10}8+\binom{10}9+\binom{10}{10}=120+45+10+1=176$ ways. $S_{10}>4$ means $u\ge8$, in $45+10+1=56$ ways.</p><p>The total is $\frac{176+56}{1024}=\frac{232}{1024}=0.2266$. Listing all 1,024 sequences by computer gives the same 232. The Brownian formula $2(1-N(4/\sqrt{10}))=0.206$ is already close with only 10 flips.</p>`],
[String.raw`<p><b>Harder.</b> You simulate prices only at the start and the end of a day and want to know whether a barrier at $a$ was hit in between. Show that for $b<a$ $$P(M_t\ge a\mid W_t=b)=e^{-2a(a-b)/t}$$ Then evaluate it for $t=1$, $a=1$ and an end point of $b=0.5$.</p>`,
 String.raw`<p><b>Step 1.</b> Start from the joint formula $P(M_t\ge a,W_t\le b)=P(W_t\ge2a-b)=1-N\big(\frac{2a-b}{\sqrt t}\big)$.</p><p><b>Step 2.</b> The probability of touching $a$ <em>and</em> ending in a tiny interval around $b$ is the derivative with respect to $b$ times the width. The derivative is $\frac1{\sqrt t}\varphi\big(\frac{2a-b}{\sqrt t}\big)$: one minus sign comes from the formula and one from the chain rule, and they cancel.</p><p><b>Step 3.</b> The probability of ending near $b$ at all has density $\frac1{\sqrt t}\varphi\big(\frac b{\sqrt t}\big)$. A conditional probability is the ratio of the two: $$\frac{\varphi\big((2a-b)/\sqrt t\big)}{\varphi\big(b/\sqrt t\big)}=\exp\Big(-\frac{(2a-b)^2-b^2}{2t}\Big)$$</p><p><b>Step 4.</b> Expand: $(2a-b)^2-b^2=4a^2-4ab=4a(a-b)$. Dividing by $2t$ gives $e^{-2a(a-b)/t}$.</p><p>For $a=1$, $b=0.5$, $t=1$ the result is $e^{-1}=0.368$. A path that ends only halfway to the barrier has nevertheless touched it more than one time in three. Professional pricing code uses this formula to correct simulations with few time steps, so that no barrier hit is missed.</p>`]],
f:[['Random walk',String.raw`E[S_n]=0,\qquad \operatorname{Var}(S_n)=n`,'Sum of $n$ independent flips of size 1. The typical distance is $\\sqrt n$.'],
 ['Brownian motion',String.raw`W_t-W_s\sim N(0,t-s),\qquad \operatorname{Cov}(W_s,W_t)=\min(s,t)`,'Independent increments, continuous paths, $W_0=0$.'],
 ['Quadratic variation',String.raw`\sum(\Delta W_i)^2\to t,\qquad \operatorname{Var}\Big(\sum(\Delta W_i)^2\Big)=\frac{2t^2}{n}`,'For $n$ equal steps between 0 and $t$. The source of the rule $dW^2=dt$.'],
 ['Reflection principle',String.raw`P\big(\max_{s\le t}W_s\ge a\big)=2\Big(1-N\big(\tfrac{a}{\sqrt t}\big)\Big)`,'Touching a level $a>0$ is twice as likely as ending beyond it.'],
 ['Barrier hit between two dates',String.raw`P(M_t\ge a\mid W_t=b)=e^{-2a(a-b)/t}`,'$M_t$ is the maximum up to $t$, and $b<a$. Used to correct simulated barriers.']],
read:[['shreve2','Chapter 3, Brownian Motion','The standard treatment for finance: scaled walks, quadratic variation, first passage and reflection.'],['blitzstein','Chapter 10, Inequalities and limit theorems','If the central limit theorem or Chebyshev’s inequality felt shaky.'],['morters','The opening chapters','The full proofs, including why the path has no slope anywhere.'],['bachelier','','The thesis that used Brownian motion for prices five years before Einstein used it for molecules. Interesting for the history.']]});

Q.theory('martingales',{needs:['conditional-probability','random-variables','random-walk'],
body:String.raw`
<h3>The question</h3>
<p>Here is a system for betting on a fair coin. Stake 1. If you lose, stake 2. If you lose again, stake 4, and keep doubling until you win. The first win repays all earlier losses and leaves a profit of exactly 1. A win must come sooner or later, so you make 1 for certain, and then you start again.</p>
<p>The arithmetic is correct, and yet the system does not work. To see exactly where it fails, and to prove that no cleverer system can work either, we need a precise definition of a fair game. The same definition is the foundation of option pricing.</p>

<h3>A fair game: the best forecast is where you stand</h3>
<p>Fairness is a statement about forecasts, and a forecast depends on what you know. Write $\mathcal F_t$ for everything known at time $t$. In a coin game $\mathcal F_n$ is the list of the first $n$ results. Information only grows: whatever is known on Monday is still known on Tuesday. A growing family of information sets is called a <b>filtration</b>.</p>
<p>$E[X\mid\mathcal F_t]$ is the best forecast of $X$ using only that information. From {{conditional-probability}} we need three rules.</p>
<ul>
<li><b>Known things come out.</b> If $Y$ is known at time $t$, then $E[YX\mid\mathcal F_t]=Y\,E[X\mid\mathcal F_t]$.</li>
<li><b>Irrelevant information drops out.</b> If $X$ is independent of $\mathcal F_t$, then $E[X\mid\mathcal F_t]=E[X]$.</li>
<li><b>Tower property.</b> For $s\le t$, $E\big[E[X\mid\mathcal F_t]\mid\mathcal F_s\big]=E[X\mid\mathcal F_s]$. Today's forecast of tomorrow's forecast is today's forecast. If you already knew that you would be more optimistic tomorrow, you would be more optimistic now.</li>
</ul>
<div class="def"><p><b>Definition: martingale.</b> A process $M_t$ is a martingale if its value is known at time $t$, if $E|M_t|$ is finite, and if</p>
$$E[M_t\mid\mathcal F_s]=M_s\qquad\text{for all } s\le t$$
<p>If the forecast is at least the current value ($\ge$) it is a <b>submartingale</b>, a game in your favour. If it is at most the current value ($\le$) it is a <b>supermartingale</b>, a game against you, like roulette.</p></div>
<p>In discrete time it is enough to check one step ahead, because the tower property chains the steps together: $E[M_{n+2}\mid\mathcal F_n]=E[E[M_{n+2}\mid\mathcal F_{n+1}]\mid\mathcal F_n]=E[M_{n+1}\mid\mathcal F_n]=M_n$. Taking ordinary expectations also gives $E[M_t]=M_0$: the average never moves.</p>

<p><b>The fair walk is one.</b> The next flip is independent of the past with mean zero, so $E[S_{n+1}\mid\mathcal F_n]=S_n+E[\varepsilon_{n+1}]=S_n$. The same argument works for $W_t$.</p>

<h3>Why no system beats a fair game</h3>
<p>Now let a player bet on such a game. Let $M$ be a martingale, for example the running total of a fair coin. In round $i$ you stake $H_i$. You may choose it with any rule you like, using all past results, but you must choose it <em>before</em> round $i$ is played. Your profit after $n$ rounds is</p>
$$G_n=\sum_{i=1}^nH_i\,(M_i-M_{i-1})$$
<div class="thm"><p><b>Result.</b> If the stakes are bounded and each is decided before its round, then $G_n$ is a martingale. In particular $E[G_n]=0$ for every $n$.</p></div>
<p>The proof is short. Given $\mathcal F_{n-1}$ the stake $H_n$ is known, so it comes out of the expectation:</p>
$$E[G_n-G_{n-1}\mid\mathcal F_{n-1}]$$
$$=H_n\,E[M_n-M_{n-1}\mid\mathcal F_{n-1}]=H_n\cdot0=0$$
<p>Each round is fair whatever you stake, and a sum of fair rounds is fair. A betting system can reshape the distribution of results, as the lower chart shows. It cannot move the average.</p>
<p>The same line settles unfair games. If each round is won with probability $p$, then $E[M_n-M_{n-1}\mid\mathcal F_{n-1}]=2p-1$, and adding up the rounds gives</p>
$$E[G_n]=(2p-1)\,E\Big[\sum_{i=1}^nH_i\Big]$$
<p>The average result is the edge times the money staked, whatever the system. At a roulette table with $p=\frac{18}{37}$ the edge is $-\frac1{37}$, so every 100 staked costs 2.70 on average. A system changes how much is staked and never the price per unit.</p>

<h3>Does it help to stop at a clever moment?</h3>
<p>The result holds for a fixed number of rounds. The doubling player has no fixed number: the plan is to stop when ahead. A <b>stopping time</b> $\tau$ is a random time you can act on: at every moment you know whether it has arrived. “The first time I am 10 ahead” is one. “The moment of tonight's highest point” is not, because you recognise it only afterwards.</p>
<div class="thm"><p><b>Optional stopping theorem.</b> Let $M$ be a martingale and $\tau$ a stopping time. Then $E[M_\tau]=M_0$, provided that one of these holds:</p>
<ol><li>there is a fixed time limit: $\tau\le N$ for some number $N$;</li><li>$\tau$ is finite with probability 1 and $|M|$ stays below a fixed bound $C$ until $\tau$;</li><li>$E[\tau]$ is finite and single steps of $M$ are bounded.</li></ol></div>
<ol class="steps">
<li><p><b>Stopping is a betting system.</b> Stake 1 in round $i$ if you have not stopped yet, and 0 afterwards. Whether you have stopped is known before round $i$, so the rule is allowed. The resulting wealth is $M$ frozen at $\tau$, written $M_{n\wedge\tau}$, where $n\wedge\tau$ is the smaller of the two. By the previous result $E[M_{n\wedge\tau}]=M_0$ for every $n$.</p></li>
<li><p><b>Case 1.</b> Take $n=N$. Then $N\wedge\tau=\tau$ and the theorem is proved.</p></li>
<li><p><b>Case 2.</b> $M_\tau$ and $M_{n\wedge\tau}$ differ only if $\tau>n$, and then by at most $2C$. So $|E[M_\tau]-M_0|\le2C\,P(\tau>n)$, which goes to zero as $n$ grows.</p></li>
<li><p><b>Case 3.</b> If steps are at most $c$, the difference is at most $c(\tau-n)$ on the event $\tau>n$. Its average is the tail of the finite sum $E[\tau]=\sum_kP(\tau>k)$, which also goes to zero.</p></li>
</ol>

<h3>What is wrong with doubling</h3>
<p>For the doubling system $\tau$ is the first win. It is finite with probability 1, and even $E[\tau]=2$. But the steps are not bounded: before the win in round $k$ you have to stake $2^{k-1}$, and that happens with probability $2^{-k}$. The average size of the winning stake is $\sum_k2^{k-1}2^{-k}=\frac12+\frac12+\dots=\infty$. None of the three conditions holds, and the conclusion $E[M_\tau]=0$ fails: it is 1.</p>
<p>Now bring real money. With $2^k-1$ in your pocket you can survive $k-1$ losses in a row, and the $k$-th ruins you. With 63 you win 1 in 98.4% of cases and lose all 63 in the other 1.6%:</p>
<table><tr><th>Money</th><th>Win 1</th><th>Lose all</th><th>Average</th></tr>
<tr><td>7</td><td>$7/8$</td><td>$1/8$</td><td>$\frac78-\frac18\cdot7=0$</td></tr>
<tr><td>63</td><td>$63/64$</td><td>$1/64$</td><td>$\frac{63}{64}-\frac{63}{64}=0$</td></tr>
<tr><td>1,023</td><td>$99.9\%$</td><td>$1/1024$</td><td>$0$</td></tr></table>
<p>More money makes the disaster rarer and larger in the same proportion. The profit of “1 for certain” exists only for a player with infinite wealth and infinite time.</p>
<div class="eg"><p><b>A whole evening, the default chart.</b> The player starts again after every win: doubling with 63 to lose, 50 rounds, fair coin. Following all possible results exactly (by computer, round by round) gives:</p>
<ul><li>67.4% of players end ahead, with an average profit of 24.4;</li><li>32.6% end behind, with an average loss of 50.6;</li><li>balance: $0.674\times24.43-0.326\times50.58=16.47-16.47=0$.</li></ul>
<p>Two out of three evenings are a success, and the system is worth nothing. Press “New random sample” and watch the simulated average wander a little around zero while the theory stays put.</p></div>

<h3>New fair games out of old ones</h3>
<p>Optional stopping is more than a warning. Applied to the right martingale it computes probabilities and waiting times. The walk itself is one candidate, and more are hidden inside it: take a function of the walk and remove its predictable growth.</p>
<p><b>The squared walk minus time, $S_n^2-n$.</b> Expand the square and use the rules:</p>
$$E[S_{n+1}^2\mid\mathcal F_n]=S_n^2+2S_n\underbrace{E[\varepsilon_{n+1}]}_{0}+\underbrace{E[\varepsilon_{n+1}^2]}_{1}=S_n^2+1$$
<p>The square grows by 1 per step on average. Subtracting $n$ removes the growth and leaves a martingale.</p>
<p><b>The Brownian version, $W_t^2-t$.</b> With $W_t=W_s+(W_t-W_s)$,</p>
$$E[W_t^2\mid\mathcal F_s]=W_s^2+2W_s\cdot0+(t-s)$$
<p>so $E[W_t^2-t\mid\mathcal F_s]=W_s^2-s$.</p>
<p><b>The exponential martingale, $\exp\!\big(aW_t-\tfrac12a^2t\big)$.</b> The increment $X=W_t-W_s$ is $N(0,t-s)$ and independent of $\mathcal F_s$. Its moment generating function is $E[e^{aX}]=e^{a^2(t-s)/2}$ (complete the square in the integral, as in {{distributions}}). Therefore</p>
$$E\big[e^{aW_t-\frac12a^2t}\mid\mathcal F_s\big]=e^{aW_s-\frac12a^2t}\,e^{\frac12a^2(t-s)}=e^{aW_s-\frac12a^2s}$$
<p>This one drives {{geometric-brownian-motion}} and is the weight used in {{change-of-measure}}.</p>
<p><b>Any forecast that is kept up to date, $M_t=E[X\mid\mathcal F_t]$.</b> Here $X$ is a quantity that will be known at the end. The tower property is the whole proof: $E[M_t\mid\mathcal F_s]=E\big[E[X\mid\mathcal F_t]\mid\mathcal F_s\big]=E[X\mid\mathcal F_s]=M_s$. Let $X$ be 1 if two coins both show heads. The forecast starts at $\frac14$. After the first coin it is $\frac12$ or 0, with average $\frac14$. New information moves a good forecast, and never in a direction you could have known.</p>

<h3>Gambler's ruin: how likely, and how long?</h3>
<p>You play a fair game for 1 per round until you have won $G$ or lost $B$. How likely is success, and how long does it take? In every stretch of $B+G$ rounds there is some fixed chance of a straight run of wins that ends the game, so it ends with probability 1. Until then $|S_n|\le\max(B,G)$. Condition 2 holds for $S_n$.</p>
$$0=E[S_\tau]=G\,p-B(1-p)$$
$$P(\text{reach }G\text{ first})=p=\frac{B}{B+G}$$
<p>For the duration use $S_n^2-n$. For the frozen game $E[n\wedge\tau]=E[S_{n\wedge\tau}^2]$. Let $n\to\infty$: the left side rises to $E[\tau]$ and the right side stays bounded and tends to $E[S_\tau^2]$, so</p>
$$E[\tau]=G^2\frac{B}{B+G}+B^2\frac{G}{B+G}=B\,G$$
<p>The same two formulas hold for Brownian motion, by the same argument. If the coin is unfair, with win chance $p\ne\frac12$ and $q=1-p$, the process $(q/p)^{S_n}$ is a martingale, since $p\cdot\frac qp+q\cdot\frac pq=q+p=1$, and it gives $P(\text{reach }G\text{ first})=\dfrac{1-(q/p)^B}{1-(q/p)^{B+G}}$.</p>
<div class="eg"><p><b>Quit while ahead</b> with $B=31$ and $G=5$: $31/36=86.1\%$ of players go home happy after an average of $31\times5=155$ rounds, and $0.861\times5-0.139\times31=0$.</p></div>

<h3>Why finance cares</h3>
<p>A market is full of players who look for a system. If the discounted price of a traded asset had a predictable upward or downward drift beyond what its risk deserves, somebody would trade on it. Pricing theory makes this exact: when no arbitrage is possible there are probabilities, called $Q$, under which every <b>discounted price is a martingale</b>. The price today is then the forecast of the discounted payoff. You will see it with coins in {{binomial-tree}} and in continuous time in {{change-of-measure}}.</p>
<div class="trap"><p><b>Common mistake.</b> Judging a strategy by how often it wins. Selling insurance, averaging down and doubling all win most of the time. A win rate says nothing until you know the size of the losses.</p></div>
<div class="trap"><p><b>Common mistake.</b> “Martingale” does not mean unpredictable in every respect. Only the <em>mean</em> of the next change is zero. Its size can be highly predictable, as in {{volatility-clustering}}.</p></div>
<div class="trap"><p><b>Common mistake.</b> Using optional stopping without checking a condition. Let $\tau$ be the first time a Brownian motion reaches 1. The reflection principle says that this happens with probability 1, so $W_\tau=1$ always, and $E[W_\tau]=1\ne0$. There is no contradiction: the waiting time has infinite mean and the losses on the way have no limit.</p></div>

<h3>Back to the doubling player</h3>
<p>The step that fails is “for certain”. A fair game is one whose best forecast is its present value. Stakes chosen before each round keep it fair, and so does stopping, as long as time or money is limited. With 63 in the pocket, one round of doubling wins 1 in 98.4% of cases and loses 63 in 1.6%. Over an evening of 50 rounds, 67.4% of players end ahead and the average is still zero. The system sells rare large losses for frequent small gains, at exactly the fair price.</p>`,
ex:[
[String.raw`<p>$S_n$ is the fair walk. Its cube has $E[S_n^3]=0$ for every $n$, by symmetry. Is $S_n^3$ a martingale? If not, what has to be subtracted?</p>`,
 String.raw`<p>Compute one step ahead: $$E[(S_n+\varepsilon)^3\mid\mathcal F_n]$$ $$=S_n^3+3S_n^2E[\varepsilon]+3S_nE[\varepsilon^2]+E[\varepsilon^3]$$ $$=S_n^3+3S_n$$ This is not $S_n^3$, so the cube is not a martingale. If you stand at $+5$ you expect the cube to rise by 15, and at $-5$ to fall by 15.</p><p>A constant average is therefore weaker than being a martingale. The definition asks for a fair forecast from <em>every</em> position, and not for fairness on average over all positions.</p><p>To repair it, try $S_n^3-3nS_n$. One step ahead: $S_n^3+3S_n-3(n+1)S_n=S_n^3-3nS_n$. It works. The Brownian version is $W_t^3-3tW_t$.</p>`],
[String.raw`<p>A trader takes profit at $+1\%$ and cuts losses at $-2\%$. After 300 trades, 66% were winners. Is this evidence of skill? Ignore costs and assume that prices move continuously.</p>`,
 String.raw`<p>Without any skill the trade is a gambler's ruin problem with $G=1$ and $B=2$. The chance of reaching the profit first is $\frac{B}{B+G}=\frac23=66.7\%$.</p><p>So 66% winners is what a coin would achieve. The average trade makes $0.667\times1\%-0.333\times2\%=0$.</p><p>Is 66% significantly different from $66.7\%$? The standard error of a proportion over 300 trades is $\sqrt{\frac{2/9}{300}}=2.7$ points, so the result is well inside the noise.</p><p>The win rate is set by where you put the two exits. Skill would show up as a win rate <em>above</em> $\frac{B}{B+G}$ by several standard errors.</p>`],
[String.raw`<p>You have 100 and need 200 tonight. The only casino offers an even-money bet with win chance $18/37$. Compare betting 1 at a time with staking everything at once. Which is better, and why?</p>`,
 String.raw`<p>Here $q/p=19/18=1.0556$. With bets of 1, $B=G=100$, and $$P=\frac{1-1.0556^{100}}{1-1.0556^{200}}=\frac1{1+1.0556^{100}}=\frac1{1+222.9}=0.0045$$ The middle step uses $1-x^2=(1-x)(1+x)$. Less than half a percent.</p><p>One bold bet succeeds with probability $18/37=48.6\%$, which is over a hundred times better.</p><p>The reason is the last figure under the chart: average loss equals edge times money staked. Playing for 1 at a time you stay for thousands of rounds and stake thousands of units, and the house takes $1/37$ of all of it. The bold player exposes 100 once. In a game against you, play as little as possible. In a game in your favour the logic is reversed, and many small bets are the way to let the law of large numbers work for you.</p>`],
[String.raw`<p>You flip a fair coin until you see the pattern HH, and in a second experiment until you see HT. Both patterns have probability $\frac14$ on any two given flips. Do they take equally long on average? Use a fair casino to find out.</p>`,
 String.raw`<p>Before each flip a new gambler arrives and pays 1 to bet on the pattern. For HH he stakes his 1 on H. If he wins he has 2 and stakes it all on H again, and so on. All bets are fair, so the casino's total profit is a martingale starting at 0. The game ends at $\tau$, when the pattern first appears. $E[\tau]$ is finite because every pair of flips has chance $\frac14$ of finishing, and the casino's profit moves by a bounded amount per flip, so condition 3 applies and the average profit at the end is 0.</p><p><b>Pattern HH.</b> The casino has collected $\tau$. Who still holds money? The gambler who came one flip before the end has won twice and holds 4. The gambler who came for the last flip saw H and holds 2. So $E[\tau]-4-2=0$ and $E[\tau]=6$.</p><p><b>Pattern HT.</b> The gambler who came one flip before the end holds 4. The last one bet on H, saw T and holds nothing. So $E[\tau]=4$.</p><p>HH takes 50% longer although the two patterns are equally likely. When HT fails after an H, you still have an H and are halfway there. When HH fails you start from nothing. The method works for every pattern and is due to Li (1980).</p>`],
[String.raw`<p><b>Harder.</b> The logarithm of a fund's value is $X_t=gt+\sigma W_t$ with $g>0$. Find the probability that the fund <em>ever</em> falls to a level $B$ below its starting point (in logs). Apply it to $g=5\%$, $\sigma=20\%$ and a fall of 20%.</p>`,
 String.raw`<p><b>Step 1, find a martingale.</b> Try $e^{-\theta X_t}=e^{-\theta gt-\theta\sigma W_t}$. The exponential martingale with $a=-\theta\sigma$ is $e^{-\theta\sigma W_t-\frac12\theta^2\sigma^2t}$. The two agree if $\theta g=\frac12\theta^2\sigma^2$, so $\theta=\frac{2g}{\sigma^2}$.</p><p><b>Step 2, stop it.</b> Stop when $X$ hits $-B$ or $+G$. One of the two is reached for certain, because the drift carries $X$ upwards. Until then the martingale is bounded between $e^{-\theta G}$ and $e^{\theta B}$, so condition 2 holds. With $p$ the chance of hitting $-B$ first, $$1=p\,e^{\theta B}+(1-p)e^{-\theta G}$$</p><p><b>Step 3, remove the upper level.</b> Let $G\to\infty$. The last term vanishes and $$P(\text{ever fall by }B)=e^{-\theta B}=e^{-2gB/\sigma^2}$$</p><p><b>Numbers.</b> A 20% fall is $B=-\ln0.8=0.2231$. The exponent is $-\frac{2\times0.05\times0.2231}{0.04}=-0.558$ and the probability is $57\%$. A fund with a healthy 5% growth rate more likely than not stands at some point 20% below where you bought it.</p><p>The formula also proves a claim in {{kelly-criterion}}. At full Kelly $g=\frac12S^2$ and $\sigma=S$, with $S$ the Sharpe ratio, so $2g/\sigma^2=1$ and the chance of ever falling to a fraction $x$ is $e^{\ln x}=x$.</p>`]],
f:[['Martingale',String.raw`E[M_t\mid\mathcal F_s]=M_s,\quad s\le t`,'The best forecast of the future value is the present value. $\\mathcal F_s$ is the information at time $s$.'],
 ['Standard martingales',String.raw`W_t,\qquad W_t^2-t,\qquad e^{aW_t-\frac12a^2t}`,'All three for Brownian motion $W$ and any constant $a$.'],
 ['Optional stopping',String.raw`E[M_\tau]=M_0`,'Valid if $\\tau$ is bounded, or $M$ is bounded until $\\tau$, or $E[\\tau]$ is finite and the steps are bounded.'],
 ['Gambler’s ruin, fair game',String.raw`P(G\text{ before }-B)=\frac{B}{B+G},\qquad E[\tau]=BG`,'Also valid for Brownian motion.'],
 ['Chance of ever falling by B',String.raw`e^{-2gB/\sigma^2}`,'For $X_t=gt+\\sigma W_t$ with $g>0$. $B$ is measured in the units of $X$, for a fund in logs.']],
read:[['shreve1','The chapters on probability on coin toss space and on random walk','Martingales with nothing harder than coin tosses, and their link to pricing.'],['williams','The part on discrete-time martingales','Short, lively and rigorous. The source of the “you can’t beat the system” presentation.'],['li80','','The casino argument for patterns in full generality.'],['mit18s096','The lectures on stochastic processes','The same material on video, with proofs at the board.']]});

Q.theory('ito-lemma',{needs:['taylor-series','martingales','stochastic-integral'],
body:String.raw`
<h3>The question</h3>
<p>You own an option. Its value is some function $f$ of the share price, and the share price moves randomly. How does the value of the option move? Or: you have a model for a share price and need the behaviour of its logarithm. In both cases you know how $x$ moves and want to know how $f(x)$ moves.</p>
<p>For smooth motion this is the chain rule, $df=f'(x)\,dx$. For random motion the chain rule gives a wrong answer. The error is systematic, and it has a formula.</p>

<h3>Where the chain rule fails: the square</h3>
<p>Take the simplest curved function, $f(x)=x^2$, along a Brownian path. The chain rule says $d(W^2)=2W\,dW$, so the changes $2W\,\Delta W$ should add up to $W_T^2$. {{stochastic-integral}} computed that sum, and it gives something else: $\int_0^TW\,dW=\frac12W_T^2-\frac12T$. Turned round, this reads</p>
$$W_T^2=2\int_0^TW_t\,dW_t+T$$
<p>On the chart at its default settings the path ends at $W_1=1.0437$, so the true value is $W_1^2=1.089$. Rebuilding it from 256 steps with the ordinary rule gives 0.102. Adding the elapsed time $T=1$ gives 1.102. The remaining error of 0.013 is the distance between the sum of squared steps, 0.987, and 1.</p>
<p>So we already have a chain rule for one function. The first part is the slope times the change, as in ordinary calculus. The second part, $T$, is new. We want the same for every smooth function.</p>

<h3>The reason: a bend lifts you</h3>
<p>Stand on a curve that bends upwards and take a step of size $h$ to the left or to the right with equal chance. The average of the two heights is above where you stood. On $x^2$ at the point 1, a step of 0.1 leads to 0.81 or 1.21, with average 1.01. In general the lift is about $\frac12f''h^2$, here $\frac12\cdot2\cdot0.01=0.01$. On a curve that bends downwards you sink by the same rule.</p>
<p>For smooth motion such lifts are too small to matter: their sum vanishes when the steps shrink. Brownian motion shakes so hard that during a time $dt$ the squared steps add up to $dt$, and you are lifted by $\frac12f''\,dt$. That is the whole idea. What is left is to check that nothing else survives.</p>

<h3>Which small terms survive</h3>
<p>A change of $f(t,W)$ over a short step contains products of $\Delta t$ and $\Delta W$. Add each product up over all $n=T/\Delta t$ steps and see what remains.</p>
<table><tr><th>Product</th><th>What the sum over all steps does</th><th>Rule</th></tr>
<tr><td>$\Delta t\cdot\Delta t$</td><td>$n\,\Delta t^2=T\,\Delta t\to0$</td><td>$dt^2=0$</td></tr>
<tr><td>$\Delta t\cdot\Delta W$</td><td>mean 0, variance $n\,\Delta t^2\Delta t=T\,\Delta t^2\to0$</td><td>$dt\,dW=0$</td></tr>
<tr><td>$\Delta W\cdot\Delta W$</td><td>mean $T$, variance $2T\,\Delta t\to0$</td><td>$dW^2=dt$</td></tr></table>
<p>The size of $\Delta W$ is about $\sqrt{\Delta t}$, far larger than $\Delta t$ when $\Delta t$ is small. Its square is of the same order as $\Delta t$ and cannot be neglected. The three rules on the right are called the <b>box rules</b>.</p>

<h3>Itô's lemma, derived</h3>
<p>Put the surviving terms together and you have the new chain rule.</p>
<div class="thm"><p><b>Itô's lemma.</b> If $f(t,x)$ has continuous derivatives $f_t$, $f_x$, $f_{xx}$, then</p>
$$df(t,W_t)=f_x\,dW_t+\Big(f_t+\tfrac12f_{xx}\Big)dt$$
<p>with all derivatives taken at $(t,W_t)$.</p></div>
<ol class="steps">
<li><p><b>Cut time into steps.</b> The total change of $f$ is the sum of its changes over the steps: $f(T,W_T)-f(0,0)=\sum\Delta f_i$.</p></li>
<li><p><b>Expand each change</b> with a second-order {{taylor-series|Taylor series}} around the start of the step: $$\Delta f\approx f_t\,\Delta t+f_x\,\Delta W+\tfrac12f_{xx}(\Delta W)^2$$ $$\qquad+\,f_{tx}\,\Delta t\,\Delta W+\tfrac12f_{tt}(\Delta t)^2$$</p></li>
<li><p><b>Drop what vanishes.</b> By the box rules the last two terms add up to nothing.</p></li>
<li><p><b>Check that the next order may be ignored.</b> The third-order term is at most a constant times $|\Delta W|^3$, whose average size is $1.6\,\Delta t^{3/2}$. There are $T/\Delta t$ of them, so together they are of size $T\sqrt{\Delta t}\to0$. The same reasoning explains why the <em>second</em> order may not be ignored: $T/\Delta t$ terms of size $\Delta t$ do not vanish.</p></li>
<li><p><b>Replace $(\Delta W)^2$ by $\Delta t$.</b> The error is $\sum\frac12f_{xx}\big[(\Delta W)^2-\Delta t\big]$. Each bracket has mean 0 and variance $2\Delta t^2$ and is independent of everything before it, so the cross terms vanish as in the Itô isometry of {{stochastic-integral}}. If $|f_{xx}|\le C$ the variance of the whole error is at most $\frac14C^2\cdot2\Delta t^2\cdot\frac T{\Delta t}=\frac12C^2T\,\Delta t\to0$.</p></li>
<li><p><b>Take the limit.</b> $\sum f_x\Delta W$ becomes the Itô integral, since $f_x$ is evaluated at the start of each step. The $\Delta t$ sums become ordinary integrals: $$f(T,W_T)=f(0,0)+\int_0^Tf_x\,dW_t$$ $$\qquad+\int_0^T\Big(f_t+\tfrac12f_{xx}\Big)dt$$</p></li>
</ol>
<p>In words: follow the slope along the random change, then add half the bend times the time that passed. The first part has mean zero, because it is the gain of a strategy decided before each move. The second part does not average out.</p>
<p>We assumed bounded derivatives. For a function like $e^x$ one runs the argument until the path leaves a large interval $[-K,K]$ and then lets $K$ grow.</p>

<div class="eg"><p><b>The square, now in one line.</b> $f=x^2$, $f_x=2x$, $f_{xx}=2$, $f_t=0$. So $d(W^2)=2W\,dW+dt$, the rule we found by hand.</p></div>
<div class="eg"><p><b>The exponential.</b> $f=e^x$ is its own derivative, so $d(e^W)=e^W\,dW+\frac12e^W\,dt$. Let $m(t)=E[e^{W_t}]$. The $dW$ part has mean zero, which leaves $m'(t)=\frac12m(t)$ with $m(0)=1$, so $E[e^{W_t}]=e^{t/2}$. Itô's lemma has turned an average over a normal distribution into a one-line {{differential-equations|differential equation}}. It agrees with the moment generating function of the normal.</p></div>

<h3>The same rule for a price with drift</h3>
<p>So far the random quantity was $W$ itself. Most models have the form $dX_t=a_t\,dt+b_t\,dW_t$, with a drift $a$ and a noise size $b$, both of which may be random. Square it with the box rules: $(dX)^2=a^2dt^2+2ab\,dt\,dW+b^2dW^2=b^2\,dt$. Expanding $f(t,X)$ to second order gives $df=f_t\,dt+f_x\,dX+\frac12f_{xx}(dX)^2$, and after inserting $dX$:</p>
$$df(t,X_t)=\Big(f_t+a\,f_x+\tfrac12b^2f_{xx}\Big)dt+b\,f_x\,dW_t$$
<div class="eg"><p><b>The logarithm of a share price.</b> Let $dS=\mu S\,dt+\sigma S\,dW$. With $f=\ln x$: $f_x=\frac1x$, $f_{xx}=-\frac1{x^2}$, and $(dS)^2=\sigma^2S^2dt$. Then</p>
$$d\ln S=\frac1S\,dS-\frac1{2S^2}\,\sigma^2S^2\,dt=\Big(\mu-\frac{\sigma^2}2\Big)dt+\sigma\,dW$$
<p>The price itself has disappeared from the right side. The logarithm is a Brownian motion with drift, and the drift is lower than $\mu$ because the logarithm bends downwards. With $\mu=8\%$ and $\sigma=25\%$ it is $0.08-\frac12(0.0625)=4.875\%$ a year.</p></div>

<h3>Two quantities at once: the product rule</h3>
<p>A discounted price, a price in another currency or a hedged position is a product of two moving quantities. For any two numbers that change, $\Delta(XY)=X\,\Delta Y+Y\,\Delta X+\Delta X\,\Delta Y$ exactly: draw a rectangle with sides $X$ and $Y$ and let both grow. In ordinary calculus the small corner vanishes. Here it survives:</p>
$$d(XY)=X\,dY+Y\,dX+dX\,dY$$
<p>With $X=Y=W$ this gives $2W\,dW+dt$ once more.</p>
<p>If one of the two is smooth, for example $X=e^{\kappa t}$, then $dX\,dY$ contains only $dt^2$ and $dt\,dW$ and vanishes, and the ordinary product rule returns.</p>
<p><b>Two sources of noise.</b> If $W^1$ and $W^2$ are Brownian motions with correlation $\rho$, write $W^2=\rho W^1+\sqrt{1-\rho^2}\,B$ with $B$ independent of $W^1$. The products $\Delta W^1\Delta B$ have mean 0 and variance $\Delta t^2$, so their sum vanishes, and $dW^1dW^2=\rho\,dt$. For a function of two processes, $$df=f_t\,dt+f_x\,dX+f_y\,dY$$ $$\qquad+\,\tfrac12f_{xx}(dX)^2+f_{xy}\,dX\,dY+\tfrac12f_{yy}(dY)^2$$</p>

<h3>What it is good for, and where it breaks</h3>
<p>The recipe is always the same. Write down $f$ and its three derivatives. Write $dX$ and $(dX)^2$. Substitute. Collect the $dt$ terms and the $dW$ terms. The $dW$ part is risk with mean zero, and the $dt$ part is what you earn or pay on average for being exposed to it. For an option, $f_x$ is delta, $f_{xx}$ is gamma, and the term $\frac12f_{xx}\sigma^2S^2dt$ is what the owner of a hedged option earns from movement alone, see {{delta-hedging}}.</p>
<p><b>A test for fair games.</b> The $dW$ part is a martingale and the $dt$ part is a predictable drift. So a process is a fair game when its $dt$ part is zero, provided the $dW$ part is a well-behaved integral. Try $f=e^{x-t/2}$: here $f_t=-\frac12f$ and $\frac12f_{xx}=\frac12f$, the two cancel, and $e^{W_t-t/2}$ is a martingale. {{martingales}} needed an integral over the normal density for this. Pricing theory uses the test all the time: choose the function so that the drift disappears.</p>
<div class="trap"><p><b>Common mistake.</b> Reading $dW^2=dt$ as a statement about one step. A single squared step is random, with a standard deviation 1.4 times its mean. Only the sum of very many of them is certain. Set the chart to 4 steps to see how rough it is.</p></div>
<div class="trap"><p><b>Common mistake.</b> Assuming that every $\int H\,dW$ has mean zero. The condition $E\int H^2dt<\infty$ matters. Doubling your position without limit violates it.</p></div>
<div class="trap"><p><b>Common mistake.</b> Applying the lemma where $f$ has a corner or $X$ jumps. An option value at the instant of expiry has a corner at the strike, and {{jump-diffusion}} needs one more term.</p></div>

<h3>Back to the option</h3>
<p>You know how the price moves and ask how $f$ of the price moves. The slope times the random change is one part, and it is all that ordinary calculus sees. The other part exists because a bend turns shaking into a steady lift, and because squared steps add up to elapsed time: $\frac12f_{xx}$ per unit of time. On the default path the slope alone rebuilds $W_1^2=1.089$ as 0.102, and with the lift it becomes 1.102. For an option the slope is delta and the lift is gamma at work.</p>`,
ex:[
[String.raw`<p>Find $d(W^3)$ and $d(W^4)$. Use the second one to compute $E[W_T^4]$ and compare it with the fourth moment of a normal variable.</p>`,
 String.raw`<p>For $f=x^3$: $f_x=3x^2$, $f_{xx}=6x$, so $d(W^3)=3W^2dW+3W\,dt$.</p><p>For $f=x^4$: $f_x=4x^3$, $f_{xx}=12x^2$, so $d(W^4)=4W^3dW+6W^2dt$.</p><p>Integrate the second and take expectations. The $dW$ integral has mean zero, and $E[W_t^2]=t$: $$E[W_T^4]=6\int_0^TE[W_t^2]\,dt=6\int_0^Tt\,dt=3T^2$$</p><p>Check: $W_T=\sqrt T\,Z$, so $E[W_T^4]=T^2E[Z^4]=3T^2$. The 3 that we used to compute the variance of the quadratic variation comes back out of Itô's lemma. Each even moment gives the next one in the same way.</p>`],
[String.raw`<p>What is the distribution of the area under a Brownian path, $A=\int_0^TW_t\,dt$? Start from $d(tW_t)$.</p>`,
 String.raw`<p>Since $t$ is smooth, the product rule has no corner term: $d(tW_t)=t\,dW_t+W_t\,dt$. Integrate from 0 to $T$: $$TW_T=\int_0^Tt\,dW_t+\int_0^TW_t\,dt$$</p><p>Because $TW_T=\int_0^TT\,dW_t$, we get $A=\int_0^T(T-t)\,dW_t$. A shock at time $t$ affects the area for the remaining time $T-t$, which is what the formula says.</p><p>The integrand is a fixed function of time, so $A$ is normal with mean 0 and, by the isometry, variance $\int_0^T(T-t)^2dt=\frac{T^3}3$.</p><p>The average level $A/T$ has variance $T/3$, against $T$ for the final level. An average over time has only $1/\sqrt3=58\%$ of the volatility of the end point. This is why options on an average price are cheaper than ordinary ones.</p>`],
[String.raw`<p>A backtest contains a small bug. The strategy holds a position equal to the price level $W$ (measured from the start), but the code uses the closing price of the <em>same</em> day to set the position that earns that day's move. The price is a pure Brownian motion over one year, $T=1$. What average profit and what Sharpe ratio does the backtest report?</p>`,
 String.raw`<p>The bug replaces the left end of each step by the right end. The reported profit is $$R=\sum W_{i+1}(W_{i+1}-W_i)=\sum W_i\,\Delta W_i+\sum(\Delta W_i)^2$$ The first part is the honest Itô integral $\frac12(W_T^2-T)$. The second is the quadratic variation $T$. So $R=\frac12(W_T^2+T)$, which is never negative.</p><p>The average is $\frac12(T+T)=T=1$. The variance is $\frac14\operatorname{Var}(W_T^2)=\frac14\cdot2T^2=\frac12$, so the standard deviation is 0.707 and the reported Sharpe ratio is $1/0.707=1.41$.</p><p>The honest strategy has an average of exactly zero. A Sharpe ratio of 1.41 has been produced from pure noise by an error of one day, and trading more often does not make it disappear, because the quadratic variation is $T$ at every frequency. Look-ahead errors are the first thing to search for in a backtest that looks too good.</p>`],
[String.raw`<p>A share follows $dS=\mu S\,dt+\sigma S\,dW$. Find the equation for $S^p$. With $\mu=8\%$ and $\sigma=25\%$, how fast do the averages of $S^2$ and of $\sqrt S$ grow?</p>`,
 String.raw`<p>$f=x^p$, $f_x=px^{p-1}$, $f_{xx}=p(p-1)x^{p-2}$, and $(dS)^2=\sigma^2S^2dt$. Every term contains $S^p$: $$d(S^p)=S^p\Big[\big(p\mu+\tfrac12p(p-1)\sigma^2\big)dt+p\,\sigma\,dW\Big]$$</p><p>So a power of the price follows the same type of equation with a new drift and with volatility $p\sigma$.</p><p>$p=2$: drift $0.16+0.0625=22.25\%$, more than twice 8%, because the square bends upwards. $p=\frac12$: drift $0.04-\frac18(0.0625)=3.22\%$, less than half of 8%, because the root bends downwards.</p><p>The correction $\frac12p(p-1)\sigma^2$ is zero only for $p=0$ and $p=1$, the two cases in which $x^p$ is a straight line. The case $p=-1$ is the subject of {{ito-and-siegel}}.</p>`],
[String.raw`<p><b>Harder.</b> (a) For which functions is $f(t,W_t)$ a martingale? (b) Find the martingale that starts with $W_t^4$. (c) Suppose $u(t,x)$ satisfies $u_t+\frac12u_{xx}=0$ and $u(T,x)=g(x)$. Show that $u(0,x)=E[g(x+W_T)]$, and say why this matters for options.</p>`,
 String.raw`<p>(a) By Itô's lemma $df=f_x\,dW+(f_t+\frac12f_{xx})dt$. The $dW$ part is a martingale. The $dt$ part is a predictable drift, and the forecast is fair only if there is none. So the condition is $f_t+\frac12f_{xx}=0$, together with enough integrability for the $dW$ part.</p><p>(b) Try $f=x^4+\alpha tx^2+\beta t^2$. Then $f_t=\alpha x^2+2\beta t$ and $\frac12f_{xx}=6x^2+\alpha t$. The sum must vanish for all $x$ and $t$, so $\alpha=-6$ and $2\beta=-\alpha=6$, $\beta=3$. The martingale is $W_t^4-6tW_t^2+3t^2$. Its average is $3t^2-6t^2+3t^2=0$, as it should be.</p><p>(c) Consider $M_t=u(t,x+W_t)$. By (a) it is a martingale, so its starting value equals its average final value: $$u(0,x)=E[u(T,x+W_T)]=E[g(x+W_T)]$$</p><p>A partial differential equation and an average over random paths give the same number. This is the Feynman-Kac connection. If $g$ is the payoff of an option, the left side is what one gets by solving the pricing equation, and the right side is what one gets by simulation. {{black-scholes}} uses the first route and {{monte-carlo-pricing}} the second.</p>`]],
f:[['Itô’s lemma',String.raw`df(t,W_t)=f_x\,dW_t+\Big(f_t+\tfrac12f_{xx}\Big)dt`,'$f$ needs one derivative in time and two in space.'],
 ['Itô’s lemma for a general process',String.raw`df(t,X_t)=\Big(f_t+a f_x+\tfrac12b^2f_{xx}\Big)dt+b f_x\,dW_t`,'For $dX_t=a\\,dt+b\\,dW_t$.'],
 ['Box rules',String.raw`dW^2=dt,\quad dt\,dW=0,\quad dt^2=0,\quad dW^1dW^2=\rho\,dt`,'What survives when many small products are added up. $\\rho$ is the correlation of the two Brownian motions.'],
 ['Itô isometry',String.raw`E\int_0^T\! H\,dW=0,\qquad E\Big[\Big(\int_0^T\! H\,dW\Big)^2\Big]=E\int_0^T\! H^2dt`,'For a strategy $H$ decided before each move. If $H$ is not random the integral is normal.'],
 ['Product rule',String.raw`d(XY)=X\,dY+Y\,dX+dX\,dY`,'The last term vanishes if one of the two is smooth.']],
read:[['shreve2','Chapter 4, Stochastic Calculus','The full construction of the integral and a careful proof. The best next step after this page.'],['hull','Chapter 14, Wiener processes and Itô’s lemma','Lighter on proof, with more worked examples from markets.'],['iyer','The sections on the Itô integral and Itô’s formula','Free, short and at the same level as this chapter.'],['ito','','The original paper.']]});

Q.theory('geometric-brownian-motion',{needs:['exponentials-and-logs','ito-lemma','distributions','estimation'],
body:String.raw`
<h3>The question</h3>
<p>What is the simplest reasonable model of a share price? Adding Brownian noise directly, $S_t=S_0+\mu t+\sigma W_t$, fails twice. The price could become negative, and a move of 1 would be equally likely for a share at 5 and for a share at 500. Investors think in percentages. A model should say that <em>returns</em> are random, with the same distribution whatever the price level.</p>

<h3>The idea: make the percentage move random</h3>
<p>Keep Brownian motion as the noise, and let it drive the relative change of the price.</p>
<div class="def"><p><b>Definition: geometric Brownian motion.</b></p>
$$dS_t=\mu\,S_t\,dt+\sigma\,S_t\,dW_t$$
<p>Read it as a rule for a short time step $dt$: the relative change $dS/S$ has mean $\mu\,dt$ and standard deviation $\sigma\sqrt{dt}$. The <b>drift</b> $\mu$ is the expected growth rate per year, and the <b>volatility</b> $\sigma$ is the size of the noise per year.</p></div>
<h3>From the rule for a moment to the price in ten years</h3>
<p>The rule describes one instant. An investor wants to know the price after years. Without noise the equation is $dS=\mu S\,dt$, whose solution is $S_0e^{\mu t}$, as in {{differential-equations}}. With noise, guess that the logarithm will again make things simple, and apply Itô's lemma to $\ln S$.</p>
<div class="thm"><p><b>Result.</b></p>$$S_T=S_0\exp\Big(\big(\mu-\tfrac12\sigma^2\big)T+\sigma W_T\Big)$$</div>
<ol class="steps">
<li><p><b>Derivatives.</b> For $f(S)=\ln S$ we have $f'=\frac1S$ and $f''=-\frac1{S^2}$.</p></li>
<li><p><b>The squared change.</b> By the box rules only the noise survives: $(dS)^2=\sigma^2S^2\,dt$.</p></li>
<li><p><b>Itô's lemma.</b> $$d\ln S=\frac{dS}S-\frac12\frac1{S^2}\sigma^2S^2dt=\mu\,dt+\sigma\,dW-\tfrac12\sigma^2dt$$</p></li>
<li><p><b>Integrate.</b> The right side contains no $S$ any more, only constants, so both sides can be added up from 0 to $T$: $\ln S_T-\ln S_0=(\mu-\frac12\sigma^2)T+\sigma W_T$. Take exponentials.</p></li>
</ol>
<p>The price is an exponential, so it can never reach zero. And since $W_T\sim N(0,T)$, the log return is normal: $\ln\frac{S_T}{S_0}\sim N\big((\mu-\frac12\sigma^2)T,\ \sigma^2T\big)$. A variable whose logarithm is normal is called <b>lognormal</b>. In what follows write $m=\mu-\frac12\sigma^2$.</p>
<p>The log returns of separate periods come from separate increments of $W$, so they are independent, and each depends only on the length of its period. This is the model's answer to both failures at the start: no negative price, and the same percentage risk at 5 as at 500.</p>

<h3>The average outcome and the typical outcome</h3>
<p>A lognormal price is lopsided: it can lose at most everything and has no upper limit. So one number cannot describe it.</p>
<p><b>Mean.</b> Write $\sigma W_T=\sigma\sqrt T\,Z$ with $Z$ standard normal. We need $E[e^{cZ}]$ with $c=\sigma\sqrt T$. Complete the square in the exponent, $cz-\frac12z^2=\frac12c^2-\frac12(z-c)^2$:</p>
$$E[e^{cZ}]=\frac1{\sqrt{2\pi}}\int e^{cz-\frac12z^2}dz$$
$$=e^{\frac12c^2}\underbrace{\frac1{\sqrt{2\pi}}\int e^{-\frac12(z-c)^2}dz}_{=1}=e^{\frac12c^2}$$
<p>Therefore $E[S_T]=S_0e^{(\mu-\frac12\sigma^2)T}\,e^{\frac12\sigma^2T}=S_0e^{\mu T}$. The two halves cancel, and the average price grows at rate $\mu$, as the equation promised.</p>
<p><b>Median.</b> Half of all outcomes have $Z<0$, and the exponential keeps the order, so the median of $S_T$ is the value at $Z=0$: $S_0e^{mT}$. It is lower than the mean by the factor $e^{-\frac12\sigma^2T}$.</p>
<p><b>Variance.</b> Use the same formula with $2c$ in place of $c$: $E[S_T^2]=S_0^2e^{2mT+2\sigma^2T}=S_0^2e^{2\mu T+\sigma^2T}$. Subtract the squared mean:</p>
$$\operatorname{Var}(S_T)=S_0^2\,e^{2\mu T}\big(e^{\sigma^2T}-1\big)$$

<div class="eg"><p><b>The default chart:</b> $S_0=100$, $\mu=8\%$, $\sigma=25\%$, $T=10$ years. Growth of the typical path: $m=0.08-\frac12(0.0625)=0.04875$.</p>
<table><tr><th>Quantity</th><th>Calculation</th><th>Result</th></tr>
<tr><td>Mean</td><td>$100\,e^{0.8}$</td><td>222.6</td></tr>
<tr><td>Median</td><td>$100\,e^{0.4875}$</td><td>162.8</td></tr>
<tr><td>Deviation</td><td>$222.6\sqrt{e^{0.625}-1}$</td><td>207.4</td></tr>
<tr><td>95% range</td><td>$100\,e^{0.49\pm1.55}$</td><td>35 to 767</td></tr></table>
<p>The range uses $1.96\sigma\sqrt T=1.96\times0.7906=1.55$. The chance of beating the “expected” price of 222.6 is only 34.6%.</p></div>

<h3>Why the typical path is slower: volatility drag</h3>
<p>Where do the missing 60 go, between a mean of 222.6 and a median of 162.8? Take one year of $+10\%$ and one of $-10\%$. The average return is zero, but the money is multiplied by $1.1\times0.9=0.99$. In general $(1+x)(1-x)=1-x^2$. Gains and losses of equal percentage do not cancel, they lose the square. Over a short step of size $\sigma\sqrt{dt}$ the loss is $\sigma^2dt$ per pair of moves, which is $\frac12\sigma^2dt$ per move. That is the drag.</p>
<p>In the long run it is all that matters. Divide the solution by $T$:</p>
$$\frac1T\ln\frac{S_T}{S_0}=\mu-\tfrac12\sigma^2+\sigma\frac{W_T}T$$
<p>The standard deviation of the last term is $\sigma/\sqrt T$. In the example it is still 7.9 points after ten years, more than the growth of 4.9% itself, but it goes to zero. So a single investor who holds for a very long time grows at $\mu-\frac12\sigma^2$, with probability 1. If $\mu<\frac12\sigma^2$, the price tends to <em>zero</em> for almost every path while the average price tends to infinity. A vanishing group of astonishing winners holds up the average.</p>
<div class="trap"><p><b>Common mistake.</b> Treating the drag as a cost that somebody collects. No money leaves. The mean and the median are two summaries of one lopsided distribution, and the drag is the distance between them.</p></div>

<h3>How likely is a loss?</h3>
<p>Over ten years luck still outweighs growth, so the typical path does not tell an investor what to fear. $S_T<S_0$ means $mT+\sigma\sqrt T\,Z<0$, that is $Z<-\frac{m\sqrt T}\sigma$. So</p>
$$P(S_T<S_0)=N\Big(-\frac{(\mu-\frac12\sigma^2)\sqrt T}\sigma\Big)$$
<p>If $m>0$ this falls towards zero as $T$ grows. If $m<0$ it rises towards 1: time is on the side of the investor only if the drift beats half the variance.</p>
<p>In the example $\frac{0.04875\sqrt{10}}{0.25}=0.617$ and $N(-0.617)=26.9\%$. After ten years with a good drift, more than one investor in four has less than at the start.</p>

<h3>Can the two numbers be measured?</h3>
<p>All these answers depend on $\mu$ and $\sigma$. Take prices at intervals $\Delta$, for example $\Delta=\frac1{252}$ year, and compute log returns $x_i=\ln\frac{S_i}{S_{i-1}}$. In the model they are independent and $N(m\Delta,\sigma^2\Delta)$. Over a history of $T$ years there are $n=T/\Delta$ of them.</p>
<p><b>Volatility is easy.</b> $\hat\sigma=s_x/\sqrt\Delta$, where $s_x$ is the sample standard deviation. Its standard error is about $\sigma/\sqrt{2n}$, and $n$ grows when you sample more often. One year of daily data pins down 20% to within about 0.9 points.</p>
<p><b>The drift is nearly hopeless.</b> The average log return telescopes:</p>
$$\hat m=\frac1{n\Delta}\sum x_i=\frac{\ln S_T-\ln S_0}T$$
<p>Only the first and the last price matter. Everything in between, and any amount of high-frequency data, adds nothing. The standard error is $\sigma/\sqrt T$, which depends on the number of <em>years</em> only. With $\sigma=20\%$:</p>
<table><tr><th>Years of data</th><th>95% margin for the drift</th></tr><tr><td>1</td><td>±39 points</td></tr><tr><td>10</td><td>±12 points</td></tr><tr><td>50</td><td>±5.5 points</td></tr><tr><td>384</td><td>±2 points</td></tr></table>
<p>Merton (1980) made this point for the whole stock market. It explains a good deal of finance: portfolio optimisers go wrong because of the drifts and not because of the variances ({{efficient-frontier}}), and option pricing became usable precisely because the drift drops out of it ({{black-scholes}}).</p>

<div class="trap"><p><b>Common mistake.</b> Averaging daily log returns, multiplying by 252 and calling the result $\mu$. That number estimates $m=\mu-\frac12\sigma^2$. Add $\frac12\hat\sigma^2$ to get $\mu$. Using the wrong one in the exact simulation subtracts the drag twice.</p></div>

<h3>Drawing paths on a computer</h3>
<p>Many questions, such as the average price along the way, have no short formula and are answered by simulated paths. There are two ways to draw them.</p>
<p><b>Exactly.</b> The solution holds between any two dates, so $S_{t+\Delta}=S_t\exp\big((\mu-\frac12\sigma^2)\Delta+\sigma\sqrt\Delta\,Z\big)$ is correct for any step size. If you only need the final price, one step is enough.</p>
<p><b>Euler's method.</b> Replace $dt$ by $\Delta$ in the equation itself: $S_{t+\Delta}=S_t\big(1+\mu\Delta+\sigma\sqrt\Delta\,Z\big)$. This works for any equation, including those with no known solution, but it has an error. The average distance from the exact path shrinks like $\sqrt\Delta$: with the default parameters over one year it is 0.96 on a price of 100 with 16 steps and 0.48 with 64 steps, so four times the work halves the error. It can also produce negative prices. With $\sigma=80\%$ and yearly steps the factor is below zero whenever $Z<-1.35$, which is 8.9% of the time.</p>


<h3>Where the model breaks</h3>
<p>The model makes two claims that can be checked: log returns are normal, and their volatility is always the same. Real daily returns fail both. Very large moves come far more often than a normal distribution allows ({{fat-tails}}), prices gap without passing through the levels in between ({{jump-diffusion}}), and calm and wild periods alternate ({{volatility-clustering}}). Over months and years the sum of many returns is closer to normal and the model does better. Use it for the typical path, for the spread of outcomes and as the baseline that every richer model must beat. Do not use it to judge the worst day.</p>

<h3>Back to the question</h3>
<p>The simplest reasonable model makes percentage moves random, with drift $\mu$ and volatility $\sigma$. Itô's lemma turns it into a price that is never negative and whose logarithm is normal. The average grows at $\mu$, the typical path at $\mu-\frac12\sigma^2$. With 8% and 25% over ten years that is 222.6 against 162.8, with a 26.9% chance of a loss. The past reveals the volatility quickly and the drift hardly at all. So never ask only for the average, ask also what the typical investor gets.</p>`,
ex:[
[String.raw`<p>A share costs 50, with $\mu=10\%$ and $\sigma=30\%$. What are its mean and median in two years, and how likely is it to be above 60?</p>`,
 String.raw`<p>$m=0.10-0.045=0.055$. Mean: $50e^{0.2}=61.07$. Median: $50e^{0.11}=55.81$.</p><p>Above 60 means $\ln\frac{S_T}{50}>\ln1.2=0.1823$. The log return is normal with mean $0.11$ and standard deviation $0.3\sqrt2=0.4243$. So $$P(S_T>60)=1-N\Big(\frac{0.1823-0.11}{0.4243}\Big)$$ $$=1-N(0.170)=43.2\%$$</p><p>The expected price is above 60 and yet the share is more likely to be below 60. Whenever a distribution is lopsided, “expected” and “likely” are different words.</p>`],
[String.raw`<p>Over 10 years of daily data an index rose from 100 to 180, and the standard deviation of its daily log returns was 1.1%. Estimate $\sigma$ and $\mu$ with 95% intervals.</p>`,
 String.raw`<p>$\hat\sigma=0.011\sqrt{252}=17.5\%$. With $n=2{,}520$ returns its standard error is $\frac{17.5\%}{\sqrt{5040}}=0.25$ points, so the interval is about 17.0% to 17.9%.</p><p>$\hat m=\frac{\ln1.8}{10}=5.88\%$ and $\hat\mu=\hat m+\frac12\hat\sigma^2=5.88\%+1.52\%=7.40\%$. Its standard error is $\frac{17.5\%}{\sqrt{10}}=5.5$ points, so the interval runs from $-3.4\%$ to $18.2\%$.</p><p>After ten years and 2,520 observations we know the volatility to a quarter of a point and cannot say whether the drift is positive. The same data, the same model, and two completely different states of knowledge.</p>`],
[String.raw`<p>A stock has an expected return of 10% a year and volatility of 70%. A brochure shows that 100 invested today is worth 739 on average after 20 years. What will the typical investor have, and what is the chance of losing money?</p>`,
 String.raw`<p>The brochure is right: $100e^{0.1\times20}=739$.</p><p>The typical growth rate is $m=0.10-\frac12(0.49)=-0.145$. The median is $100e^{-2.9}=5.50$. Half of all investors lose more than 94% of their money.</p><p>The chance of a loss is $N\big(\frac{0.145\sqrt{20}}{0.7}\big)=N(0.926)=82.3\%$.</p><p>Both statements describe the same stock. The average is carried by rare outcomes of many thousands. An investor who puts everything into one such stock should expect to be poor. An investor who spreads the money over many <em>independent</em> ones, and rebalances, gets much closer to the average, which is the argument of {{diversification}}.</p>`],
[String.raw`<p>A fund holds $L$ times its money in an index with $\mu=8\%$ and $\sigma=20\%$, borrowing at $r=3\%$ and rebalancing continuously. Find the long-run growth rate as a function of $L$. Compare $L=1$ with $L=3$, and find the best $L$.</p>`,
 String.raw`<p>The fund earns $L$ times the index return and pays interest on $L-1$: $$\frac{dV}V=\big(r+L(\mu-r)\big)dt+L\sigma\,dW$$ This is geometric Brownian motion with volatility $L\sigma$, so its long-run growth is $$g(L)=r+L(\mu-r)-\tfrac12L^2\sigma^2=0.03+0.05L-0.02L^2$$</p><p>$g(1)=6\%$. $g(3)=0.03+0.15-0.18=0$. The fund with three times the exposure has a higher expected return every single day and no growth at all in the long run.</p><p>Setting $g'(L)=0.05-0.04L=0$ gives $L=1.25$ and $g=6.125\%$, which is barely better than no leverage. The drag grows with the square of $L$ while the reward grows only in proportion. This is the Kelly rule of {{kelly-criterion}}, $L^*=\frac{\mu-r}{\sigma^2}$.</p>`],
[String.raw`<p><b>Harder.</b> Show that $E\big[\max(S_T-K,0)\big]=S_0e^{\mu T}N(d_1)-K\,N(d_2)$ with $d_2=\dfrac{\ln(S_0/K)+(\mu-\frac12\sigma^2)T}{\sigma\sqrt T}$ and $d_1=d_2+\sigma\sqrt T$. Evaluate it for $S_0=K=100$, $\mu=5\%$, $\sigma=20\%$, $T=1$.</p>`,
 String.raw`<p><b>Step 1, when does it pay?</b> $S_T>K$ means $Z>-d_2$, by the calculation used for the probability of a loss. So $P(S_T>K)=P(Z>-d_2)=N(d_2)$.</p><p><b>Step 2, split.</b> $$E[\max(S_T-K,0)]=E[S_T;\,S_T>K]-K\,N(d_2)$$ where the first term averages $S_T$ over the paying outcomes only.</p><p><b>Step 3, complete the square on a half-line.</b> With $c=\sigma\sqrt T$, $$E[S_T;S_T>K]=S_0e^{mT}\int_{-d_2}^\infty e^{cz}\varphi(z)\,dz$$ $$=S_0e^{mT+\frac12c^2}\int_{-d_2}^\infty\varphi(z-c)\,dz$$ The factor in front is $S_0e^{\mu T}$. Substituting $u=z-c$ makes the lower limit $-d_2-c=-d_1$, and the integral is $N(d_1)$.</p><p><b>Numbers.</b> $d_2=\frac{0.03}{0.2}=0.15$, $d_1=0.35$. $N(d_1)=0.6368$, $N(d_2)=0.5596$. The average payoff is $105.13\times0.6368-100\times0.5596=66.95-55.96=10.99$.</p><p>Discount it at 5% and you have $10.45$, the Black-Scholes price of this call with $r=5\%$. All that is missing for the full theory is the reason why we may set $\mu=r$, and that is the subject of {{change-of-measure}} and {{black-scholes}}.</p>`]],
f:[['Geometric Brownian motion',String.raw`dS=\mu S\,dt+\sigma S\,dW\ \Rightarrow\ S_T=S_0e^{(\mu-\frac12\sigma^2)T+\sigma W_T}`,'$\\mu$ expected growth rate, $\\sigma$ volatility, both per year.'],
 ['Mean, median, variance',String.raw`S_0e^{\mu T},\qquad S_0e^{(\mu-\frac12\sigma^2)T},\qquad S_0^2e^{2\mu T}\big(e^{\sigma^2T}-1\big)`,'Of the price after $T$ years.'],
 ['Chance of a loss',String.raw`P(S_T<S_0)=N\Big(-\frac{(\mu-\frac12\sigma^2)\sqrt T}{\sigma}\Big)`,'For a holding period of $T$ years.'],
 ['Precision of the estimates',String.raw`\operatorname{SE}(\hat\mu)\approx\frac{\sigma}{\sqrt T},\qquad \operatorname{SE}(\hat\sigma)\approx\frac{\sigma}{\sqrt{2n}}`,'$T$ years of history, $n$ observations. Only the second improves with more frequent data.'],
 ['Partial expectation',String.raw`E[\max(S_T-K,0)]=S_0e^{\mu T}N(d_1)-K N(d_2)`,'$d_2=\\frac{\\ln(S_0/K)+(\\mu-\\sigma^2/2)T}{\\sigma\\sqrt T}$ and $d_1=d_2+\\sigma\\sqrt T$. Becomes Black-Scholes when $\\mu=r$ and the result is discounted.']],
read:[['hull','Chapter 15, The Black-Scholes-Merton model','The opening sections treat the lognormal distribution and the estimation of volatility with market examples.'],['shreve2','Chapter 4, Stochastic Calculus','Geometric Brownian motion as an application of the Itô-Doeblin formula, including time-dependent parameters.'],['merton80','','Why the expected return of the market is so hard to measure.'],['glasserman','The chapter on generating sample paths','Exact and approximate simulation, with error analysis.']]});

Q.theory('ito-and-siegel',{needs:['derivatives','ito-lemma','geometric-brownian-motion'],
body:String.raw`
<h3>The question</h3>
<p>An exchange rate can be quoted two ways. Let $S$ be the number of dollars per euro. A European would rather quote $1/S$, the number of euros per dollar. If analysts expect the euro to gain 3% a year against the dollar, does it follow that they expect the dollar to lose 3% against the euro?</p>
<p>Take the smallest possible example. Today the rate is 1. In a year it will be 1.25 or 0.80, with equal chance. Note that $1/1.25=0.80$, so the two quotes have exactly the same two outcomes.</p>
<table><tr><th></th><th>Euro strong</th><th>Euro weak</th><th>Average</th></tr>
<tr><td>Dollars per euro, $S$</td><td>1.25</td><td>0.80</td><td>1.025</td></tr>
<tr><td>Euros per dollar, $1/S$</td><td>0.80</td><td>1.25</td><td>1.025</td></tr></table>
<p>The euro is expected to gain 2.5% against the dollar, <em>and</em> the dollar is expected to gain 2.5% against the euro. Siegel pointed out this puzzle in 1972. How large is the effect for a real exchange rate that moves all the time, and can anybody get rich from it?</p>

<h3>Turning the quote upside down with Itô</h3>
<p>Let the rate follow {{geometric-brownian-motion}}, $dS=\mu S\,dt+\sigma S\,dW$. We want the equation for $f(S)=1/S$.</p>
<ol class="steps">
<li><p><b>First derivative.</b> Write $f=S^{-1}$. The power rule brings down the exponent and lowers it by one: $f'=-S^{-2}$.</p></li>
<li><p><b>Second derivative.</b> Apply the power rule again to $-S^{-2}$. The exponent $-2$ comes down and multiplies the $-1$ that is already there: $$f''=(-1)(-2)S^{-3}=2S^{-3}$$</p></li>
<li><p><b>The squared change.</b> $(dS)^2=\sigma^2S^2dt$.</p></li>
<li><p><b>Itô's lemma.</b> $$d\Big(\frac1S\Big)=-\frac1{S^2}\big(\mu S\,dt+\sigma S\,dW\big)+\frac12\cdot\frac2{S^3}\cdot\sigma^2S^2\,dt$$</p></li>
<li><p><b>Cancel powers of $S$.</b> $-\frac{\mu S}{S^2}=-\mu\frac1S$, and $\frac12\cdot2\cdot\sigma^2\frac{S^2}{S^3}=\sigma^2\frac1S$.</p></li>
</ol>
<div class="thm"><p><b>Result.</b></p>$$d\Big(\frac1S\Big)=(\sigma^2-\mu)\,\frac1S\,dt-\sigma\,\frac1S\,dW$$
<p>The inverse rate is again a geometric Brownian motion, with the same volatility and drift $\sigma^2-\mu$. Hence $E\big[\frac1{S_T}\big]=\frac1{S_0}e^{(\sigma^2-\mu)T}$.</p></div>
<p>Ordinary calculus would say $-\mu$. The extra $\sigma^2$ is the Siegel effect. In the opening question, with a euro expected to gain 3% and a volatility of 8%, the dollar is expected to change by $0.0064-0.03=-2.4\%$ a year. With a volatility of 30% it is expected to <em>gain</em> $0.09-0.03=6\%$.</p>
<p>The minus sign in front of the noise only says that $1/S$ falls when $S$ rises. Since $-W$ is also a Brownian motion, it changes nothing in the distribution.</p>

<h3>A common mistake, and a check that catches it</h3>
<p>The whole effect hangs on the second derivative. It is easy to forget the factor 2 and to write $f''=S^{-3}$. The drift of $1/S$ then comes out as $\frac12\sigma^2-\mu$. This version circulates widely, because it survives the usual sanity check.</p>
<p>That check is Jensen's inequality: $1/S$ is convex, so $E[1/S_T]\ge1/E[S_T]$, which means that the drift of $1/S$ must be larger than $-\mu$. The correct $\sigma^2-\mu$ passes. So does $\frac12\sigma^2-\mu$, and so would $\frac1{10}\sigma^2-\mu$. Jensen tells you the direction of the correction. It says nothing about the size.</p>
<p>Here is a check that does discriminate. The product $S\cdot\frac1S$ is always 1, so its change must be zero. Suppose the drift of $1/S$ is $g$. The product rule of {{ito-lemma}} gives, dividing out $S\cdot\frac1S=1$,</p>
$$0=\underbrace{(\mu\,dt+\sigma\,dW)}_{\text{from }S}+\underbrace{(g\,dt-\sigma\,dW)}_{\text{from }1/S}$$
$$\qquad+\underbrace{(\sigma\,dW)(-\sigma\,dW)}_{-\sigma^2dt}$$
<p>The noise cancels, and what remains is $\mu+g-\sigma^2=0$. So $g=\sigma^2-\mu$ and no other value works.</p>

<h3>A second proof, without Itô</h3>
<p>The factor 2 deserves independent evidence. We can avoid stochastic calculus completely and use only the distribution of $S_T$. Take the reciprocal of $S_T=S_0e^{(\mu-\frac12\sigma^2)T+\sigma W_T}$:</p>
$$\frac1{S_T}=\frac1{S_0}\,e^{-\mu T+\frac12\sigma^2T}\,e^{-\sigma W_T}$$
<p>$W_T$ is normal with variance $T$, and the moment generating function of a normal, $E[e^{cW_T}]=e^{\frac12c^2T}$, holds for negative $c$ as well. With $c=-\sigma$ it gives $e^{\frac12\sigma^2T}$, so</p>
$$E\Big[\frac1{S_T}\Big]=\frac1{S_0}\,e^{-\mu T}\cdot e^{\frac12\sigma^2T}\cdot e^{\frac12\sigma^2T}=\frac1{S_0}\,e^{(\sigma^2-\mu)T}$$
<p>The two halves of $\sigma^2$ have different origins. The first is the volatility drag inside $S$: it pulled the price down, so it pushes the reciprocal up. The second is the usual lift of an average above the typical value, now for the reciprocal itself. The common mistake loses one of them.</p>

<div class="eg"><p><b>The default chart:</b> $\mu=3\%$, $\sigma=30\%$, $T=5$, start at 1. The drift of $1/S$ is 6%.</p>
<table><tr><th>Method</th><th>Average of $1/S_5$</th></tr>
<tr><td>One over the average of $S$: $e^{-0.15}$</td><td>0.861</td></tr>
<tr><td>Second derivative without the 2: $e^{(0.045-0.03)\times5}=e^{0.075}$</td><td>1.078</td></tr>
<tr><td>Itô's lemma: $e^{0.06\times5}=e^{0.30}$</td><td>1.350</td></tr></table>
<p>The white dots on the chart average 20,000 simulated values of $1/S$ without using any of these formulas. They sit on the third line. $S$ itself is expected to rise by $e^{0.15}-1=16\%$, and its reciprocal by 35%.</p></div>

<h3>Why there is no free lunch</h3>
<p>Go back to the example with 1.25 and 0.80. An American buys one euro for one dollar, and a European buys one dollar for one euro. Each expects a gain of 2.5%. Has the pair created wealth? Count everything in one currency, dollars.</p>
<table><tr><th>Value in dollars</th><th>Euro strong</th><th>Euro weak</th><th>Average</th></tr>
<tr><td>American, holds 1 euro</td><td>1.25</td><td>0.80</td><td>1.025</td></tr>
<tr><td>European, holds 1 dollar</td><td>1</td><td>1</td><td>1</td></tr></table>
<p>In dollars only the American has an expected gain. In euros the table is reversed and only the European has one. Each gain exists only in the owner's own unit of account, and adding a gain in dollars to a gain in euros is meaningless. Averages are not preserved when you change units by a random factor.</p>

<h3>Is the forward rate a forecast?</h3>
<p>The puzzle has a practical side, which was Siegel's original point. A forward contract fixes today the rate at which currencies will be exchanged at time $T$. Let $r_d$ and $r_e$ be the interest rates on dollars and euros. The forward rate follows from arbitrage alone ({{forwards-and-arbitrage}}): borrow dollars, buy euros, lend them, and you have locked in</p>
$$F=S_0\,e^{(r_d-r_e)T}$$
<p>For the other quote the same argument gives $\frac1{S_0}e^{(r_e-r_d)T}$, which is exactly $1/F$. No $\mu$ and no $\sigma$ appear, and the two quotes are perfectly consistent.</p>
<p>The trouble starts with the popular hypothesis that the forward is the market's <em>forecast</em>, $F=E[S_T]$. If it holds for dollars per euro, then $E[1/S_T]=\frac1Fe^{\sigma^2T}>\frac1F$, and it fails for euros per dollar. The hypothesis cannot be true in both directions at once.</p>
<p>How much does this matter? The two forecasts disagree by $\sigma^2T$ in relative terms. For a major currency pair with 8% volatility over one year this is $0.64\%$, and for three months about $0.16\%$. It is usually smaller than the uncertainty about $\mu$. With volatility of 60% it is 36% a year and cannot be ignored.</p>
<p><b>What the forward is instead.</b> Pricing theory replaces real probabilities by pricing probabilities, under which every asset earns the interest rate of the investor's own currency ({{change-of-measure}}). For a dollar investor a euro is an asset that pays interest $r_e$, so $S$ has drift $r_d-r_e$ and its average is the forward $F$. By our result $1/S$ then has drift $\sigma^2+r_e-r_d$ under the <em>same</em> probabilities. A euro investor argues in the same way about the dollar and finds that $1/S$ has drift $r_e-r_d$, without $\sigma^2$. Both are right. Each currency has its own set of pricing probabilities, and passing from one to the other shifts the drift by exactly $\sigma^2$.</p>
<div class="trap"><p><b>Common mistake.</b> Converting a forecast by inverting it. “We expect 1.10 dollars per euro, therefore 0.909 euros per dollar” is wrong by the factor $e^{\sigma^2T}$. Medians, in contrast, can be inverted safely, because taking a reciprocal only reverses the order of the outcomes.</p></div>
<div class="trap"><p><b>Common mistake.</b> Ignoring convexity in products that settle in the asset itself. A contract whose profit is proportional to $\frac1{S_0}-\frac1{S_T}$, as in the inverse futures traded on crypto exchanges, gains less and less from a rise and loses more and more from a fall, and the effect is proportional to $\sigma^2$.</p></div>

<h3>Back to the two quotes</h3>
<p>A euro that is expected to gain 3% does not mean a dollar that is expected to lose 3%. The reciprocal bends upwards, so it is lifted by $\sigma^2$ a year, and its drift is $\sigma^2-\mu$. With 30% volatility over five years the average of $1/S$ is 1.350, where inverting the average of $S$ gives 0.861. The lift creates no wealth, because each side counts in its own currency. Forecasts cannot be inverted, while forward rates and medians can.</p>`,
ex:[
[String.raw`<p>Today a currency trades at 1.00. In a year it will be 1.05 or $1/1.05$ with equal chance. How large is the Siegel effect? Compare with $\frac12\sigma^2$ for a suitable $\sigma$.</p>`,
 String.raw`<p>The average is $\frac12(1.05+0.95238)=1.00119$, and it is the same for the reciprocal. Both sides expect to gain 0.12%.</p><p>The log of the rate moves by $\pm\ln1.05=\pm0.04879$, so $\sigma=4.879\%$ for the year, and the typical (median) rate is unchanged. In the lognormal model a quantity with constant median has expected growth $\frac12\sigma^2=\frac12(0.04879)^2=0.119\%$, which matches.</p><p>With moves of 5% the paradox is worth a tenth of a percent. With the moves of 25% used in the text it was worth 2.5%. Five times the move gives over twenty times the effect, since it grows with the square.</p>`],
[String.raw`<p>With $\mu=3\%$ and $\sigma=30\%$, compute the drift of $S^2$ and of $1/S$, and check your method on $S^2\cdot\frac1S=S$.</p>`,
 String.raw`<p>For $S^2$: $f'=2S$, $f''=2$, so $d(S^2)=2S\,dS+(dS)^2=S^2\big[(2\mu+\sigma^2)dt+2\sigma\,dW\big]$. The drift is $0.06+0.09=15\%$. For $1/S$ it is $0.09-0.03=6\%$.</p><p>Now multiply. The product rule adds the two drifts and the product of the noises: $15\%+6\%+(2\sigma)(-\sigma)=21\%-2(0.09)=3\%$. This is $\mu$, the drift of $S$, as it must be.</p><p>With the mistaken second derivative $1/S$ would have drift $4.5\%-3\%=1.5\%$, the sum would give $-1.5\%$, and the mistake would be exposed at once. Products that must simplify are the best test of an Itô calculation.</p>`],
[String.raw`<p>Two shares follow geometric Brownian motions with drifts $\mu_X,\mu_Y$, volatilities $\sigma_X,\sigma_Y$ and correlation $\rho$. Find the drift and volatility of the ratio $X/Y$. Evaluate for $\mu_X=7\%$, $\mu_Y=5\%$, $\sigma_X=20\%$, $\sigma_Y=25\%$, $\rho=0.4$.</p>`,
 String.raw`<p>Write $X/Y=X\cdot\frac1Y$. We know $d(1/Y)=\frac1Y\big[(\sigma_Y^2-\mu_Y)dt-\sigma_Y\,dW^Y\big]$. The product rule gives, relative to $X/Y$, $$\mu_X\,dt+\sigma_XdW^X+(\sigma_Y^2-\mu_Y)dt-\sigma_YdW^Y-\rho\,\sigma_X\sigma_Y\,dt$$ where the last term uses $dW^XdW^Y=\rho\,dt$.</p><p>Drift: $\mu_X-\mu_Y+\sigma_Y^2-\rho\sigma_X\sigma_Y=0.02+0.0625-0.02=6.25\%$.</p><p>Volatility: the variance of $\sigma_XW^X-\sigma_YW^Y$ per unit of time is $\sigma_X^2+\sigma_Y^2-2\rho\sigma_X\sigma_Y=0.04+0.0625-0.04=0.0625$, so the volatility is 25%.</p><p>The difference in drifts is 2%, and yet the ratio is expected to grow by 6.25%. Whoever judges a pair of shares by the average of their price ratio finds outperformance that is partly pure convexity. Use the logarithm of the ratio instead. This matters in {{pairs-trading}}.</p>`],
[String.raw`<p><b>Harder.</b> Suppose the forward rate is an unbiased forecast in dollars per euro, $F=E[S_T]$. A euro investor buys dollars forward at every opportunity. What is the investor's average profit in euros per euro invested? Is this a money machine?</p>`,
 String.raw`<p>Buying one dollar forward costs $\frac1F$ euros at time $T$ and delivers a dollar worth $\frac1{S_T}$ euros. The average profit per dollar is $E[\frac1{S_T}]-\frac1F$.</p><p>Since $E[S_T]=S_0e^{\mu T}=F$, the result of the chapter gives $E[\frac1{S_T}]=\frac1{S_0}e^{(\sigma^2-\mu)T}=\frac1Fe^{\sigma^2T}$. So the average profit per euro invested is $e^{\sigma^2T}-1\approx\sigma^2T$. With 8% volatility and one year it is 0.64%.</p><p>It is not a money machine. The profit is an average over random outcomes with a standard deviation of about 8%, so the Sharpe ratio is $\frac{\sigma^2T}{\sigma\sqrt T}=\sigma\sqrt T=0.08$. There are losses in nearly half of all years. An arbitrage must never lose, and this trade does.</p><p>The exercise also shows that $F=E[S_T]$ is not a neutral assumption. It favours investors of one currency. Real forward rates contain risk premiums that no definition can remove.</p>`]],
f:[['Dynamics of the inverse rate',String.raw`d\Big(\frac1S\Big)=(\sigma^2-\mu)\frac1S\,dt-\sigma\frac1S\,dW`,'For $dS=\\mu S\\,dt+\\sigma S\\,dW$. The second derivative of $1/S$ is $2/S^3$.'],
 ['Average of the inverse',String.raw`E\Big[\frac1{S_T}\Big]=\frac1{S_0}e^{(\sigma^2-\mu)T}=\frac{e^{\sigma^2T}}{E[S_T]}`,'Larger than one over the average by the factor $e^{\\sigma^2T}$.'],
 ['Ratio of two prices',String.raw`\text{drift of }\tfrac XY=\mu_X-\mu_Y+\sigma_Y^2-\rho\sigma_X\sigma_Y`,'Both follow geometric Brownian motion with correlation $\\rho$.'],
 ['Forward exchange rate',String.raw`F=S_0e^{(r_d-r_e)T}`,'$S$ in dollars per euro, $r_d$ and $r_e$ the dollar and euro interest rates.']],
read:[['siegel','','The short original paper on forward rates and forecasts.'],['shreve2','Chapter 9, Change of Numéraire','Domestic and foreign risk-neutral measures and the exchange rate paradox, treated in full.'],['bjork','The chapter on currency derivatives','Pricing from the point of view of a domestic and a foreign investor.'],['hull','Chapter 5, Determination of forward and futures prices','The arbitrage argument for forward exchange rates.']]});

Q.theory('mean-reversion',{needs:['differential-equations','ito-lemma','linear-regression','time-series'],
body:String.raw`
<h3>The question</h3>
<p>Brownian motion has no memory of where it started. Its spread grows for ever, and it will visit any level you name. Many things in finance do not behave like that. Interest rates of 30% come back down. Volatility rises in a crisis and calms afterwards. The gap between two shares of the same company closes. We need a random process that is pulled towards a normal level, and we want to answer practical questions about it: how fast does a gap close, how wide is the normal range, and how much of the apparent reversion in a chart is an illusion?</p>

<h3>A pull that grows with the distance</h3>
<p>Keep the Brownian noise and add a drift that points home, the more strongly the further away you are.</p>
<div class="def"><p><b>Definition: the Ornstein-Uhlenbeck process.</b></p>
$$dX_t=\kappa\,(\theta-X_t)\,dt+\sigma\,dW_t,\qquad \kappa>0$$
<p>$\theta$ is the long-run level, $\kappa$ (kappa) the speed of the pull per year, and $\sigma$ the size of the noise per year.</p></div>
<p>If $X$ is above $\theta$ the drift is negative, and if it is below the drift is positive. The pull is proportional to the distance, like the force of a spring. The chart shows the distance from the long-run level, which is the same process with $\theta=0$.</p>

<h3>What the path remembers and what it forgets</h3>
<p>To answer questions about the future we need the solution. Without noise the equation $dX=\kappa(\theta-X)dt$ is solved in {{differential-equations}} by multiplying with $e^{\kappa t}$. The same trick works here.</p>
<ol class="steps">
<li><p><b>Multiply and use the product rule.</b> $e^{\kappa t}$ is smooth, so there is no corner term: $$d\big(e^{\kappa t}X_t\big)=\kappa e^{\kappa t}X_t\,dt+e^{\kappa t}\,dX_t$$</p></li>
<li><p><b>Insert the equation.</b> The terms with $X_t$ cancel, which is the purpose of the factor: $$d\big(e^{\kappa t}X_t\big)=\kappa\theta e^{\kappa t}\,dt+\sigma e^{\kappa t}\,dW_t$$</p></li>
<li><p><b>Integrate from 0 to $t$.</b> The right side no longer contains $X$: $$e^{\kappa t}X_t-X_0=\theta\big(e^{\kappa t}-1\big)+\sigma\int_0^te^{\kappa s}\,dW_s$$</p></li>
<li><p><b>Divide by $e^{\kappa t}$.</b></p></li>
</ol>
<div class="thm"><p><b>Solution.</b></p>$$X_t=\theta+(X_0-\theta)\,e^{-\kappa t}+\sigma\int_0^te^{-\kappa(t-s)}\,dW_s$$</div>
<p>Read the three parts. There is a normal level. There is the initial gap, which melts away exponentially. And there is a sum of all past shocks, in which a shock that arrived at time $s$ counts with weight $e^{-\kappa(t-s)}$. Old shocks are forgotten. For Brownian motion every shock counts fully for ever, and that is the whole difference between the two.</p>

<h3>How fast the gap closes, how wide the range gets</h3>
<p>The solution answers the first two questions. The integral has a fixed (not random) integrand, so by {{stochastic-integral}} it is normal with mean zero, and the Itô isometry gives its variance:</p>
$$\operatorname{Var}(X_t)=\sigma^2\int_0^te^{-2\kappa(t-s)}\,ds=\frac{\sigma^2}{2\kappa}\Big(1-e^{-2\kappa t}\Big)$$
<p>The mean consists of the first two parts: $E[X_t]=\theta+(X_0-\theta)e^{-\kappa t}$.</p>
<p>Look at both ends of the time scale. For small $t$, $1-e^{-2\kappa t}\approx2\kappa t$ and the variance is about $\sigma^2t$: over short periods the process cannot be told apart from Brownian motion, because the pull has had no time to act. For large $t$ the variance stops growing:</p>
$$X_\infty\sim N\Big(\theta,\ \frac{\sigma^2}{2\kappa}\Big)$$
<p>This is the <b>stationary distribution</b>. Its width is a balance between noise, which spreads, and the pull, which gathers. If the process starts with this distribution it keeps it. Then the covariance between two dates is $\frac{\sigma^2}{2\kappa}e^{-\kappa|t-s|}$, because only the part of $X_s$ that is still remembered is shared.</p>
<p><b>Half-life.</b> The expected gap halves when $e^{-\kappa t}=\frac12$, so $t_{1/2}=\frac{\ln2}\kappa$. It is the most useful single number of the model, because it is measured in days, and it tells a trader how long the capital will be tied up.</p>

<div class="eg"><p><b>The default chart:</b> $\kappa=2$, $\sigma=1$, start at a distance of 3 with $\theta=0$.</p>
<p>Half-life: $\ln2/2=0.347$ years, or 87 trading days. Long-run standard deviation: $1/\sqrt{2\times2}=0.5$. The start is 6 of these deviations away.</p>
<table><tr><th>After</th><th>Expected gap $3e^{-2t}$</th><th>Deviation $0.5\sqrt{1-e^{-4t}}$</th></tr>
<tr><td>3 months</td><td>1.82</td><td>0.40</td></tr><tr><td>87 days</td><td>1.50</td><td>0.43</td></tr><tr><td>1 year</td><td>0.41</td><td>0.50</td></tr><tr><td>3 years</td><td>0.01</td><td>0.50</td></tr></table>
<p>After one year the 95% range runs from $0.41-1.96\times0.495=-0.56$ to $1.38$. The uncertainty reaches almost its full size while a good part of the gap is still open.</p></div>

<h3>Measuring the pull in daily data</h3>
<p>Nobody hands us $\kappa$, $\theta$ and $\sigma$. They have to be estimated, and prices are observed at intervals $\Delta$. Apply the solution over one interval, starting at $X_i$:</p>
$$X_{i+1}=\theta(1-\phi)+\phi\,X_i+\eta_i,\qquad \phi=e^{-\kappa\Delta}$$
$$\eta_i\sim N\Big(0,\ \frac{\sigma^2(1-\phi^2)}{2\kappa}\Big)$$
<p>This is an autoregression of order one, the AR(1) model of {{time-series}}. The correspondence is exact, for any $\Delta$. It gives a simulation without error, which is how the chart is drawn, and it turns estimation into a {{linear-regression}} of tomorrow on today. With the default $\kappa=2$ and daily data, $\phi=e^{-2/252}=0.992$. A pull that halves the gap in 87 days looks almost like a random walk, $\phi=1$, from one day to the next.</p>
<ol class="steps">
<li><p>Regress $X_{i+1}$ on $X_i$. Call the slope $\hat\phi$, the intercept $\hat a$ and the residual standard deviation $\hat s$.</p></li>
<li><p>Speed: $\hat\kappa=-\ln\hat\phi/\Delta$. Half-life: $\ln2/\hat\kappa$.</p></li>
<li><p>Level: $\hat\theta=\hat a/(1-\hat\phi)$.</p></li>
<li><p>Noise: $\hat\sigma=\hat s\,\sqrt{2\hat\kappa/(1-\hat\phi^2)}$.</p></li>
</ol>

<h3>Why the pull always looks stronger than it is</h3>
<p>With $\phi$ so close to 1, a small error in the slope is a large error in the speed, and the error has a preferred direction. The regression slope is biased downwards in small samples. Kendall (1954) showed that when the mean is estimated too, $E[\hat\phi]-\phi\approx-\frac{1+3\phi}n$ for $n$ observations. That looks harmless, but translate it into $\kappa$. For daily data $\phi$ is close to 1, so the bias is about $-\frac4n$, and dividing by $\Delta$ gives</p>
$$E[\hat\kappa]-\kappa\approx\frac4{n\Delta}=\frac4T$$
<p>where $T$ is the length of the history in years. Collecting data more often does not help. Only more years do.</p>
<div class="eg"><p><b>How bad is it?</b> We simulated 20,000 histories of five years of daily data. With a true $\kappa=1$ (half-life 8.3 months), the average estimate was 1.91, almost twice the truth. With $\kappa=0$, a pure random walk with no reversion at all, the average estimate was 1.08, which suggests a half-life of about eight months where none exists.</p></div>
<p>The reason is simple. The estimated level is placed in the middle of the data, and any path, even a pure random walk, crosses the middle of its own range. Looking back, every path seems to have been attracted to its own average. Phillips and Yu (2005) show how the same bias distorts bond option prices and how to reduce it.</p>

<h3>Where it is used, and where it goes wrong</h3>
<p>Whatever has an economic reason to stay near a level is a candidate.</p>
<ul>
<li><b>Interest rates.</b> With $X$ as the short rate this is the model of Vasicek (1977), solved for bond prices in {{short-rate-models}}. Because $X$ is normal, rates can become negative, which was once considered a defect.</li>
<li><b>Spreads.</b> In {{pairs-trading}} the gap between two related prices is modelled this way, and the trade is sized by its distance in standard deviations.</li>
<li><b>Volatility.</b> The variance in {{stochastic-volatility}} follows a relative of this process whose noise shrinks near zero, so that variance stays positive.</li>
</ul>
<div class="trap"><p><b>Common mistake.</b> Finding a pair of shares with an estimated half-life of 30 days in one year of data and trading on it. First test whether a random walk can be rejected at all, with the unit-root test described in {{time-series}}, and expect the true reversion to be slower than the estimate.</p></div>
<div class="trap"><p><b>Common mistake.</b> Assuming that $\theta$ is a constant of nature. A merger, a new regulation or a change of monetary policy moves the level. The model then keeps signalling a “cheap” spread that has no reason to return.</p></div>



<h3>Back to the three questions</h3>
<p>A pull proportional to the distance gives a process that forgets. How fast does a gap close? It halves every $\ln2/\kappa$ years, 87 trading days in the example. How wide is the normal range? Noise and pull balance at a standard deviation of $\sigma/\sqrt{2\kappa}$, there 0.5. How much of the reversion in a chart is an illusion? On average the estimated speed is too high by about $4/T$. With five years of data a pure random walk already seems to have a half-life of about eight months.</p>`,
ex:[
[String.raw`<p>A spread has a half-life of 20 trading days. Find $\kappa$ per year (252 days) and the daily AR(1) coefficient. What share of a gap is expected to remain after 60 days?</p>`,
 String.raw`<p>Per day, $\kappa=\frac{\ln2}{20}=0.03466$. Per year, $0.03466\times252=8.73$. The daily coefficient is $\phi=e^{-0.03466}=0.966$.</p><p>Sixty days are three half-lives, so $\left(\frac12\right)^3=12.5\%$ of the gap remains on average.</p><p>Look at $\phi=0.966$. A slope that looks almost like 1, the value for a random walk, corresponds to a spread that a trader would call fast. On daily data the difference between “tradable” and “hopeless” sits in the second decimal of $\phi$, which is why its estimation error matters so much.</p>`],
[String.raw`<p>The same spread is 2 stationary standard deviations above its mean. You sell it and close the trade after 20 days whatever happens. What are the average profit, the risk and the chance of a loss? Ignore costs.</p>`,
 String.raw`<p>Measure everything in stationary standard deviations. After one half-life the expected value is $2\times\frac12=1$, so the average profit is $2-1=1$.</p><p>The variance around that expectation is $1-e^{-2\kappa t}=1-\left(\frac12\right)^2=0.75$, so the standard deviation is $0.866$.</p><p>The trade loses if the spread ends above 2, that is if the noise exceeds $+1$: $P=N\big(-\frac1{0.866}\big)=N(-1.155)=12.4\%$.</p><p>One trade has a ratio of profit to risk of 1.15, and about twelve such periods fit into a year. This explains the appeal of spread trading. It also shows how much rests on the two numbers taken for granted, the half-life and the level. If the true half-life is 60 days instead of 20, the average profit falls from 1 to $2(1-0.794)=0.41$.</p>`],
[String.raw`<p>A regression of a weekly spread on its previous value gives slope 0.94 with standard error 0.03, intercept 0.12 and residual standard deviation 0.25. Find the level, the half-life with a rough 95% range, and the long-run standard deviation. What should you conclude?</p>`,
 String.raw`<p>Level: $\hat\theta=\frac{0.12}{1-0.94}=2.0$.</p><p>Half-life: $\frac{\ln2}{-\ln0.94}=\frac{0.693}{0.0619}=11.2$ weeks.</p><p>Long-run standard deviation: for an AR(1) it is $\frac{\hat s}{\sqrt{1-\hat\phi^2}}=\frac{0.25}{\sqrt{0.1164}}=0.733$.</p><p>Range: the slope lies between $0.94-0.06=0.88$ and $1.00$. The lower end means a half-life of $5.4$ weeks and the upper end means no reversion at all. The data cannot separate a fast spread from a random walk, and the downward bias says that the truth probably lies on the slow side of the estimate.</p><p>The conclusion is to wait for more years of data or to ask for an economic reason why the spread must close. Also note that the usual $\pm2$ standard errors are not reliable when the slope is near 1, which is why special unit-root tables exist.</p>`],
[String.raw`<p><b>Harder.</b> Bond prices in the Vasicek model depend on $Y=\int_0^TX_t\,dt$, the accumulated rate. Show that $Y$ is normal and find its mean and variance.</p>`,
 String.raw`<p><b>Step 1, use the equation itself.</b> Integrate $dX=\kappa(\theta-X)dt+\sigma dW$ from 0 to $T$: $X_T-X_0=\kappa\theta T-\kappa Y+\sigma W_T$. Therefore $$Y=\theta T+\frac{X_0-X_T+\sigma W_T}\kappa$$</p><p><b>Step 2, insert the solution for $X_T$.</b> Write $B=\frac{1-e^{-\kappa T}}\kappa$. The fixed part of $X_0-X_T$ is $(X_0-\theta)(1-e^{-\kappa T})$, and the random part is $-\sigma\int e^{-\kappa(T-s)}dW_s$. So $$Y=\theta T+(X_0-\theta)B+\sigma\int_0^T\frac{1-e^{-\kappa(T-s)}}\kappa\,dW_s$$</p><p><b>Step 3, read off.</b> The integrand is not random, so $Y$ is normal with mean $\theta T+(X_0-\theta)B$ and, by the isometry, $$\operatorname{Var}(Y)=\frac{\sigma^2}{\kappa^2}\int_0^T\big(1-e^{-\kappa u}\big)^2du=\frac{\sigma^2}{\kappa^2}\Big(T-2B+\frac{1-e^{-2\kappa T}}{2\kappa}\Big)$$</p><p><b>Meaning.</b> A shock at time $s$ moves the accumulated rate for the rest of the period, but with fading strength, so its total effect is $\frac{1-e^{-\kappa(T-s)}}\kappa$ and never more than $\frac1\kappa$. With $\kappa=0.5$, $\sigma=1\%$ and $T=5$ the standard deviation of $Y$ is 3.05%. Without reversion it would be $\sigma\sqrt{T^3/3}=6.45\%$. Mean reversion halves the risk of long-term rates here, which is why long yields move less than short ones.</p>`]],
f:[['Ornstein-Uhlenbeck process',String.raw`dX=\kappa(\theta-X)dt+\sigma dW,\quad X_t=\theta+(X_0-\theta)e^{-\kappa t}+\sigma\!\int_0^t\! e^{-\kappa(t-s)}dW_s`,'$\\theta$ long-run level, $\\kappa$ speed, $\\sigma$ noise.'],
 ['Mean, variance and half-life',String.raw`E[X_t]=\theta+(X_0-\theta)e^{-\kappa t},\quad \operatorname{Var}=\frac{\sigma^2}{2\kappa}(1-e^{-2\kappa t}),\quad t_{1/2}=\frac{\ln2}{\kappa}`,'The long-run standard deviation is $\\sigma/\\sqrt{2\\kappa}$.'],
 ['Exact discrete form',String.raw`X_{i+1}=\theta(1-\phi)+\phi X_i+\eta_i,\qquad \phi=e^{-\kappa\Delta}`,'An AR(1). The noise $\\eta_i$ has variance $\\sigma^2(1-\\phi^2)/(2\\kappa)$.'],
 ['Small-sample bias',String.raw`E[\hat\kappa]-\kappa\approx\frac{4}{T}`,'$T$ is the length of the history in years. Reversion is estimated as faster than it is.'],
 ['Integral of the process',String.raw`\operatorname{Var}\Big(\int_0^T\! X_tdt\Big)=\frac{\sigma^2}{\kappa^2}\Big(T-2B+\frac{1-e^{-2\kappa T}}{2\kappa}\Big)`,'$B=(1-e^{-\\kappa T})/\\kappa$. Needed for bond prices.']],
read:[['ou','','The physics paper that introduced the process, for a particle with friction.'],['vasicek','','The same equation for interest rates, with bond prices.'],['phillipsyu','','How the estimation bias arises and what it does to prices.'],['hamilton','The chapters on stationary and unit-root processes','The statistical theory of the AR(1), including the case near 1.']]});

Q.theory('jump-diffusion',{needs:['distributions','fat-tails','ito-lemma','geometric-brownian-motion'],
body:String.raw`
<h3>The question</h3>
<p>In the model of {{geometric-brownian-motion}} a fall of five daily standard deviations has probability $2.9\times10^{-7}$, once in about 14,000 years. Real shares do it regularly, usually overnight, when a company reports or a government falls. The model has a second defect that matters even more. Its paths are continuous, so a stop-loss order is always filled at its limit and an option can always be hedged by trading a little more often. Real prices skip the levels in between.</p>
<p>Making volatility larger does not help, because it makes every ordinary day larger as well. We need a second kind of randomness: rare, sudden and big. For that we first need a clock that rings at random times.</p>

<h3>A clock that rings at random: the Poisson process</h3>
<p>Suppose jumps arrive at an average rate of $\lambda$ per year, independently of each other. Cut the time $t$ into $n$ tiny slots. In each slot a jump happens with probability $\lambda t/n$, independently of the other slots. The number of jumps is then binomial. Let $n$ grow:</p>
$$P(k\text{ jumps})=\binom nk\Big(\frac{\lambda t}n\Big)^k\Big(1-\frac{\lambda t}n\Big)^{n-k}\ \longrightarrow\ \frac{(\lambda t)^k}{k!}\,e^{-\lambda t}$$
<p>because $\binom nk\frac1{n^k}\to\frac1{k!}$ for fixed $k$, and $\big(1-\frac{\lambda t}n\big)^n\to e^{-\lambda t}$ by the definition of the exponential in {{exponentials-and-logs}}.</p>
<div class="def"><p><b>Definition: Poisson process.</b> $N_t$ counts the events up to time $t$. It starts at 0, increases by 1 at each event, has independent increments, and the number of events in any interval of length $t$ has the Poisson distribution with parameter $\lambda t$. The rate $\lambda$ is called the <b>intensity</b>.</p></div>
<p>Three facts follow directly.</p>
<ul>
<li><b>Mean and variance are both $\lambda t$.</b> The binomial has mean $n\cdot\frac{\lambda t}n=\lambda t$ and variance $\lambda t\big(1-\frac{\lambda t}n\big)\to\lambda t$.</li>
<li><b>Waiting times are exponential.</b> The first event comes after $t$ exactly when there are none before $t$, so $P(\tau>t)=e^{-\lambda t}$. The average wait is $1/\lambda$.</li>
<li><b>The process has no memory.</b> $P(\tau>s+t\mid\tau>s)=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$. After ten quiet years a jump is exactly as likely next week as it was on the first day. Nothing is ever “due”.</li>
</ul>
<p>Since the increments are independent with mean $\lambda\,dt$, the <b>compensated</b> process $N_t-\lambda t$ is a martingale. Subtracting the expected number of jumps makes the game fair.</p>
<div class="eg"><p><b>The default chart</b> has $\lambda=3$ jumps a year. In one month $\lambda t=0.25$, and the chance of at least one jump is $1-e^{-0.25}=22.1\%$. A whole year without a jump has probability $e^{-3}=5.0\%$.</p></div>

<h3>Jumps of random size</h3>
<p>The clock says when. Now we need how much. Let every event carry a size $J_i$, independent of everything else, and add the sizes: $Y_t=J_1+\dots+J_{N_t}$. This is a <b>compound Poisson process</b>. Given the number of events, $E[Y_t\mid N_t]=N_tE[J]$ and $\operatorname{Var}(Y_t\mid N_t)=N_t\operatorname{Var}(J)$. The rules for conditional mean and variance from {{conditional-probability}} give</p>
$$E[Y_t]=\lambda t\,E[J]$$
$$\operatorname{Var}(Y_t)=\underbrace{\lambda t\operatorname{Var}(J)}_{\text{random sizes}}+\underbrace{\lambda t\,E[J]^2}_{\text{random number}}=\lambda t\,E[J^2]$$
<p>The variance involves $E[J^2]$ and not $\operatorname{Var}(J)$. Even if all jumps had the same size, you would not know how many come. With log jumps of mean $-8\%$ and deviation 5%, $E[J^2]=0.0064+0.0025=0.0089$, and three a year add $3\times0.0089=0.0267$ to the yearly variance, more than the $0.15^2=0.0225$ of a smooth volatility of 15%.</p>

<h3>Smooth noise plus jumps: Merton's model</h3>
<p>Merton (1976) adds jumps to geometric Brownian motion. At an event the price is multiplied by $e^{J}$, where the log jump $J$ is $N(m,\delta^2)$. The relative change is $e^J-1$, with mean</p>
$$k=E[e^J]-1=e^{m+\frac12\delta^2}-1$$
<p>We want $\mu$ to keep its meaning as the expected growth rate. In a time $dt$ a jump occurs with probability $\lambda\,dt$ and changes the price by $k$ on average, so jumps alone contribute an expected growth of $\lambda k\,dt$. This has to be taken out of the drift. The correction $-\lambda k$ is called the <b>compensator</b>.</p>
<div class="def"><p><b>Definition: Merton's jump diffusion.</b></p>
$$\frac{dS_t}{S_{t-}}=(\mu-\lambda k)\,dt+\sigma\,dW_t+\big(e^{J}-1\big)\,dN_t$$
<p>$S_{t-}$ is the price just before time $t$, and $dN_t$ is 1 at a jump and 0 otherwise.</p></div>
<p>If jumps are losses on average, $k<0$ and the drift between jumps is <em>higher</em> than $\mu$. The holder is paid on quiet days for the risk of the bad one. With the default $m=-8\%$ and $\delta=5\%$ the average jump is $k=e^{-0.08+0.00125}-1=-7.57\%$, and the compensator is $-\lambda k=+22.7\%$ a year of extra drift on days without a jump.</p>

<h3>Solving it: Itô's lemma with jumps</h3>
<p>As before, the logarithm should lead to the solution, but the lemma was proved for paths without jumps. Between jumps nothing is new and Itô's lemma applies. At a jump the price moves by an amount that does not shrink when $dt$ does, so a Taylor expansion is useless there. No approximation is needed either: $f$ goes from $f(S)$ to $f(Se^J)$, and we write down the difference.</p>
$$df(S_t)=\underbrace{\Big((\mu-\lambda k)Sf'+\tfrac12\sigma^2S^2f''\Big)dt+\sigma Sf'\,dW}_{\text{ordinary Itô, between jumps}}$$
$$\qquad+\underbrace{\Big(f(S_{t-}e^{J})-f(S_{t-})\Big)dN_t}_{\text{the full change at a jump}}$$
<p>Take $f=\ln S$. The jump part is $\ln(Se^J)-\ln S=J$, so</p>
$$\ln S_T=\ln S_0+\big(\mu-\lambda k-\tfrac12\sigma^2\big)T+\sigma W_T+\sum_{i=1}^{N_T}J_i$$
<p><b>Check the mean.</b> With $n$ jumps the average of $e^{\sum J_i}$ is $(1+k)^n$. Averaging over the Poisson number of jumps, $\sum_ne^{-\lambda T}\frac{(\lambda T)^n}{n!}(1+k)^n=e^{-\lambda T}e^{\lambda T(1+k)}=e^{\lambda kT}$. It cancels the compensator, and $E[S_T]=S_0e^{\mu T}$ as intended.</p>

<h3>Where the fat tails come from</h3>
<p>We wanted large moves to be more likely. The solution shows how that happens. Given $n$ jumps the log return is a sum of independent normals: normal, with $nm$ added to the mean and $n\delta^2$ to the variance. The number $n$ is random, so the distribution is a <b>mixture of bell curves with Poisson weights</b>:</p>
$$p(x)=\sum_{n=0}^\infty e^{-\lambda T}\frac{(\lambda T)^n}{n!}\;p_n(x)$$
<p>where $p_n$ is the normal density with mean $(\mu-\lambda k-\frac12\sigma^2)T+nm$ and variance $\sigma^2T+n\delta^2$.</p>
<p>The curve for $n=0$ is narrow and tall, and those for $n\ge1$ are shifted and wide. Together they make a sharp peak and heavy tails, which is the amber curve of the second chart.</p>
<p>For the moments it is easiest to use $\ln E[e^{uX}]$, whose derivatives at $u=0$ are the mean, the variance, the third central moment, and the fourth central moment minus three squared variances. For independent parts these logarithms add. The normal part contributes $\frac12\sigma^2Tu^2$ and has no third or fourth derivative. The jump part has $E[e^{uY}]=e^{\lambda T(E[e^{uJ}]-1)}$, by the calculation just done for the mean, so its $j$-th derivative at 0 is $\lambda T\,E[J^j]$. Therefore, with $V=\sigma^2+\lambda(m^2+\delta^2)$ the variance per year,</p>
$$\text{skewness}=\frac{\lambda E[J^3]}{V^{3/2}\sqrt T},\qquad \text{excess kurtosis}=\frac{\lambda E[J^4]}{V^2\,T}$$
<p>with $E[J^3]=m^3+3m\delta^2$ and $E[J^4]=m^4+6m^2\delta^2+3\delta^4$. All non-normality comes from the jumps, and it fades with the horizon, as the {{central-limit-theorem}} demands.</p>

<div class="eg"><p><b>The default chart, all together:</b> $\lambda=3$ jumps a year, $m=-8\%$, $\delta=5\%$, $\sigma=15\%$. (The chart sets the average log return to zero, so that only the shape is compared.)</p>
<p>Variance: $V=0.0225+0.0267=0.0492$. Total volatility 22.2%, of which jumps supply $0.0267/0.0492=54\%$ of the variance.</p>
<p>Over one month the skewness is $-1.06$ and the excess kurtosis 2.3. On daily returns the kurtosis is 48.6, and on yearly returns 0.19.</p>
<p>A monthly fall of more than 3.5 standard deviations, about 22%, has probability 0.61%, once in 14 years. For a normal distribution with the same volatility it would be once in 358 years.</p></div>

<h3>Why trading the share cannot remove a jump</h3>
<p>That was the first defect. The second concerned hedging. The seller of an option on the share holds $f'(S)$ shares against it. For a small move the gain on the shares cancels the loss on the option. For a jump it does not. The hedged seller is left with</p>
$$\text{loss}=f(Se^J)-f(S)-f'(S)\,S\,(e^J-1)$$
<p>This is the distance between the curve $f$ and its tangent line. If $f$ is convex, it is positive for a jump in <em>either</em> direction.</p>
<div class="eg"><p>You sell a three-month call with strike 100 on a share at 100 with 15% volatility and zero interest. Black-Scholes gives a premium of 2.99 and a delta of 0.515. If the share moves by 1, the hedged position loses 0.03, about what one day of the option's time decay brings in. If it gaps down 20 overnight, the option falls to nearly nothing and earns you 2.99, the shares lose 10.30, and you are down 7.31, more than twice the premium. If it gaps up 20 you lose 6.73.</p></div>
<p>To cancel a jump of one known size you need one more instrument, for example a second option. For jumps of any size you would need infinitely many. The market is <b>incomplete</b>: arbitrage alone no longer fixes the price of an option. Merton assumed that jumps are peculiar to one company and can be diversified away, so that nobody is paid for bearing them. Then the share grows at the interest rate $r$ on average and the option costs its discounted average payoff. That average is easy to compute: for each number of jumps the final price is lognormal, so take the formula for $E[\max(S_T-K,0)]$ from {{geometric-brownian-motion}} (exercise 5) once for every $n$ and weight the results with the Poisson probabilities:</p>
$$C=\sum_{n=0}^\infty e^{-\lambda T}\frac{(\lambda T)^n}{n!}\;e^{-rT}\,E\big[\max(S_T-K,0)\mid n\text{ jumps}\big]$$
<p>With the default jumps, three months and zero interest, a put with strike 80 on a share at 100 costs 0.198. A lognormal model with the same total volatility of 22.2% says 0.081. The fat left tail makes crash protection more than twice as expensive.</p>
<p>For a whole index Merton's assumption is not credible. Crashes hit everything together, and index options cost more than historical jumps would justify.</p>
<div class="trap"><p><b>Common mistake.</b> Believing that hedging more often solves the problem. Rebalancing every second helps against diffusion. Against a gap it does nothing, because there is no moment at which you could have traded at the prices in between.</p></div>
<div class="trap"><p><b>Common mistake.</b> Estimating jumps from a quiet sample. If jumps come once in two years, five years of data contain none with probability $e^{-2.5}=8.2\%$, and two or three on average, far too few to measure their size. The jump parameters taken from option prices ({{volatility-smile}}) and those taken from history often disagree, and part of the gap is simply that history is too short.</p></div>

<h3>Back to the two defects</h3>
<p>Smooth noise cannot explain a fall of five deviations, and it pretends that you can always trade on the way down. A Poisson clock with random jump sizes repairs both. With three jumps a year of $-8\%$ on average, a monthly fall of 3.5 standard deviations comes once in 14 years, where the normal model says once in 358. And the hedged seller of an option learns that a gap costs money in either direction, 7.31 in the example, with no way to trade it away. The price of realism is that arbitrage alone no longer fixes option prices.</p>`,
ex:[
[String.raw`<p>Jumps arrive 3 times a year on average. What are the probabilities of no jump, exactly one jump, and at least two jumps in a given year? What is the chance of at least one in the next month?</p>`,
 String.raw`<p>With $\lambda t=3$: $P(0)=e^{-3}=5.0\%$, $P(1)=3e^{-3}=14.9\%$, so $P(\ge2)=1-0.050-0.149=80.1\%$.</p><p>For one month $\lambda t=0.25$ and $P(\ge1)=1-e^{-0.25}=22.1\%$. Dividing the yearly rate by 12 gives 25%, which is a little too high because some months contain two jumps.</p><p>One year in twenty has no jump at all even though the average is three. On the chart, press “New random sample” until you find such a year. Anybody who fitted a model to that year alone would conclude that jumps do not exist.</p>`],
[String.raw`<p>A strategy sells crash insurance. In five years there has not been a single crash. The manager says: “The risk is small, look at the record.” A critic says: “A crash is overdue.” Assume crashes follow a Poisson process with unknown rate $\lambda$. Who is right?</p>`,
 String.raw`<p>Neither. The critic is wrong because the Poisson process has no memory: whatever $\lambda$ is, the chance of a crash next year is $1-e^{-\lambda}$, quiet years or not.</p><p>The manager is wrong because the record is weak evidence. A quiet period of $T$ years has probability $e^{-\lambda T}$. The rates that are still compatible with the record at the 5% level are those with $e^{-5\lambda}\ge0.05$, which means $\lambda\le\frac{-\ln0.05}5=\frac{3.0}5=0.6$. A crash every 20 months cannot be excluded.</p><p>The general statement is easy to remember: after $T$ quiet years, the upper limit for the rate is about $3/T$. To show that a crash happens less often than once in 20 years you would need about 60 quiet years. For rare events, no news is hardly any news.</p>`],
[String.raw`<p>A bank suffers 6 operational losses a year on average. A single loss has mean 20 and standard deviation 30 (in thousands). Find the mean and standard deviation of the yearly total. A colleague computes $\sqrt{6\times30^2}=73.5$. What was forgotten?</p>`,
 String.raw`<p>Mean: $6\times20=120$.</p><p>Variance: $\lambda E[J^2]$ with $E[J^2]=30^2+20^2=1300$, so $6\times1300=7800$ and the standard deviation is 88.3.</p><p>The colleague used $\lambda\operatorname{Var}(J)$, which would be right if there were <em>exactly</em> 6 losses every year. The number of losses is itself random with variance 6, and each extra loss costs 20 on average. That adds $20^2\times6=2400$ to the variance.</p><p>The same model with other names is the basis of insurance mathematics, where the sum of claims in a year is a compound Poisson variable.</p>`],
[String.raw`<p><b>Harder.</b> A company can go bankrupt. Bankruptcy arrives at rate $\lambda$ and the share then falls to zero for ever. Otherwise the share follows geometric Brownian motion. For pricing, the share must earn $r$ on average. (a) What is its drift while the company is alive? (b) Show that a call is worth the Black-Scholes price with $r$ replaced by $r+\lambda$. (c) Compute it for $S=K=100$, $T=1$, $r=3\%$, $\sigma=20\%$, $\lambda=5\%$ and interpret.</p>`,
 String.raw`<p>(a) The jump multiplies the price by 0, so $k=-1$ and the compensator is $-\lambda k=+\lambda$. The drift while alive is $r+\lambda$. Check: $E[S_T]=e^{-\lambda T}S_0e^{(r+\lambda)T}=S_0e^{rT}$.</p><p>(b) The call pays only if the company survives, which has probability $e^{-\lambda T}$ and is independent of $W$. So $$C=e^{-rT}e^{-\lambda T}\,E\big[\max(S_0e^{(r+\lambda-\frac12\sigma^2)T+\sigma W_T}-K,0)\big]$$ This is an expected payoff with drift $r+\lambda$, discounted at $r+\lambda$, which is exactly the Black-Scholes formula with that rate.</p><p>(c) Without default risk the call costs 9.41. With $r+\lambda=8\%$ it costs 12.11.</p><p>The possibility of bankruptcy makes the call 29% <em>more</em> valuable. The share price of 100 already includes the risk of default, so conditional on survival the company must grow faster, and the holder of a call does not care whether the share ends at 90 or at 0. The put gains even more: by put-call parity it rises from 6.46 to 9.15. Default risk is one reason why low-strike puts on single shares look expensive. The link to bonds is in {{credit-risk}}.</p>`]],
f:[['Poisson process',String.raw`P(N_t=k)=\frac{(\lambda t)^k}{k!}e^{-\lambda t},\qquad E[N_t]=\operatorname{Var}(N_t)=\lambda t`,'$\\lambda$ events per year. Waiting times are exponential with mean $1/\\lambda$, without memory.'],
 ['Compound Poisson',String.raw`E[Y_t]=\lambda t\,E[J],\qquad \operatorname{Var}(Y_t)=\lambda t\,E[J^2]`,'Sum of a Poisson number of independent jumps $J$.'],
 ['Merton jump diffusion',String.raw`\frac{dS}{S_{-}}=(\mu-\lambda k)dt+\sigma dW+(e^{J}-1)dN,\quad k=e^{m+\frac12\delta^2}-1`,'$J\\sim N(m,\\delta^2)$ is the log jump. $-\\lambda k$ is the compensator that keeps the expected growth at $\\mu$.'],
 ['Moments of the log return',String.raw`V=\sigma^2+\lambda(m^2+\delta^2),\quad \text{skew}=\frac{\lambda E[J^3]}{V^{3/2}\sqrt T},\quad \text{kurt}=\frac{\lambda E[J^4]}{V^2T}`,'$V$ is the variance per year. The kurtosis is the excess over a normal distribution.'],
 ['Itô’s lemma with jumps',String.raw`df=(\text{ordinary Itô part})+\big(f(S_{-}e^{J})-f(S_{-})\big)dN`,'At a jump the whole change is recorded. No expansion is used.']],
read:[['merton76','','The original model and the formula for options as a weighted sum of Black-Scholes prices.'],['shreve2','Chapter 11, Introduction to Jump Processes','Poisson processes, Itô’s lemma with jumps and change of measure with jumps.'],['blitzstein','Chapter 13, Poisson processes','The process itself, with many stories and exercises.'],['cont','','Which features of real returns any model has to reproduce.']]});

Q.theory('volatility-clustering',{needs:['time-series','fat-tails','estimation','conditional-probability'],
body:String.raw`
<h3>The question</h3>
<p>Look at any long chart of daily returns. Quiet months are followed by quiet months, and wild weeks come in groups. Mandelbrot described this in 1963: large changes tend to be followed by large changes, of either sign. A model with constant volatility cannot produce it. Can we write one that does, and use it to forecast tomorrow's risk?</p>
<p>Studies of returns across many markets and decades agree on a short list of regularities, collected by Cont (2001). Four of them concern us.</p>
<ul>
<li>Returns themselves have almost no autocorrelation. Yesterday's direction does not predict today's.</li>
<li>Squared or absolute returns have positive autocorrelation that fades slowly over weeks and months.</li>
<li>Tails are fatter than normal.</li>
<li>In equities, volatility rises more after falls than after rises.</li>
</ul>
<p>The model below explains the first three with one equation, and a small change adds the fourth.</p>

<h3>The idea: a volatility that is known the evening before</h3>
<p>Let $r_t$ be the return of day $t$ minus its mean (the formula next to the chart calls it $\varepsilon_t$). Split it into a size and a shock:</p>
$$r_t=\sigma_t\,z_t,\qquad z_t\text{ independent with mean 0 and variance 1}$$
<p>What makes this useful is that $\sigma_t$ is <b>known the evening before</b>. Engle (1982) made it depend on the last squared return, $\sigma_t^2=\omega+\alpha r_{t-1}^2$, and called the model ARCH: autoregressive conditional heteroskedasticity, which means “variance that changes and depends on the past”. Real data needed many lags. Bollerslev (1986) replaced them by one extra term.</p>
<div class="def"><p><b>Definition: GARCH(1,1).</b></p>
$$\sigma_t^2=\omega+\alpha\,r_{t-1}^2+\beta\,\sigma_{t-1}^2,\qquad \omega>0,\ \alpha\ge0,\ \beta\ge0$$</div>
<p>To see why one term is enough, insert the equation into itself again and again:</p>
$$\sigma_t^2=\frac\omega{1-\beta}+\alpha\big(r_{t-1}^2+\beta r_{t-2}^2+\beta^2r_{t-3}^2+\dots\big)$$
<p>Today's variance is a constant plus an average of <em>all</em> past squared returns with weights that fade geometrically. $\alpha$ says how strongly news counts, and $\beta$ how slowly it is forgotten.</p>

<h3>No forecast of direction, a forecast of size</h3>
<p>Does the model reproduce the first two facts of the list? Let $\mathcal F_{t-1}$ be the information of the evening before. Since $\sigma_t$ is known then, $E[r_t\mid\mathcal F_{t-1}]=\sigma_tE[z_t]=0$. The return is the step of a martingale ({{martingales}}): nobody can forecast its sign. For $s<t$ the tower property gives $E[r_sr_t]=E[r_s\,E[r_t\mid\mathcal F_{t-1}]]=0$, so returns are uncorrelated at every lag. But $E[r_t^2\mid\mathcal F_{t-1}]=\sigma_t^2$ does depend on the past. The direction is unpredictable while the size is predictable.</p>

<h3>Tomorrow: a weighted average of three opinions</h3>
<p>To forecast with the equation we need to know where it settles. Take the average of both sides. By the tower property $E[r_{t-1}^2]=E[\sigma_{t-1}^2]$. If the process has settled down, this average is the same number $V$ every day:</p>
$$V=\omega+\alpha V+\beta V\quad\Longrightarrow\quad V=\frac{\omega}{1-\alpha-\beta}$$
<p>This makes sense only if $\alpha+\beta<1$. The sum $p=\alpha+\beta$ is called the <b>persistence</b>. Replace $\omega$ by $V(1-p)$ and the equation becomes a weighted average of three opinions about tomorrow:</p>
$$\sigma_t^2=(1-p)\,V+\alpha\,r_{t-1}^2+\beta\,\sigma_{t-1}^2$$
<p>the long-run level, what just happened, and what was believed yesterday.</p>
<div class="eg"><p><b>The default chart:</b> $\alpha=0.10$, $\beta=0.88$, long-run volatility 20% a year.</p>
<p>Daily: $V=0.04/252=0.0001587$, so an average day has volatility 1.26%. $p=0.98$ and $\omega=0.02V=3.17\times10^{-6}$.</p>
<p>Volatility is at its normal level, and today the market falls by 4%. Tomorrow:</p>
$$\sigma^2=0.0000032+0.1(0.04)^2+0.88(0.0001587)$$
<p>which is $0.0003029$, so $\sigma=1.74\%$.</p>
<p>With normal shocks, the loss that is exceeded on one day in twenty is $1.645\,\sigma$. It rises from 2.1% to 2.9% overnight ({{value-at-risk}}).</p></div>

<h3>Next week and next month: the shock fades</h3>
<p>Tomorrow's variance $\sigma_{t+1}^2$ is known tonight. What about the day after? Its forecast needs $r_{t+1}^2$, whose expected value tonight is $\sigma_{t+1}^2$. So</p>
$$E_t[\sigma_{t+2}^2]=(1-p)V+\alpha\sigma_{t+1}^2+\beta\sigma_{t+1}^2=V+p\,\big(\sigma_{t+1}^2-V\big)$$
<p>Each further day multiplies the gap by $p$ again, because the forecast of a forecast is a forecast:</p>
<div class="thm"><p><b>Result.</b></p>$$E_t[\sigma_{t+h}^2]=V+p^{\,h-1}\big(\sigma_{t+1}^2-V\big)$$
<p>Volatility returns to its long-run level, and the gap halves every $\ln\frac12/\ln p$ days.</p></div>
<div class="eg"><p><b>After the fall of 4%.</b> The half-life of the shock is $\ln0.5/\ln0.98=34$ days.</p>
<table><tr><th>Horizon</th><th>Daily volatility on that day</th><th>Per year</th></tr>
<tr><td>1 day</td><td>1.74%</td><td>27.6%</td></tr><tr><td>10 days</td><td>1.67%</td><td>26.5%</td></tr><tr><td>21 days</td><td>1.60%</td><td>25.3%</td></tr><tr><td>63 days</td><td>1.41%</td><td>22.4%</td></tr></table></div>
<p>For the return over the next $h$ days we need the sum of the daily variances (they add because returns are uncorrelated). A geometric series gives</p>
$$\operatorname{Var}_t(r_{t+1}+\dots+r_{t+h})=hV+\big(\sigma_{t+1}^2-V\big)\frac{1-p^h}{1-p}$$
<p>This is what an option trader or a risk manager wants. It shows that after a shock short-term volatility is high and long-term volatility only a little raised, which is the usual shape of the term structure of implied volatility in a crisis.</p>
<div class="trap"><p><b>Common mistake.</b> Multiplying tomorrow's volatility by $\sqrt{21}$ to get next month's. In the example this gives 7.97% instead of the correct 7.63% after a shock, and errs in the other direction in a calm market. The square-root rule ignores the return to normal.</p></div>

<h3>Fat tails from normal shocks</h3>
<p>The third fact on the list was fat tails. Assume $z_t$ is normal, so $E[z^4]=3$. Is $r_t$ normal? Given $\sigma_t$ it is, but $\sigma_t$ varies, and mixing narrow and wide bell curves makes tails fat. We can compute how fat.</p>
<ol class="steps">
<li><p><b>Reduce to $\sigma$.</b> $E[r^4]=E[\sigma^4]E[z^4]=3E[\sigma^4]$, because $\sigma_t$ and $z_t$ are independent.</p></li>
<li><p><b>Square the GARCH equation and average.</b> With $x=E[\sigma^4]$, $E[\sigma^2]=V$ and $E[r^2\sigma^2]=E[\sigma^4]=x$: $$x=\omega^2+2\omega(\alpha+\beta)V+\big(3\alpha^2+2\alpha\beta+\beta^2\big)x$$</p></li>
<li><p><b>Simplify the bracket.</b> $3\alpha^2+2\alpha\beta+\beta^2=p^2+2\alpha^2$.</p></li>
<li><p><b>Simplify the constant.</b> With $\omega=V(1-p)$: $\omega^2+2\omega pV=V^2(1-p)(1-p+2p)=V^2(1-p^2)$.</p></li>
<li><p><b>Solve.</b> $x=V^2\frac{1-p^2}{1-p^2-2\alpha^2}$, and the kurtosis is $3x/V^2$.</p></li>
</ol>
$$\frac{E[r^4]}{E[r^2]^2}=3\,\frac{1-p^2}{1-p^2-2\alpha^2}>3$$
<p>For the default chart it is $3\cdot\frac{0.0396}{0.0396-0.02}=6.06$, an excess of 3.06, although every single shock is normal. With $\alpha=0$ volatility is constant and the kurtosis is 3. If $2\alpha^2\ge1-p^2$ the fourth moment is infinite. In data the shocks $z_t$ usually have fat tails of their own, so practitioners replace the normal by a Student $t$ distribution.</p>

<h3>How long the memory lasts</h3>
<p>The second fact was more precise than “size is predictable”: the correlation of squared returns fades slowly. Let $u_t=r_t^2-\sigma_t^2$ be the surprise in the squared return. It has mean zero given the past. Put $\sigma_t^2=r_t^2-u_t$ into the GARCH equation:</p>
$$r_t^2=\omega+(\alpha+\beta)\,r_{t-1}^2+u_t-\beta\,u_{t-1}$$
<p>So squared returns follow an ARMA(1,1), the model of {{time-series}}, with autoregressive coefficient $p$. From the second lag on, every further day multiplies the correlation by $p$:</p>
$$\rho_k=\rho_1\,p^{k-1},\qquad \rho_1=\frac{\alpha\,(1-\alpha\beta-\beta^2)}{1-2\alpha\beta-\beta^2}$$
<p>This is the amber curve in the lower chart. It says why the correlations are small but last long: the level is set mainly by $\alpha$, the decay by $\alpha+\beta$. With the default values $\rho_1=0.277$, and after 21 trading days the correlation is still 0.185. Exercise 4 derives $\rho_1$.</p>

<h3>Finding the three parameters</h3>
<p>All of this needs $\omega$, $\alpha$ and $\beta$. We never observe $\sigma_t$, so least squares is not available. <b>Maximum likelihood</b> ({{estimation}}) is. If $z_t$ is normal, the log density of $r_t$ given the past is $-\frac12\big(\ln2\pi+\ln\sigma_t^2+r_t^2/\sigma_t^2\big)$. Choose the parameters that maximise the sum</p>
$$L(\omega,\alpha,\beta)=-\frac12\sum_t\Big(\ln\sigma_t^2+\frac{r_t^2}{\sigma_t^2}\Big)$$
<p>For given parameters the $\sigma_t^2$ are computed one after the other from the recursion, starting for example at the sample variance. The two terms pull in opposite directions. A forecast that is too low makes $r^2/\sigma^2$ explode, and one that is too high pays through $\ln\sigma^2$. For a single day the optimum is at $\sigma^2=r^2$: set the derivative $-\frac12\big(\frac1{\sigma^2}-\frac{r^2}{\sigma^4}\big)$ to zero. A computer does the maximisation. Under general conditions the method finds the right parameters even if the shocks are not normal.</p>
<p><b>Did it work?</b> Divide each return by its fitted volatility. The results $\hat z_t=r_t/\hat\sigma_t$ should look like the shocks of the model: variance 1, and no autocorrelation left in their <em>squares</em>. If the squares are still correlated, the model has missed part of the clustering. If their kurtosis is well above 3, the shocks need fatter tails than the normal.</p>
<div class="trap"><p><b>Common mistake.</b> Taking $\alpha+\beta=0.999$ at face value. If the long-run level itself changed during the sample, a GARCH model explains the change as extreme persistence. Estimate on parts of the sample and compare.</p></div>

<h3>The fourth fact, and other relatives</h3>
<p>One fact is still missing. In the equation a fall of 4% and a rise of 4% have the same effect, because only the square enters.</p>
<ul>
<li><b>Asymmetric models.</b> Glosten, Jagannathan and Runkle (1993) add $\gamma\,r_{t-1}^2$ only after a negative return, so bad news counts $\alpha+\gamma$ and good news $\alpha$. Nelson (1991) models $\ln\sigma_t^2$, which stays valid whatever the signs of the coefficients. For equity indices the asymmetry is strong.</li>
<li><b>EWMA, known from RiskMetrics.</b> Set $\omega=0$ and $\alpha+\beta=1$: $\sigma_t^2=(1-\lambda)r_{t-1}^2+\lambda\sigma_{t-1}^2$, with $\lambda=0.94$ as the customary daily value. There is nothing to estimate. The price is $p=1$: no long-run level, and the forecast for next year equals the forecast for tomorrow.</li>
<li><b>Realised volatility.</b> A daily return is a very noisy measure of that day's variance: its square has a relative error of $\sqrt2$, or 141%. By the quadratic variation of {{random-walk}}, the sum of the squared returns over 78 five-minute intervals has a relative error of only $\sqrt{2/78}=16\%$. Andersen, Bollerslev, Diebold and Labys (2003) treat this sum as observable and forecast it directly.</li>
</ul>


<h3>Back to the question</h3>
<p>Yes, tomorrow's risk can be forecast, although tomorrow's direction cannot. Tomorrow's variance is an average of a long-run level, the last squared return and yesterday's forecast. After a fall of 4% the default model raises daily volatility from 1.26% to 1.74%, and half of the excess variance is gone after 34 days. The same equation gives an excess kurtosis of 3.06 and slowly fading correlation of squares, both from normal shocks. Plain GARCH treats rises and falls alike. The asymmetric versions repair that.</p>`,
ex:[
[String.raw`<p>A model has $\omega=2\times10^{-6}$, $\alpha=0.08$, $\beta=0.90$. Today's volatility is 1.5% a day. Find the long-run daily volatility, and tomorrow's volatility after a return of (a) $-3\%$, (b) $+3\%$, (c) $0$.</p>`,
 String.raw`<p>Long run: $V=\frac{2\times10^{-6}}{1-0.98}=0.0001$, which is 1.0% a day.</p><p>(a) $\sigma^2=0.000002+0.08(0.0009)+0.90(0.000225)=0.0002765$, so $\sigma=1.66\%$.</p><p>(b) The same, 1.66%, because only the square enters. This is the symmetry that the asymmetric models remove.</p><p>(c) $\sigma^2=0.000002+0.0002025$, so $\sigma=1.43\%$.</p><p>A day without movement is news too. It lowers the forecast. And even a move of exactly 1.5%, one standard deviation, lowers it slightly, to 1.49%, because volatility started above its long-run level and is on its way back.</p>`],
[String.raw`<p>A GARCH model has $\alpha=0.10$, $\beta=0.88$ and a long-run volatility of 20% a year (252 days). Volatility was at this level today and the market has just fallen by 4%. What is the forecast volatility of the total return over the next 21 days, and what is it per year?</p>`,
 String.raw`<p>Use the formula for the sum with $V=0.0001587$, $\sigma_{t+1}^2=0.0003029$, $p=0.98$, $h=21$.</p><p>$\frac{1-0.98^{21}}{0.02}=\frac{1-0.6543}{0.02}=17.29$. The gap is $0.0003029-0.0001587=0.0001441$.</p><p>Variance: $21\times0.0001587+0.0001441\times17.29=0.003333+0.002492=0.005825$. The standard deviation is 7.63%.</p><p>Per year: $\sqrt{0.005825\times\frac{252}{21}}=26.4\%$. That lies between tomorrow's 27.6% and the long-run 20%, much closer to the first, because one month is short compared with a half-life of 34 days.</p><p>This number can be compared directly with the implied volatility of a one-month option. If the option trades at 32%, the seller is paid more than this model expects.</p>`],
[String.raw`<p>In an ARCH(1) model with normal shocks, $\sigma_t^2=\omega+\alpha r_{t-1}^2$, take $\alpha=0.6$. The variance is finite. Insert the numbers into the kurtosis formula. What does the strange answer mean, and what will you see if you compute the kurtosis from longer and longer samples?</p>`,
 String.raw`<p>With $\beta=0$ and $p=\alpha=0.6$ the formula gives $3\frac{1-0.36}{1-0.36-0.72}=3\frac{0.64}{-0.08}=-24$. A kurtosis cannot be negative.</p><p>The derivation assumed that $x=E[\sigma^4]$ exists and solved a linear equation for it. Look at the recursion behind that equation: each day $E[\sigma^4]$ is multiplied by $3\alpha^2=1.08$ and something positive is added. It grows for ever. There is no finite solution, and the algebra returns a meaningless one. The condition for a finite fourth moment is $3\alpha^2<1$, so $\alpha<0.577$.</p><p>In samples the kurtosis does not settle. It keeps jumping upwards whenever a new record move arrives, and it is larger the longer the sample. All shocks are normal and the variance is perfectly finite, and still the fourth moment does not exist.</p><p>Always check the condition before trusting a formula that came from “assume it has settled down”. The same warning applies to the kurtosis of real returns.</p>`],
[String.raw`<p><b>Harder.</b> Derive the first autocorrelation of squared returns, $\rho_1=\dfrac{(p-\beta)(1-p\beta)}{1+\beta^2-2p\beta}$, from the ARMA form, and show that it equals the formula in the text. Evaluate it for $\alpha=0.10$ and $\beta=0.88$, after 1 day and after 40 days.</p>`,
 String.raw`<p>Write $y_t=r_t^2-V$. The ARMA form is $y_t=p\,y_{t-1}+u_t-\beta u_{t-1}$, where $u_t$ is uncorrelated with everything before $t$. Let $s^2=\operatorname{Var}(u_t)$, $\gamma_0=\operatorname{Var}(y_t)$ and $\gamma_1=\operatorname{Cov}(y_t,y_{t-1})$.</p><p><b>A small fact.</b> $\operatorname{Cov}(y_t,u_t)=s^2$, since only the term $u_t$ in $y_t$ is correlated with $u_t$.</p><p><b>Variance.</b> Take the variance of both sides. The terms $y_{t-1}$ and $u_{t-1}$ are correlated: $\gamma_0=p^2\gamma_0+s^2+\beta^2s^2-2p\beta s^2$. So $\gamma_0=s^2\frac{1+\beta^2-2p\beta}{1-p^2}$.</p><p><b>Covariance.</b> Multiply the equation by $y_{t-1}$ and average: $\gamma_1=p\gamma_0-\beta s^2$.</p><p><b>Ratio.</b> $$\rho_1=p-\beta\frac{1-p^2}{1+\beta^2-2p\beta}=\frac{p+p\beta^2-p^2\beta-\beta}{1+\beta^2-2p\beta}$$ $$=\frac{(p-\beta)(1-p\beta)}{1+\beta^2-2p\beta}$$</p><p>Insert $p=\alpha+\beta$: $p-\beta=\alpha$, $1-p\beta=1-\alpha\beta-\beta^2$ and $1+\beta^2-2p\beta=1-2\alpha\beta-\beta^2$. This is the formula in the text.</p><p><b>Numbers.</b> $\alpha=0.1$, $\beta=0.88$: $\rho_1=\frac{0.1\times0.1376}{0.0496}=0.277$, and after 40 days $0.277\times0.98^{39}=0.126$. Samples usually show less, because a few enormous squares dominate the estimate.</p>`],
[String.raw`<p><b>Harder.</b> Show that the GARCH variance is a discrete version of the mean-reverting process of {{mean-reversion}}. What are the speed per year (252 days) and the half-life for $\alpha=0.10$ and $\beta=0.88$, and how does the noise depend on the level?</p>`,
 String.raw`<p>Put $r_t^2=\sigma_t^2z_t^2$ into the equation and subtract $V$: $$\sigma_{t+1}^2-V=p\,(\sigma_t^2-V)+\alpha\,\sigma_t^2\,(z_t^2-1)$$ To check, collect terms: the constant is $V-pV=\omega$, and $\sigma_t^2$ has coefficient $p-\alpha+\alpha z_t^2=\beta+\alpha z_t^2$.</p><p>The first part is an AR(1) with coefficient $p$, the discrete form of a pull towards $V$. The second is noise with mean zero, because $E[z^2]=1$.</p><p>Speed: $\kappa=-\ln(0.98)\times252=5.1$ per year. Half-life $\frac{\ln2}{5.1}=0.136$ years, or 34 days, as before.</p><p>The noise has standard deviation $\alpha\sigma_t^2\sqrt2$ per day, since $\operatorname{Var}(z^2)=2$. It is proportional to the level: volatility is most uncertain when it is high. Taking smaller and smaller time steps leads to a model with a separate Brownian motion for the variance, which is the idea behind {{stochastic-volatility}}.</p>`]],
f:[['GARCH(1,1)',String.raw`\sigma_t^2=\omega+\alpha r_{t-1}^2+\beta\sigma_{t-1}^2,\qquad V=\frac{\omega}{1-\alpha-\beta}`,'$r$ return minus its mean, $V$ long-run variance. Needs $\\alpha+\\beta<1$.'],
 ['Variance forecast',String.raw`E_t[\sigma_{t+h}^2]=V+(\alpha+\beta)^{h-1}(\sigma_{t+1}^2-V)`,'The gap to the long-run level halves every $\\ln\\frac12/\\ln(\\alpha+\\beta)$ days.'],
 ['Variance over several days',String.raw`hV+(\sigma_{t+1}^2-V)\frac{1-p^h}{1-p}`,'Total variance of the next $h$ returns, with $p=\\alpha+\\beta$. For risk limits and options.'],
 ['Kurtosis of GARCH returns',String.raw`3\,\frac{1-p^2}{1-p^2-2\alpha^2}`,'With normal shocks and $p=\\alpha+\\beta$. Infinite if $2\\alpha^2\\ge1-p^2$.'],
 ['EWMA (RiskMetrics)',String.raw`\sigma_t^2=(1-\lambda)r_{t-1}^2+\lambda\sigma_{t-1}^2`,'$\\lambda=0.94$ for daily data. GARCH without a long-run level.']],
read:[['engle82','','The paper that started the field, applied to inflation.'],['bollerslev','','GARCH, its moments and its autocorrelations.'],['hull','Chapter 23, Estimating volatilities and correlations','EWMA, GARCH and maximum likelihood step by step in a spreadsheet style.'],['cont','','The list of stylised facts, with evidence.']]});

Q.theory('change-of-measure',{needs:['conditional-probability','martingales','ito-lemma','geometric-brownian-motion'],
body:String.raw`
<h3>The question</h3>
<p>Every pricing formula in the next parts contains a sentence like this: “assume that the share grows at the risk-free rate”. No investor believes it. Shares are bought because they are expected to earn more. How can a calculation with the wrong growth rate give the right price?</p>
<p>The answer is that the calculation does not use a wrong forecast. It uses different <em>weights</em> for the same possible futures. Two things then need an explanation: how new weights can change a growth rate, and why the weighted average is a price.</p>

<h3>One coin: probabilities are weights</h3>
<p>Take an experiment with finitely many outcomes. The real-world probabilities $p_1,p_2,\dots$ form the measure $P$. Someone proposes other probabilities $q_1,q_2,\dots$, the measure $Q$. The average of a quantity $X$ under $Q$ can be written as an average under $P$:</p>
$$E^Q[X]=\sum_iq_i\,x_i=\sum_ip_i\,\frac{q_i}{p_i}\,x_i=E^P[Z\,X],\qquad Z=\frac{q_i}{p_i}$$
<div class="def"><p><b>Definition: likelihood ratio.</b> The random variable $Z=q_i/p_i$ is the weight that turns $P$ into $Q$. It is also called the Radon-Nikodym derivative and written $\frac{dQ}{dP}$. It is never negative and has $E^P[Z]=\sum q_i=1$. For the change to work in both directions the two measures must agree on what is impossible: $q_i=0$ exactly when $p_i=0$. Such measures are called <b>equivalent</b>.</p></div>
<div class="eg"><p><b>One coin, one share.</b> A share costs 100 and will be worth 120 with probability $p=0.6$ or 90 with probability 0.4. Cash earns 2% over the period. For which $q$ does the share earn 2% on average? $120q+90(1-q)=102$ gives $q=0.4$.</p>
<p>The weights are $Z_{up}=\frac{0.4}{0.6}=0.667$ and $Z_{down}=\frac{0.6}{0.4}=1.5$. The bad outcome gets more weight and the good one less. Average weight: $0.6(0.667)+0.4(1.5)=1$.</p>
<p>Now price a call with strike 105. It pays 15 or 0. Under $Q$: $\frac{0.4\times15}{1.02}=5.88$. Is this the right price? Build the payoff by hand: buy half a share for 50 and borrow 44.12. In the good state you have $60-45=15$, in the bad state $45-45=0$. The cost is $50-44.12=5.88$. Any other price would be an arbitrage, and the real probability 0.6 was never used.</p></div>

<h3>Many coins: the drift moves, the volatility does not</h3>
<p>A share price is moved by many coins, one after the other. Let Brownian motion be the limit of coin flips as in {{random-walk}}: $n$ steps of size $\pm\sqrt{\Delta}$ with $\Delta=T/n$, probability $\frac12$ each under $P$. Under $Q$ we tilt every coin a little and give the upward step the probability $\frac12\big(1-\lambda\sqrt\Delta\big)$. The mean of one step becomes</p>
$$\tfrac12(1-\lambda\sqrt\Delta)\sqrt\Delta-\tfrac12(1+\lambda\sqrt\Delta)\sqrt\Delta=-\lambda\,\Delta$$
<p>so over the time $T$ the tilted walk drifts by $-\lambda T$. The weight of a whole path is the product of the weights of its flips, $1-\lambda\sqrt\Delta$ for each up and $1+\lambda\sqrt\Delta$ for each down. Take the logarithm and use $\ln(1+x)\approx x-\frac12x^2$:</p>
$$\ln Z\approx\sum_i\Big(-\lambda\,\Delta W_i-\tfrac12\lambda^2\Delta\Big)=-\lambda W_T-\tfrac12\lambda^2T$$
<p>The whole path enters only through its end point, and the weight is</p>
$$Z=e^{-\lambda W_T-\frac12\lambda^2T}$$
<p><b>Look at what happened to the size of the steps: nothing.</b> Every step is still $\pm\sqrt\Delta$. We changed how often it goes up, and by so little that the variance of a step, $\Delta-\lambda^2\Delta^2$, is unaffected in the limit. That is the whole reason why a change of measure moves the drift and leaves the volatility alone.</p>

<h3>One normal variable: the bell slides sideways</h3>
<p>The calculation with coins used an approximation. For a single normal variable the same weight works exactly. Let $x$ have the standard normal density $\varphi(x)$ under $P$. Multiply it by the weight $e^{-\lambda x-\frac12\lambda^2}$ and complete the square:</p>
$$\varphi(x)\,e^{-\lambda x-\frac12\lambda^2}=\frac1{\sqrt{2\pi}}e^{-\frac12(x^2+2\lambda x+\lambda^2)}=\varphi(x+\lambda)$$
<p>This is the bell curve centred at $-\lambda$, with the <em>same width</em>. Multiplying a normal density by an exponential slides it sideways and does nothing else. It is also a proof that the average weight is 1, since the area under the shifted curve is 1.</p>

<h3>A whole path: Girsanov's theorem</h3>
<p>What holds for one end point holds for the whole path.</p>
<div class="thm"><p><b>Girsanov's theorem.</b> Let $W$ be a Brownian motion under $P$, let $\lambda$ be a constant, and define $Q$ by the weight $Z_T=e^{-\lambda W_T-\frac12\lambda^2T}$. Then</p>
$$W_t^Q=W_t+\lambda t$$
<p>is a Brownian motion under $Q$ for $0\le t\le T$.</p></div>
<ol class="steps">
<li><p><b>The weights form a martingale.</b> $Z_t=e^{-\lambda W_t-\frac12\lambda^2t}$ is the exponential martingale of {{martingales}} with $a=-\lambda$. So $E^P[Z_T]=Z_0=1$, and $Z_t$ is the average weight of all futures that pass through the present state.</p></li>
<li><p><b>Conditional averages.</b> Someone who stands at time $s$ sees only the futures that are still possible, and their weights must be divided by their own average to add up to 1. So for anything known at time $t$, $E^Q[X\mid\mathcal F_s]=E^P\big[X\,\frac{Z_t}{Z_s}\mid\mathcal F_s\big]$. This is Bayes' rule from {{conditional-probability}} written for weights.</p></li>
<li><p><b>Test the increments.</b> Let $Y=W_t-W_s$, which under $P$ is $N(0,h)$ with $h=t-s$ and independent of $\mathcal F_s$. The increment of $W^Q$ is $Y+\lambda h$. For any number $u$, $$E^Q\big[e^{u(Y+\lambda h)}\mid\mathcal F_s\big]=e^{u\lambda h}\,E^P\big[e^{uY}e^{-\lambda Y-\frac12\lambda^2h}\big]$$ $$=e^{u\lambda h-\frac12\lambda^2h}\,e^{\frac12(u-\lambda)^2h}$$</p></li>
<li><p><b>Simplify the exponent.</b> $u\lambda-\frac12\lambda^2+\frac12u^2-u\lambda+\frac12\lambda^2=\frac12u^2$. The result is $e^{\frac12u^2h}$.</p></li>
<li><p><b>Recognise it.</b> This is the moment generating function of $N(0,h)$, and it does not depend on $\mathcal F_s$. So under $Q$ the increments of $W^Q$ are normal with variance $h$ and independent of the past. The path is continuous and starts at 0. That is the definition of a Brownian motion.</p></li>
</ol>
<p>The theorem remains true if $\lambda_t$ changes over time and depends on the past, with $Z_T=\exp\big(-\int\lambda_t\,dW_t-\frac12\int\lambda_t^2\,dt\big)$ and $W^Q_t=W_t+\int_0^t\lambda_s\,ds$, provided that $\lambda$ is not too wild. A sufficient condition, due to Novikov, is $E^P\big[e^{\frac12\int\lambda^2dt}\big]<\infty$. The proof is in Shreve, chapter 5.</p>
<p><b>Why volatility cannot be changed, once more.</b> The sum of squared steps along <em>one</em> path reveals $\sigma^2T$ exactly in the limit. Equivalent measures agree about everything that happens with probability 1, so they must agree about $\sigma$. The drift can never be read off a finite path, as we saw when we tried to estimate it in {{geometric-brownian-motion}}, and this is precisely what leaves room to change it.</p>

<h3>The weight that turns a share into a savings account</h3>
<p>We can now shift a drift by any amount. Which shift do we want for a share? In the real world $dS=\mu S\,dt+\sigma S\,dW$. Insert $dW=dW^Q-\lambda\,dt$:</p>
$$dS=(\mu-\lambda\sigma)S\,dt+\sigma S\,dW^Q$$
<p>We want the drift to be $r$. That fixes the shift:</p>
$$\lambda=\frac{\mu-r}\sigma$$
<p>This is the Sharpe ratio of the share. It is called the <b>market price of risk</b>: the extra return demanded per unit of volatility. It must be the same for every asset driven by the same $W$. If two assets had different values, you could combine them so that the noise cancels and earn a riskless return different from $r$.</p>
<p>Under $Q$ the discounted share price has no drift left: $d\big(e^{-rt}S_t\big)=\sigma e^{-rt}S_t\,dW_t^Q$. It is a martingale. This is why $Q$ is called the <b>martingale measure</b> or the <b>risk-neutral measure</b>.</p>
<div class="eg"><p><b>The default chart:</b> $\mu=12\%$, $r=3\%$, $\sigma=20\%$, one year. $\lambda=\frac{0.09}{0.20}=0.45$ and $Z=e^{-0.45W_1-0.10125}$.</p>
<table><tr><th>$W_1$</th><th>Final price $100e^{0.10+0.2W_1}$</th><th>Weight $Z$</th></tr>
<tr><td>−2</td><td>74.1</td><td>2.22</td></tr><tr><td>−1</td><td>90.5</td><td>1.42</td></tr><tr><td>0</td><td>110.5</td><td>0.90</td></tr><tr><td>+1</td><td>135.0</td><td>0.58</td></tr><tr><td>+2</td><td>164.9</td><td>0.37</td></tr></table>
<p>The plain average of the final price is $100e^{0.12}=112.7$. The weighted average is $100e^{0.03}=103.0$, the same as money in the bank. Both are computed from the same simulated prices.</p></div>

<h3>Why the weighted average is a price</h3>
<ol class="steps">
<li><p><b>Suppose a payoff can be replicated,</b> like the call in the coin example. Starting with an amount $V_0$ and trading only the share and cash, a strategy ends with exactly the payoff $V_T$. Then its price must be $V_0$, or there is an arbitrage.</p></li>
<li><p><b>Trading gains are integrals.</b> Measured in discounted money, cash earns nothing and all gains come from holding $\Delta_t$ shares: $e^{-rT}V_T=V_0+\int_0^T\Delta_t\,d\big(e^{-rt}S_t\big)$.</p></li>
<li><p><b>Under $Q$ the integral is a fair game.</b> The integrator is a martingale under $Q$, so the integral has mean zero, for reasonable strategies.</p></li>
<li><p><b>Take the average under $Q$.</b> $$V_0=E^Q\big[e^{-rT}\,V_T\big]$$</p></li>
</ol>
<p>The strategy, not the measure, makes the price right. $Q$ is chosen because it makes all trading gains vanish on average, which is what allows us to read off $V_0$. Translate back to $P$ and you get $V_0=E^P\big[Z_Te^{-rT}V_T\big]$: real probabilities, but payoffs in bad times count more. A payoff that arrives when shares have crashed is worth more than its plain average, as any buyer of insurance knows. A call pays in good times, so the opposite holds. In the example above, a one-year call with strike 100 pays 16.32 on average in the real world. The average under $Q$ is 9.70, which discounts to a price of 9.41.</p>
<p><b>Which payoffs can be replicated?</b> With one coin there are two outcomes and two unknowns, the number of shares and the amount of cash, so every payoff can be copied, one step at a time. In continuous time the <b>martingale representation theorem</b> plays this part: if $W$ is the only source of randomness, every martingale under $Q$ is a constant plus an integral $\int H_t\,dW_t^Q$. Apply it to the forecast that is kept up to date, $M_t=E^Q[e^{-rT}V_T\mid\mathcal F_t]$. Holding $\Delta_t=\dfrac{H_t}{\sigma e^{-rt}S_t}$ shares then produces exactly the gains $H_t\,dW_t^Q$, and the strategy ends at $V_T$. One share is enough for one source of noise. Add a second source, such as jumps, and it no longer is. The proof is in Shreve, chapter 5.</p>
<p>Harrison and Kreps (1979) and Harrison and Pliska (1981) turned this into the two <b>fundamental theorems</b>. A market has no arbitrage if and only if such a $Q$ exists. Every payoff can be replicated if and only if $Q$ is unique. {{binomial-tree}} proves both ideas with coins, and {{black-scholes}} uses them in continuous time.</p>

<h3>The same trick in simulation: importance sampling</h3>
<p>Weights can also be used for speed. To estimate $P(Z>4)=3.17\times10^{-5}$ for a standard normal with 10,000 draws is hopeless: on average 0.3 draws land there. Draw instead from a normal centred at 4, where half the draws land in the region, and give each draw $y$ the weight $\frac{\varphi(y)}{\varphi(y-4)}=e^{-4y+8}$. The average of the weights over the draws above 4 is an unbiased estimate, and with 10,000 draws its error is 2.1% of the answer. The plain method would need about 7,000 times as many draws. Risk managers use this for rare losses ({{credit-risk}}, {{monte-carlo-pricing}}).</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Reading $Q$-probabilities as forecasts. If an option model says that a share ends above 110 with probability 33%, that is a pricing weight. With a real drift of 12% the actual probability in our example is 51%.</p></div>
<div class="trap"><p><b>Common mistake.</b> Hoping to correct a wrong volatility by changing the measure. Paths simulated with $\sigma=20\%$ cannot be re-weighted into paths with 30%, however clever the weights. You have to simulate again.</p></div>
<div class="trap"><p><b>Common mistake.</b> Re-weighting over long horizons. The weights spread out quickly: the effective share of useful paths is $e^{-\lambda^2T}$. In the preset “Too far” it is $e^{-36}$, and the weighted average of 20,000 paths is worthless.</p></div>

<h3>Back to the wrong growth rate</h3>
<p>A price is what it costs to produce a payoff by trading. New weights that remove the drift of the discounted share make every trading gain zero on average, so the weighted average of the payoff leaves exactly that cost. The weight is $e^{-\lambda W_T-\frac12\lambda^2T}$, with $\lambda$ the Sharpe ratio of the share. In the example $\lambda=0.45$ turns an average final price of 112.7 into 103.0, the value of 100 in the bank, without moving a single path and without touching the volatility. Nobody has to believe that shares earn 3%.</p>`,
ex:[
[String.raw`<p>A share costs 100, with $\mu=12\%$, $r=3\%$ and $\sigma=20\%$. What is the probability that it ends the year above 110 (a) in the real world and (b) under $Q$? Which of the two belongs in a risk report, and which in a price?</p>`,
 String.raw`<p>The log return is normal with standard deviation 0.2 and mean $\text{drift}-0.02$.</p><p>(a) $P=N\Big(\frac{\ln(100/110)+0.12-0.02}{0.2}\Big)=N(0.023)=50.9\%$.</p><p>(b) $Q=N\Big(\frac{\ln(100/110)+0.03-0.02}{0.2}\Big)=N(-0.427)=33.5\%$.</p><p>A risk report asks what will happen, so it needs $P$. A price asks what it costs to produce a payoff by trading, so it needs $Q$. A contract paying 1 if the share ends above 110 costs $e^{-0.03}\times0.335=0.325$, although it pays out in more than half of all cases. The difference is the reward for bearing market risk.</p>`],
[String.raw`<p>With $\mu=12\%$, $r=3\%$ and $\sigma=20\%$ the one-year call with strike 100 is worth 9.41 under $Q$. Its expected payoff in the real world is 16.32. That is an expected return of 73%. Is the call a bargain?</p>`,
 String.raw`<p>The numbers are right. With real drift the formula of {{geometric-brownian-motion}} gives $E^P[\max(S_T-K,0)]=112.75\,N(0.70)-100\,N(0.50)=16.32$, and $16.32/9.41=1.73$.</p><p>It is not a bargain, because a call is a leveraged position in the share. At the start its delta is 0.599, so a call worth 9.41 moves like $59.9$ in shares. The leverage is $59.9/9.41=6.36$.</p><p>Hence its volatility is $6.36\times20\%=127\%$ and its expected excess return $6.36\times9\%=57\%$ per year at the start. The Sharpe ratio is $57/127=0.45$, exactly that of the share. The price is fair in the sense that the option pays the same reward per unit of risk as everything else driven by $W$.</p><p>An investor with a different opinion about $\mu$ would compute a different expected payoff and the same price of 9.41. Disagreement about $\mu$ is a reason to trade the share. It gives no reason to disagree about the option price.</p>`],
[String.raw`<p>A share at 100 will be worth 90, 100 or 115. Cash earns nothing. The real probabilities are 0.3, 0.4 and 0.3. Find all risk-neutral measures and the range of possible prices for a call with strike 100. What has changed compared with the coin?</p>`,
 String.raw`<p>Let the new probabilities be $a,b,c$. They must satisfy $a+b+c=1$ and $90a+100b+115c=100$. Subtract 100 times the first from the second: $-10a+15c=0$, so $a=1.5c$ and $b=1-2.5c$. All three are positive when $0<c<0.4$.</p><p>There is a whole family of risk-neutral measures. The call pays 15 only in the top state, so its price is $15c$, anywhere between 0 and 6.</p><p>With two outcomes, two assets (share and cash) can reproduce every payoff, and $Q$ is unique. With three outcomes two assets are not enough. The payoff $(0,0,15)$ is not a combination of $(90,100,115)$ and $(1,1,1)$. Arbitrage gives only bounds, and the price inside them depends on supply, demand and taste for risk.</p><p>This is the situation in {{jump-diffusion}} and {{stochastic-volatility}}. No arbitrage means that some $Q$ exists. It does not mean that you know which one.</p>`],
[String.raw`<p>Use the weight $Z^*=e^{-rT}\dfrac{S_T}{S_0}$ to move from $Q$ to another measure $Q^*$. Check that it is a valid weight, find the drift of $S$ under $Q^*$, and show that $Q^*(S_T>K)=N(d_1)$. What does this say about the Black-Scholes formula?</p>`,
 String.raw`<p><b>Valid?</b> It is positive, and $E^Q[Z^*]=e^{-rT}E^Q[S_T]/S_0=1$, because the discounted share is a martingale under $Q$.</p><p><b>Which shift is it?</b> Under $Q$, $S_T=S_0e^{(r-\frac12\sigma^2)T+\sigma W_T^Q}$, so $Z^*=e^{\sigma W^Q_T-\frac12\sigma^2T}$. This is Girsanov's weight with $\lambda=-\sigma$. So $W^*_t=W^Q_t-\sigma t$ is a Brownian motion under $Q^*$, and the drift of $S$ becomes $r+\sigma^2$.</p><p><b>Probability.</b> $Q^*(S_T>K)=N\Big(\frac{\ln(S_0/K)+(r+\sigma^2-\frac12\sigma^2)T}{\sigma\sqrt T}\Big)=N(d_1)$.</p><p><b>Meaning.</b> Split the call price: $$C=E^Q\big[e^{-rT}S_T;\,S_T>K\big]-Ke^{-rT}Q(S_T>K)$$ $$=S_0\,Q^*(S_T>K)-Ke^{-rT}Q(S_T>K)$$ which is $S_0N(d_1)-Ke^{-rT}N(d_2)$. The two normal probabilities in the formula are the probability of exercise under two measures, one that counts in shares and one that counts in cash. Choosing the most convenient unit of account is called a change of numéraire, and the extra $\sigma^2$ is the same one that appeared in {{ito-and-siegel}}.</p>`],
[String.raw`<p><b>Harder.</b> Let $X_t=W_t+\nu t$ and $a>0$. Combine Girsanov's theorem with the reflection principle to show $$P\Big(\max_{t\le T}X_t\ge a\Big)=N\Big(\frac{\nu T-a}{\sqrt T}\Big)+e^{2\nu a}N\Big(\frac{-a-\nu T}{\sqrt T}\Big)$$ Then find the chance that a fund with log growth 5% and volatility 20% is at some moment in the first year 20% below its starting value.</p>`,
 String.raw`<p><b>Step 1, remove the drift.</b> With the weight $e^{-\nu W_T-\frac12\nu^2T}$ we move to a measure $Q$ under which $X$ is a Brownian motion without drift. The weight for the way back, written with $X_T=W_T+\nu T$, is $\frac{dP}{dQ}=e^{\nu W_T+\frac12\nu^2T}=e^{\nu X_T-\frac12\nu^2T}$.</p><p><b>Step 2, split by the end point.</b> Paths that end at or above $a$ have touched it. Their real-world probability is $P(X_T\ge a)=N\big(\frac{\nu T-a}{\sqrt T}\big)$, the first term.</p><p><b>Step 3, reflect the others.</b> Under $Q$ the reflection principle holds: the density of paths that touch $a$ and end at $b<a$ equals the density of ending at $y=2a-b>a$. Average the weight over them: $$\int_a^\infty e^{\nu(2a-y)-\frac12\nu^2T}\,\frac{e^{-y^2/2T}}{\sqrt{2\pi T}}\,dy=e^{2\nu a}\int_a^\infty\frac{e^{-(y+\nu T)^2/2T}}{\sqrt{2\pi T}}\,dy$$ where we completed the square. The last integral is the probability that a normal variable with mean $-\nu T$ and variance $T$ exceeds $a$, which is $N\big(\frac{-a-\nu T}{\sqrt T}\big)$. This is the second term.</p><p><b>Numbers.</b> The fund falls by $-\ln0.8=0.2231$ in logs. Divide by $\sigma$ and turn the sign: $a=1.1157$, $\nu=-0.05/0.2=-0.25$, $T=1$. The formula gives $N(-1.366)+e^{-0.558}N(-0.866)=0.086+0.572\times0.193=0.197$.</p><p>About one year in five. For $T\to\infty$ the first term vanishes and the second tends to $e^{2\nu a}=57\%$, the answer found with a martingale in {{martingales}}. This formula, with $S$ in place of $e^X$, is the core of every closed-form price for a barrier option in {{exotic-options}}.</p>`]],
f:[['Change of measure',String.raw`E^Q[X]=E^P[Z\,X],\qquad Z=\frac{dQ}{dP}\ge0,\quad E^P[Z]=1`,'$Z$ is the weight of each outcome. $P$ and $Q$ must agree on what is impossible.'],
 ['Girsanov’s theorem',String.raw`Z_T=e^{-\lambda W_T-\frac12\lambda^2T}\ \Rightarrow\ W^Q_t=W_t+\lambda t\ \text{ is Brownian under }Q`,'Drift changes, volatility does not.'],
 ['Market price of risk',String.raw`\lambda=\frac{\mu-r}{\sigma},\qquad dS=rS\,dt+\sigma S\,dW^Q`,'The Sharpe ratio of the share. The same for all assets driven by the same $W$.'],
 ['Risk-neutral pricing',String.raw`V_0=E^Q\big[e^{-rT}V_T\big]=E^P\big[Z_T\,e^{-rT}V_T\big]`,'For any payoff $V_T$ that can be replicated by trading.'],
 ['Maximum with drift',String.raw`P\Big(\max_{t\le T}(W_t+\nu t)\ge a\Big)=N\Big(\tfrac{\nu T-a}{\sqrt T}\Big)+e^{2\nu a}N\Big(\tfrac{-a-\nu T}{\sqrt T}\Big)`,'For $a>0$. Barrier options, drawdowns and default times.']],
read:[['shreve2','Chapter 5, Risk-Neutral Pricing','Girsanov’s theorem with time-varying shift, the replication argument and both fundamental theorems.'],['hull','Chapter 28, Martingales and measures','Market price of risk and changes of unit of account, with little formal machinery.'],['harrison81','','The paper that connected martingales with trading strategies.'],['girsanov','','The original theorem.'],['glasserman','The sections on importance sampling','Measure changes as a tool for faster simulation.']]});
