/* Theory for variance swaps, finite differences and rate options (part 6). Format explained in docs/AUTHORING.md. */
Object.assign(Q.lib,{
 ddkz:{a:'Demeterfi, Derman, Kamal and Zou',y:1999,t:'A Guide to Volatility and Variance Swaps',p:'Journal of Derivatives 6(4), 9–32',k:'paper',url:'https://doi.org/10.3905/jod.1999.319129'},
 neuberger:{a:'Neuberger',y:1994,t:'The Log Contract',p:'Journal of Portfolio Management 20(2), 74–80',k:'paper',url:'https://doi.org/10.3905/jpm.1994.409478'},
 carrwu09:{a:'Carr and Wu',y:2009,t:'Variance Risk Premiums',p:'Review of Financial Studies 22(3), 1311–1341',k:'paper',url:'https://doi.org/10.1093/rfs/hhn038'},
 cboevix:{a:'Cboe Global Indices',y:2026,t:'Cboe Volatility Index Mathematics Methodology',p:'Cboe, methodology document, updated regularly',k:'paper',url:'https://cdn.cboe.com/resources/indices/Cboe_Volatility_Index_Mathematics_Methodology.pdf',free:1},
 cranknicolson:{a:'Crank and Nicolson',y:1947,t:'A practical method for numerical evaluation of solutions of partial differential equations of the heat-conduction type',p:'Mathematical Proceedings of the Cambridge Philosophical Society 43(1), 50–67',k:'paper',url:'https://doi.org/10.1017/s0305004100023197'},
 brennanschwartz:{a:'Brennan and Schwartz',y:1977,t:'The Valuation of American Put Options',p:'Journal of Finance 32(2), 449–462',k:'paper',url:'https://doi.org/10.1111/j.1540-6261.1977.tb03284.x'},
 numrec:{a:'Press, Teukolsky, Vetterling and Flannery',y:2007,t:'Numerical Recipes: The Art of Scientific Computing, 3rd ed.',p:'Cambridge University Press',k:'book'},
 black76:{a:'Black',y:1976,t:'The pricing of commodity contracts',p:'Journal of Financial Economics 3',k:'paper',url:'https://doi.org/10.1016/0304-405x(76)90024-6'},
 hagan:{a:'Hagan, Kumar, Lesniewski and Woodward',y:2002,t:'Managing Smile Risk',p:'Wilmott Magazine',k:'paper'},
 jamshidian:{a:'Jamshidian',y:1989,t:'An Exact Bond Option Formula',p:'Journal of Finance 44(1), 205–209',k:'paper',url:'https://doi.org/10.1111/j.1540-6261.1989.tb02413.x'},
 geman:{a:'Geman, El Karoui and Rochet',y:1995,t:'Changes of numéraire, changes of probability measure and option pricing',p:'Journal of Applied Probability 32(2), 443–458',k:'paper',url:'https://doi.org/10.2307/3215299'}
});
Q.theory('variance-swaps',{needs:['ito-lemma','black-scholes','volatility-smile','jump-diffusion'],
body:String.raw`
<h3>The question</h3>
<p>You are convinced that markets will move more in the next three months than others expect. You have no idea in which direction. What do you buy?</p>
<p>A call and a put with strike 100 are a start. If the share drifts to 130, though, both lose their sensitivity. The movement continues and you no longer earn from it. {{delta-hedging}} made this precise: a hedged option earns $\frac12\Gamma S^2(\sigma_{\text{real}}^2-\sigma_{\text{implied}}^2)$ per unit of time, and the weight $\Gamma S^2$ depends on where the share happens to be. You wanted a bet on movement and got one that is switched on and off by the price.</p>
<p>A <b>variance swap</b> has no such switch. The surprise is that a fixed row of ordinary options reproduces it, and that the same row is behind the VIX, the most quoted volatility in the world.</p>

<h3>A contract on movement alone</h3>
<p>Divide the life $T$ of the contract into $n$ days with prices $S_0,\dots,S_n$. The <b>realised variance</b> is the yearly average of the squared log returns:</p>
$$\sigma_R^2=\frac{252}n\sum_{i=1}^n\Big(\ln\frac{S_i}{S_{i-1}}\Big)^2$$
<p>The average return is not subtracted. For daily data it is tiny compared with the deviations, and leaving it in makes the sum split nicely into days.</p>
<div class="def"><p><b>Definition.</b> The buyer of a variance swap receives $\sigma_R^2-K_{\text{var}}$ at time $T$, multiplied by a notional amount. The strike $K_{\text{var}}$ is chosen so that the contract costs nothing at the start.</p></div>
<p>Traders think in volatility points and state the size as <b>vega notional</b> $N$: the profit per point close to the strike. With $K=\sqrt{K_{\text{var}}}$, the payoff is $N\,\frac{\sigma_R^2-K^2}{2K}$, both volatilities in points. With a strike of 17 and a realised volatility of 20 the buyer earns $\frac{400-289}{34}=3.26$ times $N$.</p>

<h3>Variance is hidden in a logarithm</h3>
<p>What is the fair strike? It looks as if we needed a forecast of every day until $T$. We do not. Take a share without jumps, with any volatility $\sigma_t$, which may be random. Write down two versions of its return.</p>
<ol class="steps">
<li><p><b>Itô’s lemma</b> for the logarithm ({{ito-lemma}}): $$d\ln S_t=\frac{dS_t}{S_t}-\tfrac12\sigma_t^2\,dt$$</p></li>
<li><p><b>Solve for the variance and add up over time.</b> $$\int_0^T\sigma_t^2\,dt=2\left[\int_0^T\frac{dS_t}{S_t}-\ln\frac{S_T}{S_0}\right]$$ This holds on every path. No average was taken, and no model for $\sigma_t$ was needed.</p></li>
<li><p><b>Read the right side as a trading recipe.</b> $\int\frac{dS}S$ is the profit from always holding exactly 1 euro in shares: buy after a fall, sell after a rise. The second piece is a contract that pays $-\ln\frac{S_T}{S_0}$ once, at the end. Neuberger called it the <b>log contract</b>.</p></li>
<li><p><b>Take the average in the pricing world.</b> There the share earns $r$, so $E\int\frac{dS}S=rT$. With the forward $F=S_0e^{rT}$, $$K_{\text{var}}=\frac1TE\Big[\int_0^T\sigma_t^2dt\Big]=\frac2T\Big(rT-E\Big[\ln\frac{S_T}{S_0}\Big]\Big)=-\frac2TE\Big[\ln\frac{S_T}F\Big]$$</p></li>
</ol>
<p>A question about the whole path has become a question about the final price alone. What is left is to price one odd payoff.</p>

<h3>Every smooth payoff is a row of options</h3>
<div class="thm"><p><b>Result.</b> For a payoff $f$ with a second derivative, and any level $F$, $$f(S)=f(F)+f'(F)(S-F)+\int_0^Ff''(K)(K-S)^+dK+\int_F^\infty f''(K)(S-K)^+dK$$ where $x^+$ means $\max(x,0)$.</p></div>
<p><b>Proof.</b> Take $S>F$. Then the put integral is zero, and the call integral runs only up to $S$. Integrate by parts:</p>
$$\int_F^Sf''(K)(S-K)\,dK=\Big[f'(K)(S-K)\Big]_F^S+\int_F^Sf'(K)\,dK=-f'(F)(S-F)+f(S)-f(F)$$
<p>Move two terms to the other side and the formula stands there. For $S<F$ the same works with the puts. It is Taylor’s formula with an exact remainder, and finance reads it like this: some cash, some forwards, and at every strike $f''(K)$ options. The curvature of the payoff at $K$ says how many options with that strike to hold.</p>
<p>Now $f(S)=-\ln\frac SF$. Here $f(F)=0$, the forward term costs nothing by definition of the forward price, and $f''(K)=\frac1{K^2}$:</p>
<div class="thm"><p><b>Result: the fair variance.</b> $$K_{\text{var}}=\frac{2e^{rT}}T\left[\int_0^F\frac{P(K)}{K^2}dK+\int_F^\infty\frac{C(K)}{K^2}dK\right]$$ with today’s prices of puts $P$ and calls $C$. The factor $e^{rT}$ undoes the discounting in those prices.</p></div>
<p>There is no volatility model in this formula. It uses option prices as they are, the whole {{volatility-smile|smile}} included. If the market pays more for crash protection, the low strikes are dear and the fair variance rises.</p>
<p><b>Why $\frac1{K^2}$?</b> An option with a high strike has its sensitivity to volatility spread over a wide range of prices, and more of it, in proportion to the price. To get a package whose sensitivity is the same everywhere, high strikes must be given less weight. Exercise 4 shows that $\frac1{K^2}$ is the only weighting that does it.</p>

<h3>The VIX: the row with real strikes</h3>
<p>Real strikes have gaps. Replace the integral by a sum over quoted out-of-the-money options, with $\Delta K_i$ half the distance between the neighbours of $K_i$:</p>
$$\sigma^2=\frac2T\sum_i\frac{\Delta K_i}{K_i^2}e^{rT}Q(K_i)-\frac1T\Big(\frac F{K_0}-1\Big)^2$$
<p>This is Cboe’s formula. $Q(K_i)$ is the middle of bid and ask. $K_0$ is the first strike at or below the forward, where the average of put and call is used. Once two neighbouring strikes have no bid, everything further out is ignored. The VIX is $100\,\sigma$ for S&amp;P 500 options, interpolated between two expiries to exactly 30 days.</p>
<p><b>Where does the last term come from?</b> The split between puts and calls is at $K_0$ instead of $F$. Applying the result above at $K_0$ to $-\ln\frac{S}{K_0}$ leaves the forward term $-\frac{F-K_0}{K_0}$, and changing back from $\ln\frac S{K_0}$ to $\ln\frac SF$ adds $\ln\frac F{K_0}$. With $x=\frac F{K_0}-1$ the sum is $\ln(1+x)-x\approx-\frac{x^2}2$. Multiply by $\frac2T$.</p>
<div class="eg"><p><b>A small row by hand.</b> The chart’s world: forward 100, zero rate, $T=0.25$, and five strikes 10 apart. $K_0=F=100$, so the last term is zero.</p>
<table><tr><th>Strike</th><th>Option</th><th>Price</th><th>$\Delta K/K^2$</th><th>Product</th></tr>
<tr><td>80</td><td>put</td><td>0.0418</td><td>0.0015625</td><td>0.0000653</td></tr>
<tr><td>90</td><td>put</td><td>0.4963</td><td>0.0012346</td><td>0.0006127</td></tr>
<tr><td>100</td><td>both</td><td>3.2953</td><td>0.0010000</td><td>0.0032953</td></tr>
<tr><td>110</td><td>call</td><td>0.4738</td><td>0.0008264</td><td>0.0003916</td></tr>
<tr><td>120</td><td>call</td><td>0.0292</td><td>0.0006944</td><td>0.0000203</td></tr></table>
<p>The sum is $0.0043852$. Times $\frac2T=8$ gives $0.03508$, a volatility of 18.73%.</p>
<p>The exact value with every strike is 16.87%. Our gaps are too wide: at the peak, one price stands for a whole range of ten points in which all other options are cheaper. With gaps of 2.5 between 80 and 120 the row gives 16.95%.</p></div>

<h3>What jumps do</h3>
<p>The row replicates variance on one condition: the path has no jumps. Suppose the share drops once, with a log return $J$. Realised variance grows by $J^2$. What does the replication earn? The log contract gains $-2J$, and the position of 1 euro in shares loses, contributing $2(e^J-1)$. Together:</p>
$$2\big(e^J-1-J\big)=J^2+\frac{J^3}3+\frac{J^4}{12}+\dots$$
<p>The first term is right. The error is about $\frac{J^3}3$. It is negative for a fall. With $J=-0.2$ the swap pays $0.0400$ and the hedge brings in $0.0375$. A dealer who has sold variance and hedged perfectly loses the difference, 6% of the payout, on the worst possible day. In the chart’s world this is the gap between “with every strike” (16.87%) and “what will happen on average” (16.96%). In “Violent crashes” it is 1.4 points.</p>
<p>The bigger danger is simpler. The hedge needs options with very low strikes, and dealers often do not have them. After a crash of 30% the share is far below the last strike of the row, the package follows a straight line, and the variance to be paid keeps growing. Many contracts therefore cap the payout, often at 2.5 times the strike volatility.</p>

<h3>Variance or volatility?</h3>
<p>If traders think in volatility, why is the contract written on its square? A <b>volatility swap</b> pays $\sigma_R-K_{\text{vol}}$. It sounds more natural and is harder to make. The variance payoff $\frac{\sigma_R^2-K^2}{2K}$ is a parabola that touches the straight line at $K$ and lies above it everywhere else (third chart). With a strike of 17, a realised volatility of 34 brings 25.5 points against 17, and a realised 8.5 costs 6.4 against 8.5. The buyer of variance wins more and loses less.</p>
<p>So at the same strike everyone would buy variance. The strikes must differ. Let $V$ be the random realised variance with mean $K_{\text{var}}$. Expand the root around the mean and average. The first-order term vanishes:</p>
$$K_{\text{vol}}=E\big[\sqrt V\big]\approx\sqrt{K_{\text{var}}}-\frac{\operatorname{Var}(V)}{8\,K_{\text{var}}^{3/2}}$$
<p>If variance has mean $0.0289$ (17 points) and a standard deviation of $0.02$, the correction is $\frac{0.0004}{8\times0.004913}=0.0102$: the fair volatility strike is about 16.0. The correction depends on how uncertain variance is, the volatility of volatility. The variance swap itself needs no such number, and this is why it became the standard product.</p>

<h3>What an existing swap is worth</h3>
<p>Variance has one more advantage: it adds up over time. After a time $t$ the part already realised, $\sigma_{0,t}^2$, is known, and the rest can be locked in at today’s fair strike $K_{\text{var}}'$ for the remaining life. So a contract with strike $K_{\text{var}}$ is worth</p>
$$V_t=e^{-r(T-t)}\Big[\frac tT\,\sigma_{0,t}^2+\frac{T-t}T\,K_{\text{var}}'-K_{\text{var}}\Big]$$
<p>Halfway through a swap with strike 17, let the share have realised 20 and let new swaps for the second half cost 16. At a zero rate the bracket is $\frac12\times400+\frac12\times256-289=39$, and divided by $2\times17$ this is a gain of 1.15 points.</p>

<h3>The premium for bad news</h3>
<p>We know what the fair strike is made of. Is it a good forecast? Implied variance has on average been higher than the variance that followed, above all for share indices. Carr and Wu measured the difference with the method of this chapter. Buyers pay it because variance rises exactly when everything else falls. It is insurance, and insurance costs more than its average payout. The seller earns the <b>variance risk premium</b> in most months, and gives back years of it in a few days.</p>

<h3>How it is used, and where it goes wrong</h3>
<div class="trap"><p><b>Common mistake: “the VIX is the forecast of volatility”.</b> It is a price. It contains the forecast, the premium for risk, and the square root of an average of squares, which is at least as large as the average volatility. On all three counts it sits above what usually follows.</p></div>
<div class="trap"><p><b>Common mistake: “you can buy the VIX”.</b> The package that replicates today’s VIX changes every minute, because it must always have 30 days left. Futures on the VIX are bets on where the index <em>will</em> stand, and usually cost more than the index in calm times. Funds that roll them lose that difference month after month.</p></div>
<div class="trap"><p><b>Common mistake: sizing a short variance position by its usual profit.</b> Exercise 3 computes what a bad month does. Losses grow with the <em>square</em> of volatility.</p></div>

<h3>What to buy</h3>
<p>To bet on movement alone, buy variance. Itô’s lemma turns the variance of a whole path into one payoff at the end, minus the logarithm of the price, and a row of puts and calls with weights $\frac1{K^2}$ builds that payoff. The cost of the row is the fair strike: 16.87% in the world of the chart, with no model of volatility behind it. The bet is clean as long as the path has no jumps and the row reaches far enough down. And its price usually includes a premium, so being right about movement is not enough. It has to exceed what was paid for.</p>`,
ex:[
[String.raw`<p>Four daily log returns are $+1\%$, $-2\%$, $+0.5\%$ and $-1\%$. Compute the annualised realised volatility. How much of the variance comes from the single worst day?</p>`,
 String.raw`<p>The squares are $1$, $4$, $0.25$ and $1$, in units of $10^{-4}$. The sum is $6.25\times10^{-4}$.</p><p>Annualise: $\frac{252}4\times6.25\times10^{-4}=0.0394$. The root is $19.8\%$.</p><p>The day with $-2\%$ contributes $\frac4{6.25}=64\%$ of the total. Variance is dominated by its largest days, because of the square. A single move of 10% contributes as much as a hundred moves of 1%. So a variance swap is to a large degree a bet on whether a very big day occurs.</p>`],
[String.raw`<p>Show with the replication formula that if every option trades at the same implied volatility $\sigma$, the fair variance is $\sigma^2$.</p>`,
 String.raw`<p>We do not need to integrate the prices. One constant volatility for all strikes means that all options are priced from one lognormal distribution, $\ln\frac{S_T}F$ normal with mean $-\frac12\sigma^2T$ and variance $\sigma^2T$ ({{black-scholes}}).</p><p>The row of options has the same value as the log contract, since the payoffs are the same. So $$K_{\text{var}}=-\frac2TE\Big[\ln\frac{S_T}F\Big]=-\frac2T\Big(-\tfrac12\sigma^2T\Big)=\sigma^2$$</p><p>The preset “A calm world” confirms it with prices: 15% in, 14.9% out, where the small loss is due to the strikes outside the row. With a smile, no single implied volatility is “the” volatility, and this integral is the natural average of them.</p>`],
[String.raw`<p>You have sold variance at a strike of 17% with a vega notional of 10,000 per point. In quiet months realised volatility is 13%. Then a crash month comes with 60%. Compute both results, and compare the crash month with a volatility swap of the same vega.</p>`,
 String.raw`<p>The seller’s result is $-10{,}000\times\frac{\sigma_R^2-17^2}{2\times17}$.</p><p>Quiet: $\frac{169-289}{34}=-3.53$, so you <em>earn</em> 35,300.</p><p>Crash: $\frac{3600-289}{34}=97.4$, so you <em>lose</em> 974,000. That is the profit of 28 quiet months.</p><p>A volatility swap would have lost $43\times10{,}000=430{,}000$. The bend of the parabola more than doubles the damage.</p><p>The trade can still be sensible, because the premium is real. The size is the problem. A seller who looks only at two years of quiet months sees a Sharpe ratio that looks like a gift ({{sharpe-and-drawdown}} explains this trap), and will choose a position several times too large.</p>`],
[String.raw`<p><b>Harder: why the weights must be $\frac1{K^2}$.</b> In the Black-Scholes model with zero rate, the vega of an option depends on $S$ and $K$ as $S\cdot g\big(\frac KS\big)$ for some function $g$. You hold $w(K)$ options at each strike. Find all weightings for which the vega of the whole row does not depend on $S$.</p>`,
 String.raw`<p>First the claim about $g$: vega is $S\varphi(d_1)\sqrt T$, and $d_1$ contains $S$ and $K$ only through $\ln\frac SK$. So it is $S$ times a function of $\frac KS$.</p><p>The vega of the row is $$\mathcal V(S)=\int_0^\infty w(K)\,S\,g\Big(\frac KS\Big)dK$$</p><p>Substitute $K=Sx$, $dK=S\,dx$: $$\mathcal V(S)=S^2\int_0^\infty w(Sx)\,g(x)\,dx$$</p><p>With $w(K)=\frac c{K^2}$ we have $w(Sx)=\frac c{S^2x^2}$, the factors $S^2$ cancel, and $\mathcal V=c\int\frac{g(x)}{x^2}dx$ is a constant.</p><p>For the other direction, demand $\frac{d\mathcal V}{dS}=0$ for every $S$: $\int[2w(Sx)+Sx\,w'(Sx)]\,g(x)dx=0$. If this is to hold for every volatility and so for a whole family of functions $g$, the bracket itself must vanish: $2w(K)+K\,w'(K)=0$. This separates to $\frac{w'}w=-\frac2K$, so $\ln w=-2\ln K+$ constant, and $w=\frac c{K^2}$.</p><p>Two different questions, “which row has constant sensitivity to volatility?” and “which row pays the logarithm?”, have the same answer. The second is the one that also works when volatility is random.</p>`]],
f:[['Realised variance',String.raw`\sigma_R^2=\frac{252}{n}\sum_{i=1}^n\Big(\ln\frac{S_i}{S_{i-1}}\Big)^2`,'Yearly, from daily log returns, without subtracting the mean.'],
 ['Fair variance from options',String.raw`K_{\text{var}}=\frac{2e^{rT}}{T}\left[\int_0^F\frac{P(K)}{K^2}dK+\int_F^\infty\frac{C(K)}{K^2}dK\right]`,'Out-of-the-money puts and calls. Exact for a share without jumps.'],
 ['Value of an existing variance swap',String.raw`V_t=e^{-r(T-t)}\Big[\frac tT\,\sigma_{0,t}^2+\frac{T-t}T\,K_{\text{var}}'-K_{\text{var}}\Big]`,String.raw`$\sigma_{0,t}^2$ is the variance realised so far, $K_{\text{var}}'$ the fair strike today for the remaining life.`],
 ['VIX formula',String.raw`\sigma^2=\frac2T\sum_i\frac{\Delta K_i}{K_i^2}e^{rT}Q(K_i)-\frac1T\Big(\frac{F}{K_0}-1\Big)^2`,String.raw`$Q$ is the mid quote, $K_0$ the first strike at or below the forward $F$.`],
 ['A payoff as a row of options',String.raw`f(S)=f(F)+f'(F)(S-F)+\int_0^F f''(K)(K-S)^+dK+\int_F^\infty f''(K)(S-K)^+dK`,'Curvature at a strike equals the number of options held there.'],
 ['Volatility swap strike',String.raw`K_{\text{vol}}\approx\sqrt{K_{\text{var}}}-\frac{\operatorname{Var}(V)}{8K_{\text{var}}^{3/2}}`,String.raw`$V$ is the realised variance, still random today.`]],
read:[['ddkz','','The paper that taught the market. Clear prose, with a full treatment of gaps in the strikes and jumps.'],['neuberger','','The log contract, before anyone traded variance.'],['cboevix','','The exact rules of the VIX, with a worked calculation. The document is revised often, so check the date.'],['carrwu09','','How large the premium for variance is, for indices and single shares.']]});

Q.theory('finite-differences',{needs:['black-scholes','binomial-tree','monte-carlo-pricing','numerical-methods'],
body:String.raw`
<h3>The question</h3>
<p>The Black-Scholes equation holds for every option on a share. The formula with $N(d_1)$ solves it for one payoff, one volatility and one way of exercising. Change any of these, let the holder exercise early, or let the volatility depend on the price, and the formula is gone while the equation is still true.</p>
<p>So solve the equation directly. Cut time and price into small steps, turn derivatives into differences, and let the computer fill in the table. This chapter shows how, and why the most natural way of doing it can explode.</p>

<h3>From the equation to a table</h3>
<p>Let $V(S,\tau)$ be the value with $\tau$ years <em>left</em>. In terms of $\tau$ the equation of {{black-scholes}} reads</p>
$$\frac{\partial V}{\partial\tau}=\tfrac12\sigma^2S^2\frac{\partial^2V}{\partial S^2}+rS\frac{\partial V}{\partial S}-rV$$
<p>We know $V$ at $\tau=0$: it is the payoff. We want it at $\tau=T$. Use prices $S_j=jh$ for $j=0,\dots,J$ and times $\tau_m=m\,\Delta t$ with $\Delta t=\frac TM$. Write $V_j^m$ for the value at node $(j,m)$. From {{numerical-methods}}, with errors of order $h^2$:</p>
$$\frac{\partial V}{\partial S}\approx\frac{V_{j+1}-V_{j-1}}{2h},\qquad\frac{\partial^2V}{\partial S^2}\approx\frac{V_{j+1}-2V_j+V_{j-1}}{h^2}$$
<p>Insert them, with $S=jh$. The step $h$ cancels everywhere. The right side becomes</p>
$$L_jV=a_jV_{j-1}+d_jV_j+c_jV_{j+1},\qquad a_j=\tfrac12(\sigma^2j^2-rj),\quad d_j=-(\sigma^2j^2+r),\quad c_j=\tfrac12(\sigma^2j^2+rj)$$
<p>If the volatility depends on price and time, put $\sigma(S_j,\tau_m)$ in these three numbers. Nothing else changes.</p>
<p>The left side is $\frac{V_j^{m+1}-V_j^m}{\Delta t}$. One decision is left: at which of the two times do we take the right side?</p>

<h3>The explicit scheme</h3>
<p>The easy choice comes first. Take the old time, where everything is known. Then the new value stands alone:</p>
$$V_j^{m+1}=\Delta t\,a_j\,V_{j-1}^m+(1+\Delta t\,d_j)\,V_j^m+\Delta t\,c_j\,V_{j+1}^m$$
<p>Each new value is a weighted sum of three old neighbours. The weights add up to $1-r\Delta t$, one step of discounting. If all are positive, they are discounted probabilities of going down, staying, and going up. The explicit scheme <em>is</em> a {{binomial-tree|tree}}, with three branches.</p>
<p>The nodes at the edge need outside knowledge, the <b>boundary conditions</b>. For a European put: at $S=0$ the share stays worthless, so $V=Ke^{-r\tau}$. At the top, three times the strike, exercise is so unlikely that $V=0$. An error there matters little at $S=100$, because the price rarely gets from one place to the other.</p>
<div class="eg"><p><b>A grid you can fill in by hand.</b> Put with strike 100, $T=1$, $r=5\%$, $\sigma=25\%$. Prices 0, 50, 100, 150, 200 and two time steps of $\frac12$. The weights (down, stay, up) are</p>
<table><tr><th>$j$</th><th>$S$</th><th>Down</th><th>Stay</th><th>Up</th></tr>
<tr><td>1</td><td>50</td><td>0.0031</td><td>0.9438</td><td>0.0281</td></tr>
<tr><td>2</td><td>100</td><td>0.0375</td><td>0.8500</td><td>0.0875</td></tr>
<tr><td>3</td><td>150</td><td>0.1031</td><td>0.6938</td><td>0.1781</td></tr></table>
<p>Start: the payoff is $100,\ 50,\ 0,\ 0,\ 0$.</p>
<p>After half a year: at 50, $0.0031\times100+0.9438\times50=47.50$. At 100, $0.0375\times50=1.875$. At 150, zero. At the edge, $100e^{-0.025}=97.53$.</p>
<p>After a year, at 100: $0.0375\times47.50+0.85\times1.875=1.781+1.594=3.375$.</p>
<p>The true price is 7.459. Four price steps are absurdly few. With 60 steps and the same arithmetic the chart gets 7.415.</p></div>

<h3>Why it explodes</h3>
<p>More price steps gave a better answer, and one would expect the same of any grid. Now set the chart to 120 time steps. The numbers at high prices swing between plus and minus and grow beyond all bounds. No single step contains a large error. Small errors are <em>amplified</em>.</p>
<ol class="steps">
<li><p><b>Take the worst disturbance.</b> Suppose that near node $j$ the values carry a tiny error in the form of a sawtooth: $+\epsilon,-\epsilon,+\epsilon,\dots$ Rounding always supplies a little of it.</p></li>
<li><p><b>Apply one step.</b> The neighbours have the opposite sign, so the new error at $j$ is $$\epsilon\big[1+\Delta t\,d_j-\Delta t(a_j+c_j)\big]=\epsilon\big[1-2\sigma^2j^2\Delta t-r\Delta t\big]$$</p></li>
<li><p><b>Demand that it does not grow.</b> The bracket must lie between $-1$ and $1$. It is always below 1. It is above $-1$ if $$\Delta t\,(2\sigma^2j^2+r)\le2$$ and, as $r$ is tiny next to $\sigma^2j^2$ at high nodes, this is $\Delta t\le\frac1{\sigma^2j^2}$.</p></li>
</ol>
<p>The same limit appears from another side. The middle weight $1-\Delta t(\sigma^2j^2+r)$ is a probability only if it is not negative. If the middle weight is not negative and the outer two are not either, then every new value lies between the smallest and the largest old value, discounted. Nothing can grow. This is a proof of stability.</p>
<div class="thm"><p><b>Result: stability of the explicit scheme.</b> It is stable if $$\Delta t\le\frac1{\sigma^2(J-1)^2+r},\qquad\text{so}\quad M\ge T\big(\sigma^2(J-1)^2+r\big)$$</p></div>
<p>(The weight $a_j$ is negative only for $j<\frac r{\sigma^2}$, at the lowest nodes, where it does no harm.) In words: in one time step the share moves by about $\sigma S\sqrt{\Delta t}$, which is $\sigma j\sqrt{\Delta t}$ grid steps. The scheme looks only one node to each side. <b>If a typical move is longer than one grid step, the scheme cannot see where the value comes from.</b></p>
<p>For $J=60$ and $\sigma=25\%$: $0.0625\times59^2+0.05=217.6$, so 218 steps. Twice as many price steps need four times as many time steps. This becomes unbearable quickly.</p>

<h3>The implicit scheme</h3>
<p>The scheme fails because it looks only one node to each side. So let every node feel all the others. Take the right side at the <em>new</em> time:</p>
$$V_j^{m+1}-\Delta t\,L_jV^{m+1}=V_j^m$$
<p>Now three unknowns stand in each equation, and all have to be found together. What do we get for the trouble? Look at the node with the largest new value. There $V_{j-1}$ and $V_{j+1}$ are at most $V_j$, and with positive $a_j,c_j$ we have $L_jV\le(a_j+c_j+d_j)V_j=-rV_j$. So $V_j^{m+1}(1+r\Delta t)\le V_j^m$. The largest value cannot grow, whatever $\Delta t$ is. The scheme is <b>stable for every step</b>. The sawtooth is multiplied by $\frac1{1+2\sigma^2j^2\Delta t+r\Delta t}$, always below 1.</p>
<p><b>Solving the system</b> is cheap, since each equation involves only neighbours. Write equation $j$ as $l_jV_{j-1}+q_jV_j+u_jV_{j+1}=R_j$.</p>
<ol class="steps">
<li><p><b>Sweep down.</b> Start at the top, where $V_J$ is known. Equation $J-1$ then contains only $V_{J-2}$ and $V_{J-1}$. Use it to remove $V_{J-1}$ from equation $J-2$: subtract $\frac{u_{J-2}}{q_{J-1}}$ times the one from the other. Continue to the bottom. Every equation now links a node only to its lower neighbour.</p></li>
<li><p><b>Sweep up.</b> $V_0$ is known, so equation 1 gives $V_1$, equation 2 gives $V_2$, and so on.</p></li></ol>
<p>About eight operations per node: hardly more than the explicit scheme. A general system of 60 equations would take tens of thousands.</p>

<h3>Crank-Nicolson: take the average</h3>
<p>Both schemes replace the time derivative by a one-sided difference, with an error of order $\Delta t$. Take the average of the old and the new right side, and the difference is centred at the half step. The error drops to order $(\Delta t)^2$, for the same reason that the trapezoid beats a rectangle:</p>
$$\frac{V_j^{m+1}-V_j^m}{\Delta t}=\tfrac12\big(L_jV^{m+1}+L_jV^m\big)$$
<p>Crank and Nicolson proposed it for heat flow in 1947. Here is the error in time alone, for the put with $J=60$ at $S=100$, compared with the same grid and very many steps:</p>
<table><tr><th>Time steps</th><th>Implicit</th><th>Crank-Nicolson</th></tr>
<tr><td>10</td><td>$-0.1228$</td><td>$0.00316$</td></tr><tr><td>20</td><td>$-0.0616$</td><td>$0.00080$</td></tr><tr><td>40</td><td>$-0.0308$</td><td>$0.00020$</td></tr></table>
<p>Halving the step halves one error and quarters the other. The error from the price grid remains. With ample time steps it is</p>
<table><tr><th>Price steps</th><th>Error at 100</th></tr><tr><td>30</td><td>$-0.2001$</td></tr><tr><td>60</td><td>$-0.0488$</td></tr><tr><td>120</td><td>$-0.0121$</td></tr></table>
<p>which falls by 4 each time, as $h^2$ should. A known law of error can be used: combine two grids as $\frac{4V_{120}-V_{60}}3$ and the leading error cancels. The result here is off by 0.0001. This is <b>Richardson extrapolation</b>, and it is the cheapest accuracy there is.</p>
<div class="trap"><p><b>Common mistake: trusting Crank-Nicolson with long steps.</b> Its sawtooth factor is $\frac{1-x}{1+x}$ with $x=\sigma^2j^2\Delta t$. It is below 1 in size, so the scheme is stable. For large $x$ it is close to $-1$, so a sawtooth hardly fades. The corner of the payoff at the strike creates one, and it shows up as wiggles in gamma. The usual cure is to begin with a few implicit steps, which wipe it out.</p></div>

<h3>American options: the value may not go below the payoff</h3>
<p>We can now solve the equation for any European payoff, quickly and safely. Early exercise was the other case without a formula. The holder of an American put can take $K-S$ at any moment. At every point one of two things is true. Either waiting is right, the Black-Scholes equation holds, and $V$ is above the payoff. Or exercise is right, $V$ equals the payoff, and holding on would earn less than the riskless rate:</p>
$$V\ge(K-S)^+,\qquad\frac{\partial V}{\partial\tau}-LV\ge0,\qquad\text{and at each point one of the two is an equality}$$
<p>This is an <b>obstacle problem</b>: a stretched string pressed from below by an object. It lies on the object in one part and hangs free in the other, and where it lifts off is part of the answer. The place where it lifts off is the exercise boundary on the third chart.</p>
<p><b>On the grid.</b> With the explicit scheme, compute the new values and replace each by the payoff if that is larger, just as in the tree. With the implicit schemes one must not solve first and correct afterwards, since each value depends on its corrected neighbours. For a put the order of the sweeps helps. Exercise happens at <em>low</em> prices. The upward sweep begins there. Compute $V_1$ from $V_0$, compare with the payoff, keep the larger, and use the corrected value for $V_2$. Brennan and Schwartz introduced this in 1977. For the default put it gives 7.96 with 120 price steps, against 7.98 from a tree with 800 steps. The right to exercise early is worth 0.52.</p>

<h3>Which method when?</h3>
<p>Three numerical methods are now on the table.</p>
<table><tr><th></th><th>Tree</th><th>Finite differences</th><th>Monte Carlo</th></tr>
<tr><td>Early exercise</td><td>easy</td><td>easy</td><td>difficult</td></tr>
<tr><td>Result</td><td>one price</td><td>prices for all $S$, so delta and gamma are free</td><td>one price with an error bar</td></tr>
<tr><td>Error against work $W$ (one share)</td><td>about $W^{-1/2}$</td><td>about $W^{-1}$ with Crank-Nicolson</td><td>$W^{-1/2}$</td></tr>
<tr><td>Three or more risk factors</td><td>no</td><td>very hard</td><td>natural</td></tr>
<tr><td>Payoff depends on the whole path</td><td>no</td><td>with an extra dimension</td><td>natural</td></tr></table>
<p>The entry for finite differences follows from the orders: work is $J\times M$, the error is of order $J^{-2}+M^{-2}$, and with $J$ and $M$ in proportion this is $\frac1W$.</p>
<div class="trap"><p><b>Common mistake: strike or barrier between two nodes.</b> The grid then does not know exactly where the corner is, and the price wobbles as $J$ changes. Put the strike on a node (or exactly halfway between two), and place a barrier on a node. Our grid has 100 on a node for every choice offered.</p></div>
<div class="trap"><p><b>Common mistake: testing only the final number.</b> Before trusting a new solver, run it on a European option with a known formula, double both numbers of steps, and check that the error falls by 4. If it does not, there is a mistake in the code, even if the number looks right.</p></div>

<h3>The equation, solved</h3>
<p>When the formula is gone the equation still gives the price. Differences turn it into a table that starts from the payoff and is filled in backwards from expiry. Taking old values is simple and explodes when a typical move is longer than one grid step. Taking new values costs a small system per step and is always stable, and the average of the two is far more accurate. For the default put a fine grid agrees with the known 7.459. With one comparison per node it also prices the American put, at 7.96, which no formula does.</p>`,
ex:[
[String.raw`<p>An explicit solver runs with $J=60$, $T=1$, $\sigma=25\%$ and 240 time steps. A colleague uses it for an option with a volatility of 50% and gets nonsense. Why, and how many steps are needed? And for $T=2$?</p>`,
 String.raw`<p>The condition is $M\ge T(\sigma^2(J-1)^2+r)$. With $\sigma=0.5$: $0.25\times3481+0.05=870.3$, so 871 steps. The solver used 240, far below the limit.</p><p>Volatility enters squared: twice the volatility, four times the steps. For $T=2$ double again: 1,741 steps.</p><p>The treacherous part is that the code was correct and had been tested. Its step was safe for the test case only. A solver must compute the limit from its inputs and refuse to run beyond it, or use an implicit scheme.</p>`],
[String.raw`<p>Solve this small system with the two sweeps of the text. The edges are $V_0=10$ and $V_4=0$, and $$-V_0+4V_1-V_2=10,\qquad-V_1+4V_2-V_3=0,\qquad-V_2+4V_3-V_4=0$$</p>`,
 String.raw`<p><b>Down.</b> The top equation with $V_4=0$: $-V_2+4V_3=0$, so $V_3=\frac{V_2}4$. Put this into the middle one: $-V_1+4V_2-\frac{V_2}4=0$, so $3.75\,V_2=V_1$, or $V_2=\frac{V_1}{3.75}$. Into the first: $-10+4V_1-\frac{V_1}{3.75}=10$, so $3.7333\,V_1=20$.</p><p><b>Up.</b> $V_1=5.3571$. $V_2=\frac{5.3571}{3.75}=1.4286$. $V_3=0.3571$.</p><p>Check the middle equation: $-5.3571+5.7143-0.3571=0.0001$, zero up to rounding.</p><p>The effort is proportional to the number of unknowns. And notice how the edge value 10 fades: 5.36, 1.43, 0.36. An error in a boundary condition fades in the same way as you move away from it, which is why a rough guess at a distant edge is harmless.</p>`],
[String.raw`<p>Explain with the weights of the explicit scheme that it is a tree with three branches. For $j=20$, $\sigma=25\%$, $r=5\%$ and $\Delta t=\frac1{240}$, compute the probabilities. Check that the expected return of the share over one step is $r\Delta t$.</p>`,
 String.raw`<p>$\sigma^2j^2=0.0625\times400=25$ and $rj=1$. So $a=12$, $c=13$, $d=-25.05$. Times $\Delta t$: down $0.05$, up $0.054167$, stay $1-0.104375=0.895625$. They add up to $0.999792=1-r\Delta t$.</p><p>Divide by this sum to get probabilities: down $0.05001$, up $0.05418$, stay $0.89581$.</p><p>The expected change is $h(p_u-p_d)=h\times0.004168$. The price is $20h$, so the expected return is $\frac{0.004168}{20}=0.000208$, and $r\Delta t=\frac{0.05}{240}=0.000208$. They agree.</p><p>The finite-difference scheme never mentioned probabilities. They came out of the differential equation, with the risk-neutral drift $r$. It is the same equivalence between equation and average that {{black-scholes}} showed in continuous time.</p>`],
[String.raw`<p><b>Harder: three fates of a sawtooth.</b> Ignore $r$ and let $x=\sigma^2j^2\Delta t$. Derive the factor by which one step multiplies a sawtooth in each of the three schemes. For the strike region ($j=20$) and for the top ($j=59$), with $\sigma=25\%$ and only 5 time steps a year, compute all factors and say what you would see after 5 steps.</p>`,
 String.raw`<p>On a sawtooth, $L_jV=(d_j-a_j-c_j)V_j=-2\sigma^2j^2V_j$. So $\Delta t\,L$ multiplies it by $-2x$.</p><p>Explicit: $V^{new}=(1-2x)V$. Implicit: $V^{new}+2xV^{new}=V$, a factor $\frac1{1+2x}$. Crank-Nicolson: $V^{new}(1+x)=(1-x)V$, a factor $\frac{1-x}{1+x}$.</p><p>With $\Delta t=0.2$: at $j=20$, $x=0.0625\times400\times0.2=5$. At $j=59$, $x=0.0625\times3481\times0.2=43.5$.</p><table><tr><th></th><th>$j=20$</th><th>$j=59$</th></tr><tr><td>Explicit</td><td>$-9$</td><td>$-86$</td></tr><tr><td>Implicit</td><td>$0.091$</td><td>$0.011$</td></tr><tr><td>Crank-Nicolson</td><td>$-0.667$</td><td>$-0.955$</td></tr></table><p>After five steps: explicit $(-9)^5=-59{,}049$, an explosion even at the strike. Implicit $0.091^5\approx6\times10^{-6}$, gone. Crank-Nicolson $(-0.667)^5=-0.13$ at the strike and $-0.79$ at the top: it alternates and is still visible at the end.</p><p>So “stable” has two grades. Crank-Nicolson does not let errors grow, and the implicit scheme kills them. Starting with two implicit steps would multiply the sawtooth at the strike by $0.008$ before Crank-Nicolson takes over.</p>`]],
f:[['Black-Scholes on a grid',String.raw`L_jV=\tfrac12(\sigma^2j^2-rj)V_{j-1}-(\sigma^2j^2+r)V_j+\tfrac12(\sigma^2j^2+rj)V_{j+1}`,String.raw`Price nodes $S_j=jh$. Then $\partial V/\partial\tau=LV$.`],
 ['Three schemes in one',String.raw`\frac{V^{m+1}-V^m}{\Delta t}=\theta LV^{m+1}+(1-\theta)LV^m`,String.raw`$\theta=0$ explicit, $1$ implicit, $\frac12$ Crank-Nicolson. Errors: $\Delta t$, $\Delta t$, $\Delta t^2$, plus $h^2$ from the price grid.`],
 ['Stability of the explicit scheme',String.raw`\Delta t\le\frac{1}{\sigma^2(J-1)^2+r}`,String.raw`$J$ is the number of price steps.`],
 ['American put',String.raw`V\ge(K-S)^+,\quad\frac{\partial V}{\partial\tau}-LV\ge0,\quad\text{one of them an equality}`,'Wait where the equation holds, exercise where the payoff binds.'],
 ['Richardson extrapolation',String.raw`V\approx\frac{4V_{h/2}-V_h}{3}`,String.raw`For a method with error of order $h^2$.`]],
read:[['hull','Chapter 21, Basic numerical procedures','Trees, simulation and finite differences side by side.'],['brennanschwartz','','The first solution of the American put on a grid.'],['cranknicolson','','The original, written about the flow of heat.'],['numrec','The chapter on partial differential equations and the section on tridiagonal systems','Code and stability analysis for all schemes above.']]});

Q.theory('rate-options',{needs:['forward-rates','short-rate-models','change-of-measure','black-scholes'],
body:String.raw`
<h3>The question</h3>
<p>A company has borrowed 10 million at a floating rate. Next year’s rate is set in two years, today the forward rate for that period is 3%, and the treasurer can live with 3.5% but not with 6%. A forward agreement would fix the rate at 3% and give up any benefit if rates fall. What does it cost to fix only a <em>ceiling</em>?</p>
<p>It is a call option on an interest rate. Two things stand in the way of using {{black-scholes}} at once. First, discounting: the option pays more when rates are high, exactly when money in the future is worth less. Payoff and discount factor move together, so we cannot average the one and multiply by the other. Second, an interest rate is not a traded asset. You cannot hold “3%” in a portfolio. Both obstacles disappear with one good idea.</p>

<h3>The contracts</h3>
<p>Let the interest period run from $T$ to $T+\tau$, with $\tau$ in years. The simple rate for it is fixed at $T$ and paid at $T+\tau$. $P(t,T)$ is the price at time $t$ of 1 paid at $T$. From {{forward-rates}}, the forward rate at time $t$ is</p>
$$F_t=\frac1\tau\Big(\frac{P(t,T)}{P(t,T+\tau)}-1\Big)$$
<p>and at $t=T$ it is the actual rate. For a loan of $N$:</p>
<ul>
<li>A <b>caplet</b> with strike $K$ pays $N\tau(F_T-K)^+$ at time $T+\tau$. Together with the loan, the borrower pays at most $K$.</li>
<li>A <b>floorlet</b> pays $N\tau(K-F_T)^+$. It protects the lender.</li>
<li>A <b>cap</b> is a row of caplets, one for each interest period. A <b>floor</b> is a row of floorlets.</li>
<li>A <b>payer swaption</b> is the right to enter at $T$ a swap in which you pay the fixed rate $K$. A receiver swaption is the right to receive it.</li></ul>

<h3>Pay in future money: the forward measure</h3>
<p>The first obstacle was the discount factor. In the usual pricing world the value today of a payment $X$ at time $U$ is $E^Q\big[e^{-\int_0^Ur_sds}X\big]$. The random discount factor sits inside the average. {{change-of-measure}} taught us that weights may be moved into the probabilities. Do that with the discount factor.</p>
<ol class="steps">
<li><p><b>Define new weights.</b> Let $Z=\frac{e^{-\int_0^Ur_sds}}{P(0,U)}$. It is positive, and its average is 1, since $E^Q[e^{-\int r}]$ is by definition the bond price $P(0,U)$. So $Z$ defines a new set of probabilities, the <b>$U$-forward measure</b>. Write $E^U$ for its averages.</p></li>
<li><p><b>Rewrite the price.</b> $$V_0=E^Q\big[e^{-\int r}X\big]=P(0,U)\,E^Q[ZX]=P(0,U)\,E^U[X]$$ The discount factor is outside, and it is today’s bond price, which everyone can look up.</p></li>
<li><p><b>Traded prices, measured in bonds, are martingales.</b> Apply step 2 to an asset with price $G$ that is worth $G_U$ at time $U$: $\frac{G_0}{P(0,U)}=E^U[G_U]=E^U\Big[\frac{G_U}{P(U,U)}\Big]$, because $P(U,U)=1$. The same holds from any intermediate date on. So $\frac{G_t}{P(t,U)}$ has no drift.</p></li></ol>
<div class="thm"><p><b>Result.</b> Under the forward measure of its own payment day $U=T+\tau$, the forward rate is a martingale: $E^{T+\tau}[F_T]=F_0$.</p></div>
<p><b>Proof.</b> $\tau F_t=\frac{P(t,T)-P(t,T+\tau)}{P(t,T+\tau)}$. The top is the price of a portfolio: long one bond, short another. The bottom is the bond we measure in. By step 3 the ratio has no drift. The rate itself is not traded, but the rate <em>times</em> the bond is, and that is all we need.</p>
<p>In plain words: we pay for things in future money instead of today’s money. In that currency there is nothing to discount, and forward rates are fair forecasts by construction.</p>

<h3>Black’s formula</h3>
<p>Both obstacles are gone, and the price of a caplet is $P(0,T+\tau)\,E^{T+\tau}[N\tau(F_T-K)^+]$. One assumption is needed: how much does $F$ move? Black (1976) takes it as lognormal, $dF_t=\sigma F_t\,dW_t$, without drift by the result above. Then $F_T=F_0e^{-\frac12\sigma^2T+\sigma\sqrt TZ}$ with $Z$ standard normal. The average $E[(F_T-K)^+]$ is the integral solved in {{black-scholes}}, with the rate set to zero:</p>
<div class="thm"><p><b>Result: the caplet.</b> $$\text{caplet}=N\tau\,P(0,T+\tau)\big[F_0N(d_1)-K\,N(d_2)\big],\qquad d_{1,2}=\frac{\ln(F_0/K)\pm\frac12\sigma^2T}{\sigma\sqrt T}$$</p></div>
<p>Two dates appear, and mixing them up is the classic error. The volatility runs until $T$, when the rate becomes known. The discounting runs until $T+\tau$, when the money is paid.</p>
<div class="eg"><p><b>The treasurer’s caplet, the default of the chart.</b> The curve is flat at 3%, $\tau=1$, $T=2$, $K=3.5\%$, and $\sigma=30.2\%$.</p>
<p>$\sigma\sqrt T=0.4275$ and $\ln\frac{3}{3.5}=-0.15415$. So $d_1=\frac{-0.15415}{0.4275}+0.2137=-0.1468$ and $d_2=-0.5743$.</p>
<p>$N(d_1)=0.4416$, $N(d_2)=0.2829$. The bracket: $0.03\times0.44163-0.035\times0.28287=0.0132489-0.0099004=0.0033485$.</p>
<p>Discount factor for <em>three</em> years: $1.03^{-3}=0.9151$. The price is $0.003064$ of the loan, or 30.6 hundredths of a percent. For 10 million: about 30,600.</p></div>

<h3>Caps, floors and parity</h3>
<p>A loan of several years needs a caplet for each period. A cap is priced caplet by caplet, each with its own forward, volatility and discount factor. The market quotes the whole cap, so desks peel off the caplet volatilities one at a time, from the shortest cap to the longest, as one builds a {{yield-curve}}. Since $(F-K)^+-(K-F)^+=F-K$ always, taking values on both sides gives</p>
$$\text{caplet}-\text{floorlet}=N\tau P(0,T+\tau)(F_0-K)$$
<p>and adding up all periods, <b>cap minus floor equals a payer swap</b>. No model is involved. In the example the floorlet costs 76.4, the caplet 30.6, and the difference is $-45.8=0.9151\times(3-3.5)\times100$. Buying a cap and selling a floor at strikes on either side of the swap rate is called a collar. With well-chosen strikes it costs nothing.</p>

<h3>Swaptions: change the measuring stick again</h3>
<p>A borrower who wants one decision for the whole loan buys a swaption. At time $T$ a swap in which you pay $K$ is worth $A_T(R_T-K)$, by {{forward-rates}}. $R_T$ is the par swap rate then, and $A_T=\sum\tau_iP(T,T_i)$ the annuity. You exercise if this is positive, so the payoff is $A_T(R_T-K)^+$. The factor $A_T$ is random. But it is a portfolio of bonds, a traded price, and it is positive. So use <em>it</em> as the measuring stick. The same three steps, with $A_t$ in place of the bond, give</p>
$$V_0=A_0\,E^A\big[(R_T-K)^+\big],\qquad R_t=\frac{P(t,T_0)-P(t,T_n)}{A_t}\ \text{is a martingale}$$
<p>With lognormal $R$ this is Black’s formula once more, with $A_0$ in the place of $\tau P$. The general principle was set out by Geman, El Karoui and Rochet: <b>divide by whatever makes the problem simple, as long as it is a positive traded price.</b></p>
<p>A cap is a row of options, a swaption is one option on a whole row. The buyer of a cap picks the good periods and drops the bad ones, the holder of a swaption takes all or none. So the cap is worth at least as much, and the difference depends on the correlation between the rates (Exercise 4). On the flat 3% curve take five yearly periods starting in two years, with $K=3.5\%$ and a volatility of 30.2% for everything. The annuity is 4.317. The swaption costs 144 hundredths of a percent of the loan, and the cap on the same five periods 228.</p>

<h3>When rates can be negative: the normal model</h3>
<p>From 2014 on, short rates in the euro area were below zero for years. $\ln\frac FK$ does not exist there. Bachelier’s idea of 1900 does: let the rate move by absolute amounts, $dF_t=\sigma_N\,dW_t$, so $F_T=F_0+sZ$ with $s=\sigma_N\sqrt T$. The option value is a short integral. With $d=\frac{F_0-K}s$, the option pays when $Z>-d$:</p>
$$E[(F_T-K)^+]=\int_{-d}^\infty(F_0-K+sz)\varphi(z)\,dz=(F_0-K)N(d)+s\,\varphi(d)$$
<p>where $\int_{-d}^\infty z\varphi(z)dz=\varphi(d)$ because $\varphi'=-z\varphi$. The volatility $\sigma_N$ is quoted in basis points a year. At the money, $d=0$, and the value is $\frac{s}{\sqrt{2\pi}}\approx0.4\,\sigma_N\sqrt T$. That is a formula to use in your head.</p>
<p><b>Which volatility goes with which?</b> For the same price at the money, $\sigma_N\approx F_0\,\sigma$: 90 bp at a rate of 3% corresponds to 30%. Away from the money the models disagree. In the default setting the normal model gives 27.1 against Black’s 30.6. At a strike of 6% it is 0.4 against 3.6. Black’s distribution has a long right tail and none on the left.</p>

<h3>The smile, and SABR in outline</h3>
<p>Market prices follow neither model. Put into Black’s formula, they need a volatility that usually falls with the strike and rises again far out. The <b>SABR</b> model of Hagan and co-authors puts both features into one description:</p>
$$dF=\alpha_tF^\beta dW^1,\qquad d\alpha=\nu\,\alpha\,dW^2,\qquad\operatorname{Corr}(dW^1,dW^2)=\rho$$
<ul><li>$\beta$ sets how the size of moves depends on the level. $\beta=1$ is like Black, $\beta=0$ like the normal model.</li>
<li>$\alpha$ is the level of volatility, fixed by the price at the money.</li>
<li>$\rho$ tilts the smile. $\nu$, the volatility of volatility, bends both ends up.</li></ul>
<p>There is no exact formula. The authors found an approximation for the Black volatility as an explicit function of the strike, valid when $\nu^2T$ is small. At the money its leading term is $\alpha F^{\beta-1}$, and the full expression is in the code of this page and in their paper. Its real use is <b>interpolation</b>. Quotes exist for perhaps nine strikes, and SABR with three fitted numbers gives a sensible value between them, plus a hedge that knows how the smile moves when the rate moves. The formula is an approximation, and its error grows with the expiry. We compared it with a simulation for $\beta=1$, $\alpha=0.25$, $\rho=-0.3$, $\nu=0.4$ and a forward of 3%. At a strike of 2% it is too high by about 0.06 volatility points after half a year, and by about 0.34 points after two years. For very low strikes and long expiries it can even imply negative probabilities.</p>

<h3>From a model of the whole curve</h3>
<p>Black’s formula treats every caplet alone. A model of the short rate prices all of them together. In the Vasicek model it even gives a formula. Discount the caplet’s payoff from $T+\tau$ to $T$ by multiplying with $P=P(T,T+\tau)$. Since $1+\tau F_T=\frac1P$,</p>
$$P\,\tau(F_T-K)^+=\big(1-P-K\tau P\big)^+=(1+K\tau)\Big(\frac1{1+K\tau}-P\Big)^+$$
<p><b>A caplet is $1+K\tau$ puts on a bond</b> with strike $X=\frac1{1+K\tau}$. In {{short-rate-models|Vasicek’s model}} the bond price at time $T$ is $A\,e^{-B(\tau)r_T}$ with normal $r_T$, so it is lognormal. The standard deviation of its logarithm is $B(\tau)$ times that of $r_T$:</p>
$$s_P=\sigma B(\tau)\sqrt{\frac{1-e^{-2aT}}{2a}}$$
<p>Under the $T$-forward measure its mean is the forward bond price $\frac{P(0,T+\tau)}{P(0,T)}$. Black’s integral applies a third time and gives the put as</p>
$$X\,P(0,T)\,N(-h+s_P)-P(0,T+\tau)\,N(-h),\qquad h=\frac1{s_P}\ln\frac{P(0,T+\tau)}{X\,P(0,T)}+\frac{s_P}2$$
<p>Jamshidian published it in 1989. With the settings of the {{short-rate-models}} page ($r_0=2\%$, $b=4\%$, $a=0.3$, $\sigma=1.2\%$), $T=2$, $\tau=1$ and $K=3.5\%$, the forward rate is 3.08%, $s_P=0.0112$, and the caplet costs 25.8 hundredths of a percent. In Black’s language that is a volatility of 25.0%. Mean reversion makes long-dated rates less volatile, so the model produces a falling term structure of volatilities by itself.</p>

<h3>How it is used, and where it goes wrong</h3>
<div class="trap"><p><b>Common mistake: quoting a volatility without its kind.</b> “The volatility is 90” and “the volatility is 30” may be the same price. Always say normal or lognormal, and for a shifted model also the shift.</p></div>
<div class="trap"><p><b>Common mistake: one measure for all caplets.</b> $F$ is a martingale only under the forward measure of its own payment day. In a simulation of many forward rates at once you choose one measure, and all other rates then have a drift. Forgetting it is a frequent and silent error.</p></div>
<div class="trap"><p><b>Common mistake: old conventions, new rates.</b> The formulas above describe a term rate fixed at the start of the period. The overnight rates that have replaced LIBOR in several currencies are averaged over the period, and the result is known only at its end. The option then keeps some volatility during the period itself. Read the contract before choosing $T$.</p></div>

<h3>What the ceiling costs</h3>
<p>For the treasurer’s 10 million a ceiling of 3.5% on one year’s rate costs about 30,600 today, while the agreement that fixes the rate at 3% costs nothing and gives up every fall. The price needed one idea: measure in the bond that pays on the same day as the option. Then the discount factor leaves the average, the forward rate has no drift, and Black’s formula applies. The same idea with the annuity prices swaptions. Which distribution the rate follows, lognormal, normal or something between, is a choice, and it matters most far from the money.</p>`,
ex:[
[String.raw`<p>With the chart’s caplet you now own a floating-rate loan of 10 million plus the caplet. What is your total interest for the year in the cases of a 2%, a 3.5% and a 6% rate? Include the premium, paid today and financed at 3% until the interest day.</p>`,
 String.raw`<p>The premium is 30,643 today. After three years at 3% it has grown to $30{,}643\times1.03^3=33{,}484$, or 0.33% of the loan.</p><p>At 2%: interest 200,000, caplet pays nothing, total $233{,}484$, or 2.33%.</p><p>At 3.5%: interest 350,000, caplet zero, total 3.83%.</p><p>At 6%: interest 600,000, the caplet pays 250,000, total 3.83%.</p><p>The worst case is 3.83%, whatever happens. The forward agreement would have cost 3% in all cases. The cap is better if the rate ends below 2.67%, and otherwise worse. You pay for keeping the chance of low rates, and it is useful to compute that break-even before deciding.</p>`],
[String.raw`<p>Use the rule $0.4\,\sigma_N\sqrt T$ to price an at-the-money payer swaption in your head: expiry in 4 years, a 10-year swap, normal volatility 80 bp, annuity 8.0. The loan is 100 million. How does the price change if volatility rises by 1 bp?</p>`,
 String.raw`<p>$0.4\times80\times\sqrt4=64$ bp per year of annuity. Times 8.0: 512 bp, or 5.12% of the notional, so about 5.1 million.</p><p>The price is proportional to volatility. One more basis point adds $\frac{5.12}{80}=0.064$ million, 64,000. This is the vega, with no calculation beyond a division.</p><p>The exact constant is $\frac1{\sqrt{2\pi}}=0.3989$, so the error of the rule is 0.3%. At the money in the normal model everything is linear in $\sigma_N\sqrt T$, which is why rate traders like normal volatilities even when rates are far above zero.</p>`],
[String.raw`<p><b>A floor at zero.</b> A lender’s contract says that the floating rate paid to them will never go below 0%. The forward for a one-year period starting in 3 years is 0.5%, the normal volatility 80 bp, and the curve is flat. What is this clause worth? What does Black’s model say?</p>`,
 String.raw`<p>It is a floorlet with $K=0$. For a put in the normal model, $E[(K-F_T)^+]=(K-F_0)N(-d)+s\varphi(d)$ with $d=\frac{F_0-K}s$.</p><p>$s=0.008\sqrt3=0.013856$. $d=\frac{0.005}{0.013856}=0.3608$. $N(-d)=0.3591$ and $\varphi(d)=0.3738$.</p><p>Value: $-0.005\times0.3591+0.013856\times0.3738=-0.001796+0.005179=0.003384$. Discount over 4 years at 0.5%: $\times0.9803=0.003317$, or 33 bp for a single year of interest.</p><p>In Black’s model the rate can never reach zero, so the floor is worth exactly nothing.</p><p>Before 2014 such clauses were thought of as decoration and were given away in many loans. The model said they were worthless, and it said so because of its assumption, not because of anything in the market. Whenever a model gives a price of exactly zero, look for the assumption behind it.</p>`],
[String.raw`<p><b>Harder.</b> Show that a payer swaption is never worth more than the forward-starting cap with the same strike on the same periods. When are they equal? Illustrate with two periods, zero discounting, and forward rates that end at $K+1\%$ or $K-1\%$ with equal chances, first moving together and then in opposite directions.</p>`,
 String.raw`<p>At time $T$ the swap value is a sum of one piece per period, $\sum_ix_i$ with $x_i=\tau_iP(T,T_i)(F_i-K)$. The swaption pays $\big(\sum x_i\big)^+$.</p><p>For any numbers, $\big(\sum x_i\big)^+\le\sum x_i^+$. If the sum is negative, the left side is zero and the right side is not negative. If it is positive, dropping the negative $x_i$ can only increase it. The right side is what the caplets would be worth if all had to be exercised at $T$. A real caplet for a later period is decided later, and by Jensen’s inequality waiting makes it worth at least as much. So swaption $\le$ cap.</p><p>They are equal if all $x_i$ always have the same sign and no movement is left after $T$.</p><p><b>Moving together.</b> Both rates $+1$ or both $-1$: the swaption pays 2 or 0, average 1. The cap pays 2 or 0, average 1. Equal.</p><p><b>Opposite.</b> One is $+1$ and the other $-1$: the sum is always 0, so the swaption is worthless. The cap always pays 1.</p><p>Each forward rate has the same volatility in both cases. The caplets have the same price, and the swaption goes from 1 to 0. So the ratio of swaption to cap prices contains the market’s view of the <em>correlation</em> between rates. A one-factor model, in which all rates move together, cannot fit both.</p>`]],
f:[['Caplet, Black’s formula',String.raw`N\tau P(0,T+\tau)\big[F\,N(d_1)-K\,N(d_2)\big],\quad d_{1,2}=\frac{\ln(F/K)\pm\frac12\sigma^2T}{\sigma\sqrt T}`,String.raw`$F$ is the forward rate for the period from $T$ to $T+\tau$. Swaption: replace $\tau P$ by the annuity and $F$ by the par swap rate.`],
 ['Normal (Bachelier) model',String.raw`E[(F_T-K)^+]=(F-K)N(d)+s\,\varphi(d),\quad s=\sigma_N\sqrt T,\ d=\frac{F-K}{s}`,String.raw`Works for negative rates. At the money: $0.4\,\sigma_N\sqrt T$.`],
 ['Pricing under the forward measure',String.raw`V_0=P(0,U)\,E^{U}[X]`,String.raw`$X$ is paid at $U$. Asset prices divided by $P(t,U)$ are martingales.`],
 ['Cap-floor parity',String.raw`\text{cap}-\text{floor}=\text{payer swap}`,'Same strike and dates. No model needed.'],
 ['Caplet as a bond option',String.raw`P\,\tau(F_T-K)^+=(1+K\tau)\Big(\frac{1}{1+K\tau}-P\Big)^+`,String.raw`$P=P(T,T+\tau)$. Used for prices in short-rate models.`]],
read:[['black76','','A paper on commodity contracts that became the language of the rates market.'],['brigo','The chapters on one-factor models and on the forward-rate market model','The full theory, with drifts under every measure.'],['hagan','','SABR, with the formula, its derivation and the discussion of hedging.'],['jamshidian','','Bond options in the Vasicek model.']]});
