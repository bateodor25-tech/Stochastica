/* Hover terms used inside text as [[key|label]]. t title, b body, f formula, s source */
Object.assign(Q.gloss,{
  vol:{t:'Volatility $\\sigma$',b:'The standard deviation of returns, quoted per year. A 20% volatility means a typical year lands within 20 points of the average about two times in three.',f:'\\sigma_{T}=\\sigma\\sqrt{T}'},
  sd:{t:'Standard deviation',b:'The typical distance from the average.',f:'\\sigma=\\sqrt{E[(X-\\mu)^2]}'},
  se:{t:'Standard error',b:'How far an average from a sample typically sits from the true average. It shrinks with the square root of the sample size.',f:'\\text{SE}=\\sigma/\\sqrt n'},
  normal:{t:'Normal distribution',b:'The bell curve. Fixed by its mean and standard deviation. 95% of outcomes sit within 1.96 standard deviations.',f:'\\varphi(z)=\\tfrac{1}{\\sqrt{2\\pi}}e^{-z^2/2}'},
  kurt:{t:'Excess kurtosis',b:'How heavy the tails are compared with a normal distribution, which scores 0. Daily stock returns often score well above 3.',f:'\\frac{E[(X-\\mu)^4]}{\\sigma^4}-3'},
  brownian:{t:'Brownian motion $W_t$',b:'Continuous random movement. Changes over separate periods are independent, and a change over time $t$ is normal with variance $t$.',f:'W_t\\sim N(0,t)'},
  sharpe:{t:'Sharpe ratio',b:'Extra return earned per unit of volatility.',f:'S=\\frac{E[R]-r_f}{\\sigma}',s:'Sharpe (1966), Journal of Business 39(1), 119–138'},
  rf:{t:'Risk-free rate',b:'What you earn without taking risk, usually short government bills.'},
  riskneutral:{t:'Risk-neutral pricing',b:'An option can be hedged, so its price cannot depend on anyone’s view of the drift. We price it as if every asset earned the risk-free rate, then discount.',f:'V_0=e^{-rT}\\,E^{Q}[\\text{payoff}]'},
  iv:{t:'Implied volatility',b:'The volatility you must put into Black-Scholes to get the market price back.'},
  delta:{t:'Delta',b:'How much the option price moves when the stock moves by 1. Also the number of shares that hedges it.',f:'\\Delta=\\partial V/\\partial S'},
  gamma:{t:'Gamma',b:'How fast delta changes. High gamma means the hedge goes stale quickly.',f:'\\Gamma=\\partial^2 V/\\partial S^2'},
  cov:{t:'Covariance matrix $\\Sigma$',b:'Variances on the diagonal, and how each pair moves together off it.',f:'\\Sigma_{ij}=\\rho_{ij}\\sigma_i\\sigma_j'},
  corr:{t:'Correlation $\\rho$',b:'How closely two things move together, from −1 (always opposite) to +1 (always together).',f:'\\rho=\\frac{\\text{Cov}(X,Y)}{\\sigma_X\\sigma_Y}'},
  psd:{t:'Positive semidefinite',b:'A valid correlation matrix never gives any portfolio a negative variance.',f:'w^\\top R\\,w\\ge 0\\ \\text{ for all }w'},
  drawdown:{t:'Drawdown',b:'How far you are below your highest point so far.',f:'DD_t=1-V_t/\\max_{s\\le t}V_s'},
  stationary:{t:'Stationary',b:'Its mean and spread do not drift over time, so distance from the mean carries information.'},
  oos:{t:'Out of sample',b:'Data that was not used when the strategy was chosen. The only honest test.'},
  bp:{t:'Basis point',b:'One hundredth of a percentage point, 0.01%.'},
  median:{t:'Median',b:'The middle outcome. Half of all outcomes are below it.'},
  martingale:{t:'Fair game',b:'A process whose expected next value is its current value. Also called a martingale.'}
});
