/* node tests/core.test.mjs
   Every closed formula on the site is checked by a second route: simulation, brute force or finite differences. */
import{load}from'../tools/load.mjs';const w=load();
const{M,MK,Q}=w;let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const C=(id,o={})=>{const c=Q.concepts.find(x=>x.id===id),P={...Q.defaults(c),seed:3,...o};return{P,S:c.compute(P)};};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
/* special functions */
ok('normal cdf at 1.96',M.cdf(1.96),.9750021048517795,1e-13);ok('normal cdf at -6',M.cdf(-6)*1e9,.9865876450377,1e-8);ok('inverse normal',M.inv(.999),3.090232306167813,1e-10);
ok('t cdf, nu 3.5, by integration',M.tcdf(-2,3.5),.5-integ(x=>M.tpdf(x,3.5),0,2),1e-8);ok('t density integrates to 1',integ(x=>M.tpdf(x,5),-300,300,400000),1,1e-6);ok('beta cdf',M.ibeta(.3,2.5,4),integ(x=>M.betapdf(x,2.5,4),0,.3),1e-6);
{const g=M.gauss(5),r=M.rng(6),x=Array.from({length:4e5},()=>M.trand(g,r,6));ok('t sampler variance',M.variance(x),1.5,.03);}
/* Black-Scholes: greeks by finite differences, parity, and price by integration */
for(const ty of['call','put']){const a=[104,100,.4,.03,.27],b=(i,h)=>{const x=[...a];x[i]+=h;return M.bs(...x,ty).price;},v=M.bs(...a,ty),d=(i,h)=>(b(i,h)-b(i,-h))/2/h;ok(ty+' delta',v.delta,d(0,1e-3),1e-7);ok(ty+' gamma',v.gamma,(b(0,.01)-2*b(0,0)+b(0,-.01))/1e-4,1e-6);ok(ty+' theta',v.theta,-d(2,1e-4),1e-5);ok(ty+' rho',v.rho,d(3,1e-4),1e-5);ok(ty+' vega',v.vega,d(4,1e-4),1e-5);
 ok(ty+' price by integration',v.price,Math.exp(-.012)*integ(z=>{const s=104*Math.exp((.03-.27**2/2)*.4+.27*Math.sqrt(.4)*z);return M.pdf(z)*Math.max(ty==='call'?s-100:100-s,0);},-9,9),1e-5);}
ok('implied vol round trip',M.iv(M.bs(100,85,.2,.01,.33,'put').price,100,85,.2,.01,'put'),.33,1e-8);ok('CRR to Black-Scholes',M.crr(100,105,1,.05,.3,2000,'put',false).price,M.bs(100,105,1,.05,.3,'put').price,5e-3);
ok('American put, published 6.0904 (S=K=100, r=5%, vol=20%)',M.crr(100,100,1,.05,.2,2000,'put',true).price,6.0904,2e-3);
{/* Merton jump price by simulation */const r=M.rng(9),g=M.gauss(r),l=.8,m=-.12,d=.1,s=.15,T=.5,k=Math.exp(m+d*d/2)-1;let a=0,q=0;const N=4e5;for(let i=0;i<N;i++){const j=M.poisson(r,l*T),S=100*Math.exp((-l*k-s*s/2)*T+s*Math.sqrt(T)*g()+j*m+Math.sqrt(j)*d*g()),p=Math.max(95-S,0);a+=p;q+=p*p;}a/=N;ok('Merton jump put',M.mertonJump(100,95,T,0,s,l,m,d,'put'),a,4*Math.sqrt((q/N-a*a)/N));}
/* concepts */
{const{S}=C('random-walk');ok('random walk spread',S.sd,1,.04);}
{const{P,S}=C('geometric-brownian-motion');ok('GBM mean',M.mean(S.end),S.mean,4*M.sd(S.end)/Math.sqrt(8000));ok('GBM median',M.quantile(S.end,.5)/S.med,1,.04);ok('GBM loss chance',S.end.filter(x=>x<100).length/8000,S.loss,.02);}
{const{S}=C('ito-and-siegel');ok('Ito: mean of 1/S',S.mc[7]/S.r,1,.03);ok('the common mistake is far off',Math.abs(S.mc[7]/S.w-1)>.1?1:0,1,0);}
{const{P,S}=C('mean-reversion',{k:1.3});const g=M.gauss(4),x=[];for(let i=0;i<20000;i++){let v=P.x0;for(let j=0;j<400;j++)v+=-P.k*v*(1/400)+P.s*Math.sqrt(1/400)*g();x.push(v);}ok('OU mean at 1y, Euler',M.mean(x),P.x0*Math.exp(-P.k),.02);ok('OU deviation at 1y, Euler',M.sd(x),S.v(1),.01);}
{const{P,S}=C('jump-diffusion'),r=M.rng(8),g=M.gauss(r),L=P.l/12,x=Array.from({length:4e5},()=>{const j=M.poisson(r,L);return P.s/Math.sqrt(12)*g()+j*P.m+Math.sqrt(j)*P.d*g()-L*P.m;}),sd=M.sd(x);ok('jump volatility',sd*Math.sqrt(12),S.vol,.002);ok('jump kurtosis',M.mean(x.map(v=>v**4))/sd**4-3,S.ku,.15);ok('jump tail',x.filter(v=>v<-3.5*S.sd).length/4e5,S.tail(-3.5*S.sd),4e-4);ok('jump density',integ(S.dens,-1.5,1.5),1,1e-6);}
{const{P,S}=C('volatility-clustering',{a:.1,b:.8});const g=M.gauss(12),V=1;let h=V;const r=[];for(let i=0;i<2e6;i++){const e=Math.sqrt(h)*g();r.push(e*e);h=V*.1+.1*e*e+.8*h;}const m=M.mean(r);ok('GARCH kurtosis',M.mean(r.map(x=>x*x))/m**2-3,S.ku,.12);let a=0,b=0;for(let i=1;i<r.length;i++){a+=(r[i]-m)*(r[i-1]-m);b+=(r[i]-m)**2;}ok('GARCH first autocorrelation',a/b,S.r1,.02);}
{const{S}=C('markov-chains');let p=1;for(let i=0;i<5000;i++)p=p*.985+(1-p)*.05;ok('stationary share',p,S.pi,1e-10);}
{const{S}=C('delta-hedging',{n:63});ok('hedging error vs rule of thumb',S.sd,S.rule(63),.05);const b=C('delta-hedging',{iv:.3,rv:.2,n:63}).S;ok('volatility seller edge',b.mean,b.edge,.12);}
{const{S}=C('monte-carlo-pricing',{e:5});ok('MC price',S.est,S.bs,4*S.se);ok('mirrored MC price',S.est2,S.bs,4*S.se2);}
for(const nu of[3.5,8]){const{P,S}=C('value-at-risk',{nu}),f=x=>M.tpdf(x/S.sc,nu)/S.sc,pr=integ(f,-400*P.v,-S.vt,400000);ok('VaR tail mass, nu '+nu,pr,.01,2e-6);ok('expected shortfall, nu '+nu,-integ(x=>x*f(x),-4000*P.v,-S.vt,2000000)/.01,S.et,S.et*.003);}
{const{P,S}=C('sharpe-and-drawdown',{S:.5,v:.2}),g=M.gauss(2);let c=0;for(let i=0;i<2e5;i++)if((.5*.2-.02)+.2*g()<0)c++;ok('chance of a losing year',c/2e5,S.ly,.004);}
{const{P,S}=C('kelly-criterion',{p:.55,b:1.5});let best=0,m=-9;for(let f=0;f<.99;f+=.0005)if(S.G(f)>m){m=S.G(f);best=f;}ok('Kelly fraction by search',best,S.k,6e-4);}
{const{P,S}=C('diversification',{n:7,rho:.35});let v=0;for(let i=0;i<7;i++)for(let j=0;j<7;j++)v+=(i===j?1:.35)*P.s**2/49;ok('diversification formula',Math.sqrt(v),S.v,1e-12);}
{const k=[];for(let s=0;s<60;s++)k.push(C('backtest-overfitting',{n:100,y:4,seed:s}).S);ok('expected best Sharpe',M.mean(k.map(S=>S.sh[S.m])),k[0].ex(100),.06);ok('live Sharpe of the winner',M.mean(k.map(S=>S.live[S.m])),0,.3);}
{const{S}=C('principal-components',{r:-.4,a:2,b:.7}),A=4,B=.49,D=-.4*1.4;ok('eigenvalue equation',A*S.v[0]+D*S.v[1],S.l1*S.v[0],1e-10);ok('second row',D*S.v[0]+B*S.v[1],S.l1*S.v[1],1e-10);}
{const{P,S}=C('duration-convexity'),h=1e-4;ok('duration',S.d,-(S.p(P.y0+h)-S.p(P.y0-h))/2/h/S.p0,1e-4);ok('convexity',S.c,(S.p(P.y0+h)-2*S.p0+S.p(P.y0-h))/h/h/S.p0,1e-2);}
{const{S}=C('yield-curve',{b2:.05});ok('yield is the average forward',S.y(7),integ(S.f,0,7)/7,1e-9);}
{let g=0,t=0,s=0;const r=M.rng(77),u=(a,b)=>a+(b-a)*r();for(let k=0;k<60;k++){let P;do{P={mu1:u(-.05,.25),mu2:u(-.05,.25),mu3:u(-.05,.25),s1:u(.03,.5),s2:u(.03,.5),s3:u(.03,.5),r12:u(-.95,.95),r13:u(-.95,.95),r23:u(-.95,.95),rf:u(0,.08)};}while(MK.det3([[1,P.r12,P.r13],[P.r12,1,P.r23],[P.r13,P.r23,1]])<.01);const m=MK.makeModel(P),sh=MK.prepShort(m),a=MK.gmvLong(m,sh),b=MK.tanLong(m,sh);for(let i=0;i<=150;i++)for(let j=0;j<=150-i;j++){const p=MK.port([i/150,j/150,(150-i-j)/150],m);g=Math.max(g,a.vol-p.vol);t=Math.max(t,p.sh-b.sh);s=Math.max(s,sh.gmv.vol-p.vol);}}ok('no grid portfolio beats minimum variance',g,0,1e-12);ok('no grid portfolio beats best Sharpe',t,0,1e-12);ok('short-allowed minimum is lower still',s,0,1e-12);}
/* puzzles: stated answer and the formula for every slider value, against the experiment */
for(const p of Q.puzzles.filter(p=>p.trial)){const D=Q.defaults(p),tr=(P,N,seed)=>{const st=Q.fresh(p,P,seed);let a=0,b=0;for(let i=0;i<N;i++){const v=p.trial(st.r,P,st);a+=v;b+=v*v;}a/=N;return[a,Math.sqrt(Math.max(0,b/N-a*a)/N)];};
 const base=p.id==='dice-reroll'?{a:5,b:4}:D;if(!['birthday','secretary','st-petersburg'].includes(p.id)){const[a,s]=tr(base,p.id==='prisoners'?3e4:6e4,31);ok('puzzle '+p.id,a,p.answer,4*s+1e-9);}
 if(p.exact)for(const c of p.controls)for(const v of c.seg?c.seg.map(x=>x[0]):[c.min,c.max]){const P={...D,[c.k]:v},[a,s]=tr(P,1.5e4,17);ok(`puzzle ${p.id}, ${c.k}=${v}`,a,p.exact(P),4*s+1e-3);}}
{const b=Q.puzzles.find(p=>p.id==='birthday');ok('birthday: 22 is not enough, 23 is',b.exact({n:22})<.5&&b.exact({n:23})>.5?1:0,1,0);const s=Q.puzzles.find(p=>p.id==='secretary');let m=0,k=0;for(let i=0;i<=90;i++)if(s.exact({k:i})>m){m=s.exact({k:i});k=i;}ok('secretary: best cut-off',k,37,0);
 let e=0;for(let i=1;i<=60;i++)e+=2**-i*2**Math.min(i,20);ok('st petersburg sum',e,21,1e-9);let pr=1;for(let i=51;i<=100;i++)pr-=1/i;ok('prisoners sum',pr,Q.puzzles.find(p=>p.id==='prisoners').answer,1e-6);
 const memo={},f=(e,n)=>{if(n===0)return 0;if(e===1)return n;const K=e+','+n;if(memo[K])return memo[K];let b=1e9;for(let x=1;x<=n;x++)b=Math.min(b,1+Math.max(f(e-1,x-1),f(e,n-x)));return memo[K]=b;};ok('egg drop by dynamic programming',f(2,100),14,0);
 let lo=1;for(let r=-1;r<=1;r+=1e-4)if(MK.det3([[1,.9,r],[.9,1,.8],[r,.8,1]])>=0){lo=r;break;}ok('lowest correlation by search',lo,Q.puzzles.find(p=>p.id==='correlation-bounds').answer,2e-4);}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
