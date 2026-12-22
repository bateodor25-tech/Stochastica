/* Theory for building a backtest (part 8). Format explained in docs/AUTHORING.md. Papers confirmed in OpenAlex. The Python program was run with Python 3, pandas 3.0 and numpy 2.5. */
Object.assign(Q.lib,{
 shumway97:{a:'Shumway',y:1997,t:'The Delisting Bias in CRSP Data',p:'Journal of Finance 52(1), 327–340',k:'paper',url:'https://doi.org/10.1111/j.1540-6261.1997.tb03818.x',free:1},
 elton96:{a:'Elton, Gruber and Blake',y:1996,t:'Survivor Bias and Mutual Fund Performance',p:'Review of Financial Studies 9(4)',k:'paper',url:'https://doi.org/10.1093/rfs/9.4.1097'}
});
Q.theory('building-a-backtest',{needs:['stochastic-integral','markets-and-instruments','performance-attribution','momentum'],
body:String.raw`
<h3>The question</h3>
<p>You believe that shares that did well over the last three months tend to do well next week. You have ten years of prices and a computer. Would the idea have made money?</p>
<p>A <b>backtest</b> answers by replaying history: on each past day it takes the decision that the rule would have taken and records the profit. It takes an afternoon to write and a career to write correctly. A bridge with an error in its design falls down. A backtest with an error looks <em>better</em>, gets funded, and loses money later. So the craft consists of asking, at every line: could I have known this, and could I have done this?</p>

<h3>One equation: decide first, earn afterwards</h3>
<p>To keep both questions in view, write the replay as a formula. Let $w_{i,t}$ be the fraction of your money that you decide to hold in share $i$ using what is known at the close of day $t$. Let $r_{i,t}$ be the return of the share from the close of day $t-1$ to the close of day $t$.</p>
<ol class="steps">
<li><p><b>Earn.</b> During day $t$ you hold what was decided before: $\sum_iw_{i,t-1}\,r_{i,t}$. The index $t-1$ is the most important symbol on this page. It is the Itô rule of {{stochastic-integral}}, position first, move second.</p></li>
<li><p><b>Let the weights drift.</b> Without any trade, a share that rose is now a larger part of the portfolio. Its weight has become $\tilde w_{i,t}=\frac{w_{i,t-1}(1+r_{i,t})}{1+\sum_jw_{j,t-1}r_{j,t}}$.</p></li>
<li><p><b>Trade.</b> To reach the new target you buy and sell $|w_{i,t}-\tilde w_{i,t}|$ of your money in each share. The sum is the <b>turnover</b> of the day.</p></li>
<li><p><b>Pay.</b> With a cost $c$ per unit traded, subtract $c$ times the turnover.</p></li></ol>
<div class="thm"><p><b>The backtest equation.</b> $$R_t=\sum_iw_{i,t-1}\,r_{i,t}-c\sum_i\big|w_{i,t}-\tilde w_{i,t}\big|$$</p></div>
<p>Half of the money stands in each of two shares. One returns 4%, the other 0. You earn 2%, and the weights drift to $\frac{0.52}{1.02}=51\%$ and $49\%$. Going back to equal weights means selling 1% and buying 1%, a turnover of 2%. At a cost of 0.1% that takes 0.002% from the day.</p>
<p>If the weights do not add up to 1, the rest is cash: it earns the short rate, and borrowed money pays it. Everything else is the honest construction of the three ingredients: the returns, the weights and the cost.</p>

<h3>The returns: data as it was known</h3>
<p>The first ingredient comes from a database, and most databases know too much. <b>Point-in-time</b> data records what was known <em>when</em>. Ordinary databases record what is known now.</p>
<ul>
<li><b>Company accounts.</b> The profit of the year to December is published in February or March, and sometimes corrected a year later. Your database shows the corrected figure under the date “31 December”. Use the publication date and the first published number.</li>
<li><b>Index members.</b> Today’s index contains the companies that grew enough to get in. Testing on them for the last ten years means buying them before their rise. Use the member list of each day.</li>
<li><b>Adjusted prices.</b> The factors of {{markets-and-instruments}} are right for returns. A rule such as “buy below 5” must use the price that was actually quoted, because an adjusted price contains later splits and dividends.</li></ul>
<p><b>Survivorship.</b> If companies that disappeared are missing, the average return is too high. By how much? Let a fraction $q$ of companies fail each year with average return $r_f$, while the others earn $r_s$.</p>
$$\text{true average}=(1-q)\,r_s+q\,r_f\quad\Rightarrow\quad\text{bias}=r_s-\text{true}=q\,(r_s-r_f)$$
<p>With $q=2\%$, $r_s=9\%$ and $r_f=-60\%$ the bias is $0.02\times69=1.4$ points a year, about what many strategies promise. For rules that buy losers it is far worse, because they would have bought precisely the missing companies. In the chart, buying the ten worst performers loses 21 points a year against the benchmark. With survivors only it <em>gains</em> 3.</p>
<p>Even good databases have had this hole. Shumway (1997) showed for the most used American data that correct returns were missing for most shares delisted for negative reasons, and that the omitted losses were large. Elton, Gruber and Blake (1996) measured the same bias for funds, where the bad ones are quietly closed.</p>

<h3>The weights: how much does one day of look-ahead add?</h3>
<p>The data can be perfect and the program can still peek. The most common bug is to compute the signal from today’s close and to earn today’s return with it. Let us compute its value on pure noise.</p>
<ol class="steps">
<li><p><b>The signal</b> is the return over the last $k$ days, $S=x_1+\dots+x_k$, with independent daily returns of volatility $\sigma$. The last one, $x_k$, is today’s.</p></li>
<li><p><b>Today’s part in the signal.</b> The slope of $x_k$ on $S$ is $\frac{\operatorname{Cov}(x_k,S)}{\operatorname{Var}(S)}=\frac{\sigma^2}{k\sigma^2}=\frac1k$. So $E[x_k\mid S]=\frac Sk$.</p></li>
<li><p><b>Select.</b> If the chosen shares have an average signal of $\bar z$ standard deviations, then $S=\bar z\,\sigma\sqrt k$ on average, and the unearned profit is</p>
$$\frac{\bar z\,\sigma\sqrt k}{k}=\frac{\bar z\,\sigma}{\sqrt k}\ \text{ per rebalancing}$$</li></ol>
<div class="eg"><p><b>In numbers.</b> Buying the best 20% means $\bar z=\frac{\varphi(0.842)}{0.2}=1.40$. With $\sigma=2\%$ a day beyond the market and $k=60$ days the gift is $\frac{1.40\times2\%}{\sqrt{60}}=0.36\%$. Rebalancing every five days there are about 50 of them a year: <b>18% a year from nothing</b>. In the program below the bug adds 16 points.</p></div>
<p>The formula shows how to recognise the bug. It gives most to fast signals and frequent trading. So delay the trade by one more day and look: a real effect that lives for weeks hardly changes, a look-ahead profit collapses.</p>

<h3>From signal to positions</h3>
<p>With the timing right, turn the signal into weights. A signal says which share is attractive. A <b>position size</b> says how much of it. Begin with something simple that has no knobs: equal weights in the best tenth or fifth. Two refinements usually help. Divide each weight by the share’s volatility, so that one wild share does not decide the result ({{risk-parity}}). And scale the whole book to a constant risk ({{alpha-and-breadth}}). Compute every volatility from <em>past</em> data. A single volatility for the entire sample is another peek into the future.</p>
<p>Then choose the benchmark before you look at any result: what would a person without your idea have earned with the same money and the same risk? For a rule that is always invested in shares from a list, it is the equal-weighted list, with dividends. The number to judge is the difference, with its $t$-statistic from {{performance-attribution}}.</p>

<h3>The cost: execution, spread and slippage</h3>
<p>The equation assumes that you trade at the very close from which the signal was computed. This is nearly possible: compute the signal a few minutes earlier and send the order into the closing auction. The strict version trades at the next opening, at the next day’s average price or at the next close, which means a lag of two days instead of one. Always run it as well. If one more day destroys the profit, the idea was too fast for you anyway. In the program below a second day of lag changes the advantage from 3.9 to 3.5 points.</p>
<p>The cost $c$ has three parts: fees, half of the bid-ask spread, and the <b>slippage</b> caused by your own size ({{order-book}}, {{optimal-execution}}). The first two are proportional to the amount traded. The third grows with it, about like the square root of your share of the day’s volume. Set a limit, for example at most 5% of the average daily volume in each share, and note what the strategy does when the limit binds.</p>
<p>A useful summary needs no assumption about $c$. The <b>break-even cost</b> is the gross advantage divided by the turnover:</p>
$$c^*=\frac{\text{return above the benchmark before costs}}{\text{turnover per year}}$$
<p>Compare it with what trading costs you. If it is only twice as high, bad days in the market will eat the rest.</p>

<h3>A complete program, line by line</h3>
<p>All three ingredients now fit on one screen. The program is written in Python, with the libraries numpy (numbers) and pandas (tables with dates and names). It creates a market of 50 shares over ten years, in which past winners have a slight true advantage, and tests the momentum rule in three versions. You need not be able to write this. You should be able to read it.</p>
<pre class="code">import numpy as np
import pandas as pd
rng = np.random.default_rng(7)
days, names = 2520, 50
state = np.zeros((days, names))
for t in range(1, days):
    state[t] = 0.98 * state[t-1] + rng.normal(0, 0.00012, names)
market = rng.normal(0.0003, 0.01, (days, 1))
returns = pd.DataFrame(market + state + rng.normal(0, 0.02, (days, names)))
prices = 100 * (1 + returns).cumprod()

def backtest(lag, cost):
    signal = prices / prices.shift(60) - 1
    rank = signal.rank(axis=1, ascending=False)
    target = (rank &lt;= 10) / 10
    target = target[target.index % 5 == 0].reindex(prices.index).ffill()
    held = target.shift(lag).fillna(0)
    turnover = held.diff().abs().sum(axis=1)
    net = (held * returns).sum(axis=1) - cost * turnover
    return net[65:], turnover[65:]

bench = returns.mean(axis=1)[65:]
print("            return  Sharpe  above benchmark  turnover")
for name, lag, cost in [("honest", 1, 0.001), ("no costs", 1, 0), ("look-ahead", 0, 0.001)]:
    net, turnover = backtest(lag, cost)
    sharpe = net.mean() / net.std() * 252 ** 0.5
    print(f"{name:10} {252 * net.mean():7.1%} {sharpe:7.2f} {252 * (net - bench).mean():16.1%} {252 * turnover.mean():9.1f}")
print(f"benchmark  {252 * bench.mean():7.1%} {bench.mean() / bench.std() * 252 ** 0.5:7.2f}")</pre>
<table><tr><th>Lines</th><th>What they do</th></tr>
<tr><td>import</td><td>Load the two libraries and give them short names.</td></tr>
<tr><td>rng = …</td><td>A generator of random numbers. The 7 fixes the sequence, so everybody gets the same market.</td></tr>
<tr><td>days, names</td><td>2,520 trading days are ten years, for 50 shares.</td></tr>
<tr><td>state, for t …</td><td>The hidden expected return of each share. Every day it keeps 98% of its old value and receives a small shock, as in {{mean-reversion}}. It has a table of zeros to start from.</td></tr>
<tr><td>market</td><td>One random return per day that hits all shares: average 0.03%, volatility 1%.</td></tr>
<tr><td>returns</td><td>Market plus hidden advantage plus individual noise of 2%, put into a table with a row per day and a column per share.</td></tr>
<tr><td>prices</td><td>Multiply up the returns, starting near 100. <b>cumprod</b> means running product.</td></tr>
<tr><td>def backtest(lag, cost)</td><td>Everything indented below is a recipe that can be used repeatedly with a different delay and cost.</td></tr>
<tr><td>signal</td><td>Price today divided by the price 60 rows earlier, minus 1. <b>shift(60)</b> moves the table down by 60 days, so each day sees the past.</td></tr>
<tr><td>rank</td><td>Within each day (axis=1 means across the columns), number the shares from best (1) to worst (50).</td></tr>
<tr><td>target = (rank …) / 10</td><td>True for the ten best, False for the others. Divided by 10 this becomes a weight of 0.1 or 0.</td></tr>
<tr><td>target = target[…]</td><td>Keep only every fifth day (the remainder of the row number divided by 5 is zero), then return to all days and carry the last decision forward (<b>ffill</b>).</td></tr>
<tr><td>held</td><td><b>The line that matters.</b> shift(1) says: what was decided yesterday is held today. With shift(0) the bug is switched on. Before the first decision the weights are 0.</td></tr>
<tr><td>turnover</td><td>Change of each weight from one day to the next, without sign, added over the shares. The drift between rebalancings is ignored, a small simplification.</td></tr>
<tr><td>net</td><td>The backtest equation: weights times returns, added over the shares, minus cost times turnover.</td></tr>
<tr><td>return … [65:]</td><td>Hand back the results without the first 65 days, in which there was no full signal.</td></tr>
<tr><td>bench</td><td>The average return of all 50 shares, over the same days.</td></tr>
<tr><td>for name, lag, cost …</td><td>Run the recipe three times. The Sharpe ratio is mean over volatility times $\sqrt{252}$. The rest formats the numbers.</td></tr></table>
<p>The output:</p>
<pre class="code">            return  Sharpe  above benchmark  turnover
honest        5.6%    0.30             3.9%      23.2
no costs      7.9%    0.42             6.2%      23.2
look-ahead   21.6%    1.15            19.8%      23.2
benchmark     1.7%    0.11</pre>
<div class="eg"><p><b>Reading the output.</b> Before costs the rule beats the benchmark by 6.2 points a year. It trades 23.2 times its capital a year, so at 0.1% it pays 2.3 points and keeps 3.9. The break-even cost is $6.2/23.2=0.27\%$ per trade. The look-ahead version shows a Sharpe ratio above 1 and would win any meeting.</p>
<p>Is 3.9 points convincing? The volatility of the difference is 9.0% a year, so over 9.7 years $t=\frac{3.9}{9.0}\sqrt{9.7}\approx1.35$. Not significant. We can check what we never could in life, because we own the market: with the starting numbers 1 to 40 in place of 7, the honest rule earned 1.0 point above the benchmark on average, and in 17 of the 40 worlds it was behind. The advantage is real and small, and the 3.9 was mostly luck.</p></div>

<h3>The checklist</h3>
<table><tr><th>Question</th><th>What to do</th></tr>
<tr><td>Could I have known every number at that hour?</td><td>Publication dates, first versions, a lag after every signal</td></tr>
<tr><td>Is anything computed from the whole sample?</td><td>Means, volatilities and rankings from past data only</td></tr>
<tr><td>Are the dead included?</td><td>Lists of each date, with delisting returns</td></tr>
<tr><td>Could I have traded at this price and size?</td><td>Next price, a limit on volume, shares available to borrow</td></tr>
<tr><td>What does it cost?</td><td>Turnover, break-even cost, results at double the cost</td></tr>
<tr><td>Better than what?</td><td>A benchmark chosen in advance, with dividends and equal risk</td></tr>
<tr><td>Does it survive small changes?</td><td>One more day of lag, neighbouring parameters, each half of the sample</td></tr>
<tr><td>Does the program do what I think?</td><td>Feed it random prices: before costs the advantage must be zero, up to its error bar</td></tr>
<tr><td>How many versions did I try?</td><td>Write them all down, for {{backtest-overfitting}}</td></tr></table>
<p>The test with random prices is the best one per minute of work. A strategy that earns money on noise contains a bug, and there is nothing to discuss.</p>
<div class="trap"><p><b>Common mistake: trusting a bug because the result is modest.</b> Look-ahead does not always flatter. For a rule that buys what has just fallen, earning the signal day makes the result <em>worse</em>, as the chart shows. Find errors by reading and testing. The size of the profit is no guide.</p></div>
<div class="trap"><p><b>Common mistake: missing data that is not missing at random.</b> If a price is absent, programs like to delete the row or to fill in the next available value. The next value is the future, and prices are absent mostly on days when something terrible happened.</p></div>

<h3>Back to your idea</h3>
<p>Would it have made money? In our invented market the honest answer is 3.9 points a year above the benchmark, with a $t$-statistic of 1.35: perhaps. One shifted day turned it into 19.8 points, and in the chart a list without the failed companies helps as well. An honest answer needs three things. The returns must be those of every company that existed. The weights must have been decided before the returns they earn. And every trade must be paid for. Then the backtest tells you what happened once. How much of that was luck, it cannot say.</p>`,
ex:[
[String.raw`<p>You hold two shares with equal weights. Today they return $+2\%$ and $-1\%$. Tonight the rule asks for weights of 80% and 20%. Trading costs 0.1%. Compute the day’s return, the drifted weights, the turnover and the cost.</p>`,
 String.raw`<p>Return: $0.5\times2\%+0.5\times(-1\%)=0.5\%$. The new target plays no role in it, because it was decided afterwards.</p><p>Drifted weights: $\frac{0.5\times1.02}{1.005}=0.5075$ and $\frac{0.5\times0.99}{1.005}=0.4925$.</p><p>Turnover: $|0.8-0.5075|+|0.2-0.4925|=0.585$. Cost: $0.585\times0.1\%=0.0585\%$.</p><p>The cost has eaten 12% of the day’s profit. It is certain, while the profit is a draw from a distribution. If the program charged $|0.8-0.5|+|0.2-0.5|=0.6$ instead, it would ignore the drift. That is close enough for a first test and wrong for a strategy that trades every day.</p>`],
[String.raw`<p>A program goes long after a positive and short after a negative sum of the last $k$ daily returns, and by mistake includes today’s return in the sum and earns it. The returns are pure noise. Show that the reported yearly Sharpe ratio is about $\sqrt{\frac{2}{\pi k}}\sqrt{252}$. For which $k$ does the bug still produce a Sharpe ratio of 0.5?</p>`,
 String.raw`<p>From the text, $E[x_k\mid S]=S/k$. The position is the sign of $S$, so the average profit is $E|S|/k$. For a normal variable with standard deviation $\sigma\sqrt k$ the average absolute value is $\sigma\sqrt k\sqrt{2/\pi}$. The profit per day is therefore $\sigma\sqrt{\frac{2}{\pi k}}$.</p><p>The volatility of the daily profit is about $\sigma$, since the position is always $\pm1$. The daily ratio is $\sqrt{\frac2{\pi k}}$, and a year has 252 days.</p><p>For $k=20$ the result is $0.178\times15.87=2.8$. For a ratio of 0.5: $\sqrt k=\frac{0.798\times15.87}{0.5}=25.3$, so $k=642$ days.</p><p>Even a signal that averages two and a half years of prices, in which one day seems irrelevant, reports a respectable Sharpe ratio from this single error. Slow signals do not protect you.</p>`],
[String.raw`<p>You test on the companies that exist today. In reality 4% of all companies failed each year with an average return of $-70\%$, and the others earned 10%. (a) How large is the bias per year? (b) What do ten years make of 100, in your test and in truth? (c) What fraction of the original companies is in your data?</p>`,
 String.raw`<p>(a) True average: $0.96\times10\%+0.04\times(-70\%)=6.8\%$. The bias is 3.2 points a year.</p><p>(b) Your test: $100\times1.10^{10}=259$. The truth, for someone who spreads the money equally again each year: $100\times1.068^{10}=193$. The test has invented 66.</p><p>(c) $0.96^{10}=66\%$. A third of the companies are missing. That is easy to check in practice: count how many names in your data end before the last day. If none do, the data contain survivors only, whatever the seller says.</p>`],
[String.raw`<p>Strategy A earns 12% a year above the benchmark before costs with a turnover of 60. Strategy B earns 5% with a turnover of 4. (a) Which is better at a cost of 0.15% per trade? (b) At which cost are they equal? (c) Your fund grows and the cost doubles. What now?</p>`,
 String.raw`<p>(a) A: $12-60\times0.15=3.0\%$. B: $5-4\times0.15=4.4\%$. B wins, although its signal looks less than half as good.</p><p>(b) $12-60c=5-4c$ gives $c=\frac{7}{56}=0.125\%$.</p><p>(c) At 0.30% A earns $12-18=-6\%$ and B $5-1.2=3.8\%$. The break-even costs, $0.20\%$ and $1.25\%$, tell the story at once. A is a strategy for small sums and cheap access, and B can grow. A backtest that reports only the net result at one assumed cost hides this completely.</p>`],
[String.raw`<p><b>Harder.</b> A price is a pure Brownian motion $W$ over one year. A program computes the average price of the <em>whole</em> year, $A=\int_0^1W_t\,dt$, and at each moment holds $A-W_t$ units: long below the average, short above it. Find the distribution of the profit, its mean and its Sharpe ratio.</p>`,
 String.raw`<p>The number $A$ is known only at the end, but in the program it is a constant, so it can be taken out of the sum: $$\text{profit}=\int_0^1(A-W_t)\,dW_t=A\,W_1-\tfrac12\big(W_1^2-1\big)$$ using the integral from {{stochastic-integral}}.</p><p>Split $A$ into the part explained by $Z=W_1$ and the rest. $\operatorname{Cov}(A,W_1)=\int_0^1t\,dt=\frac12$ and $\operatorname{Var}(A)=\frac13$. So $A=\frac12Z+e$ with $e$ independent of $Z$, normal, with variance $\frac13-\frac14=\frac1{12}$.</p><p>Insert: $\frac12Z^2+eZ-\frac12Z^2+\frac12=\frac12+eZ$.</p><p>The mean is $\frac12$. The variance is $E[e^2]E[Z^2]=\frac1{12}$, a standard deviation of 0.289. The Sharpe ratio is $\frac{0.5}{0.289}=1.73$.</p><p>A “mean reversion” strategy with a Sharpe ratio of 1.7, on a price that does not revert at all. The only error is a mean over the full sample, one innocent call of a function. On a chart it looks natural, because we see every past price with the later ones beside it. The program must not.</p>`]],
f:[['The backtest equation',String.raw`R_t=\sum_iw_{i,t-1}r_{i,t}-c\sum_i|w_{i,t}-\tilde w_{i,t}|`,'$w_{i,t-1}$ weight decided before day $t$, $\\tilde w$ the weight after the day’s price moves, $c$ cost per unit traded.'],
 ['Profit from one day of look-ahead',String.raw`\frac{\bar z\,\sigma}{\sqrt k}\ \text{per rebalancing}`,'Signal: return over $k$ days including today. $\\bar z$ is the average standardised signal of the chosen shares, $\\sigma$ the daily volatility.'],
 ['Survivorship bias',String.raw`q\,(r_s-r_f)`,'A fraction $q$ fails each year with return $r_f$, the others earn $r_s$.'],
 ['Break-even cost',String.raw`c^*=\frac{\text{gross advantage}}{\text{turnover}}`,'Both per year. Turnover counts purchases and sales.']],
read:[['shumway97','','How the best database of its time hid the losses of failed companies.'],['elton96','','The same problem for investment funds.'],['lopez','The chapters on backtesting','The dangers of backtests, listed by someone who has reviewed many.'],['novymarx','','What happens to published anomalies when trading costs are charged.']]});
