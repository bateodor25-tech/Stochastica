/* Quiz: Stochastic processes. Three questions per chapter: idea, use, limit. o[0] is the right answer, the page shuffles. */
(function(){'use strict';const R=String.raw;

Q.quiz('random-walk',[
{k:'idea',q:R`One hour of fair coin steps is simulated twice: with 1,000 steps of size $1/\sqrt{1000}$ and with 4,000 steps of size $1/\sqrt{4000}$. What changes in the second version?`,
o:[R`The path gets longer, the spread of the end point stays`,R`The path stays as long, the spread of the end point doubles`,R`Both the path length and the spread of the end point double`,R`The path gets longer, the end point settles closer to zero`],
why:R`<p>The variance of the end point is the number of steps times the squared step size, which is 1 in both versions. The path length is the number of steps times the step size, so it grows like $\sqrt n$ and doubles here. Smaller steps do not calm the end point, because there are more of them.</p>`},
{k:'use',q:R`A price follows a Brownian motion without drift. The probability that it ends the month above a certain level, higher than today's price, is 12%. How likely is it to touch this level at some moment during the month?`,
o:[R`24%`,R`12%`,R`6%`,R`56%`],
why:R`<p>By the reflection principle, touching a level is twice as likely as ending above it: $2\times12\%=24\%$. After the first touch the price is as likely to end above the level as below it. Answering 12% forgets all the paths that touched the level and came back.</p>`,calc:'2*12'},
{k:'limit',q:R`The monthly returns of a property fund are smoothed, so neighbouring months are positively correlated. Someone multiplies the monthly volatility by $\sqrt{12}$ to get the yearly one. What is wrong with the result?`,
o:[R`It is too low, because the moves tend to add up`,R`It is too high, because the moves tend to cancel`,R`Nothing, because correlation only changes the mean`,R`Nothing, because the rule holds for all returns`],
why:R`<p>The square-root rule needs uncorrelated returns. With positive correlation a bad month is often followed by another one, so the variance of the sum is larger than the sum of the variances. The rule then makes the fund look safer than it is. Moves would cancel only with negative correlation.</p>`}]);

Q.quiz('martingales',[
{k:'idea',q:R`A player bets on a fair coin with a system that ends 95% of all evenings with a gain. Stakes and playing time are limited. What is the average result per evening?`,
o:[R`Zero, so the rare losses must be large`,R`Positive, since most evenings bring a gain`,R`Negative, since the rare losses are large`,R`Unknown, since it depends on the system`],
why:R`<p>With limited stakes and time, every system on a fair game has an average result of zero. If 95% of the evenings bring a gain, the other 5% must cost as much as all these gains together. A system changes the shape of the results and never their average.</p>`},
{k:'use',q:R`You have 30 dollars and bet 1 dollar per round on a fair coin. You stop when you own 50 dollars or nothing. How likely are you to reach 50 dollars?`,
o:[R`60%`,R`40%`,R`50%`,R`67%`],
why:R`<p>The average must stay at 30. If $p$ is the chance of reaching 50, then $50p+0\,(1-p)=30$, so $p=30/50=60\%$. The answer 40% is the chance of ruin. The answer 50% would need a goal as far away as the ruin, but here you can lose 30 and win only 20.</p>`,calc:'100*30/50'},
{k:'limit',q:R`In a fair coin game someone plans to stop as soon as they are ahead by 1, however long it takes. This moment comes with probability 1. Why does this not contradict the theorem that no system beats a fair game?`,
o:[R`Before that moment the losses have no limit`,R`The moment of stopping uses future information`,R`The game is no longer fair once they are ahead`,R`The gain of 1 is too small to count as a win`],
why:R`<p>The theorem needs a limit: on the time, on the losses, or on the average waiting time. This plan has none of them. The waiting time has an infinite mean and the debt on the way can be arbitrarily large. The stopping rule itself is allowed, since it looks only at the past.</p>`}]);

Q.quiz('stochastic-integral',[
{k:'idea',q:R`A price moves like a Brownian motion. At every moment you hold as many units as the price has risen since the start (negative if it has fallen). At the end the price is exactly where it began. What is your result?`,
o:[R`A loss, since you bought after rises and sold after falls`,R`Zero, since the price is back where it started`,R`A gain, since the position followed every trend`,R`Zero, since the price is a fair game`],
why:R`<p>The profit is $\frac12W_T^2-\frac12T$. With $W_T=0$ this is $-\frac12T$, a loss for certain. You always added units after a rise and gave them up after a fall, and each round trip cost a little. A fair game has a zero average over all paths, and this is one particular kind of path.</p>`},
{k:'use',q:R`On a standard Brownian motion (variance 1 per year) you hold 2 units for four years and then 3 units for one year. What is the standard deviation of your total profit?`,
o:[R`5`,R`7`,R`11`,R`25`],
why:R`<p>By the isometry the variance is the sum of squared position times time: $2^2\cdot4+3^2\cdot1=25$, so the standard deviation is $5$. The answer 7 adds the two standard deviations 4 and 3, which is wrong for independent moves. The answer 25 is the variance.</p>`,calc:'Math.sqrt(4*4+9*1)'},
{k:'limit',q:R`A backtest on pure noise holds, in each step, as many units as the price at the end of that same step, and is credited with the move of this step. What does it report?`,
o:[R`A steady profit, which more trades do not remove`,R`A profit by luck, which more trades would remove`,R`No profit on average, since noise has no trend`,R`A steady loss, since the signal comes too late`],
why:R`<p>The position already contains the move that it earns, so every step adds its own square on average. These squares add up to the elapsed time, whatever the number of steps. The report shows a steady profit where none exists. Finer trading does not help, because looking ahead is an error of timing and not of precision.</p>`}]);

Q.quiz('ito-lemma',[
{k:'idea',q:R`A quantity moves like a Brownian motion without drift. The value of your contract is a smooth curve in this quantity that bends upwards everywhere, like a square. What happens to the average value of the contract over time?`,
o:[R`It rises, since up-moves gain more than down-moves lose`,R`It stays the same, since the quantity itself has no drift`,R`It falls, since random moves always act as a drag on value`,R`It rises, but only on paths where the quantity ends higher`],
why:R`<p>On a curve that bends upwards, a step up gains more than an equal step down loses. This small surplus adds up to $\frac12f''\,dt$ per moment, the extra term in Itô's lemma. The ordinary chain rule misses it and would say that the average stays put.</p>`},
{k:'use',q:R`A quantity follows $dX=2\,dt+3\,dW$. At this moment $X=5$. What is the drift of $X^2$, that is, the number in front of $dt$ in $d(X^2)$?`,
o:[R`29`,R`20`,R`23`,R`24.5`],
why:R`<p>Itô's lemma gives the drift $2X\cdot2+\frac12\cdot2\cdot3^2=20+9=29$. The answer 20 is the ordinary chain rule without the second term. The answer 23 forgets to square the 3, and 24.5 forgets that the second derivative of $X^2$ is 2.</p>`,calc:'2*5*2+0.5*2*3**2'},
{k:'limit',q:R`You want to apply Itô's lemma directly to $\max(X-100,\,0)$, where $X$ is a Brownian motion. Which property of this function stands in the way?`,
o:[R`It has a corner at 100`,R`It is never negative`,R`It has no upper limit`,R`It does not depend on time`],
why:R`<p>The lemma needs two continuous derivatives. At 100 the slope jumps from 0 to 1, so there is no second derivative, and an extra term appears for the time spent near 100. The other three properties are harmless: $X^2$ is also never negative, unlimited and free of time, and the lemma works for it.</p>`}]);

Q.quiz('geometric-brownian-motion',[
{k:'idea',q:R`A share follows a geometric Brownian motion. After 20 years the average over all possible outcomes is far above today's price, yet the chance of having lost money is more than one half. How do the two fit together?`,
o:[R`A few very large gains lift the average`,R`The drift becomes weaker as years pass`,R`Some prices have fallen below zero`,R`Trading costs reduce the typical result`],
why:R`<p>The distribution of the final price is lopsided: a loss is limited to the money invested, a gain has no ceiling. A small number of huge gains pulls the average up, while the median falls behind it by $\frac12\sigma^2$ per year. The model has no costs, a constant drift, and its price never falls below zero.</p>`},
{k:'use',q:R`The daily log returns of a share, averaged and scaled to one year, give 3%. The volatility is 40% a year. What is the estimate of the drift $\mu$ in $dS=\mu S\,dt+\sigma S\,dW$?`,
o:[R`11%`,R`3%`,R`19%`,R`$-5\%$`],
why:R`<p>Average log returns estimate $\mu-\frac12\sigma^2$, the growth of the median. So $\mu=3\%+\frac12\cdot0.40^2=3\%+8\%=11\%$. Taking 3% as the drift subtracts the drag twice in a simulation. The answer 19% forgets the one half, and $-5\%$ has the wrong sign.</p>`,calc:'3+100*0.5*0.4**2'},
{k:'limit',q:R`You have ten years of prices of one share and replace daily data by minute data from the same ten years. The model is geometric Brownian motion. Which estimates become more precise?`,
o:[R`The volatility, but not the drift`,R`The drift, but not the volatility`,R`Both the volatility and the drift`,R`Neither the volatility nor the drift`],
why:R`<p>The error of the volatility shrinks with the number of observations, so finer data help. The error of the drift is about $\sigma/\sqrt T$ and depends only on the number of years $T$. The sum of all log returns is the last log price minus the first, whatever happens in between, so minute data add nothing.</p>`}]);

Q.quiz('ito-and-siegel',[
{k:'idea',q:R`The euro is expected to gain value, measured in dollars. Can the dollar at the same time be expected to gain value, measured in euros?`,
o:[R`Yes, if the exchange rate is volatile enough`,R`Yes, but only if a free profit exists`,R`No, a gain of one is a loss of the other`,R`No, the two expected changes add up to zero`],
why:R`<p>The inverse rate has drift $\sigma^2-\mu$, which is positive as soon as $\sigma^2>\mu$. In every single outcome one currency gains and the other loses, but averages do not follow this rule, because $1/S$ is a curve. There is no free profit: each average is counted in a different currency.</p>`},
{k:'use',q:R`A currency follows $dS=\mu S\,dt+\sigma S\,dW$ with $\mu=5\%$ and $\sigma=40\%$. What is the drift of $1/S$?`,
o:[R`11%`,R`3%`,R`21%`,R`$-5\%$`],
why:R`<p>Itô's lemma gives the drift $\sigma^2-\mu=16\%-5\%=11\%$. The answer $-5\%$ only turns the sign around and ignores the bend of $1/S$. The answer 3% uses $\frac12\sigma^2$, but the second derivative of $1/S$ contains a 2 that cancels the one half.</p>`,calc:'100*(0.4**2-0.05)'},
{k:'limit',q:R`A forecast says 1.25 dollars per euro in one year, and the future rate is uncertain. Someone turns it into $1/1.25=0.80$ euros per dollar. For which kind of forecast is this conversion correct?`,
o:[R`For the median of the future rate`,R`For the average of the future rate`,R`For any forecast, if it is unbiased`,R`For none, whatever the number means`],
why:R`<p>Taking the reciprocal only reverses the order of the outcomes, so the middle one stays in the middle and the median can be inverted. The average cannot: the average of $1/S$ is larger than one over the average of $S$. An unbiased forecast is an average, so it has the same problem.</p>`}]);

Q.quiz('mean-reversion',[
{k:'idea',q:R`A price spread follows an Ornstein-Uhlenbeck process and stands far above its long-run level. What can you say about the coming weeks?`,
o:[R`It is expected to fall, but may rise further first`,R`It will fall for sure, since the pull is strong there`,R`It is as likely to rise as to fall, as in a random walk`,R`It is expected to fall by the same amount every week`],
why:R`<p>The pull makes the expected path move towards the level, and the noise can still push the spread further away for a while. The expected fall is not the same every week: the pull is proportional to the distance, so a fixed fraction of the remaining gap closes per unit of time.</p>`},
{k:'use',q:R`An interest rate is 9%. It reverts to a long-run level of 3% with a half-life of 2 years. Which rate do you expect in 6 years?`,
o:[R`3.75%`,R`3.00%`,R`4.50%`,R`1.13%`],
why:R`<p>The gap is $9\%-3\%=6\%$. Six years are three half-lives, so $6\%/2^3=0.75\%$ of the gap is left, and the expected rate is $3.75\%$. The answer 1.13% halves the rate itself instead of the gap. The answer 3% assumes that the gap closes completely, which never happens in expectation.</p>`,calc:'3+6/2**3'},
{k:'limit',q:R`You estimate the speed of mean reversion for one pair of shares from a single year of daily data. Which error should you expect on average?`,
o:[R`The estimated pull is too strong`,R`The estimated pull is too weak`,R`None, since daily data are plentiful`,R`None, since errors cancel on average`],
why:R`<p>In a short sample the estimated level sits in the middle of the observed path, so the path seems to return to it more eagerly than it does. The bias of the speed is about $4/T$ with $T$ in years, which is large for one year. More data per day do not help, only a longer history does.</p>`}]);

Q.quiz('jump-diffusion',[
{k:'idea',q:R`You sold an option and adjust your share hedge every second. Bad news arrives and the share drops from 100 to 85 in one jump. Why did the hedge not protect you?`,
o:[R`You could not trade at the prices in between`,R`You should have adjusted even more frequently`,R`You had not included the drift of the share`,R`You had set the ordinary volatility too low`],
why:R`<p>A hedge with shares works for small moves, one after the other. A jump skips all prices from 100 to 85, so there is no moment at which the hedge could follow. Trading every millisecond would not change this, and neither the drift nor a different ordinary volatility removes the gap.</p>`},
{k:'use',q:R`A share has 5 jumps a year on average. Each log jump has mean $-2\%$ and standard deviation 4%, all independent. What is the standard deviation of the yearly sum of the jumps?`,
o:[R`About 10%`,R`About 9%`,R`About 4.5%`,R`About 20%`],
why:R`<p>The variance is the rate times the mean of the squared jump: $5\,(2^2+4^2)=100$ in squared percent, so the standard deviation is $10\%$. The answer 9% uses only $5\cdot4^2=80$. It forgets that the number of jumps is random too, which makes the mean jump add to the risk.</p>`,calc:'Math.sqrt(5*(2**2+4**2))'},
{k:'limit',q:R`In Merton's model jumps arrive as a Poisson process with a constant rate. A crash has just happened. What does the model say about another crash next week, and what is seen in real markets?`,
o:[R`It is as likely as before, but real shocks come in clusters`,R`It is less likely than before, but real shocks come in clusters`,R`It is more likely than before, but real shocks are independent`,R`It is less likely than before, and real shocks behave the same`],
why:R`<p>A Poisson process has no memory: the chance for next week does not depend on what has just happened. Real shocks often follow each other, and volatility stays high after a crash. The model therefore understates the risk right after a jump. It would be a mistake to think that a crash has now been used up.</p>`}]);

Q.quiz('volatility-clustering',[
{k:'idea',q:R`A share usually moves by about 1% a day. Today it fell by 6%. What does a GARCH model say about tomorrow?`,
o:[R`A larger move than usual, direction unknown`,R`A rise, since prices return to normal`,R`A further fall, since falls come in waves`,R`A smaller move than usual, as calm returns`],
why:R`<p>In a GARCH model the size of the next move is predictable and its direction is not. Today's large return raises the variance for tomorrow, so a larger move is likely, up or down. What comes in waves is the size of the moves. Calm does return, but gradually and over many days.</p>`},
{k:'use',q:R`A model says $\sigma_t^2=0.55+0.1\,r_{t-1}^2+0.8\,\sigma_{t-1}^2$ with returns in percent. Yesterday the volatility was 2% and the return $-5\%$. What is today's volatility?`,
o:[R`2.50%`,R`6.25%`,R`2.65%`,R`1.12%`],
why:R`<p>$\sigma^2=0.55+0.1\cdot25+0.8\cdot4=6.25$, and the volatility is the square root, $2.5\%$. The answer 6.25% is the variance. The answer 2.65% puts 5 and 2 into the formula without squaring them. The answer 1.12% subtracts the squared return because the return was negative, but a square is always positive.</p>`,calc:'Math.sqrt(0.55+0.1*25+0.8*4)'},
{k:'limit',q:R`After a crash, tomorrow's GARCH volatility is twice the long-run level. A risk manager multiplies it by $\sqrt{21}$ to get the volatility of the next 21 trading days. What is wrong?`,
o:[R`The result is too high, since volatility will fall back`,R`The result is too low, since shocks feed new shocks`,R`The result is too low, since the factor should be 21`,R`The result is right, since variances add up over days`],
why:R`<p>The rule assumes that every one of the 21 days is as wild as tomorrow. In the model the expected variance returns step by step to its long-run level, so the later days are calmer and the total is smaller. Variances do add up, but here they are not all equal.</p>`}]);

Q.quiz('change-of-measure',[
{k:'idea',q:R`You simulated 1,000 paths of a share whose real drift is above the interest rate. Now you move to risk-neutral probabilities. What happens to a path that ended very high?`,
o:[R`It stays as it is and gets a smaller weight`,R`It stays as it is and gets a larger weight`,R`It is moved down by the risk premium`,R`It is taken out of the sample`],
why:R`<p>A change of measure leaves the paths alone and changes only how much each of them counts. To bring the average growth down to the interest rate, high endings must count less and low endings more. Moving the paths would be a new simulation, and no path that was possible becomes impossible.</p>`},
{k:'use',q:R`A share at 100 will be at 130 or 90. The interest rate is zero. The real probability of 130 is 50%. What weight $dQ/dP$ does the outcome 130 receive?`,
o:[R`0.5`,R`0.25`,R`1.5`,R`2`],
why:R`<p>The risk-neutral probability solves $130q+90(1-q)=100$, so $q=10/40=0.25$. The weight is $q/p=0.25/0.5=0.5$. The answer 0.25 is $q$ itself and 2 is the ratio upside down. The answer 1.5 is the weight of the other outcome, $0.75/0.5$.</p>`,calc:'((100-90)/(130-90))/0.5'},
{k:'limit',q:R`You simulated a share in continuous time with a volatility of 20%, but the correct value is 30%. Can you repair the price of an option by re-weighting the same paths?`,
o:[R`No, weights can change the drift only`,R`No, there are too few paths for this`,R`Yes, by giving wild paths more weight`,R`Yes, with a new market price of risk`],
why:R`<p>By Girsanov's theorem a change of measure shifts the drift and leaves the volatility untouched. A path with volatility 20% shows this number in its squared steps, whatever its weight, and paths with 30% are not in the sample at all. A wrong drift could be repaired by weights. A wrong volatility needs a new simulation.</p>`}]);

Q.quiz('feynman-kac',[
{k:'idea',q:R`A contract pays 1 in a year if a random price then lies above 100, and nothing otherwise. There is no drift and no interest. How does today's value look as a function of today's price?`,
o:[R`A smooth curve that climbs from 0 to 1`,R`A step from 0 to 1 at a price of 100`,R`A straight line that climbs from 0 to 1`,R`A flat line at one half for all prices`],
why:R`<p>Today's value is the average payment over all futures, here the probability of ending above 100. It is close to 0 for low prices, one half at 100 and close to 1 for high prices, without a jump. The step describes the payment on the last day. Averaging over random futures smooths it.</p>`},
{k:'use',q:R`A price follows $dX=4\,dW$ and the interest rate is zero. The value of a contract that pays $X_T^2$ has the form $u(t,x)=x^2+c\,(T-t)$. Which $c$ solves the equation $u_t+\frac12\sigma^2u_{xx}=0$?`,
o:[R`16`,R`8`,R`4`,R`32`],
why:R`<p>Here $u_t=-c$ and $u_{xx}=2$, so $-c+\frac12\cdot16\cdot2=0$ and $c=16$. This is the variance per unit of time that is still to come. The answer 8 forgets that $u_{xx}=2$, 32 forgets the one half, and 4 forgets to square the volatility.</p>`,calc:'0.5*4**2*2'},
{k:'limit',q:R`A payment at the end depends on eight different random prices. You need its value today for one set of starting prices. Which route is practical?`,
o:[R`Simulation, since a grid in eight dimensions is too large`,R`Simulation, since the equation is false for several prices`,R`The equation, since it has no random error in its result`,R`The equation, since it gives all starting prices at once`],
why:R`<p>A grid with 100 points per price needs $100^8$ points in eight dimensions, far beyond any computer. The error of a simulation depends on the number of paths and hardly notices the dimension. The equation remains true for several prices. It is just too expensive to solve, so its real advantages do not help here.</p>`}]);
})();
