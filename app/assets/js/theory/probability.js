/* Theory for part 2, probability. Format explained in docs/AUTHORING.md. Inside String.raw a backslash is a backslash.
   Every number printed here is checked in tests/probability.test.mjs */
Object.assign(Q.lib,{
 ioannidis:{a:'Ioannidis',y:2005,t:'Why Most Published Research Findings Are False',p:'PLoS Medicine 2(8), e124',k:'paper',url:'https://doi.org/10.1371/journal.pmed.0020124',free:1},
 embrechts02:{a:'Embrechts, McNeil and Straumann',y:2002,t:'Correlation and Dependence in Risk Management: Properties and Pitfalls',p:'Risk Management: Value at Risk and Beyond, Cambridge University Press',k:'paper'},
 berry:{a:'Berry',y:1941,t:'The Accuracy of the Gaussian Approximation to the Sum of Independent Variates',p:'Transactions of the American Mathematical Society 49(1), 122–136',k:'paper'},
 gopi:{a:'Gopikrishnan, Plerou, Amaral, Meyer and Stanley',y:1999,t:'Scaling of the distribution of fluctuations of financial market indices',p:'Physical Review E 60(5), 5305–5316',k:'paper',url:'https://arxiv.org/abs/cond-mat/9905305',free:1},
 blattberg:{a:'Blattberg and Gonedes',y:1974,t:'A Comparison of the Stable and Student Distributions as Statistical Models for Stock Prices',p:'Journal of Business 47(2), 244–280',k:'paper'},
 clark73:{a:'Clark',y:1973,t:'A Subordinated Stochastic Process Model with Finite Variance for Speculative Prices',p:'Econometrica 41(1), 135–155',k:'paper'},
 hill75:{a:'Hill',y:1975,t:'A Simple General Approach to Inference About the Tail of a Distribution',p:'Annals of Statistics 3(5), 1163–1174',k:'paper'},
 clauset:{a:'Clauset, Shalizi and Newman',y:2009,t:'Power-Law Distributions in Empirical Data',p:'SIAM Review 51(4), 661–703',k:'paper',url:'https://arxiv.org/abs/0706.1062',free:1},
 levin:{a:'Levin, Peres and Wilmer',y:2009,t:'Markov Chains and Mixing Times',p:'American Mathematical Society',k:'book'}
});

Q.theory('counting-and-probability',{needs:['sums-and-limits','exponentials-and-logs'],
body:String.raw`
<h3>The question</h3>
<p>A price moves up or down once a day. After eight days, how likely is it that exactly five of them were up days? Nobody can say which days will be up. Yet the question has a precise answer, and the way to get it is to count.</p>
<p>That is the oldest idea in probability: list everything that can happen, count the cases you care about, and divide. To use it safely we need three things. We need words for “everything that can happen”, rules that any sensible probability must follow, and methods for counting sets that are far too large to list.</p>

<h3>Setting it up: outcomes and events</h3>
<div class="def"><p><b>Definition: sample space and event.</b> The <em>sample space</em> $\Omega$ is the set of all possible outcomes, chosen so that exactly one of them happens. An <em>event</em> $A$ is a set of outcomes, a part of $\Omega$. The event happens if the outcome that occurs is in the set.</p></div>
<p>For two days with moves U (up) and D (down), $\Omega=\{UU,UD,DU,DD\}$. The event “exactly one up day” is the set $\{UD,DU\}$. Because events are sets, everyday words translate into set operations.</p>
<table><tr><th>In words</th><th>In symbols</th><th>In the two-day example</th></tr>
<tr><td>$A$ or $B$, or both</td><td>$A\cup B$ (union)</td><td>first day up or second day up: $\{UU,UD,DU\}$</td></tr>
<tr><td>$A$ and $B$ together</td><td>$A\cap B$ (intersection)</td><td>both up: $\{UU\}$</td></tr>
<tr><td>not $A$</td><td>$A^c$ (complement)</td><td>not both up: $\{UD,DU,DD\}$</td></tr>
<tr><td>$A$ and $B$ cannot both happen</td><td>$A\cap B=\varnothing$ (disjoint)</td><td>$\{UU\}$ and $\{DD\}$</td></tr></table>

<h3>The three rules</h3>
<p>A probability gives every event a number. In 1933 Kolmogorov wrote down three rules, called axioms, that are enough to build the whole subject.</p>
<div class="def"><p><b>Definition: the axioms of probability.</b></p>
<ul><li>$P(A)\ge0$ for every event $A$.</li><li>$P(\Omega)=1$: something happens.</li><li>If $A_1,A_2,\dots$ are disjoint, then $P(A_1\cup A_2\cup\cdots)=P(A_1)+P(A_2)+\cdots$. Probabilities of events that exclude each other add.</li></ul></div>
<p>Think of one unit of sand spread over $\Omega$. The probability of $A$ is the amount of sand lying on $A$. There is never a negative amount, there is one unit in total, and the sand on two separate patches adds up. Everything else follows from this. Here are the three consequences used most often.</p>
<ol class="steps">
<li><p><b>The complement rule.</b> $A$ and $A^c$ are disjoint and together make $\Omega$, so rule 3 gives $P(A)+P(A^c)=P(\Omega)=1$. Hence $$P(A)=1-P(A^c)$$</p></li>
<li><p><b>Equally likely outcomes.</b> Suppose $\Omega$ has $N$ outcomes and symmetry gives us no reason to prefer one. Each must have the same probability $p$. They are disjoint, so $Np=1$ and $p=\frac1N$. An event with $|A|$ outcomes is a disjoint union of them, so $$P(A)=\frac{|A|}{|\Omega|}$$ This is the “count and divide” rule. It is a consequence of equal likelihood, and it is false without it.</p></li>
<li><p><b>Overlapping events.</b> Split $A\cup B$ into the part only in $A$, the part only in $B$ and the overlap. Adding $P(A)+P(B)$ counts the overlap twice, so subtract it once: $$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$</p></li>
</ol>

<h3>How to count without listing</h3>
<p><b>The multiplication rule of counting.</b> If a first choice has $a$ options and, whatever was chosen, a second choice has $b$ options, there are $ab$ combinations. Picture a table with $a$ rows and $b$ columns. Eight days with two moves each give $2\times2\times\cdots\times2=2^8=256$ sequences.</p>
<p><b>Orderings.</b> To line up $n$ different objects you have $n$ choices for the first place, $n-1$ for the second and so on down to 1. The number of orderings is $n!=n(n-1)\cdots2\cdot1$, read “$n$ factorial”. We set $0!=1$, because there is one way to arrange nothing.</p>
<p><b>Picking $k$ out of $n$ when the order matters.</b> Stop the same product after $k$ choices: $n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}$.</p>
<div class="thm"><p><b>Result: the binomial coefficient.</b> The number of ways to choose $k$ objects out of $n$ when the order does not matter is</p>
$$\binom nk=\frac{n!}{k!\,(n-k)!}$$</div>
<p>The proof is one idea: count the ordered picks in two ways. Directly, there are $\frac{n!}{(n-k)!}$. Alternatively, first choose the group of $k$ objects, in $\binom nk$ ways, then put that group in order, in $k!$ ways. That makes $\binom nk\,k!$. Both counts describe the same thing, so they are equal, and dividing by $k!$ gives the result. Whenever order should not matter but your count includes it, divide by the number of orders.</p>
<p>“Exactly five up days in eight” is such a choice: pick which five of the eight days are up. So $\binom85$ sequences fit.</p>

<h3>Why the picture above works</h3>
<p>On the chart every point shows the number of routes leading to it, and each number is the sum of the two before it. In symbols this is <b>Pascal’s rule</b>:</p>
$$\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$$
<p>The reason is the last day. If it was up, the first $n-1$ days contain $k-1$ ups. If it was down, they already contain all $k$. These two groups of sequences do not overlap and nothing is left out, so their sizes add. The {{binomial-tree}} page prices options on exactly this lattice.</p>
<p>The same coefficients appear when you multiply out a power, which explains their name:</p>
$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^kb^{n-k}$$
<p>Write the left side as $n$ brackets. Each term of the product takes either $a$ or $b$ from every bracket. The term $a^kb^{n-k}$ appears once for every way to choose which $k$ brackets supply the $a$, and that is $\binom nk$ times. Put $a=b=1$ and you get $\sum_k\binom nk=2^n$: the counts in the last column of the chart add up to all sequences.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>Five up days in eight.</b> These are the default settings of the chart.</p>
<p>All sequences: $2^8=256$. Sequences with exactly five ups: $$\binom85=\frac{8!}{5!\,3!}=\frac{8\cdot7\cdot6}{3\cdot2\cdot1}=\frac{336}{6}=56$$</p>
<p>If up and down are equally likely and the days do not influence each other, all 256 sequences are equally likely and the probability is $\frac{56}{256}=21.9\%$.</p>
<p>At least five ups means five, six, seven or eight. These cases exclude each other, so their counts add: $56+28+8+1=93$, and $\frac{93}{256}=36.3\%$.</p>
<p>At least one up day would need eight additions. The complement needs one: only the sequence of eight downs has no up day, so the probability is $1-\frac1{256}=99.6\%$.</p></div>

<h3>Many overlapping events: inclusion and exclusion</h3>
<p>For three events, adding the single probabilities counts pairs twice. Subtracting the pairs then removes the triple overlap one time too many, so it must be added back:</p>
$$P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C)$$
<p>The pattern continues for any number of events: add the singles, subtract the pairs, add the triples, and so on. To see that this always counts correctly, take one outcome that lies in exactly $m\ge1$ of the events. It is counted $\binom m1-\binom m2+\binom m3-\cdots$ times. The binomial theorem with $a=-1$ and $b=1$ says $0=(1-1)^m=1-\binom m1+\binom m2-\cdots$, so that alternating sum equals exactly 1. Every outcome in the union is counted once, as it should be.</p>
<p>Because the singles alone overcount, you always have the simple bound $P(A\cup B\cup\cdots)\le P(A)+P(B)+\cdots$. It is the simplest way to stay safe when you run many tests at once, the problem studied in {{backtest-overfitting}}.</p>

<h3>How it is used, and where it goes wrong</h3>
<p>Counting is the right tool whenever symmetry makes cases equally likely: fair coins, shuffled cards, random samples. In finance pure symmetry is rare, but the counts stay useful. When an up day has probability $p$ instead of $\frac12$, each sequence with $k$ ups has the same probability $p^k(1-p)^{n-k}$, and there are still $\binom nk$ of them. That is the binomial distribution of the {{distributions}} page.</p>
<div class="trap"><p><b>Common mistake.</b> Treating outcomes as equally likely because you can list them. For two coins the list “no heads, one head, two heads” has three entries, but their probabilities are $\frac14,\frac12,\frac14$. One head can happen in two ways. Always count at the level where symmetry holds, here the ordered sequences.</p></div>
<div class="trap"><p><b>Common mistake.</b> Adding probabilities of events that can happen together. If each of two bonds defaults with probability 60%, the chance that at least one defaults is certainly not 120%. The missing overlap must be subtracted.</p></div>
<p>If outcomes form a continuum, such as a point thrown at a line, no counting is possible and every single point has probability zero. Rule 3 still works, with lengths and areas in place of counts. That step is taken in {{random-variables}}.</p>`,
ex:[
[String.raw`<p>A fund holds 3 stocks chosen at random from a list of 10. How many different portfolios are possible? What is the probability that one particular stock, say number 7, is in the portfolio?</p>`,
 String.raw`<p>The order of buying does not matter, so the number of portfolios is $\binom{10}3=\frac{10\cdot9\cdot8}{3\cdot2\cdot1}=\frac{720}{6}=120$. The 720 is the number of ordered picks, and each portfolio appears in it $3!=6$ times.</p><p>Now count the portfolios that contain stock 7. It takes one place, and the other two places are filled from the remaining 9 stocks: $\binom92=\frac{9\cdot8}{2}=36$.</p><p>All portfolios are equally likely, so the probability is $\frac{36}{120}=0.3$.</p><p>The answer $\frac3{10}$ could have been found by symmetry. Three of ten stocks are chosen, and no stock is special, so each is chosen three times in ten. A short symmetry argument like this is a good check on a long count.</p>`],
[String.raw`<p>Five analysts independently pick one “stock of the year” from the same list of 20, each at random. What is the probability that at least two of them pick the same stock?</p>`,
 String.raw`<p>“At least two the same” covers many cases: one pair, two pairs, three of a kind and so on. The complement is a single simple case: all five picks differ. Use the complement rule.</p><p>There are $20^5=3{,}200{,}000$ equally likely lists of picks. For all different, the first analyst has 20 options, the second 19, then 18, 17 and 16: $20\cdot19\cdot18\cdot17\cdot16=1{,}860{,}480$ lists.</p><p>So $P(\text{all different})=\frac{1{,}860{,}480}{3{,}200{,}000}=0.5814$ and $P(\text{some match})=1-0.5814=41.9\%$.</p><p>Five people and twenty stocks sounds like plenty of room, yet a match is almost as likely as not. What matters is the number of <em>pairs</em>, and five people form $\binom52=10$ pairs, each with a chance of 1 in 20 to match. Agreement among analysts is weaker evidence than it looks.</p>`],
[String.raw`<p>A company has 1,024 fund managers. None has any skill: each beats the market in a given year with probability one half, independently of everything else. After ten years, what is the probability that at least one manager has beaten the market every single year?</p>`,
 String.raw`<p>One manager has $2^{10}=1{,}024$ equally likely ten-year records, and exactly one of them is perfect. So 1,023 records are imperfect.</p><p>Ask for the complement: nobody is perfect. Taking all managers together there are $1024^{1024}$ equally likely combinations of records, by the multiplication rule. In $1023^{1024}$ of them every manager has an imperfect record. Therefore $$P(\text{nobody})=\Big(\frac{1023}{1024}\Big)^{1024}=0.3677$$ and the probability of at least one perfect record is $1-0.3677=63.2\%$.</p><p>It is more likely than not that the company can advertise a manager with ten straight wins, although no skill exists anywhere. A record means little until you know how many people were trying. The number $0.3677$ is very close to $1/e=0.3679$, because $(1-\frac1n)^n\to e^{-1}$, a limit from {{exponentials-and-logs}}. This is the core of {{backtest-overfitting}}.</p>`],
[String.raw`<p>In poker a hand is 5 cards from 52. Find the probability of a full house (three cards of one value, two of another) and of exactly two pairs. Explain why one count uses $13\cdot12$ and the other uses $\binom{13}2$.</p>`,
 String.raw`<p>The number of hands is $\binom{52}5=2{,}598{,}960$, all equally likely after a good shuffle.</p><p><b>Full house.</b> Choose the value of the three: 13 ways. Choose the value of the two: 12 ways. Pick 3 of the 4 suits for the first, $\binom43=4$ ways, and 2 of 4 for the second, $\binom42=6$ ways. Total $13\cdot12\cdot4\cdot6=3{,}744$, a probability of $0.144\%$.</p><p><b>Two pairs.</b> Choose the two values that are paired: $\binom{13}2=78$ ways. Choose suits for each pair: $6\cdot6=36$. The fifth card must have one of the 11 other values, in any suit: 44 ways. Total $78\cdot36\cdot44=123{,}552$, a probability of $4.75\%$.</p><p><b>The difference.</b> In a full house the two values play different roles: three kings and two sevens is a different hand from three sevens and two kings, so order matters. In two pairs the roles are the same: kings and sevens is the same hand as sevens and kings. Using $13\cdot12$ there would count each hand twice. Asking “do the two choices have different jobs?” settles almost every counting problem of this type.</p>`],
[String.raw`<p><b>Harder.</b> Five traders hand in their phones, and the phones are given back in random order. What is the probability that nobody gets their own phone? What happens to the answer as the number of traders grows?</p>`,
 String.raw`<p>Let $A_i$ be the event that trader $i$ gets the right phone. We want the complement of $A_1\cup\dots\cup A_n$, and these events overlap, so use inclusion and exclusion.</p><p>All $n!$ orders are equally likely. If a particular group of $j$ traders gets the right phones, the other $n-j$ phones can be in any order, so that intersection has probability $\frac{(n-j)!}{n!}$. There are $\binom nj$ such groups. Their total contribution is $$\binom nj\frac{(n-j)!}{n!}=\frac{n!}{j!\,(n-j)!}\cdot\frac{(n-j)!}{n!}=\frac1{j!}$$ and $n$ has cancelled.</p><p>Inclusion and exclusion now gives $$P(\text{nobody})=1-\frac1{1!}+\frac1{2!}-\frac1{3!}+\cdots\pm\frac1{n!}$$</p><p>For $n=5$: $1-1+0.5-0.16667+0.04167-0.00833=0.36667$, which is 44 orders out of 120.</p><p>The sum is the beginning of the series $e^x=\sum\frac{x^j}{j!}$ at $x=-1$, so the probability tends to $e^{-1}=0.36788$. For ten traders the difference from the limit is already only two parts in a hundred million. Whether there are ten traders or ten million, the chance that nobody gets the right phone is about 37%. More people means more chances to match, but each chance is smaller, and the two effects balance.</p>`]],
f:[['Equally likely outcomes',String.raw`P(A)=\frac{|A|}{|\Omega|}`,String.raw`$|A|$ is the number of outcomes in $A$, $|\Omega|$ the number of all outcomes. Valid only if every outcome has the same probability.`],
 ['Complement and union',String.raw`P(A)=1-P(A^c),\qquad P(A\cup B)=P(A)+P(B)-P(A\cap B)`,'“At least one” questions are usually easiest through the complement “none”.'],
 ['Choosing k out of n',String.raw`\binom nk=\frac{n!}{k!\,(n-k)!}=\binom{n-1}{k-1}+\binom{n-1}k`,'Number of groups of $k$ objects from $n$, order ignored. With order there are $k!$ times as many.'],
 ['Binomial theorem',String.raw`(a+b)^n=\sum_{k=0}^n\binom nk a^kb^{n-k}`,'With $a=b=1$ it says that the coefficients of row $n$ add up to $2^n$.']],
read:[['blitzstein','Chapter 1, Probability and counting','Story proofs: every identity is explained by counting the same thing twice. The best place for more exercises.'],['grinstead','The chapters on discrete probability and combinatorics','Slower, with computer experiments. Good if counting still feels slippery.'],['mosteller','','Fifty short classic problems. Many need nothing beyond this page.']]});

Q.theory('conditional-probability',{needs:['counting-and-probability'],
body:String.raw`
<h3>The question</h3>
<p>You test trading ideas on past data. The test is decent: it recognises 80% of the ideas that truly work, and it is fooled by only 10% of the worthless ones. An idea passes. What is the chance that it truly works?</p>
<p>The tempting answer is something near 80%. With one real idea in twenty the correct answer is below 30%. The mistake comes from mixing up two questions that sound alike: “how often do real ideas pass?” and “how often are passes real?”. We need a way to update a probability when new information arrives, and to keep track of what is given and what is asked.</p>

<h3>Setting it up: shrinking the world</h3>
<p>Learning that $B$ happened removes every outcome in which $B$ did not happen. What remains is a smaller world. Inside it, $A$ happens on the outcomes that are in both, $A\cap B$. The relative weights of the surviving outcomes have not changed, but they no longer add up to 1. Dividing by $P(B)$ repairs that.</p>
<div class="def"><p><b>Definition: conditional probability.</b> If $P(B)>0$, the probability of $A$ given $B$ is</p>
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$</div>
<p>On the chart, press “Only those that passed”. The 1,000 squares become 135. Of these, 40 are amber, and $\frac{40}{135}=29.6\%$. That is the whole definition in one picture.</p>
<p>For a fixed $B$ the numbers $P(\cdot\mid B)$ obey the three axioms, so every rule you know still works inside the smaller world. For example $P(A^c\mid B)=1-P(A\mid B)$.</p>
<p>Multiplying the definition by $P(B)$ gives the <b>multiplication rule</b>, the way to build up a chain of events one step at a time:</p>
$$P(A\cap B)=P(B)\,P(A\mid B),\qquad P(A\cap B\cap C)=P(A)\,P(B\mid A)\,P(C\mid A\cap B)$$

<h3>Two results that do most of the work</h3>
<div class="thm"><p><b>Result: total probability.</b> If $B_1,\dots,B_n$ are disjoint and together cover everything, then</p>
$$P(A)=\sum_{i=1}^nP(A\mid B_i)\,P(B_i)$$</div>
<p>Proof: the pieces $A\cap B_1,\dots,A\cap B_n$ are disjoint and together make $A$, so their probabilities add. By the multiplication rule each piece equals $P(A\mid B_i)P(B_i)$. In words: split the problem into cases, solve each case, and average the answers with the weights of the cases.</p>
<div class="thm"><p><b>Result: Bayes’ rule.</b></p>
$$P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}=\frac{P(B\mid A)\,P(A)}{P(B\mid A)\,P(A)+P(B\mid A^c)\,P(A^c)}$$</div>
<ol class="steps">
<li><p><b>Write the overlap in two ways.</b> The multiplication rule can start from either event: $P(A\cap B)=P(A\mid B)P(B)$ and $P(A\cap B)=P(B\mid A)P(A)$.</p></li>
<li><p><b>Set them equal and divide by $P(B)$.</b> This gives the first form. It is allowed because $P(B)>0$.</p></li>
<li><p><b>Expand the denominator.</b> Use total probability with the two cases $A$ and $A^c$.</p></li>
</ol>
<p>Bayes’ rule turns a conditional probability round. The quantity we know, how the test behaves for real ideas, becomes the quantity we want, how likely a passed idea is to be real. The price of turning it round is that you must supply $P(A)$, the <b>base rate</b>.</p>
<p>There is a second form that is easier to use in your head. Write Bayes’ rule for $A$ and for $A^c$ and divide one by the other. The denominator $P(B)$ cancels:</p>
$$\underbrace{\frac{P(A\mid B)}{P(A^c\mid B)}}_{\text{odds after}}=\underbrace{\frac{P(A)}{P(A^c)}}_{\text{odds before}}\times\underbrace{\frac{P(B\mid A)}{P(B\mid A^c)}}_{\text{strength of evidence}}$$
<p>Evidence multiplies the odds. Its strength is how much more often you would see it if $A$ were true than if it were false.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>The passed idea.</b> The default settings of the chart: $P(\text{works})=0.05$, $P(\text{pass}\mid\text{works})=0.8$, $P(\text{pass}\mid\text{worthless})=0.1$.</p>
<p>Total probability gives the share of ideas that pass: $0.05\times0.8+0.95\times0.1=0.04+0.095=0.135$.</p>
<p>Bayes’ rule: $P(\text{works}\mid\text{pass})=\frac{0.04}{0.135}=29.6\%$.</p>
<p>The same with odds: before the test the odds are 1 to 19. A pass is worth a factor $\frac{0.8}{0.1}=8$. After the test the odds are 8 to 19, and $\frac8{8+19}=29.6\%$.</p>
<p>Suppose the idea also passes a second test of the same quality, on fresh data that is independent of the first. Multiply again: odds of 64 to 19, or $\frac{64}{83}=77.1\%$. Independent evidence compounds quickly. That is why testing on new data is worth so much more than polishing the first test.</p></div>
<p>Ignoring the base rate is called the <b>base-rate fallacy</b>. When real ideas are rare, the false alarms come from a much larger crowd: 10% of 950 is more than 80% of 50.</p>

<h3>Independence</h3>
<div class="def"><p><b>Definition: independent events.</b> $A$ and $B$ are independent if $P(A\cap B)=P(A)\,P(B)$. When $P(B)>0$ this is the same as $P(A\mid B)=P(A)$: learning $B$ does not change the probability of $A$.</p></div>
<p>For several events we ask for the product rule to hold for <em>every</em> sub-collection. Pairs alone are not enough. Toss two fair coins, and let $A$ be “first is heads”, $B$ “second is heads” and $C$ “the two are equal”. Every pair is independent, but $A$ and $B$ together settle $C$ completely.</p>
<div class="trap"><p><b>Common mistake.</b> Confusing independent with mutually exclusive. They are nearly opposites. If $A$ and $B$ exclude each other, learning that $B$ happened drops the probability of $A$ to zero, which is as dependent as events can be. Two events that both have positive probability can never be independent and mutually exclusive at the same time.</p></div>

<h3>Conditional expectation</h3>
<p>The same idea works for numbers. Let $X$ be a random quantity, such as tomorrow’s profit, that takes values $x$ with probabilities $P(X=x)$. Its <b>expectation</b> is the probability-weighted average $E[X]=\sum_xx\,P(X=x)$, studied fully in {{random-variables}}. If we learn that another quantity $Y$ has the value $y$, we take the average with the updated probabilities:</p>
$$E[X\mid Y=y]=\sum_xx\,P(X=x\mid Y=y)$$
<p>This is one number for each $y$. Before we know $Y$, the result is itself uncertain, and we write $E[X\mid Y]$ for that random quantity. It is the best forecast of $X$ that uses only $Y$.</p>
<div class="thm"><p><b>Result: the tower property.</b> The average of the conditional averages is the overall average:</p>
$$E\big[E[X\mid Y]\big]=E[X]$$</div>
<ol class="steps">
<li><p><b>Write out the outer average.</b> $E[X\mid Y]$ takes the value $E[X\mid Y=y]$ with probability $P(Y=y)$, so $$E\big[E[X\mid Y]\big]=\sum_yP(Y=y)\sum_xx\,P(X=x\mid Y=y)$$</p></li>
<li><p><b>Use the multiplication rule.</b> $P(Y=y)\,P(X=x\mid Y=y)=P(X=x,\,Y=y)$.</p></li>
<li><p><b>Swap the sums.</b> We get $\sum_xx\sum_yP(X=x,\,Y=y)$. Swapping is allowed whenever the average of $|X|$ is finite.</p></li>
<li><p><b>Add over $y$.</b> By total probability the inner sum is $P(X=x)$, and what remains is $\sum_xx\,P(X=x)=E[X]$.</p></li>
</ol>
<p>In plain words: today’s forecast must equal the average of the forecasts you will make tomorrow. If you already knew that tomorrow’s forecast would be higher on average, you should raise today’s. The {{martingales}} page is built on this sentence.</p>
<p>Two companions are used all the time.</p>
<ul><li><b>More information, then less.</b> $E\big[E[X\mid Y,Z]\,\big|\,Y\big]=E[X\mid Y]$. This is the tower property applied inside the world where $Y=y$ is already known.</li>
<li><b>Taking out what is known.</b> $E[h(Y)\,X\mid Y]=h(Y)\,E[X\mid Y]$. Once $Y$ is given, $h(Y)$ is an ordinary number and can be moved in front of the average.</li></ul>
<p>They also show in what sense $E[X\mid Y]$ is the <b>best forecast</b>. Take any other forecast $h(Y)$ and split its error into $X-E[X\mid Y]$ and $D=E[X\mid Y]-h(Y)$. In the average of the squared error the cross term is $2E\big[D\,(X-E[X\mid Y])\big]$. Given $Y$, the factor $D$ is a constant and $X-E[X\mid Y]$ averages to zero, so the cross term vanishes. What is left is the squared error of $E[X\mid Y]$ plus $E[D^2]\ge0$. No other forecast can do better.</p>

<h3>Where uncertainty comes from: total variance</h3>
<p>The variance of $X$ is its average squared distance from the mean, $\operatorname{Var}(X)=E[(X-E[X])^2]=E[X^2]-E[X]^2$.</p>
<div class="thm"><p><b>Result: the law of total variance.</b></p>
$$\operatorname{Var}(X)=E\big[\operatorname{Var}(X\mid Y)\big]+\operatorname{Var}\big(E[X\mid Y]\big)$$</div>
<p>Proof. Inside the world $Y=y$ we have $E[X^2\mid Y]=\operatorname{Var}(X\mid Y)+E[X\mid Y]^2$. Average both sides. By the tower property the left side becomes $E[X^2]$, so $E[X^2]=E[\operatorname{Var}(X\mid Y)]+E\big[E[X\mid Y]^2\big]$. Now subtract $E[X]^2$ from both sides. The left becomes $\operatorname{Var}(X)$. On the right, write $E[X]^2$ as $\big(E[E[X\mid Y]]\big)^2$, again by the tower property. Then the mean of the square of $E[X\mid Y]$ minus the square of its mean is exactly its variance.</p>
<p>The first term is the average uncertainty that remains after learning $Y$. The second is the uncertainty that $Y$ itself resolves. If calm days have a volatility of 0.5% and make up 80% of all days, stormy days have 2%, and both have mean zero, the total variance is $0.8\times0.25+0.2\times4=1$. That is an overall volatility of 1%, a level seen on neither kind of day.</p>

<h3>How it is used, and where it goes wrong</h3>
<p>Every filter, credit score and default model is conditional probability at work. Three habits keep it honest. Write down what is given and what is asked before calculating. Ask for the base rate. And use counts of 1,000 people or ideas when a formula feels confusing, because counts are harder to misread.</p>
<div class="trap"><p><b>Common mistake.</b> Reading a p-value of 1% as “a 1% chance that the idea is worthless”. A p-value is the probability of such data <em>given</em> that nothing is there. Turning it round needs Bayes’ rule and a base rate. Ioannidis used this arithmetic to argue that many published findings must be false.</p></div>
<div class="trap"><p><b>Common mistake.</b> Multiplying evidence that is not independent. Ten backtests on the same ten years of data are nearly one test. Treating them as ten multiplies the odds by the same fact again and again.</p></div>`,
ex:[
[String.raw`<p>A loan book has 70% of its loans rated A, 25% rated B and 5% rated C. Within a year 1% of the A loans, 4% of the B loans and 20% of the C loans default. What share of the book defaults? If a loan has just defaulted, what is the probability that it was rated C?</p>`,
 String.raw`<p>The three ratings are disjoint and cover the book, so split by rating and use total probability: $$0.70\times0.01+0.25\times0.04+0.05\times0.20=0.007+0.010+0.010=0.027$$ So 2.7% of the loans default.</p><p>For the second question the default is given and the rating is asked, so turn round with Bayes: $P(C\mid\text{default})=\frac{0.05\times0.20}{0.027}=\frac{0.010}{0.027}=37.0\%$.</p><p>C loans are only 5% of the book but more than a third of the defaults. The A loans, by far the safest, still cause $\frac{0.007}{0.027}=25.9\%$ of defaults, because there are so many of them. Risk per loan and share of the total risk are different questions.</p>`],
[String.raw`<p>In calm markets trader A wins 9 of 10 trades and trader B wins 85 of 100. In stormy markets A wins 40 of 100 and B wins 3 of 10. Who is better in each kind of market? Who has the better overall record? How can both statements be true?</p>`,
 String.raw`<p>Calm: A wins 90%, B wins 85%. Stormy: A wins 40%, B wins 30%. A is better in both kinds of market.</p><p>Overall: A wins $\frac{9+40}{110}=44.5\%$, B wins $\frac{85+3}{110}=80\%$. B looks almost twice as good.</p><p>Total probability explains it. The overall rate is an average of the two conditional rates, weighted by how often each market occurs <em>for that trader</em>. For A: $\frac{10}{110}\times0.9+\frac{100}{110}\times0.4=0.445$. For B: $\frac{100}{110}\times0.85+\frac{10}{110}\times0.3=0.8$. B traded mostly on easy days and A mostly on hard days. The overall numbers compare the days, not the traders.</p><p>This reversal is called Simpson’s paradox. The lesson for reading track records: compare people under the same conditions, or the mix of conditions will decide the result.</p>`],
[String.raw`<p>Two events have $P(A)=0.3$ and $P(B)=0.5$. Find $P(A\cup B)$ if they are (a) mutually exclusive, (b) independent, (c) such that $A$ can only happen when $B$ does. In which case does learning that $B$ happened raise the probability of $A$?</p>`,
 String.raw`<p>In every case $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, so only the overlap changes.</p><p>(a) Mutually exclusive: the overlap is empty, so the union has probability $0.8$. Given $B$, the probability of $A$ falls from $0.3$ to $0$.</p><p>(b) Independent: the overlap is $0.3\times0.5=0.15$ and the union is $0.65$. Given $B$, the probability of $A$ stays at $\frac{0.15}{0.5}=0.3$.</p><p>(c) $A$ lies inside $B$: the overlap is all of $A$, so $0.3$, and the union is $0.5$. Given $B$, the probability of $A$ rises to $\frac{0.3}{0.5}=0.6$.</p><p>The same two probabilities allow three completely different relationships. Knowing how likely each event is on its own says nothing about how they behave together. For portfolios of loans that missing piece is the whole problem, as {{credit-risk}} shows.</p>`],
[String.raw`<p><b>Harder.</b> A strategy makes a random number $N$ of trades per day. Each trade has mean profit $m$ and variance $s^2$, and trades are independent of each other and of $N$. Show that the daily profit $S$ has $E[S]=m\,E[N]$ and $\operatorname{Var}(S)=s^2E[N]+m^2\operatorname{Var}(N)$. Evaluate for $m=5$, $s=30$ and an average of 20 trades, first when $N$ is always 20 and then when $\operatorname{Var}(N)=20$.</p>`,
 String.raw`<p>The difficulty is that the number of terms in the sum is random. So condition on $N$, which turns it into an ordinary sum.</p><p><b>Mean.</b> Given $N=n$ there are $n$ trades with mean $m$ each, so $E[S\mid N=n]=nm$, which means $E[S\mid N]=mN$. The tower property gives $E[S]=E[mN]=m\,E[N]$.</p><p><b>Variance.</b> Given $N=n$ the trades are independent, and variances of independent quantities add (proved on the next page), so $\operatorname{Var}(S\mid N)=s^2N$. Now use the law of total variance: $$\operatorname{Var}(S)=E[s^2N]+\operatorname{Var}(mN)=s^2E[N]+m^2\operatorname{Var}(N)$$ The constant $m$ leaves the variance squared.</p><p><b>Numbers.</b> The mean is $5\times20=100$ in both cases. With $N$ fixed the variance is $900\times20=18{,}000$, a standard deviation of $134.2$. With $\operatorname{Var}(N)=20$ it is $18{,}000+25\times20=18{,}500$, a standard deviation of $136.0$.</p><p>The random number of trades hardly matters here, because the profit per trade is small compared with its spread. If $m$ were as large as $s$, the second term would be as large as the first. The same formula gives the variance of an insurance portfolio and of the jumps in {{jump-diffusion}}.</p>`]],
f:[['Conditional probability',String.raw`P(A\mid B)=\frac{P(A\cap B)}{P(B)}`,'Keep only the outcomes where $B$ happened, then rescale so that they add up to 1.'],
 ['Bayes’ rule',String.raw`P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B\mid A)P(A)+P(B\mid A^c)P(A^c)}`,String.raw`$P(A)$ is the base rate. In odds form: odds after = odds before $\times\frac{P(B\mid A)}{P(B\mid A^c)}$.`],
 ['Total probability',String.raw`P(A)=\sum_iP(A\mid B_i)P(B_i)`,'The cases $B_i$ exclude each other and cover everything.'],
 ['Tower property',String.raw`E\big[E[X\mid Y]\big]=E[X],\qquad E\big[E[X\mid Y,Z]\,\big|\,Y\big]=E[X\mid Y]`,'Forecasting a future forecast gives today’s forecast.'],
 ['Total variance',String.raw`\operatorname{Var}(X)=E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(E[X\mid Y])`,'What stays uncertain after learning $Y$, plus what learning $Y$ resolves.']],
read:[['blitzstein','Chapters 2 and 9, Conditional probability and Conditional expectation','Chapter 9 gives the geometric picture of the best forecast as a projection.'],['ioannidis','','The argument of this page applied to medical research, with the base rate as the main character.'],['shreve1','The chapter on probability theory on coin toss space','The tower property and “taking out what is known” in the setting where option pricing uses them.']]});

Q.theory('random-variables',{needs:['sums-and-limits','integrals','counting-and-probability','conditional-probability'],
body:String.raw`
<h3>The question</h3>
<p>Someone offers you a bet: lose 20% with probability 30%, stay level with probability 20%, or gain 30% with probability 50%. Is it a good bet? How risky is it? And if you were paid some function of the result, such as only the gains, what would that be worth?</p>
<p>All three questions replace a whole list of possible results by a few numbers. This page builds those numbers, proves the rules for working with them, and shows the one mistake that costs people the most: treating the average of a function as the function of the average.</p>

<h3>Setting it up</h3>
<div class="def"><p><b>Definition: random variable.</b> A random variable $X$ is a rule that attaches a number to every outcome $\omega$ in the sample space $\Omega$. The outcome is random, so the number is too.</p></div>
<p>Capital letters are used for the random quantity, small letters for a particular value. “$X=x$” is the event that the number turns out to be $x$.</p>
<p>A <b>discrete</b> variable takes separate values that can be listed, like the number of defaults. It is described by its <b>mass function</b> $p(x)=P(X=x)$, whose values are at least 0 and add up to 1.</p>
<p>A <b>continuous</b> variable can take any value in an interval, like a return. Probability is then spread out smoothly, like sand along a line, and described by a <b>density</b> $f$. The probability of an interval is the area under $f$ over it:</p>
$$P(a\le X\le b)=\int_a^bf(x)\,dx,\qquad f\ge0,\qquad \int_{-\infty}^{\infty}f(x)\,dx=1$$
<p>A single exact value has an interval of width zero, hence area zero: $P(X=x)=0$. The density itself is not a probability, and it can be larger than 1. A variable spread evenly over an interval of length $0.1$ has density 10 there.</p>
<p>One object covers both cases, the <b>distribution function</b> $F(x)=P(X\le x)$. It climbs from 0 to 1. For a discrete variable it jumps by $p(x)$ at each value, and for a continuous one its slope is the density, $F'(x)=f(x)$, by the fundamental theorem of calculus in {{integrals}}.</p>

<h3>Expectation: the balance point</h3>
<div class="def"><p><b>Definition: expectation.</b> The expectation or mean of $X$ is the average of its values, weighted by probability:</p>
$$E[X]=\sum_xx\,p(x)\qquad\text{or}\qquad E[X]=\int_{-\infty}^{\infty}x\,f(x)\,dx$$</div>
<p>The formulas say the same thing in two languages: the density version is what the sum becomes when the values are packed ever closer together. Proofs below are written with sums, and the same steps hold for integrals.</p>
<p>Place the probabilities as weights on a plank, as on the first chart. The plank balances at the point $c$ where the turning forces on the left and right cancel, $\sum_x(x-c)\,p(x)=0$. Since the weights add up to 1, this gives $c=\sum_xx\,p(x)=E[X]$. The mean is the balance point, and it need not be a possible value.</p>
<p><b>Expectation of a function.</b> If you are paid $g(X)$, you do not need the distribution of $g(X)$. Average the payments directly:</p>
$$E[g(X)]=\sum_xg(x)\,p(x)$$
<p>This is true because the outcomes that share the same $x$ also share the same payment $g(x)$. Grouping outcomes by $x$, or by the value of $g(x)$, adds the same products in a different order.</p>

<h3>Linearity: the most useful rule in probability</h3>
<div class="thm"><p><b>Result: linearity.</b> For any random variables $X$ and $Y$ with finite means, and any constants $a,b,c$,</p>
$$E[aX+bY+c]=a\,E[X]+b\,E[Y]+c$$
<p>Independence is not needed.</p></div>
<p>Proof. Go back to single outcomes. Grouping by outcome instead of by value, $E[X]=\sum_\omega X(\omega)P(\omega)$. The variable $aX+bY+c$ takes the value $aX(\omega)+bY(\omega)+c$ at $\omega$, so</p>
$$E[aX+bY+c]=\sum_\omega\big(aX(\omega)+bY(\omega)+c\big)P(\omega)=a\sum_\omega X(\omega)P(\omega)+b\sum_\omega Y(\omega)P(\omega)+c\sum_\omega P(\omega)$$
<p>The last sum is 1. Nothing was assumed about how $X$ and $Y$ are related, because each outcome was treated on its own. So the expected return of a portfolio is always the weighted average of the expected returns, whatever the correlations.</p>
<p>A trick that follows from it: let $\mathbf 1_A$ be the <b>indicator</b> of an event, equal to 1 if $A$ happens and 0 otherwise. Its mean is $1\cdot P(A)+0\cdot P(A^c)=P(A)$. Any count is a sum of indicators, so expected counts can be found by adding probabilities. Exercise 2 shows how powerful that is.</p>
<p><b>Products need independence.</b> $X$ and $Y$ are independent if $P(X=x,Y=y)=P(X=x)P(Y=y)$ for all values. Then the double sum factorises: $$E[XY]=\sum_x\sum_yxy\,P(X=x)P(Y=y)=\Big(\sum_xx\,P(X=x)\Big)\Big(\sum_yy\,P(Y=y)\Big)=E[X]\,E[Y]$$</p>

<h3>Variance: the size of the surprise</h3>
<div class="def"><p><b>Definition: variance and standard deviation.</b> With $\mu=E[X]$,</p>
$$\operatorname{Var}(X)=E\big[(X-\mu)^2\big],\qquad \sigma=\sqrt{\operatorname{Var}(X)}$$</div>
<p>Why square? The plain deviation $X-\mu$ always averages to zero, because left and right cancel at the balance point. Squaring removes the sign, punishes large misses more, and leads to simple algebra. The square root brings the result back to the original units.</p>
<ol class="steps">
<li><p><b>A shortcut.</b> Multiply out the square and use linearity, remembering that $\mu$ is a constant: $$\operatorname{Var}(X)=E[X^2]-2\mu E[X]+\mu^2=E[X^2]-\mu^2$$</p></li>
<li><p><b>Shifting and scaling.</b> $aX+b$ has mean $a\mu+b$, so its deviation is $a(X-\mu)$. Hence $$\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$$ Adding a constant changes nothing. Doubling a position doubles the standard deviation and multiplies the variance by four.</p></li>
<li><p><b>Sums.</b> Let $Y$ have mean $\nu$. The deviation of $X+Y$ is $(X-\mu)+(Y-\nu)$. Square it and take expectations: $$\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\,E\big[(X-\mu)(Y-\nu)\big]$$ The last average is the <b>covariance</b> of $X$ and $Y$, the subject of {{joint-and-correlation}}.</p></li>
<li><p><b>Independent sums.</b> If $X$ and $Y$ are independent, so are their deviations. The product rule splits the covariance into $E[X-\mu]\,E[Y-\nu]=0\cdot0=0$, so <b>variances add</b>. For $n$ independent copies, $\operatorname{Var}(X_1+\dots+X_n)=n\sigma^2$, and the standard deviation grows only like $\sigma\sqrt n$.</p></li>
</ol>
<p>That last line is behind the square root of time for volatility, the error of a sample mean, and the benefit of diversification.</p>

<h3>Jensen’s inequality: bending changes the average</h3>
<p>A function is <b>convex</b> if it curves upward, so that it never dips below any of its tangent lines. $x^2$, $e^x$ and the call payoff $\max(x-K,0)$ are convex. A function that curves downward, like $\ln x$, is <b>concave</b>. (At a corner, as in the call payoff, any line that touches the corner and stays below the graph serves as tangent.)</p>
<div class="thm"><p><b>Result: Jensen’s inequality.</b> If $g$ is convex and the means exist, then $E[g(X)]\ge g(E[X])$. If $g$ is concave the inequality is reversed.</p></div>
<ol class="steps">
<li><p><b>Draw the tangent at the mean.</b> It is the line $g(\mu)+m(x-\mu)$, where $m$ is its slope.</p></li>
<li><p><b>Use convexity.</b> The graph lies on or above this line everywhere: $g(x)\ge g(\mu)+m(x-\mu)$ for every $x$.</p></li>
<li><p><b>Take expectations.</b> An inequality that holds for every outcome survives averaging: $$E[g(X)]\ge g(\mu)+m\,E[X-\mu]=g(\mu)$$ because the average deviation is zero.</p></li>
<li><p><b>Concave case.</b> Apply the result to $-g$, which is convex.</p></li>
</ol>
<p>The picture on the second chart says the same. The average of points on a curve that bends up lies inside the region above the curve. With small spread the gap is about $\frac12g''(\mu)\sigma^2$, from a second-order {{taylor-series|Taylor expansion}}: curvature times variance. That one product is the time value of an option, the volatility drag of {{geometric-brownian-motion}} and the convexity of a bond.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>The bet at the top.</b> These are the default settings of the chart.</p>
<p>Mean: $E[X]=0.3(-0.20)+0.2(0)+0.5(0.30)=-0.06+0.15=0.09$.</p>
<p>Mean square: $E[X^2]=0.3(0.04)+0.5(0.09)=0.012+0.045=0.057$. Variance: $0.057-0.09^2=0.0489$. Standard deviation: $\sqrt{0.0489}=22.1\%$.</p>
<p>Now a payment of $\max(X,0)$, only the gains. Its average is $0.5\times0.30=0.15$. The payment at the average result is $\max(0.09,0)=0.09$. The gap of $0.06$ is what the right to walk away from losses is worth here. It comes entirely from the losing case: $0.3\times0.20=0.06$.</p></div>

<h3>How far can it stray? Two bounds for any shape</h3>
<p><b>Markov’s inequality.</b> If $X\ge0$ and $a>0$ then $P(X\ge a)\le\frac{E[X]}{a}$. Proof: $X\ge a\,\mathbf 1_{\{X\ge a\}}$ in every outcome, since the right side is either $a$ or 0. Take expectations and divide by $a$.</p>
<p><b>Chebyshev’s inequality.</b> Apply Markov to the non-negative variable $(X-\mu)^2$ with $a=k^2\sigma^2$:</p>
$$P\big(|X-\mu|\ge k\sigma\big)\le\frac1{k^2}$$
<p>At most 25% of the probability can lie two or more standard deviations out, and at most 11.1% three or more, for <em>any</em> distribution with a variance. For the normal the true figures are 4.6% and 0.27%. The bound is weak because it promises something for every shape, including the worst one.</p>

<h3>The moment generating function, briefly</h3>
<p>Define $M_X(t)=E[e^{tX}]$. Expanding $e^{tX}=1+tX+\frac{t^2X^2}2+\cdots$ and averaging shows that it stores all the moments: $M_X'(0)=E[X]$ and $M_X''(0)=E[X^2]$. Two properties make it valuable. For independent variables $M_{X+Y}(t)=E[e^{tX}e^{tY}]=M_X(t)\,M_Y(t)$, so adding variables becomes multiplying functions. And if $M_X$ is finite near $t=0$, it determines the distribution completely. (The proof of that needs more analysis than this book uses.) Both are put to work in {{distributions}} and {{central-limit-theorem}}.</p>

<h3>Where it goes wrong</h3>
<div class="trap"><p><b>Common mistake.</b> Swapping the average and the function. $E[1/X]$ is not $1/E[X]$, $E[\ln X]$ is not $\ln E[X]$, and the value of an option at the average price is not the average value of the option. Jensen tells you which side is larger.</p></div>
<div class="trap"><p><b>Common mistake.</b> Adding standard deviations. Two independent bets with a risk of 10 each have a combined risk of $\sqrt{100+100}=14.1$, not 20. Only variances add, and only when the covariance is zero.</p></div>
<p>Finally, a mean may fail to exist. If large values are likely enough, the sum or integral of $|x|$ grows without limit. The Cauchy distribution in {{law-of-large-numbers}} is the standard example, and {{fat-tails}} shows why this matters for markets.</p>`,
ex:[
[String.raw`<p>A bond pays 105 with probability 95% and 40 with probability 5%. Find the mean and standard deviation of the payment. You buy 10 such bonds from the same issuer, or one bond each from 10 independent issuers. Compare the standard deviations of the total.</p>`,
 String.raw`<p>Mean: $0.95\times105+0.05\times40=99.75+2=101.75$.</p><p>Variance by the shortcut: $E[X^2]=0.95\times11025+0.05\times1600=10473.75+80=10553.75$, minus $101.75^2=10353.06$, gives $200.69$. The standard deviation is $14.17$.</p><p><b>One issuer.</b> All ten bonds default together, so the total is $10X$. By the scaling rule its standard deviation is $10\times14.17=141.7$.</p><p><b>Ten independent issuers.</b> The total is a sum of ten independent variables, so variances add: $10\times200.69=2006.9$, a standard deviation of $44.8$.</p><p>The mean total is $1{,}017.5$ in both cases, by linearity. The risk differs by a factor of $\sqrt{10}=3.16$. Ten times the same bet is very different from ten bets.</p>`],
[String.raw`<p>In the phone experiment of {{counting-and-probability}}, $n$ traders get their phones back in random order. What is the expected number of traders who get their own phone? Does it matter how many traders there are?</p>`,
 String.raw`<p>Finding the full distribution of the number of matches is hard work. Linearity avoids it.</p><p>Let $I_i$ be the indicator that trader $i$ gets the right phone. By symmetry each of the $n$ phones is equally likely to reach trader $i$, so $E[I_i]=\frac1n$.</p><p>The number of matches is $I_1+\dots+I_n$. These indicators are <em>not</em> independent (if $n-1$ traders have the right phone, so has the last), but linearity does not care: $$E[I_1+\dots+I_n]=n\times\frac1n=1$$</p><p>The expected number is exactly 1, for three traders or three million. More people means more chances, each proportionally smaller. Whenever a question asks for an expected count, write the count as a sum of indicators before trying anything else.</p>`],
[String.raw`<p>Each year a stock gains 50% or loses 40% with equal probability. Find its expected yearly return. Then find the expected yearly <em>logarithmic</em> growth and say what happens to a typical long-term holder. Which result on this page explains the difference?</p>`,
 String.raw`<p>The expected return is $\frac12(0.50)+\frac12(-0.40)=+5\%$ per year. On average the stock makes money.</p><p>The log growth is $\ln1.5=0.4055$ or $\ln0.6=-0.5108$, with mean $\frac12(0.4055-0.5108)=-0.0527$ per year.</p><p>After many years, half of them good and half bad, the money has been multiplied by $1.5\times0.6=0.9$ for every pair of years, or $\sqrt{0.9}=0.949$ per year. The typical holder loses about 5% a year, although the average return is plus 5%.</p><p>Jensen explains it. The logarithm is concave, so $E[\ln(1+R)]\le\ln(1+E[R])$: here $-0.0527$ against $\ln1.05=+0.0488$. The average of 5% is real, but it is carried by a few holders with many good years, while most people lose. {{kelly-criterion}} turns this into a rule for bet size: holding only part of your money in this stock would give positive growth.</p>`],
[String.raw`<p>Show that for any constant $c$, $E[(X-c)^2]=\operatorname{Var}(X)+(\mu-c)^2$. What does this say about the best single-number forecast of $X$?</p>`,
 String.raw`<p>Split the error at the mean: $X-c=(X-\mu)+(\mu-c)$. The second part is a constant.</p><p>Square and take expectations: $$E[(X-c)^2]=E[(X-\mu)^2]+2(\mu-c)E[X-\mu]+(\mu-c)^2$$ The middle term vanishes because $E[X-\mu]=0$. What remains is $\operatorname{Var}(X)+(\mu-c)^2$.</p><p>The first term does not depend on $c$, and the second is smallest, namely zero, at $c=\mu$. So the mean is the best forecast if errors are punished by their square, and the variance is the error you cannot avoid.</p><p>The same split, error equals unavoidable noise plus squared bias, returns in {{bias-variance}}. If errors were punished by their absolute size instead, the best forecast would be the median. The “right” forecast depends on how mistakes hurt you.</p>`],
[String.raw`<p><b>Harder.</b> Chebyshev’s bound looks wasteful. Show that it cannot be improved: for any $k\ge1$ construct a variable with mean 0 and standard deviation $\sigma$ for which $P(|X|\ge k\sigma)$ equals exactly $\frac1{k^2}$. What does such a variable look like for $k=5$, and what does it teach about risk?</p>`,
 String.raw`<p>In the proof, information is lost at $X^2\ge a\,\mathbf 1_{\{X^2\ge a\}}$ with $a=k^2\sigma^2$. The bound is exact only if this is an equality in every outcome: $X^2$ must be either 0 or exactly $k^2\sigma^2$. So try three values: $$P(X=k\sigma)=P(X=-k\sigma)=\frac1{2k^2},\qquad P(X=0)=1-\frac1{k^2}$$</p><p>The probabilities are valid because $k\ge1$. The mean is 0 by symmetry. The variance is $2\times\frac1{2k^2}\times k^2\sigma^2=\sigma^2$, as required. And $P(|X|\ge k\sigma)=\frac1{k^2}$, which meets the bound.</p><p>For $k=5$ the variable is zero 96% of the time and jumps five standard deviations up or down in the other 4%. A normal variable does that with probability $5.7\times10^{-7}$, about 70,000 times less often.</p><p>Both variables have the same mean and the same standard deviation. Volatility alone therefore says very little about extreme losses. A strategy that sits still for months and then jumps can report the same volatility as a gentle one.</p>`]],
f:[['Expectation',String.raw`E[X]=\sum_xx\,p(x)=\int x\,f(x)\,dx`,'The probability-weighted average, the balance point of the distribution.'],
 ['Linearity',String.raw`E[aX+bY+c]=aE[X]+bE[Y]+c`,'Always true. No independence needed.'],
 ['Variance',String.raw`\operatorname{Var}(X)=E[X^2]-E[X]^2,\qquad \operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)`,'For independent variables $\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)$.'],
 ['Jensen’s inequality',String.raw`E[g(X)]\ge g(E[X])\ \text{ for convex }g,\qquad E[g(X)]-g(\mu)\approx\tfrac12g''(\mu)\sigma^2`,'Reversed for concave $g$. The approximation holds for small spread.'],
 ['Markov and Chebyshev',String.raw`P(X\ge a)\le\frac{E[X]}a\ (X\ge0),\qquad P(|X-\mu|\ge k\sigma)\le\frac1{k^2}`,'Valid for every distribution with a finite mean, respectively a finite variance.']],
read:[['blitzstein','Chapters 3, 4 and 10, Random variables, Expectation, Inequalities','Chapter 4 has the best collection of indicator arguments anywhere.'],['wasserman','The early chapters on random variables, expectation and inequalities','The same material in a third of the pages, once you know it.'],['grinstead','The chapter on expected value and variance','Many simulated games of chance.']]});

Q.theory('distributions',{needs:['exponentials-and-logs','integrals','counting-and-probability','random-variables'],
body:String.raw`
<h3>The question</h3>
<p>You must put a number on something uncertain: how many of 50 loans default, how long until the next order arrives, what a share costs in a year. You could collect data and draw a histogram. But data are short, and the rare cases you fear most are missing from it. A distribution fills the gap with a story. If you know how the number comes about, the mathematics gives you the shape, including the parts you have never observed.</p>
<p>Eight shapes cover most of what follows in this book. Each is derived here from its story, because the story tells you when you may use it.</p>

<h3>Counting successes: Bernoulli and binomial</h3>
<p>A <b>Bernoulli</b> variable is a single yes or no: 1 with probability $p$ and 0 with probability $q=1-p$. Its mean is $p$. Because $1^2=1$ and $0^2=0$, also $E[X^2]=p$, so the variance is $p-p^2=pq$.</p>
<p>The <b>binomial</b> variable counts the successes in $n$ independent tries with the same $p$. One particular sequence with $k$ successes has probability $p^kq^{n-k}$, by independence. There are $\binom nk$ such sequences, by {{counting-and-probability}}, and they exclude each other:</p>
$$P(X=k)=\binom nkp^kq^{n-k},\qquad E[X]=np,\qquad \operatorname{Var}(X)=npq$$
<p>The probabilities add up to 1 by the binomial theorem, $(p+q)^n=1$. For the mean and variance no sum is needed: $X$ is a sum of $n$ independent Bernoulli variables, so means add and variances add.</p>

<h3>Waiting for a success: geometric</h3>
<p>Repeat independent tries until the first success, and let $X$ be the number of tries. To need exactly $k$ you must fail $k-1$ times and then succeed: $P(X=k)=q^{k-1}p$ for $k=1,2,\dots$ The mean follows from an argument worth remembering. After the first try either you are done, or, with probability $q$, you are back where you started having used one try:</p>
$$E[X]=1+q\,E[X]\quad\Longrightarrow\quad E[X]=\frac1{1-q}=\frac1p$$
<p>(The mean is finite because the probabilities shrink by the factor $q$ at every step.) An event with a 1% chance per day takes 100 days on average. The variance is $q/p^2$.</p>

<h3>Rare events: Poisson</h3>
<p>Take many tries, each with a tiny chance, so that the average number of successes $\lambda=np$ is moderate: thousands of clients who may each place an order in the next minute.</p>
<div class="thm"><p><b>Result: the Poisson limit.</b> If $n\to\infty$ and $p=\lambda/n$, then the binomial probabilities tend to</p>
$$P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},\qquad k=0,1,2,\dots$$</div>
<ol class="steps">
<li><p><b>Insert $p=\lambda/n$ and regroup.</b> $$\binom nk\Big(\frac\lambda n\Big)^k\Big(1-\frac\lambda n\Big)^{n-k}=\frac{\lambda^k}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\Big(1-\frac\lambda n\Big)^n\cdot\Big(1-\frac\lambda n\Big)^{-k}$$</p></li>
<li><p><b>Second factor.</b> It is a product of $k$ terms $1\cdot(1-\frac1n)\cdots(1-\frac{k-1}n)$. With $k$ fixed, each tends to 1.</p></li>
<li><p><b>Third factor.</b> $(1-\frac\lambda n)^n\to e^{-\lambda}$, the limit that defines the exponential.</p></li>
<li><p><b>Fourth factor.</b> A fixed power of something that tends to 1, so it tends to 1.</p></li>
</ol>
<p>The new probabilities add up to 1, because $\sum\lambda^k/k!=e^\lambda$. The mean is $\sum_{k\ge1}k\,e^{-\lambda}\frac{\lambda^k}{k!}=\lambda\sum_{k\ge1}e^{-\lambda}\frac{\lambda^{k-1}}{(k-1)!}=\lambda$. The same trick gives $E[X(X-1)]=\lambda^2$, so $E[X^2]=\lambda^2+\lambda$ and the variance is also $\lambda$. Mean equal to variance is a quick test: if counts in your data vary much more than their average, the events are not independent.</p>

<h3>Waiting in continuous time: exponential</h3>
<p>Let events arrive at a constant rate of $\lambda$ per unit of time, independently in separate intervals. The number in a time $t$ is Poisson with mean $\lambda t$. The waiting time $T$ to the first event exceeds $t$ exactly when no event arrives before $t$:</p>
$$P(T>t)=e^{-\lambda t},\qquad f(t)=\lambda e^{-\lambda t}\quad(t\ge0),\qquad E[T]=\frac1\lambda,\quad\operatorname{Var}(T)=\frac1{\lambda^2}$$
<p>The density is minus the slope of $P(T>t)$. For the mean, integrate by parts: $\int_0^\infty t\lambda e^{-\lambda t}dt=\big[-te^{-\lambda t}\big]_0^\infty+\int_0^\infty e^{-\lambda t}dt=0+\frac1\lambda$. Once more for $E[T^2]=\frac2{\lambda^2}$.</p>
<div class="thm"><p><b>Result: no memory.</b> For the exponential, $P(T>s+t\mid T>s)=P(T>t)$. Having waited $s$ already changes nothing. It is the only continuous distribution with this property.</p></div>
<p>Proof. If $T>s+t$ then also $T>s$, so the conditional probability is $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$. For the converse, write $G(t)=P(T>t)$. No memory says $G(s+t)=G(s)G(t)$. Taking logs turns this into $\ln G(s+t)=\ln G(s)+\ln G(t)$, and the only decreasing functions that turn sums into sums are straight lines through zero, $\ln G(t)=-\lambda t$.</p>
<p>The geometric distribution has the same property in discrete time. In credit models $\lambda$ is called the <b>hazard rate</b>, and $e^{-\lambda t}$ is the probability of surviving until $t$, see {{credit-risk}}.</p>

<h3>Uniform: the raw material of simulation</h3>
<p>A <b>uniform</b> variable on $[a,b]$ has constant density $\frac1{b-a}$. Its mean is the midpoint $\frac{a+b}2$ and its variance $\frac{(b-a)^2}{12}$. Computers produce uniform numbers on $[0,1]$, and one line converts them into any other shape: if $F$ is a continuous increasing distribution function, then $X=F^{-1}(U)$ has distribution function $F$, because $P(F^{-1}(U)\le x)=P(U\le F(x))=F(x)$. Every histogram on this page is made that way.</p>

<h3>Normal: the shape of sums</h3>
<p>The <b>standard normal</b> has density $\varphi(z)=\frac1{\sqrt{2\pi}}e^{-z^2/2}$, mean 0 and variance 1. If $Z$ is standard normal, $X=\mu+\sigma Z$ is normal with mean $\mu$ and variance $\sigma^2$, written $X\sim N(\mu,\sigma^2)$. To find a probability, standardise: $P(X\le x)=N\big(\frac{x-\mu}\sigma\big)$, where $N(\cdot)$ is the standard normal distribution function. The story behind it, many small independent influences added together, is proved in {{central-limit-theorem}}.</p>
<p>One calculation about the normal is used again and again in finance.</p>
<div class="thm"><p><b>Result: the normal moment generating function.</b> $E[e^{tZ}]=e^{t^2/2}$ for every $t$, and for $X\sim N(\mu,\sigma^2)$, $E[e^{tX}]=e^{\mu t+\sigma^2t^2/2}$.</p></div>
<ol class="steps">
<li><p><b>Write the integral.</b> $E[e^{tZ}]=\frac1{\sqrt{2\pi}}\int e^{tz-z^2/2}dz$.</p></li>
<li><p><b>Complete the square.</b> $tz-\frac{z^2}2=\frac{t^2}2-\frac{(z-t)^2}2$. Multiply out to check.</p></li>
<li><p><b>Take out the constant.</b> $E[e^{tZ}]=e^{t^2/2}\cdot\frac1{\sqrt{2\pi}}\int e^{-(z-t)^2/2}dz$. What remains is the area under a normal density centred at $t$, which is 1.</p></li>
<li><p><b>General case.</b> $E[e^{t(\mu+\sigma Z)}]=e^{\mu t}E[e^{(t\sigma)Z}]=e^{\mu t+\sigma^2t^2/2}$.</p></li>
</ol>
<p>It also shows that independent normals add up to a normal: the generating functions multiply, $e^{\mu_1t+\sigma_1^2t^2/2}\cdot e^{\mu_2t+\sigma_2^2t^2/2}$, and the product is again of the same form, with mean $\mu_1+\mu_2$ and variance $\sigma_1^2+\sigma_2^2$.</p>

<h3>Lognormal: the shape of products</h3>
<p>Prices move by percentages, so they are products of many small factors. The logarithm of a product is a sum, and sums tend to the normal. So if $\ln S$ is normal, we call $S=e^X$ with $X\sim N(\mu,\sigma^2)$ <b>lognormal</b>. It can never be negative.</p>
<div class="thm"><p><b>Result: lognormal moments.</b></p>
$$E[S]=e^{\mu+\sigma^2/2},\qquad \operatorname{Var}(S)=e^{2\mu+\sigma^2}\big(e^{\sigma^2}-1\big),\qquad\text{median}=e^\mu$$</div>
<p>Derivation. The mean is the generating function at $t=1$. The mean square is $E[e^{2X}]$, the same function at $t=2$, equal to $e^{2\mu+2\sigma^2}$. Subtract the squared mean $e^{2\mu+\sigma^2}$ and take out the common factor to get the variance. For the median, $S\le e^\mu$ exactly when $X\le\mu$, which has probability one half.</p>
<p>The mean lies above the median by the factor $e^{\sigma^2/2}$. This is {{random-variables|Jensen’s inequality}} for $e^x$, now with the exact size of the gap. The density follows from $P(S\le s)=N\big(\frac{\ln s-\mu}\sigma\big)$. Differentiate with the chain rule: $f(s)=\frac1{s\sigma}\varphi\big(\frac{\ln s-\mu}\sigma\big)$.</p>

<h3>Student t: normal with an uncertain spread</h3>
<p>Divide a standard normal $Z$ by an independent random spread: $T=\frac{Z}{\sqrt{V/\nu}}$, where $V$ is the sum of $\nu$ squared standard normals. The result is the <b>Student t</b> with $\nu$ degrees of freedom. It looks like the normal in the middle, but its tails fall like a power of $x$, far more slowly than $e^{-x^2/2}$. Its variance is $\frac\nu{\nu-2}$ for $\nu>2$ and infinite for $1\lt\nu\le2$. As $\nu$ grows, $V/\nu$ settles at 1 by the law of large numbers and $T$ becomes normal. The density is derived in {{fat-tails}}, where it models returns. In {{confidence-and-tests}} it appears because the spread of a small sample is itself uncertain.</p>

<h3>The family at a glance</h3>
<table><tr><th>Distribution</th><th>Story</th><th>Mean, variance</th><th>In finance</th></tr>
<tr><td>Binomial</td><td>Successes in $n$ independent tries</td><td>$np,\ npq$</td><td>Defaults in a pool, up-moves in a tree</td></tr>
<tr><td>Geometric</td><td>Tries until the first success</td><td>$\frac1p,\ \frac q{p^2}$</td><td>Length of a market regime in days</td></tr>
<tr><td>Poisson</td><td>Many tries, tiny chances</td><td>$\lambda,\ \lambda$</td><td>Order arrivals, price jumps</td></tr>
<tr><td>Exponential</td><td>Waiting without memory</td><td>$\frac1\lambda,\ \frac1{\lambda^2}$</td><td>Time to default or to the next trade</td></tr>
<tr><td>Uniform</td><td>No value preferred</td><td>$\frac{a+b}2,\ \frac{(b-a)^2}{12}$</td><td>Source of all simulated numbers</td></tr>
<tr><td>Normal</td><td>Sum of many small effects</td><td>$\mu,\ \sigma^2$</td><td>Log returns over longer periods, estimation error</td></tr>
<tr><td>Lognormal</td><td>Product of many small factors</td><td>$e^{\mu+\sigma^2/2}$, above</td><td>Prices in Black-Scholes</td></tr>
<tr><td>Student t</td><td>Normal with random spread</td><td>$0,\ \frac\nu{\nu-2}$</td><td>Daily returns, small samples</td></tr></table>

<h3>A worked example</h3>
<div class="eg"><p><b>Fifty loans, 4% each.</b> The default settings of the chart: binomial with $n=50$, $p=0.04$.</p>
<p>Mean $np=2$. Variance $npq=2\times0.96=1.92$, a standard deviation of $1.39$.</p>
<p>No default at all: $0.96^{50}=0.1299$. Exactly two: $\binom{50}2(0.04)^2(0.96)^{48}=1225\times0.0016\times0.1409=0.2762$.</p>
<p>The Poisson shortcut with $\lambda=2$ gives $e^{-2}=0.1353$ and $e^{-2}\frac{2^2}{2!}=0.2707$. Only the mean was needed, neither $n$ nor $p$.</p>
<p>Five or more defaults: $4.90\%$ by the binomial and $5.27\%$ by Poisson. The shortcut is slightly pessimistic because its variance is 2 and not 1.92.</p></div>

<h3>How it is used, and where it goes wrong</h3>
<p>Start with the story. Does the quantity count, wait, add up or multiply? Then check the assumptions one by one: independent tries, constant chance, constant rate. The formula is never the weak part. The assumptions are.</p>
<div class="trap"><p><b>Common mistake.</b> Using the binomial for loans that share an economy. In a recession all default chances rise together. The average number of defaults may still be 2, but ten or more defaults become far more likely than the binomial says. A risk manager who trusts the binomial here is measuring a world without recessions.</p></div>
<div class="trap"><p><b>Common mistake.</b> Quoting the mean of a lognormal price as the typical outcome. More than half of all outcomes lie below the mean, and the gap widens with volatility and time.</p></div>`,
ex:[
[String.raw`<p>A strategy wins 40% of its trades, independently. What is the probability of losing five trades in a row, starting now? How many trades does it take on average to get the next win? After five losses, has the average waiting time for a win become shorter?</p>`,
 String.raw`<p>Five losses in a row: $0.6^5=0.0778$, about 1 in 13. A sound strategy with a 40% win rate will have such streaks regularly.</p><p>The number of trades until the next win is geometric with $p=0.4$, so the mean is $\frac1{0.4}=2.5$ trades.</p><p>After five losses nothing has changed. The geometric distribution has no memory: $P(X>5+k\mid X>5)=\frac{q^{5+k}}{q^5}=q^k=P(X>k)$. The expected wait is still 2.5 trades. A win is never “due”.</p><p>The practical point is about size. If five losses in a row would hurt you badly, you are betting too much, because this event will certainly come if you trade long enough.</p>`],
[String.raw`<p>Buy orders arrive at a rate of 3 per minute and sell orders at 2 per minute, independently, each with exponential waiting times. How long do you wait on average for the next order of any kind? What is the probability that it is a buy?</p>`,
 String.raw`<p>Let $T_B$ and $T_S$ be the two waiting times. The next order comes at $\min(T_B,T_S)$. The minimum exceeds $t$ only if both do, and by independence $$P(\min>t)=e^{-3t}e^{-2t}=e^{-5t}$$ So the time to the next order is exponential with rate $3+2=5$: the rates add. The average wait is $\frac15$ of a minute, or 12 seconds.</p><p>For the type, look at the instant $t$ when the buy arrives and require that no sell has arrived yet: $$P(T_B\lt T_S)=\int_0^\infty3e^{-3t}\cdot e^{-2t}dt=\frac35$$ The next order is a buy with probability 60%.</p><p>In general the winner of a race between exponentials is decided in proportion to the rates. Models of the {{order-book}} are built from exactly these two facts.</p>`],
[String.raw`<p>The log return of a share over one year is normal with mean $0.05$ and standard deviation $0.20$. The price today is 100. Find the median price, the mean price and the probability of a loss. Most investors hear “expected price 107”. What do they misunderstand?</p>`,
 String.raw`<p>The price is $S=100e^X$ with $X\sim N(0.05,\,0.04)$.</p><p>Median: $100e^{0.05}=105.13$. Mean: $100e^{0.05+0.02}=100e^{0.07}=107.25$.</p><p>A loss means $X\lt0$. Standardise: $P(X\lt0)=N\big(\frac{0-0.05}{0.20}\big)=N(-0.25)=40.1\%$.</p><p>Only half of all outcomes are above 105.13, so fewer than half are above the “expected” 107.25. The mean is pulled up by a few very good years. A typical investor should think of the median, 5% growth, and keep in mind that four years in ten end lower than they began.</p><p>Over ten years with the same numbers the median multiplies by $e^{0.5}=1.65$ and the mean by $e^{0.7}=2.01$. The gap between the average result and the typical one grows with time.</p>`],
[String.raw`<p>A risk system counts limit breaches per day: over many days the average is 3 and the variance is 9. A colleague fits a Poisson distribution with $\lambda=3$. What is wrong, what might cause it, and what is the consequence for the probability of a very bad day?</p>`,
 String.raw`<p>A Poisson variable has variance equal to its mean, so the variance should be 3. The data show 9, three times as much. The breaches are too bunched to be independent events with a constant rate.</p><p>A natural cause is a rate that varies: a low rate on calm days and a high one on stormy days. Let the rate be a random $\Lambda$, and given $\Lambda$ let the count be Poisson. The law of total variance from {{conditional-probability}} gives $$\operatorname{Var}(X)=E[\Lambda]+\operatorname{Var}(\Lambda)$$ since the conditional variance and the conditional mean are both $\Lambda$. With $E[\Lambda]=3$ and $\operatorname{Var}(X)=9$ we get $\operatorname{Var}(\Lambda)=6$: the rate itself has a standard deviation of $2.4$.</p><p>The consequence is that very bad days are underestimated. Take an extreme but simple case that has these moments: the rate is 0 on $40\%$ of days and 5 on the other $60\%$. Its mean is 3 and its variance $0.6\times25-9=6$. The Poisson model with $\lambda=3$ gives ten or more breaches a probability of $0.11\%$. The mixture gives $0.6\times3.18\%=1.9\%$, seventeen times more. Mixing makes tails heavier, a theme that returns in {{fat-tails}}.</p>`],
[String.raw`<p><b>Harder.</b> Orders of type A and type B arrive as independent Poisson counts with means $\lambda$ and $\mu$. Show that the total count is Poisson with mean $\lambda+\mu$. Then show that, given a total of $n$, the number of type A orders is binomial.</p>`,
 String.raw`<p><b>The total.</b> A total of $n$ can arise as $k$ of type A and $n-k$ of type B, for $k=0,\dots,n$. These cases exclude each other, and the counts are independent, so $$P(A+B=n)=\sum_{k=0}^ne^{-\lambda}\frac{\lambda^k}{k!}\,e^{-\mu}\frac{\mu^{n-k}}{(n-k)!}$$ Take out the exponentials and multiply and divide by $n!$ to produce binomial coefficients: $$=\frac{e^{-(\lambda+\mu)}}{n!}\sum_{k=0}^n\binom nk\lambda^k\mu^{n-k}=e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!}$$ The last step is the binomial theorem. This is the Poisson probability with mean $\lambda+\mu$.</p><p><b>Given the total.</b> Divide the probability of the pair $(k,n-k)$ by the probability of the total. All exponentials cancel: $$P(A=k\mid A+B=n)=\binom nk\frac{\lambda^k\mu^{n-k}}{(\lambda+\mu)^n}=\binom nkp^k(1-p)^{n-k},\qquad p=\frac\lambda{\lambda+\mu}$$</p><p>So once you know how many orders came, each one is of type A with probability $\frac\lambda{\lambda+\mu}$, independently of the others. The Poisson and the binomial are two views of the same process. This is why a single rate $\lambda$ can be split into streams, or streams merged, without leaving the Poisson family.</p>`]],
f:[['Binomial',String.raw`P(X=k)=\binom nkp^k(1-p)^{n-k},\quad E=np,\quad \operatorname{Var}=np(1-p)`,'Successes in $n$ independent tries with chance $p$ each.'],
 ['Poisson',String.raw`P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},\quad E=\operatorname{Var}=\lambda`,'Number of rare independent events. Limit of the binomial with $np=\\lambda$.'],
 ['Exponential',String.raw`P(T>t)=e^{-\lambda t},\quad E=\tfrac1\lambda,\quad P(T>s+t\mid T>s)=P(T>t)`,'Waiting time at a constant rate $\\lambda$. No memory.'],
 ['Normal generating function',String.raw`E[e^{tX}]=e^{\mu t+\frac12\sigma^2t^2},\qquad X\sim N(\mu,\sigma^2)`,'Put $t=1$ for the mean of a lognormal.'],
 ['Lognormal',String.raw`E[e^X]=e^{\mu+\sigma^2/2},\quad\operatorname{Var}(e^X)=e^{2\mu+\sigma^2}(e^{\sigma^2}-1),\quad\text{median }e^\mu`,'$X\\sim N(\\mu,\\sigma^2)$ is the logarithm of the price.']],
read:[['blitzstein','Chapters 3 to 6 and 13, on the named distributions, moments and Poisson processes','Every distribution is introduced by its story, the approach followed here.'],['wasserman','The chapter on random variables','A compact table of all standard distributions with their relations.'],['shreve2','Chapter 11, Introduction to jump processes','How the Poisson and exponential distributions become a model for price jumps.']]});

Q.theory('joint-and-correlation',{needs:['vectors-and-matrices','conditional-probability','random-variables','distributions'],
body:String.raw`
<h3>The question</h3>
<p>You own two stocks, each with a volatility of 20%. How risky is the pair? The answer can be anything from zero to 20%, and the two separate distributions cannot tell you which. What you need is how they behave <em>together</em>: when one falls, what does the other tend to do?</p>
<p>This page builds the description of two or more random variables at once, squeezes it into one number, the correlation, and then shows what that number leaves out.</p>

<h3>Setting it up: joint, marginal, conditional</h3>
<div class="def"><p><b>Definition: joint distribution.</b> For discrete variables the joint mass function is $p(x,y)=P(X=x,\,Y=y)$. For continuous variables the joint density $f(x,y)$ gives the probability of a region as the volume above it.</p></div>
<p>Take two bonds, with 1 for default and 0 for survival:</p>
<table><tr><th></th><th>$Y=0$</th><th>$Y=1$</th><th>Sum</th></tr>
<tr><td>$X=0$</td><td>0.93</td><td>0.02</td><td>0.95</td></tr><tr><td>$X=1$</td><td>0.02</td><td>0.03</td><td>0.05</td></tr><tr><td>Sum</td><td>0.95</td><td>0.05</td><td>1</td></tr></table>
<ul><li>The sums in the margin are the <b>marginal</b> distributions, what you know about each bond on its own: $P(X=x)=\sum_yp(x,y)$, or $f_X(x)=\int f(x,y)\,dy$.</li>
<li>A row divided by its sum is a <b>conditional</b> distribution: $P(Y=1\mid X=1)=\frac{0.03}{0.05}=60\%$. After one default the other bond is twelve times as likely to default as before. For densities the same recipe reads $f(y\mid x)=\frac{f(x,y)}{f_X(x)}$.</li>
<li>$X$ and $Y$ are <b>independent</b> if the table is the product of its margins, $p(x,y)=P(X=x)P(Y=y)$ in every cell. Here $0.05\times0.05=0.0025$, far below $0.03$, so these bonds are not independent.</li></ul>
<p>On the chart the amber slice does the dividing for you. It keeps the days with $X$ close to a chosen value, and the lower picture shows the distribution of $Y$ on those days only.</p>

<h3>Covariance and correlation</h3>
<div class="def"><p><b>Definition: covariance and correlation.</b> With means $\mu_X,\mu_Y$ and standard deviations $\sigma_X,\sigma_Y$,</p>
$$\operatorname{Cov}(X,Y)=E\big[(X-\mu_X)(Y-\mu_Y)\big],\qquad \rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}$$</div>
<p>The product is positive when both are on the same side of their mean and negative when they are on opposite sides. The average of the product tells you which case dominates. Multiplying out gives the shortcut $\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$. Three rules follow from linearity of expectation:</p>
<ul><li>$\operatorname{Cov}(X,X)=\operatorname{Var}(X)$, and adding constants changes nothing.</li>
<li>$\operatorname{Cov}(aX+bY,\,Z)=a\operatorname{Cov}(X,Z)+b\operatorname{Cov}(Y,Z)$. Covariance can be multiplied out like a product.</li>
<li>If $X$ and $Y$ are independent, the covariance is zero, because $E[XY]=E[X]E[Y]$.</li></ul>
<p>Covariance has awkward units, percent squared for returns. Dividing by both standard deviations removes the units and gives a number on a fixed scale.</p>
<div class="thm"><p><b>Result: correlation lies between $-1$ and $1$.</b> Moreover $\rho=1$ or $\rho=-1$ only if one variable is a straight-line function of the other.</p></div>
<ol class="steps">
<li><p><b>Standardise.</b> Let $A=\frac{X-\mu_X}{\sigma_X}$ and $B=\frac{Y-\mu_Y}{\sigma_Y}$. Both have mean 0 and variance 1, and $E[AB]=\rho$.</p></li>
<li><p><b>A variance cannot be negative.</b> Look at $B-\rho A$: $$0\le E\big[(B-\rho A)^2\big]=E[B^2]-2\rho E[AB]+\rho^2E[A^2]=1-2\rho^2+\rho^2=1-\rho^2$$</p></li>
<li><p><b>Conclude.</b> So $\rho^2\le1$, which is $-1\le\rho\le1$.</p></li>
<li><p><b>The extreme case.</b> If $\rho^2=1$ the average of a square is zero, so the square is zero with probability one. Then $B=\rho A$, a straight line.</p></li>
</ol>
<p>In its general form, $E[XY]^2\le E[X^2]\,E[Y^2]$, this is the <b>Cauchy-Schwarz inequality</b>. The quantity $1-\rho^2$ has a meaning too: it is the share of the variance of $Y$ that no straight line in $X$ can explain.</p>

<h3>The variance of a sum, and of a portfolio</h3>
<p>In {{random-variables}} we found $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$. Now take a portfolio with weights $w_1,\dots,w_n$ and returns $R_1,\dots,R_n$. Use $\operatorname{Var}(Z)=\operatorname{Cov}(Z,Z)$ and multiply out both sides:</p>
$$\operatorname{Var}\Big(\sum_iw_iR_i\Big)=\sum_i\sum_jw_iw_j\operatorname{Cov}(R_i,R_j)=w^\top\Sigma\,w$$
<p>$\Sigma$ is the [[cov|covariance matrix]] with entries $\Sigma_{ij}=\rho_{ij}\sigma_i\sigma_j$. For two assets this is</p>
$$\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\rho\,\sigma_1\sigma_2$$
<p>The formula answers the opening question. With half in each of two stocks of volatility $\sigma$, $\sigma_p=\sigma\sqrt{\frac{1+\rho}2}$. At $\rho=1$ nothing is gained, at $\rho=0$ the risk falls to $70.7\%$, at $\rho=-1$ it disappears. A variance can never be negative, so $w^\top\Sigma w\ge0$ for every $w$. A matrix with this property is called [[psd|positive semidefinite]], and not every table of numbers between $-1$ and $1$ has it. {{diversification}} and {{efficient-frontier}} start from here.</p>

<h3>The bivariate normal: a complete model of two variables</h3>
<p>Start with two <em>independent</em> standard normals $X$ and $Z$, and mix them:</p>
$$Y=\rho X+\sqrt{1-\rho^2}\,Z$$
<p>$Y$ is a sum of independent normals, so it is normal. Its mean is 0 and its variance $\rho^2+(1-\rho^2)=1$. Its covariance with $X$ is $\rho\operatorname{Var}(X)+\sqrt{1-\rho^2}\operatorname{Cov}(Z,X)=\rho$. So we have built two standard normals with correlation exactly $\rho$. Such a pair, possibly shifted and scaled, is called <b>bivariate normal</b>.</p>
<div class="thm"><p><b>Result: the conditional distribution.</b> For a bivariate normal pair with means $\mu_X,\mu_Y$ and standard deviations $\sigma_X,\sigma_Y$, given $X=x$ the variable $Y$ is normal with</p>
$$E[Y\mid X=x]=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X),\qquad\operatorname{Var}(Y\mid X=x)=\sigma_Y^2(1-\rho^2)$$</div>
<p>Proof. In the standard case, fix $X=x$ in the construction. $Z$ is independent of $X$, so learning $x$ does not change it, and $Y=\rho x+\sqrt{1-\rho^2}Z$ is a constant plus a scaled normal. Its mean is $\rho x$ and its variance $1-\rho^2$. For general units apply this to $\frac{X-\mu_X}{\sigma_X}$ and $\frac{Y-\mu_Y}{\sigma_Y}$ and multiply back.</p>
<p>Three features deserve attention. The forecast is a straight line, the regression line of {{linear-regression}}. The remaining uncertainty is the same for every $x$. And since $|\rho|\lt1$, a surprise of two standard deviations in $X$ predicts less than two in $Y$. This pull back towards the average is called <b>regression to the mean</b>. It needs no force: it happens whenever two things are imperfectly related.</p>

<h3>Zero correlation is weaker than independence</h3>
<p>Independent variables have zero correlation. The reverse is false. Let $X$ be symmetric around zero, such as a standard normal, and let $Y=X^2$. Then $\operatorname{Cov}(X,Y)=E[X^3]-E[X]E[X^2]=0-0=0$, although $Y$ is completely determined by $X$. Correlation only asks whether a straight line helps, and here the best straight line is flat. The “Curved link” setting shows this with some noise added.</p>
<p>The “Shared storms” setting is closer to markets. Two assets have independent directions but share the same volatility $V$: $X=VZ_1$, $Y=VZ_2$. Then $E[XY]=E[V^2]E[Z_1]E[Z_2]=0$, so the correlation is zero. Yet a huge move in $X$ tells you that $V$ is high today, and a huge move in $Y$ becomes likely.</p>
<p>For the bivariate normal, and this is special to it, zero correlation does imply independence: put $\rho=0$ in the construction and $Y=Z$, which was independent of $X$ from the start.</p>
<div class="trap"><p><b>Common mistake.</b> Assuming that two normal variables with zero correlation must be independent. The statement needs them to be <em>jointly</em> normal. Take $Y=SX$, where $S$ is $+1$ or $-1$ by a fair coin flip. Then $Y$ is normal and uncorrelated with $X$, but $|Y|=|X|$ always.</p></div>

<h3>Simulating correlated numbers</h3>
<p>The construction above is also the recipe for simulation: draw two independent standard normals $z_1,z_2$, keep $x=z_1$ and set $y=\rho z_1+\sqrt{1-\rho^2}\,z_2$. For $n$ assets find a lower-triangular matrix $L$ with $LL^\top=\Sigma$, called the <b>Cholesky factor</b>, and use $\mu+Lz$. The covariance is right because $E[(Lz)(Lz)^\top]=L\,E[zz^\top]L^\top=LL^\top=\Sigma$. For two standard variables $L$ has rows $(1,\,0)$ and $(\rho,\,\sqrt{1-\rho^2})$, which is the recipe again.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>What one stock says about another.</b> The default settings: $\rho=0.6$ and we learn that $X$ is $1.5$ standard deviations above its mean.</p>
<p>The best forecast for $Y$ is $\rho x=0.6\times1.5=0.9$ standard deviations. The remaining spread is $\sqrt{1-0.36}=0.8$. Learning $X$ has removed 36% of the variance but only 20% of the standard deviation.</p>
<p>How likely is it that $Y$ also rose above its mean? $P(Y\gt0\mid X=1.5)=N\big(\frac{0.9}{0.8}\big)=N(1.125)=87.0\%$, compared with 50% before.</p>
<p>In units: if daily moves of $X$ have a standard deviation of $2\%$ and those of $Y$ of $1\%$, both with mean zero, then $X=+3\%$ gives a forecast of $0.6\times\frac{1}{2}\times3\%=0.9\%$ for $Y$, with a spread of $0.8\%$.</p>
<p>Half in each of two equally volatile assets has $\sqrt{\frac{1.6}2}=89.4\%$ of the volatility of one. At a correlation of $0.6$ diversification removes only a tenth of the risk.</p></div>

<h3>How it is used, and where it goes wrong</h3>
<p>Correlations are estimated from past returns, and they move. In a crisis many of them rise together, so a portfolio is least diversified on the day it matters most. Treat every correlation as an estimate with an error bar, and ask how the portfolio behaves if all correlations rise.</p>
<div class="trap"><p><b>Common mistake.</b> Correlating prices instead of returns. Two prices that both drift upward look strongly correlated even if their daily moves have nothing to do with each other. Use returns. Whether two price levels are truly tied together is a different question, treated in {{pairs-trading}}.</p></div>
<p>When the shape of the dependence matters, above all in the joint extremes, one number is not enough. {{copulas}} separates the dependence from the individual distributions.</p>`,
ex:[
[String.raw`<p>Use the table of the two bonds above. Compute the covariance and the correlation of the two defaults. A bank holds one unit of each. What is the standard deviation of the number of defaults, and what would it be if the bonds were independent?</p>`,
 String.raw`<p>Each default is a Bernoulli variable with mean $0.05$ and variance $0.05\times0.95=0.0475$.</p><p>The product $XY$ is 1 only if both default, so $E[XY]=0.03$. Covariance: $0.03-0.05\times0.05=0.0275$. Correlation: $\frac{0.0275}{0.0475}=0.579$.</p><p>Variance of the number of defaults: $0.0475+0.0475+2\times0.0275=0.15$, a standard deviation of $0.387$. With independence the variance would be $0.095$, a standard deviation of $0.308$.</p><p>The expected number, $0.1$, is the same in both cases. But the chance that both default is $3\%$ here and only $0.25\%$ with independence, twelve times less. Dependence leaves the average alone and moves probability into the worst case.</p>`],
[String.raw`<p>A trader owns stock with volatility $\sigma_S$ and sells $h$ units of a futures contract with volatility $\sigma_F$ against each unit of stock. The correlation is $\rho$. Find the $h$ with the lowest risk and the risk that remains. With $\rho=0.9$, how much of the risk does the best hedge remove?</p>`,
 String.raw`<p>The hedged position is $S-hF$. Its variance is $$V(h)=\sigma_S^2+h^2\sigma_F^2-2h\rho\,\sigma_S\sigma_F$$</p><p>This is an upward parabola in $h$. Set the derivative to zero: $2h\sigma_F^2-2\rho\sigma_S\sigma_F=0$, so $h^*=\rho\frac{\sigma_S}{\sigma_F}$. The second derivative $2\sigma_F^2$ is positive, so it is a minimum.</p><p>Insert it: $V(h^*)=\sigma_S^2+\rho^2\sigma_S^2-2\rho^2\sigma_S^2=\sigma_S^2(1-\rho^2)$. The remaining volatility is $\sigma_S\sqrt{1-\rho^2}$, the same expression as the spread in the slice. A hedge is a conditional forecast put into practice.</p><p>With $\rho=0.9$ the remaining share is $\sqrt{1-0.81}=0.436$. A correlation of 0.9 sounds almost perfect, but 44% of the volatility is still there. To halve the risk you need $\rho=0.866$, and to remove 90% of it you need $\rho=0.995$.</p>`],
[String.raw`<p>Test scores of traders in two consecutive years have correlation 0.6 and the same mean and spread. Those who scored 2 standard deviations above average this year are expected to score how much next year? Now look at those who score 1.2 above average <em>next</em> year. What was their expected score this year? Why is that not 2?</p>`,
 String.raw`<p>For a bivariate normal the forecast is $\rho$ times the known value. Next year’s expected score of this year’s stars is $0.6\times2=1.2$ standard deviations.</p><p>The formula is symmetric, so for people with $1.2$ next year the expected score this year is $0.6\times1.2=0.72$, not 2.</p><p>The two questions concern different groups of people. The first group was selected for being extreme this year, partly through luck, and the luck does not repeat. The second group contains many ordinary performers who will be a little lucky next year. In each case the known extreme is matched by something milder on the other side, whichever direction time runs.</p><p>So a fall from 2 to 1.2 says nothing about traders becoming lazy after success. It would be found in data with no change of skill at all. Ignoring this effect makes criticism look effective, since bad results are usually followed by better ones, and praise look harmful.</p>`],
[String.raw`<p><b>Harder.</b> $n$ stocks have the same volatility $\sigma$, and every pair has the same correlation $\rho$. Find the variance of the equal-weight portfolio. What remains when $n$ is very large? Use your formula to show that $\rho$ cannot be below $-\frac1{n-1}$.</p>`,
 String.raw`<p>Each weight is $\frac1n$. The double sum has $n$ terms with $i=j$, each $\frac{\sigma^2}{n^2}$, and $n(n-1)$ terms with $i\ne j$, each $\frac{\rho\sigma^2}{n^2}$: $$\sigma_p^2=\frac{\sigma^2}n+\frac{n-1}n\rho\,\sigma^2=\sigma^2\Big(\rho+\frac{1-\rho}n\Big)$$</p><p>As $n$ grows the second part vanishes and $\sigma_p^2\to\rho\sigma^2$. Individual risk is diversified away, shared risk stays. With $\rho=0.3$ the volatility can never fall below $\sqrt{0.3}=55\%$ of that of a single stock, however many you buy.</p><p>A variance cannot be negative, so $\frac{1+(n-1)\rho}n\ge0$, which gives $\rho\ge-\frac1{n-1}$. For two assets the limit is $-1$, for three it is $-\frac12$, for a hundred about $-0.01$.</p><p>The meaning: two assets can be perfect opposites, but three cannot all be opposites of each other, because the enemy of my enemy is, to some extent, my friend. With many assets the average correlation cannot be noticeably negative. This is why a large universe of good hedges for each other does not exist.</p>`]],
f:[['Covariance and correlation',String.raw`\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y],\qquad\rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1,1]`,'Zero for independent variables. Zero does not imply independence.'],
 ['Variance of a portfolio',String.raw`\operatorname{Var}(w^\top R)=w^\top\Sigma w=\sum_i\sum_jw_iw_j\rho_{ij}\sigma_i\sigma_j`,'$w$ weights, $\\Sigma$ covariance matrix. With equal weights, equal $\\sigma$ and equal $\\rho$: $\\sigma^2(\\rho+\\frac{1-\\rho}n)$.'],
 ['Normal pair, given one of them',String.raw`E[Y\mid X=x]=\mu_Y+\rho\tfrac{\sigma_Y}{\sigma_X}(x-\mu_X),\quad\operatorname{Var}(Y\mid X)=\sigma_Y^2(1-\rho^2)`,'Best forecast and remaining variance for a bivariate normal pair.'],
 ['Simulating a correlated pair',String.raw`x=z_1,\qquad y=\rho z_1+\sqrt{1-\rho^2}\,z_2`,'$z_1,z_2$ independent standard normals. In general $\\mu+Lz$ with $LL^\\top=\\Sigma$.']],
read:[['blitzstein','Chapter 7, Joint distributions','Covariance, correlation and the multivariate normal with many worked cases.'],['embrechts02','','The classic warning about correlation in risk management, with counterexamples of the kind shown here.'],['glasserman','The section on generating normal vectors','Cholesky factors and faster alternatives for simulation in practice.']]});

Q.theory('law-of-large-numbers',{needs:['sums-and-limits','random-variables','joint-and-correlation'],
body:String.raw`
<h3>The question</h3>
<p>A casino does not know who will win tonight, yet it knows almost exactly what it will earn this year. An insurer cannot predict your accident but can price your policy. A trader with a tiny edge can live from it, provided there are enough trades. All three rely on one belief: averages of many independent results are predictable even when single results are not.</p>
<p>Is that belief true, and when? How many repetitions are enough? And are there situations where it fails completely? The first two questions have a short and beautiful answer. The third one matters for markets.</p>

<h3>Setting it up</h3>
<p>Let $X_1,X_2,\dots$ be independent draws from the same distribution, with mean $\mu$ and standard deviation $\sigma$. (“Independent and identically distributed” is shortened to i.i.d.) The <b>sample average</b> after $n$ draws is</p>
$$\bar X_n=\frac{X_1+X_2+\dots+X_n}n$$
<p>It is itself a random variable: another run of the experiment gives another average, as the grey paths on the chart show. Its mean and variance follow from the rules in {{random-variables}}.</p>
<ul><li><b>Mean.</b> By linearity $E[\bar X_n]=\frac{n\mu}n=\mu$. The average aims at the right target for every $n$.</li>
<li><b>Variance.</b> The draws are independent, so variances add: the sum has variance $n\sigma^2$. Dividing by $n$ divides the variance by $n^2$: $\operatorname{Var}(\bar X_n)=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n$.</li></ul>
<div class="def"><p><b>Definition: standard error.</b> The standard deviation of the sample average,</p>
$$\operatorname{SE}(\bar X_n)=\frac\sigma{\sqrt n}$$
<p>It measures how far an average based on $n$ draws typically lies from the true mean.</p></div>

<h3>The law, with proof</h3>
<div class="thm"><p><b>Result: the weak law of large numbers.</b> If the draws are independent with the same mean $\mu$ and a finite variance, then for every tolerance $\varepsilon\gt0$, however small,</p>
$$P\big(|\bar X_n-\mu|\ge\varepsilon\big)\le\frac{\sigma^2}{n\,\varepsilon^2}\ \longrightarrow\ 0\quad\text{as }n\to\infty$$</div>
<ol class="steps">
<li><p><b>Start from Chebyshev.</b> For any variable $Y$ with mean $m$ and any $\varepsilon\gt0$, $P(|Y-m|\ge\varepsilon)\le\frac{\operatorname{Var}(Y)}{\varepsilon^2}$. This was proved in {{random-variables}} with one line of algebra.</p></li>
<li><p><b>Apply it to the average.</b> Put $Y=\bar X_n$, with $m=\mu$ and variance $\frac{\sigma^2}n$. The bound becomes $\frac{\sigma^2}{n\varepsilon^2}$.</p></li>
<li><p><b>Let $n$ grow.</b> $\sigma$ and $\varepsilon$ are fixed, so the right side goes to zero. The probability of missing the mean by $\varepsilon$ or more can be made as small as you like.</p></li>
</ol>
<p>In plain words: choose how close is close enough, and choose how sure you want to be. There is a number of draws that delivers both.</p>
<p><b>What the assumptions do.</b> Independence was used once, to make the variances add. Zero correlation between the draws would have been enough. The finite variance made Chebyshev available. With more work one can show that a finite mean suffices, but without a finite mean the law fails.</p>
<p><b>The strong law.</b> The weak law speaks about one large $n$ at a time. The strong law speaks about a whole path: with probability 1, the running average $\bar X_1,\bar X_2,\bar X_3,\dots$ converges to $\mu$. For a single player who keeps betting, this is the statement that counts. You see it on the chart when a path enters the band and stays near the centre. It holds under the same condition of a finite mean, and the proof is in the textbooks listed below.</p>

<h3>Why it is true, in plain words</h3>
<p>A sum of $n$ draws has two parts. The predictable part $n\mu$ grows in proportion to $n$. The random part grows only like $\sqrt n$, because surprises point in different directions and partly cancel. Divide both by $n$: the first stays at $\mu$, the second shrinks like $\frac1{\sqrt n}$. Randomness is not removed. It is outgrown.</p>
<p>The square root sets the price of precision. Half the error costs four times the draws, and one more correct decimal costs a hundred times as many.</p>
<div class="trap"><p><b>Common mistake: the gambler’s fallacy.</b> “After ten heads, tails must catch up, or the average would not converge.” Nothing catches up. After ten extra heads, a further 10,000 fair flips leave those ten in place and dilute them: ten out of 10,010 is invisible. The distance between heads and tails actually tends to <em>grow</em>, like $\sqrt n$. Only its share of $n$ goes to zero.</p></div>

<h3>When it fails: no mean, no law</h3>
<p>Select “No mean (Cauchy)” on the chart. The averages wander, seem to settle, and then jump. More data does not help. The Cauchy distribution has density $f(x)=\frac1{\pi(1+x^2)}$, a symmetric hill that looks harmless. But for large $x$ the density behaves like $\frac1{\pi x^2}$, so $\int x\,f(x)\,dx$ behaves like $\int\frac1{\pi x}dx$, a logarithm, which has no limit. The mean does not exist.</p>
<div class="thm"><p><b>Result.</b> The average of $n$ independent Cauchy draws has exactly the same distribution as one single draw, for every $n$.</p></div>
<ol class="steps">
<li><p><b>A fingerprint for symmetric distributions.</b> For a symmetric variable define $c_X(t)=E[\cos(tX)]$. It always exists, since the cosine is bounded, and it determines the distribution. (It is the {{central-limit-theorem|characteristic function}} without complex numbers.)</p></li>
<li><p><b>Sums become products.</b> $\cos(tX+tY)=\cos tX\cos tY-\sin tX\sin tY$. For independent symmetric variables the sine averages are zero, so $c_{X+Y}(t)=c_X(t)\,c_Y(t)$.</p></li>
<li><p><b>The Cauchy fingerprint.</b> A standard integral gives $c_X(t)=\int\frac{\cos tx}{\pi(1+x^2)}dx=e^{-|t|}$.</p></li>
<li><p><b>Average.</b> $\bar X_n$ is a sum of $n$ terms $\frac{X_i}n$, each with fingerprint $e^{-|t|/n}$. Their product is $\big(e^{-|t|/n}\big)^n=e^{-|t|}$, the fingerprint of one draw.</p></li>
</ol>
<p>There is an intuitive reason as well. The chance that one draw exceeds a large level $x$ in size is about $\frac2{\pi x}$. Among $n$ draws, the expected number larger than $n$ is therefore about $n\cdot\frac2{\pi n}=0.64$, no matter how large $n$ is. So there is usually a draw about as large as $n$ itself, and it moves the average by about 1. One observation always matters. Markets are not this extreme, but they lean in this direction, as {{fat-tails}} shows.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>One thousand dice.</b> The default settings of the chart. One die has mean $3.5$ and variance $\frac{1+4+9+16+25+36}6-3.5^2=15.1667-12.25=2.9167$, so $\sigma=1.708$.</p>
<p>Standard error after 1,000 rolls: $\frac{1.708}{\sqrt{1000}}=0.054$. The run in amber ends at $3.517$, a miss of $0.017$, about a third of a standard error. Nothing unusual.</p>
<p>Chebyshev promises that a miss of $0.1$ or more has probability at most $\frac{2.9167}{1000\times0.01}=29\%$. The true probability is about $6.4\%$, by the {{central-limit-theorem}}. Chebyshev is safe and crude. Its strength is that it needs no knowledge of the shape.</p>
<p>How many rolls give the mean to within $\pm0.01$ with 95% confidence? Set $1.96\times\frac{1.708}{\sqrt n}=0.01$, so $n=\big(\frac{1.96\times1.708}{0.01}\big)^2\approx112{,}000$.</p></div>

<h3>How it is used</h3>
<p><b>Monte Carlo.</b> Any quantity that can be written as an expectation can be computed by simulating and averaging. The law guarantees that it works, and the standard error says how well. An option price is such an expectation, see {{monte-carlo-pricing}}.</p>
<p><b>Track records.</b> Turn the formula round to ask how long you must wait to recognise an edge. For a strategy with yearly mean $\mu$ and volatility $\sigma$, the average after $T$ years is $\frac{\mu}{\sigma/\sqrt T}=\frac\mu\sigma\sqrt T$ standard errors away from zero. With $\frac\mu\sigma=0.5$ it takes 16 years to reach two standard errors.</p>
<p><b>Volume.</b> A bet that wins $1$ with probability 51% and loses $1$ otherwise earns $0.02$ on average with a standard deviation of almost 1. After 300 bets the chance of being behind is still about 34%. After 10,000 bets it is about 2.2%, and after 100,000 it is of the order of one in ten billion.</p>
<div class="trap"><p><b>Common mistake.</b> Counting dependent observations as if they were independent. If $n$ draws have a common pairwise correlation $\rho\gt0$, the variance of their average is $\sigma^2\big(\rho+\frac{1-\rho}n\big)$, which stops falling at $\rho\sigma^2$. A thousand insurance policies in one flood zone, or a thousand mortgages in one housing market, do not average out.</p></div>`,
ex:[
[String.raw`<p>A simulation with 10,000 runs prices an option at 4.12 with a standard error of 0.06. How many runs are needed for a standard error of 0.01? The computer handles a million runs in 2 seconds. How long will it take?</p>`,
 String.raw`<p>The standard error is $\frac\sigma{\sqrt n}$, so the spread of one run is $\sigma=0.06\times\sqrt{10{,}000}=6$.</p><p>We need $\frac6{\sqrt n}=0.01$, so $\sqrt n=600$ and $n=360{,}000$. A shortcut gives the same: the error must fall by a factor of 6, so the work rises by $6^2=36$.</p><p>Time: $0.36$ million runs at 2 seconds per million take $0.72$ seconds.</p><p>The next digit, a standard error of $0.001$, would need 100 times more: 36 million runs and 72 seconds. Brute force gets expensive fast. That is why good simulation methods, some of them on {{monte-carlo-pricing}}, try to reduce $\sigma$ instead.</p>`],
[String.raw`<p>A stock index has a mean daily return of $0.04\%$ and a daily volatility of $1\%$. How many days of data are needed before the average is 1.96 standard errors away from zero? What does this mean for a trader who judges a strategy after three months?</p>`,
 String.raw`<p>The standard error after $n$ days is $\frac{1\%}{\sqrt n}$. We need $0.04\ge1.96\times\frac1{\sqrt n}$, so $\sqrt n\ge\frac{1.96}{0.04}=49$ and $n\ge2{,}401$ days. With 252 trading days a year that is $9.5$ years.</p><p>After three months, about 63 days, the standard error is $\frac{1\%}{\sqrt{63}}=0.126\%$, three times the mean itself. The average return over such a period is almost pure noise, positive or negative.</p><p>So three good months are no evidence of skill, and three bad months are no evidence against it, unless the edge is far larger relative to its volatility than that of an index. Means are hard to learn from data. Volatilities are much easier, because every single day, up or down, tells you something about size.</p>`],
[String.raw`<p>You flip a fair coin $n$ times. The average distance between the number of heads and $\frac n2$ is about $\sqrt{\frac n{2\pi}}$. Compute it for $n=100$, $10{,}000$ and $1{,}000{,}000$, together with the distance as a share of $n$. A friend says: “After a million flips heads and tails will be nearly equal.” Is the friend right?</p>`,
 String.raw`<p>For $n=100$: $\sqrt{\frac{100}{6.283}}=3.99$ heads, a share of $4.0\%$. For $10{,}000$: $39.9$ heads, a share of $0.40\%$. For $1{,}000{,}000$: $399$ heads, a share of $0.040\%$.</p><p>The share of heads does approach one half. In that sense the friend is right.</p><p>The <em>number</em> of heads moves further and further away from $\frac n2$. After a million flips you should expect to be off by about 400, a hundred times more than after a hundred flips. In that sense the friend is wrong.</p><p>The law is about averages, never about totals. For a trader the total is the money. A fair game played for longer leads to larger gains or losses, not smaller ones. Time does not make a game without edge safer.</p>`],
[String.raw`<p><b>Harder.</b> Daily observations are not independent: neighbouring ones are correlated, and correlations fade with distance, $\operatorname{Corr}(X_i,X_j)=\phi^{|i-j|}$ with $0\le\phi\lt1$. Show that $\operatorname{Var}(\bar X_n)\approx\frac{\sigma^2}n\cdot\frac{1+\phi}{1-\phi}$ for large $n$. Does the law still hold? With $\phi=0.5$, what are 1,000 observations worth?</p>`,
 String.raw`<p>The variance of the sum is the sum of all covariances, $\sigma^2\sum_i\sum_j\phi^{|i-j|}$.</p><p>Fix an observation $i$ far from both ends and add its correlations with everybody: itself gives 1, and each side gives $\phi+\phi^2+\phi^3+\cdots=\frac\phi{1-\phi}$. The total is $$1+\frac{2\phi}{1-\phi}=\frac{1+\phi}{1-\phi}$$</p><p>There are $n$ such rows, and the ones near the ends, which are slightly smaller, stop mattering when $n$ is large. So $\operatorname{Var}(S_n)\approx n\sigma^2\frac{1+\phi}{1-\phi}$, and dividing by $n^2$ gives the claim.</p><p>This still goes to zero, so by Chebyshev the law holds: the average converges to $\mu$. Dependence that fades is harmless in the limit, unlike a common correlation that never fades.</p><p>It does slow things down. With $\phi=0.5$ the factor is $\frac{1.5}{0.5}=3$. A thousand such observations are worth only $\frac{1000}3\approx333$ independent ones, and the true standard error is $\sqrt3=1.73$ times what the simple formula reports. Overlapping returns and slowly moving indicators produce exactly this trap. Correlation through time is the subject of {{time-series}}.</p>`]],
f:[['Law of large numbers',String.raw`P\big(|\bar X_n-\mu|\ge\varepsilon\big)\le\frac{\sigma^2}{n\varepsilon^2}\to0`,'Independent draws with mean $\\mu$ and variance $\\sigma^2$. $\\varepsilon$ is any tolerance.'],
 ['Standard error of an average',String.raw`\operatorname{SE}(\bar X_n)=\frac{\sigma}{\sqrt n}`,'Four times the data halve the error.'],
 ['Average of correlated draws',String.raw`\operatorname{Var}(\bar X_n)=\sigma^2\Big(\rho+\frac{1-\rho}n\Big)`,'Common correlation $\\rho$ between all pairs. The part $\\rho\\sigma^2$ never averages out.']],
read:[['blitzstein','Chapter 10, Inequalities and limit theorems','The weak law, the strong law and how they differ, with pictures.'],['wasserman','The chapter on convergence of random variables','Precise definitions of the different kinds of convergence.'],['glasserman','Chapter 1, Foundations','How the law and the standard error turn into a pricing method.']]});

Q.theory('central-limit-theorem',{needs:['exponentials-and-logs','taylor-series','random-variables','law-of-large-numbers'],
body:String.raw`
<h3>The question</h3>
<p>The {{law-of-large-numbers}} says that an average ends up near the true mean. It does not say how the misses are distributed. If your average is off by one standard error, is that common? Is a miss of three rare? To put a probability on an error you need its shape.</p>
<p>You might expect the shape to depend on what is being averaged: coins, waiting times, trading profits. The surprise is that it hardly does. Whatever you start with, as long as its variance is finite, the misses follow one and the same curve.</p>

<h3>Setting it up: looking through a magnifying glass</h3>
<p>Let $X_1,\dots,X_n$ be independent draws with mean $\mu$ and standard deviation $\sigma$. The miss $\bar X_n-\mu$ shrinks like $\frac1{\sqrt n}$, so to see its shape we must enlarge it by just the right factor. Divide by the standard error:</p>
$$Z_n=\frac{\bar X_n-\mu}{\sigma/\sqrt n}=\frac{X_1+\dots+X_n-n\mu}{\sigma\sqrt n}$$
<p>For every $n$ this <b>standardised average</b> has mean 0 and variance 1. The chart shows its histogram. Only the shape can still change with $n$.</p>
<div class="thm"><p><b>Result: the central limit theorem.</b> If the draws are independent with the same distribution and a finite variance, then for every number $z$</p>
$$P(Z_n\le z)\ \longrightarrow\ N(z)=\int_{-\infty}^z\frac1{\sqrt{2\pi}}e^{-u^2/2}du\qquad\text{as }n\to\infty$$</div>

<h3>The proof</h3>
<p>The tool is the moment generating function $M(t)=E[e^{tX}]$ from {{random-variables}}. It turns sums of independent variables into products, and it identifies distributions. We assume here that it is finite near $t=0$. The remark at the end removes this assumption.</p>
<ol class="steps">
<li><p><b>Standardise the draws.</b> Let $Y_i=\frac{X_i-\mu}\sigma$, so $E[Y]=0$ and $E[Y^2]=1$. Then $Z_n=\frac{Y_1+\dots+Y_n}{\sqrt n}$.</p></li>
<li><p><b>Turn the sum into a product.</b> The $Y_i$ are independent with the same generating function $M$, so $$E\big[e^{tZ_n}\big]=E\big[e^{\frac t{\sqrt n}Y_1}\big]\cdots E\big[e^{\frac t{\sqrt n}Y_n}\big]=\Big[M\Big(\frac t{\sqrt n}\Big)\Big]^n$$</p></li>
<li><p><b>Expand near zero.</b> The argument $\frac t{\sqrt n}$ is small when $n$ is large, so a {{taylor-series|Taylor expansion}} is justified. $M(0)=1$, $M'(0)=E[Y]=0$ and $M''(0)=E[Y^2]=1$, hence $$M\Big(\frac t{\sqrt n}\Big)=1+0+\frac{t^2}{2n}+\frac{r_n}n,\qquad r_n\to0$$ This is the heart of the proof. After standardising, the first two moments are the same for every distribution. Everything that makes the original shape special sits in the remainder, and the remainder vanishes.</p></li>
<li><p><b>Raise to the power $n$.</b> Use the limit $\big(1+\frac{a_n}n\big)^n\to e^a$ whenever $a_n\to a$. Here $a_n=\frac{t^2}2+r_n\to\frac{t^2}2$, so $$E\big[e^{tZ_n}\big]\ \longrightarrow\ e^{t^2/2}$$</p></li>
<li><p><b>Recognise the limit.</b> $e^{t^2/2}$ is the generating function of the standard normal, computed in {{distributions}}. When generating functions converge to that of a known distribution near $t=0$, the distribution functions converge too. This is the continuity theorem, which we use without proof.</p></li>
</ol>
<p><b>The general version.</b> Some variables with finite variance, such as a Student t, have no generating function because $E[e^{tX}]$ is infinite. The cure is the characteristic function $\phi(t)=E[e^{itX}]=E[\cos tX]+i\,E[\sin tX]$ with $i^2=-1$. It exists for every variable, since sine and cosine are bounded. The five steps go through line by line, with $1-\frac{t^2}{2n}$ in step 3 and the limit $e^{-t^2/2}$ in step 4. Only the first two moments are used, which is why a finite variance is all the theorem needs.</p>

<h3>Why it is true, in plain words</h3>
<p>Adding independent variables smooths. Two dice already give a triangle, because 7 can be reached in six ways and 12 in only one. Each new term blurs the shape again. Lopsidedness and odd bumps are details of the third and higher moments, and these fade relative to the spread. What survives is the only shape that adding and rescaling leaves unchanged: the sum of two independent normals is again normal. The bell curve is where the smoothing stops, because there is nothing left to smooth.</p>

<h3>How fast?</h3>
<p>Keep one more term in step 3. The skewness of one draw is $\gamma=E[Y^3]$, and the expansion becomes $1+\frac{t^2}{2n}+\frac{\gamma t^3}{6n^{3/2}}+\cdots$. After the power $n$ the leading correction in the exponent is $\frac{\gamma t^3}{6\sqrt n}$. So the skewness of $Z_n$ is $\frac\gamma{\sqrt n}$. In the same way its excess kurtosis is the original one divided by $n$. These are the two numbers under the chart.</p>
<p>The <b>Berry-Esseen theorem</b> turns this into a guarantee for every $n$:</p>
$$\max_z\big|P(Z_n\le z)-N(z)\big|\le\frac{C\,E|Y|^3}{\sqrt n},\qquad C\lt\tfrac12$$
<p>Three lessons hide in these formulas. The speed is $\frac1{\sqrt n}$, so a hundred times more data gain one decimal. Lopsided draws converge more slowly than symmetric ones. And the guarantee is about <em>absolute</em> error. An error of 0.01 is nothing in the centre, where probabilities are near one half, and enormous in the tail, where the probability itself is 0.001.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>Averages of five waiting times.</b> The default settings of the chart. One exponential waiting time has mean 1, standard deviation 1, skewness 2 and excess kurtosis 6.</p>
<p>For $n=5$ the skewness left is $\frac2{\sqrt5}=0.89$ and the excess kurtosis left is $\frac65=1.2$. You can see the lean to the left with the long tail on the right.</p>
<p>The largest gap between the true distribution function and the normal one is $0.060$, near the centre. At $n=100$ it is $0.013$.</p>
<p>Now the right tail. The exact probability of being more than three deviations above the mean is $0.93\%$ for $n=5$ and $0.28\%$ for $n=100$. The normal curve says $0.135\%$. With five draws the normal answer is wrong by a factor of 7, and even with a hundred draws by a factor of 2. The centre is fine long before the tail is.</p></div>

<h3>The square root of time</h3>
<p>Log returns add up: the log return of a year is the sum of its 252 daily log returns. If daily returns are uncorrelated with the same volatility $\sigma_d$, variances add and</p>
$$\sigma_{\text{year}}=\sigma_d\sqrt{252}\approx15.9\,\sigma_d$$
<p>A daily volatility of 1% is a yearly volatility of 15.9%. This part needs only zero correlation. The theorem adds the shape: the yearly log return is closer to normal than the daily one, and so the price, its exponential, is closer to {{distributions|lognormal}}. Empirical studies do find that return distributions look more normal as the horizon grows, but slowly.</p>

<h3>Where it fails</h3>
<ul><li><b>Infinite variance.</b> If the tails are so heavy that the variance is infinite, sums do not become normal. After suitable rescaling they approach one of the so-called <b>stable laws</b>, a family with power-law tails that contains the Cauchy and, as its only member with finite variance, the normal.</li>
<li><b>Dependence.</b> A thousand loans that share one economy are not a thousand independent draws. The sum keeps the shape of the common factor, however many loans you add. See {{credit-risk}}.</li>
<li><b>Rare large outcomes.</b> With a win probability of 5% the sum of 10 draws is still far from normal. As a rule of thumb the expected number of rare events, $np$, should be well above 10.</li></ul>
<div class="trap"><p><b>Common mistake.</b> “Returns are normal because of the central limit theorem.” A daily return is one sum of trades whose number and size vary with news, and trades arrive in clusters. The assumptions fail, and so does the conclusion. The theorem describes sums of many similar independent pieces. It is no licence to call any data normal.</p></div>
<div class="trap"><p><b>Common mistake.</b> Using the normal for extreme risk because $n$ is large. For fixed $n$ there is always a tail far enough out where the approximation is useless. That is exactly where {{value-at-risk}} looks.</p></div>`,
ex:[
[String.raw`<p>A strategy earns 0.1 per trade on average with a standard deviation of 2. After 400 independent trades, what is the probability that the total profit is negative? How many trades bring it down to 2.5%?</p>`,
 String.raw`<p>The total has mean $400\times0.1=40$ and standard deviation $2\sqrt{400}=40$. With 400 terms the normal approximation is reasonable in the centre.</p><p>$P(\text{total}\lt0)=N\big(\frac{0-40}{40}\big)=N(-1)=15.9\%$.</p><p>In general the number of deviations above zero is $\frac{0.1n}{2\sqrt n}=0.05\sqrt n$. For $2.5\%$ we need $1.96$ of them: $\sqrt n=39.2$, so $n\approx1{,}537$ trades.</p><p>A real edge can lose money over 400 trades with probability one in six. The edge of 5% of a standard deviation per trade is what decides how long you must wait, and it enters squared.</p>`],
[String.raw`<p>A book of 1,000 independent loans, each with a 2% chance of default. Approximate the probability of more than 30 defaults with the normal distribution. The exact answer is 1.26%. Why is the approximation off, and in which direction?</p>`,
 String.raw`<p>The number of defaults is a sum of 1,000 independent yes-or-no variables. Mean: $1000\times0.02=20$. Variance: $20\times0.98=19.6$, a standard deviation of $4.43$.</p><p>“More than 30” means 31 or more. The count jumps in whole numbers and the normal is continuous, so start halfway, at $30.5$. This is the continuity correction. The distance is $\frac{30.5-20}{4.43}=2.37$ deviations, and $N(-2.37)=0.89\%$.</p><p>The exact value, $1.26\%$, is 40% larger. The reason is skewness: rare events are lopsided, with $\gamma=\frac{1-2p}{\sqrt{npq}}=\frac{0.96}{4.43}=0.22$ left after 1,000 loans. The right tail is heavier than the normal allows.</p><p>The Poisson distribution with mean 20 gives $1.35\%$, closer and on the safe side. For rare events it is the better approximation, since it keeps the skewness. And all of this assumes independence, which is the larger problem for real loans.</p>`],
[String.raw`<p>A stock gains 50% or loses 40% each year with equal probability, so its mean return is $+5\%$ a year. Use the central limit theorem to estimate the probability that a holder is ahead after 100 years. Compare the mean wealth with the median wealth.</p>`,
 String.raw`<p>Wealth is a product, so take logarithms to get a sum. The yearly log return is $0.4055$ or $-0.5108$. Its mean is $-0.0527$ and its standard deviation is half the distance between the two values, $0.4581$.</p><p>After 100 years the log wealth has mean $-5.27$ and standard deviation $0.4581\times10=4.58$. Being ahead means log wealth above zero: $$P=1-N\Big(\frac{0+5.27}{4.58}\Big)=1-N(1.15)=12.5\%$$</p><p>The exact answer is $13.6\%$: you need at least 56 good years out of 100, and the binomial distribution gives its probability. The approximation is close.</p><p>The mean wealth is $1.05^{100}=131.5$ times the start. The median wealth is $e^{-5.27}=0.005$ times the start. Almost everybody is ruined while the average is splendid, because a few lucky holders own nearly everything. The theorem works for the sum of the logs. The skewness of the wealth itself, after taking the exponential, is gigantic.</p>`],
[String.raw`<p><b>Harder.</b> Daily returns with volatility $\sigma$ have a small correlation $\rho_1=0.1$ between neighbouring days and none beyond. Find the variance of the sum over $n$ days and compare the true yearly volatility with the square-root rule. Which way does the error go for a market that tends to reverse, $\rho_1=-0.1$?</p>`,
 String.raw`<p>The variance of the sum is the sum of all covariances. There are $n$ variances $\sigma^2$, and $n-1$ neighbouring pairs, each counted twice with covariance $\rho_1\sigma^2$: $$\operatorname{Var}(S_n)=n\sigma^2+2(n-1)\rho_1\sigma^2=n\sigma^2\Big[1+2\rho_1\Big(1-\frac1n\Big)\Big]$$</p><p>For $n=252$ and $\rho_1=0.1$ the bracket is $1.199$. The yearly volatility is $\sqrt{1.199}=1.095$ times the square-root rule. A daily volatility of 1% gives $17.4\%$ a year where the rule says $15.9\%$.</p><p>With $\rho_1=-0.1$ the bracket is $0.801$, its root is $0.895$, and the rule overstates the risk by about a tenth of its value.</p><p>Trending returns are riskier over long horizons than their daily moves suggest, and reversing returns are safer. The shape still converges to the normal, because dependence that dies out quickly does not destroy the theorem. Only the scale must be corrected. Comparing the volatility at two horizons is therefore a simple test of whether a market trends or reverts. Correlation through time is the subject of {{time-series}}.</p>`]],
f:[['Central limit theorem',String.raw`\frac{\bar X_n-\mu}{\sigma/\sqrt n}\to N(0,1)`,'Independent draws with a finite variance. Says nothing about a single draw.'],
 ['What is left of the original shape',String.raw`\text{skewness}(\bar X_n)=\frac{\gamma}{\sqrt n},\qquad \text{excess kurtosis}(\bar X_n)=\frac{\kappa}{n}`,'$\\gamma$ and $\\kappa$ are the skewness and excess kurtosis of one draw.'],
 ['Berry-Esseen bound',String.raw`\max_z|P(Z_n\le z)-N(z)|\le\frac{C\,E|X-\mu|^3}{\sigma^3\sqrt n},\quad C<\tfrac12`,'An absolute bound. It is useless for tail probabilities.'],
 ['Square root of time',String.raw`\sigma_T=\sigma_d\sqrt T`,'$T$ in days. Needs uncorrelated returns with constant volatility.']],
read:[['blitzstein','Chapter 10, Inequalities and limit theorems','The same proof with generating functions, plus many examples of approximation.'],['berry','','The original bound on the speed of convergence.'],['cont','','On how the distribution of returns changes with the time scale.'],['mit18s096','Lectures on probability theory','The theorem in a finance course, with attention to where it fails.']]});

Q.theory('fat-tails',{needs:['distributions','law-of-large-numbers','central-limit-theorem'],
body:String.raw`
<h3>The question</h3>
<p>Suppose daily returns were normal. Then a fall of four standard deviations would come once in 125 years, and one of seven about once in three billion years. Anyone who has watched markets for a decade or two has seen falls that the model says should almost never happen.</p>
<p>The normal distribution is wrong in one specific way: it makes large moves far too rare. We need to say what “too rare” means, find a model that gets it right, and learn how to measure it. Risk management depends on the answer, because the money is lost in the tail.</p>

<h3>Setting it up: two kinds of tail</h3>
<p>The <b>tail</b> of a distribution is the function $P(X\gt x)$ for large $x$: how fast does the probability of an extreme value disappear?</p>
<p><b>Thin tails.</b> For the standard normal, $P(Z\gt x)\approx\frac{\varphi(x)}x$ for large $x$. (To see it, note that for $u\ge x$ the density satisfies $\varphi(u)\le\frac ux\varphi(u)$, and $\int_x^\infty u\,\varphi(u)\,du=\varphi(x)$. This gives an upper bound that becomes exact as $x$ grows.) The probability falls like $e^{-x^2/2}$. Each further step costs more than the last.</p>
<p><b>Fat tails.</b> A distribution has a <em>power-law tail</em> with <b>tail index</b> $\alpha$ if</p>
$$P(X\gt x)\approx C\,x^{-\alpha}\qquad\text{for large }x$$
<p>Compare how the two react when the size of the move doubles. For a power law $\frac{P(X\gt2x)}{P(X\gt x)}=2^{-\alpha}$, whatever $x$ is. With $\alpha=3$ a move twice as large is 8 times rarer, and one twice as large again is another 8 times rarer. For the normal, going from 4 to 8 standard deviations makes the event about $5\times10^{10}$ times rarer. A power law has no scale at which extremes stop. On a chart with logarithms on both axes it is a straight line of slope $-\alpha$.</p>

<h3>Which moments exist</h3>
<div class="thm"><p><b>Result.</b> If the tails follow a power law with index $\alpha$, then $E[|X|^k]$ is finite for $k\lt\alpha$ and infinite for $k\ge\alpha$.</p></div>
<ol class="steps">
<li><p><b>Find the density.</b> The density is minus the slope of the tail: $f(x)\approx C\alpha x^{-\alpha-1}$.</p></li>
<li><p><b>Look at the far part of the integral.</b> Beyond some large level $u$, $$\int_u^\infty x^kf(x)\,dx\approx C\alpha\int_u^\infty x^{k-\alpha-1}dx$$ The part below $u$ is always finite.</p></li>
<li><p><b>Decide.</b> The integral of $x^{k-\alpha-1}$ up to infinity is finite only if the exponent is below $-1$, that is $k\lt\alpha$. At $k=\alpha$ it is the integral of $\frac1x$, a logarithm, which already diverges.</p></li>
</ol>
<p>So the index decides which statistics make sense. With $\alpha\le2$ there is no variance, and with $\alpha\le4$ there is no kurtosis. A computer will still print a number for them. That number does not settle as data arrive. It jumps whenever a new record is set.</p>

<h3>Kurtosis, and what it can say</h3>
<div class="def"><p><b>Definition: excess kurtosis.</b> $\kappa=\frac{E[(X-\mu)^4]}{\sigma^4}-3$.</p></div>
<p>The fourth power gives extreme values an enormous weight: a day at five standard deviations counts 625 times as much as a day at one. The 3 is the value for a normal, so that the normal scores zero. It can be read off the generating function in {{distributions}}: $E[e^{tZ}]=e^{t^2/2}=1+\frac{t^2}2+\frac{t^4}8+\cdots$, and the coefficient of $t^4$ is also $\frac{E[Z^4]}{4!}$. Hence $E[Z^4]=\frac{24}8=3$.</p>

<h3>Where fat tails come from: uncertain volatility</h3>
<p>Take a normal move whose volatility is itself random. Write $X=\sqrt V\,Z$ with $Z$ standard normal and $V\ge0$ an independent random variance. By independence $E[X^2]=E[V]$ and $E[X^4]=E[V^2]\,E[Z^4]=3E[V^2]$. Therefore</p>
$$\kappa=3\,\frac{E[V^2]}{E[V]^2}-3=3\,\frac{\operatorname{Var}(V)}{E[V]^2}\ \ge\ 0$$
<p><b>Every mixture of calm and wild normal days has fatter tails than a normal day.</b> No news shocks or panics are needed, only a volatility that varies. If 80% of days have a volatility of 0.5% and 20% have 2%, the overall variance is $0.8\times0.25+0.2\times4=1$, and $E[V^2]=0.8\times0.0625+0.2\times16=3.25$, so $\kappa=6.75$. Clark modelled cotton prices in this way in 1973, with a random variance driven by the pace of trading. The idea returns in {{volatility-clustering}} and {{markov-chains}}.</p>
<p>The most useful special case leads to the Student t.</p>
<div class="thm"><p><b>Result: the Student t is a normal with random precision.</b> Let $G=1/V$ have a gamma density $h(g)=\frac{(\nu/2)^{\nu/2}}{\Gamma(\nu/2)}g^{\nu/2-1}e^{-\nu g/2}$, which has mean 1. Then $X=Z/\sqrt G$ has the density</p>
$$f(x)=\frac{\Gamma(\frac{\nu+1}2)}{\Gamma(\frac\nu2)\sqrt{\nu\pi}}\Big(1+\frac{x^2}\nu\Big)^{-\frac{\nu+1}2}$$</div>
<ol class="steps">
<li><p><b>Condition on the precision.</b> Given $G=g$, $X$ is normal with variance $\frac1g$, so its density is $\sqrt{\frac g{2\pi}}\,e^{-gx^2/2}$.</p></li>
<li><p><b>Average over $g$.</b> This is total probability for densities: $$f(x)=\int_0^\infty\sqrt{\frac g{2\pi}}\,e^{-gx^2/2}\,h(g)\,dg=\frac{(\nu/2)^{\nu/2}}{\sqrt{2\pi}\,\Gamma(\nu/2)}\int_0^\infty g^{\frac{\nu+1}2-1}e^{-g\frac{\nu+x^2}2}dg$$ The powers of $g$ and the two exponentials have been collected.</p></li>
<li><p><b>Use the gamma integral.</b> $\int_0^\infty g^{a-1}e^{-bg}dg=\Gamma(a)\,b^{-a}$, which is the definition of $\Gamma(a)$ after substituting $bg$. Here $a=\frac{\nu+1}2$ and $b=\frac{\nu+x^2}2$.</p></li>
<li><p><b>Tidy up.</b> $b^{-a}=\big(\frac\nu2\big)^{-\frac{\nu+1}2}\big(1+\frac{x^2}\nu\big)^{-\frac{\nu+1}2}$. The powers of $\frac\nu2$ combine to $\sqrt{\frac2\nu}$, and $\frac1{\sqrt{2\pi}}\sqrt{\frac2\nu}=\frac1{\sqrt{\nu\pi}}$. That is the stated density.</p></li>
</ol>
<p>For large $x$ the density behaves like $x^{-(\nu+1)}$, so $P(X\gt x)$ falls like $x^{-\nu}$: <b>the degrees of freedom are the tail index</b>. The variance is $\frac\nu{\nu-2}$ for $\nu\gt2$ and the excess kurtosis $\frac6{\nu-4}$ for $\nu\gt4$. To compare with a normal of the same volatility, the chart rescales the t by $\sqrt{\frac{\nu-2}\nu}$. Blattberg and Gonedes tested the Student t as a model for stock prices in 1974, against the infinite-variance laws that Mandelbrot had proposed.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>A fall of four standard deviations.</b> The default settings: $\nu=3.5$ and a move of $k=4$.</p>
<p>Normal: $N(-4)=3.17\times10^{-5}$. With 252 trading days a year that is once in $\frac1{252\times3.17\times10^{-5}}=125$ years.</p>
<p>Student t with the same volatility: four standard deviations are $4\sqrt{\frac{3.5}{1.5}}=6.11$ on the t scale, and $P(T\lt-6.11)=0.00278$. That is once in 360 trading days, about 17 months. The fat-tailed model expects such a day 88 times as often.</p>
<p>At $k=1.5$ the two models differ by less than half: 6.7% against 4.7% of days, and here it is the <em>normal</em> that gives the larger number. In quiet times nobody can tell which model is right.</p></div>

<h3>Measuring the tail</h3>
<p>Take the $k$ largest losses $x_1,\dots,x_k$ out of the data, all above a threshold $u$. If the tail is a power law beyond $u$, then $P(X\gt x\mid X\gt u)=(x/u)^{-\alpha}$. Substitute $y=\ln\frac xu$: the probability of exceeding $y$ is $e^{-\alpha y}$. So <b>the logarithms of the relative excesses are exponential with rate $\alpha$</b>, and their mean is $\frac1\alpha$. Estimating a mean by an average gives the <b>Hill estimator</b>:</p>
$$\hat\alpha=\frac k{\sum_{i=1}^k\ln(x_i/u)},\qquad\text{standard error about }\frac{\hat\alpha}{\sqrt k}$$
<p>The hard part is choosing $u$. If it is low you include ordinary days that do not follow the power law. If it is high only a handful of points remain. There is no choice that removes both problems, so careful people report the estimate for a range of thresholds. Clauset, Shalizi and Newman describe how to choose the threshold by a rule and how to test whether a power law fits at all.</p>
<p><b>What has been found.</b> Mandelbrot proposed in 1963 that cotton price changes have infinite variance, with $\alpha$ below 2. Later work with more data points to thinner but still fat tails. Cont’s survey reports tail indices above 2 and below 5 for most series studied. Gopikrishnan and co-authors find $\alpha\approx3$ for the S&amp;P 500 at horizons up to about four days, and a slow approach to the normal at longer ones. An index near 3 means a finite variance and an infinite kurtosis.</p>

<h3>What it changes in practice</h3>
<ul><li><b>Risk numbers.</b> The difference between models is small at the 95% level and large at 99.9%. See {{value-at-risk}}.</li>
<li><b>Estimates.</b> When $\alpha\lt4$ the sample variance itself has infinite variance, so measured volatility jumps after every extreme day and settles slowly.</li>
<li><b>Stress.</b> Several extreme days are likelier to follow each other, because high volatility lasts. The Student t alone, with independent days, misses this.</li></ul>
<div class="trap"><p><b>Common mistake.</b> Saying “that was a 10-sigma event” as if nature had been unlucky. Under the normal, a move of ten standard deviations has probability of about $10^{-23}$. When it happens, the reasonable conclusion is that the model was wrong. Exercise 3 makes this precise.</p></div>
<div class="trap"><p><b>Common mistake.</b> Judging tails from kurtosis in a short sample. With an index near 3 the true kurtosis is infinite, and the sample value mostly reports whether the biggest day happened to fall inside your window.</p></div>`,
ex:[
[String.raw`<p>Large losses of an index follow a power law with $\alpha=3$. A daily loss of more than 3% occurs on average four times a year. How often should you expect a loss of more than 6%? More than 9%? How would the answers change with $\alpha=4$?</p>`,
 String.raw`<p>For a power law, multiplying the size by $m$ divides the frequency by $m^\alpha$. The constant $C$ is not needed.</p><p>A loss of 6% is twice as large, so its frequency is $4\times2^{-3}=0.5$ a year: once in two years. A loss of 9% is three times as large: $4\times3^{-3}=0.148$ a year, once in $6.75$ years.</p><p>With $\alpha=4$ the factors are $2^{-4}=\frac1{16}$ and $3^{-4}=\frac1{81}$, giving once in 4 years and once in $20$ years.</p><p>The scaling rule lets you extend from losses you have seen to losses you have not. It also shows the danger: moving $\alpha$ from 3 to 4, a difference that a few years of data cannot rule out, changes the frequency of the 9% day by a factor of three.</p>`],
[String.raw`<p>You take the five losses above a threshold of 3%: 3.1, 3.4, 4.0, 5.2 and 8.0 percent. Compute the Hill estimate and its standard error. What does it say about the probability that a loss above 3% is in fact above 6%?</p>`,
 String.raw`<p>Compute $\ln(x_i/3)$ for each: $0.0328,\ 0.1252,\ 0.2877,\ 0.5500,\ 0.9808$. Their sum is $1.9765$.</p><p>The estimate is $\hat\alpha=\frac5{1.9765}=2.53$ with a standard error of $\frac{2.53}{\sqrt5}=1.13$.</p><p>Given a loss above 3%, the probability of being above 6% is $2^{-2.53}=17\%$.</p><p>The error bar deserves the last word. A range of two standard errors goes from $0.3$ to $4.8$. That covers “no mean at all” and “quite harmless”. Half of the sum came from the single largest loss. Tail estimates from a few events are little more than guesses, and honest ones say so.</p>`],
[String.raw`<p>You are 99% sure that daily returns are normal and give 1% to the alternative that they follow a Student t with $\nu=3$ and the same volatility. Then a single day comes in at five standard deviations. The density of the t at that point is $9.42\times10^{-4}$ and that of the normal $1.49\times10^{-6}$. What do you believe now?</p>`,
 String.raw`<p>Use Bayes’ rule in its odds form from {{conditional-probability}}. For continuous data the evidence is the ratio of densities at the observed value.</p><p>Odds before, t against normal: $\frac{0.01}{0.99}=0.0101$.</p><p>Strength of the evidence: $\frac{9.42\times10^{-4}}{1.49\times10^{-6}}=633$. The observation is 633 times more plausible under the t.</p><p>Odds after: $0.0101\times633=6.4$, which is a probability of $\frac{6.4}{7.4}=86\%$ for the fat-tailed model.</p><p>One day has overturned 99% certainty. A hundred ordinary days would hardly have moved it: at one standard deviation the ratio is $0.66$, mild evidence for the normal. Information about tails arrives rarely and all at once. Someone who has seen only quiet years and concludes that returns are normal has confused the absence of evidence with evidence.</p>`],
[String.raw`<p><b>Harder.</b> $X_1,\dots,X_n$ are independent with $P(X\gt x)\approx Cx^{-\alpha}$. Argue that for very large $x$, $P(X_1+\dots+X_n\gt x)\approx n\,C\,x^{-\alpha}$, and explain how this agrees with the central limit theorem when $\alpha\gt2$. What does it say about how large ten-day losses come about?</p>`,
 String.raw`<p><b>The cheapest way to be huge.</b> Consider $n=2$. The sum can exceed $x$ through one very large term, with probability about $2\,C\,x^{-\alpha}$. Or it can do so with both terms near $\frac x2$, with probability of the order $\big(C(\frac x2)^{-\alpha}\big)^2$, which is proportional to $x^{-2\alpha}$. As $x$ grows, the second becomes negligible compared with the first.</p><p>The same comparison holds for $n$ terms. An extreme sum is produced by one extreme term, while the others are ordinary, and there are $n$ candidates for that term. Hence the factor $n$. (A full proof bounds the contribution of the ordinary terms.)</p><p><b>The central limit theorem.</b> It says that the sum, measured in units of $\sigma\sqrt n$, looks normal for any <em>fixed</em> number of standard deviations when $n$ is large. The power law describes levels far beyond that range. The centre becomes normal, the far tail never does, and the border between them moves outward slowly as $n$ grows.</p><p>A simulation shows the size of the effect. For sums of ten independent t variables with $\nu=3$, a fall of more than five standard deviations of the sum has probability about $6.7\times10^{-4}$. The one-big-day formula gives $5.3\times10^{-4}$. The normal gives $2.9\times10^{-7}$.</p><p>So a terrible two weeks usually contains one terrible day, and is seldom the sum of ten bad ones. With thin tails it would be the other way round. For risk control this means that reacting gradually during the fall often comes too late.</p>`]],
f:[['Power-law tail',String.raw`P(X>x)\approx C\,x^{-\alpha},\qquad E|X|^k<\infty\iff k<\alpha`,'$\\alpha$ is the tail index. Multiplying the size by $m$ divides the frequency by $m^\\alpha$.'],
 ['Kurtosis of a mixture',String.raw`X=\sqrt V\,Z:\qquad\kappa=\frac{3\operatorname{Var}(V)}{E[V]^2}\ge0`,'$V$ is a random variance independent of the standard normal $Z$. Changing volatility alone creates fat tails.'],
 ['Student t',String.raw`f(x)\propto\Big(1+\frac{x^2}\nu\Big)^{-\frac{\nu+1}2},\quad\operatorname{Var}=\frac\nu{\nu-2},\quad\kappa=\frac6{\nu-4}`,'Tail index $\\nu$. The variance needs $\\nu>2$, the kurtosis $\\nu>4$.'],
 ['Hill estimator',String.raw`\hat\alpha=\frac{k}{\sum_{i=1}^k\ln(x_i/u)}`,'The $k$ observations $x_i$ above the threshold $u$. Standard error about $\\hat\\alpha/\\sqrt k$.']],
read:[['mfe','The chapter on extreme value theory','How tails are modelled and estimated in professional risk management.'],['cont','','The best short survey of what return data really look like. Read this one first.'],['gopi','','A careful measurement of the tail index near 3, over time scales from a minute to a month.'],['hill75','','The original paper on the estimator used above.']]});

Q.theory('bayesian-updating',{needs:['conditional-probability','distributions','joint-and-correlation'],
body:String.raw`
<h3>The question</h3>
<p>You believe that a strategy wins about half of its trades. Then you watch 40 trades and 24 of them win. That is 60%. Do you now believe 60%? Surely not completely, because 40 trades are few and you had reasons for your first opinion. Do you still believe 50%? Not that either. The right answer lies in between, and the question is where.</p>
<p>In {{conditional-probability}}, Bayes’ rule updated the probability of a yes-or-no statement. Here the unknown is a number that can take any value. The same rule then moves a whole curve of plausibility.</p>

<h3>Setting it up</h3>
<p>Let $\theta$ be the unknown quantity, for example the true win rate. We describe what we know about it by a probability density. That is a different use of probability from coin tossing: $\theta$ is a fixed number, and the density expresses our uncertainty about it.</p>
<div class="def"><p><b>Definition: prior, likelihood, posterior.</b></p>
<ul><li>The <b>prior</b> $p(\theta)$ is what you believe before the data.</li><li>The <b>likelihood</b> $p(x\mid\theta)$ is the probability of the observed data $x$ if the true value were $\theta$. It is read as a function of $\theta$.</li><li>The <b>posterior</b> $p(\theta\mid x)$ is what you should believe after the data.</li></ul></div>
<div class="thm"><p><b>Result: Bayes’ rule for densities.</b></p>
$$p(\theta\mid x)=\frac{p(x\mid\theta)\,p(\theta)}{\int p(x\mid u)\,p(u)\,du}\qquad\text{or in short}\qquad\text{posterior}\propto\text{likelihood}\times\text{prior}$$</div>
<p>Proof. Write the joint density of $\theta$ and $x$ in two ways, exactly as for events: $p(\theta\mid x)\,p(x)=p(x\mid\theta)\,p(\theta)$. Divide by $p(x)$, and find $p(x)$ by summing the right side over all possible values of $\theta$. The denominator does not depend on $\theta$. It only makes the area equal to 1. So we may ignore constants during the calculation and restore the correct one at the end. The sign $\propto$, “proportional to”, records that.</p>

<h3>Win rates: the Beta distribution</h3>
<p>For a probability $\theta$ between 0 and 1 a convenient family of priors is the <b>Beta distribution</b> with parameters $a,b\gt0$:</p>
$$p(\theta)=\frac{\theta^{a-1}(1-\theta)^{b-1}}{B(a,b)},\qquad B(a,b)=\int_0^1u^{a-1}(1-u)^{b-1}du=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$$
<p>Its mean is $\frac{B(a+1,b)}{B(a,b)}=\frac a{a+b}$, because $\Gamma(a+1)=a\Gamma(a)$. The same trick gives the variance $\frac{m(1-m)}{a+b+1}$ with $m=\frac a{a+b}$. So $m$ sets the centre and $a+b$ the certainty. Beta(1,1) is flat: every win rate equally plausible.</p>
<div class="thm"><p><b>Result: the Beta-binomial update.</b> Prior Beta$(a,b)$ and $w$ wins and $l$ losses in independent trades give the posterior Beta$(a+w,\;b+l)$.</p></div>
<ol class="steps">
<li><p><b>Likelihood.</b> A given sequence with $w$ wins and $l$ losses has probability $\theta^w(1-\theta)^l$. (Counting only the totals would add a factor $\binom{w+l}w$, which does not contain $\theta$ and drops out.)</p></li>
<li><p><b>Multiply by the prior.</b> $$p(\theta\mid x)\propto\theta^w(1-\theta)^l\cdot\theta^{a-1}(1-\theta)^{b-1}=\theta^{a+w-1}(1-\theta)^{b+l-1}$$</p></li>
<li><p><b>Recognise the shape.</b> As a function of $\theta$ this is a Beta density with parameters $a+w$ and $b+l$. A density must have area 1, so the missing constant can only be $\frac1{B(a+w,\,b+l)}$. No integral has to be solved.</p></li>
</ol>
<p>The parameters behave like results you had already seen: $a$ earlier wins and $b$ earlier losses. A prior whose shape survives the update is called <b>conjugate</b>. The posterior mean splits into two parts. With $n=w+l$,</p>
$$\frac{a+w}{a+b+n}=\frac{a+b}{a+b+n}\cdot\underbrace{\frac a{a+b}}_{\text{prior guess}}+\frac n{a+b+n}\cdot\underbrace{\frac wn}_{\text{observed rate}}$$
<p>It is a weighted average, and the weights are the amounts of evidence on each side. With little data the prior dominates. With much data it is forgotten. Updating after every trade or once at the end gives the same result, since only the totals $w$ and $l$ enter. Today’s posterior is tomorrow’s prior.</p>

<h3>Returns: the normal case and precision</h3>
<p>Expected returns, factor exposures and hidden price levels can take any real value. Here the normal distribution plays the role of the Beta. This calculation is worth learning by heart: {{black-litterman}} and the {{kalman-filter}} are this formula in larger clothes.</p>
<p>Let the unknown be $\mu$ with prior $\mu\sim N(m_0,\tau_0^2)$. We observe $x=\mu+\text{noise}$, where the noise is normal with mean 0 and <em>known</em> variance $s^2$. Call one over a variance the <b>precision</b>.</p>
<div class="thm"><p><b>Result: the normal-normal update.</b> The posterior is normal, $\mu\mid x\sim N(m_1,\tau_1^2)$, with</p>
$$\frac1{\tau_1^2}=\frac1{\tau_0^2}+\frac1{s^2},\qquad m_1=\frac{\frac1{\tau_0^2}m_0+\frac1{s^2}x}{\frac1{\tau_0^2}+\frac1{s^2}}$$
<p>Precisions add, and the new mean is the average of prior mean and observation, weighted by precision.</p></div>
<ol class="steps">
<li><p><b>Multiply the densities.</b> Dropping constants, $$p(\mu\mid x)\propto\exp\Big(-\frac{(x-\mu)^2}{2s^2}-\frac{(\mu-m_0)^2}{2\tau_0^2}\Big)$$</p></li>
<li><p><b>Collect powers of $\mu$.</b> Expand both squares. Terms without $\mu$ are constants and drop out: $$-\frac12\Big[\mu^2\underbrace{\Big(\frac1{s^2}+\frac1{\tau_0^2}\Big)}_{A}-2\mu\underbrace{\Big(\frac x{s^2}+\frac{m_0}{\tau_0^2}\Big)}_{B}\Big]$$</p></li>
<li><p><b>Complete the square.</b> $A\mu^2-2B\mu=A\big(\mu-\frac BA\big)^2-\frac{B^2}A$, and the last term is again a constant.</p></li>
<li><p><b>Read off the result.</b> What remains, $\exp\big(-\frac A2(\mu-\frac BA)^2\big)$, is a normal density with mean $\frac BA$ and variance $\frac1A$. These are $m_1$ and $\tau_1^2$.</p></li>
</ol>
<p>With $n$ observations of variance $\sigma^2$ each, use their average, whose variance is $s^2=\frac{\sigma^2}n$. An equivalent form shows the update as a correction:</p>
$$m_1=m_0+K\,(x-m_0),\qquad K=\frac{\tau_0^2}{\tau_0^2+s^2},\qquad\tau_1^2=(1-K)\,\tau_0^2$$
<p>$x-m_0$ is the surprise, and $K$, between 0 and 1, is the share of it you accept. If the data are precise compared with your prior, $K$ is near 1. If they are noisy, $K$ is near 0. This $K$ is the Kalman gain. For several unknowns at once the same algebra holds with matrices: inverse covariance matrices add, and means are averaged with them as weights. Finally, the next observation has two sources of uncertainty, $\mu$ and the noise, so its variance is $\tau_1^2+s^2$.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>Forty trades.</b> The default settings: a prior guess of 50% worth 20 trades, so Beta(10,10), and 24 wins in 40 trades.</p>
<p>Posterior: Beta$(10+24,\,10+16)$ = Beta(34,26). Its mean is $\frac{34}{60}=56.7\%$, which is $\frac{20}{60}\times50\%+\frac{40}{60}\times60\%$.</p>
<p>Its standard deviation is $\sqrt{\frac{0.567\times0.433}{61}}=6.3$ percentage points. The central 95% of the posterior runs from $44.1\%$ to $68.8\%$, and the probability that the win rate exceeds 50% is $85.1\%$. The evidence points to an edge and does not prove one.</p></div>
<div class="eg"><p><b>A manager’s track record.</b> Before seeing data you believe that the yearly excess return $\mu$ of a manager is normal with mean 0 and standard deviation 5%. Over 4 years the manager averages $+12\%$ with a volatility of 20%.</p>
<p>The average has variance $s^2=\frac{0.20^2}4=0.01$, a standard error of 10%. The gain is $K=\frac{0.0025}{0.0025+0.01}=0.2$.</p>
<p>The posterior mean is $0.2\times12\%=2.4\%$, with standard deviation $\sqrt{0.8}\times5\%=4.5\%$. Four excellent years are worth 2.4%, because one fifth of the result is information and four fifths are noise. After 16 years with the same average the estimate would be $6\%$, and after 64 years $9.6\%$.</p></div>

<h3>Credible and confidence intervals</h3>
<p>A 95% <b>credible interval</b> contains the unknown with probability 95%, given your prior and the data. It answers the question people actually ask. A 95% <b>confidence interval</b>, treated in {{confidence-and-tests}}, is a recipe that catches the true value in 95% of repeated experiments. It uses no prior and makes no probability statement about this one case. With much data and a mild prior the two are nearly equal in numbers. With little data they can differ a lot, and then the prior is doing the work, for better or worse.</p>

<h3>How it is used, and where it goes wrong</h3>
<p>The most valuable habit it teaches is <b>shrinkage</b>: pull extreme estimates towards something sensible, and pull harder when the data are noisy. That applies to expected returns, betas, default rates and analyst rankings alike. When prior and likelihood do not fit together neatly, the integral is computed on a grid or by simulation, but the logic is the same.</p>
<div class="trap"><p><b>Common mistake.</b> A prior that rules things out. If $p(\theta)=0$ somewhere, the product is zero there whatever the data say. Never give zero probability to anything that is merely unlikely.</p></div>
<div class="trap"><p><b>Common mistake.</b> Using the data twice. If you looked at the track record before choosing your “prior”, the same evidence is counted two times and you become too sure. The prior must come from somewhere else, such as the results of similar strategies.</p></div>
<p>There is also no prior without content. A flat prior on the win rate is not flat on the odds. Report how the conclusion changes under two or three reasonable priors. If it changes a lot, the data have not decided yet.</p>`,
ex:[
[String.raw`<p>Start from a Beta(2,2) prior for a win rate and observe 7 wins in 10 trades. Find the posterior, its mean and its standard deviation. Compare the mean with the observed 70%. What would 70 wins in 100 give?</p>`,
 String.raw`<p>Add wins to the first parameter and losses to the second: Beta$(2+7,\,2+3)$ = Beta(9,5).</p><p>Mean: $\frac9{14}=64.3\%$. Standard deviation: $\sqrt{\frac{0.643\times0.357}{15}}=12.4$ points.</p><p>The estimate is below 70% because the prior acts like four earlier trades with two wins, which pulls the rate towards 50%.</p><p>With 70 wins in 100 the posterior is Beta(72,32), with mean $\frac{72}{104}=69.2\%$ and standard deviation $\sqrt{\frac{0.692\times0.308}{105}}=4.5$ points. The same observed rate, ten times the evidence: the prior has nearly disappeared and the uncertainty has shrunk by almost a factor of three, close to $\sqrt{10}$.</p>`],
[String.raw`<p>A bank opens a new line of business and makes 100 independent loans. After a year none has defaulted. A manager wants to set the default probability to zero. Use a flat prior to find a better estimate and an upper limit that is exceeded with probability only 5%.</p>`,
 String.raw`<p>Here a “success” is a default. The flat prior is Beta(1,1). With 0 defaults and 100 survivals the posterior is Beta(1,101).</p><p>Its mean is $\frac1{102}=0.98\%$. In general, after $n$ trials without an event the estimate is $\frac1{n+2}$. This is called the rule of succession.</p><p>For the upper limit, the posterior density is $101(1-\theta)^{100}$, so $P(\theta\gt t)=(1-t)^{101}$. Set this equal to $0.05$: $t=1-0.05^{1/101}=2.92\%$.</p><p>So the data are compatible with a default rate close to 3%. Zero observed cases never mean zero risk. They mean that the risk is probably below about $\frac3n$, a handy rule of thumb, because $-\ln0.05\approx3$. If the bank also knows that similar loans default at 2% elsewhere, an informative prior would raise the estimate further.</p>`],
[String.raw`<p>Two analysts forecast the return of a stock. One says 10% with a standard error of 4%, the other 4% with a standard error of 2%. Their errors are independent and normal, and you have no other opinion. Combine them. Are you surer or less sure than the better analyst, although the two disagree?</p>`,
 String.raw`<p>Treat the first forecast as the prior and the second as the observation. Work with precisions, in units of percent: $\frac1{4^2}=0.0625$ and $\frac1{2^2}=0.25$, together $0.3125$.</p><p>The weights are $\frac{0.0625}{0.3125}=0.2$ and $\frac{0.25}{0.3125}=0.8$. The combined forecast is $0.2\times10+0.8\times4=5.2\%$.</p><p>Its standard deviation is $\frac1{\sqrt{0.3125}}=1.79\%$, smaller than the 2% of the better analyst.</p><p>The model says you are surer, whatever the two numbers are. Precisions add, and the size of the disagreement does not appear in the formula. That is the surprising part, and it is a weakness as well. Forecasts 6 points apart are $\frac6{\sqrt{16+4}}=1.3$ standard errors apart, which is unremarkable. Had they been 20 points apart, the sensible reaction would be to doubt the stated standard errors, not to be reassured. The formula trusts its inputs. You should check them.</p>`],
[String.raw`<p><b>Harder.</b> After the 40 trades your belief about the win rate is Beta(34,26). What is the probability that the next trade wins? That the next <em>two</em> trades both win? Why is the second number larger than the square of the first, although trades are independent?</p>`,
 String.raw`<p><b>One trade.</b> If the win rate were known to be $\theta$, the answer would be $\theta$. It is unknown, so average over the posterior by total probability: $P(\text{win})=E[\theta]=\frac{34}{60}=0.5667$.</p><p><b>Two trades.</b> Given $\theta$, both win with probability $\theta^2$. Averaging: $E[\theta^2]=\frac{B(a+2,b)}{B(a,b)}=\frac{a(a+1)}{(a+b)(a+b+1)}=\frac{34\times35}{60\times61}=0.3251$.</p><p>The square of the first number is $0.3211$, which is smaller. The difference, $0.0040$, is exactly the posterior variance, because $E[\theta^2]=E[\theta]^2+\operatorname{Var}(\theta)$.</p><p><b>Why.</b> The trades are independent <em>given</em> $\theta$. But you do not know $\theta$. If the first trade wins, that is evidence for a high win rate, and you raise your forecast for the second: from $\frac{34}{60}$ to $\frac{35}{61}$. Indeed $\frac{34}{60}\times\frac{35}{61}=0.3251$.</p><p>Uncertainty about a common parameter makes results correlated from your point of view. In a portfolio of many positions that share one uncertain edge, this correlation does not diversify away. It is called parameter uncertainty, and it makes long streaks of wins and of losses more likely than a calculation with a fixed win rate suggests.</p>`]],
f:[['Bayes for a continuous unknown',String.raw`p(\theta\mid x)\propto p(x\mid\theta)\,p(\theta)`,'Posterior proportional to likelihood times prior. The constant makes the area 1.'],
 ['Beta-binomial update',String.raw`\text{Beta}(a,b)\to\text{Beta}(a+w,\,b+l),\qquad E[\theta]=\frac{a+w}{a+b+w+l}`,'$w$ wins and $l$ losses observed. The prior is worth $a+b$ trades.'],
 ['Normal-normal update',String.raw`\frac1{\tau_1^2}=\frac1{\tau_0^2}+\frac1{s^2},\qquad m_1=\tau_1^2\Big(\frac{m_0}{\tau_0^2}+\frac x{s^2}\Big)`,'Prior $N(m_0,\\tau_0^2)$, observation $x$ with known noise variance $s^2$. For an average of $n$ draws $s^2=\\sigma^2/n$.'],
 ['The same update as a correction',String.raw`m_1=m_0+K(x-m_0),\qquad K=\frac{\tau_0^2}{\tau_0^2+s^2}`,'$K$ is the share of the surprise that you accept, called the Kalman gain.']],
read:[['blitzstein','Chapters 2, 8 and 9, Conditional probability, Transformations, Conditional expectation','Chapter 8 introduces the Beta distribution and conjugate priors with the same win-and-loss story.'],['wasserman','The chapter on Bayesian inference','A short, critical comparison with the methods that use no prior.'],['bayes','','The original, published after its author’s death. Hard to read, good to have seen.']]});

Q.theory('markov-chains',{needs:['vectors-and-matrices','eigenvalues','conditional-probability','distributions'],
body:String.raw`
<h3>The question</h3>
<p>Markets have moods. Calm days follow calm days for months, then a storm breaks out and lasts for weeks. If today is stormy, what is the chance of a calm market in ten days? How long do storms last? What share of all days is stormy in the long run?</p>
<p>Independent draws cannot answer this, because then today would say nothing about tomorrow. A full history of everything that ever happened would be impossible to handle. Between the two lies a simple compromise that turns out to be very powerful: tomorrow depends on today, and on nothing else.</p>

<h3>Setting it up</h3>
<div class="def"><p><b>Definition: Markov chain.</b> A sequence $X_0,X_1,X_2,\dots$ that moves among a finite number of states is a Markov chain if</p>
$$P(X_{t+1}=j\mid X_t=i,\ \text{and the whole past})=P(X_{t+1}=j\mid X_t=i)=p_{ij}$$
<p>The numbers $p_{ij}$ form the <b>transition matrix</b> $\mathbf P$: row $i$ is where you are, column $j$ is where you go. Every row adds up to 1.</p></div>
<p>With states “calm” and “storm”, a probability $a$ that calm stays calm and $b$ that a storm stays a storm,</p>
$$\mathbf P=\begin{pmatrix}a&1-a\\1-b&b\end{pmatrix}$$
<p>The present state must contain everything from the past that matters. If it does not, enlarge it. A chain that depends on the last two days becomes a Markov chain when the state is the pair of days.</p>

<h3>Looking several steps ahead</h3>
<p>To go from $i$ to $j$ in two steps you must pass through some state $k$. Split by that state and use total probability. The Markov property says that the second step does not remember where the first one began:</p>
$$P(X_2=j\mid X_0=i)=\sum_kp_{ik}\,p_{kj}=(\mathbf P^2)_{ij}$$
<p>This is the rule for multiplying matrices. Repeating it gives</p>
<div class="thm"><p><b>Result: $n$ steps are the $n$-th power.</b> $P(X_n=j\mid X_0=i)=(\mathbf P^n)_{ij}$. If the starting state is itself uncertain with probabilities in a row vector $\pi_0$, the probabilities after $n$ steps are $\pi_n=\pi_0\mathbf P^n$.</p></div>

<h3>Two states, solved completely</h3>
<p>Let $c_t$ be the probability of calm on day $t$. You can be calm tomorrow by staying calm or by leaving a storm:</p>
$$c_{t+1}=a\,c_t+(1-b)(1-c_t)=(1-b)+(a+b-1)\,c_t$$
<ol class="steps">
<li><p><b>Look for a resting point.</b> A value $\pi$ that reproduces itself satisfies $\pi=(1-b)+(a+b-1)\pi$. Solve: $\pi(2-a-b)=1-b$, so $$\pi=\frac{1-b}{2-a-b}$$ (unless $a=b=1$, when nothing ever changes).</p></li>
<li><p><b>Follow the distance from it.</b> Subtract the two equations: $c_{t+1}-\pi=(a+b-1)(c_t-\pi)$. The distance is multiplied by the same number $\lambda=a+b-1$ every day.</p></li>
<li><p><b>Repeat $n$ times.</b> $$c_n=\pi+(c_0-\pi)\,\lambda^n$$</p></li>
<li><p><b>Read the result.</b> If $|\lambda|\lt1$ the second term dies out. The forecast tends to $\pi$ from any starting point, at a geometric speed set by $\lambda$. This is the lower chart.</p></li>
</ol>
<p>$\lambda$ is the <b>second eigenvalue</b> of $\mathbf P$. (The first is always 1. The two must add up to the sum of the diagonal, $a+b$, as shown in {{eigenvalues}}.) It measures memory. At $\lambda=0$ the days are independent. Near 1 the chain is sticky, and the present says a lot about the future.</p>

<h3>The long run in general</h3>
<div class="def"><p><b>Definition: stationary distribution.</b> Probabilities $\pi=(\pi_1,\dots,\pi_m)$ with $\pi\mathbf P=\pi$ and $\sum_i\pi_i=1$. If the chain starts with these probabilities, it keeps them for ever.</p></div>
<p>To find it, read $\pi\mathbf P=\pi$ as a balance: for every state, the probability flowing in equals the probability flowing out. These are $m$ linear equations, one of which is redundant. Replace it by $\sum\pi_i=1$ and solve. For two states the balance is $\pi_{\text{calm}}(1-a)=\pi_{\text{storm}}(1-b)$, which gives the formula above in one line.</p>
<div class="thm"><p><b>Result: convergence.</b> If for some number of steps every state can be reached from every state with positive probability, then there is exactly one stationary distribution, and $\pi_0\mathbf P^n\to\pi$ from every start.</p></div>
<p>Here is the argument for the case where every entry of $\mathbf P$ is at least $\delta\gt0$. (Otherwise use $\mathbf P^k$ in place of $\mathbf P$.)</p>
<ol class="steps">
<li><p><b>Watch one target state $j$.</b> Among all starting states let $M_n$ be the largest and $m_n$ the smallest probability of being in $j$ after $n$ steps.</p></li>
<li><p><b>One more step mixes them.</b> The probability from state $i$ after $n+1$ steps is an average of the $n$-step probabilities with weights $p_{ik}$. At least $\delta$ of the weight falls on the smallest value, so the average is at most $(1-\delta)M_n+\delta m_n$. In the same way it is at least $(1-\delta)m_n+\delta M_n$.</p></li>
<li><p><b>The gap shrinks.</b> Subtracting, $M_{n+1}-m_{n+1}\le(1-2\delta)(M_n-m_n)$. So the gap goes to zero geometrically.</p></li>
<li><p><b>Conclude.</b> $M_n$ never rises and $m_n$ never falls, so both converge, to the same number $\pi_j$. The starting state no longer matters. Letting $n\to\infty$ in $\mathbf P^{n+1}=\mathbf P^n\mathbf P$ shows that these numbers satisfy $\pi=\pi\mathbf P$.</p></li>
</ol>
<p>In general the speed is set by the eigenvalue with the second-largest size, for the same reason as with two states: write the start as a combination of eigenvectors, and every part except the stationary one is multiplied by its $\lambda_i^n$. The condition matters. A chain that alternates strictly, $a=b=0$, has $\lambda=-1$ and never settles. A chain that splits into two separate parts has $\lambda=1$ twice and remembers for ever where it began.</p>

<h3>How long does a mood last?</h3>
<p>A calm spell that has just begun lasts exactly $k$ days if it survives $k-1$ transitions and then ends: $a^{k-1}(1-a)$. That is the geometric distribution of {{distributions}}, with mean $\frac1{1-a}$. It has no memory: a storm that has raged for a month is no closer to its end than a new one. If real storms do age, the two-state chain is the wrong model for them.</p>

<h3>Absorbing states and first-step analysis</h3>
<p>Some states are never left: default, ruin, a target that ends the game. The questions are then where the chain ends and how long it takes. One technique answers both. <b>Condition on the first step.</b> After it, you face the same problem from a new starting point, so the unknowns satisfy simple equations.</p>
<p><b>Gambler’s ruin.</b> You have $i$ units and bet 1 unit at a time, winning with probability $p$ and losing with $q=1-p$, until you reach $N$ or 0. Let $h_i$ be the probability of reaching $N$ first.</p>
<ol class="steps">
<li><p><b>First step.</b> After one bet you hold $i+1$ or $i-1$ units: $$h_i=p\,h_{i+1}+q\,h_{i-1},\qquad h_0=0,\quad h_N=1$$</p></li>
<li><p><b>Turn it into differences.</b> Write $h_i=ph_i+qh_i$ on the left and rearrange: $p(h_{i+1}-h_i)=q(h_i-h_{i-1})$. Each step up the ladder is $r=\frac qp$ times the previous one.</p></li>
<li><p><b>Add the steps.</b> With $d=h_1-h_0$ the steps are $d,\,dr,\,dr^2,\dots$ For $p\ne q$ the {{sums-and-limits|geometric sum}} gives $h_i=d\,\frac{1-r^i}{1-r}$. For $p=q$ all steps are equal and $h_i=di$.</p></li>
<li><p><b>Fix $d$ with $h_N=1$.</b> $$h_i=\frac{1-(q/p)^i}{1-(q/p)^N}\quad(p\ne q),\qquad h_i=\frac iN\quad(p=q)$$</p></li>
</ol>
<p>With an edge and no upper target, let $N\to\infty$. Then $(q/p)^N\to0$ and the probability of ever being ruined is $(q/p)^i$. It falls exponentially with your capital.</p>
<p>The same step gives durations. If $t_i$ is the expected number of steps until absorption, then $t_i=1+\sum_kp_{ik}t_k$ over the states that are not absorbing. In matrix form, with $\mathbf T$ the part of $\mathbf P$ among those states, $t=(I-\mathbf T)^{-1}\mathbf 1$. In the fair game the solution is $t_i=i(N-i)$, which you can check by inserting it.</p>

<h3>A worked example</h3>
<div class="eg"><p><b>Ten days after a stormy day.</b> The default settings: $a=0.985$, $b=0.95$, and today is stormy.</p>
<p>Long-run share of calm: $\pi=\frac{0.05}{0.015+0.05}=\frac{0.05}{0.065}=76.9\%$. Memory: $\lambda=0.985+0.95-1=0.935$.</p>
<p>Start in a storm, $c_0=0$. After ten days $c_{10}=0.769\,(1-0.935^{10})=0.769\times0.489=37.6\%$. The storm is still the better guess.</p>
<p>The distance to the long run halves every $\frac{\ln0.5}{\ln0.935}=10.3$ days. A calm spell lasts $\frac1{0.015}=67$ days on average, a storm $\frac1{0.05}=20$ days. Check: $\frac{67}{67+20}=77\%$, the long-run share again.</p></div>

<h3>How it is used, and where it goes wrong</h3>
<p><b>Regime switching.</b> Let returns be normal with a volatility that depends on the hidden state. With the volatilities of the chart, 0.7% in calm and 2% in storms, the overall daily volatility is about $1.14\%$, and storms, 23% of the days, cause 71% of the variance. The mixture has fat tails and clusters of large moves without any further assumption. Hamilton introduced this model for the business cycle in 1989.</p>
<p>The state is not observed. You infer it by repeating two moves. <em>Predict</em> with $\mathbf P$: today’s probabilities become tomorrow’s. Then <em>update</em> with {{bayesian-updating|Bayes’ rule}}: multiply by the density of the observed return in each state and rescale. This is the Hamilton filter.</p>
<p><b>Credit ratings.</b> Rating agencies publish yearly transition tables. Default is an absorbing state, and powers of the table give default probabilities over several years.</p>
<div class="trap"><p><b>Common mistake.</b> Thinking that a stationary chain has stopped moving. The <em>probabilities</em> have settled, while the state keeps jumping. “77% calm” describes many days, not tomorrow.</p></div>
<div class="trap"><p><b>Common mistake.</b> Trusting the model’s smooth regimes in real time. With hindsight the shaded periods look clear. On the day itself you know only the probabilities from the filter, and by the time they are close to 1 part of the move is over.</p></div>`,
ex:[
[String.raw`<p>Use $a=0.985$ and $b=0.95$. Today is calm. Compute the probability of a storm the day after tomorrow, first by following the paths, then with the general formula.</p>`,
 String.raw`<p><b>Paths.</b> There are two ways to be in a storm after two days. Calm then storm: $0.985\times0.015=0.014775$. Storm then storm: $0.015\times0.95=0.01425$. They exclude each other, so add: $0.029025$, about $2.9\%$.</p><p><b>Formula.</b> The probability of calm is $c_2=\pi+(1-\pi)\lambda^2$ with $\pi=0.76923$ and $\lambda^2=0.874225$. That is $0.76923+0.23077\times0.874225=0.970975$. The storm probability is $1-0.970975=0.029025$, the same.</p><p>For tomorrow the risk is 1.5%, for the day after 2.9%, and in the long run 23.1%. A calm day protects you for a while, and the protection wears off at the rate $\lambda$.</p>`],
[String.raw`<p>A loan is rated Good or Weak. Each year a Good loan stays Good with probability 90%, becomes Weak with 8% and defaults with 2%. A Weak loan becomes Good with 10%, stays Weak with 75% and defaults with 15%. How many years pass on average until default, from each rating?</p>`,
 String.raw`<p>Default is absorbing. Let $g$ and $w$ be the expected years to default. One year always passes, and then you are where the first step took you: $$g=1+0.90\,g+0.08\,w,\qquad w=1+0.10\,g+0.75\,w$$</p><p>Rearrange: $0.10g-0.08w=1$ and $-0.10g+0.25w=1$. Adding the two eliminates $g$: $0.17w=2$, so $w=11.76$ years. Then $0.10g=1+0.08\times11.76=1.941$ and $g=19.41$ years.</p><p>Compare with a naive estimate. A Good loan defaults with 2% a year, which suggests 50 years. The true figure is far lower, because most Good loans do not default directly. They become Weak first. Multi-year risk is about the paths through the middle, and the one-year default rate hides them.</p>`],
[String.raw`<p>A trader has a slight disadvantage: each bet of one unit wins with probability 49%. The trader starts with 50 units and stops at 100 or at 0. What is the probability of success? Compare with betting everything at once. And what if the trader had the 51% side?</p>`,
 String.raw`<p>With $p=0.49$, $r=\frac{0.51}{0.49}=1.0408$. The formula gives $h_{50}=\frac{1-r^{50}}{1-r^{100}}$. Since $1-r^{100}=(1-r^{50})(1+r^{50})$, this is $\frac1{1+r^{50}}=\frac1{1+7.39}=11.9\%$.</p><p>One bold bet of all 50 units succeeds with probability $49\%$, four times better.</p><p>With $p=0.51$ the ratio is turned over, and the small bets succeed with probability $\frac1{1+0.1353}=88.1\%$, while the single bold bet gives $51\%$.</p><p>The same number of small steps magnifies whichever edge exists. If the odds are against you, every extra bet lets the law of large numbers work for the other side, so the least bad plan is to play as briefly as possible. If the odds are with you, small bets and many of them. This is the business of a casino, of a market maker, and of {{kelly-criterion|bet sizing}}.</p>`],
[String.raw`<p><b>Harder.</b> Use the regimes of the chart: calm days have mean $0.07\%$ and volatility $0.7\%$, stormy days mean $-0.12\%$ and volatility $2\%$. Before the market opens your probability of a calm day is the long-run 76.9%. The market falls by 3%. What is the probability that today is a storm? And tomorrow? Repeat for a fall of 0.5%.</p>`,
 String.raw`<p><b>Update.</b> The density of a return $x$ in a state with mean $m$ and volatility $s$ is $\frac1s\varphi\big(\frac{x-m}s\big)$.</p><p>For $x=-3\%$: in calm the distance is $\frac{-3-0.07}{0.7}=-4.39$ deviations, a density of $0.00379$. In a storm it is $\frac{-3+0.12}{2}=-1.44$ deviations, a density of $7.07$. (Returns are written as decimals, so $s=0.007$ and $0.02$.)</p><p>Multiply by the prior: $0.769\times0.00379=0.00292$ and $0.231\times7.07=1.632$. The probability of a storm is $\frac{1.632}{1.632+0.00292}=99.8\%$. One day has settled the matter.</p><p><b>Predict.</b> Tomorrow is stormy if a storm stays or a calm day breaks: $0.998\times0.95+0.002\times0.015=94.8\%$.</p><p>For $x=-0.5\%$ the densities are $40.9$ and $19.6$. The storm probability becomes $\frac{0.231\times19.6}{0.231\times19.6+0.769\times40.9}=12.6\%$, and for tomorrow $13.2\%$.</p><p>A large move is loud evidence for a storm. A small move is quiet evidence for calm, because small moves happen in storms too: the probability only fell from $23.1\%$ to $12.6\%$. So a filter enters a storm quickly and leaves it slowly. That matches how risk managers feel after a crash, and here it is plain arithmetic.</p>`]],
f:[['Several steps ahead',String.raw`P(X_n=j\mid X_0=i)=(\mathbf P^n)_{ij},\qquad\pi_n=\pi_0\mathbf P^n`,'$\\mathbf P$ is the transition matrix. Its rows add up to 1.'],
 ['Two-state chain',String.raw`c_n=\pi+(c_0-\pi)(a+b-1)^n,\qquad\pi=\frac{1-b}{2-a-b}`,'$a$ and $b$ are the probabilities of staying in the first and in the second state. $c_n$ is the probability of the first state.'],
 ['Stationary distribution',String.raw`\pi\mathbf P=\pi,\qquad\sum_i\pi_i=1`,'Flow into every state equals flow out of it.'],
 ['Gambler’s ruin',String.raw`h_i=\frac{1-(q/p)^i}{1-(q/p)^N}\ (p\ne q),\qquad h_i=\frac iN\ (p=q)`,'Probability of reaching $N$ before 0 from $i$, betting one unit with win probability $p$.'],
 ['Expected time to absorption',String.raw`t=(I-\mathbf T)^{-1}\mathbf 1`,'$\\mathbf T$ holds the transitions among the states that are not absorbing.']],
read:[['blitzstein','Chapter 11, Markov chains','Stationary distributions and convergence with friendly examples.'],['hamilton89','','The paper that brought switching regimes to economics.'],['hamilton','The chapter on time series with changes in regime','The filter and the estimation of the transition probabilities, step by step.'],['levin','','The next book to read on how fast chains forget their start. First chapters are accessible.']]});
