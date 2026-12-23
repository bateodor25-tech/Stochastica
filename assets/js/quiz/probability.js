/* Three questions at the end of every chapter of part 2. Rules: docs/QUIZ.md */
(function(){'use strict';const R=String.raw;

Q.quiz('counting-and-probability',[
 {k:'idea',q:R`You flip a fair coin six times and write down the results in order. Compare the sequences HHHHHH and HTHHTT.`,
  o:[R`Each of the two has a probability of 1 in 64`,R`HTHHTT is 20 times as likely, since 20 sequences have three heads`,R`HTHHTT is more likely, as it looks random`,R`HHHHHH is less likely, as streaks break`],
  why:R`<p>Every single sequence has probability $\frac1{2^6}=\frac1{64}$. It is true that three heads are 20 times as likely as six heads, but that counts all 20 sequences with three heads together. Here one particular sequence is compared with another. The coin has no memory, so a streak does not tend to break.</p>`},
 {k:'use',q:R`Each day a price goes up or down with probability one half, independently. What is the probability of exactly 2 up days in 5 days?`,
  o:[R`31.25%`,R`40%`,R`3.125%`,R`62.5%`],calc:'100*10/2**5',
  why:R`<p>There are $2^5=32$ equally likely sequences, and $\binom52=\frac{5\cdot4}{2}=10$ of them have two up days: $\frac{10}{32}=31.25\%$. The answer 3.125% is the chance of one particular sequence. The answer 62.5% counts $5\cdot4=20$ and so counts each pair of days twice. The answer 40% is just $\frac25$.</p>`},
 {k:'limit',q:R`A price rises each day with probability 60%, independently. A student wants the probability of two up days in three days. The student counts 3 suitable sequences out of 8 and answers $\frac38$. What is the mistake?`,
  o:[R`The 8 sequences are not equally likely`,R`There are 6 such sequences, not 3`,R`There are 9 sequences in all, not 8`,R`There is none, since the days are independent`],
  why:R`<p>Both counts are right, but dividing counts needs equally likely outcomes. Here each sequence with two up days has probability $0.6^2\cdot0.4=0.144$, and three of them give 43.2%. Independence lets you multiply along a sequence. It does not make all sequences equally likely.</p>`}]);

Q.quiz('conditional-probability',[
 {k:'idea',q:R`One machine in 100 has a fault. A test gives the right answer for 95% of faulty machines and for 95% of good ones. Yet most machines that set off the alarm are good. Why?`,
  o:[R`Good machines are so many that 5% of them outnumber the faulty ones`,R`The test misses most of the faulty machines`,R`A test that is right in 95% of cases is wrong in 95% of its alarms`,R`One alarm makes the next alarm more likely`],
  why:R`<p>Take 10,000 machines. 100 are faulty and 95 of them set off the alarm. 9,900 are good and 5% of them, 495, set it off too. So only $\frac{95}{590}=16\%$ of the alarms are real. The test finds nearly all faulty machines. The problem is that faults are rare.</p>`},
 {k:'use',q:R`25% of trading ideas truly work. A test passes 60% of the ideas that work and 20% of those that do not. An idea has passed. How likely is it to work?`,
  o:[R`50%`,R`60%`,R`75%`,R`15%`],calc:'100*.25*.6/(.25*.6+.75*.2)',
  why:R`<p>Take 100 ideas. 25 work and 15 of them pass. 75 do not work and 15 of them pass. So 15 of the 30 passes are real, which is 50%. The answer 60% turns the question round: it is the chance to pass for an idea that works. The answer 75% forgets that most ideas do not work.</p>`},
 {k:'limit',q:R`Two events can never happen together. Each of them alone has a positive probability. Are they independent?`,
  o:[R`No, because one of them rules out the other`,R`Yes, because they are unrelated`,R`Yes, because the probability of both together is zero`,R`It depends on the two probabilities`],
  why:R`<p>Independent means that learning about one event leaves the probability of the other unchanged. Here, once the first happens, the probability of the second drops to zero. In numbers: $P(A\cap B)=0$, while $P(A)\,P(B)$ is positive, whatever the exact values are. Mutually exclusive is very different from independent.</p>`}]);

Q.quiz('random-variables',[
 {k:'idea',q:R`A share will end at 90 or at 110 euros, each with probability one half. An option pays $\max(S-100,0)$ euros, where $S$ is the final price. What does the option pay on average?`,
  o:[R`5 euros, since only the rise pays`,R`0 euros, the payoff at the average price`,R`10 euros, the payoff when it pays`,R`20 euros, the price gap`],calc:'.5*0+.5*10',
  why:R`<p>Average the payoffs, not the prices: $\frac12\cdot0+\frac12\cdot10=5$ euros. The average price is 100, and the payoff at that price is 0, but the payoff bends upward at 100. This is Jensen’s inequality: for a convex function the average of the results is at least the result at the average.</p>`},
 {k:'use',q:R`A bet pays 10 euros with probability 20% and nothing otherwise. What is the standard deviation of the payment?`,
  o:[R`4.00 euros`,R`16.00 euros`,R`4.47 euros`,R`5.00 euros`],calc:'Math.sqrt(.2*100-2**2)',
  why:R`<p>The mean is $0.2\cdot10=2$. The average square is $0.2\cdot100=20$, so the variance is $20-2^2=16$ and its root is 4 euros. The answer 16 stops at the variance. The answer 4.47 is $\sqrt{20}$ and forgets to subtract the squared mean. The answer 5 is half the range.</p>`},
 {k:'limit',q:R`Two independent bets have standard deviations of 3 euros and 4 euros. You take both. What is the standard deviation of the total?`,
  o:[R`5 euros`,R`7 euros`,R`3.5 euros`,R`25 euros`],calc:'Math.sqrt(9+16)',
  why:R`<p>For independent bets the variances add, not the standard deviations: $9+16=25$, and the root is 5 euros. The answer 7 would need two bets that always move together. The answer 3.5 is the average, but a total is riskier than each part here. The answer 25 is the variance.</p>`}]);

Q.quiz('distributions',[
 {k:'idea',q:R`The time until the next trade is exponential with a mean of 10 minutes. You have already waited 10 minutes and nothing has happened. How long do you still have to wait on average?`,
  o:[R`Another 10 minutes`,R`Another 5 minutes`,R`Another 20 minutes`,R`Hardly at all, since the trade is due`],calc:'10',
  why:R`<p>The exponential has no memory. Having waited 10 minutes says nothing about the time that is left, so the average remains 10 minutes. The feeling that a trade is “due” would need a clock that remembers when it was started. With a constant rate there is no such clock.</p>`},
 {k:'use',q:R`Defaults in a loan book are rare and independent, on average 4 per year, spread evenly over the year. How likely is a quarter with no default at all?`,
  o:[R`About 36.8%`,R`About 1.8%`,R`About 63.2%`,R`About 25.0%`],calc:'100*Math.exp(-4/4)',
  why:R`<p>A quarter has on average $\lambda=\frac44=1$ default. The Poisson probability of none is $e^{-1}=36.8\%$. The answer 1.8% is $e^{-4}$, the chance for a whole year without a default. The answer 63.2% is the opposite event, at least one default in the quarter.</p>`},
 {k:'limit',q:R`A bank has 100 loans. Each defaults with probability 2%, and all depend on the same economy. The bank uses the binomial distribution for the number of defaults. What goes wrong?`,
  o:[R`Years with many defaults look rarer than they are`,R`Years with many defaults look more common than they are`,R`The average number of defaults is too low`,R`Nothing, as all have the same probability`],
  why:R`<p>The binomial needs independent loans. In a recession all of them become weaker together, so years with very many defaults happen more often than it says. The average of $100\cdot0.02=2$ defaults is still right, because averages add even for dependent loans. Equal probabilities alone are not enough.</p>`}]);

Q.quiz('joint-and-correlation',[
 {k:'idea',q:R`$X$ and $Y$ are jointly normal, each with mean 0 and standard deviation 1. Their correlation is 0.5. You learn that $X=2$. What do you now expect for $Y$?`,
  o:[R`1 on average, with scatter around it`,R`2 on average, as $Y$ follows $X$`,R`0 on average, as 0.5 is weak`,R`4 on average, because 2 is divided by 0.5`],calc:'.5*2',
  why:R`<p>For a normal pair in standard units the best forecast is $\rho x=0.5\cdot2=1$. It is less extreme than $X$ itself. Much uncertainty remains: the standard deviation of $Y$ is still $\sqrt{1-0.25}=0.87$. A correlation of 0.5 does not mean that $Y$ copies $X$, and it is not useless either.</p>`},
 {k:'use',q:R`Two positions have standard deviations of 3 and 5 million euros. Their correlation is 0.5. What is the standard deviation of the total?`,
  o:[R`7.0 million euros`,R`8.0 million euros`,R`5.8 million euros`,R`6.4 million euros`],calc:'Math.sqrt(9+25+2*.5*3*5)',
  why:R`<p>The variance of the sum is $3^2+5^2+2\cdot0.5\cdot3\cdot5=9+25+15=49$, and the root is 7. The answer 8 adds the risks, which needs a correlation of 1. The answer 5.8 leaves out the covariance. The answer 6.4 counts the covariance only once, but it appears twice.</p>`},
 {k:'limit',q:R`$X$ is $-1$, 0 or 1, each with probability one third, and $Y=X^2$. What is true?`,
  o:[R`The correlation is 0, yet $X$ determines $Y$`,R`The correlation is 1, as $X$ fixes $Y$`,R`The correlation is 0, so $X$ and $Y$ are independent`,R`The correlation is positive, as $Y\ge0$`],
  why:R`<p>$E[XY]=E[X^3]=0$ and $E[X]=0$, so the covariance is 0 and so is the correlation. Still, knowing $X$ tells you $Y$ exactly. Correlation sees only straight-line links, and this link is a curve: $Y$ is high on both sides. Zero correlation does not prove independence.</p>`}]);

Q.quiz('law-of-large-numbers',[
 {k:'idea',q:R`A fair coin shows heads in each of the first 8 flips. You then flip it 10,000 more times. What should you expect for the lead of 8 heads?`,
  o:[R`It stays on average, but it hardly matters as a share`,R`It is paid back by about 8 extra tails later`,R`It grows in proportion to the flips`,R`It shrinks to zero, because the average must become one half`],
  why:R`<p>The later flips are fair, so on average they add as many heads as tails, and the lead of 8 stays. But 8 out of 10,008 flips is almost nothing, so the share of heads still comes close to one half. The law works by dilution. The coin never pays anything back.</p>`},
 {k:'use',q:R`A bet earns 0.5 euros on average, with a standard deviation of 10 euros. After how many independent bets is the standard error of the average gain equal to 0.5 euros?`,
  o:[R`400 bets`,R`20 bets`,R`200 bets`,R`1,600 bets`],calc:'(10/.5)**2',
  why:R`<p>Set $\frac{10}{\sqrt n}=0.5$. Then $\sqrt n=20$ and $n=400$. The answer 20 forgets to square. Even after 400 bets the average gain is only one standard error above zero, so luck could still hide it. With 1,600 bets the standard error is 0.25 euros, half as large.</p>`},
 {k:'limit',q:R`An insurer has 1,000 policies. The loss on each has a standard deviation of 20 euros, and any two losses have correlation 0.25. About how large is the standard deviation of the average loss per policy?`,
  o:[R`About 10 euros`,R`About 0.6 euros`,R`About 5 euros`,R`About 20 euros`],calc:'20*Math.sqrt(.25+.75/1000)',
  why:R`<p>With a common correlation the variance of the average is $\sigma^2\left(\rho+\frac{1-\rho}n\right)$. For 1,000 policies this is almost $400\cdot0.25=100$, so the standard deviation is about 10 euros. The answer 0.6 is $\frac{20}{\sqrt{1000}}$ and assumes independence. More policies would hardly help, because the shared part never averages out.</p>`}]);

Q.quiz('central-limit-theorem',[
 {k:'idea',q:R`Single independent losses have a very lopsided distribution. You draw one histogram of 10,000 single losses, and another of 10,000 averages of 100 losses each. Which one is close to a bell curve?`,
  o:[R`Only the histogram of the averages`,R`Only the histogram of the single losses`,R`Both, as 10,000 is large`,R`Neither, as the source is lopsided`],
  why:R`<p>The theorem speaks about sums and averages, not about single draws. More single losses only draw the lopsided shape more clearly. In an average of 100 losses the lopsidedness is divided by $\sqrt{100}=10$, so the bell appears. What counts is how many draws go into each average, not how many averages you collect.</p>`},
 {k:'use',q:R`You average 36 independent draws from a source with a standard deviation of 3 euros. Within what distance of the true mean does the average lie with a probability of about 95%?`,
  o:[R`About 0.98 euros`,R`About 5.88 euros`,R`About 0.50 euros`,R`About 0.16 euros`],calc:'1.96*3/Math.sqrt(36)',
  why:R`<p>The standard error is $\frac{3}{\sqrt{36}}=0.5$ euros, and 95% of a normal distribution lies within 1.96 of them: $1.96\cdot0.5=0.98$ euros. The answer 5.88 is the range for one single normal draw. The answer 0.50 is one standard error, which covers only 68%. The answer 0.16 divides by 36 and forgets the root.</p>`},
 {k:'limit',q:R`A risk manager adds up 250 daily returns and uses the normal distribution for a loss that should occur once in 100,000 years. “250 is a large number”, the manager says. What is the weak point?`,
  o:[R`The far tail is where the normal fits last`,R`The theorem only works above 1,000 draws`,R`The theorem is about single draws, not about sums`,R`There is none, since 30 draws are enough`],
  why:R`<p>The centre of the distribution becomes normal first, the tails last. For any fixed number of draws there is a point far enough out where the approximation is useless, and rare losses lie exactly there. No magic number such as 30 or 1,000 changes this. Days that depend on each other make it worse.</p>`}]);

Q.quiz('fat-tails',[
 {k:'idea',q:R`On every single day a return is drawn from a normal distribution with mean zero. The volatility changes at random: 0.5% on quiet days and 3% on wild days. You look at all the days together. What do you see?`,
  o:[R`Fat tails, although each day is normal`,R`A normal distribution, since each day is normal`,R`Thin tails, as most days are quiet`,R`A lopsided distribution`],
  why:R`<p>Compared with a normal of the same overall volatility, the quiet days pile up in the middle and the wild days fill the far ends. That is a fat-tailed shape. Changing volatility is enough to create it. Every day is symmetric around zero, so the mixture is symmetric too and not lopsided.</p>`},
 {k:'use',q:R`Large losses follow a power law with tail index $\alpha=4$. A daily loss above 2% happened 32 times in a long period. How many losses above 4% do you expect in a period of the same length?`,
  o:[R`2`,R`4`,R`8`,R`16`],calc:'32/2**4',
  why:R`<p>Multiplying the size by $m$ divides the frequency by $m^\alpha$. The size doubles, so the frequency is divided by $2^4=16$, and $\frac{32}{16}=2$. The answer 16 divides by 2 as if losses faded in proportion to size. The answer 8 divides by $2^2$, which is right for a tail index of 2. The higher the index, the faster large losses become rare.</p>`},
 {k:'limit',q:R`Returns have a tail index of 3. You compute the kurtosis from longer and longer samples. What happens?`,
  o:[R`It never settles, since the true value is infinite`,R`It settles at 3, the tail index`,R`It settles at a finite value, only later than the average does`,R`It tends to zero, as large samples are normal`],
  why:R`<p>With index $\alpha$, the average of $|X|^k$ is finite only for $k\lt\alpha$. Kurtosis needs $k=4$, which is above 3, so there is no finite value to find. The sample number jumps each time a new record day arrives. More data do not make single returns normal. Only averages can become normal.</p>`}]);

Q.quiz('bayesian-updating',[
 {k:'idea',q:R`Two traders start with different beliefs about a win rate. Neither rules out any value. Both now see the same 5,000 independent trades and update with Bayes’ rule. What happens to their beliefs?`,
  o:[R`They end up very close together`,R`They stay as far apart as before`,R`They both return to 50%`,R`They move to the belief of the surer trader`],
  why:R`<p>A prior acts like a number of trades already seen. Unless it is worth thousands of trades, 5,000 real ones outweigh it, and both posteriors gather around the observed win rate. A strong prior slows this down but does not stop it. Nothing pulls beliefs to 50% unless the data are there.</p>`},
 {k:'use',q:R`Your prior for a win rate is Beta$(3,3)$. You then see 9 wins and 5 losses. What is the posterior mean?`,
  o:[R`60%`,R`64.3%`,R`57.1%`,R`50%`],calc:'100*(3+9)/(3+3+9+5)',
  why:R`<p>Add the wins and losses to the prior: Beta$(12,8)$, with mean $\frac{12}{20}=60\%$. The answer 64.3% is the observed rate $\frac9{14}$ and ignores the prior. The answer 57.1% is the plain average of 50% and 64.3%, but the 14 trades weigh more than a prior worth 6. The answer 50% ignores the data.</p>`},
 {k:'limit',q:R`A trader’s prior gives probability zero to every win rate below 50%. The strategy then loses 900 of 1,000 trades. What does Bayes’ rule say about win rates below 50%?`,
  o:[R`They still have probability zero, whatever the data`,R`They now have a probability close to 100%`,R`They have a probability of 50%, as prior and data disagree`,R`They have a probability of 90%, the share of losing trades`],
  why:R`<p>The posterior is the likelihood times the prior. Where the prior is zero, the product is zero, however strong the data are. The belief can only crowd just above 50%, the nearest value that is allowed. Any small positive prior below 50% would have let the data win. So never rule out what is merely unlikely.</p>`}]);

Q.quiz('markov-chains',[
 {k:'idea',q:R`In a two-state Markov chain a calm day is followed by a calm day with probability 90%. The market has now been calm for 30 days in a row. How likely is it that tomorrow is calm?`,
  o:[R`90%, the same as after any other calm day`,R`Less than after one calm day, since a storm is due`,R`More than after one calm day, since the calm is strong`,R`About 4%, which is $0.9$ to the power 31`],calc:'90',
  why:R`<p>In a Markov chain only the state of today matters. Today is calm, so the probability is 90%. The length of the calm spell adds nothing, neither for nor against. The number $0.9^{31}$ answers another question, asked in advance: how likely are 31 calm steps in a row.</p>`},
 {k:'use',q:R`A stormy day is followed by another stormy day with probability 80%. How many days does a storm last on average, counting its first day?`,
  o:[R`5 days`,R`4 days`,R`1.25 days`,R`3.1 days`],calc:'1/(1-.8)',
  why:R`<p>Each day the storm ends with probability 20%, so on average it takes $\frac1{0.2}=5$ days. The answer 4 leaves out the first day. The answer 1.25 divides by the chance to stay, not by the chance to leave. The answer 3.1 is a half-life, the time after which half of all storms are over.</p>`},
 {k:'limit',q:R`In the long run 75% of all days are calm. A storm is followed by a storm with probability 90%, and today is stormy. How should you read the 75%?`,
  o:[R`It describes many days, not tomorrow`,R`It is the probability that tomorrow is calm`,R`It means calm days must catch up`,R`It means the state will stop changing`],
  why:R`<p>Tomorrow depends on today: after a stormy day a calm one has probability 10%, not 75%. The 75% is the share of calm days over a long time, and the forecast for a day far ahead. The chain owes nobody any calm days. And the probabilities settle, while the state keeps jumping.</p>`}]);

Q.quiz('optimal-stopping',[
 {k:'idea',q:R`You will see 10 random offers, one after another, at no cost. A refused offer is gone, and you must take one of the 10. How should the lowest offer you accept change as fewer offers remain?`,
  o:[R`It falls, since fewer chances remain for a better one`,R`It rises, since only a high offer makes up for the wait`,R`It stays the same, as all offers are alike`,R`It rises, since refused offers set the standard`],
  why:R`<p>Accept when the offer is at least worth what waiting is worth. With many offers left, waiting is worth a lot, because the best of many is usually high. With one left, it is only worth an average offer. So the threshold falls. Refused offers and time already spent do not change what still can come.</p>`},
 {k:'use',q:R`Offers are spread evenly between 0 and 1. Each look costs 0.045 and there is no last round. What is the best threshold for accepting an offer?`,
  o:[R`$0.70$`,R`$0.91$`,R`$0.955$`,R`$0.30$`],calc:'1-Math.sqrt(2*.045)',
  why:R`<p>The threshold is $v=1-\sqrt{2c}=1-\sqrt{0.09}=0.70$. There one more look gains on average $\frac{(1-0.7)^2}{2}=0.045$, exactly its cost. The answer 0.91 forgets the square root. The answer 0.30 forgets to subtract from 1. The answer 0.955 only takes off the cost of one look.</p>`},
 {k:'limit',q:R`Offers keep coming without end, and each look costs the same. Your best threshold was 0.70 at the start. You have paid for 15 looks and now see 0.72. What should you do?`,
  o:[R`Take it, since 0.72 is above the threshold`,R`Refuse, since 15 looks must be paid back`,R`Refuse, since a high offer is due`,R`Take it, but only because 15 looks have lowered the threshold`],
  why:R`<p>What you have paid is gone whether you take the offer or not. The future looks the same as at the start: same offers, same cost, no last round. So the threshold is still 0.70, not higher and not lower, and 0.72 is enough. Independent offers have no memory either, so nothing is due.</p>`}]);
})();
