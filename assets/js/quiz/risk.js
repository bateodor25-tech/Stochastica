/* The three questions at the end of each chapter of part 7. Rules: docs/QUIZ.md */
(function(){'use strict';const R=String.raw;

Q.quiz('diversification',[
 {k:'idea',q:R`You own fifty equally volatile shares, and any two have a correlation of 0.3. You can add fifty more of the same kind, or move a tenth of the money into one equally volatile, uncorrelated asset. Which lowers the risk more?`,
  o:[R`The one asset, because it does not carry the shared risk`,R`The fifty shares, because risk keeps falling with their number`,R`Neither, because fifty shares have already removed all risk`,R`Both the same, because every new holding protects equally`],
  why:R`<p>With fifty shares the private risks have almost averaged out. What is left is the risk they share, and more shares of the same kind bring more of it. An uncorrelated asset does not depend on that common part, so it can still lower the total. The number of names is not what counts.</p>`},
 {k:'use',q:R`Sixteen shares have the same volatility, and every pair has a correlation of 0.2. You hold equal amounts of all. How many uncorrelated shares would give the same risk?`,
  o:[R`4`,R`5`,R`3.2`,R`12.8`],calc:'16/(1+15*0.2)',
  why:R`<p>The effective number of bets is $\frac{n}{1+(n-1)\rho}=\frac{16}{1+15\cdot0.2}=\frac{16}{4}=4$. The answer 5 is $\frac1\rho$, the ceiling that no number of such shares can pass. Sixteen shares come close to it but do not reach it.</p>`},
 {k:'limit',q:R`A risk report uses correlations measured over five quiet years. What is the main danger in a market crash?`,
  o:[R`Correlations rise, so the portfolio is riskier than reported`,R`Correlations fall, so the shares stop protecting each other`,R`Correlations stay fixed, so the report is slow to be updated`,R`Only the private risk of each share rises, and it adds up`],
  why:R`<p>In falling markets shares tend to move together more than usual. A higher correlation lifts the floor below which diversification cannot go, exactly when protection is needed. A falling correlation would help the portfolio. Positions should therefore be sized for a stressed correlation and not for the calm average.</p>`}]);

Q.quiz('utility',[
 {k:'idea',q:R`A risky investment is worth 100 on average. Its owner would swap it for a certain 92, but not for less. Then the owner becomes more risk averse, while the investment stays the same. What happens to the 92?`,
  o:[R`It falls, because the same risk now costs more`,R`It rises, because certainty is now worth more`,R`It stays, because the average is still 100`,R`It falls, because the average is now lower`],
  why:R`<p>The 92 is the certainty equivalent, and the gap of 8 is what the risk costs the owner. More risk aversion makes the gap larger, so a smaller certain amount is already good enough. The average has not moved. Only the price put on uncertainty has.</p>`},
 {k:'use',q:R`Shares are expected to return 8% with a volatility of 20%. Cash pays 2%. An investor has a relative risk aversion of $\gamma=3$. What share of wealth belongs in shares according to Merton’s formula?`,
  o:[R`50%`,R`67%`,R`150%`,R`10%`],calc:'100*(0.08-0.02)/(3*0.2**2)',
  why:R`<p>$\pi^*=\frac{\mu-r}{\gamma\sigma^2}=\frac{0.06}{3\cdot0.04}=0.5$. Forgetting to subtract the cash rate gives 67%. Leaving out the risk aversion gives 150%, the Kelly answer. Dividing by the volatility instead of the variance gives 10%. The other half of the wealth stays in cash.</p>`},
 {k:'limit',q:R`A bank asks a client about coin flips for 50 euros. The answers imply a relative risk aversion of 60, so the bank keeps nearly all of the client’s wealth in cash. What went wrong?`,
  o:[R`Small bets show a dislike of losing, not the view on wealth`,R`The bets were still too large to measure risk aversion well`,R`A high risk aversion should lead to more shares, not fewer`,R`The formula also needs the number of years, which is missing`],
  why:R`<p>People refuse small bets because any loss hurts, even one that hardly changes their wealth. Read as risk aversion this gives absurd numbers for serious decisions. The bank should ask about large parts of wealth. The number of years does not appear in the Merton share, so it is not the missing piece.</p>`}]);

Q.quiz('efficient-frontier',[
 {k:'idea',q:R`Two investors agree on all expected returns, volatilities and correlations. Both can hold or borrow cash at the same rate. One is cautious, the other bold. How do their best portfolios differ?`,
  o:[R`They hold the same risky mix with different amounts of cash`,R`The cautious one holds the least-risk mix, the bold one does not`,R`The bold one holds only the asset with the highest return`,R`They do not differ, because they agree on every input`],
  why:R`<p>Once cash is available, one risky mix has the best Sharpe ratio, the tangency portfolio. Everybody who shares the same estimates wants it. The attitude to risk only decides how much cash is added or borrowed. Holding the least-risk mix would give the cautious investor less return for the same risk.</p>`},
 {k:'use',q:R`The tangency portfolio has an expected return of 9% and a volatility of 15%. Cash pays 3%. You want a volatility of 10%. What is the highest expected return you can get?`,
  o:[R`7%`,R`6%`,R`4%`,R`9%`],calc:'3+(9-3)/15*10',
  why:R`<p>The best Sharpe ratio is $\frac{9-3}{15}=0.4$. With a volatility of 10% you earn $3\%+0.4\cdot10\%=7\%$: two thirds in the portfolio and one third in cash. The answer 6% forgets that this last third earns interest, and 4% leaves out the cash rate altogether.</p>`},
 {k:'limit',q:R`An optimiser finds the weights with the best Sharpe ratio on the last five years of data and reports 1.8. What should you expect from these weights over the next five years?`,
  o:[R`Less than 1.8, because the weights were fitted to past luck`,R`About 1.8, because the weights are the mathematical optimum`,R`More than 1.8, because the estimates are now more reliable`,R`About 1.8, as long as the weights are restored every month`],
  why:R`<p>The optimiser gives most money to assets whose past returns were flattered by chance. That luck is part of the 1.8 and will not repeat. The weights are optimal for the sample, not for the future. Restoring the weights regularly does nothing about the errors in the inputs.</p>`}]);

Q.quiz('capm-beta',[
 {k:'idea',q:R`A share swings wildly, with a volatility of 45%, but its returns are uncorrelated with the market. What expected return does the CAPM give it?`,
  o:[R`The cash rate, since its risk can be diversified away`,R`Far more than the market, since it is much more volatile`,R`The market return, since it is a share like any other`,R`Zero, since a beta of zero means that it earns nothing`],
  why:R`<p>The CAPM pays only for risk that cannot be spread away, which is measured by beta. With zero correlation beta is zero, so nothing is added to the cash rate. The large swings are private risk, and in a big portfolio they average out. A beta of zero removes the premium but not the interest.</p>`},
 {k:'use',q:R`In one year a fund returned 14%, the market 10% and cash 2%. The fund’s beta is 1.25. What is its alpha for that year?`,
  o:[R`2.0%`,R`4.0%`,R`1.5%`,R`12.0%`],calc:'(14-2)-1.25*(10-2)',
  why:R`<p>Above cash the fund earned 12% and the market 8%. Beta alone explains $1.25\cdot8\%=10\%$, so 2% is left. The answer 4% compares with the market and ignores beta. The answer 1.5% forgets to subtract cash before multiplying.</p>`},
 {k:'limit',q:R`A saver puts everything into one share with a beta of 0.3, “because a low beta means low risk”. What is the error?`,
  o:[R`Beta leaves out the share’s own risk, borne here in full`,R`A beta below one means that the share falls when markets rise`,R`A beta of 0.3 means that the share loses 30% in every crash`,R`Low beta shares are always more volatile than the market`],
  why:R`<p>Beta measures only the part of the risk that comes from the market. A share can have a tiny beta and still halve on bad news of its own. In a large portfolio that private risk disappears. Someone who holds nothing else carries all of it. A positive beta below one still means moving with the market.</p>`}]);

Q.quiz('factor-models',[
 {k:'idea',q:R`An airline and a hotel chain do no business with each other, yet their shares often rise and fall together. How does a factor model explain this?`,
  o:[R`Both shares are exposed to the same common factors`,R`The specific returns of the two shares are correlated`,R`The two shares have the same alpha and the same volatility`,R`One of the two shares is a factor for the other one`],
  why:R`<p>In a factor model shares move together only through common factors, such as the market. Each share responds with its own exposure. The specific parts are assumed to be uncorrelated between companies, so they cannot be the reason. Equal alphas or volatilities say nothing about moving together.</p>`},
 {k:'use',q:R`Two shares depend on the market only. Their betas are 1.5 and 0.8, their own risks 30% and 25%. The market has a volatility of 20%. What is the covariance of their returns?`,
  o:[R`0.048`,R`0.240`,R`0.123`,R`0.040`],calc:'1.5*0.8*0.2**2',
  why:R`<p>The covariance is $\beta_1\beta_2\sigma_M^2=1.5\cdot0.8\cdot0.04=0.048$. Own risks are uncorrelated and add nothing. Using the market’s volatility instead of its variance gives 0.240. Adding the product of the own risks gives 0.123.</p>`},
 {k:'limit',q:R`A model with the market as its only factor studies fifty oil shares. It reports that most of their risk is specific and can be diversified away. Why is this misleading?`,
  o:[R`The oil price is missing, so shared risk is counted as private`,R`Fifty shares are too few for any private risk to average out`,R`Oil shares do not depend on the market, so no model can be fitted`,R`Specific risk can never be reduced by holding more shares`],
  why:R`<p>All fifty companies depend on the oil price. The model has no such factor, so the joint movement is hidden in the specific parts, which it assumes to be uncorrelated. It therefore promises a diversification that does not exist. Truly private risk does average out quite well over fifty shares.</p>`}]);

Q.quiz('black-litterman',[
 {k:'idea',q:R`You use the Black-Litterman method, but this month you have no opinion about any asset. Which risky portfolio does it recommend?`,
  o:[R`The market portfolio`,R`The same amount in each asset`,R`The portfolio with the least risk`,R`The assets with the best past returns`],
  why:R`<p>The method starts from the returns that would make the market portfolio exactly right. Views move you away from it. Without a view nothing moves, so you hold what the market holds. Equal amounts or least risk would themselves be opinions that differ from the market.</p>`},
 {k:'use',q:R`The market implies that A beats B by 1%. You say 4%, with a confidence of 50%. Risk aversion is 2.5, and the variance of A minus B is 0.03. How much of the portfolio do you add to A and take from B?`,
  o:[R`20%`,R`40%`,R`27%`,R`50%`],calc:'100*0.5*(0.04-0.01)/(2.5*0.03)',
  why:R`<p>The tilt is $\frac{c\,(q-P\Pi)}{\delta V}=\frac{0.5\cdot0.03}{2.5\cdot0.03}=0.2$. Only the surprise of 3% counts, since the market already contains 1%. Using the whole 4% gives 27%. Full confidence would give 40%, and leaving out the risk aversion gives 50%.</p>`},
 {k:'limit',q:R`Your views are in truth no better than coin tosses. You still feed them into Black-Litterman. What do you get, compared with the market portfolio?`,
  o:[R`Extra risk, and on average no extra return`,R`Extra return, because the method filters out bad views`,R`The market portfolio, because random views are ignored`,R`Positions as extreme as those of the plain optimiser`],
  why:R`<p>The method cannot tell a good view from a bad one. It moves part of the way towards whatever you say, so worthless views add risk that nobody pays for. What it does achieve is to keep the tilts moderate, unlike the plain optimiser. The damage is smaller, but there is no gain.</p>`}]);

Q.quiz('risk-parity',[
 {k:'idea',q:R`Half of your money is in shares with a volatility of 18%, half in bonds with 6%. The correlation is zero. What does risk parity change?`,
  o:[R`It moves money from the shares into the bonds`,R`It moves money from the bonds into the shares`,R`It changes nothing, since the money is split equally`,R`It replaces the bonds, since they add too little risk`],
  why:R`<p>The shares move three times as much as the bonds, so they cause nine tenths of the variance although they hold only half of the money. Equal risk needs less in the volatile asset and more in the calm one, here one quarter and three quarters. Equal money is not equal risk.</p>`},
 {k:'use',q:R`Half of the money is in shares with a volatility of 20%, half in bonds with 10%. The correlation is zero. Which share of the portfolio’s risk comes from the shares?`,
  o:[R`80%`,R`67%`,R`50%`,R`45%`],calc:'100*(0.5*20)**2/((0.5*20)**2+(0.5*10)**2)',
  why:R`<p>With zero correlation the contributions are proportional to $(w_i\sigma_i)^2$. That is $10^2=100$ for the shares and $5^2=25$ for the bonds, so $\frac{100}{125}=80\%$. Comparing the volatilities themselves gives 67%, which is wrong because variances add and volatilities do not.</p>`},
 {k:'limit',q:R`A risk parity fund has borrowed money to hold a large amount of bonds beside a small amount of shares. Which event hurts it most?`,
  o:[R`Interest rates jump, and bonds and shares fall together`,R`Shares fall sharply, and bonds rise as investors seek safety`,R`Shares rise sharply, and bonds fall by a small amount`,R`Interest rates fall, and shares move sideways for a year`],
  why:R`<p>The fund relies on bonds and shares not falling at the same time, and on cheap credit. A jump in interest rates breaks both: the large bond position loses, shares lose too, and the loan costs more. If shares alone fall, the bonds usually soften the blow. That is the case the method is built for.</p>`}]);

Q.quiz('kelly-criterion',[
 {k:'idea',q:R`A coin lands your way 60% of the time and pays even money. A player stakes everything on every toss, because this gives the highest expected amount. What will the player almost surely have after 100 tosses?`,
  o:[R`Nothing, because one lost toss ends the game`,R`The expected amount, because luck evens out`,R`More than any careful player, because of the edge`,R`The starting amount, because wins and losses cancel`],
  why:R`<p>One lost toss takes everything, and a run of 100 wins has a chance of $0.6^{100}$, which is practically zero. The expected amount is huge only because of that one incredible case. Kelly looks at the growth of a typical player, and for that the stake has to stay well below everything.</p>`},
 {k:'use',q:R`A bet pays 2 for every 1 staked and wins half of the time. When it loses, the stake is gone. What fraction of your money does Kelly stake?`,
  o:[R`25%`,R`50%`,R`0%`,R`75%`],calc:'100*(2*0.5-0.5)/2',
  why:R`<p>$f^*=\frac{bp-q}{b}=\frac{2\cdot0.5-0.5}{2}=0.25$. The value 0.5 is the edge, which still has to be divided by the odds. Zero would be right if the bet paid only even money, because then a fair coin would give no edge.</p>`},
 {k:'limit',q:R`For a repeated even-money bet the correct Kelly fraction is 10%. A player overrates the edge and stakes 25% each time. What happens in the long run?`,
  o:[R`The money shrinks, although every bet has an edge`,R`The money grows faster than at 10%, with larger swings`,R`The money grows a little more slowly than it would at 10%`,R`The money stays level, because gains and losses cancel out`],
  why:R`<p>Growth is highest at the Kelly fraction and is already near zero at twice that amount. At two and a half times Kelly it is negative: here about $-0.7\%$ per bet. Large losses need still larger gains to recover. Betting more does raise the average amount, but not the growth of a typical player.</p>`}]);

Q.quiz('sharpe-and-drawdown',[
 {k:'idea',q:R`A fund borrows at the cash rate and doubles all its positions. What happens to its average return above cash, its volatility and its Sharpe ratio?`,
  o:[R`Return and volatility double, the ratio stays the same`,R`Return and the ratio double, the volatility stays the same`,R`All three double, because every position is twice as large`,R`Return and volatility double, the ratio is cut in half`],
  why:R`<p>Every gain and every loss above cash is twice as large, so both the average and the volatility double. The Sharpe ratio divides one by the other, and the factor cancels. This is why it can compare funds with different amounts of borrowing. Drawdowns, however, become about twice as deep.</p>`},
 {k:'use',q:R`A strategy has a true yearly Sharpe ratio of 0.5. After about how many years do you expect its $t$-statistic to reach 2?`,
  o:[R`16 years`,R`4 years`,R`8 years`,R`1 year`],calc:'(2/0.5)**2',
  why:R`<p>The $t$-statistic is about $S\sqrt{\text{years}}$. From $0.5\sqrt{Y}=2$ follows $\sqrt Y=4$ and $Y=16$. The answer 4 forgets to square. Even a respectable strategy needs far longer than most track records before luck can be ruled out.</p>`},
 {k:'limit',q:R`A strategy with a Sharpe ratio of 1 falls 20% below its peak, deeper than ever before. Before the start, its model said that one track record in three contains a fall this deep. What does the fall tell you?`,
  o:[R`Little: such a fall was quite likely from the start`,R`That it is broken: its old worst fall was exceeded`,R`That it is due for a rebound: stakes should go up`,R`That its Sharpe ratio is below 1: good ones never fall so far`],
  why:R`<p>An event with a chance of one in three is no surprise, so it is weak evidence against the model. The worst fall so far must be exceeded sooner or later in any long history. Nor is a rebound due, since the model’s returns have no memory. Only a fall beyond what the model allows would be news.</p>`}]);

Q.quiz('performance-attribution',[
 {k:'idea',q:R`The benchmark gains 10%, but its energy sector loses 5%. A fund holds half as much energy as the benchmark, and exactly the same energy shares. What does energy contribute to the difference between fund and benchmark?`,
  o:[R`A gain from allocation`,R`A loss from allocation`,R`A gain from selection`,R`Nothing at all`],
  why:R`<p>The fund held less of a sector that did worse than the benchmark. That decision about weights is allocation, and here it added value, even though the energy shares it did hold lost money. Selection is zero, because the shares inside the sector were the same as in the benchmark.</p>`},
 {k:'use',q:R`A sector is 20% of the benchmark and 30% of your fund. The benchmark’s shares in it return 12%, yours 9%. The whole benchmark returns 7%. How large is the allocation effect of this sector?`,
  o:[R`0.5 points`,R`1.2 points`,R`0.2 points`,R`1.5 points`],calc:'(0.3-0.2)*(12-7)',
  why:R`<p>Allocation is extra weight times how much the sector beat the whole benchmark: $0.10\cdot(12-7)=0.5$ points. The answer 1.2 forgets to subtract the benchmark’s 7%. The answer 0.2 uses your own 9%, which belongs to selection. The answer 1.5 uses the full weight instead of the extra weight.</p>`},
 {k:'limit',q:R`Over three years a manager beat the benchmark by 2% a year with a tracking error of 5%. Attribution shows that all of it came from selection. Is this evidence of skill?`,
  o:[R`Hardly: luck alone gives such a result quite often`,R`Yes: attribution separates selection skill from luck`,R`Yes: selection can only be positive if picks were good`,R`No: real skill would have shown up under allocation`],
  why:R`<p>The standard error of the yearly average is $\frac{5\%}{\sqrt3}=2.9\%$, more than the 2% itself. A manager without skill would do this well about one time in four. Attribution says where the result arose, not why. A positive selection effect can be good judgement or good fortune.</p>`}]);

Q.quiz('value-at-risk',[
 {k:'idea',q:R`Portfolios A and B both have a one-day 99% VaR of 1 million. On days when the loss is larger than that, A loses 1.2 million on average and B loses 5 million. What follows?`,
  o:[R`B has the higher expected shortfall`,R`B exceeds its VaR on more days than A`,R`The VaR of B must have been calculated wrongly`,R`A and B carry the same risk, as their VaR is equal`],
  why:R`<p>VaR marks the point where the worst 1% of days begins. Both portfolios pass it equally often. How bad those days are is measured by the expected shortfall, the average loss beyond VaR, and it is four times larger for B. An equal VaR can hide very different disasters.</p>`},
 {k:'use',q:R`A portfolio has a one-day 99% VaR of 30,000 euros. Daily returns are independent and normal with mean zero. What is the VaR over 16 days?`,
  o:[R`120,000 euros`,R`480,000 euros`,R`30,000 euros`,R`7,500 euros`],calc:'30000*Math.sqrt(16)',
  why:R`<p>Variances of independent days add, so the volatility grows with the square root of time: $30{,}000\cdot\sqrt{16}=120{,}000$. Multiplying by 16 would mean that all sixteen days are equally bad at once. With clustered or fat-tailed returns the square root rule is only an approximation.</p>`},
 {k:'limit',q:R`A trader sells protection against an event with a chance of 0.5% over the period. If it happens, the loss is 50 million. The premium is small. What does the 99% VaR of this position show?`,
  o:[R`No loss at all, since the event lies beyond the 99% level`,R`A loss of 50 million, since this is the worst possible case`,R`A loss of 250,000, since this is the average cost of the event`,R`A loss of 25 million, since the event has half the 1% chance`],
  why:R`<p>With a probability of 99.5% nothing happens, so the 99% quantile is a day without a loss. The VaR is zero while the possible loss is enormous. A limit on VaR alone therefore invites such positions. The expected shortfall looks at the average of the worst 1% and would show 25 million.</p>`}]);

Q.quiz('extreme-values',[
 {k:'idea',q:R`You have ten years of daily returns and need the loss that is exceeded on one day in 5,000. What does extreme value theory do?`,
  o:[R`It fits a tail shape to the largest losses and extends it`,R`It takes the worst day so far as the limit for the future`,R`It fits a normal curve to all days and reads off the tail`,R`It removes the largest losses, since they distort the fit`],
  why:R`<p>Ten years hold only about 2,500 days, so the answer lies beyond the data. The theory says that losses above a high threshold follow one family of shapes. You fit that shape to them and continue it. The worst day so far is no limit, and a normal curve is shaped by the ordinary days in the middle.</p>`},
 {k:'use',q:R`Daily losses above 3% follow a generalised Pareto tail with shape $\xi=0.2$ and scale $\beta=0.8\%$. By how much does such a loss exceed 3% on average?`,
  o:[R`1.0%`,R`0.8%`,R`0.67%`,R`3.8%`],calc:'0.8/(1-0.2)',
  why:R`<p>The mean excess at the threshold is $\frac{\beta}{1-\xi}=\frac{0.8\%}{0.8}=1\%$. The answer 0.8% would be right for a thin tail with $\xi=0$. A positive shape makes the tail fatter and the average excess larger, so dividing by $1+\xi$, which gives 0.67%, goes the wrong way.</p>`},
 {k:'limit',q:R`A currency has been held at a fixed rate for ten years. A tail fit to these ten years says that a fall of 10% happens once in a thousand years. Why should you not rely on it?`,
  o:[R`The data contain nothing about days after the peg is dropped`,R`The threshold leaves out the calm days, which matter the most`,R`The theory is valid for shares and cannot be used for currencies`,R`The fit uses only large losses, so it always exaggerates the risk`],
  why:R`<p>The theorem assumes that all days come from one unchanging source. As long as the peg holds, the data show only small moves. The day it is given up belongs to another world, and no fit to the old one can see it. Stress tests are needed for such events. Leaving out calm days is the point of the method.</p>`}]);

Q.quiz('copulas',[
 {k:'idea',q:R`Two pairs of assets have the same correlation of 0.5, and every single asset has the same distribution. Can joint crashes be far more frequent in one pair than in the other?`,
  o:[R`Yes: correlation does not fix the pattern in the tails`,R`No: the correlation decides how often both crash together`,R`No: equal single distributions force an equal joint one`,R`Yes: but only when one of the assets is more volatile`],
  why:R`<p>The copula describes how assets move together, and many copulas share the same correlation. A Student t copula produces many more joint crashes than a Gaussian one. Knowing each asset alone plus one number for the pair is not enough. Volatility belongs to the single assets and has nothing to do with the copula.</p>`},
 {k:'use',q:R`When asset A has one of its worst 5% of days, asset B also has one of its worst 5% with a probability of 30%. On which share of all days do both happen?`,
  o:[R`1.5%`,R`0.25%`,R`30%`,R`6%`],calc:'100*0.05*0.3',
  why:R`<p>The joint probability is the chance for A times the chance for B given A: $0.05\cdot0.30=1.5\%$. Multiplying 5% by 5% gives 0.25%, which holds only for independent assets. Joint crashes are six times as frequent here. The 30% applies only to the bad days of A, not to all days.</p>`},
 {k:'limit',q:R`Two assets are linked by a Student t copula with 3 degrees of freedom and a correlation of zero. Are they independent?`,
  o:[R`No: they still crash together more often than by chance`,R`Yes: a correlation of zero is the same as independence`,R`Yes: in crashes at least, though not on ordinary days`,R`No: a crash in one of them comes with a rise in the other`],
  why:R`<p>In a t copula both assets share the same periods of large moves. Even without correlation, a wild day for one makes a wild day for the other more likely, in either direction. Zero correlation means independence for a joint normal distribution, but not in general. The dependence is strongest exactly in the tails.</p>`}]);

Q.quiz('credit-risk',[
 {k:'idea',q:R`A company’s assets are worth about as much as its debt, which is due in a year. The owners can make the assets much more volatile without changing their value today. Who gains?`,
  o:[R`The owners gain what the lenders lose`,R`The lenders gain what the owners lose`,R`Both gain, since larger profits are possible`,R`Nobody, since the assets are worth the same`],
  why:R`<p>The owners hold a call option on the assets. They keep the whole upside, and below the debt they simply walk away, so more volatility is worth something to them. Assets are unchanged in value and are shared by owners and lenders. What one side gains the other must lose.</p>`},
 {k:'use',q:R`A bond pays 3% a year more than a riskless one. The issuer’s default rate is 4% a year, and 60% of the amount is lost in a default. About how much of the 3% is left on average?`,
  o:[R`0.6% a year`,R`1.4% a year`,R`−1% a year`,R`2.4% a year`],calc:'3-4*0.6',
  why:R`<p>Defaults cost $4\%\cdot60\%=2.4\%$ a year on average, so $3\%-2.4\%=0.6\%$ remains as pay for the risk. Subtracting the full 4% ignores that part of the money comes back. Using the 40% that is recovered instead of the 60% that is lost gives 1.4%.</p>`},
 {k:'limit',q:R`A bank holds 2,000 equal loans whose borrowers all depend on the same economy. It expands to 20,000 loans of the same kind. What happens to the default rate in a one-in-a-thousand bad year?`,
  o:[R`It hardly changes, because the shared risk remains`,R`It falls to about a third, by the square root rule`,R`It falls to the average rate, because luck evens out`,R`It rises about tenfold, because the loans do as well`],
  why:R`<p>Two thousand loans have already averaged out the private bad luck of single borrowers. What makes a year terrible is a weak economy, which hits all of them at once. More loans of the same kind share that fate. The square root rule needs independent defaults, and these are not independent.</p>`}]);

Q.quiz('long-run-investing',[
 {k:'idea',q:R`You put a lump sum into a risky fund whose yearly returns are independent. You compare holding it for 1 year and for 30 years. What becomes more certain with time?`,
  o:[R`The average yearly return, but not the final amount`,R`The final amount, but not the average yearly return`,R`Both the average yearly return and the final amount`,R`Neither the average yearly return nor the final amount`],
  why:R`<p>Good and bad years balance out in the average, whose uncertainty falls like $\frac{\sigma}{\sqrt T}$. The final amount multiplies all the years together, and the spread of its logarithm grows like $\sigma\sqrt T$. You live on the final amount, so time by itself does not make the plan safe.</p>`},
 {k:'use',q:R`A fund charges 2% of the assets every year. You leave a lump sum in it for 30 years. Which part of your final amount goes to the costs, compared with a fund without costs?`,
  o:[R`About 45%`,R`About 2%`,R`About 60%`,R`About 81%`],calc:'100*(1-0.98**30)',
  why:R`<p>Each year 98% is left, so after thirty years the factor is $0.98^{30}\approx0.55$ and 45% is gone. Multiplying 2% by 30 gives 60%, which is too much because later charges fall on a smaller amount. The number does not depend on the return, since both funds earn the same before costs.</p>`},
 {k:'limit',q:R`A savings calculator that knows the average return correctly promises 400,000 on average after thirty years. How likely is a saver to end with at least that much?`,
  o:[R`Less than 50%, because a few lucky paths lift the average`,R`Exactly 50%, because the average lies in the middle`,R`More than 50%, because markets rise in most of the years`,R`Nearly 100%, because thirty years are enough to even out luck`],
  why:R`<p>Final amounts are lopsided: they cannot fall below zero, but a few become very large. These few pull the average above the middle outcome, so most savers end below it. A plan should show the middle and a bad case as well as the average.</p>`}]);
})();
