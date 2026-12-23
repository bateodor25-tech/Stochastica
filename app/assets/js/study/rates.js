(function(){'use strict';const R=String.raw,Q=window.Q;
Q.hints('markets-and-instruments',[
[R`Which prices did you really pay and receive? A buyer pays the ask and a seller gets the bid. Repeat the calculation with mid prices: the gap is the cost of the spread.`,0],
[R`Follow the account of the short seller: the cash in it stays fixed while the cost of buying back moves with the price. The call comes when the rest falls to the required share of that cost.`,0],
[R`Give each of the three 100 euros and follow them day by day. Ask how large the position of the fund is on the second morning, and what it had to do to get there.`,0],
[R`Ask of each event whether money left the company. A split changes only the number of shares, a dividend takes cash out. Then check what each kind of index looks at.`,1],
[R`Write the critical price as a fraction of the starting price and take its logarithm. The chance of touching a level before a date follows from the reflection principle.`,1]]);
Q.hints('time-value',[
[R`Both are one payment moved back in time, with two different factors. To explain the gap, turn the continuous rate into the yearly rate that has the same effect.`,1],
[R`Work in months. The loan equals the present value of all payments, and what is still owed later equals the present value of the payments that are left.`,0],
[R`Write down the payment in year $t$, discount it, and pull out what does not depend on $t$. What remains is a geometric series, and its ratio tells you why $g<r$ is needed.`,0],
[R`The goal is stated in what money buys today. Either let the goal grow with prices and discount with the money rate, or use the real rate throughout. Both must agree.`,0],
[R`Set the net present value to zero and multiply by $(1+r)^2$. You get a quadratic equation in $1+r$. Then ask between or outside which roots the value is positive.`,0]]);
Q.hints('valuing-a-share',[
[R`This is cash that grows for ever at a constant rate. In the first part the return is known and the price is wanted, in the second part it is the other way round.`,0],
[R`The cash flow goes to all providers of capital, so the formula gives the value of the whole firm. Who has to be paid before the shareholders? Debt stays fixed when the firm shrinks.`,0],
[R`For each company ask what new capital earns compared with what investors demand. The share of earnings that must be reinvested is the growth divided by the return on new capital.`,1],
[R`A multiple of next year’s earnings is a formula in disguise. Set the price-earnings ratio with constant growth equal to the multiple and solve for the growth.`,0],
[R`Compute the value for each growth rate first and average afterwards. Then look at the shape of $\frac1{r-g}$ as a function of $g$ and think of Jensen’s inequality.`,0]]);
Q.hints('duration-convexity',[
[R`Discount each payment and divide by the price: these shares are the weights of the payment dates. Before you compute, ask on which side of the tangent the true curve lies.`,1],
[R`Differentiate the price of the perpetuity with respect to the yield and divide by the price. For the zero-coupon bond the only payment date is already the average date.`,0],
[R`Two conditions fix the two amounts: together they have the present value of the debt, and their average payment date is the date of the debt.`,1],
[R`Write $D$ and $C$ as averages of $t$ and of $t^2$ with the same weights. A variance is the mean of the squares minus the square of the mean. For the second part use the quotient rule.`,0]]);
Q.hints('yield-curve',[
[R`In the price of the new bond only one discount factor is unknown, since the first three are already known. The rate for year four alone compares two neighbouring factors.`,0],
[R`Compute $x$ and $e^{-x}$ first, then the two loadings. For the explanation remember that a zero rate is an average over all years, while a forward describes one moment.`,0],
[R`Do not compare the yields. Price each bond by discounting every payment at its own zero rate, and see which yield that fair price has.`,0],
[R`For (b), what does it mean if a payment in twelve years costs more than one in ten years? For (c), a matrix with equal variances has eigenvectors that you can guess.`,1]]);
Q.hints('forward-rates',[
[R`Lending for two years must bring the same as lending for one year and then for the second at the forward rate. Think of the zero rate as an average and the forward as the marginal rate.`,1],
[R`The contract pays the difference between the market rate and the agreed one at the end of the period. One year earlier this amount is worth less. On signing day the forward replaces the market rate.`,0],
[R`Split the profit into the exchange at the end of the first year and the value of the four years that remain. The new discount factors are ratios of the old ones.`,1],
[R`Set the value of the swap to zero and solve for $K$: what stands in front of each forward rate is its weight. Then use that an average lies between the smallest and the largest value.`,1]]);
Q.hints('short-rate-models',[
[R`The expected gap to the normal level shrinks exponentially. The short rate at a fixed date is normal, so the last question is only a distance in standard deviations.`,1],
[R`Two different levels are at work: the one rates really move towards and the one used for pricing. Ask which of the two a bond price contains and what separates them.`,1],
[R`With $r_0=b$ the expected path is flat, so the average rate gives no difference. What is left is the term with half the variance of the integrated rate.`,0],
[R`In this model $B(T)$ says by which fraction a bond price reacts to the short rate. Choose the amount sold so that the two reactions in money cancel.`,1]]);
Q.hints('company-accounts',[
[R`Machines grow by what is bought and shrink by wear, which gives the investment. Then ask of every change whether it ties up cash or releases it.`,1],
[R`Turn the 36 days into receivables: that is the same share of yearly sales as 36 days are of 360. Then separate what happens once from what is repeated with every new sale.`,0],
[R`Draw a small table with one row for each year’s spending and spread it over five columns. The part of each amount that has not been charged yet stands on the balance sheet.`,1],
[R`Growth without help means a free cash flow of zero, so the profit must equal the increase in capital. Capital is proportional to sales, which gives its size at the start.`,0]]);
})();
