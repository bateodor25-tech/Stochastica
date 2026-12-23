(function(){'use strict';const R=String.raw,Q=window.Q;

Q.hints('learning-from-data',[
 [R`Each loss is looking for a different summary of the five numbers. Recall which one has balanced deviations and which one has as many outcomes below it as above.`,1],
 [R`Move $c$ up by a tiny amount and ask what you save and what you pay, each with its probability. At the best $c$ the two cancel.`,0],
 [R`The fitted model loses a little for every number it has to estimate. Take the chapter’s approximation for $R^2$ on new data and find the $n$ at which gain and loss are equal.`,0],
 [R`Two separate questions. For the guarantee, the winner is one of many rules, so all of them enter the bound. For the coin flippers, ask how far out the best of $M$ normal draws typically lies.`,1],
 [R`Sharpe ratio and $R^2$ must refer to the same period before they meet in one formula, so convert the yearly number first. For $S=0$ look at the expected return itself and not at the ratio.`,0]]);

Q.hints('gradient-descent',[
 [R`Follow the distance to the minimum instead of $w$ itself. Each step multiplies this distance by the same factor, which depends on the step size and the curvature.`,1],
 [R`For two standardised signals the matrix of second derivatives is the correlation matrix. Find its two eigenvalues, take their ratio, and turn “100 times smaller” into an equation with logarithms.`,1],
 [R`The wandering distance is the square root of the long-run variance. So ask what halving the distance demands of the variance, and then which of the two knobs, batch or step, delivers it.`,1],
 [R`Look at the loss along the straight line of the step, as a function of one variable. You know its slope at the start and an upper limit for its curvature, so you can bound its value at the end.`,1],
 [R`Write the error after $t$ steps in one eigen-direction, using that the start is zero. Then expand both multipliers for very small $\lambda$ and compare the terms of first order.`,1]]);

Q.hints('regularization',[
 [R`With uncorrelated signals each coefficient can be treated alone. Lasso subtracts the same amount from every size, ridge divides every one by the same number.`,0],
 [R`The penalty compares two uncertainties: the noise in the estimate, which falls with $n$, and the spread of the coefficients you find plausible. Keep all of them in percent.`,0],
 [R`Both columns are the same, so the forecast depends only on the sum of the two coefficients. Fix the sum and ask which split each penalty prefers, then choose the best sum.`,2],
 [R`First find the standard error of the coefficient of a useless signal. Everything else is the question of how many standard errors the price $\lambda$ is away, from zero or from the true coefficient.`,1],
 [R`Try to write the penalty as a sum of squared errors of the form (observed minus predicted). Which rows of features and which outcome would produce exactly these terms?`,0]]);

Q.hints('logistic-regression',[
 [R`Probabilities do not add up, log-odds do. Translate the starting probability into log-odds, add the effect of the debt there, and translate back.`,1],
 [R`Write the expected profit of one loan as a function of the default probability. The bank is indifferent where it is zero, which is the rule for unequal costs with margin and loss as the two prices.`,0],
 [R`The mixture in the training sample acted as a prior that is not true. Work with odds: separate what the features say from the prior the analyst built in, then put in the real one.`,1],
 [R`Turn the scores into probabilities with the softmax. For the direction of the step remember that the derivative for each score is predicted minus observed, and that descent moves against it.`,1],
 [R`Show that defaulters and survivors contribute the same form, a function of $b|x|$, and look at what it does as $b$ grows. The last equation has no closed solution, so try values.`,1]]);

Q.hints('judging-a-classifier',[
 [R`Fill in the table of four outcomes first: flagged or not, defaulted or not. Every ratio in the question is one cell divided by a row total or a column total.`,0],
 [R`The AUC is the chance that a random event scores higher than a random non-event. Compare each event with each non-event, and then see that every column of the staircase counts the same wins.`,0],
 [R`Treat the days on which B says 90% as one group: the days with 10% are its mirror image. For the repair, ask what B should have said, given what happened on such days.`,1],
 [R`A trade has two outcomes, so its mean and deviation follow from the hit rate and the size of a win alone. For the streak, ask what a losing strategy looks like while no loss has come yet.`,0],
 [R`Translate the contract into odds first, so that the Kelly fraction can be applied. Then write wealth after each of the two outcomes and simplify before you take logarithms.`,1]]);

Q.hints('time-series-validation',[
 [R`List the days whose returns enter each answer. The correlation is the share of days that two answers have in common.`,0],
 [R`Ask of each training row on which day its answer is complete. Before the block it must be complete when the test starts, after the block it must start when the last test answer has ended, plus the embargo.`,0],
 [R`A test is a choice of hidden blocks, so count choices. For the complete histories, count how often one particular block is hidden over all tests.`,0],
 [R`Find how far the measured Sharpe ratio of a strategy without skill strays from zero over five years. The team then shows you the best of ten such draws.`,1],
 [R`Write every $x_s$ as a sum of independent steps. Then most products have expectation zero, and it remains to count in how many of the values the step from $t$ to $t+1$ is contained.`,1]]);

Q.hints('support-vector-machines',[
 [R`Everything is measured with the length of $w$. For each stock compute $f$ first, then multiply it by its label: that product decides whether the point is safe, inside the street or on the wrong side.`,1],
 [R`Compute the inner product first for the kernel, then multiply the two maps coordinate by coordinate. For the count, sort the coordinates into constant, plain, squared and mixed terms.`,1],
 [R`Ask what happens to the border when the point you leave out was not a support vector. That tells you which points can possibly be misjudged.`,0],
 [R`The slack variables bring one more set of conditions and so one more set of multipliers. Set the derivative with respect to the slack to zero and see what survives of these multipliers.`,1],
 [R`With an extremely narrow kernel no point feels any other, so on the training points $f$ has a very simple form. Assume that every point lies exactly on the edge of the street and use the balance condition.`,1]]);

Q.hints('decision-trees',[
 [R`There are three places to cut. For each one you need the two averages and the two group sizes, and nothing else. The largest gain wins.`,1],
 [R`Impurity after the cut is the average over the two groups, weighted by their sizes. A group in which everybody has the same outcome has none.`,1],
 [R`Pick any first cut and look at who is on each side of it. Compare the averages of the two sides, and remember that the gain depends on nothing but their difference.`,0],
 [R`Compare how much variation each extra leaf saves, for the small pair and for the whole branch. Remove the weakest, then compute again, because the branch that is left has changed.`,1],
 [R`The error has two parts that pull in opposite directions: a leaf that is wide hides the slope inside it, a leaf that is narrow averages few cases. Write both in terms of $L$ and minimise the sum.`,1]]);

Q.hints('random-forests',[
 [R`The variance of a forest has a part that more trees remove and a part that they do not. Compute both for each forest and compare what remains with very many trees.`,1],
 [R`A row is left out of a bootstrap sample when every single draw misses it. The same reasoning, applied to trees in place of draws, answers the last part.`,1],
 [R`Divide the part of the variance that shrinks with $B$ by the part that stays. The variance of a single tree then drops out.`,0],
 [R`Start with one tree: its prediction is an average over the rows that share a leaf with $x$, counted as often as they were drawn. Then average over the trees and collect what stands in front of each $y_i$.`,1],
 [R`The decision is a yes-or-no variable, which settles the first variance. For the second, a bagged decision is the share of bootstrap means below $c$; think about what happens when a variable is put into its own distribution function.`,1]]);

Q.hints('gradient-boosting',[
 [R`For squared loss the first derivative is minus the error and the second is the same for every stock. So the best leaf value is a sum of errors divided by a count, and the penalty is added to the count.`,1],
 [R`With small steps the distance travelled depends on the product of learning rate and number of trees. For the remaining error, ask what share each perfect round leaves over.`,0],
 [R`Recall what the first-order conditions of least squares say about the relation between the errors and every feature. That is all the second regression gets to see.`,0],
 [R`Look at the sum of the errors on each side of either split. If both sums are the same as in an empty model, the stump has nothing to add, and the next round starts from the same place.`,0],
 [R`Differentiate the loss through $p$ with the chain rule, using the slope of the logistic curve. For the exact value ask which constant probability fits a group of months best.`,1]]);

Q.hints('feature-importance',[
 [R`Shuffling replaces a value by that of another stock, so the error contains the difference of two independent draws. Write the squared error before and after, with the noise in both.`,0],
 [R`The model spreads the effect over the copies, so find the coefficient of one copy first. Shuffled together with one permutation, the copies still move as a single feature.`,1],
 [R`Three of the four scores average over the other signal, which is zero on average. For the permutation score write the error with a shuffled value and square it before you average.`,1],
 [R`With two features there are just four coalitions and two orders of arrival. Find the value of each coalition by averaging over the missing feature, then average what $x_1$ adds in the two orders.`,1],
 [R`With the continuous feature held at its average, the question becomes a tail probability of a single standard normal. Remember that a square exceeds a limit on both sides.`,1]]);

Q.hints('clustering',[
 [R`With two centres on a line, the border lies half way between them. Alternate: border, groups, new centres, until nobody changes sides. Do both starts to the end before comparing.`,1],
 [R`The correlation distance is a real distance between points, so the three stocks form a triangle. Limit the third side first and translate back into a correlation at the very end.`,1],
 [R`Ask what the silhouette measures for a stock at the far end of a long, thin group. Its own members can be further away than the neighbours in the next group.`,0],
 [R`The M-step is ordinary averaging with weights, where each observation counts with its responsibility. Find the total weight first, and use the new mean when you compute the variance.`,1],
 [R`Look at one group and measure its members from the overall average instead of their own. The extra amount depends on nothing but the group’s size and where its centre lies.`,0]]);

Q.hints('hidden-markov-models',[
 [R`Two moves, in this order: let the chain run for one night, then weigh the two states with the densities of what you saw. Divide by the sum at the end.`,1],
 [R`Use odds, because every day multiplies them by its likelihood ratio. But the chain moves before each observation, so begin with what this step does to a very small belief.`,1],
 [R`For a single day, add up all paths that pass through a state on that day. For the best path, compare whole paths. The two answers need not fit together.`,1],
 [R`Treat every calm day as one trial with two outcomes. The mean length of a spell comes from the chance of leaving, so carry the uncertainty of that chance over to the length.`,1],
 [R`Without switching, the prediction step leaves the odds alone, and each day multiplies them by a ratio of densities. Take logarithms, then the average of $x^2$ in a storm.`,1]]);

Q.hints('neural-networks',[
 [R`Every neuron has one weight for each input and one bias. Count layer by layer, where the outputs of one layer are the inputs of the next.`,0],
 [R`A ReLU neuron is zero up to its fold and a straight line after it. Build the payoff from left to right: at each kink add a neuron that changes the slope by the right amount.`,1],
 [R`Go backwards from the output and look at what each slope is multiplied by. A product with a factor of zero stays zero. In the second case compare the two neurons with each other.`,1],
 [R`Find how the mean square changes in one layer: it depends on the number of inputs, the variance of the weights and the half that ReLU cuts away. Then the layers multiply.`,1],
 [R`For any random forecast the expected squared error is the squared error of its mean plus its variance. The switches are independent, so the variance is a simple sum.`,1]]);

Q.hints('sequence-models',[
 [R`Each step multiplies the influence by the same factor, the weight times the slope. The LSTM does the same with its forget gate, so the last part asks for a root.`,1],
 [R`Follow the denominator of the softmax. In the correct version the hidden day is absent from it, in the wrong version it has already been counted.`,1],
 [R`Match the letters: the variance is the hidden state, the squared return is the input. Then differentiate one step and chain the steps together.`,1],
 [R`Give the days new places and see what moves along: scores, values and the sum in the denominator. For the second part, exchange two days and look at the weighted average.`,1],
 [R`The forecast contains the target as one of its terms, and all other terms are independent of it. So the covariance has a single source. Then divide by the two deviations.`,1]]);

Q.hints('reinforcement-learning',[
 [R`Greedy looks at the averages. UCB adds a margin that is wide for a broker who was rarely tried. Compute the margin of each and compare the sums.`,1],
 [R`If waiting is right once, it is right each time, because the situation after a failure is the same as before. That gives one equation in which $V$ appears on both sides.`,1],
 [R`Every round multiplies the largest possible error by the discount factor. Solve for the number of rounds with logarithms, and read the sum of all discount factors as a horizon.`,1],
 [R`The manager looks at the median. Ask what the average is in the table, and which kind of distribution puts the two in opposite order. Then ask which runs a desk would notice.`,0],
 [R`The largest of several unbiased estimates is not unbiased. Find its mean for five normal draws, then follow what happens when the step before uses this value as its target.`,1]]);

Q.hints('ml-portfolios',[
 [R`Three separate readings of one correlation: squared it is a share of variance, times the root of the number of bets it is a ratio, and against its own monthly error it is a test.`,1],
 [R`Net gain is gross gain minus cost times turnover, a straight line in the cost for each version. One question asks where a line reaches zero, the other where two lines cross.`,1],
 [R`The mean of the active return does not change, so look at its variance. Split it into the part from independent surprises, which grows with $N$, and the part from the factor, where the exposures add up.`,1],
 [R`Invert the two-by-two correlation matrix and watch the sign of each weight. Then ask what signal 2 still says once signal 1 is known.`,1],
 [R`Insert the position into the utility and take expectations over both the true return and the error. You need two averages, that of $\hat\mu\mu$ and that of $\hat\mu^2$. The result is a parabola in $k$.`,1]]);
})();
