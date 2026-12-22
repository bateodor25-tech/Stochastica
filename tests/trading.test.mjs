/* node tests/trading.test.mjs
   Part 8. Every formula of the charts and chapters is checked by a second route: brute force, numerical integration or simulation. */
import{load}from'../tools/load.mjs';const w=load();
const{M,Q}=w;let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const C=(id,o={})=>{const c=Q.concepts.find(x=>x.id===id),P={...Q.defaults(c),seed:c.seed||1,...o};return{P,S:c.compute(P)};};
const integ=(f,a,b,k=4000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
const argmin=(f,a,b,k=20000)=>{let x=a,m=Infinity;for(let i=0;i<=k;i++){const z=a+(b-a)*i/k,v=f(z);if(v<m){m=v;x=z;}}return x;};

/* 8.1 order book */
for(const o of[{},{sd:'s',q:1500},{seed:9,q:7700,sp:5}]){const{P,S}=C('order-book',o);let left=P.q,k=0,used=0,c=0;while(left--){while(used>=S.lv[k][1]){k++;used=0;}c+=S.lv[k][0];used++;}ok('walking the book share by share',S.W.avg,c/P.q,1e-9);}
{const{S}=C('order-book');ok('printed average price',S.W.avg,100.0357,5e-5);ok('printed cost',S.cost,77,1e-6);const s=C('order-book',{sd:'s',q:1500}).S;ok('exercise: sale',s.W.avg,99.9907,5e-5);ok('exercise: mid after the sale',s.after,100,1e-9);}
{const gm=(p,a,seed)=>{const r=M.rng(seed);let b=0,bh=0,s=0,sh=0;for(let i=0;i<4e5;i++){const h=r()<p,buy=r()<a?h:r()<.5;if(buy){b++;bh+=h;}else{s++;sh+=h;}}return[bh/b,sh/s];};let x=gm(.5,.2,3);ok('Glosten-Milgrom ask',99+2*x[0],100.2,.01);ok('Glosten-Milgrom bid',99+2*x[1],99.8,.01);x=gm(.7,.4,4);ok('ask with prior 0.7',48+4*x[0],51.38,.02);ok('bid with prior 0.7',48+4*x[1],50,.02);let p=.5;for(let i=0;i<5;i++)p=p*.6/(p*.6+(1-p)*.4);ok('belief after five buys',p,.884,5e-4);}
{const r=M.rng(5);let up=0;for(let i=0;i<20000;i++){let b=7;while(b>0&&b<10)b+=r()<.5?1:-1;if(b===10)up++;}ok('toy queues: chance of an up move',up/20000,.7,.015);}

{const s=C('order-book',{sd:'s',q:3000}).S;ok('sale of 3,000: average',s.W.avg,99.979,5e-4);ok('round trip loses 169',C('order-book').S.cost+s.cost,169,1e-6);
 /* Kyle: at the claimed slope the insider's best order is found by search, and the dealer's regression on simulated orders must return the same slope */const l=1/2e4,g=M.gauss(31),be=argmin(x=>-x*(1-l*x),0,3e4,3000);let a=0,b=0;for(let i=0;i<4e5;i++){const v=g(),y=be*v+1e4*g();a+=v*y;b+=y*y;}ok('Kyle: slope that confirms itself (times 1e5)',a/b*1e5,5,.03);}

/* 8.2 momentum */
{const g=M.gauss(4),p=[0];for(let i=1;i<300;i++)p.push(p[i-1]+g());for(const[f,s]of[[2,4],[20,100],[1,50]]){const{S}=C('momentum',{f,s:s===4?5:s}),W=s===4?[.25,.5,.25]:S.w,ma=k=>M.mean(p.slice(-k));let a=0;W.forEach((x,j)=>a+=x*(p[299-j]-p[298-j]));ok(`crossover ${f}/${s} as weights on returns`,a,ma(f)-ma(s),1e-10);}}
for(const o of[{},{f:2,s:5},{f:10,s:50,hl:20,th:.08}]){const{P,S}=C('momentum',o),g=M.gauss(21),phi=2**(-1/P.hl),N=1500000,W=P.s;let t=Math.sqrt(P.th)*g(),x=0,sum=0,fl=0,o0=0,ps=new Float64Array(W),fs=0,ss=0,q=0;for(let i=0;i<N;i++){t=phi*t+Math.sqrt(P.th*(1-phi*phi))*g();const r=t+Math.sqrt(1-P.th)*g();sum+=o0*r;q+=r*r;x+=r;const at=k=>ps[(i-k+W*4)%W];ss+=x-(i>=W?ps[i%W]:0);fs+=x-(i>=P.f?at(P.f):0);ps[i%W]=x;if(i>=W){const z=fs/P.f>ss/W?1:-1;if(o0&&z!==o0)fl++;o0=z;}}
 ok(`sign rule ${P.f}/${P.s}: mean profit`,S.T.m,sum/N,.0035);ok(`sign rule ${P.f}/${P.s}: flips per year`,S.T.flip*252,fl/N*252,S.T.flip*252*.05);}
{const s=C('momentum').S;ok('printed Sharpe after costs',s.net,.94,.006);ok('printed correlation',s.T.rho,.077,5e-4);const b=C('momentum',{f:2,s:5}).S;ok('printed fast rule',b.net,-.23,.006);ok('break-even cost of the fast rule, bp',b.T.m*2.52/(2*b.T.flip*252)*1e4,6.6,.05);}

{/* two shares that trend, and lead each other more strongly: winners minus losers loses */const g=M.gauss(32),N=3e6;let a=0,b=0,s=0;for(let i=0;i<N;i++){const x=g(),y=g(),X=.02*x+.03*y+g(),Y=.02*y+.03*x+g(),m=(x+y)/2;s+=((x-m)*X+(y-m)*Y)/2;}ok('winner minus loser with cross links',s/N,-.005,.0014);}

/* 8.3 pairs trading */
const kap=Math.LN2/12,cyc=z=>Math.sqrt(Math.PI/2)*integ(x=>Math.exp(x*x/2),0,z)/kap,prof=(z,c)=>500*(2*z-c)/cyc(z);
{/* cycle time: finely stepped OU paths, with the barrier shifted by 0.5826 steps to correct for discrete looking */const g=M.gauss(6),dt=.02,e=Math.exp(-kap*dt),s=Math.sqrt(1-e*e),sh=.5826*s,a=1;let T=0,x=0,N=1500;for(let i=0;i<N;i++){while(Math.abs(x)<a-sh){x=x*e+s*g();T+=dt;}const d=Math.sign(x);x=d*a;while(x*d>sh){x=x*e+s*g();T+=dt;}x=0;}ok('average cycle of an OU spread',T/N,cyc(1),1.6);}
ok('printed cycle at 1.8',cyc(1.8),76,.05);for(const[c,z,e]of[[.2,.5,35.3],[.2,1.8,22.4],[1.2,.5,-8.8],[1.2,1,15.4]])ok(`printed formula profit ${z}, cost ${c}`,prof(z,c),e,.06);for(const[c,z,e]of[[0,.5,41.7],[.2,1.8,18.9],[1.2,.5,12.5],[1.2,1,19.5]])ok(`printed simulated profit ${z}, cost ${c}`,C('pairs-trading',{z,c}).S.avg,e,.06);
ok('best entry, cost 0.2',argmin(z=>-prof(z,.2),.2,2,900),.69,.004);ok('best entry, cost 1.2',argmin(z=>-prof(z,1.2),.7,2,900),1.36,.006);
{const g=M.gauss(7),N=60000;let c=0;const x=[];for(let i=0;i<N;i++){let v=2.4;for(let j=0;j<10;j++)v=.9*v+.5*g();x.push(v);if(v>2.4)c++;}ok('spread forecast mean',M.mean(x),.84,.02);ok('spread forecast deviation',M.sd(x),1.075,.012);ok('chance of no convergence',c/N,.073,.005);}

{/* error correction: both prices react by 0.028, and the gap must shrink by 5.6% a day */const g=M.gauss(33),b=.7;let A=0,B=0,u=0,v=0;for(let i=0;i<1e6;i++){const x=A-B,c=b*g(),e=.33*g(),a=-.028*x+c+e,d=.028*x+c-e;A+=a;B+=d;u+=x*(a-d);v+=x*x;}ok('error-correction pull',u/v,2**(-1/12)-1,.0015);}

/* 8.4 Kalman filter */
{const q=.04,r=1;let P=r;for(let i=0;i<200;i++){const m=P+q;P=m*r/(m+r);}const{S}=C('kalman-filter');ok('steady gain by iteration',S.Ki,P/r,1e-12);ok('gain that minimises the error',argmin(S.err,.01,.9),S.Ki,1e-4);ok('gain in step 3',S.K[3],.283,5e-5);
 for(const K of[.181,.5]){const g=M.gauss(8);let e=0,v=0,N=400000;for(let i=0;i<N;i++){e=(1-K)*(e-.2*g())+K*g();v+=e*e;}ok(`simulated error at gain ${K}`,Math.sqrt(v/N),S.err(K),.006);}
 ok('best error printed',S.bestErr,.425,5e-4);ok('100 times too small',C('kalman-filter',{m:.01}).S.err(C('kalman-filter',{m:.01}).S.Ki),.995,.001);
 /* the filter equals the exact Gaussian conditional mean of x_4 given y_0..y_4 with a flat prior on x_0: solve the normal equations */
 const y=[.3,-.8,1.1,.4,2];let m=y[0],p=1;for(let t=1;t<5;t++){const pm=p+q,k=pm/(pm+1);m+=k*(y[t]-m);p=(1-k)*pm;}const A=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>i===j?1+((i>0)+(i<4))/q:Math.abs(i-j)===1?-1/q:0)),b=[...y];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const f=A[j][i]/A[i][i];for(let k=i;k<5;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i];}ok('filter equals the full least-squares solution',m,b[4]/A[4][4],1e-10);}
{/* q=0 dynamic hedge ratio is least squares */const g=M.gauss(9);let B=0,P=1e9,a=0,s=0;for(let i=0;i<300;i++){const z=g(),y=1.3*z+.5*g(),K=P*z/(z*z*P+.25);B+=K*(y-B*z);P*=1-K*z;a+=z*y;s+=z*z;}ok('hedge ratio with q = 0 is least squares',B,a/s,1e-6);const pm=.041,K=pm*2/(4*pm+.25);ok('exercise: new hedge ratio',1.2+K*.7,1.339,5e-4);}

{/* rolling window on a hidden random walk: simulated error against the formula, and the best length */const er=n=>Math.sqrt(1/n+.04*(n-1)*(2*n-1)/(6*n));for(const n of[9,60]){const g=M.gauss(34),N=400000,x=new Float64Array(N),y=new Float64Array(N);let s=0,v=0,c=0;for(let i=0;i<N;i++){x[i]=(i?x[i-1]:0)+.2*g();y[i]=x[i]+g();s+=y[i]-(i>=n?y[i-n]:0);if(i>=n){v+=(s/n-x[i])**2;c++;}}ok(`error of a window of ${n}`,Math.sqrt(v/c),er(n),.02);}ok('window of 60',er(60),.893,5e-4);ok('best window',Math.min(...Array.from({length:99},(_,i)=>er(i+1))),.46,.0015);
 /* two hidden numbers: the posterior from precisions (inverse of prior precision + H'H/r) must equal the gain formula */const a=1/.01+1/.25,b=2/.25,d=1/.04+4/.25,D=a*d-b*b,h=[.7/.25,1.4/.25];ok('intercept moves by',(d*h[0]-b*h[1])/D,.01/.42*.7,1e-12);ok('slope moves by',(a*h[1]-b*h[0])/D,.08/.42*.7,1e-12);}

/* 8.5 backtest overfitting */
for(const k of[10,100,1000]){const ex=integ(x=>x*k*M.cdf(x)**(k-1)*M.pdf(x),-9,9,40000);ok(`expected maximum of ${k} normals`,C('backtest-overfitting',{n:1}).S.ex(k)*2,ex,.04);}
{const{ex}=C('backtest-overfitting',{n:1}).S;ok('printed bar',ex(100),1.27,.006);ok('minimum length for 45 tries',(2*ex(45))**2,5,.01);let m=0,N=60;const g=M.gauss(10);let c=0;for(let i=0;i<20000;i++){let b=-9;for(let j=0;j<100;j++)b=Math.max(b,g());if(b>2.8)c++;}ok('best of 100 above 1.4',c/20000,.226,.01);
 let s=0;for(let i=0;i<1500;i++){const y=g();let b=-9;for(let j=0;j<1000;j++)b=Math.max(b,Math.sqrt(.8)*y+Math.sqrt(.2)*g());s+=b;}ok('correlated tries',s/1500,Math.sqrt(.2)*2*ex(1000),.09);const sr=1.42/Math.sqrt(52),s0=1.265/Math.sqrt(52);ok('deflated Sharpe ratio',M.cdf((sr-s0)*Math.sqrt(207)/Math.sqrt(1+sr*sr/2)),.62,.005);}

{ok('once in 390',1/(1-M.cdf(2.8)),390,2);let c=1;for(let i=1;i<=8;i++)c=c*(8+i)/i;ok('ways to pick 8 of 16',c,12870,1e-6);
 /* overfitting probability of useless strategies: 8 blocks, all 70 halves, 20 strategies */const g=M.gauss(35),H=[];for(let m=0;m<256;m++){let k=0;for(let j=0;j<8;j++)k+=m>>j&1;if(k===4)H.push(m);}let low=0,all=0;for(let r=0;r<1500;r++){const X=Array.from({length:20},()=>Array.from({length:8},g));for(const m of H){const a=X.map(x=>x.reduce((s,v,j)=>s+(m>>j&1?v:0),0)),b=X.map(x=>x.reduce((s,v,j)=>s+(m>>j&1?0:v),0)),w=a.indexOf(Math.max(...a));if(b.filter(v=>v<b[w]).length<10)low++;all++;}}ok('overfitting probability of pure noise',low/all,.5,.02);
 /* Benjamini-Hochberg: 180 useless and 20 real ideas, false share at most q times the share of useless ideas */let f=0,R=4000;for(let r=0;r<R;r++){const p=Array.from({length:200},(_,i)=>[1-M.cdf(g()+(i<20?3:0)),i<20]).sort((a,b)=>a[0]-b[0]);let k=0;p.forEach((x,i)=>{if(x[0]<=(i+1)/200*.1)k=i+1;});if(k)f+=p.slice(0,k).filter(x=>!x[1]).length/k;}ok('false share under Benjamini-Hochberg',f/R,.09,.006);}

/* 8.6 optimal execution */
for(const o of[{},{lam:5e-6,s:1.5,T:3,N:10,e:4}]){const{P,S}=C('optimal-execution',o),X=1e6,tau=P.T/P.N,gm=2.5e-7,eta=P.e*1e-6;/* solve the first-order conditions by relaxation, from the raw cost of selling step by step */const c=2+P.lam*P.s**2*tau*tau/(eta-gm*tau/2),x=Array.from({length:P.N+1},(_,j)=>X*(1-j/P.N));for(let k=0;k<8000;k++)for(let j=1;j<P.N;j++)x[j]=(x[j-1]+x[j+1])/c;ok('trajectory by relaxation',Math.max(...x.map((v,j)=>Math.abs(v-S.A.x[j]))),0,1e-3);
 const g=M.gauss(12),N=60000,C1=[];for(let i=0;i<N;i++){let p=0,cash=0;for(let j=1;j<=P.N;j++){const m=S.A.x[j-1]-S.A.x[j];cash+=m*(p-eta*m/tau);p+=P.s*Math.sqrt(tau)*g()-gm*m;}C1.push(-cash);}const sd=Math.sqrt(S.A.V);ok('simulated mean cost',M.mean(C1),S.A.E,4*sd/Math.sqrt(N));ok('simulated deviation of the cost',M.sd(C1)/sd,1,.012);}
{const{S}=C('optimal-execution');ok('published kappa 0.61',S.A.k,.61,.005);ok('printed first day',S.n[0],458044,1);ok('printed cost',S.A.E,848727,1);ok('equal slices',S.tw.E,6e5,1e-3);const k=Math.sqrt(1e-6*.9025/2.5e-6);ok('no deadline: impact cost',2.5e-6*integ(t=>(1e6*k*Math.exp(-k*t))**2,0,60,60000),751000,100);ok('no deadline: risk charge',.9025e-6*integ(t=>(1e6*Math.exp(-k*t))**2,0,60,60000),751000,100);}

/* 8.7 market making */
{const G=.1,s=2,k=1.5,A=140,u=(x,q,T)=>{/* expected utility by integration over the final price */return-integ(z=>M.pdf(z)*Math.exp(-G*(x+q*(100+s*Math.sqrt(T)*z))),-10,10);};for(const[q,T]of[[1,1],[-2,.5]]){const rb=M.bisect(p=>u(-p,q+1,T)-u(0,q,T),90,110,60),ra=M.bisect(p=>u(p,q-1,T)-u(0,q,T),90,110,60);ok(`reservation price, q=${q}`,(ra+rb)/2,100-q*G*s*s*T,1e-6);ok(`indifference gap, q=${q}`,ra-rb,G*s*s*T,1e-6);const d=100-rb,best=argmin(x=>-A*Math.exp(-k*x)*(1-Math.exp(-G*(x-d))),0,4);ok(`best bid distance by search, q=${q}`,best,d+Math.log(1+G/k)/G,4e-4);}
 const{S}=C('market-making'),sp=(g,T)=>g*4*T+2/g*Math.log(1+g/k);ok('chart: spread at the open',S.L.a[0]-S.L.b[0],1.691,5e-4);ok('chart: spread at the close',S.L.a[200]-S.L.b[200],1.291,5e-4);ok('fearless spread',sp(1e-6,1),2/k,1e-4);ok('spread for gamma 1',sp(1,1),5.022,5e-4);ok('printed profit, leaning',M.mean(S.X),64.6,.06);ok('printed profit, never leaning',M.mean(S.Y),67.5,.06);const h=.7454,m=2*A*Math.exp(-k*h);ok('profit by hand',M.mean(S.Y),m*h,3);
 /* inventory risk of a dealer who never leans: Poisson fills independent of the price */const r=M.rng(13),g=M.gauss(r),v=[];for(let i=0;i<6000;i++){let q=0,p=0;for(let j=0;j<400;j++){q+=M.poisson(r,m/800)-M.poisson(r,m/800);p+=q*s*Math.sqrt(1/400)*g();}v.push(p);}ok('inventory risk',M.sd(v),s*Math.sqrt(m/2),.5);}
{ok('best distance with a markout of 0.3',argmin(d=>-(d-.3)*140*Math.exp(-1.5*d),0,4),.3+1/1.5,3e-4);ok('fills at distance 0.5',140*Math.exp(-.75),66,.2);ok('fills at distance 1',140*Math.exp(-1.5),31,.3);ok('profit that ignores the markout',280*Math.exp(-1.5*.7454)*(.7454-.3),41,.3);
 /* re-planning on day 2 with the shares and days that are left returns the rest of the same curve */const a=C('optimal-execution').S.A.x,k=Math.acosh(1.19);ok('re-planned path is the same path',Math.max(...[2,3,4,5].map(j=>Math.abs(a[j]-a[2]*Math.sinh(k*(5-j))/Math.sinh(k*3)))),0,1);}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
