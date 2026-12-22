/* node tests/processes.test.mjs
   Part 4, random processes. Every formula of the charts and chapters is checked by a second route: enumeration,
   recursion, simulation, numerical integration or an ordinary differential equation. */
import{load}from'../tools/load.mjs';const{M,Q}=load();let bad=0,n=0;
const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const C=(id,o={})=>{const c=Q.concepts.find(x=>x.id===id),P={...Q.defaults(c),seed:c.seed||1,...o};return{P,S:c.compute(P)};};
const{exp,sqrt,log,abs,PI}=Math,N=x=>M.cdf(x),phi=x=>exp(-x*x/2)/sqrt(2*PI);
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;},EZ=f=>integ(z=>f(z)*phi(z),-12,12,24000);
/* a generator of our own, so that the tests do not lean on the site's */
const mk=seed=>{let a=seed*7+1>>>0,b=362436069,c=521288629,d=88675123;const u=()=>{const t=a^a<<11;a=b;b=c;c=d;d=(d^d>>>19^t^t>>>8)>>>0;return d/4294967296;};for(let i=0;i<20;i++)u();let k=null;const g=()=>{if(k!==null){const x=k;k=null;return x;}const r=sqrt(-2*log(1-u())),v=2*PI*u();k=r*Math.sin(v);return r*Math.cos(v);};return{u,g,p:l=>{let i=0,p=exp(-l),s=p;const x=u();while(x>s&&i<999){i++;p*=l/i;s+=p;}return i;}};};
const stat=a=>{let m=0,v=0;for(const x of a)m+=x;m/=a.length;for(const x of a)v+=(x-m)**2;return{m,v:v/(a.length-1),sd:sqrt(v/(a.length-1)),se:sqrt(v/(a.length-1)/a.length)};};
const binom=(n,k)=>exp(M.lgamma(n+1)-M.lgamma(k+1)-M.lgamma(n-k+1)-n*Math.LN2),tail=(k,n)=>{let s=0;for(let u=0;u<=n;u++)if(2*u-n>=k)s+=binom(n,u);return s;};

console.log('\n4.1 random walk');
{const{S}=C('random-walk',{seed:3}),ex=tail(8,64)+tail(9,64);ok('share of walks touching the level, page vs binomial',S.touch,ex,.03);ok('half of them end above',S.above,ex/2,.025);ok('spread at time 1',S.sd,1,.04);ok('exact touch probability in the text',ex,.3211,5e-5);ok('limit in the text',2*(1-N(1)),.3173,5e-5);
 let c=0,c16=0;for(let b=0;b<1024;b++){let s=0;for(let i=0;i<10;i++){s+=b>>i&1?1:-1;if(s>=4){c++;break;}}}ok('walk of 10 reaching +4, by listing all paths',c,232,0);
 for(let b=0;b<65536;b++){let s=0;for(let i=0;i<16;i++){s+=b>>i&1?1:-1;if(s>=4){c16++;break;}}}ok('mirror argument, 16 flips, all paths',c16/65536,tail(4,16)+tail(5,16),1e-9);
 const r=mk(1),q=[],mx=[];for(let k=0;k<20000;k++){let s=0;for(let i=0;i<64;i++)s+=(r.g()/8)**2;q.push(s);}const z=stat(q);ok('quadratic variation, mean',z.m,1,5*z.se);ok('quadratic variation, variance 2t²/n',z.v,2/64,.0015);ok('fourth moment of a normal',EZ(z=>z**4),3,1e-9);
 /* chance that a bridge hits the barrier: recursion on a fine lattice with an absorbing level */
 const n0=6400,a=80,b=40;let free=new Float64Array(2*n0+1),st=new Float64Array(2*n0+1);free[n0]=st[n0]=1;const lo=n0-520,hi=n0+520;for(let i=0;i<n0;i++){const f2=new Float64Array(2*n0+1),s2=new Float64Array(2*n0+1);for(let j=lo;j<=hi;j++){f2[j]=.5*(free[j-1]+free[j+1]);if(j<n0+a)s2[j]=.5*(st[j-1]+st[j+1]);}free=f2;st=s2;}ok('barrier hit between two dates, lattice recursion',1-st[n0+b]/free[n0+b],exp(-1),2e-3);
 ok('average maximum',integ(a=>2*(1-N(a)),0,12),sqrt(2/PI),1e-7);}

console.log('\n4.2 martingales');
/* exact distribution of the evening, round by round */
const evening=(ty,n,B,G,p)=>{let st=new Map([['0,1',1]]),fin=new Map(),stake=0;const add=(m,k,v)=>m.set(k,(m.get(k)||0)+v);for(let i=0;i<n;i++){const nx=new Map();for(const[k,q]of st){const[x,b]=k.split(',').map(Number);stake+=q*b;for(const[w,pr]of[[1,p],[0,1-p]]){const y=w?x+b:x-b,c=ty==='dbl'?(w?1:2*b):1;if(c>B+y||(ty==='stop'&&y>=G))add(fin,y,q*pr);else add(nx,y+','+c,q*pr);}}st=nx;}for(const[k,q]of st)add(fin,+k.split(',')[0],q);let m=0,up=0,dn=0,ls=0;for(const[x,q]of fin){m+=x*q;if(x>0)up+=q;if(x<0){dn+=q;ls+=x*q;}}return{m,up,loss:ls/dn,stake};};
{const e=evening('dbl',50,63,0,.5),{S}=C('martingales');ok('doubling is worth nothing, exact recursion',e.m,0,1e-10);ok('share ahead, quoted in the text',e.up,.674,5e-4);ok('average loss, quoted in the text',e.loss,-50.58,.005);ok('page: share ahead',S.up,e.up,.03);ok('page: average result',S.mean,0,4*S.se);
 for(const[ty,n1,B,G,p]of[['dbl',250,255,10,.486],['flat',100,31,10,.45],['stop',100,31,5,.55]]){const e=evening(ty,n1,B,G,p),{S}=C('martingales',{ty,n:n1,B,G,p});ok(`average = edge × staked, ${ty}`,e.m,(2*p-1)*e.stake,1e-9);ok(`page average, ${ty}`,S.mean,e.m,4*S.se);ok(`page money staked, ${ty}`,S.stake/e.stake,1,.05);}
 /* gambler's ruin as a linear system, solved by elimination */
 const ruin=(B,G,p)=>{const m=B+G-1,q=1-p,solve=(d,last)=>{const c=[],r=[];for(let i=0;i<m;i++){const den=1-(i?q*c[i-1]:0);c[i]=p/den;r[i]=(d+(i===m-1?p*last:0)+(i?q*r[i-1]:0))/den;}const x=new Array(m);for(let i=m-1;i>=0;i--)x[i]=r[i]+(i<m-1?c[i]*x[i+1]:0);return x[B-1];};return[solve(0,1),solve(1,0)];};
 const[a,d]=ruin(31,5,.5);ok('fair ruin probability',a,31/36,1e-10);ok('fair ruin duration',d,155,1e-8);const k=19/18,[r1]=ruin(100,100,18/37);ok('roulette, bets of 1',r1,(1-k**100)/(1-k**200),1e-10);
 let w=0;for(let b=0;b<4;b++)for(const e of[1,-1]){const s=(b&1?1:-1)+(b&2?1:-1);if(s===2)w+=.5*((s+e)**3-9*(s+e))/1;}ok('cube martingale: forecast from S=2 at n=2',w,2**3-3*2*2,1e-12);
 const r=mk(4);for(const[pat,t]of[[[1,1],6],[[1,0],4]]){const x=[];for(let i=0;i<60000;i++){let a=r.u()<.5?1:0,k=1;for(;;){const b=r.u()<.5?1:0;k++;if(a===pat[0]&&b===pat[1])break;a=b;}x.push(k);}const z=stat(x);ok(`waiting time for pattern ${pat}`,z.m,t,4*z.se);}
 ok('exponential martingale',EZ(z=>exp(.7*sqrt(1.3)*z-.49*1.3/2)),1,1e-9);ok('W³ − 3tW from t=.5, W=.8 to t=1.2',EZ(z=>{const w=.8+sqrt(.7)*z;return w**3-3.6*w;}),.8**3-1.5*.8,1e-9);}

console.log('\n4.3 Itô');
{const{S}=C('ito-lemma');ok('W² gap equals the squared steps',S.T-S.or[256],S.qv[256],1e-10);[['W(1)',S.w1,1.0437,5e-5],['ordinary rule',S.or[256],.102,5e-4],['Itô',S.it[256],1.102,5e-4],['squared steps',S.qv[256],.987,5e-4]].forEach(([l,a,b,t])=>ok('number quoted in the text: '+l,a,b,t));
 for(const f of['sq','cu','ex','co']){const e=[],o=[];for(let s=1;s<=160;s++){const{S}=C('ito-lemma',{f,n:1024,seed:s});e.push(S.T-S.it[1024]);o.push(S.T-S.or[1024]);}const h={sq:1,cu:0,ex:exp(.5)-1,co:exp(-.5)-1}[f],z=stat(o),y=stat(e);ok(`${f}: Itô error is small`,y.sd,0,.16);ok(`${f}: average miss of the ordinary rule`,z.m,h,4*z.se+1e-3);}
 const r=mk(5),I=[],R=[],A=[];for(let k=0;k<20000;k++){let w=0,i=0,q=0,a=0;for(let j=0;j<200;j++){const d=r.g()/sqrt(200);i+=w*d;a+=(w+d/2)/200;w+=d;q+=d*d;}I.push(i);R.push(i+q);A.push(a);}const zi=stat(I),zr=stat(R),za=stat(A);
 ok('∫W dW has mean 0',zi.m,0,4*zi.se);ok('isometry: variance of ∫W dW is 1/2',zi.v,.5,.02);ok('look-ahead profit',zr.m,1,4*zr.se+.001);ok('look-ahead Sharpe',zr.m/zr.sd,1.41,.03);ok('area under the path, variance 1/3',za.v,1/3,.012);
 for(const p of[2,.5,-1])ok(`growth of S^${p}`,log(EZ(z=>exp(p*((.08-.25**2/2)*3+.25*sqrt(3)*z))))/3,p*.08+.5*p*(p-1)*.0625,1e-9);ok('drift of the root, quoted',.04-.0625/8,.0322,5e-5);
 ok('quartic martingale from t=.5, W=.7 to t=1.2',EZ(z=>{const w=.7+sqrt(.7)*z;return w**4-7.2*w*w+3*1.44;}),.7**4-3*.49+.75,1e-9);ok('mean of |Z|³',EZ(z=>abs(z)**3),1.6,.005);}

console.log('\n4.4 geometric Brownian motion');
{const m=.04875,s=.25*sqrt(10),X=z=>100*exp(.4875+s*z),e=EZ(X);ok('mean',e,100*exp(.8),1e-6);ok('standard deviation',sqrt(EZ(z=>X(z)**2)-e*e),207.4,.05);ok('chance of a loss',integ(z=>phi(z),-12,-.4875/s),.269,5e-4);ok('chance of beating the mean',1-N((log(e/100)-.4875)/s),.346,5e-4);
 ok('partial expectation by integration',integ(z=>(100*exp(.03+.2*z)-100)*phi(z),-.15,12),105.12711*N(.35)-100*N(.15),1e-4);ok('discounted, it is Black-Scholes',exp(-.05)*(100*exp(.05)*N(.35)-100*N(.15)),M.bs(100,100,1,.05,.2).price,1e-9);
 for(const[L,g]of[[1,.06],[3,0]]){const d=1/20000;ok(`growth with leverage ${L}, tiny steps`,EZ(z=>log(1+(.03+L*.05)*d+L*.2*sqrt(d)*z))/d,g,1e-4);}
 const r=mk(6),mu=[],sg=[];for(let k=0;k<1500;k++){let a=0,b=0;const N1=2520;for(let i=0;i<N1;i++){const x=.2/sqrt(252)*r.g();a+=x;b+=x*x;}mu.push(a/10);sg.push(sqrt((b-a*a/N1)/(N1-1)*252));}ok('error of the drift, 10 years of daily data',stat(mu).sd,.2/sqrt(10),.004);ok('error of the volatility',stat(sg).sd,.2/sqrt(5040),.0002);
 const E=[16,64].map(k=>{const r=mk(7),x=[];for(let i=0;i<20000;i++){let w=0,p=1;for(let j=0;j<k;j++){const d=r.g()/sqrt(k);w+=d;p*=1+.08/k+.25*d;}x.push(abs(p-exp(m+.25*w))*100);}return stat(x).m;});ok('Euler error, 16 steps',E[0],.96,.03);ok('Euler error, 64 steps',E[1],.48,.015);ok('Euler goes negative at 80% volatility',N(-1.08/.8),.0885,1e-4);ok('Lottery stock, chance of a loss',N(.145*sqrt(20)/.7),.823,5e-4);}

console.log('\n4.5 Siegel');
{ok('average of 1/S by integration',EZ(z=>exp(-((.03-.045)*5+.3*sqrt(5)*z))),exp(.3),1e-8);const{S}=C('ito-and-siegel',{seed:5});ok('page simulation',S.mc[7]/S.r,1,.03);
 /* product check: drift of S times 1/S must vanish only with the right second derivative */const g=f2=>-.03+.5*f2*.09;ok('product check, correct',.03+g(2)-.09,0,1e-12);ok('product check exposes the mistake',.03+g(1)-.09,-.045,1e-12);
 const r=mk(8),x=[];for(let i=0;i<4e5;i++){const a=r.g(),b=.4*a+sqrt(1-.16)*r.g();x.push(exp((.07-.02)+.2*a-(.05-.03125)-.25*b));}const z=stat(x);ok('drift of a ratio of two shares',z.m,exp(.0625),4*z.se);ok('two-outcome example',(1.25+.8)/2,1.025,1e-12);ok('5% moves',(1.05+1/1.05)/2-1,log(1.05)**2/2,2e-6);}

console.log('\n4.6 mean reversion');
{/* moments of X and its integral Y from their differential equations */const ode=(k,s,T)=>{let v=0,c=0,y=0;const m=200000,h=T/m;for(let i=0;i<m;i++){const v2=v+h*(s*s-2*k*v),c2=c+h*(v-k*c);y+=h*(c+c2);v=v2;c=c2;}return[v,y];},[v,y]=ode(.5,.01,5),B=(1-exp(-2.5))/.5;ok('variance of X',v,1e-4*(1-exp(-5)),1e-9);ok('variance of the integral',y,1e-4/.25*(5-2*B+(1-exp(-5))),1e-8);ok('its deviation, quoted',sqrt(y),.0305,5e-5);
 const kap=(k,T,K,seed)=>{const r=mk(seed),d=1/252,m=T*252,ph=exp(-k*d),q=k?sqrt((1-ph*ph)/2/k):sqrt(d),o=[];for(let j=0;j<K;j++){let x=k?r.g()/sqrt(2*k):0,sx=0,sy=0,xx=0,xy=0;for(let i=0;i<m;i++){const y=ph*x+q*r.g();sx+=x;sy+=y;xx+=x*x;xy+=x*y;x=y;}o.push(-log((xy-sx*sy/m)/(xx-sx*sx/m))/d);}return stat(o);},a=kap(1,5,4000,9),b=kap(0,5,4000,10),c=kap(1,40,1000,11);ok('estimated speed, truth 1, five years',a.m,1.91,4*a.se+.01);ok('estimated speed, truth 0',b.m,1.08,4*b.se+.01);ok('bias is about 4/T at 40 years',c.m-1,.1,4*c.se+.01);
 const r=mk(12),x=[];for(let i=0;i<2e5;i++)x.push(2-(1+sqrt(.75)*r.g()));ok('spread trade, chance of a loss',x.filter(v=>v<0).length/2e5,.124,.003);const{S}=C('mean-reversion');ok('page: half-life in days',S.hl*252,87.3,.05);ok('page: deviation after a year',S.v(1),.495,5e-4);}

console.log('\n4.7 jumps');
{const{P,S}=C('jump-diffusion'),mom=j=>integ(x=>x**j*S.dens(x),-2,2,40000),v=mom(2),V=.0492;ok('density has mean zero',mom(1),0,1e-9);ok('monthly variance',v,V/12,1e-8);const E3=(-.08)**3+3*-.08*.0025,E4=.08**4+6*.0064*.0025+3*.05**4;ok('skewness from the density',mom(3)/v**1.5,3*E3/(V**1.5*sqrt(1/12)),1e-5);ok('skewness, quoted',mom(3)/v**1.5,-1.06,.005);ok('kurtosis from the density',mom(4)/v**2-3,S.ku,1e-4);ok('kurtosis formula',3*E4/V**2*12,S.ku,1e-9);ok('tail probability, quoted',integ(S.dens,-3,-3.5*S.sd,60000),.0061,5e-5);
 ok('Poisson as a limit of coins',(()=>{const m=1e6,p=3/m;let q=(1-p)**m;return q*m*p/(1-p)*(m-1)*p/(1-p)/2;})(),4.5*exp(-3),1e-5);
 const r=mk(13),k=exp(-.08+.00125)-1,x=[],y=[],d=[];for(let i=0;i<4e5;i++){let j=r.p(3);x.push(exp((.08+3*-k-.15**2/2)+.15*r.g()+j*-.08+sqrt(j)*.05*r.g()));if(i<2e5){let s=0;for(let q=r.p(6);q>0;q--)s+=20+30*r.g();y.push(s);d.push(r.u()<exp(-.05)?exp(-.03)*Math.max(100*exp(.08-.02+.2*r.g())-100,0):0);}}
 const zx=stat(x),zy=stat(y),zd=stat(d);ok('compensator keeps the mean growth',zx.m,exp(.08),4*zx.se);ok('compensator quoted',-3*k,.227,5e-4);ok('compound Poisson deviation',zy.sd,sqrt(7800),.6);ok('call with default risk, simulation',zd.m,M.bs(100,100,1,.08,.2).price,4*zd.se);
 const f=s=>M.bs(s,100,.25,0,.15),h=s=>f(100).price-f(s).price+f(100).delta*(s-100);ok('hedged seller, gap down 20',h(80),-7.31,.005);ok('hedged seller, gap up 20',h(120),-6.73,.005);ok('hedged seller, move of 1',h(101),-.03,.005);ok('rule of three',-log(.05),3,.005);}

console.log('\n4.8 GARCH');
{const a=.1,b=.88,p=.98,V=.04/252,w=V*.02,s1=w+a*.0016+b*V;ok('volatility after a 4% fall',sqrt(s1),.0174,5e-6);const r=mk(14),K=60000,h10=[],tot=[];for(let i=0;i<K;i++){let h=s1,s=0;for(let j=1;j<=21;j++){const e=sqrt(h)*r.g();s+=e;if(j===10)h10.push(h);h=w+a*e*e+b*h;}tot.push(s*s);}const z=stat(h10),t=stat(tot),T=21*V+(s1-V)*(1-p**21)/(1-p);ok('ten-day forecast, simulation',z.m,V+p**9*(s1-V),4*z.se);ok('variance of 21 days, simulation',t.m,T,4*t.se);ok('its deviation, quoted',sqrt(T),.0763,5e-5);
 {/* moments and autocorrelation at parameters where the eighth moment exists */const a=.08,b=.7,p=.78,r=mk(15),x=[];let h=1,m=0,q=0;for(let i=0;i<3e6;i++){const e2=h*r.g()**2;x.push(e2);h=1-p+a*e2+b*h;}for(const v of x){m+=v;q+=v*v;}m/=x.length;q/=x.length;ok('long-run variance',m,1,.005);ok('kurtosis',q/m/m,3*(1-p*p)/(1-p*p-2*a*a),.05);const c=k=>{let s=0;for(let i=k;i<x.length;i++)s+=(x[i]-m)*(x[i-k]-m);return s/x.length/(q-m*m);},r1=a*(1-a*b-b*b)/(1-2*a*b-b*b);ok('first autocorrelation',c(1),r1,.004);ok('third autocorrelation',c(3),r1*p*p,.004);ok('ARMA form of the same number',(p-b)*(1-p*b)/(1+b*b-2*p*b),r1,1e-12);}
 let x4=1;for(let i=0;i<400;i++)x4=.16+2*.4*.6+1.08*x4;ok('ARCH with α=0.6: fourth moment grows without end',x4>1e12?1:0,1,0);const rv=[];for(let i=0;i<30000;i++){let s=0;for(let j=0;j<78;j++)s+=r.g()**2/78;rv.push(s);}ok('realised variance, relative error',stat(rv).sd,.16,.002);
 const L=s=>-.5*(log(s*s)+.0004/s/s);ok('likelihood peaks at the squared return',L(.02)>L(.0199)&&L(.02)>L(.0201)?1:0,1,0);const{S}=C('volatility-clustering');ok('page: excess kurtosis',S.ku,3.06,.005);ok('page: first autocorrelation',S.r1,.277,5e-4);}

console.log('\n4.9 change of measure');
{for(const o of[{},{q:.5,s:.35,T:2},{mu:.02,r:.05}]){const{P,S}=C('change-of-measure',o),L=S.L,t='page '+JSON.stringify(o);ok(t+' average weight',S.avgZ,1,.02);ok(t+' weighted growth',log(S.avgS/100)/P.T,S.muq,.012);ok(t+' volatility unchanged',S.vQ,P.s,.006);ok(t+' effective share',S.ess,exp(-L*L*P.T),.03);}
 ok('weighted average by integration',EZ(z=>exp(-.45*z-.10125)*100*exp(.1+.2*z)),100*exp(.03),1e-8);ok('coin: price under Q equals the cost of replication',.4*15/1.02,50-45/1.02,1e-12);{const d=1e-6,m=1e6,w=.7,up=(w/sqrt(d)+m)/2;ok('tilted coins tend to the exponential weight',up*log(1-.45*sqrt(d))+(m-up)*log(1+.45*sqrt(d)),-.45*w-.10125,1e-3);}
 const C0=M.bs(100,100,1,.03,.2).price,ep=EZ(z=>Math.max(100*exp(.1+.2*z)-100,0));ok('call as a P-average with weights',exp(-.03)*integ(z=>exp(-.45*z-.10125)*(100*exp(.1+.2*z)-100)*phi(z),-.5,12),C0,1e-6);ok('real-world payoff, quoted',ep,16.32,.005);ok('call price, quoted',C0,9.41,.005);
 ok('share measure gives N(d1)',integ(z=>exp(.2*z-.02)*phi(z),-.05,12),N(.25),1e-6);ok('P(S>110)',1-N((log(1.1)-.1)/.2),.509,5e-4);ok('Q(S>110)',1-N((log(1.1)-.01)/.2),.335,5e-4);
 {const r=mk(16),x=[];for(let i=0;i<10000;i++){const y=4+r.g();x.push(y>4?exp(-4*y+8):0);}const z=stat(x);ok('importance sampling of a 4-sigma event',z.m/N(-4),1,4*.0213);ok('its relative error',z.se/N(-4),.0213,.001);}
 {/* maximum of a drifting Brownian motion, simulated with the bridge correction */const r=mk(17),nu=-.25,a=-log(.8)/.2,x=[];for(let i=0;i<60000;i++){let v=0,alive=1;for(let j=0;j<32&&alive>0;j++){const y=v+nu/32+r.g()/sqrt(32);alive*=y>=a?0:1-exp(-2*(a-v)*(a-y)*32);v=y;}x.push(1-alive);}const z=stat(x),F=T=>N((nu*T-a)/sqrt(T))+exp(2*nu*a)*N((-a-nu*T)/sqrt(T));ok('maximum with drift, one year',z.m,F(1),4*z.se);ok('quoted in the text',F(1),.197,5e-4);ok('for ever: the martingale answer',F(1e5),exp(-2*.05*-log(.8)/.04),1e-9);}}

console.log('\nNumbers added in the text');
{ok('stop two deviations away: one in 44 ends beyond',1/N(-2),44,.1);ok('and one in 22 touches it',1/(2*N(-2)),22,.05);
 /* chance of still waiting for level 1, from the density of the first touch */const fp=t=>exp(-1/(2*t))/sqrt(2*PI*t*t*t);const wait=T=>1-integ(x=>2*x*fp(x*x),1e-6,sqrt(T),400000);ok('still waiting after 100',wait(100),.0797,1e-4);ok('still waiting after 10,000',wait(1e4),.00798,1e-4);
 {/* unfair doubling evening: average = edge × staked at the roulette table */const e=evening('dbl',50,63,0,18/37);ok('roulette, cost per 100 staked',-100*e.m/e.stake,2.7027,1e-3);}
 {const v=[.25],up=.5*1+.5*0;ok('forecast kept up to date, two coins',.5*up+.5*0,v[0],1e-12);}
 ok('exp(W-t/2) is fair, by integration',EZ(z=>exp(.8+sqrt(.6)*z-.5)),exp(.8-.2),1e-9);
 {const m=-.08,d=.05,s=.15,l=3,T=.25,k=exp(m+d*d/2)-1,V=.0492;let w=exp(-l*T),p=0;for(let n=0;n<25;n++){if(n)w*=l*T/n;const a=(-l*k-s*s/2)*T+n*m,q=sqrt(s*s*T+n*d*d);p+=w*EZ(z=>Math.max(80-100*exp(a+q*z),0));}
  ok('put 80 with jumps, mixture by integration',p,.198,5e-4);const r=mk(21),x=[];for(let i=0;i<4e5;i++){const n=r.p(l*T);x.push(Math.max(80-100*exp((-l*k-s*s/2)*T+s*sqrt(T)*r.g()+n*m+sqrt(n)*d*r.g()),0));}const z=stat(x);ok('put 80 with jumps, simulation',z.m,p,4*z.se);ok('put 80, lognormal with the same volatility',EZ(y=>Math.max(80-100*exp(-V*T/2+sqrt(V*T)*y),0)),.0815,5e-4);}
 {const V=.04/252,s=sqrt(.02*V+.1*.0016+.88*V);ok('one day in twenty after the fall',1.645*s,.0286,5e-5);ok('and before it',1.645*sqrt(V),.0207,5e-5);let c=.1*(1-.088-.7744)/(1-.176-.7744);for(let i=1;i<21;i++)c*=.98;ok('correlation of squares after 21 days',c,.185,5e-4);}
 ok('call: average payoff under Q',integ(z=>exp(-.45*z-.10125)*(100*exp(.1+.2*z)-100)*phi(z),-.5,12),9.70,.005);}

console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
