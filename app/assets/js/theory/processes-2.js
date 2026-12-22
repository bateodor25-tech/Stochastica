/* Theory for part 4: the stochastic integral and the Feynman-Kac formula. Format explained in docs/AUTHORING.md. Papers and books confirmed in OpenAlex. */
Object.assign(Q.lib,{
 ito44:{a:'Itô',y:1944,t:'Stochastic integral',p:'Proceedings of the Imperial Academy 20(8)',k:'paper',url:'https://doi.org/10.3792/pia/1195572786',free:1},
 stratonovich:{a:'Stratonovich',y:1966,t:'A New Representation for Stochastic Integrals and Equations',p:'SIAM Journal on Control 4(2)',k:'paper',url:'https://doi.org/10.1137/0304028'},
 wongzakai:{a:'Wong and Zakai',y:1965,t:'On the Convergence of Ordinary Integrals to Stochastic Integrals',p:'Annals of Mathematical Statistics 36(5)',k:'paper',url:'https://doi.org/10.1214/aoms/1177699916',free:1},
 oksendal:{a:'Øksendal',y:2003,t:'Stochastic Differential Equations: An Introduction with Applications',p:'Springer',k:'book',url:'https://doi.org/10.1007/978-3-642-14394-6'},
 kac:{a:'Kac',y:1949,t:'On Distributions of Certain Wiener Functionals',p:'Transactions of the American Mathematical Society 65',k:'paper',url:'https://doi.org/10.1090/s0002-9947-1949-0027960-x',free:1},
 kolmogorov31:{a:'Kolmogorov',y:1931,t:'Über die analytischen Methoden in der Wahrscheinlichkeitsrechnung',p:'Mathematische Annalen 104',k:'paper',url:'https://doi.org/10.1007/bf01457949'}
});
Q.theory('stochastic-integral',{needs:['integrals','random-walk','martingales'],
body:String.raw`
<h3>The question</h3>
<p>A trader holds $H_t$ units of something at time $t$, and changes the position all day long. The price follows a random path. What is the profit?</p>
<p>If the position were constant, the answer would be position times price change. If it changes a few times, add up the pieces. If it changes at every instant, we need the limit of such sums, and that is called an integral: $\int_0^TH_t\,dW_t$. It looks like the integrals of {{integrals}}. It behaves differently, and the difference is worth real money: it separates an honest backtest from one that has seen the future.</p>

<h3>Why ordinary calculus has no answer</h3>
<p>Let the price be the Brownian motion $W_t$ of {{random-walk}}. Ordinary integrals against a moving quantity $x(t)$ use its slope, $dx=x'(t)\,dt$. A Brownian path has no slope at any moment, so this road is closed, and we have to go back to sums.</p>
<p>An ordinary integral is the limit of sums $\sum H\,\Delta x$, where $H$ may be taken anywhere inside each step. The choice does not matter in the limit, and this freedom is what makes the definition sensible. Test it here with $H=W$. Cut $[0,T]$ into $n$ steps and compare looking at the end of each step with looking at the start:</p>
$$\sum_iW_{i+1}\,\Delta W_i-\sum_iW_i\,\Delta W_i=\sum_i(\Delta W_i)^2=Q_n\to T$$
<p>This is the quadratic variation. The gap does not close. It tends to $T$, however fine the steps. So “the” integral does not exist until we say where in the step we look. For a smooth path the same gap is a sum of squares of smooth steps, which vanishes, and nobody ever had to ask.</p>
<p>Which point is right? Mathematics has no opinion. Trading does: <b>you choose your position, then the price moves</b>. The position over a step may use everything known at its start and nothing that comes later.</p>

<h3>A few trades: position first, then the move</h3>
<p>That rule turns into a definition at once, as long as the position changes only a few times.</p>
<div class="def"><p><b>Definition: simple strategy.</b> Choose times $0=t_0<t_1<\dots<t_n=T$. Over step $i$, from $t_i$ to $t_{i+1}$, hold a fixed number $H_i$ of units, chosen from the information available at $t_i$. Its <b>Itô integral</b> is the trading profit $$I_T=\int_0^TH_t\,dW_t=\sum_{i=0}^{n-1}H_i\,(W_{t_{i+1}}-W_{t_i})$$</p></div>
<div class="eg"><p><b>A trend follower, two trades.</b> Steps of a quarter of a year. Hold 2 units first. Then hold 3 if the price has risen and $-1$ if it has fallen. On a path that moves by $+0.4$ and then by $-0.6$ the profit is $2(0.4)+3(-0.6)=-1.0$. On a path with $+0.4$ and $+0.6$ it is $+2.6$. The position $H_1$ is random, and at the moment when it matters it is known.</p></div>
<p>What can be said about the profit before the path is known? Its mean and its variance.</p>
<div class="thm"><p><b>Result 1: the profit is a martingale.</b> If the $H_i$ are bounded, then $E[I_T]=0$, and at every moment the expected further profit is zero.</p></div>
<ol class="steps">
<li><p><b>Take one step.</b> At time $t_i$ the number $H_i$ is known, so it can be taken out of the average: $E[H_i\,\Delta W_i\mid\text{past}]=H_i\,E[\Delta W_i\mid\text{past}]$.</p></li>
<li><p><b>The change is independent of the past</b> and has mean zero. So the conditional average is $H_i\cdot0=0$, whatever the rule was.</p></li>
<li><p><b>Chain the steps.</b> By the tower rule from {{martingales}}, the average of a sum of terms with conditional mean zero is zero, from any step onwards.</p></li></ol>
<div class="thm"><p><b>Result 2: the Itô isometry.</b> $$E\Big[\Big(\int_0^TH_t\,dW_t\Big)^2\Big]=E\int_0^TH_t^2\,dt$$</p></div>
<ol class="steps">
<li><p><b>Square the sum.</b> It gives squares $H_i^2(\Delta W_i)^2$ and cross terms $2H_i\Delta W_i\,H_j\Delta W_j$ with $i<j$.</p></li>
<li><p><b>Cross terms vanish on average.</b> At time $t_j$ the numbers $H_i$, $\Delta W_i$ and $H_j$ are all history. Take them out: what is left is $E[\Delta W_j\mid\text{past}]=0$.</p></li>
<li><p><b>Squares.</b> $H_i$ is known, $\Delta W_i$ is independent of it with variance $\Delta t_i$. So $E[H_i^2(\Delta W_i)^2]=E[H_i^2]\,\Delta t_i$.</p></li>
<li><p><b>Add.</b> $\sum_iE[H_i^2]\Delta t_i$ is the integral on the right, since $H$ is constant on each step.</p></li></ol>
<p>In words: the variance of the profit is the sum over time of position squared. For the trend follower, $\frac14\big(2^2\big)+\frac14\cdot\frac{3^2+(-1)^2}2=1+1.25=2.25$, a standard deviation of 1.5. The word isometry means “same length”: the size of the strategy and the size of its profit are measured by the same number.</p>

<h3>From a few trades to all the time</h3>
<p>The trader of the opening question changes the position at every instant, for example $H_t=W_t$. Approximate it by simple strategies $H^{(n)}$ that look at the price only $n$ times. Do their profits settle on one number? The isometry answers, applied to a difference of two strategies:</p>
$$E\big[(I^{(n)}-I^{(m)})^2\big]=E\int_0^T\big(H^{(n)}_t-H^{(m)}_t\big)^2dt$$
<p>If the strategies on the right get close to each other, the profits on the left do too. Random variables that get arbitrarily close to each other in this sense have a limit. That limit is the integral. (The existence of the limit is the completeness of the space of variables with finite variance, proved in measure theory courses. Shreve, section 4.3, gives the construction.)</p>
<div class="eg"><p><b>How close is $n$ trades?</b> For $H=W$ the frozen position differs from the true one by the movement since the last look. At a time $s$ after it the average squared difference is $s$. Over one step of length $\Delta$ this adds $\int_0^\Delta s\,ds=\frac12\Delta^2$, over all $n$ steps $\frac{T^2}{2n}$. With $n=16$ and $T=1$ the typical error of the profit is $\sqrt{1/32}=0.18$. Four times as many trades halve it.</p></div>
<p>The two results survive the limit. For every strategy with $E\int_0^TH_t^2dt$ finite, the integral has mean zero, is a martingale and obeys the isometry. If $H$ is a fixed function of time, without any reaction to the price, the profit is a sum of independent normal pieces and therefore normal.</p>

<h3>A first integral worked out: W against itself</h3>
<p>Now we can put a number on that strategy. Hold as many units as the price stands above its start. Allow for a general way of looking: use the mixture $(1-\lambda)W_i+\lambda W_{i+1}$, the slider of the chart. With $\lambda=0$ you look at the start, with $\lambda=1$ at the end.</p>
<ol class="steps">
<li><p><b>Rewrite the position.</b> $(1-\lambda)W_i+\lambda W_{i+1}=W_i+\lambda\,\Delta W_i$. The sum becomes $\sum W_i\Delta W_i+\lambda Q_n$.</p></li>
<li><p><b>Find the first part.</b> From $W_{i+1}^2=(W_i+\Delta W_i)^2$ we get $W_i\Delta W_i=\frac12\big(W_{i+1}^2-W_i^2\big)-\frac12(\Delta W_i)^2$.</p></li>
<li><p><b>Add up.</b> The differences of squares telescope to $W_T^2$: $\sum W_i\Delta W_i=\frac12W_T^2-\frac12Q_n$.</p></li>
<li><p><b>Together,</b> exactly and for every $n$: $\frac12W_T^2+\big(\lambda-\frac12\big)Q_n$. Now let $Q_n\to T$.</p></li></ol>
<div class="thm"><p><b>Result.</b> $$\sum_i\big[(1-\lambda)W_i+\lambda W_{i+1}\big]\Delta W_i\ \longrightarrow\ \tfrac12W_T^2+\big(\lambda-\tfrac12\big)T$$</p></div>
<table><tr><th>You look at</th><th>Limit</th><th>Average profit</th><th>Name</th></tr>
<tr><td>the start, $\lambda=0$</td><td>$\frac12W_T^2-\frac12T$</td><td>$0$</td><td>Itô</td></tr>
<tr><td>the middle, $\lambda=\frac12$</td><td>$\frac12W_T^2$</td><td>$\frac12T$</td><td>Stratonovich</td></tr>
<tr><td>the end, $\lambda=1$</td><td>$\frac12W_T^2+\frac12T$</td><td>$T$</td><td>look-ahead</td></tr></table>
<div class="eg"><p><b>The chart at its defaults.</b> The path ends at $W_1=-1.346$, so $\frac12W_1^2=0.906$, the answer of ordinary calculus. The 16 squared steps add up to $0.967$. The profit is $0.906-\frac12(0.967)=0.423$, as printed under the chart. With infinitely many trades it would be $0.906-0.5=0.406$.</p></div>
<p>Only the first row has average zero. A strategy on a fair game that earns $\frac12T$ on average is impossible, so the ordinary answer $\frac12W_T^2$ cannot be a trading profit. The correction $-\frac12T$ is what fairness costs. We could also have predicted the size of the profit: by the isometry its variance is $\int_0^TE[W_t^2]\,dt=\int_0^Tt\,dt=\frac12T^2$, a standard deviation of 0.71 for one year.</p>

<h3>Two conventions: Itô and Stratonovich</h3>
<p>The middle row of the table is no trading profit, but it is used elsewhere, so you should know how to translate it. For a general position $f(W)$ the middle sum differs from the start sum by $\sum\frac12\big(f(W_{i+1})-f(W_i)\big)\Delta W_i$. For a small step $f(W_{i+1})-f(W_i)\approx f'(W_i)\Delta W_i$, and squared steps add up like time. Hence, writing $\circ$ for the middle rule,</p>
$$\int_0^Tf(W)\circ dW=\int_0^Tf(W)\,dW+\tfrac12\int_0^Tf'(W_t)\,dt$$
<p>Both are correct mathematics. They are two languages with a dictionary.</p>
<ul>
<li><b>Stratonovich</b> (1966) keeps the ordinary chain rule. Physicists like it, because real noise is slightly smooth, and Wong and Zakai (1965) showed that equations driven by smoothed noise tend to this version.</li>
<li><b>Itô</b> (1944) loses the ordinary chain rule and keeps the martingale property. Finance needs the second far more than the first, and {{ito-lemma}} supplies a new chain rule.</li></ul>

<h3>Prices with a drift, and how models are written</h3>
<p>Real prices are not pure noise. Models of prices are written as $dX_t=a_t\,dt+b_t\,dW_t$. This is shorthand for $X_t=X_0+\int_0^ta_s\,ds+\int_0^tb_s\,dW_s$: an ordinary integral for the drift and an Itô integral for the noise. The noise part has mean zero, so in an average only the drift is left. Holding $H$ units of $X$ earns $\int H\,dX=\int Ha\,dt+\int Hb\,dW$.</p>
<p>The squared steps of $X$ add up to $\int_0^tb_s^2\,ds$, because over a short step the drift moves $X$ by order $\Delta$ and the noise by order $\sqrt\Delta$. So the volatility can be read off a path that is observed often enough, while the drift stays hidden. This is why {{volatility-clustering}} has something to measure.</p>

<h3>Where it goes wrong in practice</h3>
<div class="trap"><p><b>Common mistake: deciding and trading on the same price.</b> A backtest that computes its signal from today’s close and also earns today’s move has $\lambda=1$. On pure noise it reports a steady profit, the straight line in the third chart. {{building-a-backtest}} shows how to avoid it.</p></div>
<div class="trap"><p><b>Common mistake: “mean zero” without the condition.</b> $E\int H^2dt$ must be finite. Exercise 5 has a strategy that wins 1 with certainty on a fair game. It is the doubling strategy of {{martingales}} in continuous dress.</p></div>
<div class="trap"><p><b>Common mistake: free trading.</b> A strategy that adjusts $n$ times trades a total of about $\sum|\Delta W_i|$, which grows like $\sqrt n$. With a cost per unit, finer trading brings the profit closer to the integral and the account closer to zero.</p></div>

<h3>Back to the trader</h3>
<p>The profit of a position that changes all the time is the limit of sums “position times next move”, with the position chosen before the move. On a fair price it has mean zero and a variance equal to the average of position squared, added up over time. For the strategy $H=W$ it is $\frac12W_T^2-\frac12T$: 0.406 on the default path, and 0.423 with 16 trades. Ordinary calculus would promise 0.906. The missing half is the profit of someone who sees part of each move in advance.</p>`,
ex:[
[String.raw`<p>The trend follower of the text holds 2 units in the first quarter, then 3 after a rise or $-1$ after a fall. (a) Show directly that the average profit of the <em>second</em> trade is zero. (b) A friend objects: “You hold more after a rise, so you must profit from trends.” What is the answer?</p>`,
 String.raw`<p>(a) After a rise (probability $\frac12$) you hold 3 units of a change with mean zero: average 0. After a fall you hold $-1$ unit of a change with mean zero: average 0. The mixture is $\frac12\cdot0+\frac12\cdot0=0$.</p><p>(b) The friend is right that the rule profits from trends, and a Brownian motion has none. The move of the second quarter does not depend on the first. The rule decides how <em>much</em> risk you take in each case, and the isometry shows it: the second trade contributes a variance of $\frac14\cdot5=1.25$. No rule for the size can change the mean.</p><p>To earn money you need a price that is no martingale. Finding one is the subject of part 8.</p>`],
[String.raw`<p>A trader increases the position steadily, $H_t=t$, over one year. (a) What is the distribution of the profit $I=\int_0^1t\,dW_t$? (b) What is the chance that it exceeds 1? (c) What is its correlation with the price $W_1$?</p>`,
 String.raw`<p>(a) $H$ is a fixed function of time, so $I$ is normal with mean 0. By the isometry its variance is $\int_0^1t^2dt=\frac13$, a standard deviation of 0.577.</p><p>(b) $P(I>1)=1-N(1/0.577)=1-N(1.732)=4.2\%$.</p><p>(c) The price itself is $W_1=\int_0^11\,dW_t$. The argument of the isometry works for a product of two integrals as well: only pairs from the same step survive, and $E\big[\int G\,dW\int H\,dW\big]=E\int GH\,dt$. So the covariance is $\int_0^11\cdot t\,dt=\frac12$ and the correlation $\frac{0.5}{1\times0.577}=0.87$.</p><p>The trader looks like an owner of the share most of the time, because the late and large positions coincide with moves that also end up in $W_1$.</p>`],
[String.raw`<p>Let $I=\int_0^TW_t\,dW_t$, the profit from holding $W_t$ units. Compute the covariance of $I$ and $W_T$. Then explain why the result is strange.</p>`,
 String.raw`<p>With the product rule of the last exercise, $G=1$ and $H=W$: $$E[W_T\,I]=E\int_0^T1\cdot W_t\,dt=\int_0^TE[W_t]\,dt=0$$ The profit is uncorrelated with the price.</p><p>And yet $I=\frac12(W_T^2-T)$. Tell me $W_T$, and I tell you the profit exactly. Complete dependence and zero correlation. The reason is symmetry: the profit is large when the price ends far away in <em>either</em> direction. Correlation sees only straight lines ({{joint-and-correlation}}).</p><p>For a risk manager this is a real case. The strategy has no exposure to the market according to its correlation, and a big move decides everything. It is the behaviour of a purchased option pair, and those who hold the opposite position lose in both directions.</p>`],
[String.raw`<p>A program holds $f(W)$ units and wrongly looks at the price at the end of each step. Show that on average the error adds $\int_0^TE[f'(W_t)]\,dt$. Evaluate it for $f=W^2$ and for $f=W^3$ with $T=1$.</p>`,
 String.raw`<p>End minus start is $\sum\big(f(W_{i+1})-f(W_i)\big)\Delta W_i\approx\sum f'(W_i)(\Delta W_i)^2$. The average of each term is $E[f'(W_i)]\,\Delta t$, because $(\Delta W_i)^2$ is independent of $W_i$ and has mean $\Delta t$. The honest sum has mean zero, so the whole average profit is $\int_0^TE[f'(W_t)]dt$.</p><p>$f=W^2$: $f'=2W$ with mean zero, so the error is 0 on average. The mistake exists on every path and does not show up in the mean.</p><p>$f=W^3$: $f'=3W^2$ with mean $3t$, so the error is $\int_0^13t\,dt=1.5$.</p><p>The lesson: look-ahead helps exactly to the extent that the position rises with the price. A rule that buys after falls has $f'<0$, and the same bug makes it look <em>worse</em>. A disappointing backtest is no proof that the code is clean.</p>`],
[String.raw`<p><b>Harder.</b> On the interval from 0 to 1 hold $H_t=\frac1{1-t}$ units and stop as soon as the profit reaches 1. (a) What is the variance of the profit at time $t$ if you do not stop? (b) Show that the profit of 1 is reached before time 1 with probability one. (c) What is the chance of having reached it by $t=0.5$, $0.99$ and $0.9999$? (d) Why does this not contradict Result 1?</p>`,
 String.raw`<p>(a) By the isometry $v(t)=\int_0^t\frac{ds}{(1-s)^2}=\frac1{1-t}-1=\frac t{1-t}$. It grows without limit as $t\to1$.</p><p>(b) $H$ is a fixed function of time, so the profit at time $t$ is normal with variance $v(t)$, and its changes over separate periods are independent. It is therefore a Brownian motion that runs on the clock $v$. Between $t=0$ and $t=1$ the clock runs from 0 to infinity, and a Brownian motion with unlimited time reaches every level.</p><p>(c) The reflection principle gives $P(\text{reached})=2N\big(-1/\sqrt{v}\big)$. At $t=0.5$: $v=1$, $31.7\%$. At $t=0.99$: $v=99$, $92.0\%$. At $t=0.9999$: $v=9{,}999$, $99.2\%$.</p><p>(d) Result 1 needs $E\int H^2dt$ finite, and here $\int_0^1\frac{dt}{(1-t)^2}$ is infinite. The strategy wins 1 for certain by accepting positions and interim losses without any limit. With a finite credit line you are ruined with a small probability and lose exactly enough on average to restore fairness. Every serious theory of pricing begins by forbidding such strategies.</p>`]],
f:[['Itô integral of a simple strategy',String.raw`\int_0^TH_t\,dW_t=\sum_iH_i\,(W_{t_{i+1}}-W_{t_i})`,'$H_i$ is chosen with the information available at $t_i$.'],
 ['Martingale property and isometry',String.raw`E\int_0^TH\,dW=0,\qquad E\Big[\Big(\int_0^TH\,dW\Big)^2\Big]=E\int_0^TH_t^2\,dt`,'Both need $E\\int H^2dt$ finite.'],
 ['Covariance of two integrals',String.raw`E\Big[\int_0^TG\,dW\int_0^TH\,dW\Big]=E\int_0^TG_tH_t\,dt`,'The isometry for a product.'],
 ['W against itself',String.raw`\int_0^TW\,dW=\tfrac12W_T^2-\tfrac12T,\qquad\int_0^TW\circ dW=\tfrac12W_T^2`,'Itô looks at the start of each step, Stratonovich ($\\circ$) at the middle.'],
 ['Itô to Stratonovich',String.raw`\int f(W)\circ dW=\int f(W)\,dW+\tfrac12\int f'(W)\,dt`,'The two languages differ by an ordinary integral.']],
read:[['shreve2','Chapter 3, Brownian motion, and sections 4.1 to 4.3 of chapter 4','The construction in full, with the same trading interpretation.'],['oksendal','The chapter on Itô integrals','Careful about the choice of the point inside the step, with examples of both conventions.'],['ito44','','The original, very short, that started the subject.'],['wongzakai','','What happens when the noise is a little smooth, as it is in nature.']]});

Q.theory('feynman-kac',{needs:['differential-equations','numerical-methods','stochastic-integral','ito-lemma'],
body:String.raw`
<h3>The question</h3>
<p>A contract pays an amount $g(X_T)$ that depends on where a random price $X$ stands at time $T$. What is it worth today, on average and in today’s money? One way is direct: imagine many futures, compute the payment in each, average, discount.</p>
<p>In the 1940s Mark Kac heard a lecture by Richard Feynman on quantum mechanics and saw that the two were studying the same object from different sides. One used averages over random paths, the other a differential equation. The bridge between them carries most of quantitative finance: it is the reason why an option can be priced by solving an equation <em>or</em> by simulation.</p>

<h3>One average for every starting point</h3>
<p>Let $dX_t=\mu\,dt+\sigma\,dW_t$, where $\mu$ and $\sigma$ may depend on $X$ and $t$. Interest is paid at a constant rate $r$, so a payment at time $T$ is multiplied by $e^{-r(T-t)}$ to bring it back to time $t$. Define the <b>value function</b></p>
$$u(t,x)=E\big[e^{-r(T-t)}\,g(X_T)\,\big|\,X_t=x\big]$$
<p>It answers the question for every starting moment $t$ and every starting price $x$ at once. At the end there is nothing left to average, so $u(T,x)=g(x)$. Subscripts are partial derivatives, as in {{ito-lemma}}.</p>
<h3>One short step, and an equation appears</h3>
<p>Computing a separate average for every $t$ and $x$ would be hopeless. But neighbouring averages are related, because the future of one point runs through the others.</p>
<ol class="steps">
<li><p><b>Go one short step $h$ into the future.</b> By the tower rule, the value now is the discounted average of the value a moment later: $u(t,x)=e^{-rh}\,E\big[u(t+h,X_{t+h})\big]$.</p></li>
<li><p><b>Expand to first order in $h$.</b> The price changes by $\Delta X$ with mean $\mu h$ and mean square $\sigma^2h$, up to smaller terms. So $$E[u(t+h,X_{t+h})]\approx u+u_t\,h+u_x\,\mu h+\tfrac12u_{xx}\,\sigma^2h$$ and $e^{-rh}\approx1-rh$.</p></li>
<li><p><b>Multiply out, keeping terms of order $h$:</b> $u=u+h\big(u_t+\mu u_x+\frac12\sigma^2u_{xx}-ru\big)$.</p></li>
<li><p><b>Cancel $u$ and divide by $h$.</b> Let $h\to0$. The bracket must vanish.</p></li></ol>
<p>The second step assumes that $u$ has the derivatives we wrote down. For $\sigma>0$ this is true even when $g$ has corners or jumps, because averaging over a normal distribution smooths everything at once. Øksendal gives the exact conditions.</p>
<div class="thm"><p><b>The Feynman-Kac formula.</b> The value function is the solution of $$u_t+\mu\,u_x+\tfrac12\sigma^2u_{xx}=r\,u,\qquad u(T,x)=g(x)$$</p></div>
<p>The equation must hold for all prices and all moments before $T$. It is solved <em>backwards</em>, because the known values are those at the end.</p>

<h3>The way back: every solution is an average</h3>
<p>The average solves the equation. For pricing we need the converse too: if a computer hands us a function $u$ that solves the equation, is it the average? Here Itô’s lemma gives the answer without any approximation.</p>
<ol class="steps">
<li><p><b>Follow the solution along a random path.</b> Look at $M_s=e^{-r(s-t)}\,u(s,X_s)$ for $s$ from $t$ to $T$, starting at $X_t=x$. It begins at $u(t,x)$ and ends at $e^{-r(T-t)}g(X_T)$.</p></li>
<li><p><b>Apply Itô’s lemma to $u$.</b> $du=\big(u_t+\mu u_x+\frac12\sigma^2u_{xx}\big)ds+\sigma u_x\,dW$.</p></li>
<li><p><b>Include the discount factor.</b> It is smooth, so the ordinary product rule applies and adds $-r\,u\,ds$: $$dM=e^{-r(s-t)}\Big[\big(u_t+\mu u_x+\tfrac12\sigma^2u_{xx}-ru\big)ds+\sigma u_x\,dW\Big]$$</p></li>
<li><p><b>Use the equation.</b> The round bracket is zero. What remains is an Itô integral, and by {{stochastic-integral}} it is a martingale (if $u_x$ does not grow too fast).</p></li>
<li><p><b>A martingale keeps its average.</b> The start equals the average of the end: $$u(t,x)=E\big[e^{-r(T-t)}g(X_T)\mid X_t=x\big]$$</p></li></ol>
<p>The equation says exactly this: the discounted value has no drift.</p>

<h3>The simplest case: heat, and an average by hand</h3>
<p>The equation looks abstract until you see it at work. Set $\mu=0$ and $r=0$ and measure the time to go by $\tau=T-t$. Since $u_t=-u_\tau$,</p>
$$u_\tau=\tfrac12\sigma^2u_{xx}$$
<p>This is the <b>heat equation</b>. If $u(\tau,x)$ is the temperature of a rod, it says that a point warms up when it is colder than the average of its neighbours, since $u_{xx}>0$ means exactly that. We now know its solution without solving anything: average the initial temperature over a normal distribution.</p>
$$u(\tau,x)=\int_{-\infty}^{\infty}g(y)\,\frac1{\sigma\sqrt{2\pi\tau}}\,e^{-\frac{(y-x)^2}{2\sigma^2\tau}}\,dy$$
<p>Heat spreads because each bit of it performs a random walk. The temperature at $x$ is the average temperature of the places from which a random walker could have come.</p>
<p>You can see the bridge in arithmetic. Let the price move by $\pm\sigma\sqrt h$ with equal chance in each step $h$. Then the value is the average of its two neighbours one step later:</p>
$$u(t,x)=\tfrac12u(t+h,\,x+\sigma\sqrt h)+\tfrac12u(t+h,\,x-\sigma\sqrt h)$$
<p>Read it as probability, and it is a coin flip. Read it as calculus, and it is the simplest grid for the heat equation: subtract $u(t+h,x)$, divide by $h$, and the right side is $\frac12\sigma^2$ times a second difference. A tree, a grid and an average are three names for this one line.</p>
<div class="eg"><p><b>By hand.</b> Pay the excess of the price over 100. No drift, no interest, $\sigma=20$, one year in four steps, so each step moves the price by $20\sqrt{0.25}=10$. Start with the payments and average neighbours backwards:</p>
<table><tr><th>Price</th><th>end</th><th>0.75</th><th>0.50</th><th>0.25</th><th>today</th></tr>
<tr><td>140</td><td>40</td><td></td><td></td><td></td><td></td></tr>
<tr><td>130</td><td></td><td>30</td><td></td><td></td><td></td></tr>
<tr><td>120</td><td>20</td><td></td><td>20</td><td></td><td></td></tr>
<tr><td>110</td><td></td><td>10</td><td></td><td>12.5</td><td></td></tr>
<tr><td>100</td><td>0</td><td></td><td>5</td><td></td><td><b>7.5</b></td></tr>
<tr><td>90</td><td></td><td>0</td><td></td><td>2.5</td><td></td></tr>
<tr><td>80</td><td>0</td><td></td><td>0</td><td></td><td></td></tr></table>
<p>The exact answer is $\sigma\varphi(0)=20\times0.3989=7.98$. Four steps already give 7.5.</p></div>

<h3>One contract, three ways</h3>
<p>Now put the drift and the interest back, and compare the routes on one contract.</p>
<div class="eg"><p><b>The defaults of the chart.</b> The contract pays 100 if the price is above 100 in one year. Today it is 105, the drift is 5 points a year, the noise 20 points, $r=5\%$.</p>
<p><b>Formula.</b> $X_1$ is normal with mean 110 and standard deviation 20. It exceeds 100 with probability $N\big(\frac{110-100}{20}\big)=N(0.5)=0.6915$. Value: $e^{-0.05}\times100\times0.6915=65.77$.</p>
<p><b>Equation.</b> The page solves it on 240 prices and 80 moments and gets 65.77 as well, with an error of about 0.001.</p>
<p><b>Simulation.</b> The payment is 0 or 95.12, with a standard deviation of $95.12\sqrt{0.6915\times0.3085}=43.9$. With 1,000 futures the standard error is $43.9/\sqrt{1000}=1.39$, so the estimate is good to about $\pm2.7$. To match the grid’s 0.001 you would need $(43.9/0.001)^2$, about two billion futures.</p></div>
<p>You can also check that the formula solves the equation. Take $r=0$, $\mu=0$ and $u=N(d)$ with $d=\frac{x-100}{\sigma\sqrt\tau}$. Then $u_{xx}=-\frac{d\,\varphi(d)}{\sigma^2\tau}$ and $u_\tau=-\frac{d\,\varphi(d)}{2\tau}$, which is $\frac12\sigma^2u_{xx}$.</p>

<h3>Many contracts, one start: the forward equation</h3>
<p>One solution gave the value of one contract for all starting prices. A bank has the opposite problem: one share price today and many contracts. The equation above is called the <b>backward equation</b>. Its unknown is a function of the <em>starting</em> point. There is a second one, for the density $p(t,y)$ of the price at a <em>later</em> point, given one fixed start. Derive it by asking how the average of any smooth function $\phi$, zero far out, changes.</p>
<ol class="steps">
<li><p><b>Itô’s lemma, averaged:</b> $\frac{d}{dt}E[\phi(X_t)]=E\big[\mu\phi'+\frac12\sigma^2\phi''\big]$. The $dW$ part has mean zero.</p></li>
<li><p><b>Write averages with the density:</b> $\int\phi\,p_t\,dy=\int\big(\mu\phi'+\frac12\sigma^2\phi''\big)p\,dy$.</p></li>
<li><p><b>Integrate by parts</b> to move the derivatives from $\phi$ to $p$, once for the first term and twice for the second. The boundary terms are zero: $$\int\phi\,p_t\,dy=\int\phi\Big[-(\mu p)_y+\tfrac12(\sigma^2p)_{yy}\Big]dy$$</p></li>
<li><p><b>This holds for every $\phi$,</b> so the brackets must agree.</p></li></ol>
<div class="thm"><p><b>The forward equation (Fokker-Planck, Kolmogorov).</b> $$p_t=-(\mu p)_y+\tfrac12(\sigma^2p)_{yy}$$</p></div>
<table><tr><th></th><th>Backward</th><th>Forward</th></tr>
<tr><td>Unknown</td><td>value $u(t,x)$ for each start</td><td>density $p(t,y)$ for each end</td></tr>
<tr><td>Known values</td><td>the payment, at the end</td><td>today’s price, at the start</td></tr>
<tr><td>One solution gives</td><td>one contract, all starting prices</td><td>one starting price, all contracts</td></tr></table>
<p>The two meet in $u(0,x)=e^{-rT}\int g(y)\,p(T,y)\,dy$. If you must price one contract for many prices, go backward. If you must price a thousand options on one share today, go forward. {{volatility-smile}} uses this second view.</p>

<h3>Discounting that depends on the path</h3>
<p>Kac’s real contribution allowed the discount rate to depend on the state. If interest at time $s$ is $r(X_s)$, the factor is $e^{-\int_t^Tr(X_s)ds}$. In the proof with Itô’s lemma, step 3 now adds $-r(X_s)\,u\,ds$, and nothing else changes. So $$u_t+\mu u_x+\tfrac12\sigma^2u_{xx}=r(x)\,u$$ has the solution $E\big[e^{-\int_t^Tr(X_s)ds}g(X_T)\big]$. With $X$ as the interest rate itself and $g=1$, this is the price of a bond, the starting point of {{short-rate-models}}. A payment that flows continuously at rate $c(x)$ adds $+\,c(x)$ to the left side, for the same reason.</p>

<h3>Equation or simulation?</h3>
<p>Every average of this kind can be attacked from two sides. Which one is better depends on the number of random quantities.</p>
<ul>
<li><b>Solve the equation</b> on a grid: {{finite-differences}}. Very accurate, gives all prices at once and handles decisions along the way, since at each moment the future values are already known. But the grid must cover every random quantity. With 100 points per direction, one quantity needs 100 points per moment, three need a million, ten need $10^{20}$.</li>
<li><b>Simulate the average:</b> {{monte-carlo-pricing}}. The error is $\sigma_g/\sqrt N$, whatever the number of random quantities ({{law-of-large-numbers}}). Slow for one dimension, unbeatable for ten.</li></ul>
<p>And sometimes the integral can be done by hand. {{black-scholes}} is that case. There, one more idea is needed: which drift belongs in the average. For a price it is the interest rate, for the reason given in {{change-of-measure}}.</p>
<div class="trap"><p><b>Common mistake: the wrong direction of time.</b> The value equation has the plus sign in $u_t+\frac12\sigma^2u_{xx}$ and is solved from the end to the start. Run it from the start to the end and tiny errors explode. Exercise 4 shows by how much.</p></div>
<div class="trap"><p><b>Common mistake: “an average, so it is a price”.</b> Feynman-Kac turns an average into an equation. It does not say that the average is what the contract should cost. That needs an argument about hedging or risk, which mathematics alone cannot supply.</p></div>
<div class="trap"><p><b>Common mistake: forgetting growth conditions.</b> The equation has other solutions that grow absurdly fast far out. The average is the only one that stays reasonable. On a computer this enters through the values you set at the edges of the grid.</p></div>

<h3>Back to the contract</h3>
<p>The contract is worth a discounted average over random futures. Seen from every starting point at once, that average is a function, and one short step in time forces it to obey a differential equation. Itô’s lemma shows the converse: along a random path the discounted solution has no drift, so its start is the average of its end. For the contract that pays 100 above 100, the formula and the grid both give 65.77, and 1,000 simulated futures agree within about 2.7. One number, two views: a random walk and the spreading of heat.</p>`,
ex:[
[String.raw`<p>Let $dX=\mu\,dt+\sigma\,dW$ with constants, $r=0$, and a payment of $X_T^2$. (a) Compute the average directly. (b) Check that it solves the equation. (c) Evaluate it for $x=10$, $\mu=1$, $\sigma=3$ and two years.</p>`,
 String.raw`<p>(a) $X_T$ is normal with mean $x+\mu\tau$ and variance $\sigma^2\tau$, where $\tau=T-t$. The mean of a square is mean squared plus variance: $u=(x+\mu\tau)^2+\sigma^2\tau$.</p><p>(b) $u_x=2(x+\mu\tau)$, $u_{xx}=2$, and since $\tau$ falls when $t$ rises, $u_t=-2\mu(x+\mu\tau)-\sigma^2$. Then $u_t+\mu u_x+\frac12\sigma^2u_{xx}=-2\mu(x+\mu\tau)-\sigma^2+2\mu(x+\mu\tau)+\sigma^2=0$. At $\tau=0$ it equals $x^2$.</p><p>(c) $(10+2)^2+9\times2=162$. The square of the average price would be only 144. The other 18 are the reward for owning something that bends upwards, a first glimpse of the value of an option.</p>`],
[String.raw`<p>A price without drift starts at 100 and has $\sigma=20$ points a year. You sell as soon as it touches 120 or 90. Use equations without time dependence to find (a) the chance of touching 120 first and (b) the average waiting time.</p>`,
 String.raw`<p>(a) Let $v(x)$ be the chance when starting at $x$. It is an average of a final payment (1 at 120, 0 at 90), so it satisfies the backward equation. Time does not matter, so $u_t=0$ and $\frac12\sigma^2v''=0$. Hence $v$ is a straight line: $v(x)=\frac{x-90}{30}$ and $v(100)=\frac13$.</p><p>(b) The waiting time $m(x)$ is the average of a payment that flows at rate 1 until the end. So $\frac12\sigma^2m''+1=0$ with $m(90)=m(120)=0$. Integrating twice: $m(x)=\frac{(x-90)(120-x)}{\sigma^2}$, and $m(100)=\frac{10\times20}{400}=0.5$ years.</p><p>These are the results of gambler’s ruin from {{martingales}}, now in two lines each. Problems with a barrier become equations on an interval, and this is how barrier options are priced on a grid.</p>`],
[String.raw`<p>The interest rate is random: $dX=\sigma\,dW$, starting at $x$. A bond pays 1 at time $T$. Its price is $u=E[e^{-\int_t^TX_sds}]$. Try $u=e^{A(\tau)-x\tau}$ with $\tau=T-t$ and find $A$. For $x=4\%$, $\sigma=1.5\%$ a year and ten years, compare with the price at a constant rate of 4%.</p>`,
 String.raw`<p>The equation is $u_t+\frac12\sigma^2u_{xx}=x\,u$. With the trial solution $u_t=-(A'(\tau)-x)\,u$ and $u_{xx}=\tau^2u$. Insert and divide by $u$: $$-A'+x+\tfrac12\sigma^2\tau^2=x\quad\Rightarrow\quad A'=\tfrac12\sigma^2\tau^2,\ \ A=\tfrac16\sigma^2\tau^3$$ with $A(0)=0$, because the bond pays 1 at the end.</p><p>Numbers: $A=\frac16(0.000225)(1000)=0.0375$. Price: $e^{0.0375-0.4}=0.696$, against $e^{-0.4}=0.670$ at a constant rate.</p><p>Uncertainty makes the bond <em>more</em> valuable, although rates are as likely to rise as to fall. The discount factor bends upwards as a function of the rate, so its average lies above the factor at the average rate. The bond’s yield is $4\%-0.375\%=3.625\%$. In {{yield-curve}} the same effect pulls down the far end of the curve.</p>`],
[String.raw`<p>You are shown today’s value curve $u(0,x)$ of an unknown contract with one year to go, $\sigma=20$, no drift, no interest, measured with an accuracy of 0.01. Can you compute the payment $g$? Study a payment that contains a wave $\sin(kx)$ with a wavelength of 20 points.</p>`,
 String.raw`<p>Try $u=a(\tau)\sin kx$ in $u_\tau=\frac12\sigma^2u_{xx}$. Since $(\sin kx)''=-k^2\sin kx$, we get $a'=-\frac12\sigma^2k^2a$ and $a(\tau)=e^{-\frac12\sigma^2k^2\tau}$: each wave dies at its own speed, short waves fastest.</p><p>Wavelength 20 means $k=\frac{2\pi}{20}=0.314$, so $\frac12\sigma^2k^2=\frac12(400)(0.0987)=19.7$. After one year the wave is multiplied by $e^{-19.7}=2.7\times10^{-9}$. A payment that swings by 100 leaves a trace of 0.0000003 in today’s curve, far below the accuracy.</p><p>To go back you would multiply by $e^{19.7}\approx3.7\times10^8$, and so would the measurement error of 0.01: it becomes millions. The answer is no. Averaging destroys detail for good, just as you cannot reconstruct where a rod was heated last year. This is why the equation has a direction, and why fitting models to option prices is delicate.</p>`],
[String.raw`<p><b>Harder.</b> A mean-reverting quantity follows $dX=-\kappa X\,dt+\sigma\,dW$. After a long time its density stops changing. Use the forward equation to find it, and explain why the backward equation is of no help here.</p>`,
 String.raw`<p>Set $p_t=0$ with $\mu=-\kappa y$: $$0=(\kappa y\,p)_y+\tfrac12\sigma^2p_{yy}$$</p><p>Both terms are derivatives, so integrate once: $\kappa y\,p+\frac12\sigma^2p_y=C$. Far out both $p$ and $p_y$ vanish faster than $y$ grows, so $C=0$. The constant is the net flow of probability, and in a resting state nothing flows.</p><p>What remains is $\frac{p_y}p=-\frac{2\kappa y}{\sigma^2}$, so $\ln p=-\frac{\kappa y^2}{\sigma^2}$ plus a constant. That is a normal density with mean 0 and variance $\frac{\sigma^2}{2\kappa}$, the result that {{mean-reversion}} obtained by solving the process.</p><p>The backward equation asks how a value depends on the starting point. After a long time it does not: every solution flattens to a constant, the average of $g$ under the density we just found. The forward equation keeps the information about where the process is, and the backward one about what it is worth. This method works even when the process itself cannot be solved.</p>`]],
f:[['Feynman-Kac',String.raw`u_t+\mu u_x+\tfrac12\sigma^2u_{xx}=ru,\ u(T,x)=g(x)\iff u(t,x)=E\big[e^{-r(T-t)}g(X_T)\mid X_t=x\big]`,'For $dX=\\mu\\,dt+\\sigma\\,dW$. With $r(X)$ instead of $r$ the factor becomes $e^{-\\int r(X)ds}$.'],
 ['Heat equation',String.raw`u_\tau=\tfrac12\sigma^2u_{xx},\qquad u(\tau,x)=E\big[g(x+\sigma\sqrt\tau\,Z)\big]`,'$\\tau$ is the time to go, $Z$ a standard normal variable.'],
 ['Forward equation',String.raw`p_t=-(\mu p)_y+\tfrac12(\sigma^2p)_{yy}`,'$p(t,y)$ is the density of $X_t$ for a fixed start.'],
 ['With a running payment',String.raw`u_t+\mu u_x+\tfrac12\sigma^2u_{xx}+c(x)=ru`,'$c(x)$ is paid per unit of time as long as the contract lives.']],
read:[['shreve2','Chapter 6, Connections with partial differential equations, section 6.4','The same proof with all conditions, followed by its use in pricing.'],['kac','','The original, for Brownian motion and a state-dependent discount rate.'],['kolmogorov31','','Where the backward and the forward equation first appear, in German.'],['oksendal','The chapter on other topics in diffusion theory','The theorem, the converse and the exact conditions.']]});
