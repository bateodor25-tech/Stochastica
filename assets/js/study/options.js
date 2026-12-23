/* Hints for the exercises of the part Options. How to write them: docs/STUDY.md */
(function(){'use strict';const R=String.raw,Q=window.Q;
Q.hints('forwards-and-arbitrage',[
[R`Work out what it costs to make the delivery yourself: borrow, buy the gold today and pay for its storage. Compare that total with the quote, then sell whichever of the two is dearer.`,1],
[R`The buyer of the forward does not receive the dividends. Take their present value out of the share price first, and only then carry the rest forward for a year.`,1],
[R`An old contract is worth the gap between today’s forward price and the price you locked in. That gap is paid only at delivery, so one more step is needed.`,0],
[R`Go through the replication step by step and look for the place where the growth rate enters. For the last part, separate a gain on average from a gain without risk.`,0],
[R`There are two trades, one against a quote that is too high and one against a quote that is too low. In each, ask at which price you really buy, sell, borrow and lend.`,1]]);
Q.hints('option-payoffs',[
[R`Compare “call minus put” with what parity demands. Decide which side is too dear and sell it, then build the same thing yourself from the share, a loan and the other option.`,1],
[R`Check the three rules that need no model, one after another: the order of the prices, the size of the differences, and the bend. The last one uses all three prices at once.`,0],
[R`There is a third choice besides exercising and waiting. Compare the exercise value with the least that another trader must pay for the option, and ask which position really expresses the view that the share will fall.`,0],
[R`Write both payoffs for a final price above the strike and for one below it. Then read “cash plus call” as a recipe: secure the capital first and see how much money is left for calls.`,1],
[R`For the right side, ask when an American option is worth more than the European one and when the two are equal. For the left side, let the put owner exercise at any moment and compare two portfolios.`,1]]);
Q.hints('binomial-tree',[
[R`The tree and its probability stay the same, only the final payoffs change. Average the two payoffs with $p$ and discount. The chapter has already priced the put with this strike.`,0],
[R`Compare the two possible returns of the share with the return on cash. Is there a state in which cash does better? The sign of $p$ tells the same story.`,0],
[R`Start from the last column and work backwards. At each earlier node find the value of waiting and compare it with exercising now, before you move one step to the left.`,1],
[R`The average itself is correct. Ask for which kind of payoff the interest rate is the right discount rate, and what it means to own something that pays when the share falls.`,0],
[R`Take one node and drop the maximum: $\max(x,0)$ is never below $x$. Then use what the average of the share price under $p$ has to be.`,1]]);
Q.hints('black-scholes',[
[R`Prepare $\sigma\sqrt T$, the logarithm and the drift term separately, then build $d_1$ and $d_2$. If they are negative, use the symmetry of the normal curve. Parity saves you the second formula.`,1],
[R`Insert the strike into $d_1$ and $d_2$ and see what cancels. The difference of two values of $N$ is an area under the bell curve, and near its centre the curve is almost flat.`,1],
[R`Repeat the derivation of the formula with the real growth rate in place of $r$. Before you call the option cheap, ask at which rate a risky payoff has to be discounted.`,1],
[R`Look at each of the two terms alone for a very large $T$: what happens to $d_1$, and what happens to the present value of the strike? Then ask who receives the dividends.`,0],
[R`The square of a lognormal price is lognormal again, so one known average, $E[e^{aZ}]$, gives the value. Powers of $S$ are easy to differentiate, which makes the check short.`,0]]);
Q.hints('black-scholes-greeks',[
[R`Most of the Greeks contain the height of the bell curve at $d_1$, so compute that part once. Watch the units: the formulas give vega for a change of 1.00 and theta for a whole year.`,1],
[R`Shares have a delta but no gamma, and that decides the order: remove the gamma with the second option, then repair the delta with shares. For vega, remember how it is tied to gamma.`,1],
[R`Write down one day’s decay and one day’s gain from a move of size $x$. Both contain gamma. Set them equal and see what cancels.`,0],
[R`Compare the given price with what immediate exercise would bring. Where must the price go as expiry comes closer, if the share stays put? Theta has a second part besides the rent for gamma.`,0],
[R`Differentiate with respect to $S$ and use $\varphi'(x)=-x\varphi(x)$. The bell curve drops out as a common factor, and a condition on $d_1$ alone remains, which you solve for $S$.`,1]]);
Q.hints('delta-hedging',[
[R`The buyer gains with the square of each day’s move and pays a fixed rent for each day. Compute the rent of the week first, because it is the same in both cases.`,1],
[R`Use the rule that gives the hedging error as a share of the premium and solve it for $N$. For the cost, separate the first purchase, which happens anyway, from the part that grows with trading.`,1],
[R`An expected profit is an average over many paths. Estimate how widely the outcomes of 63 hedges spread around it and compare the two sizes. Then ask where that spread comes from.`,0],
[R`The correction compares the cost of a trade with the size of a typical move between two trades. Near the money the premium is proportional to volatility, which turns one change into the other.`,1],
[R`For the final profit, ask how much money the hedge with $\sigma_r$ needs at the start and what happens to the rest. For the daily profit, value the option at market while holding the other delta.`,1]]);
Q.hints('monte-carlo-pricing',[
[R`The half-width of the error bar is given, so solve it for $\sqrt N$ and square. A control variate multiplies the variance by a fixed factor, and the number of paths follows the variance.`,1],
[R`Take a path that ends far above the strike and look at what its mirror image pays. When does the average of such a pair vary less than two unrelated payoffs, and when more?`,0],
[R`Compare what the program knows when it decides to exercise with what a real owner knows. For the other direction, think of an owner who follows a fixed rule that is not the best one.`,0],
[R`Each plan has two errors, one from the steps and one from the paths, and they add as squares. The total work is fixed, so the number of steps decides everything. Minimise over it.`,1],
[R`Almost every draw gives zero. Draw somewhere else, and multiply each payoff by the ratio of the old density to the new one. A good place for the centre is where the payoff begins.`,1]]);
Q.hints('volatility-smile',[
[R`At the money the price is almost proportional to volatility, so the rule of thumb can be turned round. To improve the guess, price the option with it and ask how much one point of volatility is worth.`,0],
[R`Volatilities do not add over time, variances do. Find the total variance up to each date and look at what is left for the months in between. The same difference exposes the second case.`,0],
[R`A digital is the limit of a narrow call spread, and the two calls of the spread have different implied volatilities. So the derivative with respect to the strike has a second term.`,0],
[R`A butterfly pays only near its middle strike, so its price divided by the spacing is roughly a probability. The two ends need the slope of the call prices instead.`,1],
[R`Write the average as an integral over the log of the price and replace the local volatility by a straight line near the money. Compare the slope before and after averaging.`,1]]);
Q.hints('variance-swaps',[
[R`Square the log returns as they are, without subtracting a mean, and scale their average to a year. The part of one day is its square divided by the sum of the squares.`,1],
[R`No integral is needed. If the volatility is the same at every strike, all the options come from one distribution. Which single payoff was the row of options built to copy?`,1],
[R`A variance swap pays on the difference of the squares, scaled by twice the strike. Keep everything in points, and watch the sign, since you are the seller.`,1],
[R`Show first that $d_1$ sees $S$ and $K$ only through their ratio. Then measure every strike in units of $S$ by a substitution, and see which weights make $S$ disappear.`,1]]);
Q.hints('stochastic-volatility',[
[R`Work with variances and take the root only at the end. The first question asks for the variance on one date, the second for its average over the whole life of the option.`,1],
[R`Without correlation the price is an average of Black-Scholes prices over the possible variances. Try a case with only two variances. Is the at-the-money price a straight line in the variance, or does it bend?`,1],
[R`The price of volatility risk changes the speed of the return to the mean, while speed times level stays as it is. Then compare what the fund receives with what it pays, and ask when it loses.`,1],
[R`When you apply the lemma to $v^2$, the squared change adds a term in $v$. Expectations remove the noise, and in the long run the average of $v^2$ no longer changes.`,1],
[R`Insert each value of $u$ into the definition and read what the average says. For the proof, look at how $u$ enters the two equations: one combination has the same value in both cases.`,1]]);
Q.hints('exotic-options',[
[R`Hold the knock-in and the knock-out together and ask what you own at the end. For the limit, think how likely a path that starts just above a barrier is to touch it.`,0],
[R`The first part needs only $d_2$. Then compare, for each final price, what the call spread pays with what the desk owes, and think of the delta of a digital on its last day.`,1],
[R`Draw the payoff at expiry and mark where it is largest. How close is that to the place where the option dies? Ask what more movement, or a higher share price, does to its chances.`,0],
[R`The prices in the average share their early steps, so they are far from independent. Write the sum in terms of the independent steps and count how often each step appears.`,1],
[R`Split the paths that touch into those that end below the barrier and those that end above it. The second group can be reflected at the barrier, and the drift then adds a weight.`,1]]);
Q.hints('finite-differences',[
[R`The explicit scheme has a longest allowed time step. Look at how volatility enters that limit, and remember that the steps together have to cover the whole life of the option.`,0],
[R`One edge value is zero, so the equation beside it gives $V_3$ in terms of $V_2$. Carry this through the other equations until a single unknown is left, then return.`,1],
[R`The new value is a sum of three old values with positive weights. What do the weights add up to, and what does that sum mean? Divide by it before you speak of probabilities.`,1],
[R`On a sawtooth the two neighbours have the same size and the opposite sign, so the three coefficients act together like one number. Then write each scheme as new value equals factor times old value.`,1]]);
Q.hints('rate-options',[
[R`The premium is paid long before the interest, so carry it forward to the interest day first. Then, in each case, add interest and premium and subtract what the caplet pays.`,1],
[R`The rule gives the value for one year of interest. The annuity turns it into the value of all the years of the swap, discounted. For the second part, ask how volatility enters the rule.`,0],
[R`The clause pays when the rate is below zero, so it is a put on the rate with a strike of zero. Use the normal model, and discount from the day on which the interest is paid.`,1],
[R`Write the value of the swap as a sum with one piece for each period. Which is larger, the positive part of a sum or the sum of the positive parts? When can the pieces differ in sign?`,1]]);
})();
