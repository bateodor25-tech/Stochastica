(function(){'use strict';const R=String.raw,Q=window.Q;

Q.hints('random-walk',[
[R`The square-root rule adds variances, and that is only allowed when returns are uncorrelated. For (b) write the variance of a sum of two returns in full and keep the covariance term that the rule leaves out.`,1],
[R`Split $W_4$ into what you already know and what is still to come. Increments over separate periods are independent, so ask how much time is left and what variance belongs to it.`,1],
[R`You need a conditional probability: ending beyond the stop, given that it was touched. The reflection principle links exactly these two events. Look at what happens to the distance when you form the ratio.`,0],
[R`Reflect every path that touched the level and finished below it, and find where its mirror image ends. A walk can end exactly on the level, so treat “on it” and “beyond it” separately.`,1],
[R`Start from the joint statement of the reflection principle, “touched the level and ended below $b$”. Differentiate it in $b$ to get a density, then divide by the density of ending at $b$ at all.`,1]]);

Q.hints('martingales',[
[R`A martingale needs a fair forecast from every position, so stand at an arbitrary $S_n$, expand the cube of the next position and average over one flip. What is left over tells you what to subtract.`,1],
[R`Ask first what win rate a trader without any skill would show with these two exits. A trade that ends at one of two levels is a gambler’s ruin problem. Then compare the difference with a standard error.`,1],
[R`Betting 1 at a time is gambler’s ruin with an unfair coin, so the ratio $q/p$ decides. For the explanation, compare how much money passes over the table in each of the two plans.`,1],
[R`Let a new gambler arrive before every flip and bet 1 on the pattern, letting winnings ride. The casino’s profit is a martingale. At the end, list which gamblers still hold money: there the patterns differ.`,1],
[R`Look for a constant $\theta$ that makes $e^{-\theta X_t}$ a martingale, by comparing it with the exponential martingale. Stop it at two levels, one below and one above, and then push the upper one to infinity.`,1]]);

Q.hints('stochastic-integral',[
[R`Condition on the first move. The position is then a fixed number, and the next change still has mean zero. For (b), separate what a rule can change, the size of the risk, from what it cannot.`,0],
[R`The position is a fixed function of time, so the profit is normal and the isometry gives its variance. For (c) write $W_1$ as an integral too and use the isometry for a product of two integrals.`,1],
[R`Write $W_T$ as the integral of the constant 1 and use the product version of the isometry. For the strange part, recall that this integral can be written as a function of $W_T$ alone.`,0],
[R`Take the sum with end-of-step positions minus the honest sum. Each difference in position is roughly a slope times a price change, so a squared change appears, and squares do not average to zero.`,0],
[R`A fixed position function gives a normal profit with independent changes. Treat it as a Brownian motion that runs on its own clock, the variance from (a), and ask how far that clock runs before time 1.`,1]]);

Q.hints('ito-lemma',[
[R`Apply Itô’s lemma to the power, where the second derivative supplies the $dt$ term. When you integrate and take expectations, the $dW$ part drops out and only an ordinary integral of a known average remains.`,1],
[R`The product rule for $tW_t$ has no corner term because $t$ is smooth. Rearrange it so that the area stands alone, then write everything as one $dW$ integral with a fixed function of time.`,1],
[R`Write the sum the program computes, with the position taken at the end of each step. Compare it term by term with the honest sum: the difference is a quantity whose limit you know exactly.`,1],
[R`Apply Itô’s lemma to $f(S)=S^p$. The square of $dS$ brings a factor $S^2$, so every term becomes a multiple of $S^p$. The new drift can then be read off for any $p$.`,1],
[R`A martingale is a process without a $dt$ term, so set that term of Itô’s lemma to zero. In (b) try a polynomial with unknown coefficients. In (c) apply (a) to $u$ along a moving path.`,1]]);

Q.hints('geometric-brownian-motion',[
[R`Work with the logarithm of the price, which is normal. Mean and median use different growth rates, so compute both first. The question about 60 then becomes a question about one normal variable.`,1],
[R`Volatility comes from the scatter of the daily returns, drift only from the first and the last price. Remember the half-variance correction between the growth of the log and $\mu$, and use the two different standard errors.`,1],
[R`The brochure quotes the average outcome. The typical investor gets the median, which grows at the rate of the logarithm. Work out how much this volatility takes away from the growth rate before anything else.`,1],
[R`Write the fund’s return as interest on everything plus $L$ times the excess return of the index. The fund is again a geometric Brownian motion, so its long-run growth is drift minus half its own variance.`,1],
[R`Find for which $Z$ the payoff is positive and split the average into a price part and a strike part. In the price part complete the square, and watch how the lower limit of the integral moves.`,1]]);

Q.hints('ito-and-siegel',[
[R`Average the two possible rates, then average their reciprocals. For the comparison, look at the logarithm of the rate: how far does it move, and what does the lognormal model say about growth when the median stands still?`,1],
[R`Itô’s lemma gives both drifts, provided the second derivative of $1/S$ is right. For the check use the product rule, and do not forget the term from the product of the two noises.`,1],
[R`Write the ratio as $X$ times $1/Y$. You know the equation of the inverse, so the product rule finishes the job. The correlation enters where the two noises are multiplied.`,1],
[R`Measure the profit in the investor’s own currency: a dollar costs a fixed number of euros and is worth a random one. That brings in the average of $1/S_T$. Then set the average against its standard deviation.`,1]]);

Q.hints('mean-reversion',[
[R`The gap shrinks exponentially, so the half-life fixes $\kappa$, and one day of the same decay is the AR(1) coefficient. For the last part count how many half-lives have passed.`,1],
[R`Measure everything in long-run standard deviations, so that you need no prices at all. After one half-life you know what is left of the gap. The variance around it has not yet reached its long-run value.`,1],
[R`Read the regression as an AR(1): level, speed and long-run deviation all follow from slope, intercept and residual deviation. Then repeat the half-life at both ends of the slope’s range and interpret the upper end.`,1],
[R`Integrate the equation of the process from 0 to $T$: the accumulated rate appears in it and can be isolated. Then insert the known solution for $X_T$ and collect all random parts in one $dW$ integral.`,1]]);

Q.hints('jump-diffusion',[
[R`The number of jumps in any period is a Poisson variable whose mean is the rate times the length of the period. “At least” questions are easiest through the opposite event.`,1],
[R`Test each statement against one property of the Poisson process. Does it remember quiet years? Then ask how probable a record without crashes would be for different rates, and which rates can really be excluded.`,0],
[R`The yearly total is a compound Poisson sum. Its variance needs the average of the squared loss. Compare that with the variance of a loss, and ask what else is random besides the size.`,1],
[R`Treat default as a jump that multiplies the price by zero and find the compensator. For the call, only the surviving paths pay, and survival is independent of $W$, so its probability becomes one more discount factor.`,1]]);

Q.hints('volatility-clustering',[
[R`The long-run variance is the level that the recursion leaves unchanged. For tomorrow insert today’s variance and the squared return. Work with variances all the way and take the root only at the end.`,1],
[R`You need the variance of a sum of 21 returns, and each day has its own forecast. The gap to the long-run level fades geometrically, so the extra variance is a geometric sum.`,1],
[R`The formula came from assuming that a finite fourth moment exists. Go back to the recursion behind it and look at the factor by which that moment is multiplied from one day to the next.`,1],
[R`Subtract the long-run level and take the variance of both sides of the ARMA form, minding that $y_{t-1}$ and $u_{t-1}$ are correlated. Multiplying the equation by $y_{t-1}$ gives the covariance.`,1],
[R`Write the squared return as variance times a squared standard normal shock and subtract $V$. Separate the average of that squared shock from its surprise: one part is the pull, the other the noise.`,1]]);

Q.hints('change-of-measure',[
[R`Both probabilities use the same normal log return with the same volatility. Only the drift differs. Keep the half-variance correction in both, and then ask which question each of the two numbers answers.`,1],
[R`An expected return says nothing until it is compared with risk. Treat the call at the start as a leveraged position in the share, find the leverage from the delta, and compare reward per unit of volatility.`,1],
[R`Risk-neutral probabilities must add up to one and give the share its own price as average. Count equations and unknowns: one number stays free. Express everything through it and see where it may lie.`,1],
[R`Write $Z^*$ in terms of $W^Q_T$ and compare it with the weight in Girsanov’s theorem. The comparison tells you by how much the drift moves, and the probability is then the usual calculation with a new drift.`,1],
[R`Remove the drift with Girsanov’s weight, use the reflection principle where it holds, and carry the weight back. The weight depends only on the end point, so split the paths by where they end.`,1]]);

Q.hints('feynman-kac',[
[R`$X_T$ is normal, and the average of a square is the squared mean plus the variance. When you differentiate in $t$, remember that the time to go shrinks as $t$ grows.`,1],
[R`Without a deadline the answers do not depend on time, so an ordinary equation in $x$ is left. The two exit levels supply the boundary values. Waiting time is a payment that flows at rate 1.`,1],
[R`Discounting at the random rate puts $x\,u$ on the right side of the equation. Insert the trial solution. All terms containing $x$ should cancel, which leaves a simple equation for $A$ in the time to go.`,0],
[R`Insert a wave with an unknown size $a(\tau)$ into the heat equation. The second derivative of a sine is a sine again, so each wave fades at its own speed. Then run time backwards for the measurement error.`,1],
[R`A density at rest has no time derivative. What remains is the derivative of one expression, so integrate once and find the constant by looking far away from the centre.`,1]]);
})();
