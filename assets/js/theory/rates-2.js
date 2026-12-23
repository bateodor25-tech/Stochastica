/* Theory for part 5: markets and instruments, valuing a share. Format explained in docs/AUTHORING.md. Papers confirmed in OpenAlex, the margin rule on finra.org. */
Object.assign(Q.lib,{
 finra4210:{a:'FINRA',y:2026,t:'Rule 4210: Margin Requirements',p:'FINRA Manual, read in December 2026',k:'paper',url:'https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210',free:1},
 davolio:{a:'D’Avolio',y:2002,t:'The market for borrowing stock',p:'Journal of Financial Economics 66',k:'paper',url:'https://doi.org/10.1016/s0304-405x(02)00206-4'},
 gordon:{a:'Gordon and Shapiro',y:1956,t:'Capital Equipment Analysis: The Required Rate of Profit',p:'Management Science 3(1)',k:'paper',url:'https://doi.org/10.1287/mnsc.3.1.102'},
 millermodigliani:{a:'Miller and Modigliani',y:1961,t:'Dividend Policy, Growth, and the Valuation of Shares',p:'Journal of Business 34(4)',k:'paper',url:'https://doi.org/10.1086/294442'},
 damodaran:{a:'Damodaran',y:2012,t:'Investment Valuation: Tools and Techniques for Determining the Value of Any Asset, 3rd ed.',p:'Wiley',k:'book'},
 shiller:{a:'Shiller',y:1981,t:'Do Stock Prices Move Too Much to be Justified by Subsequent Changes in Dividends?',p:'American Economic Review 71(3), 421–436',k:'paper',url:'https://www.nber.org/papers/w0456',free:1}
});
Q.theory('markets-and-instruments',{needs:['exponentials-and-logs','joint-and-correlation','random-walk','geometric-brownian-motion'],
body:String.raw`
<h3>The question</h3>
<p>A company needs 50 million to build a factory. You have 10,000 in savings and no factory. A market is the place where these two needs meet, and where you can change your mind next week. Before we can calculate with prices, we need to know what they are prices <em>of</em>, who agrees on them, and what it means to buy or sell. We follow your 10,000 from the day you buy to the day the broker calls.</p>

<h3>Two ways to pay for a factory</h3>
<p>The company can take in new owners or it can borrow. Each way creates an <b>instrument</b>: something that can be bought and sold and that gives its owner a claim to money.</p>
<p><b>New owners: the share</b> (also stock, or equity). The ownership of a company is divided into equal pieces. Say there are 1.5 million of them, each worth 100. The company creates another 500,000 and sells them at 100, which brings in the 50 million. If you put in your 10,000, you own 100 of 2 million shares, or 0.005% of the business. If the company pays part of its profit to the owners, each share receives a <b>dividend</b>. Nothing is promised: dividends can stop, and in a bankruptcy the shareholders are paid last. In return there is no upper limit, and an owner can never lose more than the price paid.</p>
<p><b>Lenders: the bond.</b> A loan cut into tradable pieces. The issuer, a government or a company, promises fixed interest payments, called <b>coupons</b>, and the return of the loan, the <b>face value</b>, on a fixed date, the <b>maturity</b>. With a face value of 100 and a coupon of 5 a year, your 10,000 buys 100 bonds. They pay 500 a year and at the end give back the 10,000. The owner has no say and no share in success, but is paid before the shareholders. The danger is that the issuer cannot pay: <b>default</b>.</p>
<p>Either way the company receives its money once, on the day of the issue. This is the <b>primary market</b>. After that the money has become a factory, and the company cannot hand it back next week. If you want it back, somebody else has to take your place.</p>

<h3>Changing your mind: bid and ask</h3>
<p>That happens in the <b>secondary market</b>, where existing shares and bonds pass from one owner to the next and the company receives nothing. You reach it through a <b>broker</b>, a firm that passes on your order. Most shares trade on an <b>exchange</b>, where all orders meet in one place. Most bonds and currencies trade <b>over the counter</b>: you ask a dealer for a price.</p>
<p>Look up a share and you see one number. In the market there are at least two. The <b>bid</b> is the highest price at which somebody is waiting to buy. The <b>ask</b> is the lowest price at which somebody is waiting to sell. If you are in a hurry, you buy at the ask and sell at the bid. The halfway point is the <b>mid price</b>, and the gap is the <b>spread</b>. Some firms, the <b>market makers</b>, quote both prices all day and live from the gap. They are the reason why you can sell at any moment ({{market-making}}).</p>
<div class="eg"><p><b>The cost of changing your mind.</b> Bid 99.98, ask 100.02, so the mid is 100 and the spread 0.04. Buy 1,000 shares and sell them a second later: you pay 100,020 and receive 99,980. The round trip costs 40, although “the price” never moved. In the unit of the trade this is 0.04%, or 4 <b>basis points</b>. One basis point is a hundredth of a percent.</p></div>
<p>You need not accept the prices that are waiting. An instruction to trade is an <b>order</b>, and three types cover most needs.</p>
<ul>
<li>A <b>market order</b> says “now, at the best available price”. You are certain to trade and uncertain about the price.</li>
<li>A <b>limit order</b> says “at this price or better”. You are certain about the price and uncertain to trade. If the market never comes to you, you own nothing.</li>
<li>A <b>stop order</b> sleeps until the price touches a level and then becomes a market order. A stop at 90 is meant to limit a loss. It does not guarantee 90: if the share closes at 95 and opens next morning at 80, you sell near 80.</li></ul>
<p>{{order-book}} shows how these orders meet. One consequence matters at once: the number on the screen is the price of the <em>last</em> trade, made by the two people who happened to be keenest. It is no vote of all owners. The <b>market capitalisation</b> of a company is price times number of shares, for our company $100\times2$ million, or 200 million. It values every share at the price of the few that changed hands today. All of them could not be sold at that price.</p>
<div class="trap"><p><b>Common mistake: a cheap share.</b> A share at 5 is no cheaper than one at 500. The number depends on into how many pieces the company was cut. Compare the price with what one share earns, which is the topic of {{valuing-a-share}}.</p></div>

<h3>What you earned: dividends and splits</h3>
<p>You held a share for a year and sold it. What did it bring? Buy at $P_0$, receive a dividend $D$ along the way, and hold something worth $P_1$ at the end. The return is everything you got, divided by what you put in:</p>
$$R=\frac{P_1+D}{P_0}-1$$
<p>With $P_0=100$, $D=3$ and $P_1=104$ this is $107/100-1=7\%$. The price alone rose by 4%. Over decades the difference is large, so always ask whether a series is a <b>price</b> series or a <b>total return</b> series.</p>
<p>The difference also hides in the data. Two events make raw prices jump although nobody became richer or poorer.</p>
<p><b>A split.</b> A company replaces every share by four. A share worth 400 becomes four worth 100. The raw price falls by 75%. To repair the series, divide all earlier prices by 4.</p>
<p><b>A dividend.</b> From a certain morning, the <b>ex-dividend date</b>, new buyers no longer receive the coming dividend. Since the company is about to hand out $D$ per share, the share should open lower by about $D$. The repair takes two steps.</p>
<ol class="steps">
<li><p><b>Move the dividend to the earlier price.</b> The owner’s gain over that night is $P_1+D-P_0$, which is the same as $P_1-(P_0-D)$. So with $P_0^{adj}=P_0-D$ in the series, the two prices alone show the right gain.</p></li>
<li><p><b>Write it as a factor,</b> so that it can be applied to all earlier prices and leaves their returns unchanged: $$P^{adj}=P\cdot\Big(1-\frac D{P_0}\Big)$$ where $P_0$ is the last close before the ex-date.</p></li></ol>
<div class="eg"><p><b>With numbers.</b> Close 100, dividend 3, next close 97.80. Raw return: $-2.2\%$. True return: $(97.80+3)/100-1=+0.80\%$. The factor is $1-3/100=0.97$, the adjusted close $97$, and $97.80/97-1=+0.82\%$. The tiny gap comes from dividing the same gain by 97 instead of 100.</p></div>
<p>Adjusted prices are right for returns and wrong for everything else. An adjusted price of 3.17 from twenty years ago was never paid by anyone. It also changes whenever a new dividend arrives, which will matter in {{building-a-backtest}}.</p>
<div class="trap"><p><b>Common mistake: raw prices.</b> A program that sees a 4-for-1 split as a fall of 75% will find wonderful “recoveries”. Check any daily return beyond 40% by hand.</p></div>

<h3>What everybody earned: the index</h3>
<p>Your 7% means little until you know what the others earned. An <b>index</b> is a number that summarises many prices, such as those of the 500 large American companies in the S&amp;P 500. Its weights decide what it says. Take three companies: A trades at 200 with 10 million shares, B at 50 with 200 million, C at 20 with 400 million. Their market values are 2, 10 and 8 billion. Today A rises by 10% and C falls by 5%.</p>
<ul>
<li><b>Price-weighted</b> (add up the prices, as the Dow Jones does): from 270 to 289, that is $+7.0\%$.</li>
<li><b>Value-weighted</b> (add up the market values, as the S&amp;P 500 does with the freely traded shares): $+0.2$ and $-0.4$ billion on 20, that is $-1.0\%$.</li></ul>
<p>Same companies, same day, opposite signs. The second number is what all owners together experienced, which is why value weights are the standard. They have another advantage: when prices move, the weights move with them, so a fund that copies the index hardly has to trade.</p>
<p>An index is a formula, and you cannot buy a formula. You can buy a <b>fund</b> that holds the same shares in the same proportions and itself trades like a share, an <b>ETF</b> (exchange-traded fund).</p>

<h3>Gaining from a fall: the short sale</h3>
<p>So far you could only hope for a rise. To be <b>long</b> is to own something and to gain when its price rises. To be <b>short</b> is to gain when it falls. How can you sell what you do not have?</p>
<ol class="steps">
<li><p><b>Borrow.</b> Your broker finds an owner, often a pension fund, who lends you 100 shares for a small fee. You owe 100 shares, no matter what they will cost.</p></li>
<li><p><b>Sell.</b> You sell them in the market at 100 each. The 10,000 received stay in your account as security, together with money of your own.</p></li>
<li><p><b>Pay what the lender misses.</b> If the company pays a dividend, the lender wants it, and you pay it.</p></li>
<li><p><b>Buy back and return.</b> At a price of 80 you buy 100 shares for 8,000, return them, and keep 2,000 less fees. At a price of 150 you pay 15,000 and lose 5,000.</p></li></ol>
<p>The profit per share is $P_0-P_1$, the mirror image of owning. The mirror is not innocent. A price can fall by 100% at most and can rise by any amount, so a short position has a limited gain and an unlimited loss. It also grows when it goes wrong: after a doubling, a position of 10,000 has become one of 20,000. And it depends on a lender, who may ask for the shares back at a bad moment. D’Avolio (2002) studied this loan market. Most shares are cheap to borrow. The expensive exceptions tend to be the ones that people disagree about most.</p>
<p>In one market everybody is both at once. The price of a <b>currency</b> is quoted in units of another. If one euro costs 1.10 dollars, buying euros is the same act as selling dollars, so every currency trade is long one and short the other.</p>

<h3>Trading with borrowed money: leverage</h3>
<p>The short seller borrows shares. You can also borrow money and own more than you can pay for. Let your own money be $E$, the <b>equity</b> of the account, and let the position be worth $V=LE$. The number $L$ is the <b>leverage</b>. For a long position the broker lends the rest, $(L-1)E$, at interest rate $i$. If the instrument returns $R$, what do you earn?</p>
<ol class="steps">
<li><p><b>Profit on the position:</b> $LE\cdot R$. You own all of it.</p></li>
<li><p><b>Interest on the loan:</b> $(L-1)E\cdot i$.</p></li>
<li><p><b>Subtract and divide by your own money:</b> $R_E=LR-(L-1)\,i$.</p></li></ol>
<div class="thm"><p><b>Result.</b> $$R_E=R+(L-1)(R-i)$$ Each borrowed euro earns the return and costs the interest rate. Leverage helps exactly when $R>i$.</p></div>
<p>With $L=3$ and $i=5\%$, a rise of 10% becomes $10+2\times5=20\%$. A fall of 10% becomes $-10-2\times15=-40\%$. The mean and the volatility are both multiplied, so leverage adds no skill. It only changes the size of the bet. What the right size is will be answered by {{kelly-criterion}}.</p>

<h3>When the broker ends the trade: the margin call</h3>
<p>With $L=3$ a fall of a third would take everything you have, and any further fall would eat into the broker’s loan. The broker does not wait for that. The <b>initial margin</b> is the least share of the purchase that must be your own. In the United States, Regulation T sets it at 50% for shares, so the leverage on the day of purchase is at most 2. After that, your own money must stay above a fraction $m$ of the position, the <b>maintenance margin</b>. FINRA’s Rule 4210 asks for at least 25% on long positions and, for most shares, 30% on short ones. Brokers may ask for more, and often do.</p>
<p>If you fall below, the broker makes a <b>margin call</b>: pay in or be sold out. At what price does it come?</p>
<ol class="steps">
<li><p><b>Count.</b> Long $n$ shares bought at $P_0$ with leverage $L$. The position was $nP_0$, your own part $nP_0/L$, so the loan is $B=nP_0(1-\frac1L)$. The loan does not change when the price does.</p></li>
<li><p><b>Own money at price $P$:</b> $nP-B$.</p></li>
<li><p><b>The call comes when</b> $nP-B=m\,nP$, that is $nP(1-m)=B$.</p></li>
<li><p><b>Solve,</b> and the number of shares cancels: $P^*=P_0\,\frac{1-1/L}{1-m}$.</p></li></ol>
<p>For a short position you hold your own money and the proceeds, together $nP_0(1+\frac1L)$, and owe shares worth $nP$. Setting $nP_0(1+\frac1L)-nP=m\,nP$ gives the second formula.</p>
<div class="thm"><p><b>Result: the price of the margin call.</b> $$P^*_{\text{long}}=P_0\,\frac{1-1/L}{1-m},\qquad P^*_{\text{short}}=P_0\,\frac{1+1/L}{1+m}$$</p></div>
<div class="eg"><p><b>The default of the chart.</b> You have 10,000 and buy 200 shares at 100, so $L=2$ and the loan is 10,000. With $m=25\%$: $$P^*=100\cdot\frac{0.5}{0.75}=66.67$$ There the shares are worth 13,333, the loan is still 10,000 and your 3,333 are exactly 25%. The share has lost a third, you have lost two thirds.</p>
<p><b>Suppose the price is 60.</b> Shares 12,000, own money 2,000, required 3,000. You can pay in 1,000. Or you can sell: selling shares to repay the loan leaves your own 2,000 unchanged, and 2,000 is 25% of 8,000. So 4,000 worth must go. <b>Repairing by selling takes $1/m$ times as much as repairing with cash,</b> here four times. That is why falling prices force large sales, which push prices down further.</p></div>
<p>How likely is it? If the logarithm of the price is a Brownian motion without drift, the reflection principle of {{random-walk}} says that the chance of touching a level within a year is twice the chance of ending beyond it. With 40% volatility, $\ln0.6667=-0.405$, and with the chart’s drift of 8% the logarithm has drift $0.08-\frac12(0.4)^2=0$ exactly: $$2\,N\Big(\frac{-0.405}{0.40}\Big)=2\,N(-1.014)=31\%$$</p>
<div class="trap"><p><b>Common mistake: “I can wait until it comes back”.</b> With borrowed money the broker decides how long you wait. In the second chart the share ends the year 41% higher, and the leveraged owner was sold out near the low. You need to be right, and also to survive until you are.</p></div>

<h3>Trading only the price: futures and options</h3>
<p>All this time you bought and borrowed the thing itself. Often people want only the movement of its price, or want to be rid of it. For them there are <b>derivatives</b>: contracts whose value is derived from the price of something else, the <b>underlying</b>.</p>
<p><b>Futures.</b> A contract to buy (or sell) a fixed amount of something on a fixed future date at a price agreed today. <em>Both</em> sides are obliged. Nothing is paid for the contract itself. Each side deposits a security, again called margin, of perhaps 5 or 10% of the value of the contract, and the gain or loss of each day is paid in cash that evening. Between the two sides stands a <b>clearing house</b>, which guarantees the payments, so neither has to know or trust the other. A deposit of 8% means a leverage of 12.5: if the price falls by 2% in a day, a quarter of the deposit is gone by the evening.</p>
<p><b>Option.</b> The <em>right</em>, without the obligation, to buy (a <b>call</b>) or sell (a <b>put</b>) at a price agreed today. Since the owner can walk away, the right has to be paid for. That payment is the <b>premium</b>. Pay 5 for the right to buy at 100. If the share ends at 120, the right is worth 20 and you have made 15. If it ends at 90, you do nothing and have lost 5. What the premium should be is the subject of part 6.</p>
<table><tr><th>Position</th><th>What you have</th><th>What you can lose</th></tr>
<tr><td>Share</td><td>a fraction of a company</td><td>the price paid</td></tr>
<tr><td>Bond</td><td>promised payments</td><td>the price paid, in a default</td></tr>
<tr><td>Short sale</td><td>a debt of shares</td><td>any amount</td></tr>
<tr><td>Futures</td><td>an obligation to buy or sell later</td><td>far more than the margin deposited</td></tr>
<tr><td>Bought option</td><td>a right to buy or sell later</td><td>the premium</td></tr></table>

<h3>Who is on the other side</h3>
<p>Every one of these trades needs a second person who wants the opposite. They come for different reasons.</p>
<ul>
<li><b>Investors</b> want to move spending power into the future and accept risk for a higher return.</li>
<li><b>Hedgers</b> want less risk. An airline buys fuel futures. A farmer sells the harvest in spring. They are willing to lose a little on average, as with any insurance.</li>
<li><b>Informed traders</b> believe that they know something about value.</li>
<li><b>Arbitrageurs</b> buy and sell the same thing in two forms when the prices disagree, and thereby make them agree. Much of part 6 consists of their reasoning.</li>
<li><b>Market makers</b> earn the spread and would rather have no opinion at all.</li></ul>
<p>Measured against the market, the results of the two sides add up to zero before costs. If you expect to win, it is worth knowing who is on the other side and why they are content. A hedger who pays for safety is a good answer. “They are less clever than I am” is a poor one.</p>
<p>This also explains why prices look so random. If it were widely known that a share will be worth 110 tomorrow, people would buy until it cost nearly 110 today. What is known is already in the price, and only news moves it. News is by definition unpredictable. That is the economic reason for the {{martingales|fair game}} of part 4, up to the small average reward for bearing risk.</p>

<h3>Back to the factory</h3>
<p>The company got its 50 million once, by selling pieces of itself or promises to pay. You can leave next week because a second market lets someone else take your place, at the cost of the spread: 4 basis points in our example. What you earn is the change of the price plus what was paid out, 7% in our example. Borrowing multiplies that result and lets the broker end the trade, with leverage 2 at a price of 66.67. And the price itself is only the last agreement between two people who wanted opposite things.</p>`,
ex:[
[String.raw`<p>You buy 300 shares at an ask of 20.05, hold them for a year, receive a dividend of 0.60 per share and sell at a bid of 21.35. The mid price moved from 20.00 to 21.40. What is your return, and how much of it did the spread cost?</p>`,
 String.raw`<p>What counts is what you paid and what you got: $$R=\frac{21.35+0.60}{20.05}-1=9.48\%$$ The number of shares cancels.</p><p>At mid prices the return would have been $\frac{21.40+0.60}{20.00}-1=10.00\%$. The spread cost 0.52 points, half on the way in and half on the way out.</p><p>For one trade a year that is bearable. A strategy that turns over its shares every week pays it about fifty times, which would be some 27 points a year. The same spread is a detail for one trader and a death sentence for another.</p>`],
[String.raw`<p>You short 100 shares at 50 with 2,500 of your own money, so $L=2$. The maintenance margin is 30%. (a) At what price does the margin call come? (b) How much have you lost by then, as a share of your money? (c) Compare with a long position of the same leverage and margin.</p>`,
 String.raw`<p>(a) $P^*=50\cdot\frac{1+1/2}{1.3}=57.69$. Check: the account holds $5{,}000+2{,}500=7{,}500$, the shares owed cost $5{,}769$, so $1{,}731$ are left, which is 30% of 5,769.</p><p>(b) The loss is $769$, or 31% of 2,500. The share rose by only 15.4%.</p><p>(c) Long: $P^*=50\cdot\frac{0.5}{0.7}=35.71$, a fall of 28.6%. The short seller is called after about half the move. The reason is that a losing short position <em>grows</em>, so the required margin grows while the money shrinks. A losing long position shrinks, and the requirement with it.</p>`],
[String.raw`<p>A fund promises twice the <em>daily</em> return of an index. The index rises by 10% on the first day and falls by 10% on the second. (a) What happens to the index, to the fund, and to someone who borrowed once and held 2 times the index without adjusting? Ignore interest. (b) Why do they differ?</p>`,
 String.raw`<p>(a) Index: $1.1\times0.9=0.99$, minus 1%. The fund: $1.2\times0.8=0.96$, minus 4%. The person who borrowed once: $1+2(0.99-1)=0.98$, minus 2%.</p><p>(b) After the first day the fund has 1.2 of its own and must hold 2.4 to keep twice the leverage, so it buys more after the rise. Before the fall it is therefore larger. After a fall it has to sell. Buying high and selling low is built into the rule.</p><p>In general two opposite days of size $x$ multiply a fund with leverage $L$ by $1-L^2x^2$, while the index gets $1-x^2$. The loss grows with the <em>square</em> of the leverage. This is the volatility drag of {{geometric-brownian-motion}}, $\frac12L^2\sigma^2$ per year. A leveraged fund on an index that ends the year unchanged has lost money.</p>`],
[String.raw`<p>An index contains two companies, X with a market value of 90 and Y with 10. X splits its shares 2-for-1, and Y pays out a dividend of 1 in total. Prices react fairly and nothing else happens. What do a value-weighted price index, a value-weighted total return index and a naive price-weighted average do?</p>`,
 String.raw`<p><b>Value-weighted price index.</b> The split changes nothing, since twice as many shares at half the price are worth the same 90. Y falls to 9 because 1 has left the company. The index goes from 100 to 99, that is $-1\%$.</p><p><b>Total return index.</b> The dividend is counted as reinvested: $99+1=100$, a return of 0. This is right, because no owner became richer or poorer.</p><p><b>Price-weighted average.</b> It halves the contribution of X and appears to crash. In practice such an index uses a divisor that is adjusted on the day of the split, so that the number does not jump. The adjustment has a side effect: from then on X has only half its former weight, for no economic reason.</p><p>If your benchmark is a price index and your strategy collects dividends, you will look better than you are every single year.</p>`],
[String.raw`<p><b>Harder.</b> A share follows a geometric Brownian motion with volatility 40% whose logarithm has no drift. You buy with leverage $L$ and maintenance margin 25%. (a) Write the chance of a margin call within a year as a function of $L$ and compute it for $L=1.5$, $2$ and $3$. (b) Which leverage keeps this chance at 5%? (c) What does the answer leave out?</p>`,
 String.raw`<p>(a) The call comes at the fraction $c=\frac{1-1/L}{0.75}$ of the starting price. By the reflection principle the chance of touching the log level $\ln c<0$ within one year is $2N\big(\frac{\ln c}{0.4}\big)$.</p><p>$L=1.5$: $c=0.4444$, $\ln c=-0.811$, chance $2N(-2.027)=4.3\%$. $L=2$: $c=0.6667$, chance $31.1\%$. $L=3$: $c=0.8889$, $\ln c=-0.118$, chance $2N(-0.294)=76.8\%$.</p><p>(b) $2N(z)=0.05$ gives $z=-1.96$, so $\ln c=-0.784$ and $c=0.4566$. Then $1-\frac1L=0.75\times0.4566=0.3425$ and $L=1.52$. The leverage that felt modest, 2, has six times that risk.</p><p>(c) Several things, all in the wrong direction. Prices jump, so the sale happens below the level. Volatility is not constant, and it rises exactly when prices fall. The interest on the loan slowly lifts the critical price. And the broker may raise $m$. A cautious trader treats the computed probability as a lower limit.</p>`]],
f:[['Return with a dividend',String.raw`R=\frac{P_1+D}{P_0}-1`,'$P_0$ price paid, $P_1$ price at the end, $D$ dividends received in between.'],
 ['Return with leverage',String.raw`R_E=R+(L-1)(R-i)`,'$L$ position divided by own money, $R$ return of the instrument, $i$ interest rate on the loan.'],
 ['Margin call price',String.raw`P^*_{\text{long}}=P_0\,\frac{1-1/L}{1-m},\qquad P^*_{\text{short}}=P_0\,\frac{1+1/L}{1+m}`,'$m$ is the maintenance margin. Interest and fees are left out.'],
 ['Adjusted price',String.raw`P^{adj}=P\Big(1-\frac{D}{P_0}\Big)`,'Applied to every price before the ex-dividend date. $P_0$ is the last close before it. For a split of 1 into $k$ divide by $k$.']],
read:[['harris','The chapters on who trades and why, and on order types','The clearest description of the people behind the prices.'],['hull','Chapter 1, Introduction, and the chapter on futures markets','How futures margins work day by day.'],['finra4210','','The margin rule itself. Dry, exact and the final word for American accounts.'],['davolio','','What it costs to borrow a share, and which ones are hard to find.']]});

Q.theory('valuing-a-share',{needs:['sums-and-limits','markets-and-instruments','time-value'],
body:String.raw`
<h3>The question</h3>
<p>A company will earn 5 per share next year. Its share costs 100. Is that cheap? Another company also earns 5 and costs 50. Is it cheaper? You cannot say, because neither number tells you what happens after next year.</p>
<p>A bond names its payments. A share is a claim on payments that are uncertain and have no end. The principle stays the same: value the cash you will receive, in today’s money. What changes is how much we have to assume, so the assumptions deserve as much care as the formula.</p>

<h3>Which cash? All the dividends there will ever be</h3>
<p>Buy a share for $P_0$, receive the dividend $D_1$ after a year and sell for $P_1$. If you want a return $r$ for the risk you take, you will pay</p>
$$P_0=\frac{D_1+P_1}{1+r}$$
<p>This seems to need a forecast of the price. It does not, once you ask what the next buyer will pay.</p>
<ol class="steps">
<li><p><b>Apply the same rule to the next buyer:</b> $P_1=\frac{D_2+P_2}{1+r}$. Insert it: $P_0=\frac{D_1}{1+r}+\frac{D_2+P_2}{(1+r)^2}$.</p></li>
<li><p><b>Repeat $n$ times:</b> $$P_0=\sum_{t=1}^n\frac{D_t}{(1+r)^t}+\frac{P_n}{(1+r)^n}$$</p></li>
<li><p><b>Let $n$ grow.</b> As long as the price does not grow for ever at the rate $r$ or faster, the last term goes to zero. A price that did so would be supported by nothing but the hope of a higher price. That is the definition of a bubble.</p></li></ol>
<div class="thm"><p><b>Result.</b> The value of a share is the present value of all its future dividends: $$P_0=\sum_{t=1}^\infty\frac{D_t}{(1+r)^t}$$ It does not matter whether you intend to hold it for a week or for ever.</p></div>
<p>The rate $r$ is the <b>cost of equity</b>, the return investors could expect elsewhere for the same risk. {{capm-beta}} is one way to estimate it. Here we take it as given.</p>
<p>Many companies pay no dividend. Then look at the cash that <em>could</em> be paid. <b>Free cash flow</b> is what is left of the profit after the investments needed for growth. Miller and Modigliani (1961) showed that it makes no difference to the value whether this cash is paid out, used to buy back shares or kept in the bank at a fair rate. A euro kept and invested at $r$ becomes $1+r$ next year, which is worth 1 today. So we value free cash flow per share and call it $c_t$.</p>

<h3>Cash that grows for ever: Gordon’s formula</h3>
<p>Nobody can write down an endless list of forecasts. The simplest way out is a rule for the whole list. Suppose the cash next year is $c_1$ and grows by $g$ every year, with $g<r$.</p>
<ol class="steps">
<li><p><b>Write the sum:</b> $P_0=\frac{c_1}{1+r}+\frac{c_1(1+g)}{(1+r)^2}+\frac{c_1(1+g)^2}{(1+r)^3}+\cdots$</p></li>
<li><p><b>Recognise a geometric series.</b> The first term is $\frac{c_1}{1+r}$ and each term is the one before times $x=\frac{1+g}{1+r}$, which is below 1 because $g<r$. From {{sums-and-limits}} the sum is first term divided by $1-x$.</p></li>
<li><p><b>Simplify:</b> $1-x=\frac{r-g}{1+r}$, and the factors $1+r$ cancel.</p></li></ol>
<div class="thm"><p><b>Result (Gordon and Shapiro, 1956).</b> $$P_0=\frac{c_1}{r-g}$$</p></div>
<p>Try it on our company, with $r=9\%$. If it pays out all of its 5 and never grows, a share is worth $5/0.09=55.6$. If it pays out all of its 5 and still grows by 3% a year, the share is worth $5/0.06=83.3$.</p>
<p>Turn it round and it says $r=\frac{c_1}{P_0}+g$. <b>The return of a share is its cash yield plus its growth.</b> A yield of 3% and growth of 4% make 7%. In this world of constant growth the price itself grows by $g$, so the two parts are the dividend and the capital gain.</p>
<p>The formula also shows the danger. The denominator is a difference of two uncertain numbers, here 6 points. If $g$ is really 4%, it is 5 points and the value rises by 20%. In relative terms the price changes by about $\frac1{r-g}$ times the error: here 16.7 times.</p>

<h3>Growth has a price</h3>
<p>The step from 55.6 to 83.3 was too easy. Where does growth come from? A company that pays out everything stays as it is. To grow, it must keep some earnings and invest them. Let $E$ be earnings per share, $b$ the fraction reinvested and $q$ the <b>return on new capital</b>, the extra yearly earnings per euro invested.</p>
<ol class="steps">
<li><p><b>Investment this year:</b> $bE$. It raises next year’s earnings by $q\,bE$.</p></li>
<li><p><b>So growth is</b> $g=\frac{q\,bE}E=qb$, and the fraction needed for growth $g$ is $b=\frac gq$.</p></li>
<li><p><b>The free cash flow is</b> $c=E(1-b)=E\big(1-\frac gq\big)$.</p></li>
<li><p><b>Insert into Gordon’s formula</b> and divide by next year’s earnings $E_1$.</p></li></ol>
<div class="thm"><p><b>Result: what a price-earnings ratio is made of.</b> $$\frac{P_0}{E_1}=\frac{1-g/q}{r-g}$$</p></div>
<p>The <b>price-earnings ratio</b> (P/E) is the price divided by yearly earnings per share. If new capital earns 12%, growth of 3% uses up a quarter of the earnings, and our share is worth $3.75/0.06=62.5$, a P/E of 12.5. The 83.3 had left out the bill. Now set $q=r$ and look what happens: $$\frac{1-g/r}{r-g}=\frac{(r-g)/r}{r-g}=\frac1r$$ The growth rate has vanished. <b>If new capital earns exactly what investors demand, growth is worth nothing.</b> The company invests a euro and creates a euro of value. Growth adds value only if $q>r$, and it destroys value if $q<r$, however impressive the sales figures look.</p>
<table><tr><th>P/E at $r=9\%$</th><th>$q=6\%$</th><th>$q=9\%$</th><th>$q=12\%$</th><th>$q=20\%$</th></tr>
<tr><td>$g=0$</td><td>11.1</td><td>11.1</td><td>11.1</td><td>11.1</td></tr>
<tr><td>$g=3\%$</td><td>8.3</td><td>11.1</td><td>12.5</td><td>14.2</td></tr>
<tr><td>$g=5\%$</td><td>4.2</td><td>11.1</td><td>14.6</td><td>18.8</td></tr></table>
<p>So a P/E of 19 and one of 11 can both be fair. A low P/E is often the correct price of a business with poor returns on capital.</p>

<h3>Fast growth ends: the two-stage value</h3>
<p>Gordon’s formula needs one growth rate for all time, and a young company does not have one. It may grow at 12% now, but at 12% for ever it would swallow the economy. The usual remedy is a detailed forecast for $n$ years, then Gordon’s formula from there on. The value at the end of year $n$ of everything later is the <b>terminal value</b>:</p>
$$TV_n=\frac{c_{n+1}}{r-h}=\frac{E_{n+1}(1-h/z)}{r-h}$$
<p>where $h$ is the growth for ever and $z$ the return on new capital in that later world. The whole method is called a <b>discounted cash flow</b> valuation, DCF.</p>
<div class="eg"><p><b>The company of the chart.</b> Earnings 5 next year, growth 12% for five years on new capital that earns 20%, so 60% of earnings are reinvested. Then growth 3% at a return of 12%, so 25% are reinvested. Discount rate 9%.</p>
<table><tr><th>Year</th><th>Earnings</th><th>Cash per share</th><th>Discount factor</th><th>Value today</th></tr>
<tr><td>1</td><td>5.000</td><td>2.000</td><td>0.9174</td><td>1.835</td></tr>
<tr><td>2</td><td>5.600</td><td>2.240</td><td>0.8417</td><td>1.885</td></tr>
<tr><td>3</td><td>6.272</td><td>2.509</td><td>0.7722</td><td>1.937</td></tr>
<tr><td>4</td><td>7.025</td><td>2.810</td><td>0.7084</td><td>1.991</td></tr>
<tr><td>5</td><td>7.868</td><td>3.147</td><td>0.6499</td><td>2.045</td></tr>
<tr><td>Sum</td><td></td><td></td><td></td><td>9.69</td></tr></table>
<p>Year 6: earnings $7.868\times1.12=8.812$, cash $8.812\times0.75=6.609$. Terminal value at the end of year 5: $\frac{6.609}{0.09-0.03}=110.15$. In today’s money: $110.15\times0.6499=71.59$.</p>
<p>Value: $9.69+71.59=81.28$, a P/E of 16.3. The terminal value makes up <b>88%</b> of it.</p></div>

<h3>Why the terminal value dominates</h3>
<p>If 88% of a value comes from the years after the forecast, that looks like a defect of the method. It is a property of shares. A growing company pays out little now and much later. Even with constant growth the share of the value lying beyond year $n$ is $\big(\frac{1+g}{1+r}\big)^n$: for $g=3\%$ and $r=9\%$ that is 75% after five years and 57% after ten. A share is a very long promise, and a five-year forecast looks at its first few pages.</p>
<p>The practical consequence is that the care spent on next quarter’s sales is mostly misplaced. The value is decided by four numbers: how long high growth lasts, what new capital earns afterwards, $r$ and $h$.</p>
<table><tr><th>Value of the share</th><th>$h=2\%$</th><th>$h=3\%$</th><th>$h=4\%$</th></tr>
<tr><td>$r=8\%$</td><td>93.3</td><td>99.9</td><td>109.9</td></tr>
<tr><td>$r=9\%$</td><td>77.9</td><td>81.3</td><td>86.1</td></tr>
<tr><td>$r=10\%$</td><td>66.4</td><td>68.0</td><td>70.2</td></tr></table>
<p>All nine cells use the same five-year forecast. They range from 66 to 110, and an honest person could defend any of them. Always publish the table together with the number. Notice that $h$ matters less than Gordon’s formula alone suggests, because faster growth now has to be paid for with reinvestment. A model that raises $h$ and leaves the reinvestment unchanged gives growth away for free.</p>

<h3>Reverse DCF: what does the price assume?</h3>
<p>If honest inputs give anything from 66 to 110, a single number cannot tell you whether 100 is cheap. So turn the question round. The price is known. Fix the inputs you are fairly sure of and solve for the one you are not.</p>
<div class="eg"><p><b>The share costs 100.</b> With all other inputs unchanged, which growth in the first five years gives a value of 100? At 15% the value is 88.1, at 20% it is 101.1. Halving the interval a few times gives 19.6%. So the buyer at 100 is betting that earnings will be $1.196^5=2.45$ times as high in five years, against 1.76 times at 12%.</p></div>
<p>This is a better question. “Is it worth 81 or 100?” invites false precision. “How many companies of this size have grown by almost 20% a year for five years?” can be answered with data. If the answer is one in twenty, you know what the price needs.</p>

<h3>What the model cannot do</h3>
<ul>
<li><b>Uncertain inputs do not average out.</b> The value is a curve in $g$, bent upwards, so the value at the average growth is lower than the average of the values. In exercise 5 the two are 16.67 and 18.75.</li>
<li><b>One rate for all years</b> is a convenience. {{yield-curve}} shows that even safe money has different rates for different years.</li>
<li><b>Debt.</b> We valued the cash to shareholders. Analysts often value the whole firm first, with the cash available to lenders and owners together. They discount it at the <b>average cost of capital</b>, the returns that owners and lenders demand, weighted by what each side has put in. Then they subtract the debt. That last step is forgotten most often, as exercise 2 shows.</li>
<li><b>Choices.</b> A company can stop a failing project or expand a good one. Such rights are options and are worth more than the average path says.</li>
<li><b>The market may disagree for years.</b> Shiller (1981) compared share prices with the dividends that actually followed and found that prices moved far more than changes in dividends could justify. Whether this shows irrational markets or a changing $r$ is still argued about. In both cases a gap between price and value can grow before it closes.</li></ul>
<div class="trap"><p><b>Common mistake: growth for ever above the economy.</b> If $h$ is 6% and the economy grows by 4%, the company is eventually larger than the economy it is part of. Keep $h$ at or below the long-run growth of the economy in the same money, with or without inflation in both.</p></div>
<div class="trap"><p><b>Common mistake: an exit multiple instead of a terminal value.</b> “We sell at 25 times earnings in year five” sounds modest and hides the same assumptions. Exercise 4 digs them out.</p></div>
<div class="trap"><p><b>Common mistake: working backwards from the answer.</b> A model with six free inputs can produce any value. If the discount rate was chosen after seeing the result, the result contains no information.</p></div>

<h3>Back to the two shares</h3>
<p>Both companies earn 5. At $r=9\%$ these earnings alone, without any growth, are worth 55.6. A price of 50 is below that, so its buyers expect the earnings to fall or demand more than 9%. A price of 100 is far above it. The difference pays for growth, and only for growth that earns more than it costs: about 19.6% a year for five years on capital that earns 20%. Which share is cheap depends on whether you believe less or more than its price does.</p>`,
ex:[
[String.raw`<p>A utility will pay a dividend of 2.00 next year, growing by 4% a year for ever. (a) What is a share worth at $r=9\%$? (b) It trades at 50. Which return does a buyer at that price receive if the dividend forecast is right?</p>`,
 String.raw`<p>(a) $P_0=\frac{2}{0.09-0.04}=40$.</p><p>(b) Turn the formula round: $r=\frac{2}{50}+0.04=8\%$. Nobody has to be wrong here. A buyer at 50 accepts 8% a year, a buyer who insists on 9% waits for 40.</p><p>One point of required return is worth a fifth of the price. That is why share prices react so strongly when interest rates move, even if no company has any news.</p>`],
[String.raw`<p>An analyst values a whole firm. Free cash flow to all providers of capital: 60 million next year, growing by 3%, average cost of capital 8%. The firm has debt of 300 million, cash of 100 million and 50 million shares. What is a share worth? How much does it change, in percent, if the value of the firm is 10% lower?</p>`,
 String.raw`<p>Firm: $\frac{60}{0.08-0.03}=1{,}200$ million. The lenders come first, so the shareholders own $1{,}200-300+100=1{,}000$ million, or $20$ per share.</p><p>If the firm is worth 10% less, 1,080, then the shareholders have 880 million, or 17.60 per share: 12% less. The debt does not shrink with the firm, so the owners bear the whole change. This is the leverage formula of {{markets-and-instruments}}: position 1,200, own money 1,000 and a factor of 1.2.</p><p>Forgetting the step from firm to shareholders is the most common gross error in practice. For a firm with debt of 900 million it would turn a value of 8 into a value of 24.</p>`],
[String.raw`<p>Two companies earn 1 per share next year, and investors want 10%. Company A grows by 8% a year for ten years with a return on new capital of 10%. Company B grows by 4% a year for ten years with a return on new capital of 40%. After that neither grows and both pay out everything. Which share is worth more? Guess first.</p>`,
 String.raw`<p><b>Company A</b> earns on new capital exactly what investors demand, so its growth creates nothing. Its value is $\frac{1}{0.10}=10$. You can check it: it pays out only $1-0.8=0.2$ of earnings for ten years, worth 1.68 today, and then earnings of $1.08^{10}=2.159$ for ever, worth $\frac{21.59}{1.1^{10}}=8.32$ today. Together 10.00.</p><p><b>Company B</b> reinvests $\frac{4}{40}=10\%$ and pays out 0.9. The first ten years are worth $0.9\cdot\frac{1-(1.04/1.10)^{10}}{0.06}=6.44$. Then earnings of $1.04^{10}=1.480$ for ever: $\frac{14.80}{1.1^{10}}=5.71$. Together 12.15.</p><p>The slow company is worth 21% more. After ten years A earns 46% more than B, and A has spent far more than that advantage was worth. Growth tells you little until you know its price.</p>`],
[String.raw`<p>A model for a company with $r=9\%$ ends in year five with the sentence “terminal value: 25 times the earnings of the following year”. New capital is assumed to earn 12%. Which growth for ever has the author assumed without saying so?</p>`,
 String.raw`<p>The multiple must equal the formula: $$\frac{1-h/0.12}{0.09-h}=25$$ Multiply out: $1-8.333h=2.25-25h$, so $16.667h=1.25$ and $h=7.5\%$.</p><p>That is growth of 7.5% a year for ever, about twice what whole economies manage in the long run. At $h=3\%$ the fair multiple is $\frac{0.75}{0.06}=12.5$, half of it.</p><p>The author may have copied 25 from what similar companies cost today. Then the valuation is no longer independent of the market: it says that the share is fairly priced if its neighbours are. Always translate a multiple into growth before you use it.</p>`],
[String.raw`<p><b>Harder.</b> A company will pay 1 next year. You are sure of $r=9\%$ but not of the growth for ever: it is 1% or 5%, equally likely, and will be revealed soon after you buy. (a) Compare the average of the two values with the value at the average growth. (b) Explain the result. (c) What happens to the share price when the growth is revealed, and what does this say about shares of young companies?</p>`,
 String.raw`<p>(a) At 1% the value is $\frac1{0.08}=12.5$, at 5% it is $\frac1{0.04}=25$. The average is $18.75$. At the average growth of 3% the value is $\frac1{0.06}=16.67$. The uncertain company is worth 12.5% <em>more</em>.</p><p>(b) $\frac1{r-g}$ bends upwards as a function of $g$, so by Jensen’s inequality ({{random-variables}}) its average is above the value at the average. In plain words: bad growth costs you 4.2, good growth brings 8.3. The mistake “insert the average forecast” undervalues such a company.</p><p>(c) The price jumps from 18.75 to 12.5 or 25, a move of 33% down or up, although the dividend of next year has not changed at all. For young companies the uncertainty about long-run growth is large. The same argument explains two things at once: why they look expensive compared with a careful central forecast, and why they are so volatile. A high price alone is therefore no proof of a bubble. It is no proof of good prospects either.</p>`]],
f:[['Dividend discount model',String.raw`P_0=\sum_{t=1}^{\infty}\frac{D_t}{(1+r)^t}`,'$D_t$ dividend, or free cash flow per share, in year $t$. $r$ is the return investors demand.'],
 ['Gordon’s formula',String.raw`P_0=\frac{c_1}{r-g}\quad\Longleftrightarrow\quad r=\frac{c_1}{P_0}+g`,'Cash $c_1$ next year, growing by $g<r$ for ever.'],
 ['Growth and reinvestment',String.raw`g=q\,b`,'$b$ is the fraction of earnings reinvested, $q$ the return on new capital.'],
 ['Price-earnings ratio',String.raw`\frac{P_0}{E_1}=\frac{1-g/q}{r-g}`,'Equal to $1/r$ whenever $q=r$: growth is then worth nothing.'],
 ['Two-stage value',String.raw`P_0=\sum_{t=1}^{n}\frac{c_t}{(1+r)^t}+\frac{1}{(1+r)^n}\cdot\frac{E_{n+1}(1-h/z)}{r-h}`,'$h$ growth for ever after year $n$, $z$ the return on new capital after year $n$.']],
read:[['damodaran','Chapters 12 to 14, on terminal value, dividend discount models and free cash flow to equity, and chapter 18 on earnings multiples','The standard practical text. Chapter 12 is the antidote to careless terminal values.'],['gordon','','The original paper. The formula is used to find the required rate of profit.'],['millermodigliani','','Why dividends, buybacks and retained cash are worth the same, and where growth really comes from.'],['shiller','','The evidence that prices move more than dividends can explain.']]});
