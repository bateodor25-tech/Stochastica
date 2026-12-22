/* Theory for part 1. Format explained in docs/AUTHORING.md. Inside String.raw a backslash is a backslash: write \frac, not \\frac. */
Object.assign(Q.lib,{
 b3calc:{a:'Sanderson (3Blue1Brown)',y:2017,t:'Essence of Calculus, animated video series',p:'3blue1brown.com',k:'course',url:'https://3blue1brown.com/topics/calculus',free:1,note:'Pictures in motion for the first five pages of the manual. Watch it alongside, not instead.'},
 b3lin:{a:'Sanderson (3Blue1Brown)',y:2016,t:'Essence of Linear Algebra, animated video series',p:'3blue1brown.com',k:'course',url:'https://3blue1brown.com/topics/linear-algebra',free:1,note:'The best short route to seeing what a matrix does.'}
});

Q.theory('sums-and-limits',{needs:[],
body:String.raw`
<h3>The question</h3>
<p>A government bond pays 5 every year for thirty years and then returns 100. A pension pays every year for as long as you live. A share may pay dividends for ever. What is each of them worth today?</p>
<p>Money later is worth less than money now, because money now can earn interest. So each payment has to be shrunk by its own factor, and then all the shrunken payments have to be added. For the bond that is thirty numbers. For the share it is infinitely many. Adding infinitely many numbers sounds impossible, and yet the answer is often a small, exact, finite number.</p>

<h3>A short name for a long sum</h3>
<p>Before we add the payments, the long sum gets a short name. The symbol $\sum$ (a capital Greek S, for “sum”) means: let the counter run from the number below to the number above, and add up what you get.</p>
$$\sum_{k=1}^{n}a_k=a_1+a_2+\dots+a_n$$
<p>Here $k$ is only a counter. It can be called anything, and it is gone once the sum is done. Two rules follow directly from the rules of ordinary addition. A constant can be taken outside, because it is a common factor. And a sum of two things can be split in two, because the order of adding does not matter:</p>
$$\sum_{k=1}^{n}c\,a_k=c\sum_{k=1}^{n}a_k,\qquad \sum_{k=1}^{n}(a_k+b_k)=\sum_{k=1}^{n}a_k+\sum_{k=1}^{n}b_k$$

<h3>Equal steps: pair the first with the last</h3>
<p>Start with the easiest long sum, in which the terms grow by the same amount each time: $1+2+3+\dots+n$. Write the sum once forwards and once backwards, one under the other:</p>
$$\begin{array}{rccccc}S=&1&+\;2&+\;\cdots&+\;n\\ S=&n&+\;(n-1)&+\;\cdots&+\;1\end{array}$$
<p>Every column adds up to $n+1$, and there are $n$ columns. So $2S=n(n+1)$, which gives</p>
$$\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$$
<p>In words: <b>number of terms times the average of the first and the last</b>. That version works for any list with equal steps, such as $3+7+11+\dots$</p>

<h3>Equal ratios: multiply, subtract, cancel</h3>
<p>Discounted payments do not change by equal amounts. They shrink by the same <em>factor</em>. One unit paid a year from now is worth $x$ today, where $x$ is a little below 1. Two years from now it is worth $x\cdot x=x^2$, and so on. The sum we need is a <b>geometric sum</b>:</p>
$$S_n=1+x+x^2+\dots+x^{n-1}$$
<div class="thm"><p><b>Result: the geometric sum.</b> For every $x\ne1$,</p>
$$S_n=\frac{1-x^n}{1-x}$$
<p>For $x=1$ every term is 1 and $S_n=n$.</p></div>
<ol class="steps">
<li><p><b>Multiply the whole sum by $x$.</b> Every term moves up by one power: $$xS_n=x+x^2+\dots+x^{n-1}+x^n$$</p></li>
<li><p><b>Subtract.</b> The two lists are the same except at the ends. The first has an extra $1$, the second an extra $x^n$. Everything in the middle cancels: $$S_n-xS_n=1-x^n$$</p></li>
<li><p><b>Divide by $1-x$.</b> The left side is $(1-x)S_n$. Dividing is allowed because $x\ne1$, so $1-x$ is not zero.</p></li>
</ol>
<p>The trick deserves a second look, because it returns throughout mathematics: the sum almost reproduces itself when you multiply by $x$, so the difference is tiny and easy to handle.</p>
<div class="eg"><p><b>The chart above, by hand.</b> With $x=0.6$ and $n=5$: $1+0.6+0.36+0.216+0.1296=2.3056$. The formula says $\frac{1-0.6^5}{1-0.6}=\frac{1-0.07776}{0.4}=2.3056$.</p></div>

<h3>When the payments never stop: the limit</h3>
<p>The bond stops after thirty years. The share does not, so now let the number of terms grow. The formula contains only one piece that depends on $n$, namely $x^n$. If $x=0.6$, then $x^5=0.078$, $x^{10}=0.006$, $x^{20}=0.00004$. It seems to fade to nothing. We need a precise way to say that.</p>
<div class="def"><p><b>Definition: limit.</b> A sequence $a_1,a_2,a_3,\dots$ has the limit $L$ if, for every tolerance you choose, however small, the sequence from some point on stays within that tolerance of $L$. We write $a_n\to L$.</p></div>
<p>Think of it as a game. You name a tolerance, say 0.001. I must name a position after which every single term is within 0.001 of $L$. If I can always answer, whatever you name, then $L$ is the limit. Nothing in the definition says that the sequence ever reaches $L$.</p>
<ol class="steps">
<li><p><b>Claim:</b> if $0<x<1$ then $x^n\to0$. Because $x$ is below 1, its reciprocal is above 1. Write $\frac1x=1+h$ with $h>0$.</p></li>
<li><p><b>A lower bound for powers: $(1+h)^n\ge1+nh$.</b> It is true for $n=1$. And if it is true for some $n$, multiply both sides by the positive number $1+h$: $$(1+h)^{n+1}\ge(1+nh)(1+h)=1+(n+1)h+nh^2\ge1+(n+1)h$$ So it is true for the next $n$ as well, and therefore for all of them. This is Bernoulli’s inequality. The argument only used $1+h>0$, so it holds for every $h>-1$.</p></li>
<li><p><b>Turn it over.</b> $$0<x^n=\frac1{(1+h)^n}\le\frac1{1+nh}$$ The right side can be pushed below any tolerance by taking $n$ large enough. So the game is won and $x^n\to0$. For negative $x$ above $-1$ the same bound holds for the size of $x^n$.</p></li>
</ol>
<p>Limits respect arithmetic. If $a_n\to L$ and $b_n\to M$, then $a_n+b_n\to L+M$, $a_nb_n\to LM$, and $\frac{a_n}{b_n}\to\frac LM$ when $M\ne0$, because small errors in the parts give small errors in the result. So $\frac{1-x^n}{1-x}$ goes to $\frac{1-0}{1-x}$.</p>
<div class="thm"><p><b>Result: the infinite geometric series.</b> If $-1<x<1$, the sums $S_n$ have a limit, and</p>
$$1+x+x^2+x^3+\dots=\frac1{1-x}$$</div>
<p>An infinite sum is therefore no sum in the everyday sense. Nobody adds infinitely many numbers. It is the <b>limit of the finite sums</b>, by definition. When that limit exists, the series is said to converge. For $x=0.6$ it is $\frac1{0.4}=2.5$, and after five terms $\frac{0.07776}{0.4}=0.1944$ is still missing.</p>

<h3>The same result in one picture</h3>
<p>Look at the first chart above. Lay blocks end to end: a square with side 1, then one with side $x$, then $x^2$. The top left corner of each block lies on one straight line. The line starts at height 1. After the first block, a distance of 1, it is down to $x$, so it falls by $1-x$ per unit. A line that starts at 1 and loses $1-x$ per unit reaches the ground after $\frac1{1-x}$ units. The blocks can never pass that point, and they come as close to it as you like.</p>
<p>The same picture settles an old argument. The number $0.999\ldots$ means $0.9+0.09+0.009+\dots$, which is $0.9\,(1+0.1+0.01+\dots)=0.9\cdot\frac1{1-0.1}=1$. The dots stand for a limit, and the limit is exactly 1. The feeling that it is “just below 1” comes from thinking of a last nine. There is no last nine.</p>

<h3>What the promises are worth: annuities</h3>
<p>Now we can price the promises. Let the interest rate be $r$ per year, so that 1 today becomes $1+r$ in a year. Then 1 in a year is worth $x=\frac1{1+r}$ today. An <b>annuity</b> pays 1 at the end of each of the next $n$ years. Its value is</p>
$$x+x^2+\dots+x^n=x\,\frac{1-x^n}{1-x}$$
<p>Now $\frac{x}{1-x}=\frac{1}{1/x-1}=\frac1{(1+r)-1}=\frac1r$, so everything simplifies:</p>
$$\text{annuity}=\frac{1-(1+r)^{-n}}{r},\qquad\text{and for ever:}\quad\frac1r$$
<p>There is a neat way to read the first formula. A payment for ever is worth $\frac1r$. An annuity is a payment for ever, minus a payment for ever that starts $n$ years late. The late one is worth $\frac1r$ as well, but only in year $n$, so today it counts for $\frac1r(1+r)^{-n}$. At 4%, a payment of 1 for ever is worth 25 today.</p>
<div class="eg"><p><b>The thirty-year bond.</b> It pays 5 a year and 100 at the end. Interest is 4%. The annuity factor is $\frac{1-1.04^{-30}}{0.04}=\frac{1-0.30832}{0.04}=17.292$. So the coupons are worth $5\times17.292=86.46$. The final 100 is worth $100\times0.30832=30.83$. Together: $117.29$. Thirty multiplications and additions have become one line.</p></div>
<div class="trap"><p><b>Common mistake: starting the clock at the wrong time.</b> The formula $\frac1{1-x}$ includes a payment today. The formula $\frac1r$ starts in one year. They differ by exactly 1, the payment that is due now. Always ask when the first payment arrives.</p></div>

<h3>How long you wait: when the weights grow</h3>
<p>The value is one question. Another is how long you wait for the money on average. Then each payment is multiplied by its year, and the $k$-th term carries a factor $k$. For $-1<x<1$,</p>
$$1+2x+3x^2+4x^3+\dots=\frac1{(1-x)^2}$$
<p>To see it, split the sum into layers. Take one copy of every term: $1+x+x^2+\dots=\frac1{1-x}$. The terms from the second on have another copy: $x+x^2+\dots=\frac{x}{1-x}$. From the third on, another: $\frac{x^2}{1-x}$. Adding all layers gives $\frac1{1-x}(1+x+x^2+\dots)=\frac1{1-x}\cdot\frac1{1-x}$. All terms are of one sign for positive $x$, so regrouping them is safe.</p>
<p>Try it on the payment for ever. Its average waiting time is $\frac{x+2x^2+3x^3+\dots}{x+x^2+x^3+\dots}=\frac{x/(1-x)^2}{x/(1-x)}=\frac1{1-x}=\frac{1+r}r$. At 4% that is $\frac{1.04}{0.04}=26$ years. The contract never ends, and the money still arrives after 26 years on average, counted by its value today.</p>

<h3>Which endless sums are finite?</h3>
<p>The geometric series has a formula, so we could watch its limit. Most endless sums have none. How can we tell whether they settle at all?</p>
<div class="trap"><p><b>Common mistake: “the terms go to zero, so the sum is finite”.</b> Take $1+\frac12+\frac13+\frac14+\dots$ Group it: $\frac13+\frac14$ is more than $\frac24=\frac12$. The next four terms are each at least $\frac18$, so they add more than $\frac12$. The next eight add more than $\frac12$ again. You can collect halves for ever, so there is no limit. It is slow, though: a million terms give only 14.39. A computer that adds terms until the total “stops moving” would wrongly report convergence.</p></div>
<p>So the terms must shrink fast enough, and the geometric series is the yardstick. Take positive terms. The finite sums can then only rise, and a sequence that rises but can never pass some ceiling must close in on a number. All we have to find is a ceiling.</p>
<div class="thm"><p><b>Result: comparison with a geometric series.</b> Let the terms be positive. If from some position on every term is at most $q$ times the one before, with one fixed $q<1$, then the endless sum is finite.</p></div>
<p>Call the term at that position $a$. The next ones are at most $aq$, $aq^2$, and so on, so everything from there on adds up to at most $\frac a{1-q}$. That is the ceiling. In $1+2x+3x^2+\dots$ with $x=0.6$, each term is $1.2$, then $0.9$, $0.8$ and $0.75$ times the one before, and less from then on. The terms rise at first, and the sum is finite all the same: $\frac1{0.4^2}=6.25$. In the trap above the ratio $\frac k{k+1}$ is also below 1 each time, but it creeps up to 1, so no single $q$ works.</p>
<p>If the terms have different signs, look at their sizes. When the sizes have a finite sum, so do the terms themselves, and they may be added in any order.</p>

<h3>How it is used</h3>
<p>Mortgages, pensions and dividend models are all geometric sums. Exercises 2 and 3 work out two of them. An exponentially weighted average is one as well: yesterday counts $x$ times as much as today, the day before $x^2$ times, and so on. The weights add up to $\frac1{1-x}$, which is the effective length of the memory. A factor of 0.94 remembers about 17 days.</p>

<h3>Back to the three promises</h3>
<p>What are the three promises worth? Shrink every payment by its own factor $\frac1{1+r}$ per year, and the total is a geometric sum, one line for any number of years. At 4% the bond is worth 117.29. The pension is an annuity, once we say how many years it runs. A share that pays 1 for ever is worth $\frac1r=25$: endlessly many payments with a finite total. That works because each term is a fixed share of the one before. Terms that only fade away, with no such factor, can add up without limit.</p>`,
ex:[
[String.raw`<p>Write the repeating decimal $0.272727\ldots$ as a fraction.</p>`,
 String.raw`<p>Read the decimal as a sum of blocks of two digits: $0.27+0.0027+0.000027+\dots$ Each block is $\frac1{100}$ of the one before, so this is a geometric series with first term $0.27$ and ratio $x=0.01$.</p><p>Take the first term out as a common factor: $0.27\,(1+0.01+0.01^2+\dots)=0.27\cdot\frac1{1-0.01}=\frac{0.27}{0.99}=\frac{27}{99}=\frac3{11}$.</p><p>Check by division: $3/11=0.2727\ldots$ The same method turns every repeating decimal into a fraction, which proves that such numbers are always ratios of whole numbers.</p>`],
[String.raw`<p>You borrow 200,000 for 30 years at 4% per year and repay with equal yearly payments, the first one in a year. How large is the payment, and how much of the first one is interest?</p>`,
 String.raw`<p>The bank gives you 200,000 today and receives 30 payments of $A$. For the deal to be fair, both sides must have the same value today. The payments form an annuity, so $$200{,}000=A\cdot\frac{1-1.04^{-30}}{0.04}=A\times17.292$$</p><p>Dividing gives $A=\frac{200{,}000}{17.292}=11{,}566$ per year.</p><p>Interest in the first year is 4% of 200,000, which is 8,000. Only $11{,}566-8{,}000=3{,}566$ of the first payment reduces the debt. In total you pay $30\times11{,}566\approx346{,}981$ for a loan of 200,000. Nothing unfair happened: later payments are simply worth less than earlier ones, and at 4% the two sides match exactly.</p>`],
[String.raw`<p>A share pays a dividend of 1 next year, and the dividend grows by $g$ per year for ever. Future money is discounted at $r=8\%$. Find the value of the share as a formula. Then compare $g=5\%$ with $g=6\%$. Does the result surprise you?</p>`,
 String.raw`<p>The dividend in year $k$ is $(1+g)^{k-1}$, and its value today is $\frac{(1+g)^{k-1}}{(1+r)^k}$. Take $\frac1{1+r}$ out of every term. What remains is a geometric series with ratio $x=\frac{1+g}{1+r}$: $$V=\frac1{1+r}\big(1+x+x^2+\dots\big)=\frac1{1+r}\cdot\frac1{1-\frac{1+g}{1+r}}=\frac1{(1+r)-(1+g)}=\frac1{r-g}$$ The series has a limit only if $x<1$, which means $g<r$.</p><p>With $g=5\%$ the value is $\frac1{0.03}=33.3$. With $g=6\%$ it is $\frac1{0.02}=50$.</p><p>One percentage point more growth raises the value by half. That is the lesson: when $x$ is close to 1 the limit $\frac1{1-x}$ reacts violently to small changes. Prices of long-lived growing assets rest on a difference of two uncertain numbers, which is why serious analysts can honestly disagree by a factor of two. And with $g\ge r$ the formula gives nonsense, because the sum has no limit at all.</p>`],
[String.raw`<p>Find a formula for $1^2+2^2+\dots+n^2$. Hint: look at $(k+1)^3-k^3$ and add it up over $k$. You will need the result on the page about {{integrals|integrals}}.</p>`,
 String.raw`<p>Multiply out: $(k+1)^3-k^3=3k^2+3k+1$. The left side is a difference of neighbours. When you add it for $k=1,\dots,n$, every cube appears once with a plus and once with a minus, except the first and the last. Such a sum is called telescoping: $$\sum_{k=1}^n\big[(k+1)^3-k^3\big]=(n+1)^3-1$$</p><p>Now add the right side, using the two rules for sums. With $Q=\sum k^2$ and $\sum k=\frac{n(n+1)}2$: $$(n+1)^3-1=3Q+\frac{3n(n+1)}2+n$$</p><p>Solve for $Q$. Since $(n+1)^3-1-n=(n+1)\big[(n+1)^2-1\big]=(n+1)\,n(n+2)$, we have $3Q=n(n+1)\big[(n+2)-\frac32\big]=n(n+1)\frac{2n+1}2$, and so $$Q=\frac{n(n+1)(2n+1)}6$$</p><p>Check with $n=10$: $\frac{10\cdot11\cdot21}6=385$, which is what direct addition gives. The point of the trick is that a sum of differences is always easy. This is the discrete version of the fundamental theorem of calculus.</p>`],
[String.raw`<p><b>Harder.</b> An odd contract pays 1 after one year, 2 after two years, 3 after three years, and so on for ever. The interest rate is 5%. Is its value finite? If so, find it, and find the year whose payment is worth most today.</p>`,
 String.raw`<p>With $x=\frac1{1.05}$ the value is $x+2x^2+3x^3+\dots=x\,(1+2x+3x^2+\dots)=\frac{x}{(1-x)^2}$, by the weighted sum derived above.</p><p>Rewrite it with $r$. Because $1-x=\frac{r}{1+r}$, $$\frac{x}{(1-x)^2}=\frac1{1+r}\cdot\frac{(1+r)^2}{r^2}=\frac{1+r}{r^2}=\frac{1.05}{0.0025}=420$$ The payments grow without limit and the value is still finite. Shrinking by a constant factor beats growing by a constant amount, always.</p><p>For the most valuable year compare neighbours. The payment of year $k+1$ is worth $\frac{k+1}{k}\cdot\frac1{1.05}$ times that of year $k$. This is above 1 as long as $\frac{k+1}k>1.05$, which means $k<20$. So values rise until year 20, year 21 is worth exactly as much as year 20, and from then on they fall. Both are worth $20\times1.05^{-20}=7.54$. In general the turning point is $\frac1r$.</p>`]],
f:[['Arithmetic sum',String.raw`\sum_{k=1}^{n}k=\frac{n(n+1)}2`,'Number of terms times the average of the first and the last.'],
 ['Geometric sum',String.raw`\sum_{k=0}^{n-1}x^k=\frac{1-x^n}{1-x}`,String.raw`Any $x\ne1$. Each term is $x$ times the one before.`],
 ['Infinite geometric series',String.raw`\sum_{k=0}^{\infty}x^k=\frac1{1-x}`,String.raw`Only for $-1<x<1$.`],
 ['Annuity and perpetuity',String.raw`\frac{1-(1+r)^{-n}}{r},\qquad\frac1r`,String.raw`Value today of 1 per year for $n$ years, or for ever, first payment in one year, interest rate $r$ per year.`],
 ['Weighted geometric series',String.raw`\sum_{k=1}^{\infty}k\,x^{k-1}=\frac1{(1-x)^2}`,'Used for average waiting times and for duration.']],
read:[['openstax2','Chapter 5, Sequences and Series','Limits of sequences, geometric and harmonic series, and tests that tell you whether a sum is finite. Many exercises.'],['openstax1','Chapter 2, Limits','The careful definition of a limit for functions, needed for the page on derivatives.'],['luenberger','Early chapters on present value and fixed-income securities','Annuities, mortgages and bonds built from the same sum.']]});

Q.theory('exponentials-and-logs',{needs:['sums-and-limits'],
body:String.raw`
<h3>The question</h3>
<p>Two problems lead to the same mathematics.</p>
<p>First: a bank pays 100% interest per year. If it pays once, 1 becomes 2. If it pays 50% twice, 1 becomes $1.5\times1.5=2.25$, because the second payment also earns interest on the first. What if it pays every month, every day, every second? Does the result grow without limit?</p>
<p>Second: a stock rises 50% and then falls 50%. The two returns add up to zero, yet you have lost a quarter of your money, since $1.5\times0.5=0.75$. Returns multiply. Is there a way to measure them so that they simply add?</p>

<h3>Powers, the language of growth</h3>
<p>Growth multiplies, so we need powers first. For a positive number $a$, the power $a^n$ means $a$ multiplied by itself $n$ times. Counting the factors gives the rule that everything rests on, $a^{m}a^{n}=a^{m+n}$. If we insist that this rule stays true for all numbers, the rest is forced: $a^0=1$, $a^{-n}=1/a^n$, $a^{1/2}=\sqrt a$, and $(a^m)^n=a^{mn}$. <b>Adding exponents means multiplying results.</b> That is why exponents are the natural language of growth.</p>

<h3>Compounding faster and faster</h3>
<p>Now the bank. Split the year into $n$ parts and pay $\frac{100\%}{n}$ in each. After one year 1 has become $\left(1+\frac1n\right)^n$.</p>
<table><tr><th>Payments per year</th><th>1</th><th>2</th><th>4</th><th>12</th><th>365</th><th>8,760</th></tr><tr><td>Value after a year</td><td>2</td><td>2.25</td><td>2.4414</td><td>2.6130</td><td>2.7146</td><td>2.7181</td></tr></table>
<p>The numbers rise, more and more slowly. Do they stop? Yes, and we can prove it.</p>
<ol class="steps">
<li><p><b>Multiply out.</b> To get a term with $k$ factors of $\frac1n$ you choose $k$ of the $n$ brackets, which can be done in $\frac{n(n-1)\cdots(n-k+1)}{k!}$ ways. Here $k!=1\cdot2\cdots k$. So $$\Big(1+\frac1n\Big)^n=\sum_{k=0}^{n}\frac1{k!}\cdot\frac nn\cdot\frac{n-1}n\cdots\frac{n-k+1}n$$</p></li>
<li><p><b>It rises with $n$.</b> Each fraction such as $\frac{n-1}n=1-\frac1n$ gets closer to 1 when $n$ grows, so every term grows, and more terms are added.</p></li>
<li><p><b>It has a ceiling.</b> All the fractions are below 1, so the sum is below $1+1+\frac1{2!}+\frac1{3!}+\dots$ And $k!\ge2^{k-1}$, so this is at most $1+\big(1+\frac12+\frac14+\dots\big)=1+2=3$, by the {{sums-and-limits|geometric series}}.</p></li>
<li><p><b>So it has a limit.</b> A sequence that keeps rising but cannot pass 3 must close in on some number. That number is called $e$.</p></li>
</ol>
<div class="def"><p><b>Definition: the number $e$.</b></p>
$$e=\lim_{n\to\infty}\Big(1+\frac1n\Big)^n=1+1+\frac1{2!}+\frac1{3!}+\dots=2.71828\ldots$$</div>
<p>The second form is fast: the first eight terms already give 2.71825.</p>
<p>For a general rate $r$, paid in $n$ parts, write $m=\frac nr$. Then $\frac rn=\frac1m$ and</p>
$$\Big(1+\frac rn\Big)^{n}=\Big[\Big(1+\frac1m\Big)^{m}\Big]^{r}\;\to\;e^{r}$$
<p>After $T$ years the value is $e^{rT}$. This is <b>continuous compounding</b>: interest is added without pause, and at every moment the account grows at a rate of $r$ times its current size. The same limit holds for negative $r$, which describes decay.</p>

<h3>The logarithm undoes the exponential</h3>
<p>We can now go from a rate to a result. Often we need the way back: which rate, or how much time, leads to this result?</p>
<div class="def"><p><b>Definition: natural logarithm.</b> For $y>0$, $\ln y$ is the number to which $e$ must be raised to give $y$. So $e^{\ln y}=y$ and $\ln(e^x)=x$.</p></div>
<p>In money terms: $\ln y$ is the interest rate times the time that continuous compounding needs to turn 1 into $y$. The rules for logs are the rules for powers, read backwards. Let $u=\ln a$ and $v=\ln b$, so $a=e^u$ and $b=e^v$. Then $ab=e^{u}e^{v}=e^{u+v}$, and taking logs of both sides,</p>
$$\ln(ab)=\ln a+\ln b,\qquad \ln\frac ab=\ln a-\ln b,\qquad \ln(a^p)=p\ln a$$
<p><b>Logs turn multiplication into addition.</b> That one sentence is the reason they are everywhere in finance.</p>
<p>The last rule also completes the definition of powers. For any exponent $x$, whole or not, $a^x=e^{x\ln a}$. And it handles every other base. If $b^u=y$, then $u\ln b=\ln y$, so $u=\frac{\ln y}{\ln b}$, which is written $\log_by$. For example $\log_28=\frac{\ln8}{\ln2}=3$.</p>
<div class="eg"><p><b>One deposit, three languages.</b> A deposit quotes 8% a year, paid in two halves. Each half adds 4%, so a year gives $1.04^2=1.0816$. The <b>effective annual rate</b> is 8.16%, more than the quoted 8%.</p>
<p>Which continuous rate $c$ gives the same result? Solve $e^{c}=1.04^2$: $c=2\ln1.04=2\times0.039221=0.07844$, or 7.844%. So 8% paid half-yearly, 8.16% paid yearly and 7.844% paid continuously are <b>the same deposit in three languages</b>.</p></div>
<div class="trap"><p><b>Common mistake: comparing rates with different compounding.</b> 6% paid monthly beats 6.1% paid yearly. Convert both to one language first.</p></div>

<h3>Log returns add up over time</h3>
<p>The second problem was a stock whose returns multiply. Logs are made for it. Let a price move from $S_0$ to $S_1$ to $S_2$. The usual, <b>simple</b> return is $R_1=\frac{S_1}{S_0}-1$. The <b>log return</b> is $\ell_1=\ln\frac{S_1}{S_0}=\ln(1+R_1)$. Over two periods</p>
$$\ell_1+\ell_2=\ln\frac{S_1}{S_0}+\ln\frac{S_2}{S_1}=\ln\frac{S_2}{S_0}$$
<p>because the prices in the middle cancel. Log returns add up over time, exactly. Back to the stock that rises 50% and falls 50%: $\ln1.5=0.4055$ and $\ln0.5=-0.6931$. Their sum is $-0.2877=\ln0.75$. The loss is visible at once. And a fall of 50% is undone by a rise of 100%, since $\ln2=+0.6931$. On the log scale those two moves have equal size.</p>

<h3>For small moves the two returns agree</h3>
<p>Traders often mix the two kinds of return. How much does that matter? The answer comes from one inequality. By Bernoulli’s inequality from the last page, with $h=\frac xn$, we have $\left(1+\frac xn\right)^n\ge1+x$ as soon as $\frac xn$ is above $-1$. Letting $n$ grow gives</p>
$$e^x\ge1+x\quad\text{for every }x$$
<p>with equality only at $x=0$. The curve $e^x$ rests on the straight line $1+x$ and touches it at one point: compound growth always beats simple growth. Now translate this into logs.</p>
<div class="thm"><p><b>Result.</b> For every $x>-1$,</p>
$$\frac{x}{1+x}\le\ln(1+x)\le x$$
<p>so $\ln(1+x)\approx x$ when $x$ is small.</p></div>
<ol class="steps"><li><p><b>Right side.</b> Take logs of $1+x\le e^x$. The log keeps the order of numbers, because $e^x$ is rising.</p></li>
<li><p><b>Left side.</b> Use the same inequality with $-\frac x{1+x}$ in place of $x$: $$1-\frac x{1+x}=\frac1{1+x}\le e^{-x/(1+x)}$$ Take logs and change the sign on both sides, which turns the inequality around: $\ln(1+x)\ge\frac x{1+x}$.</p></li></ol>
<p>For a 2% move this says that the log return lies between 1.961% and 2%. It is 1.980%. The next correction is $-\frac{x^2}2$, which the page on {{taylor-series|Taylor series}} derives. It looks harmless, but it is where volatility eats growth, as exercise 4 shows.</p>

<h3>Doubling times and the rule of 72</h3>
<p>The same approximation explains a famous rule of thumb. With continuous compounding, money doubles when $e^{rT}=2$. Take logs: $T=\frac{\ln2}r=\frac{0.693}r$. With interest added once a year, solve $(1+r)^T=2$ in the same way: $T=\frac{\ln2}{\ln(1+r)}$. Since $\ln(1+r)\approx r\,(1-\frac r2)$ for small $r$, and $\frac1{1-r/2}\approx1+\frac r2$,</p>
$$T\approx\frac{0.693}{r}\Big(1+\frac r2\Big)=\frac{69.3+0.35R}{R}\qquad\text{with }R=100r\text{, the rate in percent}$$
<p>At $R=8$ the top is $69.3+2.8=72.1$. That is where the famous number comes from: <b>the 72 is the exact constant for rates near 8%</b>, and it also happens to divide nicely.</p>
<table><tr><th>Rate</th><th>Exact years to double</th><th>72 divided by the rate</th></tr><tr><td>2%</td><td>35.00</td><td>36.0</td></tr><tr><td>5%</td><td>14.21</td><td>14.4</td></tr><tr><td>8%</td><td>9.01</td><td>9.0</td></tr><tr><td>20%</td><td>3.80</td><td>3.6</td></tr></table>
<p>For decay the same calculation gives the <b>half-life</b>. If something shrinks like $e^{-kt}$, it is halved after $t=\frac{\ln2}k$, whatever the starting size.</p>

<h3>How it is used, and where it goes wrong</h3>
<p>This manual quotes the risk-free rate with continuous compounding unless it says otherwise. Discounting then becomes multiplying by $e^{-rT}$, and rates over successive periods add. Prices are modelled through their logs in {{geometric-brownian-motion|geometric Brownian motion}}, because a price can never fall below zero while its log can take any value. Any growing curve is best drawn on a log scale, where constant growth is a straight line.</p>
<div class="trap"><p><b>Common mistake: adding log returns across assets.</b> A portfolio with half in each of two stocks earns the average of their <em>simple</em> returns, because money adds up across positions. If one stock doubles and the other halves, the portfolio makes $\frac{100\%-50\%}2=25\%$. Averaging log returns gives $\frac{0.693-0.693}2=0$, which is wrong. Over time: use logs. Across assets: use simple returns.</p></div>

<h3>Back to the two problems</h3>
<p>Interest that is added more and more often does not run away. At 100% it settles at $e=2.718$, and at a rate $r$ over $T$ years at $e^{rT}$. The logarithm is the way back, and it turns the multiplying of growth factors into adding. So the stock that rises 50% and falls 50% has the log returns $+0.405$ and $-0.693$. They add up to $-0.288$, and the lost quarter is in plain sight. For small moves the two kinds of return almost agree. For large ones they do not, and the rule is: logs over time, simple returns across assets.</p>`,
ex:[
[String.raw`<p>A loan charges 6% per year, added monthly. What is the effective annual rate, and which continuously compounded rate is equivalent?</p>`,
 String.raw`<p>Each month adds $\frac{6\%}{12}=0.5\%$. After twelve months the debt has grown by the factor $1.005^{12}=1.06168$. The effective annual rate is 6.168%.</p><p>The continuous rate $c$ must give the same factor in a year, $e^c=1.005^{12}$. Taking logs, $c=12\ln1.005=12\times0.0049875=0.05985$, so 5.985%.</p><p>The three numbers 5.985%, 6% and 6.168% describe one and the same loan. The more often interest is added, the smaller the quoted number needs to be to reach the same result.</p>`],
[String.raw`<p>A stock goes from 100 to 80 and back to 100. Compute the average simple return and the average log return over the two periods. Which one tells the truth about your wealth?</p>`,
 String.raw`<p>Simple returns: $\frac{80}{100}-1=-20\%$ and $\frac{100}{80}-1=+25\%$. Their average is $+2.5\%$ per period.</p><p>Log returns: $\ln0.8=-0.2231$ and $\ln1.25=+0.2231$. Their average is exactly 0.</p><p>You started and ended with 100, so your wealth did not grow. The log average says so and the simple average suggests a gain that never happened. The average of simple returns is always at least as large as the growth you experience, and the gap widens with volatility. A fund that reports its “average yearly return” this way is not lying, but the number does not describe what an investor earned.</p>`],
[String.raw`<p>A momentum signal loses 2% of its strength per day. After how many days is half of it left? How much is left after a trading year of 250 days?</p>`,
 String.raw`<p>After $t$ days the share left is $0.98^t$. Set it equal to one half and take logs: $t\ln0.98=\ln0.5$, so $t=\frac{-0.69315}{-0.020203}=34.3$ days.</p><p>The shortcut $\ln(1+x)\approx x$ gives $\frac{0.693}{0.02}=34.7$ days, which is close, because 2% is small.</p><p>After 250 days $0.98^{250}=0.0064$ is left, less than 1%. That is about seven half-lives, and $\left(\frac12\right)^7=0.0078$ confirms the size. Decay by a constant percentage looks gentle day by day and is ruthless over a year. The half-life is the most useful single number for describing it, and you will meet it again for mean reversion.</p>`],
[String.raw`<p>A fund alternates between $+60\%$ and $-40\%$, year after year. Its average return is $+10\%$ a year. What does 1 become after 20 years? Explain the surprise.</p>`,
 String.raw`<p>Two years together multiply the money by $1.6\times0.6=0.96$. Twenty years are ten such pairs, so 1 becomes $0.96^{10}=0.665$. The fund with an average return of $+10\%$ has lost a third of the money. Steady growth of 10% would have given $1.1^{20}=6.73$.</p><p>Logs show why. $\ln1.6=0.470$ and $\ln0.6=-0.511$. The average is $\frac{0.470-0.511}2=-0.0204$ per year, which is negative. Over 20 years that adds up to $-0.408$, and $e^{-0.408}=0.665$, the same answer.</p><p>The average simple return tells you what one year is worth on average, starting from a fresh stake. The average log return tells you what happens when the results compound. Everything about long-term investing and about bet sizing in {{kelly-criterion|the Kelly criterion}} depends on the second number.</p>`],
[String.raw`<p><b>Harder.</b> How far is daily compounding from continuous compounding? Use $\ln(1+x)\approx x-\frac{x^2}2$ to show that $\left(1+\frac1n\right)^n\approx e\left(1-\frac1{2n}\right)$, and test it with $n=365$.</p>`,
 String.raw`<p>A power with a large exponent is hard to handle, so take logs first and turn it into a product: $$\ln\Big(1+\frac1n\Big)^n=n\ln\Big(1+\frac1n\Big)\approx n\Big(\frac1n-\frac1{2n^2}\Big)=1-\frac1{2n}$$</p><p>Undo the log: $\left(1+\frac1n\right)^n\approx e^{1-1/(2n)}=e\cdot e^{-1/(2n)}$. For small $x$ we have $e^{-x}\approx1-x$, so this is about $e\left(1-\frac1{2n}\right)$.</p><p>For $n=365$ the predicted gap to $e$ is $\frac{e}{730}=0.003724$. The true gap is $2.718282-2.714567=0.003714$. The agreement is to within one percent of a gap that is itself tiny.</p><p>The gap shrinks like $\frac1n$: to halve it, compound twice as often. At realistic rates it is smaller still, because the general gap is about $\frac{r^2}{2n}$ of the total. This is why traders use continuous compounding freely, although no bank pays it. The method, take logs, approximate, undo the logs, is the standard way to study any quantity of the form “almost 1, to a large power”.</p>`]],
f:[['The number e',String.raw`e=\lim_{n\to\infty}\Big(1+\frac1n\Big)^n=\sum_{k=0}^{\infty}\frac1{k!}\approx2.71828`,'The result of growing by 100% without pause.'],
 ['Continuous compounding',String.raw`V_T=V_0\,e^{rT}`,String.raw`Limit of $V_0(1+r/n)^{nT}$ for interest added $n$ times a year.`],
 ['Rules for logs',String.raw`\ln(ab)=\ln a+\ln b,\quad \ln a^p=p\ln a`,'Multiplication becomes addition.'],
 ['Log return',String.raw`\ell=\ln\frac{S_1}{S_0}=\ln(1+R)\approx R`,String.raw`$R$ is the simple return. Log returns add over time, simple returns add across assets.`],
 ['Doubling time and half-life',String.raw`T=\frac{\ln2}{r}\approx\frac{0.693}{r}`,String.raw`For continuous growth or decay at rate $r$. With yearly interest near 8%, use 72 divided by the rate in percent.`]],
read:[['openstax1','Chapter 1, the section on exponential and logarithmic functions','Graphs and rules, with practice.'],['openstax2','Chapter 2, the section on exponential growth and decay','Doubling times and half-lives with many examples.'],['hull','Chapter 4, Interest Rates','How compounding conventions are used and converted in real contracts.'],['clm','The introductory chapter, on prices, returns and compounding','The standard treatment of simple against log returns.']]});

Q.theory('derivatives',{needs:['sums-and-limits','exponentials-and-logs'],
body:String.raw`
<h3>The question</h3>
<p>You hold an option on a stock. The stock is at 100 and starts to move. You do not need a full valuation every second. You need one number: <b>if the stock goes up by a little, by how much does my position change?</b> A bond trader asks the same about interest rates, a risk manager about volatility.</p>
<p>All of these are questions about the slope of a curve. On a straight line the slope is the same everywhere: rise divided by run. On a curve it changes from point to point, and the rise and run between two points give only an average. The derivative is the slope at a single point.</p>

<h3>From an average slope to the slope at one point</h3>
<p>Take a function $f$ and a point $x$. Move a step $h$ to the right. The function changes by $f(x+h)-f(x)$. The average slope over that step is</p>
$$\frac{f(x+h)-f(x)}{h}$$
<p>This is the amber line in the chart, the <b>secant</b>. We would like to set $h=0$, but then the fraction becomes $\frac00$, which means nothing. So we do what we did with infinite sums: look at where the numbers go as $h$ shrinks, and take the {{sums-and-limits|limit}}.</p>
<p>For a step the limit means the same as for a position in a list: whatever tolerance you name, all steps that are small enough give a value within it.</p>
<div class="def"><p><b>Definition: derivative.</b></p>
$$f^{\prime}(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$
<p>if this limit exists, from both sides. It is also written $\frac{df}{dx}$, which is a reminder of “small change in $f$ over small change in $x$”.</p></div>
<div class="eg"><p><b>The chart, by hand.</b> For $f(x)=x^2$ at $x=1$ the secant with step $h$ has slope $\frac{(1+h)^2-1}h=2+h$: that is $3$ for $h=1$, $2.5$ for $h=0.5$, $2.1$ for $h=0.1$ and $2.001$ for $h=0.001$. The numbers settle on $2$, and the gap is exactly $h$.</p></div>
<p>There is a second way to say the same thing, and it is the one used most in finance:</p>
$$f(x+h)=f(x)+f^{\prime}(x)\,h+\text{error},\qquad\frac{\text{error}}h\to0$$
<p>In words: <b>close to $x$, the function is a straight line with slope $f^{\prime}(x)$</b>, and the mistake is small even compared with the small step. Every rule below comes from this sentence.</p>
<p>It also shows that $f(x+h)\to f(x)$ as $h\to0$. A function with this property has no jump at $x$ and is called <b>continuous</b> there. So a curve with a slope is always continuous. The reverse fails: a curve can hang together and still have a corner.</p>

<h3>The rules, and why each one holds</h3>
<p>Nobody computes limits one by one. A few rules cover every formula in this book. <b>Powers.</b> Start with $x^2$. Multiply out: $\frac{(x+h)^2-x^2}h=\frac{2xh+h^2}h=2x+h\to2x$. For $x^n$, multiplying out $n$ brackets gives $x^n+nx^{n-1}h$ plus terms that contain $h^2$ or higher powers. After dividing by $h$ those terms still contain an $h$ and vanish. So $(x^n)^{\prime}=nx^{n-1}$.</p>
<p><b>Sums and constants.</b> The change of a sum is the sum of the changes, so $(f+g)^{\prime}=f^{\prime}+g^{\prime}$ and $(cf)^{\prime}=cf^{\prime}$.</p>
<p><b>Products.</b> Think of $f\cdot g$ as the area of a rectangle. When both sides grow by small amounts $\Delta f$ and $\Delta g$, the area grows by two strips and a tiny corner: $f\,\Delta g+g\,\Delta f+\Delta f\,\Delta g$. Divide by $h$. The strips give $fg^{\prime}+gf^{\prime}$. The corner is a product of two small numbers divided by one small number, so it goes to zero:</p>
$$(fg)^{\prime}=f^{\prime}g+fg^{\prime}$$
<p>Remember the corner. In {{ito-lemma|Itô’s lemma}} it will refuse to vanish, and that is the whole difference between ordinary and stochastic calculus.</p>
<p><b>Chains.</b> Let $y=g(x)$ and then $z=f(y)$. A small step $h$ in $x$ moves $y$ by about $g^{\prime}(x)h$. That move in $y$ moves $z$ by about $f^{\prime}(y)$ times as much. The slopes multiply:</p>
$$\frac{d}{dx}f(g(x))=f^{\prime}(g(x))\cdot g^{\prime}(x)$$
<p>It is like gears. If the second wheel turns three times as fast as the first and the third turns twice as fast as the second, the third turns six times as fast as the first.</p>
<p><b>The exponential.</b> Since $e^{x+h}=e^xe^h$, the secant slope is $e^x\cdot\frac{e^h-1}h$. We need the limit of $\frac{e^h-1}h$. From the page on {{exponentials-and-logs|exponentials and logs}} we know $e^h\ge1+h$. The same fact for $-h$ says $e^{-h}\ge1-h$, so $e^h\le\frac1{1-h}$ for $0<h<1$. Subtract 1 and divide by $h$:</p>
$$1\le\frac{e^h-1}h\le\frac1{1-h}$$
<p>Both ends go to 1, so the middle must as well. (For negative $h$ the same bounds hold with the order reversed.) Hence $(e^x)^{\prime}=e^x$: <b>the exponential is its own slope</b>. By the chain rule $(e^{kx})^{\prime}=ke^{kx}$.</p>
<p><b>The logarithm.</b> Differentiate both sides of $e^{\ln x}=x$. The left side gives $e^{\ln x}(\ln x)^{\prime}=x(\ln x)^{\prime}$ by the chain rule, the right side gives 1. So $(\ln x)^{\prime}=\frac1x$.</p>
<p><b>Any power.</b> For any exponent $a$, write $x^a=e^{a\ln x}$. The chain rule gives $e^{a\ln x}\cdot\frac ax=ax^{a-1}$. So the power rule holds for roots and for negative powers. With $a=-1$ and the product rule you get the rule for quotients, $\left(\frac fg\right)^{\prime}=\frac{f^{\prime}g-fg^{\prime}}{g^2}$.</p>
<p><b>Sine and cosine.</b> Start at the point $(1,0)$ and walk anticlockwise along the circle of radius 1. After a distance $t$ you stand at $(\cos t,\sin t)$. An angle measured by this distance is measured in <b>radians</b>, and a full turn is $2\pi$. You walk with speed 1, at right angles to the arrow from the centre to you. A quarter turn takes the arrow $(\cos t,\sin t)$ to $(-\sin t,\cos t)$, so that is your velocity:</p>
$$(\cos t)^{\prime}=-\sin t,\qquad(\sin t)^{\prime}=\cos t$$
<p>These two describe whatever goes round or swings. You will need them for {{complex-numbers-and-fourier|waves}}.</p>

<h3>What the slope tells a trading desk</h3>
<p>With the rules we can answer the trader and the risk manager. The slope has a different name on each desk.</p>
<ul>
<li><b>Delta</b> is the derivative of an option price with respect to the stock price. A delta of 0.6 says: for a small move, the option behaves like 0.6 shares.</li>
<li><b>Duration</b> is $-\frac1P\frac{dP}{dy}$, the percentage fall of a bond price $P$ per unit rise of the yield $y$. By the chain rule $\frac{d}{dy}\ln P=\frac{P^{\prime}}{P}$, so duration is minus the slope of the <em>log</em> price. In general, <b>the derivative of a log is a percentage change</b>.</li>
<li><b>Elasticity</b> is $\frac{x f^{\prime}(x)}{f(x)}$: the percentage change in $f$ for a 1% change in $x$.</li>
</ul>
<div class="eg"><p><b>A bond.</b> A zero-coupon bond pays 100 in ten years, so $P(y)=100(1+y)^{-10}$. At $y=4\%$ the price is $67.556$. The chain rule gives $P^{\prime}(y)=-1000(1+y)^{-11}=-649.58$. Dividing by the price, the duration is $\frac{649.58}{67.556}=\frac{10}{1.04}=9.615$.</p>
<p>If the yield rises by 0.1 percentage points, so $\Delta y=0.001$, the predicted change is $-9.615\times0.001=-0.9615\%$. The exact change is $-0.9565\%$. For a rise of a full point the prediction is $-9.62\%$ and the truth is $-9.13\%$. The straight line is excellent nearby and too pessimistic further away, because the curve bends upward.</p></div>

<h3>The second derivative: how the slope changes</h3>
<p>The straight line failed for the large move because the slope itself had changed on the way. The slope is a function too, so it has a slope: the second derivative $f^{\prime\prime}$. Where it is positive the curve bends upward, like a smile, and we call the function <b>convex</b>. Where it is negative the curve bends downward, <b>concave</b>. It can be read off from three points with equal spacing:</p>
$$f^{\prime\prime}(x)\approx\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$$
<p>The top is the slope on the right minus the slope on the left, multiplied by $h$. For $x^2$ at 1 with $h=0.1$ this is $\frac{1.21-2+0.81}{0.01}=2$, the exact value. It also explains the gap in the first example, where the secant was too steep by $h$: that is $\frac12f^{\prime\prime}h$. The next page shows why. Risk systems compute gamma in exactly this way, by revaluing a book with the price bumped up and down.</p>

<h3>Several variables: partial derivatives and the gradient</h3>
<p>So far only one thing moved. An option price depends on the stock price, on time, on volatility and on the interest rate. The <b>partial derivative</b> $\frac{\partial f}{\partial x}$ is the ordinary derivative with respect to $x$ while everything else is held still. If all inputs move a little at the same time, the effects add:</p>
$$\Delta f\approx\frac{\partial f}{\partial x}\Delta x+\frac{\partial f}{\partial y}\Delta y$$
<p>Why do they add? Move $x$ first, then $y$. The second step starts from a slightly different point, but its slope there is almost the same, and the difference is again a tiny corner. If $x$ and $y$ both depend on time $t$, dividing by $\Delta t$ gives the chain rule for several variables, $\frac{df}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}$.</p>
<p>The list of partial derivatives is called the <b>gradient</b>, $\nabla f=\left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y}\right)$. It has a direct meaning: <b>it points in the direction in which $f$ rises fastest</b>. To see it, take a step of length 1 in a direction $(u,v)$ with $u^2+v^2=1$, and write $a,b$ for the two partial derivatives. The rise is $au+bv$. Now $(a^2+b^2)(u^2+v^2)-(au+bv)^2=(av-bu)^2\ge0$, so the rise is at most $\sqrt{a^2+b^2}$. It reaches that value when $av=bu$, which means that $(u,v)$ points along $(a,b)$. If the partial derivatives are 3 and 4, the steepest rise is 5 per unit, in the direction $(0.6,\,0.8)$, more than along either axis. And if you walk at right angles to the gradient, the rise is zero: you stay on a line of equal height. The page on {{optimization|optimisation}} rests on this.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>A corner has no derivative.</b> The payoff of a call at expiry is $\max(S-K,0)$. Just left of the strike $K$ the slope is 0, just right of it the slope is 1. The limit from the left and the limit from the right disagree, so there is no derivative at $K$. In practice the delta of an option near its strike on the last day flips between 0 and 1, and hedging it becomes guesswork.</p></div>
<div class="trap"><p><b>Units.</b> A derivative is “change in $f$ <em>per unit</em> of $x$”. For yields, one unit is 100 percentage points. A duration of 9.6 means 9.6% per <em>one percentage point</em>, or 960% per unit. Mixing them up puts a risk number wrong by a factor of 100.</p></div>

<h3>Back to the desk</h3>
<p>If the stock moves by a little, the position changes by the slope times the move. We found the slope as the limit of average slopes: $3$, $2.5$, $2.1$, $2.001$ and in the end $2$. The rules give it for any formula without a limit. For the bond the slope says a loss of 0.96% when the yield rises by a tenth of a point, and that is right. For a full point it says 9.62% where the truth is 9.13%, because the curve bends. When several inputs move, the small effects add.</p>`,
ex:[
[String.raw`<p>Differentiate (a) $x^3e^{2x}$, (b) $\ln(1+x^2)$, (c) $\frac{1}{(1+y)^{T}}$ with respect to $y$.</p>`,
 String.raw`<p>(a) A product. The parts are $x^3$ with derivative $3x^2$, and $e^{2x}$ with derivative $2e^{2x}$ by the chain rule. So the answer is $3x^2e^{2x}+x^3\cdot2e^{2x}=x^2e^{2x}(3+2x)$.</p><p>(b) A chain: the outside is $\ln$, the inside is $1+x^2$. The slope of the outside is one over the inside, and the slope of the inside is $2x$. So the answer is $\frac{2x}{1+x^2}$.</p><p>(c) Write it as $(1+y)^{-T}$. The power rule holds for negative exponents and the inside has slope 1, so the derivative is $-T(1+y)^{-T-1}$. Divide by the function itself and you get $-\frac{T}{1+y}$. That is minus the duration of a zero-coupon bond: about one percent per year of maturity for each percentage point in the yield.</p>`],
[String.raw`<p>You own 1,000 shares at 50 dollars each, and you count in euros. One dollar costs 0.92 euros. Find both partial derivatives of your wealth, use them to estimate the effect of the share rising by 1 dollar while the dollar rises to 0.93, and compare with the exact change.</p>`,
 String.raw`<p>Wealth in euros is $V(S,X)=1000\,S\,X$, with $S=50$ and $X=0.92$, so $V=46{,}000$.</p><p>Hold $X$ still: $\frac{\partial V}{\partial S}=1000X=920$ euros per dollar of share price. Hold $S$ still: $\frac{\partial V}{\partial X}=1000S=50{,}000$ euros per unit of exchange rate.</p><p>The estimate is $920\times1+50{,}000\times0.01=920+500=1{,}420$ euros. The exact new value is $1000\times51\times0.93=47{,}430$, a change of $1{,}430$.</p><p>The missing 10 euros are $1000\,\Delta S\,\Delta X=1000\times1\times0.01$. This is the corner of the rectangle from the product rule: the gain on the share is itself converted at the new rate. For small moves it is negligible. If share and currency tend to move together, though, these small corners all have the same sign and pile up over time.</p>`],
[String.raw`<p>A computer estimates the slope of $e^x$ at $x=0$ by $\frac{e^h-1}h$. The true answer is 1. The errors are 0.052 for $h=0.1$, 0.0005 for $h=0.001$, about $-0.000000006$ for $h=10^{-8}$, and 0.11 for $h=10^{-15}$. Why does a smaller step not always help?</p>`,
 String.raw`<p>Two errors compete. The first comes from the mathematics: the secant is not the tangent, and the gap is about $\frac12f^{\prime\prime}h$, here $\frac h2$. It shrinks with $h$. This explains 0.052 and 0.0005.</p><p>The second comes from the machine. Ordinary computer numbers carry about 16 digits. For $h=10^{-15}$ the number $e^h$ is $1.000000000000001$, and only its last digit or so carries any information about $h$. Subtracting 1 removes all the good digits and leaves the rounding error, which is then divided by the tiny $h$ and blown up. This error is about $\frac{10^{-16}}h$ and grows as $h$ shrinks.</p><p>The best step balances the two: $\frac h2\approx\frac{10^{-16}}h$, so $h\approx10^{-8}$. The surprise is that “as small as possible” is a bad choice. In a real pricing system the values also carry simulation noise, which is far larger than $10^{-16}$, and sensible bumps are correspondingly larger, often around 1% of the price.</p>`],
[String.raw`<p><b>Harder.</b> If you double both the stock price and the strike, the price of a call exactly doubles, because this only changes the currency unit. In formula: $V(aS,aK)=aV(S,K)$ for every $a>0$. Show that $V=S\,\frac{\partial V}{\partial S}+K\,\frac{\partial V}{\partial K}$, and read off a hedge.</p>`,
 String.raw`<p>The statement holds for every $a$, so both sides are the same function of $a$ and must have the same derivative with respect to $a$.</p><p>Left side: the two inputs are $aS$ and $aK$, with derivatives $S$ and $K$ with respect to $a$. The chain rule for two variables gives $S\,V_S(aS,aK)+K\,V_K(aS,aK)$, where $V_S$ and $V_K$ are the partial derivatives. Right side: the derivative of $aV$ is $V(S,K)$.</p><p>Set $a=1$: $$V=S\,\frac{\partial V}{\partial S}+K\,\frac{\partial V}{\partial K}$$</p><p>The first part is the value of $\frac{\partial V}{\partial S}$ shares. The second is a cash amount of $K\frac{\partial V}{\partial K}$, which is negative for a call, because a higher strike makes it cheaper. So a call is worth a holding of delta shares, partly paid for with borrowed money. We never used a model of how the stock moves. This result is Euler’s theorem for functions that scale. It also explains the shape of the formula in {{black-scholes|the Black-Scholes formula}}, and why the risk of a portfolio can be split exactly into contributions from each position.</p>`]],
f:[['Derivative',String.raw`f^{\prime}(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h`,'Slope at one point.'],
 ['Product and chain rule',String.raw`(fg)^{\prime}=f^{\prime}g+fg^{\prime},\qquad \frac{d}{dx}f(g(x))=f^{\prime}(g(x))\,g^{\prime}(x)`,'Slopes of nested functions multiply.'],
 ['Basic derivatives',String.raw`(x^a)^{\prime}=ax^{a-1},\quad(e^{kx})^{\prime}=ke^{kx},\quad(\ln x)^{\prime}=\frac1x,\quad(\sin x)^{\prime}=\cos x,\quad(\cos x)^{\prime}=-\sin x`,'Angles in radians.'],
 ['Total change',String.raw`\Delta f\approx\frac{\partial f}{\partial x}\Delta x+\frac{\partial f}{\partial y}\Delta y`,'Small changes in several inputs add up.'],
 ['Second derivative from three points',String.raw`f^{\prime\prime}(x)\approx\frac{f(x+h)-2f(x)+f(x-h)}{h^2}`,'Positive: convex, bends upward. Used to compute gamma and convexity by bumping.']],
read:[['b3calc','The first four episodes','Watch the rectangle of the product rule grow. The best companion to this page.'],['openstax1','Chapter 3, Derivatives','Every rule with proofs and a large set of drills. Speed matters here, so practise.'],['openstax3','Chapter 4, Differentiation of Functions of Several Variables','Partial derivatives, the gradient and the chain rule in several variables.']]});

Q.theory('taylor-series',{needs:['derivatives','exponentials-and-logs','sums-and-limits'],
body:String.raw`
<h3>The question</h3>
<p>A bank holds a hundred thousand options. Computing all prices exactly takes an hour, and the market moves every second. What it can do is compute prices and a few sensitivities once, and then <em>predict</em> the new prices after any small move. How good is such a prediction, and what does it leave out?</p>
<p>More generally: exact functions are often awkward, polynomials are easy. Can we replace any smooth function by a polynomial, at least near one point?</p>

<h3>A copy that agrees at one point</h3>
<p>Fix a point $a$, the <b>centre</b>, where we know the function and its derivatives. Let $h=x-a$ be the distance we move away. Write $f^{(k)}$ for the $k$-th derivative, so $f^{(1)}=f^{\prime}$ and $f^{(2)}=f^{\prime\prime}$, and $k!=1\cdot2\cdots k$ with $0!=1$. We look for coefficients $c_0,c_1,c_2,\dots$ such that</p>
$$f(a+h)\approx c_0+c_1h+c_2h^2+\dots+c_nh^n$$
<p>The {{derivatives|derivative}} gave us the best straight line: same height, same slope. Continue the idea. Demand that the polynomial agrees with $f$ at the centre in height, slope, curvature, and so on, up to the $n$-th derivative.</p>
<ol class="steps">
<li><p><b>Height.</b> Put $h=0$. Every term with an $h$ vanishes, so $c_0=f(a)$.</p></li>
<li><p><b>Slope.</b> Differentiate once: $c_1+2c_2h+3c_3h^2+\dots$ At $h=0$ only $c_1$ survives, so $c_1=f^{\prime}(a)$.</p></li>
<li><p><b>Curvature.</b> Differentiate again: $2c_2+3\cdot2\,c_3h+\dots$ At $h=0$ this is $2c_2$, so $c_2=\frac12f^{\prime\prime}(a)$. Here is the famous one half: differentiating $h^2$ twice leaves a 2, which has to be divided out.</p></li>
<li><p><b>The pattern.</b> Differentiating $h^k$ exactly $k$ times leaves $k\cdot(k-1)\cdots1=k!$. Lower powers have died, higher ones still contain $h$. So $k!\,c_k=f^{(k)}(a)$.</p></li>
</ol>
<div class="thm"><p><b>Result: the Taylor polynomial.</b></p>
$$f(a+h)\approx f(a)+f^{\prime}(a)h+\frac{f^{\prime\prime}(a)}{2!}h^2+\dots+\frac{f^{(n)}(a)}{n!}h^n$$</div>
<div class="eg"><p><b>The chart’s defaults.</b> The function $e^x$ is its own derivative, so at the centre 0 its height, its slope and all further derivatives are 1. The copy of $e^1$ is $1+1=2$ with the slope only, $2.5$ with curvature, $2.6667$ with the third power and $2.7083$ with the fourth. The truth is $2.71828$.</p></div>

<h3>How far can the copy be trusted?</h3>
<p>The copy was built to agree with $f$ at one point. Why should it stay close anywhere else?</p>
<div class="thm"><p><b>Result: the remainder.</b> If $f$ has $n+1$ continuous derivatives, the error is exactly</p>
$$f(a+h)-P_n(h)=\frac{f^{(n+1)}(c)}{(n+1)!}\,h^{n+1}$$
<p>for some point $c$ between $a$ and $a+h$. It looks like the first term left out, evaluated at a point we do not know.</p></div>
<ol class="steps">
<li><p><b>A simple fact first.</b> If a smooth function has the same height at two points, somewhere between them its slope is zero. It either stays flat, or it rises and comes back, or falls and comes back, and at the turning point the slope is zero. This is Rolle’s theorem.</p></li>
<li><p><b>Build a helper.</b> Fix $h$ and call the error $E$. Consider, as a function of $t$, $$g(t)=f(a+t)-P_n(t)-E\,\frac{t^{n+1}}{h^{n+1}}$$ The last piece is chosen so that $g(h)=E-E=0$. At $t=0$ the function $g$ and its first $n$ derivatives are all zero, because $P_n$ was built to match $f$ there and $t^{n+1}$ is that flat at zero.</p></li>
<li><p><b>Use the simple fact again and again.</b> $g$ is zero at $0$ and at $h$, so $g^{\prime}$ is zero somewhere between. But $g^{\prime}$ is also zero at $0$, so $g^{\prime\prime}$ is zero somewhere between $0$ and that point. After $n+1$ rounds there is a $t^*$ between $0$ and $h$ with $g^{(n+1)}(t^*)=0$.</p></li>
<li><p><b>Read off the error.</b> Differentiating $n+1$ times kills $P_n$ and turns $t^{n+1}$ into $(n+1)!$. So $0=f^{(n+1)}(a+t^*)-E\,\frac{(n+1)!}{h^{n+1}}$. Solve for $E$ and call $a+t^*$ by the name $c$.</p></li>
</ol>
<p>In the example, slope and curvature gave $2.5$ and missed by $0.218$. The first term left out is $\frac16=0.167$, the right size, and $\frac16e^c$ equals $0.218$ exactly at $c=0.27$, between 0 and 1 as promised.</p>
<p>The case $n=0$ has a name, the <b>mean value theorem</b>: $f(a+h)-f(a)=f^{\prime}(c)\,h$. Somewhere on the way the slope equals the average slope. So a function whose slope is zero everywhere is constant, and one whose slope is positive everywhere rises. The next page needs this.</p>
<p>The practical message is in the power $h^{n+1}$. <b>Halve the distance, and the error of a slope-only estimate falls by 4, that of slope plus curvature by 8.</b> The last number under the chart shows this.</p>

<h3>The series you will use for ever</h3>
<p>For a few functions we know all derivatives at 0, and we can go on without end.</p>
<p><b>The exponential.</b> All derivatives are 1, so</p>
$$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots\qquad\text{for every }x$$
<p>It works at any distance because $k!$ in the end grows faster than any power $x^k$: once $k$ exceeds $2|x|$, each new term is less than half of the one before.</p>
<p><b>Sine and cosine.</b> The derivatives of $\sin x$ are $\cos x$, $-\sin x$, $-\cos x$, $\sin x$, and then they repeat. At zero they are $1,0,-1,0$ and so on, so only odd powers survive. For the cosine only even powers do:</p>
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots,\qquad\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots\qquad\text{for every }x$$
<p>Two terms already give $\sin0.5\approx0.5-0.0208=0.4792$. The exact value is $0.4794$.</p>
<p><b>The logarithm.</b> For $f(x)=\ln(1+x)$ the derivatives are $\frac1{1+x}$, $-\frac1{(1+x)^2}$, $\frac{2}{(1+x)^3}$, and so on. At zero they are $1,-1,2,-6,24,\dots$ Dividing by $k!$ leaves</p>
$$\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\dots\qquad\text{for }-1<x\le1$$
<p>Beyond a distance of 1 the terms $\frac{x^k}k$ grow, and more terms make things worse. The chart shows it. The reason is that $\ln(1+x)$ falls off a cliff at $x=-1$. The series does not know in which direction the cliff lies, so it is only valid as far as the nearest trouble.</p>
<p><b>The geometric series</b> $\frac1{1-x}=1+x+x^2+\dots$ from the first page is also a Taylor series.</p>

<h3>The second-order rule, used everywhere in finance</h3>
<p>A trading desk has no time for endless series, and it does not need them. Two terms are almost always enough:</p>
$$\Delta f\approx f^{\prime}(a)\,\Delta x+\tfrac12f^{\prime\prime}(a)\,(\Delta x)^2$$
<ul>
<li><b>Options.</b> With delta $\Delta$ and gamma $\Gamma$, the change in value is $\Delta\cdot dS+\frac12\Gamma\,(dS)^2$.</li>
<li><b>Bonds.</b> With duration $D$ and convexity $C$, the percentage change is $-D\,\Delta y+\frac12C(\Delta y)^2$.</li>
<li><b>Returns.</b> $\ln(1+R)\approx R-\frac12R^2$. The second term is the volatility drag.</li>
</ul>

<div class="eg"><p><b>An option.</b> A three-month call with strike 100 on a stock at 100, volatility 20%, zero rate. Its price is $3.988$, its delta $0.5199$ and its gamma $0.03984$. Suppose the stock jumps by 5.</p>
<p>Delta alone predicts a gain of $0.5199\times5=2.600$. Gamma adds $\frac12\times0.03984\times25=0.498$. Together: $3.098$. The exact gain is $3.076$. Delta alone missed by $0.48$, the second-order rule by $0.02$. For a fall of 20 the rule predicts $-10.40+7.97=-2.43$, but the option can only lose $3.95$ and does. Far from the centre the prediction is worthless.</p></div>
<p><b>Two inputs at once.</b> Let $x$ and $y$ both move, and walk straight to the new point: $g(t)=f(x+t\Delta x,\,y+t\Delta y)$ for $t$ from 0 to 1. The chain rule gives $g^{\prime}=f_x\Delta x+f_y\Delta y$, where a subscript means a partial derivative. Differentiate once more, and each of $f_x$ and $f_y$ changes through both inputs. The order of differentiation does not matter for smooth functions, $f_{xy}=f_{yx}$, so the mixed term appears twice. Now apply the one-variable rule to $g$ with a step of 1:</p>
$$\Delta f\approx f_x\Delta x+f_y\Delta y+\tfrac12f_{xx}(\Delta x)^2+f_{xy}\,\Delta x\,\Delta y+\tfrac12f_{yy}(\Delta y)^2$$
<p>The new piece $f_{xy}\Delta x\Delta y$ belongs to $x$ and $y$ moving together. In exercise 2 of the {{derivatives|last page}}, 1,000 shares counted in euros, it is $1000\times1\times0.01=10$ euros, exactly the amount that the slopes had missed.</p>

<h3>When the squares may not be dropped</h3>
<p>The squares look small enough to forget. Along a smooth path $x(t)$ they are. Cut one unit of time into $N$ steps of length $dt=\frac1N$. Each move is about $x^{\prime}dt$, its square is of size $(dt)^2$, and all $N$ squares together are of size $N\cdot\frac1{N^2}=\frac1N$, which vanishes.</p>
<p>A random price behaves differently. In a time $dt$ it typically moves by $\sqrt{dt}$, so a square is about $dt$ and $N$ of them add up to $N\cdot\frac1N=1$. <b>That does not vanish, however fine you cut.</b> For random paths the term $\frac12f^{\prime\prime}(dx)^2$ has to stay, and {{ito-lemma|Itô’s lemma}} is what calculus becomes when it does.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake: trusting morning numbers in the afternoon.</b> The coefficients belong to one centre. After a large move, delta and gamma themselves have changed, and the old polynomial describes a different place. Recompute at the new centre.</p></div>
<div class="trap"><p><b>Common mistake: dropping the second-order term because it is “small”.</b> If moves go up and down equally often, the first-order terms cancel on average. The small squares are always positive and never cancel. Averages are decided by the second-order term. See exercise 3.</p></div>

<h3>Back to the hundred thousand options</h3>
<p>How good is the bank’s prediction? Near the centre, very good. For the call and a move of 5, delta alone says $2.600$, delta and gamma say $3.098$, and the truth is $3.076$. What is left out has the size of the first missing term, so half the move means an eighth of the error. Far away the prediction is worthless: for a fall of 20 it says $-2.43$, and the option loses $3.95$. So compute price, slope and curvature once, use them for small moves, and compute again after a large one.</p>`,
ex:[
[String.raw`<p>Estimate $\sqrt{1.05}$ by hand with slope and curvature. How far off is it?</p>`,
 String.raw`<p>Take $f(x)=\sqrt{1+x}=(1+x)^{1/2}$ with centre $0$ and $h=0.05$. At the centre $f=1$. The power rule gives $f^{\prime}=\frac12(1+x)^{-1/2}$, which is $\frac12$ at zero, and $f^{\prime\prime}=-\frac14(1+x)^{-3/2}$, which is $-\frac14$.</p><p>So $\sqrt{1.05}\approx1+\frac12(0.05)-\frac18(0.05)^2=1+0.025-0.0003125=1.0246875$.</p><p>A calculator says $1.0246951$. The error is $0.0000076$. The next term of the series is $\frac1{16}h^3=0.0000078$, so the size of the error could have been predicted without a calculator. This is how to use the remainder: look at the first term you left out.</p>`],
[String.raw`<p>A ten-year zero-coupon bond costs 67.56 at a yield of 4%. Its duration is 9.615 and its convexity is $\frac{10\cdot11}{1.04^2}=101.7$. Predict the price change if the yield jumps to 6%, first with duration, then with convexity, and compare with the exact price $\frac{100}{1.06^{10}}=55.84$.</p>`,
 String.raw`<p>The move is $\Delta y=0.02$. Duration alone: $-9.615\times0.02=-19.23\%$.</p><p>The convexity term is $\frac12\times101.7\times0.02^2=\frac12\times101.7\times0.0004=+2.03\%$. Together: $-17.20\%$.</p><p>The exact change is $\frac{55.84}{67.56}-1=-17.34\%$. Duration alone overstated the loss by almost 2 points. With convexity the error is 0.15 points.</p><p>Now let the yield <em>fall</em> to 2%. The rule gives $+19.23\%+2.03\%=21.26\%$, and the exact figure is $21.43\%$. The convexity term has the same sign in both directions: it helps when you lose and helps when you win. That is why investors pay for convexity.</p>`],
[String.raw`<p>Every day a stock goes up 2% or down 2% with equal probability. The average daily return is zero. What happens to the typical investor over a year of 252 days? Answer with a Taylor series and explain why the answer is not zero.</p>`,
 String.raw`<p>The typical investor sees about as many up days as down days, 126 of each. What matters is the average log return per day, because logs add. It is $\frac12\ln(1.02)+\frac12\ln(0.98)$.</p><p>Expand both logs to second order: $\ln(1+x)+\ln(1-x)\approx\big(x-\frac{x^2}2\big)+\big(-x-\frac{x^2}2\big)=-x^2$. The first-order terms cancel and the squares add. Half of it is $-\frac{x^2}2=-0.0002$ per day.</p><p>Over 252 days: $-0.0504$. So the typical investor ends with $e^{-0.0504}=0.951$ of the money, a loss of 4.9%, in a market whose average return is exactly zero.</p><p>The term $-\frac12\times$ variance is called volatility drag. Here the yearly volatility is $0.02\sqrt{252}=31.7\%$, and half its square is $0.0504$. The average investor does break even, but only because a few lucky ones make a lot. This is the $-\frac12\sigma^2$ that you will meet in {{geometric-brownian-motion|geometric Brownian motion}}, and it is pure second-order Taylor.</p>`],
[String.raw`<p>You are long an option and hedge its delta, so the first-order effect of the stock is gone. What remains per day is a gain of $\frac12\Gamma(\Delta S)^2$ from curvature and a loss from the passing of time. For a zero interest rate that loss is $\frac12\Gamma\sigma^2S^2\,\Delta t$ (derived in {{black-scholes|the Black-Scholes formula}}). How far must the stock move in a day for you to break even, if $S=100$ and $\sigma=20\%$?</p>`,
 String.raw`<p>Set gain and loss equal: $\frac12\Gamma(\Delta S)^2=\frac12\Gamma\sigma^2S^2\Delta t$. The factor $\frac12\Gamma$ is on both sides and cancels. So $$|\Delta S|=\sigma S\sqrt{\Delta t}$$</p><p>With $\Delta t=\frac1{252}$: $0.20\times100\times\frac1{\sqrt{252}}=1.26$. If the stock moves by more than 1.26 in either direction, you make money that day. If it moves less, you lose.</p><p>The break-even move is one daily standard deviation, and it does not depend on the size of gamma. So a hedged option is no bet on direction at all. It is a bet that the stock will move more than the volatility you paid for. The first-order term has been hedged away, the second-order term is the business. The page on {{delta-hedging|delta hedging}} plays this out day by day.</p>`],
[String.raw`<p><b>Harder.</b> Risk systems estimate a second derivative by $\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$. Find the error for small $h$, and explain why it is of order $h^2$ although the formula looks as if it should be of order $h$.</p>`,
 String.raw`<p>Expand both shifted values up to the fourth power: $$f(x\pm h)=f\pm f^{\prime}h+\tfrac12f^{\prime\prime}h^2\pm\tfrac16f^{\prime\prime\prime}h^3+\tfrac1{24}f^{(4)}h^4+\dots$$ All derivatives are taken at $x$.</p><p>Add the two. The odd powers have opposite signs and cancel, the even powers double: $$f(x+h)+f(x-h)=2f+f^{\prime\prime}h^2+\tfrac1{12}f^{(4)}h^4+\dots$$ Subtract $2f$ and divide by $h^2$: $$\frac{f(x+h)-2f(x)+f(x-h)}{h^2}=f^{\prime\prime}(x)+\frac{h^2}{12}f^{(4)}(x)+\dots$$</p><p>So the error is about $\frac{h^2}{12}f^{(4)}$. The error of order $h$ would come from the third derivative, and symmetry removed it. Test it with $e^x$ at 0 and $h=0.1$: the estimate is $1.000834$, and the prediction is $1+\frac{0.01}{12}=1.000833$.</p><p>The lesson is general: symmetric formulas get one order of accuracy for free. The middle rule on the page about {{integrals|integrals}} is better than the edge rules for the same reason.</p>`]],
f:[['Taylor polynomial',String.raw`f(a+h)\approx\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k`,String.raw`Centre $a$, distance $h$. The error is $\frac{f^{(n+1)}(c)}{(n+1)!}h^{n+1}$ for some $c$ between.`],
 ['Second-order rule',String.raw`\Delta f\approx f^{\prime}\Delta x+\tfrac12f^{\prime\prime}(\Delta x)^2`,'Delta and gamma for options, duration and convexity for bonds.'],
 ['Exponential, sine and cosine series',String.raw`e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots,\quad\sin x=x-\frac{x^3}{3!}+\dots,\quad\cos x=1-\frac{x^2}{2!}+\dots`,String.raw`Valid for every $x$.`],
 ['Logarithm series',String.raw`\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots`,String.raw`Valid for $-1<x\le1$. The term $-\frac{x^2}2$ is the volatility drag.`],
 ['Two variables, second order',String.raw`\Delta f\approx f_x\Delta x+f_y\Delta y+\tfrac12f_{xx}\Delta x^2+f_{xy}\Delta x\Delta y+\tfrac12f_{yy}\Delta y^2`,'Subscripts are partial derivatives. The starting point of the two-variable Itô formula.']],
read:[['b3calc','The episode on Taylor series','Ten minutes that make the matching idea stick.'],['openstax2','Chapter 6, Power Series','Radius of convergence, the remainder and many worked expansions.'],['hull','Chapter 19, The Greek Letters','The second-order rule at work on an options desk.']]});

Q.theory('integrals',{needs:['sums-and-limits','derivatives','exponentials-and-logs'],
body:String.raw`
<h3>The question</h3>
<p>An interest rate changes from day to day: 2.0% this month, 2.3% the next. How much does an account earn over ten years? A risk manager knows how likely each size of loss is, as a curve. How likely is a loss <em>between</em> 1% and 2%? An option pays more the higher the stock ends. What does it pay on average?</p>
<p>If the rate were constant, you would multiply rate by time. If there were six possible losses, you would add six probabilities. But the rate varies all the time and there are infinitely many possible losses. The integral is the tool that multiplies and adds when things change continuously.</p>

<h3>Area as a limit of sums</h3>
<p>Take a function $f$ on the stretch from $a$ to $b$. Cut the stretch into $n$ strips of width $\Delta x=\frac{b-a}n$. In each strip pretend that $f$ is constant, for example equal to its value at the left edge $x_i$. Each strip becomes a rectangle with area $f(x_i)\Delta x$.</p>
<div class="def"><p><b>Definition: integral.</b></p>
$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\,\Delta x$$
<p>The sign $\int$ is a stretched S for “sum” and $dx$ is what became of $\Delta x$. Area below the axis counts as negative.</p></div>
<p>Does the limit exist, and does it matter whether we use left or right edges? Suppose $f$ is rising. Then the left edges give rectangles that are too low, the right edges give rectangles that are too high, and the true area lies between. The two sums use the same heights except at the ends, so they differ by exactly</p>
$$\big(f(b)-f(a)\big)\Delta x$$
<p>That goes to zero as the strips get thinner. The area is squeezed between two sums that meet. The same works for falling functions, and for any curve that can be cut into rising and falling pieces.</p>
<div class="eg"><p><b>The chart’s defaults.</b> $x^2$ from 0 to 2 with 8 left edges. The width is $0.25$, and the sum of the squares of $0,\,0.25,\dots,1.75$ is $8.75$, so the total is $8.75\times0.25=2.1875$. Right edges give $3.1875$. They differ by $(4-0)\times0.25=1$. The exact area, found below, is $\frac{2^3}3=2.6667$. The middle rule gives $2.6563$, off by only $0.01$, because in each strip the part it misses nearly cancels the part it adds.</p></div>
<p>An integral is a limit of sums, so the rules for sums carry over. Constants come outside, $\int(f+g)=\int f+\int g$, and the areas over two neighbouring stretches add up to the area over both.</p>
<p><b>One area by brute force.</b> Let $f(x)=x^2$ from 0 to $b$, with right edges $x_i=\frac{ib}n$. The sum is $\frac{b^3}{n^3}\sum i^2=\frac{b^3}{n^3}\cdot\frac{n(n+1)(2n+1)}6$, using the sum of squares from the exercises of {{sums-and-limits|sums and limits}}. As $n$ grows, $\frac{n(n+1)(2n+1)}{n^3}\to2$, so the area is $\frac{b^3}3$. It works, and it is tiring. There is a much better way.</p>

<h3>The fundamental theorem: area and slope undo each other</h3>
<p>The better way comes from a strange question: how does the area change when we move its right end? Let $A(x)=\int_a^xf(t)\,dt$ be the area collected from $a$ up to a movable right end $x$. This is the second chart above. How fast does it grow?</p>
<div class="thm"><p><b>Result: the fundamental theorem of calculus.</b> If $f$ is continuous, then $A^{\prime}(x)=f(x)$. And if $F$ is any function with $F^{\prime}=f$, then</p>
$$\int_a^bf(x)\,dx=F(b)-F(a)$$</div>
<ol class="steps">
<li><p><b>Move the right end by a small $h$.</b> The area grows by a thin strip between $x$ and $x+h$. Its area is at least $h$ times the lowest value of $f$ in the strip, and at most $h$ times the highest.</p></li>
<li><p><b>Divide by $h$.</b> $\frac{A(x+h)-A(x)}h$ lies between the lowest and the highest value of $f$ on the strip. As $h\to0$ the strip shrinks to the point $x$, and both values go to $f(x)$, because $f$ is continuous. So $A^{\prime}(x)=f(x)$.</p></li>
<li><p><b>Compare with any other $F$.</b> If $F^{\prime}=f$ as well, then $A-F$ has slope zero everywhere, so by the {{taylor-series|mean value theorem}} it is a constant: $A(x)=F(x)+C$.</p></li>
<li><p><b>Fix the constant.</b> $A(a)=0$, because no area has been collected yet. So $C=-F(a)$, and $A(b)=F(b)-F(a)$.</p></li>
</ol>
<p>In plain words: <b>the area grows as fast as the curve is high</b>. To find an area, look for a function whose slope is the curve, and subtract its two end values. Such an $F$ is called an antiderivative. For $x^2$ it is $\frac{x^3}3$, and the tiring calculation becomes one line.</p>
<p>This also answers the question about the account. In a short time $dt$ it grows by the factor $e^{r(t)dt}$. Factors multiply, so exponents add, and after $T$ years the factor is $e^{\int_0^Tr(t)dt}$. What counts is the area under the path of the rate. Exercise 1 puts numbers to it.</p>

<h3>Finding antiderivatives: read the rules backwards</h3>
<p>Everything now depends on finding $F$. Every rule for derivatives, read from right to left, is a rule for integrals: $x^a$ comes from $\frac{x^{a+1}}{a+1}$ (for $a\ne-1$), $\frac1x$ comes from $\ln x$ (for $x>0$), $e^{kx}$ from $\frac1ke^{kx}$, $\cos x$ from $\sin x$ and $\sin x$ from $-\cos x$. Two rules need more words.</p>
<p><b>Substitution</b> is the chain rule backwards. The slope of $F(g(x))$ is $f(g(x))\,g^{\prime}(x)$. So if you spot an inner function $u=g(x)$ and its slope standing next to it, replace $g^{\prime}(x)dx$ by $du$:</p>
$$\int_a^bf(g(x))\,g^{\prime}(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$$
<p>Example: in $\int x\,e^{-x^2/2}dx$ take $u=\frac{x^2}2$, so $du=x\,dx$. When $x$ runs from 0 to 3, $u$ runs from 0 to 4.5, so the area is $\int_0^{4.5}e^{-u}du=1-e^{-4.5}=0.9889$. Change the ends together with the variable. Forgetting this is the most common mistake with substitution.</p>
<p><b>Integration by parts</b> is the product rule backwards. Integrate $(uv)^{\prime}=u^{\prime}v+uv^{\prime}$ from $a$ to $b$ and rearrange:</p>
$$\int_a^bu\,v^{\prime}dx=\big[uv\big]_a^b-\int_a^bu^{\prime}v\,dx$$
<p>It moves a derivative from one factor to the other. Use it when one factor becomes simpler by differentiating. Example: in $\int_0^1x\,e^xdx$ take $u=x$ and $v=e^x$. Then $\big[xe^x\big]_0^1-\int_0^1e^xdx=e-(e-1)=1$.</p>

<h3>Areas that never end</h3>
<p>A share pays for ever, and a loss has no upper limit. An integral up to infinity means: integrate up to $b$, then let $b$ grow. For example $\int_0^{b}e^{-kx}dx=\frac{1-e^{-kb}}k\to\frac1k$. This is the continuous version of a payment for ever.</p>
<p>Shrinking is again not enough. $\int_1^bx^{-p}dx=\frac{b^{1-p}-1}{1-p}$ stays finite only if $p>1$, and for $p=1$ it is $\ln b$, which grows for ever. This is why some very uneven quantities have no average or no variance, a serious matter in {{fat-tails|fat tails}}.</p>

<h3>Probabilities and averages are integrals</h3>
<p>Now the risk manager’s curve. A continuous random quantity $X$ is described by a <b>density</b> $f$: a curve that is never negative and has total area 1. The probability that $X$ lands between $a$ and $b$ is the area $\int_a^bf(x)dx$. The height is not a probability. It is probability <em>per unit of $x$</em>.</p>
<div class="trap"><p><b>Common mistake: reading a density as a probability.</b> A quantity spread evenly between 0 and 0.1 has density 10 there. The area is $10\times0.1=1$, as it must be. Densities can be larger than 1. Areas of densities cannot.</p></div>
<p>And the average of some payoff $g(X)$? Cut the line into strips. The chance of landing in strip $i$ is about $f(x_i)\Delta x$ and the payoff there is about $g(x_i)$. The average is the sum of payoff times probability, $\sum g(x_i)f(x_i)\Delta x$. Let the strips get thin:</p>
$$E[g(X)]=\int g(x)\,f(x)\,dx$$
<p><b>Every option price in this manual is an integral of this form.</b></p>

<h3>Two variables: the volume under a surface</h3>
<p>So far one quantity was uncertain. With two of them, such as the returns of two shares, the density $f(x,y)$ is a surface above the plane, and a probability is the <b>volume</b> under it. How do we measure a volume?</p>
<p>Slice it. For a fixed $x$ the slice has the area $\int f(x,y)\,dy$, an ordinary integral in which $x$ is held still. A slice of thickness $dx$ has this area times $dx$ as its volume, and adding the slices is a second integral:</p>
$$\iint f(x,y)\,dx\,dy=\int\Big(\int f(x,y)\,dy\Big)dx$$
<p>You may also slice in the other direction. Adding a table of numbers by rows or by columns gives the same total, and the limit keeps this property as long as $f$ is never negative or the volume under $|f|$ is finite. This is Fubini’s theorem. Take $x+y$ with $x$ from 0 to 1 and $y$ from 0 to 2. Slices along $y$ have the area $2x+2$, and $\int_0^1(2x+2)dx=3$. Slices along $x$ have the area $\frac12+y$, and $\int_0^2(\frac12+y)dy=3$.</p>
<p>If the surface is a product, $f(x,y)=g(x)h(y)$, then $g(x)$ comes out of the inner integral and the volume is the product of two areas.</p>
<div class="eg"><p><b>Two waits, less than a minute together.</b> Two independent waiting times have the density $e^{-x}e^{-y}$ for $x,y\ge0$, in minutes. The region $x+y<1$ is a triangle, so for a given $x$ the inner variable runs only up to $1-x$:</p>
$$\int_0^1e^{-x}\Big(\int_0^{1-x}e^{-y}dy\Big)dx=\int_0^1\big(e^{-x}-e^{-1}\big)dx=1-\frac2e=0.2642$$
<p>The borders of the region go into the limits of the inner integral. That is all that is new.</p></div>

<h3>The most important area of all</h3>
<p>One density matters more than all others. The bell curve $e^{-x^2/2}$ has no antiderivative made of ordinary functions. Yet its total area can be found exactly, by one of the most beautiful tricks in mathematics: go up one dimension.</p>
<div class="thm"><p><b>Result: the Gaussian integral.</b></p>
$$I=\int_{-\infty}^{\infty}e^{-x^2/2}\,dx=\sqrt{2\pi}$$</div>
<ol class="steps">
<li><p><b>Square it.</b> One copy cannot be solved, two together can. Use a second letter for the second copy: $$I^2=\int e^{-x^2/2}dx\cdot\int e^{-y^2/2}dy=\iint e^{-(x^2+y^2)/2}\,dx\,dy$$ This is the volume under a round hill standing on the plane.</p></li>
<li><p><b>See that the hill is round.</b> The height depends only on $x^2+y^2=r^2$, the squared distance from the centre. So cut the hill into thin rings and not into strips. All the volume is positive, so it does not matter how we slice it.</p></li>
<li><p><b>Measure a ring.</b> A ring of radius $r$ and width $dr$, cut open and unrolled, is a strip of length $2\pi r$ and width $dr$. The volume above it is $e^{-r^2/2}\cdot2\pi r\,dr$.</p></li>
<li><p><b>Add the rings.</b> The extra factor $r$ is exactly what substitution needs: $$I^2=2\pi\int_0^\infty r\,e^{-r^2/2}dr=2\pi\Big[-e^{-r^2/2}\Big]_0^\infty=2\pi$$ Since $I$ is positive, $I=\sqrt{2\pi}$.</p></li>
</ol>
<p>So $\varphi(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}$ has total area 1: it is a density, the <b>standard normal</b>. The strange constant in front is there for that reason only. Its mean is 0 by symmetry. Its variance is $\int x\cdot x\varphi(x)dx$. Since $-\varphi$ has slope $x\varphi$, integration by parts gives $\big[-x\varphi(x)\big]+\int\varphi(x)dx=0+1=1$.</p>
<p>Prices grow by factors such as $e^{\sigma Z}$, so one more result carries option pricing. Let $Z$ be standard normal and $\sigma$ any number. What is the average of $e^{\sigma Z}$? Complete the square in the exponent: $\sigma x-\frac{x^2}2=\frac{\sigma^2}2-\frac{(x-\sigma)^2}2$. The first part does not depend on $x$ and comes out. The rest is a bell curve moved to $\sigma$, with area 1:</p>
$$E\big[e^{\sigma Z}\big]=e^{\sigma^2/2}$$
<p>Notice that it is more than $e^0=1$. The average of a growth factor is larger than the growth factor of the average.</p>

<div class="eg"><p><b>A loss between 1% and 2%.</b> If daily returns are normal with mean 0 and a standard deviation of 1%, this is the area under $\varphi$ from $-2$ to $-1$. A computer adds thin strips and finds $0.1359$. About one day in seven.</p></div>

<h3>Back to the three questions</h3>
<p>All three questions asked for an area. What an account earns while its rate changes is the area under the path of the rate. The chance of a loss between 1% and 2% is the area under the density, $0.1359$ for a normal day with a standard deviation of 1%. The average payoff of an option is the area under payoff times density. When an antiderivative exists, two of its values give the area, as with $\frac83$ for $x^2$ from 0 to 2. When none exists, as for the bell curve, thin strips do the work.</p>`,
ex:[
[String.raw`<p>A short-term interest rate is expected to rise in a straight line, $r(t)=0.02+0.002\,t$, with $t$ in years. With continuous compounding, what is 1 paid in ten years worth today? Which constant rate would give the same value?</p>`,
 String.raw`<p>Over a tiny time $dt$ money grows by the factor $e^{r(t)dt}$. Growth factors multiply, so exponents add, and adding continuously is integrating. The discount factor is $e^{-\int_0^{10}r(t)dt}$.</p><p>The integral: $\int_0^{10}(0.02+0.002t)\,dt=\big[0.02t+0.001t^2\big]_0^{10}=0.2+0.1=0.3$. So the value is $e^{-0.3}=0.7408$.</p><p>A constant rate $R$ gives $e^{-10R}$, so $R=\frac{0.3}{10}=3\%$. This is the average of the rate over the ten years. <b>When the path of short rates is known, the ten-year rate is their average.</b> The pages on {{forward-rates|forward rates}} and {{yield-curve|the yield curve}} are built on this one line.</p>`],
[String.raw`<p>Orders arrive at random, on average 2 per minute. The waiting time for the next one has density $f(t)=\lambda e^{-\lambda t}$ for $t\ge0$ with $\lambda=2$. Check that the total probability is 1, find the average wait, and find the chance of waiting more than a minute.</p>`,
 String.raw`<p>Total: $\int_0^\infty\lambda e^{-\lambda t}dt=\big[-e^{-\lambda t}\big]_0^\infty=0-(-1)=1$. It is a density.</p><p>Average: $\int_0^\infty t\cdot\lambda e^{-\lambda t}dt$. The factor $t$ becomes simpler when differentiated, so use parts with $u=t$ and $v=-e^{-\lambda t}$: $$\big[-te^{-\lambda t}\big]_0^\infty+\int_0^\infty e^{-\lambda t}dt=0+\frac1\lambda=\frac12$$ The bracket is zero at the top because $e^{\lambda t}$ outgrows $t$. The average wait is half a minute, which fits two orders per minute.</p><p>More than one minute: $\int_1^\infty\lambda e^{-\lambda t}dt=e^{-2}=0.135$. So about one wait in seven is more than twice as long as the average. Random arrivals look clustered even when nothing clusters them.</p>`],
[String.raw`<p>A contract pays $\max(Z-k,0)$, where $Z$ is standard normal. Show that its average payoff is $\varphi(k)-k\,(1-N(k))$, where $N(k)$ is the area under $\varphi$ to the left of $k$. Evaluate it for $k=0$ and $k=1$.</p>`,
 String.raw`<p>The payoff is zero below $k$, so only the part above $k$ counts: $$E[\max(Z-k,0)]=\int_k^\infty(x-k)\varphi(x)dx=\int_k^\infty x\varphi(x)dx-k\int_k^\infty\varphi(x)dx$$</p><p>For the first integral use that $-\varphi$ has slope $x\varphi$: it equals $\big[-\varphi(x)\big]_k^\infty=\varphi(k)$. The second is the area to the right of $k$, which is $1-N(k)$. That gives the claim.</p><p>For $k=0$: $\varphi(0)=\frac1{\sqrt{2\pi}}=0.3989$. This is the preset “The price of a payoff” on the chart. For $k=1$: $0.2420-1\times0.1587=0.0833$.</p><p>You have just priced an option. This is the formula of Bachelier, who used it in 1900 for prices that move by addition. Black-Scholes does the same calculation for prices that move by multiplication.</p>`],
[String.raw`<p>Suppose the size of a loss, given that it is above 1 million, has density $f(x)=1.5\,x^{-2.5}$ for $x\ge1$, in millions. Find the average loss and the variance. What is strange about the result, and what does it mean for a risk manager?</p>`,
 String.raw`<p>First check the total area: $\int_1^\infty1.5x^{-2.5}dx=\big[-x^{-1.5}\big]_1^\infty=1$. Good.</p><p>Average: $\int_1^\infty x\cdot1.5x^{-2.5}dx=1.5\int_1^\infty x^{-1.5}dx=1.5\,\big[-2x^{-0.5}\big]_1^\infty=3$. The average loss is 3 million.</p><p>For the variance we need the average of $x^2$: $1.5\int_1^bx^{-0.5}dx=3(\sqrt b-1)$. This has no limit as $b$ grows. <b>The variance is infinite</b>, although the average is a perfectly ordinary 3.</p><p>What does that mean? Any finite sample has a finite standard deviation, so your spreadsheet will show a number. But the number does not settle down. It jumps upward with every new record loss and has no target to converge to. Averages of such losses converge far more slowly than $\frac1{\sqrt n}$, and formulas that need a standard deviation do not apply. The median loss, by the way, is only $2^{1/1.5}=1.59$ million: most losses look harmless.</p>`],
[String.raw`<p><b>Harder.</b> For a standard normal $Z$, find the average of $e^{\sigma Z}$ counted only when $Z>c$, that is $\int_c^\infty e^{\sigma x}\varphi(x)dx$. The answer appears in the Black-Scholes formula.</p>`,
 String.raw`<p>Complete the square exactly as in the text: $e^{\sigma x}\varphi(x)=e^{\sigma^2/2}\varphi(x-\sigma)$. The constant comes out of the integral: $$\int_c^\infty e^{\sigma x}\varphi(x)dx=e^{\sigma^2/2}\int_c^\infty\varphi(x-\sigma)dx$$</p><p>Now substitute $u=x-\sigma$, so $du=dx$, and the lower end $x=c$ becomes $u=c-\sigma$. The integral is the area of the bell curve to the right of $c-\sigma$. By symmetry this equals the area to the left of $\sigma-c$: $$\int_c^\infty e^{\sigma x}\varphi(x)dx=e^{\sigma^2/2}\,N(\sigma-c)$$</p><p>Check two cases. If $c\to-\infty$, then $N\to1$ and we recover $E[e^{\sigma Z}]=e^{\sigma^2/2}$. If $\sigma=0$, we get $N(-c)$, the probability that $Z>c$.</p><p>In words: weighting the bell curve by an exponential does the same as moving it to the right by $\sigma$. In Black-Scholes, $c$ is the point at which the option ends in the money, and the two terms $N(d_1)$ and $N(d_2)$ differ by exactly this shift, $d_1=d_2+\sigma\sqrt T$. The same idea, used on whole paths, is the {{change-of-measure|change of measure}}.</p>`]],
f:[['Fundamental theorem',String.raw`\int_a^bf(x)\,dx=F(b)-F(a),\quad F^{\prime}=f`,'Area from two values of an antiderivative.'],
 ['Integration by parts',String.raw`\int_a^bu\,v^{\prime}dx=[uv]_a^b-\int_a^bu^{\prime}v\,dx`,'The product rule read backwards.'],
 ['Expected value',String.raw`E[g(X)]=\int g(x)f(x)\,dx`,String.raw`$f$ is the density of $X$, with total area 1.`],
 ['Volume under a surface',String.raw`\iint f\,dx\,dy=\int\Big(\int f(x,y)\,dy\Big)dx,\qquad\iint g(x)h(y)\,dx\,dy=\int g\,dx\int h\,dy`,'Slice in either order. For a region that is no rectangle, its border sets the limits of the inner integral.'],
 ['Gaussian integral',String.raw`\int_{-\infty}^{\infty}e^{-x^2/2}dx=\sqrt{2\pi}`,String.raw`Therefore $\varphi(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}$ is a density with mean 0 and variance 1.`],
 ['Average of an exponential',String.raw`E[e^{\sigma Z}]=e^{\sigma^2/2},\qquad E[e^{\sigma Z}\mathbf 1_{Z>c}]=e^{\sigma^2/2}N(\sigma-c)`,String.raw`$Z$ standard normal. The engine of Black-Scholes. $\mathbf 1_{Z>c}$ is 1 when $Z>c$ and 0 otherwise.`]],
read:[['openstax1','Chapter 5, Integration','Areas, the fundamental theorem and substitution.'],['openstax2','Chapter 3, Techniques of Integration','Integration by parts and improper integrals, the two techniques used most in this manual.'],['openstax3','Chapter 5, Multiple Integration','Double integrals and polar coordinates, behind the Gaussian integral.'],['blitzstein','Chapter 5, Continuous random variables','Densities and expectations as integrals, with excellent intuition.']]});

Q.theory('optimization',{needs:['derivatives','taylor-series'],
body:String.raw`
<h3>The question</h3>
<p>Which mix of two assets has the lowest risk? How large should a bet be? What spread should a market maker quote: too small and there is no profit per trade, too large and nobody trades? Each time there is a quantity to make as large or as small as possible, and often a rule that must not be broken, such as “the weights add up to 100%”.</p>
<p>Trying all possibilities is hopeless with 500 assets. Calculus gives a test that the best point must pass, and usually only one point passes it. We follow the first question all the way: asset 1 has a volatility of $\sigma_1=20\%$, asset 2 of $\sigma_2=30\%$, and their correlation is $\rho=0.2$.</p>

<h3>One variable: the top of a hill is flat</h3>
<p>Let $f$ be a smooth function. Near any point $x$, {{derivatives|the derivative}} tells us $f(x+h)\approx f(x)+f^{\prime}(x)h$. If $f^{\prime}(x)>0$, a small step to the right increases $f$ and a small step to the left decreases it. If $f^{\prime}(x)<0$ it is the other way round. Either way $x$ can be improved in both senses, so it is neither a maximum nor a minimum.</p>
<div class="thm"><p><b>Result: first-order condition.</b> At an interior maximum or minimum, $f^{\prime}(x)=0$.</p></div>
<p>“Interior” means that you are free to step to both sides. The condition finds candidates. Which kind they are is decided by the next term of the {{taylor-series|Taylor series}}. With $f^{\prime}(x)=0$ it reads</p>
$$f(x+h)\approx f(x)+\tfrac12f^{\prime\prime}(x)h^2$$
<p>Since $h^2$ is positive in both directions, a positive $f^{\prime\prime}$ means that every small step leads up: a minimum. A negative one means a maximum.</p>
<div class="eg"><p><b>The mix as a function of one number.</b> Hold the share $w$ in asset 1 and $1-w$ in asset 2. With $\sigma_{12}=\rho\sigma_1\sigma_2=0.2\times0.2\times0.3=0.012$, the variance of the mix is</p>
$$V(w)=0.04\,w^2+2\cdot0.012\,w(1-w)+0.09\,(1-w)^2=0.106\,w^2-0.156\,w+0.09$$
<p>(Why this is the variance is shown in {{vectors-and-matrices|vectors and matrices}}.) The slope is $0.212\,w-0.156$. It is zero at $w=0.7358$. The second derivative is $0.212$, positive, so this is a minimum. The variance there is $0.032604$, a volatility of $18.06\%$. That is <em>below</em> the 20% of the safer asset, although we added a riskier one. The second chart draws this curve.</p></div>

<h3>When a local answer is the global answer</h3>
<p>The test above only looks at the neighbourhood. There may be a deeper valley far away. One property rules that out. A function is <b>convex</b> if $f^{\prime\prime}\ge0$ everywhere: it bends upward all the time, like a bowl.</p>
<ol class="steps">
<li><p>Take a point $x$ with $f^{\prime}(x)=0$ and any other point $y$, near or far.</p></li>
<li><p>By Taylor with the exact remainder, $f(y)=f(x)+f^{\prime}(x)(y-x)+\frac12f^{\prime\prime}(c)(y-x)^2$ for some $c$ between them.</p></li>
<li><p>The middle term is zero, the last is never negative. So $f(y)\ge f(x)$.</p></li>
</ol>
<p><b>For a convex function, a flat point is a global minimum.</b> In the example $V^{\prime\prime}=0.212$ for every $w$, so no better mix exists anywhere. Portfolio variance is always convex, which is why risk minimisation is a well-behaved problem. For maximisation, turn everything upside down: the function must be concave, like the growth curve in {{kelly-criterion|the Kelly criterion}}.</p>

<h3>Several variables: flat in every direction</h3>
<p>One share was enough because the other was the rest. In general many things can be chosen at once. With two variables the same reasoning applies along each axis, so at the best point both partial derivatives are zero. In short, $\nabla f=0$: the direction of steepest increase has length zero.</p>
<p>The second-order test needs more care, because a surface can go up in one direction and down in another. Write $A=f_{xx}$, $B=f_{xy}$, $C=f_{yy}$. Near a flat point the change is $\frac12(Ah^2+2Bhk+Ck^2)$ for a step $(h,k)$. Complete the square, for $A\ne0$:</p>
$$Ah^2+2Bhk+Ck^2=A\Big(h+\frac BAk\Big)^2+\frac{AC-B^2}{A}\,k^2$$
<p>Both squares are never negative. So the point is a minimum if $A>0$ and $AC-B^2>0$, a maximum if $A<0$ and $AC-B^2>0$, and a <b>saddle</b>, a pass between two hills, if $AC-B^2<0$. If it is zero, this test does not decide.</p>
<p>The axes alone can deceive. The function $x^2+y^2-3xy$ bends upward along both, with $A=C=2$. But $B=-3$, so $AC-B^2=-5$: a saddle. Along the diagonal $x=y$ the function is $-x^2$ and falls. With three or more variables the question is the same, whether the second-order part is positive in <em>every</em> direction, and {{eigenvalues}} gives the test. If it is never negative at any point, the function is convex, and the argument above, applied along the straight line between two points, makes a flat point the global minimum again.</p>
<p>When $\nabla f=0$ cannot be solved by hand, a computer walks downhill, against the gradient. That is {{gradient-descent}}.</p>

<h3>With a rule to obey: Lagrange’s idea</h3>
<p>For two assets we built the rule into the function by writing $1-w$. For many assets, or a rule that cannot be solved for one variable, we need another way. Keep all variables and minimise $f(x,y)$ while obeying $g(x,y)=c$. In the chart, $f$ is the variance and the rule is $x+y=1$, the blue line. We may no longer walk where we like. We may only walk <em>along the line</em>.</p>
<p>Draw the rings on which $f$ is constant. Standing at some point of the line, look at the arrow $\nabla f$, which points straight across the ring in the direction in which risk rises fastest. If a part of that arrow points along the line, then a step along the line, against that part, lowers the risk. So we are not yet at the best point. We can only be there if the arrow has <b>no part along the line</b>, which means that it points straight across the line. But the arrow that points straight across the line is $\nabla g$. So at the best point both arrows lie on the same axis.</p>
<div class="thm"><p><b>Result: Lagrange’s condition.</b> At a best point of $f$ under the rule $g=c$ (where $\nabla g\ne0$) there is a number $\lambda$ with</p>
$$\nabla f=\lambda\nabla g$$</div>
<p>Seen in the picture: the ring and the line touch without crossing. If they crossed, a part of the line would lie inside the ring, where $f$ is lower. A convenient recipe is to write one combined function, the Lagrangian $L=f-\lambda(g-c)$, and to set all its partial derivatives to zero, the one with respect to $\lambda$ included. The first ones give Lagrange’s condition and the last one gives back the rule.</p>
<div class="eg"><p><b>The same portfolio with Lagrange.</b> The variance is $f(w_1,w_2)=\sigma_1^2w_1^2+2\sigma_{12}w_1w_2+\sigma_2^2w_2^2$ and the rule is $w_1+w_2=1$. These are the chart’s defaults.</p>
<p><b>Conditions.</b> $\nabla g=(1,1)$, so both partial derivatives of $f$ must equal the same $\lambda$, and therefore each other:</p>
$$2\sigma_1^2w_1+2\sigma_{12}w_2=2\sigma_{12}w_1+2\sigma_2^2w_2$$
<p>In words: at the best mix, one more euro in either asset adds the same risk. If not, you would shift money from the one that adds more to the one that adds less. Put $w_2=1-w_1$ and solve:</p>
$$w_1^*=\frac{\sigma_2^2-\sigma_{12}}{\sigma_1^2+\sigma_2^2-2\sigma_{12}}$$
<p><b>Numbers.</b> $w_1^*=\frac{0.09-0.012}{0.04+0.09-0.024}=\frac{0.078}{0.106}=0.7358$ and $w_2^*=0.2642$, the same point as before.</p></div>

<p>When does adding the riskier asset help at all? When $w_2^*>0$, which means $\sigma_1^2>\sigma_{12}$, or $\rho<\frac{\sigma_1}{\sigma_2}$. Here that limit is 0.67.</p>

<h3>What the number λ means: the price of the rule</h3>
<p>The number $\lambda$ looks like a helper that can be thrown away. It is the most useful part of the answer. Let $x^*(c),y^*(c)$ be the best point for a given $c$, and $V(c)=f(x^*(c),y^*(c))$ the best value. Loosen the rule a little and differentiate with the chain rule:</p>
$$\frac{dV}{dc}=f_x\frac{dx^*}{dc}+f_y\frac{dy^*}{dc}=\lambda\Big(g_x\frac{dx^*}{dc}+g_y\frac{dy^*}{dc}\Big)=\lambda\,\frac{d}{dc}g(x^*,y^*)=\lambda$$
<p>The last step holds because $g(x^*(c),y^*(c))=c$ for every $c$, so its derivative is 1. <b>λ is the price of the rule</b>: the change in the best value per unit of loosening. That is why it is called the shadow price. A desk with a risk limit can use it to say what an extra unit of limit would be worth.</p>
<div class="eg"><p><b>The price of the budget rule.</b> For the portfolio $\lambda=2(0.04\times0.7358+0.012\times0.2642)=0.06521$. Test it. With weights adding up to 1.01, all optimal weights scale by 1.01 and the variance by $1.01^2$. It becomes $0.033259$, an increase of $0.000655$. The prediction was $0.06521\times0.01=0.000652$.</p></div>

<h3>Rules that say “at most”</h3>
<p>So far the rule was an equation. Many rules only set a limit: no short selling, a position limit, a cap on risk. Then there are two cases. Either the best point lies strictly inside the allowed region, the rule does not matter, and its shadow price is zero. Or the best point sits on the boundary, the rule <b>binds</b>, and there Lagrange’s condition holds with a price of definite sign: loosening the rule can only help. In exercise 3 a ban on short selling binds and its price is $0.048$. “Either the rule is slack or its price is zero” can be written as one equation, price times slack equals 0. These are the Karush-Kuhn-Tucker conditions. For convex problems they are also sufficient: a point that passes them is the global optimum. Boyd and Vandenberghe prove it.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake: setting the derivative to zero and forgetting the edge.</b> If you must stay between 0% and 100%, the best point may be at an end, where the derivative is not zero at all. Always compare with the boundary.</p></div>
<div class="trap"><p><b>Common mistake: taking the exact optimum too seriously.</b> At a minimum the curve is flat, so the cost of missing it grows with the <em>square</em> of the distance. In the example, holding 64% instead of 73.6% in asset 1 raises the volatility from 18.06% to 18.32%. The weights look different, the risk is almost the same. Uncertain inputs move the optimum far more than that, so a second decimal in an optimal weight carries no information.</p></div>

<h3>Back to the two assets</h3>
<p>Which mix has the lowest risk? The one at which no small shift helps any more. Along the budget line the slope of the variance is zero at 73.6% in the safer asset, and since the curve bends upward everywhere, that point is the best of all. Its volatility is 18.06%, below that of either asset. Lagrange finds the same point without solving the rule first: one more euro in either asset must add the same risk. The number that links the two arrows, $0.0652$, is what the rule costs. Bets and spreads are found in the same way.</p>`,
ex:[
[String.raw`<p>A market maker who quotes at distance $\delta$ from the fair price earns $\delta$ per trade and trades with intensity $e^{-k\delta}$, so the profit rate is $f(\delta)=\delta e^{-k\delta}$. Find the best $\delta$ and check that it is a maximum. What is it for $k=1.5$?</p>`,
 String.raw`<p>Product and chain rule: $f^{\prime}(\delta)=e^{-k\delta}-k\delta e^{-k\delta}=(1-k\delta)e^{-k\delta}$. The exponential is never zero, so $f^{\prime}=0$ only at $\delta^*=\frac1k$.</p><p>Is it a maximum? To the left of $\frac1k$ the factor $1-k\delta$ is positive and profit rises. To the right it is negative and profit falls. So it is a maximum, and the only one.</p><p>For $k=1.5$ the best distance is $0.667$, and there the trading intensity is $e^{-1}=37\%$ of its maximum, whatever $k$ is. In words: quote so far away that you lose about 63% of the possible trades. The page on {{market-making|market making}} adds the risk of holding inventory to this trade-off.</p>`],
[String.raw`<p>Maximise $\ln x+2\ln y$ subject to $x+y=90$. Find $\lambda$ and use it to estimate the gain from raising the budget to 91.</p>`,
 String.raw`<p>The gradients are $\nabla f=\left(\frac1x,\frac2y\right)$ and $\nabla g=(1,1)$. Lagrange: $\frac1x=\lambda$ and $\frac2y=\lambda$, so $x=\frac1\lambda$ and $y=\frac2\lambda$.</p><p>Insert into the rule: $\frac3\lambda=90$, so $\lambda=\frac1{30}$, $x=30$, $y=60$. The budget is split in proportion to the weights 1 and 2. The logs are concave, so this is the global maximum.</p><p>The shadow price predicts a gain of $\lambda\times1=0.0333$ from one more unit. Exactly: the new optimum is $x=\frac{91}3$, $y=\frac{182}3$, and the value rises by $3\ln\frac{91}{90}=0.0331$. Close, and it says how the value of an extra unit falls as the budget grows, since $\lambda=\frac3c$. This is the shape of every problem with logarithmic utility, including bet sizing.</p>`],
[String.raw`<p>Asset 1 has a volatility of 40%, asset 2 of 20%, and the correlation is 0.8. Find the mix with the lowest variance, first with short selling allowed, then without. Use the slope to prove that the second answer is right.</p>`,
 String.raw`<p>The inputs are $\sigma_1^2=0.16$, $\sigma_2^2=0.04$, $\sigma_{12}=0.8\times0.4\times0.2=0.064$. The formula gives $w_1^*=\frac{0.04-0.064}{0.16+0.04-0.128}=\frac{-0.024}{0.072}=-\frac13$. So sell short a third and hold $\frac43$ of asset 2. The volatility is $\sqrt{0.032}=17.9\%$, below the 20% of asset 2 alone.</p><p>Asset 1 is used as a hedge: it moves with asset 2, only more strongly, so a short position cancels part of the risk.</p><p>Without short selling, $w_1$ must lie between 0 and 1. Along the budget line the variance has slope $\frac{dV}{dw_1}=2(\sigma_{12}-\sigma_2^2)$ at $w_1=0$, which is $2(0.064-0.04)=+0.048$. It is positive, and because the curve is convex the slope only grows from there. So variance rises all the way from 0 to 1, and the best allowed point is the edge $w_1=0$.</p><p>The derivative there is not zero, and it does not have to be. The number 0.048 is the price of the ban: allowing a tiny short position of size $s$ would lower the variance by about $0.048\,s$.</p>`],
[String.raw`<p>Two assets have the <em>same</em> volatility of 20%. How do the lowest-risk weights depend on the correlation? Compute the volatility of the best mix for $\rho=0$ and $\rho=0.9$. What is surprising?</p>`,
 String.raw`<p>With $\sigma_1=\sigma_2=\sigma$ the formula becomes $w_1^*=\frac{\sigma^2-\rho\sigma^2}{2\sigma^2-2\rho\sigma^2}=\frac{1-\rho}{2(1-\rho)}=\frac12$. The correlation cancels. The best mix is half and half for every $\rho<1$.</p><p>The variance is $\frac14\sigma^2+\frac14\sigma^2+2\cdot\frac14\rho\sigma^2=\sigma^2\frac{1+\rho}2$. For $\rho=0$ the volatility is $20\%\times\sqrt{0.5}=14.1\%$. For $\rho=0.9$ it is $20\%\times\sqrt{0.95}=19.5\%$.</p><p>So the correlation decides everything about the <em>benefit</em> of mixing and nothing about the <em>weights</em>. The reason is symmetry: exchanging the two assets changes nothing in the problem, so the single best point must be unchanged by the exchange, and only half and half is. Looking for symmetry before calculating often gives the answer for free.</p>`],
[String.raw`<p><b>Harder.</b> There are $n$ assets with volatilities $\sigma_1,\dots,\sigma_n$ and no correlation. Find the weights with the lowest variance. Apply the result to volatilities of 10%, 20% and 30%, and to $n$ equal assets.</p>`,
 String.raw`<p>Minimise $f=\sum w_i^2\sigma_i^2$ subject to $\sum w_i=1$. The Lagrange condition for each $i$ is $2w_i\sigma_i^2=\lambda$, so $w_i=\frac{\lambda}{2\sigma_i^2}$. Weights are proportional to $\frac1{\sigma_i^2}$.</p><p>The rule fixes the constant: $\frac\lambda2\sum\frac1{\sigma_j^2}=1$, so $$w_i=\frac{1/\sigma_i^2}{\sum_j1/\sigma_j^2},\qquad f_{\min}=\sum_iw_i\cdot w_i\sigma_i^2=\frac\lambda2\sum_iw_i=\frac{1}{\sum_j1/\sigma_j^2}$$</p><p>For 10%, 20%, 30% the inverse variances are $100,\,25,\,11.1$, which add up to $136.1$. The weights are 73.5%, 18.4% and 8.2%, and the volatility is $\frac1{\sqrt{136.1}}=8.6\%$, less than that of the safest asset.</p><p>For $n$ equal assets the minimum variance is $\frac{\sigma^2}n$: volatility falls like $\frac1{\sqrt n}$. The same formula tells you how to average measurements of different quality: weight each by one over its variance. It returns in the {{kalman-filter|Kalman filter}} and in {{black-litterman|the Black-Litterman model}}, always for this reason.</p>`]],
f:[['First and second-order conditions',String.raw`f^{\prime}(x)=0,\quad f^{\prime\prime}(x)>0\Rightarrow\text{min},\quad f^{\prime\prime}(x)<0\Rightarrow\text{max}`,'For interior points. If the function is convex everywhere, a flat point is the global minimum.'],
 ['Lagrange condition',String.raw`\nabla f=\lambda\nabla g,\qquad g=c`,'Best point under an equality rule. The ring of $f$ touches the curve of the rule.'],
 ['Shadow price',String.raw`\lambda=\frac{dV}{dc}`,String.raw`$V(c)$ is the best value when the rule is $g=c$.`],
 ['Minimum variance, two assets',String.raw`w_1^*=\frac{\sigma_2^2-\rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}`,String.raw`$w_2^*=1-w_1^*$. The lowest variance is $\frac{\sigma_1^2\sigma_2^2(1-\rho^2)}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$.`],
 ['Minimum variance, uncorrelated assets',String.raw`w_i=\frac{1/\sigma_i^2}{\sum_j1/\sigma_j^2}`,'Weight each asset by one over its variance.']],
read:[['openstax3','Chapter 4, the section on Lagrange multipliers','More geometric examples of the touching condition.'],['boyd','Chapters 3 to 5','Convex functions, convex problems and duality. The reference for everything beyond this page, KKT included.'],['markowitz','','Fifteen pages that turned investing into an optimisation problem. Readable after this page.']]});

Q.theory('vectors-and-matrices',{needs:['derivatives','optimization'],
body:String.raw`
<h3>The question</h3>
<p>A portfolio of 500 stocks has 500 weights, 500 expected returns and 124,750 different pairs of stocks whose co-movement matters. Writing out its risk takes a page of symbols. We need a notation in which it takes one line, and in which we can also <em>think</em>.</p>
<p>And there is a deeper question. An option pays something different in every future state of the world. Can that payoff be built from simpler assets that already trade? If yes, the option must cost what the pieces cost. This is a question about systems of equations, and matrices are the language for it.</p>

<h3>Vectors and the dot product</h3>
<p>A <b>vector</b> is an ordered list of numbers, such as weights $w=(w_1,\dots,w_n)$ or returns $R=(R_1,\dots,R_n)$. We add vectors entry by entry and multiply them by a number entry by entry. With two or three entries you can draw a vector as an arrow from the origin.</p>
<div class="def"><p><b>Definition: dot product.</b></p>
$$a\cdot b=a_1b_1+a_2b_2+\dots+a_nb_n$$</div>
<p>This is the most frequent calculation in finance. If you hold weight $w_i$ in asset $i$ and the asset returns $R_i$, you earn $w_iR_i$ on it, and in total $w\cdot R$. <b>The return of a portfolio is a dot product.</b> With weights $(0.7358,\,0.2642)$ and returns of 4% and 10% it is $0.7358\times4\%+0.2642\times10\%=5.59\%$.</p>
<p>It also has a geometric side. The length of $a$ is $|a|=\sqrt{a\cdot a}$, by Pythagoras. Multiply out the squared length of $a-b$: it is $|a|^2+|b|^2-2\,a\cdot b$. The law of cosines for the triangle with sides $a$, $b$ and $a-b$ says $|a|^2+|b|^2-2|a||b|\cos\theta$. Compare the two:</p>
$$a\cdot b=|a|\,|b|\cos\theta$$
<p>So the dot product measures how much two arrows point the same way. It is zero exactly when they stand at right angles. If you take two series of returns and subtract their means, the cosine of the angle between them is their <b>correlation</b>. A correlation can never leave the range from $-1$ to $1$, because a cosine cannot.</p>

<h3>A matrix acting on a vector</h3>
<p>One dot product gives one number. Often we need a whole list of them, for example the result of a portfolio in every future state. A <b>matrix</b> is a table of numbers. Let $A$ have one row per future state of the world and one column per asset, with entry $a_{ij}$ the payoff of asset $j$ in state $i$. Let $x$ hold the number of units of each asset. Then the product $Ax$ is the list of portfolio payoffs, one per state. There are two ways to read it, and you need both.</p>
<ul>
<li><b>By rows.</b> Entry $i$ of $Ax$ is row $i$ of $A$ dotted with $x$. That is: in state $i$, add up units times payoffs.</li>
<li><b>By columns.</b> $Ax=x_1\,(\text{column }1)+x_2\,(\text{column }2)+\dots$ That is: the payoff of the portfolio is a <b>mix of the payoffs of the assets</b>.</li>
</ul>
<p>The column view is the one in the second chart: two arrows, stretched by the holdings and put one after the other, must end at the target.</p>
<p>It also explains the first chart. The input $(1,0)$ picks out column 1 and $(0,1)$ picks out column 2. So the columns of a matrix are the places where the two sides of the unit square land. Everything else follows, because $A(x+y)=Ax+Ay$ and $A(cx)=cAx$: a grid of straight parallel lines stays a grid of straight parallel lines.</p>

<h3>Multiplying matrices: one move after another</h3>
<p>If a matrix is a move, two moves in a row are a move again. Apply $B$ first, then $A$. The combined effect on $x$ is $A(Bx)$, and we want one matrix that does it in one go. It is called $AB$. Its first column must be where $(1,0)$ ends up. $B$ sends it to its own first column $b_1$, then $A$ sends that to $Ab_1$. The same holds for each column:</p>
$$AB=\big(Ab_1\;\;Ab_2\;\;\cdots\big),\qquad (AB)_{ij}=\text{row }i\text{ of }A\cdot\text{column }j\text{ of }B$$
<p>Order matters. Turning and then stretching sideways is different from stretching sideways and then turning, so in general $AB\ne BA$. Grouping does not matter, $(AB)C=A(BC)$, because both mean “do $C$, then $B$, then $A$”.</p>
<p>The <b>transpose</b> $A^\top$ swaps rows and columns. With it a dot product can be written $a\cdot b=a^\top b$. And $(AB)^\top=B^\top A^\top$: the entry in row $i$ and column $j$ on the left is row $j$ of $A$ dotted with column $i$ of $B$, and that is what the right side computes.</p>

<h3>The risk of a portfolio in one line</h3>
<p>This is all we need for the first problem. Let $d_i$ be the deviation of asset $i$ from its average. The variance of an asset is the average of $d_i^2$, and the covariance $\sigma_{ij}$ is the average of $d_id_j$. The portfolio deviates by $\sum w_id_i$. Square this sum: every pair $(i,j)$ appears once, so</p>
$$\Big(\sum_iw_id_i\Big)^2=\sum_i\sum_jw_iw_j\,d_id_j$$
<p>Now take averages. The weights are constants and come out, and the average of $d_id_j$ is $\sigma_{ij}$. With $\Sigma$ for the table of all covariances,</p>
$$\operatorname{Var}(\text{portfolio})=\sum_i\sum_jw_iw_j\sigma_{ij}=w^\top\Sigma w$$
<p>There is the one line we were looking for. For two assets it reads $w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\sigma_{12}$, the function minimised in {{optimization|optimisation}}.</p>
<p>To minimise it for many assets we need its gradient. In the double sum, $w_k$ appears in the terms with $i=k$ and in those with $j=k$. Each group contributes $\sum_j\sigma_{kj}w_j$, because $\Sigma$ is symmetric. So</p>
$$\nabla(w^\top\Sigma w)=2\Sigma w,\qquad \nabla(\mu^\top w)=\mu$$
<p>just as $(\sigma^2w^2)^{\prime}=2\sigma^2w$ and $(\mu w)^{\prime}=\mu$ for one variable. The vector $\Sigma w$ says how much each asset adds to the total risk at the margin. For the best mix of two assets on the last page, $w=(0.7358,\,0.2642)$, it is</p>
$$\begin{pmatrix}0.04&0.012\\0.012&0.09\end{pmatrix}\begin{pmatrix}0.7358\\0.2642\end{pmatrix}=\begin{pmatrix}0.0326\\0.0326\end{pmatrix}$$
<p>Both entries are equal: at the best mix, both assets add the same risk. For 500 assets the condition reads $2\Sigma w=\lambda\mathbf 1$, where $\mathbf 1$ is the vector of ones. Those are 500 equations with 500 unknowns, so the next question is how to solve a system. Exercise 5 finishes the calculation.</p>

<h3>Solving two equations: inverse and determinant</h3>
<p>Begin with two equations, $ax_1+bx_2=p$ and $cx_1+dx_2=q$. Multiply the first equation by $d$, the second by $b$, and subtract. The $x_2$ disappears: $(ad-bc)x_1=dp-bq$. In the same way $(ad-bc)x_2=aq-cp$. If $ad-bc\ne0$ we may divide:</p>
$$x=A^{-1}\begin{pmatrix}p\\q\end{pmatrix},\qquad A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$
<p>$A^{-1}$ is the <b>inverse</b>. It undoes $A$: the product $A^{-1}A$ is the <b>identity matrix</b> $I$, with ones on the diagonal and zeros elsewhere, which leaves every vector as it is. The number $ad-bc$ by which we divided is called the <b>determinant</b>.</p>
<div class="eg"><p><b>The chart’s defaults.</b> $A$ has columns $(2,\,0.5)$ and $(1,\,1.5)$, and the target is $(3,\,2.5)$. The determinant is $2\times1.5-1\times0.5=2.5$. So $x_1=\frac{1.5\times3-1\times2.5}{2.5}=0.8$ and $x_2=\frac{2\times2.5-0.5\times3}{2.5}=1.4$. Check the second state: $0.5\times0.8+1.5\times1.4=0.4+2.1=2.5$.</p></div>
<p>The determinant has a picture. By how much does a $2\times2$ matrix blow up areas? The unit square becomes the parallelogram with sides $(a,c)$ and $(b,d)$. Put it in the rectangle with sides $a+b$ and $c+d$ (take all entries positive). Around the parallelogram there remain two rectangles of area $bc$, two triangles of area $\frac{ac}2$ and two of area $\frac{bd}2$. So its area is $(a+b)(c+d)-2bc-ac-bd=ad-bc$.</p>
<p>If the determinant is zero, the whole plane has been squashed onto a line. Different inputs land on the same output, and no matrix can tell afterwards where they came from.</p>

<h3>More unknowns: elimination</h3>
<p>For larger systems the method is the same, repeated: subtract multiples of one equation from the others until each contains one unknown less. This is called <b>elimination</b>. Take three future states and three assets: a bond that pays 1 in each, a stock that is worth 3, 2 or 1, and a call with strike 2 that pays 1, 0 or 0. Can we combine them into the put with strike 2, which pays 0, 0 and 1?</p>
$$\begin{aligned}x_1+3x_2+x_3&=0\\x_1+2x_2\phantom{{}+x_3}&=0\\x_1+\phantom{3}x_2\phantom{{}+x_3}&=1\end{aligned}$$
<ol class="steps">
<li><p><b>Remove $x_1$.</b> Subtract the first equation from the other two. Equal amounts leave both sides, and the step can be undone, so no solution is lost or gained: $$-x_2-x_3=0,\qquad-2x_2-x_3=1$$</p></li>
<li><p><b>Remove $x_2$.</b> Subtract twice the first of these from the second: $x_3=1$.</p></li>
<li><p><b>Go back up.</b> $-x_2-1=0$ gives $x_2=-1$. Then $x_1-3+1=0$ gives $x_1=2$.</p></li>
</ol>
<p>The put is two bonds, minus the stock, plus the call. Check the third state: $2-1+0=1$. Exercise 3 shows that this is no accident. If elimination ends with a line $0=0$, one equation was superfluous, and with fewer equations than unknowns there are many solutions. If it ends with $0=1$, there is none.</p>
<p>Elimination also gives the determinant of a larger matrix, which measures volumes as the small one measures areas. Multiply the leading numbers of the three final rows, here $1\times(-1)\times1=-1$, and change the sign for each exchange of two rows on the way. Again, zero means that there is no inverse.</p>

<h3>Which payoffs can be built? Rank and arbitrage</h3>
<p>When does a solution exist for <em>every</em> target? The <b>rank</b> of a matrix is the number of columns that are truly new, meaning that none of them is a mix of the others. Such columns are called <b>linearly independent</b>. With payoffs in the columns it counts the truly different assets.</p>
<div class="thm"><p><b>Result.</b> Let the columns of $A$ be the payoffs of $n$ assets in $m$ states. If the rank is $m$, <em>every</em> payoff can be built from the assets. If one column is a mix of the others, that asset is <b>redundant</b>, and its price must equal the price of the mix.</p></div>
<ol class="steps">
<li><p><b>First claim.</b> The payoffs that can be built are all the mixes $Ax$. With $m$ truly different columns these fill all of $m$-dimensional space, just as two arrows that are not on one line reach every point of the plane.</p></li>
<li><p><b>Second claim.</b> Suppose asset 3 pays the same as $x_1$ units of asset 1 plus $x_2$ units of asset 2, in every state. If asset 3 were more expensive, sell it and buy the mix. You pocket the difference today, and tomorrow the two positions cancel in every state. That is a profit without risk and without capital, an <b>arbitrage</b>. Everyone would do it until the prices agree. If asset 3 were cheaper, do the reverse.</p></li>
</ol>
<p>All of option pricing in Part 6 is a refinement of this argument.</p>

<div class="eg"><p><b>Pricing an option by replication</b> (the preset “A stock and a bond”). A stock costs 1 today and is worth 1.20 or 0.80 tomorrow. A bond costs 0.97 today and pays 1 in both states. An option pays $\max(S-1,0)$, so 0.20 or 0. We need $1.2x_1+x_2=0.2$ and $0.8x_1+x_2=0$. Subtract: $0.4x_1=0.2$, so $x_1=0.5$ and $x_2=-0.4$.</p>
<p>Half a share, with 0.40 of face value borrowed, pays exactly what the option pays. It costs $0.5\times1-0.4\times0.97=0.112$. That is the only price at which nobody can make free money. <b>Nobody asked for the probability that the stock goes up.</b> The page on the {{binomial-tree|binomial tree}} starts here.</p></div>

<h3>When no exact copy exists: projection</h3>
<p>With fewer assets than states, most payoffs cannot be built. Then we look for the best imitation. Suppose there is no bond, and we have only the stock $a=(1.2,\,0.8)$ to copy the call $b=(0.2,\,0)$. Every holding $x$ pays $xa$, a point on the line through $a$. Which point of that line is nearest to $b$?</p>
<p>The squared distance is $|b-xa|^2=|b|^2-2x\,a\cdot b+x^2\,a\cdot a$. Its derivative with respect to $x$ is zero when $x\,a\cdot a=a\cdot b$, and the second derivative $2\,a\cdot a$ is positive. So</p>
$$x^*=\frac{a\cdot b}{a\cdot a},\qquad a\cdot(b-x^*a)=0$$
<div class="def"><p><b>Definition: projection.</b> The point $x^*a$ is the projection of $b$ onto the line through $a$. What is left over, $b-x^*a$, stands at right angles to the line.</p></div>
<p>The right angle is the reason why nothing better exists: if the leftover still had a part along $a$, a step in that direction would bring us nearer. Here $x^*=\frac{0.24}{2.08}=0.115$. The copy pays $(0.138,\,0.092)$ and the error is $(0.062,\,-0.092)$.</p>
<p>With several assets in the columns of $A$, the leftover $b-Ax$ must be at right angles to every column. In one line, $A^\top(b-Ax)=0$, or</p>
$$A^\top A\,x=A^\top b$$
<p>This is a system again, and elimination solves it. The method is called <b>least squares</b>. {{linear-regression}} is built on it.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Nearly equal columns.</b> Take the system with rows $(1,\,0.99)$ and $(0.99,\,1)$. For the target $(1,1)$ the solution is $(0.503,\,0.503)$. Change the target to $(1.02,\,0.98)$, a shift of 2%. The solution becomes $(2.50,\,-1.50)$. The determinant is only $0.0199$, and dividing by it multiplies every small error by fifty. This is exactly what happens when an optimiser meets two similar stocks: it proposes a huge long position in one and a huge short in the other, on the strength of noise.</p></div>
<div class="trap"><p><b>Order and shape.</b> $AB$ exists only if the number of columns of $A$ equals the number of rows of $B$, and dividing by a matrix means multiplying by the inverse <em>from the correct side</em>. From $AX=B$ follows $X=A^{-1}B$, not $BA^{-1}$.</p></div>

<h3>Back to the two problems</h3>
<p>The risk of 500 stocks is one line, $w^\top\Sigma w$, and the condition for the best mix is a system of equations. So is the second problem: find the holdings $x$ whose payoffs $Ax$ hit the target. Half a share with 0.40 of face value borrowed copies the call, so the call costs $0.112$, whatever anyone thinks about the chances of the stock. If the assets have full rank, every payoff can be copied like this. If they do not, projection gives the nearest copy. And if two columns are almost equal, a solution exists on paper and should not be trusted.</p>`,
ex:[
[String.raw`<p>Three assets have weights $(0.5,\,0.3,\,0.2)$ and returns $(8\%,\,12\%,\,-5\%)$. Their volatilities are 20%, 30%, 15%, with correlations $\rho_{12}=0.5$, $\rho_{13}=0.1$, $\rho_{23}=0$. Compute the return and the volatility of the portfolio.</p>`,
 String.raw`<p>Return: $0.5\times8\%+0.3\times12\%+0.2\times(-5\%)=4\%+3.6\%-1\%=6.6\%$.</p><p>For the risk first build $\Sigma$ with $\sigma_{ij}=\rho_{ij}\sigma_i\sigma_j$. The variances are $0.04$, $0.09$, $0.0225$. The covariances are $\sigma_{12}=0.5\times0.2\times0.3=0.03$, $\sigma_{13}=0.1\times0.2\times0.15=0.003$ and $\sigma_{23}=0$.</p><p>Do $\Sigma w$ first. Row 1: $0.04\times0.5+0.03\times0.3+0.003\times0.2=0.0296$. Row 2: $0.03\times0.5+0.09\times0.3=0.042$. Row 3: $0.003\times0.5+0.0225\times0.2=0.006$.</p><p>Then $w^\top(\Sigma w)=0.5\times0.0296+0.3\times0.042+0.2\times0.006=0.0286$. The volatility is $\sqrt{0.0286}=16.9\%$.</p><p>The three products $0.0148$, $0.0126$ and $0.0012$ are the risk contributions: 52%, 44% and 4% of the variance. Asset 2 has 30% of the money and 44% of the risk. {{risk-parity|Risk parity}} is about that difference.</p>`],
[String.raw`<p>Let $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Compute $AB$ and $BA$, say in words what each does to the plane, and find $A^{-1}$ without a formula.</p>`,
 String.raw`<p>Column by column: $AB$ has first column $A(0,1)=(2,1)$ and second column $A(1,0)=(1,0)$, so $AB=\begin{pmatrix}2&1\\1&0\end{pmatrix}$. $BA$ has columns $B(1,0)=(0,1)$ and $B(2,1)=(1,2)$, so $BA=\begin{pmatrix}0&1\\1&2\end{pmatrix}$. They differ.</p><p>$B$ swaps the two coordinates, which is a mirror along the diagonal. $A$ slides every point to the right by twice its height, a shear. $AB$ mirrors first and slides afterwards. $BA$ slides first and then mirrors.</p><p>To undo a slide to the right by twice the height, slide to the left by twice the height: $A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$. The height does not change during the slide, so this works exactly. The determinants are $1$ for $A$ and $-1$ for $B$: a shear keeps areas, and a mirror keeps their size but flips the orientation.</p>`],
[String.raw`<p>Use the stock and the bond of the worked example. What does a put cost that pays $\max(1-S,0)$? Compare call minus put with stock minus bond. Is it a coincidence?</p>`,
 String.raw`<p>The put pays 0 if the stock is at 1.20 and 0.20 if it is at 0.80. Solve $1.2x_1+x_2=0$ and $0.8x_1+x_2=0.2$. Subtracting gives $0.4x_1=-0.2$, so $x_1=-0.5$ and $x_2=0.6$. The price is $-0.5+0.6\times0.97=0.082$.</p><p>Call minus put is $0.112-0.082=0.030$. Stock minus bond is $1-0.97=0.030$. The same.</p><p>It has to be. In every state, call minus put pays $S-1$: if $S>1$ the call pays it, if $S<1$ the put costs it. Stock minus bond also pays $S-1$. Two portfolios with identical payoffs in every state have identical prices, whatever the states are. This is put-call parity, and it needs no model of the stock at all, only the redundancy argument.</p>`],
[String.raw`<p>In a world with two possible states someone offers three assets, with payoffs $(1,1)$, $(3,1)$ and $(2,4)$ and prices $0.95$, $1.80$ and $3.00$. Is there an arbitrage? If so, construct it.</p>`,
 String.raw`<p>Two states, three assets: one of them must be redundant. Write the third as a mix of the first two. We need $x_1+3x_2=2$ and $x_1+x_2=4$. Subtract: $2x_2=-2$, so $x_2=-1$ and $x_1=5$.</p><p>So 5 units of asset 1 with 1 unit of asset 2 sold short pay $(5-3,\,5-1)=(2,4)$, exactly like asset 3. The mix costs $5\times0.95-1.80=2.95$, while asset 3 costs $3.00$.</p><p>Asset 3 is too expensive. Sell it for 3.00 and buy the mix for 2.95. You keep 0.05 today, and tomorrow everything cancels in both states.</p><p>The surprise is that nobody needs to know which state is likely, or what the assets are. The word “expensive” has a precise meaning here: more than the cost of an exact copy.</p>`],
[String.raw`<p><b>Harder.</b> Minimise $w^\top\Sigma w$ for $n$ assets subject to $\mathbf 1^\top w=1$, where $\mathbf 1$ is the vector of ones. Show that $w^*=\frac{\Sigma^{-1}\mathbf 1}{\mathbf 1^\top\Sigma^{-1}\mathbf 1}$ and check it with the two assets of {{optimization|optimisation}}.</p>`,
 String.raw`<p>Lagrange’s condition needs the two gradients: $\nabla(w^\top\Sigma w)=2\Sigma w$ and $\nabla(\mathbf 1^\top w)=\mathbf 1$. So $2\Sigma w=\lambda\mathbf 1$, and if $\Sigma$ can be inverted, $w=\frac\lambda2\Sigma^{-1}\mathbf 1$.</p><p>Insert this into the rule: $\frac\lambda2\mathbf 1^\top\Sigma^{-1}\mathbf 1=1$. This fixes $\frac\lambda2=\frac1{\mathbf 1^\top\Sigma^{-1}\mathbf 1}$ and gives the formula. The smallest variance is $w^{*\top}\Sigma w^*=\frac\lambda2w^{*\top}\mathbf 1=\frac1{\mathbf 1^\top\Sigma^{-1}\mathbf 1}$.</p><p>Check with $\Sigma=\begin{pmatrix}0.04&0.012\\0.012&0.09\end{pmatrix}$. The determinant is $0.0036-0.000144=0.003456$. The inverse times $\mathbf 1$ is $\frac1{0.003456}\,(0.09-0.012,\;0.04-0.012)=\frac1{0.003456}(0.078,\;0.028)$. Dividing by the sum, the common factor cancels: $w^*=\left(\frac{0.078}{0.106},\frac{0.028}{0.106}\right)=(0.7358,\;0.2642)$, as before. The variance is $\frac{0.003456}{0.106}=0.032604$, also as before.</p><p>The derivation never mentioned $n=2$. The same line works for 500 assets, and this is the point of matrix notation. It is the starting point of the {{efficient-frontier|efficient frontier}}.</p>`]],
f:[['Portfolio return and variance',String.raw`R_p=w^\top R,\qquad \operatorname{Var}(R_p)=w^\top\Sigma w`,String.raw`$w$ weights, $R$ returns, $\Sigma$ covariance matrix with $\Sigma_{ij}=\rho_{ij}\sigma_i\sigma_j$.`],
 ['Dot product and angle',String.raw`a\cdot b=\sum_ia_ib_i=|a|\,|b|\cos\theta`,'Zero when the vectors stand at right angles. For series without their means, the cosine is the correlation.'],
 ['Inverse of a 2 by 2 matrix',String.raw`\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`,String.raw`Exists when the determinant $ad-bc$ is not zero.`],
 ['Projection and least squares',String.raw`x^*=\frac{a\cdot b}{a\cdot a},\qquad A^\top A\,x=A^\top b`,String.raw`The multiple of $a$, or the mix of the columns of $A$, that comes nearest to $b$. The leftover is at right angles to what was used.`],
 ['Gradients in matrix form',String.raw`\nabla(\mu^\top w)=\mu,\qquad\nabla(w^\top\Sigma w)=2\Sigma w`,String.raw`$\Sigma$ symmetric.`],
 ['Minimum-variance portfolio',String.raw`w^*=\frac{\Sigma^{-1}\mathbf 1}{\mathbf 1^\top\Sigma^{-1}\mathbf 1}`,String.raw`Weights add up to 1, short selling allowed. The variance is $1/(\mathbf 1^\top\Sigma^{-1}\mathbf 1)$.`]],
read:[['b3lin','The episodes on linear transformations, matrix multiplication and the determinant','The first chart above, in motion. Start here.'],['strang','Chapters 1 to 3 and 5','Vectors, elimination, rank and determinants, by the best teacher of the subject.'],['mit1806','The opening lectures on linear equations, elimination and inverses','The same course on video, free.'],['shreve1','Chapter 1, The Binomial No-Arbitrage Pricing Model','Replication with a stock and a bond, continued over many periods.']]});

Q.theory('eigenvalues',{needs:['vectors-and-matrices','optimization'],
body:String.raw`
<h3>The question</h3>
<p>Two stocks move together. The covariance matrix describes their joint risk, but its entries depend on how you choose your building blocks. Is there a natural set of building blocks, portfolios whose risks have nothing to do with each other? Which mix is the riskiest, which the safest? And if somebody hands you a table of correlations, could such a table exist at all?</p>
<p>We take the two stocks of the chart, with variances 2.5 and 1 and a covariance of 1. All three questions have the same answer. Look for the directions that the matrix does not turn.</p>

<h3>An arrow that is only stretched</h3>
<div class="def"><p><b>Definition.</b> A vector $v\ne0$ is an <b>eigenvector</b> of the square matrix $A$ if $A$ only stretches it:</p>
$$Av=\lambda v$$
<p>The number $\lambda$ is the <b>eigenvalue</b>. It is the factor of stretching, and a negative value means that the arrow is also reversed.</p></div>
<p>If $v$ is an eigenvector, so is $2v$ or $-v$. Only the direction counts, and we usually pick length 1.</p>

<h3>Finding the special directions</h3>
<p>How do we find such a direction without turning the arrow by hand?</p>
<ol class="steps">
<li><p><b>Rewrite.</b> $Av=\lambda v$ is the same as $(A-\lambda I)v=0$, where $I$ is the identity matrix.</p></li>
<li><p><b>Look for a squashing matrix.</b> We want $v\ne0$ that is sent to zero. If $A-\lambda I$ had an inverse, only the zero vector would be sent to zero. So it must have none, which means that its determinant is zero (see {{vectors-and-matrices|vectors and matrices}}): $$\det(A-\lambda I)=0$$</p></li>
<li><p><b>For a $2\times2$ matrix</b> with entries $a,b$ in the first row and $c,d$ in the second this says $(a-\lambda)(d-\lambda)-bc=0$, or $$\lambda^2-(a+d)\lambda+(ad-bc)=0$$ A quadratic equation. By the usual rule for its two solutions, <b>the eigenvalues add up to $a+d$</b>, the sum of the diagonal, called the trace, <b>and multiply to the determinant</b>. Two quick checks for every calculation.</p></li>
<li><p><b>Insert each $\lambda$</b> into $(A-\lambda I)v=0$ and read off the direction. The two equations say the same thing, so one is enough.</p></li>
</ol>
<div class="eg"><p><b>The chart’s defaults.</b> $A=\begin{pmatrix}2.5&1\\1&1\end{pmatrix}$. The trace is $3.5$, the determinant $1.5$. So $\lambda^2-3.5\lambda+1.5=0$, which is $(\lambda-3)(\lambda-0.5)=0$. The eigenvalues are 3 and 0.5.</p>
<p>For $\lambda=3$ the first row reads $-0.5v_1+v_2=0$, so $v_2=\frac12v_1$: the direction $(2,1)$, at an angle of $26.6°$. Check: $A(2,1)=(6,3)=3\,(2,1)$. For $\lambda=0.5$: $2v_1+v_2=0$, the direction $(1,-2)$, at $116.6°$ when turned upwards.</p>
<p>The two directions satisfy $(2,1)\cdot(1,-2)=0$. They stand at right angles. That is no accident.</p></div>

<h3>Symmetric matrices: right angles and separate risks</h3>
<p>A covariance matrix is symmetric: the co-movement of 1 with 2 equals that of 2 with 1. For symmetric matrices the right angle always appears.</p>
<div class="thm"><p><b>Result: the spectral theorem.</b> A symmetric $n\times n$ matrix has $n$ real eigenvalues (counted with repetition) and $n$ eigenvectors that stand at right angles to each other.</p></div>
<p><b>Why right angles.</b> Let $Av=\lambda v$ and $Aw=\kappa w$ with $\lambda\ne\kappa$. For a symmetric matrix $(Av)\cdot w=v\cdot(Aw)$, because both are the double sum $\sum_{ij}a_{ij}v_jw_i$ with $a_{ij}=a_{ji}$. The left side is $\lambda\,v\cdot w$ and the right side is $\kappa\,v\cdot w$. So $(\lambda-\kappa)\,v\cdot w=0$, and since the first factor is not zero, $v\cdot w=0$.</p>
<p><b>Why there are enough of them.</b> This argument is worth knowing, because it is also the meaning of principal components.</p>
<ol class="steps">
<li><p><b>Ask for the largest stretch.</b> Among all $u$ with $u\cdot u=1$, maximise $u^\top Au$. A continuous function on a closed and bounded set has a maximum, so such a $u$ exists.</p></li>
<li><p><b>Apply Lagrange.</b> The gradient of $u^\top Au$ is $2Au$, that of $u\cdot u$ is $2u$. At the best point $2Au=\lambda\,2u$. <b>The best direction is an eigenvector</b>, and the value there is $u^\top Au=\lambda\,u\cdot u=\lambda$.</p></li>
<li><p><b>Continue at right angles.</b> Call it $v$. If $w$ is perpendicular to $v$, then $Aw\cdot v=w\cdot Av=\lambda\,w\cdot v=0$, so $Aw$ is perpendicular to $v$ too. The matrix maps the perpendicular space into itself.</p></li>
<li><p><b>Repeat</b> in that smaller space. It has one dimension less, and the matrix acts on it symmetrically. After $n$ rounds there are $n$ perpendicular eigenvectors.</p></li>
</ol>
<p>In portfolio language: the first eigenvector of $\Sigma$ is the mix with the <b>largest variance</b> among all mixes of length 1, and its variance is the eigenvalue. The next is the largest among those at right angles to the first, and so on. For our two stocks the mix $\frac1{\sqrt5}(2,1)$ has a variance of $\frac{4\times2.5+2\times2\times1+1}5=3$, more than either stock alone. The mix $\frac1{\sqrt5}(1,-2)$ has $\frac{2.5-4+4}5=0.5$, less than either. The second chart shows it: the variance curve peaks at one eigenvalue and bottoms out at the other.</p>
<p>And their risks have nothing to do with each other. The covariance of two portfolios $v$ and $w$ is $v^\top\Sigma w$, by the same double sum as the variance. If $w$ is an eigenvector with eigenvalue $\kappa$, this is $\kappa\,v\cdot w$, which is zero at right angles. These are the natural building blocks we were looking for. Statisticians call them {{principal-components|principal components}}.</p>

<h3>Diagonalisation: the matrix in its own coordinates</h3>
<p>If we describe every portfolio by these building blocks, the matrix becomes simple. Put the eigenvectors, each of length 1, into the columns of a matrix $Q$ and the eigenvalues on the diagonal of $\Lambda$. The equations $Av_i=\lambda_iv_i$ together say $AQ=Q\Lambda$. Since the columns are perpendicular with length 1, the entry $(i,j)$ of $Q^\top Q$ is $v_i\cdot v_j$, which is 1 for $i=j$ and 0 otherwise. So $Q^\top Q=I$, the inverse of $Q$ is simply $Q^\top$, and</p>
$$A=Q\Lambda Q^\top$$
<p>Read it from right to left: turn to the special directions, stretch each one, turn back. Powers become easy, because the turns in the middle cancel: $A^k=Q\Lambda^kQ^\top$. In the example $A^3$ stretches $(2,1)$ by $27$ and $(1,-2)$ by $0.125$. So do the inverse, $A^{-1}=Q\Lambda^{-1}Q^\top$, and the long-run behaviour of a {{markov-chains|Markov chain}}, where the same idea works although the matrix is not symmetric.</p>

<h3>Which matrices can be covariance matrices?</h3>
<p>The last question was whether a given table can exist. The variance of any portfolio is $w^\top\Sigma w$, and a variance is an average of squares. So $w^\top\Sigma w\ge0$ for <em>every</em> $w$. A symmetric matrix with this property is called [[psd|positive semidefinite]].</p>
<div class="thm"><p><b>Result.</b> A symmetric matrix is positive semidefinite exactly when all its eigenvalues are zero or positive.</p></div>
<p>To see it, write $w$ in terms of the perpendicular eigenvectors, $w=c_1v_1+\dots+c_nv_n$. Then $\Sigma w=\sum c_i\lambda_iv_i$, and in the product $w\cdot\Sigma w$ all mixed terms vanish because of the right angles:</p>
$$w^\top\Sigma w=\lambda_1c_1^2+\lambda_2c_2^2+\dots+\lambda_nc_n^2$$
<p>If no $\lambda_i$ is negative, the sum cannot be. If some $\lambda_i<0$, choose $w=v_i$ and the “variance” is negative. An eigenvalue of zero is allowed and is valuable: its eigenvector is a portfolio with <b>no risk at all</b>.</p>
<p>So three correlations cannot be chosen freely. If A moves with B (0.9) and A moves with C (0.9), then B and C cannot move against each other ($-0.9$). The eigenvalues of that table are $1.9$, $1.9$ and $-0.8$. The negative one says that it describes nothing in this world.</p>
<p>If all eigenvalues are strictly positive, $w^\top\Sigma w>0$ for every $w\ne0$, and the matrix is called <b>positive definite</b>. Then no eigenvalue is zero, so the determinant, their product, is not zero either. $\Sigma$ has an inverse, and there is exactly one portfolio with the lowest risk.</p>
<p>The same test completes the search for a minimum in {{optimization|several variables}}. Put all second partial derivatives into a symmetric matrix $H$, called the <b>Hessian</b>. Near a flat point the function changes by about $\frac12h^\top Hh$ for a small step $h$. All eigenvalues positive: a minimum. All negative: a maximum. Both signs: a saddle. For $x^2+y^2-3xy$ the Hessian has 2 on the diagonal and $-3$ beside it. Its eigenvalues are $5$ and $-1$, so the flat point at zero is a saddle.</p>

<h3>Making correlated random numbers: Cholesky</h3>
<p>A valid $\Sigma$ can also be used in reverse, to create returns that have it. A simulation starts from independent standard normal numbers $Z_1,Z_2,\dots$ How do we give them a covariance matrix $\Sigma$? Look for a matrix $L$ with $LL^\top=\Sigma$ and set $X=LZ$. The covariances of $X$ are the averages of the entries of $XX^\top=LZZ^\top L^\top$. The average of $ZZ^\top$ is $I$, because the $Z_i$ are independent with variance 1. So the covariance of $X$ is $L\,I\,L^\top=\Sigma$.</p>
<p>One choice is $L=Q\Lambda^{1/2}$. A more practical one is lower triangular and can be found entry by entry. For two assets write out $LL^\top=\Sigma$: $L_{11}^2=\sigma_1^2$, then $L_{11}L_{21}=\rho\sigma_1\sigma_2$, then $L_{21}^2+L_{22}^2=\sigma_2^2$. Solving in this order gives</p>
$$X_1=\sigma_1Z_1,\qquad X_2=\sigma_2\big(\rho Z_1+\sqrt{1-\rho^2}\,Z_2\big)$$
<p>In words: the second asset shares a part $\rho$ of its shock with the first and gets the rest from a shock of its own. The square root makes the variances add up to 1. This is the <b>Cholesky decomposition</b>. For more assets the same procedure runs row by row. If a number under a square root turns out negative, the matrix was not positive semidefinite. That is also the fastest test.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Reading meaning into the sign.</b> If $v$ is an eigenvector, so is $-v$. A program may return either, and may switch from one day to the next. A “market factor” that suddenly turns negative is usually only this.</p></div>
<div class="trap"><p><b>Trusting the small eigenvalues.</b> Estimated from data, the largest eigenvalues come out too large and the smallest too small, more so when there are many assets and few observations. An optimiser divides by eigenvalues, since $\Sigma^{-1}=Q\Lambda^{-1}Q^\top$, so it puts its largest bets exactly where the estimate is worst.</p></div>
<div class="trap"><p><b>Expecting this from every matrix.</b> A quarter turn has no real eigenvectors: it moves every arrow. The perfect theory above is for symmetric matrices.</p></div>

<h3>Back to the two stocks</h3>
<p>The natural building blocks of the two stocks are the directions that the covariance matrix does not turn. They are $(2,1)$, with a variance of 3 per unit of length, and $(1,-2)$, with 0.5. The first is the riskiest mix, the second the safest, and the two are unrelated. The eigenvalues also expose an impossible table: the correlations $0.9$, $0.9$ and $-0.9$ give $-0.8$, and no portfolio has a negative variance. When the matrix is estimated from data, trust the smallest eigenvalues least.</p>`,
ex:[
[String.raw`<p>Find the eigenvalues and eigenvectors of $\begin{pmatrix}1&\rho\\\rho&1\end{pmatrix}$, the correlation matrix of two assets. What do the two directions mean as portfolios?</p>`,
 String.raw`<p>The trace is 2 and the determinant $1-\rho^2=(1+\rho)(1-\rho)$. Two numbers with sum 2 and that product are $1+\rho$ and $1-\rho$. These are the eigenvalues.</p><p>For $\lambda=1+\rho$ the first row says $-\rho v_1+\rho v_2=0$, so $v_1=v_2$: the direction $(1,1)$. For $\lambda=1-\rho$ it says $\rho v_1+\rho v_2=0$: the direction $(1,-1)$.</p><p>So the natural building blocks of two equally volatile stocks are “buy both” and “buy one, sell the other”. They are uncorrelated with each other <b>for every value of $\rho$</b>. With $\rho=0.9$ the first carries the variance $1.9$ and the second only $0.1$. The first is a bet on the market, the second is a pairs trade. The quiet second direction is where {{pairs-trading|pairs trading}} lives.</p>`],
[String.raw`<p>Two stocks have volatilities of 30% and 20% and a correlation of 0.5. Find the eigenvalues of the covariance matrix. What share of the total variance lies in the first direction?</p>`,
 String.raw`<p>The matrix has $0.09$ and $0.04$ on the diagonal and $0.5\times0.3\times0.2=0.03$ beside it. The trace is $0.13$, the determinant $0.0036-0.0009=0.0027$.</p><p>The quadratic formula: $\lambda=\frac{0.13\pm\sqrt{0.0169-0.0108}}2=\frac{0.13\pm0.0781}2$, so $\lambda_1=0.10405$ and $\lambda_2=0.02595$. Check: they add up to $0.13$.</p><p>The share of the first is $\frac{0.10405}{0.13}=80\%$. One single direction describes four fifths of everything that these two stocks do. For the direction itself, the first row gives $(0.09-0.10405)v_1+0.03v_2=0$, so $v_2=0.468\,v_1$. The more volatile stock dominates it. The eigenvalues are variances per unit of length of $v$. A portfolio whose weights add up to 1 has a different scale, so do not compare its volatility directly with $\sqrt{\lambda_1}$.</p>`],
[String.raw`<p>All pairs among $n$ assets have the same correlation $\rho$. Show that the eigenvalues of the correlation matrix are $1+(n-1)\rho$ and $1-\rho$. What is the lowest possible $\rho$ for three assets, and for 100 assets?</p>`,
 String.raw`<p>Try the vector of ones. Every row of the matrix adds up to $1+(n-1)\rho$, so $R\mathbf 1=(1+(n-1)\rho)\mathbf 1$: an eigenvector with that eigenvalue.</p><p>Now take any $v$ whose entries add up to zero. Row $i$ gives $v_i+\rho\sum_{j\ne i}v_j=v_i+\rho(0-v_i)=(1-\rho)v_i$. So every such $v$ is an eigenvector with eigenvalue $1-\rho$. There are $n-1$ independent ones, so the list is complete.</p><p>No eigenvalue may be negative. $1-\rho\ge0$ always holds. The other one requires $\rho\ge-\frac1{n-1}$. For three assets the lowest possible value is $-0.5$, for 100 assets it is $-0.0101$.</p><p>This is the surprise: a large group can be strongly positively related, but it is <b>impossible for many things all to move against each other</b>. If A is against B and B is against C, then A and C tend to be on the same side. That is why perfect diversification by negative correlation does not exist on a large scale.</p>`],
[String.raw`<p>Find the Cholesky matrix $L$ for the two stocks of exercise 2, and turn the independent draws $Z_1=1.0$ and $Z_2=-0.5$ into correlated returns.</p>`,
 String.raw`<p>Go in order. $L_{11}=\sqrt{0.09}=0.3$. Then $L_{21}=\frac{0.03}{0.3}=0.1$. Then $L_{22}=\sqrt{0.04-0.1^2}=\sqrt{0.03}=0.1732$.</p><p>Check with the formula: $\sigma_2\rho=0.2\times0.5=0.1$ and $\sigma_2\sqrt{1-\rho^2}=0.2\times0.8660=0.1732$.</p><p>The draws: $X_1=0.3\times1.0=0.30$, and $X_2=0.1\times1.0+0.1732\times(-0.5)=0.1-0.0866=0.0134$.</p><p>So the first stock gains 30% and the second 1.3%. Stock 2 was pulled up by the common shock and almost completely pushed back by its own. If you repeat this many times, the sample covariances approach $\Sigma$. Every simulation of several assets in this manual, including the {{copulas|copulas}} page, uses this step.</p>`],
[String.raw`<p><b>Harder.</b> Start with $x=(1,0)$ and multiply again and again by $A=\begin{pmatrix}2.5&1\\1&1\end{pmatrix}$. Compute the ratio of the two entries after each step. Explain what happens, and how fast.</p>`,
 String.raw`<p>The results are $(2.5,\,1)$, $(7.25,\,3.5)$, $(21.625,\,10.75)$, $(64.81,\,32.375)$. The ratios of first to second entry are $2.5$, $2.0714$, $2.0116$, $2.0019$. They approach 2, the direction $(2,1)$ of the largest eigenvalue. And the length grows by a factor that approaches 3, the eigenvalue itself.</p><p>Why? Write the start as a mix of the eigenvectors: $(1,0)=0.4\,(2,1)+0.2\,(1,-2)$. Each multiplication by $A$ stretches the first part by 3 and the second by 0.5: $$A^kx=0.4\cdot3^k\,(2,1)+0.2\cdot0.5^k\,(1,-2)$$ The first part grows, the second dies out. Compared with the first it shrinks by the factor $\frac{0.5}3=\frac16$ per step, and indeed the distance of the ratio from 2 falls by about 6 each time: $0.5,\;0.071,\;0.0116,\;0.0019$.</p><p>This is the power method, a way to find the largest eigenvalue of a huge matrix by nothing but multiplication. It is also the reason why repeated processes forget where they started: only the direction with the largest eigenvalue survives.</p>`]],
f:[['Eigenvalue equation',String.raw`Av=\lambda v,\qquad\det(A-\lambda I)=0`,'The eigenvalues add up to the trace and multiply to the determinant.'],
 ['Two by two symmetric',String.raw`\lambda_{1,2}=\frac{a+c}2\pm\sqrt{\Big(\frac{a-c}2\Big)^2+b^2}`,String.raw`For a matrix with $a$ and $c$ on the diagonal and $b$ beside it. Always real.`],
 ['Diagonalisation',String.raw`A=Q\Lambda Q^\top,\qquad A^k=Q\Lambda^kQ^\top`,String.raw`$A$ symmetric, columns of $Q$ are perpendicular eigenvectors of length 1.`],
 ['Positive semidefinite',String.raw`w^\top\Sigma w\ge0\text{ for all }w\iff\text{all }\lambda_i\ge0`,'The condition for being a covariance matrix. With strict signs: positive definite, and the matrix has an inverse. For the matrix of second derivatives at a flat point, strict signs mean a minimum.'],
 ['Correlated normals (Cholesky)',String.raw`X_1=\sigma_1Z_1,\quad X_2=\sigma_2\big(\rho Z_1+\sqrt{1-\rho^2}Z_2\big)`,String.raw`In general $X=LZ$ with $LL^\top=\Sigma$ and $Z$ independent standard normal.`]],
read:[['b3lin','The episode on eigenvectors and eigenvalues','The picture in motion.'],['strang','Chapter 6, Eigenvalues and Eigenvectors, sections 6.1, 6.2, 6.4 and 6.5','Diagonalising, symmetric matrices and positive definite matrices.'],['mit1806','Lectures 21 and 25','Eigenvalues, then symmetric matrices and positive definiteness, on video.'],['higham','','What to do when an estimated correlation matrix has a negative eigenvalue: find the nearest valid one.']]});

Q.theory('differential-equations',{needs:['exponentials-and-logs','derivatives','taylor-series','integrals'],
body:String.raw`
<h3>The question</h3>
<p>We rarely know the future path of anything. Much more often we know a <em>rule of change</em>. Debt grows by 5% of whatever it is at the moment. A price gap between two similar stocks tends to close, faster when it is wide. The value of an option loses a little every day, by an amount that depends on its curvature. Each is a statement about a derivative. How do we get from the rule to the path?</p>

<h3>A rule of change is a field of slopes</h3>
<div class="def"><p><b>Definition.</b> A <b>differential equation</b> is an equation for an unknown function that contains its derivative, for example</p>
$$\frac{dx}{dt}=f(x,t)$$
<p>A <b>solution</b> is a function $x(t)$ that satisfies it at every moment. The <b>initial condition</b> $x(0)=x_0$ says where the path starts.</p></div>
<p>A rule of change can be drawn. At every point $(t,x)$ the right side prescribes a slope. Draw a small dash with that slope at many points: this is the <b>direction field</b> in the chart. A solution is a curve that follows the dashes everywhere. There are many such curves, and the starting point selects one. Two solutions cannot cross at an angle, because at the crossing point the rule would have to prescribe two slopes at once. If $f$ is smooth they cannot even touch: only one path runs through each point. Books on differential equations prove this under the name of uniqueness.</p>

<h3>Growth in proportion to size</h3>
<p>Start with the debt, $\frac{dx}{dt}=rx$. It is the most important rule of all. <b>Separation of variables</b> solves it: bring everything with $x$ to one side and everything with $t$ to the other, and integrate.</p>
$$\frac{dx}{x}=r\,dt\;\Rightarrow\;\ln x=rt+C\;\Rightarrow\;x(t)=x_0e^{rt}$$
<p>Treating $dx$ and $dt$ as separate objects looks like cheating. It is shorthand for the chain rule: $\frac1x\frac{dx}{dt}=r$, and the left side is the derivative of $\ln x(t)$. A function with constant derivative $r$ is $rt+C$.</p>
<p>Is it the only solution? Take any solution $x(t)$ and look at $x(t)e^{-rt}$. By the product rule its derivative is $rx\,e^{-rt}-rx\,e^{-rt}=0$. So it is constant, equal to $x_0$, and therefore $x(t)=x_0e^{rt}$. Yes, the only one. A debt of 100 at 5% is $100e^{0.5}=164.87$ after ten years. Keep this trick in mind: <b>multiplying by the right exponential turned a difficult derivative into zero</b>.</p>

<h3>The pull to a level</h3>
<p>The gap between two similar stocks follows a different rule: it closes, faster when it is wide. Let $m$ be a level and $k>0$ a speed:</p>
$$\frac{dx}{dt}=-k(x-m)$$
<p>Above the level the slope is negative, below it is positive. The further away, the stronger the pull.</p>
<div class="thm"><p><b>Result.</b></p>
$$x(t)=m+(x_0-m)\,e^{-kt}$$
<p>The gap to the level is halved every $\frac{\ln2}k$ units of time.</p></div>
<ol class="steps">
<li><p><b>Measure from the level.</b> Let $y=x-m$. Since $m$ is constant, $\frac{dy}{dt}=\frac{dx}{dt}$, and the rule becomes $\frac{dy}{dt}=-ky$.</p></li>
<li><p><b>Recognise it.</b> This is the growth equation with rate $-k$. So $y(t)=y_0e^{-kt}$.</p></li>
<li><p><b>Go back.</b> $x=m+y$ and $y_0=x_0-m$.</p></li>
<li><p><b>Half-life.</b> $e^{-kt}=\frac12$ gives $t=\frac{\ln2}k$, whatever the starting gap.</p></li>
</ol>
<p>The gap never closes completely. It halves, and halves again. For $k<0$ the same formula describes a level that <em>repels</em>: the smallest gap grows exponentially.</p>
<div class="eg"><p><b>The chart’s defaults.</b> $k=0.5$, $m=2$, $x_0=4.5$. The gap starts at $2.5$. Its half-life is $\frac{0.6931}{0.5}=1.39$. At time 4 the path is at $2+2.5e^{-2}=2.338$.</p></div>

<h3>Several gaps at once: eigenvectors untangle them</h3>
<p>Two gaps can also pull on each other. Then $x$ is a vector and the speed is a matrix: $\frac{dx}{dt}=-Ax$. Every line contains every unknown. Look for the arrows that $A$ does not turn, its {{eigenvalues|eigenvectors}}. If $Av=\lambda v$, then $x(t)=e^{-\lambda t}v$ is a solution, because both sides are $-\lambda e^{-\lambda t}v$. A start that is a mix of eigenvectors stays a mix, and each part fades at its own speed.</p>
<p>With the matrix of the last page, the part along $(2,1)$ has $\lambda=3$ and a half-life of $\frac{\ln2}3=0.23$. The part along $(1,-2)$ has $\lambda=0.5$ and a half-life of $1.39$. Soon only the slow direction is left. <b>Eigenvectors take one tangled system apart into separate simple equations.</b> A negative $\lambda$ would mean a direction in which the gap grows.</p>

<h3>The integrating factor: when something is fed in from outside</h3>
<p>Often there is an extra input $g(t)$: deposits into an account, news hitting a price.</p>
$$\frac{dx}{dt}+kx=g(t)$$
<p>The variables no longer separate. But the trick from above still works. Multiply both sides by $e^{kt}$. The left side becomes $e^{kt}\frac{dx}{dt}+ke^{kt}x$, and by the product rule this is exactly the derivative of $e^{kt}x$. The factor was chosen to make that happen, and it is called the <b>integrating factor</b>. Now integrate from 0 to $t$ and divide by $e^{kt}$:</p>
$$x(t)=x_0e^{-kt}+\int_0^te^{-k(t-s)}g(s)\,ds$$
<p>Read it slowly, because you will see it again. The first part is the starting value, fading away. The second part collects every input $g(s)$ from the past, each one <b>faded by the time that has passed since it arrived</b>. In {{mean-reversion|mean reversion}} the inputs are random shocks, and this same formula is the solution of the Ornstein-Uhlenbeck process.</p>
<p>Check it with a constant input $g$. The integral is $g\,\frac{1-e^{-kt}}k$, so $x(t)$ settles at $\frac gk$. That is the pull to the level $m=\frac gk$ again. With $k=0.5$ and $g=1$ the level is 2, as in the chart.</p>

<h3>Euler’s method: follow the dashes on foot</h3>
<p>Most equations have no neat solution. Then we walk. Stand at $x_n$, read off the slope, go straight for a short time $\Delta t$, and look again:</p>
$$x_{n+1}=x_n+f(x_n,t_n)\,\Delta t$$
<p><b>How wrong is it?</b> By {{taylor-series|Taylor}}, one step ignores the term $\frac12x^{\prime\prime}(\Delta t)^2$. To cover a time $T$ we need $\frac T{\Delta t}$ steps. Together the errors are of size $\frac T{\Delta t}\cdot(\Delta t)^2=T\Delta t$. So the total error is proportional to the step: half the step, half the error, twice the work.</p>
<p><b>When does it break?</b> For the pull to a level, one step gives $x_{n+1}-m=(1-k\Delta t)(x_n-m)$. The gap is multiplied by $1-k\Delta t$ each time. If $k\Delta t<1$, it shrinks smoothly. Between 1 and 2 the factor is negative, and Euler jumps from one side to the other. Above 2 the factor is larger than 1 in size and the simulation explodes, although the true path is perfectly calm. The presets “Overshooting” and “Blowing up” show both.</p>
<p>For growth the factor is $1+r\Delta t$, so after $n$ steps $x_n=x_0(1+r\Delta t)^n$. That is compound interest, and the limit of small steps is $e^{rt}$ once more. Compounding was Euler’s method all along.</p>

<div class="eg"><p><b>The same path on foot.</b> $k=0.5$, $m=2$, $x_0=4.5$, from time 0 to 4. The exact value is $2.338$.</p>
<table><tr><th>Step</th><th>Calculation</th><th>Value at time 4</th><th>Error</th></tr>
<tr><td>1</td><td>$2+2.5\times0.5^{4}$</td><td>2.156</td><td>$-0.182$</td></tr>
<tr><td>0.5</td><td>$2+2.5\times0.75^{8}$</td><td>2.250</td><td>$-0.088$</td></tr>
<tr><td>0.25</td><td>$2+2.5\times0.875^{16}$</td><td>2.295</td><td>$-0.043$</td></tr></table>
<p>Each halving of the step halves the error, as predicted.</p></div>

<h3>A rule in two variables: the heat equation</h3>
<p>The last rule of the opening was about an option. Its value depends on two variables, time <em>and</em> stock price. Then the rule involves partial derivatives. One such equation rules all of option pricing, and it comes from nothing but averaging.</p>
<ol class="steps">
<li><p><b>An averaging rule.</b> Let $u(x,t)$ be a value attached to position $x$ when $t$ units of time remain. In each small time step the position moves up or down by $\Delta x$ with equal chance, and the value is the average of the two next values: $$u(x,t+\Delta t)=\tfrac12u(x+\Delta x,t)+\tfrac12u(x-\Delta x,t)$$</p></li>
<li><p><b>Expand both sides.</b> On the left $u+u_t\Delta t$. On the right the slopes cancel, because one move is up and one is down, and the curvatures add: $u+\frac12u_{xx}(\Delta x)^2$.</p></li>
<li><p><b>Balance.</b> $u_t\Delta t=\frac12u_{xx}(\Delta x)^2$. For both sides to survive as the steps shrink, $(\Delta x)^2$ must be as large as $\Delta t$. That is the scaling of a random walk. Take them equal: $$\frac{\partial u}{\partial t}=\frac12\,\frac{\partial^2u}{\partial x^2}$$</p></li>
</ol>
<p>This is the <b>heat equation</b>. It says that a point warms up if it is colder than the average of its neighbours, which is what positive curvature means. Hence sharp corners melt first, as in the second chart.</p>
<p>Its solution is the averaging rule applied many times. Many small random steps add up to a normal random amount, so with starting values $g$,</p>
$$u(x,t)=E\big[g(x+\sqrt t\,Z)\big]$$
<p>with $Z$ standard normal. (Adding many small steps gives a normal distribution by the {{central-limit-theorem|central limit theorem}}.) For $g(x)=\max(x,0)$ the integral from exercise 3 of {{integrals|integrals}} gives $u=x\,N\!\left(\frac x{\sqrt t}\right)+\sqrt t\,\varphi\!\left(\frac x{\sqrt t}\right)$. That is the curve in the chart.</p>
<p>The equation of Black and Scholes for the value $V$ of an option,</p>
$$\frac{\partial V}{\partial t}+\tfrac12\sigma^2S^2\frac{\partial^2V}{\partial S^2}+rS\frac{\partial V}{\partial S}-rV=0$$
<p><b>is the heat equation in disguise</b>. The last exercise removes the disguise. The payoff at expiry is the starting temperature, the time left is the time the heat has flowed, and the smooth curve above the kink is the option price.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Blaming the model for a bad step size.</b> A simulation that oscillates or explodes often has a perfectly good equation and a $\Delta t$ that is too large. Before changing the model, halve the step. If the picture changes, it was the step.</p></div>
<div class="trap"><p><b>Running heat backwards.</b> Smoothing destroys detail. Trying to recover the sharp start from the smooth end blows up the tiniest error. This is why option values are computed from expiry back to today, never the other way.</p></div>

<h3>Back to the three rules</h3>
<p>From the rule to the path: a debt that grows in proportion to its size follows $x_0e^{rt}$. A gap that closes in proportion to its size halves every $\frac{\ln2}k$, so in the chart it falls from $2.5$ to $0.338$ in four units of time. Inputs from outside are added, each one faded by its age. Where no formula exists, Euler’s small steps give the path, and half the step means half the error. The rule for the option is an averaging rule, the heat equation: its value today is an average over the many places to which small random steps can lead.</p>`,
ex:[
[String.raw`<p>A short-term interest rate is at 5% and is pulled towards 3% with speed $k=0.4$ per year. Ignoring randomness, where is it in two years? What is its average over these two years?</p>`,
 String.raw`<p>The path is $r(t)=0.03+0.02e^{-0.4t}$. After two years: $0.03+0.02e^{-0.8}=0.03+0.02\times0.4493=0.03899$, about 3.9%. The half-life is $\frac{\ln2}{0.4}=1.73$ years, so slightly more than half of the gap of 2 points is gone.</p><p>The average is the integral divided by the length: $$\frac12\int_0^2\big(0.03+0.02e^{-0.4t}\big)dt=0.03+\frac{0.02}2\cdot\frac{1-e^{-0.8}}{0.4}=0.03+0.02\times0.6883=0.04377$$</p><p>So the average is 4.38%, higher than the final value, because the rate spent most of the time above it. By the exercise on rising rates in {{integrals|integrals}}, this average is what a two-year bond should yield. The factor $\frac{1-e^{-kT}}{kT}$ is the heart of the models in {{short-rate-models|short-rate models}}.</p>`],
[String.raw`<p>You save continuously at a rate of 12,000 per year, and the account earns 5%. How much is there after 30 years? How much of it did you pay in?</p>`,
 String.raw`<p>The rule is $\frac{dx}{dt}=0.05x+12$ in thousands, with $x_0=0$. This is the equation with integrating factor, with $k=-0.05$ and constant input $g=12$: $$x(t)=\int_0^t12\,e^{0.05(t-s)}ds=12\cdot\frac{e^{0.05t}-1}{0.05}$$</p><p>For $t=30$: $\frac{12}{0.05}(e^{1.5}-1)=240\times3.4817=835.6$. So about 836,000.</p><p>You paid in $30\times12{,}000=360{,}000$. More than half of the final amount is interest. Look inside the integral to see where it comes from: a unit saved in year 0 has grown by $e^{1.5}=4.5$, one saved in the last year hardly at all. Early payments do most of the work.</p>`],
[String.raw`<p>You have 100, it earns 4% (continuously), and you spend at a constant rate $c$ per year. Find the path. How long does the money last for $c=4$, $c=5$ and $c=8$? What is surprising?</p>`,
 String.raw`<p>The rule: $\frac{dx}{dt}=0.04x-c=0.04\left(x-\frac c{0.04}\right)$. This is the pull to a level with a negative speed: the level $m=\frac c{0.04}$ <em>repels</em>. The solution is $x(t)=m+(100-m)e^{0.04t}$.</p><p>For $c=4$ the level is $m=100$. You start exactly on it and stay there for ever: you live from the interest.</p><p>For $c=5$ the level is $125$, you start below it, and the money falls faster and faster. It is gone when $125=25e^{0.04t}$, so $t=\frac{\ln5}{0.04}=40.2$ years. For $c=8$: $m=200$, and $200=100e^{0.04t}$ gives $t=\frac{\ln2}{0.04}=17.3$ years.</p><p>The surprise is the sensitivity. Spending 4 lasts for ever, spending 5 lasts 40 years, spending 8 lasts 17. And at $c=4$ the balance is unstable: spend a little more, or earn a little less, and the path bends away and never returns. A pension fund that is “just sustainable” sits on a knife edge.</p>`],
[String.raw`<p>Growth with a ceiling: $\frac{dx}{dt}=kx\left(1-\frac xm\right)$. Solve it by separating the variables. Hint: $\frac{m}{x(m-x)}=\frac1x+\frac1{m-x}$.</p>`,
 String.raw`<p>Write $1-\frac xm=\frac{m-x}m$ and separate: $\frac{m}{x(m-x)}dx=k\,dt$. With the hint the left side is $\left(\frac1x+\frac1{m-x}\right)dx$.</p><p>Integrate for $0<x<m$: $\ln x-\ln(m-x)=kt+C$, so $\frac{x}{m-x}=Ae^{kt}$ with $A=\frac{x_0}{m-x_0}$. The quantity $\frac x{m-x}$, share reached over share missing, grows exponentially.</p><p>Solve for $x$: $x=(m-x)Ae^{kt}$ gives $x(1+Ae^{kt})=mAe^{kt}$, and after dividing by $Ae^{kt}$, $$x(t)=\frac{m}{1+\left(\frac m{x_0}-1\right)e^{-kt}}$$</p><p>Check: at $t=0$ this is $x_0$, and for large $t$ it tends to $m$. While $x$ is small the rule is nearly $\frac{dx}{dt}=kx$, so early growth looks purely exponential. From early data alone you cannot see the ceiling, which has misled many forecasts of new markets. The S-shaped curve is also the logistic function used to turn scores into probabilities.</p>`],
[String.raw`<p><b>Harder.</b> Let $\tau=T-t$ be the time left and try $V(S,t)=e^{-r\tau}u(z,\tau)$ with $z=\ln S+\left(r-\frac12\sigma^2\right)\tau$. Show that the Black-Scholes equation turns into $u_\tau=\frac12\sigma^2u_{zz}$.</p>`,
 String.raw`<p>Compute each piece with the chain rule. For the stock: $\frac{\partial z}{\partial S}=\frac1S$, so $$V_S=e^{-r\tau}\frac{u_z}S,\qquad V_{SS}=e^{-r\tau}\,\frac{u_{zz}-u_z}{S^2}$$ The second line comes from the product rule: differentiating $\frac1S$ gives $-\frac1{S^2}$.</p><p>For time, $\frac{\partial\tau}{\partial t}=-1$. The function $u$ changes with $\tau$ directly and through $z$, and the factor $e^{-r\tau}$ changes as well: $$V_t=-V_\tau=e^{-r\tau}\Big(ru-u_\tau-\big(r-\tfrac12\sigma^2\big)u_z\Big)$$</p><p>Insert everything into the equation and divide by $e^{-r\tau}$. All powers of $S$ cancel: $$ru-u_\tau-\big(r-\tfrac12\sigma^2\big)u_z+\tfrac12\sigma^2(u_{zz}-u_z)+ru_z-ru=0$$</p><p>The terms $ru$ cancel. For $u_z$ the coefficients are $-r+\frac12\sigma^2-\frac12\sigma^2+r=0$. What remains is $u_\tau=\frac12\sigma^2u_{zz}$, the heat equation, with $\sigma^2$ measuring how fast the heat flows.</p><p>Each part of the disguise had a meaning. The factor $e^{-r\tau}$ is discounting. The logarithm is there because prices move by multiplication. The shift by $r-\frac12\sigma^2$ is the drift of the log price in a world where every asset earns $r$. And the solution of the heat equation as an average, $u=E[g(z+\sigma\sqrt\tau Z)]$, says: <b>an option price is a discounted average payoff</b>. You now know the destination of Part 6.</p>`]],
f:[['Exponential growth',String.raw`\frac{dx}{dt}=rx\;\Rightarrow\;x(t)=x_0e^{rt}`,'The only solution for a given start.'],
 ['Pull to a level',String.raw`\frac{dx}{dt}=-k(x-m)\;\Rightarrow\;x(t)=m+(x_0-m)e^{-kt}`,String.raw`Half of the gap closes every $\frac{\ln2}k$.`],
 ['Integrating factor',String.raw`\frac{dx}{dt}+kx=g(t)\;\Rightarrow\;x(t)=x_0e^{-kt}+\int_0^te^{-k(t-s)}g(s)\,ds`,'Every past input, faded by the time since it arrived.'],
 ['Euler’s method',String.raw`x_{n+1}=x_n+f(x_n,t_n)\,\Delta t`,String.raw`Total error proportional to $\Delta t$. For the pull to a level it needs $k\Delta t<2$.`],
 ['Heat equation',String.raw`u_t=\tfrac12u_{xx}\;\Rightarrow\;u(x,t)=E[g(x+\sqrt t\,Z)]`,String.raw`$g$ is the starting shape, $Z$ standard normal.`]],
read:[['openstax2','Chapter 4, Introduction to Differential Equations','Direction fields, Euler’s method, separable and first-order linear equations, the logistic curve.'],['strang','Section 6.3, Systems of Differential Equations','What happens with several unknowns: eigenvalues decide which directions grow and which fade.'],['shreve2','Chapter 4, Stochastic calculus, section 4.5','The Black-Scholes equation derived. Come back to it after the page on Itô’s lemma.']]});
