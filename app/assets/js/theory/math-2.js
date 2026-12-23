/* Theory for pages 1.10 and 1.11. Format explained in docs/AUTHORING.md. Sources confirmed in OpenAlex. */
Object.assign(Q.lib,{
 numrec:{a:'Press, Teukolsky, Vetterling and Flannery',y:2007,t:'Numerical Recipes: The Art of Scientific Computing, 3rd ed.',p:'Cambridge University Press',k:'book'},
 goldberg:{a:'Goldberg',y:1991,t:'What every computer scientist should know about floating-point arithmetic',p:'ACM Computing Surveys',k:'paper',url:'https://doi.org/10.1145/103162.103163'},
 gilpelaez:{a:'Gil-Pelaez',y:1951,t:'Note on the inversion theorem',p:'Biometrika 38(3–4)',k:'paper',url:'https://doi.org/10.1093/biomet/38.3-4.481'},
 carrmadanfft:{a:'Carr and Madan',y:1999,t:'Option valuation using the fast Fourier transform',p:'Journal of Computational Finance 2(4), 61–73',k:'paper',url:'https://doi.org/10.21314/jcf.1999.043'}
});
Q.theory('numerical-methods',{needs:['derivatives','taylor-series','integrals'],
body:String.raw`
<h3>The question</h3>
<p>A bond pays 5 a year for 30 years and 100 at the end. It costs 60. What yearly yield $y$ do you earn? The yield is the number that makes the discounted payments worth exactly 60:</p>
$$\sum_{k=1}^{30}\frac{5}{(1+y)^k}+\frac{100}{(1+y)^{30}}=60$$
<p>Try to solve this for $y$. It cannot be done: the unknown sits inside thirty powers at once. The same happens with the volatility hidden in an option price, with most averages in risk management, and with the sensitivities of almost every product a bank sells. A computer gives an answer to all of them within a millisecond. How does it do that, and how far can the answer be trusted?</p>
<p>There are three jobs: find where a function is zero, measure an area, measure a slope. For each one we ask two things. How fast does the error shrink when we work harder? And what makes the method fail?</p>

<h3>Bisection: slow and certain</h3>
<p>Write the problem as $f(x)=0$. For the bond, $f(y)$ is the value at yield $y$ minus 60. At $y=0.1\%$ the value is far above 60, at $y=30\%$ far below. A continuous curve that goes from positive to negative must cross zero in between. So the answer is trapped in a <b>bracket</b>.</p>
<p>Look at the middle of the bracket. If $f$ has the same sign there as at the left end, the crossing is in the right half. Otherwise it is in the left half. Keep that half and repeat. Each step costs one evaluation and halves the bracket:</p>
$$\text{width after }n\text{ steps}=\frac{b-a}{2^n}$$
<p>To shrink the bracket from 29.9 points to a hundredth of a point we need $2^n\ge\frac{0.299}{0.0001}$, so $n\ge\log_2 2990=11.5$, twelve steps. One more decimal digit costs $\log_2 10=3.3$ further steps, always. Bisection needs nothing but a sign change, and it cannot fail.</p>

<h3>Newton: follow the tangent</h3>
<p>Bisection uses only the sign of $f$. Newton uses its value and its slope. Near the current guess $x_n$ the {{taylor-series|first-order Taylor formula}} replaces the curve by its tangent:</p>
$$f(x)\approx f(x_n)+f'(x_n)(x-x_n)$$
<p>We cannot solve for the zero of the curve, but we can for the zero of a straight line. Set the right side to zero:</p>
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$
<p>That is the whole method, and it is the amber zigzag on the chart: go up to the curve, slide down the tangent, repeat.</p>
<div class="thm"><p><b>Result: Newton squares the error.</b> Let $x^*$ be the solution, with $f'(x^*)\ne0$, and $e_n=x_n-x^*$. If $f$ has a continuous second derivative and the start is close enough, then $$e_{n+1}\approx\frac{f''(x^*)}{2f'(x^*)}\,e_n^2$$</p></div>
<ol class="steps">
<li><p><b>Expand around the guess, and evaluate at the solution.</b> Taylor with its error term says $$0=f(x^*)=f(x_n)-f'(x_n)\,e_n+\tfrac12f''(\xi)\,e_n^2$$ for some $\xi$ between $x_n$ and $x^*$. The minus sign appears because $x^*-x_n=-e_n$.</p></li>
<li><p><b>Divide by $f'(x_n)$.</b> This is allowed near $x^*$, since the slope there is not zero and the slope is continuous: $$\frac{f(x_n)}{f'(x_n)}=e_n-\frac{f''(\xi)}{2f'(x_n)}e_n^2$$</p></li>
<li><p><b>Insert into Newton’s step.</b> $e_{n+1}=e_n-\frac{f(x_n)}{f'(x_n)}$. The two terms $e_n$ cancel and only the square remains: $$e_{n+1}=\frac{f''(\xi)}{2f'(x_n)}\,e_n^2$$ When $x_n$ approaches $x^*$, so does $\xi$, and the fraction settles at the constant in the result.</p></li>
</ol>
<p>In plain words: the tangent already accounts for everything that is proportional to the error. What it misses is the bend, and the bend is of second order. An error of one thousandth becomes about one millionth, then one millionth of a millionth. <b>The number of correct digits doubles at each step.</b></p>
<div class="eg"><p><b>The bond of the chart, starting at 1%.</b> At $y=1\%$ the value is 203.231 and the slope is $-4088.93$. The first step is $$0.01+\frac{203.231-60}{4088.93}=0.01+0.03503=4.503\%$$ Continue in the same way:</p>
<table><tr><th>Step</th><th>Yield</th><th>Value of the bond</th><th>Distance from the answer</th></tr>
<tr><td>0</td><td>1.0000%</td><td>203.231</td><td>$-7.8\times10^{-2}$</td></tr>
<tr><td>1</td><td>4.5029%</td><td>108.095</td><td>$-4.3\times10^{-2}$</td></tr>
<tr><td>2</td><td>7.2933%</td><td>72.361</td><td>$-1.5\times10^{-2}$</td></tr>
<tr><td>3</td><td>8.6187%</td><td>61.529</td><td>$-2.2\times10^{-3}$</td></tr>
<tr><td>4</td><td>8.8329%</td><td>60.031</td><td>$-4.6\times10^{-5}$</td></tr>
<tr><td>5</td><td>8.8375%</td><td>60.000</td><td>$-2.1\times10^{-8}$</td></tr></table>
<p>Check the theorem. At the answer $f'=-684.08$ and $f''=13251.6$, so the constant is $\frac{13251.6}{2(-684.08)}=-9.686$. From step 4 to step 5 it predicts $-9.686\times(4.6\times10^{-5})^2=-2.05\times10^{-8}$. That is the last entry of the table.</p></div>
<p>With several equations and several unknowns the idea is the same. The slope becomes the matrix $J$ of all partial derivatives, and dividing by it becomes a linear system for the step, $J\,(x_{n+1}-x_n)=-f(x_n)$, solved by {{vectors-and-matrices|elimination}}.</p>

<h3>When Newton fails</h3>
<p>The theorem begins with “close enough”. Three things go wrong far away.</p>
<ul>
<li><b>The ground is flat.</b> The step is $f/f'$, and a tiny $f'$ gives an enormous step. Start the bond at 60% and the tangent points to a yield of $-312\%$. The preset “Flat ground” does the same with an option price, which hardly reacts to volatility when volatility is low.</li>
<li><b>The slope vanishes at the answer.</b> If $f'(x^*)=0$ the theorem does not apply, and the speed is lost. Exercise 4 shows what remains.</li>
<li><b>The function has a corner or a jump.</b> Then there is no tangent to follow.</li>
</ul>
<p>There is also good news. The value of a bond falls with the yield and the curve bends upwards. A curve that bends upwards lies above all its tangents. So a tangent drawn to the left of the answer reaches zero <em>before</em> the curve does. Newton started on the left approaches from the left, never overshoots, and always arrives. Start with a yield that is too low and you are safe. For implied volatility a similar safe starting point exists, the steepest point of the curve, used in the preset “The safe start”.</p>
<div class="trap"><p><b>Common mistake: trusting Newton alone.</b> Production code keeps a bracket at the same time. Take the Newton step if it lands inside the bracket, otherwise bisect. You get the speed of one and the certainty of the other. Numerical Recipes gives such a routine, and libraries offer Brent’s method, which follows the same idea without needing a derivative.</p></div>

<h3>Areas: trapezoid and Simpson</h3>
<p>The yield was a crossing point. A probability or an average is an area, and most areas have no formula either. Cut the interval from $a$ to $b$ into $n$ slices of width $h=\frac{b-a}n$. The trapezoid rule joins the points of the curve by straight lines:</p>
$$T_h=h\Big[\tfrac12f(x_0)+f(x_1)+\dots+f(x_{n-1})+\tfrac12f(x_n)\Big]$$
<p><b>How large is the error?</b> Take one slice with midpoint $m$ and expand $f(m+u)=f(m)+f'(m)u+\frac12f''(m)u^2+\dots$ for $u$ between $-\frac h2$ and $\frac h2$.</p>
<ol class="steps">
<li><p><b>The exact area.</b> The odd powers of $u$ integrate to zero by symmetry, and $\int u^2du=\frac{h^3}{12}$. The area is $h f(m)+\frac{h^3}{24}f''(m)+\dots$</p></li>
<li><p><b>The trapezoid.</b> The average of the two ends is $f(m)+\frac12f''(m)\frac{h^2}4+\dots$, so the trapezoid has area $h f(m)+\frac{h^3}{8}f''(m)+\dots$</p></li>
<li><p><b>Subtract.</b> The trapezoid is too large by $\frac{h^3}8f''-\frac{h^3}{24}f''=\frac{h^3}{12}f''(m)$. That makes sense: a chord lies above a curve that bends upwards.</p></li>
<li><p><b>Add the slices.</b> There are $\frac{b-a}h$ of them, so one power of $h$ is used up: $$T_h-\int_a^bf\,dx\approx\frac{h^2}{12}\int_a^bf''\,dx=\frac{h^2}{12}\big(f'(b)-f'(a)\big)$$</p></li>
</ol>
<p>Halve the step and the error falls by 4. Now a trick. The <b>midpoint rule</b> uses the rectangle $h f(m)$. By step 1 it is too <em>small</em> by $\frac{h^3}{24}f''$, half of the trapezoid’s error with the opposite sign. So two parts midpoint and one part trapezoid cancel the error of this order completely. That mixture is <b>Simpson’s rule</b>. On a pair of neighbouring slices of width $h$ it reads</p>
$$\int_{x_0}^{x_2}f\,dx\approx\frac h3\big[f(x_0)+4f(x_1)+f(x_2)\big]$$
<p>The next term with $f'''$ is odd and vanishes too. What is left is of order $h^4$: halve the step and the error falls by 16.</p>
<div class="eg"><p><b>The area under $e^x$ from 0 to 1.</b> The exact value is $e-1=1.7182818$.</p>
<table><tr><th>Slices</th><th>Trapezoid</th><th>Error</th><th>Simpson</th><th>Error</th></tr>
<tr><td>2</td><td>1.7539311</td><td>0.03565</td><td>1.7188612</td><td>0.000579</td></tr>
<tr><td>4</td><td>1.7272219</td><td>0.00894</td><td>1.7183188</td><td>0.0000370</td></tr>
<tr><td>8</td><td>1.7205186</td><td>0.00224</td><td>1.7182842</td><td>0.0000023</td></tr></table>
<p>The first error column falls by a factor of 4 per row, the last by 16. The formula predicts for four slices $\frac{(1/4)^2}{12}(e-1)=0.00895$.</p></div>

<h3>Many dimensions: why grids give up</h3>
<p>Simpson is hard to beat for one variable. But an option on ten shares is an average over ten. An average over $d$ variables needs a grid in $d$ directions. With $n$ points per direction the total is $N=n^d$, so $n=N^{1/d}$ and the step is about $N^{-1/d}$. The trapezoid error, of order $h^2$, becomes $N^{-2/d}$. Simpson’s becomes $N^{-4/d}$.</p>
<p><b>Monte Carlo</b> picks $N$ random points and averages. Its error is $\frac{s}{\sqrt N}$, where $s$ is the standard deviation of the values being averaged. {{law-of-large-numbers}} derives this. The dimension does not appear in the power. Compare the powers:</p>
<table><tr><th>Method</th><th>Error with $N$ points</th><th>Beaten by Monte Carlo when</th></tr>
<tr><td>Trapezoid</td><td>$N^{-2/d}$</td><td>$d>4$</td></tr><tr><td>Simpson</td><td>$N^{-4/d}$</td><td>$d>8$</td></tr><tr><td>Monte Carlo</td><td>$N^{-1/2}$</td><td></td></tr></table>
<p>For the function of the second chart, an error of 1% with the trapezoid rule takes 4 points in one dimension, about 33,000 in five and about 26 billion in ten. Monte Carlo needs about 800, 4,800 and 12,000. This is why {{monte-carlo-pricing}} exists.</p>

<h3>Slopes: why the smallest step is not the best</h3>
<p>The third job is a sensitivity: by how much does a price react? To measure $f'(x)$ without a formula, take a small step. Two versions:</p>
$$\frac{f(x+h)-f(x)}h=f'(x)+\frac h2f''(x)+\dots\qquad\frac{f(x+h)-f(x-h)}{2h}=f'(x)+\frac{h^2}6f'''(x)+\dots$$
<p>Both follow from Taylor. In the two-sided version the terms with $f''$ cancel, so its error is of second order. Calculus says: let $h$ go to zero. The computer says something else.</p>
<p>A standard number on a computer carries 53 binary digits, about 16 decimal ones. Every stored value is rounded, with a relative error of at most $\varepsilon=2^{-53}\approx1.1\times10^{-16}$. So $f(x+h)$ and $f(x)$ are each off by up to $\varepsilon|f|$. For tiny $h$ they agree in nearly all their digits. The subtraction removes the digits they share and leaves the rounding errors, and the division by $h$ blows them up. The rounding part of the two-sided error is up to $\frac{\varepsilon|f|}{h}$, and the total is</p>
$$E(h)\approx\frac{h^2}6|f'''|+\frac{\varepsilon|f|}h$$
<p>One term falls with $h$, the other rises: this is the valley on the third chart. Set the derivative to zero, $\frac h3|f'''|=\frac{\varepsilon|f|}{h^2}$:</p>
<div class="thm"><p><b>Result: the best step.</b> $$h^*=\Big(3\varepsilon\,\frac{|f|}{|f'''|}\Big)^{1/3}\quad\text{(two-sided)},\qquad h^*=2\sqrt{\varepsilon\,\frac{|f|}{|f''|}}\quad\text{(one-sided)}$$ The second formula follows in the same way from the error $\frac h2|f''|+\frac{2\varepsilon|f|}h$.</p></div>
<p>For $e^x$ all derivatives equal the function, so $h^*=(3\varepsilon)^{1/3}=6.9\times10^{-6}$ and the error is about $6.5\times10^{-11}$. The one-sided step has its best at $2.1\times10^{-8}$ with an error near $5.7\times10^{-8}$. At $h=10^{-13}$ both have only three or four correct digits left. The same differences, taken at every point of a grid, solve whole equations in {{finite-differences}}.</p>
<div class="trap"><p><b>Common mistake: “smaller is more accurate”.</b> For a sensitivity of a price, begin with a two-sided step of about a hundred-thousandth of the input. If the price itself comes from an iterative or random method, its own error takes the place of $\varepsilon$ and the step must be much larger. A price known to 6 digits needs a step near $(3\times10^{-6})^{1/3}\approx1.4\%$.</p></div>
<div class="trap"><p><b>Common mistake: subtracting nearly equal numbers elsewhere.</b> The same loss of digits hides in many formulas. For small $x$, $1-\cos x$ is mostly rounding error, while the equal expression $2\sin^2\frac x2$ is accurate. Rearranging a formula can be worth more than a faster computer.</p></div>

<h3>Back to the bond</h3>
<p>You earn 8.8375% on the bond. No formula says so, but five Newton steps from 1% give it, and near the end each step doubles the number of correct digits. Bisection gets there more slowly and cannot fail. For areas, half the step cuts the error by 4 with the trapezoid and by 16 with Simpson, until there are too many dimensions and random points win. For slopes there is a best step, because the computer rounds. So trust a computed number only as far as you know its order of error. Halve the step and look: if the change does not shrink by the promised factor, there is a bug or a corner.</p>`,
ex:[
[String.raw`<p>You know that a yield lies between 0% and 20%. How many bisection steps give it to within one hundredth of a basis point ($10^{-6}$)? How many Newton steps would you expect if the first guess is off by one point and the constant $\frac{f''}{2f'}$ is about $-10$?</p>`,
 String.raw`<p>Bisection: we need $\frac{0.2}{2^n}\le10^{-6}$, so $2^n\ge200{,}000$ and $n\ge\frac{\ln200000}{\ln2}=17.6$. Eighteen steps.</p><p>Newton: start with $e_0=0.01$. Then $|e_1|\approx10\times10^{-4}=10^{-3}$, $|e_2|\approx10\times10^{-6}=10^{-5}$ and $|e_3|\approx10\times10^{-10}=10^{-9}$. Three steps.</p><p>Each Newton step also needs the slope, so it costs roughly twice as much. The total is six evaluations against eighteen. The advantage grows with the accuracy you ask for, since three more digits cost bisection ten steps and Newton at most one.</p>`],
[String.raw`<p><b>Division without dividing.</b> Early computers could multiply and could not divide. Apply Newton to $f(x)=\frac1x-a$ to compute $\frac1a$. Show that the step needs no division, and compute $\frac17$ from the guess 0.1.</p>`,
 String.raw`<p>Here $f'(x)=-\frac1{x^2}$. Newton gives $$x_{n+1}=x_n+x_n^2\Big(\frac1{x_n}-a\Big)=x_n(2-ax_n)$$ The division has cancelled. Only multiplications and one subtraction remain.</p><p>With $a=7$: $x_1=0.1(2-0.7)=0.13$. $x_2=0.13(2-0.91)=0.1417$. $x_3=0.1417(2-0.9919)=0.14284777$. The true value is $0.14285714$.</p><p>The error can be followed exactly. Let $r_n=1-ax_n$ be the relative error. Then $1-ax_{n+1}=1-ax_n(2-ax_n)=(1-ax_n)^2=r_n^2$. The sequence is $0.3,\ 0.09,\ 0.0081,\ 0.0000656$: the error is squared at each step with no approximation at all. It also shows when the method fails. If $|r_0|\ge1$, squaring does not make it smaller, so the start must lie between 0 and $\frac2a$.</p>`],
[String.raw`<p><b>Curvature is harder than slope.</b> The second derivative is estimated by $\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$, whose error from Taylor is $\frac{h^2}{12}f''''$. Find the best step for $e^x$ at $x=1$ and the error there.</p>`,
 String.raw`<p>Rounding first. The numerator contains $f$ four times in total (once, twice, once), so its rounding error is up to $4\varepsilon|f|$. The total error is $$E(h)=\frac{h^2}{12}|f''''|+\frac{4\varepsilon|f|}{h^2}$$</p><p>Set the derivative to zero: $\frac h6|f''''|=\frac{8\varepsilon|f|}{h^3}$, so $h^4=48\,\varepsilon\frac{|f|}{|f''''|}$.</p><p>For $e^x$ the ratio is 1: $h^*=(48\times1.11\times10^{-16})^{1/4}=2.7\times10^{-4}$. Both parts of the error are then equal, $1.65\times10^{-8}$ each, about $3.3\times10^{-8}$ together.</p><p>The best step is forty times larger than for the slope, and the best accuracy is five hundred times worse. This matters on a trading desk. The gamma of an option is a second derivative of its price, and measured with the step that is right for delta, about $7\times10^{-6}$, its error here would be about $2.5\times10^{-5}$.</p>`],
[String.raw`<p><b>Harder.</b> Use Newton on $f(x)=(x-1)^2$. How fast does it converge, and why does the theorem not apply? Suggest a repair. Then explain why this case appears when you search for the exact point at which two curves only touch.</p>`,
 String.raw`<p>The slope is $f'(x)=2(x-1)$, so $$x_{n+1}=x_n-\frac{(x_n-1)^2}{2(x_n-1)}=x_n-\frac{x_n-1}2$$ and $e_{n+1}=\frac12e_n$. The error is only halved at each step. Newton has become as slow as bisection.</p><p>The theorem divides by $f'(x^*)$, which is zero here. Near a double root the function is flat, so $f$ and $f'$ vanish together and their ratio points only half of the way.</p><p>Repair: if the root is known to be double, take twice the step, $x_{n+1}=x_n-2\frac{f}{f'}$. For this $f$ it lands exactly on 1 at once. If you do not know, apply Newton to the slope: solve $f'(x)=0$, which has an ordinary root at the same place.</p><p>Two curves that touch without crossing have a difference with a double root, since value and slope of the difference both vanish at the contact point. Bisection is no help either: the difference does not change sign, so there is no bracket. The right question is where the difference is smallest, which is a problem of {{optimization}}. When a solver is unexpectedly slow, a double root is the first suspect.</p>`]],
f:[['Newton’s method',String.raw`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)},\qquad e_{n+1}\approx\frac{f''}{2f'}e_n^2`,String.raw`$e_n$ is the distance from the solution. Needs a good start and $f'\neq0$ there.`],
 ['Bisection',String.raw`\text{width}=\frac{b-a}{2^n}`,'Needs only a change of sign between $a$ and $b$.'],
 ['Trapezoid and Simpson',String.raw`\text{errors}\approx\frac{h^2}{12}\big(f'(b)-f'(a)\big),\qquad O(h^4)`,String.raw`$h$ is the step. In $d$ dimensions with $N$ points: $N^{-2/d}$ and $N^{-4/d}$, against $N^{-1/2}$ for Monte Carlo.`],
 ['Best finite-difference step',String.raw`h^*=\Big(3\varepsilon\frac{|f|}{|f'''|}\Big)^{1/3}`,String.raw`Two-sided slope. $\varepsilon\approx1.1\times10^{-16}$ in double precision, or the relative error of $f$ if that is larger.`]],
read:[['numrec','The chapters on root finding, integration and numerical derivatives','Working code with honest comments about what fails.'],['goldberg','','The classic explanation of rounding, with proofs.'],['openstax2','The section on numerical integration','A gentle treatment of the trapezoid and Simpson rules with more exercises.'],['glasserman','The opening chapter','Why simulation wins in many dimensions, with finance in mind.']]});

Q.theory('complex-numbers-and-fourier',{needs:['taylor-series','integrals','exponentials-and-logs'],
body:String.raw`
<h3>The question</h3>
<p>You add four random waiting times. How likely is the total to be more than two standard deviations above average? To answer directly you need the shape of a sum. For two variables with densities $f$ and $g$ it is a <b>convolution</b>, $\int f(x)\,g(z-x)\,dx$: slide one shape across the other and measure the overlap, for every $z$. For four variables, do it three times. For the models of part 6, where the density itself has no formula, do it never.</p>
<p>There is a way round. Describe a shape by the waves it contains instead of its height at each point. In that language the sum of independent variables becomes a <em>product</em>. The language needs one tool from outside the ordinary number line, so we begin there.</p>

<h3>A number that turns</h3>
<p>Waves go round and come back, so we want a number that turns. Multiplying by $-1$ turns the number line by half a circle: 3 goes to $-3$. Is there a number that turns it by a quarter? Doing it twice would have to give $-1$, so it must satisfy</p>
$$i^2=-1$$
<p>No number on the line does this, because every square there is positive or zero. So place $i$ above the line, one unit up. A <b>complex number</b> $z=a+ib$ is the point with coordinates $(a,b)$ in a plane. The part $a$ is called real, $b$ imaginary. The names are historical, and nothing about $b$ is less real than a north coordinate on a map.</p>
<p>Add them coordinate by coordinate. Multiply with ordinary algebra, replacing $i^2$ by $-1$:</p>
$$(a+ib)(c+id)=(ac-bd)+i(ad+bc)$$
<p>The length of $z$ is $|z|=\sqrt{a^2+b^2}$ by Pythagoras. The mirror image $\bar z=a-ib$ is the <b>conjugate</b>, and $z\bar z=a^2+b^2=|z|^2$. That is how to divide: multiply top and bottom by the conjugate of the bottom.</p>

<h3>Euler’s formula, derived</h3>
<p>A quarter turn is multiplication by $i$. What is a turn by any other angle? The answer is an exponential.</p>
<div class="thm"><p><b>Result.</b> For every angle $\theta$, measured in radians, $$e^{i\theta}=\cos\theta+i\sin\theta$$</p></div>
<ol class="steps">
<li><p><b>Say what $e^{i\theta}$ means.</b> An imaginary exponent cannot mean repeated multiplication. We define it by the {{taylor-series|series}} that is correct for every real $x$, $e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots$, with $x=i\theta$. The factorials grow so fast that the series converges for complex numbers too.</p></li>
<li><p><b>Work out the powers of $i$.</b> $i^2=-1$, $i^3=-i$, $i^4=1$, and then the cycle repeats. So $$e^{i\theta}=1+i\theta-\frac{\theta^2}{2!}-i\frac{\theta^3}{3!}+\frac{\theta^4}{4!}+i\frac{\theta^5}{5!}-\dots$$</p></li>
<li><p><b>Collect the terms with and without $i$.</b> The order of an absolutely convergent series may be changed: $$e^{i\theta}=\Big(1-\frac{\theta^2}{2!}+\frac{\theta^4}{4!}-\dots\Big)+i\Big(\theta-\frac{\theta^3}{3!}+\frac{\theta^5}{5!}-\dots\Big)$$</p></li>
<li><p><b>Recognise them.</b> The first bracket is the series of $\cos\theta$, the second that of $\sin\theta$, both from the page on {{taylor-series|Taylor series}}. The same series multiplication that gives $e^xe^y=e^{x+y}$ for real numbers works here.</p></li>
</ol>
<p>So $e^{i\theta}$ is the point on the unit circle at angle $\theta$. As $\theta$ grows it runs round the circle at constant speed. Every complex number can be written $z=re^{i\theta}$ with length $r$ and angle $\theta$, and then multiplication becomes simple: $r_1e^{i\theta_1}\cdot r_2e^{i\theta_2}=r_1r_2\,e^{i(\theta_1+\theta_2)}$. <b>Lengths multiply, angles add.</b> With $\theta=\pi$ we get $e^{i\pi}=-1$: half a turn is multiplication by $-1$, where we began.</p>

<h3>Building a shape from turning wheels</h3>
<p>Now we can describe shapes by turns. Watch a point on a turning wheel from the side. Its height is $\sin\theta$. Put a smaller, faster wheel on the rim, and another on that one. The first chart does this. Fourier’s claim was that <em>any</em> reasonable repeating shape can be made in this way. For a shape $f(t)$ that repeats after $2\pi$ and is odd, meaning $f(-t)=-f(t)$, only sines are needed:</p>
$$f(t)=\sum_{k=1}^\infty b_k\sin(kt)$$
<p>How do we find the sizes $b_k$? Use a property that sine waves share with perpendicular vectors.</p>
<ol class="steps">
<li><p><b>Different waves cancel on average.</b> From $\cos(A-B)-\cos(A+B)=2\sin A\sin B$ we get $$\int_{-\pi}^\pi\sin(kt)\sin(mt)\,dt=\frac12\int_{-\pi}^\pi\big[\cos((k-m)t)-\cos((k+m)t)\big]dt$$ A cosine over whole turns has area zero. So the integral is 0 if $k\ne m$. If $k=m$ the first cosine is constantly 1 and the integral is $\pi$.</p></li>
<li><p><b>Multiply the series by $\sin(mt)$ and integrate.</b> Every term disappears except $k=m$, which leaves $b_m\pi$. We exchange the sum and the integral here. For a finite sum this needs no comment, and for the infinite one it is justified in books on Fourier series.</p></li>
<li><p><b>Solve.</b> $$b_m=\frac1\pi\int_{-\pi}^\pi f(t)\sin(mt)\,dt$$</p></li>
</ol>
<p>It is a {{vectors-and-matrices|projection}}: how much of $f$ points in the direction of the wave $\sin(mt)$. For the square wave, $f=1$ on the first half turn and $-1$ on the second, so</p>
$$b_m=\frac2\pi\int_0^\pi\sin(mt)\,dt=\frac{2}{\pi m}\big(1-\cos m\pi\big)=\begin{cases}\frac4{\pi m}&m\text{ odd}\\0&m\text{ even}\end{cases}$$
<div class="eg"><p><b>The default of the first chart.</b> Four wheels with speeds 1, 3, 5 and 7, at the angle $t=1.2$, where the square wave is 1. The heights are $\frac4\pi\sin1.2=1.1867$, $\frac4{3\pi}\sin3.6=-0.1878$, $\frac4{5\pi}\sin6=-0.0712$ and $\frac4{7\pi}\sin8.4=0.1554$. They add up to $1.083$, the number under the chart. The first wheel overshoots, and the next ones correct it.</p></div>
<p>The sizes $\frac1m$ fall slowly because the shape jumps. A triangle, which has corners and no jump, has sizes $\frac1{m^2}$. <b>The smoother the shape, the faster its high frequencies fade.</b> This rule decides later how quickly an option price can be computed.</p>
<p>A shape that is not odd needs cosines as well, and their sizes follow from the same recipe. By Euler’s formula the sine and the cosine of one speed are together two numbers turning in opposite directions, $e^{ikt}$ and $e^{-ikt}$. So every such series can be written in one line, with one kind of wave:</p>
$$f(t)=\sum_{k=-\infty}^{\infty}c_ke^{ikt},\qquad c_k=\frac1{2\pi}\int_{-\pi}^\pi f(t)\,e^{-ikt}\,dt$$

<h3>Shapes that do not repeat: the Fourier transform</h3>
<p>A probability density does not repeat. Then no list of whole-number speeds is enough, and every speed $u$ is needed. The sum becomes an integral. For a random variable $X$ with density $f$ define the</p>
<div class="def"><p><b>Characteristic function.</b> $$\phi_X(u)=E\big[e^{iuX}\big]=\int_{-\infty}^\infty e^{iux}f(x)\,dx=E[\cos uX]+i\,E[\sin uX]$$</p></div>
<p>Here $E$ is a weighted average, with the density as weight, as in {{integrals}}. Wrap the number line round a circle, $u$ times as fast as usual, and find the average position of all outcomes. For $u=0$ everything sits at 1. For large $u$ the outcomes are spread round the circle and the average is near the centre. Since the points lie on the unit circle, their average has length at most 1. So $\phi$ exists for every random variable, even one with an infinite mean.</p>
<p><b>Example: a waiting time.</b> With density $e^{-x}$ for $x\ge0$, $$\phi(u)=\int_0^\infty e^{-(1-iu)x}dx=\frac1{1-iu}$$ The upper limit contributes nothing because $|e^{-(1-iu)x}|=e^{-x}\to0$.</p>
<p><b>Example: the standard normal</b> has $\phi(u)=e^{-u^2/2}$. Differentiate under the integral: $\phi'(u)=\int ix\,e^{iux}\varphi(x)dx$. Since $x\varphi(x)=-\varphi'(x)$, integration by parts turns this into $-u\,\phi(u)$. The solution of $\phi'=-u\phi$ with $\phi(0)=1$ is $e^{-u^2/2}$, by {{differential-equations}}.</p>

<h3>Why sums become products</h3>
<p>Why go to this trouble? Because of what happens when we add. Let $X$ and $Y$ be independent. The exponential turns a sum into a product, and for independent variables the average of a product is the product of the averages:</p>
$$\phi_{X+Y}(u)=E\big[e^{iuX}e^{iuY}\big]=E\big[e^{iuX}\big]E\big[e^{iuY}\big]=\phi_X(u)\,\phi_Y(u)$$
<p>One line replaces the sliding and overlapping. For $n$ equal draws, raise one function to the power $n$. Shifting and scaling are just as simple. Since $e^{iu(aX+b)}=e^{iub}e^{i(au)X}$,</p>
$$\phi_{aX+b}(u)=e^{iub}\,\phi_X(au)$$
<p><b>The central limit theorem, seen again.</b> Take a variable with mean 0 and variance 1. Expanding the exponential inside the average gives $\phi(u)=1-\frac{u^2}2+\dots$ near zero, because $E[iuX]=0$ and $E[(iuX)^2]=-u^2$. (In general the slopes at zero carry the moments: $\phi^{\prime}(0)=i\,E[X]$ and $\phi^{\prime\prime}(0)=-E[X^2]$.) The scaled sum of $n$ draws has</p>
$$\Big[\phi\Big(\frac u{\sqrt n}\Big)\Big]^n=\Big[1-\frac{u^2}{2n}+\dots\Big]^n\longrightarrow e^{-u^2/2}$$
<p>That is the normal distribution, whatever we started from. (That close characteristic functions mean close probabilities is a theorem of Lévy, which we use without proof.) Only the behaviour near $u=0$ survives. The power $n$ crushes the rest, since a number below 1 in length, raised to a high power, is nearly zero. The second chart shows the crushing. {{central-limit-theorem}} tells the same story with a different transform.</p>

<h3>The way back: from waves to a probability</h3>
<p>We can add variables with ease now. But we have $\phi$ and want a probability. The key is one integral, valid for every $c>0$:</p>
$$\int_0^\infty\frac{\sin(cu)}u\,du=\frac\pi2$$
<p>To see it, first let $v=cu$, which removes $c$. Then write $\frac1v=\int_0^\infty e^{-sv}ds$ and integrate over $v$ first. The inner integral is the imaginary part of $\int_0^\infty e^{-(s-i)v}dv=\frac1{s-i}=\frac{s+i}{s^2+1}$, which is $\frac1{1+s^2}$. Integrate this over $s$ with the substitution $s=\tan\theta$. By the quotient rule $\tan\theta$ has the slope $1+\tan^2\theta$, so $\frac{ds}{1+s^2}=d\theta$, and $\theta$ runs from 0 to $\frac\pi2$. That is the result. For negative $c$ the sign flips. So the integral, divided by $\pi$, is a <b>detector</b>: $+\frac12$ if $c>0$, and $-\frac12$ if $c<0$.</p>
<div class="thm"><p><b>Result: the tail from the characteristic function (Gil-Pelaez).</b> If $X$ has a density, $$P(X>x)=\frac12+\frac1\pi\int_0^\infty\frac{\operatorname{Im}\big[e^{-iux}\phi(u)\big]}u\,du$$</p></div>
<ol class="steps">
<li><p><b>Point the detector at $X-x$.</b> $\frac1\pi\int_0^\infty\frac{\sin(u(X-x))}udu$ is $+\frac12$ when $X>x$ and $-\frac12$ when $X<x$.</p></li>
<li><p><b>Take the average.</b> The result is $\frac12P(X>x)-\frac12P(X<x)=P(X>x)-\frac12$.</p></li>
<li><p><b>Move the average inside the integral.</b> $E[\sin(u(X-x))]$ is the imaginary part of $E[e^{iu(X-x)}]=e^{-iux}\phi(u)$. The exchange is safe for an integral that stops at a finite $U$, and the remainder vanishes as $U$ grows.</p></li>
</ol>
<p>The slope of this formula in $x$ gives the density: $f(x)=\frac1\pi\int_0^\infty\operatorname{Re}[e^{-iux}\phi(u)]\,du$. So nothing is lost on the way: the characteristic function determines the distribution completely. The third chart computes exactly this integral, cut off at the chosen frequency.</p>

<h3>Four waiting times, computed by hand</h3>
<p>Everything is ready for the opening question.</p>
<div class="eg"><p><b>Four waiting times, two deviations above the mean.</b> One waiting time has mean 1 and standard deviation 1. The standardised sum of four is $\frac{X_1+\dots+X_4-4}2$. By the rules for shifts, scales and sums its characteristic function is $\big[\frac{e^{-iu/2}}{1-iu/2}\big]^4$. The number $1-\frac{iu}2$ has length $\sqrt{1+u^2/4}$ and angle $-\arctan\frac u2$. Lengths and angles of a fourth power are simple, so with $x=2$ $$e^{-2iu}\phi(u)\ \text{has length}\ \Big(1+\frac{u^2}4\Big)^{-2}\ \text{and angle}\ 4\arctan\frac u2-4u$$</p>
<p>The integrand is (length) times sine of (angle), divided by $u$. Use the midpoint rule of {{numerical-methods}} with step 1:</p>
<table><tr><th>$u$</th><th>Length</th><th>Angle</th><th>Integrand</th></tr>
<tr><td>0.5</td><td>0.8858</td><td>$-1.0201$</td><td>$-1.5097$</td></tr>
<tr><td>1.5</td><td>0.4096</td><td>$-3.4260$</td><td>$+0.0766$</td></tr>
<tr><td>2.5</td><td>0.1523</td><td>$-6.4158$</td><td>$-0.0081$</td></tr>
<tr><td>3.5</td><td>0.0606</td><td>$-9.7934$</td><td>$+0.0062$</td></tr>
<tr><td>4.5</td><td>0.0272</td><td>$-13.3897$</td><td>$-0.0044$</td></tr>
<tr><td>5.5 to 8.5</td><td></td><td></td><td>$+0.0017$</td></tr></table>
<p>The sum is $-1.4377$, so $P\approx0.5-\frac{1.4377}{3.1416}=0.0424$. The exact answer, from the gamma distribution, is $e^{-8}\big(1+8+\frac{8^2}2+\frac{8^3}6\big)=4.238\%$. Nine evaluations were enough. The normal approximation says 2.275%, a little more than half of the truth.</p></div>

<h3>How it is used, and where it goes wrong</h3>
<p>The same steps price options. In {{stochastic-volatility}} the density of the future share price has no formula, but its characteristic function does. A call price is then two tail probabilities of the kind above, computed in microseconds. Carr and Madan showed how to price hundreds of strikes at once with the fast Fourier transform, an algorithm that evaluates $N$ such sums with about $N\log_2N$ operations instead of $N^2$. Banks also use the product rule to add up losses of many independent loans.</p>
<div class="trap"><p><b>Common mistake: cutting the integral too early.</b> A density with a jump has waves that fade like $\frac1u$. Stop at a finite frequency and ripples remain, with an overshoot of about 9% of the jump that never gets lower, only narrower. This is the <b>Gibbs effect</b>. Set one draw and a cut-off of 20 in the third chart to see it. Smooth problems have no such trouble.</p></div>
<div class="trap"><p><b>Common mistake: multiplying when the variables are dependent.</b> $\phi_{X+Y}=\phi_X\phi_Y$ rests on independence. For losses that come together in a crisis, the product gives far too thin a tail, and the clean mathematics hides it.</p></div>
<div class="trap"><p><b>Common mistake: forgetting that an angle is only known up to full turns.</b> The logarithm of a complex number has many values, $\ln r+i(\theta+2\pi k)$. Software picks one, and a formula with a complex logarithm can jump from one branch to another in the middle of an integral. The Heston model has a famous case.</p></div>

<h3>Back to the sum</h3>
<p>The total of four waiting times is more than two standard deviations above average with a probability of 4.24%, almost twice what the bell curve says. We never wrote down the shape of the sum. A number that turns gave us $e^{i\theta}$. Its average over all outcomes is the characteristic function. Adding four independent waits became a fourth power, and one integral turned the result back into a probability. The road is open whenever the characteristic function is known, even if the density is not, as long as the variables are independent and the integral is not cut too early.</p>`,
ex:[
[String.raw`<p>Compute $(1+i)^8$ in two ways: by repeated squaring, and with lengths and angles.</p>`,
 String.raw`<p><b>Squaring.</b> $(1+i)^2=1+2i+i^2=2i$. Then $(1+i)^4=(2i)^2=-4$ and $(1+i)^8=16$.</p><p><b>Lengths and angles.</b> $1+i$ has length $\sqrt2$ and angle $\frac\pi4$, since it points along the diagonal. The eighth power has length $(\sqrt2)^8=16$ and angle $8\cdot\frac\pi4=2\pi$, one full turn. So the result is $16$.</p><p>The second way explains the first. Each multiplication turns the number by 45 degrees, and after eight it points along the real axis again. An answer without any imaginary part looks like a coincidence in algebra and is no surprise in the picture.</p>`],
[String.raw`<p>Use Euler’s formula to derive the formulas for $\cos2\theta$ and $\sin2\theta$. Then use them to find the average of $\cos^2$ over a full turn.</p>`,
 String.raw`<p>Square $e^{i\theta}$ in two ways. On one side $(e^{i\theta})^2=e^{2i\theta}=\cos2\theta+i\sin2\theta$. On the other side $(\cos\theta+i\sin\theta)^2=\cos^2\theta-\sin^2\theta+2i\sin\theta\cos\theta$.</p><p>Two complex numbers are equal only if both parts agree. Hence $\cos2\theta=\cos^2\theta-\sin^2\theta$ and $\sin2\theta=2\sin\theta\cos\theta$. One line gives both.</p><p>With $\sin^2=1-\cos^2$ the first becomes $\cos2\theta=2\cos^2\theta-1$, so $\cos^2\theta=\frac{1+\cos2\theta}2$. Over a full turn $\cos2\theta$ averages to zero, and the average of $\cos^2$ is $\frac12$. This is why the integral of $\sin^2(mt)$ over a turn was $\pi$, half of $2\pi$.</p>`],
[String.raw`<p><b>A surprise.</b> The square wave has $f(t)^2=1$ everywhere. Compute the average of $f^2$ from its sine series as well, and deduce the value of $1+\frac19+\frac1{25}+\frac1{49}+\dots$</p>`,
 String.raw`<p>The average of $f^2$ over a turn is 1.</p><p>From the series, $f^2$ is a double sum of products $b_kb_m\sin(kt)\sin(mt)$. By the cancellation shown above, only $k=m$ contributes, with average $\frac12$ each. So the average is $\frac12\sum b_k^2$.</p><p>With $b_m=\frac4{\pi m}$ for odd $m$: $$1=\frac12\cdot\frac{16}{\pi^2}\Big(1+\frac19+\frac1{25}+\dots\Big)\quad\Rightarrow\quad1+\frac19+\frac1{25}+\dots=\frac{\pi^2}8=1.2337$$</p><p>The first four terms give 1.1715, already 95.0% of the total. In the language of statistics, four waves explain 95% of the variation of the square wave. It is the same accounting as in {{principal-components}}: perpendicular directions, and a total that splits without overlap.</p>`],
[String.raw`<p><b>Harder: an average that does not settle.</b> The Cauchy distribution has density $\frac{1}{\pi(1+x^2)}$ and characteristic function $e^{-|u|}$. Confirm by inversion that this characteristic function belongs to this density. Then find the distribution of the average of $n$ independent Cauchy variables.</p>`,
 String.raw`<p><b>Inversion.</b> The density is $\frac1\pi\int_0^\infty\operatorname{Re}[e^{-iux}e^{-u}]du$. The integral of $e^{-(1+ix)u}$ is $\frac1{1+ix}=\frac{1-ix}{1+x^2}$, whose real part is $\frac1{1+x^2}$. Divide by $\pi$ and the Cauchy density appears.</p><p><b>The average.</b> The sum of $n$ has characteristic function $\big(e^{-|u|}\big)^n=e^{-n|u|}$. The average is the sum divided by $n$, and dividing a variable by $n$ replaces $u$ by $\frac un$: $$\phi_{\text{average}}(u)=e^{-n|u/n|}=e^{-|u|}$$</p><p>It is the same distribution as a single draw. Averaging a million Cauchy numbers is no more precise than looking at one of them.</p><p>Why does the central limit theorem not apply? Its proof needs $\phi(u)=1-\frac{u^2}2+\dots$ near zero. Here $\phi(u)=1-|u|+\dots$ has a corner at zero, which is the sign of an infinite variance. The behaviour of $\phi$ near zero describes the tails of the density. {{fat-tails}} shows why this matters for losses.</p>`]],
f:[['Euler’s formula',String.raw`e^{i\theta}=\cos\theta+i\sin\theta`,String.raw`The point on the unit circle at angle $\theta$. In a product, lengths multiply and angles add.`],
 ['Fourier sine series',String.raw`f(t)=\sum_{k\ge1}b_k\sin kt,\quad b_k=\frac1\pi\int_{-\pi}^{\pi}f(t)\sin(kt)\,dt`,'For an odd shape that repeats after a full turn.'],
 ['Characteristic function',String.raw`\phi_X(u)=E[e^{iuX}],\qquad\phi_{X+Y}=\phi_X\phi_Y`,'The product rule needs independence. Standard normal: $e^{-u^2/2}$.'],
 ['Shift and scale',String.raw`\phi_{aX+b}(u)=e^{iub}\,\phi_X(au)`,'For any numbers $a$ and $b$.'],
 ['Tail from the characteristic function',String.raw`P(X>x)=\frac12+\frac1\pi\int_0^\infty\operatorname{Im}\Big[\frac{e^{-iux}\phi(u)}{u}\Big]du`,'Gil-Pelaez (1951), for a variable with a density.'],
 ['Density from the characteristic function',String.raw`f(x)=\frac1\pi\int_0^\infty\operatorname{Re}\big[e^{-iux}\phi(u)\big]du`,'Valid when the integral converges.']],
read:[['b3calc','','Pictures for derivatives and series. The same author has separate videos on Fourier series and on Euler’s formula.'],['gilpelaez','','Two pages with the inversion formula used above.'],['numrec','The chapter on the fast Fourier transform','How the computation is organised so that it takes $N\log N$ steps.'],['carrmadanfft','','The step from this chapter to option prices. Read it after part 6.']]});
