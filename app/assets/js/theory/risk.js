/* Theory for part 7. Format explained in docs/AUTHORING.md. Inside String.raw a backslash is a backslash: write \frac, not \\frac. */
/* Sources used only in this part. Each was confirmed in OpenAlex or on the publisher's page. */
Object.assign(Q.lib,{
 lo02:{a:'Lo',y:2002,t:'The Statistics of Sharpe Ratios',p:'Financial Analysts Journal 58(4), 36–52',k:'paper'},
 roll:{a:'Roll',y:1977,t:'A critique of the asset pricing theory’s tests Part I: On past and potential testability of the theory',p:'Journal of Financial Economics 4(2), 129–176',k:'paper'},
 ross:{a:'Ross',y:1976,t:'The arbitrage theory of capital asset pricing',p:'Journal of Economic Theory 13(3), 341–360',k:'paper'},
 famamacbeth:{a:'Fama and MacBeth',y:1973,t:'Risk, Return, and Equilibrium: Empirical Tests',p:'Journal of Political Economy 81(3), 607–636',k:'paper'},
 ff92:{a:'Fama and French',y:1992,t:'The Cross-Section of Expected Stock Returns',p:'Journal of Finance 47(2), 427–465',k:'paper'},
 bjs:{a:'Black, Jensen and Scholes',y:1972,t:'The Capital Asset Pricing Model: Some Empirical Tests',p:'in Studies in the Theory of Capital Markets, Praeger',k:'paper'},
 black72:{a:'Black',y:1972,t:'Capital Market Equilibrium with Restricted Borrowing',p:'Journal of Business 45(3), 444–455',k:'paper'},
 bab:{a:'Frazzini and Pedersen',y:2014,t:'Betting against beta',p:'Journal of Financial Economics 111(1), 1–25',k:'paper'},
 hlz:{a:'Harvey, Liu and Zhu',y:2016,t:'… and the Cross-Section of Expected Returns',p:'Review of Financial Studies 29(1), 5–68',k:'paper'},
 helitterman:{a:'He and Litterman',y:1999,t:'The Intuition Behind Black-Litterman Model Portfolios',p:'Goldman Sachs, SSRN 334304',k:'paper'},
 michaud:{a:'Michaud',y:1989,t:'The Markowitz Optimization Enigma: Is ‘Optimized’ Optimal?',p:'Financial Analysts Journal 45(1), 31–42',k:'paper'},
 demiguel:{a:'DeMiguel, Garlappi and Uppal',y:2009,t:'Optimal Versus Naive Diversification: How Inefficient is the 1/N Portfolio Strategy?',p:'Review of Financial Studies 22(5), 1915–1953',k:'paper'},
 merton80:{a:'Merton',y:1980,t:'On estimating the expected return on the market: An exploratory investigation',p:'Journal of Financial Economics 8(4), 323–361',k:'paper'},
 choueifaty:{a:'Choueifaty and Coignard',y:2008,t:'Toward Maximum Diversification',p:'Journal of Portfolio Management 35(1), 40–51',k:'paper'},
 longin:{a:'Longin and Solnik',y:2001,t:'Extreme Correlation of International Equity Markets',p:'Journal of Finance 56(2), 649–676',k:'paper'},
 asness:{a:'Asness, Frazzini and Pedersen',y:2012,t:'Leverage Aversion and Risk Parity',p:'Financial Analysts Journal 68(1), 47–59',k:'paper'},
 goetzmann:{a:'Goetzmann, Ingersoll, Spiegel and Welch',y:2007,t:'Portfolio Performance Manipulation and Manipulation-proof Performance Measures',p:'Review of Financial Studies 20(5), 1503–1546',k:'paper'},
 kupiec:{a:'Kupiec',y:1995,t:'Techniques for Verifying the Accuracy of Risk Measurement Models',p:'Journal of Derivatives 3(2), 73–84',k:'paper'},
 acerbi:{a:'Acerbi and Tasche',y:2002,t:'On the coherence of expected shortfall',p:'Journal of Banking and Finance 26(7), 1487–1503',k:'paper'},
 sklar:{a:'Sklar',y:1959,t:'Fonctions de répartition à n dimensions et leurs marges',p:'Publications de l’Institut de Statistique de l’Université de Paris 8, 229–231',k:'paper'},
 embrechts02:{a:'Embrechts, McNeil and Straumann',y:2002,t:'Correlation and Dependence in Risk Management: Properties and Pitfalls',p:'in Risk Management: Value at Risk and Beyond, Cambridge University Press',k:'paper'},
 demarta:{a:'Demarta and McNeil',y:2005,t:'The t Copula and Related Copulas',p:'International Statistical Review 73(1), 111–129',k:'paper'},
 donnelly:{a:'Donnelly and Embrechts',y:2010,t:'The Devil is in the Tails: Actuarial Mathematics and the Subprime Mortgage Crisis',p:'ASTIN Bulletin 40(1), 1–33',k:'paper'},
 vasicek02:{a:'Vasicek',y:2002,t:'Loan portfolio value',p:'Risk, December 2002',k:'paper'}
});
Q.theory('kelly-criterion',{needs:['derivatives','random-variables','law-of-large-numbers'],
body:String.raw`
<h3>The question</h3>
<p>You have found a bet with an edge. Say a coin that lands heads 60% of the time and pays even money. Nobody disputes that you should play. The question is how much of your money to put on each flip, when you can play again and again and your winnings carry over to the next round.</p>
<p>Two obvious answers are both wrong. If you bet everything to maximise the average result, one tails ends the game, and in a long game a tails is certain to come. If you bet a token amount to stay safe, your edge earns almost nothing. Somewhere between lies the best size, and it can be calculated.</p>

<h3>Money that multiplies</h3>
<p>Let $W_0$ be your starting money. In every round you stake the same fraction $f$ of what you have at that moment, with $0\le f<1$. With probability $p$ you win $b$ for every 1 staked, and with probability $q=1-p$ you lose the stake.</p>
<ul><li>After a win your money is multiplied by $1+bf$.</li><li>After a loss it is multiplied by $1-f$.</li></ul>
<p>Money moves by multiplication here, never by addition. That single fact drives everything below. Stake half of your money on the 60% coin, win once and lose once: $100\times1.5\times0.5=75$. One win and one loss do not cancel. After $n$ rounds with $K$ wins,</p>
$$W_n=W_0\,(1+bf)^{K}\,(1-f)^{\,n-K}$$
<p>The order of wins and losses has disappeared: only how many wins you had matters.</p>

<div class="def"><p><b>Definition: growth rate.</b> The growth rate per round is the number $G$ for which $W_n=W_0e^{nG}$. Solving for it gives $G=\frac1n\ln\frac{W_n}{W_0}$. It is the continuously compounded return per bet, explained in {{exponentials-and-logs}}.</p></div>

<h3>Why the logarithm appears</h3>
<p>The logarithm is often presented as a taste for safety. It needs no such assumption. Take logs of the formula above and divide by $n$:</p>
$$\frac1n\ln\frac{W_n}{W_0}=\frac Kn\ln(1+bf)+\Big(1-\frac Kn\Big)\ln(1-f)$$
<p>By the {{law-of-large-numbers|law of large numbers}} the share of wins $K/n$ settles at $p$. So the growth rate you actually experience settles at a fixed number that depends only on your choice of $f$:</p>
$$g(f)=p\,\ln(1+bf)+q\,\ln(1-f)$$
<p>This is not an average over imaginary players. It is what happens to one player, almost surely, in a long game. If $g(f_1)>g(f_2)$, the player who uses $f_1$ ends up ahead of the player who uses $f_2$ by a factor of about $e^{n(g(f_1)-g(f_2))}$, which grows without limit.</p>

<h3>Finding the best fraction</h3>
<div class="thm"><p><b>Result: the Kelly fraction.</b> If the bet has an edge, meaning $bp-q>0$, then $g$ has exactly one maximum, at</p>
$$f^*=\frac{bp-q}{b}=p-\frac{1-p}{b}$$
<p>If there is no edge, the best bet is zero.</p></div>
<ol class="steps">
<li><p><b>Differentiate.</b> The derivative of $\ln(1+bf)$ is $\frac{b}{1+bf}$ by the chain rule, and that of $\ln(1-f)$ is $\frac{-1}{1-f}$. So $$g'(f)=\frac{pb}{1+bf}-\frac{q}{1-f}$$</p></li>
<li><p><b>Look at the start.</b> At $f=0$ this is $g'(0)=pb-q$, the expected profit per unit staked. If it is positive, a small bet beats no bet. If it is zero or negative, the best you can do is stay out.</p></li>
<li><p><b>Set the derivative to zero.</b> $\frac{pb}{1+bf}=\frac{q}{1-f}$. Both denominators are positive, so we may cross-multiply: $$pb(1-f)=q(1+bf)$$ $$pb-q=bf(p+q)$$ Because $p+q=1$ the right side is simply $bf$, and dividing by $b$ gives $f^*=\frac{pb-q}{b}$.</p></li>
<li><p><b>Check that it is a maximum.</b> The second derivative is $$g''(f)=-\frac{pb^2}{(1+bf)^2}-\frac{q}{(1-f)^2}$$ Both terms are negative for every $f$. The curve bends downward everywhere, so the only flat point is the top. This is the hill you see on the chart.</p></li>
</ol>
<p>In words: <b>stake your edge divided by the odds</b>. For an even-money bet, $b=1$ and the formula collapses to $f^*=p-q=2p-1$.</p>
<div class="eg"><p><b>The 60% coin.</b> Even money, so $b=1$, $p=0.6$, $q=0.4$. These are the defaults of the chart above.</p>
<p>Kelly: $f^*=0.6-0.4=0.20$. Growth at that size: $g(0.2)=0.6\ln1.2+0.4\ln0.8=0.6(0.18232)+0.4(-0.22314)=0.10939-0.08926=0.02014$ per bet.</p>
<p>After 200 bets the typical player has $e^{200\times0.02014}=e^{4.03}\approx56$ times the starting money.</p></div>

<h3>Why betting too much is worse than betting too little</h3>
<p>In practice nobody hits the top of the hill exactly, so its shape on both sides matters. Expand $g$ around zero with a {{taylor-series|Taylor series}}, using $\ln(1+x)\approx x-\frac{x^2}{2}$. Write $m=pb-q$ for the expected profit per unit staked and $s^2=pb^2+q$ for its mean square:</p>
$$g(f)\approx mf-\tfrac12 s^2f^2$$
<p>This is a parabola through zero with its top at $f=m/s^2$ and its second root at exactly twice that. Three practical facts follow.</p>
<ul>
<li><b>Half Kelly keeps three quarters of the growth.</b> Put $f=\frac12\frac{m}{s^2}$ into the parabola: $\frac{m^2}{2s^2}-\frac{m^2}{8s^2}=\frac34\cdot\frac{m^2}{2s^2}$. You give up 25% of the growth and cut the swings in half.</li>
<li><b>Double Kelly has zero growth.</b> All the risk, none of the reward.</li>
<li><b>Beyond double Kelly you lose money for certain</b> in the long run, although every single bet is in your favour.</li>
</ul>
<div class="eg"><p><b>The same coin at other sizes.</b></p>
<table><tr><th>Fraction</th><th>Growth per bet</th><th>Typical money after 200 bets</th></tr>
<tr><td>10% (half Kelly)</td><td>$0.6\ln1.1+0.4\ln0.9=0.01504$</td><td>$e^{3.01}\approx20$ times</td></tr>
<tr><td>20% (Kelly)</td><td>$0.02014$</td><td>$56$ times</td></tr>
<tr><td>40% (double)</td><td>$0.6\ln1.4+0.4\ln0.6=-0.00245$</td><td>$e^{-0.49}\approx0.6$ times</td></tr>
<tr><td>50%</td><td>$0.6\ln1.5+0.4\ln0.5=-0.03398$</td><td>$e^{-6.8}\approx0.001$ times</td></tr></table>
<p>The average player at 50% has $(1+0.2\times0.5)^{200}=1.1^{200}\approx1.9\times10^{8}$ times the money. The average is enormous and the typical player is broke. A handful of impossibly lucky runs carry the whole average, which is why the average is the wrong target when bets compound.</p></div>
<p><b>From coins to investments.</b> For a continuous investment with excess return $\mu-r$ and volatility $\sigma$ the same argument gives $g(f)=r+f(\mu-r)-\frac12f^2\sigma^2$, now exact, and therefore $f^*=\frac{\mu-r}{\sigma^2}$. The term $\frac12f^2\sigma^2$ is the volatility drag of {{geometric-brownian-motion}}.</p>

<h3>How it is used, and where it goes wrong</h3>
<p>Professionals treat Kelly as a ceiling and normally stake between a quarter and a half of it. In the language of {{utility}}, half Kelly is the choice of an investor with risk aversion 2. There are two reasons for the caution.</p>
<p><b>The edge is an estimate.</b> If you believe $p=0.60$ but the truth is $0.55$, the right fraction is 10% and you are betting 20%, which is double Kelly and earns nothing. Errors are not symmetric: the hill is much steeper on the right.</p>
<p><b>The ride is rough.</b> With continuous betting at full Kelly, the chance of ever falling to a fraction $x$ of the starting money is exactly $x$. So there is a 50% chance of being halved at some point. At half Kelly that chance drops to $x^3$, or 12.5%. Thorp derives both.</p>
<div class="trap"><p><b>Common mistake.</b> Reading Kelly as “the bet that maximises expected money”. That bet is always everything you have. Kelly maximises the expected <em>logarithm</em>, which is the long-run growth rate, and that is a different goal with a different answer.</p></div>
<div class="trap"><p><b>Common mistake.</b> Applying the one-bet formula to several bets that run at the same time. If two positions are correlated they are partly the same bet, and their fractions have to be found together. For many assets the rule becomes $f^*=\Sigma^{-1}(\mu-r)$, which is the best-Sharpe portfolio of {{efficient-frontier}} scaled to the right size.</p></div>

<h3>How much to stake</h3>
<p>Stake a fixed fraction, because winnings carry over and money multiplies. In a long game the share of wins settles, so each fraction has one growth rate, and the best fraction is the edge divided by the odds. For the 60% coin that is 20% of your money on each flip, which turns 1 into about 56 over 200 flips for the typical player. At twice that size the growth is gone, and beyond it the money melts away although the odds are in your favour. Since the edge is never known exactly, stay on the left of the top: half the stake keeps three quarters of the growth.</p>`,
ex:[
[String.raw`<p>A bet pays 3 for every 1 staked and wins 30% of the time. Is there an edge? What is the Kelly fraction?</p>`,
 String.raw`<p>The expected profit per unit staked is $pb-q=0.3\times3-0.7=0.2$. It is positive, so there is an edge of 20% of the stake.</p><p>Kelly divides that edge by the odds: $f^*=\frac{0.2}{3}=0.0667$, about 6.7% of your money.</p><p>Compare this with the 60% even-money coin. That bet also has an edge of $0.6-0.4=0.2$ per unit staked, yet its Kelly fraction is 20%. The edge is the same but this bet loses 70% of the time, so it is far more volatile, and the volatile bet deserves the smaller stake.</p>`],
[String.raw`<p>You use $f=2f^*$ on the even-money 60% coin because you are impatient. Show with exact numbers what happens to the median player over 1,000 bets, and explain why the parabola predicted almost zero while the exact answer is a clear loss.</p>`,
 String.raw`<p>Here $2f^*=0.4$ and the exact growth is $g(0.4)=0.6\ln1.4+0.4\ln0.6$. Since $\ln1.4=0.33647$ and $\ln0.6=-0.51083$, this is $0.20188-0.20433=-0.00245$ per bet.</p><p>Over 1,000 bets the median player is multiplied by $e^{-2.45}\approx0.086$, so about 91% of the money is gone.</p><p>The parabola keeps only the first two terms of the logarithm. The next term is $\frac{x^3}{3}$ for each outcome, and its average here is $\frac13f^3(p-q)=\frac13(0.064)(0.2)=0.0043$, which is positive, while the fourth-order term is $-\frac14f^4=-0.0064$. Together with the smaller higher terms the net is about $-0.0024$. Small per bet, but multiplied by 1,000 it is large. Approximations that are harmless for one step can be decisive in the exponent.</p>`],
[String.raw`<p>A stock index has an expected return of 7%, volatility of 16%, and cash pays 3%. What leverage does Kelly suggest? A cautious estimate puts the expected return at 5% instead. What does it suggest then, and what would you conclude?</p>`,
 String.raw`<p>For a continuous investment $f^*=\frac{\mu-r}{\sigma^2}$. With the first estimate $f^*=\frac{0.07-0.03}{0.16^2}=\frac{0.04}{0.0256}=1.56$. Kelly says to borrow and hold 156% of your wealth in the index.</p><p>With the cautious estimate $f^*=\frac{0.02}{0.0256}=0.78$, so hold 78% and keep the rest in cash.</p><p>The two answers sit on opposite sides of “fully invested”, although the inputs differ by only 2 percentage points a year. How precisely can we know that number? The standard error of an average yearly return after 50 years of data is $\frac{16\%}{\sqrt{50}}=2.3$ points, so even half a century of data cannot tell the two cases apart.</p><p>If you bet 1.56 and the truth is 0.78, you are at exactly double Kelly, where the extra growth over cash is zero. If you bet 0.78 and the truth is 1.56, you are at half Kelly and still collect three quarters of the possible growth. The sensible conclusion is to lean towards the smaller number. That is the whole argument for fractional Kelly.</p>`],
[String.raw`<p><b>Harder.</b> Show that with the continuous version $g(f)=f m-\frac12f^2\sigma^2$, where $m=\mu-r$, the growth at Kelly equals half the squared Sharpe ratio. Use it to say how fast a strategy with Sharpe ratio 1 can compound above cash.</p>`,
 String.raw`<p>Insert $f^*=\frac{m}{\sigma^2}$: $$g(f^*)=\frac{m}{\sigma^2}m-\frac12\frac{m^2}{\sigma^4}\sigma^2=\frac{m^2}{\sigma^2}-\frac{m^2}{2\sigma^2}=\frac12\Big(\frac m\sigma\Big)^2=\frac{S^2}{2}$$</p><p>So the best possible growth depends on the strategy only through its Sharpe ratio $S=m/\sigma$. This is the deep reason why the Sharpe ratio is the right way to compare strategies you can scale up or down.</p><p>With $S=1$ the maximum growth above cash is $\frac12=50\%$ per year, continuously compounded. The price is a volatility of $f^*\sigma=\frac m\sigma=S=100\%$ a year. Half Kelly gives 37.5% growth with 50% volatility, and even that is more than most investors could live with. Both figures assume the Sharpe ratio is known exactly and never decays, which is never true.</p>`]],
f:[['Kelly fraction',String.raw`f^*=\frac{bp-q}{b}`,String.raw`Win $b$ per 1 staked with probability $p$, lose the stake with probability $q=1-p$. Edge divided by odds.`],
 ['Long-run growth of a repeated bet',String.raw`g(f)=p\ln(1+bf)+q\ln(1-f)`,'Growth of log wealth per bet when a fixed fraction is staked.'],
 ['Kelly for an investment',String.raw`f^*=\frac{\mu-r}{\sigma^2},\qquad g(f^*)=r+\tfrac12S^2`,String.raw`$S=(\mu-r)/\sigma$ is the Sharpe ratio. For several assets: $f^*=\Sigma^{-1}(\mu-r\mathbf 1)$.`]],
read:[['kelly','','The original seven-page argument, written about noisy telephone lines and gamblers.'],['thorp','Sections on coin tossing, practitioner formulas and Wall Street','Proofs of the drawdown probabilities used above, and how a professional really applies the rule.'],['luenberger','Chapter on optimal portfolio growth','A textbook version with many assets.'],['mit18s096','Lecture on portfolio theory','For the link with mean-variance portfolios.']]});

Q.theory('diversification',{needs:['joint-and-correlation','law-of-large-numbers','vectors-and-matrices'],
body:String.raw`
<h3>The question</h3>
<p>Every saver has heard that eggs belong in several baskets. The advice hides three questions that matter much more than the slogan. Why does mixing lower risk at all, when each part is as risky as before? How much does it lower it? And why does it stop working after a while, so that a portfolio of five hundred stocks can still lose half its value?</p>
<p>All three answers come out of one formula, the variance of a sum.</p>

<h3>Returns average, risks do not</h3>
<p>You hold $n$ assets. Asset $i$ has return $R_i$ over the coming year, with standard deviation $\sigma_i$, and receives the share $w_i$ of your money, so that $w_1+\dots+w_n=1$. The return of the portfolio is the weighted average of the parts, $R_p=\sum_i w_iR_i$. From {{joint-and-correlation}} we know how a variance behaves under a sum: every pair contributes its covariance.</p>
$$\sigma_p^2=\sum_{i=1}^n\sum_{j=1}^n w_iw_j\,\rho_{ij}\,\sigma_i\sigma_j$$
<p>Here $\rho_{ij}$ is the [[corr|correlation]] between assets $i$ and $j$, and $\rho_{ii}=1$. The return is a plain average. The risk is not, and the gap between the two is what we are about to measure.</p>

<h3>Two assets: what mixing saves</h3>
<p>The smallest case already shows the gap. Put $w$ in asset 1 and $1-w$ in asset 2. The double sum has four terms, two of them equal:</p>
$$\sigma_p^2=w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\,\sigma_1\sigma_2$$
<p>Now compare it with the square of the <em>average</em> volatility, $\bar\sigma=w\sigma_1+(1-w)\sigma_2$. Expanding $\bar\sigma^2$ gives the same three terms with 1 in place of $\rho$. Subtract:</p>
<div class="thm"><p><b>Result: what mixing saves.</b></p>
$$\sigma_p^2=\bar\sigma^2-2w(1-w)(1-\rho)\,\sigma_1\sigma_2$$
<p>For long positions the last term is never negative, so the portfolio is never riskier than the average of its parts. The saving is zero only when $\rho=1$.</p></div>
<p>Take two stocks with a volatility of 35% each and a correlation of 0.3, half the money in each. The average variance is $0.35^2=0.1225$. Mixing saves $2\times\frac14\times0.7\times0.1225=0.0429$ and leaves $0.0796$, a volatility of 28.2%. The expected return is still the plain average.</p>
<p>How much is saved depends on the correlation alone. Three cases:</p>
<ul>
<li><b>$\rho=1$.</b> The two assets are the same bet in different sizes. Nothing is saved.</li>
<li><b>$\rho=0$.</b> A bad year for one says nothing about the other, so bad years are partly cancelled by ordinary ones.</li>
<li><b>$\rho=-1$.</b> Then $\sigma_p=|w\sigma_1-(1-w)\sigma_2|$, which is zero at $w=\frac{\sigma_2}{\sigma_1+\sigma_2}$. Two risky assets make one riskless asset.</li>
</ul>
<p><b>The mix with the least risk.</b> The variance is a parabola in $w$ that opens upwards, so we set its derivative to zero:</p>
<ol class="steps">
<li><p><b>Differentiate.</b> $\frac{d\sigma_p^2}{dw}=2w\sigma_1^2-2(1-w)\sigma_2^2+2(1-2w)\rho\sigma_1\sigma_2$.</p></li>
<li><p><b>Set it to zero and collect the terms with $w$.</b> $w\,(\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2)=\sigma_2^2-\rho\sigma_1\sigma_2$.</p></li>
<li><p><b>Divide.</b> The bracket is $\operatorname{Var}(R_1-R_2)$, which is positive unless the assets are identical, so this is allowed: $$w^*=\frac{\sigma_2^2-\rho\,\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\,\sigma_1\sigma_2}$$</p></li>
</ol>
<p>When asset 2 is the riskier one, $w^*$ is below 1 exactly when $\rho<\sigma_1/\sigma_2$. This is worth pausing on. Adding a <em>riskier</em> asset lowers the risk of the whole as long as its correlation is below the ratio of the two volatilities.</p>

<h3>Many assets: the equal-weight formula</h3>
<p>If two stocks save this much, perhaps enough of them remove all risk. Give each of $n$ stocks the weight $\frac1n$. The double sum has $n^2$ terms, all multiplied by $\frac1{n^2}$. Sort them into two kinds.</p>
<ol class="steps">
<li><p><b>The diagonal.</b> There are $n$ terms with $i=j$, the variances. Together they give $\frac{1}{n^2}\cdot n\cdot\overline{\text{var}}=\frac1n\,\overline{\text{var}}$, where $\overline{\text{var}}$ is the average variance.</p></li>
<li><p><b>Everything else.</b> There are $n(n-1)$ terms with $i\ne j$, the covariances. They give $\frac{n(n-1)}{n^2}\,\overline{\text{cov}}=\big(1-\frac1n\big)\overline{\text{cov}}$.</p></li>
<li><p><b>Add.</b> No assumption was needed so far, and the result holds for any collection of assets: $$\sigma_p^2=\frac1n\,\overline{\text{var}}+\Big(1-\frac1n\Big)\overline{\text{cov}}$$</p></li>
<li><p><b>Specialise.</b> If all volatilities equal $\sigma$ and all correlations equal $\rho$, then $\overline{\text{var}}=\sigma^2$ and $\overline{\text{cov}}=\rho\sigma^2$: $$\sigma_p^2=\frac{\sigma^2}{n}+\Big(1-\frac1n\Big)\rho\,\sigma^2$$ This is the white curve on the chart.</p></li>
</ol>
<p>Let $n$ grow. The first part dies like $\frac1n$. The second approaches $\rho\sigma^2$ and stays. <b>In a large portfolio the individual variances have disappeared and only the average covariance is left.</b> The floor on the chart is $\sigma\sqrt\rho$.</p>

<div class="eg"><p><b>Twenty stocks.</b> The chart starts with $n=20$, $\sigma=35\%$ and $\rho=0.3$.</p>
<p>First part: $\frac{0.35^2}{20}=\frac{0.1225}{20}=0.006125$. Second part: $0.95\times0.3\times0.1225=0.034913$. Sum: $0.041038$, so $\sigma_p=\sqrt{0.041038}=20.3\%$.</p>
<p>The floor is $0.35\sqrt{0.3}=19.2\%$. Going from 1 stock to 20 took the volatility from 35% to 20.3%. Going from 20 to infinitely many would take off only one more point.</p>
<table><tr><th>Stocks</th><th>1</th><th>2</th><th>5</th><th>10</th><th>20</th><th>50</th><th>100</th><th>200</th></tr>
<tr><td>Volatility</td><td>35.0%</td><td>28.2%</td><td>23.2%</td><td>21.3%</td><td>20.3%</td><td>19.6%</td><td>19.4%</td><td>19.3%</td></tr></table></div>

<h3>Why there is a floor</h3>
<p>The formula says that the covariances stay. To see what they are, build returns with correlation $\rho$ from independent pieces. Let $M$ be a shock that hits everybody and $\varepsilon_i$ a shock that hits company $i$ only, all independent with mean 0 and variance 1. Set</p>
$$R_i=\sigma\sqrt{\rho}\;M+\sigma\sqrt{1-\rho}\;\varepsilon_i$$
<p>Each $R_i$ has variance $\sigma^2\rho+\sigma^2(1-\rho)=\sigma^2$, and two of them share only the first piece, so their covariance is $\rho\sigma^2$. Exactly our setting. Now average over $n$ stocks:</p>
$$R_p=\sigma\sqrt\rho\;M+\sigma\sqrt{1-\rho}\;\frac1n\sum_{i=1}^n\varepsilon_i$$
<p>The average of the $\varepsilon_i$ goes to zero by the {{law-of-large-numbers|law of large numbers}}. A factory fire here is balanced by a lucky contract there. The term with $M$ is untouched, because a recession does not average out: everyone has the same one. The first piece is called <b>systematic risk</b> and the second <b>specific risk</b>. If specific risk can be removed for free, nobody should expect to be paid for bearing it. That sentence is the seed of {{capm-beta}}.</p>

<h3>Counting your real bets</h3>
<p>If twenty names carry the same recession, they are fewer than twenty bets. How many? Uncorrelated assets would give a variance of $\sigma^2/N$. Ask which $N$ gives the risk you actually have, and solve $\frac{\sigma^2}{N}=\sigma_p^2$:</p>
<div class="def"><p><b>Effective number of bets.</b></p>$$N_{\text{eff}}=\frac{n}{1+(n-1)\rho}\;\le\;\frac1\rho$$</div>
<p>The default portfolio holds twenty names and $\frac{20}{1+19\times0.3}=2.99$ independent bets. At $\rho=0.3$ no number of stocks gets you past 3.33.</p>
<p>For unequal assets the same idea is captured by the <b>diversification ratio</b> of Choueifaty and Coignard, the average volatility divided by the portfolio volatility:</p>
$$DR=\frac{\sum_iw_i\sigma_i}{\sigma_p}\ge1$$
<p>With equal weights, volatilities and correlations it equals $\sigma/\sigma_p$, so $DR^2$ is exactly $N_{\text{eff}}$. That is why $DR^2$ is often read as a number of independent bets.</p>

<h3>In practice, and where it goes wrong</h3>
<p>Two rules follow. Look for assets that respond to different forces before looking for more assets. And when adding something, ask about its correlation with what you already own, because its own volatility matters much less.</p>
<div class="trap"><p><b>Common mistake: trusting the calm-weather correlation.</b> Raise $\rho$ from 0.3 to 0.8 with fifty stocks and the volatility jumps from 19.6% to 31.4%, although no single stock became riskier. Longin and Solnik found that correlations between large share markets do rise in falling markets, and they found no such effect in rising ones. The protection shrinks when it is needed. Size positions for a stressed $\rho$. How dependence can sit in the tail while an ordinary correlation looks harmless is the subject of {{copulas}}.</p></div>
<div class="trap"><p><b>Common mistake: diversifying by name.</b> Ten technology funds are one bet with ten fees. Count effective bets, never tickers.</p></div>

<h3>Back to the baskets</h3>
<p>Mixing lowers risk because returns average while only the shared part of the swings survives. How much it saves is set by the correlation: at 0.3, twenty stocks bring a volatility of 35% down to 20.3%. It stops working because the average covariance does not shrink with the number of names. The floor is 19.2%, and five hundred stocks sit on it. They can lose half their value together because, counted as independent bets, they are only about three.</p>`,
ex:[
[String.raw`<p>Two assets have a volatility of 20% each. Find the volatility of a half-and-half mix for $\rho=1$, $0.5$, $0$ and $-1$.</p>`,
 String.raw`<p>With $w=\frac12$ and equal volatilities the formula becomes $\sigma_p^2=\frac14\sigma^2+\frac14\sigma^2+\frac12\rho\sigma^2=\frac{1+\rho}{2}\sigma^2$, so $\sigma_p=20\%\times\sqrt{\frac{1+\rho}2}$.</p><p>$\rho=1$ gives 20%. $\rho=0.5$ gives $20\%\times\sqrt{0.75}=17.3\%$. $\rho=0$ gives $20\%\times\sqrt{0.5}=14.1\%$. $\rho=-1$ gives 0.</p><p>Notice that moving from 1 to 0.5 saves only 2.7 points while moving from 0 to $-1$ saves 14.1. The square root makes the last steps of diversification the most valuable, and assets with strongly negative correlation are rare and expensive for that reason.</p>`],
[String.raw`<p>With $\sigma=35\%$ and $\rho=0.3$, how many equally weighted stocks bring the volatility within one percentage point of the floor? Within half a point?</p>`,
 String.raw`<p>The floor is $\sigma\sqrt\rho=19.17\%$. We need $\sigma_p\le20.17\%$. Write the formula as floor plus a rest: $\sigma_p^2=\rho\sigma^2+\frac{(1-\rho)\sigma^2}{n}$. This is the same expression with the terms regrouped, and it isolates $n$.</p><p>So $\frac{(1-\rho)\sigma^2}{n}\le0.2017^2-0.1917^2=0.003934$. The numerator is $0.7\times0.1225=0.08575$, hence $n\ge\frac{0.08575}{0.003934}=21.8$, which means 22 stocks.</p><p>For half a point the right side is $0.1967^2-0.1917^2=0.001942$ and $n\ge44.2$, so 45 stocks. Halving the distance to the floor doubles the number of stocks, because the removable part of the variance falls like $\frac1n$. Beyond a few dozen names you are paying costs for a gain nobody can measure.</p>`],
[String.raw`<p>You hold one asset with volatility 15%. A friend offers a second one with volatility 40% and zero correlation, and says it will make you safer. Is that possible? How much should you hold for the lowest risk, and what do you gain?</p>`,
 String.raw`<p>It is possible, because the condition derived above holds: $\rho=0<\frac{\sigma_1}{\sigma_2}=\frac{0.15}{0.40}$.</p><p>The safest mix puts $w^*=\frac{\sigma_2^2}{\sigma_1^2+\sigma_2^2}=\frac{0.16}{0.0225+0.16}=0.8767$ in the first asset and 12.3% in the wild one. The volatility becomes $\sqrt{0.8767^2\times0.0225+0.1233^2\times0.16}=14.04\%$.</p><p>So a small amount of something almost three times as risky lowers the total from 15% to 14.0%. The reason sits in the squares. A 12% position contributes only $0.12^2$ of its own variance, a tiny number, while cutting the main position by 12% removes about 23% of the main variance. Small positions are cheap in risk. This is why it makes sense to judge an asset by what it does to the whole, and not by how frightening it looks alone.</p>`],
[String.raw`<p><b>Harder.</b> Could a market exist in which all pairs of ten stocks have correlation $-0.2$? Find the lowest common correlation that $n$ assets can have.</p>`,
 String.raw`<p>A variance can never be negative, whatever the portfolio. Apply this to the equal-weight portfolio of $n$ assets with the same volatility and the same correlation: $$\frac{\sigma^2}{n}+\Big(1-\frac1n\Big)\rho\sigma^2\ge0$$</p><p>Multiply by $n/\sigma^2$, which is positive: $1+(n-1)\rho\ge0$, so $\rho\ge-\frac{1}{n-1}$.</p><p>For ten stocks the lowest possible common correlation is $-\frac19=-0.111$. A value of $-0.2$ is impossible: it would give the equal-weight portfolio the variance $\sigma^2(0.1-0.18)<0$.</p><p>The meaning is that opposites are scarce. Two things can be perfect opposites. If A is the opposite of B and also of C, then B and C must move together. The more assets there are, the less room there is for all of them to disagree, and in the limit of many assets the average correlation cannot be negative at all. That is the reason why a large portfolio always has a floor. The general version, which matrices of correlations can exist, is treated in {{efficient-frontier}}.</p>`]],
f:[['Two-asset variance',String.raw`\sigma_p^2=w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\,\sigma_1\sigma_2`,String.raw`Weight $w$ in asset 1 and $1-w$ in asset 2, correlation $\rho$.`],
 ['Least-risk mix of two assets',String.raw`w^*=\frac{\sigma_2^2-\rho\,\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\,\sigma_1\sigma_2}`,'Weight of asset 1 that minimises the variance.'],
 ['Equal-weight portfolio',String.raw`\sigma_p^2=\frac1n\,\overline{\text{var}}+\Big(1-\frac1n\Big)\overline{\text{cov}}`,String.raw`Averages over all assets and over all pairs. With equal $\sigma$ and $\rho$ the limit for large $n$ is $\rho\sigma^2$.`],
 ['Effective number of bets',String.raw`N_{\text{eff}}=\frac{n}{1+(n-1)\rho}`,String.raw`Uncorrelated assets that would give the same risk. Never above $1/\rho$.`],
 ['Diversification ratio',String.raw`DR=\frac{\sum_iw_i\sigma_i}{\sigma_p}`,'Average volatility divided by portfolio volatility.']],
read:[['evans','','The first careful measurement of the curve on the chart, on real stocks.'],['markowitz','','Section by section the original argument, readable without prior knowledge.'],['longin','','Evidence that dependence between share markets is stronger in falls than in rises.'],['luenberger','Chapter on mean-variance portfolio theory','A textbook treatment with more exercises.']]});

Q.theory('efficient-frontier',{needs:['optimization','vectors-and-matrices','diversification','estimation'],
body:String.raw`
<h3>The question</h3>
<p>{{diversification}} showed that mixing lowers risk. It did not say <em>which</em> mix to hold. With three assets there are infinitely many, and most of them are wasteful: some other mix earns the same with less risk. In 1952 Harry Markowitz turned the vague wish for “good return and low risk” into a problem with an answer. For every return you might ask for, find the mix with the smallest variance. The curve of answers is the frontier on the chart.</p>

<h3>The wish written as a problem</h3>
<p>There are $n$ assets. Collect their expected returns in the column $\mu$, their variances and covariances in the matrix $\Sigma$, and your weights in the column $w$. The symbol $\mathbf 1$ is a column of ones. Then</p>
<ul><li>the weights add up to one: $\mathbf 1^\top w=1$,</li><li>the expected return is $w^\top\mu$,</li><li>the variance is $w^\top\Sigma w$, the double sum of {{diversification}} in matrix form.</li></ul>
<p>We assume that no combination of assets is riskless, so $w^\top\Sigma w>0$ for every $w\neq0$. Then $\Sigma$ has an inverse, which we shall need. Negative weights, meaning short positions, are allowed for now.</p>
<div class="def"><p><b>The Markowitz problem.</b> For a required return $m$, $$\min_w\ \tfrac12\,w^\top\Sigma w\qquad\text{subject to}\qquad w^\top\mu=m,\quad \mathbf 1^\top w=1$$ The factor $\frac12$ changes nothing about the answer and tidies up the derivative.</p></div>

<h3>Solving it, step by step</h3>
<p>This is a minimum under two equality constraints, the situation {{optimization|Lagrange multipliers}} are made for. Four numbers will appear so often that they get names:</p>
$$A=\mathbf 1^\top\Sigma^{-1}\mathbf 1,\quad B=\mathbf 1^\top\Sigma^{-1}\mu,\quad C=\mu^\top\Sigma^{-1}\mu,\quad D=AC-B^2$$
<ol class="steps">
<li><p><b>Write the Lagrangian.</b> One multiplier per constraint: $$L=\tfrac12w^\top\Sigma w-\lambda\,(w^\top\mu-m)-\gamma\,(\mathbf 1^\top w-1)$$</p></li>
<li><p><b>Set the derivative in $w$ to zero.</b> The derivative of $\frac12w^\top\Sigma w$ is $\Sigma w$, because $\Sigma$ is symmetric. So $\Sigma w=\lambda\mu+\gamma\mathbf 1$, and multiplying by the inverse, $$w=\lambda\,\Sigma^{-1}\mu+\gamma\,\Sigma^{-1}\mathbf 1$$ The shape of the answer is already visible: every solution is a mixture of the same two columns.</p></li>
<li><p><b>Use the constraints to find the multipliers.</b> Multiply $w$ by $\mu^\top$ and by $\mathbf 1^\top$: $$\lambda C+\gamma B=m,\qquad \lambda B+\gamma A=1$$ Two linear equations in two unknowns. Their solution is $$\lambda=\frac{Am-B}{D},\qquad\gamma=\frac{C-Bm}{D}$$</p></li>
<li><p><b>Check that we do not divide by zero.</b> For any number $t$ the quantity $(\mu-t\mathbf 1)^\top\Sigma^{-1}(\mu-t\mathbf 1)=C-2Bt+At^2$ is positive, unless all expected returns equal $t$. A quadratic that never reaches zero has a negative discriminant, $4B^2-4AC<0$, and that says $D>0$.</p></li>
<li><p><b>Compute the variance of the solution.</b> From step 2, $w^\top\Sigma w=w^\top(\lambda\mu+\gamma\mathbf 1)=\lambda m+\gamma$. Insert the multipliers: $$\sigma^2(m)=\frac{Am^2-2Bm+C}{D}$$</p></li>
<li><p><b>Check that it is a minimum.</b> Take any other portfolio with the same return and the same sum, $w+u$. Then $u^\top\mu=0$ and $u^\top\mathbf 1=0$, so the cross term $u^\top\Sigma w=u^\top(\lambda\mu+\gamma\mathbf 1)$ is zero and $$(w+u)^\top\Sigma(w+u)=w^\top\Sigma w+u^\top\Sigma u$$ Every deviation adds a positive amount. The solution is the only minimum.</p></li>
</ol>

<h3>The shape: least risk and the hyperbola</h3>
<p>Complete the square in step 5:</p>
<div class="thm"><p><b>Result: the frontier and its tip.</b></p>$$\sigma^2=\frac1A+\frac AD\Big(m-\frac BA\Big)^2$$<p>The smallest variance any portfolio can have is $\frac1A$. It is reached at the return $\frac BA$, by the <b>global minimum variance portfolio</b> $$w_{\min}=\frac{\Sigma^{-1}\mathbf 1}{A}$$</p></div>
<p>Expected returns do not appear in $w_{\min}$. Move the return sliders on the page and the least-risk weights stand still. In the plane with volatility across and return upwards this equation is a hyperbola lying on its side. Its upper half is the <b>efficient frontier</b>. The lower half has the same risks with less return and nobody should hold it.</p>
<div class="eg"><p><b>Assets 1 and 2 of the chart, by hand.</b> Returns 8% and 12%, volatilities 15% and 25%, correlation 0.3. Covariance: $0.3\times0.15\times0.25=0.01125$. Variances: $0.0225$ and $0.0625$.</p>
<p>For two assets $w_{\min}$ is the least-risk formula of {{diversification}}: $w_1=\frac{0.0625-0.01125}{0.0225+0.0625-0.0225}=\frac{0.05125}{0.0625}=0.82$. Hold 82% and 18%. The volatility is $\sqrt{0.020475}=14.3\%$, below both assets.</p>
<p><b>All three assets, the default of the chart.</b> Asset 3 has return 5%, volatility 10% and correlations 0.1 with asset 1 and $-0.2$ with asset 2. A computer gives $$A=152.72,\quad B=9.8288,\quad C=0.69562,\quad D=9.6310$$ The least risk is $\frac1{\sqrt{152.72}}=8.09\%$ at a return of $\frac{9.8288}{152.72}=6.44\%$, with weights 18, 13 and 69%.</p></div>

<h3>Two funds are enough</h3>
<p>Must every investor solve this problem for a different $m$? No.</p>
<div class="thm"><p><b>Two-fund theorem.</b> Take any two different portfolios on the frontier. Every other frontier portfolio is a mix of those two.</p></div>
<p><b>Proof.</b> Insert the multipliers into step 2. They are linear in $m$, so $w(m)=g+h\,m$ with two fixed columns $g$ and $h$. Let the two funds have returns $m_1$ and $m_2$, and let $m$ be any target. Choose $\alpha$ so that $m=\alpha m_1+(1-\alpha)m_2$, which is possible because $m_1\neq m_2$. Then $\alpha w(m_1)+(1-\alpha)w(m_2)=g+h\,(\alpha m_1+(1-\alpha)m_2)=w(m)$. $\blacksquare$</p>
<p>So an industry offering thousands of products could, in this model, serve everyone with two.</p>

<h3>Adding cash: the tangency portfolio</h3>
<p>With cash, even one risky fund is enough. Let there be a riskless asset paying $r$. Let $w$ hold the risky positions only. They need not add up to one, since the rest sits in cash or is borrowed. Write $e=\mu-r\mathbf 1$ for the excess returns. The portfolio earns $w^\top e$ above cash.</p>
<ol class="steps">
<li><p><b>One constraint is left.</b> Minimise $\frac12w^\top\Sigma w$ subject to $w^\top e=x$, where $x$ is the excess return you want. The derivative condition is $\Sigma w=\lambda e$, so $w=\lambda\,\Sigma^{-1}e$.</p></li>
<li><p><b>The direction never changes.</b> The target $x$ only affects the number $\lambda$. Cautious and bold investors hold the risky assets <em>in the same proportions</em> and differ only in how much cash they keep. This is Tobin’s separation theorem.</p></li>
<li><p><b>Scale the direction to a sum of one.</b> $\mathbf 1^\top\Sigma^{-1}e=B-Ar$, so $$w_T=\frac{\Sigma^{-1}(\mu-r\mathbf 1)}{B-Ar}$$ provided $r<\frac BA$, that is, cash pays less than the least-risk portfolio.</p></li>
<li><p><b>Find its reward per unit of risk.</b> With $w=\lambda\Sigma^{-1}e$ the excess return is $\lambda\,e^\top\Sigma^{-1}e$ and the variance $\lambda^2e^\top\Sigma^{-1}e$. Divide: $$S_{\max}=\sqrt{e^\top\Sigma^{-1}e}=\sqrt{C-2Br+Ar^2}$$</p></li>
</ol>
<p>All these portfolios lie on a straight line from cash, the <b>capital market line</b> $E[R]=r+S_{\max}\,\sigma$. It touches the frontier at $w_T$, which is therefore the frontier portfolio with the best [[sharpe|Sharpe ratio]]. Picture a ruler fixed at the cash point and rotated upwards until it leaves the cloud. The last point it touches is the tangency portfolio.</p>
<div class="eg"><p><b>Assets 1 and 2 again, with cash at 3%.</b> The excess returns are 5% and 9%. For a two by two matrix the inverse is $\frac1{\det}$ times the matrix with its diagonal swapped and its other entries negated. The factor $\frac1{\det}$ cancels when we scale the weights, so skip it:</p>
$$z_1=0.0625(0.05)-0.01125(0.09)=0.0021125$$ $$z_2=0.0225(0.09)-0.01125(0.05)=0.0014625$$
<p>The weights are $w_1=\frac{0.0021125}{0.003575}=59.1\%$ and $w_2=40.9\%$. This portfolio expects 9.64% with a volatility of 15.4%, so its Sharpe ratio is $\frac{0.0664}{0.1541}=0.431$. Alone the assets have $\frac{5}{15}=0.333$ and $\frac{9}{25}=0.36$.</p>
<p><b>All three assets.</b> The best Sharpe ratio is $\sqrt{0.69562-2(9.8288)(0.03)+152.72(0.03)^2}=\sqrt{0.24334}=0.493$, with weights 26, 27 and 48%. These are the numbers under the chart. Asset 3, the dull one, raises the ratio from 0.431 to 0.493 because it moves against asset 2.</p></div>
<p>Where to stand on the line is a matter of taste, and {{utility}} has the answer: put the Merton share $\frac{E[R_T]-r}{\gamma\sigma_T^2}$ into the tangency portfolio. Here it earns 4.64% above cash with a volatility of 9.40%. An investor with $\gamma=10$ holds 52% of it and 48% cash. One with $\gamma=3$ borrows and holds 175%.</p>

<h3>When short selling is not allowed</h3>
<p>Most funds may not sell short, so add $w_i\ge0$ for every asset. An inequality is either slack or biting, and we do not know in advance which ones bite. The condition of step 2 splits. For an asset you hold, $(\Sigma w)_i=\lambda\mu_i+\gamma$ as before. For an asset at zero, $(\Sigma w)_i\ge\lambda\mu_i+\gamma$: even the first euro would add more risk than its return justifies. There are $2^n$ possible sets of held assets, so no single formula exists. For three assets the page simply checks every case. For hundreds one uses quadratic programming, or Markowitz’s own critical line method, which walks along the frontier from one <em>corner portfolio</em> to the next. Between two corners the list of held assets is fixed, and the hyperbola above applies to those assets alone.</p>

<h3>The real problem: the inputs are guesses</h3>
<p>So far $\mu$ and $\Sigma$ were given. In reality they are estimates. After 20 years of data the [[se|standard error]] of an average return is $\frac{\sigma}{\sqrt{20}}$, for asset 1 that is $\frac{15\%}{4.47}=3.4$ points. Now change its expected return by a single point. At 9% instead of 8% the best-Sharpe weights go from 26, 27, 48 to 34, 23, 43. At 7% they become 17, 30, 53. The answer moves by a third within a fraction of the error bar.</p>
<p>Worse, the errors do not cancel. The optimiser gives most money to the assets whose returns look highest and whose risks look lowest, and those are disproportionately the ones with lucky errors. Michaud called optimisers “error maximisers”. We simulated it with the chart’s three assets as the truth: estimate everything from past monthly data, optimise with short selling allowed, then look at the true Sharpe ratio of the result.</p>
<table><tr><th>Years of data</th><th>Sharpe the optimiser promises</th><th>Sharpe it truly has</th></tr>
<tr><td>5</td><td>0.88</td><td>0.26</td></tr><tr><td>10</td><td>0.70</td><td>0.33</td></tr><tr><td>20</td><td>0.60</td><td>0.39</td></tr><tr><td>50</td><td>0.54</td><td>0.45</td></tr></table>
<p>The best possible is 0.49, and putting one third in each asset gives 0.48 with no data at all. DeMiguel, Garlappi and Uppal compared many optimising methods with equal weights on real data and found none that was consistently better out of sample. The usual remedies are limits on weights, the least-risk portfolio (which needs no expected returns), shrinking the inputs, starting from the market’s own forecasts as in {{black-litterman}}, or ignoring returns altogether as in {{risk-parity}}.</p>
<div class="trap"><p><b>Common mistake: believing the promise.</b> The Sharpe ratio shown by an optimiser on its own data is always too high, for the same reason that the best of many backtests is too good. See {{backtest-overfitting}}.</p></div>
<div class="trap"><p><b>Common mistake: judging assets one at a time.</b> The best portfolio is not made of the assets with the best Sharpe ratios. What counts is excess return compared with <em>covariance with the portfolio</em>. Exercise 3 shows an asset that earns less than cash and still belongs in the best portfolio.</p></div>

<h3>Inputs that cannot exist</h3>
<p>A correlation matrix put together by hand can be worse than imprecise. It can be impossible. The whole theory needs $w^\top\Sigma w\ge0$. For three correlations $a$, $b$, $c$ between $-1$ and 1 this is the same as</p>
$$\det R=1+2abc-a^2-b^2-c^2\ge0$$
<p>Try the preset with $0.9$, $0.9$ and $-0.9$: $\det R=1-1.458-2.43=-2.888$. The bad portfolio can be named. Go long one unit of risk in asset 1 and short one unit in each of the others. Its variance would be $3-2(0.9)-2(0.9)+2(-0.9)=-2.4$. In practice such matrices appear when each correlation is estimated from a different stretch of data, or when someone overwrites one entry by hand. Higham’s method finds the nearest valid one, and the page uses it.</p>

<h3>Which mix to hold</h3>
<p>For every return there is one mix with the least risk, and together these mixes form a curve. Its tip, 8.09% for the three assets, needs no expected returns. Once cash is available one point of the curve serves everybody: the tangency portfolio, with a Sharpe ratio of 0.493, and more or less cash beside it according to taste. That is the exact answer to a question with uncertain inputs. An optimiser fed with five years of data reaches 0.26, while equal weights reach 0.48. Use the frontier to understand a portfolio, and distrust the decimals of its weights.</p>`,
ex:[
[String.raw`<p>Two uncorrelated assets have volatilities of 10% and 20%. Find the least-risk weights and the volatility, using $w_{\min}=\frac{\Sigma^{-1}\mathbf 1}{A}$.</p>`,
 String.raw`<p>With zero correlation $\Sigma$ is diagonal with entries $0.01$ and $0.04$, so its inverse is diagonal with entries 100 and 25. Then $\Sigma^{-1}\mathbf 1$ is the column $(100,25)$ and $A=125$.</p><p>The weights are $\frac{100}{125}=80\%$ and $\frac{25}{125}=20\%$. The variance is $\frac1A=0.008$ and the volatility $8.94\%$.</p><p>The general lesson for uncorrelated assets: weights are proportional to $\frac{1}{\sigma_i^2}$. Half the volatility earns four times the money. And the result, 8.94%, is below the volatility of the safer asset, although a fifth of the money went into something twice as risky.</p>`],
[String.raw`<p>With short selling allowed, the frontier portfolios of the chart at returns of 8% and 12% are $(28.2\%,\,30.8\%,\,41.0\%)$ and $(54.1\%,\,76.8\%,\,-30.9\%)$. Without any optimisation, find the frontier portfolio at 10%. Is its volatility the average of the two volatilities, 10.2% and 23.6%?</p>`,
 String.raw`<p>By the two-fund theorem the portfolio at 10% is a mix of the two, and since 10% lies halfway, it is the simple average of the weights: $(41.2\%,\,53.8\%,\,5.05\%)$. Direct optimisation gives the same three numbers.</p><p>The volatility is not the average. The average would be 16.9%, while the true value is 16.3%. Weights and returns mix in a straight line, volatilities do not, because the two funds are less than perfectly correlated. That difference is why the frontier is curved.</p>`],
[String.raw`<p>Shares earn 8% with volatility 15%. A second asset, something like insurance, has an expected return of 2% with volatility 20% and correlation $-0.6$ with shares. Cash pays 3%. Would anybody hold an asset that is riskier than shares and expected to earn less than cash?</p>`,
 String.raw`<p>Compute the tangency portfolio. The covariance is $-0.6\times0.15\times0.20=-0.018$ and the excess returns are $5\%$ and $-1\%$.</p><p>$z_1=\sigma_2^2e_1-\text{cov}\,e_2=0.04(0.05)+0.018(-0.01)=0.00182$. $z_2=\sigma_1^2e_2-\text{cov}\,e_1=0.0225(-0.01)+0.018(0.05)=0.000675$. Both are positive, so both assets are held: $w_1=\frac{0.00182}{0.002495}=73\%$ and $w_2=27\%$.</p><p>The expected return falls to 6.38%, but the volatility falls to 8.83%, so the Sharpe ratio is $\frac{3.38}{8.83}=0.382$ against $\frac5{15}=0.333$ for shares alone. An investor who wants more return can borrow and still have less risk than with shares only.</p><p>So the answer is yes. A long put option or insurance has a negative expected excess return and is sensible because of <em>when</em> it pays. The second formula shows what is needed: $\sigma_1^2e_2>\text{cov}\,e_1$. A sufficiently negative covariance can pay for a loss on average.</p>`],
[String.raw`<p><b>Harder.</b> Show that the least-risk portfolio has the same covariance, $\frac1A$, with <em>every</em> portfolio. Why must this be so?</p>`,
 String.raw`<p>Let $w$ be any portfolio with $\mathbf 1^\top w=1$. Its covariance with the least-risk portfolio is $$w^\top\Sigma w_{\min}=w^\top\Sigma\,\frac{\Sigma^{-1}\mathbf 1}{A}=\frac{w^\top\mathbf 1}{A}=\frac1A$$</p><p>That is the algebra. The reason is an argument every trader should know. Suppose some portfolio had a lower covariance with $w_{\min}$ than $\frac1A$. Shift a small amount $\epsilon$ from $w_{\min}$ into it. The variance changes by $2\epsilon\,(\text{covariance}-\frac1A)$ plus a term of size $\epsilon^2$, which is negligible for small $\epsilon$. The change would be negative, and we would have found a portfolio with less risk than the least possible. Contradiction. A higher covariance leads to the same contradiction with a small short position.</p><p>The argument “at an optimum, no small change can help” is worth more than the result. The next chapter applies it to the portfolio with the best Sharpe ratio, and out comes the CAPM.</p>`]],
f:[['Frontier constants',String.raw`A=\mathbf 1^\top\Sigma^{-1}\mathbf 1,\; B=\mathbf 1^\top\Sigma^{-1}\mu,\; C=\mu^\top\Sigma^{-1}\mu,\; D=AC-B^2`,String.raw`$\Sigma$ covariance matrix, $\mu$ expected returns, $\mathbf 1$ a column of ones.`],
 ['Efficient frontier',String.raw`\sigma^2(m)=\frac{Am^2-2Bm+C}{D}`,'Smallest variance for the expected return $m$ with short selling allowed.'],
 ['Global minimum variance portfolio',String.raw`w_{\min}=\frac{\Sigma^{-1}\mathbf 1}{A},\qquad \sigma^2_{\min}=\frac1A`,'Needs no expected returns.'],
 ['Tangency portfolio',String.raw`w_T=\frac{\Sigma^{-1}(\mu-r\mathbf 1)}{\mathbf 1^\top\Sigma^{-1}(\mu-r\mathbf 1)}`,String.raw`The risky portfolio with the best Sharpe ratio, for $r<B/A$.`],
 ['Best Sharpe ratio and capital market line',String.raw`S_{\max}=\sqrt{(\mu-r\mathbf 1)^\top\Sigma^{-1}(\mu-r\mathbf 1)},\quad E[R]=r+S_{\max}\,\sigma`,'Mixes of cash and the tangency portfolio.']],
read:[['markowitz','','The paper that started the field, with geometry instead of matrices.'],['merton72','','The derivation with the four constants.'],['michaud','','Why optimised portfolios disappoint, written for practitioners.'],['demiguel','','The careful comparison with equal weights.'],['mit18s096','Lecture on portfolio theory','The same derivation at the board.']]});

Q.theory('capm-beta',{needs:['efficient-frontier','linear-regression','confidence-and-tests'],
body:String.raw`
<h3>The question</h3>
<p>A share promises 9% a year and cash pays 3%. Is 9% a lot? It depends on the risk, and {{diversification}} taught us that there are two kinds. The kind that belongs to one company alone disappears in a large portfolio. Nobody has to bear it, so nobody should be paid for it. What remains to be found is a measure of the other kind, and a price for it. The capital asset pricing model, found by Sharpe and Lintner in the 1960s, gives both.</p>

<h3>From one investor to the whole market</h3>
<p>Assume that all investors care only about mean and variance, agree on the expected returns and covariances, and can lend and borrow at the same rate $r_f$. These assumptions are strong, and the evidence below will test them. In {{efficient-frontier}} we saw what each investor does: hold the tangency portfolio of risky assets, plus some cash or debt. Since all agree on the inputs, all hold the <em>same</em> tangency portfolio.</p>
<p>Now add everybody up. Every share is owned by somebody, so the sum of all holdings is the market itself. If all hold the same mix and the mixes add up to the market, the mix must be the market. <b>The tangency portfolio is the market portfolio $M$.</b> Prices have moved until this is true.</p>

<h3>The price of a small change</h3>
<p>Write $x_i=R_i-r_f$ for the excess return of asset $i$ and $x_M$ for that of the market. The market has the best possible [[sharpe|Sharpe ratio]]. At the top of a hill a small step in any direction changes nothing, and that is all we need.</p>
<ol class="steps">
<li><p><b>Take a small step.</b> Hold the market, borrow a small amount $\epsilon$ and put it into asset $i$. The excess return becomes $x_M+\epsilon x_i$.</p></li>
<li><p><b>Find its mean and variance.</b> The mean is $E[x_M]+\epsilon E[x_i]$. The variance is $\sigma_M^2+2\epsilon\operatorname{Cov}(R_i,R_M)+\epsilon^2\sigma_i^2$.</p></li>
<li><p><b>Differentiate the Sharpe ratio at $\epsilon=0$.</b> By the quotient rule, with the volatility $\sigma(\epsilon)$ having the derivative $\operatorname{Cov}(R_i,R_M)/\sigma_M$ there, $$\frac{dS}{d\epsilon}\Big|_0=\frac{E[x_i]}{\sigma_M}-\frac{E[x_M]\operatorname{Cov}(R_i,R_M)}{\sigma_M^3}$$ The asset’s own variance has dropped out. It is multiplied by $\epsilon^2$, and a small position does not feel it.</p></li>
<li><p><b>Set it to zero.</b> If it were positive, everybody would buy more of asset $i$ and its price would rise until the gain was gone. Solve for $E[x_i]$.</p></li>
</ol>
<div class="thm"><p><b>Result: the CAPM.</b></p>$$E[R_i]-r_f=\beta_i\,\big(E[R_M]-r_f\big),\qquad\beta_i=\frac{\operatorname{Cov}(R_i,R_M)}{\operatorname{Var}(R_M)}$$</div>
<p>In plain words: the risk of an asset is what it adds to the portfolio everyone holds. An asset that falls when everything else falls makes bad times worse and must offer more. An asset that swings wildly for reasons of its own adds nothing to a diversified portfolio and gets no reward for its swings.</p>
<p>Draw expected return against $\beta$ and all assets lie on one line, the <b>security market line</b>, from cash at $\beta=0$ through the market at $\beta=1$. Do not confuse it with the capital market line. That one has volatility on its axis and only efficient portfolios lie on it.</p>
<p>The line answers the question of the opening. Let the market earn 6% above cash. A share with $\beta=0.8$ should then promise $3+0.8\times6=7.8\%$. If it promises 9% it lies above the line: it is too cheap, people buy it, and its price rises until the promise has come down to 7.8%. For a share with $\beta=1.2$ the fair return is 10.2%, and 9% is too little.</p>
<div class="eg"><p><b>A check with last chapter’s numbers.</b> The tangency portfolio of the three assets had weights 25.9, 26.6 and 47.5%, an excess return of 4.64% and a volatility of 9.40%. The covariances of the assets with it, divided by its variance $0.0088384$, are the betas 1.078, 1.941 and 0.431. Multiply by 4.64% and add 3%: the result is 8.00%, 12.00% and 5.00%, exactly the expected returns we started from. The CAPM equation is the first-order condition of the Sharpe problem, read backwards.</p></div>

<h3>Beta is the slope of a regression</h3>
<p>To use the line we need the beta of a real share, and past returns contain it. Plot the excess returns of the stock, $y$, against those of the market, $x$, and draw the least-squares line $\hat y=\alpha+\beta x$. In {{linear-regression}} the slope that makes the squared vertical distances smallest came out as covariance divided by variance. That is the $\beta$ of the CAPM. The amber line on the chart is an estimate of it.</p>
<p>From the definition, two more facts. First, $\beta_i=\rho_{iM}\,\frac{\sigma_i}{\sigma_M}$: beta mixes how <em>closely</em> a stock follows the market with how <em>strongly</em> it moves. Second, covariance is linear, so the beta of a portfolio is the weighted average of the betas in it.</p>

<h3>Paid risk and unpaid risk</h3>
<p>The points on the chart do not lie on the line. Their scatter is the risk that nobody pays for. Write $R_i-r_f=\alpha_i+\beta_ix_M+\varepsilon_i$, where $\varepsilon_i$ is uncorrelated with the market. The variance of a sum of uncorrelated parts is the sum of the variances:</p>
$$\sigma_i^2=\underbrace{\beta_i^2\sigma_M^2}_{\text{systematic}}+\underbrace{\sigma_{\varepsilon,i}^2}_{\text{specific}}$$
<p>In a sample this is the split of total variation into explained and residual variation from {{linear-regression}}, and $R^2$ is the explained share.</p>
<div class="eg"><p><b>The stock on the chart.</b> True beta 1.2, own risk 20% a year, market volatility 16%, market excess return 6%.</p>
<p>The CAPM reward is $1.2\times6\%=7.2\%$ a year above cash. The variance is $1.44\times0.0256+0.04=0.036864+0.04=0.076864$, so the volatility is 27.7%. The market explains $\frac{0.036864}{0.076864}=48\%$ of it. The sample on the page shows a figure near that, moved by luck.</p>
<p>The reward per unit of the stock’s <em>total</em> risk is $\frac{7.2}{27.7}=0.26$. For the market it is $\frac{6}{16}=0.375$. A single stock is a bad deal, because half its risk is unpaid.</p></div>

<h3>Alpha, and why it is so hard to see</h3>
<p>The regression has a second number. The intercept $\alpha$ is the return beyond what beta pays. The CAPM says it is zero for every asset. A manager claims it is not. The [[se|standard error]] of the estimate after $T$ years is</p>
$$\text{SE}(\hat\alpha)\approx\frac{\sigma_\varepsilon}{\sqrt T}$$
<p>With 20% own risk and five years, the error is $\frac{20\%}{\sqrt5}=8.9\%$ a year. A true alpha of 5%, which would be superb, is hidden inside it. To reach two standard errors we need $\frac{5\%\sqrt T}{20\%}=2$, hence $T=64$ years.</p>
<p>Beta is much easier. Its error is $\frac{\sigma_\varepsilon}{\sigma_M\sqrt n}$ with $n$ months of data, which is $\frac{0.2}{0.16\sqrt{60}}=0.16$. Sampling more often sharpens beta but never alpha, because an average return depends only on where the price started and ended.</p>

<h3>Can the CAPM be tested at all?</h3>
<p>If alpha is that uncertain for one share, perhaps many shares together can show whether the model holds. In 1977 Richard Roll pointed out something uncomfortable. Take <em>any</em> portfolio $p$ on the frontier. From the derivation in the last chapter its weights satisfy $\Sigma w_p=\lambda\mu+\gamma\mathbf 1$. The left side is the column of covariances of all assets with $p$. So the covariances are a linear function of the expected returns, and with $\lambda\neq0$ expected returns are a linear function of the betas measured against $p$. This is pure algebra. It holds with no economics at all, and it holds in any past sample for the portfolio that happened to be efficient in that sample.</p>
<p>So the only thing one can test is whether the market portfolio is efficient. The true market contains houses, private firms and people’s future salaries, and nobody can observe it. A test with a share index tests the index. If it fails, the index may be to blame, and if it passes, the CAPM may still be wrong.</p>
<p>With that warning, the evidence is not kind. Black, Jensen and Scholes found in 1972 that the line is flatter than the theory says: low-beta stocks earned more than predicted and high-beta stocks less. Fama and French reported in 1992 that beta explained almost none of the differences in average returns between US stocks from 1963 to 1990, while company size and the ratio of book value to price did. One explanation, due to Black, is that many investors cannot borrow. To get more return they buy risky stocks instead of leveraging safe ones, and this makes risky stocks expensive.</p>

<h3>How it is used all the same</h3>
<p>Beta remains the first number anyone computes, for three jobs. It tells how much index to sell to hedge a stock. It gives companies a cost of capital, $r_f+\beta\times$ premium. And it separates managers who took market risk from managers who added something. The model’s logic, that only undiversifiable risk is paid, survives in all of its successors, starting with {{factor-models}}.</p>
<div class="trap"><p><b>Common mistake: low beta means low risk.</b> Set beta to 0.3 and own risk to 50%. The stock swings more than almost any index, yet its beta is tiny. Low beta means low risk <em>as a small part of a large portfolio</em>. Held alone it can ruin you.</p></div>
<div class="trap"><p><b>Common mistake: confusing return with alpha.</b> A fund with beta 1.5 earns 9% above cash in a year when the market earns 6%. That is what beta alone should pay. Its alpha is zero.</p></div>

<h3>Is 9% a lot?</h3>
<p>Now the question can be answered. Total volatility does not decide it, because the part that belongs to one company disappears in a large portfolio. Beta decides it: the slope of the share against the market. With cash at 3% and a market premium of 6%, a share with a beta of 1 is owed exactly 9%, one with 1.2 is owed 10.2%. Whatever is promised or earned beyond that is alpha, and five years of data measure it with an error of 8.9 points. The price of risk is a firm idea. The proof that somebody beats it is rare.</p>`,
ex:[
[String.raw`<p>A stock has a volatility of 35% and a correlation of 0.4 with the market, whose volatility is 16%. Cash pays 3% and the market premium is 6%. Find beta and the expected return under the CAPM.</p>`,
 String.raw`<p>$\beta=\rho\,\frac{\sigma_i}{\sigma_M}=0.4\times\frac{0.35}{0.16}=0.875$. The expected return is $3\%+0.875\times6\%=8.25\%$.</p><p>The stock is more than twice as volatile as the market and still earns a smaller premium. Most of its movement is its own: the market explains only $\rho^2=16\%$ of its variance. The other 84% can be diversified away, so it is not rewarded.</p>`],
[String.raw`<p>You own 100,000 euros of the stock on the chart (beta 1.2, own risk 20%) and like the company but fear the market. How much of the index do you sell short, what volatility is left, and what do you now expect to earn if alpha is zero?</p>`,
 String.raw`<p>When the market moves by 1% the position moves by 1.2%, that is by 1,200 euros. A short index position of 120,000 euros moves by the same amount in the opposite direction, so sell 120,000 euros of the index.</p><p>The market part cancels: $1.2\times100{,}000\,x_M-120{,}000\,x_M=0$. What is left is $100{,}000\,\varepsilon$, with a volatility of 20,000 euros a year. Before the hedge it was 27,700.</p><p>If alpha is zero you expect to earn exactly the riskless rate on your money while carrying 20,000 euros of risk. The hedge has removed the only part that was paid for. Hedging out the market makes sense only if you truly have an alpha, and then it lets that alpha be seen.</p>`],
[String.raw`<p>Manager A has a true alpha of 5% a year with own risk of 20%. Manager B has a true alpha of only 2% with own risk of 4%. Whose skill can be proved sooner, and how many years does each need for a t-statistic of 2?</p>`,
 String.raw`<p>The t-statistic of alpha is $t=\frac{\alpha}{\sigma_\varepsilon/\sqrt T}=\frac{\alpha}{\sigma_\varepsilon}\sqrt T$. Solve for $T=\big(\frac{t\,\sigma_\varepsilon}{\alpha}\big)^2$.</p><p>Manager A: $\big(\frac{2\times20}{5}\big)^2=64$ years. Manager B: $\big(\frac{2\times4}{2}\big)^2=16$ years.</p><p>The smaller alpha is four times easier to prove. What counts is the ratio $\frac{\alpha}{\sigma_\varepsilon}$, called the <b>information ratio</b>, which is 0.25 for A and 0.5 for B. It is also what an investor should prefer: manager B leveraged five times would have the own risk of A and an alpha of 10%. Spectacular years are usually a sign of high own risk, and own risk is the noise in which skill hides.</p>`],
[String.raw`<p><b>Harder.</b> Let $w_i$ be the weights of the market portfolio. Show that $\sum_iw_i\beta_i=1$ and that $\sum_iw_i\alpha_i=0$, whether or not the CAPM is true. What does the second equation say about professional investors as a group?</p>`,
 String.raw`<p>The market return is $R_M=\sum_iw_iR_i$. Covariance is linear in each argument, so $$\sum_iw_i\beta_i=\frac{\sum_iw_i\operatorname{Cov}(R_i,R_M)}{\operatorname{Var}(R_M)}=\frac{\operatorname{Cov}(R_M,R_M)}{\operatorname{Var}(R_M)}=1$$</p><p>Alpha is defined by $\alpha_i=E[R_i]-r_f-\beta_i(E[R_M]-r_f)$. Take the weighted sum. The first terms add up to $E[R_M]-r_f$, and the last ones to $1\times(E[R_M]-r_f)$ by the result just shown. The difference is zero.</p><p>No assumption about investors was used. Alpha is a zero-sum game measured against the market: every euro of positive alpha is paid by a holder with negative alpha. All investors together hold the market, so their average alpha before costs is zero, and after costs it is negative by the amount of the costs. This does not prove that nobody has skill. It proves that skill is always at someone’s expense, and that the question to ask of any strategy is who is on the other side and why.</p>`]],
f:[['CAPM',String.raw`E[R_i]-r_f=\beta_i\,(E[R_M]-r_f)`,'Expected excess return is beta times the market premium.'],
 ['Beta',String.raw`\beta_i=\frac{\operatorname{Cov}(R_i,R_M)}{\operatorname{Var}(R_M)}=\rho_{iM}\frac{\sigma_i}{\sigma_M}`,'Slope of the regression of the asset on the market.'],
 ['Risk split',String.raw`\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\varepsilon,i}^2`,'Systematic plus specific variance.'],
 ['Standard error of alpha',String.raw`\text{SE}(\hat\alpha)\approx\frac{\sigma_\varepsilon}{\sqrt T}`,String.raw`$\sigma_\varepsilon$ yearly own risk, $T$ years of data.`]],
read:[['sharpe64','','The original argument, mostly in pictures.'],['roll','','Why the model is so hard to test. The introduction can be read without the algebra.'],['bjs','','The first evidence that the line is too flat.'],['ff92','','The paper that made many people give up on beta alone.'],['luenberger','Chapter on the capital asset pricing model','A clean textbook derivation and applications to project valuation.']]});

Q.theory('factor-models',{needs:['capm-beta','linear-regression','principal-components','vectors-and-matrices'],
body:String.raw`
<h3>The question</h3>
<p>To use Markowitz on 500 stocks you need their covariance matrix. It has 500 variances and $\frac{500\times499}{2}=124{,}750$ covariances. Ten years of monthly returns are 120 numbers per stock, 60,000 in all. There are twice as many unknowns as observations. Whatever comes out of such an estimate is mostly noise, and an optimiser loves noise.</p>
<p>The way out is an idea about the world. Stocks move together for <em>reasons</em>: the economy, interest rates, a fashion for growth companies. If there are only a few reasons, there are only a few things to estimate.</p>

<h3>A few reasons, written as an equation</h3>
<div class="def"><p><b>Definition: factor model.</b> The excess return of stock $i$ is $$R_i=\alpha_i+\sum_{k=1}^KB_{ik}f_k+\varepsilon_i$$ The <b>factors</b> $f_1,\dots,f_K$ are returns that affect many stocks. The <b>exposure</b> or loading $B_{ik}$ says how strongly stock $i$ responds to factor $k$. The rest, $\varepsilon_i$, is specific to the stock. Two assumptions carry the model: each $\varepsilon_i$ is uncorrelated with every factor, and $\varepsilon_i$ and $\varepsilon_j$ are uncorrelated for $i\neq j$.</p></div>
<p>The second assumption is the important one. It says the factors account for <em>everything</em> two stocks have in common. With $K=1$ and the market as the factor we are back at {{capm-beta}}.</p>

<h3>The covariance matrix from a few numbers</h3>
<p>If the factors are all that stocks share, they must also give every covariance. Stack the stocks in columns: $R=\alpha+Bf+\varepsilon$, where $B$ is an $n\times K$ table. Let $F$ be the $K\times K$ covariance matrix of the factors and $D$ the diagonal matrix of the specific variances $d_i=\operatorname{Var}(\varepsilon_i)$.</p>
<ol class="steps">
<li><p><b>Drop the constants.</b> $\alpha$ does not vary, so $\Sigma=\operatorname{Cov}(Bf+\varepsilon)$.</p></li>
<li><p><b>Expand the covariance of the sum.</b> There are four blocks: $\operatorname{Cov}(Bf,Bf)$, $\operatorname{Cov}(\varepsilon,\varepsilon)$ and two mixed ones.</p></li>
<li><p><b>The mixed blocks vanish</b> by the first assumption.</p></li>
<li><p><b>Pull the constant matrix out.</b> For any fixed matrix, $\operatorname{Cov}(Bf)=B\operatorname{Cov}(f)B^\top=BFB^\top$.</p></li>
<li><p><b>The last block is diagonal</b> by the second assumption: $\operatorname{Cov}(\varepsilon)=D$.</p></li>
</ol>
<div class="thm"><p><b>Result.</b></p>$$\Sigma=B\,F\,B^\top+D$$<p>Element by element: $\operatorname{Cov}(R_i,R_j)=\sum_k\sum_lB_{ik}F_{kl}B_{jl}$ for $i\ne j$, and the diagonal gets $d_i$ on top.</p></div>
<p>Count what must be estimated: $nK$ exposures, $\frac{K(K+1)}2$ factor variances and covariances, and $n$ specific variances. For 500 stocks and three factors this is $1{,}500+6+500=2{,}006$ numbers in place of 125,250. The matrix also has an inverse whenever all $d_i>0$, because $x^\top\Sigma x\ge x^\top Dx>0$, so the optimiser can use it.</p>

<h3>The risk of a portfolio, cause by cause</h3>
<p>The same algebra tells the owner of a portfolio where its risk comes from. A portfolio with weights $w$ has the exposures $b=B^\top w$, the weighted averages of the exposures of its stocks. Its variance is</p>
$$\sigma_p^2=w^\top\Sigma w=\underbrace{b^\top Fb}_{\text{factors}}+\underbrace{\sum_iw_i^2d_i}_{\text{specific}}$$
<p>With $n$ equal positions and equal $d$ the second part is $\frac dn$. This is the diversification formula again, now with names on the part that remains. To say how much each factor is responsible for, split the first term as $b^\top Fb=\sum_kb_k(Fb)_k$. The pieces add up exactly, and {{risk-parity}} explains why this is the natural way to divide.</p>
<div class="eg"><p><b>The portfolio on the chart.</b> Exposures: market 1, size 0.4, value 0.5. Factor volatilities 16%, 10%, 10%, correlations 0.25 (market, size), $-0.2$ (market, value), $-0.1$ (size, value). Twenty stocks, each with 30% own risk.</p>
<p>The entries of $F$ are $0.0256$, $0.01$, $0.01$ on the diagonal, and $0.25(0.16)(0.1)=0.004$, $-0.0032$, $-0.001$ off it. Then</p>
$$(Fb)_1=0.0256+0.4(0.004)+0.5(-0.0032)=0.0256$$ $$(Fb)_2=0.004+0.4(0.01)+0.5(-0.001)=0.0075$$ $$(Fb)_3=-0.0032+0.4(-0.001)+0.5(0.01)=0.0014$$
<p>Contributions: $1\times0.0256=0.0256$, $0.4\times0.0075=0.0030$, $0.5\times0.0014=0.0007$. Specific: $\frac{0.09}{20}=0.0045$. The total is $0.0338$, a volatility of 18.4%.</p>
<table><tr><th></th><th>Market</th><th>Size</th><th>Value</th><th>Own risk</th></tr><tr><td>Share of variance</td><td>75.7%</td><td>8.9%</td><td>2.1%</td><td>13.3%</td></tr></table>
<p>The value tilt is larger than the size tilt and still adds much less risk, because value tends to do well when the market does badly.</p></div>

<h3>Why factors should be paid: the arbitrage argument</h3>
<p>Factors carry the risk that cannot be diversified away. They should then also carry the reward. Ross showed in 1976 that a factor structure restricts expected returns even without the CAPM’s assumptions about investors. Here is the argument in its cleanest form, for portfolios so well diversified that $\varepsilon$ is negligible.</p>
<ol class="steps">
<li><p><b>Build a portfolio that costs nothing and has no exposure.</b> Choose $w$ with $w^\top\mathbf 1=0$ and $w^\top B=0$. There are infinitely many as soon as the number of assets exceeds $K+1$.</p></li>
<li><p><b>Its return is certain.</b> The factors drop out and $\varepsilon$ is negligible, so it earns $w^\top\mu$ for sure, where $\mu$ are the expected returns.</p></li>
<li><p><b>That return must be zero.</b> A riskless profit without investment is an arbitrage. Everyone would take it, and prices would move until it was gone.</p></li>
<li><p><b>Translate into linear algebra.</b> $\mu$ is orthogonal to every $w$ that is orthogonal to $\mathbf 1$ and to the columns of $B$. A vector with that property must be a combination of those columns: $$\mu_i=\lambda_0+\sum_kB_{ik}\lambda_k$$</p></li>
</ol>
<p>An asset with no exposures must earn the riskless rate, so $\lambda_0=r_f$. The numbers $\lambda_k$ are the <b>factor premia</b>: the pay for one unit of exposure. In the illustration on the page they are 6% for the market, 2% for size and 3% for value, so the portfolio above should earn $6\%+0.4(2\%)+0.5(3\%)=8.3\%$ a year above cash. For single stocks with real specific risk the equation holds approximately for most of them, which is Ross’s full theorem. The theory does not say which factors exist or whether a premium is positive. That is left to the data.</p>

<h3>Three famous factors</h3>
<p>Two patterns stood out in the data: small companies and cheap companies had earned more than their betas explain. Fama and French built factors as portfolios one can actually hold. Every June stocks are divided by market value into Small and Big at the median, and by the ratio of book value to market value into Low, Medium and High at the 30th and 70th percentiles. This gives six groups.</p>
<ul>
<li><b>Market:</b> the return of all shares minus the riskless rate.</li>
<li><b>SMB, small minus big:</b> the average return of the three Small groups minus that of the three Big groups.</li>
<li><b>HML, high minus low:</b> the average return of the two High groups (cheap, “value” companies) minus that of the two Low groups (expensive, “growth” companies).</li>
</ul>
<p>SMB and HML are long and short in equal amounts. Averaging over the other characteristic keeps the two effects apart: HML compares cheap with expensive companies of similar size.</p>
<p>Why would such a tilt be paid? There are three answers, and they predict different futures. It may be pay for risk, if small and cheap companies suffer most in bad times. Then it should last. It may come from investors who overpay for exciting companies. Then it shrinks once enough people trade against it. Or it was luck, and then it never existed. The list has also grown. A factor for past winners ({{momentum}}) is now standard, and Fama and French later added two more, for profitability and for how much a company invests.</p>

<h3>Estimating the model</h3>
<p>Returns are observed. Of the exposures and the factor returns at least one side is not. What is known decides the method.</p>
<ul>
<li><b>Time series.</b> The factor returns are known, as with SMB. Regress each stock’s returns on them. The slopes are the exposures and the intercept is alpha.</li>
<li><b>Cross section.</b> The exposures are known, for example the stock’s size or industry today. Each month, regress the returns of all stocks on their exposures. The slopes are the factor returns of that month. Averaging the slopes over months, and using their scatter for the error, is the method of Fama and MacBeth. Commercial risk models work this way.</li>
<li><b>Statistics alone.</b> Neither is known. {{principal-components}} finds both, at the price of factors without names.</li>
</ul>
<p>Precision is again the difficulty. The twenty stocks on the page together keep an own risk of $\frac{30\%}{\sqrt{20}}=6.7\%$. With that, 10% factor volatility and 60 months, the standard error of the value exposure is about $\frac{0.067}{0.10\sqrt{60}}=0.087$. The truth on the page is 0.50, and an estimate anywhere between 0.33 and 0.67 would be unremarkable.</p>

<h3>How many factors?</h3>
<p>With such error bars it is easy to find factors that are not there. Each added factor explains a little more of the past, even if it is pure noise. Researchers have published hundreds. If you test 300 useless ideas at the usual 5% level, about 15 will look significant. Harvey, Liu and Zhu therefore argue that a new factor should show a t-statistic above 3, where the usual hurdle is 2. Even at 3 those 300 useless ideas still produce 0.8 false discoveries on average.</p>
<div class="trap"><p><b>Common mistake: calling a factor tilt skill.</b> A manager who holds small, cheap companies will beat the market in many decades without choosing a single stock well. Regress first. Only the intercept is a candidate for skill, and its error bar is wide.</p></div>
<div class="trap"><p><b>Common mistake: treating the specific part as harmless.</b> If a common force is missing from the list, it hides in the $\varepsilon$ of many stocks at once, and the model reports as diversifiable a risk that is not. In August 2007 many quantitative funds learned that their crowded positions were themselves a factor.</p></div>

<h3>What the few reasons bought us</h3>
<p>Five hundred stocks asked for 125,250 numbers and the data could not give them. The assumption that stocks share only a few causes brings this down to 2,006, and the covariance matrix becomes $BFB^\top+D$. The same split shows where a portfolio’s risk comes from: on the chart, 87% from three factors and 13% from twenty companies. Arbitrage ties the expected return to the same exposures. The price is the assumption itself. A cause that is missing from the list is reported as harmless.</p>`,
ex:[
[String.raw`<p>How many numbers does a full covariance matrix of 1,000 stocks contain, and how many does a model with 10 factors need?</p>`,
 String.raw`<p>The full matrix is symmetric, so it has $\frac{n(n+1)}2=\frac{1000\times1001}{2}=500{,}500$ different entries.</p><p>The factor model needs $nK=10{,}000$ exposures, $\frac{10\times11}2=55$ entries of $F$ and 1,000 specific variances, together 11,055. That is 45 times fewer.</p><p>The first count grows like $n^2$ and the second like $n$. Each stock you add brings 11 new numbers and as many new observations as there are months. The amount of data per unknown no longer gets worse as the universe grows.</p>`],
[String.raw`<p>In a one-factor model the market has a volatility of 16%. Stock 1 has beta 1.2 and own risk 20%. Stock 2 has beta 0.8 and own risk 25%. Find their correlation.</p>`,
 String.raw`<p>Only the market connects them. The covariance is $\beta_1\beta_2\sigma_M^2=1.2\times0.8\times0.0256=0.024576$.</p><p>The variances are $1.44\times0.0256+0.04=0.076864$ and $0.64\times0.0256+0.0625=0.078884$, so the volatilities are 27.7% and 28.1%.</p><p>The correlation is $\frac{0.024576}{0.2772\times0.2809}=0.316$. Both stocks follow the market rather closely, with correlations of 0.69 and 0.46, and the correlation between them is the product of the two, $0.69\times0.46=0.32$. In a one-factor world two stocks can never be more alike than each is like the market. If the data show more, a factor is missing.</p>`],
[String.raw`<p>Three well-diversified portfolios depend on one factor only. X has exposure 0.5 and expected excess return 3%. Z has exposure 1.5 and 9%. Y has exposure 1.0 and 7%. Find the arbitrage.</p>`,
 String.raw`<p>X and Z fix the price of the factor. Between them the exposure rises by 1 and the return by 6 points, so $\lambda=6\%$, and both lie on the line $\mu=6\%\times B$. Y should earn 6% and earns 7%.</p><p>Build Y’s exposure from the other two: half in X and half in Z has exposure $\frac12(0.5)+\frac12(1.5)=1$ and expected return $\frac12(3)+\frac12(9)=6\%$.</p><p>Buy 1 of Y and sell 1 of this mix. The cost is zero, the exposure is $1-1=0$, and the return is $7\%-6\%=1\%$ whatever the factor does. Trading pushes Y’s price up and the others down until the point is gone. Note what we did not need: any opinion on whether the factor will rise, or whether 6% is a fair reward for it.</p>`],
[String.raw`<p><b>Harder.</b> Estimate a sample covariance matrix for 500 stocks from 120 months. Show that there are portfolios for which it reports a volatility of exactly zero. What will an optimiser do with them, and why does a factor model not suffer from this?</p>`,
 String.raw`<p>Collect the returns, after subtracting each stock’s average, in a table $X$ with 120 rows and 500 columns. The sample covariance matrix is $S=\frac{1}{119}X^\top X$, and the estimated variance of a portfolio is $w^\top Sw=\frac1{119}\lVert Xw\rVert^2$.</p><p>This is zero whenever $Xw=0$. That is a system of 120 equations in 500 unknowns, and the rows add up to zero because the averages were removed, so at most 119 equations are independent. There remain at least $500-119=381$ independent directions $w$ with $Xw=0$.</p><p>In words: with more stocks than months one can always find combinations that happened not to move at all in the past. They are accidents of the sample. An optimiser sees a riskless asset and takes an enormous position in it. Formally, $S$ has no inverse.</p><p>In the factor model $w^\top\Sigma w\ge\sum_iw_i^2d_i$, which is positive for every portfolio because every stock keeps its own risk $d_i>0$. The structure we imposed tells the optimiser that a perfect hedge does not exist. The same cure appears in a different form as shrinkage in {{black-litterman}}.</p>`]],
f:[['Factor model',String.raw`R_i=\alpha_i+\sum_kB_{ik}f_k+\varepsilon_i`,String.raw`Exposures $B$, factor returns $f$, specific return $\varepsilon$.`],
 ['Covariance from factors',String.raw`\Sigma=BFB^\top+D`,String.raw`$F$ covariance of the factors, $D$ diagonal matrix of specific variances.`],
 ['Portfolio risk by factor',String.raw`\sigma_p^2=\sum_kb_k(Fb)_k+\sum_iw_i^2d_i,\quad b=B^\top w`,'Each term of the first sum is the variance attributed to one factor.'],
 ['Arbitrage pricing',String.raw`E[R_i]=r_f+\sum_kB_{ik}\lambda_k`,String.raw`$\lambda_k$ is the premium for one unit of exposure to factor $k$. Here $R_i$ is the total return.`]],
read:[['ross','','The arbitrage argument. Read the introduction for the idea.'],['ff93','','The three factors, how they are built and what they explain.'],['famamacbeth','','The two-step regression still used every day.'],['hlz','','Why most published factors are probably false.'],['grinold','Chapters on multiple-factor models and risk','How the industry uses all this.']]});

Q.theory('black-litterman',{needs:['efficient-frontier','bayesian-updating','capm-beta'],
body:String.raw`
<h3>The question</h3>
<p>You run a portfolio of three share markets and hold an opinion: Europe will do better than people think. You raise its expected return by two points, run a Markowitz optimiser, and are told to put 81% in Europe and to sell Emerging markets short, about which you said nothing. Fischer Black and Robert Litterman met this problem at Goldman Sachs around 1990. Their clients had opinions on a few markets, optimisers demanded forecasts for all of them, and the results were unusable. Their answer was to change the starting point.</p>

<h3>Why the plain optimiser explodes</h3>
<p>An investor who dislikes variance maximises $w^\top\mu-\frac\delta2w^\top\Sigma w$, where $\mu$ holds expected returns above cash and $\delta$ is the <b>risk aversion</b>. Setting the derivative $\mu-\delta\Sigma w$ to zero gives</p>
$$w=\frac1\delta\,\Sigma^{-1}\mu$$
<p>So a change in $\mu$ is multiplied by $\Sigma^{-1}$, and an inverse is large where the matrix is small. Take two assets, each with 20% volatility, 6% expected excess return and $\delta=2.5$, and raise the return of the second by one point:</p>
<table><tr><th>Correlation</th><th>Weights before</th><th>Weights after</th></tr><tr><td>0</td><td>60%, 60%</td><td>60%, 70%</td></tr><tr><td>0.5</td><td>40%, 40%</td><td>33%, 53%</td></tr><tr><td>0.95</td><td>31%, 31%</td><td>−67%, 133%</td></tr></table>
<p>When two assets are nearly the same, holding one against the other is nearly riskless, and the optimiser treats a one-point difference in guesses as nearly free money. In the language of {{eigenvalues}}, it bets on the directions in which $\Sigma$ has its smallest eigenvalues. Those are also the directions we know least about.</p>

<h3>Step one: ask the market what it believes</h3>
<p>Run the formula backwards. The market portfolio $w_M$ is what all investors hold together. If they are sensible on average, it is optimal for <em>some</em> expected returns. Solve for them:</p>
<div class="def"><p><b>Implied returns.</b></p>$$\Pi=\delta\,\Sigma\,w_M$$<p>These are the excess returns that would make the market portfolio exactly right. This is called reverse optimisation.</p></div>
<p>The risk aversion follows from the market as a whole. Multiply by $w_M^\top$: the market’s excess return is $\delta\sigma_M^2$, so $\delta=\frac{E[R_M]-r}{\sigma_M^2}$. The formula is the CAPM in disguise, since $\Sigma w_M$ holds the covariances with the market. Nothing here is a forecast of ours. It is a neutral starting point, and it has one great virtue: put $\Pi$ into the optimiser and out comes the market portfolio, which you can live with.</p>
<div class="eg"><p><b>The default of the chart: the starting point.</b> Volatilities 16, 20, 22% for the US, Europe and Emerging, all correlations 0.75, market weights 60, 25, 15%, $\delta=2.5$.</p>
<p>For the US: $(\Sigma w_M)_1=0.6(0.0256)+0.25(0.024)+0.15(0.0264)=0.02532$, times 2.5 is 6.33%. In the same way Europe gets 7.34% and Emerging 7.84%. The market already implies that Europe beats the US by 1.01%.</p></div>

<h3>Step two: write the opinion down</h3>
<p>Now your own opinion must take a form that can be mixed with these numbers. A view is a statement about a combination of expected returns, with an error bar:</p>
$$q=P\mu+\text{error},\qquad\text{error}\sim N(0,\Omega)$$
<p>Each row of $P$ picks a combination. With assets in the order US, Europe, Emerging, “Europe beats the US by 3%” is $P=(-1,\,1,\,0)$, $q=0.03$. “Emerging earns 6% above cash” is $P=(0,\,0,\,1)$, $q=0.06$. Several views are several rows. The variance $\Omega$ is small when you are sure.</p>

<h3>Step three: combine the two</h3>
<p>We need a weight for the market’s side as well. Suppose the true expected returns are unknown and spread around the implied ones: $\mu\sim N(\Pi,\,\tau\Sigma)$. The number $\tau$ is small, because an <em>average</em> return is much less uncertain than a single year’s return. Then the problem is one of {{bayesian-updating}} with a normal prior and a normal observation.</p>
<ol class="steps">
<li><p><b>Multiply the densities.</b> By Bayes’ rule the posterior density of $\mu$ is proportional to prior times likelihood. Its logarithm is, up to a constant, $$-\tfrac12(\mu-\Pi)^\top(\tau\Sigma)^{-1}(\mu-\Pi)-\tfrac12(q-P\mu)^\top\Omega^{-1}(q-P\mu)$$ This is a quadratic function of $\mu$, so the posterior is again normal, and its mean is where the function peaks.</p></li>
<li><p><b>Set the derivative to zero.</b> $$(\tau\Sigma)^{-1}(\mu-\Pi)=P^\top\Omega^{-1}(q-P\mu)$$ Left: the pull back to the market. Right: the pull towards the view. The answer is where the two pulls balance.</p></li>
<li><p><b>Collect $\mu$.</b> $$\mu_{BL}=\big[(\tau\Sigma)^{-1}+P^\top\Omega^{-1}P\big]^{-1}\big[(\tau\Sigma)^{-1}\Pi+P^\top\Omega^{-1}q\big]$$ This is the famous formula. Inverse variances are called precisions, so it is a precision-weighted average of $\Pi$ and $q$. With one asset it reads $\frac{\Pi/(\tau\sigma^2)+q/\omega}{1/(\tau\sigma^2)+1/\omega}$.</p></li>
</ol>

<h3>One view, and the result that explains everything</h3>
<p>For a single view the big formula collapses. Let $V=P\Sigma P^\top$ be the variance of the view portfolio and $\omega$ the variance of the view’s error. Define the <b>confidence</b></p>
$$c=\frac{\tau V}{\tau V+\omega}$$
<p>Multiply step 2 from the left by $P\tau\Sigma$. This gives $P\mu-P\Pi=\frac{\tau V}{\omega}(q-P\mu)$, one equation for the single number $P\mu$. Its solution is $P\mu=P\Pi+c\,(q-P\Pi)$: the blend covers the fraction $c$ of the distance from the market to your view. Put this back into step 2 and use $\frac{\tau}{\omega}(1-c)=\frac cV$:</p>
$$\mu_{BL}=\Pi+\Sigma P^\top\,\frac{c\,(q-P\Pi)}{V}$$
<p>All returns move, including those without a view, each in proportion to its covariance with the view portfolio. If Europe is going to surprise, a correlated Emerging market probably will too. Now feed this into the optimiser. The $\Sigma$ in front cancels with $\Sigma^{-1}$:</p>
<div class="thm"><p><b>Result: the tilt.</b></p>$$w_{BL}=\frac1\delta\Sigma^{-1}\mu_{BL}=w_M+P^\top\,\frac{c\,(q-P\Pi)}{\delta\,V}$$<p>The best portfolio is the market portfolio plus a position in the view portfolio, and nothing else.</p></div>
<p>Several views work the same way. By step 2, $\mu_{BL}-\Pi$ is always $\tau\Sigma P^\top$ times a column of numbers, one per view, so the $\Sigma$ cancels again and the tilt is a mix of the view portfolios.</p>
<p>Compare the plain optimiser. It was told that Europe rises and that everything correlated with Europe stays put. It read this as a mispricing and sold Emerging against it. Black-Litterman moves the correlated returns consistently, so there is no false mispricing to exploit.</p>

<div class="eg"><p><b>The default of the chart: the view.</b> Europe beats the US by 3%, where the market implies 1.01%. Confidence 50%.</p>
<p><b>The view portfolio.</b> $V=0.0256+0.04-2(0.024)=0.0176$.</p>
<p><b>The tilt.</b> $\frac{0.5\,(0.03-0.010075)}{2.5\times0.0176}=\frac{0.0099625}{0.044}=0.226$. Move 22.6% of the money from the US to Europe: $37.4$, $47.6$ and $15\%$.</p>
<p><b>The plain optimiser</b> with Europe’s return set to 9.33% gives 30, 81 and $-7\%$, with 4% borrowed. Its change in weights is the Europe column of $\Sigma^{-1}$, which is $(-37.5,\,70,\,-27.3)$, times $\frac{0.0199}{2.5}$. There you can see the unwanted trade in Emerging.</p></div>

<h3>How it is used, and where it goes wrong</h3>
<p>The parameter that causes most confusion is $\tau$. For one view, only $c$ matters for the weights, and $c$ depends on the ratio $\tau/\omega$ alone. You can fix $\tau$ at a small value (0.025 to 0.05 is common) and express your certainty through $\omega$, or do as this page does and choose $c$ directly. He and Litterman set $\omega=\tau V$, which is $c=50\%$: they count the view as exactly as trustworthy as the market.</p>
<p>One simplification should be named. We do not know $\mu$, and that adds to the risk of holding anything. A strict treatment puts $\Sigma$ plus the posterior variance of $\mu$ into the optimiser. That addition is at most $\tau\Sigma$, which is 5% of $\Sigma$ or less for the usual $\tau$, and the page leaves it out.</p>

<p>The method repairs $\mu$ and takes $\Sigma$ as given. But the optimiser bets on the smallest eigenvalues of $\Sigma$, and a sample covariance matrix $S$ makes those too small. The same medicine helps: pull $S$ towards a simple target $T_0$, $\Sigma_{\text{shrunk}}=k\,T_0+(1-k)\,S$. {{covariance-estimation}} derives how far, and Exercise 4 does it for a single correlation.</p>
<div class="trap"><p><b>Common mistake: calling a high forecast a bullish view.</b> A view only matters in comparison with what is already implied. Expecting 6% from Emerging sounds positive. The market implies 7.8%, so the correct reaction is to sell some. See Exercise 3.</p></div>
<div class="trap"><p><b>Common mistake: thinking the method finds good views.</b> It limits the damage of bad ones. If your views are no better than a coin toss, the tilt adds risk and nothing else, only less of it.</p></div>

<h3>Back to Europe</h3>
<p>You liked Europe and the optimiser answered with 81% in Europe and a sale of Emerging markets. It had treated your opinion as certain and everything else as unmoved. The repair has three steps: read from the market weights what the market believes, state the opinion with an error bar, and average the two by their precision. What comes out is the market portfolio plus one trade: 22.6% of the money moves from the US to Europe, and Emerging stays at 15%. The size of the trade is set by your confidence and by how far your view lies from the market’s.</p>`,
ex:[
[String.raw`<p>The market consists of 60% shares (volatility 16%) and 40% bonds (volatility 6%), with correlation 0.1. With risk aversion $\delta=3$, what excess returns does it imply?</p>`,
 String.raw`<p>Implied returns are $\Pi=\delta\Sigma w_M$, so we need the covariance of each asset with the market portfolio.</p><p>The covariance between the two is $0.1\times0.16\times0.06=0.00096$. Shares: $0.6(0.0256)+0.4(0.00096)=0.015744$. Bonds: $0.6(0.00096)+0.4(0.0036)=0.002016$.</p><p>Multiply by 3: shares 4.72% and bonds 0.60% above cash. The result says that somebody who holds 60/40 and expects much more than 0.6% extra from bonds is contradicting himself: with such a belief the optimal portfolio would hold more of them. Reverse optimisation is useful for this alone. It shows people what their portfolio says they believe.</p>`],
[String.raw`<p>In the setting of the chart you prefer to state your uncertainty directly: Europe beats the US by 3%, give or take 2 points (one standard deviation). With $\tau=0.05$, find the confidence and the new weights.</p>`,
 String.raw`<p>The variance of the view is $\omega=0.02^2=0.0004$. The prior variance of the difference is $\tau V=0.05\times0.0176=0.00088$, a standard deviation of 3.0 points.</p><p>The confidence is $c=\frac{0.00088}{0.00088+0.0004}=0.6875$. Your view is more precise than the market’s opinion about this difference, so it gets more than half of the weight.</p><p>The tilt is $\frac{0.6875\times0.019925}{0.044}=0.311$. The weights become $60-31.1=28.9\%$, $25+31.1=56.1\%$ and 15%. Here the choice of $\tau$ does matter, since $\omega$ is fixed: with $\tau=0.025$ the confidence would be 52% and the tilt 23.7%. State the view in points and you must take $\tau$ seriously. State it as a confidence and you need not.</p>`],
[String.raw`<p>You are asked for a view on Emerging markets and say, in good spirits, “6% above cash”. Your confidence is 50%. What happens to its weight?</p>`,
 String.raw`<p>This is an absolute view, $P=(0,0,1)$ and $q=0.06$. The implied return is 7.84%, so the gap is $q-P\Pi=-1.84$ points. The optimistic-sounding view is a pessimistic one.</p><p>$V$ is the variance of Emerging, $0.22^2=0.0484$. The tilt is $\frac{0.5\times(-0.018375)}{2.5\times0.0484}=-0.0759$. The weight falls from 15% to 7.4%, and the money goes into cash because the view portfolio is Emerging alone.</p><p>Every price already contains an opinion. Good news is worth trading on only if it is better than the news in the price. The same holds for a company that reports record profits and falls on the day.</p>`],
[String.raw`<p><b>Harder.</b> You estimate a correlation as $s$ with sampling variance $v$. You also know that such correlations are usually near a value $f$, and that the true one typically differs from $f$ by $b$. Find the mix $k f+(1-k)s$ with the smallest expected squared error. Apply it to an estimate of 0.6 from 36 months, with $f=0.3$ and $b=0.1$. (The sampling error of a correlation is about $\frac{1-\rho^2}{\sqrt T}$.)</p>`,
 String.raw`<p>Let $\theta$ be the true value. The error of the mix is $k(f-\theta)+(1-k)(s-\theta)$. The first part is a fixed bias of size $b$, the second is noise with mean zero and variance $v$. In the expected square the cross term vanishes because the noise has mean zero: $$E[\text{error}^2]=k^2b^2+(1-k)^2v$$</p><p>Differentiate: $2kb^2-2(1-k)v=0$, so $$k=\frac{v}{v+b^2}$$ The second derivative $2b^2+2v$ is positive, so this is the minimum. Trust the target more when the data are noisy, less when the target is far from the truth.</p><p>Numbers: around $\rho=0.3$ the sampling error is $\frac{0.91}{\sqrt{36}}=0.152$, so $v=0.0230$. With $b^2=0.01$, $k=\frac{0.0230}{0.0330}=0.70$. The improved estimate is $0.7\times0.3+0.3\times0.6=0.39$.</p><p>Three years of data should move you only 30% of the way from a sensible guess. It is the same formula as the confidence $c$, with the roles named differently, and the same one that governs {{kalman-filter}}.</p>`]],
f:[['Implied returns',String.raw`\Pi=\delta\,\Sigma\,w_M,\qquad\delta=\frac{E[R_M]-r}{\sigma_M^2}`,String.raw`Excess returns that make the market weights $w_M$ optimal for risk aversion $\delta$.`],
 ['Black-Litterman mean',String.raw`\mu_{BL}=\big[(\tau\Sigma)^{-1}+P^\top\Omega^{-1}P\big]^{-1}\big[(\tau\Sigma)^{-1}\Pi+P^\top\Omega^{-1}q\big]`,String.raw`Views $q=P\mu+$ error with covariance $\Omega$, prior uncertainty $\tau\Sigma$.`],
 ['Tilt for one view',String.raw`w_{BL}=w_M+P^\top\frac{c\,(q-P\Pi)}{\delta\,P\Sigma P^\top}`,String.raw`Confidence $c=\frac{\tau V}{\tau V+\omega}$ with $V=P\Sigma P^\top$.`],
 ['Shrinkage',String.raw`\Sigma_{\text{shrunk}}=k\,T_0+(1-k)\,S,\quad k=\frac{\text{variance}}{\text{variance}+\text{bias}^2}`,String.raw`$S$ sample matrix, $T_0$ simple target. The second formula is for a single number.`]],
read:[['bl','','The original article, written for people who run portfolios.'],['helitterman','','The tilt result with a worked seven-country example. The best next step.'],['ledoit','','Shrinkage explained with humour and numbers.'],['michaud','','The problem to which all this is the answer.']]});

Q.theory('risk-parity',{needs:['derivatives','diversification','efficient-frontier'],
body:String.raw`
<h3>The question</h3>
<p>A fund holds 60% shares and 40% bonds and calls itself balanced. In a year when shares fall by a third it loses about a fifth of its value, and what the bonds did hardly matters. So in what sense was it balanced? The money was. To say anything about the risk we need a way to split one number, the volatility of the whole, into parts that belong to the assets. This is less obvious than it sounds, because volatilities do not add up.</p>

<h3>Marginal risk: what the next euro does</h3>
<p>Let $w$ be the weights, $\Sigma$ the covariance matrix and $\sigma(w)=\sqrt{w^\top\Sigma w}$ the portfolio volatility. How much does the volatility change if we hold a little more of asset $i$? That is a derivative. By the chain rule for the square root, and because the derivative of $w^\top\Sigma w$ is $2\Sigma w$,</p>
$$MR_i=\frac{\partial\sigma}{\partial w_i}=\frac{(\Sigma w)_i}{\sigma(w)}$$
<p>The entry $(\Sigma w)_i$ is the covariance of asset $i$ with the portfolio, so $MR_i=\rho_{ip}\,\sigma_i$, its own volatility times its correlation with everything you hold. A volatile asset that moves on its own adds little.</p>
<div class="def"><p><b>Definition: risk contribution.</b> The marginal risk times the amount held: $$RC_i=w_i\,\frac{(\Sigma w)_i}{\sigma(w)}$$</p></div>

<h3>Why the contributions add up</h3>
<div class="thm"><p><b>Euler’s theorem.</b> If doubling, tripling or scaling the weights by any $t>0$ scales the risk by the same $t$, that is $\sigma(tw)=t\,\sigma(w)$, then $$\sum_iw_i\frac{\partial\sigma}{\partial w_i}=\sigma(w)$$</p></div>
<ol class="steps">
<li><p><b>Check the condition.</b> $\sigma(tw)=\sqrt{t^2\,w^\top\Sigma w}=t\,\sigma(w)$. Volatility passes.</p></li>
<li><p><b>Differentiate both sides with respect to $t$.</b> On the left, each weight $tw_i$ changes at the speed $w_i$, so the chain rule gives $\sum_iw_i\,\frac{\partial\sigma}{\partial w_i}(tw)$. On the right we get $\sigma(w)$.</p></li>
<li><p><b>Set $t=1$.</b> That is the claim.</p></li>
</ol>
<p>So $\sum_iRC_i=\sigma$ with nothing left over. The proof used only the scaling property. Value at risk and expected shortfall scale in the same way, and their contributions add up for the same reason (see {{value-at-risk}}).</p>
<div class="eg"><p><b>The 60/40 portfolio, the default of the chart.</b> Volatilities 16% and 6%, correlation 0.1. All inputs are round numbers for illustration.</p>
<p>Covariance: $0.1\times0.16\times0.06=0.00096$. The products with the weights:</p>
$$(\Sigma w)_1=0.6(0.0256)+0.4(0.00096)=0.015744$$ $$(\Sigma w)_2=0.6(0.00096)+0.4(0.0036)=0.002016$$
<p>Times the weights: $0.6\times0.015744=0.0094464$ and $0.4\times0.002016=0.0008064$. The sum is the variance, $0.0102528$, a volatility of 10.13%.</p>
<p>Shares are responsible for $\frac{0.0094464}{0.0102528}=92.1\%$ and bonds for 7.9%. In volatility points: 9.33 and 0.80. Counting bets by risk, this portfolio holds $\frac1{0.921^2+0.079^2}=1.17$ of them.</p></div>

<h3>Balancing the risk: inverse volatility</h3>
<p>Once the shares of the risk can be measured, they can be chosen. Risk parity asks for $RC_1=RC_2=\dots=RC_n$. For two assets this can be solved by hand. The condition is</p>
$$w_1(w_1\sigma_1^2+w_2\rho\sigma_1\sigma_2)=w_2(w_2\sigma_2^2+w_1\rho\sigma_1\sigma_2)$$
<p>The mixed terms are equal and cancel, whatever $\rho$ is. What remains is $w_1\sigma_1=w_2\sigma_2$, so</p>
$$w_i=\frac{1/\sigma_i}{1/\sigma_1+1/\sigma_2}$$
<p>Each asset gets money in proportion to one over its volatility. Here this means $\frac{1/16}{1/16+1/6}=27.3\%$ shares and 72.7% bonds. With more than two assets the same rule works if all correlations are equal: then $(\Sigma w)_i$, for $w_i=\frac{x}{\sigma_i}$, is $x\sigma_i\,(1+(n-1)\rho)$, and multiplying by $w_i$ gives $x^2(1+(n-1)\rho)$, the same for everyone.</p>

<h3>The general case needs a small algorithm</h3>
<p>With different correlations there is no formula, but there is a neat trick. Consider</p>
$$\min_{y>0}\ \tfrac12\,y^\top\Sigma y-\sum_i\ln y_i$$
<ol class="steps">
<li><p><b>Look at the derivative.</b> $(\Sigma y)_i-\frac1{y_i}=0$, which is the same as $y_i(\Sigma y)_i=1$ for every $i$. At the minimum all risk contributions are equal.</p></li>
<li><p><b>There is exactly one solution.</b> The first term is convex and $-\ln$ is strictly convex, so the function is a bowl. It rises to infinity when some $y_i$ goes to zero or to infinity, so the bowl has a bottom.</p></li>
<li><p><b>Solve one coordinate at a time.</b> With the others held fixed, let $c_i=\sum_{j\neq i}\Sigma_{ij}y_j$. The condition is the quadratic equation $\Sigma_{ii}y_i^2+c_iy_i-1=0$, whose positive root is $$y_i=\frac{-c_i+\sqrt{c_i^2+4\Sigma_{ii}}}{2\Sigma_{ii}}$$ Go round the assets again and again. Each step lowers the function, and a few dozen rounds give many digits.</p></li>
<li><p><b>Scale at the end.</b> Divide by the sum. Scaling multiplies all contributions by the same factor, so they stay equal.</p></li>
</ol>
<p>The page adds a third asset, commodities, with a volatility of 18% and correlations of 0.3 with shares and 0 with bonds. The algorithm gives 20.0% shares, 61.2% bonds and 18.8% commodities, close to the inverse volatility weights of 22.0, 58.5 and 19.5%.</p>

<h3>When is it the best portfolio?</h3>
<p>Equal risk is a choice of ours. Is it also a good one? That depends on what the assets earn.</p>
<div class="thm"><p><b>Result.</b> If all assets have the same Sharpe ratio $s$ and all pairs the same correlation $\rho$, the tangency portfolio is the inverse volatility portfolio.</p></div>
<ol class="steps">
<li><p><b>Separate volatilities and correlations.</b> Write $\Sigma=\Lambda R\Lambda$, where $\Lambda$ is the diagonal matrix of volatilities. The excess returns are $e=s\,\Lambda\mathbf 1$.</p></li>
<li><p><b>Apply the tangency formula</b> of {{efficient-frontier}}: $w\propto\Sigma^{-1}e=\Lambda^{-1}R^{-1}\Lambda^{-1}\,s\Lambda\mathbf 1=s\,\Lambda^{-1}R^{-1}\mathbf 1$.</p></li>
<li><p><b>Use the equal correlations.</b> Every row of $R$ adds up to the same number, $1+(n-1)\rho$. So $R\mathbf 1$ is a multiple of $\mathbf 1$, and therefore $R^{-1}\mathbf 1$ is too. What is left is $w\propto\Lambda^{-1}\mathbf 1$, that is $w_i\propto\frac1{\sigma_i}$. $\blacksquare$</p></li>
</ol>
<p>There is a more general reading. At the tangency portfolio $\Sigma w$ is proportional to $e$, so asset $i$’s share of the risk equals its share of the expected excess return, $w_ie_i/\sum_jw_je_j$. Equal risk is optimal exactly when you believe that every asset brings home the same amount. It is a sensible belief for somebody who knows nothing about expected returns, and it <em>is</em> a belief.</p>

<h3>The price: leverage</h3>
<p>A portfolio of mostly bonds is calm, and calm is not what every investor ordered. The equal-risk portfolio of the three assets has a volatility of only 6.6%. An investor who wants the 10% of the 60/40 fund must hold it $\frac{10}{6.63}=1.51$ times, which means borrowing 51 cents for every euro of their own. Is it worth it? Take the belief just described and let every asset earn 0.3 above cash per unit of its volatility, so 4.8%, 1.8% and 5.4%. Then the 60/40 mix earns 3.6% with a [[sharpe|Sharpe ratio]] of 0.36, and equal risk has 0.464. The best possible mix has 0.465, so with these correlations equal risk is as good as optimal. Scaled to 10% volatility, equal risk earns 4.6% above cash. If borrowing costs one point more than cash pays, half a point of the gain is lost.</p>

<h3>What the critics say</h3>
<ul>
<li><b>It assumes bonds are paid like shares.</b> Between the early 1980s and 2021 falling interest rates gave bonds a long run of gains. Backtests of risk parity from that period lean on something that cannot repeat from a low rate.</li>
<li><b>It borrows.</b> Leverage can be withdrawn at the worst moment. Asness, Frazzini and Pedersen turn this around: because many investors cannot or will not borrow, they overpay for risky assets, and those who can borrow are rewarded for holding safe ones.</li>
<li><b>It depends on what you call an asset.</b> Add a second, nearly identical share index as a separate line and the portfolio shifts towards shares. Equal risk across labels is not equal risk across causes. Many apply it to the factors of {{factor-models}} instead.</li>
</ul>
<div class="trap"><p><b>Common mistake: relying on last decade’s correlation.</b> In 2022 inflation and rising rates pushed shares and bonds down together. For a leveraged holder of bonds this is the bad scenario. Set the correlation to 0.7: the unlevered risk rises from 6.6% to 7.7%, and a portfolio already borrowed to the limit has to sell.</p></div>
<div class="trap"><p><b>Common mistake: reading a risk contribution as what is saved by selling the asset.</b> A contribution is a derivative times an amount and describes small changes. Sell the bonds in the 60/40 fund and hold cash, and the volatility falls from 10.13% to 9.6%, by 0.53 points and not by 0.80.</p></div>

<h3>Was the fund balanced?</h3>
<p>Its money was, its risk was not. The derivative of the volatility, times the amount held, splits the risk into parts that add up, and in the 60/40 fund shares carry 92.1% of it. To give both halves the same risk, hold each asset in proportion to one over its volatility: 27.3% shares and 72.7% bonds. With more assets a short algorithm does the same. The result needs no forecast of returns, only the belief that all assets pay equally for their risk, and it needs borrowed money if you want more than a quiet ride.</p>`,
ex:[
[String.raw`<p>Two assets have volatilities of 20% and 5%. Find the risk parity weights and check the contributions for a correlation of 0.2.</p>`,
 String.raw`<p>Inverse volatilities are $\frac1{0.20}=5$ and $\frac1{0.05}=20$. The weights are $\frac{5}{25}=20\%$ and $\frac{20}{25}=80\%$. The correlation does not enter with two assets.</p><p>Check: the covariance is $0.2\times0.2\times0.05=0.002$. $(\Sigma w)_1=0.2(0.04)+0.8(0.002)=0.0096$ and $(\Sigma w)_2=0.2(0.002)+0.8(0.0025)=0.0024$.</p><p>Contributions to the variance: $0.2\times0.0096=0.00192$ and $0.8\times0.0024=0.00192$. They are equal, and the volatility is $\sqrt{0.00384}=6.2\%$. The calm asset gets four times the money because it moves a quarter as much.</p>`],
[String.raw`<p>A portfolio has a third of its money in each of the three assets of the page. Which one contributes the most risk, and which the least? Use correlations of 0.1 (shares, bonds), 0.3 (shares, commodities) and 0 (bonds, commodities).</p>`,
 String.raw`<p>With equal weights the contribution of an asset is proportional to its row sum in $\Sigma$, because $(\Sigma w)_i=\frac13\sum_j\Sigma_{ij}$.</p><p>Shares: $0.0256+0.1(0.16)(0.06)+0.3(0.16)(0.18)=0.0256+0.00096+0.00864=0.0352$. Bonds: $0.00096+0.0036+0=0.00456$. Commodities: $0.00864+0+0.0324=0.04104$.</p><p>The sum is $0.0808$, so the shares are 43.6%, 5.6% and 50.8%. Equal money gives bonds a twentieth of the influence of the others. Notice that more than a quarter of the contribution of shares comes from their correlation with the rest, which a table of volatilities alone would not show.</p>`],
[String.raw`<p>Shares have 16% volatility, bonds 6%, and the correlation is now $-0.3$. A portfolio has 80% in shares and 20% in bonds. Compute the risk contributions. How can a contribution be negative, and does it mean the bonds are riskless?</p>`,
 String.raw`<p>The covariance is $-0.3\times0.16\times0.06=-0.00288$. $(\Sigma w)_1=0.8(0.0256)+0.2(-0.00288)=0.019904$ and $(\Sigma w)_2=0.8(-0.00288)+0.2(0.0036)=-0.001584$.</p><p>Contributions to the variance: $0.8\times0.019904=0.0159232$ and $0.2\times(-0.001584)=-0.0003168$. The variance is $0.0156064$ and the volatility 12.5%. Shares carry 102.0% of the risk and bonds $-2.0\%$.</p><p>A negative contribution means that a little more of the asset would <em>lower</em> the risk. The bonds act as insurance. They are still risky alone, and the effect does not last. The marginal risk of bonds is zero when $w_2\sigma_2=0.3\,w_1\sigma_1$, that is at $w_2=0.8\,w_1$, about 44% bonds. For a given holding of shares this is the perfect amount of insurance. Beyond it every further bond adds risk like anything else.</p>`],
[String.raw`<p><b>Harder.</b> Show that the volatility of the equal-risk portfolio always lies between that of the least-risk long-only portfolio and that of equal weights. (Hint: the trick with the logarithm.)</p>`,
 String.raw`<p>Let $w^E$ be the equal-risk weights and $c=\sum_i\ln w^E_i$. Consider the problem: minimise $\frac12w^\top\Sigma w$ over all positive $w$ with $\sum_i\ln w_i\ge c$. The function is convex and so is the set of allowed $w$, so a point that satisfies the multiplier condition is the minimum. That condition is $(\Sigma w)_i=\frac{\lambda}{w_i}$ with $\lambda>0$, which says that all $w_i(\Sigma w)_i$ are equal. The equal-risk portfolio satisfies it. So <b>it has the least risk among all portfolios whose sum of logs is at least $c$</b>.</p><p>Upper bound: among weights that add up to one, $\sum_i\ln w_i$ is largest for equal weights, because the logarithm is concave (the average of logs is at most the log of the average, $\ln\frac1n$). So equal weights satisfy the constraint and cannot have less risk than $w^E$.</p><p>Lower bound: the least-risk portfolio minimises over all long-only weights with sum one, a set that contains $w^E$. So it cannot have more risk.</p><p>For the three assets of the page: $5.61\%\le6.63\%\le9.48\%$. Risk parity is a compromise between two portfolios that need no return forecasts: one trusts the covariance matrix completely and ends up with 86% in bonds, the other does not trust it at all.</p>`]],
f:[['Marginal risk',String.raw`\frac{\partial\sigma}{\partial w_i}=\frac{(\Sigma w)_i}{\sigma}=\rho_{ip}\,\sigma_i`,String.raw`Change of portfolio volatility per unit of weight. $\rho_{ip}$ is the correlation of asset $i$ with the portfolio.`],
 ['Risk contribution',String.raw`RC_i=w_i\frac{(\Sigma w)_i}{\sigma},\qquad\sum_iRC_i=\sigma`,'Adds up by Euler’s theorem.'],
 ['Inverse volatility weights',String.raw`w_i=\frac{1/\sigma_i}{\sum_j1/\sigma_j}`,'Equal risk for two assets, or when all correlations are equal.'],
 ['Equal-risk condition',String.raw`y_i(\Sigma y)_i=1\ \text{ for all }i,\quad w=\frac{y}{\sum_jy_j}`,String.raw`Solution of $\min\frac12y^\top\Sigma y-\sum_i\ln y_i$.`]],
read:[['maillard','','The properties proved here, with real portfolios.'],['asness','','Why borrowing constraints may make safe assets cheap.'],['luenberger','Chapter on mean-variance portfolio theory','The tangency portfolio that risk parity is compared with.']]});

Q.theory('sharpe-and-drawdown',{needs:['estimation','confidence-and-tests','geometric-brownian-motion'],
body:String.raw`
<h3>The question</h3>
<p>Two funds. One earned 12% a year, the other 8%. Which is better? The answer cannot be “the first”, because you could have doubled the second with borrowed money. We need a number that borrowing cannot change. And once we have it, we need to know two things that fact sheets leave out: how uncertain that number is, and what it feels like to live with.</p>

<h3>A number that borrowing cannot change</h3>
<div class="def"><p><b>Definition: Sharpe ratio.</b> $$S=\frac{E[R]-r}{\sigma}$$ The average return above cash per unit of volatility. Unless stated otherwise it is quoted per year.</p></div>
<p>Hold a strategy $L$ times over, borrowing at $r$. The excess return becomes $L(E[R]-r)$ and the volatility $L\sigma$. The factor $L$ cancels. So the ratio describes the <em>strategy</em>, while leverage is a separate decision about size.</p>
<p>Now compare the two funds. Let cash pay 2%, and let the first have a volatility of 20% and the second 10%. The ratios are $\frac{12-2}{20}=0.5$ and $\frac{8-2}{10}=0.6$. The second is better. Held twice, with borrowed money, it earns $2\times8-2=14\%$ at the same 20% volatility as the first.</p>
<p>The same ratio has appeared before. In {{efficient-frontier}} it is the slope of the capital market line, and in {{kelly-criterion}} the best possible growth above cash is $\frac12S^2$. </p>

<h3>From months to years</h3>
<p>Returns are recorded by the day or the month, and the ratio is quoted by the year. The step between them hides an assumption. Let $m$ and $s$ be the mean and standard deviation of the excess return of one period, and let a year have $q$ periods.</p>
<ol class="steps">
<li><p><b>Means add.</b> The sum of $q$ periods has mean $qm$.</p></li>
<li><p><b>Variances add only if the periods are uncorrelated.</b> In that case the sum has variance $qs^2$ and standard deviation $s\sqrt q$.</p></li>
<li><p><b>Divide.</b> $\frac{qm}{s\sqrt q}=\sqrt q\,\frac ms$. So the yearly ratio is $\sqrt{12}$ times the monthly one, or $\sqrt{252}$ times the daily one.</p></li>
<li><p><b>If periods are correlated,</b> count the covariances. Two periods $k$ apart have covariance $\rho_ks^2$, and there are $q-k$ such pairs in a year, each counted twice: $$\operatorname{Var}=s^2\Big(q+2\sum_{k=1}^{q-1}(q-k)\rho_k\Big)$$</p></li>
</ol>
<div class="thm"><p><b>Annualising a Sharpe ratio (Lo, 2002).</b></p>$$S_{\text{year}}=\eta\,\frac ms,\qquad\eta=\frac{q}{\sqrt{q+2\sum_{k=1}^{q-1}(q-k)\rho_k}}$$<p>With no autocorrelation $\eta=\sqrt q$.</p></div>
<p>A fund that holds things that rarely trade reports smooth returns, because this month’s price is partly last month’s. Suppose neighbouring months have correlation 0.3 and others none. Then $\eta=\frac{12}{\sqrt{12+2\times11\times0.3}}=2.78$ and not $3.46$: the usual rule overstates the ratio by 24%. Lo found cases in hedge fund data where the overstatement reached 65%.</p>

<h3>The error bar</h3>
<p>Here is the first thing the fact sheet leaves out. The estimate $\hat S=\hat m/\hat s$ from $T$ periods inherits errors from both parts. Assume independent normal returns.</p>
<ol class="steps">
<li><p><b>Know the two errors.</b> $\operatorname{Var}(\hat m)=\frac{s^2}T$, and for normal data $\operatorname{Var}(\hat s^2)\approx\frac{2s^4}T$. The two estimates are independent of each other.</p></li>
<li><p><b>See how each moves the ratio.</b> With $S=m\,(s^2)^{-1/2}$ the derivatives are $\frac{\partial S}{\partial m}=\frac1s$ and $\frac{\partial S}{\partial s^2}=-\frac{m}{2s^3}$.</p></li>
<li><p><b>Combine.</b> For small errors a function moves by derivative times error, so the variances add with squared derivatives: $$\operatorname{Var}(\hat S)\approx\frac1{s^2}\cdot\frac{s^2}T+\frac{m^2}{4s^6}\cdot\frac{2s^4}T=\frac{1+\frac12S^2}{T}$$</p></li>
</ol>
<p>Here $S$ is the ratio <em>per period</em>. A monthly ratio is around 0.2, so the term $\frac12S^2$ hardly matters and nearly all the uncertainty comes from the mean. In yearly terms:</p>
<div class="thm"><p><b>Rule of thumb.</b></p>$$\text{SE}(\hat S_{\text{year}})\approx\frac{1}{\sqrt{\text{years}}},\qquad t\approx S\sqrt{\text{years}}$$<p>The second formula is the first one turned round: the t-statistic for “is the true mean above zero” is the Sharpe ratio times the square root of the number of years.</p></div>
<div class="eg"><p><b>The strategy on the chart.</b> $S=0.8$, volatility 15%, ten years. The error is $\sqrt{\frac{1+0.64/24}{10}}=0.32$, so a measured 0.8 is compatible with anything from 0.17 to 1.43. To reach $t=1.96$ takes $(1.96/0.8)^2\approx6$ years. A ratio of 0.5 takes over 15 years, and 0.3, which is good for a share index, takes 43.</p></div>

<h3>The chance of losing money</h3>
<p>The second thing left out is what the number feels like. Suppose 0.8 is the true ratio. Let the strategy follow {{geometric-brownian-motion}} with cash at zero, so $E[R]=S\sigma$. After $T$ years the logarithm of your money is normal with mean $(S\sigma-\frac12\sigma^2)T$ and standard deviation $\sigma\sqrt T$. You have lost if it is negative:</p>
$$P(\text{loss after }T)=N\Big(-\big(S-\tfrac\sigma2\big)\sqrt T\Big)$$
<p>With the default settings $S-\frac\sigma2=0.725$:</p>
<table><tr><th>Horizon</th><th>1 day</th><th>1 week</th><th>1 month</th><th>1 quarter</th><th>1 year</th><th>3 years</th><th>10 years</th></tr><tr><td>Chance of a loss</td><td>48%</td><td>46%</td><td>42%</td><td>36%</td><td>23%</td><td>10%</td><td>1.1%</td></tr></table>
<p>The same strategy looks like a coin toss every day and like a near certainty over a decade. Someone who checks the account daily sees almost only noise and receives a small sting on nearly half of all days.</p>

<h3>Drawdowns: how far below the peak</h3>
<p>Investors compare their account with its best day more than with its start. The [[drawdown|drawdown]] is the distance below the highest value so far. It is what makes investors leave, and it depends on the whole path. Measure it in log terms and let $m=S\sigma-\frac12\sigma^2$ be the growth rate. How often are you far below the peak? Look at the chart backwards from today. Being $x$ below the past maximum means that the reversed path, which drifts <em>down</em> at rate $m$, at some point rose by $x$.</p>
<p>The probability of ever moving by $x$ against a drift follows from a fair-game argument ({{martingales}}). For a path $X$ with drift $m$ and volatility $\sigma$, the quantity $e^{-2mX/\sigma^2}$ has constant expectation. It starts at 1. If the path ever reaches $-x$ it equals $e^{2mx/\sigma^2}$ there, and if not it dies out to 0. So $1=P\,e^{2mx/\sigma^2}$, and</p>
$$P(\text{drawdown}>x)=e^{-2mx/\sigma^2}$$
<p>For the default strategy, $m=0.10875$. At a random moment you are more than 10% below the peak ($x=\ln\frac1{0.9}=0.105$) with probability 36%, and more than 20% below with probability 12%. A good strategy, and one day in eight or nine it is down by a fifth.</p>
<p><b>The worst drawdown of a whole career</b> has no simple formula, but Magdon-Ismail and co-authors worked out how it grows with time. In log terms:</p>
<ul>
<li><b>Without drift</b> it grows like the random walk itself: $E[MDD]=\sqrt{\frac\pi2}\,\sigma\sqrt T\approx1.25\,\sigma\sqrt T$.</li>
<li><b>With upward drift</b> it grows only like a logarithm, for large $T$: $$E[MDD]\approx\frac{\sigma^2}{m}\Big(0.635+\tfrac12\ln T+\ln\tfrac m\sigma\Big)$$</li>
</ul>
<p>The logarithm has a reason. With upward drift each new peak starts a fresh attempt at a deep fall, and the depths of these attempts have the exponential tail found above. The largest of $n$ exponential draws grows like $\ln n$, and the number of attempts grows with time. For the default strategy the formula gives 0.30 after ten years and 0.37 after twenty. Our simulation with fine steps gives 0.32 and 0.39. As a loss, 0.32 means $1-e^{-0.32}=27\%$. <b>The worst drawdown is always still ahead of you, and it arrives without anything being broken.</b></p>

<h3>Relatives of the Sharpe ratio</h3>
<p>Each relative keeps the reward above the line and changes what counts as risk.</p>
<ul>
<li><b>Treynor ratio:</b> divides by beta. It suits a fund that is one small part of a large portfolio, where only the shared risk remains ({{capm-beta}}).</li>
<li><b>Information ratio:</b> replaces cash by a benchmark, and volatility by the volatility of the difference. It is the working tool of {{performance-attribution}}.</li>
<li><b>Sortino ratio:</b> divides by the downside deviation, the square root of the average of $\min(R-r,0)^2$. Upward swings are not punished.</li>
<li><b>Calmar ratio:</b> yearly return divided by the worst drawdown. Easy to feel, but the worst drawdown is a single event, and it grows with the length of the record. Never compare Calmar ratios of different periods.</li>
</ul>

<h3>How the number is gamed</h3>
<p>Mean and standard deviation see only part of a distribution. Selling insurance against rare disasters produces small steady gains and a wonderful ratio, until the disaster. Exercise 3 computes one. Goetzmann and co-authors showed that with options one can raise the measured ratio without any information at all, by giving up the best outcomes and accepting worse bad ones. Other tricks are to value illiquid holdings generously, which smooths returns, and to start the record after a bad year.</p>
<div class="trap"><p><b>Common mistake: comparing two ratios without their errors.</b> Fund A shows 0.8 and fund B 0.5, both over ten years. If the two are independent, the difference has a standard error of about $\sqrt{\frac{2}{10}}=0.45$. The observed gap is two thirds of one standard error. It is no evidence at all.</p></div>
<div class="trap"><p><b>Common mistake: stopping a strategy at its first deep drawdown.</b> Before you start, write down the drawdown that the model itself produces in one career out of twenty (39.7% in the sample on the page). Only something worse than that is news.</p></div>

<h3>Which fund was better?</h3>
<p>The one with more return above cash per unit of volatility, since borrowing can bring it to any level of return. That number comes with an error of about one over the square root of the years: a measured 0.8 over ten years means something between 0.17 and 1.43. And it says little about the ride. With a true ratio of 0.8 and 15% volatility, one year in four or five still ends in a loss, and at a random moment the chance of being a fifth below the peak is 12%. Decide what you can bear before you start.</p>`,
ex:[
[String.raw`<p>A strategy earns on average 0.8% a month with a monthly standard deviation of 3%, while cash pays 0.2% a month. Another one earns 0.05% above cash per day with a daily standard deviation of 1%. Which has the higher yearly Sharpe ratio?</p>`,
 String.raw`<p>First strategy: the monthly excess is 0.6%, so the monthly ratio is $\frac{0.6}{3}=0.2$ and the yearly one $0.2\sqrt{12}=0.69$.</p><p>Second: the daily ratio is $\frac{0.05}{1}=0.05$, and $0.05\sqrt{252}=0.79$.</p><p>The second is higher, although its daily ratio looks tiny. Ratios can only be compared at the same horizon, and conversion needs the square root. Both conversions assumed uncorrelated periods, so before trusting them one should look at the autocorrelation of each record.</p>`],
[String.raw`<p>A fund advertises a Sharpe ratio of 1.25 over four years, which means $t=2.5$. The database holds 100 funds. Suppose none of them has any skill. What is the best ratio you would expect to see?</p>`,
 String.raw`<p>Without skill the true ratio is zero and each measured ratio is roughly normal with standard error $\frac1{\sqrt4}=0.5$.</p><p>The largest of 100 independent standard normal numbers is on average about 2.5. So the best of the 100 funds is expected to show $2.5\times0.5=1.25$, exactly what was advertised.</p><p>Alone, $t=2.5$ would be fairly convincing. As the best of a hundred it is what pure luck delivers. The number itself did not change. What changed is the knowledge of how it was selected. {{backtest-overfitting}} is devoted to this effect.</p>`],
[String.raw`<p>A strategy sells crash insurance. In 99 months out of 100 it earns 1% above cash, and in the remaining one it loses 30%. Find its true Sharpe ratio, and the chance that a five-year track record contains no crash. What ratio would that track record show, if the good months vary with a standard deviation of 0.5%?</p>`,
 String.raw`<p>The mean is $0.99(1\%)-0.01(30\%)=0.69\%$ a month. The mean square is $0.99(0.01)^2+0.01(0.3)^2=0.000999$, so the variance is $0.000999-0.0069^2=0.000951$ and the standard deviation 3.08%. The yearly ratio is $\frac{0.69}{3.08}\sqrt{12}=0.77$. Respectable, no more.</p><p>The chance of 60 months without a crash is $0.99^{60}=55\%$. In that case the record shows a mean of 1% and a standard deviation of 0.5%, a yearly ratio of $2\sqrt{12}=6.9$.</p><p>More than half of such funds have a five-year record that looks like genius. The error formula does not warn you either, because it assumes normal returns, and the crash that is missing from the sample is missing from the estimated error too. The defence is to ask how the money is made. If the answer is “by carrying a risk that has not happened yet”, the record says nothing.</p>`],
[String.raw`<p><b>Harder.</b> You can run several uncorrelated strategies with Sharpe ratios $S_1,\dots,S_n$ at any size. Show that the best combination has $S^2=S_1^2+\dots+S_n^2$. How many strategies with a ratio of 0.25 give a total of 1? What changes if their correlations are all 0.2?</p>`,
 String.raw`<p>From {{efficient-frontier}}, the best ratio satisfies $S^2=e^\top\Sigma^{-1}e$, where $e$ holds the excess returns. Without correlation $\Sigma$ is diagonal with entries $\sigma_i^2$, so $S^2=\sum_i\frac{e_i^2}{\sigma_i^2}=\sum_iS_i^2$.</p><p>With $n$ equal strategies $S=0.25\sqrt n$, and $S=1$ needs $n=16$. A ratio of 0.25 is nearly worthless alone: it would take over 60 years to prove. Sixteen of them together are excellent. This is the principle behind the large quantitative firms. They look for many weak and different sources of return, since a strong one is rarely found.</p><p>With a common correlation $\rho$, equal strategies combine to $S\sqrt{N_{\text{eff}}}$, where $N_{\text{eff}}=\frac{n}{1+(n-1)\rho}$ is the effective number of bets from {{diversification}}. For $n=16$ and $\rho=0.2$ it is $\frac{16}{4}=4$, so the total is 0.5. Even with infinitely many strategies it cannot exceed $\frac{0.25}{\sqrt{0.2}}=0.56$. The word “uncorrelated” was doing all the work.</p>`]],
f:[['Sharpe ratio',String.raw`S=\frac{E[R]-r}{\sigma}`,'Unchanged by leverage.'],
 ['Annualising',String.raw`S_{\text{year}}=\frac{q}{\sqrt{q+2\sum_{k=1}^{q-1}(q-k)\rho_k}}\;\frac ms`,String.raw`$q$ periods per year, $\rho_k$ autocorrelation at lag $k$. Equals $\sqrt q\,m/s$ without autocorrelation.`],
 ['Standard error of the Sharpe ratio',String.raw`\text{SE}(\hat S)\approx\sqrt{\frac{1+\frac12S^2}{T}}`,String.raw`$S$ per period, $T$ periods, independent normal returns. For yearly ratios roughly $1/\sqrt{\text{years}}$.`],
 ['Chance of a loss',String.raw`P=N\Big(-\big(S-\tfrac\sigma2\big)\sqrt T\Big)`,String.raw`Geometric Brownian motion, cash at zero, after $T$ years.`],
 ['Drawdown at a random time',String.raw`P(\text{drawdown}>x)=e^{-2mx/\sigma^2}`,String.raw`$x$ in log terms, $m=S\sigma-\frac12\sigma^2>0$ the growth rate, after a long time.`]],
read:[['lo02','','The error bar and the annualising rule. Essential for anyone who compares funds.'],['sharpe94','','Sharpe on his own ratio and how it should be used.'],['magdon','','The mathematics of the maximum drawdown.'],['goetzmann','','How performance measures can be manipulated, and one that resists.']]});

Q.theory('value-at-risk',{needs:['fat-tails','confidence-and-tests','monte-carlo-pricing','diversification'],
body:String.raw`
<h3>The question</h3>
<p>A bank holds thousands of positions. Every evening somebody senior asks: how much can we lose tomorrow? The honest answer, “everything”, is useless. The useful question adds a probability: which loss will we stay below on 99 days out of 100? The answer to that question is Value at Risk. It is one number, in money, comparable across all desks. Its simplicity made it the world’s standard risk measure, and its simplicity is also the problem.</p>

<h3>A loss with a probability attached</h3>
<p>Let $L$ be the loss over a fixed horizon, usually one day or ten. Losses are positive and gains negative. Choose a confidence level $c$, say 99%.</p>
<div class="def"><p><b>Definition: Value at Risk.</b> $\text{VaR}_c$ is the smallest number $x$ with $P(L\le x)\ge c$. If the distribution has no jumps, it is the point with $P(L>\text{VaR}_c)=1-c$, the $c$-quantile of the loss.</p></div>
<p>Three things must always be stated together: the amount, the horizon and the confidence. “Our VaR is 3 million” means nothing without the other two.</p>

<h3>Three ways to estimate it</h3>
<p>Take a portfolio of 1,000,000 with a daily volatility of 1.2%, and $c=99\%$. These are the settings of the chart, where the true returns follow a Student t distribution with $\nu=3.5$.</p>
<ul>
<li><b>Parametric.</b> Assume a distribution and use its quantile. For a normal with mean zero, $P(L\le x)=N(x/\sigma)$, and setting this to $c$ gives $$\text{VaR}_c=\sigma\,z_c,\qquad z_c=N^{-1}(c)$$ With $z_{0.99}=2.326$ the result is $0.012\times2.326=2.79\%$, or 27,900. For thousands of positions $\sigma=\sqrt{w^\top\Sigma w}$ comes from the covariance matrix, usually built with {{factor-models}}, and an option enters with its delta. That is quick, and wrong for large moves, where the option bends.</li>
<li><b>Historical.</b> Take the last 500 daily returns, apply them to today’s portfolio, sort them and read off the worst 1%, the fifth-worst day. (Some take the sixth. With so few points conventions matter.) In the sample the page opens with, the six worst days are $-5.59$, $-3.84$, $-3.65$, $-3.31$, $-3.27$ and $-3.05\%$. The estimate is 3.27%, or 32,700. No shape is assumed, but the answer rests on a handful of days, and it says that nothing worse than the past can happen.</li>
<li><b>Monte Carlo.</b> Write down a model for the risk factors, simulate thousands of tomorrows, revalue every position in each and take the quantile. This is the only method that handles options well, because it revalues them properly. The estimate has a sampling error of about $\frac1{f(q)}\sqrt{\frac{c(1-c)}{N}}$, where $f(q)$ is the density at the quantile. In our example 10,000 simulated days give 3.19%, plus or minus 0.11.</li>
</ul>
<p>The true value here is 3.19%, or 31,900. The normal model has exactly the right volatility and is still 12% too low.</p>

<h3>Expected shortfall: how bad is bad</h3>
<p>Suppose the number is right. It still leaves a question open. VaR is the entrance to the tail. It does not say what is inside. Two portfolios can have the same VaR although one loses a little more on the bad days and the other loses everything.</p>
<div class="def"><p><b>Definition: expected shortfall.</b> The average loss on the days beyond VaR, $\text{ES}_c=E[L\mid L>\text{VaR}_c]$, for a loss without jumps. In general it is the average of the worst $1-c$ share of outcomes.</p></div>
<p><b>For the normal distribution.</b> The density satisfies $\varphi'(x)=-x\varphi(x)$, so $\int_z^\infty x\varphi(x)\,dx=\varphi(z)$. Divide by the probability of the tail:</p>
$$\text{ES}_c=\sigma\,\frac{\varphi(z_c)}{1-c}$$
<p>At 99% this is $0.012\times\frac{0.02665}{0.01}=3.20\%$, only 15% above VaR. A normal tail is thin, and once you are in it you are almost at its end.</p>
<p><b>For the Student t.</b> The density is $f(x)=k\,(1+\frac{x^2}{\nu})^{-(\nu+1)/2}$. We need the integral of $xf(x)$ over the tail.</p>
<ol class="steps">
<li><p><b>Guess an antiderivative and check it.</b> Differentiate $(\nu+x^2)f(x)=k\nu\,(1+\frac{x^2}\nu)^{-(\nu-1)/2}$ with the chain rule: $$\frac{d}{dx}\big[(\nu+x^2)f(x)\big]=-(\nu-1)\,x\,k\Big(1+\frac{x^2}\nu\Big)^{-(\nu+1)/2}=-(\nu-1)\,x\,f(x)$$</p></li>
<li><p><b>Integrate from the quantile $q$ to infinity.</b> For $\nu>1$ the bracket vanishes at infinity, so $\int_q^\infty xf(x)\,dx=\frac{\nu+q^2}{\nu-1}f(q)$. For $\nu\le1$ the average loss is infinite.</p></li>
<li><p><b>Divide by $1-c$ and rescale.</b> A t variable has variance $\frac{\nu}{\nu-2}$. To give returns the volatility $\sigma$ we multiply it by $\sigma\sqrt{\frac{\nu-2}\nu}$: $$\text{ES}_c=\sigma\sqrt{\frac{\nu-2}{\nu}}\;\frac{f(q)}{1-c}\cdot\frac{\nu+q^2}{\nu-1}$$</p></li>
</ol>
<div class="eg"><p><b>The numbers under the chart.</b> For $\nu=3.5$ the scale is $0.012\sqrt{\frac{1.5}{3.5}}=0.007856$, the 99% quantile is $q=4.0607$ and the density there is $f(q)=0.007373$.</p>
<p>$\text{VaR}=0.007856\times4.0607=3.19\%$.</p>
<p>$\text{ES}=0.007856\times\frac{0.007373}{0.01}\times\frac{3.5+16.489}{2.5}=0.007856\times0.7373\times7.996=4.63\%$.</p>
<p>The step from VaR to ES is 45% here and 15% in the normal model. Far out in the tail this ratio approaches $\frac{\nu}{\nu-1}$ for the t, here 1.4, and 1 for the normal. The distance between the two measures is a thermometer for tail thickness.</p></div>

<h3>What a sensible risk measure must do</h3>
<p>We now have two measures. Which one deserves to be used? Artzner, Delbaen, Eber and Heath asked which rules any measure $\rho(L)$ should obey if it is to be used as required capital. They named four and called a measure that passes <b>coherent</b>.</p>
<ul>
<li><b>Monotone.</b> If one position loses at least as much as another in every scenario, it is riskier.</li>
<li><b>Cash counts.</b> Adding an amount $a$ of cash lowers the risk by $a$.</li>
<li><b>Scaling.</b> Twice the position, twice the risk.</li>
<li><b>Subadditive.</b> $\rho(L_1+L_2)\le\rho(L_1)+\rho(L_2)$. Putting two books together must not create risk.</li>
</ul>
<p>VaR passes the first three and can fail the fourth.</p>
<div class="eg"><p><b>Two bonds.</b> Each bond defaults with probability 4%, independently of the other, and then loses 100. Take $c=95\%$.</p>
<p><b>One bond.</b> The chance of no loss is 96%, which is at least 95%. The smallest $x$ with $P(L\le x)\ge0.95$ is $x=0$. So $\text{VaR}=0$ for each bond, and the sum is 0.</p>
<p><b>Both bonds.</b> The chance of no loss is $0.96^2=92.16\%$, below 95%. The chance of losing at most 100 is $1-0.04^2=99.84\%$. So $\text{VaR}=100$.</p>
<p>Diversification has raised the risk measure from 0 to 100. Someone managed by VaR would put all the money into a single bond, and the report would show no risk at all.</p>
<p><b>Expected shortfall.</b> Average the worst 5% of outcomes. One bond: 4% lose 100 and 1% lose nothing, so $\frac{4\times100}{5}=80$. Both bonds: 0.16% lose 200 and the remaining 4.84% lose 100, so $\frac{0.16\times200+4.84\times100}{5}=103.2$. This is less than $80+80=160$. Holding both is judged safer than the sum, as it should be.</p></div>
<p><b>Why expected shortfall never fails.</b> Think of $N$ equally likely scenarios, of which the worst $k$ make up the share $1-c$. Then ES is the largest average loss that any choice of $k$ scenarios can give. For $L_1+L_2$ take its worst $k$ scenarios. In those same scenarios $L_1$ averages at most its own worst case, and so does $L_2$. So the sum is at most the sum of the two. The general proof has the same idea (Acerbi and Tasche).</p>
<p>The Basel rules for the market risk of banks have since moved to expected shortfall, at a confidence of 97.5%. For a normal distribution this changes almost nothing: $\frac{\varphi(1.960)}{0.025}=2.338$ standard deviations against 2.326 for the VaR at 99%. For the fat-tailed returns on the page it raises the number from 3.19% to 3.45%. The new measure asks for more exactly where the tail is heavier.</p>

<h3>Does the model work? Counting breaches</h3>
<p>VaR keeps one advantage. A VaR model can be tested by counting, while an average of rare losses is much harder to check. If it is right, a loss beyond VaR, a <b>breach</b>, happens each day with probability $p=1-c$, and on 500 days the number of breaches is binomial with mean $500\times0.01=5$. Kupiec compares the promised rate $p$ with the observed rate $\hat p=\frac xn$ through the likelihood ratio</p>
$$LR=-2\ln\frac{(1-p)^{n-x}p^x}{(1-\hat p)^{n-x}\hat p^x}$$
<p>If the model is right, $LR$ is approximately a squared standard normal variable, which exceeds 3.84 in 5% of cases.</p>
<div class="eg"><p><b>Testing the normal model on the page.</b> In the opening sample there are $x=8$ breaches in $n=500$ days, so $\hat p=1.6\%$. The logarithm of the numerator is $492\ln0.99+8\ln0.01=-41.79$ and that of the denominator $492\ln0.984+8\ln0.016=-41.02$. Hence $LR=2(41.79-41.02)=1.54$, well below 3.84. <b>The model passes.</b></p>
<p>Yet we know that it is wrong: its true breach rate is 1.48%. With 500 days anything from 2 to 9 breaches is accepted, and the test would detect this particular error only about one time in five. A passed backtest is weak evidence, especially at high confidence levels, where there is little to count.</p></div>
<p>The Basel rules for banks used 250 days at 99%: up to four breaches are green, five to nine yellow, ten or more red. A correct model lands in green 89% of the time. A model whose true breach rate is 3%, three times too high, still does so 13% of the time.</p>

<h3>From one day to ten</h3>
<p>All numbers so far are for one day. A position that takes two weeks to sell needs a longer horizon. If daily returns are independent, normal and have mean zero, the variance grows with $h$ and VaR with $\sqrt h$. For ten days the example gives $2.79\%\times\sqrt{10}=8.83\%$. The rule is convenient and has three weak points. Fat tails become thinner under addition ({{central-limit-theorem}}), so the factor for extreme quantiles is not $\sqrt h$. Volatility comes in clusters, so after a wild day the coming ten are wild too ({{volatility-clustering}}). And a trend or autocorrelation breaks the adding of variances.</p>

<h3>What no quantile can tell you</h3>
<p>All methods above learn from a period that may not contain the event you fear. So risk managers add <b>stress tests</b>: take a named disaster (October 1987, September 2008, March 2020, or an invented one), move all risk factors at once by what happened then, and revalue. A stress test has no probability attached. It answers a different question: what would kill us? Between the two stands {{extreme-values}}, which extends the tail beyond the data by a theorem.</p>
<div class="trap"><p><b>Common mistake: “we cannot lose more than the VaR”.</b> VaR is the <em>smallest</em> of the bad losses. At 99% you should expect to exceed it two or three times a year.</p></div>
<div class="trap"><p><b>Common mistake: managing to the number.</b> If a trader is limited by VaR alone, the cheapest way to earn more is to sell protection against events just rarer than $1-c$. The measured risk is zero and the real risk is out of sight. Any limit must be paired with a look beyond it.</p></div>

<h3>What to answer in the evening</h3>
<p>Name an amount, a horizon and a confidence: on 99 days out of 100 this portfolio of one million loses less than 31,900 in a day. Then add what lies beyond. On the remaining days the average loss is 46,300, where a normal model would have promised 32,000. Expected shortfall gives that second number and never punishes diversification, as VaR did with the two bonds. Both come from a model, and 500 days of counting breaches can hardly tell a good one from a poor one. So the last part of the answer is a stress test.</p>`,
ex:[
[String.raw`<p>A portfolio of 2,000,000 has a daily volatility of 1.5%. Find the 95% one-day VaR and the ten-day VaR under the normal model. How many breaches of the daily number do you expect in a year of 250 days?</p>`,
 String.raw`<p>The 95% quantile of the standard normal is 1.645. The one-day VaR is $2{,}000{,}000\times0.015\times1.645=49{,}300$.</p><p>For ten days multiply by $\sqrt{10}=3.162$: 156,000. This needs independent days with zero mean.</p><p>The expected number of breaches is $250\times0.05=12.5$ a year, about one a month. If a year passes with none, this is no reason to celebrate. The chance of that under a correct model is $0.95^{250}$, less than three in a million, so the model is far too cautious or the reported losses are not honest.</p>`],
[String.raw`<p>Return to the two bonds, each defaulting with probability 4% and losing 100. Repeat the VaR calculation at 97% instead of 95%. Is VaR still punishing diversification?</p>`,
 String.raw`<p>One bond: the chance of no loss is 96%, now below 97%. So $x=0$ is not enough and $\text{VaR}=100$. The sum for two bonds is 200.</p><p>Both bonds: $P(L\le0)=92.16\%$ is too small, $P(L\le100)=99.84\%$ is enough. So $\text{VaR}=100$, half of the sum. At 97% diversification is rewarded.</p><p>The same portfolio is judged dangerous at 95% and well diversified at 97%. Nothing about the bonds changed. VaR looks at a single point of the distribution, and when losses come in jumps the verdict depends on which side of the jump that point falls. Expected shortfall at 97% gives 100 for each bond (all of the worst 3% are defaults) and $\frac{0.16\times200+2.84\times100}{3}=105.3$ for both. Its verdict is the same at both levels.</p>`],
[String.raw`<p>A model for 99% daily VaR shows six breaches in 250 days. How likely are six or more if the model is right? What does the Kupiec test say, and why do the two disagree?</p>`,
 String.raw`<p>The number of breaches is binomial with $n=250$ and $p=0.01$, so 2.5 are expected. Adding up the probabilities gives $P(X\ge6)=4.1\%$.</p><p>Kupiec: $\hat p=\frac6{250}=2.4\%$. $$LR=-2\big[244\ln0.99+6\ln0.01-244\ln0.976-6\ln0.024\big]=3.56$$ This is below 3.84, so the model is not rejected at the 5% level.</p><p>The first calculation is one-sided: it asks only whether there are too many breaches, and at 4.1% it would reject. Kupiec’s test is two-sided, because too few breaches are also a fault, and so it demands more. Neither is wrong. They answer different questions, and with so few events an honest conclusion is “suspicious, not proven”. Look also at <em>when</em> the six came. Six in one week would show that the model reacts too slowly to rising volatility, and a count does not see that.</p>`],
[String.raw`<p><b>Harder.</b> Suppose losses beyond some level follow a power law, $P(L>x)=\big(\frac{x_0}{x}\big)^\alpha$ for $x\ge x_0$ with $\alpha>1$. Derive VaR and expected shortfall, and show that their ratio does not depend on the confidence level. For $\alpha=3$, what happens to VaR when you go from 99% to 99.9%?</p>`,
 String.raw`<p>Set the tail probability equal to $1-c$: $\big(\frac{x_0}x\big)^\alpha=1-c$, so $\text{VaR}_c=x_0(1-c)^{-1/\alpha}$.</p><p>For the average beyond a level $v$, use the density $f(x)=\alpha x_0^\alpha x^{-\alpha-1}$: $$\int_v^\infty xf(x)\,dx=\alpha x_0^\alpha\int_v^\infty x^{-\alpha}dx=\frac{\alpha}{\alpha-1}\,x_0^\alpha\,v^{1-\alpha}$$ Divide by $P(L>v)=x_0^\alpha v^{-\alpha}$. The result is $\text{ES}=\frac{\alpha}{\alpha-1}\,v$, for every $v$.</p><p>With $\alpha=3$ the average bad day is always 1.5 times the threshold, however far out you put it. In a normal world the ratio shrinks to 1. A power law has no scale at which the worst is over.</p><p>From 99% to 99.9%, VaR grows by the factor $10^{1/3}=2.15$. For the normal the factor is $\frac{3.090}{2.326}=1.33$. A bank that calibrates at 99%, where there are data, and extrapolates to 99.9% with a normal distribution underestimates the loss by almost 40%.</p>`]],
f:[['Value at Risk',String.raw`P(L\le\text{VaR}_c)=c`,String.raw`$L$ loss over the horizon, $c$ confidence level, continuous distribution.`],
 ['Normal VaR and expected shortfall',String.raw`\text{VaR}_c=\sigma z_c,\qquad\text{ES}_c=\sigma\frac{\varphi(z_c)}{1-c}`,String.raw`Mean zero, $z_c=N^{-1}(c)$.`],
 ['Student t VaR and expected shortfall',String.raw`\text{VaR}_c=s\,q,\qquad\text{ES}_c=s\,\frac{f(q)}{1-c}\cdot\frac{\nu+q^2}{\nu-1}`,String.raw`$s=\sigma\sqrt{(\nu-2)/\nu}$, $q$ the $c$-quantile and $f$ the density of the t with $\nu$ degrees of freedom.`],
 ['Kupiec test',String.raw`LR=-2\ln\frac{(1-p)^{n-x}p^x}{(1-\hat p)^{n-x}\hat p^x}`,String.raw`$x$ breaches in $n$ days, $\hat p=x/n$. Reject at 5% if above 3.84.`],
 ['Square root of time',String.raw`\text{VaR}(h)=\sqrt h\;\text{VaR}(1)`,'Only for independent normal returns with mean zero.']],
read:[['artzner','','The four axioms and the argument against VaR.'],['acerbi','','The careful definition of expected shortfall and the proof that it is coherent.'],['kupiec','','The test, and how little power it has.'],['hull','Chapter 22, Value at risk and expected shortfall','The practical side: historical simulation and model building.'],['mfe','The chapters on risk measures and extreme values','The graduate reference.']]});

Q.theory('copulas',{needs:['joint-and-correlation','fat-tails','value-at-risk'],
body:String.raw`
<h3>The question</h3>
<p>Switch the pattern on the chart from Gaussian to Student t. Each asset taken alone keeps exactly the same behaviour. The correlation stays at one half. Yet the number of days on which both assets crash together doubles. If two worlds can agree on every single asset and on the correlation, and still disagree about the worst days, then “each asset plus a correlation” is not a complete description. What is missing, and how do we write it down?</p>

<h3>Strip away what belongs to each asset</h3>
<p>To see the pattern alone, we first remove everything that is private to one asset. Let $X$ have the continuous distribution function $F_A(x)=P(X\le x)$. Feed $X$ into its own distribution function. The result $U=F_A(X)$ is the <em>rank</em> of the outcome: $0.02$ means “among the worst 2%”. A fall of 2.33 standard deviations has rank 0.01 if $X$ is standard normal. If $X$ follows a Student t with 3 degrees of freedom, it takes a fall to $-4.54$ to earn the same rank.</p>
<div class="thm"><p><b>Ranks are uniform.</b> $U=F_A(X)$ is uniformly distributed on $[0,1]$, whatever the distribution of $X$ was.</p></div>
<p><b>Proof.</b> For any $u$ between 0 and 1, $P(U\le u)=P(F_A(X)\le u)=P(X\le F_A^{-1}(u))=F_A(F_A^{-1}(u))=u$. The second step applies the increasing function $F_A^{-1}$ to both sides, which does not change the event. $\blacksquare$</p>
<p>So ranks carry no trace of the asset’s own volatility or tails. If we look at the ranks $U$ and $V$ of two assets side by side, all that is left is how they move together.</p>
<div class="def"><p><b>Definition: copula.</b> The copula of $X$ and $Y$ is the joint distribution function of their ranks, $$C(u,v)=P(U\le u,\;V\le v)$$ It is a joint distribution whose two marginals are uniform.</p></div>

<h3>Sklar’s theorem: any assets, any glue</h3>
<p>The copula should be exactly the missing piece. It is.</p>
<div class="thm"><p><b>Sklar (1959).</b> Every joint distribution $F$ with marginals $F_A$ and $F_B$ can be written as $$F(x,y)=C\big(F_A(x),F_B(y)\big)$$ For continuous marginals the copula $C$ is unique. In the other direction, any marginals and any copula put together in this way give a valid joint distribution.</p></div>
<p><b>Proof for continuous marginals.</b> $X\le x$ happens exactly when $U\le F_A(x)$, and $Y\le y$ exactly when $V\le F_B(y)$. So $F(x,y)=P(U\le F_A(x),V\le F_B(y))$, which is $C(F_A(x),F_B(y))$ by definition. For the other direction, draw $(U,V)$ from $C$ and set $X=F_A^{-1}(U)$, $Y=F_B^{-1}(V)$. By the argument above $X$ has the distribution $F_A$ and $Y$ has $F_B$. $\blacksquare$ (Distributions with jumps need extra care, because ranks are then not unique. Embrechts, McNeil and Straumann give the details.)</p>
<p>The theorem splits a hard modelling problem in two. Choose the behaviour of each asset, then choose the glue. Three copulas mark the borders:</p>
<ul>
<li>$C(u,v)=uv$: independence.</li>
<li>$C(u,v)=\min(u,v)$: perfect agreement, the ranks are always equal.</li>
<li>$C(u,v)=\max(u+v-1,0)$: perfect disagreement, $V=1-U$.</li>
</ul>

<h3>Two copulas and how to simulate them</h3>
<p>Real markets lie between these borders. The two worlds of the chart are built from two recipes.</p>
<p><b>The Gaussian copula</b> is the glue inside the bivariate normal distribution. To simulate it:</p>
<ol class="steps">
<li><p>Draw independent standard normals $Z_1$ and $Z_2$, and set $A=Z_1$, $B=\rho Z_1+\sqrt{1-\rho^2}\,Z_2$. They have correlation $\rho$.</p></li>
<li><p>Take ranks: $U=N(A)$, $V=N(B)$.</p></li>
<li><p>Give them any marginals you like: $X=F_A^{-1}(U)$, $Y=F_B^{-1}(V)$.</p></li>
</ol>
<p><b>The Student t copula</b> adds one step. Draw one more number $W$, independent of the rest, with $W=\sqrt{\chi^2_\nu/\nu}$, and divide <em>both</em> $A$ and $B$ by it. Then take ranks with the t distribution function.</p>
<p>That shared divisor is the whole difference. When $W$ happens to be small, both numbers are blown up at once. Think of $W$ as the mood of the market: on calm days $W$ is large, and in a panic it is small for everyone. This is why the t copula with $\rho=0$ still produces joint crashes. The assets are uncorrelated and not independent, since they share the days on which big things happen.</p>

<h3>Measuring the corner: tail dependence</h3>
<p>One number should tell the two recipes apart where it matters. Ask for the chance that B has one of its worst $q$ days, given that A does: $\frac{C(q,q)}{q}$. Then let $q$ go to zero.</p>
<div class="def"><p><b>Definition: lower tail dependence.</b></p>$$\lambda=\lim_{q\to0}P(V\le q\mid U\le q)=\lim_{q\to0}\frac{C(q,q)}{q}$$<p>If $\lambda=0$, extreme crashes come alone in the limit. If $\lambda>0$, a fixed share of them stays joint, however extreme.</p></div>
<ol class="steps">
<li><p><b>Turn the limit into a derivative.</b> Numerator and denominator both go to zero, so by l’Hôpital’s rule $\lambda=\lim\frac{d}{dq}C(q,q)$. The derivative has one part for each argument, and $\partial C/\partial u$ is the conditional probability $P(V\le q\mid U=q)$. For copulas that treat both assets alike the parts are equal: $$\lambda=\lim_{q\to0}2\,P(V\le q\mid U=q)=\lim_{x\to-\infty}2\,P(B\le x\mid A=x)$$</p></li>
<li><p><b>Gaussian.</b> Given $A=x$, $B$ is normal with mean $\rho x$ and variance $1-\rho^2$. So $$P(B\le x\mid A=x)=N\Big(\frac{x-\rho x}{\sqrt{1-\rho^2}}\Big)=N\Big(x\sqrt{\tfrac{1-\rho}{1+\rho}}\Big)$$ For any $\rho<1$ the argument goes to $-\infty$ with $x$. Hence $\lambda=0$.</p></li>
<li><p><b>Student t.</b> Given $A=x$, the mean of $B$ is again $\rho x$, but now a large $|x|$ reveals that $W$ was probably small, so the spread of $B$ grows with $|x|$. Dividing the joint density by the marginal one shows that $B$, less its mean and divided by $\sqrt{(1-\rho^2)\frac{\nu+x^2}{\nu+1}}$, follows a t distribution with $\nu+1$ degrees of freedom. For large $|x|$ the spread is proportional to $|x|$, the two cancel, and the argument has a finite limit: $$\frac{(1-\rho)\,x}{\sqrt{(1-\rho^2)\frac{\nu+x^2}{\nu+1}}}\;\to\;-\sqrt{\frac{(\nu+1)(1-\rho)}{1+\rho}}$$</p></li>
</ol>
<div class="thm"><p><b>Result.</b> The Gaussian copula has $\lambda=0$ for every $\rho<1$. The t copula has $$\lambda=2\,T_{\nu+1}\!\Big(-\sqrt{\frac{(\nu+1)(1-\rho)}{1+\rho}}\Big)>0$$ where $T_{\nu+1}$ is the t distribution function with $\nu+1$ degrees of freedom.</p></div>

<div class="eg"><p><b>The default of the chart.</b> $\rho=0.5$, $\nu=3$. The argument is $-\sqrt{\frac{4\times0.5}{1.5}}=-1.1547$, and $T_4(-1.1547)=0.15625$, so $\lambda=0.3125$. If A has a truly extreme crash, B joins it with probability 31%.</p>
<p>Before the limit, by numerical integration:</p>
<table><tr><th>Crash means worst</th><th>10%</th><th>2%</th><th>1%</th><th>0.1%</th><th>0.01%</th></tr>
<tr><td>Gaussian</td><td>32.4%</td><td>16.9%</td><td>12.9%</td><td>5.4%</td><td>2.3%</td></tr>
<tr><td>Student t</td><td>40.2%</td><td>34.0%</td><td>33.0%</td><td>31.6%</td><td>31.3%</td></tr>
<tr><td>Ratio</td><td>1.2</td><td>2.0</td><td>2.5</td><td>5.8</td><td>13</td></tr></table>
<p>In 2,500 days, ten years, we expect 17.0 joint crashes at the 2% level under the t copula, 8.5 under the Gaussian and 1.0 under independence. At the 10% level the first two are hard to tell apart. The gap opens exactly where there are no data.</p></div>

<h3>A formula and a crisis</h3>
<p>In 2000 David Li published an elegant use of this idea. The time until a company defaults has a distribution that can be read from the price of its debt (see {{credit-risk}}). That gives the marginals. For the glue he took the Gaussian copula, with one correlation number for each pair. Pools of loans were being cut into slices, and here at last was a way to price a slice in a second. The market adopted it, and soon quoted slices by the correlation that reproduced their price.</p>
<p>The warnings were there. Different slices of the same pool needed different correlations to match their market prices, which means the model did not fit. The Gaussian copula has no tail dependence, and the safest slices lose money only when very many borrowers fail together. Embrechts, McNeil and Straumann had described the danger in print by 2002. When house prices fell across the whole United States from 2006 on, defaults came together, and slices rated as nearly riskless lost much of their value.</p>
<p>It is tempting to say that a formula caused the crisis, and it is too simple. Cheap credit, loans that should not have been made, ratings based on a short and friendly history, and a great deal of borrowed money did most of the work. What the formula did was to make a hard judgement look like a calculation. Donnelly and Embrechts tell the story with care.</p>

<h3>How it is used, and where it goes wrong</h3>
<ul>
<li><b>Separate the two jobs.</b> Fit each marginal with many observations. Then turn the data into ranks and fit the copula.</li>
<li><b>Use rank correlation.</b> Kendall’s $\tau$ is the probability that two random days agree in order minus the probability that they disagree. It depends on the copula alone, and for both copulas above it equals $\frac2\pi\arcsin\rho$, here $\frac13$. Turned round, $\rho=\sin\big(\frac{\pi\tau}2\big)$ gives the dial of the copula from the ranks in the data, and $\nu$ is then chosen by {{estimation|maximum likelihood}}. Ordinary correlation also depends on the marginals.</li>
<li><b>Report a range.</b> Compute the risk under several copulas that fit equally well. The spread between the answers is the honest error bar.</li>
</ul>
<div class="trap"><p><b>Common mistake: “the correlation is low, so they will not crash together”.</b> Set the correlation to zero with the t copula and $\nu=3$. At the 1% level joint crashes are almost 13 times as frequent as under independence.</p></div>
<div class="trap"><p><b>Common mistake: treating the t copula as the truth.</b> It assumes that joint booms are as likely as joint crashes, and that every pair in a large portfolio shares the same $\nu$. Share markets seem to be joined more tightly in falls. It is a better default than the Gaussian and still only a model.</p></div>

<h3>What was missing</h3>
<p>Between each asset alone and a single correlation lies the pattern of moving together. Turn every return into its rank, and what remains is that pattern, the copula. Any assets can be joined with any copula, so two worlds can share their assets and a correlation of one half and still differ in the corner. In ten years the Gaussian copula produces 8.5 joint crashes at the 2% level and the Student t copula 17. The reason is one shared divisor, a bad mood that hits everybody at once. For truly extreme days the first promises 0% company, the second 31%.</p>`,
ex:[
[String.raw`<p>Use the table to find, for $q=2\%$, the probability that <em>at least one</em> of the two assets crashes on a given day, under both copulas. In which world are there more bad days?</p>`,
 String.raw`<p>By counting, $P(\text{at least one})=P(A)+P(B)-P(\text{both})=2q-C(q,q)$. The joint probability is the table entry times $q$.</p><p>Gaussian: $0.04-0.169\times0.02=0.04-0.00339=3.66\%$. Student t: $0.04-0.340\times0.02=0.04-0.00680=3.32\%$.</p><p>The dangerous world has <em>fewer</em> bad days. The total number of single crashes is fixed by the marginals, so if more of them fall on the same day, fewer days are touched. Whoever counts bad days will find the t world calmer. The losses arrive less often and in larger packets, which is the worse arrangement for somebody with limited capital.</p>`],
[String.raw`<p>You need one simulated day for an asset whose loss is exponential with mean 1, glued by a Gaussian copula to another asset. The recipe has produced the normal number $A=1.10$. Which loss does it correspond to? Check that your answer is reasonable.</p>`,
 String.raw`<p>First the rank: $U=N(1.10)=0.8643$. This draw is worse than 86.4% of all days.</p><p>Then give the rank the desired marginal. The exponential distribution function is $F(x)=1-e^{-x}$, so $F^{-1}(u)=-\ln(1-u)$, and the loss is $-\ln(0.1357)=1.997$.</p><p>Check: the chance that an exponential loss exceeds 1.997 is $e^{-1.997}=13.6\%$, the same as the chance that a normal number exceeds 1.10. The position in the ranking is unchanged and only the scale is new. That is all that “choosing the marginal” means, and it is why it cannot affect who crashes together with whom.</p>`],
[String.raw`<p>Two investments have values $X=e^{Z_1}$ and $Y=e^{2Z_2}$, where $Z_1$ and $Z_2$ are standard normal. An analyst reports a correlation of 0.9 between them. Is this possible?</p>`,
 String.raw`<p>We control only the glue. The strongest possible positive link is perfect agreement of ranks, $Z_1=Z_2=Z$. Compute the correlation in that case.</p><p>For a normal $Z$, $E[e^{aZ}]=e^{a^2/2}$. So $E[XY]=E[e^{3Z}]=e^{4.5}$, $E[X]=e^{0.5}$ and $E[Y]=e^{2}$. The covariance is $e^{4.5}-e^{2.5}=e^{2.5}(e^2-1)$. The variances are $\operatorname{Var}(X)=e(e-1)$ and $\operatorname{Var}(Y)=e^4(e^4-1)$. The factor $e^{2.5}$ cancels: $$\rho_{\max}=\frac{e^2-1}{\sqrt{(e-1)(e^4-1)}}=\frac{6.389}{9.597}=0.666$$</p><p>So 0.9 is impossible. Even when one value is an exact increasing function of the other, the correlation is 0.67. In the opposite extreme, $Z_2=-Z_1$, the same calculation gives $\frac{e^{-2}-1}{9.597}=-0.09$: perfect opposites with a correlation that looks like nothing at all.</p><p>Correlation measures closeness to a <em>straight line</em>. For strongly skewed quantities it can be near zero although one determines the other completely. This example is due to Embrechts, McNeil and Straumann.</p>`],
[String.raw`<p><b>Harder.</b> The Clayton copula is $C(u,v)=(u^{-\theta}+v^{-\theta}-1)^{-1/\theta}$ with $\theta>0$. Find its lower tail dependence, and show that it has none in the upper tail. Which $\theta$ has the same lower tail dependence as the t copula of the chart?</p>`,
 String.raw`<p><b>Lower tail.</b> $C(q,q)=(2q^{-\theta}-1)^{-1/\theta}$. Pull out $q^{-\theta}$: this is $q\,(2-q^\theta)^{-1/\theta}$. Divide by $q$ and let $q\to0$: $$\lambda=2^{-1/\theta}$$</p><p><b>Upper tail.</b> Now both assets must be above a high rank $u$. By counting, $P(U>u,V>u)=1-2u+C(u,u)$, and we divide by $1-u$ and let $u\to1$. Both parts vanish, so differentiate: the limit is $2-\frac{d}{du}C(u,u)\big|_{u=1}$. With $C(u,u)=(2u^{-\theta}-1)^{-1/\theta}$ the chain rule gives $\frac{d}{du}C(u,u)=(2u^{-\theta}-1)^{-1/\theta-1}\cdot2u^{-\theta-1}$, which equals 2 at $u=1$. The limit is $2-2=0$.</p><p><b>Matching.</b> $2^{-1/\theta}=0.3125$ gives $\theta=\frac{\ln2}{\ln(1/0.3125)}=\frac{0.693}{1.163}=0.60$.</p><p>The Clayton copula is a world in which everyone panics together and nobody celebrates together. If you believe share markets behave like this, it is a better description than either copula on the page. The same tail dependence in one corner says nothing about the other corner, so a single number never replaces a picture.</p>`]],
f:[['Sklar’s theorem',String.raw`F(x,y)=C\big(F_A(x),F_B(y)\big)`,'A joint distribution is its marginals glued by a copula.'],
 ['Lower tail dependence',String.raw`\lambda=\lim_{q\to0}\frac{C(q,q)}q`,'Chance that B joins an ever more extreme crash of A.'],
 ['Tail dependence of the t copula',String.raw`\lambda=2\,T_{\nu+1}\Big(-\sqrt{\tfrac{(\nu+1)(1-\rho)}{1+\rho}}\Big)`,String.raw`$T_{\nu+1}$ is the t distribution function with $\nu+1$ degrees of freedom. The Gaussian copula has $\lambda=0$.`],
 ['Kendall’s rank correlation',String.raw`\tau=\tfrac2\pi\arcsin\rho`,'For the Gaussian and the Student t copula.']],
read:[['embrechts02','','The classic warning about correlation, full of small striking examples.'],['li','','The paper that brought copulas to credit. Short and clear.'],['donnelly','','What the formula did and did not have to do with the crisis.'],['demarta','','Everything about the t copula.'],['mfe','The chapter on copulas and dependence','The graduate textbook treatment.']]});

Q.theory('credit-risk',{needs:['black-scholes','forwards-and-arbitrage','time-value','copulas'],
body:String.raw`
<h3>The question</h3>
<p>Lend money to a company for five years. Most likely you receive a little more than a government bond would have paid. With a small probability you lose half of it. How large must the “little more” be? This is a strange kind of risk: a small, certain gain against a large, rare loss, nothing like the symmetric swings of a share. To price it we need the chance that the borrower fails, the damage if that happens, and an idea of <em>why</em> companies fail.</p>

<h3>The three ingredients</h3>
<p>Begin with the average, before asking for causes.</p>
<div class="def"><p><b>Expected loss.</b></p>$$EL=PD\times LGD\times EAD$$<p>$PD$ is the probability of default over the horizon, $LGD$ the <b>loss given default</b> as a share of what is owed, and $EAD$ the exposure at default, the amount outstanding.</p></div>
<p>A loan of 10 million with a 2% chance of default this year and a loss given default of 45% has an expected loss of $10{,}000{,}000\times0.02\times0.45=90{,}000$. A bank treats this as a cost, like rent, and builds it into the interest rate. The danger is in the years that are not average.</p>

<h3>Default as an accident: hazard and survival</h3>
<p>The simplest description says nothing about causes. A company that is alive today defaults during the next small time step $dt$ with probability $h\,dt$. The number $h$ is the <b>hazard rate</b>. Let $Q(t)$ be the probability of surviving until $t$.</p>
<ol class="steps">
<li><p><b>Survive a little longer.</b> To be alive at $t+dt$ one must be alive at $t$ and get through the next step: $Q(t+dt)=Q(t)\,(1-h\,dt)$.</p></li>
<li><p><b>Turn it into a differential equation.</b> Subtract $Q(t)$, divide by $dt$ and let $dt\to0$: $Q'(t)=-h\,Q(t)$. This is exponential decay ({{differential-equations}}).</p></li>
<li><p><b>Solve</b> with $Q(0)=1$: $$Q(t)=e^{-ht},\qquad\text{and}\quad Q(t)=e^{-\int_0^th(s)\,ds}\ \text{ if }h\text{ changes over time}$$</p></li>
</ol>
<p>The chance of default by time $T$ is $1-e^{-hT}$. This is the waiting time for the first event of a Poisson process.</p>
<p><b>The link with interest rates.</b> Let the loan pay $r+s$, where $s$ is the <b>credit spread</b>. A lender who only wants to break even on average compares one small step of both investments. The risky loan pays its interest if nothing happens and returns only the share $1-LGD$ if the borrower defaults:</p>
$$(1-h\,dt)\,(1+(r+s)\,dt)+h\,dt\,(1-LGD)=1+r\,dt$$
<p>Multiply out and drop terms with $dt^2$, which vanish in the limit: $(r+s)\,dt-h\,dt+h\,dt-h\,LGD\,dt=r\,dt$. So</p>
<div class="thm"><p><b>Result: the credit triangle.</b></p>$$s=h\times LGD$$<p>The spread per year is the default rate per year times what is lost in a default.</p></div>
<p>With a spread of 1.5% and an LGD of 60%, $h=\frac{0.015}{0.6}=2.5\%$ a year, and the chance of default within five years is $1-e^{-0.125}=11.8\%$. This number comes from a <em>price</em>, so it is a risk-neutral probability ({{change-of-measure}}). It contains the pay for bearing risk and is normally well above the frequency of actual defaults, which rating agencies count grade by grade.</p>
<p><b>The spread has a market of its own.</b> In a <b>credit default swap</b> one side pays a premium $s$ per year on an agreed amount until the company defaults or the contract ends. The other side pays the share $LGD$ of that amount if it defaults. Compare the values today. The premium at time $t$ is paid only if the company is alive, so all premiums are worth $s\int_0^Te^{-rt}Q(t)\,dt$. A default near $t$ has probability $h\,Q(t)\,dt$, so the protection is worth $LGD\times h\int_0^Te^{-rt}Q(t)\,dt$. The integrals are the same and cancel: the fair premium is $s=h\times LGD$ again, for every maturity. Insuring 10 million at 1.5% costs 150,000 a year and pays 6 million in a default.</p>

<h3>Default for a reason: Merton’s model</h3>
<p>The hazard rate counts accidents and does not explain them. In 1974 Robert Merton asked what a company <em>is</em>. It owns assets worth $V$ and has promised to pay lenders the amount $D$ at time $T$. Owners are liable only for what they put in. At $T$ there are two cases:</p>
<table><tr><th>At time $T$</th><th>Lenders receive</th><th>Owners receive</th></tr><tr><td>Assets exceed the debt, $V_T\ge D$</td><td>$D$</td><td>$V_T-D$</td></tr><tr><td>Assets fall short, $V_T<D$</td><td>$V_T$</td><td>$0$</td></tr></table>
<p>The owners receive $\max(V_T-D,0)$. <b>Equity is a call option on the assets, with the debt as strike.</b> The lenders receive $\min(V_T,D)=D-\max(D-V_T,0)$. <b>Risky debt is riskless debt minus a put option.</b> Lenders have sold the owners the right to hand over the company in place of the money, and the credit spread is the premium for that put.</p>
<p>If the assets follow a {{geometric-brownian-motion}} with volatility $\sigma$, the formula of {{black-scholes}} applies unchanged:</p>
$$E=V\,N(d_1)-D\,e^{-rT}N(d_2),\qquad d_{1}=\frac{\ln\frac VD+(r+\frac12\sigma^2)T}{\sigma\sqrt T},\quad d_2=d_1-\sigma\sqrt T$$
<p>The debt is worth $B=V-E$. Its yield $y$ solves $B=D\,e^{-yT}$, so the spread is</p>
$$s=-\frac1T\ln\frac BD-r$$
<div class="eg"><p><b>The company on the chart.</b> Assets 100, debt 70 due in 5 years, asset volatility 25%, $r=3\%$.</p>
<p>$\sigma\sqrt T=0.5590$ and $\ln\frac{100}{70}=0.3567$. Then $d_1=\frac{0.3567+0.3063}{0.5590}=1.186$ and $d_2=0.627$, with $N(d_1)=0.8822$ and $N(d_2)=0.7346$.</p>
<p>Shares: $88.22-70\,e^{-0.15}(0.7346)=88.22-44.26=43.96$. Debt: $100-43.96=56.04$.</p>
<p>A riskless promise of 70 would be worth $70\,e^{-0.15}=60.25$. The difference, 4.21, is the put the lenders have sold. The yield is $\frac15\ln\frac{70}{56.04}=4.45\%$, so the spread is 1.45%.</p></div>

<h3>Distance to default</h3>
<p>The model also contains the chance of failure. Default happens when $V_T<D$. In the real world the assets grow at a rate $\mu$, and $\ln V_T$ is normal with mean $\ln V+(\mu-\frac12\sigma^2)T$ and standard deviation $\sigma\sqrt T$. Count how many standard deviations the debt lies below that mean:</p>
$$DD=\frac{\ln\frac VD+(\mu-\frac12\sigma^2)T}{\sigma\sqrt T},\qquad PD=N(-DD)$$
<p>With $\mu=7\%$: $DD=\frac{0.3567+0.1938}{0.5590}=0.985$ and $PD=16.2\%$. Pricing uses $r$ in place of $\mu$. Then the distance is $d_2=0.627$ and the probability $N(-d_2)=26.5\%$. Same company, same chart, two probabilities for two purposes: the first for counting defaults, the second for prices.</p>
<p>Two checks. The average loss in a default, computed with pricing probabilities, is 26.3% of the debt here, because a firm that fails still owns a lot. And $26.5\%\times26.3\%=6.98\%$ expected loss over five years gives $-\frac15\ln(1-0.0698)=1.45\%$ a year, the same spread. Merton’s model and the credit triangle are one idea seen from two sides.</p>
<p>In practice $V$ and $\sigma$ are not quoted. The share price $E$ and its volatility $\sigma_E$ are, and the two equations $E=E(V,\sigma)$ and $\sigma_EE=N(d_1)\,\sigma V$ (from {{ito-lemma}}) are solved for the two unknowns. Commercial systems turn the resulting $DD$ into a default frequency using historical records in place of the normal distribution.</p>

<h3>The shape of the spread curve</h3>
<p>A model with a cause can be tested: it must give the right spread at every maturity. For our company the spread is 0.03% at three months, 0.80% at one year, 1.45% at five and 1.27% at ten. It starts at zero because assets that move continuously cannot fall by 30% overnight, so a healthy firm is safe in the very short run. Then time brings danger, and later the growth of the assets wins. Set the debt to 110 and the curve falls from a great height: a firm under water is saved only by time.</p>
<p>Real spreads do <em>not</em> vanish at short maturities, and for safe firms they are well above what Merton’s model gives. Sudden news, fraud, taxes, and the difficulty of selling a bond quickly are missing. Adding jumps ({{jump-diffusion}}) or using a hazard rate, where surprises are built in, repairs the short end.</p>

<h3>Many loans: the one-factor model</h3>
<p>One loan is priced. A bank holds thousands of loans. If defaults were independent, the {{law-of-large-numbers}} would make the loss almost certain and banks could hardly fail. The problem is the shared part. Give each firm an asset score with a common and a private piece, as in {{diversification}}:</p>
$$X_i=\sqrt\rho\,M+\sqrt{1-\rho}\,\varepsilon_i,\qquad\text{default if }X_i<N^{-1}(p)$$
<p>All variables are standard normal and $M$ is the state of the economy. This is a Gaussian copula.</p>
<ol class="steps">
<li><p><b>Fix the economy.</b> Given $M$, defaults are independent, each with probability $$p(M)=N\Big(\frac{N^{-1}(p)-\sqrt\rho\,M}{\sqrt{1-\rho}}\Big)$$ Solve $X_i<N^{-1}(p)$ for $\varepsilon_i$ to see it.</p></li>
<li><p><b>Many small loans.</b> By the law of large numbers the share that defaults is then almost exactly $p(M)$. All the private luck has gone, and the economy alone decides.</p></li>
<li><p><b>Find a bad outcome.</b> $p(M)$ falls when $M$ rises, so the default rate exceeded with probability $1-a$ belongs to the economy $M=-N^{-1}(a)$: $$x_a=N\Big(\frac{N^{-1}(p)+\sqrt\rho\,N^{-1}(a)}{\sqrt{1-\rho}}\Big)$$</p></li>
</ol>
<p>Vasicek derived this, and the Basel rules for bank capital use it with $a=99.9\%$. For loans with $p=2\%$ and $\rho=0.15$ the one-in-a-thousand default rate is 17.6%, nine times the average. With 1,000 independent loans it would be 3.5%. For the risky pool on the chart, with $p=16.2\%$, it is 59%.</p>
<div class="trap"><p><b>Common mistake: calling a high-yield bond a bargain because it “pays 6% more”.</b> Subtract the expected loss first. With a hazard of 8% and an LGD of 60%, 4.8 of the 6 points are only the average cost of defaults.</p></div>
<div class="trap"><p><b>Common mistake: diversifying defaults by number.</b> Going from 1,000 to 10,000 loans removes nothing of the 17.6%. That number is all $M$. And the normal glue has no tail dependence, so the truth in a real crisis may be worse, as {{copulas}} explains.</p></div>

<h3>How large must the little more be?</h3>
<p>At least the rate of default times the share that is lost. If 1% of such companies fail each year and half the money is gone when they do, the lender needs 0.5% a year only to break even on average. Merton’s model says where such numbers come from: the lender has sold the owners a put on the company, and for the firm on the chart that put costs 1.45% a year. In a large pool the average can be charged as interest, but the common factor cannot be spread. With an average default rate of 2%, the pool must survive 17.6%.</p>`,
ex:[
[String.raw`<p>A company’s one-year bonds pay a spread of 1.0% and its two-year bonds 1.5%. Assume an LGD of 60%. Find the hazard rate in each of the two years and the chance of surviving both.</p>`,
 String.raw`<p>The spread is the average hazard over the life of the bond times the LGD. One year: $h_1=\frac{0.010}{0.6}=1.67\%$. Two years: the average hazard is $\frac{0.015}{0.6}=2.5\%$, so $h_1+h_2=5\%$ and $h_2=3.33\%$.</p><p>The survival probability is $Q(2)=e^{-(h_1+h_2)}=e^{-0.05}=95.1\%$.</p><p>The spread rose by half and the second year’s hazard is <em>twice</em> the first. An average hides the last piece, in the same way as a yield hides the forward rate in {{forward-rates}}. Traders read such a curve as “safe for now, trouble expected later”. When the short end is higher than the long end, the market fears something soon.</p>`],
[String.raw`<p>The company on the chart can start a wild project. It would destroy value, lowering the assets from 100 to 95, but raise their volatility from 25% to 45%. Will the owners do it? What happens to the lenders?</p>`,
 String.raw`<p>Price the shares as a call in both cases, with debt 70, five years, $r=3\%$. Before: $E=43.96$ and $B=56.04$. After, with $V=95$ and $\sigma=0.45$: $E=49.98$ and $B=45.02$.</p><p>The company as a whole loses 5. The owners <em>gain</em> 6.0 and the lenders lose 11.0. A project that destroys value is attractive to those who decide.</p><p>The reason is the shape of the call. If the project succeeds, the owners keep the gain. If it fails, they walk away and the lenders hold the wreck. An option holder always likes volatility. The effect is strongest when the firm is near default, which is just when judgement matters most. This is why loan contracts contain restrictions on what a borrower may do, and why “too big to fail” is dangerous: if somebody else pays the put, taking risk is free.</p>`],
[String.raw`<p>Show that the volatility of the shares on the chart is about 50%, although the assets have only 25%. What does it do when the asset value falls?</p>`,
 String.raw`<p>The share is an option on the assets, so a small move of the assets by $dV$ moves the shares by $\Delta\,dV$ with $\Delta=N(d_1)$. In relative terms $\frac{dE}{E}=\frac{N(d_1)\,V}{E}\cdot\frac{dV}{V}$, hence $$\sigma_E=\frac{N(d_1)\,V}{E}\,\sigma=\frac{0.8822\times100}{43.96}\times25\%=2.007\times25\%=50.2\%$$</p><p>The factor 2.007 is the leverage created by the debt. When $V$ falls, $E$ falls faster in percentage terms, the factor grows and the shares become <em>more</em> volatile. When $V$ rises they calm down.</p><p>So even if the business has constant risk, share volatility rises as the price falls. This is called the leverage effect and is one of the explanations of the skew in {{volatility-smile}}: Black-Scholes with constant volatility cannot hold for the shares of a company that has debt. It can hold for the assets underneath.</p>`],
[String.raw`<p><b>Harder.</b> A bank holds a large pool of loans with $p=2\%$, $\rho=0.15$ and LGD 45%. Compute the default rate for $a=99.9\%$ and the capital the bank needs per 100 of loans to survive that year, if expected losses are already covered by interest. What would the typical year look like?</p>`,
 String.raw`<p>We need $N^{-1}(0.02)=-2.054$ and $N^{-1}(0.999)=3.090$. The square roots are $\sqrt{0.15}=0.3873$ and $\sqrt{0.85}=0.9220$.</p><p>The argument is $\frac{-2.054+0.3873\times3.090}{0.9220}=\frac{-0.857}{0.9220}=-0.929$, so $x_{0.999}=N(-0.929)=17.6\%$.</p><p>The loss is $17.6\%\times45\%=7.93$ per 100. The expected loss is $2\%\times45\%=0.90$. The capital covers the difference, 7.03 per 100 of loans.</p><p>The typical (median) year has $M=0$: $p(0)=N(\frac{-2.054}{0.922})=N(-2.227)=1.3\%$. It is <em>better</em> than the average of 2%. Most years are good, and the average is held up by rare terrible ones. A bank manager with ten calm years behind them has seen the median and may take it for the mean. The gap between the two is what lenders forget late in every boom.</p>`]],
f:[['Expected loss',String.raw`EL=PD\times LGD\times EAD`,'Default probability, share lost, amount owed.'],
 ['Survival and the credit triangle',String.raw`Q(t)=e^{-ht},\qquad s\approx h\times LGD`,String.raw`$h$ hazard rate, $s$ credit spread.`],
 ['Merton: equity and debt',String.raw`E=V\,N(d_1)-De^{-rT}N(d_2),\qquad B=V-E`,String.raw`$V$ assets, $D$ debt due at $T$. $B$ equals riskless debt minus a put.`],
 ['Distance to default',String.raw`DD=\frac{\ln\frac VD+(\mu-\frac12\sigma^2)T}{\sigma\sqrt T},\qquad PD=N(-DD)`,String.raw`Real-world drift $\mu$. For pricing replace $\mu$ by $r$, which gives $N(-d_2)$.`],
 ['Large pool of loans (Vasicek)',String.raw`x_a=N\Big(\frac{N^{-1}(p)+\sqrt\rho\,N^{-1}(a)}{\sqrt{1-\rho}}\Big)`,String.raw`Default rate exceeded with probability $1-a$. $\rho$ correlation of asset values.`]],
read:[['merton74','','The original model, including the shape of the spread curve.'],['hull','Chapter 24, Credit risk','Hazard rates, credit spreads and Merton’s model at the same level as here.'],['vasicek02','','The pool of loans in three pages.'],['mfe','The chapters on credit risk','The graduate treatment of dependent defaults.']]});
