/* Every source, once. a author, y year, t title, p publisher or journal with volume and pages, k 'book'|'course'|'paper', url, free, note */
Object.assign(Q.lib,{
 blitzstein:{a:'Blitzstein and Hwang',y:2019,t:'Introduction to Probability, 2nd ed.',p:'CRC Press',k:'book',url:'http://probabilitybook.net',free:1,note:'The best first book on probability. Story proofs, clear prose, many exercises.'},
 grinstead:{a:'Grinstead and Snell',y:1997,t:'Introduction to Probability, 2nd ed.',p:'American Mathematical Society',k:'book',url:'https://open.umn.edu/opentextbooks/textbooks/21',free:1,note:'Gentle, with simulations throughout.'},
 boyd:{a:'Boyd and Vandenberghe',y:2004,t:'Convex Optimization',p:'Cambridge University Press',k:'book',url:'https://web.stanford.edu/~boyd/cvxbook/',free:1},
 isl:{a:'James, Witten, Hastie and Tibshirani',y:2021,t:'An Introduction to Statistical Learning, 2nd ed.',p:'Springer',k:'book',url:'https://www.statlearning.com',free:1},
 openstax1:{a:'Strang and Herman',y:2016,t:'Calculus, Volume 1',p:'OpenStax',k:'book',url:'https://openstax.org/details/books/calculus-volume-1',free:1},
 openstax2:{a:'Strang and Herman',y:2016,t:'Calculus, Volume 2',p:'OpenStax',k:'book',url:'https://openstax.org/details/books/calculus-volume-2',free:1},
 openstax3:{a:'Strang and Herman',y:2016,t:'Calculus, Volume 3',p:'OpenStax',k:'book',url:'https://openstax.org/details/books/calculus-volume-3',free:1},
 mit1806:{a:'Strang',y:2010,t:'18.06 Linear Algebra, video lectures',p:'MIT OpenCourseWare',k:'course',url:'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',free:1},
 mit18s096:{a:'Kempthorne, Lee, Strela and Xia',y:2013,t:'18.S096 Topics in Mathematics with Applications in Finance',p:'MIT OpenCourseWare',k:'course',url:'https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/',free:1,note:'Lectures by MIT faculty and practitioners. The closest free course to this manual.'},
 iyer:{a:'Iyer',y:2021,t:'Lecture Notes on Stochastic Calculus for Finance',p:'Carnegie Mellon University',k:'course',url:'https://www.math.cmu.edu/~gautam/sj/teaching/2022-23/944-scalc-finance1/pdfs/scalc-ann.pdf',free:1},
 strang:{a:'Strang',y:2016,t:'Introduction to Linear Algebra, 5th ed.',p:'Wellesley-Cambridge Press',k:'book'},
 wasserman:{a:'Wasserman',y:2004,t:'All of Statistics',p:'Springer',k:'book'},
 hamilton:{a:'Hamilton',y:1994,t:'Time Series Analysis',p:'Princeton University Press',k:'book'},
 clm:{a:'Campbell, Lo and MacKinlay',y:1997,t:'The Econometrics of Financial Markets',p:'Princeton University Press',k:'book'},
 shreve1:{a:'Shreve',y:2004,t:'Stochastic Calculus for Finance I: The Binomial Asset Pricing Model',p:'Springer',k:'book',note:'All the big ideas of pricing with nothing harder than coin tosses.'},
 shreve2:{a:'Shreve',y:2004,t:'Stochastic Calculus for Finance II: Continuous-Time Models',p:'Springer',k:'book',note:'The standard graduate text for parts 4 to 6.'},
 bjork:{a:'Björk',y:2009,t:'Arbitrage Theory in Continuous Time, 3rd ed.',p:'Oxford University Press',k:'book'},
 hull:{a:'Hull',y:2021,t:'Options, Futures, and Other Derivatives, 11th ed.',p:'Pearson',k:'book',note:'The book on every trading floor. Less mathematics, more markets.'},
 glasserman:{a:'Glasserman',y:2003,t:'Monte Carlo Methods in Financial Engineering',p:'Springer',k:'book'},
 gatheral:{a:'Gatheral',y:2006,t:'The Volatility Surface',p:'Wiley',k:'book'},
 derman:{a:'Derman and Miller',y:2016,t:'The Volatility Smile',p:'Wiley',k:'book'},
 brigo:{a:'Brigo and Mercurio',y:2006,t:'Interest Rate Models: Theory and Practice, 2nd ed.',p:'Springer',k:'book'},
 tuckman:{a:'Tuckman and Serrat',y:2011,t:'Fixed Income Securities, 3rd ed.',p:'Wiley',k:'book'},
 luenberger:{a:'Luenberger',y:1998,t:'Investment Science',p:'Oxford University Press',k:'book'},
 mfe:{a:'McNeil, Frey and Embrechts',y:2005,t:'Quantitative Risk Management',p:'Princeton University Press',k:'book'},
 grinold:{a:'Grinold and Kahn',y:1999,t:'Active Portfolio Management, 2nd ed.',p:'McGraw-Hill',k:'book'},
 lopez:{a:'López de Prado',y:2018,t:'Advances in Financial Machine Learning',p:'Wiley',k:'book'},
 cartea:{a:'Cartea, Jaimungal and Penalva',y:2015,t:'Algorithmic and High-Frequency Trading',p:'Cambridge University Press',k:'book'},
 harris:{a:'Harris',y:2003,t:'Trading and Exchanges',p:'Oxford University Press',k:'book'},
 mosteller:{a:'Mosteller',y:1965,t:'Fifty Challenging Problems in Probability with Solutions',p:'Addison-Wesley',k:'book'},
 thorp:{a:'Thorp',y:2006,t:'The Kelly criterion in blackjack, sports betting, and the stock market',p:'Handbook of Asset and Liability Management, vol. 1, 385–428',k:'paper'}
});
/* papers: author | year | title | journal, volume, pages */
`markowitz|Markowitz|1952|Portfolio Selection|Journal of Finance 7(1), 77–91
merton72|Merton|1972|An Analytic Derivation of the Efficient Portfolio Frontier|Journal of Financial and Quantitative Analysis 7(4), 1851–1872
tobin|Tobin|1958|Liquidity Preference as Behavior Towards Risk|Review of Economic Studies 25(2), 65–86
higham|Higham|2002|Computing the nearest correlation matrix, a problem from finance|IMA Journal of Numerical Analysis 22(3), 329–343
sharpe64|Sharpe|1964|Capital Asset Prices: A Theory of Market Equilibrium under Conditions of Risk|Journal of Finance 19(3), 425–442
lintner|Lintner|1965|The Valuation of Risk Assets and the Selection of Risky Investments in Stock Portfolios and Capital Budgets|Review of Economics and Statistics 47(1), 13–37
sharpe66|Sharpe|1966|Mutual Fund Performance|Journal of Business 39(1), 119–138
sharpe94|Sharpe|1994|The Sharpe Ratio|Journal of Portfolio Management 21(1), 49–58
kelly|Kelly|1956|A New Interpretation of Information Rate|Bell System Technical Journal 35(4), 917–926
artzner|Artzner, Delbaen, Eber and Heath|1999|Coherent Measures of Risk|Mathematical Finance 9(3), 203–228
magdon|Magdon-Ismail, Atiya, Pratap and Abu-Mostafa|2004|On the maximum drawdown of a Brownian motion|Journal of Applied Probability 41(1), 147–161
evans|Evans and Archer|1968|Diversification and the Reduction of Dispersion: An Empirical Analysis|Journal of Finance 23(5), 761–767
engle87|Engle and Granger|1987|Co-integration and Error Correction: Representation, Estimation, and Testing|Econometrica 55(2), 251–276
gatev|Gatev, Goetzmann and Rouwenhorst|2006|Pairs Trading: Performance of a Relative-Value Arbitrage Rule|Review of Financial Studies 19(3), 797–827
bailey|Bailey and López de Prado|2014|The Deflated Sharpe Ratio|Journal of Portfolio Management 40(5), 94–107
avellaneda|Avellaneda and Stoikov|2008|High-frequency trading in a limit order book|Quantitative Finance 8(3), 217–224
litterman91|Litterman and Scheinkman|1991|Common Factors Affecting Bond Returns|Journal of Fixed Income 1(1), 54–61
nelson|Nelson and Siegel|1987|Parsimonious Modeling of Yield Curves|Journal of Business 60(4), 473–489
diebold|Diebold and Li|2006|Forecasting the term structure of government bond yields|Journal of Econometrics 130(2), 337–364
bs|Black and Scholes|1973|The Pricing of Options and Corporate Liabilities|Journal of Political Economy 81(3), 637–654
merton73|Merton|1973|Theory of Rational Option Pricing|Bell Journal of Economics and Management Science 4(1), 141–183
merton76|Merton|1976|Option pricing when underlying stock returns are discontinuous|Journal of Financial Economics 3(1–2), 125–144
crr|Cox, Ross and Rubinstein|1979|Option pricing: A simplified approach|Journal of Financial Economics 7(3), 229–263
boyle|Boyle|1977|Options: A Monte Carlo approach|Journal of Financial Economics 4(3), 323–338
boyle80|Boyle and Emanuel|1980|Discretely adjusted option hedges|Journal of Financial Economics 8(3), 259–282
stoll|Stoll|1969|The Relationship Between Put and Call Option Prices|Journal of Finance 24(5), 801–824
siegel|Siegel|1972|Risk, Interest Rates and the Forward Exchange|Quarterly Journal of Economics 86(2), 303–309
ou|Uhlenbeck and Ornstein|1930|On the Theory of the Brownian Motion|Physical Review 36, 823–841
vasicek|Vasicek|1977|An equilibrium characterization of the term structure|Journal of Financial Economics 5(2), 177–188
cir|Cox, Ingersoll and Ross|1985|A Theory of the Term Structure of Interest Rates|Econometrica 53(2), 385–407
engle82|Engle|1982|Autoregressive Conditional Heteroscedasticity with Estimates of the Variance of United Kingdom Inflation|Econometrica 50(4), 987–1007
bollerslev|Bollerslev|1986|Generalized autoregressive conditional heteroskedasticity|Journal of Econometrics 31(3), 307–327
hamilton89|Hamilton|1989|A New Approach to the Economic Analysis of Nonstationary Time Series and the Business Cycle|Econometrica 57(2), 357–384
mandelbrot|Mandelbrot|1963|The Variation of Certain Speculative Prices|Journal of Business 36(4), 394–419
cont|Cont|2001|Empirical properties of asset returns: stylized facts and statistical issues|Quantitative Finance 1(2), 223–236
heston|Heston|1993|A Closed-Form Solution for Options with Stochastic Volatility with Applications to Bond and Currency Options|Review of Financial Studies 6(2), 327–343
harrison79|Harrison and Kreps|1979|Martingales and arbitrage in multiperiod securities markets|Journal of Economic Theory 20(3), 381–408
harrison81|Harrison and Pliska|1981|Martingales and stochastic integrals in the theory of continuous trading|Stochastic Processes and their Applications 11(3), 215–260
ff93|Fama and French|1993|Common risk factors in the returns on stocks and bonds|Journal of Financial Economics 33(1), 3–56
bl|Black and Litterman|1992|Global Portfolio Optimization|Financial Analysts Journal 48(5), 28–43
ledoit|Ledoit and Wolf|2004|Honey, I Shrunk the Sample Covariance Matrix|Journal of Portfolio Management 30(4), 110–119
maillard|Maillard, Roncalli and Teïletche|2010|The Properties of Equally Weighted Risk Contribution Portfolios|Journal of Portfolio Management 36(4), 60–70
merton74|Merton|1974|On the Pricing of Corporate Debt: The Risk Structure of Interest Rates|Journal of Finance 29(2), 449–470
almgren|Almgren and Chriss|2001|Optimal execution of portfolio transactions|Journal of Risk 3(2), 5–39
jt|Jegadeesh and Titman|1993|Returns to Buying Winners and Selling Losers: Implications for Stock Market Efficiency|Journal of Finance 48(1), 65–91
mop|Moskowitz, Ooi and Pedersen|2012|Time series momentum|Journal of Financial Economics 104(2), 228–250
kalman|Kalman|1960|A New Approach to Linear Filtering and Prediction Problems|Journal of Basic Engineering 82(1), 35–45
efron|Efron|1979|Bootstrap Methods: Another Look at the Jackknife|Annals of Statistics 7(1), 1–26
dickey|Dickey and Fuller|1979|Distribution of the Estimators for Autoregressive Time Series with a Unit Root|Journal of the American Statistical Association 74(366), 427–431
glosten|Glosten and Milgrom|1985|Bid, ask and transaction prices in a specialist market with heterogeneously informed traders|Journal of Financial Economics 14(1), 71–100
haghani|Haghani and Dewey|2016|Rational Decision-Making under Uncertainty: Observed Betting Patterns on a Biased Coin|Working paper, SSRN 2856963
bachelier|Bachelier|1900|Théorie de la spéculation|Annales scientifiques de l’École Normale Supérieure 17, 21–86
bayes|Bayes|1763|An Essay towards solving a Problem in the Doctrine of Chances|Philosophical Transactions of the Royal Society 53, 370–418
samuelson|Samuelson|1965|Rational Theory of Warrant Pricing|Industrial Management Review 6(2), 13–39
ito|Itô|1951|On Stochastic Differential Equations|Memoirs of the American Mathematical Society 4
li|Li|2000|On Default Correlation: A Copula Function Approach|Journal of Fixed Income 9(4), 43–54`.split('\n').forEach(l=>{const[k,a,y,t,p]=l.split('|');Q.lib[k]={a,y:+y,t,p,k:'paper'};});
/* confirmed against OpenAlex */
Object.entries({"markowitz":"10.1111/j.1540-6261.1952.tb01525.x","merton72":"10.2307/2329621","tobin":"10.2307/2296205","higham":"10.1093/imanum/22.3.329","sharpe64":"10.1111/j.1540-6261.1964.tb02865.x","lintner":"10.2307/1924119","sharpe94":"10.3905/jpm.1994.409501","kelly":"10.1002/j.1538-7305.1956.tb03809.x","artzner":"10.1111/1467-9965.00068","magdon":"10.1017/s0021900200014108","evans":"10.1111/j.1540-6261.1968.tb00315.x","engle87":"10.2307/1913236","gatev":"10.1093/rfs/hhj020","bailey":"10.3905/jpm.2014.40.5.094","avellaneda":"10.1080/14697680701381228","litterman91":"10.3905/jfi.1991.692347","nelson":"10.1086/296409","diebold":"10.3386/w10048","bs":"10.1086/260062","merton76":"10.1016/0304-405x(76)90022-2","crr":"10.1016/0304-405x(79)90015-1","boyle":"10.1016/0304-405x(77)90005-8","stoll":"10.1111/j.1540-6261.1969.tb01694.x","siegel":"10.2307/1880565","ou":"10.1103/physrev.36.823","vasicek":"10.1016/0304-405x(77)90016-2","cir":"10.2307/1911242","engle82":"10.2307/1912773","bollerslev":"10.1016/0304-4076(86)90063-1","hamilton89":"10.2307/1912559","mandelbrot":"10.1086/294632","cont":"10.1080/713665670","heston":"10.1093/rfs/6.2.327","harrison79":"10.1016/0022-0531(79)90043-7","harrison81":"10.1016/0304-4149(81)90026-0","ff93":"10.1016/0304-405x(93)90023-5","bl":"10.2469/faj.v48.n5.28","ledoit":"10.3905/jpm.2004.110","maillard":"10.3905/jpm.2010.36.4.060","merton74":"10.1111/j.1540-6261.1974.tb03058.x","almgren":"10.21314/jor.2001.041","jt":"10.1111/j.1540-6261.1993.tb04702.x","mop":"10.1016/j.jfineco.2011.11.003","kalman":"10.1115/1.3662552","efron":"10.1214/aos/1176344552","dickey":"10.1080/01621459.1979.10482531","glosten":"10.1016/0304-405x(85)90044-3","li":"10.3905/jfi.2000.319253"}).forEach(([k,d])=>{Q.lib[k].url="https://doi.org/"+d;});
Object.assign(Q.lib.haghani,{url:'https://arxiv.org/abs/1701.01427',free:1});
Object.assign(Q.lib,{cst:{a:'Cont, Stoikov and Talreja',y:2010,t:'A Stochastic Model for Order Book Dynamics',p:'Operations Research 58(3), 549–563',k:'paper'}});
Object.assign(Q.lib,{perold:{a:'Perold',y:1988,t:'The implementation shortfall: Paper versus reality',p:'Journal of Portfolio Management 14(3), 4–9',k:'paper'},kyle85:{a:'Kyle',y:1985,t:'Continuous Auctions and Insider Trading',p:'Econometrica 53(6), 1315–1335',k:'paper'}});
Object.assign(Q.lib,{white00:{a:'White',y:2000,t:'A Reality Check for Data Snooping',p:'Econometrica 68(5), 1097–1126',k:'paper'}});
/* used by the laboratory as well as by the chapters, so they stand here and not with one part */
Object.assign(Q.lib,{
 demiguel:{a:'DeMiguel, Garlappi and Uppal',y:2009,t:'Optimal Versus Naive Diversification: How Inefficient is the 1/N Portfolio Strategy?',p:'Review of Financial Studies 22(5), 1915–1953',k:'paper',url:'https://doi.org/10.1093/rfs/hhm075'},
 esl:{a:'Hastie, Tibshirani and Friedman',y:2009,t:'The Elements of Statistical Learning, 2nd ed.',p:'Springer',k:'book',url:'https://hastie.su.domains/ElemStatLearn/',free:1},
 gkx:{a:'Gu, Kelly and Xiu',y:2020,t:'Empirical Asset Pricing via Machine Learning',p:'Review of Financial Studies 33(5), 2223–2273',k:'paper',url:'https://doi.org/10.1093/rfs/hhaa009'},
 bergmeir:{a:'Bergmeir and Benítez',y:2012,t:'On the use of cross-validation for time series predictor evaluation',p:'Information Sciences 191, 192–213',k:'paper'},
 polyak:{a:'Polyak',y:1964,t:'Some methods of speeding up the convergence of iteration methods',p:'USSR Computational Mathematics and Mathematical Physics 4(5), 1–17',k:'paper'},
 robbins:{a:'Robbins and Monro',y:1951,t:'A Stochastic Approximation Method',p:'Annals of Mathematical Statistics 22(3), 400–407',k:'paper'},
 merton80:{a:'Merton',y:1980,t:'On estimating the expected return on the market: An exploratory investigation',p:'Journal of Financial Economics 8(4), 323–361',k:'paper'},
 fisherweil:{a:'Fisher and Weil',y:1971,t:'Coping with the Risk of Interest-Rate Fluctuations: Returns to Bondholders from Naive and Optimal Strategies',p:'Journal of Business 44(4), 408–431',k:'paper'},
 macaulay:{a:'Macaulay',y:1938,t:'Some Theoretical Problems Suggested by the Movements of Interest Rates, Bond Yields and Stock Prices in the United States since 1856',p:'National Bureau of Economic Research',k:'book'}});
