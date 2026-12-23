(function(){'use strict';const R=String.raw,Q=window.Q;
Q.hints('estimation',[
[R`Start with the average and the deviations from it, which must add up to zero. One degree of freedom has gone into the average, and that decides what you divide by.`,1],
[R`Write the standard error of the average after $T$ years. The half-width of a 95% range is a fixed multiple of it, and it has to be at most one point.`,0],
[R`For (a), each loan is a yes-or-no variable with a simple variance. For (b), the estimate sits at the edge of the range. Ask instead which default rates would make a spotless record very unlikely.`,1],
[R`Mean squared error is squared bias plus variance. Both are simple functions of $a$, so you get a parabola in $a$ and its lowest point is where the slope is zero.`,1],
[R`For the likelihood, note that the density is zero as soon as one observation exceeds $\theta$. The function has no flat top, so think about its edge. The error follows from the distribution of the largest value.`,1]]);
Q.hints('confidence-and-tests',[
[R`Everything here is built from one number, the standard error of the average. The t statistic divides by it, and the interval multiplies it. Then ask which very different funds the interval still allows.`,1],
[R`Evidence and size are two questions. A Sharpe ratio becomes a t statistic when you take the length of the record into account. The standard error of a Sharpe ratio depends on the same length.`,0],
[R`Imagine all the strategies as two groups, those with skill and those without, and count how many of each group pass. The first group passes with the power of the test, the second with its level.`,1],
[R`Bonferroni divides the allowed error among all tests, and each share is split over two tails. The new threshold then replaces $1.96$ in the formulas for power and for sample size.`,1]]);
Q.hints('bootstrap',[
[R`Count ordered resamples: how many choices has each place? Then count those that use every observation once, which are the possible orders of the sample. Divide the second number by the first.`,1],
[R`The middle value of five draws is small only if at least three draws are small. That turns the question into a binomial probability for each original value. Neighbouring results are then subtracted.`,1],
[R`Follow one particular observation: with which probability does a single draw miss it, and with which probability do all draws miss it? A logarithm gives the limit. Then apply this to the lucky month.`,0],
[R`The ordinary bootstrap shuffles the months and so destroys their order. Memory multiplies the variance of the average by a factor that depends on the autocorrelation. All later parts use that factor.`,1]]);
Q.hints('linear-regression',[
[R`Make a table of the deviations of $x$ and $y$ from their averages. The slope needs their products and the squares for $x$. The three variations must add up at the end.`,1],
[R`A t statistic measures the distance from the claim that is being tested, and here the claim is not zero. For (b), see how the variation of $x$ enters the standard error and how it grows with days.`,0],
[R`Swap the roles of the variables in the slope formula: the numerator stays and the denominator changes. Multiply the two slopes in general and compare the result with the squared correlation.`,0],
[R`The analyst’s slope picks up part of the forgotten factor. How much depends on how strongly value moves along with the market, which is itself the slope of a regression of value on the market.`,1],
[R`First write down what unbiased for every $\alpha$ and $\beta$ demands of the weights $c_i$. Then write them as the least squares weights plus a difference and look at the mixed term in the sum of squares.`,1]]);
Q.hints('time-series',[
[R`In the long run the mean is the same on both sides of the equation. For the forecast, work with the distance from that mean, because a fixed fraction of it survives each step.`,1],
[R`Compute the half-life at the estimate and at both ends of the interval. Watch the logarithm when $\phi$ reaches the upper end. The same numbers also tell you how the unit root test comes out.`,1],
[R`The variance of a sum contains every variance and every covariance between two different months. With this kind of memory only neighbours are correlated, so count the neighbouring pairs in a year.`,0],
[R`Compare the bars with the band for white noise, then look at their pattern: do they fade by a constant factor or stop after the first? The partial autocorrelation at lag 2 settles the choice.`,1],
[R`Start with the long-run deviation, which gives the entry level. The expected gain is the part of the gap that fades in ten days. For (b), compare that gain with the deviation of the forecast error.`,1]]);
Q.hints('principal-components',[
[R`The two stocks can be exchanged without changing the matrix. Guess two directions that respect this symmetry, multiply the matrix by each, and read off the stretch factor.`,1],
[R`With equal correlations, all components after the first are equally strong. Find what one of them explains and see how many are needed to fill the gap to the target.`,1],
[R`For (a) the dot product of the position with the first direction must vanish. For (b) write the variance as a function of the amount of B and find its lowest point. The two demands differ.`,0],
[R`The point on the line that is nearest to $x$ is its projection. Pythagoras splits the length of $x$ into two parts, so making one part small is the same as making the other large.`,1]]);
Q.hints('bias-variance',[
[R`Add the three parts of the expected error for each model. More data changes only one of the three parts, so recompute that one and compare again.`,0],
[R`Think of the returns, after removing their average, as one arrow in a space of many dimensions. Which share of a random arrow’s squared length falls into the flat piece spanned by the signals?`,0],
[R`Least squares has no bias, so its error is the variance of the slope. The best penalty weighs noise against the true slope. At the end, compare with the forecast that always answers zero.`,1],
[R`For (a) it is easier to find the probability that both neighbours are hidden. For (b) count how many daily returns two neighbouring targets have in common.`,0],
[R`Averaging leaves a shared bias as it is. For the variance, expand the variance of the sum and count two kinds of terms: each model with itself, and each pair of different models.`,1]]);
Q.hints('covariance-estimation',[
[R`Compute the two edges of the noise range from the ratio of stocks to days. Then sort the eigenvalues into those above the range and those inside. Being inside is no proof of being noise.`,1],
[R`The formula compares variances, while the question speaks about volatility, so square the allowed excess first. Then the ratio of realised to best is an equation with one unknown, the number of days.`,0],
[R`Write the demand “zero return on every day” as a system of linear equations. Compare the number of equations with the number of unknown weights and recall what rank says about the solutions.`,0],
[R`If the target is the truth, how far is it from the truth? For the second part express both $\alpha^2$ and $\beta^2$ through $\delta$, and note when the two get equal weight.`,1]]);
})();
