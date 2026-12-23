/* node tests/exam-options.test.mjs   Every number in assets/js/exams/options.js by an independent route:
   cash flows, brute force, integration over the final price, finite differences, a differential equation, simulation. */
import{load}from'../tools/load.mjs';const{M}=load();
let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
/* price of any payoff on one share as an average over the final price */
const price=(pay,S,T,r,s)=>Math.exp(-r*T)*integ(z=>M.pdf(z)*pay(S*Math.exp((r-s*s/2)*T+s*Math.sqrt(T)*z)),-10,10,8000);
const root=(f,lo,hi)=>{for(let i=0;i<90;i++){const m=(lo+hi)/2;f(m)>0?hi=m:lo=m;}return(lo+hi)/2;};

/* 1 dividend: follow the accounts */
{const debt=F=>(80.38-1.98)/.98+(1.98/.99-2)/.99;ok('1a forward: what the financed share costs at delivery',debt(),80,1e-9);
 const today=5.10-4.60-80.38+(1.98+78.40);ok('1b cash kept today',today,.50,1e-9);
 for(const S of[30,79,80,81,200])ok(`1b end at ${S}`,S+Math.max(80-S,0)-Math.max(S-80,0)-78.40/.98+2-1.98/.99,0,1e-9);
 /* c: for a set of final prices call = share - loan + put, so any pricing rule gives the same */
 const g=M.rng(3);let c=0,p=0,s=0,m=0;for(let i=0;i<2e5;i++){const x=80/.99*(.8+.4*g()),w=1;c+=Math.max(x-60,0);p+=Math.max(60-x,0);s+=x;m+=w;}ok('1c parity on simulated prices',.99*(c-p)/m,.99*s/m-59.4,1e-9);
 const wait=D=>82-D-.99*60+.30;ok('1c call after the dividend',wait(2),20.90,1e-9);ok('1c exercise is better by',82-60-wait(2),1.10,1e-9);ok('1d limit',root(D=>22-wait(D),0,5),.90,1e-9);ok('1d interest and protection',60*(1-.99)+.30,.90,1e-9);}

/* 2 two states: search for the copy, then implied volatility by integration */
{const call=x=>Math.max(x-60,0);let b=[1e9];for(let d=0;d<=100;d++)for(let l=0;l<=600;l++){const D=d/100,L=l/10,e=Math.abs(D*90-L-call(90))+Math.abs(D*40-L-call(40));if(e<b[0])b=[e,D,L];}
 ok('2b shares',b[1],.6,1e-9);ok('2b loan',b[2],24,1e-9);ok('2a call = cost of the copy',b[1]*60-b[2],12,1e-9);ok('2a probability from the call',12/30,.4,1e-12);
 const g=M.rng(7);let a=0,c=0;const N=1e6;for(let i=0;i<N;i++){const S=g()<.6?90:40;a+=call(S)-12;c+=.6*S-24-12;}ok('2c expected gain of the call',a/N,6,.06);ok('2c of the copy',c/N,6,.06);ok('2c hedged',a-c,0,1e-4);
 const iv=(K,p)=>root(s=>price(x=>Math.max(x-K,0),60,.25,0,s)-p,.05,3);ok('2d rule of thumb, implied volatility at 60',12/(.4*60*.5),1,1e-12);ok('2d exact at 60',iv(60,12),1.01,.005);ok('2d formula at 80',price(x=>Math.max(x-80,0),60,.25,0,1),5.98,.006);ok('2d formula with the table',60*(1-.6276)-80*(1-.7954),5.98,.006);ok('2d two states at 80',.4*10,4,1e-12);ok('2d exact at 80',iv(80,4),.82,.005);
 ok('2d d1',(Math.log(60/80)+.125)/.5,-.3254,5e-5);ok('2 table N(0.3254)',M.cdf(.3254),.6276,6e-5);ok('2 table N(0.8254)',M.cdf(.8254),.7954,6e-5);
 let low=0;for(let K=62;K<90;K+=4)if(iv(K,.4*(90-K))<iv(60,12))low++;for(let K=42;K<60;K+=4)if(root(s=>price(x=>Math.max(K-x,0),60,.25,0,s)-.6*(K-40),.01,3)<iv(60,12))low++;ok('2e implied volatility is lower at every other strike',low,12,0);}

/* 3 straddles: Greeks by finite differences of an integral */
{const V=(S,s=.32,T=.25)=>price(x=>Math.abs(x-50),S,T,0,s),h=.5,p=1000*V(50),de=1000*(V(50+h)-V(50-h))/2/h,ga=1000*(V(50+h)-2*V(50)+V(50-h))/h/h,ve=1000*(V(50,.321)-V(50,.319))/.002;
 ok('3a premium',p,6376,1);ok('3a shares to buy',de,64,.4);ok('3b gamma',ga,99.4,.1);const day=1000*(V(50)-V(50,.32,.25-1/256/50))*50;ok('3b break-even move',Math.sqrt(2*day/ga),1,.002);
 const r=[.01,-.01,.02,0,-.04];let a=0,q=0;const l=[];for(const x of r){a+=day-.5*ga*(50*x)**2;q+=x*x;l.push(a);}ok('3c week',a,-24.9,.6);ok('3c after four days',l[3],124,.6);ok('3c fifth day',l[4]-l[3],-149,.6);ok('3c realised volatility',Math.sqrt(256/5*q)*100,33.6,.05);
 ok('3d expected profit',ve*.02,398,.5);ok('3d expected profit, full prices',1000*(V(50)-V(50,.30)),398,.5);const sd=.886/8*p;ok('3d deviation',sd,706,.6);ok('3d chance of a loss',integ(x=>M.pdf(x),-9,-398/706),.29,.005);ok('3 table N(0.56)',M.cdf(.56),.7123,6e-5);ok('3 table N(0.08)',M.cdf(.08),.53188,6e-6);ok('3 table density',M.pdf(.08),.39767,6e-6);
 /* the rule for the hedging error: hedge real paths, volatility right, 64 trades */
 const g=M.gauss(11),D=(S,t)=>2*M.cdf(Math.log(S/50)/.32/Math.sqrt(t)+.16*Math.sqrt(t))-1,N=6000,e=[];for(let i=0;i<N;i++){let S=50,c=V0();for(let j=0;j<64;j++){const d=D(S,(64-j)/256),z=S*Math.exp(-.0002+.02*g());c+=d*(z-S);S=z;}e.push(c-Math.abs(S-50));}function V0(){return 6.376;}ok('3d hedging error by simulation, 1,000 straddles',1000*M.sd(e),706,60);ok('3e hundred trades: profit in deviations',100*398/(10*706),5.6,.05);}

/* 4 the note: density of the paths that never touched, and a simulation */
{const r=.04,s=.3,v=r-s*s/2,put=price(x=>Math.max(100-x,0),100,1,r,s);ok('4b put',put,9.83,.005);ok('4b put with the table',100*Math.exp(-.04)*.5067-100*(1-.6115),9.83,.01);
 const out=H=>{const b=Math.log(H/100);return Math.exp(-r)*integ(x=>100*(1-Math.exp(x))*(M.pdf((x-v)/s)-Math.exp(2*v*b/s/s)*M.pdf((x-2*b-v)/s))/s,b,0);};
 ok('4b daily check, barrier moved by the known shift',out(70*Math.exp(-.5826*s/Math.sqrt(252))),3.36,.01);ok('4d continuous check',out(70),3.12,.005);
 const g=M.gauss(21),N=25000,y=[];let below=0,hit=0,both=0;for(let i=0;i<N;i++){let x=0,m=0;for(let j=0;j<252;j++){x+=v/252+s/Math.sqrt(252)*g();if(x<m)m=x;}const t=m<=Math.log(.7);if(x<Math.log(.7))below++;if(t){hit++;if(x<0)both++;}y.push(t?0:Math.exp(-r)*Math.max(100-100*Math.exp(x),0));}
 ok('4b simulation',M.mean(y),3.36,.12);ok('4b its deviation',M.sd(y),6.6,.1);ok('4e chance of ending below 70',below/N,.12,.006);ok('4e touching, checked daily',hit/N,.23,.01);ok('4e and ending below 100',both/hit,.965,.012);
 const b=Math.log(.7),end=integ(x=>M.pdf(x),-9,(b-v)/s),touch=1-integ(x=>(M.pdf((x-v)/s)-Math.exp(2*v*b/s/s)*M.pdf((x-2*b-v)/s))/s,b,4);ok('4e ending below 70',end,.12,.002);ok('4e touching 70',touch,.24,.002);
 /* payoff of the note in every case */
 let e=0;for(const t of[0,1])for(let S=20;S<200;S+=5){const note=80+(t&&S<100?10*S:1000);e+=Math.abs(note-(1080-10*(t?Math.max(100-S,0):0)));}ok('4a note = bond - 10 knock-in puts',e,0,1e-9);
 const note=1080*Math.exp(-r)-10*(put-3.36);ok('4b bond',1080*Math.exp(-r),1037.65,.01);ok('4b note',note,973,.2);ok('4d note, continuous check',1080*Math.exp(-r)-10*(put-out(70)),970,.6);ok('4c error bar',10*1.96*6.6/100,1.29,.005);let k=1e4;while(10*1.96*6.6/Math.sqrt(k)>.25)k+=1000;ok('4c paths',k,270000,5000);ok('4e too dear by',1000-note,27,.2);}

/* 5 after the crash: the variance by its differential equation */
{const avg=(k,th,T)=>{let v=.16,s=0;const n=200000,h=T/n;for(let i=0;i<n;i++){const m=v+k*(th-v)*h/2;s+=m*h;v+=k*(th-m)*h;}return s/T;},a=avg(4,.04,.25),b=avg(4,.04,1),c=avg(4,.04,.75);
 ok('5a three months',a,.11585,1e-5);ok('5a as volatility',100*Math.sqrt(a),34.0,.05);ok('5a one year',b,.06945,1e-5);ok('5a as volatility',100*Math.sqrt(b),26.4,.05);
 /* forward variance directly: average of the expected variance between month 3 and month 12 */
 const f=integ(t=>.04+.12*Math.exp(-4*t),.25,1)/.75;ok('5b forward variance',f,.0540,3e-5);ok('5b as volatility',100*Math.sqrt(f),23.2,.05);
 /* the option: average the price over a random variance with this mean */
 const g=M.gauss(5),r=M.rng(6);let p=0;const N=4000;let w=0;const vs=[];for(let i=0;i<N;i++){let v=.16,s=0;for(let j=0;j<60;j++){s+=v/60;v=Math.max(v+4*(.04-v)/240+.8*Math.sqrt(Math.max(v,0)/240)*g(),0);}vs.push(s);}for(const x of vs)p+=2*M.cdf(Math.sqrt(x*.25)/2)-1;p=100*p/N;ok('5b option shows less than the strike',M.iv(p,100,100,.25,0,'call')<Math.sqrt(M.mean(vs))?1:0,1,0);
 ok('5c remaining nine months',c,.0780,2e-5);const fin=.25*.36**2+.75*c;ok('5c value',1e4*(1e4*fin-400)/40,127000,400);ok('5c expected final variance',1e4*fin,909,.3);
 const R=avg(5,.032,.25);ok('5d real variance',R,.1051,5e-5);ok('5d as volatility',100*Math.sqrt(R),32.4,.05);const K=100*Math.sqrt(a),res=x=>1e4*(K*K-x)/2/K;ok('5d average gain',res(1e4*R),15900,60);ok('5d result at 60%',res(3600),-359000,500);ok('5d ratio',-res(3600)/res(1e4*R),23,.5);}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
