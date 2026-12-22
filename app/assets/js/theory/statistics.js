/* Theory for part 3, Statistics. Format explained in docs/AUTHORING.md. Inside String.raw a backslash is a backslash. */
Object.assign(Q.lib,{
 fisher22:{a:'Fisher',y:1922,t:'On the Mathematical Foundations of Theoretical Statistics',p:'Philosophical Transactions of the Royal Society A 222, 309–368',k:'paper'},
 neyman33:{a:'Neyman and Pearson',y:1933,t:'On the Problem of the Most Efficient Tests of Statistical Hypotheses',p:'Philosophical Transactions of the Royal Society A 231, 289–337',k:'paper'},
 lo02:{a:'Lo',y:2002,t:'The Statistics of Sharpe Ratios',p:'Financial Analysts Journal 58(4), 36–52',k:'paper'},
 hlz:{a:'Harvey, Liu and Zhu',y:2016,t:'… and the Cross-Section of Expected Returns',p:'Review of Financial Studies 29(1), 5–68',k:'paper'},
 efrontib:{a:'Efron and Tibshirani',y:1993,t:'An Introduction to the Bootstrap',p:'Chapman and Hall',k:'book',note:'The standard book on resampling, readable with little more than a first course.'},
 bickel:{a:'Bickel and Freedman',y:1981,t:'Some Asymptotic Theory for the Bootstrap',p:'Annals of Statistics 9(6), 1196–1217',k:'paper'},
 kunsch:{a:'Künsch',y:1989,t:'The Jackknife and the Bootstrap for General Stationary Observations',p:'Annals of Statistics 17(3), 1217–1241',k:'paper'},
 politis:{a:'Politis and Romano',y:1994,t:'The Stationary Bootstrap',p:'Journal of the American Statistical Association 89(428), 1303–1313',k:'paper'},
 white80:{a:'White',y:1980,t:'A Heteroskedasticity-Consistent Covariance Matrix Estimator and a Direct Test for Heteroskedasticity',p:'Econometrica 48(4), 817–838',k:'paper'},
 neweywest:{a:'Newey and West',y:1987,t:'A Simple, Positive Semi-Definite, Heteroskedasticity and Autocorrelation Consistent Covariance Matrix',p:'Econometrica 55(3), 703–708',k:'paper'},
 granger74:{a:'Granger and Newbold',y:1974,t:'Spurious regressions in econometrics',p:'Journal of Econometrics 2(2), 111–120',k:'paper'},
 pearson01:{a:'Pearson',y:1901,t:'On lines and planes of closest fit to systems of points in space',p:'Philosophical Magazine 2(11), 559–572',k:'paper'},
 jolliffe:{a:'Jolliffe',y:2002,t:'Principal Component Analysis, 2nd ed.',p:'Springer',k:'book'},
 hoerl:{a:'Hoerl and Kennard',y:1970,t:'Ridge Regression: Biased Estimation for Nonorthogonal Problems',p:'Technometrics 12(1), 55–67',k:'paper'},
 esl:{a:'Hastie, Tibshirani and Friedman',y:2009,t:'The Elements of Statistical Learning, 2nd ed.',p:'Springer',k:'book'}
});

Q.theory('estimation',{needs:['random-variables','distributions','law-of-large-numbers','derivatives'],
body:String.raw`
<h3>The question</h3>
<p>A fund shows you ten monthly returns, in percent:</p>
$$6.3,\;-2.0,\;0.7,\;5.4,\;1.2,\;1.3,\;-2.1,\;-4.4,\;-4.4,\;5.0$$
<p>The average is 0.7% a month. Is 0.7% what you should expect next year? If the same fund, with the same skill, had lived through ten other months, the average would have been a different number. So the 0.7% is partly the fund and partly luck. Statistics is the craft of separating the two, and of saying honestly how much luck may still be in the answer.</p>

<h3>Setting it up</h3>
<p>Think of a machine that produces returns. It has fixed settings: a true average $\mu$ and a true volatility $\sigma$. These settings are called <b>parameters</b> and they describe the <b>population</b>, meaning everything the machine could ever produce. You never see them. You see a <b>sample</b> $X_1,\dots,X_n$, here with $n=10$. We assume the draws are [[iid|independent and identically distributed]].</p>
<div class="def"><p><b>Definition: estimator and estimate.</b> An estimator $\hat\theta$ is a rule that turns a sample into a guess for the parameter $\theta$, for example “add the numbers and divide by $n$”. An estimate is the number the rule gives for one sample, for example 0.7.</p></div>
<p>The distinction matters because the sample is random, and a rule applied to random data gives a random result. <b>An estimator is a {{random-variables|random variable}}.</b> It has its own distribution, its own average and its own spread. The lower chart above shows that distribution: 3,000 funds with identical settings, each estimated from its own ten months. You own one point of that histogram and you do not know which one.</p>

<h3>How to grade an estimator</h3>
<p>Two things can go wrong. The rule can be off target on average, and it can scatter.</p>
<ul><li><b>Bias</b> is the systematic miss: $\operatorname{Bias}(\hat\theta)=E[\hat\theta]-\theta$.</li><li><b>Variance</b> is the scatter around its own average: $\operatorname{Var}(\hat\theta)=E\big[(\hat\theta-E[\hat\theta])^2\big]$. Its square root is the [[se|standard error]].</li></ul>
<p>What you care about in the end is the distance from the truth. Its average square is the <b>mean squared error</b>, $\text{MSE}=E[(\hat\theta-\theta)^2]$.</p>
<div class="thm"><p><b>Result: the error splits in two.</b></p>$$E\big[(\hat\theta-\theta)^2\big]=\operatorname{Bias}(\hat\theta)^2+\operatorname{Var}(\hat\theta)$$</div>
<ol class="steps">
<li><p><b>Insert the average of the estimator.</b> Write $m=E[\hat\theta]$, a fixed number. Adding and subtracting it changes nothing: $\hat\theta-\theta=(\hat\theta-m)+(m-\theta)$.</p></li>
<li><p><b>Square.</b> $(\hat\theta-\theta)^2=(\hat\theta-m)^2+2(m-\theta)(\hat\theta-m)+(m-\theta)^2$.</p></li>
<li><p><b>Take expectations term by term.</b> The first term becomes the variance by definition. The last is a constant, the squared bias. In the middle term $2(m-\theta)$ is a constant and comes out, leaving $E[\hat\theta-m]=m-m=0$. The cross term vanishes.</p></li></ol>

<h3>The sample average</h3>
<p>For $\bar X=\frac1n\sum X_i$ both parts are quick. Expectations add, so $E[\bar X]=\frac1n\cdot n\mu=\mu$: no bias. Variances of independent variables also add, and a factor $\frac1n$ comes out squared:</p>
$$\operatorname{Var}(\bar X)=\frac1{n^2}\big(\sigma^2+\dots+\sigma^2\big)=\frac{\sigma^2}{n},\qquad \text{SE}(\bar X)=\frac{\sigma}{\sqrt n}$$
<p>To halve the error you need four times the data. This one line explains why investment skill is so hard to prove.</p>

<h3>Why divide by n − 1</h3>
<p>For the variance the natural rule is the average squared distance from the average: $\frac1n\sum(X_i-\bar X)^2$. It is biased. On average it comes out too small, and we can calculate exactly by how much.</p>
<div class="thm"><p><b>Result.</b> For any distribution with variance $\sigma^2$,</p>$$E\Big[\sum_{i=1}^n(X_i-\bar X)^2\Big]=(n-1)\,\sigma^2$$<p>so $s^2=\frac{1}{n-1}\sum(X_i-\bar X)^2$ is an unbiased estimator of $\sigma^2$.</p></div>
<ol class="steps">
<li><p><b>Measure from the true mean instead.</b> Write $X_i-\bar X=(X_i-\mu)-(\bar X-\mu)$ and square: $$(X_i-\bar X)^2=(X_i-\mu)^2-2(X_i-\mu)(\bar X-\mu)+(\bar X-\mu)^2$$</p></li>
<li><p><b>Add over all $i$.</b> In the middle term $(\bar X-\mu)$ does not depend on $i$ and comes out of the sum. What remains is $\sum(X_i-\mu)=n(\bar X-\mu)$. So the middle term adds up to $-2n(\bar X-\mu)^2$ and the last one to $+n(\bar X-\mu)^2$: $$\sum(X_i-\bar X)^2=\sum(X_i-\mu)^2-n(\bar X-\mu)^2$$</p></li>
<li><p><b>Take expectations.</b> Each $E[(X_i-\mu)^2]$ is $\sigma^2$ and there are $n$ of them. And $E[(\bar X-\mu)^2]$ is the variance of the average, which we just found to be $\sigma^2/n$. Therefore $$E\Big[\sum(X_i-\bar X)^2\Big]=n\sigma^2-n\cdot\frac{\sigma^2}{n}=(n-1)\sigma^2$$</p></li></ol>
<p><b>In plain words.</b> Step 2 shows that distances measured from $\bar X$ always add up to less than distances measured from $\mu$. The reason is that $\bar X$ was computed from these same points, so it sits in their middle, closer to them than the truth does. The deviations also have to add to zero: once you know nine of them the tenth is fixed. Ten numbers, nine free ones. Statisticians say that estimating the mean used up one <b>degree of freedom</b>.</p>
<p>With $n=10$ and $\sigma^2=16$ the rule “divide by $n$” averages $\frac{9}{10}\cdot16=14.4$. That is the amber line in the lower chart.</p>

<h3>Maximum likelihood: a recipe that always gives an answer</h3>
<p>How do you invent an estimator in the first place? Fisher’s idea is to turn the question around. For each candidate value of the parameter, ask how probable it would make the data you actually saw. Then choose the candidate that explains the data best.</p>
<div class="def"><p><b>Definition: likelihood.</b> If one observation has density $f(x;\theta)$ and the data are independent, the likelihood is $L(\theta)=\prod_{i=1}^n f(x_i;\theta)$, read as a function of $\theta$ with the data held fixed. Its logarithm is $\ell(\theta)=\sum\ln f(x_i;\theta)$.</p></div>
<p>The logarithm turns the product into a sum, and since $\ln$ is increasing the peak stays in the same place. So we differentiate $\ell$ and set it to zero.</p>
<p><b>A coin, or a default.</b> In $n$ trials there were $k$ successes, each with probability $p$. Then $\ell(p)=k\ln p+(n-k)\ln(1-p)$ and</p>
$$\ell'(p)=\frac kp-\frac{n-k}{1-p}=0\;\Rightarrow\;k(1-p)=(n-k)p\;\Rightarrow\;\hat p=\frac kn$$
<p>The recipe returns the plain frequency, as it should.</p>
<p><b>A waiting time.</b> Times between trades are often modelled as exponential, $f(t;\lambda)=\lambda e^{-\lambda t}$. Then $\ell(\lambda)=n\ln\lambda-\lambda\sum t_i$, and $\ell'(\lambda)=\frac n\lambda-\sum t_i=0$ gives $\hat\lambda=1/\bar t$. If trades come every 4 seconds on average, the rate is $\frac14$ per second.</p>
<p><b>Normal returns.</b> The normal density gives</p>
$$\ell(\mu,\sigma)=-n\ln\sigma-\frac{1}{2\sigma^2}\sum_{i=1}^n(x_i-\mu)^2+\text{constant}$$
<ol class="steps">
<li><p><b>In $\mu$.</b> $\frac{\partial\ell}{\partial\mu}=\frac1{\sigma^2}\sum(x_i-\mu)=0$ gives $\hat\mu=\bar x$, whatever $\sigma$ is.</p></li>
<li><p><b>In $\sigma$.</b> $\frac{\partial\ell}{\partial\sigma}=-\frac n\sigma+\frac{1}{\sigma^3}\sum(x_i-\bar x)^2=0$. Multiply by $\sigma^3$ and solve: $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$.</p></li></ol>
<p>So maximum likelihood divides by $n$ and accepts the small bias. That is less foolish than it sounds. For normal data $\operatorname{Var}(s^2)=\frac{2\sigma^4}{n-1}$, and with $n=10$, $\sigma^2=16$ the typical miss is 7.54 when dividing by 9 and 6.97 when dividing by 10. A little bias bought a larger cut in variance. The two “typical miss” numbers under the chart show the same thing by simulation. This trade returns in full in {{bias-variance}}.</p>

<h3>How sharp is the peak: Fisher information</h3>
<p>A likelihood with a sharp peak rules out most candidates. A flat one barely prefers any of them. Sharpness is curvature, and curvature is the second derivative.</p>
<div class="def"><p><b>Definition: Fisher information.</b> $I_n(\theta)=-E[\ell''(\theta)]$, the expected curvature of the log-likelihood at the truth. With independent data every observation adds the same amount, so $I_n=nI_1$.</p></div>
<p>Near its top the log-likelihood looks like a parabola, $\ell(\theta)\approx\ell(\hat\theta)-\frac12I_n(\theta-\hat\theta)^2$, by a second-order {{taylor-series|Taylor expansion}}. Take the exponential and you get a bell curve with variance $1/I_n$. This is the reason for the general rule, valid in large samples for smooth models:</p>
$$\text{SE}(\hat\theta)\approx\frac{1}{\sqrt{I_n(\theta)}}$$
<ul>
<li><b>Mean.</b> $\ell''=-\frac{n}{\sigma^2}$, so $\text{SE}=\frac{\sigma}{\sqrt n}$, the formula we already had.</li>
<li><b>Volatility.</b> Write $q=\sum(x_i-\bar x)^2$. Then $\ell''(\sigma)=\frac{n}{\sigma^2}-\frac{3q}{\sigma^4}$. At the peak $q=n\sigma^2$, which leaves $-\frac{2n}{\sigma^2}$. So $$\text{SE}(\hat\sigma)\approx\frac{\sigma}{\sqrt{2n}}$$</li></ul>
<p>There is also a floor. The Cramér-Rao theorem says that no unbiased estimator can have a variance below $1/I_n$, so in large samples maximum likelihood wastes nothing. The proof is one use of the Cauchy-Schwarz inequality and is given in Wasserman’s book.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>The ten months at the top of this page.</b> They are the sample drawn by the chart at its default settings.</p>
<p><b>Average.</b> The sum is $7.0$, so $\bar x=0.70$.</p>
<p><b>Squared distances from 0.70.</b> $31.36,\;7.29,\;0,\;22.09,\;0.25,\;0.36,\;7.84,\;26.01,\;26.01,\;18.49$. They add up to $139.70$.</p>
<p><b>Volatility.</b> Dividing by 10 gives $13.97$ and $\hat\sigma=3.74$, the peak of the amber curve. Dividing by 9 gives $s^2=15.52$ and $s=3.94$. The hidden truth is 4.</p>
<p><b>Error bars.</b> $\text{SE}(\bar x)=\frac{3.94}{\sqrt{10}}=1.25$ and $\text{SE}(\hat\sigma)=\frac{3.94}{\sqrt{20}}=0.88$.</p>
<p>So the fund earned $0.70\pm1.25$ percent a month. The error is larger than the estimate. The true average of the machine is 1.00, and this sample could well have come from a machine with an average of 0 or of 2.</p></div>

<h3>How it is used, and where it goes wrong</h3>
<p><b>Volatility is easy, the average return is hard.</b> Take ten years of a stock index with 16% volatility a year. From 2,520 daily returns the volatility is known to within $\frac{16}{\sqrt{2\times2520}}=0.23$ points. The yearly average is known only to within $\frac{16}{\sqrt{10}}=5.06$ points. Using hourly data would sharpen the first number and leave the second exactly where it is. The reason is that the average of log returns depends only on the first and the last price: everything in between cancels out. Only more <em>years</em> help. That is why risk models are trusted and return forecasts are not, and why {{efficient-frontier|portfolio optimisers}} are so sensitive to their inputs.</p>
<div class="trap"><p><b>Common mistake.</b> Mixing up the standard deviation and the standard error. The first (3.94) says how much one month varies, and it does not shrink with more data. The second (1.25) says how uncertain the average is, and it does.</p></div>
<div class="trap"><p><b>Common mistake.</b> Reading the likelihood as a probability for the parameter. The curve says how well each $\sigma$ explains the data. To speak of the probability that $\sigma$ lies somewhere, you need a prior opinion as well, which is the subject of {{bayesian-updating}}.</p></div>
<div class="trap"><p><b>Common mistake.</b> Thinking $s$ is unbiased because $s^2$ is. A square root is curved, so $E[s]<\sqrt{E[s^2]}=\sigma$ by Jensen’s inequality. For ten normal observations $s$ is about 2.7% too low on average. Unbiasedness does not survive a curved transformation.</p></div>`,
ex:[
[String.raw`<p>Five days of returns, in percent: $2,\,-1,\,3,\,0,\,1$. Compute the average, the unbiased variance, the volatility and the standard error of the average.</p>`,
 String.raw`<p><b>Average.</b> The sum is $5$, so $\bar x=1$.</p><p><b>Deviations.</b> $1,\,-2,\,2,\,-1,\,0$. They add to zero, as deviations from the sample average always do. That is a good check of the arithmetic.</p><p><b>Variance.</b> The squares are $1,4,4,1,0$ and add to $10$. Divide by $n-1=4$, because one degree of freedom went into the average: $s^2=2.5$.</p><p><b>Volatility and standard error.</b> $s=\sqrt{2.5}=1.58$ and $\text{SE}=\frac{1.58}{\sqrt5}=0.71$.</p><p>The average day is $1\pm0.71$. A single day scatters by 1.58, while the average of five days scatters by less than half of that.</p>`],
[String.raw`<p>An index has 16% volatility a year. How many years of data do you need before the average yearly return is known to within one percentage point, with 95% confidence?</p>`,
 String.raw`<p>After $T$ years the standard error of the average is $\frac{16}{\sqrt T}$. A 95% range reaches $1.96$ standard errors to each side, so we need $$1.96\cdot\frac{16}{\sqrt T}\le1\;\Rightarrow\;\sqrt T\ge31.36\;\Rightarrow\;T\ge983$$</p><p>Almost a thousand years. No market has that history, and if it had, the economy of the first centuries would say nothing about today. Collecting daily or hourly prices does not help, because the average return only depends on the first and last price.</p><p>The practical conclusion: treat every expected return as a rough opinion. This is why professionals spend their effort on risk, on costs and on many small independent bets instead of one precise forecast.</p>`],
[String.raw`<p>A bank has a portfolio of 200 loans. (a) Three of them defaulted. Give the maximum likelihood estimate of the default probability and its standard error. (b) In another portfolio of 200 loans none defaulted. What does the recipe say now, and what would you say?</p>`,
 String.raw`<p><b>(a)</b> $\hat p=\frac{3}{200}=1.5\%$. One loan has variance $p(1-p)$, so the frequency has standard error $\sqrt{\frac{p(1-p)}{n}}=\sqrt{\frac{0.015\times0.985}{200}}=0.0086$, or 0.86 points.</p><p><b>(b)</b> Now $\hat p=0$, and the same formula gives a standard error of $\sqrt{0\cdot1/200}=0$. Taken literally: default is impossible, and we are certain of it. That is absurd. The parabola behind the standard error needs a peak in the inside of the range, and here the peak sits on its edge.</p><p>Ask a better question: which values of $p$ would make “no default in 200” too surprising? The probability of no default is $(1-p)^{200}$. It drops to 5% when $p=1-0.05^{1/200}=1.49\%$. So default rates up to about 1.5% are compatible with a spotless record.</p><p>Since $\ln0.05\approx-3$, the answer is always close to $\frac3n$. This “rule of three” is worth remembering for any event that has never happened to you yet.</p>`],
[String.raw`<p>For normal data the sum of squares $q=\sum(X_i-\bar X)^2$ has mean $(n-1)\sigma^2$ and variance $2(n-1)\sigma^4$. Which multiple $aq$ has the smallest mean squared error as an estimate of $\sigma^2$?</p>`,
 String.raw`<p>Use the split into bias and variance. The bias of $aq$ is $a(n-1)\sigma^2-\sigma^2$ and its variance is $a^2\cdot2(n-1)\sigma^4$. So $$\frac{\text{MSE}(a)}{\sigma^4}=\big(a(n-1)-1\big)^2+2a^2(n-1)$$</p><p>This is a parabola in $a$ that opens upwards, so its flat point is the minimum. Differentiate and set to zero: $$2(n-1)\big(a(n-1)-1\big)+4a(n-1)=0$$ Divide by $2(n-1)$: $a(n-1)-1+2a=0$, which gives $a=\frac{1}{n+1}$.</p><p>The most accurate rule divides by $n+1$, which is even more biased than dividing by $n$. With $n=10$ and $\sigma^2=16$ the typical misses are 7.54 for $n-1$, 6.97 for $n$ and 6.82 for $n+1$.</p><p>In practice people keep $n-1$, because an unbiased variance can be averaged over many samples without the error piling up. The lesson is that “unbiased” is one property among several, and it is not the same as “best”.</p>`],
[String.raw`<p><b>Harder.</b> An exchange numbers its orders $1,2,3,\dots$ through the day. You see the numbers of $n=10$ random orders and want the total $\theta$. Treat the numbers as uniform on $[0,\theta]$. Compare two estimators: twice the average, and the maximum likelihood estimator.</p>`,
 String.raw`<p><b>Twice the average.</b> A uniform variable on $[0,\theta]$ has mean $\frac\theta2$ and variance $\frac{\theta^2}{12}$. So $2\bar X$ is unbiased, with variance $4\cdot\frac{\theta^2}{12n}=\frac{\theta^2}{3n}$. For $n=10$ the typical miss is $\sqrt{1/30}=18.3\%$ of $\theta$.</p><p><b>Maximum likelihood.</b> The density of one observation is $\frac1\theta$ if $x\le\theta$ and zero otherwise. So $L(\theta)=\theta^{-n}$ as long as $\theta$ is at least the largest observation, and zero below it. The function falls with $\theta$, so the best candidate is the smallest one allowed: $\hat\theta=\max X_i=M$. No derivative was needed, and setting one to zero would have found nothing.</p><p><b>Its error.</b> $P(M\le x)=(x/\theta)^n$, so $M$ has density $nx^{n-1}/\theta^n$ and $$E[M]=\frac{n}{n+1}\theta,\qquad E[M^2]=\frac{n}{n+2}\theta^2$$ The maximum is always too low. Its mean squared error is $E[M^2]-2\theta E[M]+\theta^2=\frac{2\theta^2}{(n+1)(n+2)}$, a typical miss of $\sqrt{2/132}=12.3\%$.</p><p><b>Repair the bias.</b> Use $\frac{n+1}{n}M$. It is unbiased and its variance works out to $\frac{\theta^2}{n(n+2)}$, a typical miss of $\sqrt{1/120}=9.1\%$, half of what the average achieves.</p><p>Notice the speed: the error falls like $\frac1n$ and not like $\frac{1}{\sqrt n}$. The Fisher information argument does not apply, because the edge of the distribution moves with the parameter. Where the largest value carries the information, averaging throws it away. The Allies used this method in the Second World War to estimate German tank production from serial numbers.</p>`]],
f:[['Error of an estimator',String.raw`E[(\hat\theta-\theta)^2]=\big(E[\hat\theta]-\theta\big)^2+\operatorname{Var}(\hat\theta)`,'Mean squared error equals squared bias plus variance.'],
 ['Sample variance',String.raw`s^2=\frac{1}{n-1}\sum_{i=1}^n(x_i-\bar x)^2`,String.raw`Unbiased for $\sigma^2$. Maximum likelihood for normal data divides by $n$.`],
 ['Standard errors of mean and volatility',String.raw`\text{SE}(\bar x)=\frac{\sigma}{\sqrt n},\qquad \text{SE}(\hat\sigma)\approx\frac{\sigma}{\sqrt{2n}}`,String.raw`$n$ independent observations. The second one is for normal data and large $n$.`],
 ['Maximum likelihood',String.raw`\hat\theta=\arg\max_\theta\sum_{i=1}^n\ln f(x_i;\theta)`,'The parameter value that makes the observed data most probable.'],
 ['Fisher information',String.raw`I_n(\theta)=-E[\ell''(\theta)],\qquad \text{SE}(\hat\theta)\approx\frac{1}{\sqrt{I_n(\theta)}}`,String.raw`$\ell$ is the log-likelihood. More curvature means a smaller error.`]],
read:[['wasserman','The chapters on models and on parametric inference','A compact and careful treatment of everything on this page, including the Cramér-Rao bound.'],['fisher22','','The paper that introduced likelihood, information and most of the vocabulary used here. Surprisingly readable.'],['clm','The chapter on the predictability of asset returns','How the same ideas are applied to real return data.']]});

Q.theory('confidence-and-tests',{needs:['estimation','central-limit-theorem','conditional-probability'],
body:String.raw`
<h3>The question</h3>
<p>A strategy has run for ten years with a yearly [[sharpe|Sharpe ratio]] of 0.5. Its owner says this is skill. A sceptic says that if a thousand people traded at random, plenty of them would look this good. Who is right? A test cannot settle the matter for certain. It can tell you how surprising the record would be if the sceptic were right, and how often you will be fooled if you believe such records.</p>

<h3>From standard error to interval</h3>
<p>Start with the average $\bar x$ of $n$ independent returns with true mean $\mu$ and volatility $\sigma$. The {{central-limit-theorem|central limit theorem}} says that for a reasonably large sample</p>
$$Z=\frac{\bar x-\mu}{\sigma/\sqrt n}\quad\text{is close to}\quad N(0,1)$$
<p>In words: the distance between estimate and truth, counted in [[se|standard errors]], follows the standard bell curve. That is all we need.</p>
<ol class="steps">
<li><p><b>Take the middle 95% of the bell curve.</b> A standard normal lies between $-1.96$ and $1.96$ with probability 0.95: $$P\Big(-1.96\le\frac{\bar x-\mu}{\sigma/\sqrt n}\le1.96\Big)=0.95$$</p></li>
<li><p><b>Multiply by the standard error.</b> It is positive, so the inequalities keep their direction: $-1.96\frac{\sigma}{\sqrt n}\le\bar x-\mu\le1.96\frac{\sigma}{\sqrt n}$.</p></li>
<li><p><b>Isolate $\mu$.</b> Subtract $\bar x$ and multiply by $-1$, which flips both inequalities: $$P\Big(\bar x-1.96\frac{\sigma}{\sqrt n}\le\mu\le\bar x+1.96\frac{\sigma}{\sqrt n}\Big)=0.95$$</p></li></ol>
<div class="def"><p><b>Definition: 95% confidence interval.</b> The interval $\bar x\pm1.96\,\sigma/\sqrt n$. It is produced by a recipe that catches the truth in 95% of all samples.</p></div>
<p><b>What the 95% means.</b> In step 3 the random thing is the interval. The truth $\mu$ is fixed and does not move. The lower chart shows it: one hundred researchers, one hundred intervals, one fixed dashed line. About five intervals miss.</p>
<p><b>What it does not mean.</b> It does not say that <em>your</em> interval contains the truth with probability 95%. Your interval is one of the hundred bars. It is either grey or amber, and nothing in your data tells you which. The 95% is a statement about the recipe, in the same way that “this archer hits 95 times in 100” is a statement about the archer and not about the arrow already stuck in the wall. If you want a probability for the parameter itself, you need a prior and {{bayesian-updating|Bayes’ rule}}.</p>

<h3>When the volatility is estimated too</h3>
<p>We rarely know $\sigma$ and use the sample value $s$ in its place. The ratio is then called $t=\frac{\bar x-\mu}{s/\sqrt n}$. Because $s$ is itself uncertain, $t$ has heavier tails than the bell curve. For normal data its exact distribution is the Student t with $n-1$ degrees of freedom, and 1.96 has to be replaced by a larger number:</p>
<table><tr><th>Sample size $n$</th><th>5</th><th>10</th><th>30</th><th>100</th><th>very large</th></tr><tr><td>Multiplier for 95%</td><td>2.78</td><td>2.26</td><td>2.05</td><td>1.98</td><td>1.96</td></tr></table>
<p>From about thirty observations on, “two standard errors” is good enough for most purposes.</p>

<h3>Turning the interval into a test</h3>
<p>A test begins with the claim you would like to knock down, the <b>null hypothesis</b> $H_0$. Here it is “no skill”: $\mu=0$. Then compute how far the data are from that claim, in standard errors:</p>
$$t=\frac{\bar x-0}{s/\sqrt n}$$
<div class="def"><p><b>Definition: p-value.</b> The probability, calculated as if $H_0$ were true, of a result at least as extreme as the one observed. For a two-sided test it is $2\big(1-N(|t|)\big)$ in large samples.</p></div>
<p>Fix a <b>significance level</b> $\alpha$ before looking, usually 5%, and reject $H_0$ when the p-value is below it. That is the same as $|t|>1.96$, and the same as saying that the 95% confidence interval does not contain zero. Interval and test are two views of one calculation, and the interval tells you more.</p>

<h3>Two ways to be wrong</h3>
<table><tr><th></th><th>You say “skill”</th><th>You say “not proven”</th></tr>
<tr><td><b>There is no skill</b></td><td>False alarm, type I error. Probability $\alpha$.</td><td>Right.</td></tr>
<tr><td><b>There is skill</b></td><td>Right. This probability is the <b>power</b>.</td><td>Skill missed, type II error. Probability $1-\text{power}$.</td></tr></table>
<p>You choose $\alpha$. The power is what you get in return, and it can be calculated. Suppose the true mean is $\mu$. Split the statistic, treating $\sigma$ as known:</p>
$$t=\frac{\bar x}{\sigma/\sqrt n}=\underbrace{\frac{\bar x-\mu}{\sigma/\sqrt n}}_{\text{standard normal}}+\underbrace{\frac{\mu\sqrt n}{\sigma}}_{\delta}$$
<p>So under true skill $t$ is the same bell curve moved to the right by $\delta$. That is the amber curve. The power is the area of the moved curve beyond the thresholds:</p>
$$\text{power}=1-N(z-\delta)+N(-z-\delta),\qquad z=z_{\alpha/2}$$
<p>The last term is the chance of landing beyond the <em>wrong</em> threshold and is negligible as soon as $\delta$ is above 1.</p>
<div class="thm"><p><b>Result: how much data you need.</b> To find a true mean $\mu$ with a chosen power, the sample size must be</p>$$n=\Big(\frac{(z_{\alpha/2}+z_{\text{pow}})\,\sigma}{\mu}\Big)^2$$<p>where $z_{\alpha/2}=1.96$ for $\alpha=5\%$ and $z_{\text{pow}}=0.84$ for a power of 80%.</p></div>
<ol class="steps">
<li><p><b>State the goal.</b> We want $1-N(z_{\alpha/2}-\delta)=0.80$, ignoring the negligible tail.</p></li>
<li><p><b>Undo the normal distribution function.</b> $N(z_{\alpha/2}-\delta)=0.20$ means $z_{\alpha/2}-\delta=-0.84$, because 20% of the bell curve lies below $-0.84$. So $\delta=1.96+0.84=2.80$.</p></li>
<li><p><b>Read it.</b> The true effect must be 2.8 standard errors away from zero. A threshold of 1.96 alone is not enough: with $\delta=1.96$ the estimate falls short half of the time.</p></li>
<li><p><b>Solve for $n$.</b> $\delta=\frac{\mu\sqrt n}{\sigma}=2.80$ gives the formula.</p></li></ol>

<h3>The t statistic is a Sharpe ratio in disguise</h3>
<p>Let $m$ and $s$ be the average and the standard deviation of the excess return per period, with $k$ periods a year, so $n=k\cdot T$ after $T$ years. The yearly Sharpe ratio is $S=\frac{km}{\sqrt k\,s}=\sqrt k\,\frac ms$. Then</p>
$$t=\frac{m}{s/\sqrt n}=\frac ms\sqrt{kT}=S\sqrt T$$
<p><b>The t statistic of a track record is its Sharpe ratio times the square root of the years.</b> The frequency $k$ has dropped out. Daily data do not prove skill faster than monthly data. Only calendar time does.</p>
<table><tr><th>True Sharpe ratio</th><th>Years until the expected $t$ reaches 2</th><th>Years for 80% power</th></tr>
<tr><td>0.3</td><td>44</td><td>87</td></tr><tr><td>0.5</td><td>16</td><td>31</td></tr><tr><td>1.0</td><td>4</td><td>7.8</td></tr><tr><td>2.0</td><td>1</td><td>2.0</td></tr></table>
<p>Because $s$ is estimated, the error of a measured Sharpe ratio is slightly larger than $1/\sqrt T$. Lo shows that for independent normal returns it is $\sqrt{(1+\frac12S_p^2)/n}$ in per-period units, where $S_p$ is the Sharpe ratio per period. For monthly data and $S=0.5$ the correction is half a percent, so we ignore it here.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>Sharpe ratio 0.5, ten years, 5% level.</b> These are the defaults of the chart.</p>
<p><b>Expected t.</b> $\delta=0.5\sqrt{10}=1.58$. Even the <em>expected</em> value is below the threshold of 1.96.</p>
<p><b>Power.</b> $1-N(1.96-1.58)+N(-1.96-1.58)=1-N(0.379)+N(-3.54)=0.3524+0.0002=35.3\%$. A strategy with real skill passes the test about one time in three.</p>
<p><b>Years needed.</b> $\big(\frac{1.96+0.84}{0.5}\big)^2=31.4$ years.</p>
<p><b>A side effect.</b> Look only at the lucky third that passes. The average of a normal variable above a threshold is $\delta+\frac{\varphi(z-\delta)}{1-N(z-\delta)}=1.58+\frac{0.3713}{0.3524}=2.63$. Divide by $\sqrt{10}$ and the average <em>reported</em> Sharpe ratio is 0.83, although the truth is 0.50. A filter on significance makes published results look better than they are, even when nobody cheats.</p></div>

<h3>Many tests</h3>
<p>Test one useless strategy at the 5% level and you are fooled one time in twenty. Test $m$ independent useless ones and the chance that none of them fools you is $(1-\alpha)^m$, so</p>
$$P(\text{at least one false alarm})=1-(1-\alpha)^m$$
<p>With 20 tests that is 64%, with 100 tests 99.4%. The simplest defence is the <b>Bonferroni correction</b>: demand $\alpha/m$ from every test. It works for a reason that needs no independence at all. The probability that at least one of several events happens is never larger than the sum of their probabilities, so</p>
$$P(\text{any false alarm})\le\sum_{i=1}^m\frac\alpha m=\alpha$$
<p>The price is power. With 100 tests the threshold moves from 1.96 to 3.48. Harvey, Liu and Zhu counted the factors published in finance journals and argued that a new one should clear a t statistic of 3.0, precisely because so many have been tried. {{backtest-overfitting}} builds on this.</p>

<h3>The traps</h3>
<div class="trap"><p><b>Common mistake.</b> “The p-value is 3%, so the probability that there is no skill is 3%.” The p-value was computed <em>assuming</em> there is no skill. To reverse the direction you need to know how common skill is to begin with. Exercise 3 shows how large the difference can be.</p></div>
<div class="trap"><p><b>Common mistake.</b> “The test was not significant, so there is nothing there.” With a power of 35%, silence is the normal reaction to real skill. Report the interval instead: a Sharpe ratio between $-0.1$ and $1.1$ says honestly that you do not know.</p></div>
<div class="trap"><p><b>Common mistake.</b> Confusing significant with important. With enough data an edge of 0.001% a day becomes significant and still does not pay for its own trading costs. Look at the size of the estimate first and at its t statistic second.</p></div>`,
ex:[
[String.raw`<p>A fund has 36 monthly excess returns with an average of 0.9% and a standard deviation of 4.2%. Compute the standard error, the t statistic and a 95% confidence interval. The multiplier for 35 degrees of freedom is 2.03. What do you conclude?</p>`,
 String.raw`<p><b>Standard error.</b> $\frac{4.2}{\sqrt{36}}=0.70$.</p><p><b>t statistic.</b> $\frac{0.9}{0.70}=1.29$. The estimate is 1.29 typical errors away from zero. The two-sided p-value is about 0.21: a fund without any skill produces something at least this extreme one time in five.</p><p><b>Interval.</b> $0.9\pm2.03\times0.70=0.9\pm1.42$, so from $-0.52\%$ to $2.32\%$ a month.</p><p>The honest summary is “we do not know yet”. The interval contains zero and it also contains 2% a month, which would be a spectacular fund. Three years are too short to tell these apart.</p>`],
[String.raw`<p>Manager A has a Sharpe ratio of 1.2 over 3 years. Manager B has 0.6 over 16 years. Whose record is stronger evidence of skill? Whose skill do you estimate to be higher?</p>`,
 String.raw`<p>Use $t=S\sqrt T$. For A: $1.2\sqrt3=2.08$, a p-value of 3.8%. For B: $0.6\sqrt{16}=2.40$, a p-value of 1.6%.</p><p>B has the stronger <em>evidence</em>. A has the higher <em>estimate</em>. These are different questions. The standard errors are $\frac1{\sqrt3}=0.58$ for A and $\frac{1}{\sqrt{16}}=0.25$ for B, so the 95% intervals are roughly 0.07 to 2.33 and 0.11 to 1.09. A could be brilliant or nearly ordinary. B is most likely decent.</p><p>If many managers compete, the best short record is almost always a lucky one, so an experienced allocator pulls A’s number towards the average much more strongly than B’s. That idea is called shrinkage.</p>`],
[String.raw`<p>Suppose 10% of all candidate strategies have a true Sharpe ratio of 0.5 and the other 90% have none. You test 1,000 of them on ten years of data at the 5% level. Of those that turn out significant, what share is real?</p>`,
 String.raw`<p><b>Real ones.</b> 100 strategies have skill. The power is 35.3%, so about 35 of them pass.</p><p><b>False alarms.</b> 900 have none. At the 5% level $0.05\times900=45$ of them pass anyway.</p><p><b>Share.</b> $\frac{35.3}{35.3+45}=44\%$. More than half of your significant discoveries are worthless, although every single one of them has a p-value below 5%.</p><p>This is the surprise that the p-value hides. It controls the false alarms among useless strategies. What you care about is the false alarms among the strategies you <em>selected</em>, and that depends on how rare skill is and on the power. The calculation is Bayes’ rule from {{conditional-probability}}, applied to a pile of tests.</p>`],
[String.raw`<p><b>Harder.</b> You screen 200 trading signals and want a 5% chance of any false alarm in total. (a) Which threshold does Bonferroni require? (b) What is the chance that a signal with a true Sharpe ratio of 0.5 passes with ten years of data? (c) How many years would you need for 80% power? (d) Is the correction exact?</p>`,
 String.raw`<p><b>(a)</b> Each test gets $\alpha/m=0.05/200=0.00025$, half of it in each tail. The threshold is the point with probability $0.000125$ above it: $z=3.66$.</p><p><b>(b)</b> The expected t is still $\delta=1.58$. The power is $1-N(3.66-1.58)=1-N(2.08)=1.9\%$. The correction has nearly blinded the test.</p><p><b>(c)</b> $\big(\frac{3.66+0.84}{0.5}\big)^2=81$ years, compared with 31 for a single test. The number of ideas you try has a price, and the price is paid in years.</p><p><b>(d)</b> For independent tests the exact chance of any false alarm is $1-(1-0.00025)^{200}=4.88\%$, slightly below 5%. Bonferroni is a little too strict here, and it is much too strict when the signals are strongly correlated, because then 200 tests are really only a few. Its strength is that the guarantee holds in every case.</p><p>The way out is not a cleverer threshold. It is to test fewer ideas, chosen for an economic reason, and to combine many weak signals in one portfolio, whose Sharpe ratio is higher and can be proven sooner.</p>`]],
f:[['95% confidence interval',String.raw`\bar x\pm1.96\,\frac{\sigma}{\sqrt n}`,'Catches the truth in 95% of samples. With an estimated deviation and few data, use the Student t multiplier.'],
 ['t statistic',String.raw`t=\frac{\bar x}{s/\sqrt n}=S\sqrt{\text{years}}`,String.raw`$S$ is the yearly Sharpe ratio. The data frequency does not matter.`],
 ['Power of a two-sided test',String.raw`1-N(z_{\alpha/2}-\delta)+N(-z_{\alpha/2}-\delta),\qquad \delta=\frac{\mu\sqrt n}{\sigma}`,'The chance to detect a true effect.'],
 ['Sample size for a test',String.raw`n=\Big(\frac{(z_{\alpha/2}+z_{\text{pow}})\,\sigma}{\mu}\Big)^2`,String.raw`$1.96+0.84=2.80$ for a 5% level and 80% power.`],
 ['Many tests',String.raw`P(\text{any false alarm})=1-(1-\alpha)^m\le m\alpha`,String.raw`$m$ independent tests of true null hypotheses. Bonferroni uses $\alpha/m$ for each.`]],
read:[['wasserman','The chapters on parametric inference and on hypothesis testing','Tests, p-values and multiple testing in fifty tight pages.'],['lo02','','Standard errors of Sharpe ratios, including the case where returns are not independent.'],['hlz','','Why a t statistic of 2 is no longer enough for a new factor.'],['neyman33','','The origin of the two types of error and of the idea of power.']]});

Q.theory('bootstrap',{needs:['confidence-and-tests','estimation','law-of-large-numbers'],
body:String.raw`
<h3>The question</h3>
<p>A strategy has 60 months of history and a yearly Sharpe ratio of 0.78. How uncertain is that number? For an average the answer is $s/\sqrt n$, derived in {{estimation}}. For a Sharpe ratio somebody had to work out a separate formula. For the median, the ratio of two medians, or the maximum drawdown the formula is messy, needs assumptions you cannot check, or was never found.</p>
<p>The definition of the [[se|standard error]] shows a way out. It is the spread you would see if you could repeat the whole experiment many times. With access to the true source of returns no formula would be needed: draw 60 months, compute the statistic, repeat 2,000 times, look at the spread. The only obstacle is that you do not have the true source. You have one sample from it.</p>

<h3>The idea</h3>
<div class="def"><p><b>Definition: empirical distribution.</b> Given a sample $x_1,\dots,x_n$, the empirical distribution $\hat F$ puts probability $\frac1n$ on each observed value. Drawing from $\hat F$ means picking one of your own data points at random and putting it back.</p></div>
<p>Efron’s proposal in 1979 was to use $\hat F$ as a stand-in for the unknown truth $F$. If the sample is a fair picture of the source, then drawing from the sample is almost like drawing from the source.</p>
<table><tr><th></th><th>Real world</th><th>Bootstrap world</th></tr>
<tr><td>Source</td><td>$F$, unknown</td><td>$\hat F$, your sample, known</td></tr>
<tr><td>Data</td><td>$x_1,\dots,x_n$, seen once</td><td>$x_1^*,\dots,x_n^*$, as often as you like</td></tr>
<tr><td>True value</td><td>$\theta$, unknown</td><td>$\hat\theta$, known</td></tr>
<tr><td>Estimate</td><td>$\hat\theta$</td><td>$\hat\theta^*$</td></tr>
<tr><td>Error</td><td>$\hat\theta-\theta$, unknown</td><td>$\hat\theta^*-\hat\theta$, can be simulated</td></tr></table>
<p>The whole method is the hope that the two entries in the last row have nearly the same distribution.</p>
<ol class="steps">
<li><p><b>Resample.</b> Draw $n$ values from your data <em>with replacement</em>. Some months appear twice or three times, others not at all.</p></li>
<li><p><b>Recompute.</b> Calculate the statistic on this new sample. Call it $\hat\theta^*$.</p></li>
<li><p><b>Repeat</b> $B$ times, with $B$ around 2,000.</p></li>
<li><p><b>Summarise.</b> The standard deviation of the $B$ values is the bootstrap standard error. Their 2.5% and 97.5% quantiles give the <b>percentile interval</b>.</p></li></ol>
<p>Two details matter. The resample must have the same size $n$ as the original, because the error you want is the error of a sample of that size. And it must be with replacement: without it, every resample would be a shuffled copy of your data with the same statistic, and the spread would be zero.</p>

<h3>A bootstrap you can do by hand</h3>
<div class="eg"><p><b>Three returns: $-1,\;2,\;5$.</b> There are $3^3=27$ equally likely resamples, so we can list them all and need no computer.</p>
<p><b>The average.</b> The resampled average takes these values:</p>
<table><tr><th>Average of the resample</th><th>$-1$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>How many of the 27</td><td>1</td><td>3</td><td>6</td><td>7</td><td>6</td><td>3</td><td>1</td></tr></table>
<p>The centre is 2, the average of the data. The variance is $\frac{1\cdot9+3\cdot4+6\cdot1+0+6\cdot1+3\cdot4+1\cdot9}{27}=\frac{54}{27}=2$, so the bootstrap standard error is $\sqrt2=1.41$.</p>
<p><b>The median.</b> The middle value of the resample is $-1$ in 7 cases, 2 in 13 cases and 5 in 7 cases. Its variance is $\frac{7\cdot9+7\cdot9}{27}=4.67$ and its standard error 2.16. We obtained an error bar for a median without any theory about medians.</p></div>

<h3>Checking the idea where we know the answer</h3>
<p>For the average we can compare the bootstrap with the exact formula, and do it for any sample.</p>
<div class="thm"><p><b>Result.</b> The exact bootstrap variance of the average is</p>$$\operatorname{Var}^*(\bar x^*)=\frac{1}{n}\cdot\frac1n\sum_{i=1}^n(x_i-\bar x)^2$$<p>which is the textbook value $s^2/n$ times $\frac{n-1}{n}$.</p></div>
<ol class="steps">
<li><p><b>One draw.</b> A single draw from $\hat F$ equals each $x_i$ with probability $\frac1n$. Its mean is $\sum\frac1nx_i=\bar x$ and its variance is $\frac1n\sum(x_i-\bar x)^2$. Call it $\hat\sigma^2$.</p></li>
<li><p><b>Many draws.</b> The $n$ draws are independent, because we put every value back. So the variance of their average is $\hat\sigma^2/n$, by the same rule as for any average of independent draws.</p></li>
<li><p><b>Compare.</b> $\hat\sigma^2=\frac{n-1}{n}s^2$. With 60 months the difference is less than one percent of the standard error.</p></li></ol>
<p>In the example above: $\hat\sigma^2=\frac{9+0+9}{3}=6$ and $\frac63=2$, exactly what the list of 27 gave.</p>

<h3>Why it works in general</h3>
<p>Two approximations are stacked on top of each other.</p>
<ul><li><b>The sample looks like the source.</b> For any threshold $c$, the share of observations below $c$ converges to the true probability $F(c)$ by the {{law-of-large-numbers|law of large numbers}}. The Glivenko-Cantelli theorem adds that this happens for all thresholds at once.</li>
<li><b>Similar sources give similar errors.</b> If the statistic changes only a little when the distribution changes a little, then the error made from $\hat F$ is distributed almost like the error made from $F$.</li></ul>
<p>The second point is a condition and it can fail. Averages, variances, correlations, regression slopes, medians and Sharpe ratios satisfy it when the variance is finite. The largest value of a sample does not. Bickel and Freedman give the proofs and the counterexamples.</p>
<p>A third error, the randomness from using 2,000 resamples instead of all of them, is under your control. More resamples remove it. They do not improve the first two.</p>

<h3>The Sharpe ratio of the chart</h3>
<div class="eg"><p><b>Sixty months, default settings.</b> The sample has an average of 1.11% a month and a standard deviation of 4.96%, so the yearly Sharpe ratio is $\sqrt{12}\cdot\frac{1.114}{4.960}=0.78$.</p>
<p>The 2,000 resamples have a standard deviation of 0.46, and the middle 95% runs from $-0.07$ to $1.71$. The hidden true value is 0.69, well inside.</p>
<p><b>Check against theory.</b> For independent normal returns the formula of Lo from {{confidence-and-tests}} gives $\sqrt{12}\sqrt{\frac{1+\frac12(0.225)^2}{60}}=0.45$. The bootstrap found nearly the same number without being told any formula, and without assuming normal returns.</p>
<p>The message for an investor: five good years with a Sharpe ratio of 0.78 are still compatible with no skill at all.</p></div>

<h3>Returns that remember</h3>
<p>The recipe draws months one at a time, and so it destroys their order. If the order carries information, the answer is wrong. Take returns with [[autocorr|autocorrelation]] $\phi^k$ at lag $k$, the AR(1) process of {{time-series}}. The variance of a sum contains all the covariances, and the true variance of the average is, for large $n$,</p>
$$\operatorname{Var}(\bar x)\approx\frac{\sigma^2}{n}\Big(1+2\sum_{k=1}^\infty\phi^k\Big)=\frac{\sigma^2}{n}\cdot\frac{1+\phi}{1-\phi}$$
<p>The last step uses the geometric series $\sum_{k\ge1}\phi^k=\frac{\phi}{1-\phi}$. With $\phi=0.6$ the factor is 4: the true error is <em>twice</em> what the ordinary bootstrap reports. Each month partly repeats the one before, so 120 months contain only as much information as 30 independent ones.</p>
<p>The repair is to draw <b>blocks</b> of consecutive months. Inside a block the memory is intact, and it is lost only at the joints. Blocks must be long compared with the memory and short compared with the sample. For the memory of the chart, 12 months out of 120 is a reasonable compromise. Künsch introduced fixed blocks. Politis and Romano draw blocks of random length, which avoids an artificial rhythm.</p>

<h3>Where it fails</h3>
<p><b>Extremes.</b> Bootstrap the best month of the sample. A resample contains your best month unless all $n$ draws miss it, so</p>
$$P(\text{resample contains it})=1-\Big(1-\frac1n\Big)^n\;\longrightarrow\;1-\frac1e=63.2\%$$
<p>Almost two thirds of all resampled maxima are exactly the same number, and none can be larger than what you have already seen. The true uncertainty about the largest return is mostly about returns that have <em>not</em> happened yet. Never bootstrap a worst day to judge how bad a day can be. Use a model of the tail, as in {{fat-tails}} and {{value-at-risk}}.</p>
<p><b>Tiny samples.</b> With six months there is little for $\hat F$ to work with, and the tails of the source are missing. The intervals come out too narrow.</p>
<div class="trap"><p><b>Common mistake.</b> Believing that 100,000 resamples of 24 months are as good as a long history. The resamples recycle the same 24 numbers. If no crash happened in those months, no resample contains one. The bootstrap measures uncertainty and never adds information.</p></div>
<div class="trap"><p><b>Common mistake.</b> Expecting the histogram to be centred on the truth. It is centred on your estimate. If your sample was lucky, all the resamples inherit the luck. Only the <em>width</em> is meaningful.</p></div>`,
ex:[
[String.raw`<p>You have 4 observations, all different. How many ordered resamples are there, and what is the probability that a resample contains each observation exactly once, so that it is your original sample in some order? Repeat for 10 observations.</p>`,
 String.raw`<p>Each of the 4 places can be filled in 4 ways, so there are $4^4=256$ ordered resamples, all equally likely.</p><p>The ones that use every observation once are the orderings of 4 things: $4!=24$. The probability is $\frac{24}{256}=9.4\%$.</p><p>For 10 observations it is $\frac{10!}{10^{10}}=0.036\%$. So with even a modest sample, practically every resample leaves something out and doubles something else. That unevenness is exactly what creates the spread we want to measure.</p>`],
[String.raw`<p>Five returns: $-4,\,0,\,1,\,3,\,10$. Find the exact bootstrap distribution of the median and its standard error. Compare with the standard error of the average.</p>`,
 String.raw`<p>The median of a resample of 5 is at most the $k$-th smallest original value when at least 3 of the 5 draws come from the $k$ smallest values. Each draw does so with probability $\frac k5$, so we need a binomial probability $P(\text{Bin}(5,\frac k5)\ge3)$.</p><p>For $k=1,\dots,5$ these are $0.0579,\;0.3174,\;0.6826,\;0.9421,\;1$. Differences give the probabilities of each value:</p><table><tr><th>Median</th><th>$-4$</th><th>0</th><th>1</th><th>3</th><th>10</th></tr><tr><td>Probability</td><td>0.058</td><td>0.260</td><td>0.365</td><td>0.260</td><td>0.058</td></tr></table><p>The mean is $1.49$ and the standard deviation $2.68$. For the average, the bootstrap variance is $\frac1n\hat\sigma^2$ with $\hat\sigma^2=\frac{36+4+1+1+64}{5}=21.2$, so the standard error is $\sqrt{21.2/5}=2.06$.</p><p>No random numbers were needed. The bootstrap is a definite calculation, and simulation is only the convenient way to carry it out for larger samples.</p>`],
[String.raw`<p>In a long sample, what fraction of the original observations is missing from a typical resample? What does that say about a strategy whose entire profit came from one single month?</p>`,
 String.raw`<p>One draw misses a given observation with probability $1-\frac1n$. All $n$ independent draws miss it with probability $(1-\frac1n)^n$. Take logs: $n\ln(1-\frac1n)\approx n\cdot(-\frac1n)=-1$, so the probability tends to $e^{-1}=36.8\%$.</p><p>On average 37% of the observations are absent from each resample.</p><p>Now take a strategy that lives from one lucky month. In 37% of the resamples that month is missing and the profit is gone. In another 37% it appears once, and in the remaining 26% it appears two or more times and the strategy looks fantastic. The histogram is wide and has several humps. When a bootstrap histogram looks like that, your statistic hangs on a single observation, and no error bar can make it trustworthy.</p>`],
[String.raw`<p><b>Harder.</b> A fund reports 36 monthly returns with an average of 1.0%, a standard deviation of 3.0% and an autocorrelation of 0.3 from one month to the next, fading like $0.3^k$. (a) What standard error does the ordinary bootstrap report for the average? (b) What is the correct one? (c) How many independent months is the sample worth? (d) How does the t statistic change?</p>`,
 String.raw`<p><b>(a)</b> The ordinary bootstrap treats the months as independent and returns about $\frac{3.0}{\sqrt{36}}=0.50\%$.</p><p><b>(b)</b> The variance must be multiplied by $\frac{1+\phi}{1-\phi}=\frac{1.3}{0.7}=1.857$, the standard error by $\sqrt{1.857}=1.363$. The correct value is about $0.68\%$. (The exact factor for $n=36$, which counts only the lags that fit into the sample, is 1.35, so the approximation is good.)</p><p><b>(c)</b> Set $\frac{\sigma^2}{n}\cdot1.857=\frac{\sigma^2}{n_{\text{eff}}}$. Then $n_{\text{eff}}=\frac{36}{1.857}=19.4$. Three years of data carry the information of nineteen independent months.</p><p><b>(d)</b> From $\frac{1.0}{0.50}=2.0$ down to $\frac{1.0}{0.68}=1.47$. The fund was “significant” only because its returns were counted as if each month were news.</p><p>Smooth returns are common in funds that hold assets without a market price, because the valuations follow the market with a delay. A block bootstrap would have found the wider error by itself.</p>`]],
f:[['Bootstrap standard error',String.raw`\widehat{\text{SE}}=\text{sd}\big(\hat\theta^*_1,\dots,\hat\theta^*_B\big)`,'Each starred value is the statistic of a resample of the same size, drawn with replacement.'],
 ['Percentile interval',String.raw`\big[\,\hat\theta^*_{(2.5\%)},\;\hat\theta^*_{(97.5\%)}\,\big]`,'The middle 95% of the resampled values.'],
 ['Chance that a resample contains a given point',String.raw`1-\Big(1-\frac1n\Big)^n\to1-\frac1e\approx0.632`,'The reason why the bootstrap fails for a maximum.'],
 ['Error of an average with memory',String.raw`\operatorname{Var}(\bar x)\approx\frac{\sigma^2}{n}\cdot\frac{1+\phi}{1-\phi}`,String.raw`For autocorrelation $\phi^k$ at lag $k$. The effective sample size is $n\frac{1-\phi}{1+\phi}$.`]],
read:[['efron','','The original paper. The first pages explain the idea with coin tosses.'],['efrontib','The first chapters','A slow and friendly introduction with real data sets.'],['bickel','','When it works, when it does not, with proofs.'],['politis','','The block method most used for financial returns.']]});

Q.theory('linear-regression',{needs:['estimation','confidence-and-tests','vectors-and-matrices','joint-and-correlation'],
body:String.raw`
<h3>The question</h3>
<p>You own a stock and want to hedge it with an index future. How many units of the index offset one unit of the stock? You have a list of days with the market move $x$ and the stock move $y$. On a scatter plot the points lean to the right, but no line goes through all of them. We need a rule that picks one line, a number that says how well it fits, and an error bar for its slope. The same three things are needed for beta in {{capm-beta}}, for {{factor-models}}, for the hedge ratio in {{pairs-trading}} and for nearly every trading signal.</p>

<h3>Setting it up</h3>
<p>Assume the data were produced like this:</p>
$$y_i=\alpha+\beta x_i+\varepsilon_i,\qquad i=1,\dots,n$$
<ul><li>$\beta$ is the true slope: how much $y$ moves on average when $x$ moves by 1.</li><li>$\alpha$ is the true intercept, the average of $y$ when $x=0$.</li><li>$\varepsilon_i$ is the <b>noise</b>: everything else that moved the stock that day. Its average is zero.</li></ul>
<p>The Greek letters belong to the source and stay hidden. From data we get estimates $\hat\alpha$ and $\hat\beta$, and with them the <b>fitted value</b> $\hat y_i=\hat\alpha+\hat\beta x_i$. The gap $y_i-\hat y_i$ is the <b>residual</b>. Residuals can be computed. The noise $\varepsilon_i$ cannot.</p>

<h3>Why the squares</h3>
<p>We want the gaps to be small. Adding them up raw does not work, since large positive and negative gaps cancel. <b>Least squares</b> chooses the line that minimises</p>
$$Q(a,b)=\sum_{i=1}^n(y_i-a-bx_i)^2$$
<p>There are three reasons for squares. They remove the sign and punish one large miss more than several small ones. They are smooth, so calculus gives an exact answer. And if the noise is normal, they are what {{estimation|maximum likelihood}} asks for: the log-likelihood is $-\frac{1}{2\sigma^2}Q(a,b)$ plus terms without $a$ and $b$, so making it large means making $Q$ small.</p>

<h3>The best line, derived</h3>
<div class="thm"><p><b>Result.</b> If the $x_i$ are not all equal, exactly one line minimises $Q$, and it has</p>$$\hat\beta=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad\hat\alpha=\bar y-\hat\beta\bar x$$</div>
<ol class="steps">
<li><p><b>Differentiate in the intercept.</b> $\frac{\partial Q}{\partial a}=-2\sum(y_i-a-bx_i)$. Setting it to zero gives $\sum y_i=na+b\sum x_i$. Divide by $n$: $a=\bar y-b\bar x$. Whatever the slope, the best line passes through the point of averages $(\bar x,\bar y)$.</p></li>
<li><p><b>Insert this into $Q$.</b> Each gap becomes $y_i-\bar y-b(x_i-\bar x)$. Only $b$ is left to choose.</p></li>
<li><p><b>Differentiate in the slope.</b> $$\frac{dQ}{db}=-2\sum(x_i-\bar x)\big[(y_i-\bar y)-b(x_i-\bar x)\big]=0$$ Move the term with $b$ to the other side: $\sum(x_i-\bar x)(y_i-\bar y)=b\sum(x_i-\bar x)^2$. Divide.</p></li>
<li><p><b>Check that it is a minimum.</b> The second derivative is $2\sum(x_i-\bar x)^2$, which is positive as soon as two of the $x_i$ differ. $Q$ is a parabola that opens upwards, so its flat point is the bottom.</p></li></ol>
<p>Divide numerator and denominator by $n-1$ and the slope reads $\hat\beta=\frac{\operatorname{Cov}(x,y)}{\operatorname{Var}(x)}=\hat\rho\,\frac{s_y}{s_x}$. The slope is the correlation, rescaled by the two volatilities. Steps 1 and 3 also say something about the residuals, and we need both facts soon:</p>
$$\sum(y_i-\hat y_i)=0,\qquad\sum x_i(y_i-\hat y_i)=0$$
<p>They average to zero, and they are uncorrelated with $x$. If they were not, there would still be something in $x$ to use, and the line would not be the best one.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>The nine days of the chart.</b> The market moves are $-4$ to $4$, so $\bar x=0$, which keeps the arithmetic short.</p>
<table><tr><th>$x$</th><th>$y$</th><th>$xy$</th><th>$\hat y$</th><th>$y-\hat y$</th><th>$(y-\hat y)^2$</th></tr>
<tr><td>$-4$</td><td>$-6.0$</td><td>24.0</td><td>$-5.00$</td><td>$-1.00$</td><td>1.00</td></tr>
<tr><td>$-3$</td><td>$-0.1$</td><td>0.3</td><td>$-3.65$</td><td>3.55</td><td>12.60</td></tr>
<tr><td>$-2$</td><td>$-3.1$</td><td>6.2</td><td>$-2.30$</td><td>$-0.80$</td><td>0.64</td></tr>
<tr><td>$-1$</td><td>$-3.3$</td><td>3.3</td><td>$-0.95$</td><td>$-2.35$</td><td>5.52</td></tr>
<tr><td>0</td><td>1.0</td><td>0.0</td><td>0.40</td><td>0.60</td><td>0.36</td></tr>
<tr><td>1</td><td>0.1</td><td>0.1</td><td>1.75</td><td>$-1.65$</td><td>2.72</td></tr>
<tr><td>2</td><td>3.8</td><td>7.6</td><td>3.10</td><td>0.70</td><td>0.49</td></tr>
<tr><td>3</td><td>5.3</td><td>15.9</td><td>4.45</td><td>0.85</td><td>0.72</td></tr>
<tr><td>4</td><td>5.9</td><td>23.6</td><td>5.80</td><td>0.10</td><td>0.01</td></tr>
<tr><td><b>Sum</b></td><td>3.6</td><td>81.0</td><td></td><td>0.00</td><td>24.07</td></tr></table>
<p><b>Slope.</b> $\sum x_i^2=2(1+4+9+16)=60$, and because $\bar x=0$ the numerator is $\sum x_iy_i=81$. So $\hat\beta=\frac{81}{60}=1.35$.</p>
<p><b>Intercept.</b> $\hat\alpha=\bar y=\frac{3.6}{9}=0.40$.</p>
<p>When the market moves 1%, this stock moves 1.35% on average. The true slope is 1.2.</p></div>

<h3>Total = explained + residual variation</h3>
<p>Without $x$ the best forecast of $y$ would be its average $\bar y$. How much does the line improve on that?</p>
<ul><li><b>Total variation</b> $\sum(y_i-\bar y)^2$: distances from the points to the average.</li><li><b>Explained variation</b> $\sum(\hat y_i-\bar y)^2$: distances from the line to the average.</li><li><b>Residual variation</b> $\sum(y_i-\hat y_i)^2$: distances from the points to the line.</li></ul>
<div class="thm"><p><b>Result.</b> For the least squares line with an intercept,</p>$$\sum(y_i-\bar y)^2=\sum(\hat y_i-\bar y)^2+\sum(y_i-\hat y_i)^2$$</div>
<ol class="steps">
<li><p><b>Go through the line.</b> $y_i-\bar y=(\hat y_i-\bar y)+(y_i-\hat y_i)$. Square and add up. We get the two sums we want plus a cross term $2\sum(\hat y_i-\bar y)(y_i-\hat y_i)$.</p></li>
<li><p><b>Rewrite the fitted part.</b> The line passes through the averages, so $\hat y_i-\bar y=\hat\beta(x_i-\bar x)$. The cross term is $2\hat\beta\sum(x_i-\bar x)(y_i-\hat y_i)$.</p></li>
<li><p><b>Use the two facts about residuals.</b> $\sum x_i(y_i-\hat y_i)=0$ and $\bar x\sum(y_i-\hat y_i)=0$. The cross term is zero.</p></li></ol>
<p>This is special to least squares. Draw any other line through the points and the cross term does not vanish. The share that the line explains is</p>
$$R^2=\frac{\text{explained variation}}{\text{total variation}}=\frac{\hat\beta^2\sum(x_i-\bar x)^2}{\sum(y_i-\bar y)^2}=\hat\rho^{\,2}$$
<p>With one regressor it is the squared correlation. In the example the explained variation is $1.35^2\times60=109.35$, the residual variation $24.07$, and together $133.42$, which is the total. $R^2=\frac{109.35}{133.42}=82\%$. Under the chart you can see the same three numbers.</p>

<h3>The same thing in matrices, and as a picture</h3>
<p>With several regressors put the data in a matrix $X$ whose first column is all ones and whose other columns are the variables. The model is $y=X\beta+\varepsilon$ and the fitted values are $\hat y=X\hat\beta$. The two facts about residuals become one line, “the residuals are orthogonal to every column of $X$”:</p>
$$X^\top(y-X\hat\beta)=0\quad\Rightarrow\quad X^\top X\hat\beta=X^\top y\quad\Rightarrow\quad\hat\beta=(X^\top X)^{-1}X^\top y$$
<p>To see that it is the minimum, compare with any other choice $b$. Write $y-Xb=(y-X\hat\beta)+X(\hat\beta-b)$. The two parts are orthogonal, so their squared lengths add: $\|y-Xb\|^2=\|y-X\hat\beta\|^2+\|X(\hat\beta-b)\|^2$. The second term is never negative.</p>
<p><b>The picture.</b> Think of your nine stock moves as one arrow $y$ in a space with nine dimensions. All combinations of the columns of $X$ form a flat plane in that space. Regression drops $y$ straight down onto the plane. The foot of the perpendicular is $\hat y$, and the perpendicular itself is the residual. Total, explained and residual variation are the squared sides of a right-angled triangle, and the result above is <b>Pythagoras</b>.</p>

<h3>What we assume, and what each assumption buys</h3>
<table><tr><th>Assumption</th><th>What it gives you</th><th>If it fails</th></tr>
<tr><td>The relation is linear</td><td>The slope means the same everywhere</td><td>The line is an average of different slopes</td></tr>
<tr><td>$x$ varies, and no regressor is a combination of the others</td><td>The slope can be computed at all</td><td>Division by zero, or by almost zero</td></tr>
<tr><td>$E[\varepsilon\mid x]=0$: the noise has nothing to do with $x$</td><td><b>No bias</b>: $E[\hat\beta]=\beta$</td><td>The slope is wrong, and more data do not help</td></tr>
<tr><td>Constant variance $\sigma^2$, no correlation between days</td><td>The simple <b>standard error</b>, and least squares is the most precise linear unbiased rule</td><td>The slope is still fine, its error bar is not</td></tr>
<tr><td>Normal noise</td><td>Exact t distribution in small samples</td><td>Harmless in large samples</td></tr></table>
<p>The first four together are the Gauss-Markov conditions. Notice the order of importance. The third protects the slope itself. The fourth only protects your statement about its precision.</p>

<h3>How precise is the slope</h3>
<div class="thm"><p><b>Result.</b> Under the conditions above, with $S_{xx}=\sum(x_i-\bar x)^2$,</p>$$E[\hat\beta]=\beta,\qquad\text{SE}(\hat\beta)=\frac{\sigma}{\sqrt{S_{xx}}}$$</div>
<ol class="steps">
<li><p><b>Express the estimate through the noise.</b> Since $\sum(x_i-\bar x)\bar y=0$, the slope is $\hat\beta=\sum(x_i-\bar x)y_i\,/\,S_{xx}$. Put in $y_i=\alpha+\beta x_i+\varepsilon_i$. The part with $\alpha$ gives zero, because deviations from an average add to zero. In the part with $\beta$ the sum $\sum(x_i-\bar x)x_i$ equals $S_{xx}$, so it gives exactly $\beta$. Therefore $$\hat\beta=\beta+\frac{\sum(x_i-\bar x)\,\varepsilon_i}{S_{xx}}$$ The estimate is the truth plus a weighted sum of noise.</p></li>
<li><p><b>Average.</b> Each $\varepsilon_i$ has mean zero whatever $x$ is, so the second term averages to zero. No bias.</p></li>
<li><p><b>Variance.</b> The $\varepsilon_i$ are uncorrelated with variance $\sigma^2$, so the variances add with squared weights: $$\operatorname{Var}(\hat\beta)=\frac{\sum(x_i-\bar x)^2\,\sigma^2}{S_{xx}^2}=\frac{\sigma^2}{S_{xx}}$$</p></li>
<li><p><b>Replace the unknown $\sigma$.</b> Use $s^2=\frac{\text{residual variation}}{n-2}$. We divide by $n-2$ because two numbers, intercept and slope, were fitted. Two points always lie exactly on a line and say nothing about noise.</p></li></ol>
<p>Precision comes from three sources: little noise, many days, and days on which $x$ really moved. A quiet market teaches you nothing about beta. In the example $s^2=\frac{24.07}{7}=3.44$, $s=1.85$, and</p>
$$\text{SE}(\hat\beta)=\frac{1.85}{\sqrt{60}}=0.24,\qquad t=\frac{\hat\beta}{\text{SE}}=\frac{1.35}{0.239}=5.6$$
<p>With 7 degrees of freedom the 95% multiplier is 2.36, so the interval is $1.35\pm0.57$, from 0.78 to 1.92. Zero is far outside. Whether the slope is 1.0 or 1.5 is still open.</p>
<p>With several regressors the same argument runs in matrices. Insert $y=X\beta+\varepsilon$ into the solution: $\hat\beta=\beta+(X^\top X)^{-1}X^\top\varepsilon$, again truth plus weighted noise, and the variance becomes $\operatorname{Var}(\hat\beta)=\sigma^2(X^\top X)^{-1}$. The standard errors are the square roots of its diagonal. If two regressors are nearly copies of each other, $X^\top X$ is nearly singular and its inverse is huge. That is <b>multicollinearity</b>: the pair is measured well together, and neither one separately.</p>

<h3>Several regressors, and the one you forgot</h3>
<p>In $y=\alpha+\beta_1x_1+\beta_2x_2+\varepsilon$ the coefficient $\beta_1$ is the effect of $x_1$ <em>while $x_2$ stays the same</em>. What happens if you leave $x_2$ out? Regress $y$ on $x_1$ alone:</p>
$$\hat\beta_{\text{short}}\to\frac{\operatorname{Cov}(x_1,\,\beta_1x_1+\beta_2x_2+\varepsilon)}{\operatorname{Var}(x_1)}=\beta_1+\beta_2\,\underbrace{\frac{\operatorname{Cov}(x_1,x_2)}{\operatorname{Var}(x_1)}}_{\delta}$$
<p>This is <b>omitted-variable bias</b>. The variable you kept takes credit for the one you forgot. The bias disappears only if the forgotten variable has no effect ($\beta_2=0$) or is uncorrelated with the one you kept. More data make the wrong answer more precise. Much of finance is an argument about which variable was forgotten: a manager’s alpha often turns out to be an omitted factor.</p>

<h3>When the noise misbehaves</h3>
<ul><li><b>Changing variance (heteroskedasticity).</b> Stormy days have more noise. The slope is still unbiased, because step 2 never used constant variance. Step 3 did. White’s remedy keeps each day’s own squared residual in place of one common $s^2$: $\widehat{\operatorname{Var}}(\hat\beta)=\frac{\sum(x_i-\bar x)^2(y_i-\hat y_i)^2}{S_{xx}^2}$. These are the “robust” standard errors in every software package.</li>
<li><b>Correlated noise.</b> With overlapping or trending data one day’s surprise returns the next day. Then the covariances in step 3 do not vanish. Newey and West add them with decreasing weights. Without this, t statistics on overlapping returns are far too large.</li>
<li><b>Wild days.</b> The chart above shows the effect of [[leverage|leverage]]. An outlier in the middle moves the line up. The same outlier at the edge turns it.</li></ul>
<div class="trap"><p><b>Common mistake.</b> Regressing one price on another. Two independent random walks often produce a high $R^2$ and an enormous t statistic although they have nothing to do with each other. The noise is then a random walk too, which breaks the fourth assumption completely. Regress returns on returns, or test for cointegration first. The reason is explained in {{time-series}}.</p></div>
<div class="trap"><p><b>Common mistake.</b> Judging a regression by its $R^2$. A beta of 1.35 with $R^2=20\%$ is a perfectly good hedge ratio for a volatile stock. In forecasting daily returns, an honest $R^2$ of 1% would be very valuable. $R^2$ says how much of the movement is shared. It does not say whether the slope is right, useful or causal.</p></div>
<div class="trap"><p><b>Common mistake.</b> Reading a slope as a cause. The formula is built from a covariance, which is the same in both directions. Umbrellas predict rain very well.</p></div>`,
ex:[
[String.raw`<p>Four observations: $x=1,2,3,4$ and $y=2,3,5,6$. Find the line, the three variations and $R^2$ by hand.</p>`,
 String.raw`<p><b>Averages.</b> $\bar x=2.5$ and $\bar y=4$.</p><p><b>Slope.</b> Deviations of $x$: $-1.5,-0.5,0.5,1.5$. Deviations of $y$: $-2,-1,1,2$. Products: $3,\,0.5,\,0.5,\,3$, sum $7$. Squares of the $x$ deviations: $2.25,\,0.25,\,0.25,\,2.25$, sum $5$. So $\hat\beta=\frac75=1.4$.</p><p><b>Intercept.</b> $\hat\alpha=4-1.4\times2.5=0.5$.</p><p><b>Fitted values.</b> $1.9,\,3.3,\,4.7,\,6.1$. Residuals: $0.1,\,-0.3,\,0.3,\,-0.1$. They add to zero, as they must.</p><p><b>Variations.</b> Total: $4+1+1+4=10$. Residual: $0.01+0.09+0.09+0.01=0.20$. Explained: $1.4^2\times5=9.80$. Check: $9.80+0.20=10$. $R^2=98\%$.</p><p>Always do the check at the end. If the two parts do not add up to the total, there is a mistake in the arithmetic or the line is not the least squares line.</p>`],
[String.raw`<p>Use the nine-day example: $\hat\beta=1.35$, $\text{SE}=0.239$, 7 degrees of freedom, multiplier 2.36. (a) Test whether the stock moves exactly like the market, $\beta=1$. (b) How many similar days would you need to cut the standard error in half?</p>`,
 String.raw`<p><b>(a)</b> The t statistic always measures the distance from the claim being tested. Here the claim is 1, so $t=\frac{1.35-1}{0.239}=1.46$. That is below 2.36, so we cannot reject $\beta=1$. Software prints $t=5.6$, which tests $\beta=0$. That is usually not the question a hedger has.</p><p>The interval gave the answer at once: 1 lies inside $0.78$ to $1.92$.</p><p><b>(b)</b> $\text{SE}=\frac{\sigma}{\sqrt{S_{xx}}}$, and $S_{xx}$ grows in proportion to the number of days if the market keeps moving in the same way. Half the error needs four times $S_{xx}$, so about 36 days. A cheaper way is to use days with larger market moves: moves twice as large also quadruple $S_{xx}$.</p>`],
[String.raw`<p>In the nine-day example, now regress the market move $x$ on the stock move $y$. Do you get the slope $\frac{1}{1.35}=0.74$? Show in general what the product of the two slopes is, and say what this means for a hedge.</p>`,
 String.raw`<p>The slope of $x$ on $y$ has the same numerator and the variation of $y$ below: $\frac{81}{133.42}=0.607$. That is not $0.74$. Turned around, it would suggest that the stock moves $\frac{1}{0.607}=1.65$ per unit of the market, compared with 1.35.</p><p><b>In general</b> $$\frac{\operatorname{Cov}(x,y)}{\operatorname{Var}(x)}\cdot\frac{\operatorname{Cov}(x,y)}{\operatorname{Var}(y)}=\hat\rho^{\,2}=R^2$$ The two slopes are reciprocal only if $R^2=1$. Here the product is $1.35\times0.607=0.82$.</p><p><b>Why.</b> One regression minimises vertical distances, the other horizontal ones. With noisy points these are different problems. Each slope is pulled towards zero compared with the other line, which is the “regression to the mean” that gave the method its name.</p><p><b>For a hedge</b> the direction matters. If you hold the stock and want the smallest leftover variance in the stock, regress the stock on the index and use 1.35. In pairs trading, where neither asset is “the cause”, the choice of direction changes the hedge ratio. That is a real source of error, and {{principal-components}} offers a symmetric alternative.</p>`],
[String.raw`<p>A fund’s true return is $0.8$ times the market plus $0.6$ times a “value” factor. The market has 16% volatility, value has 12%, and their correlation is 0.5. An analyst regresses the fund on the market alone. Which beta does the analyst find in a very long sample? What if the correlation were $-0.5$?</p>`,
 String.raw`<p>Compute $\delta$, the slope of the forgotten variable on the one that was kept: $$\delta=\frac{\operatorname{Cov}(x_1,x_2)}{\operatorname{Var}(x_1)}=\frac{\rho\,\sigma_1\sigma_2}{\sigma_1^2}=\rho\,\frac{\sigma_2}{\sigma_1}=0.5\times\frac{12}{16}=0.375$$</p><p>The short regression finds $\beta_1+\beta_2\delta=0.8+0.6\times0.375=1.025$. The fund looks like a plain market fund with a beta of one, although 0.8 is its real exposure and it takes a separate bet on value.</p><p>With a correlation of $-0.5$ the same formula gives $0.8-0.225=0.575$. Now the fund looks defensive.</p><p>The truth about the fund is the same in both cases. The analyst’s number changed only because a variable outside the regression changed its correlation with the market. When a beta drifts over time, the first suspect is an omitted factor.</p>`],
[String.raw`<p><b>Harder: why least squares is the best linear rule.</b> Among all estimators of the form $\tilde\beta=\sum c_iy_i$ that are unbiased for every $\alpha$ and $\beta$, show that least squares has the smallest variance, when the noise is uncorrelated with constant variance $\sigma^2$.</p>`,
 String.raw`<p><b>What unbiased requires.</b> $E[\tilde\beta]=\sum c_i(\alpha+\beta x_i)=\alpha\sum c_i+\beta\sum c_ix_i$. For this to equal $\beta$ whatever $\alpha$ and $\beta$ are, we need $\sum c_i=0$ and $\sum c_ix_i=1$.</p><p><b>What we minimise.</b> $\operatorname{Var}(\tilde\beta)=\sigma^2\sum c_i^2$.</p><p><b>Compare with least squares.</b> Its weights are $w_i=\frac{x_i-\bar x}{S_{xx}}$. Write $c_i=w_i+d_i$, where $d_i$ is the difference. Then $$\sum c_i^2=\sum w_i^2+2\sum w_id_i+\sum d_i^2$$</p><p><b>The middle term is zero.</b> $\sum w_id_i=\frac{1}{S_{xx}}\big(\sum x_id_i-\bar x\sum d_i\big)$. Both sets of weights satisfy the two conditions, so their differences satisfy $\sum d_i=0$ and $\sum x_id_i=1-1=0$. Hence the middle term vanishes and $$\operatorname{Var}(\tilde\beta)=\sigma^2\sum w_i^2+\sigma^2\sum d_i^2\ge\operatorname{Var}(\hat\beta)$$ with equality only if every $d_i=0$.</p><p><b>What it means.</b> No other linear unbiased rule is more precise. This is the Gauss-Markov theorem. Note the two loopholes. A <em>nonlinear</em> rule can be better when the noise has fat tails, for example one that minimises absolute gaps. And a <em>biased</em> rule can be better overall, which is the idea of ridge regression in {{bias-variance}}.</p>`]],
f:[['Least squares line',String.raw`\hat\beta=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}=\hat\rho\,\frac{s_y}{s_x},\qquad\hat\alpha=\bar y-\hat\beta\bar x`,'The line through the point of averages with the smallest residual variation.'],
 ['Variation and R²',String.raw`\sum(y_i-\bar y)^2=\sum(\hat y_i-\bar y)^2+\sum(y_i-\hat y_i)^2,\qquad R^2=\frac{\text{explained}}{\text{total}}`,String.raw`Total equals explained plus residual variation. With one regressor $R^2=\hat\rho^2$.`],
 ['Standard error of a slope',String.raw`\text{SE}(\hat\beta)=\frac{s}{\sqrt{\sum(x_i-\bar x)^2}},\qquad s^2=\frac{\sum(y_i-\hat y_i)^2}{n-2}`,String.raw`The t statistic for “no relation” is $\hat\beta/\text{SE}(\hat\beta)$ with $n-2$ degrees of freedom.`],
 ['Regression in matrix form',String.raw`\hat\beta=(X^\top X)^{-1}X^\top y,\qquad\operatorname{Var}(\hat\beta)=\sigma^2(X^\top X)^{-1}`,String.raw`$X$ has one row per observation and a first column of ones.`],
 ['Omitted-variable bias',String.raw`\hat\beta_{\text{short}}\to\beta_1+\beta_2\frac{\operatorname{Cov}(x_1,x_2)}{\operatorname{Var}(x_1)}`,String.raw`$x_2$ was left out of the regression.`]],
read:[['isl','The chapter on linear regression','The clearest modern introduction, with diagnostics and worked labs.'],['strang','The chapter on orthogonality','Regression as a projection, drawn and explained by a master of the subject.'],['wasserman','The chapter on linear and logistic regression','The statistical side: standard errors, tests and model choice.'],['white80','','The paper behind the robust standard errors in every package.']]});

Q.theory('time-series',{needs:['linear-regression','bootstrap','sums-and-limits','joint-and-correlation'],
body:String.raw`
<h3>The question</h3>
<p>So far the order of the data did not matter. Shuffle ten independent returns and nothing is lost. Now look at a price, an interest rate or the gap between two related stocks. Today’s value is close to yesterday’s, and the order is the whole story. Three questions follow. Does the series have a home it returns to? How fast? And can we trust the statistics of the earlier pages when each observation partly repeats the one before?</p>

<h3>Stationarity: why we need the rules to stay the same</h3>
<p>There is only one history. You cannot rerun the last twenty years to see how else they could have gone. The only way to learn is to average <em>over time</em> and to hope that it replaces averaging over other possible worlds. That hope is justified only if the rules of the game do not change along the way.</p>
<div class="def"><p><b>Definition: stationary.</b> A series $x_t$ is (weakly) stationary if its mean $E[x_t]=\mu$ and its variance $\operatorname{Var}(x_t)=\gamma_0$ are the same at all times, and if the covariance between two values depends only on the distance $k$ between them: $\operatorname{Cov}(x_t,x_{t-k})=\gamma_k$.</p></div>
<p>The numbers $\gamma_k$ are the <b>autocovariances</b>. Divide by the variance and you get the [[autocorr|autocorrelation function]], or ACF:</p>
$$\rho_k=\frac{\gamma_k}{\gamma_0},\qquad\rho_0=1,\qquad-1\le\rho_k\le1$$
<p>From data we estimate it with $\hat\rho_k=\frac{\sum_{t>k}(x_t-\bar x)(x_{t-k}-\bar x)}{\sum_t(x_t-\bar x)^2}$, the amber bars of the lower chart. If there is no memory at all, each bar is an average of about $n$ products with mean zero, so by the {{central-limit-theorem|central limit theorem}} its standard error is $\frac{1}{\sqrt n}$. That gives the shaded band $\pm\frac{1.96}{\sqrt n}$. About one bar in twenty leaves it by pure chance.</p>
<p>The simplest stationary series is <b>white noise</b>: $\varepsilon_t$ with mean zero, constant variance $\sigma^2$ and no correlation between different times. It is the raw material for everything else.</p>

<h3>The AR(1) process, solved</h3>
<p>Give the noise a memory:</p>
$$x_t=\phi x_{t-1}+\varepsilon_t$$
<p>Each day keeps the fraction $\phi$ of yesterday’s value and adds a fresh shock. AR stands for autoregressive: the series is regressed on itself. Assume $|\phi|<1$.</p>
<ol class="steps">
<li><p><b>Substitute backwards.</b> Replace $x_{t-1}$ by $\phi x_{t-2}+\varepsilon_{t-1}$, then $x_{t-2}$, and so on: $$x_t=\phi^tx_0+\varepsilon_t+\phi\varepsilon_{t-1}+\phi^2\varepsilon_{t-2}+\dots+\phi^{t-1}\varepsilon_1$$ Today is a weighted sum of all past shocks, and a shock that is $j$ days old has weight $\phi^j$. The starting point is forgotten at the same speed.</p></li>
<li><p><b>Mean.</b> Every shock averages zero and $\phi^tx_0$ fades away, so the long-run mean is zero. With a constant, $x_t=c+\phi x_{t-1}+\varepsilon_t$, take expectations on both sides and use that the mean does not change: $\mu=c+\phi\mu$, so $\mu=\frac{c}{1-\phi}$.</p></li>
<li><p><b>Variance.</b> The shocks are uncorrelated, so variances add with squared weights. This is a geometric series with ratio $\phi^2$, which is below 1: $$\gamma_0=\sigma^2(1+\phi^2+\phi^4+\dots)=\frac{\sigma^2}{1-\phi^2}$$</p></li>
<li><p><b>Autocovariance.</b> Multiply $x_t=\phi x_{t-1}+\varepsilon_t$ by $x_{t-k}$ with $k\ge1$ and take expectations. The new shock $\varepsilon_t$ has nothing to do with the past, so $E[\varepsilon_tx_{t-k}]=0$. What remains is $\gamma_k=\phi\,\gamma_{k-1}$. Starting from $\gamma_0$ and repeating: $$\gamma_k=\phi^k\gamma_0,\qquad\rho_k=\phi^k$$</p></li></ol>
<div class="thm"><p><b>Result.</b> For $|\phi|<1$ the AR(1) process is stationary with variance $\frac{\sigma^2}{1-\phi^2}$ and autocorrelations $\rho_k=\phi^k$.</p></div>
<p>These are the white dots of the chart, falling by the same factor at every step. For negative $\phi$ the signs alternate, and the series zigzags.</p>
<p><b>Half-life.</b> How long until half of a shock is gone? Solve $\phi^h=\frac12$ by taking logs: $h=\frac{\ln(1/2)}{\ln\phi}$. At $\phi=0.9$ that is 6.6 days, at $0.98$ it is 34, at $0.99$ it is 69. Near 1 the half-life explodes, which will matter in a moment.</p>
<p><b>Forecast.</b> Start the substitution at today’s known value. After $h$ days $x_{t+h}=\phi^hx_t+{}$(new shocks). The new shocks average zero, so</p>
$$E[x_{t+h}\mid x_t]=\phi^hx_t,\qquad\operatorname{Var}(x_{t+h}\mid x_t)=\sigma^2\,\frac{1-\phi^{2h}}{1-\phi^2}$$
<p>The forecast slides back to the mean, and its uncertainty grows from $\sigma^2$ to the full long-run variance. In continuous time this process is the Ornstein-Uhlenbeck model of {{mean-reversion}}, with $\phi=e^{-\kappa\Delta t}$.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>$\phi=0.9$ and shocks of size 1</b>, the default of the chart.</p>
<p><b>Long-run deviation.</b> $\frac{1}{\sqrt{1-0.81}}=2.29$. Daily shocks of 1 add up to typical distances of 2.3.</p>
<p><b>Memory.</b> $\rho_1=0.90$, $\rho_2=0.81$, $\rho_{10}=0.9^{10}=0.35$.</p>
<p><b>Forecast.</b> The series stands at 4.0 today. In 5 days we expect $4\times0.9^5=2.36$. The forecast error has variance $\frac{1-0.9^{10}}{0.19}=3.43$, a deviation of 1.85, so the 95% range is $2.36\pm3.63$. In 20 days we expect 0.49, practically the mean.</p>
<p>So there is something to earn here: a spread at 4.0 is expected to fall by 1.6 in a week. But the range runs from $-1.3$ to $6.0$. Mean reversion is a tilt, never a promise.</p></div>

<h3>A shock that echoes once: MA(1)</h3>
<p>Another kind of memory is $x_t=\varepsilon_t+\theta\varepsilon_{t-1}$, a <b>moving average</b>. A shock is felt today, once more tomorrow, and then it is gone. Two neighbours share exactly one shock, so</p>
$$\gamma_0=(1+\theta^2)\sigma^2,\quad\gamma_1=\theta\sigma^2,\quad\gamma_k=0\text{ for }k\ge2,\qquad\rho_1=\frac{\theta}{1+\theta^2}$$
<p>The ACF is a fingerprint. An AR(1) fades gradually. An MA(1) shows one bar and stops. You can see it above by setting $\phi=0$ and moving $\theta$ under “More”. In markets a single bar at lag 1 is typical of late prices: when a fund values its assets with a delay, part of this month’s news shows up next month.</p>

<h3>The random walk: when the pull disappears</h3>
<p>Put $\phi=1$. The weights in step 1 no longer fade:</p>
$$x_t=x_0+\varepsilon_1+\varepsilon_2+\dots+\varepsilon_t,\qquad\operatorname{Var}(x_t)=t\,\sigma^2$$
<p>Every shock stays forever, the variance grows without limit, and there is no mean to return to. The formula $\frac{\sigma^2}{1-\phi^2}$ gave a warning: it divides by zero. This case is called a <b>unit root</b>. Log prices are close to it, and there is a good reason. If a price had a predictable pull, traders would use it until it was gone. {{random-walk}} takes the story further.</p>
<p>The cure is <b>differencing</b>. The change $\Delta x_t=x_t-x_{t-1}=\varepsilon_t$ is white noise again. This is the deeper reason why finance works with returns: a return is the difference of a log price. Differencing has a cost, though. It removes all information about the <em>level</em>, including the fact that a spread is far from home. Difference what is a random walk, and leave alone what is stationary.</p>

<h3>Testing for a unit root</h3>
<p>Is $\phi$ equal to 1 or just below? Subtract $x_{t-1}$ from both sides and the question becomes a slope in a regression:</p>
$$\Delta x_t=c+(\phi-1)\,x_{t-1}+\varepsilon_t$$
<p>Regress the change on the level. A random walk has slope 0. A series that returns has a negative slope: the higher it stands, the more it tends to fall. The t statistic of this slope is the <b>Dickey-Fuller statistic</b>.</p>
<p>There is one catch. Under the null hypothesis the regressor is itself a random walk, so the usual central limit argument fails and the statistic does not follow a normal or a t distribution. It is shifted to the left. The reason is intuitive: <em>any</em> path, even a pure random walk, seems to return to the average of its own past, because that average was computed from the path. In our simulations, 46% of pure random walks give a t below $-1.65$, where a normal table promises 5%. Dickey and Fuller worked out the right limits: with a constant and about 250 observations, reject at the 5% level only below $-2.87$.</p>
<p>The test is weak when it matters most. With one year of daily data it recognises $\phi=0.95$ in fewer than half of our simulated samples, and $\phi=0.98$ in about one of eight. “Cannot reject a random walk” is not the same as “it is a random walk”.</p>

<h3>Spurious regression</h3>
<p>Generate two random walks that have nothing to do with each other and regress one on the other. With 250 days, the ordinary t statistic exceeds 1.96 in 85% of our simulated cases, and more data make it worse: with 1,000 days it is 92%. One regression in six shows an $R^2$ above 50%.</p>
<p>The explanation is in {{linear-regression}}. If $y$ is a random walk and $x$ has no effect, then the noise $\varepsilon=y-\alpha$ is that random walk. Its values are almost perfectly correlated from day to day, while the formula for the standard error assumes no correlation. Two wandering paths almost always drift together or apart for long stretches, and the regression reads this as a relation. Granger and Newbold demonstrated it in 1974 and changed how economists work.</p>
<p>Two random walks <em>can</em> be truly tied together, so that a combination $y-\beta x$ is stationary. This is <b>cointegration</b>, and it is the basis of {{pairs-trading}}.</p>

<h3>Uncorrelated does not mean independent</h3>
<p>Look at real daily returns. Their own autocorrelations are close to zero. The autocorrelations of their <em>squares</em> are positive and fade only over weeks: a wild day tends to be followed by another wild day, in an unknown direction. Returns are nearly white noise and at the same time far from independent. You cannot predict the sign, but you can predict the size. {{volatility-clustering}} builds a model from this.</p>
<div class="trap"><p><b>Common mistake.</b> Scaling volatility with the square root of time when returns are autocorrelated. Variances of sums contain covariances. Positive autocorrelation makes the yearly volatility larger than $\sqrt{12}$ times the monthly one, and smooth-looking funds get a flattering Sharpe ratio. Exercise 3 puts a number on it.</p></div>
<div class="trap"><p><b>Common mistake.</b> Reading a half-life from one estimate of $\phi$. The estimate is biased towards zero, by about $\frac{1+3\phi}{n}$, and the half-life is extremely sensitive near 1. Exercise 2 shows a case where “23 days” really means “somewhere between 11 days and never”.</p></div>`,
ex:[
[String.raw`<p>A series follows $x_t=1+0.5\,x_{t-1}+\varepsilon_t$ with shocks of standard deviation 2. Find its long-run mean, its long-run standard deviation, $\rho_3$, and the forecast two steps ahead when $x_t=6$.</p>`,
 String.raw`<p><b>Mean.</b> In the long run the mean does not change from step to step: $\mu=1+0.5\mu$, so $\mu=2$.</p><p><b>Deviation.</b> $\gamma_0=\frac{\sigma^2}{1-\phi^2}=\frac{4}{1-0.25}=5.33$, so the standard deviation is $2.31$. The memory adds only 15% to the shock size, because $\phi=0.5$ forgets quickly.</p><p><b>Autocorrelation.</b> $\rho_3=0.5^3=0.125$.</p><p><b>Forecast.</b> Work with the distance from the mean, which is $6-2=4$ today. After two steps a fraction $0.5^2$ is left: $2+0.25\times4=3$. Check by going step by step: $1+0.5\times6=4$, then $1+0.5\times4=3$.</p>`],
[String.raw`<p>You estimate $\hat\phi=0.970$ for the spread of a pair, with a standard error of 0.015. Compute the half-life, and then the half-lives at the two ends of the interval $\hat\phi\pm2$ standard errors. What do you tell the trader?</p>`,
 String.raw`<p>At the estimate: $h=\frac{\ln0.5}{\ln0.970}=22.8$ days.</p><p>At the lower end $\phi=0.940$: $h=11.2$ days. At the upper end $\phi=1.000$: $\ln1=0$, and the half-life is infinite.</p><p>So the honest answer is “between two weeks and never”. An uncertainty of 3 points in $\phi$ looks small, and it turns into total uncertainty about the holding period. The reason is that $h\approx\frac{0.69}{1-\phi}$ near 1, and dividing by a small number that you barely know is dangerous.</p><p>In addition, the t statistic for a unit root is $\frac{0.970-1}{0.015}=-2.0$, which is above $-2.87$. The data cannot even exclude that the spread never returns. Trade it small, with a limit on the holding time, or not at all.</p>`],
[String.raw`<p>A fund reports a monthly volatility of $\sigma_m$ and its returns follow an MA(1) with $\rho_1=0.3$. Compute the true yearly volatility and compare it with the usual $\sqrt{12}\,\sigma_m$. By how much is the reported Sharpe ratio too high?</p>`,
 String.raw`<p>The yearly return is the sum of 12 monthly ones. Its variance contains 12 variances and all the covariances between different months. Only neighbours are correlated, there are 11 neighbouring pairs, and each appears twice: $$\operatorname{Var}\Big(\sum_{t=1}^{12}r_t\Big)=12\sigma_m^2+2\times11\times0.3\,\sigma_m^2=18.6\,\sigma_m^2$$</p><p>The usual rule gives $12\sigma_m^2$. The true yearly volatility is higher by the factor $\sqrt{18.6/12}=1.245$.</p><p>The average return is not affected, so the reported Sharpe ratio is too high by the same 24.5%. A reported 1.0 is really 0.80.</p><p>Nothing here requires bad intentions. Assets that rarely trade are valued with a delay, the reported returns become smooth, and the risk seems to vanish. Lo gives formulas for other patterns of memory and shows that correcting for them can reorder a ranking of hedge funds.</p>`],
[String.raw`<p><b>Harder.</b> A spread follows an AR(1) with $\phi=0.95$ and daily shocks of size 1. You sell it when it stands two long-run standard deviations above its mean of zero. (a) What profit do you expect after 10 days? (b) What is the probability that the spread is even higher after 10 days? (c) What does this say about stop-loss orders in mean-reversion trades?</p>`,
 String.raw`<p><b>Entry.</b> The long-run deviation is $\frac{1}{\sqrt{1-0.9025}}=3.20$, so you sell at $6.41$.</p><p><b>(a)</b> After 10 days the expected level is $6.41\times0.95^{10}=6.41\times0.599=3.83$. The expected profit is $6.41-3.83=2.57$ per unit.</p><p><b>(b)</b> The forecast error has variance $\frac{1-0.95^{20}}{1-0.95^2}=\frac{0.6415}{0.0975}=6.58$, a deviation of $2.57$. The spread is above the entry level if the error exceeds $2.57$, which is $1.00$ standard deviations. The probability is $1-N(1.00)=15.8\%$.</p><p>Expected gain and risk are equal by coincidence of the numbers: this trade has a ratio of reward to risk of 1 over ten days. That is excellent, and it still loses in one case out of six even though the model is exactly true.</p><p><b>(c)</b> If the spread moves against you, the model says that the opportunity became <em>better</em>. A stop-loss contradicts the model: it sells exactly when the expected profit is largest. On the other hand, a large move against you is also evidence that the model is wrong and that $\phi$ has become 1. Both statements are true at once, and this conflict is the central problem of every mean-reversion strategy. The practical answer is to limit the position size and the holding time in advance.</p>`]],
f:[['AR(1): variance and autocorrelation',String.raw`x_t=c+\phi x_{t-1}+\varepsilon_t:\quad\mu=\frac{c}{1-\phi},\quad\gamma_0=\frac{\sigma^2}{1-\phi^2},\quad\rho_k=\phi^k`,String.raw`Needs $|\phi|<1$. $\sigma$ is the standard deviation of one shock.`],
 ['Half-life',String.raw`h=\frac{\ln(1/2)}{\ln\phi}`,'Number of steps until half of a deviation is gone.'],
 ['AR(1) forecast',String.raw`E[x_{t+h}\mid x_t]=\mu+\phi^h(x_t-\mu),\quad\operatorname{Var}=\sigma^2\frac{1-\phi^{2h}}{1-\phi^2}`,'The forecast returns to the mean and its error grows to the long-run variance.'],
 ['MA(1)',String.raw`x_t=\varepsilon_t+\theta\varepsilon_{t-1}:\quad\rho_1=\frac{\theta}{1+\theta^2},\quad\rho_k=0\text{ for }k\ge2`,'A shock is felt for exactly one extra step.'],
 ['Dickey-Fuller test',String.raw`\Delta x_t=c+(\phi-1)x_{t-1}+\varepsilon_t`,String.raw`Reject a random walk at the 5% level when the t statistic of the slope is below about $-2.87$.`]],
read:[['hamilton','The chapters on stationary processes and on unit roots','The reference. Everything on this page with full proofs.'],['granger74','','Ten pages that ended careless regressions of trending series.'],['dickey','','Where the unusual critical values come from.'],['cont','','The facts about real return data, including the memory in squared returns.']]});

Q.theory('principal-components',{needs:['eigenvalues','joint-and-correlation','optimization','linear-regression'],
body:String.raw`
<h3>The question</h3>
<p>You hold 200 stocks. Their covariance matrix contains 200 variances and 19,900 covariances. Nobody can look at 20,100 numbers and understand anything. Yet on most days you can describe the market in one sentence: “everything fell, banks more than the rest”. There must be a few hidden directions behind the many numbers. Principal component analysis finds them, in order of importance, without being told what they mean.</p>

<h3>Setting it up</h3>
<p>Let $x$ be the vector of returns of $n$ assets on one day, with the averages already subtracted, and let $\Sigma$ be its [[cov|covariance matrix]]. A direction is a vector $v$ of length one. Projecting a day onto that direction gives one number, $v^\top x=v_1x_1+\dots+v_nx_n$. Read it as the return of a portfolio with holdings $v$. Its variance is</p>
$$\operatorname{Var}(v^\top x)=\sum_{i,j}v_iv_j\operatorname{Cov}(x_i,x_j)=v^\top\Sigma v$$
<p>We look for the direction in which the data move most. The condition of length one, $v^\top v=1$, is essential. Without it we could double $v$ and quadruple the variance, and the question would have no answer. The lower chart shows this variance for every direction in the plane, and we want its top.</p>

<h3>The first component, derived</h3>
<div class="thm"><p><b>Result.</b> The direction of largest variance is the [[eigen|eigenvector]] of $\Sigma$ with the largest eigenvalue, and the variance in that direction is the eigenvalue itself.</p></div>
<ol class="steps">
<li><p><b>Write the problem.</b> Maximise $v^\top\Sigma v$ subject to $v^\top v=1$.</p></li>
<li><p><b>Use a Lagrange multiplier</b>, as in {{optimization}}. Form $\mathcal L(v,\lambda)=v^\top\Sigma v-\lambda(v^\top v-1)$. At the best $v$ all derivatives vanish.</p></li>
<li><p><b>Differentiate.</b> The gradient of $v^\top\Sigma v$ is $2\Sigma v$, because $\Sigma$ is symmetric, and the gradient of $v^\top v$ is $2v$. So $$2\Sigma v-2\lambda v=0\quad\Rightarrow\quad\Sigma v=\lambda v$$ The eigenvalue equation appears by itself. Every flat point of the variance is an eigenvector.</p></li>
<li><p><b>Find out what $\lambda$ is.</b> Multiply from the left by $v^\top$: $v^\top\Sigma v=\lambda v^\top v=\lambda$. The multiplier <em>is</em> the variance in that direction.</p></li>
<li><p><b>Choose.</b> There are $n$ flat points. The maximum is the one with the largest eigenvalue, $\lambda_1$.</p></li></ol>
<p><b>The second component</b> is the direction of largest variance among those at right angles to the first. That adds a condition $v_1^\top v=0$ with its own multiplier $\mu$: $2\Sigma v-2\lambda v-\mu v_1=0$. Multiply from the left by $v_1^\top$. The first term is $2v_1^\top\Sigma v=2\lambda_1v_1^\top v=0$, the second is zero as well, and what is left says $\mu=0$. So we are back at $\Sigma v=\lambda v$, and the answer is the eigenvector with the second largest eigenvalue. The pattern continues to the last component.</p>

<h3>Why the components are useful</h3>
<p>Collect the eigenvectors in a matrix $V=(v_1,\dots,v_n)$. For a symmetric matrix they can be chosen at right angles to each other, as shown in {{eigenvalues}}. The <b>score</b> $z_i=v_i^\top x$ is the size of component $i$ on a given day. The entries of $v_i$ are its <b>loadings</b>: how much each asset takes part in it.</p>
<ul>
<li><b>Scores are uncorrelated.</b> $\operatorname{Cov}(z_i,z_j)=v_i^\top\Sigma v_j=\lambda_jv_i^\top v_j=0$ for $i\ne j$. The tangle of 19,900 covariances has become a list of separate movements.</li>
<li><b>Nothing is lost.</b> $x=z_1v_1+z_2v_2+\dots+z_nv_n$. Keep only the first few terms and you have a compressed picture of the day.</li>
<li><b>The total variance is preserved.</b> $\sum\lambda_i=\sum\operatorname{Var}(x_i)$. The sum of the diagonal, the trace, does not change when we rotate the axes, because $\operatorname{tr}(V^\top\Sigma V)=\operatorname{tr}(\Sigma VV^\top)=\operatorname{tr}(\Sigma)$.</li></ul>
<p>The last fact makes it meaningful to speak of a share: component $i$ <b>explains</b> the fraction $\lambda_i/\sum_j\lambda_j$ of all the movement.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>Two assets</b> with daily volatilities 1.5% and 1.0% and a correlation of 0.75, the defaults of the chart.</p>
<p><b>Covariance matrix.</b> $\Sigma=\begin{pmatrix}2.25&1.125\\1.125&1.00\end{pmatrix}$, where $1.125=0.75\times1.5\times1.0$.</p>
<p><b>Eigenvalues.</b> Solve $\det(\Sigma-\lambda I)=\lambda^2-3.25\lambda+0.984=0$: $$\lambda=\frac{3.25\pm\sqrt{3.25^2-4\times0.984}}{2}=\frac{3.25\pm2.574}{2}=2.912\ \text{ and }\ 0.338$$ Their sum is 3.25, the total variance.</p>
<p><b>Share.</b> $\frac{2.912}{3.25}=89.6\%$. One direction carries nine tenths of everything.</p>
<p><b>Direction.</b> The first row of $\Sigma v=\lambda v$ reads $2.25v_1+1.125v_2=2.912v_1$, so $v_2=\frac{0.662}{1.125}v_1=0.588\,v_1$. Scaling to length one gives $v=(0.86,\,0.51)$: both assets up together, A more than B. The second component is $(-0.51,\,0.86)$, one against the other.</p>
<p>With no information about the outside world the calculation has found “the market” and “the spread”.</p></div>

<h3>Many equally correlated stocks</h3>
<p>How strong is the first component in a large market? Take $n$ stocks, standardised to variance 1, with the same correlation $\rho$ between every pair. The matrix is $R=(1-\rho)I+\rho\,\mathbf 1\mathbf 1^\top$: a one on the diagonal, $\rho$ everywhere else.</p>
<ol class="steps">
<li><p><b>Try the vector of ones.</b> $R\mathbf 1=(1-\rho)\mathbf 1+\rho\,\mathbf 1(\mathbf 1^\top\mathbf 1)=\big(1-\rho+n\rho\big)\mathbf 1$. It is an eigenvector, with eigenvalue $1+(n-1)\rho$. The first component is the equally weighted market.</p></li>
<li><p><b>Try any vector at right angles to it</b>, so with entries that add to zero. Then $\mathbf 1^\top v=0$ and $Rv=(1-\rho)v$. All the other $n-1$ eigenvalues equal $1-\rho$.</p></li>
<li><p><b>Divide by the total variance</b>, which is $n$: $$\text{share of the first component}=\frac{1+(n-1)\rho}{n}\;\longrightarrow\;\rho$$</p></li></ol>
<p>In a large market the first component explains a share equal to the average correlation. With 500 stocks and $\rho=0.3$ it is 30.1%. This is the statistical face of the limit in {{diversification}}: the part that cannot be diversified away.</p>

<h3>The yield curve: level, slope, curvature</h3>
<p>PCA is most famous for interest rates. Yields of different maturities move almost together, neighbours more than distant ones. Here is a small illustration of ours: five maturities with equal volatility and correlation $0.9^{|i-j|}$ between maturity $i$ and maturity $j$.</p>
<table><tr><th>Component</th><th>Share</th><th>Loadings, short to long</th><th>Shape</th></tr>
<tr><td>First</td><td>85.2%</td><td>$0.43,\;0.46,\;0.46,\;0.46,\;0.43$</td><td>Level: all move together</td></tr>
<tr><td>Second</td><td>9.1%</td><td>$-0.59,\;-0.38,\;0,\;0.38,\;0.59$</td><td>Slope: short against long</td></tr>
<tr><td>Third</td><td>2.9%</td><td>$-0.52,\;0.18,\;0.62,\;0.18,\;-0.52$</td><td>Curvature: middle against both ends</td></tr></table>
<p>Together 97%. Litterman and Scheinkman found the same three shapes in US Treasury returns. A trader who has hedged level, slope and curvature is safe against almost everything the curve usually does. Notice that no economics went into our table. The shapes follow from “neighbours move together”, and this is a warning against telling too rich a story about them.</p>

<h3>Practical choices</h3>
<p><b>Standardise or not?</b> PCA follows variance, so the loudest asset wins. If the variables have different units or very different volatilities, divide each by its standard deviation first, which means using the correlation matrix. If they are comparable and their size matters, as with yields in basis points, use the covariance matrix.</p>
<p><b>How to compute it.</b> Put $T$ days in the rows of a centred data matrix $X$. The singular value decomposition $X=USV^\top$ gives $\Sigma=\frac{X^\top X}{T-1}=V\frac{S^2}{T-1}V^\top$. So the columns of $V$ are the components and $\lambda_i=\frac{s_i^2}{T-1}$. Software uses this route because it never forms $X^\top X$, which would lose precision.</p>
<p><b>How many components?</b> Common rules are to keep enough for 90% of the variance, or to stop where the sorted eigenvalues flatten out. Random matrix theory gives a sharper test. Even if all $n$ stocks were pure noise, the largest eigenvalue of their sample correlation matrix would come out near $\big(1+\sqrt{n/T}\big)^2$ and not near 1. For 100 stocks and 500 days that is 2.09. Eigenvalues below this line cannot be told apart from noise.</p>
<p><b>Compared with regression.</b> A regression line minimises vertical distances and treats $y$ as special. The first component minimises <em>perpendicular</em> distances and treats all variables alike, as Exercise 4 proves.</p>
<div class="trap"><p><b>Common mistake.</b> Comparing components between two periods by their number. The sign of an eigenvector is arbitrary, since $-v$ is as good as $v$. And if two eigenvalues are close, a small change in the data can swap or mix the components. Compare the shapes, and expect only the first one or two to be stable.</p></div>
<div class="trap"><p><b>Common mistake.</b> Assuming that a component with little variance is unimportant. PCA ranks by movement and knows nothing about profit. In pairs trading the money is in the <em>last</em> component, the spread that barely moves and tends to come back.</p></div>`,
ex:[
[String.raw`<p>Two stocks both have a volatility of 2% and a correlation of 0.6. Find both eigenvalues, both eigenvectors and the share of the first component without solving a quadratic equation.</p>`,
 String.raw`<p>The matrix is $\begin{pmatrix}4&2.4\\2.4&4\end{pmatrix}$. Because the two assets are interchangeable, guess the symmetric direction $(1,1)$ and the antisymmetric direction $(1,-1)$.</p><p>Check: $\Sigma(1,1)^\top=(6.4,\,6.4)^\top=6.4\,(1,1)^\top$ and $\Sigma(1,-1)^\top=(1.6,\,-1.6)^\top=1.6\,(1,-1)^\top$. Both guesses are eigenvectors, with eigenvalues $6.4$ and $1.6$. Scaled to length one they are $\frac{1}{\sqrt2}(1,1)$ and $\frac{1}{\sqrt2}(1,-1)$.</p><p>The share is $\frac{6.4}{8}=80\%$, which agrees with $\frac{1+(n-1)\rho}{n}=\frac{1.6}{2}$.</p><p>For two equally volatile assets the components are always “both together” and “one against the other”, whatever the correlation. Only the split of the variance changes.</p>`],
[String.raw`<p>A market has 100 standardised stocks, every pair with correlation 0.25. The first component explains 25.75%. How many components do you need to explain 90%?</p>`,
 String.raw`<p>The remaining $74.25\%$ is spread <em>equally</em> over 99 components, because all other eigenvalues are $1-\rho=0.75$. Each explains $\frac{0.75}{100}=0.75\%$.</p><p>We need $0.2575+(k-1)\times0.0075\ge0.90$, so $k-1\ge85.7$ and $k=87$.</p><p>After one strong component you need 86 more. This surprises people who expect PCA to compress everything. It compresses what is shared. The individual risk of each stock is by nature not compressible, and it has to be diversified instead. When someone reports that “ten factors explain 90%”, ask whether the data are yields, which share nearly everything, or stocks, which do not.</p>`],
[String.raw`<p>Use the two assets of the worked example. You hold 1 unit of A. (a) How much of B do you need so that the position has no exposure to the first component? (b) How much of B gives the smallest possible variance? (c) Compare the two leftover volatilities.</p>`,
 String.raw`<p><b>(a)</b> A position $w=(1,-h)$ has exposure $w^\top v_1=0.862-0.507h$. It vanishes for $h=1.70$. The position is now a multiple of the second component, so its variance is $\lambda_2\,\|w\|^2=0.338\,(1+1.70^2)=1.31$, a volatility of 1.15%.</p><p><b>(b)</b> The variance of $w$ is $2.25-2h(1.125)+h^2(1.00)$. The derivative is zero at $h=1.125$, which is the regression slope of A on B. The variance there is $2.25-1.125^2=0.984$, a volatility of 0.99%.</p><p><b>(c)</b> The component-neutral hedge is <em>worse</em> than the regression hedge, 1.15% against 0.99%. Neutral to the first component does not mean smallest risk. PCA asks for a position without any market move in it and accepts more of the spread. Regression minimises whatever is left over. Decide first which question you are asking.</p>`],
[String.raw`<p><b>Harder: Pearson’s original problem.</b> For centred data points $x_1,\dots,x_T$, find the line through the origin with the smallest sum of squared <em>perpendicular</em> distances. Show that it is the first principal component, and use it to explain why reporting asset A in basis points and B in percent ruins a PCA.</p>`,
 String.raw`<p><b>Distance to a line.</b> Let the line have direction $v$ with $\|v\|=1$. The point on the line closest to $x$ is the projection $(v^\top x)v$. The projection and the leftover are at right angles, so Pythagoras gives $$\|x-(v^\top x)v\|^2=\|x\|^2-(v^\top x)^2$$</p><p><b>Add over all points.</b> $\sum\|x_t\|^2-\sum(v^\top x_t)^2$. The first sum does not depend on $v$. So the smallest total distance is the largest $\sum(v^\top x_t)^2$, which is $(T-1)$ times the sample variance in direction $v$. Smallest distance and largest variance are the same problem, and the answer is $v_1$.</p><p><b>Units.</b> One percent is 100 basis points. Reporting A in basis points multiplies its numbers by 100 and its variance by 10,000. In the example $\Sigma$ becomes $\begin{pmatrix}22500&112.5\\112.5&1\end{pmatrix}$, whose first component is $(1.000,\,0.005)$ with a share of 99.998%. PCA now reports that the market consists of asset A. Nothing in the world has changed, only a label.</p><p>Perpendicular distance mixes the units of all axes, so PCA is meaningful only if the units are comparable. A regression does not have this problem: change the units and the slope rescales accordingly. With standardised data the example gives eigenvalues $1\pm0.75$, a share of 87.5%, and loadings that are equal in size.</p>`]],
f:[['Principal components',String.raw`\Sigma v_i=\lambda_iv_i,\qquad v_i^\top v_i=1,\qquad\lambda_1\ge\lambda_2\ge\dots`,String.raw`$v_i$ is the direction, $\lambda_i$ the variance along it.`],
 ['Explained share',String.raw`\frac{\lambda_i}{\sum_j\lambda_j},\qquad\sum_j\lambda_j=\sum_j\operatorname{Var}(x_j)`,'The total variance does not change when the axes are rotated.'],
 ['Equal correlation',String.raw`\lambda_1=1+(n-1)\rho,\qquad\lambda_2=\dots=\lambda_n=1-\rho`,String.raw`For $n$ standardised variables. The first share tends to $\rho$.`],
 ['Largest eigenvalue of pure noise',String.raw`\lambda_+=\Big(1+\sqrt{\frac nT}\Big)^2`,String.raw`$n$ independent standardised series, $T$ observations. Smaller eigenvalues may be noise.`]],
read:[['pearson01','','Fourteen pages on the best line through a cloud of points, still easy to follow.'],['litterman91','','Level, slope and curvature in bond returns.'],['jolliffe','The first three chapters','The reference book, for every variation and pitfall.'],['mit1806','Lectures on symmetric matrices and the singular value decomposition','If the linear algebra above went too fast.']]});

Q.theory('bias-variance',{needs:['linear-regression','estimation','time-series'],
body:String.raw`
<h3>The question</h3>
<p>You try to predict next month’s return from a signal. A straight line explains a little. A parabola explains more. With twelve terms the curve runs through nearly every point and the backtest looks perfect. Then you trade it, and it loses. The model did not break. It had learned the noise, and noise does not repeat. How complicated may a model be, given the data you have? And how can you know <em>before</em> trading?</p>

<h3>Setting it up</h3>
<p>Assume there is a true relation $f$ and some noise that nobody can predict:</p>
$$y=f(x)+\varepsilon,\qquad E[\varepsilon]=0,\quad\operatorname{Var}(\varepsilon)=\sigma^2$$
<p>From a <b>training sample</b> of $n$ observations you fit a model $\hat f$. The important point: $\hat f$ depends on the sample, so it is random, exactly like the estimators in {{estimation}}. With another sample you would have obtained another curve. The grey curves in the chart are twelve of them.</p>
<p>Now a new observation arrives at some point $x$, with fresh noise that has nothing to do with the training sample. The <b>expected test error</b> at $x$ is $E\big[(y-\hat f(x))^2\big]$, averaged over the new noise and over all training samples you could have had.</p>

<h3>The decomposition, proved</h3>
<div class="thm"><p><b>Result.</b></p>$$E\big[(y-\hat f)^2\big]=\underbrace{\big(E[\hat f]-f\big)^2}_{\text{bias}^2}+\underbrace{\operatorname{Var}(\hat f)}_{\text{variance}}+\underbrace{\sigma^2}_{\text{noise}}$$</div>
<ol class="steps">
<li><p><b>Separate the new noise.</b> $y-\hat f=\varepsilon+(f-\hat f)$. Square it: $\varepsilon^2+2\varepsilon(f-\hat f)+(f-\hat f)^2$.</p></li>
<li><p><b>Average over the new noise.</b> It is independent of $\hat f$, because $\hat f$ was built from old data. So the average of the middle term is $2E[\varepsilon]\,E[f-\hat f]=0$, and the first term gives $\sigma^2$.</p></li>
<li><p><b>Split what is left.</b> $E[(\hat f-f)^2]$ is the mean squared error of an estimator $\hat f$ of the fixed number $f(x)$. In {{estimation}} we proved that this equals squared bias plus variance.</p></li></ol>
<p>Step 2 deserves attention. It fails on the training data. There the noise <em>is</em> inside $\hat f$, the middle term does not vanish, and the measured error is too small. That is the whole mathematics of overfitting.</p>
<ul>
<li><b>Bias</b> is the error of the average fit. A straight line cannot bend, so it misses the bend in every sample. More data do not cure it.</li>
<li><b>Variance</b> is the jumping of the fit from sample to sample. A flexible curve follows the noise of whichever sample it saw. More data do cure it.</li>
<li><b>Noise</b> is the floor. No model gets below it.</li></ul>
<p>More freedom lowers the bias and raises the variance. Their sum has a minimum somewhere in between, and that is the amber curve.</p>

<h3>Why the error on old data must be too good</h3>
<p>For least squares we can calculate the size of the illusion. Let the model have $p$ free parameters and suppose it is rich enough to have no bias. The fitted values are the projection $\hat y=Hy$ onto the plane of the regressors, as in {{linear-regression}}. A projection satisfies $H^\top H=H$, and its trace equals the dimension of the plane, $p$.</p>
<ol class="steps">
<li><p><b>How far the fit is from the truth.</b> $\hat y-f=H\varepsilon$, and $E\|H\varepsilon\|^2=\sigma^2\operatorname{tr}(H^\top H)=\sigma^2p$. The plane swallows $p$ of the $n$ dimensions of noise.</p></li>
<li><p><b>Error on old data.</b> The residuals are the rest of the noise, $(I-H)\varepsilon$, with expected squared length $\sigma^2(n-p)$. Per observation: $\sigma^2\big(1-\frac pn\big)$.</p></li>
<li><p><b>Error on new data</b> at the same points. Fresh noise $\sigma^2$ plus the wobble of the fit from step 1: $\sigma^2\big(1+\frac pn\big)$.</p></li></ol>
<div class="thm"><p><b>Result.</b> Every parameter improves the old error by $\frac{\sigma^2}{n}$ and worsens the new one by the same amount. The gap between backtest and reality is $\frac{2p}{n}\sigma^2$.</p></div>
<p>The ratio $\frac pn$ is what counts: parameters per observation. Ten parameters are nothing for a million data points and fatal for sixty months.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>The default chart:</b> 20 observations, noise $\sigma=0.8$, so the floor is $0.64$. These are exact expected values, computed from the true curve.</p>
<table><tr><th>Degree</th><th>Parameters</th><th>Bias²</th><th>Variance</th><th>Error on new data</th><th>Error on old data</th></tr>
<tr><td>0</td><td>1</td><td>1.206</td><td>0.032</td><td>1.88</td><td>1.80</td></tr>
<tr><td>1</td><td>2</td><td>0.370</td><td>0.062</td><td>1.07</td><td>0.98</td></tr>
<tr><td><b>3</b></td><td>4</td><td>0.008</td><td>0.117</td><td><b>0.77</b></td><td>0.52</td></tr>
<tr><td>6</td><td>7</td><td>0.000</td><td>0.200</td><td>0.84</td><td>0.42</td></tr>
<tr><td>12</td><td>13</td><td>0.000</td><td>0.537</td><td>1.18</td><td>0.22</td></tr></table>
<p>Check the row for degree 3 by adding: $0.008+0.117+0.640=0.765$. Check the formulas with $p=4$: old data $0.64(1-\frac4{20})=0.51$, new data $0.64(1+\frac4{20})=0.77$. Both agree with the table.</p>
<p>From degree 3 to degree 12 the backtest improves by more than half, from 0.52 to 0.22. Reality gets worse by half, from 0.77 to 1.18.</p></div>

<h3>Cross-validation: an honest estimate from your own data</h3>
<p>In real life you do not know $f$, so you cannot draw the amber curve. You can imitate new data by hiding some of the old.</p>
<ol class="steps">
<li><p>Cut the sample into $k$ parts, usually 5 or 10.</p></li>
<li><p>Fit the model on all parts except one, predict the part that was left out, and record the squared errors.</p></li>
<li><p>Repeat until every part has been left out once, and average.</p></li></ol>
<p>Every prediction is made by a model that has not seen the point, so step 2 of the proof is valid again. Do this for each degree and take the smallest error. With $k=n$ you leave out one point at a time. For least squares that needs only a single fit, because the left-out error equals $\frac{y_i-\hat y_i}{1-h_i}$, where $h_i$ is the [[leverage|leverage]] of the point. The number under the chart is computed this way.</p>

<h3>Why ordinary cross-validation leaks in finance</h3>
<p>The argument needs the hidden points to be independent of the visible ones. In a {{time-series|time series}} they are not.</p>
<ul>
<li><b>Overlapping targets.</b> If you predict the return over the next 20 days, the targets of Monday and Tuesday share 19 of their 20 days. Hide Tuesday, keep Monday, and the model has practically seen the answer.</li>
<li><b>Looking ahead.</b> A random split trains on 2024 to predict 2022. A trader could not have done that.</li>
<li><b>Slow signals.</b> A valuation ratio hardly changes from one day to the next. A flexible model can use it as a date stamp, recognise the neighbourhood, and copy the known outcome.</li></ul>
<p>The remedies respect the arrow of time. <b>Walk-forward</b>: train on the past, predict the next period, move the window, repeat. <b>Purging</b>: delete from the training set every observation whose target overlaps in time with the test period. <b>Embargo</b>: also leave out a short stretch after the test period, so that slow signals cannot carry information back. López de Prado treats all three in detail.</p>

<h3>Ridge regression: buy a little bias, sell a lot of variance</h3>
<p>Instead of dropping terms, one can keep them and hold them back. Ridge regression adds a price for large coefficients:</p>
$$\min_\beta\;\|y-X\beta\|^2+\lambda\|\beta\|^2,\qquad\lambda\ge0$$
<ol class="steps">
<li><p><b>Differentiate.</b> The gradient is $-2X^\top(y-X\beta)+2\lambda\beta$.</p></li>
<li><p><b>Set it to zero and collect terms.</b> $X^\top X\beta+\lambda\beta=X^\top y$, so $$\hat\beta_\lambda=(X^\top X+\lambda I)^{-1}X^\top y$$</p></li>
<li><p><b>Why the inverse always exists.</b> For any $v\ne0$, $v^\top(X^\top X+\lambda I)v=\|Xv\|^2+\lambda\|v\|^2>0$. Even with more signals than months, where least squares has no unique answer, ridge has one.</p></li></ol>
<p>With one centred regressor and $S=\sum x_i^2$ this reads $\hat\beta_\lambda=\frac{S}{S+\lambda}\hat\beta$. The least squares slope is multiplied by a number below 1. It is <b>shrunk</b>.</p>
<div class="thm"><p><b>Result.</b> There is always a $\lambda>0$ with a smaller mean squared error than least squares. With one regressor the best is $\lambda^*=\sigma^2/\beta^2$.</p></div>
<ol class="steps">
<li><p><b>Bias.</b> $E[\hat\beta_\lambda]-\beta=\frac{S}{S+\lambda}\beta-\beta=-\frac{\lambda}{S+\lambda}\beta$.</p></li>
<li><p><b>Variance.</b> Least squares has variance $\frac{\sigma^2}{S}$, so $\operatorname{Var}(\hat\beta_\lambda)=\frac{S^2}{(S+\lambda)^2}\cdot\frac{\sigma^2}{S}=\frac{S\sigma^2}{(S+\lambda)^2}$.</p></li>
<li><p><b>Add and differentiate.</b> $\text{MSE}(\lambda)=\frac{\lambda^2\beta^2+S\sigma^2}{(S+\lambda)^2}$. The quotient rule gives a derivative with the sign of $\lambda\beta^2-\sigma^2$. At $\lambda=0$ it is negative, so a little shrinkage always helps. It reaches zero at $\lambda=\sigma^2/\beta^2$.</p></li></ol>
<p><b>In words:</b> shrink more when the noise is large and the true effect is small. That describes return forecasting exactly. In practice $\beta$ is unknown and $\lambda$ is chosen by (walk-forward) cross-validation. Ridge can also be read as Bayesian: it is the best estimate for someone whose prior opinion says that coefficients are probably close to zero. The same idea appears as shrinkage of covariance matrices and in {{black-litterman}}.</p>
<p>Coefficients can only be punished fairly if the variables are on the same scale, so standardise them first, and never shrink the intercept.</p>

<h3>The traps</h3>
<div class="trap"><p><b>Common mistake.</b> Using the test set more than once. If you look at the result, change the model and test again, the test set has become training data. After fifty rounds the best test result is a lucky one, for the reason given in {{confidence-and-tests}}. {{backtest-overfitting}} shows how quickly this happens.</p></div>
<div class="trap"><p><b>Common mistake.</b> Counting only the parameters in the final formula. The choice of the signal, the period, the threshold and the universe of stocks are parameters too. They were fitted by a human being instead of an algorithm, and the data were used up in the same way.</p></div>`,
ex:[
[String.raw`<p>Model A has a squared bias of 0.50 and a variance of 0.10. Model B has 0.10 and 0.60. The noise variance is 1. Which one predicts better? You then collect four times as much data, and variance falls in proportion to $\frac1n$. Which one is better now?</p>`,
 String.raw`<p><b>Now.</b> A: $0.50+0.10+1=1.60$. B: $0.10+0.60+1=1.70$. The simple model wins.</p><p><b>With four times the data.</b> Bias does not change, variance is divided by 4. A: $0.50+0.025+1=1.525$. B: $0.10+0.15+1=1.25$. Now the flexible model wins by a wide margin.</p><p>There is no best model as such, only a best model for a given amount of data. This is why methods that shine with millions of images disappoint with 300 months of returns.</p>`],
[String.raw`<p>You regress 60 monthly returns on 12 signals that are pure random numbers. Which $R^2$ should you expect? Use the idea that noise is spread evenly over all dimensions.</p>`,
 String.raw`<p>After subtracting the average, the vector of returns lives in a space of $60-1=59$ dimensions. The 12 random signals span a flat piece with 12 of these dimensions. Noise has no preferred direction, so on average the share of its squared length that falls into the piece is $$E[R^2]=\frac{12}{59}=20.3\%$$</p><p>One fifth of the variation is “explained” by random numbers. A researcher who reports $R^2=20\%$ with 12 signals and 60 months has found exactly nothing.</p><p>With $p$ useless regressors the rule is $\frac{p}{n-1}$. Always compare an $R^2$ with this number first. The adjusted $R^2$ in software does the subtraction for you.</p>`],
[String.raw`<p>A signal has a true slope of $\beta=0.1$. The noise of monthly returns is $\sigma=4$ and $S=\sum x_i^2=60$. Compute the mean squared error of the least squares slope, the best ridge penalty, the shrinkage factor, and the mean squared error of ridge. Interpret.</p>`,
 String.raw`<p><b>Least squares.</b> No bias, variance $\frac{\sigma^2}{S}=\frac{16}{60}=0.267$. The typical error is $\sqrt{0.267}=0.52$, five times the size of the slope we want to know.</p><p><b>Best penalty.</b> $\lambda^*=\frac{\sigma^2}{\beta^2}=\frac{16}{0.01}=1600$. The factor is $\frac{S}{S+\lambda}=\frac{60}{1660}=0.036$.</p><p><b>Ridge.</b> Put $\lambda^*$ into the formula: $\text{MSE}=\frac{\beta^2\sigma^2}{\sigma^2+S\beta^2}=\frac{0.01\times16}{16+0.6}=0.0096$. The typical error is $0.098$.</p><p>The error has fallen by a factor of 28, and the method was to throw away 96% of the estimate. That sounds absurd until you compare with the simplest alternative: always answering “the slope is zero” has an error of $\beta^2=0.0100$. The data contain almost no information about this slope, and the best estimate says so by staying close to zero. The estimate from least squares is mostly noise with a confident face.</p>`],
[String.raw`<p>You predict 20-day returns from daily data and use 5-fold cross-validation with randomly chosen days. (a) For a hidden day, what is the probability that at least one of its two neighbouring days is in the training set? (b) What share of its target does such a neighbour already contain? (c) How would you repair the test?</p>`,
 String.raw`<p><b>(a)</b> Each neighbour is in the same hidden fifth with probability about $0.2$. Both are hidden with probability $0.2^2=0.04$. So with probability 96% at least one neighbour is visible to the model.</p><p><b>(b)</b> The 20-day returns of two consecutive days share 19 of 20 days. The correlation between them is $\frac{19}{20}=0.95$ for independent daily returns. The model can read the answer next door.</p><p><b>(c)</b> Use one continuous block of time as the test set, train only on data before it, and purge the last 20 days before the block, because their targets reach into it. If you also train on later data, leave a gap after the block as well.</p><p>A tell-tale sign of this leak is a flexible model that looks brilliant in random cross-validation and falls to nothing in a walk-forward test.</p>`],
[String.raw`<p><b>Harder.</b> You average the forecasts of $m$ models. Each has a squared bias of 0.10 (the same bias) and a variance of 0.60, and the correlation between any two forecasts is $\rho=0.5$. Derive the error of the average, evaluate it for $m=10$, and compare with a law from another part of this book.</p>`,
 String.raw`<p><b>Bias.</b> The average of forecasts with the same bias has that bias. It stays at $0.10$.</p><p><b>Variance.</b> With variance $v$ each and covariance $\rho v$ between any two, $$\operatorname{Var}\Big(\frac1m\sum_{i=1}^m\hat f_i\Big)=\frac{1}{m^2}\big(mv+m(m-1)\rho v\big)=\rho v+\frac{(1-\rho)v}{m}$$ The first term in the bracket collects the $m$ variances, the second the $m(m-1)$ covariances.</p><p><b>Numbers.</b> For $m=10$: $0.5\times0.6+\frac{0.5\times0.6}{10}=0.33$. The error above the noise falls from $0.70$ to $0.43$. With infinitely many models it would be $0.40$.</p><p><b>Interpretation.</b> This is the formula of {{diversification}} with models in place of stocks. The part that is specific to each model averages out, the shared part remains. It explains why averages of many mediocre forecasts are hard to beat, and why random forests work: they grow many trees and take care to make them as <em>different</em> as possible, which lowers $\rho$. Averaging never repairs a common bias.</p>`]],
f:[['Expected error on new data',String.raw`E[(y-\hat f)^2]=\big(E[\hat f]-f\big)^2+\operatorname{Var}(\hat f)+\sigma^2`,'Squared bias plus variance plus irreducible noise.'],
 ['Optimism of a fitted model',String.raw`\text{old data: }\sigma^2\Big(1-\frac pn\Big),\qquad\text{new data: }\sigma^2\Big(1+\frac pn\Big)`,String.raw`Least squares with $p$ parameters, $n$ observations and no bias.`],
 ['R² of pure noise',String.raw`E[R^2]=\frac{p}{n-1}`,String.raw`$p$ useless regressors plus an intercept.`],
 ['Ridge regression',String.raw`\hat\beta_\lambda=(X^\top X+\lambda I)^{-1}X^\top y`,String.raw`One regressor: least squares times $\frac{S}{S+\lambda}$ with $S=\sum x_i^2$. Best penalty $\sigma^2/\beta^2$.`],
 ['Average of m correlated forecasts',String.raw`\rho v+\frac{(1-\rho)v}{m}`,String.raw`$v$ is the variance of one forecast, $\rho$ the correlation between two.`]],
read:[['isl','The chapters on statistical learning, resampling methods and regularisation','The standard first treatment, with many pictures.'],['esl','The chapter on model assessment and selection','The same subject with full derivations.'],['lopez','The chapter on cross-validation in finance','Purging, embargo and why financial data need them.'],['hoerl','','The paper that introduced ridge regression and proved that some shrinkage always helps.']]});
