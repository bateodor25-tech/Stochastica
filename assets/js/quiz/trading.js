/* The three questions at the end of each chapter of part 8. Rules: docs/QUIZ.md */
(function(){'use strict';const R=String.raw;

Q.quiz('order-book',[
 {k:'idea',q:R`The best ask is 30.00, with 200 shares waiting there. You send a market order for 5,000 shares. What will your average price be?`,
  o:[R`Above 30.00, because the queue at the best ask runs out`,R`Exactly 30.00, because the best ask holds for any size`,R`Below 30.00, because large orders receive a discount`,R`Equal to the mid price, because both sides trade fairly`],
  why:R`<p>Only 200 shares are for sale at 30.00. After that your order takes the next, more expensive offers, and each slice costs more than the one before. The best ask is a price for a small amount, not for any amount. The mid price is not on offer to someone who does not want to wait.</p>`},
 {k:'use',q:R`The ask side of a book shows 100 shares at 20.00 and 300 shares at 20.04. You buy 400 shares with a market order. What is your average price?`,
  o:[R`20.03`,R`20.02`,R`20.04`,R`20.00`],calc:'(100*20+300*20.04)/400',
  why:R`<p>You pay $\frac{100\cdot20.00+300\cdot20.04}{400}=20.03$. Three quarters of the shares come from the second price, so it gets three quarters of the weight. The plain average of the two prices, 20.02, ignores how many shares wait at each.</p>`},
 {k:'limit',q:R`A trader uses only limit orders and expects to earn half the spread on every one of them. What does this overlook?`,
  o:[R`They are filled most surely when the price moves against them`,R`They pay half the spread, in the same way as market orders do`,R`They are filled only when the price is moving in their favour`,R`They are always filled at the mid price, so no spread is earned`],
  why:R`<p>A limit order to buy waits below the market. If the price falls through it, it is filled for certain, and the shares are at once worth less. If the price rises, it is left behind. The spread it earns is payment for this disadvantage and not a free gain.</p>`}]);

Q.quiz('momentum',[
 {k:'idea',q:R`Daily returns are pure noise: independent, with an average of zero. What does a moving-average crossover earn on average, before costs?`,
  o:[R`Nothing, whichever two lengths are chosen`,R`A little, because averages filter out the noise`,R`A little, because it stays in trends that appear`,R`A steady loss, because averages react too late`],
  why:R`<p>The rule is a weighted sum of past returns. If past returns say nothing about the next one, no weighting of them can help, and the average profit is zero. Chance does produce stretches that look like trends, but whether they continue is a coin toss. Costs then turn zero into a loss.</p>`},
 {k:'use',q:R`A daily signal has a correlation of 0.05 with the next day’s return, both roughly normal. You hold long or short according to its sign, on 252 days a year. What yearly Sharpe ratio can you expect before costs?`,
  o:[R`About 0.63`,R`About 0.79`,R`About 0.05`,R`About 0.04`],calc:'Math.sqrt(2/Math.PI)*0.05*Math.sqrt(252)',
  why:R`<p>The rule gives $\sqrt{\frac2\pi}\,\rho\sqrt{252}\approx12.7\cdot0.05=0.63$. Using only the sign and not the strength of the signal costs the factor $\sqrt{2/\pi}\approx0.8$. Without that factor you get 0.79. The answer 0.04 is the ratio for a single day.</p>`},
 {k:'limit',q:R`After a deep market fall, prices suddenly rebound. What usually happens to a portfolio that buys past winners and sells past losers short?`,
  o:[R`It loses, because the shares it sold short rise the most`,R`It gains, because past winners lead every recovery`,R`It does nothing, because long and short sides cancel`,R`It gains, because it had bought the shares that fell most`],
  why:R`<p>After a crash the losers are mostly battered shares that react strongly to the market. In a rebound they jump, and the portfolio has sold exactly these. The long side rises far less. The two sides do not cancel, because their market exposures differ. Momentum has lost years of gains in this way.</p>`}]);

Q.quiz('alpha-and-breadth',[
 {k:'idea',q:R`A manager believes that interest rates will fall and buys 100 shares that would all profit from it. How many independent bets is this?`,
  o:[R`About one, because all depend on the same view`,R`One hundred, because each share is a separate position`,R`Ten, because breadth is the square root of the number`,R`None, because a view on interest rates is not a bet`],
  why:R`<p>Breadth counts independent decisions, not positions. If rates rise, all hundred shares disappoint together, so the manager is right or wrong once. The square root in the fundamental law is applied after counting the independent bets. It does not replace the counting.</p>`},
 {k:'use',q:R`A manager’s forecasts have an IC of 0.04. There are 900 independent bets a year, and the transfer coefficient is 0.5. What information ratio does the fundamental law give?`,
  o:[R`0.6`,R`1.2`,R`18`,R`0.02`],calc:'0.5*0.04*Math.sqrt(900)',
  why:R`<p>$\text{IR}=\text{TC}\cdot\text{IC}\cdot\sqrt{\text{BR}}=0.5\cdot0.04\cdot30=0.6$. The answer 1.2 assumes that every wish reaches the portfolio. The answer 18 uses the number of bets without its square root. Such a ratio would be far beyond anything seen in practice, which is a useful warning.</p>`},
 {k:'limit',q:R`A team knows 50 companies well and reaches an IC of 0.05 on them. It now adds 950 companies that it has not studied and expects a much higher information ratio. What is the weak point?`,
  o:[R`The IC will not stay at 0.05 on companies it does not know`,R`The number of bets has no influence on the information ratio`,R`The fundamental law is only valid for a few dozen companies`,R`The information ratio should grow in proportion to the number`],
  why:R`<p>The law says that more bets help at equal skill. Skill rarely survives when attention is spread twenty times thinner, and with a lower IC the gain can vanish. Breadth does matter, through its square root, and the law has no limit on the number of companies. The assumption of constant skill is the problem.</p>`}]);

Q.quiz('pairs-trading',[
 {k:'idea',q:R`The prices of A and B are cointegrated, with a stable gap A minus B. Today the gap is two standard deviations above its average. What does a pairs trader do?`,
  o:[R`Sells A and buys B, then waits for the gap to shrink`,R`Buys A and sells B, since the gap is clearly growing`,R`Buys both, since cointegrated prices rise together`,R`Sells both, since the two prices have become too high`],
  why:R`<p>A large gap means that A is expensive compared with B. The trade earns when the gap returns to its average, whether both prices rise or both fall. Buying both or selling both would be a bet on the market. Buying A and selling B would be a bet that the relationship breaks.</p>`},
 {k:'use',q:R`A daily spread follows $x_t=0.8\,x_{t-1}+\varepsilon_t$. After how many days is half of a deviation expected to be gone?`,
  o:[R`About 3.1 days`,R`About 2.5 days`,R`About 5.0 days`,R`About 0.3 days`],calc:'Math.log(2)/-Math.log(0.8)',
  why:R`<p>After $h$ days a factor of $0.8^h$ is left. From $0.8^h=0.5$ follows $h=\frac{\ln2}{-\ln0.8}=\frac{0.693}{0.223}\approx3.1$. The answer 2.5 divides one half by the daily loss of 20%, as if the same amount left each day. The loss is 20% of what remains, so it slows down.</p>`},
 {k:'limit',q:R`You test 2,000 pairs of shares for cointegration at the 5% level. Exactly 100 pairs pass. What is the sensible conclusion?`,
  o:[R`Luck alone would give about this many pairs`,R`About 95 of the 100 pairs are truly cointegrated`,R`All 100 pairs are safe to trade, as they passed a test`,R`The other 1,900 pairs are proven not to be cointegrated`],
  why:R`<p>At the 5% level one unrelated pair in twenty passes by chance, which is 100 out of 2,000. The search has found nothing beyond that. The level does not say that 95% of the passing pairs are real. A pair that fails is not proven to be unrelated either, since the test may lack power.</p>`}]);

Q.quiz('kalman-filter',[
 {k:'idea',q:R`A filter tracks a hidden value that keeps moving. For ten days no measurements arrive. Then a new one comes in, as precise as the earlier ones. How much weight does the filter give it?`,
  o:[R`More than usual, because its own estimate has become less certain`,R`Less than usual, because the measurement may be far from the estimate`,R`The usual weight, because the measurement is as precise as before`,R`None at all, because the filter first has to collect new history`],
  why:R`<p>During the gap the hidden value moves on, so the variance of the estimate grows every day. The gain is $\frac{P^-}{P^-+r}$, and a larger $P^-$ makes it larger. The precision of the measurement is only half of the comparison. How far the measurement lies from the estimate does not enter the gain.</p>`},
 {k:'use',q:R`Your estimate is 80 with a variance of 6. Overnight the true value moves with a variance of 2. In the morning you measure 90, with a noise variance of 8. What is the new estimate?`,
  o:[R`85`,R`90`,R`84`,R`82`],calc:'80+(6+2)/(6+2+8)*(90-80)',
  why:R`<p>Before the measurement the variance is $6+2=8$. The gain is $\frac{8}{8+8}=0.5$, so the estimate moves half of the way from 80 to 90. Forgetting the movement overnight gives $\frac6{14}$ and about 84. The filter does not jump to 90, because the measurement is noisy too.</p>`},
 {k:'limit',q:R`A Kalman filter shows a very narrow error band. Yet for weeks the true value lies far outside it. How is this possible?`,
  o:[R`The band comes from the assumed variances, not from the errors made`,R`The gain has reached one, so that the filter repeats each measurement`,R`The band is narrow only when the filter has seen too few measurements`,R`The measurements are free of noise, so that a band has no meaning`],
  why:R`<p>The error variance is computed from $q$ and $r$ alone. If you assume that the hidden value hardly moves while it moves a lot, the filter is slow and still reports great confidence. It never compares its band with its actual errors. You have to do that check yourself, by looking at the surprises.</p>`}]);

Q.quiz('building-a-backtest',[
 {k:'idea',q:R`A program picks the ten shares that rose most today and books their return of today as profit. What is wrong?`,
  o:[R`It earns a return that it needed to make the choice`,R`It should book the return of the day before instead`,R`It should pick more than ten shares to be reliable`,R`It should pick the shares that fell most instead`],
  why:R`<p>Today’s winners are known only after today’s returns have happened. Nobody can still earn them. The earliest honest profit is the return after the choice. The day before would be even further in the past. How many shares are chosen, and in which direction, does not touch the error.</p>`},
 {k:'use',q:R`Before costs a strategy earns 6% a year more than its benchmark. Its yearly turnover, purchases plus sales, is 15 times its capital. At which cost per unit traded is the advantage gone?`,
  o:[R`0.4%`,R`2.5%`,R`0.2%`,R`0.9%`],calc:'6/15',
  why:R`<p>The break-even cost is the advantage divided by the turnover: $\frac{6\%}{15}=0.4\%$. The answer 0.2% splits the cost again over purchases and sales, but the turnover of 15 already counts both. The answer 2.5 turns the fraction upside down.</p>`},
 {k:'limit',q:R`You test the rule “buy what has fallen most” over fifteen years, using the companies that are in the index today. Why is the result unreliable?`,
  o:[R`Shares that fell and never recovered are missing, so it looks too good`,R`Shares that fell and never recovered are missing, so it looks too bad`,R`The companies in the index today are the ones that rose too little`,R`The index weights have changed, though this has almost no effect`],
  why:R`<p>A company is in the index today because it survived. The rule would also have bought companies that fell and then went bankrupt or were removed, and these losses do not appear in the data. For a rule that buys falling shares the effect is especially large. Use the list of companies as it was on each date.</p>`}]);

Q.quiz('backtest-overfitting',[
 {k:'idea',q:R`A colleague shows you a backtest of five years with a Sharpe ratio of 1.3. Which missing fact would change your judgement most?`,
  o:[R`How many other versions were tried`,R`How high the profit was in the best year`,R`How many days ended with a small gain`,R`How long the program took to run`],
  why:R`<p>With one try, 1.3 over five years would be quite convincing. As the best of several hundred tries it is about what luck alone delivers. The same number means very different things, and only the number of attempts tells them apart. The best year or the count of good days merely describes the same lucky history again.</p>`},
 {k:'use',q:R`You test ten useless, independent ideas, each at the 5% level. What is the chance that at least one looks significant?`,
  o:[R`About 40%`,R`About 50%`,R`About 5%`,R`About 60%`],calc:'100*(1-0.95**10)',
  why:R`<p>All ten stay quiet with probability $0.95^{10}\approx0.60$, so at least one false alarm has a chance of about 40%. Adding ten times 5% gives 50%, the average number of false alarms being 0.5, which counts double alarms twice. The 5% holds for a single test only.</p>`},
 {k:'limit',q:R`Moving averages of 30 and 150 days give a Sharpe ratio of 1.5. With 32 and 145 days it is 0.1, with 28 and 155 days it is −0.2. What is the most likely explanation?`,
  o:[R`The good result is an accident of this one history`,R`The search has found the exact best lengths`,R`The other two results suffer from a lack of data`,R`The true Sharpe ratio is the average of all three`],
  why:R`<p>Almost the same rule should earn almost the same. If a tiny change destroys the profit, the lengths have caught a few lucky dates. A real effect shows a broad plateau of good neighbours. All three tests use the same data, so a lack of data cannot explain why only two of them are poor.</p>`}]);

Q.quiz('optimal-execution',[
 {k:'idea',q:R`A trader must sell a large position by the evening and does not mind risk at all. Impact is proportional to the speed of selling. Which schedule is cheapest on average?`,
  o:[R`Equal amounts through the day`,R`Everything at once in the morning`,R`Most in the morning, little in the evening`,R`Nothing until the last minutes of the day`],
  why:R`<p>Impact costs grow with the square of each slice, so unequal slices always cost more than equal ones. Only the wish to escape price risk is a reason to hurry at the start. This trader does not have that wish. Waiting until the end concentrates the impact just as much as selling everything in the morning.</p>`},
 {k:'use',q:R`You decide to sell 5,000 shares when the price is 40.00. You sell 4,000 at an average of 39.90 and the last 1,000 at 39.60. What is the implementation shortfall?`,
  o:[R`800 dollars`,R`400 dollars`,R`1,250 dollars`,R`2,000 dollars`],calc:'5000*40-4000*39.9-1000*39.6',
  why:R`<p>Compared with the price at the decision you lose $4{,}000\cdot0.10=400$ on the first part and $1{,}000\cdot0.40=400$ on the second, in total 800. The answer 1,250 uses the plain average of the two prices and ignores that four times as many shares were sold at the better one.</p>`},
 {k:'limit',q:R`A trader’s own sales make up 60% of the day’s volume. The average price received equals the day’s volume-weighted average price, and the report praises the result. Is the praise deserved?`,
  o:[R`No: the trader’s own sales largely made that average`,R`Yes: matching the average means that trading cost nothing`,R`Yes: nobody can sell a large position above the average`,R`No: a skilled trader would have sold below the average`],
  why:R`<p>With 60% of the volume, the trader’s prices dominate the benchmark, so the two are close whatever happens. The selling may have pushed the price down by several percent without any trace in the report. The price at the moment of the decision was fixed beforehand and cannot be moved. That is the honest comparison.</p>`}]);

Q.quiz('market-making',[
 {k:'idea',q:R`A market maker has sold 300 shares more than she bought. She now raises both her bid and her ask by two cents. Why?`,
  o:[R`To attract sellers and put off buyers`,R`To attract buyers and put off sellers`,R`To earn a wider spread on each trade`,R`To profit from a price rise she expects`],
  why:R`<p>She is short and wants to buy the shares back. A higher bid makes selling to her more attractive, and a higher ask makes buying from her less attractive, so her position moves towards zero. The distance between the two quotes has not changed. No forecast is involved, only the wish to carry less risk.</p>`},
 {k:'use',q:R`The mid price is 50. A market maker is long 4 shares. Her risk aversion is $\gamma=0.1$, the volatility is $\sigma=2$ per day, and half a day is left. Where is her reservation price?`,
  o:[R`49.2`,R`50.8`,R`49.6`,R`48.4`],calc:'50-4*0.1*2**2*0.5',
  why:R`<p>$r=s-q\gamma\sigma^2(T-t)=50-4\cdot0.1\cdot4\cdot0.5=49.2$. She owns shares, so the centre moves down and not up to 50.8. Using the volatility without squaring it gives 49.6. Leaving out the time gives 48.4, the value at the start of the day.</p>`},
 {k:'limit',q:R`A backtest of a market maker assumes that a limit order is filled whenever the price touches its level. What makes this result too good?`,
  o:[R`It counts good fills that others in the queue would have got`,R`It counts bad fills on days when the price ran through the order`,R`It leaves out good fills, since a touch is a rare event`,R`It treats the order as a market order that pays the spread`],
  why:R`<p>When the price touches the level and turns back, only the front of the queue is filled, and these are the profitable cases. When it runs straight through, everybody is filled, and these are the losses. The backtest keeps all the losses, correctly, but adds winners that your place in the queue would have missed.</p>`}]);
})();
