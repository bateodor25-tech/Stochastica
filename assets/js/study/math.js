(function(){'use strict';const R=String.raw,Q=window.Q;
Q.hints('sums-and-limits',[
[R`Cut the decimal into blocks of two digits. How many times smaller is each block than the one before it? That turns the decimal into a sum you know.`,1],
[R`The loan is fair when the payments, valued today, equal the sum you receive. Equal yearly payments are an annuity. For the interest, ask what is owed during the first year.`,1],
[R`Write today’s value of the dividends of years 1, 2 and 3 under each other and divide neighbours. The ratio is always the same, so an endless sum with equal ratios is hiding here.`,0],
[R`Add the left side of $(k+1)^3-k^3$ for $k=1,2,3$ and watch what cancels. The right side contains the sum you want and two sums you already know.`,1],
[R`Factor one discount factor out of the sum, and the weighted geometric series remains. For the most valuable year, divide the value of one payment by the value of the payment before.`,1]]);
Q.hints('exponentials-and-logs',[
[R`Follow one unit of debt through twelve monthly additions of interest. The equivalent continuous rate must produce the same yearly factor, and a logarithm takes it out of the exponent.`,0],
[R`Work out the two simple returns first, then the two log returns. Compare each average with what your wealth did from the start to the end.`,0],
[R`What is left is multiplied by the same factor every day. The unknown number of days stands in the exponent, and only a logarithm brings it down.`,0],
[R`The two years of a pair always occur together, so combine them into one factor before you think about twenty years. Order does not matter when you multiply.`,0],
[R`Do not expand the power itself. Take its logarithm, so that the exponent becomes a factor, use the given approximation there, and undo the logarithm at the end.`,1]]);
Q.hints('derivatives',[
[R`Name the structure first: (a) is a product with a chain inside, (b) is a function of a function, and (c) becomes a plain power once you write it with a negative exponent.`,1],
[R`Write your wealth in euros as one formula with two variables. For each partial derivative freeze the other variable, then add the two effects of the small moves.`,1],
[R`Two different errors are at work, and one shrinks with $h$ while the other grows. Think of how many digits of $e^h$ a computer can store when $h$ is tiny.`,1],
[R`The equation holds for every $a$, so you may differentiate both sides with respect to $a$. At the end choose the value of $a$ that brings back the original prices.`,1]]);
Q.hints('taylor-series',[
[R`Choose a centre where the root is known exactly and which lies close to the number you want. The first term you leave out tells you the size of the error.`,1],
[R`Duration is the first-order term and convexity the second-order term of the same expansion. Mind the factor one half, and use the yield change as a decimal number.`,1],
[R`Average simple returns do not describe one investor, but logs add up over the days. Expand the log of an up day and of a down day to second order and see what survives.`,1],
[R`Break even means that the daily gain from curvature equals the daily loss from time. Write that as one equation and look for factors that stand on both sides.`,0],
[R`Expand $f(x+h)$ and $f(x-h)$ separately, up to the fourth power of $h$, and add them. Pay attention to the signs of the odd powers.`,1]]);
Q.hints('integrals',[
[R`With a changing rate the growth factors of all short moments multiply, so their exponents add. Adding continuously is integrating. The equivalent constant rate must have the same total exponent.`,1],
[R`The total and the tail are plain exponential integrals with different lower ends. For the average, the factor $t$ becomes simpler when you differentiate it, which points to integration by parts.`,1],
[R`The payoff is zero below $k$, so start the integral there and split it into two. For one part you need a function whose slope is $x\varphi(x)$.`,1],
[R`The mean and the variance need the integrals of $x f(x)$ and $x^2 f(x)$. Replace the upper end by a number $b$ and look at what happens to each as $b$ grows.`,1],
[R`Put both exponents together and complete the square. The product is again a bell curve, moved to a new centre, times a constant. What remains is one area under the normal curve.`,1]]);
Q.hints('optimization',[
[R`The profit rate is a product: one factor grows with the distance and the other shrinks. At the best distance the slope is zero. The sign of the slope on each side shows what kind of point it is.`,0],
[R`The two gradients must point in the same direction. Express $x$ and $y$ through $\lambda$ and let the budget fix it. Then remember what $\lambda$ measures when the budget changes.`,1],
[R`Use the minimum-variance formula for two assets and do not be alarmed by a negative weight. Without short selling, look at the slope of the variance at the edge of the allowed range.`,0],
[R`Set both volatilities equal in the minimum-variance formula before you insert any number, and see whether the correlation survives. It may matter for the risk even if it does not for the weights.`,0],
[R`Without correlation the variance is a sum of separate squares. Lagrange gives one short condition for each asset, all with the same $\lambda$. The rule that the weights add up to 1 fixes it.`,1]]);
Q.hints('vectors-and-matrices',[
[R`The return is one dot product. For the risk build the covariance matrix from volatilities and correlations, multiply it by the weights first, and only then take the dot product with the weights.`,1],
[R`The columns of a product are the images of the columns of the second matrix. To find the inverse, describe in words what $A$ does to a point and then describe how to undo it.`,0],
[R`Look for a mix of stock and bond that pays what the put pays in both states. That is two equations with two unknowns. For the comparison, write down the payoffs state by state.`,0],
[R`There are more assets than states, so one asset must be a mix of the others. Find the mix that copies its payoff and compare the two prices.`,1],
[R`Use Lagrange’s condition with the matrix form of the two gradients. The multiplier stays unknown until the very end, when the weights have to add up to 1.`,1]]);
Q.hints('eigenvalues',[
[R`Use the sum and the product of the eigenvalues, which are the trace and the determinant. The two assets are interchangeable, which already suggests what the special directions look like.`,0],
[R`Build the covariance matrix first. Trace and determinant give a quadratic equation for the eigenvalues, and the trace is also the total variance you need for the share.`,1],
[R`Try a vector whose entries are all equal, then a vector whose entries add up to zero. For the lowest correlation, recall which sign an eigenvalue of a correlation matrix may not have.`,1],
[R`Fill the matrix row by row: each new entry must make $LL^\top$ reproduce one entry of the covariance matrix. Both returns then share the first random draw.`,0],
[R`After the numbers, write the starting vector as a mix of the two eigenvectors of $A$. Each multiplication stretches the two parts by different factors, and their ratio sets the speed.`,0]]);
Q.hints('differential-equations',[
[R`This is the pull to a level: the gap to the target shrinks exponentially, not the rate itself. The average over a period is the integral of the path divided by its length.`,0],
[R`The balance grows for two reasons, interest and new savings. Treat the savings as an input from outside: each small payment grows for the time that is left after it arrives.`,1],
[R`Rewrite the rule so that the distance from a fixed level appears. At that level spending equals interest. The balance moves away from it, and the money ends when the path reaches zero.`,1],
[R`Bring everything with $x$ to one side and $dt$ to the other. The hint splits the left side into two terms whose antiderivatives are logarithms. Combine these before you solve for $x$.`,1],
[R`Go one derivative at a time: first $V_S$, then $V_{SS}$, then $V_t$. The variable $z$ depends on both $S$ and $\tau$, so $u$ changes with time in two ways.`,1]]);
Q.hints('numerical-methods',[
[R`Each bisection step halves the width of the bracket, so ask how many halvings are needed. For Newton, feed the error of one step into the rule for the error of the next.`,0],
[R`Write down the slope of $\frac1x-a$ and insert it into Newton’s step. Simplify before you compute: the fraction inside disappears. To follow the error, look at $1-ax_n$.`,0],
[R`Write the total error as a sum of two parts, one that grows with $h$ and one that shrinks. Count how many rounded values of $f$ enter the numerator, then minimise over $h$.`,1],
[R`Do one Newton step in general and see what fraction of the distance is left. Then check which condition of the theorem fails: look at the slope exactly at the solution.`,0]]);
Q.hints('complex-numbers-and-fourier',[
[R`For the first way, square three times in a row. For the second, find the length and the angle of $1+i$. In a power, lengths are multiplied and angles are added.`,0],
[R`Square $e^{i\theta}$ once as an exponential and once as a sum of cosine and sine. Two complex numbers are equal only if both their real and their imaginary parts agree.`,1],
[R`Average the square of the series. Products of two different waves average to zero over a full turn, so only the squares of the single waves remain. Then insert the known coefficients.`,1],
[R`For the inversion, combine the two exponentials into one and take the real part of the result. For the average, use the rule for sums and then the rule for scaling a variable.`,0]]);
})();
