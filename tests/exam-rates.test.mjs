/* node tests/exam-rates.test.mjs
   Every number of the rates exam by a second route: year-by-year accounts, long sums, root finding, simulated paths. */
import{load}from'../tools/load.mjs';const{M}=load();let bad=0,n=0;
const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const root=(f,a,b)=>{const s=f(a)>0;for(let i=0;i<200;i++){const m=(a+b)/2;if(f(m)>0===s)a=m;else b=m;}return(a+b)/2;};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
/* 1. run the loan year by year */
{const debt=(p,y)=>{let d=75000;for(let i=0;i<y;i++)d=d*1.04-p;return d;},p=root(q=>debt(q,20),0,20000);ok('payment',5519,p,.5);ok('repayment in year 1',2519,p-3000,.5);ok('annuity factor',13.590,75000/p,5e-4);
 const own=x=>{const d=debt(p,1),pocket=p-5000;return(100000*(1+x)-d-pocket-25000)/25000;};ok('own return, price +1%',.12,own(.01),1e-9);ok('own return, price -5%',-.12,own(-.05),1e-9);ok('break-even change',-.02,root(own,-.2,.2),1e-9);ok('own return, price unchanged',.08,own(0),1e-9);
 ok('from your pocket',519,p-5000,.5);ok('profit of the year',3000,5000+1000-3000,0);ok('cash of the year',-519,3000-1000-(p-3000),.5);ok('debt after five years',61358,debt(p,5),1);ok('left after the sale',38642,1e5-debt(p,5),1);
 const npv=r=>{let v=0;for(let i=5;i>=1;i--)v=(v+(i===5?1e5-debt(p,5):0)-(p-5000))/(1+r);return v-25000;};ok('value at 7%',424,npv(.07),1);ok('value at 8%',-772,npv(.08),1);ok('internal rate',.073,root(npv,0,.2),6e-4);}
/* 2. discount the cash flows one by one */
{const sum=(c,g,r)=>{let v=0,x=c,d=1;for(let t=1;t<4000;t++){d/=1+r;v+=x*d;x*=1+g;}return v;},cap0=400,cap1=400+(31-25)+4+2,nop=80*.75;ok('free cash flow',48,nop-(cap1-cap0),1e-12);ok('return on capital',.15,nop/cap0,1e-12);ok('share reinvested',.2,(cap1-cap0)/nop,1e-12);ok('growth',.03,cap1/cap0-1,1e-12);
 const share=f=>(f-200+40)/40,plan=(q,g)=>{/* old capital earns 15% for ever, new capital q */let pr=60,v=0,d=1;for(let t=1;t<4000;t++){d/=1.08;const add=pr*g/q;v+=d*(pr-add);pr+=q*add;}return v;};
 ok('firm',960,sum(48,.03,.08),1e-6);ok('firm, built from projects',960,plan(.15,.03),1e-6);ok('share',20,share(plan(.15,.03)),1e-6);ok('firm at 26 euros',1200,26*40+200-40,0);ok('growth in the price',.045,root(g=>1200-plan(.15,g),0,.07),1e-9);
 ok('new shops at 8%',750,plan(.08,.045),1e-6);ok('share under the plan',14.75,share(plan(.08,.045)),1e-6);ok('free cash flow under the plan',26.25,60-60*.045/.08,1e-9);ok('no growth at all',750,plan(.15,1e-12),1e-6);}
/* 3. solve the curve by root finding, then follow the trades */
{const b=[[0,96],[5,101.4],[6,103.5]],D=[];for(const[c,P]of b)D.push(root(d=>P-D.reduce((a,x)=>a+c*x,0)-(100+c)*d,0,1.2));ok('D1',.96,D[0],1e-12);ok('D2',.92,D[1],1e-12);ok('D3',.87,D[2],1e-12);ok('zero rate',.0475,root(y=>(1+y)**-3-D[2],0,.2),5e-5);
 const face=1e6*D[1]/D[2];ok('face value to buy',1057471,face,1);ok('locked rate',.0575,face/1e6-1,5e-5);const c=root(c=>1-c*(D[0]+D[1]+D[2])-D[2],0,.2);ok('par coupon',.0473,c,5e-5);ok('swap at that rate is worth 0',0,[1/D[0]-1,D[0]/D[1]-1,D[1]/D[2]-1].reduce((a,F,i)=>a+(F-c)*D[i],0),1e-12);
 const cost=6*D[0]+6*D[1]+106*.86;ok('zeros',102.44,cost,1e-9);ok('left over',1.06,103.5-cost,1e-9);let fee=.4;for(const d of D)fee+=.25*d;ok('costs',1.0875,fee,1e-9);ok('not worth it',1,fee>1.06?1:0,0);}
/* 4. */
{/* a cash flow with duration 5 and convexity 40 is not needed: the estimate is a quadratic, checked as an integral of the changing slope */
 const loan=-1000*integ(y=>5-40*y,0,.025),dep=-900*.5*.025;ok('loans',-112.5,loan,1e-6);ok('deposits',-11.25,dep,1e-12);ok('equity',-1.25,100+loan-dep,1e-6);
 const bp=1e-4,l1=1e9*(5*bp),d1=9e8*(.5*bp);ok('basis point',455000,l1-d1,1e-3);ok('percent of equity per point',45.5,(l1-d1)*100/1e8*100,1e-9);ok('leverage form',45.5,10*5-9*.5,0);
 const P=(y,k,c)=>{let v=0;for(let t=1;t<=k;t++)v+=c/(1+y)**t;return v+100/(1+y)**k;},dur=(k,c)=>-(P(.0401,k,c)-P(.0399,k,c))/.0002/P(.04,k,c),fix=dur(10,4),fl=dur(1,0);ok('fixed side',8.111,fix,1e-3);ok('floating side',.962,fl,1e-3);const per=(fix-fl)*100;ok('per million',715,per,.5);const N=455000/per;ok('notional',636,N,.6);
 ok('before the rise',13,1000*.04-900*.03,1e-9);ok('after, no swap',-9.5,1000*.04-900*.055,1e-9);ok('swap brings',15.9,N*(.065-.04),.03);ok('after, with swap',6.4,-9.5+N*.025,.03);
 /* a level loan with duration 5 loses 25 a year against the market; those amounts at the new yield are close to the loss in (a) */
 const m=root(k=>(1-1.04**-k)/.04-5,1,20);ok('25 a year for the life of the loans',112.5,25*(1-1.065**-m)/.065,4);}
/* 5. simulated paths of the short rate, exact normal steps */
{const r=M.rng(4),g=M.gauss(r),a=.5,b=.03,s=.01,K=100,h=2/K,e=Math.exp(-a*h),sd=s*Math.sqrt((1-e*e)/2/a),T=150000;let m=0,q=0,pr=0,F=0,Z=0,J=0;for(let i=0;i<T;i++){let x=.05,y=.06,X=0,Y=0;for(let k=0;k<K;k++){const z=sd*g(),x1=b+(x-b)*e+z,y1=b+(y-b)*e+z;X+=(x+x1)/2*h;Y+=(y+y1)/2*h;x=x1;y=y1;}m+=X;q+=X*X;if(X>.09)pr++;F+=Math.exp(X);Z+=Math.exp(-X);J+=Math.exp(-Y);}m/=T;const S=Math.sqrt(q/T-m*m);
 ok('mean of X',.08528,m,1.2e-4);ok('expected average rate',.0426,m/2,6e-5);ok('deviation of X',.0116,S,8e-5);ok('fair zero rate',.0426,-Math.log(Z/T)/2,6e-5);ok('floating is dearer',.34,pr/T,.005);ok('floating repays, million',10.8910,10*F/T,.0013);ok('fixed repays, million',10.9417,10*Math.exp(.09),5e-5);ok('fixed costs more',51000,1e7*(Math.exp(.09)-F/T),1300);
 ok('zero rate after the jump',.0063,(Math.log(Z/T)-Math.log(J/T))/2,3e-5);ok('bond after the jump',-.0126,J/Z-1,5e-5);ok('parallel move',-.02,Math.exp(-.02)-1,3e-4);ok('shock left after two years',.37,Math.exp(-1),.003);ok('uncertainty in euros',126000,1e7*F/T*S,1200);ok('too expensive by',.0024,.045-m/2,8e-5);
 const v=s*s*integ(u=>((1-Math.exp(-a*u))/a)**2,0,2);ok('variance as an integral',.00013447,v,1e-8);ok('mean as an integral',.085285,integ(t=>b+.02*Math.exp(-a*t),0,2),1e-6);}
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
