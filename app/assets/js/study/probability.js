(function(){'use strict';const R=String.raw,Q=window.Q;
Q.hints('counting-and-probability',[
[R`Does the order in which the stocks are bought matter? For the second part, put stock 7 into the portfolio first and count how many ways the remaining places can be filled.`,0],
[R`“At least two the same” hides many cases: one pair, two pairs, three alike. Its opposite is one simple case, so count that and subtract.`,1],
[R`Find the chance of a perfect record for one manager, then ask when it happens to nobody. “At least one” turns into one product, because the managers are independent.`,1],
[R`Build the hand in steps: first the values, then the suits. At each step ask whether the two values have different jobs in the hand or the same job.`,1],
[R`Let $A_i$ be “trader $i$ gets the right phone”. These events overlap, so use inclusion and exclusion. First find the probability that one particular group of $j$ traders is served correctly.`,1]]);
Q.hints('conditional-probability',[
[R`Every loan belongs to exactly one rating, so split the defaults by rating and add. For the second question, ask which part of that sum comes from the C loans.`,0],
[R`Write each overall record as an average of the two conditional win rates. Then look at the weights: how often did each trader work in each kind of market?`,1],
[R`Only the overlap $P(A\cap B)$ differs between the three cases. Decide what each relationship says about the overlap, then use the rule for the union.`,1],
[R`The number of terms in the sum is random. If $N$ were known it would be an ordinary sum, so condition on $N$, then use the tower property and the law of total variance.`,1]]);
Q.hints('random-variables',[
[R`Ten bonds of one issuer are one variable multiplied by ten. Ten issuers are a sum of ten independent variables. Scaling and adding treat the variance differently.`,1],
[R`Do not look for the distribution of the number of matches. Give each trader an indicator that is 1 for the right phone, and let linearity do the rest.`,1],
[R`Start from the distribution function: rewrite the event $U^2\le y$ as an event about $U$ itself. The density is its slope. Remember that $-\ln U$ falls when $U$ rises.`,1],
[R`Returns of different years multiply, and their logarithms add. Compare the average of the logarithm with the logarithm of the average, and note how the logarithm bends.`,1],
[R`Insert the mean: write $X-c$ as $(X-\mu)+(\mu-c)$ and square. One of the three terms has expectation zero.`,1],
[R`Look for the step in the proof of the bound where something is thrown away. Which values may $X$ take if nothing is lost there? Very few values are enough.`,0]]);
Q.hints('distributions',[
[R`The wait for the first success is geometric. For the last question compare $P(X>5+k\mid X>5)$ with $P(X>k)$: what does the condition change?`,0],
[R`The next order comes at the smaller of two waiting times, and the smaller one exceeds $t$ only if both do. For the type, let the buy arrive at time $t$ and require that no sell came earlier.`,0],
[R`The logarithm of the price is normal, so the median and the probability of a loss come from there directly. The mean needs the extra term with $\frac12\sigma^2$.`,1],
[R`For a Poisson count one number fixes both the mean and the variance. Suppose the rate itself changes from day to day, and split the variance with the law of total variance.`,1],
[R`Split the total by the number of type A orders and multiply and divide by $n!$, so that the binomial theorem appears. For the second part divide one joint probability by that total.`,0]]);
Q.hints('joint-and-correlation',[
[R`The product $XY$ is 1 only when both bonds default, so its mean can be read from one cell of the table. For the total, variances add together with twice the covariance.`,1],
[R`Write the variance of $S-hF$ as a function of $h$. It is a parabola that opens upwards, so its lowest point is found with one derivative.`,1],
[R`The conditional mean of a bivariate normal shrinks the known value by $\rho$, and it does so in both directions of time. Ask how each of the two groups was selected.`,1],
[R`In the double sum separate the terms with $i=j$ from those with $i\ne j$ and count both kinds. For the last part remember what a variance can never be.`,0]]);
Q.hints('law-of-large-numbers',[
[R`The error falls with the square root of the number of runs. By what factor must it shrink here, and what does that do to the amount of work?`,1],
[R`Set the mean equal to 1.96 standard errors and solve for $n$. Afterwards compute the standard error for the short period and compare it with the mean.`,0],
[R`Compute two columns for each $n$: the distance as a number of heads, and the same distance divided by $n$. Then ask which of the two the law speaks about.`,0],
[R`The variance of a sum is the sum of all covariances. Fix one observation in the middle and add its correlations with everyone to the left and right: two geometric series.`,1]]);
Q.hints('central-limit-theorem',[
[R`Mean and standard deviation of the total grow at different speeds, one with $n$, the other with $\sqrt n$. How many standard deviations is zero away from the mean?`,1],
[R`The count jumps in whole numbers and the normal curve does not, so start half a step lower. To explain the error, think of the skewness that rare events keep.`,1],
[R`Wealth is a product, and the theorem is about sums, so go to logarithms first. Being ahead means that the sum of the yearly logarithms is above zero.`,1],
[R`Write the variance of the sum as a table of covariances. Only the diagonal and the entries right beside it differ from zero, so count how many of each there are.`,0]]);
Q.hints('fat-tails',[
[R`For a power law you never need the constant. Ask only how many times larger the loss is, and what the tail index does with that factor.`,1],
[R`Take the logarithm of each loss divided by the threshold: the Hill estimate needs only their sum and their number. The last question is the scaling rule of a power law.`,1],
[R`Use Bayes’ rule in the form with odds. For a continuous observation the strength of the evidence is the ratio of the two densities at the observed point.`,1],
[R`With two terms there are two ways to a huge sum: one enormous term, or two that are both large. Compare how fast the two probabilities shrink as $x$ grows.`,1]]);
Q.hints('bayesian-updating',[
[R`Wins are added to the first parameter and losses to the second. Think of the prior as a few trades seen earlier, and compare their number with the number of new ones.`,1],
[R`Call a default a “success” and update the flat prior. The posterior density then has only one power in it, so its tail can be integrated by hand.`,1],
[R`Treat one forecast as the prior and the other as the observation. Precisions, one over the variance, add up, and they are also the weights of the two forecasts.`,1],
[R`Given $\theta$ the trades are independent, but $\theta$ is unknown, so average over your belief. For two trades that means the average of $\theta^2$ and not the square of the average.`,1]]);
Q.hints('markov-chains',[
[R`List the paths of two steps that end in a storm; they differ in the state of the day between. For the formula you need the long-run share of calm and the factor $\lambda$.`,0],
[R`Let $g$ and $w$ be the expected years from each rating. One year always passes, then you stand where the first step took you. This gives two equations.`,1],
[R`This is the gambler’s ruin with unequal odds. With the start exactly in the middle the formula simplifies, because $1-r^{100}$ can be factored.`,0],
[R`First update the regime with today’s return, by Bayes’ rule with the two normal densities. Only then move one day ahead with the transition probabilities.`,1]]);
Q.hints('optimal-stopping',[
[R`There is no last round, so the value of going on is the same before every roll. One more roll must cost what it improves on average. Guess which faces you keep, then check.`,1],
[R`Shift and stretch the bids so that they run from 0 to 1, and express the cost of a viewing in the same unit. Then the result for evenly spread offers applies.`,0],
[R`Taking the first candidate is a separate case. For the others, sum over the place where the best one may stand and ask when the plan really reaches that place.`,1],
[R`Write the offer as $\mu+\sigma Z$, so that the condition for the threshold contains only $z$ and $\frac c\sigma$. For the integral, note what the derivative of $\varphi$ is.`,0]]);
})();
