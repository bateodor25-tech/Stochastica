/* Quiz: Options. Three questions per chapter: idea, use, limit. o[0] is the right answer, the page shuffles. */
(function(){'use strict';const R=String.raw;

Q.quiz('forwards-and-arbitrage',[
{k:'idea',q:R`A share has a dividend yield of 6% and the interest rate is 2%. Its one-year forward price lies below today's price. What does this tell you?`,
o:[R`The share pays its owner more than the loan costs`,R`The market expects the price of the share to fall`,R`The forward is mispriced and leaves a free profit`,R`The sellers expect that the dividend will be cut`],
why:R`<p>The seller of a forward buys the share with borrowed money and holds it until delivery. The loan costs 2% and the dividends bring 6%, so the seller can deliver for less than today's price: $F=S\,e^{(r-q)T}$. No opinion about the future of the share enters this calculation.</p>`},
{k:'use',q:R`A share without dividends costs 80 dollars. You can borrow at 5% a year, compounded yearly. A bank offers to buy it from you in one year at a forward price of 86 dollars. Which riskless profit can you lock in for that date?`,
o:[R`2 dollars`,R`6 dollars`,R`4 dollars`,R`0 dollars`],
why:R`<p>Borrow 80, buy the share and sell it forward at 86. In one year you deliver the share, receive 86 and repay $80\times1.05=84$. The rest is 2 dollars, whatever the share does. The answer 6 forgets the interest, and 4 is the interest itself.</p>`,calc:'86-80*1.05'},
{k:'limit',q:R`The forward price of electricity for next winter is far above today's price plus interest. Why does nobody earn the difference with the usual trade of buying now and delivering later?`,
o:[R`Electricity cannot be bought now and stored cheaply`,R`Electricity has no market price before the winter`,R`Forward prices are always forecasts of the later price`,R`Forward contracts cannot be sold by private companies`],
why:R`<p>The forward formula comes from a trade: buy today, keep, deliver. If the good cannot be kept, the trade cannot be done and nothing ties the forward to today's price. For a share the same gap would vanish at once. That shows that forwards are not forecasts in general.</p>`}]);

Q.quiz('option-payoffs',[
{k:'idea',q:R`You sell a call on a share that you do not own, and you do nothing else until expiry. What is the worst that can happen to you?`,
o:[R`The loss has no limit if the share rises far enough`,R`The loss is at most the premium that you received`,R`The loss is largest if the share falls to zero`,R`There is no loss, since you may refuse to deliver`],
why:R`<p>The buyer has a right, and the seller has the obligation. If the share rises to any height, you must deliver it at the strike and buy it at the market price. A loss limited to the premium is the position of the buyer. If the share falls to zero, the call expires and you keep the premium.</p>`},
{k:'use',q:R`A share without dividends costs 50 dollars. A European call with strike 50 costs 7 dollars. The discount factor until expiry is 0.96. What does the European put with the same strike and expiry cost?`,
o:[R`5 dollars`,R`9 dollars`,R`7 dollars`,R`2 dollars`],
why:R`<p>Put-call parity says $C-P=S-KD$. So $P=7-50+50\times0.96=7-50+48=5$. The answer 9 has the wrong sign for the difference of 2. The answer 7 assumes that put and call cost the same at the money, which is true only without interest.</p>`,calc:'7-50+50*0.96'},
{k:'limit',q:R`Before an earnings report you buy a call and a put with the strike at the share price. The next day the share has moved by 4%, and both options together are worth less than you paid. What is the best explanation?`,
o:[R`The price you paid already contained a larger move`,R`The share moved in the wrong direction for the pair`,R`The gain of one option always equals the loss of the other`,R`The options react to the news only on the day of expiry`],
why:R`<p>Everybody knew that news was coming, so the implied volatility was high before the report and dropped after it. You gain only if the move is larger than the one already paid for. The direction does not matter for the pair, and the two options do not cancel, because one gains more than the other loses.</p>`}]);

Q.quiz('binomial-tree',[
{k:'idea',q:R`A share can take two prices tomorrow, and two traders agree on both. One gives a rise a probability of 90%, the other 30%. Both can trade the share and borrow freely. Which fair price do they compute for a call?`,
o:[R`The same price, since a copy of the call costs the same`,R`Different prices, since the optimist expects a higher payoff`,R`The same price, since both take the average of 90% and 30%`,R`Different prices, since each discounts at a different rate`],
why:R`<p>A mix of shares and cash pays exactly what the call pays, in both cases. This copy has one price today, and any other price for the call would be a free profit. The probability of a rise is not needed. It matters for the expected payoff, but not for the cost of the copy.</p>`},
{k:'use',q:R`A share at 100 will be at 125 or 85 in one year. The interest rate is 5%, added once a year. What is a European put with strike 95 worth?`,
o:[R`4.76`,R`5.00`,R`6.25`,R`9.52`],
why:R`<p>The risk-neutral probability of a rise is $(105-85)/(125-85)=0.5$. The put pays 10 after a fall, so it is worth $0.5\times10/1.05=4.76$. The answer 5.00 forgets to discount. The answer 6.25 uses a zero interest rate. The answer 9.52 discounts the full 10 and forgets the probability.</p>`,calc:'(1-(105-85)/(125-85))*(95-85)/1.05'},
{k:'limit',q:R`You price an option on a tree with 50 steps and again with 51 steps. The two values differ by several cents. What is a sensible next step?`,
o:[R`Average the two, since the error swings from step to step`,R`Take the second, since each added step reduces the error`,R`Take the first, since an even number of steps is exact`,R`Reject both, since a correct tree gives one fixed value`],
why:R`<p>The error of a tree falls roughly like $1/N$, but in a sawtooth: neighbouring step numbers often lie on opposite sides of the limit. One more step can make a single value worse. The average of two neighbours removes most of the swing. No finite tree is exact, whether the number is even or odd.</p>`}]);

Q.quiz('black-scholes',[
{k:'idea',q:R`The interest rate rises. The share price, the volatility and everything else in the Black-Scholes formula stay the same. What happens to a European call on a share without dividends?`,
o:[R`It rises, since the strike paid later costs less today`,R`It falls, since the later payoff is discounted more`,R`It stays the same, since the share price has not moved`,R`It falls, since shares grow more slowly at higher rates`],
why:R`<p>The call is a share received later minus a strike paid later. The value of the share today is its price and does not change. The value of the strike, $Ke^{-rT}$, falls. In the pricing world the share also grows faster when the rate rises, and this outweighs the stronger discounting of the payoff.</p>`},
{k:'use',q:R`A share costs 50 dollars and has a volatility of 30% a year. Estimate the price of a three-month call whose strike equals the forward price. Use the rule $0.4\,S\,\sigma\sqrt T$.`,
o:[R`About 3.0 dollars`,R`About 1.5 dollars`,R`About 6.0 dollars`,R`About 7.5 dollars`],
why:R`<p>Three months are $T=0.25$, so $\sqrt T=0.5$ and the price is about $0.4\times50\times0.3\times0.5=3$ dollars. The answer 1.5 uses $T$ instead of its square root. The answer 6.0 forgets the time, and 7.5 leaves out the factor 0.4.</p>`,calc:'0.4*50*0.3*Math.sqrt(0.25)'},
{k:'limit',q:R`For a call the formula gives $N(d_2)=40\%$. The share is expected to grow faster than the interest rate. A report says: “The chance of ending above the strike is 40%.” What is correct?`,
o:[R`The real chance is higher, since the real drift is higher`,R`The real chance is lower, since the formula ignores risk`,R`The report is right, since $N(d_2)$ counts real outcomes`,R`The real chance is $N(d_1)$, since the share itself is delivered`],
why:R`<p>$N(d_2)$ is the probability in the pricing world, where the share grows at the interest rate. With a higher real drift the share ends above the strike more often than that. $N(d_1)$ is also larger than $N(d_2)$, but it is the delta of the call and contains no real drift either.</p>`}]);

Q.quiz('black-scholes-greeks',[
{k:'idea',q:R`You own an at-the-money call and have sold delta shares against it. Every quiet day costs you some time value. What do you get in exchange?`,
o:[R`A gain from large moves in either direction`,R`A gain from a rise of the share, but not from a fall`,R`A gain on each day when the share does not move`,R`A gain whenever the implied volatility goes down`],
why:R`<p>The shares you sold cancel the slope, and the bend of the call remains. A bend upwards gains from every large move, up or down. Theta is the rent for this gamma. Days without a move are the days on which you only pay rent, and a fall in implied volatility hurts the owner of an option.</p>`},
{k:'use',q:R`A call has a delta of 0.50 and a gamma of 0.04. The share rises by 5 dollars at once, and nothing else changes. By how much does the call gain, using both numbers?`,
o:[R`About 3.0 dollars`,R`About 2.5 dollars`,R`About 3.5 dollars`,R`About 2.6 dollars`],
why:R`<p>Delta gives $0.50\times5=2.5$ and gamma adds $\frac12\times0.04\times5^2=0.5$, together 3.0 dollars. The answer 2.5 stops after delta. The answer 3.5 forgets the one half in front of gamma, and 2.6 forgets to square the move.</p>`,calc:'0.5*5+0.5*0.04*5**2'},
{k:'limit',q:R`Overnight a share falls by 25% and its implied volatility doubles. You want a reliable figure for the change in value of your option book. What do you do?`,
o:[R`Price every option again with the new inputs`,R`Multiply last night's delta by the fall of the share`,R`Add last night's gamma term, which makes delta exact`,R`Add last night's vega term, since only it has changed`],
why:R`<p>The Greeks describe small changes around the old price and the old volatility. After a move of this size the Greeks themselves have changed completely, and price and volatility moved together. Adding gamma and vega terms improves the estimate, but it can still miss by a wide margin. Only a full new valuation is reliable.</p>`}]);

Q.quiz('delta-hedging',[
{k:'idea',q:R`You own a call and have sold delta shares against it, so that you are neutral. Now the share rises. What must you do to be neutral again?`,
o:[R`Sell more shares, since the delta of the call has risen`,R`Buy back shares, since the delta of the call has fallen`,R`Buy back shares, since the short position is losing money`,R`Do nothing, since a neutral position stays neutral`],
why:R`<p>When the share rises, the delta of a call grows, so your call now behaves like more shares than you have sold. You sell some more, at the higher price. After a fall you buy back, at the lower price. The owner of an option hedges by selling high and buying low, and pays for this with time value.</p>`},
{k:'use',q:R`With 20 evenly spaced hedging trades the result of a hedged option has a standard deviation of 0.60 dollars. There are no trading costs. How many trades bring it down to 0.15 dollars?`,
o:[R`320`,R`80`,R`40`,R`1,280`],
why:R`<p>The hedging error falls like one over the square root of the number of trades. To divide it by 4 you need $4^2=16$ times as many trades: $16\times20=320$. The answer 80 assumes that four times the trades give a quarter of the error. They give only half of it.</p>`,calc:'20*(0.6/0.15)**2'},
{k:'limit',q:R`You sold an option at an implied volatility of 22% and hedged it very often, without costs. Over its life the share realised 20%, with no jumps. You still lost money. How is that possible?`,
o:[R`The wild days came while gamma was large`,R`The wild days came while gamma was small`,R`The share ended the period above the strike`,R`The share had a negative drift all the time`],
why:R`<p>The profit adds up the difference of the variances day by day, and each day counts with its gamma. If the share was wild near the strike shortly before expiry and calm when it was far away, the bad days weigh more than the good ones. Drift and final price do not matter, since the hedge removes them.</p>`}]);

Q.quiz('monte-carlo-pricing',[
{k:'idea',q:R`You price an option on one share and an option on a basket of 30 shares, each with 100,000 simulated futures. The discounted payoffs happen to have the same standard deviation. How do the error bars compare?`,
o:[R`They are equal, since the number of shares does not matter`,R`The one of the basket is wider by a factor of 30`,R`The one of the basket is wider by a factor of $\sqrt{30}$`,R`The one of the basket is narrower, since risks average out`],
why:R`<p>The error bar is $1.96\,s/\sqrt N$. It contains only the standard deviation $s$ of the payoffs and the number $N$ of simulated futures, and both are equal here. This is why simulation wins in many dimensions. Averaging of risks would show up in $s$, and $s$ is the same.</p>`},
{k:'use',q:R`The discounted payoffs in a simulation have a standard deviation of 20 dollars. You simulate 10,000 independent paths. How wide is the 95% error bar, to each side of the estimate?`,
o:[R`About 0.39 dollars`,R`About 0.20 dollars`,R`About 0.004 dollars`,R`About 39 dollars`],
why:R`<p>The standard error is $20/\sqrt{10{,}000}=0.20$, and the 95% bar is $1.96$ times that, about 0.39 dollars. The answer 0.20 is one standard error, which covers only about 68%. The answer 0.004 divides by the number of paths instead of its root. The answer 39 describes single payoffs, not their average.</p>`,calc:'1.96*20/Math.sqrt(10000)'},
{k:'limit',q:R`A simulation with many millions of paths gives a price of 8.20 with an error bar of 0.01. The option trades actively at 9.00. The program has no mistakes. What is the most likely reason?`,
o:[R`The error bar does not cover a wrong model or volatility`,R`The number of paths is too small, more would lead to 9.00`,R`The market is wrong, since the error bar is so narrow`,R`The market uses real growth rates, the simulation does not`],
why:R`<p>The bar measures random noise only. If the volatility or the model is wrong, more paths lead to a more precise wrong answer. The gap of 0.80 is 80 times the error bar, so it is not noise. Market prices of options do not contain the real growth rate, because the option can be hedged.</p>`}]);

Q.quiz('volatility-smile',[
{k:'idea',q:R`An index put with a strike 20% below the market has an implied volatility of 30%. Options at the money show 18%. You price the put by Black-Scholes with 18%. How does the result compare with its market price?`,
o:[R`It is lower, since the formula makes crashes too rare`,R`It is higher, since the formula makes crashes too likely`,R`It is equal, since an index has only one volatility`,R`It is higher, since a low strike means a low price`],
why:R`<p>An option price rises with volatility, so 18% gives less than 30%, and 30% is the number that reproduces the market. The market gives large falls more weight than one bell curve does. The index does move with one volatility at a time, but the implied volatility is a price tag, and each strike has its own.</p>`},
{k:'use',q:R`At-the-money implied volatility is 17% for one year and 25% for two years. Which volatility is implied for the second year alone?`,
o:[R`31%`,R`33%`,R`21%`,R`25%`],
why:R`<p>Variances add up over time, not volatilities: $2\times0.25^2-0.17^2=0.125-0.0289=0.0961$, and the root is $31\%$. The answer 33% does the same with volatilities, $2\times25-17$. The answer 21% is the average of the two numbers, but the second year must lie above 25% to pull the total up.</p>`,calc:'100*Math.sqrt(2*0.25**2-0.17**2)'},
{k:'limit',q:R`A trader sees that index puts with low strikes have a higher implied volatility than options at the money. The trader calls them overpriced and sells them. What is missing in this argument?`,
o:[R`The higher price may be fair pay for the risk of a crash`,R`The higher volatility means that these puts are cheap`,R`The puts with low strikes have no value before a crash`,R`The implied volatility has no effect on the price of a put`],
why:R`<p>Different implied volatilities show that the Black-Scholes model is wrong, not that the prices are. Low-strike puts pay in a crash, which the bell curve almost rules out. They may be fair, cheap or dear compared with the true risk. Selling them earns money in most months, and that proves nothing.</p>`}]);

Q.quiz('variance-swaps',[
{k:'idea',q:R`You want to earn from movement in a share, whatever its direction. Why buy a whole row of options with many strikes instead of one call and one put at today's price?`,
o:[R`The row still gains from movement after the share has moved away`,R`The row costs nothing at the start, since the options cancel out`,R`The row gains even in a month in which the share does not move`,R`The row gains more from a rise of the share than from a fall`],
why:R`<p>A single option has gamma only near its strike. Once the share has left this region, later movement brings almost nothing. A row of strikes with the right amounts has the same sensitivity everywhere. It is not free, and it loses its premium if the share stands still.</p>`},
{k:'use',q:R`A variance swap has a strike of 625 variance points. Half of its life is over, with a realised variance of 900 points. For the second half the fair strike today is 400. The interest rate is zero. What is it worth to the buyer?`,
o:[R`25 points`,R`275 points`,R`0 points`,R`$-225$ points`],
why:R`<p>The expected total is $\frac12\cdot900+\frac12\cdot400=650$, so the value is $650-625=25$ points. The answer 0 averages the volatilities, 30% and 20%, to 25% and squares that. The answer 275 ignores the second half, and $-225$ ignores the first.</p>`,calc:'0.5*900+0.5*400-625'},
{k:'limit',q:R`The VIX stands at 22. A commentator says: “So the best forecast for the volatility of the next 30 days is 22%.” Why is this usually too high?`,
o:[R`The VIX also contains a premium for bearing risk`,R`The VIX measures the volatility of the last 30 days`,R`The VIX counts only the days on which prices fall`,R`The VIX is a volatility per month and not per year`],
why:R`<p>The VIX is computed from option prices, so it is a price. Buyers of options pay more than the expected movement, because options help most in bad times. The realised volatility is therefore lower than the VIX in most months. It looks ahead and not back, and it is quoted per year.</p>`}]);

Q.quiz('stochastic-volatility',[
{k:'idea',q:R`In a Heston model you change the correlation between share and variance from zero to a strongly negative number. The average variance stays the same. What happens to out-of-the-money options?`,
o:[R`Puts with low strikes get dearer, calls with high strikes cheaper`,R`Puts with low strikes get cheaper, calls with high strikes dearer`,R`Both get dearer, since the volatility is now more random`,R`Neither changes, since the average variance is the same`],
why:R`<p>With a negative correlation the volatility rises when the share falls, so falls grow into large falls. When the share rises, volatility drops and large rises become rare. The left tail gets fatter and the right tail thinner. The randomness of the volatility itself is set by $\xi$, which has not changed.</p>`},
{k:'use',q:R`In a Heston model $\kappa=2$ and the long-run variance is $\theta=0.04$. What is the largest $\xi$ for which the variance never reaches zero, by the Feller condition $2\kappa\theta\ge\xi^2$?`,
o:[R`0.40`,R`0.16`,R`0.28`,R`0.80`],
why:R`<p>$2\kappa\theta=2\times2\times0.04=0.16$, and $\xi$ is the square root, $0.40$. The answer 0.16 forgets the root. The answer 0.28 forgets the factor 2. The answer 0.80 puts in the volatility of 20% instead of the variance of 0.04 and forgets the root.</p>`,calc:'Math.sqrt(2*2*0.04)'},
{k:'limit',q:R`Every morning a desk fits the Heston model to the same options. The option prices hardly change from day to day, but the fitted $\kappa$ and $\xi$ jump around. What is the best explanation?`,
o:[R`Many pairs of $\kappa$ and $\xi$ give almost the same smile`,R`The market changes its long-term opinion every day`,R`The two parameters have no influence on option prices`,R`The model was fitted to past prices of the share`],
why:R`<p>A wilder variance that returns faster gives nearly the same smile as a calmer one that returns slowly. The fit therefore has a long flat valley, and tiny changes in the prices move the best point far along it. Each parameter alone does affect the prices. Only their joint effect is well measured.</p>`}]);

Q.quiz('exotic-options',[
{k:'idea',q:R`You own a knock-in call and a knock-out call with the same strike, expiry and barrier. Neither pays anything when it dies. What do you own in total?`,
o:[R`One plain call, whatever path the share takes`,R`One plain call, but only if the barrier is touched`,R`Two plain calls, if the barrier is never touched`,R`Nothing, since the two contracts cancel each other`],
why:R`<p>If the barrier is touched, the knock-in call comes alive and the knock-out call dies. If it is never touched, it is the other way round. In both cases exactly one of the two is alive at the end and pays what a plain call pays. So the two prices must add up to the price of the plain call.</p>`},
{k:'use',q:R`A share has a volatility of 30%. An option pays on the geometric average of its price, taken continuously from today to expiry. Which volatility belongs into the formula for this average?`,
o:[R`About 17.3%`,R`About 10.0%`,R`About 15.0%`,R`About 30.0%`],
why:R`<p>The average over the whole life has the volatility $\sigma/\sqrt3=30\%/1.732=17.3\%$. Early moves affect almost the whole average and late moves almost nothing, which gives one third of the variance. The answer 10% divides the volatility by 3 instead of the variance, and 15% guesses one half.</p>`,calc:'30/Math.sqrt(3)'},
{k:'limit',q:R`Two models reproduce the market prices of all plain calls and puts exactly. For the same barrier option they give clearly different prices. How is that possible?`,
o:[R`Plain options fix each date, but not the path between dates`,R`Plain options fix the path, but not the price at each date`,R`One of the models must break the rule of no free profit`,R`One of the models must have been programmed with a mistake`],
why:R`<p>Prices of plain options for all strikes and expiries fix the distribution of the share at every single date. A barrier option depends on the way between the dates, and many different ways lead to the same distributions. Both models can be free of errors and of arbitrage and still disagree about the barrier.</p>`}]);

Q.quiz('finite-differences',[
{k:'idea',q:R`An explicit solver for the Black-Scholes equation uses a time step that is slightly too long. The first absurd numbers appear at the highest share prices on the grid. Why there?`,
o:[R`The random moves are largest there, measured in grid steps`,R`The payoff of the option has its corner at these prices`,R`The computer rounds large numbers less exactly than small ones`,R`The option prices are largest there and grow by themselves`],
why:R`<p>The volatility is a percentage, so at node $j$ a random move covers about $\sigma j\sqrt{\Delta t}$ grid steps, and this is largest at the top. There the explicit step first gets a negative weight, and errors grow instead of fading. The corner lies at the strike, and rounding only supplies the tiny error that is then multiplied.</p>`},
{k:'use',q:R`An explicit scheme is stable if $\Delta t\le\frac{1}{\sigma^2j^2}$ at every node $j$ (ignore interest). The highest node is $j=100$, the volatility is 20%, and the option runs for half a year. How many time steps are needed at least?`,
o:[R`200`,R`400`,R`1,000`,R`10`],
why:R`<p>$\sigma^2j^2=0.04\times10{,}000=400$, so a step may last at most $1/400$ of a year. Half a year needs $0.5\times400=200$ steps. The answer 400 is for a full year. The answer 1,000 forgets to square the volatility, and 10 squares nothing at all.</p>`,calc:'0.5*0.2**2*100**2'},
{k:'limit',q:R`A Crank-Nicolson solver with long time steps gives a reasonable option price, but the gamma shows wiggles around the strike. What is the usual cure?`,
o:[R`Begin with a few implicit steps`,R`Begin with a few explicit steps`,R`Use fewer and longer time steps`,R`Add price nodes far from the strike`],
why:R`<p>The corner of the payoff puts a sawtooth on the grid. With long steps Crank-Nicolson only flips its sign and hardly shrinks it. Implicit steps damp it strongly, so a few of them at the start remove it. Explicit steps of this length would make it explode, and still longer steps would make it last longer.</p>`}]);

Q.quiz('rate-options',[
{k:'idea',q:R`A company has a floating-rate loan. It can buy a cap at 4%, or enter a swap in which it pays 4% fixed. Afterwards the floating rate falls to 1%. Which interest does it pay, leaving the premium aside?`,
o:[R`With the cap 1%, with the swap 4%`,R`With the cap 4%, with the swap 1%`,R`With the cap 1%, with the swap 1%`,R`With the cap 4%, with the swap 4%`],
why:R`<p>A cap is a right: it pays when the rate is above 4% and is left unused when the rate falls, so the company enjoys the 1%. A swap is an obligation in both directions. The company receives the floating 1%, pays 4%, and ends at 4%. This difference is what the premium of the cap buys.</p>`},
{k:'use',q:R`A cap costs 320 thousand dollars. A swap that pays the same fixed rate on the same dates is worth $-80$ thousand dollars to the payer. What does the floor with the same strike and dates cost?`,
o:[R`400 thousand dollars`,R`240 thousand dollars`,R`320 thousand dollars`,R`80 thousand dollars`],
why:R`<p>Parity says cap minus floor equals payer swap. So the floor is $320-(-80)=400$ thousand dollars. A negative payer swap means that the strike lies above the forward rates, and then the floor is worth more than the cap. The answer 240 has the sign the wrong way round.</p>`,calc:'320-(-80)'},
{k:'limit',q:R`The forward rate for next year is $-0.3\%$. A program prices a floor with a strike of 0% using Black's lognormal formula, without any shift. What happens?`,
o:[R`It fails, since a lognormal rate cannot be negative`,R`It works, since the formula needs only a volatility`,R`It works, if the volatility is made negative as well`,R`It fails, since a floor has no value at negative rates`],
why:R`<p>Black's formula contains $\ln(F/K)$ and assumes that the rate always stays positive, so a negative forward has no place in it. Markets then use the normal model or a shifted lognormal one. The floor itself is valuable here, because it pays exactly when the rate lies below its strike.</p>`}]);
})();
