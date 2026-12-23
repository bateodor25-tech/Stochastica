/* Part 7, Portfolios and risk: the written chapter on thirty years of saving. Page in concepts/risk-4.js, checks in tests/long-run-investing.test.mjs */
Object.assign(Q.lib,{
 sharpe13:{a:'Sharpe',y:2013,t:'The Arithmetic of Investment Expenses',p:'Financial Analysts Journal 69(2), 34-41',k:'paper'},
 bodie95:{a:'Bodie',y:1995,t:'On the Risk of Stocks in the Long Run',p:'Financial Analysts Journal 51(3)',k:'paper'},
 constantinides79:{a:'Constantinides',y:1979,t:'A Note on the Suboptimality of Dollar-Cost Averaging as an Investment Policy',p:'Journal of Financial and Quantitative Analysis 14(2), 443-450',k:'paper'}});

Q.theory('long-run-investing',{needs:['time-value','geometric-brownian-motion','utility','sharpe-and-drawdown'],
body:String.raw`
<h3>The question</h3>
<p>Ana is thirty. At the end of every month she puts 300 euros into a fund that holds shares, and she raises the amount as prices rise. She plans to do this for thirty years. A calculator on the internet says that she will have 461,000. What will really be left, and what decides it?</p>
<p>We follow Ana through the whole chapter and make the number honest in three steps: inflation, costs, chance. All inputs are <b>assumptions</b> chosen to be easy to follow: an average return of 7% a year, inflation of 2.5%, a volatility of 15% and a yearly cost of 1%. Nobody knows the true values for the next thirty years, and nothing here is advice.</p>

<h3>What a euro in thirty years can buy</h3>
<p>At 2.5% inflation, a basket that costs 1 today costs $1.025^{30}=2.10$ in thirty years. So 461,000 then buys what $461{,}000/2.10=220{,}000$ buys now. Inflation is best removed year by year. Let $r$ be the return and $i$ inflation. A basket costs 1 and you own 1. After a year you own $1+r$ and the basket costs $1+i$, so you can buy $\frac{1+r}{1+i}$ baskets.</p>
<div class="def"><p><b>Definition: real return.</b> The growth of what your money can buy: $$r_{\text{real}}=\frac{1+r}{1+i}-1=\frac{r-i}{1+i}$$</p></div>
<p>The second form shows why the usual shortcut $r-i$ is only close. The gain of $r-i$ is paid in next year’s money, and next year’s money is worth less by the factor $1+i$. For Ana, $\frac{0.045}{1.025}=4.39\%$ and the shortcut says 4.5%. With low inflation the error is small. With high inflation it is not, as Exercise 1 shows.</p>

<h3>Adding up 360 deposits</h3>
<p>From here on, all amounts are in today’s money. Each of Ana’s deposits is then worth $C=300$. Let $q=1.0439^{1/12}=1.003587$ be the real growth factor of one month and $n=360$.</p>
<ol class="steps">
<li><p><b>Follow each deposit.</b> The last one has no time to grow. The one before grows for one month, and the first for $n-1$ months: $$V=C\,(1+q+q^2+\dots+q^{n-1})$$</p></li>
<li><p><b>Add them.</b> This is the geometric sum of {{sums-and-limits}}: $$V=C\,\frac{q^n-1}{q-1}=300\cdot\frac{1.0439^{30}-1}{0.003587}=219{,}889$$</p></li></ol>
<p>Ana paid in 108,000. Without costs and without chance her purchasing power doubles. The deposits of the first ten years, a third of the total, make up 48% of the result. They have worked the longest.</p>

<h3>A small cost, charged on everything</h3>
<p>Now the fund takes a yearly cost $c$. It is a share of the <em>whole pot</em>, and it is taken in bad years too.</p>
<ol class="steps">
<li><p><b>One deposit.</b> Each year multiplies the money by $(1-c)$ in addition to its return. The order of factors does not matter, so after $T$ years a lump sum is $(1-c)^T$ times what it would have been. For 1% and thirty years, $0.99^{30}=0.740$: 26% is gone. For 2%, $0.98^{30}=0.545$: 45% is gone.</p></li>
<li><p><b>Regular saving.</b> A deposit that stays for $t$ years loses the share $1-(1-c)^t$. Ana’s deposits stay between 0 and 30 years, so her loss lies between 0 and 26%. To find it, put $q=\big(1.0439\,(1-c)\big)^{1/12}$ into the geometric sum.</p></li></ol>
<div class="eg"><p><b>Ana’s costs.</b></p><table><tr><th>Yearly cost</th><th>Result</th><th>Share of the result lost</th><th>Share of the gain lost</th></tr><tr><td>0%</td><td>219,889</td><td>0</td><td>0</td></tr><tr><td>1%</td><td>183,975</td><td>16.3%</td><td>32%</td></tr><tr><td>2%</td><td>154,778</td><td>29.6%</td><td>58%</td></tr></table><p>The gain is the result minus the 108,000 paid in. Without costs it is 111,889, and a cost of 1% removes 35,915 of it.</p></div>
<p>Why is this so much more than “1%”? Because the 1% is not 1% of the profit. Out of a real return of 4.39% it takes 1.04 points, almost a quarter, every year. The rest of the damage is growth that the lost money can no longer earn. In the last year the cost alone is about 1,800, half of what Ana saves in that year.</p>

<h3>The average saver is luckier than you</h3>
<p>So far every year was average. Real years are not. Let the pot follow {{geometric-brownian-motion}}. After inflation and costs one year multiplies it on average by $1.0439\times0.99=1.0335$, so the drift is $\mu=\ln1.0335=3.29\%$, with volatility $\sigma=15\%$.</p>
<p>The <b>average</b> result does not change. Months are independent, so the expected growth of a deposit is the product of the expected monthly factors, and expectations add. The geometric sum holds for the mean: $E[V]=183{,}975$.</p>
<p>The <b>middle</b> result, which half of all savers exceed, is lower. That chapter showed for a lump sum that the mean grows at $\mu$ and the median at $\mu-\frac12\sigma^2$. Their ratio is</p>
$$\frac{\text{median}}{\text{mean}}=e^{-\frac12\sigma^2T}=e^{-\frac12(0.0225)(30)}=0.71$$
<p>For a sum of 360 deposits no such formula exists, so the chart simulates it. The median is about 157,000, or 85% of the mean. The gap is smaller because most deposits stay for less than thirty years. Only 38 of 100 savers reach the average. It is held up by a few who are very lucky.</p>
<p>The fan is wide. Ninety of 100 savers end between 72,000 and 386,000. About 22 of 100 can buy less than their deposits could have bought.</p>

<h3>Does time remove the risk?</h3>
<p>“Over thirty years the ups and downs cancel out.” To test this sentence, take one lump sum of 10,000 with the same assumptions. Let $m=\mu-\frac12\sigma^2=2.17\%$.</p>
<ol class="steps">
<li><p><b>The yearly average settles.</b> The average growth rate is $\frac1T\ln\frac{V_T}{V_0}=m+\sigma\frac{W_T}T$. Since $W_T$ has deviation $\sqrt T$, this has deviation $\frac{\sigma}{\sqrt T}$, which falls to zero.</p></li>
<li><p><b>The final amount spreads out.</b> Money depends on the sum of the years, $\ln\frac{V_T}{V_0}=mT+\sigma W_T$, with deviation $\sigma\sqrt T$, which grows without limit.</p></li>
<li><p><b>The chance of a loss falls.</b> $P(V_T\lt V_0)=N\big(-\frac{m\sqrt T}\sigma\big)$, and the bracket goes to $-\infty$ when $m>0$.</p></li>
<li><p><b>The size of a bad loss grows.</b> The worst 1 in 20 result is $V_0\,e^{mT-1.645\,\sigma\sqrt T}$. At first $\sqrt T$ grows faster than $T$, so the exponent falls.</p></li></ol>
<table><tr><th>Years</th><th>Deviation of the yearly average</th><th>Chance of a loss</th><th>Worst 1 in 20, from 10,000</th></tr><tr><td>1</td><td>15.0 points</td><td>44%</td><td>7,984</td></tr><tr><td>10</td><td>4.7</td><td>32%</td><td>5,691</td></tr><tr><td>30</td><td>2.7</td><td>21%</td><td>4,958</td></tr></table>
<p>Both sides of the old argument are right about something. A loss becomes less likely, and a bad one becomes larger. Under these assumptions the 1 in 20 case keeps getting worse until year 32 (Exercise 4).</p>
<div class="trap"><p><b>Common mistake: “I have time, so I cannot lose”.</b> Time makes the average year predictable. You live on the final amount, and that becomes less predictable. How much risk to accept depends on how a bad result would hurt you, which is the subject of {{utility}}.</p></div>

<h3>The order of the years</h3>
<p>Take three years with returns of $-20\%$, $+5\%$ and $+30\%$. For a lump sum the order is irrelevant, because $0.8\times1.05\times1.3=1.092$ in any order. With deposits or withdrawals, each year meets a different pot.</p>
<div class="eg"><p><b>Saving 100 at the start of each year.</b> Bad year first: $((100\cdot0.8+100)\cdot1.05+100)\cdot1.3=375.7$. Good year first: $((100\cdot1.3+100)\cdot1.05+100)\cdot0.8=273.2$.</p>
<p><b>Living off 300, taking 100 at the end of each year.</b> Bad year first: $240-100=140$, then $147-100=47$, then 61.1, too little for the third 100. Good year first: 290, then 204.5, then 63.6 still left after the last withdrawal.</p></div>
<p>The formula says why. With yearly deposits $C$ and growth factors $G_1,\dots,G_n$, $$V=C\,(G_1G_2\cdots G_n+G_2\cdots G_n+\dots+G_n)$$ The last factor multiplies everything, the first only the first deposit. A crash early on hits little money and lets a saver buy cheaply afterwards. The same crash just before the end hits it all. For someone who withdraws, the early years are the dangerous ones.</p>

<h3>All at once or month by month?</h3>
<p>Ana’s monthly plan is no choice about timing, since she invests money when she earns it. The question arises when she inherits 12,000. Should she invest it today, or 1,000 at the start of each month? Assume that waiting money just keeps pace with prices.</p>
<p>After a year the expected values are $12{,}000\times1.0335=12{,}402$ and $1{,}000\,(q+q^2+\dots+q^{12})=12{,}216$, now with $q=1.0335^{1/12}$. Waiting costs 185 on average, because money that waits earns no expected return. It also carries less risk: the deviation is 1,131 instead of 1,871. Investing at once comes out ahead in only 54 of 100 cases, so in the other 46 she would wish she had waited.</p>
<p>That is the whole trade. The monthly way costs some expected value and makes the largest regret smaller. It works by holding less in shares during the year, and has no other magic.</p>

<h3>What is in Ana’s hands</h3>
<p>Change one input at a time and look at the middle result (400,000 simulated savers, rounded).</p>
<table><tr><th>Change</th><th>Middle result</th><th>In her hands?</th></tr>
<tr><td>As assumed</td><td>157,000</td><td></td></tr>
<tr><td>Save 330 instead of 300</td><td>173,000</td><td>yes</td></tr>
<tr><td>Cost 2% instead of 1%</td><td>133,000</td><td>yes</td></tr>
<tr><td>Start ten years later</td><td>92,000</td><td>yes</td></tr>
<tr><td>Volatility 25%, same average return</td><td>121,000</td><td>partly</td></tr>
<tr><td>Average return 5% instead of 7%</td><td>117,000</td><td>no</td></tr>
<tr><td>Inflation 6% instead of 2.5%</td><td>94,000</td><td>no</td></tr></table>
<p>Volatility is partly in her hands because {{diversification|spreading}} the money lowers it without lowering the average return by itself. The two inputs that nobody controls move the result as much as those she does control. Return and inflation can only be assumed, and {{sharpe-and-drawdown}} explains why even decades of data measure an average return poorly.</p>
<div class="trap"><p><b>Common mistake: planning with one number.</b> A calculator without volatility shows the average path, and most savers end below it. Ask for the middle and for the worst 1 in 20 as well.</p></div>

<h3>What will be left?</h3>
<p>The statement may say 461,000. In today’s money that is 220,000, after a cost of 1% it is 184,000, and with middling luck about 157,000, for 108,000 paid in. Chance spreads this from 72,000 to 386,000 for ninety savers in a hundred, and time widens that range. Return and inflation will be what they will be. How much she saves, how early she starts, what she pays and how widely she spreads are the part that Ana decides.</p>`,
ex:[
[String.raw`<p>Country A offers 20% interest with 15% inflation. Country B offers 7% with 2.5%. Where does your purchasing power grow faster? Compare with the shortcut $r-i$.</p>`,
 String.raw`<p>The shortcut says 5% for A and 4.5% for B, so A looks better.</p><p>Exactly: A gives $\frac{1.20}{1.15}-1=4.35\%$ and B gives $\frac{1.07}{1.025}-1=4.39\%$. B wins by a little.</p><p>The shortcut leaves out the division by $1+i$. In A the gain of 5 points is paid in money that has lost 13% of its value, since $\frac1{1.15}=0.87$. The higher inflation is, the more the shortcut flatters.</p>`],
[String.raw`<p>Ben also saves 300 a month for thirty years at 7% with a cost of 1%, but he never raises the amount. What does his statement show on average, what is that worth in today’s money, and what is his last deposit worth?</p>`,
 String.raw`<p>His deposits are equal in the money of their own time, so we use the growth before inflation: $1.07\times0.99=1.0593$ and $q=1.0593^{1/12}$. The geometric sum gives $300\cdot\frac{1.0593^{30}-1}{q-1}=288{,}688$ on the statement.</p><p>Divide by $1.025^{30}=2.0976$: $137{,}630$ in today’s money, against 183,975 for Ana.</p><p>His last deposit buys $\frac{300}{2.0976}=143$ of today’s euros. Without noticing it, he has cut his saving in half. Keeping the number fixed is a decision to save less every year.</p>`],
[String.raw`<p><b>A cost measured in years.</b> With a cost of 1%, how much must Ana save each month to reach the 219,889 that she would have without costs? If she keeps saving 300, how much longer must she go on? Repeat for 2%. Use average results.</p>`,
 String.raw`<p><b>More money.</b> The result is proportional to the deposit. She needs $300\cdot\frac{219{,}889}{183{,}975}=359$ a month, 20% more. For 2% it is $300\cdot\frac{219{,}889}{154{,}778}=426$, which is 42% more.</p><p><b>More time.</b> Solve $C\frac{q^n-1}{q-1}=X$ for $n$. Multiply by $\frac{q-1}C$, add 1 and take logs: $$n=\frac{\ln\big(1+\frac{X(q-1)}C\big)}{\ln q}$$ For 1%, $q=1.0335^{1/12}=1.002747$ and $n=402$ months, or 33.5 years. For 2% it takes 38.3 years.</p><p>A cost of 2% a year sounds like a detail. Here it costs more than eight extra years of saving.</p>`],
[String.raw`<p><b>Harder: when is the bad case at its worst?</b> A lump sum follows the model with $m=\mu-\frac12\sigma^2>0$. Take the result that is undercut with probability 5%, $V_0e^{mT-z\sigma\sqrt T}$ with $z=1.645$. After how many years is it lowest, and how low? Insert Ana’s values. When is this case back at $V_0$?</p>`,
 String.raw`<p>Write $x=\sqrt T$. The exponent $mx^2-z\sigma x$ is a parabola that opens upwards. Its derivative $2mx-z\sigma$ is zero at $x=\frac{z\sigma}{2m}$, so $$T^*=\Big(\frac{z\sigma}{2m}\Big)^2,\qquad\text{lowest value}=V_0\,e^{-\frac{z^2\sigma^2}{4m}}$$</p><p>With $\sigma=0.15$ and $m=0.021666$: $x=\frac{0.24675}{0.043331}=5.69$, so $T^*=32.4$ years, and the lowest value is $e^{-0.7026}=0.495$ of the start. In the bad case half of the purchasing power is gone after a working life.</p><p>The exponent is zero again at $x=\frac{z\sigma}m$, twice as far, so at $4T^*=130$ years. The bad case does recover, but after four times as long. “In the long run” can be longer than a life.</p><p>All of this depends on $m$, the least certain input. With $m$ twice as large, $T^*$ is four times shorter.</p>`]],
f:[['Real return',String.raw`r_{\text{real}}=\frac{1+r}{1+i}-1=\frac{r-i}{1+i}`,String.raw`$r$ is the return and $i$ inflation over the same year.`],
 ['Value of regular saving',String.raw`E[V]=C\,\frac{q^{n}-1}{q-1},\qquad q=\Big(\frac{(1+r)(1-c)}{1+i}\Big)^{1/12}`,String.raw`$n$ deposits of $C$ at the end of each month, in today’s money. $c$ is the yearly cost.`],
 ['Share taken by a yearly cost',String.raw`1-(1-c)^T`,'For money that stays invested for $T$ years. The return does not matter.'],
 ['Middle against average',String.raw`\frac{\text{median}}{\text{mean}}=e^{-\frac12\sigma^2T}`,'For a lump sum. With regular saving the gap is smaller.'],
 ['Risk over time',String.raw`\text{yearly average: }\frac{\sigma}{\sqrt T},\qquad\text{log of the final amount: }\sigma\sqrt T`,'Two standard deviations of the same investment. The first settles, the second spreads.']],
read:[['sharpe13','','How to compare two costs by the final wealth they leave. Short, with simple arithmetic.'],['bodie95','','Argues against the idea that shares become safe in the long run, using the price of an insurance against a shortfall.'],['constantinides79','','Shows in general why investing month by month is not the best policy.']]});
