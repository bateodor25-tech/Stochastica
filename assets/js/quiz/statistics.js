/* Three questions at the end of every chapter of part 3. Rules: docs/QUIZ.md */
(function(){'use strict';const R=String.raw;

Q.quiz('estimation',[
 {k:'idea',q:R`You have 5 years of independent monthly returns. You extend the record to 20 years, and the source has not changed. What happens to the standard deviation of the monthly returns and to the standard error of their average?`,
  o:[R`The first stays about the same, the second is halved`,R`Both are halved, since there are four times as many data`,R`The first is halved, the second stays about the same`,R`Both stay about the same, since the source has not changed`],
  why:R`<p>The standard deviation says how much one month varies. That is a property of the source, and more data only measure it better. The standard error says how uncertain the average is. It is $\frac{\sigma}{\sqrt n}$, so four times as many months cut it in half.</p>`},
 {k:'use',q:R`An estimator is on average 2 units too high, and its standard deviation is 3 units. What is its mean squared error, in squared units?`,
  o:[R`$13$`,R`$5$`,R`$11$`,R`$25$`],calc:'2**2+3**2',
  why:R`<p>The mean squared error is the squared bias plus the variance: $2^2+3^2=4+9=13$. The answer 11 forgets to square the bias. The answer 25 squares the sum $2+3$, but the cross term is zero on average. The answer 5 adds the two without any squares.</p>`},
 {k:'limit',q:R`You know a share index for the last ten years. You switch from monthly to daily returns of the same ten years. Which estimate becomes clearly more precise?`,
  o:[R`The volatility, but not the average return`,R`The average return, but not the volatility`,R`Both, because there are far more observations`,R`Neither, because the ten years are the same`],
  why:R`<p>The average log return depends only on the first and the last price, so the prices in between add nothing. Only more years help. The volatility is different: every small move tells you something about it, and its error shrinks with the number of observations. This is why volatility is much easier to estimate than the average return.</p>`}]);

Q.quiz('confidence-and-tests',[
 {k:'idea',q:R`Ten independent funds all have the same real skill. Each is tested with a test whose power is 30% for this amount of skill. How many of the ten do you expect to come out as significant?`,
  o:[R`About 3 of them`,R`About 7 of them`,R`All 10 of them`,R`None of them`],calc:'10*.3',
  why:R`<p>Power is the chance that a test detects an effect that is really there. With 30% power, about 3 of the 10 skilled funds pass and 7 are missed. So “not significant” does not mean “no skill”. With low power it is the normal result, even for skilled funds.</p>`},
 {k:'use',q:R`A strategy earned on average 5% a year above cash over 9 years. The yearly standard deviation is 15%, taken as known. What is the 95% confidence interval for the true yearly average?`,
  o:[R`$-4.8\%$ to $14.8\%$`,R`$0.0\%$ to $10.0\%$`,R`$1.7\%$ to $8.3\%$`,R`$-24.4\%$ to $34.4\%$`],calc:'5-1.96*15/Math.sqrt(9)',
  why:R`<p>The standard error is $\frac{15}{\sqrt9}=5$ points, and $1.96\cdot5=9.8$. So the interval is $5\pm9.8$, and zero lies inside. The interval from 0% to 10% uses one standard error only. The one from 1.7% to 8.3% divides by 9 and forgets the root. The widest one does not divide at all.</p>`},
 {k:'limit',q:R`A test of the hypothesis “this strategy has no skill” gives a p-value of 4%. What does this mean?`,
  o:[R`Without skill, a result at least this extreme has probability 4%`,R`Given this result, the probability that there is no skill is 4%`,R`Given this result, the strategy has real skill with probability 96%`,R`If the test is repeated, it gives the opposite result with probability 4%`],
  why:R`<p>A p-value is calculated as if there were no skill. It is the probability of such data given no skill, not the probability of no skill given the data. To turn it round you need Bayes’ rule and an idea of how common skill is. If skill is rare, most results with 4% are still luck.</p>`}]);

Q.quiz('bootstrap',[
 {k:'idea',q:R`The true average return of a source is 1%, but nobody knows it. Your sample was lucky and has an average of 2%. You draw 10,000 bootstrap resamples and compute the average of each. Around which value do they gather?`,
  o:[R`Around 2.0%, the sample average`,R`Around 1.0%, the true average`,R`Around 1.5%, between the two`,R`Around 0.0%, the case of no effect`],calc:'2',
  why:R`<p>The resamples are drawn from your sample, so they know nothing of the source behind it. They gather around the sample average of 2%, and the luck is passed on. Only their spread is useful: it shows how far an estimate typically lies from its target. More resamples do not bring you closer to the truth.</p>`},
 {k:'use',q:R`A sample has 3 different values. A resample of size 3 is drawn from it with replacement. What is the probability that the largest value does not appear in it?`,
  o:[R`About 29.6%`,R`About 33.3%`,R`About 70.4%`,R`About 3.7%`],calc:'100*(2/3)**3',
  why:R`<p>Each draw misses the largest value with probability $\frac23$. Three independent draws all miss it with probability $\left(\frac23\right)^3=\frac8{27}=29.6\%$. The answer 70.4% is the opposite event. The answer 3.7% is $\left(\frac13\right)^3$, the chance that all three draws are the largest value.</p>`},
 {k:'limit',q:R`You have 24 calm months without a crash. You use 100,000 bootstrap resamples to learn how bad the worst month can get. What is the problem?`,
  o:[R`No resample is worse than your worst observed month`,R`100,000 resamples are too few, a million would show a crash`,R`The resamples should be drawn without replacement`,R`The resamples show crashes too often, which overstates the risk`],
  why:R`<p>Every resample uses the same 24 numbers again. If no crash is among them, none can appear, whether you draw a thousand times or a million times. The bootstrap measures uncertainty but adds no information. Drawing 24 values without replacement would be worse still: it gives back the original sample each time.</p>`}]);

Q.quiz('linear-regression',[
 {k:'idea',q:R`You regress a share on the market. On one day the share jumps far off the line. In which case does this single day change the slope the most?`,
  o:[R`When the market move of that day was far from average`,R`When the market move of that day was close to average`,R`When that day is the last one in the sample`,R`It is the same for every market move, as only the jump counts`],
  why:R`<p>The slope weights each day by $x_i-\bar x$, the distance of the market move from its average. This is like a lever: a push far from the middle turns the line, a push at the middle only lifts it. The order of the days plays no role in the formula.</p>`},
 {k:'use',q:R`A share has a volatility of 30%, the market has 15%, and their correlation is 0.4. What is the slope when you regress the share on the market?`,
  o:[R`$0.8$`,R`$0.2$`,R`$0.4$`,R`$2.0$`],calc:'.4*30/15',
  why:R`<p>The slope is the correlation times the ratio of the volatilities: $0.4\cdot\frac{30}{15}=0.8$. The answer 0.2 turns the ratio round and is the slope of the market on the share. The answer 0.4 forgets the volatilities. The answer 2.0 is only their ratio, as if the correlation were 1.</p>`},
 {k:'limit',q:R`A fund gains when the market rises and also when value shares do well. The market and the value factor are positively correlated. You regress the fund on the market alone, with very many data. What happens to the market slope?`,
  o:[R`It is too high, as it picks up part of the value effect`,R`It is too low, as the value factor takes away part of it`,R`It is right, and only $R^2$ is lower than it could be`,R`It is right, and only its standard error is larger`],
  why:R`<p>When the market rises, value tends to rise too, and the fund gains from both. The regression sees only the market and gives it credit for both effects. The bias is $\beta_2\frac{\operatorname{Cov}(x_1,x_2)}{\operatorname{Var}(x_1)}$, which is positive here. More data do not remove it. The slope would be right only without correlation between the factors.</p>`}]);

Q.quiz('time-series',[
 {k:'idea',q:R`Two series follow $x_t=\phi x_{t-1}+\varepsilon_t$. One has $\phi=0.5$, the other $\phi=0.95$. Both are hit by a shock of the same size today. How do they differ afterwards?`,
  o:[R`The shock fades much more slowly in the second`,R`The shock fades much more slowly in the first`,R`The shock fades in the first and stays for ever in the second`,R`The shock is gone after one step in both`],
  why:R`<p>After $k$ steps a share $\phi^k$ of the shock is left. After 5 steps that is $0.5^5=3\%$ in the first series and $0.95^5=77\%$ in the second. Still, 0.95 is below 1, so the second shock fades too, with a half-life of about 14 steps. Only $\phi=1$ keeps a shock for ever.</p>`},
 {k:'use',q:R`A series follows $x_t=0.6\,x_{t-1}+\varepsilon_t$. Each shock has a standard deviation of 4. What is the long-run standard deviation of the series?`,
  o:[R`$5.00$`,R`$6.25$`,R`$10.00$`,R`$4.00$`],calc:'4/Math.sqrt(1-.6**2)',
  why:R`<p>The long-run variance is $\frac{\sigma^2}{1-\phi^2}=\frac{16}{0.64}=25$, and its root is 5. The answer 6.25 divides 4 by 0.64 and forgets the root. The answer 10 divides by $1-\phi$, which belongs to the mean. The answer 4 forgets that old shocks are still partly there.</p>`},
 {k:'limit',q:R`The monthly returns of a fund have positive autocorrelation. The yearly volatility is reported as $\sqrt{12}$ times the monthly one. What is wrong with this number?`,
  o:[R`It is too low, so the Sharpe ratio looks too good`,R`It is too high, so the Sharpe ratio looks too bad`,R`Nothing, as long as the monthly volatility is constant`,R`Nothing, as autocorrelation changes only the average return`],
  why:R`<p>The variance of a sum contains covariances. With positive autocorrelation they are positive, so the true yearly volatility is larger than $\sqrt{12}$ times the monthly one. The rule needs uncorrelated returns, and constant volatility alone is not enough. Dividing the return by a volatility that is too low gives a Sharpe ratio that is too high.</p>`}]);

Q.quiz('principal-components',[
 {k:'idea',q:R`Two shares have the same volatility and a correlation of 0.9. Which portfolio does the first principal component describe?`,
  o:[R`Equal amounts of both shares`,R`Long one share, short the other`,R`Only one share, as the other adds nothing`,R`Any mix, as the two volatilities are equal`],
  why:R`<p>The first component is the direction with the most movement. These shares mostly rise and fall together, so the largest variance lies along the common move: equal amounts of both. Long one and short the other is the second component. There the common move cancels and little variance is left.</p>`},
 {k:'use',q:R`Five standardised shares all have correlation 0.5 with each other. What share of the total variance does the first principal component explain?`,
  o:[R`60%`,R`50%`,R`20%`,R`70%`],calc:'100*(1+4*.5)/5',
  why:R`<p>The largest eigenvalue is $1+(n-1)\rho=1+4\cdot0.5=3$. The total variance is 5, one for each share, so the share is $\frac35=60\%$. The answer 50% is the limit for very many shares. The answer 20% would hold without correlation. The answer 70% uses $n$ and not $n-1$.</p>`},
 {k:'limit',q:R`For two very similar shares the last principal component explains only 1% of the variance. An analyst says: “So it is useless for trading.” What is wrong with this?`,
  o:[R`PCA ranks by movement and says nothing about profit`,R`A small share of variance is a sign of a large profit`,R`The last component is always the most stable over the years`,R`The analyst should have used the correlations of the prices`],
  why:R`<p>PCA only measures how much a combination moves. A spread between two similar shares moves little, yet if it tends to come back it may be just what a pairs trader looks for. Small variance does not promise a profit either. And in estimated data the small components are often the least stable.</p>`}]);

Q.quiz('bias-variance',[
 {k:'idea',q:R`Model A has an error of 1 on the data it was fitted to and 9 on new data. Model B has 5 and 6. Which model should you prefer for forecasts, and why?`,
  o:[R`B, because A has mostly learned the luck of its sample`,R`A, because it explains the past far better than B does`,R`A, because its average error over both data sets is lower`,R`Neither, because both have a larger error on new data`],
  why:R`<p>A forecast is about new data, and there B has the smaller error. The low error of A on old data shows that it followed the noise of that sample. That noise does not repeat, so its error jumps from 1 to 9. A somewhat larger error on new data is normal for every fitted model.</p>`},
 {k:'use',q:R`A least squares model without bias has 10 parameters and 50 observations. The noise variance is 4. By how much is the expected squared error on new data larger than on old data?`,
  o:[R`$1.6$`,R`$0.8$`,R`$4.8$`,R`$0.4$`],calc:'2*10/50*4',
  why:R`<p>Old data: $4\left(1-\frac{10}{50}\right)=3.2$. New data: $4\left(1+\frac{10}{50}\right)=4.8$. The gap is $\frac{2p}n\sigma^2=1.6$. The answer 0.8 counts only one of the two sides. The answer 4.8 is the error on new data itself. The answer 0.4 forgets the noise variance.</p>`},
 {k:'limit',q:R`A team keeps a test set apart. It then checks 40 versions of its model on this test set and reports the error of the best one. What is wrong with that number?`,
  o:[R`It is too good, as the test set was used to choose`,R`Nothing, as no version was fitted to the test set`,R`It is too bad, as a test set is smaller than the training set`,R`Nothing, if all 40 versions have the same number of parameters`],
  why:R`<p>Choosing the best of 40 on the test set is a kind of fitting. The winner is partly good and partly lucky on exactly these data, so its error looks lower than it will be later. That no version was fitted there directly does not help. A last, untouched data set would give an honest number.</p>`}]);

Q.quiz('covariance-estimation',[
 {k:'idea',q:R`200 shares are truly independent, all with variance 1. You estimate their covariance matrix from 400 days. What do its eigenvalues look like?`,
  o:[R`Spread out, some far above 1 and some far below`,R`All close to 1, because every true eigenvalue is 1`,R`All clearly above 1, because noise adds variance`,R`One far above 1 for the market, the others close to 1`],
  why:R`<p>Every true eigenvalue is 1, but with $\frac NT=0.5$ the noise spreads the estimates from about 0.09 to about 2.9. Their average stays near 1, so they cannot all lie above it. There is no market here, since the shares are independent. The small ones are dangerous, because an optimiser takes them for safe portfolios.</p>`},
 {k:'use',q:R`You estimate the covariance matrix of 100 independent series with variance 1 from 400 days. Up to which value can pure noise push the eigenvalues, by the Marchenko-Pastur law?`,
  o:[R`$2.25$`,R`$1.50$`,R`$1.25$`,R`$1.56$`],calc:'(1+Math.sqrt(100/400))**2',
  why:R`<p>The upper edge is $\left(1+\sqrt{\frac{N}{T}}\right)^2=(1+0.5)^2=2.25$. The answer 1.50 forgets the square. The answer 1.56 is $(1+0.25)^2$ and forgets the root. So an eigenvalue of 2 from such data is no evidence of a common factor. One of 10 would be.</p>`},
 {k:'limit',q:R`Three risk models each build a minimum-variance portfolio from the same shares. Which model should you trust most?`,
  o:[R`The one whose portfolio had the lowest volatility on unused days`,R`The one that promises the lowest volatility for its own portfolio`,R`The one that uses the raw sample matrix, because it has no bias`,R`The one that fits the covariances of the old days most closely`],
  why:R`<p>An optimiser looks for combinations that seem nearly riskless, and in a noisy matrix it finds many. So a very low promise is often a sign of noise. The raw sample matrix fits the old days perfectly and has no bias, yet it is the noisiest. Only days that were not used show what the portfolio really does.</p>`}]);
})();
