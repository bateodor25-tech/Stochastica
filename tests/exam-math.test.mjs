/* node tests/exam-math.test.mjs
   The numbers of the exam on mathematics, recomputed by brute force, search, simulation of balances and numerical integration. */
import{load}from'../tools/load.mjs';const{M}=load();let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
const argmax=(f,a,b,h)=>{let m=-1e99,x0=a;for(let x=a;x<=b;x+=h){const v=f(x);if(v>m){m=v;x0=x;}}return x0;};
/* 1: the fund, year by year */
{let c=0,h=1;for(let i=0;i<40;i++){const m=(c+h)/2;(1+m/1e6)**1e6<1.05?c=m:h=m;}ok('1a continuous rate',c,.04879,5e-6);
 let v=1e6,k=0;while(v*1.05>=6e4){v=v*1.05-6e4;k++;}ok('1b full payments',k,36,0);ok('1b left over',v,41600,60);
 let f=1e6,p=3e4;for(let i=0;i<200;i++){f=f*1.05-p;p*=1.02;}ok('1c the fund keeps pace for 200 years',f/(1e6*1.02**200),1,1e-9);
 {let g=1e6,q=30100,y=0;while(g>0&&y<1000){g=g*1.05-q;q*=1.02;y++;}ok('1c a little more and it runs dry',y<1000?1:0,1,0);}
 const lives=w=>{let g=1e6*1.05**w,q=6e4;for(let i=0;i<1500;i++){g=g*1.05-q;q*=1.02;if(g<0)return 0;}return 1;};let w=0;while(!lives(w))w++;ok('1d years to wait',w,15,0);ok('1d fund after 14 years',1.05**14,1.98,.001);}
/* 2: every path of the two kinds of years */
{const g=f=>.5*Math.log(1+.2*f)+.5*Math.log(1-.1*f),typ=f=>{let v=1;for(let i=0;i<20;i++)v*=i%2?1+.2*f:1-.1*f;return v;};
 ok('2a f=1',typ(1),2.16,.005);ok('2b best f by search',argmax(g,0,9,.0005),2.5,.001);ok('2b typical wealth',typ(2.5),3.25,.005);let c=-1;for(let f=.1;f<9;f+=.1)c=Math.max(c,g(f+.01)-2*g(f)+g(f-.01));ok('2b concave everywhere',c<0?1:0,1,0);
 const a=(f,h=1e-3)=>{const G=t=>g(t*f);return(G(h)-G(-h))/2/h+(G(h)-2*G(0)+G(-h))/h/h/2;};ok('2c second-order copy at f=3',a(3),.05*3-.0125*9,1e-5);ok('2c its best f',argmax(f=>a(f),.1,5,.01),2,.011);ok('2c wealth at f=2',typ(2),3.11,.005);
 ok('2d average',(2+.5)/2-1,.25,0);ok('2d typical wealth',typ(5),1,1e-12);ok('2d beyond 5 the growth is negative',g(5.01)<0&&g(4.99)>0?1:0,1,0);}
/* 3: simulated returns and a search over weights */
{const r=M.rng(5),g=M.gauss(r),N=6e5,A=[],B=[];for(let i=0;i<N;i++){const z=g(),y=g();A.push(3*z);B.push(5*(.4*z+Math.sqrt(.84)*y));}
 const v=(a,b)=>{let s=0;for(let i=0;i<N;i++)s+=(a*A[i]+b*B[i])**2;return s/N;};ok('3a volatility of the equal mix',Math.sqrt(v(.5,.5)),3.39,.015);ok('3d variance of (3,-1)',v(3,-1),70,.6);
 const V=t=>{const a=Math.cos(t),b=Math.sin(t);return 9*a*a+12*a*b+25*b*b;},t1=argmax(V,0,Math.PI,1e-5),t2=argmax(t=>-V(t),0,Math.PI,1e-5);ok('3b largest variance of a unit direction',V(t1),27,1e-6);ok('3b smallest',V(t2),7,1e-6);ok('3b first direction',Math.tan(t1),3,1e-3);ok('3b second direction',Math.tan(t2),-1/3,1e-3);ok('3b share',V(t1)/(V(0)+V(Math.PI/2)),.79,.005);
 const p=w=>9*w*w+12*w*(1-w)+25*(1-w)**2,w=argmax(x=>-p(x),0,1,1e-5);ok('3c weight in A',w,.864,.0005);ok('3c volatility',Math.sqrt(p(w)),2.93,.005);
 const a=[1,1,2],R=[[1,.4,-.9],[.4,1,-.9],[-.9,-.9,1]];let s=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=a[i]*a[j]*R[i][j];ok('3e variance',s,-.4,1e-12);const l31=-.9,l32=(-.9-.4*-.9)/Math.sqrt(.84);ok('3e Cholesky needs the root of a negative number',1-l31**2-l32**2<0?1:0,1,0);}
/* 4: Euler steps, integration and search */
{let a=20,t=0,h=1e-5;while(a>10){a-=.1*a*h;t+=h;}ok('4a half-life, Euler',t,6.9,.05);const G=T=>integ(t=>20*Math.exp(-.1*t),0,T,2000)-20;ok('4b limit',G(400),180,.01);let c=0,b=5;for(let i=0;i<50;i++){const m=(c+b)/2;G(m)<0?c=m:b=m;}ok('4b costs earned back',c,1.05,.005);
 const T=argmax(T=>G(T)/T,.5,40,.005);ok('4c the best T satisfies the condition',(1+T/10)*Math.exp(-T/10),.9,5e-4);ok('4d days',T,5.3,.05);ok('4d one Newton step is enough',.5+(1.5*Math.exp(-.5)-.9)/(.5*Math.exp(-.5)),T/10,1e-3);ok('4d first step',.5+(1.5*Math.exp(-.5)-.9)/(.5*Math.exp(-.5)),.532,.0005);ok('4d profit',G(T),62.5,.1);ok('4d per day',G(T)/T,11.7,.06);ok('4d what is left equals the average',20*Math.exp(-.1*T),G(T)/T,.02);ok('4e total after 30 days',G(30),170,.1);ok('4e per day',G(30)/30,5.7,.05);ok('4e yours in 30 days',30*G(T)/T,350,3);}
/* 5: moments and tails by integration of the density, sums by simulation */
{const f=x=>7/8*M.pdf(x)+M.pdf(x/3)/24,m=k=>integ(x=>x**k*f(x),-40,40,80000);ok('5a area',m(0),1,1e-9);ok('5a variance',m(2),2,1e-8);ok('5a coefficient of u^4',m(4)/24,11/8,1e-7);
 const ph=u=>integ(x=>Math.cos(u*x)*f(x),-40,40,80000);ok('5a characteristic function at 0.7',ph(.7),7/8*Math.exp(-.245)+Math.exp(-2.205)/8,1e-9);const q=.05;ok('5b coefficient in the log',(Math.log(ph(q))+q*q)/q**4,7/8,.01);const c=k=>{const u=.3;return(k*Math.log(ph(u/Math.sqrt(2*k)))+u*u/2)/u**4;};ok('5b 21 days',c(21),1/96,2e-4);ok('5c 252 days',c(252),7/32/252,1e-5);
 const r=M.rng(8),g=M.gauss(r),N=3e5;let s=0,s2=0;for(let i=0;i<N;i++){let x=0;for(let j=0;j<21;j++)x+=(r()<1/8?3:1)*g();const z=x*x/42;s+=z;s2+=z*z;}ok('5b fourth moment of 21 days, simulated',s2/N,3+24/96,.04);ok('5b variance of 21 days',s/N,1,.01);
 const t=integ(f,-60,-3*Math.SQRT2,80000);ok('5d tail',t,.0098,6e-5);ok('5d given values',7/8*.00001+.0786/8,t,2e-5);ok('5d ratio',t/M.cdf(-3),7.3,.05);ok('5d normal, one day in',1/M.cdf(-3),740,2);ok('5d given N(-1.414)',M.cdf(-1.414),.0786,1e-4);ok('5d given N(-4.24)',M.cdf(-3*Math.SQRT2),.00001,2e-6);}
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
