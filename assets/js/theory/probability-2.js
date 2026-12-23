/* Theory for optimal stopping (part 2). Format explained in docs/AUTHORING.md. Sources confirmed on the web. */
Object.assign(Q.lib,{
 ferguson:{a:'Ferguson',y:1989,t:'Who Solved the Secretary Problem?',p:'Statistical Science 4(3), 282-289',k:'paper',url:'https://www.jstor.org/stable/2245639'},
 mccall:{a:'McCall',y:1970,t:'Economics of Information and Job Search',p:'Quarterly Journal of Economics 84(1), 113-126',k:'paper'}
});

Q.theory('optimal-stopping',{needs:['conditional-probability','random-variables','markov-chains','integrals'],
body:String.raw`
<h3>The question</h3>
<p>You roll a die and may take the number in euros, or refuse it and roll again. You have three rolls at most, and a refused number is gone. The first roll shows a 4. Do you take it?</p>
<p>The quick answer is yes, because an average roll brings 3.5 and a 4 beats that. That is wrong. Refusing buys you more than a single roll. It buys two, and the right to choose between them.</p>
<p>The same question decides whether you accept this bid for your flat or hire this candidate. To answer it you need one number: what waiting is worth.</p>

<h3>Start at the end</h3>
<p>What waiting is worth depends on how well you play later. So begin with the last roll, where nothing is left to decide, and move towards the first. Let $V_n$ be the average value of the game when $n$ rolls are left and none of them has been made yet.</p>
<ol class="steps">
<li><p><b>One roll left.</b> You must take whatever comes: $V_1=\frac{1+2+3+4+5+6}6=3.5$.</p></li>
<li><p><b>Two rolls left.</b> After the next roll, refusing is worth $V_1=3.5$. So you keep 4, 5 or 6 and refuse the rest. Three faces pay their number, three faces pay $3.5$: $$V_2=\frac{4+5+6+3\times3.5}6=\frac{25.5}6=4.25$$</p></li>
<li><p><b>Three rolls left.</b> Now refusing is worth $4.25$. A 4 falls short of that, and only 5 and 6 are kept: $$V_3=\frac{5+6+4\times4.25}6=\frac{28}6=4.67$$</p></li></ol>
<p>So refuse the 4. Taking it gives 4, waiting gives $4.25$ on average.</p>
<p>Your standard falls as the game goes on: at least a 5 on the first roll, at least a 4 on the second, anything on the third. The reason is general. With more rolls left you can always play as if there were fewer, so $V_n$ can never fall when $n$ grows. When the chances run out, so does the reason to be demanding.</p>

<h3>One rule for every stopping problem</h3>
<p>Nothing in this argument was special to dice. At any moment you compare two numbers.</p>
<div class="thm"><p><b>Result: the stopping rule.</b> $$\text{value now}=\max\big(\text{take},\;E[\text{value after waiting}\mid\text{what you know now}]\big)$$ Stop as soon as the first number is at least as large as the second.</p></div>
<p>Why can no cleverer plan beat this? Suppose the value of every later position is already the best possible. Any plan either takes now and gets the first number, or waits and gets at most the second. So it cannot exceed the larger one. At the last step the claim is true because there is no choice, and from there it travels backwards, one step at a time, to the start.</p>
<p>The idea is due to Richard Bellman and is called <b>dynamic programming</b>. It needs a description of the present that contains everything that matters for the future, as with the states of {{markov-chains}}. For the die that is the number on the table and the number of rolls left.</p>
<p>The same line prices the right to exercise an option early in {{binomial-tree}}, and in {{reinforcement-learning}} a machine learns the value of waiting from experience.</p>

<h3>No last round, but every look costs</h3>
<p>Often there is no last roll. You can go on viewing flats for as long as you like, but each look costs money. How do you work backwards without an end to start from?</p>
<p>Take the first game of the chart. Each offer $X$ is a number between 0 and 1, every value equally likely, independent of the others. Every look costs $c$, the first one included. You want the offer you take minus everything you paid to be as large as possible on average. The key: <b>after a refusal you stand exactly where you stood at the start</b>. The same kind of offers lies ahead, and the money already paid is gone whatever you do. So the value of going on is the same number $v$ every time.</p>
<ol class="steps">
<li><p><b>Apply the rule.</b> Take $x$ if $x\ge v$. The threshold is the value of going on.</p></li>
<li><p><b>Write $v$ in terms of itself.</b> Going on means paying $c$, seeing an offer $X$, and then having the better of $X$ and $v$: $$v=-c+E[\max(X,v)]$$</p></li>
<li><p><b>Subtract $v$ from both sides.</b> $\max(X,v)-v$ is the improvement, $X-v$ when the offer is better than $v$ and 0 otherwise: $$c=E[\max(X-v,\,0)]$$ At the right threshold, <b>one more look costs exactly what it improves on average</b>.</p></li>
<li><p><b>Compute the average for evenly spread offers.</b> The density is 1 on the interval from 0 to 1, so $$E[\max(X-v,0)]=\int_v^1(x-v)\,dx=\frac{(1-v)^2}2$$</p></li>
<li><p><b>Solve</b> $c=\frac{(1-v)^2}2$ for $v$.</p></li></ol>
<div class="thm"><p><b>Result: the threshold when a look costs $c$.</b> $$v=1-\sqrt{2c}\qquad(c\le\tfrac12)$$ This is also what the whole game is worth. For $c>\frac12$ one look costs more than an average offer, and you should not start.</p></div>
<div class="eg"><p><b>The settings of the chart, $c=0.02$.</b> The best threshold is $1-\sqrt{0.04}=0.80$. Each look succeeds with probability $0.2$, so by the geometric distribution ({{distributions}}) you need $\frac1{0.2}=5$ looks on average and pay $5\times0.02=0.10$. An accepted offer lies evenly between $0.8$ and $1$ and averages $0.90$. You keep $0.90-0.10=0.80$. That is the threshold again, as it must be.</p>
<p>For any threshold $a$ the same steps give what you keep: $\frac{1+a}2-\frac c{1-a}$. The amber setting $a=0.60$ gives $0.80-0.05=0.75$. Being easily satisfied costs you $0.05$. With $a=0.95$ you wait for something splendid: $0.975-0.40=0.575$. You need 20 looks on average, and being too fussy costs $0.225$.</p></div>
<p>The two mistakes are not equal. The gain from being choosy is limited, since no offer exceeds 1. Its cost has no limit, because the number of looks explodes near the top.</p>

<h3>Refused offers do not matter</h3>
<p>The threshold depends on the cost of the next look and the spread of the next offer. The offers you refused and the money you have spent do not appear.</p>
<div class="trap"><p><b>Common mistake: looking back.</b> “I refused $0.79$ last week, so I cannot take $0.81$ now.” Or: “I have paid for twelve looks, so the next offer must be really good.” Both bring the past into a decision about the future. The threshold was $0.80$ at the first look and it is $0.80$ at the thirteenth. Long searches also happen to good searchers: more than ten looks are needed in $0.8^{10}=10.7\%$ of all games.</p></div>
<p>In this endless game not even the right to return to an old offer would change anything. You refused it because it was below $v$, and it still is. In a game with a last round that right is valuable. If you could look back at all three rolls of the die, you would take the highest, worth $4.96$ on average in place of $4.67$.</p>

<h3>When all you can do is compare</h3>
<p>Suppose you do not even know how offers are spread. In the second game $n$ candidates arrive in random order. You can only say how each compares with those before, you must decide at once, and you win only with the very best of all $n$.</p>
<p>Two facts shape a good plan. First, never take somebody who is not the best so far, because they cannot be the best of all. Second, the best among the first $k$ is the best of all with probability $\frac kn$. This grows with $k$, while the chances that waiting still offers shrink. So early record holders should be refused and late ones taken: <b>watch the first $r$, then take the next one who beats them all</b>. What is the chance $P(r)$ that this wins?</p>
<ol class="steps">
<li><p><b>Split by the place of the best.</b> The very best candidate stands at each place $k$ with probability $\frac1n$. If $k\le r$ you only watched them, and you have lost.</p></li>
<li><p><b>Survive until place $k$.</b> For $k>r$ you must not have taken anyone earlier. That is the case when the best of the first $k-1$ was among the $r$ you watched, because then nobody in between beat them. Since the order is random, this has probability $\frac r{k-1}$.</p></li>
<li><p><b>Add up</b> with total probability ({{conditional-probability}}): $$P(r)=\sum_{k=r+1}^n\frac1n\cdot\frac r{k-1}=\frac rn\sum_{k=r+1}^n\frac1{k-1}$$</p></li>
<li><p><b>Find the best $r$.</b> Watching one more changes the chance by $$P(r+1)-P(r)=\frac1n\Big(\sum_{k=r+2}^{n}\frac1{k-1}-1\Big)$$ So continue watching as long as the sum exceeds 1. It loses a term at every step, so once it is below 1 it stays there.</p></li></ol>
<div class="eg"><p><b>A hundred candidates.</b> The sum $\frac1{37}+\frac1{38}+\dots+\frac1{99}$ is $1.0028$, still above 1, so going from 36 to 37 helps. Without its first term it is $0.976$, below 1, so going to 38 does not. Watch 37. The chance of success is $$P(37)=\tfrac{37}{100}\times1.0028=37.1\%$$ A blind choice wins 1% of the time. In the other cases, 37 times in 100 the best was among those you watched, and in 25.9 you took somebody too soon.</p></div>
<p>The peak is wide. Watching 30 gives $36.5\%$ and watching 45 gives $36.2\%$.</p>

<h3>Why the answer is one divided by e</h3>
<p>For large $n$ write $x=\frac rn$ for the share you watch. The sum of $\frac1{k-1}$ from $r+1$ to $n$ is close to the area under $\frac1t$ from $r$ to $n$, which is $\ln n-\ln r=-\ln x$ ({{integrals}}). So $$P\approx-x\ln x$$ Its slope is $-\ln x-1$, and it is zero at $\ln x=-1$: $$x=\frac1e=36.8\%,\qquad P=-\tfrac1e\ln\tfrac1e=\tfrac1e=36.8\%$$</p>
<table><tr><th>Candidates</th><th>Watch</th><th>Chance of the very best</th></tr><tr><td>5</td><td>2</td><td>43.3%</td></tr><tr><td>10</td><td>3</td><td>39.9%</td></tr><tr><td>20</td><td>7</td><td>38.4%</td></tr><tr><td>100</td><td>37</td><td>37.1%</td></tr><tr><td>1,000</td><td>368</td><td>36.8%</td></tr></table>
<p>The chance hardly falls as the crowd grows. Even among a million candidates you find the single best one more than one time in three.</p>

<h3>Where it goes wrong</h3>
<ul>
<li><b>The spread is unknown.</b> In real searches you learn what is normal from the first offers. Then refused offers do matter, as information.</li>
<li><b>Offers come back.</b> A buyer you refused may call again. That changes the value of waiting.</li>
<li><b>Time costs more than the look.</b> While you wait you may pay rent or lose interest. Put that into $c$. A cost that is left out always makes you too patient.</li>
<li><b>The goal is wrong.</b> Winning only with the very best gives nothing for the second best. For a good result on average, a much shorter trial is better. The puzzle <a class="ref" href="../puzzles/secretary.html">The secretary problem</a> has the numbers.</li>
<li><b>There is nothing to gain by timing.</b> If what lies on the table is itself a fair game, no stopping rule can make it favourable. The puzzle <a class="ref" href="../puzzles/say-red.html">Say “now” before a red card</a> shows it, and {{martingales}} proves it.</li></ul>
<div class="trap"><p><b>Common mistake: stopping by feeling.</b> The fear of losing a decent offer makes you stop too early, and the hope for a perfect one too late. Write the threshold down before the first offer arrives.</p></div>

<h3>Do you take the 4?</h3>
<p>No, not on the first roll. Waiting is worth $4.25$, and that is the number the 4 has to beat. One roll later the same 4 should be taken, because then waiting is worth only $3.5$. This is the whole answer to “when do you stop?”: when what lies on the table is worth at least as much as waiting. If every look costs $0.02$, that point is at $0.80$. If you can only compare a hundred candidates, watch 37 and take the next record, and you find the very best 37.1% of the time.</p>`,
ex:[
[String.raw`<p>You may roll a die as often as you like, but every roll costs a third of a euro, the first one included. You take the last number in euros. Which numbers do you keep, and what is the game worth?</p>`,
 String.raw`<p>There is no last round, so the value of going on is the same number $v$ every time, and $c=E[\max(X-v,0)]$ with $c=\frac13$.</p><p>Guess that you keep 5 and 6, which means that $v$ lies between 4 and 5. Then only these two faces improve on $v$: $$\frac{(5-v)+(6-v)}6=\frac13\quad\Longrightarrow\quad 11-2v=2\quad\Longrightarrow\quad v=4.5$$ This is between 4 and 5, so the guess was right.</p><p>Check it directly. You keep one roll in three, so you need 3 rolls on average and pay 1 euro. The number you keep averages $5.5$. That leaves $5.5-1=4.5$.</p><p>The 4 is refused every time, also after ten bad rolls. Compare this with the game of three rolls, where the standard falls because the end comes closer. Here the end never comes closer.</p>`],
[String.raw`<p>Bids for your flat are spread evenly between 280,000 and 320,000 euros. Every viewing costs you 800 euros. (The numbers are an illustration.) Which bids do you accept, and how many viewings do you expect? What changes if a viewing costs four times as much?</p>`,
 String.raw`<p>Change the scale so that 280,000 becomes 0 and 320,000 becomes 1. One unit is 40,000 euros, so $c=\frac{800}{40{,}000}=0.02$. The threshold is $1-\sqrt{0.04}=0.80$, which is $280{,}000+0.8\times40{,}000=312{,}000$ euros.</p><p>One bid in five is high enough, so you expect 5 viewings, which cost 4,000. The accepted bid averages 316,000. You keep 312,000.</p><p>At 3,200 a viewing, $c=0.08$ and the threshold is $1-\sqrt{0.16}=0.60$, or 304,000 euros. You expect $2.5$ viewings. The cost is four times as high, and the distance from the top only doubles, from 8,000 to 16,000. The square root does this: when looks become dear you also buy fewer of them.</p>`],
[String.raw`<p>Five candidates arrive in random order and only the very best counts. Compute $P(0)$ to $P(4)$ by hand. Which $r$ is best? What do $P(0)$ and $P(4)$ have in common, and why?</p>`,
 String.raw`<p>For $r=0$ you take the first one, so $P(0)=\frac15=20\%$. For the others use the formula with $n=5$:</p>
<ul><li>$P(1)=\frac15\big(1+\frac12+\frac13+\frac14\big)=41.7\%$</li><li>$P(2)=\frac25\big(\frac12+\frac13+\frac14\big)=43.3\%$</li><li>$P(3)=\frac35\big(\frac13+\frac14\big)=35.0\%$</li><li>$P(4)=\frac45\cdot\frac14=20\%$</li></ul>
<p>Watch two, then take the next record. The rule with the sum says the same: $\frac12+\frac13+\frac14=1.083$ is above 1, so going from 1 to 2 helps, and $\frac13+\frac14=0.583$ is below 1, so going to 3 does not.</p><p>$P(0)$ and $P(4)$ are equal because both plans tie you to one fixed place in the queue. Taking the first wins if the best is first. Watching four wins if the best is last. Being very hasty and being very patient are equally bad here, and both are as good as a blind choice.</p>`],
[String.raw`<p><b>Harder: is uncertainty good for you?</b> Now the offers are normal with mean $\mu$ and standard deviation $\sigma$, and each look costs $c$. Write the threshold as $v=\mu+z\sigma$ and find the equation for $z$. Solve it for $\mu=300$, $c=1.5$ and $\sigma=15$, then for $\sigma=30$. Which market do you prefer as a seller?</p>`,
 String.raw`<p>The rule is $c=E[\max(X-v,0)]$. Write $X=\mu+\sigma Z$ with $Z$ standard normal. Then $X-v=\sigma(Z-z)$ and $$\frac c\sigma=E[\max(Z-z,0)]=\int_z^\infty(t-z)\varphi(t)\,dt=\varphi(z)-z\,\big(1-N(z)\big)$$ The first part of the integral uses that $\varphi'(t)=-t\varphi(t)$, so $\int_z^\infty t\varphi(t)\,dt=\varphi(z)$.</p><p>The right side falls when $z$ rises, so there is one solution, and bisection ({{numerical-methods}}) finds it.</p><ul><li>$\sigma=15$: $\frac c\sigma=0.1$ gives $z=0.902$ and $v=300+0.902\times15=313.5$. One offer in $5.5$ is good enough.</li><li>$\sigma=30$: $\frac c\sigma=0.05$ gives $z=1.256$ and $v=300+1.256\times30=337.7$. One offer in $9.6$ is good enough.</li></ul><p>The average offer is the same in both markets, and the wild one is worth 24 more to you. You may refuse the bad offers, so their being worse costs you nothing, and the good ones are better. Whoever holds a right to refuse gains from uncertainty. You will meet this again as the reason why options cost more when prices swing more, see {{option-payoffs}}.</p>`]],
f:[['The stopping rule',String.raw`\text{value now}=\max\big(\text{take},\;E[\text{value after waiting}\mid\text{now}]\big)`,'Work backwards from the last step. Stop when taking is at least as good as waiting.'],
 ['Threshold when a look costs c',String.raw`c=E[\max(X-v,0)]`,String.raw`$v$ is the threshold and also the value of the whole game. Offers are independent and there is no last round.`],
 ['Evenly spread offers',String.raw`v=1-\sqrt{2c},\qquad\text{kept with threshold }a:\ \frac{1+a}2-\frac c{1-a}`,String.raw`Offers between 0 and 1, $c\le\frac12$. The number of looks averages $\frac1{1-a}$.`],
 ['Best of n',String.raw`P(r)=\frac rn\sum_{k=r+1}^n\frac1{k-1}\approx-x\ln x,\quad x=\frac rn`,String.raw`Watch $r$, then take the next record. For large $n$ the best share is $x=\frac1e=36.8\%$, and so is the chance of success.`]],
read:[['ferguson','','The history of the best-of-n problem and its many variations, told by an expert with humour.'],['mccall','','Search with a cost for each look, applied to accepting a job offer.'],['mosteller','','Look for the problem about choosing the largest dowry. A short and clear solution of the best-of-n game.'],['blitzstein','Chapter 9, Conditional Expectation','The tool behind “the average value of waiting”.']]});
