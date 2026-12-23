(function(){'use strict';const R=String.raw,Q=window.Q;

Q.hints('order-book',[
[R`A market sell order takes the best bid first and then walks down the queue. List how many shares go at each price. Slippage is measured against the mid price before the order.`,1],
[R`Every order is evidence about the value. Find the chance of a buy for each of the two values, and update the dealer’s belief with Bayes’ rule. A quote is the average value given that order.`,1],
[R`List the two cases of the limit order, filled and not filled, with the price that you finally pay in each. The market moved in opposite directions, so a missed fill is dearer than the first quote.`,1],
[R`Use Bayes’ rule in odds form, where each order multiplies the odds by a likelihood ratio. Compare a buy with a sell. For the spread, ask how much one order can still change a firm belief.`,0]]);

Q.hints('momentum',[
[R`Each average of log prices can be written as today’s price minus weighted past returns. The difference of two averages therefore contains only returns, each with a weight. Mind the order of the prices in the check.`,1],
[R`Bring profit and cost to the same unit, a year. A change of sign turns a long position into a short one, so ask how many units are traded at each flip.`,1],
[R`Over $T$ years the mean grows with $T$ and the deviation with $\sqrt T$. Write both in units of the yearly volatility: the Sharpe ratio is then all you need, for the losing chance and for the evidence.`,1],
[R`The beta of a long-short portfolio is a difference of betas. For (c), think about which shares become winners and losers in a ranking period, depending on whether the market rose or fell during it.`,1]]);

Q.hints('alpha-and-breadth',[
[R`Breadth is not the number of positions. First reduce the 80 stocks to independent bets, then count how often a year the forecast is renewed. After that the fundamental law and the t statistic follow in turn.`,1],
[R`Check both factors in the claimed number of bets. How often does an accounting figure bring new information, and how many separate bets are 500 positions whose profits move together?`,1],
[R`With equal skill and symmetry both signals get the same weight. The average of two scores has a smaller deviation than one score, and how much smaller depends on their correlation. The IC divides by it.`,1],
[R`Replace $b$ by $1-a$ and $f$ by $1-g$ and drop all products of small numbers. Then use the ratio $a/g$ as the only variable, since only the relative speed matters, and set the derivative to zero.`,1]]);

Q.hints('pairs-trading',[
[R`The spread is an AR(1). The slope gives the half-life, and slope and noise together give the long-run deviation. For the forecast let the gap shrink for ten days and add up the noise of those days.`,1],
[R`Correlation looks at daily steps, cointegration at levels. Build both prices from one large common walk and add a small walk of its own, with opposite signs, so that the steps agree and the gap still wanders.`,1],
[R`This is Bayes’ rule with two explanations for the same extreme score. An extreme score is rare if the pair is intact, so even a small prior chance of a break can win. Compare the two products.`,0],
[R`Measure the cost in deviations of the spread and set the derivative of the profit rate to zero. For a narrow entry expand the exponential to second order. The leading terms cancel, and the next ones decide.`,1]]);

Q.hints('kalman-filter',[
[R`Follow the order of the filter: first add the overnight movement to the variance, then compare the two variances to get the gain, then move the estimate by that share of the surprise.`,1],
[R`When nothing moves, work with precisions, the inverses of variances: each measurement adds the same amount. From the variance after $t$ steps you get the gain, and the update can be rewritten as an average.`,1],
[R`The steady-state gain solves a quadratic equation in $K$. Solve it for the ratio $q/r$ instead of for $K$. Halving the noise changes this ratio, and the best gain changes with it.`,1],
[R`The hidden number is $\beta$, and it is seen through the factor $z$, so $z$ enters the gain twice. Compare how much of the uncertainty of the forecast comes from $\beta$ on each of the two days.`,1]]);

Q.hints('building-a-backtest',[
[R`Today’s return is earned with the weights set before today. During the day the weights drift with the returns, so the trade tonight starts from the drifted weights and ends at the new target.`,1],
[R`Today’s return is part of the sum that decides the position. Given the sum, how much of it belongs to today on average? Then you need the average absolute value of a normal variable.`,1],
[R`The true average includes the companies that failed, weighted with their share. For the ten-year comparison compound both averages. The last part asks who survives ten rounds of the same yearly selection.`,1],
[R`Compute the net return as gross minus turnover times cost for each strategy. Two straight lines in the cost cross once. Then ask at which cost each of them reaches zero.`,1],
[R`For the program the yearly average is a constant and can be taken out of the integral. Split it into the part explained by the final price and an independent rest, and watch the squares cancel.`,1]]);

Q.hints('backtest-overfitting',[
[R`The opposite of “at least one” is “none”, which is easy for independent tests. To keep the overall chance small, share the allowed error among all tests, then turn the new level into a one-sided quantile.`,1],
[R`Luck alone reaches a bar that rises with the number of tries and falls with the square root of the years. Compare that bar with the target, and then ask which of the two you could honestly change.`,0],
[R`Follow the closing of funds year by year and count how many are expected to be left. Then separate two questions: how likely this record was for one named fund, and how likely it was for some fund.`,1],
[R`The common part is the same number for every version, so it comes out of the maximum and has mean zero. What remains is a smaller copy of the independent case. Then search the matching $n$.`,0]]);

Q.hints('optimal-execution',[
[R`Compare reality with a paper portfolio that bought everything at the decision price. There are three leaks: a worse price on what was bought, fees, and the shares that were never bought.`,1],
[R`Look for the order size $X$ inside $\kappa$: whatever is missing there cannot change the shape. For the costs, count how often $X$ appears as a factor in the impact cost and in the variance.`,1],
[R`Write every slice as the equal share plus a deviation. The deviations add up to zero, so the mixed term disappears when you square and sum, and what remains cannot be negative.`,0],
[R`Of the two exponential solutions only one stays finite for ever. Insert it into the impact cost and into the risk charge separately, then use the definition of $\kappa$ to compare them.`,1]]);

Q.hints('market-making',[
[R`Start with the reservation price and take care with the sign of a short position. The spread is then placed symmetrically around that price, and not around the mid. The distances from the mid decide the order flow.`,1],
[R`The true profit of a fill is the distance to the mid price minus the later move against you. Compute it for each type of customer and find the mixture whose average is zero.`,1],
[R`The spread is a charge for holding risk plus a mark-up. Compute the two parts in separate columns, since they react to $\gamma$ in opposite ways. Then think about what is left near the close.`,1],
[R`The inventory is a random walk with steps of one, so its average square grows in proportion to time. The profit on it is a stochastic integral, whose variance the isometry gives. At the end, question the independence.`,0]]);
})();
