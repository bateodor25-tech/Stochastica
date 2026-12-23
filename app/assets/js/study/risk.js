/* Hints for the exercises of the part Portfolios and risk. How to write them: docs/STUDY.md */
(function(){'use strict';const R=String.raw,Q=window.Q;
Q.hints('diversification',[
[R`With equal weights and equal volatilities the two-asset formula collapses to a single factor that contains only the correlation. Simplify first, then insert the four values.`,1],
[R`Split the variance into the floor, which does not depend on $n$, and a rest that falls like $\frac1n$. The limits are given as volatilities, so compare squares with squares.`,1],
[R`Ask what the first euro moved into the wild asset does to the variance. The formula for the least-risk mix then gives the amount, and zero correlation makes it short.`,0],
[R`Take the equal-weight portfolio of these stocks and compute its variance with the proposed correlation. There are values that a variance cannot have.`,1]]);
Q.hints('utility',[
[R`Find the sure wealth that is as good as staying uninsured: average the utility over the two cases and turn the result back into money. The highest premium is what separates it from today’s wealth.`,1],
[R`The best share depends on a belief and on a risk aversion. Here the share and the belief are known, so solve for the risk aversion, then use it again with the other belief.`,0],
[R`A probability of falling behind counts every lag the same, however large it is. Work out how far behind the bad one-in-a-hundred case is at each of the two horizons.`,1],
[R`With exponential utility the starting wealth drops out. For the large bet, let the gain grow without limit. Its term shrinks to nothing, so look at what the loss contributes alone.`,1]]);
Q.hints('efficient-frontier',[
[R`With zero correlation the covariance matrix is diagonal, so its inverse is found entry by entry. Multiply it by the column of ones and rescale until the weights add up to one.`,1],
[R`Two frontier portfolios generate all the others. Where does the target return lie between the two that are given? Then ask which quantities mix in a straight line and which do not.`,0],
[R`Do not judge the asset alone. Compute the tangency portfolio from the excess returns and the covariance, and see whether the second weight comes out positive.`,1],
[R`Write the covariance as a product with $\Sigma$ and insert the formula for $w_{\min}$: the matrix meets its own inverse. For the reason, move a very small amount of money and watch the variance.`,0]]);
Q.hints('capm-beta',[
[R`Turn the correlation into beta first, with the help of the two volatilities. Only beta enters the expected return. The rest of the stock’s volatility tells you how much is not rewarded.`,0],
[R`Ask how many euros your position moves when the market moves by 1%. The short position has to move by the same amount the other way. Then look at which part of the return is left.`,1],
[R`The error of alpha shrinks with the root of the number of years. Write the $t$-statistic with $T$ in it and solve for $T$. Notice that alpha alone does not decide.`,1],
[R`Covariance is linear, so the weighted sum can be pulled inside it, where the asset returns add up to the market return. The statement about alpha then follows from its definition.`,1]]);
Q.hints('factor-models',[
[R`A covariance matrix is symmetric, so count each pair once and do not forget the diagonal. The model needs exposures, a small matrix for the factors, and one private number for each stock.`,1],
[R`The private parts of two stocks have nothing to do with each other, so the market alone creates their covariance. The variances contain both parts.`,1],
[R`Use two of the portfolios to find what one unit of exposure earns. Then build the exposure of the third one from these two and compare the expected returns.`,1],
[R`The estimated variance of a portfolio is a sum of squares, one for each month. How many conditions make all of them zero, and how many weights are free to satisfy them?`,1]]);
Q.hints('black-litterman',[
[R`Run the optimisation backwards. The implied return of an asset is proportional to its covariance with the whole market portfolio, so find that covariance for shares and for bonds first.`,1],
[R`Put both opinions into the same unit, a variance: the market’s uncertainty about the difference and your own. The confidence compares the two, and the tilt follows from it.`,1],
[R`Compare your number with the return that the market already implies for this asset. Only the gap between them moves the weight. The view is about one asset alone, so where does the money go?`,0],
[R`The error of the mix has a fixed part, because the target is off, and a random part, because the estimate is noisy. Square it, take the average, and minimise over the mixing weight.`,1]]);
Q.hints('risk-parity',[
[R`With two assets the correlation has no influence on the weights, only the volatilities have. For the check, multiply each weight by the covariance of that asset with the whole portfolio.`,1],
[R`With equal weights the contribution of an asset is proportional to the sum of its row in the covariance matrix. So compute three row sums and compare them.`,1],
[R`Multiply each weight by the covariance of that asset with the whole portfolio. A negative correlation with the large position can make it negative. What would a little more of such an asset do?`,1],
[R`Look for a problem that the equal-risk portfolio solves: least variance, while the sum of the logs of the weights may not fall below a given level. Then see which of the other portfolios respects that limit.`,1]]);
Q.hints('kelly-criterion',[
[R`Find the average profit for each unit staked first. Kelly divides it by what a win pays. Then compare this bet with the coin of the chapter: what differs, the edge or the risk?`,1],
[R`Use the exact growth per bet with both logarithms, and let the number of bets multiply it in the exponent. The parabola stops after the second term of the logarithm, so look at the next ones.`,1],
[R`Use the version for a continuous investment, excess return over variance. Then ask how exactly decades of data can tell you an average return, and which of the two possible mistakes costs more.`,1],
[R`Insert the best fraction into the growth and collect terms: excess return and volatility appear only as a ratio. For the last part, remember that the fraction also decides the volatility you live with.`,0]]);
Q.hints('sharpe-and-drawdown',[
[R`A monthly ratio and a daily ratio cannot be compared directly. Bring both to a year: the average grows with the number of periods, the deviation only with its root.`,1],
[R`Without skill every measured ratio is luck around zero, with a known standard error. The question is how far out the best of a hundred such draws usually lies.`,1],
[R`The monthly result has only two values, so the mean and the mean square take one line each. For the record, ask what the ratio looks like when the rare month is missing.`,1],
[R`The best ratio belongs to the tangency portfolio. Without correlation the covariance matrix is diagonal and the squares separate. For the correlated case, think of the effective number of bets.`,0]]);
Q.hints('performance-attribution',[
[R`Compute the total return of the benchmark first, because allocation compares each region with it. Selection uses the weights of the benchmark, and interaction needs both differences at once.`,1],
[R`Follow this client’s account in money: after the first year, after the withdrawal, at the end. Then look for the one yearly rate that makes these payments fit together.`,0],
[R`Subtract cash from both returns before you compare them. Then ask what a portfolio with this beta would have earned from the market alone, without any skill.`,0],
[R`The error of alpha shrinks with the root of the number of years. Set the promised skill equal to the required number of errors and solve. For (c), think of things you can observe without waiting.`,1],
[R`For each of the two groups, find the chance of passing the filter and turn it into a number of managers. Then ask which part of a chosen manager’s record will repeat.`,1]]);
Q.hints('value-at-risk',[
[R`Turn the volatility into money and multiply by the right quantile. Over ten independent days the variances add. The confidence level itself tells you how often a single day should break the limit.`,1],
[R`Look for the smallest loss that is not exceeded with a probability of at least 97%. Do this for one bond and then for both together, starting from the chance of no loss at all.`,1],
[R`The number of breaches in independent days is binomial. Kupiec’s test compares the observed share with the promised one. For the disagreement, ask which deviations each calculation treats as suspicious.`,1],
[R`Set the tail probability equal to one minus the confidence and solve for the loss. For the shortfall, average the loss over its density beyond that level.`,1]]);
Q.hints('extreme-values',[
[R`The fitted tail gives the chance of going further once the threshold has been passed. Multiply it by the chance of passing the threshold, and turn the result into a waiting time.`,0],
[R`When the threshold moves up, the shape stays the same and the scale grows in a straight line. The old fit tells you how many days remain above the new threshold.`,1],
[R`Count events and not days: with clusters there are fewer separate occasions on which a bad spell can begin. The average number of bad days in a year is the same in both worlds.`,0],
[R`For each distribution, average the losses beyond the threshold and subtract the threshold. Then ask whether this overshoot shrinks, stays the same or grows as the limit is raised.`,1]]);
Q.hints('copulas',[
[R`The table gives the chance that the second asset crashes when the first one does. Turn it into the chance that both crash, then count so that these days are not counted twice.`,1],
[R`A copula passes on a rank and nothing else. Turn the normal number into its rank, then find the exponential loss that has the same rank.`,1],
[R`The strongest possible link is perfect agreement of the ranks. Put one and the same normal variable into both values and compute the correlation of that extreme case.`,1],
[R`Insert the same rank twice and pull the dominant power out of the bracket before you take the limit. For the upper corner, count the cases in which both ranks are high.`,1]]);
Q.hints('credit-risk',[
[R`A spread is the average hazard over the life of the bond times the share that is lost. The two-year average hides the second year, so undo the averaging as you would with forward rates.`,0],
[R`Price the shares as a call on the assets, once with the old numbers and once with the new ones. The lenders hold the rest. Which of the two groups makes the decision?`,0],
[R`The shares are an option on the assets. Ask how much they move when the assets move a little, then turn both moves into percentages. The factor between them is a kind of leverage.`,0],
[R`The bad year is a very low value of the common factor. The pool formula turns it into a default rate, and interest already covers the average loss. The typical year is the median one.`,1]]);
Q.hints('long-run-investing',[
[R`Purchasing power is a ratio, since both the money and the prices have grown. Divide one growth by the other before you compare with the simple difference.`,1],
[R`Ben’s deposits are equal in the money of their own month, so leave inflation out while you add them up. Bring the total and the last deposit back to today’s prices at the end.`,1],
[R`The final amount is proportional to the deposit, which settles the first part. In the second part the number of months sits in an exponent, so isolate the power and take logs.`,1],
[R`Take the square root of time as the variable. The exponent becomes a parabola, so its lowest point and the places where it is zero are quick to find.`,0]]);
})();
