/* One sentence for each chapter with the words a reader types into a search engine. tools/build.mjs puts it first in the description of the page, which is not shown on the page.
   Every word must be true for the chapter: tests/pages.test.mjs looks for each one in its text. */
export default Object.fromEntries(`
sums-and-limits|Limits and the geometric series for bonds and shares.
exponentials-and-logs|Exponentials, logarithms and log returns in finance.
derivatives|Derivatives in calculus, the chain rule and slopes.
taylor-series|Taylor series and polynomials for option prices.
integrals|Integrals, probability density and expected value.
optimization|Optimisation and Lagrange multipliers for finance.
vectors-and-matrices|Vectors, matrices and linear algebra for finance.
eigenvalues|Eigenvalues and eigenvectors of a covariance matrix.
differential-equations|Differential equations and exponential growth.
numerical-methods|Numerical methods: bisection, Newton and Monte Carlo.
complex-numbers-and-fourier|Complex numbers, Fourier and characteristic functions.
counting-and-probability|Counting, combinations and probability.
conditional-probability|Conditional probability and Bayes, with false positives.
random-variables|Random variables, expectation, variance and Jensen.
distributions|Normal, lognormal, binomial and Poisson distributions.
joint-and-correlation|Joint distributions, covariance and correlation.
law-of-large-numbers|The law of large numbers and standard error.
central-limit-theorem|The central limit theorem and the normal distribution.
fat-tails|Fat tails, kurtosis and the Student t distribution.
bayesian-updating|Bayesian updating: prior, posterior and the beta distribution.
markov-chains|Markov chains, transition matrix and market regimes.
optimal-stopping|When to stop: the secretary problem.
estimation|Maximum likelihood estimation of mean and volatility.
confidence-and-tests|Confidence intervals, hypothesis tests and the p-value.
bootstrap|The bootstrap: standard errors and confidence intervals.
linear-regression|Linear regression, least squares and R squared.
time-series|Time series, autocorrelation and stationarity.
principal-components|Principal component analysis (PCA) of returns.
bias-variance|Overfitting, bias and variance in model selection.
covariance-estimation|Covariance matrix estimation and shrinkage.
random-walk|Random walk and Brownian motion.
martingales|Martingales, fair games and optional stopping.
stochastic-integral|The Itô integral and quadratic variation.
ito-lemma|Itô’s lemma and stochastic calculus.
geometric-brownian-motion|Geometric Brownian motion for stock prices.
ito-and-siegel|The Siegel paradox, exchange rates and Itô’s lemma.
mean-reversion|Mean reversion and the Ornstein-Uhlenbeck process.
jump-diffusion|The Merton jump diffusion model.
volatility-clustering|Volatility clustering and the GARCH model.
change-of-measure|Change of measure and the Girsanov theorem.
feynman-kac|The Feynman-Kac formula and the heat equation.
markets-and-instruments|Financial markets, instruments, leverage and margin.
time-value|Time value of money, present value and discounting.
valuing-a-share|Share valuation: discounted cash flow and dividends.
duration-convexity|Bond duration and convexity.
yield-curve|The yield curve and the Nelson-Siegel model.
forward-rates|Forward rates and interest rate swaps.
short-rate-models|Short-rate models: Vasicek and Hull-White.
company-accounts|Balance sheet, income statement and cash flow.
forwards-and-arbitrage|Forward contracts, arbitrage and the forward price.
option-payoffs|Option payoffs: call, put, straddle and spread.
binomial-tree|The binomial tree and risk-neutral option pricing.
black-scholes|The Black-Scholes formula for a European call option.
black-scholes-greeks|Option Greeks: delta, gamma, vega and theta.
delta-hedging|Delta hedging and gamma in options trading.
monte-carlo-pricing|Monte Carlo option pricing and variance reduction.
volatility-smile|Implied volatility, skew and the volatility smile.
variance-swaps|Variance swaps and the VIX.
stochastic-volatility|The Heston stochastic volatility model.
exotic-options|Exotic options: barrier, Asian and digital.
finite-differences|Finite differences for the Black-Scholes equation.
rate-options|Interest rate options: caps, floors and swaptions.
diversification|Portfolio diversification and correlation.
utility|Utility, risk aversion and certainty equivalent.
efficient-frontier|The efficient frontier and Markowitz portfolios.
capm-beta|Beta, alpha and the CAPM.
factor-models|Factor models of stock returns: Fama and French.
black-litterman|The Black-Litterman model.
risk-parity|Risk parity and risk contributions.
kelly-criterion|The Kelly criterion for bet size.
sharpe-and-drawdown|Sharpe ratio and maximum drawdown.
performance-attribution|Performance attribution: allocation and selection.
value-at-risk|Value at Risk (VaR) and expected shortfall.
extreme-values|Extreme value theory and tail risk.
copulas|Copulas and tail dependence.
credit-risk|Credit risk, default probability and credit spread.
long-run-investing|Long-run investing: inflation and fund costs.
order-book|The limit order book, spread and market impact.
momentum|Momentum strategy in stocks.
alpha-and-breadth|The fundamental law of active management.
pairs-trading|Pairs trading and cointegration.
kalman-filter|The Kalman filter for a hidden state.
building-a-backtest|How to build a backtest of a trading strategy.
backtest-overfitting|Backtest overfitting and the deflated Sharpe ratio.
optimal-execution|Optimal execution and the Almgren-Chriss model.
market-making|Market making and the Avellaneda-Stoikov model.
learning-from-data|Machine learning for finance: training and test data.
gradient-descent|Gradient descent, learning rate and momentum.
regularization|Ridge, lasso and elastic net regularisation.
logistic-regression|Logistic regression for default prediction.
judging-a-classifier|Precision, recall and the ROC curve.
time-series-validation|Walk-forward validation and purged cross-validation.
support-vector-machines|Support vector machines and the kernel trick.
decision-trees|Decision trees in machine learning.
random-forests|Random forests and bagging.
gradient-boosting|Gradient boosting with decision trees.
feature-importance|Feature importance, permutation and Shapley values.
clustering|Clustering stocks with k-means.
hidden-markov-models|Hidden Markov models for market regimes.
neural-networks|Neural networks and backpropagation.
sequence-models|Sequence models: LSTM, attention and transformers.
reinforcement-learning|Reinforcement learning and Q-learning for trading.
ml-portfolios|Machine learning portfolios and trading costs.
`.trim().split('\n').map(l=>l.split('|')));
