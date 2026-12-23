/* Quiz: Markets, rates and value. Three questions per chapter: idea, use, limit. o[0] is the right answer, the page shuffles. */
(function(){'use strict';const R=String.raw;

Q.quiz('markets-and-instruments',[
{k:'idea',q:R`Two people buy the same share. One pays with own cash. The other uses leverage 2 with a maintenance margin of 30% and has no further money. The share falls by 40% and then returns to its old price. Where do they stand?`,
o:[R`The first is even, the second was sold out with a loss`,R`Both are even, since the price is back at its start`,R`The first is even, the second has lost only the interest`,R`The first is even, the second has gained from the recovery`],
why:R`<p>With leverage 2 and a margin of 30% the call comes at $\frac{1-1/2}{1-0.3}=71\%$ of the starting price, a fall of 29%. The share fell by 40%, so the broker closed the position on the way down and the recovery came too late. With borrowed money, being right in the end is not enough.</p>`},
{k:'use',q:R`You buy a share with leverage 3, so two thirds of the position are borrowed. The share returns 8% in a year and the loan costs 5%. What is the return on your own money?`,
o:[R`14%`,R`24%`,R`19%`,R`9%`],
why:R`<p>Each borrowed dollar earns 8% and costs 5%, and there are two of them per own dollar: $8\%+2\,(8\%-5\%)=14\%$. The answer 24% forgets the interest. The answer 19% charges interest on one borrowed dollar instead of two. The answer 9% charges interest on your own money as well.</p>`,calc:'8+(3-1)*(8-5)'},
{k:'limit',q:R`You buy shares with leverage 4. The broker closes the position when the margin falls below the required level. Can you lose more than your own money?`,
o:[R`Yes, if the price jumps past that level overnight`,R`Yes, but only if the interest rate rises sharply`,R`No, since the broker sells before that can happen`,R`No, since the price of a share cannot be negative`],
why:R`<p>With leverage 4 your own money covers a fall of 25%. The broker sells at the first price available. If the share opens 35% lower, that price is already past your own money, and you owe the rest. The rule works only when prices move without gaps. A share at zero would cost four times your money.</p>`}]);

Q.quiz('time-value',[
{k:'idea',q:R`You are promised 100 in one year and another 100 in 20 years. The interest rate rises for all horizons. Which present value falls by the larger percentage?`,
o:[R`The later one, since it is discounted twenty times`,R`The earlier one, since the new rate hits it first`,R`Both fall equally, since both payments are 100`,R`Neither falls, since both payments are fixed`],
why:R`<p>The present value is $100/(1+r)^t$. A higher rate enters once for the payment in one year and twenty times for the payment in 20 years, so distant payments react much more strongly. The promised amounts do not change, but their value in today's money does.</p>`},
{k:'use',q:R`A deal costs 500 today and pays 330 in one year and 363 in two years. The interest rate is 10% a year. What is the net present value?`,
o:[R`100`,R`193`,R`130`,R`600`],
why:R`<p>The two payments are worth $330/1.1=300$ and $363/1.21=300$ today, so the net present value is $600-500=100$. The answer 193 adds the payments without discounting. The answer 130 discounts both for one year only. The answer 600 forgets the price of the deal.</p>`,calc:'330/1.1+363/1.1**2-500'},
{k:'limit',q:R`Project A turns 100 into 140 in one year. Project B turns 10,000 into 11,500 in one year. You can do only one of them, once, and money costs you 8% a year. Which one adds more value?`,
o:[R`B, since its net present value is larger`,R`A, since its internal rate of return is larger`,R`A, since it needs less money at the start`,R`Both the same, since both earn more than 8%`],
why:R`<p>The net present values are $140/1.08-100\approx30$ and $11{,}500/1.08-10{,}000\approx648$. Project A has the higher internal rate, 40% against 15%, but on a tiny amount that cannot be repeated. A rate says nothing about size. The value added in money is what counts here.</p>`}]);

Q.quiz('valuing-a-share',[
{k:'idea',q:R`Investors require 10% from a company, and its new projects also earn exactly 10%. It decides to keep more of its profit and to grow faster. What happens to the value of its share?`,
o:[R`It stays the same, since growth only earns its cost`,R`It rises, since future profits will be larger`,R`It falls, since the next dividends will be smaller`,R`It rises, since the growth rate enters the formula`],
why:R`<p>Every dollar kept lowers today's dividend by one dollar and creates future dividends with a present value of one dollar. The two effects cancel, and the price-earnings ratio stays at $1/r$. Growth adds value only if new capital earns more than investors require. Larger profits alone do not show that.</p>`},
{k:'use',q:R`The profit of a company grows by 4% a year for ever. New capital earns 16%, and investors require 9%. What is the fair ratio of price to next year's earnings?`,
o:[R`15`,R`20`,R`11.1`,R`5`],
why:R`<p>To grow by 4% with a return of 16% the company must reinvest $4/16=25\%$ of its profit, so 75% is paid out. The ratio is $0.75/(0.09-0.04)=15$. The answer 20 treats all profit as cash for shareholders. The answer 11.1 is $1/r$, the ratio without valuable growth.</p>`,calc:'(1-0.04/0.16)/(0.09-0.04)'},
{k:'limit',q:R`An analyst values a company with a discount rate of 9% and a growth of 7% for ever. The economy grows by 4% a year in the same money. The formula gives a finite value. What is the objection?`,
o:[R`The company would one day be larger than the economy`,R`The formula can only be used when the growth is zero`,R`The discount rate must equal the growth of the economy`,R`The formula needs a growth rate above the discount rate`],
why:R`<p>Gordon's formula only needs growth below the discount rate, so it gives a number without complaint. But something that grows by 7% for ever inside an economy that grows by 4% ends up larger than the whole. A small denominator also inflates the value: here it is 2%, with 4% growth it would be 5%.</p>`}]);

Q.quiz('duration-convexity',[
{k:'idea',q:R`You own an ordinary fixed-coupon bond. Compare two cases: all yields rise by 2 percentage points, or all yields fall by 2 percentage points. Which price change is larger?`,
o:[R`The gain, since the price curve bends in your favour`,R`The loss, since long bonds react faster to a rise`,R`Neither, since duration is the same in both directions`,R`The loss, since the coupons are worth less after a rise`],
why:R`<p>The price as a function of the yield is a curve that bends upwards, so it lies above its tangent on both sides. A fall in yields gains more than duration says, and a rise loses less. Duration alone is a straight line and would predict equal changes. The difference is convexity.</p>`},
{k:'use',q:R`A bond has a modified duration of 6 and a convexity of 50. Its yield rises by 2 percentage points. By how much does the price fall, using both numbers?`,
o:[R`By 11%`,R`By 12%`,R`By 13%`,R`By 10%`],
why:R`<p>Duration gives $-6\times2\%=-12\%$. Convexity adds $\frac12\cdot50\cdot0.02^2=+1\%$, so the price falls by $11\%$. The answer 12% stops after duration. The answer 13% subtracts the convexity term, although it always helps the owner. The answer 10% forgets the one half.</p>`,calc:'100*(6*0.02-0.5*50*0.02**2)'},
{k:'limit',q:R`You hedge a 20-year bond by selling 3-year bonds with the same total sensitivity to a yield change of one basis point (DV01). In which case can this hedge lose a lot of money?`,
o:[R`When the 3-year and 20-year yields move differently`,R`When all yields rise together by a small amount`,R`When all yields fall together by a small amount`,R`When the two bonds have different market prices`],
why:R`<p>Equal DV01 protects against a small move that is the same for all maturities, up or down. If the 3-year yield falls and the 20-year yield stays, you lose on the bonds you sold and gain nothing on the bond you own. Different prices are no problem, because DV01 already takes the amounts into account.</p>`}]);

Q.quiz('yield-curve',[
{k:'idea',q:R`The curve of zero rates rises up to a maturity of eight years and falls after that. Where does the instantaneous forward rate at eight years lie, compared with the eight-year zero rate?`,
o:[R`At the same height, since the average stops rising there`,R`Above it, since forward rates always lie above yields`,R`Below it, since yields are going to fall afterwards`,R`Above it, since the curve has been rising until then`],
why:R`<p>The zero rate is the average of all forward rates before it. An average rises while the new values lie above it and falls while they lie below. At the peak it does neither, so the forward rate must equal it. The formula $f=y+\tau y'$ says the same, because $y'=0$ at a peak.</p>`},
{k:'use',q:R`At a maturity of 10 years the zero rate is 4% (continuous compounding), and the curve rises there by 0.1 percentage points per year of maturity. What is the instantaneous forward rate at 10 years?`,
o:[R`5.0%`,R`4.1%`,R`4.0%`,R`3.0%`],
why:R`<p>The forward rate is $f=y+\tau\,y'=4\%+10\times0.1\%=5\%$. The slope counts ten times, because the new rate has to lift an average over ten years. The answer 4.1% adds the slope only once, and 3% has the wrong sign: on a rising curve the forward lies above the yield.</p>`,calc:'4+10*0.1'},
{k:'limit',q:R`The yield curve has just inverted. A newspaper writes that a recession will therefore begin within twelve months. What is the best objection?`,
o:[R`The evidence rests on few cases, and the delay varied`,R`An inverted curve means that short rates will soon rise`,R`The curve reflects only risk premia, no expectations`,R`Inversions have come after recessions, never before`],
why:R`<p>Inversions have often come before recessions, but there have been few recessions, and the delay ranged from months to well over a year. The slope also contains a risk premium that has nothing to do with a forecast. An inverted curve is a reason to look closer. It is neither a date nor a guarantee.</p>`}]);

Q.quiz('forward-rates',[
{k:'idea',q:R`A company will need a loan in one year, for one year. It wants to fix the interest rate today, using only ordinary loans and deposits at today's rates. What should it do now?`,
o:[R`Borrow for two years and deposit the money for one year`,R`Deposit money for two years and borrow it for one year`,R`Borrow for one year and renew the loan after that year`,R`Borrow for one year and deposit the money for one year`],
why:R`<p>Borrowing for two years and lending for one leaves nothing today, brings cash in one year and requires repayment in two years. That is a loan for the second year, with a rate known today. The reverse trade fixes the rate for a lender. Renewing a one-year loan leaves exactly the risk the company wants to avoid.</p>`},
{k:'use',q:R`You pay 3% fixed in a swap on 10 million dollars. The discount factors of the remaining yearly payments add up to 4.0. A new swap with the same dates now has a fixed rate of 3.5%. What is your swap worth?`,
o:[R`$200{,}000$ dollars`,R`$50{,}000$ dollars`,R`$1{,}400{,}000$ dollars`,R`$-200{,}000$ dollars`],
why:R`<p>You pay 0.5 percentage points less than the market on every payment. The value is $4.0\times0.005\times10$ million, or 200,000 dollars, in your favour. The answer 50,000 counts a single year. The negative answer is the value for the other side, which receives the old and lower rate.</p>`,calc:'4*(0.035-0.03)*10e6'},
{k:'limit',q:R`You enter a fair swap in which you pay fixed. The forward curve has priced in a rise of 1 percentage point in floating rates. They then rise by only 0.5 points, at all future dates. What is your result?`,
o:[R`A loss, since rates rose by less than was priced in`,R`A gain, since floating rates rose and you receive them`,R`Zero, since the swap was fair when you entered it`,R`A loss, since the payer of fixed loses when rates rise`],
why:R`<p>The fixed rate is an average of the forwards, so it already contains the expected rise. You gain only if floating rates come out above the forwards, and here they come out below. A fair swap is worth zero at the start, not at the end. In general the payer of fixed gains from rates higher than priced.</p>`}]);

Q.quiz('short-rate-models',[
{k:'idea',q:R`In a Vasicek model with a strong pull towards the normal level, today's short rate suddenly jumps up by 1 percentage point. The other parameters stay. What happens to the 30-year yield?`,
o:[R`It rises only a little, since the jump will fade`,R`It rises by one point, as all other yields do`,R`It rises by more than one point, as risk adds up`,R`It falls a little, since the rate must come down`],
why:R`<p>A long yield is roughly an average of the short rate over 30 years. With a strong pull the short rate is expected to be back at its normal level soon, so the jump affects only the first part of this average. Short yields move by almost one point, long yields barely move.</p>`},
{k:'use',q:R`In the Vasicek model very long yields tend to $b-\frac{\sigma^2}{2a^2}$. Take $b=5\%$, $a=0.1$ and $\sigma=1\%$. What is this limit?`,
o:[R`4.5%`,R`5.0%`,R`5.5%`,R`4.0%`],
why:R`<p>$\frac{\sigma^2}{2a^2}=\frac{0.0001}{0.02}=0.005$, so the limit is $5\%-0.5\%=4.5\%$. Long bonds yield less than the normal level of the short rate, because the discount factor is a curve and randomness raises its average. The answer 4% forgets the 2 in the denominator, and 5.5% has the wrong sign.</p>`,calc:'100*(0.05-0.01**2/(2*0.1**2))'},
{k:'limit',q:R`A one-factor model fits today's yield curve exactly. A bank uses it to price an option on the difference between the ten-year and the two-year yield. What goes wrong?`,
o:[R`The price is far too low, as all yields move together`,R`The price is far too high, as yields move independently`,R`The price is far too low, as rates cannot be negative`,R`Nothing goes wrong, as the curve is matched exactly`],
why:R`<p>With a single source of randomness all yields are perfectly correlated, so their difference hardly varies and an option on it looks almost worthless. In real markets the slope of the curve moves on its own. A perfect fit to today's curve says nothing about how the curve will change its shape.</p>`}]);

Q.quiz('company-accounts',[
{k:'idea',q:R`A honestly run shop makes a profit every month, grows by 40% a year, and lets its customers pay after 90 days. One day it cannot pay the wages. What is the most likely explanation?`,
o:[R`Its cash is tied up in unpaid bills and stock`,R`Its profit figure must have been invented`,R`Its depreciation has taken cash out of the bank`,R`Its sales are too small to cover the costs`],
why:R`<p>Profit counts a sale when the goods are delivered, and the cash arrives 90 days later. A growing shop must pay for more goods and wait for more bills every month, so growth itself eats cash. Depreciation lowers the profit without moving any cash, and a shop with a profit does cover its costs.</p>`},
{k:'use',q:R`A company earns 9% on all its assets, after tax and before interest. Its debt is twice its equity and costs 4% after tax. What is the return on equity?`,
o:[R`19%`,R`27%`,R`23%`,R`10%`],
why:R`<p>For each dollar of equity there are 3 dollars of assets, which earn $27\%$, and 2 dollars of debt, which cost $8\%$. This leaves $19\%$, the same as $9\%+(9\%-4\%)\cdot2$. The answer 27% forgets the interest, 23% charges it once instead of twice, and 10% forgets what the equity itself earns.</p>`,calc:'9+(9-4)*2'},
{k:'limit',q:R`An old factory stops replacing its worn-out machines, and its sales do not suffer yet. Which figure of this year looks much better than the true state of the company?`,
o:[R`Free cash flow, since spending on machines stops at once`,R`Profit, since the depreciation of old machines stops at once`,R`Sales, since customers pay more for goods of old machines`,R`Debt, since the worn-out machines are counted as loans`],
why:R`<p>Free cash flow subtracts the money spent on machines. When this spending stops, the figure jumps up, although the company is slowly dying. Profit hardly changes in the first year, because the machines bought earlier are still being depreciated. High free cash flow deserves the question of what was not spent.</p>`}]);
})();
