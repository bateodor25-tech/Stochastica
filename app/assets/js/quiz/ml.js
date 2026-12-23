/* The three questions at the end of each chapter of part 9. Rules: docs/QUIZ.md */
(function(){'use strict';const R=String.raw;

Q.quiz('learning-from-data',[
 {k:'idea',q:R`An asset gains 1% in 95 months out of 100 and loses 40% in the other five. A model without any features learns one constant forecast by minimising the average absolute error. What does it forecast?`,
  o:[R`A gain of 1%, the median outcome`,R`A loss of about 1%, the average outcome`,R`A return of zero, between gain and loss`,R`A loss of 40%, the most costly outcome`],
  why:R`<p>Absolute error is smallest at the median, and here more than half of all months show a gain of 1%. The average is $0.95\cdot1-0.05\cdot40=-1.05\%$. Squared error would find it. Whoever buys because the first model says “gain” buys an asset that loses money on average.</p>`},
 {k:'use',q:R`Ten signals together truly explain $R^2=3\%$ of a return. You fit a linear model on 500 independent observations. About which $R^2$ can you expect on new data?`,
  o:[R`About 1.1%`,R`About 3.0%`,R`About 2.0%`,R`About 4.9%`],calc:'100*(0.03-(1-0.03)*10/500)',
  why:R`<p>Every fitted number costs accuracy: $R^2_{\text{new}}\approx R^2-(1-R^2)\frac pn=3\%-0.97\cdot2\%\approx1.1\%$. The value 2% is the cost itself and not what is left. Adding the cost gives 4.9%, roughly what the model shows on its own training data.</p>`},
 {k:'limit',q:R`A model for monthly share returns reports $R^2=30\%$ on data it has not been trained on. What should you do first?`,
  o:[R`Look for a feature that already contains the answer`,R`Raise the stakes, because the advantage is very large`,R`Reject the model, because 30% is too little to trade on`,R`Train the model again with the absolute error as its loss`],
  why:R`<p>Honest monthly forecasts explain about one percent, and even that is valuable. A value of 30% nearly always means a leak, for example a figure that was published only later. So 30% is not too little but far too much. Changing the loss would leave the leak where it is.</p>`}]);

Q.quiz('gradient-descent',[
 {k:'idea',q:R`During gradient descent on a bowl-shaped loss, the weight jumps from one side of the lowest point to the other, and the loss grows with every step. What is the cause?`,
  o:[R`The step size is too large`,R`The step size is too small`,R`The loss has no lowest point`,R`The loss has two lowest points`],
  why:R`<p>The direction is right, but each step overshoots the bottom and lands higher on the other side. There the slope is steeper, so the next step is even longer. A step that is too small would creep down without ever jumping. A bowl has exactly one lowest point, and a smaller step would reach it.</p>`},
 {k:'use',q:R`A quadratic loss has a curvature of 2 in its flattest direction and 8 in its steepest. Which constant step size gives the fastest progress in the worst direction?`,
  o:[R`0.20`,R`0.25`,R`0.50`,R`0.13`],calc:'2/(2+8)',
  why:R`<p>The best step is $\frac{2}{\lambda_{\min}+\lambda_{\max}}=\frac2{10}=0.2$. Each direction then shrinks its error by at least the factor 0.6. With $\frac28=0.25$ the steep direction jumps back and forth for ever. With $\frac18\approx0.13$ it is solved at once, but the flat direction crawls.</p>`},
 {k:'limit',q:R`The training loss has hardly changed for 100 steps, so an analyst concludes that the minimum has been reached. Which other explanation fits what was observed?`,
  o:[R`The step is too small, or some directions are very flat`,R`The step is too large, so that the loss runs away`,R`The model fits the noise, so that the loss has gone up`,R`The features are on one scale, so that the loss cannot fall`],
  why:R`<p>A flat curve shows slow progress and not arrival. With tiny steps, or with a direction of little curvature, the loss may still have far to fall. Try a larger step and look again. A step that is too large would make the loss grow. Features on one scale help the descent.</p>`}]);

Q.quiz('regularization',[
 {k:'idea',q:R`You raise the penalty $\lambda$ from zero in a regression with many weak signals. What typically happens to the error on the training data and on new data?`,
  o:[R`Training error rises, new error first falls and then rises`,R`Training error first falls and then rises, new error rises`,R`Both errors fall as long as the penalty is being raised`,R`Both errors rise, because the coefficients become too small`],
  why:R`<p>Without a penalty the fit to old data is the best possible, so any penalty makes it worse. On new data a small penalty helps, because it removes coefficients that only fitted noise. A penalty that is too large silences real signals as well. The best value lies in between.</p>`},
 {k:'use',q:R`The features are standardised and uncorrelated. Least squares gives a signal the coefficient $-0.7$. What does lasso give for $\lambda=0.2$?`,
  o:[R`$-0.50$`,R`$-0.90$`,R`$-0.58$`,R`$0.00$`],calc:'-(0.7-0.2)',
  why:R`<p>Lasso moves each coefficient towards zero by $\lambda$ and stops there if it arrives: $-(0.7-0.2)=-0.5$. Moving away from zero gives $-0.9$, the wrong direction. The value $-0.58$ is the ridge answer $\frac{-0.7}{1.2}$, which divides instead of subtracting.</p>`},
 {k:'limit',q:R`Lasso keeps signal A and drops signal B, which is almost a copy of A. On next year’s data it keeps B and drops A. What does this show?`,
  o:[R`The choice between near copies is mostly chance`,R`The true cause of returns has changed from A to B`,R`The dropped signal had no link with the returns`,R`The penalty was too small in both of the years`],
  why:R`<p>A and B carry almost the same information, so one of them is enough. Which one wins depends on tiny differences in the sample. The forecasts may hardly change although the list does. A dropped signal can therefore be just as closely linked with returns, and the list is no proof of a cause.</p>`}]);

Q.quiz('logistic-regression',[
 {k:'idea',q:R`In a logistic model for default, firm A has a probability of 1% and firm B of 50%. Both take on the same amount of extra debt. Whose probability rises by more percentage points?`,
  o:[R`That of B, because the curve is steepest in the middle`,R`That of A, because a safe firm has more room to rise`,R`Both by the same, because the coefficient is the same`,R`Neither, because debt changes the odds and nothing else`],
  why:R`<p>The same debt adds the same amount to the log-odds of both firms. The S-curve turns this into probability, and it is steep near 50% and flat near 0% and 100%. So B moves a lot and A hardly at all. An equal change in points would be the straight line that the model replaces.</p>`},
 {k:'use',q:R`A model gives a firm a default probability of 20%. A new ratio then multiplies its odds of default by 4. What is the new probability?`,
  o:[R`50%`,R`80%`,R`100%`,R`24%`],calc:'100*(0.25*4)/(1+0.25*4)',
  why:R`<p>A probability of 20% means odds of $\frac{0.2}{0.8}=0.25$. Four times that is 1, one default for each survivor, so the probability is 50%. Multiplying the probability itself gives 80%, which is not what the model says. Odds of 1 do not mean a probability of 100%.</p>`},
 {k:'limit',q:R`A sample has 10 defaults and 30 features. The software returns enormous coefficients that keep growing with more iterations. What has most likely happened?`,
  o:[R`The features separate the two groups perfectly`,R`The features have strong and well-measured effects`,R`The defaults are too frequent for this kind of model`,R`The loss has many valleys, and a wrong one was found`],
  why:R`<p>With so few defaults some combination of 30 features splits the groups without error. The likelihood then rises for ever as the coefficients grow, so no finite best value exists. This is a sign of too little data, not of strong effects. The loss is convex and has no wrong valleys. A penalty brings the coefficients back.</p>`}]);

Q.quiz('judging-a-classifier',[
 {k:'idea',q:R`A model gives the event a higher score than the non-event in 80% of all pairs, so its AUC is 80%. Somebody divides all scores by 10. What is the AUC now?`,
  o:[R`80%, because only the order of the scores counts`,R`8%, because the area shrinks along with the scores`,R`50%, because no score can now reach the threshold`,R`100%, because small scores cause fewer false alarms`],
  why:R`<p>The AUC asks only which of two cases has the higher score. Dividing by ten leaves every such comparison as it was. It would matter for a fixed threshold, and for reading the scores as probabilities. But the AUC looks at all thresholds at once and does not depend on the scale.</p>`},
 {k:'use',q:R`In a group of firms 10% default. A model catches 60% of the defaulters and raises a false alarm for 10% of the healthy firms. Which share of the alarms is right?`,
  o:[R`40%`,R`60%`,R`90%`,R`86%`],calc:'100*0.1*0.6/(0.1*0.6+0.9*0.1)',
  why:R`<p>Of 1,000 firms 100 default, and 60 of them are caught. Of the 900 healthy ones 90 trigger an alarm. So $\frac{60}{150}=40\%$ of the alarms are right. The 60% is the share of events caught. The answer 86% compares 60% with 10% and ignores that healthy firms are nine times as many.</p>`},
 {k:'limit',q:R`A model predicts the direction of the market correctly on 58% of days. Trading on it with the same stake every day loses money, even before costs. How can this be?`,
  o:[R`The market moved more on the wrong days than on the right ones`,R`The hit rate must be wrong, since 58% always earns money`,R`A hit rate of 58% is below break-even when all moves are equal`,R`The hit rate was measured on too few days to earn any money`],
  why:R`<p>A hit rate counts days, an account counts money. If the 42% of wrong days include the large moves, they can cost more than the many small wins bring in. With equal moves anything above 50% would earn money before costs. Each day should be weighted by the size of its move.</p>`}]);

Q.quiz('time-series-validation',[
 {k:'idea',q:R`Each day you predict the return over the following month. You train on data up to 31 March and test from 1 April. Why should the training rows of the last month be removed?`,
  o:[R`Their answers contain returns from the test period`,R`Their features are too old to be useful in April`,R`Their returns are more volatile than all the others`,R`They are needed later to choose the model settings`],
  why:R`<p>A row dated 20 March has as its answer the return up to 20 April. Training on it shows the model part of what it is about to be tested on. The rule looks at when an answer is decided, not at the date of the row. The features of March were known in March and do no harm.</p>`},
 {k:'use',q:R`You predict returns over the next 20 days, and daily returns are independent. What is the correlation between the answers of two rows that are 5 days apart?`,
  o:[R`0.75`,R`0.25`,R`0.56`,R`0.05`],calc:'(20-5)/20',
  why:R`<p>The two answers share 15 of their 20 days, so the correlation is $\frac{h-k}{h}=\frac{15}{20}=0.75$. The value 0.25 is the part they do not share. Independent daily returns do not make the answers independent, because the same days are counted in both.</p>`},
 {k:'limit',q:R`You have daily data on 500 shares. You train on 400 of them and test on the other 100, over the same dates. What leaks into the training data?`,
  o:[R`The market move of each day, which all shares have in common`,R`Nothing, because no share is in both the training and the test`,R`The names of the test shares, which the model could memorise`,R`The features of the test shares, which are used in training`],
  why:R`<p>On a given day most shares rise or fall together. If the model has seen how 400 shares did on that day, it knows much about the other 100. Separate companies are not separate information. The split has to be made by date, for all shares at once.</p>`}]);

Q.quiz('support-vector-machines',[
 {k:'idea',q:R`A support vector machine has been trained. You delete one point that lies on the correct side, far away from the street, and train again. What happens to the border?`,
  o:[R`It stays exactly where it was`,R`It moves towards the deleted point`,R`It moves away from the deleted point`,R`It stays, but the street gets wider`],
  why:R`<p>Only the points on the edge of the street, inside it or on the wrong side decide the border. A point far away on the correct side has zero loss and zero weight in the solution, so its removal changes nothing. The width depends on the same few points. In least squares every point would pull.</p>`},
 {k:'use',q:R`A support vector machine has the direction $w=(1.2,\,1.6)$. How wide is the street?`,
  o:[R`1.0`,R`0.5`,R`2.0`,R`0.7`],calc:'2/Math.hypot(1.2,1.6)',
  why:R`<p>The length of $w$ is $\sqrt{1.44+2.56}=2$, and the street is $\frac{2}{\|w\|}=1$ wide. The answer 0.5 is $\frac1{\|w\|}$, the distance from the border to one edge. The answer 0.7 divides by the sum of the two numbers instead of by the length.</p>`},
 {k:'limit',q:R`A support vector machine gives share A the value $f=2.5$ and share B the value $f=0.5$. What may you conclude?`,
  o:[R`A lies further from the border than B, on the same side`,R`A is five times as likely to be a winner as B`,R`A is certain to win, because its value is above one`,R`A has log-odds of 2.5, so its probability is about 92%`],
  why:R`<p>The value $f$ measures the distance from the border in units of its own, which depend on $C$ and the kernel. It is neither a probability nor log-odds, as it would be in logistic regression. For a probability you have to fit a curve to $f$ on validation data and check it.</p>`}]);

Q.quiz('decision-trees',[
 {k:'idea',q:R`A tree that forecasts returns may ask one question. How does it choose between all possible features and cut points?`,
  o:[R`It takes the cut that makes returns within the groups most alike`,R`It takes the cut that splits the data into two equal halves`,R`It takes the feature that is most stable from year to year`,R`It takes the cut that gives the fewest cases in the smaller group`],
  why:R`<p>For every possible cut the tree computes how much squared variation is left inside the two groups, and takes the lowest. Equal halves are neither required nor rewarded for themselves, although very small groups bring little gain. Stability over time plays no part, which is one reason why trees can disappoint later.</p>`},
 {k:'use',q:R`A cut puts 4 shares with an average return of 2 on the left and 6 shares with an average of 7 on the right. By how much does it lower the squared variation?`,
  o:[R`60`,R`12`,R`25`,R`250`],calc:'4*6/(4+6)*(7-2)**2',
  why:R`<p>The gain is $\frac{n_Ln_R}{n_L+n_R}(\bar y_L-\bar y_R)^2=\frac{24}{10}\cdot25=60$. The answer 12 forgets to square the difference. The answer 25 is the squared difference alone, without the group sizes. Multiplying it by all ten shares gives 250.</p>`},
 {k:'limit',q:R`A tree forecasts returns from volatility alone. It was trained in years with volatility between 10% and 40%. Today volatility is 90%. What does the tree forecast?`,
  o:[R`The average of the most volatile cases it has seen`,R`The value found by continuing the trend up to 90%`,R`The average of all the cases in the training data`,R`No value, because the input is out of its range`],
  why:R`<p>A volatility of 90% gives the same answers to all questions as 40% does, so it ends in the same leaf. The tree then returns the average of the old cases there. It neither continues a trend nor gives a warning. The forecast looks as confident as any other.</p>`}]);

Q.quiz('random-forests',[
 {k:'idea',q:R`At every cut a random forest lets a tree choose only from a few randomly drawn features. Why does this usually help?`,
  o:[R`The trees become less alike, so averaging removes more error`,R`Each single tree becomes more accurate than one with all features`,R`The useless features are found and removed from the data`,R`The forest can then forecast beyond the range of its data`],
  why:R`<p>With all features available, every tree starts with the same strong one and makes similar mistakes. An average cannot remove mistakes that all share. Hiding features makes each tree somewhat worse but different from the others, and the average gains more than the trees lose. No feature is removed for good.</p>`},
 {k:'use',q:R`Each tree has a variance of 10, and any two trees have a correlation of 0.2. What is the variance of the average of 4 trees?`,
  o:[R`4.0`,R`2.5`,R`2.0`,R`8.0`],calc:'0.2*10+(1-0.2)/4*10',
  why:R`<p>$\rho\sigma^2+\frac{1-\rho}{B}\sigma^2=0.2\cdot10+\frac{0.8}{4}\cdot10=2+2=4$. The answer 2.5 divides the variance by 4, which needs uncorrelated trees. The answer 2 is the limit for endlessly many trees. That part is shared by all trees, and averaging never removes it.</p>`},
 {k:'limit',q:R`A forest of 1,000 trees still makes larger errors than you hoped. You grow it to 50,000 trees with the same settings. What do you gain?`,
  o:[R`Almost nothing, since the remaining error is common to all trees`,R`A great deal, since the error falls with the number of trees`,R`A worse result, since more trees fit the noise more closely`,R`A perfect fit, since only the unavoidable noise is left over`],
  why:R`<p>More trees shrink only the part of the variance that differs between them, and with 1,000 trees that part is already tiny. What remains is shared: the correlation between trees, their common bias and the noise itself. More trees do not cause overfitting. They only stop helping. Different settings or better data are needed.</p>`}]);

Q.quiz('gradient-boosting',[
 {k:'idea',q:R`Gradient boosting with squared loss has fitted its first small tree. What is the second tree trained to predict?`,
  o:[R`The errors that the model still makes`,R`The original returns on a new random sample`,R`The forecasts of the first tree`,R`The returns in the first tree’s best leaf`],
  why:R`<p>Boosting builds a sum. Each new tree looks at the difference between the outcome and the current forecast and tries to explain a part of it. Training every tree on the original returns with a new random sample is what a random forest does. There the trees are averaged, here they correct each other.</p>`},
 {k:'use',q:R`A leaf holds three shares with errors of 2, 4 and 6. The loss is squared, the leaf penalty is $\lambda=1$ and the learning rate is $\eta=0.1$. By how much does the forecast for these shares change?`,
  o:[R`0.3`,R`3.0`,R`0.4`,R`1.2`],calc:'0.1*(2+4+6)/(3+1)',
  why:R`<p>The leaf value is $\frac{2+4+6}{3+1}=3$, and the model takes one tenth of it: 0.3. Without the penalty the leaf value would be 4 and the change 0.4. The answer 3 forgets the learning rate. The answer 1.2 uses the sum of the errors instead of a kind of average.</p>`},
 {k:'limit',q:R`You choose 140 trees because the validation error is lowest there. Then you report this validation error as the error to expect. What is wrong?`,
  o:[R`It is too optimistic, since it was used to make the choice`,R`It is too pessimistic, since the validation set is small`,R`Nothing, since no tree was fitted to the validation rows`,R`It should be the training error, which uses more data`],
  why:R`<p>Among hundreds of possible numbers of trees you picked the one that suited this validation set best, including its luck. Its error is therefore a little too low. It is true that no tree saw these rows, but the choice did. An honest number comes from a third block that is used once.</p>`}]);

Q.quiz('feature-importance',[
 {k:'idea',q:R`A forest is trained on returns with an extra column of random numbers. The impurity ranking gives this column a clearly positive score. Why?`,
  o:[R`By chance some of its many cuts lower the training error`,R`Random numbers carry hidden information about returns`,R`A positive score proves that the column helps on new data`,R`The score measures how much the values of a column vary`],
  why:R`<p>Impurity importance adds up the drop in training error. A column with many different values offers many cuts, and the best of them fits some noise by luck. The score is measured on the data used for training, so it does not reveal that the gain is false. A test on new data would show it.</p>`},
 {k:'use',q:R`In a linear model a signal has the coefficient 0.5 (in percent). Its average is 1, and for one share it is 4. What is the Shapley value of this signal for that share?`,
  o:[R`1.5%`,R`2.0%`,R`0.5%`,R`3.0%`],calc:'0.5*(4-1)',
  why:R`<p>In a linear model $\varphi_j=b_j(x_j-\bar x_j)=0.5\cdot(4-1)=1.5\%$. A Shapley value says how far the signal moves the forecast away from the average forecast. The answer 2% is $b_jx_j$ and forgets that an average share already has a signal of 1.</p>`},
 {k:'limit',q:R`In a good forecasting model the number of news articles about a company ranks first. A company wants to raise its share price by paying for more articles. Does the ranking support this plan?`,
  o:[R`No: it describes the model and not what causes returns`,R`Yes: the most important feature has the largest effect`,R`Yes: provided that the model works well on new data`,R`No: a feature that ranks first is always just noise`],
  why:R`<p>The model may use the number of articles because large or fast-growing companies are written about more. Buying articles changes the count but not the company. Good forecasts do not help here, since a feature can predict without causing. A claim about causes needs an experiment or a change that came from outside.</p>`}]);

Q.quiz('clustering',[
 {k:'idea',q:R`The points are spread evenly over a square, without any groups. You run k-means with $k=4$. What do you get?`,
  o:[R`Four groups, although the data contain none`,R`One group, because all the points look alike`,R`No result, because the centres never settle`,R`A number of groups that depends on the data`],
  why:R`<p>k-means gives every point to the nearest of its four centres, whatever the data look like. It always settles and always returns the number of groups you asked for. It never reports that there are none. Compare the quality of the groups with what you get from shuffled data before you believe in them.</p>`},
 {k:'use',q:R`Two shares have a correlation of 0.92. What is the correlation distance between them, the ordinary distance between their standardised returns?`,
  o:[R`0.40`,R`0.16`,R`0.08`,R`0.28`],calc:'Math.sqrt(2*(1-0.92))',
  why:R`<p>$d=\sqrt{2(1-\rho)}=\sqrt{2\cdot0.08}=\sqrt{0.16}=0.4$. The value 0.16 is the squared distance, before taking the root. The value 0.28 forgets the factor 2. A correlation of 0.92 still leaves a clear distance, because the root magnifies small differences.</p>`},
 {k:'limit',q:R`You cluster companies by volatility, between 0.1 and 0.6, and market value, between 100 and 100,000 million. You use the raw numbers. What decides the groups?`,
  o:[R`Market value alone`,R`Volatility alone`,R`Both to the same degree`,R`Their correlation`],
  why:R`<p>Distances add squared differences. Differences in market value run into the thousands, those in volatility are below one, so volatility disappears. The algorithm does not know that the units are arbitrary. Standardise the features first, so that each one has a comparable say.</p>`}]);

Q.quiz('hidden-markov-models',[
 {k:'idea',q:R`For the evening of 3 March a model gives two storm probabilities: 30% filtered and 95% smoothed over the whole sample. Which of them could a trader have used that evening?`,
  o:[R`The 30%, because the 95% also uses the days that followed`,R`The 95%, because it is the more precise of the two numbers`,R`Neither, because both of them use the days that followed`,R`Both, because they describe the same evening of 3 March`],
  why:R`<p>The filter uses returns up to that evening. The smoother goes back over the sample and also knows the wild days that came afterwards. It is closer to the truth, but nobody had it at the time. A backtest that trades on smoothed probabilities therefore looks far too good.</p>`},
 {k:'use',q:R`Before today’s return the model gives a storm a probability of 20%. The density of today’s return is 0.4 in a storm and 0.1 in calm. What is the storm probability tonight?`,
  o:[R`50%`,R`80%`,R`20%`,R`8%`],calc:'100*0.2*0.4/(0.2*0.4+0.8*0.1)',
  why:R`<p>Multiply each belief by its density: storm $0.2\cdot0.4=0.08$ and calm $0.8\cdot0.1=0.08$. Both are equal, so the probability is 50%. The answer 80% compares only the densities and forgets that a storm was unlikely beforehand. The answer 8% forgets to divide by the sum.</p>`},
 {k:'limit',q:R`A backtest from 1990 to 2025 trades only on filtered probabilities. The model’s parameters were estimated once, on the whole period. Is it free of look-ahead?`,
  o:[R`No: the parameters contain knowledge of later crises`,R`No: a filtered probability uses the return of the next day`,R`Yes: a filtered probability uses nothing but past returns`,R`Yes: parameters are constants and carry no information`],
  why:R`<p>The filter itself looks only backwards, but it works with numbers learnt from all 35 years. In 1995 the model already knows how violent a storm is in 2008 and how long it lasts. The parameters have to be estimated again at regular dates, each time from past data only.</p>`}]);

Q.quiz('neural-networks',[
 {k:'idea',q:R`You take a network with three hidden layers and remove the activation function from every neuron. What kind of model is left?`,
  o:[R`A linear model, however many layers it has`,R`The same model, though slower to train`,R`A model with bends, but fewer than before`,R`A decision tree with one level per layer`],
  why:R`<p>Without the activation each layer only forms weighted sums, and weighted sums of weighted sums are again weighted sums. The three layers collapse into one straight formula. All the bends came from the activation, so none is left. This is why depth is useless without it.</p>`},
 {k:'use',q:R`A small network computes $s(x)=2\max(x-1,\,0)-3\max(x-4,\,0)$. What is $s(3)$?`,
  o:[R`4`,R`7`,R`1`,R`2`],calc:'2*Math.max(3-1,0)-3*Math.max(3-4,0)',
  why:R`<p>The first neuron gives $2\cdot2=4$. The second has the input $3-4=-1$, and ReLU turns negative inputs into zero, so it is silent. Without this cut you would get $4+3=7$. The second neuron starts to act only when $x$ passes 4, where the line gets a new bend.</p>`},
 {k:'limit',q:R`A network reaches a Sharpe ratio of 1.2. With other random starting weights, the same data give anything between −0.1 and 1.2. What should be reported?`,
  o:[R`The average and the spread over all starts`,R`The 1.2, as it belongs to the best network`,R`The average of the starts that made a profit`,R`The result of the start with the lowest training error`],
  why:R`<p>The starting weights are chosen at random and have no meaning, so a result that depends on them is largely luck. The 1.2 is the best of several draws, and leaving out the losing starts is the same error in a milder form. The average with its spread shows what the method can really be expected to do.</p>`}]);

Q.quiz('sequence-models',[
 {k:'idea',q:R`In an attention layer without position information, two past days have identical keys. One was 2 days ago, the other 200 days ago. How do their weights compare?`,
  o:[R`They are equal, since distance plays no part`,R`The recent day gets more, since memory fades`,R`The older day gets more, since it is rarer`,R`The older day gets zero, since it is too far away`],
  why:R`<p>The weight depends only on how well the key of a day matches the query. Equal keys give equal scores and equal weights. Fading with distance is a feature of recurrent networks, where the past has to pass through every step. If the date should matter, the model has to be told the position.</p>`},
 {k:'use',q:R`Attention looks at two past days with scores $\ln3$ and $0$. Their values are 4% and 0%. What is the output?`,
  o:[R`3.0%`,R`2.0%`,R`4.0%`,R`4.4%`],calc:'4*3/(3+1)',
  why:R`<p>The softmax turns the scores into $e^{\ln3}=3$ and $e^0=1$, so the weights are $\frac34$ and $\frac14$. The output is $\frac34\cdot4\%+\frac14\cdot0\%=3\%$. The answer 2% ignores the scores. Multiplying by the raw score $\ln3\approx1.1$ gives 4.4%, more than any of the values, which a weighted average can never do.</p>`},
 {k:'limit',q:R`A language model was trained on text up to 2025. You use it to rate news from 2021 and backtest the ratings on returns of 2021. Why may the result be too good?`,
  o:[R`The model has read what happened to these companies later`,R`The news of 2021 is too old for the model to understand`,R`The attention layer gives more weight to the oldest news`,R`The ratings are not tested on enough different companies`],
  why:R`<p>During training the model read reports from 2022 to 2025, so it may recognise a company and know how the story ended. This knowledge sits in the weights, and no careful handling of dates in your code removes it. Test on news that appeared after the training ended.</p>`}]);

Q.quiz('reinforcement-learning',[
 {k:'idea',q:R`A trader tries each of five brokers once, and from then on always uses the one with the best average so far. What is the main danger?`,
  o:[R`A good broker with one bad start is never tried again`,R`Too many orders go to brokers known to be bad`,R`All the brokers are used equally often in the long run`,R`The averages change too fast for a choice to be made`],
  why:R`<p>One order says little, because results are noisy. If the best broker happens to do badly on it, the rule never looks at it again, and the loss grows with every order. Some experiments are needed. Adding a margin for ignorance, as UCB does, gives rarely used brokers another chance.</p>`},
 {k:'use',q:R`Value iteration starts with a largest error of at most 80. The discount factor is $\gamma=0.5$. How large can the error still be after 4 rounds?`,
  o:[R`5`,R`20`,R`10`,R`40`],calc:'80*0.5**4',
  why:R`<p>Each round multiplies the largest possible error by $\gamma$: $80\cdot0.5^4=\frac{80}{16}=5$. Dividing by the number of rounds gives 20, which misses that the shrinking repeats. The answer 10 is the error after three rounds. With $\gamma$ near one the same process takes hundreds of rounds.</p>`},
 {k:'limit',q:R`An agent is trained by replaying recorded prices. It learns to sell a million shares at once at the quoted price. Why does this fail in the real market?`,
  o:[R`In a replay its own order does not push the price down`,R`In a replay the prices are always higher than in reality`,R`In a replay the agent cannot learn from its own rewards`,R`In a replay the discount factor is too low for large orders`],
  why:R`<p>Recorded prices are fixed, whatever the agent does. It discovers that size costs nothing and uses this error to the full. A real order of that size would empty the queue of buyers. The rewards it learnt from were computed without impact, so the agent learnt a flaw of the simulator well.</p>`}]);

Q.quiz('ml-portfolios',[
 {k:'idea',q:R`A model ranks 100 shares in the right order, but all its forecasts are 3 points too high. You always hold the 20 shares with the highest forecasts, in equal amounts. How much does the error harm you?`,
  o:[R`Not at all, because only the order is used`,R`By 3 points, because every forecast is wrong`,R`By 0.6 points, because a fifth is held`,R`Totally, because the forecasts are biased`],
  why:R`<p>Adding the same number to all forecasts leaves the order unchanged, so the same 20 shares are chosen and the same return is earned. The error would matter for a decision between shares and cash. This is why the quality of a ranking is measured by a correlation and not by the size of the errors.</p>`},
 {k:'use',q:R`A model has an IC of 0.04. A share has a monthly volatility of 10%, and its standardised forecast is $z=2$. What expected return over the benchmark follows for the month?`,
  o:[R`0.8%`,R`0.4%`,R`8.0%`,R`20.0%`],calc:'100*0.04*0.10*2',
  why:R`<p>$\alpha=\text{IC}\cdot\sigma\cdot z=0.04\cdot10\%\cdot2=0.8\%$. Leaving out the IC gives 20%, as if the forecast were certain. A forecast that is right only slightly more often than chance deserves only a small expected return, even when the score is high.</p>`},
 {k:'limit',q:R`You look at a walk-forward test, change the depth of the trees and run it again. After five such rounds you report the best result. How should it be read?`,
  o:[R`As a training result, since the test years guided the choice`,R`As a fair test, since every model was fitted on past data only`,R`As too low a result, since five rounds cost a lot of data`,R`As a fair test, provided that trading costs were subtracted`],
  why:R`<p>Each single run is honest, but you chose between the runs by looking at the test years. Their luck is now part of the result. Fitting on past data does not help, because the choice of depth used the future. Costs are a separate matter. Fix the design first and open the last years once.</p>`}]);
})();
