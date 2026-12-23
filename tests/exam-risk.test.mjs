/* node tests/exam-risk.test.mjs   Every number in assets/js/exams/risk.js by an independent route:
   simulation, search over all mixes or shares, integration, finite differences. */
import{load}from'../tools/load.mjs';const{M}=load();
let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
const N=x=>integ(M.pdf,-10,x),argmax=(f,a,b,k)=>{let m=-1e9,x=a;for(let i=0;i<=k;i++){const y=a+(b-a)*i/k,v=f(y);if(v>m){m=v;x=y;}}return x;};

/* 1 volatility from simulated returns, contributions as derivatives, best mix by search */
{const g=M.gauss(3),K=400000,s=[],b=[];for(let i=0;i<K;i++){const z=g(),y=g();s.push(.2*z);b.push(.05*(.25*z+Math.sqrt(1-.0625)*y));}
 const vol=w=>Math.sqrt((.2*w)**2+(.05*(1-w))**2+2*w*(1-w)*.25*.2*.05),V=(a,c)=>Math.sqrt((.2*a+.05*.25*c)**2+(.05*Math.sqrt(.9375)*c)**2),mix=(a,c)=>M.sd(s.map((x,i)=>a*x+c*b[i]));
 ok('1a volatility, simulated',mix(.6,.4),.1265,5e-4);ok('1a volatility',V(.6,.4),.1265,5e-5);const h=1e-5,rc=(a,c)=>a*(V(a+h,c)-V(a-h,c))/2/h/V(a,c);ok('1a risk from shares, by derivative',rc(.6,.4),.9375,1e-6);ok('1a risk from bonds',1-rc(.6,.4),.0625,1e-6);
 const eq=argmax(w=>-Math.abs(rc(w,1-w)-.5),.01,.99,9800);ok('1b equal risk weight of shares, by search',eq,.2,2e-4);ok('1b volatility, simulated',mix(.2,.8),.0632,3e-4);ok('1b leverage',V(.6,.4)/V(.2,.8),2,1e-9);
 const best=e=>argmax(w=>(.05*w+e*(1-w))/vol(w),0,1,20000);ok('1c 60/40 has the best Sharpe ratio if bonds earn 0.5%',best(.005),.6,1e-3);ok('1c 20/80 if bonds earn 1.25%',best(.0125),.2,1e-3);ok('1d with 1% the best mix lies between',best(.01),.267,2e-3);
 const lev=m=>2*(.2*5+.8*1)-m;ok('1d 60/40',.6*5+.4,3.4,1e-12);ok('1d levered mix',lev(.5),3.1,1e-12);ok('1d Sharpe 60/40',.034/V(.6,.4),.269,5e-4);ok('1d Sharpe equal risk',.018/V(.2,.8),.285,5e-4);ok('1e margin',argmax(m=>-Math.abs(lev(m)-3.4),0,1,1000),.2,1e-9);}

/* 2 a simulated fund with two factors, regressions on it */
{const g=M.gauss(8),K=400000,own=Math.sqrt(.195**2-.18**2-.04**2),m=[],f=[],z=[];for(let i=0;i<K;i++){m.push(.06+.15*g());z.push(.03+.10*g());f.push(.006+1.2*m[i]+.4*z[i]+own*g());}
 const cov=(a,b)=>{const x=M.mean(a),y=M.mean(b);let s=0;for(let i=0;i<K;i++)s+=(a[i]-x)*(b[i]-y);return s/K;},be=cov(f,m)/cov(m,m),al=M.mean(f)-be*M.mean(m),e=f.map((x,i)=>x-be*m[i]);
 ok('2a fund above cash',M.mean(f),.09,.001);ok('2a volatility',M.sd(f),.195,.001);ok('2a beta',be,1.2,.005);ok('2a alpha',al*100,1.8,.12);ok('2a explained by the market',be*be*cov(m,m)/cov(f,f),.85,.004);ok('2b own risk',M.sd(e)*100,7.5,.03);
 /* standard error: spread of nine-year averages of the own return */
 const a=[];for(let i=0;i+9<=K;i+=9){let s=0;for(let j=0;j<9;j++)s+=e[i+j];a.push(s/9);}ok('2b standard error',M.sd(a)*100,2.5,.03);ok('2b t',1.8/2.5,.72,1e-12);let y=1;while(1.8/(7.5/Math.sqrt(y))<1.96)y++;ok('2b years',y,67,0);
 const ga=cov(e,z)/cov(z,z),u=e.map((x,i)=>x-ga*z[i]);ok('2c exposure to size',ga,.4,.005);ok('2c alpha',M.mean(u)*100,.6,.12);ok('2c alpha by arithmetic',11-2-1.2*6-.4*3,.6,1e-12);ok('2c own risk',M.sd(u)*100,6.3,.06);
 const copy=(120*.2+40*.5)/100;ok('2d cost of the copy',copy,.44,1e-12);ok('2d fund after fee against its exposures',.6-1.5,-.9,1e-12);ok('2d difference',-copy-(.6-1.5),.46,1e-12);ok('2e alpha needed',1.5-copy,1.06,1e-12);ok('2e standard error',own*100/3,2.1,.05);}

/* 3 growth and drawdown by simulation, best shares by search */
{const G=(f,m=.06)=>f*m-.5*f*f*.04;ok('3a Kelly share by search',argmax(G,0,3,3000),1.5,1e-3);ok('3a growth',G(1.5),.045,1e-12);
 /* certainty equivalent by integrating CRRA utility after one year */
 const ce=(f,g)=>Math.log(integ(z=>M.pdf(z)*Math.exp((1-g)*(G(f)+.2*f*z)),-14,14,40000))/(1-g);ok('3b best share',argmax(f=>ce(f,3),.3,.7,40),.5,1e-9);ok('3b worth',ce(.5,3),.015,1e-9);ok('3b Kelly share worth',ce(1.5,3),-.045,1e-8);
 const g=M.gauss(17),dd=(f,T=3e6)=>{const dt=1/50,m=G(f)*dt,s=.2*f*Math.sqrt(dt);let x=0,c=0;for(let i=0;i<T;i++){x=Math.max(0,x-m-s*g());if(x>Math.LN2-.5826*s)c++;}return c/T;};
 ok('3c f=1.5',dd(1.5,6e6),.5,.07);ok('3c f=0.75',dd(.75,4e6),.125,.025);ok('3c f=0.5',dd(.5,4e6),1/32,.009);for(const[f,p]of[[1.5,1/2],[.75,1/8],[.5,1/32]])ok('3c formula '+f,Math.exp(-2*G(f)*Math.LN2/(.2*f)**2),p,1e-12);
 ok('3d standard error',20/5,4,0);ok('3d growth 1.5',G(1.5,.03),0,1e-12);ok('3d growth 0.75',G(.75,.03),.01125,1e-12);ok('3d growth 0.5',G(.5,.03),.01,1e-12);ok('3d Kelly share if 3% is true',argmax(f=>G(f,.03),0,3,3000),.75,1e-3);ok('3e half Kelly if 6% is true',G(.75),.03375,1e-12);}

/* 4 tail probabilities by integrating the density */
{const den=y=>.016/.8*Math.pow(1+.25*y/.8,-5),T=x=>integ(t=>{const y=x-3+t/(1-t);return den(y)/(1-t)**2;},0,.999999,200000),find=p=>{let a=3,b=60;for(let i=0;i<60;i++){const m=(a+b)/2;T(m)>p?a=m:b=m;}return(a+b)/2;};
 ok('4a normal VaR',M.inv(.999)*1.4,4.33,.005);const v=find(.001);ok('4a VaR of the tail',v,6.2,1e-3);ok('4a expected shortfall, by integration',v+integ(t=>{const y=t/(1-t);return y*den(v-3+y)/(1-t)**2;},0,.999999,400000)/.001,8.33,.01);
 ok('4b chance beyond the report',T(4.326),.004,2e-5);ok('4b days',1/T(4.326),250,1);const q=T(2.326*1.4);ok('4c chance beyond the 99% limit',q,.0118,1e-4);ok('4c breaches a year',250*q,2.9,.05);ok('4c promised',250*.01,2.5,1e-12);
 /* power of the test: three breaches are ordinary in both models */
 const bin=(p,k)=>{let c=(1-p)**250;for(let i=0;i<k;i++)c*=(250-i)/(i+1)*p/(1-p);return c;};ok('4c three breaches are about equally likely',bin(q,3)/bin(.01,3),1,.1);
 const r=M.rng(4);let both=0;const K=1e7;for(let i=0;i<K;i++)if(r()<.01&&r()<.3)both++;ok('4d joint chance, simulated at ten times the level',both/K/10,.0003,2e-5);ok('4d days',1/(.001*.3),3333,1);ok('4d years',1/(.001*.3)/250,13,.5);ok('4d independent, years',1/1e-6/250,4000,1e-6);}

/* 5 debt as an average payoff, the pool by simulating the economy */
{const sh=mu=>f=>integ(z=>M.pdf(z)*f(100*Math.exp((mu-.03125)*4+.5*z)),-10,10,40000),B=sh(0)(V=>Math.min(V,60)),E=sh(0)(V=>Math.max(V-60,0));
 ok('5a debt',B,56.96,.01);ok('5a shares',E,43.04,.01);ok('5a with the table',100*.8980-60*.7794,43.04,.005);ok('5a spread',100*(-Math.log(B/60)/4),1.30,.005);const pd=sh(.06)(V=>V<60?1:0);ok('5b default probability',pd,.106,.001);ok('5b table N(1.25)',N(1.25),.8944,5e-5);ok('5b table N(1.27)',N(1.27),.8980,5e-5);ok('5b table N(0.77)',N(.77),.7794,5e-5);ok('5b loss a year',100*.1056*.25/4,.66,.005);
 const g=M.gauss(9),K=1000000,rate=rho=>{const p=N(-1.25),q=-1.25,a=[];for(let i=0;i<K;i++){const m=g();a.push(M.cdf((q-Math.sqrt(rho)*m)/Math.sqrt(1-rho)));}a.sort((x,y)=>x-y);return[a[Math.floor(.999*K)],a.reduce((x,y)=>x+y,0)/K];},x=rate(.2),y=rate(.1);
 ok('5c default rate, simulated economies',x[0],.56,.012);ok('5c average rate stays',x[1],.1056,.001);const paid=100*B/60,net=d=>paid-(100-25*d);ok('5c price for 100',paid,94.9,.05);ok('5c credit loss',25*.56,14,.01);ok('5c net loss',net(x[0]),8.9,.3);ok('5d default rate',y[0],.386,.012);ok('5d net loss',net(y[0]),4.6,.3);ok('5d table N(0.29)',N(.29),.6141,5e-5);ok('5c table N(0.15)',N(.15),.5596,5e-5);
 /* finite pool: ten times as many loans, same disaster */
 const r=M.rng(12),pool=L=>{const a=[];for(let i=0;i<20000;i++){const p=M.cdf((-1.25-Math.sqrt(.2)*g())/Math.sqrt(.8));a.push(Math.min(1,Math.max(0,p+Math.sqrt(p*(1-p)/L)*g())));}a.sort((u,v)=>u-v);return a[19800];};ok('5d twice the loans, 99% rate',pool(4000)-pool(8000),0,.02);
 ok('5e average gain',100-2.64-paid,2.4,.05);}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
