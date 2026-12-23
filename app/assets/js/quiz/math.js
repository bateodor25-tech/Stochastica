/* Three questions at the end of every chapter of part 1. Rules: docs/QUIZ.md */
(function(){'use strict';const R=String.raw;

Q.quiz('sums-and-limits',[
 {k:'idea',q:R`Contract A pays 100 euros every year for ever, starting in one year. Contract B is the same, but it also pays 100 euros today. The interest rate is 4% a year. How much more is B worth today?`,
  o:[R`100 euros`,R`104 euros`,R`2,500 euros`,R`Nothing, since both go on for ever`],calc:'100/.04+100-100/.04',
  why:R`<p>B is A plus one payment that arrives now, and money that arrives now is not discounted. So the difference is 100 euros at any interest rate. The 2,500 euros are the value of A itself, $\frac{100}{0.04}$. An endless sum can have a finite value, so one more payment does count.</p>`},
 {k:'use',q:R`A foundation gives 50 euros today. Every year after that it gives 80% of the gift of the year before, for ever. What do all the gifts add up to, without any discounting?`,
  o:[R`250 euros`,R`200 euros`,R`62.5 euros`,R`No finite amount`],calc:'50/(1-.8)',
  why:R`<p>The ratio is $x=0.8$, so the sum is $50\cdot\frac{1}{1-0.8}=50\cdot5=250$ euros. The answer 200 leaves out the gift of today. The answer 62.5 divides by $x$ and not by $1-x$. The total is finite because the ratio lies between $-1$ and $1$.</p>`},
 {k:'limit',q:R`You add positive terms one by one, for ever. You know only that the terms shrink towards zero. What can you say about the total?`,
  o:[R`It can be finite or infinite, depending on how fast they shrink`,R`It is finite, since late terms add almost nothing`,R`It is infinite, since there are infinitely many terms`,R`It is finite once a computer shows that the total stops moving`],
  why:R`<p>Terms that shrink are not enough. The terms $1,\frac12,\frac14,\frac18,\dots$ add up to 2, but $1,\frac12,\frac13,\frac14,\dots$ grow without limit. What matters is how fast they shrink. A computer cannot decide it, because the second sum grows so slowly that it seems to stand still.</p>`}]);

Q.quiz('exponentials-and-logs',[
 {k:'idea',q:R`You put 100 euros in an account at 10% a year. The bank adds the interest yearly, then monthly, then daily, then every second. What happens to your balance after one year?`,
  o:[R`It rises towards a ceiling near 110.52 euros`,R`It stays at 110 euros, since the rate is the same`,R`It grows without limit`,R`It rises by the same amount each time`],
  why:R`<p>Interest on interest helps, but less and less. The balance $100\left(1+\frac{0.1}{n}\right)^n$ approaches $100\,e^{0.1}=110.52$ euros. The first change, from yearly to more often, brings the most. It does not stay at 110 euros, because interest paid early earns interest too.</p>`},
 {k:'use',q:R`Money grows at 3.5% a year with continuous compounding. After how many years has it doubled? Use $\ln2\approx0.693$.`,
  o:[R`About 19.8 years`,R`About 28.6 years`,R`About 14.3 years`,R`About 57.1 years`],calc:'Math.log(2)/.035',
  why:R`<p>Solve $e^{0.035\,T}=2$. Taking logs gives $T=\frac{0.693}{0.035}=19.8$ years. The answer 28.6 is $\frac{1}{0.035}$, the time when no interest is earned on interest. Compounding makes the money double well before that.</p>`},
 {k:'limit',q:R`You hold equal amounts of two shares. Today their log returns are $+5\%$ and $-3\%$. How do you get the exact simple return of the portfolio?`,
  o:[R`Turn both into simple returns, then average`,R`Average the two log returns`,R`Add the two log returns`,R`Average the log returns, then turn the average into a simple return`],
  why:R`<p>Log returns add over time, not across assets. Across positions it is money that adds up, and money follows simple returns. So convert each log return first, then average. If you average the logs first, you get the return of a geometric mean, which is a little too low.</p>`}]);

Q.quiz('derivatives',[
 {k:'idea',q:R`The value of a position is a smooth curve in the share price. At a price of 50 euros its slope is 0.4, and the curve bends upward. The share rises to 51 euros. What does the position gain?`,
  o:[R`A little more than 0.4 euros`,R`A little less than 0.4 euros`,R`Exactly 0.4 euros`,R`40% of its value`],
  why:R`<p>The slope 0.4 holds at one point only. Because the curve bends upward, the slope grows along the way, so the gain is somewhat above $0.4\cdot1$ euros. Exactly 0.4 would need a straight line. A slope is a change in value per euro of the share price, not a percentage of the value.</p>`},
 {k:'use',q:R`What is the slope of $f(x)=(2x+1)^3$ at $x=1$?`,
  o:[R`$54$`,R`$27$`,R`$18$`,R`$12$`],calc:'3*(2*1+1)**2*2',
  why:R`<p>The chain rule multiplies the outer slope by the inner slope: $f^{\prime}(x)=3(2x+1)^2\cdot2$. At $x=1$ this is $3\cdot9\cdot2=54$. The answer 27 forgets the inner slope 2, which is the most common slip. The answer 18 forgets the factor 3 from the power.</p>`},
 {k:'limit',q:R`On its last day a call option pays $\max(S-100,0)$ euros, where $S$ is the share price. What is the slope of this payoff at exactly $S=100$?`,
  o:[R`It has no slope there, as the two sides differ`,R`0.5, the average of the two sides`,R`0, because the payoff there is zero`,R`1, because the payoff starts to rise there`],
  why:R`<p>Coming from the left the slope is 0, coming from the right it is 1. A derivative exists only if both sides agree, so there is none at the corner. The value 0.5 looks like a fair compromise, but it describes neither side. A zero payoff says something about the height, not about the slope.</p>`}]);

Q.quiz('taylor-series',[
 {k:'idea',q:R`You replace a smooth curved function by its tangent line at one point. You use it at a small distance from that point. Then you halve the distance. What happens to the error?`,
  o:[R`It falls to about a quarter`,R`It falls to about a half`,R`It falls to about an eighth`,R`It stays about the same`],
  why:R`<p>The error of a tangent line looks like the first term left out, $\frac12f^{\prime\prime}(a)h^2$. With half the distance the square is a quarter as large. A half would be right for an error in proportion to $h$. An eighth belongs to a copy that also has the curvature.</p>`},
 {k:'use',q:R`An option has a slope (delta) of 0.5 and a curvature (gamma) of 0.04 per euro. The share rises by 5 euros. Estimate the change in the option price with slope and curvature.`,
  o:[R`3.0 euros`,R`3.5 euros`,R`2.6 euros`,R`2.5 euros`],calc:'.5*5+.5*.04*5**2',
  why:R`<p>Slope: $0.5\cdot5=2.5$. Curvature: $\frac12\cdot0.04\cdot5^2=0.5$. Together 3.0 euros. The answer 3.5 forgets the factor $\frac12$. The answer 2.6 forgets to square the move. The answer 2.5 uses the slope alone and misses the bend.</p>`},
 {k:'limit',q:R`A price goes up or down by the same small amount, each with probability one half. You want the average change of a curved function of this price. Which Taylor term matters most?`,
  o:[R`The second-order term, because squares do not cancel`,R`The first-order term, because it is the largest`,R`None, because ups and downs cancel in every term`,R`The third-order term, because it keeps the sign`],
  why:R`<p>The first-order term is large in each move, but it is $+$ half of the time and $-$ the other half, so its average is zero. The third-order term cancels in the same way. The square of the move is positive both times. That is why curvature decides averages.</p>`}]);

Q.quiz('integrals',[
 {k:'idea',q:R`The waiting time for an order, in hours, has a density equal to 4 at the point 0.1. What does this number tell you?`,
  o:[R`Near 0.1, a short interval has probability about 4 times its width`,R`There is a mistake, because a density cannot be larger than 1`,R`The order arrives after exactly 0.1 hours with probability 4%`,R`A wait near 0.1 hours is four times as likely as any other wait`],
  why:R`<p>A density is a height. Only an area is a probability: height times width. An interval of 0.01 hours around 0.1 has probability about $4\cdot0.01=4\%$. The height may exceed 1, as long as the total area is 1. A single exact value has no width, so its probability is zero.</p>`},
 {k:'use',q:R`A random number $X$ lies between 0 and 1 and has density $f(x)=2x$. What is its average?`,
  o:[R`$\frac{2}{3}$`,R`$\frac{1}{2}$`,R`$\frac{1}{3}$`,R`$1$`],calc:'2/3',
  why:R`<p>The average weights every value by the density: $\int_0^1x\cdot2x\,dx=\left[\frac23x^3\right]_0^1=\frac23$. The answer $\frac12$ would be right for an even spread, but here large values are more likely. The answer 1 is the total area $\int_0^12x\,dx$, which is 1 for every density.</p>`},
 {k:'limit',q:R`The bell curve $e^{-x^2/2}$ has no antiderivative made of ordinary functions. What does this mean for the area under it between 0 and 1?`,
  o:[R`It exists, and thin rectangles give it as precisely as you like`,R`It does not exist, because an area needs an antiderivative with a formula`,R`It is only an approximate number, not an exact one`,R`It is infinite, as no slope matches the curve`],
  why:R`<p>An integral is defined as the limit of sums of rectangles. The antiderivative is only a shortcut. Without a formula for it, the area is still one exact number, about 0.856, and a computer finds it by adding rectangles. An antiderivative exists too. It just cannot be written with ordinary functions.</p>`}]);

Q.quiz('optimization',[
 {k:'idea',q:R`You look for the mix with the lowest risk on a straight budget line. Rings join mixes of equal risk, and inner rings mean less risk. The ring through your present mix crosses the line. What follows?`,
  o:[R`Moving one way along the line lowers the risk`,R`Your mix is the best, because ring and line meet`,R`Any move along the line raises the risk`,R`Your mix does not respect the budget`],
  why:R`<p>If the ring crosses the line, a part of the line lies inside the ring, and there the risk is lower. So a better mix exists on the line itself. Only when ring and line just touch is there nothing left to gain. Every ring that reaches the line meets it, so meeting alone proves nothing.</p>`},
 {k:'use',q:R`Two assets are uncorrelated. Their volatilities are 10% and 30%. What share of the money goes into the first asset in the mix with the lowest variance?`,
  o:[R`90%`,R`75%`,R`50%`,R`10%`],calc:'100*(1/.1**2)/(1/.1**2+1/.3**2)',
  why:R`<p>Weight each asset by one over its variance. The variances are in the ratio $1:9$, so the weights are in the ratio $9:1$, which gives 90%. The answer 75% uses one over the volatility and forgets the square. The answer 10% gives the larger share to the riskier asset.</p>`},
 {k:'limit',q:R`A weight must lie between 0% and 100%. Your score keeps rising as the weight rises over this whole range, so its derivative is never zero. Where is the best weight?`,
  o:[R`At 100%, although the slope is not zero there`,R`Nowhere, since a maximum needs a zero derivative`,R`At 50%, in the middle of the allowed range`,R`It cannot be known without the second derivative`],
  why:R`<p>A zero derivative is required only at an interior best point. When the score rises all the way, the best allowed weight is the last one, 100%, and the slope there is still positive. This is why you always compare flat points with the ends of the range. The second derivative adds nothing here.</p>`}]);

Q.quiz('vectors-and-matrices',[
 {k:'idea',q:R`A matrix sends the arrow $(1,0)$ to $(3,1)$ and the arrow $(0,1)$ to $(0,2)$. Where does it send $(1,1)$?`,
  o:[R`To $(3,3)$`,R`To $(4,2)$`,R`To $(3,2)$`,R`To $(1.5,\,1.5)$`],
  why:R`<p>The two images are the columns of the matrix, and $(1,1)$ takes one of each: $(3,1)+(0,2)=(3,3)$. The answer $(4,2)$ comes from writing the images into the rows. An arrow that is a sum goes to the sum of the images, not to their average.</p>`},
 {k:'use',q:R`An asset pays 2 euros in state one and 1 euro in state two. You must pay 4 euros in state one and 3 euros in state two. How many units come nearest to this, in the sense of least squares?`,
  o:[R`2.2 units`,R`2.5 units`,R`0.44 units`,R`11 units`],calc:'(2*4+1*3)/(2*2+1*1)',
  why:R`<p>Project $b=(4,3)$ onto $a=(2,1)$: $\frac{a\cdot b}{a\cdot a}=\frac{8+3}{4+1}=2.2$. The answer 2.5 averages the two ratios $\frac42$ and $\frac31$, but the state with the larger payoff must count more. The answer 0.44 divides by $b\cdot b$. The answer 11 forgets to divide.</p>`},
 {k:'limit',q:R`Two shares have almost the same payoffs. Solving for the holdings gives $+250$ and $-248$. You change one input by 1% and get completely different holdings. What is going on?`,
  o:[R`The determinant is near zero, so small errors are blown up`,R`The program is wrong, because linear equations are stable`,R`The shares are independent, so each holding is free`,R`The matrix has no inverse, so any answer it gives is made up`],
  why:R`<p>Solving means dividing by the determinant. With two nearly equal columns it is close to zero, so a small change in the input becomes a huge change in the answer. The inverse does exist and the arithmetic is right. The problem is that the holdings mostly show the noise in the inputs.</p>`}]);

Q.quiz('eigenvalues',[
 {k:'idea',q:R`Which of these arrows is only stretched, and not turned, by the matrix $\begin{pmatrix}2&1\\1&2\end{pmatrix}$?`,
  o:[R`$(1,-1)$`,R`$(1,0)$`,R`$(1,2)$`,R`$(2,1)$`],
  why:R`<p>Try each one. $(1,-1)$ becomes $(2-1,\,1-2)=(1,-1)$. It keeps its direction, with factor 1, so it is an eigenvector. $(1,0)$ becomes $(2,1)$, $(1,2)$ becomes $(4,5)$ and $(2,1)$ becomes $(5,4)$. All three point in a new direction. A factor of 1 is a perfectly good eigenvalue.</p>`},
 {k:'use',q:R`A covariance matrix is $\begin{pmatrix}5&2\\2&2\end{pmatrix}$. What is its largest eigenvalue?`,
  o:[R`$6$`,R`$5$`,R`$7$`,R`$9.75$`],calc:'(5+2)/2+Math.sqrt(((5-2)/2)**2+2**2)',
  why:R`<p>Use $\frac{5+2}2\pm\sqrt{\left(\frac{5-2}2\right)^2+2^2}=3.5\pm2.5$, so the eigenvalues are 6 and 1. Check: they add up to 7 and multiply to $5\cdot2-2\cdot2=6$. The answer 5 ignores the covariance. The answer 7 is the sum of both. The answer 9.75 forgets the square root.</p>`},
 {k:'limit',q:R`Yesterday a program gave $(0.7,\,0.7)$ as the main direction of two shares. Today, with one more day of data, it gives $(-0.7,\,-0.7)$. What has most likely happened?`,
  o:[R`Nothing, because both signs describe one direction`,R`The market has turned from rising to falling`,R`The two shares now have a negative correlation`,R`The largest eigenvalue has become negative`],
  why:R`<p>If $v$ is an eigenvector, so is $-v$, and a program may return either. The line through both is the same. A negative correlation would show as opposite signs inside the arrow, such as $(0.7,-0.7)$. The eigenvalue is a variance here, so it cannot be negative.</p>`}]);

Q.quiz('differential-equations',[
 {k:'idea',q:R`Two interest rates follow the same rule $\frac{dx}{dt}=-k(x-4)$, in percent. One starts at 2%, the other at 9%. What is true of their paths?`,
  o:[R`Both gaps to 4% are halved in the same time`,R`Both rates move by the same number of points each year`,R`The paths cross before they settle near 4%`,R`The rate from 2% goes past 4% and comes back`],
  why:R`<p>The gap to the level is $(x_0-4)e^{-kt}$. The factor $e^{-kt}$ is the same for both, so each gap halves every $\frac{\ln2}k$ years. The rate at 9% moves by more points, since it is further away. Paths of one rule never cross, and the pull fades to zero at 4%, so nothing goes past it.</p>`},
 {k:'use',q:R`A spread is at 28 and is pulled to its level of 20. There are no shocks. The gap is halved every 5 days. Where is the spread after 15 days?`,
  o:[R`At 21`,R`At 20`,R`At 3.5`,R`At 22.7`],calc:'20+8*.5**(15/5)',
  why:R`<p>The gap is 8. In 15 days it is halved three times: $8\to4\to2\to1$. So the spread stands at $20+1=21$. The answer 20 takes away 4 every 5 days, as if the pull never weakened. The answer 3.5 halves the spread itself and not its gap. The answer 22.7 divides the gap by three.</p>`},
 {k:'limit',q:R`You simulate a smooth pull to a level with Euler’s method. The result jumps above and below the level, with growing swings. What should you try first?`,
  o:[R`Run it again with a smaller time step`,R`Replace the equation, because it is unstable`,R`Let it run longer`,R`Make the pull stronger`],
  why:R`<p>The true path moves smoothly to the level and never swings. Euler’s method with a large step overshoots, and for $k\,\Delta t>2$ each swing is larger than the last. So the step is the suspect, not the equation. A stronger pull makes $k\,\Delta t$ larger and the problem worse. More time only makes the swings grow.</p>`}]);

Q.quiz('numerical-methods',[
 {k:'idea',q:R`Newton’s method is close to a solution. Its last three errors were 0.1, 0.01 and 0.0001. About how large do you expect the next error to be?`,
  o:[R`About 0.00000001`,R`About 0.000001`,R`About 0.00001`,R`About 0.00005`],calc:'.0001**2',
  why:R`<p>Near a normal solution each new error is in proportion to the square of the last one. Here $0.1^2=0.01$ and $0.01^2=0.0001$, so next comes $0.0001^2=0.00000001$. The number of correct digits doubles: 1, 2, 4, 8. Halving the error at each step is what bisection does.</p>`},
 {k:'use',q:R`You solve $x^2-10=0$ with Newton’s method and start at $x=3$. What is the next guess?`,
  o:[R`About 3.17`,R`About 3.33`,R`About 2.83`,R`About 4.00`],calc:'3-(9-10)/6',
  why:R`<p>At $x=3$ the function is $-1$ and its slope is $2x=6$. The step is $3-\frac{-1}{6}=3.17$, already close to $\sqrt{10}=3.162$. The answer 2.83 has the wrong sign and walks away from the solution. The answer 4 forgets to divide by the slope. The answer 3.33 is $\frac{10}3$.</p>`},
 {k:'limit',q:R`To measure the slope of a pricing formula, a colleague takes a step of $10^{-15}$, “because smaller is more accurate”. The price is around 1. What goes wrong?`,
  o:[R`The two prices agree in almost all digits, so rounding decides the result`,R`The step is still too coarse, so the curvature of the formula spoils the result`,R`The slope is zero, as no computer can store such a number`,R`The answer is right, but the computer needs far too much time to find it`],
  why:R`<p>A computer keeps about 16 digits. Two prices this close differ only in the last digit or so, and that digit is mostly rounding. Dividing by $10^{-15}$ turns it into a large error. The number $10^{-15}$ itself can be stored without trouble. The best step lies in between, not at the smallest value.</p>`}]);

Q.quiz('complex-numbers-and-fourier',[
 {k:'idea',q:R`One complex number has length 2 and angle 30 degrees. Another has length 3 and angle 45 degrees. What is their product?`,
  o:[R`Length 6, angle 75 degrees`,R`Length 5, angle 75 degrees`,R`Length 6, angle 1,350 degrees`,R`Length 5, angle 37.5 degrees`],
  why:R`<p>Multiplying by a complex number stretches and turns. Lengths multiply, $2\cdot3=6$, and angles add, $30+45=75$ degrees. You can see it from $e^{ia}e^{ib}=e^{i(a+b)}$. Adding the lengths mixes this up with a sum. Multiplying the angles forgets that a turn after a turn is a longer turn.</p>`},
 {k:'use',q:R`A random variable $X$ has characteristic function $\phi_X(u)$ with $\phi_X(1)=0.9$. What is the characteristic function of the sum of three independent copies of $X$, at $u=1$?`,
  o:[R`$0.729$`,R`$2.7$`,R`$0.9$`,R`$0.3$`],calc:'.9**3',
  why:R`<p>For independent variables the characteristic functions multiply: $0.9\cdot0.9\cdot0.9=0.729$. The answer 2.7 adds them. It cannot be right, because a characteristic function never has a length above 1. The answer 0.9 would mean that adding draws leaves the distribution as it was.</p>`},
 {k:'limit',q:R`The losses of two trading books tend to be large on the same days. An analyst multiplies their two characteristic functions to get the distribution of the total loss. What is wrong with the result?`,
  o:[R`Very large total losses look too rare`,R`Very large total losses look too frequent`,R`The average total loss comes out too low`,R`Nothing, since the rule holds for any two variables`],
  why:R`<p>The product rule needs independence. It treats a bad day in one book as no news about the other, so two bad days together look like a rare accident. In truth they come together, and the tail is fatter. The average is not affected, because averages add with or without independence.</p>`}]);
})();
