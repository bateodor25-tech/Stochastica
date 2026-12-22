/* node tests/options.test.mjs
   Part 6. Every formula used by the charts and the chapters, against an independent route. */
import{load}from'../tools/load.mjs';const w=load();
const{M,Q}=w,O=Q.opt;let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(7)} vs ${(+b).toPrecision(7)} (tol ${(+tol).toPrecision(2)})`);},yes=(name,c)=>ok(name,c?1:0,1,0);
const C=(id,o={})=>{const c=Q.concepts.find(x=>x.id===id),P={...Q.defaults(c),seed:3,...o};return{P,S:c.compute(P)};};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
const mc=(N,f)=>{let a=0,b=0;for(let i=0;i<N;i++){const x=f();a+=x;b+=x*x;}a/=N;return[a,Math.sqrt((b/N-a*a)/N)];};
const{exp,log,sqrt,max,min,PI,abs}=Math,BS=(...a)=>M.bs(...a).price;

/* 6.1 forwards: run both trades with cash flows, month by month, for any final price */
{const{S}=C('forwards-and-arbitrage');for(const ST of[40,103,260]){const units0=exp(-.02),debt=100*units0*exp(.05),end=units0*exp(.02)*ST+(106-ST)-debt;ok(`buy and carry with final price ${ST}`,end,S.lock,1e-9);}
 ok('default fair forward',S.fair,103.0454534,1e-6);const r=C('forwards-and-arbitrage',{F:98}).S,u=exp(-.02);ok('reverse trade',100*u*exp(.05)-98,r.lock,1e-9);ok('implied rate makes the quote fair',100*exp(S.repo-.02),106,1e-9);
 let k=1;/* storage of 3% paid by selling units, 1e5 steps */for(let i=0;i<1e5;i++)k*=1-.03/1e5;ok('storage as a loss of units',1/k,exp(.03),1e-6);
 /* futures marked daily equal the forward when the rate is constant: tail the hedge */
 const g=M.gauss(1),N=250,dt=1/N;let s=100,F=s*exp(.05),cash=0;for(let i=0;i<N;i++){const h=exp(-.05*(1-(i+1)*dt)),s2=s*exp(.0002+.012*g()),F2=s2*exp(.05*(1-(i+1)*dt));cash=cash*exp(.05*dt)+h*(F2-F);s=s2;F=F2;}ok('tailed futures position pays the forward payoff',cash,s-100*exp(.05),1e-9);
 /* covered interest parity as four cash flows, 1.10 dollars per euro, 5% and 3%, one year */
 const X=1.1*exp(.02);ok('covered interest parity, no profit at the fair rate',1/1.1*exp(.03)*X,exp(.05),1e-12);ok('covered parity number in the text',X,1.12222147,1e-8);}

/* 6.2 payoffs: parity, bounds, monotone and convex in strike, no early exercise */
{let p=0,l=0,h=0,m=0,cx=0,ee=0;const r=M.rng(3);for(let i=0;i<4000;i++){const K=60+80*r(),T=.05+2*r(),q=.08*r(),s=.05+.6*r(),d=1+10*r(),D=exp(-q*T),c=k=>BS(100,k,T,q,s,'call'),pu=BS(100,K,T,q,s,'put');p=max(p,abs(c(K)-pu-100+K*D));l=max(l,max(100-K*D,0)-c(K));h=max(h,c(K)-100);m=max(m,c(K+d)-c(K),c(K)-c(K+d)-d*D);cx=max(cx,2*c(K)-c(K-d)-c(K+d));ee=max(ee,max(100-K,0)-c(K));}
 ok('put-call parity',p,0,1e-9);ok('call above its lower bound',max(l,0),0,1e-9);ok('call below the stock',max(h,0),0,1e-9);ok('vertical spread bounds',max(m,0),0,1e-9);ok('butterfly never negative',max(cx,0),0,1e-9);ok('a live call beats exercise',max(ee,0),0,1e-9);
 const{S}=C('option-payoffs');ok('page: long call costs',S.cost,BS(100,100,90/365,.03,.25,'call'),1e-12);ok('page: break-even is strike plus premium',S.be[0],100+S.cost,1e-6);}

/* 6.3 tree */
{ok('fast tree = library tree, American put',O.tree(105,.05,.3,57,false,true),M.crr(100,105,1,.05,.3,57,'put',true).price,1e-10);ok('fast tree = library tree, European call',O.tree(95,.05,.3,58,true,false),M.crr(100,95,1,.05,.3,58,'call',false).price,1e-10);
 const{S}=C('binomial-tree');ok('American limit against 4,000 steps',S.ref,(M.crr(100,105,1,.05,.3,4000,'put',true).price+M.crr(100,105,1,.05,.3,4001,'put',true).price)/2,2e-3);ok('no early exercise value for a call',C('binomial-tree',{ty:'call'}).S.ref-C('binomial-tree',{ty:'call'}).S.bs,0,1e-9);
 /* European price by the binomial sum, not by recursion */
 const N=6,dt=1/6,u=exp(.3*sqrt(dt)),d=1/u,q=(exp(.05*dt)-d)/(u-d);let v=0,c=1;for(let j=0;j<=N;j++){v+=c*q**j*(1-q)**(N-j)*max(105-100*u**j*d**(N-j),0);c=c*(N-j)/(j+1);}ok('six-step put as a binomial sum',exp(-.05)*v,O.tree(105,.05,.3,6,false,false),1e-10);
 /* one-step example of the chapter: replication */
 const U=exp(.3),L=1/U,h=(0-(105-100*L))/(100*(U-L)),B=exp(-.05)*(0-h*100*U);ok('one step: hedge portfolio = tree',100*h+B,O.tree(105,.05,.3,1,false,false),1e-10);}

/* 6.4 Black-Scholes */
{for(const o of[{},{K:120,q:.03},{ty:'put',K:110,r:.02},{ty:'put',q:.05,s:.4,T:2}]){const{P,S}=C('black-scholes',o),y=x=>S.D*max(S.c?x-P.K:P.K-x,0)*S.f(x);ok(`price as an area ${JSON.stringify(o)}`,integ(y,.01,P.K,40000)+integ(y,P.K,3000,150000),S.price,2e-5);ok('  share term',integ(x=>S.D*x*S.f(x),S.c?P.K:.01,S.c?3000:P.K,150000),S.A,2e-5);ok('  chance of exercise',integ(S.f,S.c?P.K:.01,S.c?3000:P.K,150000),S.itm,1e-6);}
 const{S}=C('black-scholes');ok('textbook value S=K=100, T=1, r=5%, vol 20%',S.price,10.4506,5e-5);ok('d1',S.d1,.35,1e-12);
 /* the PDE, with a dividend yield, by finite differences */
 const f=(s,t)=>O.bsq(s,100,t,.05,.02,.2).price,h=.01,dt=1e-4,V=f(104,.7),D=(f(104+h,.7)-f(104-h,.7))/2/h,G=(f(104+h,.7)-2*V+f(104-h,.7))/h/h,th=-(f(104,.7+dt)-f(104,.7-dt))/2/dt;ok('Black-Scholes equation with dividends',th+.5*.04*104**2*G+.03*104*D-.05*V,0,1e-4);
 /* solve the heat-type equation in log price on a grid, Crank-Nicolson free: explicit scheme */
 {const s=.2,r=.05,T=1,J=300,dx=8*s/J,x0=log(100)-4*s,Nt=Math.ceil(T*s*s/(.4*dx*dx)),k=T/Nt;let v=Array.from({length:J+1},(_,j)=>max(exp(x0+j*dx)-100,0));for(let m=1;m<=Nt;m++){const nw=v.slice();for(let j=1;j<J;j++)nw[j]=v[j]+k*(.5*s*s*(v[j+1]-2*v[j]+v[j-1])/dx/dx+(r-.5*s*s)*(v[j+1]-v[j-1])/2/dx-r*v[j]);nw[0]=0;nw[J]=exp(x0+J*dx)-100*exp(-r*m*k);v=nw;}ok('Black-Scholes equation solved on a grid',v[J/2],10.450584,.01);}
 const g=M.gauss(21),[a,e]=mc(4e5,()=>exp(-.05)*max(100*exp(.03+.2*g())-100,0));ok('by simulation',a,S.price,4*e);}

/* 6.5 Greeks */
{const a=[104,100,.4,.03,.27],v=M.bs(...a),d1=(log(1.04)+(.03+.27**2/2)*.4)/(.27*sqrt(.4)),d2=d1-.27*sqrt(.4),h=1e-4;ok('S phi(d1) = K exp(-rT) phi(d2)',104*M.pdf(d1),100*exp(-.012)*M.pdf(d2),1e-10);ok('vanna',O.vanna(...a),(M.bs(104,100,.4,.03,.27+h).delta-M.bs(104,100,.4,.03,.27-h).delta)/2/h,1e-6);ok('vanna is also d vega / dS',O.vanna(...a),(M.bs(104+h,100,.4,.03,.27).vega-M.bs(104-h,100,.4,.03,.27).vega)/2/h,1e-6);ok('volga',O.volga(...a),(M.bs(104,100,.4,.03,.27+h).vega-M.bs(104,100,.4,.03,.27-h).vega)/2/h,1e-5);
 ok('theta, gamma and delta satisfy the equation',v.theta+.5*.27**2*104**2*v.gamma+.03*104*v.delta-.03*v.price,0,1e-10);ok('vega = gamma S^2 sigma T',v.vega,v.gamma*104**2*.27*.4,1e-10);}

/* 6.6 hedging */
{const g=M.gauss(6),T=.25,s=.2;/* expected squared dollar gamma along the path, the key step of the root-N rule */for(const t of[.1,.2]){const[a,e]=mc(3e5,()=>{const x=100*exp(-s*s*t/2+s*sqrt(t)*g());return(M.bs(x,100,T-t,0,s).gamma*x*x)**2;}),G0=(M.bs(100,100,T,0,s).gamma*1e4)**2;ok(`mean squared dollar gamma at t=${t}`,a/G0,T/sqrt(T*T-t*t),.02);}
 {let q=0;const m=2e6;for(let i=0;i<m;i++)q+=1/sqrt(1-((i+.5)/m)**2)/m;ok('average of T/sqrt(T^2-t^2) over the life is pi/2',q,PI/2,1e-3);}
 const b=C('delta-hedging',{n:63}).S,k=[];for(let s=1;s<=12;s++)k.push(C('delta-hedging',{n:63,seed:s}).S.sd);ok('hedging error, weekly mean of 12 samples',M.mean(k),b.rule(63),.03);
 /* hedging at implied: profit equals the gamma-weighted variance gap, path by path */
 {const n=20000,dt=T/n,iv=.3,rv=.2;let x=100,c=BS(100,100,T,0,iv,'call'),h=0,I=0;const g=M.gauss(44);for(let i=0;i<n;i++){const q=M.bs(x,100,T-i*dt,0,iv,'call');c-=(q.delta-h)*x;h=q.delta;I+=.5*q.gamma*x*x*(iv*iv-rv*rv)*dt;x*=exp(-rv*rv/2*dt+rv*sqrt(dt)*g());}ok('hedged profit = half gamma S^2 (implied minus realised variance)',c+h*x-max(x-100,0),I,.05);}
 const rr=C('delta-hedging',{iv:.3,rv:.2,n:252,hv:'rv'}).S,ii=C('delta-hedging',{iv:.3,rv:.2,n:252}).S;ok('hedging at realised volatility locks the edge',rr.mean,rr.edge,.03);yes('and does so with less spread than hedging at implied',rr.sd<.5*ii.sd);
 /* trading cost: first trade plus k * E|S dDelta| */
 const tc=C('delta-hedging',{n:63,tc:.002}).S,dt=T/63;let e=.002*100*M.bs(100,100,T,0,s).delta;const z=M.gauss(8);let q=0,m=0;for(let j=0;j<2000;j++){let x=100;for(let i=1;i<63;i++){x*=exp(-s*s/2*dt+s*sqrt(dt)*z());q+=M.bs(x,100,T-i*dt,0,s).gamma*x*x;}}q/=2000;e+=.002*s*sqrt(2*dt/PI)*q;ok('average trading cost against gamma formula',tc.cost,e,.03);
 ok('Leland premium, cost 0.2% daily: price at raised volatility minus price',BS(100,100,T,0,s*sqrt(1+sqrt(2/PI)*.004/(s*sqrt(dt))),'call')-BS(100,100,T,0,s,'call'),q*.002*s*sqrt(2*dt/PI),.03);}

/* 6.7 Monte Carlo variance formulas */
{const g=M.gauss(9),D=exp(-.03),f=z=>D*max(100*exp(-.00125+.25*z)-105,0);let N=4e5,a=0,aa=0,ab=0,x=0,xx=0,ax=0;const mx=100;for(let i=0;i<N;i++){const z=g(),u=f(z),v=f(-z),s=D*100*exp(-.00125+.25*z);a+=u;aa+=u*u;ab+=u*v;x+=s;xx+=s*s;ax+=s*u;}a/=N;x/=N;const va=aa/N-a*a,rho=(ab/N-a*a)/va,{S}=C('monte-carlo-pricing',{e:5});ok('antithetic gain 1/(1+rho)',S.se**2/S.se2**2,1/(1+rho),.06);const r2=(ax/N-a*x)**2/va/(xx/N-x*x);let t=0,tt=0;const be=(ax/N-a*x)/(xx/N-x*x);for(let i=0;i<N;i++){const z=g(),y=f(z)-be*(D*100*exp(-.00125+.25*z)-100+0);t+=y;tt+=y*y;}t/=N;ok('control variate leaves 1-rho^2 of the variance',(tt/N-t*t)/va,1-r2,.01);ok('stock control variate is unbiased',t,S.bs,.05);}

/* 6.8 smile: density from the second strike derivative, Dupire */
{const v=(K,T)=>M.mertonJump(100,K,T,0,.15,.8,-.12,.1,'call'),T=60/365,h=.05,dens=k=>(v(k+h,T)-2*v(k,T)+v(k-h,T))/h/h;/* integrate against a put payoff to get the price back */const p=integ(k=>dens(k)*max(90-k,0),20,90,1400);ok('Breeden-Litzenberger density reprices the 90 put',p,M.mertonJump(100,90,T,0,.15,.8,-.12,.1,'put'),2e-3);ok('and has mean equal to the forward',integ(k=>dens(k)*k,20,220,4000),100,.02);
 /* Dupire on a known local volatility: price with sigma(S) on a grid, then recover it */
 const loc=S=>.2*(S/100)**-.5,J=600,L=log(3),dx=2*L/J,Tm=.5,k0=.4*dx*dx/.2,Nt=Math.ceil(Tm/k0),k=Tm/Nt;/* forward equation for calls in strike: C_T = half sigma(K)^2 K^2 C_KK */let c=Array.from({length:J+1},(_,j)=>max(100-100*exp(-L+j*dx),0)),prev;for(let m=1;m<=Nt;m++){prev=c;const nw=c.slice();for(let j=1;j<J;j++){const K=100*exp(-L+j*dx),s=loc(K);nw[j]=c[j]+k*.5*s*s*((c[j+1]-2*c[j]+c[j-1])/dx/dx-(c[j+1]-c[j-1])/2/dx);}c=nw;}
 const g=M.gauss(15);const[a,e]=mc(4e4,()=>{let x=100;for(let i=0;i<100;i++){const s=loc(x);x*=exp(-s*s/2*.005+s*sqrt(.005)*g());}return max(x-100,0);});ok('Dupire forward equation against simulation of the local volatility model',c[J/2],a,4*e);
 ok('total variance grows, no calendar arbitrage, on the page',C('volatility-smile').S.atm**2*60/365<C('volatility-smile').S.iv(100,365)**2?1:0,1,0);}

/* 6.9 Heston */
{ok('published value, Fang and Oosterlee (2008), T=1',O.heston(100,[100],1,0,.0175,.0398,1.5768,.5751,-.5711)[0],5.785155450,1e-7);ok('published value, Fang and Oosterlee (2008), T=10',O.heston(100,[100],10,0,.0175,.0398,1.5768,.5751,-.5711)[0],22.318945791,1e-6);
 const X=[.04,.04,2,.5,-.7],T=.5;/* characteristic function against a Runge-Kutta solution of its two equations */
 {const u=3.3,b=-.5,[v0,th,k,xi,rho]=X,mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],iu=[-b,u],u2=[u*u-b*b,2*u*b];const dD=D=>{const q=mul(D,D),z=mul(iu,D);return[-.5*(iu[0]+u2[0])+.5*xi*xi*q[0]+rho*xi*z[0]-k*D[0],-.5*(iu[1]+u2[1])+.5*xi*xi*q[1]+rho*xi*z[1]-k*D[1]];};let D=[0,0],I=[0,0];const m=4000,h=T/m,ad=(a,b,s)=>[a[0]+s*b[0],a[1]+s*b[1]];for(let i=0;i<m;i++){const a=dD(D),b2=dD(ad(D,a,h/2)),c=dD(ad(D,b2,h/2)),d=dD(ad(D,c,h)),n=[0,1].map(j=>D[j]+h/6*(a[j]+2*b2[j]+2*c[j]+d[j]));const mid=ad(ad(D,n,1),[0,0],0);I=[I[0]+k*th*h*mid[0]/2,I[1]+k*th*h*mid[1]/2];D=n;}const R=I[0]+v0*D[0],J=I[1]+v0*D[1],z=O.hcf(u,b,T,...X);ok('characteristic function, real part, by Runge-Kutta',z[0],exp(R)*Math.cos(J),1e-7);ok('characteristic function, imaginary part',z[1],exp(R)*Math.sin(J),1e-7);}
 /* the two-probability form C = S P1 - K P2 used in the chapter */
 const P2=K=>.5+integ(u=>{const z=O.hcf(u,0,T,...X),x=u*log(100/K);return(z[0]*Math.sin(x)+z[1]*Math.cos(x))/u;},1e-6,150,30000)/PI,P1=K=>.5+integ(u=>{const z=O.hcf(u,-1,T,...X),x=u*log(100/K);return(z[0]*Math.sin(x)+z[1]*Math.cos(x))/u;},1e-6,150,30000)/PI;for(const K of[85,110])ok(`S P1 - K P2 at strike ${K}`,100*P1(K)-K*P2(K),O.heston(100,[K],T,0,...X)[0],1e-5);
 ok('phi(-i) = 1: the discounted stock is a martingale',O.hcf(0,-1,T,...X)[0],1,1e-10);
 {const g=M.gauss(33),N=6e4,m=100,dt=T/m,[v0,th,k,xi,rho]=X;const[a,e]=mc(N,()=>{let v=v0,x=0;for(let i=0;i<m;i++){const z=g(),y=rho*z+sqrt(1-rho*rho)*g(),p=max(v,0);x+=-p/2*dt+sqrt(p*dt)*z;v+=k*(th-p)*dt+xi*sqrt(p*dt)*y;}return max(90-100*exp(x),0);});ok('Heston 90 put by simulation',O.heston(100,[90],T,0,...X)[0]-10,a,4*e+.02);}
 const lo=O.hiv([90,100,110],T,.09,.04,2,.001,-.5);ok('no volatility of variance: flat smile',max(...lo)-min(...lo),0,2e-4);ok('at the average variance',lo[1],O.hbar(T,.09,.04,2),1e-4);
 const s=C('stochastic-volatility',{rho:0}).S;ok('zero correlation: symmetric in log strike',O.hiv([100/1.1],T,.04,.04,2,.5,0)[0],O.hiv([110],T,.04,.04,2,.5,0)[0],1e-6);
 /* long-run variance moments of the CIR process */
 {const g=M.gauss(12),k=2,th=.04,xi=.3,dt=1/200;let v=th,a=0,b=0,N=2e6;for(let i=0;i<N;i++){v=max(v+k*(th-v)*dt+xi*sqrt(v*dt)*g(),0);a+=v;b+=v*v;}a/=N;ok('CIR long-run mean',a,th,.0015);ok('CIR long-run variance theta xi^2/(2 kappa)',b/N-a*a,th*xi*xi/2/k,1.2e-4);}}

/* 6.10 exotics */
{const r=.03,s=.25,g=M.gauss(71),u=M.rng(72);/* continuous barrier by simulation: end points only, with the exact chance that the bridge between them touches */
 for(const[K,H]of[[100,85],[100,95],[90,95]]){const[a,e]=mc(4e5,()=>{const x=r-s*s/2+s*g(),h=log(H/100);if(x<=h)return 0;const p=1-exp(-2*h*(h-x)/(s*s));return exp(-r)*p*max(100*exp(x)-K,0);});ok(`knock-out call, K=${K}, H=${H}`,O.doc(100,K,H,1,r,s),a,4*e);}
 {const f=(S,T)=>O.doc(S,100,85,T,r,s),h=.02,V=f(96,.6);ok('knock-out formula solves the Black-Scholes equation',-(f(96,.6001)-f(96,.5999))/2e-4+.5*s*s*96**2*(f(96+h,.6)-2*V+f(96-h,.6))/h/h+r*96*(f(96+h,.6)-f(96-h,.6))/2/h-r*V,0,1e-3);ok('and is zero at the barrier',f(85.0000001,.6),0,1e-6);}
 const bk=C('exotic-options',{n:12}).S;ok('monthly checks against the Broadie-Glasserman-Kou shift',bk.est,O.doc(100,100,85*exp(-.5826*s*sqrt(1/12)),1,r,s),4*bk.se+.03);
 {const c=k=>BS(100,k,1,r,s,'call'),h=.001;ok('digital as the limit of call spreads',O.digital(100,100,1,r,s),(c(100-h)-c(100+h))/2/h,1e-7);}
 for(const N of[4,12]){const c=100,G=[],A=[];const[a,e]=mc(3e5,()=>{let x=0,l=0,z=0;for(let i=0;i<N;i++){x+=(r-s*s/2)/N+s/sqrt(N)*g();l+=x;z+=exp(x);}A.push(exp(-r)*max(100*z/N-c,0));return exp(-r)*max(100*exp(l/N)-c,0);});ok(`geometric average call, ${N} dates`,O.geo(100,100,1,r,s,N),a,4*e);const m=M.mean(A),q=M.sd(A)/sqrt(A.length);ok(`ordinary average call, ${N} dates, lognormal approximation`,O.asian(100,100,1,r,s,N),m,4*q+.03);}
 ok('one averaging date is a plain call',O.asian(100,100,1,r,s,1),BS(100,100,1,r,s,'call'),1e-9);ok('volatility of a continuous average',sqrt(1001*2001/6/1e6),1/sqrt(3),1e-3);{const[a,e]=mc(5e4,()=>{let x=0,z=0;for(let i=0;i<200;i++){x+=sqrt(1/200)*g();z+=x/200;}return z*z;});ok('variance of averaged Brownian motion is T/3',a,1/3,4*e+.003);}
 {const[a,e]=mc(3e5,()=>{const x=r-s*s/2+s*g(),m=(x-sqrt(x*x-2*s*s*log(1-u())))/2;/* exact minimum of the bridge */return exp(-r)*(100*exp(x)-100*exp(m));});ok('lookback call, watched all the time',O.look(100,1,r,s),a,4*e);}
 {const[a,e]=mc(3e5,()=>{let x=0,m=0;for(let i=0;i<12;i++){x+=(r-s*s/2)/12+s/sqrt(12)*g();if(x<m)m=x;}return exp(-r)*100*(exp(x)-exp(m));});ok('lookback call, 12 dates, Spitzer identity',O.lookN(100,1,r,s,12),a,4*e);}
 yes('daily lookback is below the continuous one',O.lookN(100,1,r,s,252)<O.look(100,1,r,s));
 for(const ty of['barrier','digital','asian','look']){const{S}=C('exotic-options',{ty,n:252,seed:4});ok(`page simulation, ${ty}`,S.est,S.price,4*S.se+(ty==='barrier'?.25:.02));}}
/* numbers printed in the chapters that no chart shows */
{const N=M.cdf,D=(a,b,t,n)=>ok('text: '+n,a,b,t);
 D(2000*exp(.045*.75),2068.65,.01,'gold forward');D((50-exp(-.015)-exp(-.045))*exp(.06),51.03,.005,'forward with two dividends');D(108*exp(-.01)-106*exp(-.025),3.54,.005,'value of an old forward');D(99.9*exp(.04),103.98,.005,'band, lower');D(100.1*exp(.06),106.29,.005,'band, upper');
 D(BS(103,100,5/365,.03,.25,'call'),3.28,.005,'right too late');D(C('option-payoffs',{st:'straddle',S:105,d:80,v:.12}).S.now(105),-3.24,.005,'volatility crush');
 const t2=M.crr(100,105,1,.05,.3,2,'put',true,true).nodes;D(t2[1][0].v,24.11,.005,'two-step tree, exercised node');D(t2[0][0].v,12.80,.005,'two-step American put');D(O.tree(105,.05,.3,2,false,false),11.55,.005,'two-step European put');
 D(BS(50,55,.5,.04,.3,'call'),2.71,.005,'exercise call');D(BS(50,55,.5,.04,.3,'put'),6.62,.005,'exercise put');D(100*exp(.1)*N(.6)-100*N(.4),14.67,.005,'real-world expected payoff');{const g=M.gauss(5),[a,e]=mc(3e5,()=>exp(-.05)*(100*exp(.03+.2*g()))**2);D(a,1e4*exp(.09),4*e,'squared payoff by simulation');}
 D(M.bs(60,100,1,.05,.2,'put').theta/365,.0123,5e-5,'deep put has positive theta');{let v=0,g=0,sv=0,sg=0;for(let x=70;x<130;x+=.01){const q=M.bs(x,100,1,.03,.25,'call');if(q.vega>v){v=q.vega;sv=x;}if(q.gamma>g){g=q.gamma;sg=x;}}D(sv,100.13,.02,'peak of vega by search');D(sg,88.4,.05,'peak of gamma by search');}
 {const q=M.bs(100,100,.25,0,.2,'call'),b=M.bs(104,100,.25*12/13,0,.2,'call');D(q.price-b.price+4*q.delta,-.161,.001,'hedged week, share at 104');}
 {/* importance sampling, exercise 5 */const K=200,g=M.gauss(8),f=z=>exp(-.03)*max(100*exp(-.00125+.25*z)-K,0),[a,e]=mc(2e5,()=>{const z=2.777+g();return f(z)*exp(-2.777*z+2.777**2/2);});D(a,BS(100,K,1,.03,.25,'call'),4*e,'importance sampling is unbiased');D(e*sqrt(2e5),.0533,.001,'its standard deviation');}
 {const f=n=>.25/n/n+256*n/1e8;let b=1;for(let n=1;n<1e3;n++)if(f(n)<f(b))b=n;D(b,58,0,'best number of Euler steps');}
 {/* rule of two: implied slope is half the local slope */const loc=x=>.2*exp(-.5*x),J=1200,L=log(3),dx=2*L/J,k0=.4*dx*dx/.12,m=Math.ceil(.25/k0),k=.25/m;let c=Array.from({length:J+1},(_,j)=>max(100-100*exp(-L+j*dx),0));for(let q=0;q<m;q++){const w=c.slice();for(let j=1;j<J;j++)w[j]=c[j]+k*.5*loc(-L+j*dx)**2*((c[j+1]-2*c[j]+c[j-1])/dx/dx-(c[j+1]-c[j-1])/2/dx);c=w;}const iv=j=>M.iv(c[J/2+j],100,100*exp(j*dx),.25,0,'call');D((iv(55)-iv(-55))/(110*dx),-.05,.001,'local volatility twice as steep as implied');}
 {const h=O.heston(100,[90,100,110],.5,0,.04,.04,2,.5,-.7);D(h[0]-10,2.118,5e-4,'Heston 90 put');D(h[1],5.181,5e-4,'Heston 100 call');D(h[2],1.230,5e-4,'Heston 110 call');const i=O.hiv([80,100,125],.5,.04,.04,2,.8,0);D(i[0],.222,5e-4,'symmetric smile, wing');D(i[1],.175,5e-4,'symmetric smile, centre');const s=O.hiv([99.5,100.5],1/365,.04,.04,2,.5,-.7);D((s[1]-s[0])/log(100.5/99.5),-.4375,.01,'short-expiry skew rho xi / 4 sigma');}
 {const r=.03,s=.25,nu=r-s*s/2,u=M.rng(6),g=M.gauss(7),h=log(.85),q=N((h-nu)/s)+.85**(2*nu/s/s)*N((h+nu)/s),[a,e]=mc(3e5,()=>{const x=nu+s*g();return x<=h?1:exp(-2*h*(h-x)/s/s);});D(q,.517,5e-4,'chance of touching 85');D(q,a,4*e,'the same by simulation');
  const uo=(S,U,s)=>{const A=x=>O.gapCall(x,100,100,1,r,s)-O.gapCall(x,100,U,1,r,s);return A(S)-(U/S)**(2*r/s/s-1)*A(U*U/S);};for(const[S,v,p]of[[100,.15,4.48],[100,.25,2.18],[100,.35,1.04],[120,.25,1.05]]){D(uo(S,130,v),p,.005,`up-and-out call, share ${S}, volatility ${v}`);const l=log(130/S),m=r-v*v/2,[a,e]=mc(2e5,()=>{const x=m+v*g();return x>=l?0:exp(-r)*(1-exp(-2*l*(l-x)/v/v))*max(S*exp(x)-100,0);});D(uo(S,130,v),a,4*e,'  by simulation');}
  D(O.doc(95.5,90,95,5/365,r,s),1.22,.005,'knock-out next to its barrier');D((O.doc(95.51,90,95,5/365,r,s)-O.doc(95.49,90,95,5/365,r,s))/.02,2.42,.01,'its delta');}}
/* numbers and formulas added when the chapters were revised */
{const N=M.cdf,D=(a,b,t,n)=>ok('revision: '+n,a,b,t),T=90/365,c=(K,t=T)=>BS(100,K,t,.03,.25,'call'),p=K=>BS(100,K,T,.03,.25,'put');
 D(1e4*exp(.06),10618,.5,'copper quote');D(110*exp(-.02)-100*exp(-.02),9.80,.005,'forward after a jump to 110');
 D(c(90)-2*c(100)+c(110),3.03,.005,'butterfly');D(p(80)-p(90)-c(110)+c(120),-2.36,.005,'iron condor, legs in the table');D(c(100,180/365),7.70,.005,'call with 180 days');
 {/* a longer European call is never cheaper */const r=M.rng(9);let w=0;for(let i=0;i<3000;i++){const K=60+80*r(),t=.05+r(),q=.08*r(),s=.05+.5*r();w=max(w,BS(100,K,t,q,s,'call')-BS(100,K,t+r(),q,s,'call'));}D(max(w,0),0,1e-9,'more time never makes a call cheaper');}
 {/* tree with a dividend yield against the closed formula */const S=100,K=105,r=.05,q=.02,s=.3,n=2000,dt=1/n,u=exp(s*sqrt(dt)),d=1/u,pr=(exp((r-q)*dt)-d)/(u-d),v=[];for(let j=0;j<=n;j++)v[j]=max(S*u**j*d**(n-j)-K,0);for(let i=n-1;i>=0;i--)for(let j=0;j<=i;j++)v[j]=exp(-r*dt)*(pr*v[j+1]+(1-pr)*v[j]);D(v[0],O.bsq(S,K,1,r,q,s).price,.005,'tree probability with a dividend yield');}
 D(M.iv(12,100,100,1,.05,'call'),.241,5e-4,'implied volatility of a call at 12');
 for(const[d,g,v,th,lo,hi]of[[90,.032,.197,-.031,.39,.70],[30,.056,.114,-.052,.26,.77],[7,.115,.055,-.103,.07,.93]]){/* by finite differences of the price */const f=(S,t=d/365,s=.25)=>BS(S,100,t,.03,s,'call'),h=.01,del=S=>(f(S+h)-f(S-h))/2/h;D((f(100+h)-2*f(100)+f(100-h))/h/h,g,6e-4,`gamma, ${d} days`);D((f(100,d/365,.2501)-f(100,d/365,.2499))/.0002/100,v,6e-4,`vega, ${d} days`);D(-(f(100,d/365+1e-6)-f(100,d/365-1e-6))/2e-6/365,th,6e-4,`theta, ${d} days`);D(del(95),lo,.0051,`delta at 95, ${d} days`);D(del(105),hi,.0051,`delta at 105, ${d} days`);}
 {const f=r=>BS(100,100,T,r,.25,'call'),g=r=>BS(100,100,T,r,.25,'put'),h=1e-5;D((f(.03+h)-f(.03-h))/2/h/100,.122,5e-4,'rho per point');D((f(.03+h)-f(.03-h)-g(.03+h)+g(.03-h))/2/h,100*T*exp(-.03*T),1e-5,'rho of call minus rho of put');const u=(ty,t)=>BS(100,100,t,.03,.25,ty),th=ty=>-(u(ty,T+1e-5)-u(ty,T-1e-5))/2e-5;D(th('put')-th('call'),3*exp(-.03*T),1e-4,'theta of put minus theta of call');}
 D(BS(98,100,T,.03,.25,'call')-c(100),-1.03,.005,'a fall of 2%');D(-.5*.0625*1e4*.0319/365,-.027,5e-4,'theta without the interest');
 D(BS(100,100,.25,0,.3,'call')-BS(100,100,.25,0,.2,'call'),1.99,.005,'sold at 30%, realised 20%');
 {const g=M.gauss(21),[a,e]=mc(4e5,()=>{const s=100*exp(-.00125+.25*g());return s>105?exp(-.03)*s/100:0;});D(a,M.bs(100,105,1,.03,.25,'call').delta,4*e,'pathwise delta by simulation');D(M.bs(100,105,1,.03,.25,'call').delta,.520,5e-4,'pathwise delta, value');}
 D(sqrt((.22**2*.5-.2**2*.25)/.25),.238,5e-4,'forward volatility');
 D((400-289)/34,3.26,.005,'variance swap, 20 against 17');{/* an old variance swap: first half realised 20, the second half simulated at 16, 126 days */const g=M.gauss(22),[a,e]=mc(2e4,()=>{let v=0;for(let i=0;i<126;i++)v+=(g()*.16/sqrt(252))**2;return(.5*400+.5*v*2e4-289)/34;});D((.5*400+.5*256-289)/34,1.15,.005,'value of an old variance swap');D(a,(.5*400+.5*256-289)/34,4*e,'the same by simulation');}
 {/* up-and-out put by the image solution, against bridge simulation */const r=.03,s=.25,H=115,P=S=>BS(S,100,1,r,s,'put'),v=P(100)-(100/H)**(1-2*r/s/s)*P(H*H/100),g=M.gauss(23),l=log(H/100),[a,e]=mc(4e5,()=>{const x=r-s*s/2+s*g();return x>=l?0:exp(-r)*(1-exp(-2*l*(l-x)/s/s))*max(100-100*exp(x),0);});D(P(100),8.39,.005,'plain put');D(v,6.94,.005,'up-and-out put');D(v,a,4*e,'up-and-out put by simulation');D(O.asian(100,100,1,r,s,252),6.45,.005,'call on the daily average');D(O.digital(100,100,1,r,s)*10,4.83,.005,'digital that pays 10');}
 {const R=Q.ratelab,v=R.match(.03,.009,2),b=(ty,T)=>R.price(ty,.03,.035,T,t=>R.black(.03,.035,.302,t));D(R.price('swn',.03,.035,2,t=>R.black(.03,.035,v,t))*1e4,144.3,.3,'swaption');D(M.sum([2,3,4,5,6].map(t=>b('cpl',t)))*1e4,228,.5,'cap on the same periods');}}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
