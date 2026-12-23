/* node tests/long-run-investing.test.mjs
   Checks for the page long-run-investing: every formula by a second route, and the numbers printed in the chapter. */
import{load}from'../tools/load.mjs';const w=load();
const{M,Q}=w,LR=Q.longlab,{sqrt,exp,log,abs}=Math;
let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const C=(o={})=>{const c=Q.concepts.find(x=>x.id==='long-run-investing'),P={...Q.defaults(c),seed:c.seed||1,...o};return{P,S:c.compute(P),c};};
/* a deposit is followed month by month, prices and pot separately: no real return is used here */
const book=(C0,r,i,c,m,rise=true)=>{let v=0,p=1;const g=((1+r)*(1-c))**(1/12),h=(1+i)**(1/12);for(let t=0;t<m;t++){p*=h;v=v*g+(rise?C0*p:C0);}return{v,p,today:v/p};};
const r=.07,i=.025,c=.01,s=.15,R=1.07/1.025,g=R*.99,q=g**(1/12),mu=log(g),m=mu-s*s/2;
/* inflation */
ok('real return',LR.real(r,i),.0439,5e-5);ok('second form (r-i)/(1+i)',LR.real(.2,.15),.05/1.15,1e-12);ok('prices after 30 years',1.025**30,2.10,.005);
ok('ex 1: country A',LR.real(.2,.15)*100,4.35,.005);ok('ex 1: country B',LR.real(.07,.025)*100,4.39,.005);ok('ex 1: 1/1.15',1/1.15,.87,.005);
/* regular saving */
const b0=book(300,r,i,0,360),b1=book(300,r,i,c,360),b2=book(300,r,i,.02,360);
ok('monthly factor',R**(1/12),1.003587,5e-7);ok('no costs, by book-keeping',b0.today,219889,1);ok('geometric sum',LR.fv(300,R-1,360),b0.today,.01);ok('statement',b0.v,461233,1);
ok('share of the first ten years',(LR.fv(300,R-1,360)-LR.fv(300,R-1,240))/LR.fv(300,R-1,360),.48,.005);
/* costs */
ok('lump sum, 1%',1-.99**30,.26,.001);ok('lump sum, 2%',.98**30,.545,.001);ok('result at 1%',b1.today,183975,1);ok('result at 2%',b2.today,154778,1);ok('LR.mean',LR.mean(C().P),b1.today,.01);
ok('share lost 1%',1-b1.today/b0.today,.163,.0005);ok('share lost 2%',1-b2.today/b0.today,.296,.0005);const gain=b0.today-108000;ok('gain',gain,111889,1);ok('removed by 1%',b0.today-b1.today,35915,1);ok('gain lost 1%',(b0.today-b1.today)/gain,.32,.005);ok('gain lost 2%',(b0.today-b2.today)/gain,.58,.005);
ok('points taken from the real return',(R-g)*100,1.04,.005);ok('almost a quarter',(R-g)/(R-1),.24,.005);ok('cost of the last year',.01*b1.today,1800,50);
/* chance: exact moments by recursion, medians by a large simulation with its own shocks */
ok('drift',mu*100,3.29,.005);ok('m',m*100,2.17,.005);ok('median over mean, lump',exp(-.5*s*s*30),.71,.005);
const rnd=M.gauss(M.rng(977)),sim=(sg,gr,mon,C0=300,N=40000)=>{const V=new Float64Array(N),v=sg/sqrt(12),a=log(gr)/12-v*v/2;for(let t=0;t<mon;t++)for(let p=0;p<N;p+=2){const z=v*rnd();V[p]=V[p]*exp(a+z)+C0;V[p+1]=V[p+1]*exp(a-z)+C0;}return V.sort();},Qt=(V,p)=>V[Math.floor(p*V.length)];
const A=sim(s,g,360);ok('mean of the simulation',M.mean(A),b1.today,1800);ok('middle',Qt(A,.5),157000,1300);ok('middle over mean',Qt(A,.5)/b1.today,.85,.01);ok('worst 1 in 20',Qt(A,.05),72000,900);ok('best 1 in 20',Qt(A,.95),386000,6000);ok('below paid in',A.filter(x=>x<108000).length/A.length,.22,.008);ok('above the average',A.filter(x=>x>b1.today).length/A.length,.38,.008);
[['save 330',s,g,360,330,173000],['cost 2%',s,R*.98,360,300,133000],['ten years later',s,g,240,300,92000],['volatility 25%',.25,g,360,300,121000],['return 5%',s,1.05*.99/1.025,360,300,117000],['inflation 6%',s,1.07*.99/1.06,360,300,94000]].forEach(([a,x,y,mo,C0,want])=>ok('middle, '+a,Qt(sim(x,y,mo,C0,20000),.5),want,want*.012));
/* the page itself */
const D=C();ok('page: middle',D.S.med,157000,600);ok('page: average',D.S.mean,183975,1);ok('page: statement',D.S.state,461233,1);ok('page: paid in',D.S.paid[30],108000,.01);ok('page: 5%',D.S.q[0][30],72000,500);ok('page: 95%',D.S.q[4][30],386000,1500);ok('page: less than paid in',D.S.less,.22,.005);
ok('page: simulated mean',M.mean(D.S.end),183975,3000);const D2=C({c:.02}).S;ok('page: preset 2%, one in three',D2.less,1/3,.02);ok('page: preset 2%, average',D2.mean,155000,500);const D6=C({i:.06}).S;ok('page: preset 6%, most end below',+(D6.less>.55),1,0);ok('page: preset 6%, larger statement',+(D6.state>D.S.state),1,0);
ok('page: preset 20 years, two fifths',1-C({T:20}).S.med/D.S.med,.41,.01);const D0=C({s:0}).S;ok('page: no volatility, one line',D0.q[4][30]-D0.q[0][30],0,1e-6);ok('page: no volatility, middle = average',D0.med,D0.mean,1e-6);
/* time */
const N=M.cdf,ls=T=>N(-m*sqrt(T)/s),wq=T=>10000*exp(m*T-1.645*s*sqrt(T));[[1,.44,7984,15],[10,.32,5691,4.7],[30,.21,4958,2.7]].forEach(([T,p,x,d])=>{ok(`loss after ${T}`,ls(T),p,.005);ok(`worst 1 in 20 after ${T}`,wq(T),x,1);ok(`deviation of the average ${T}`,100*s/sqrt(T),d,.05);});
{const K=40000,x=new Float64Array(K);for(let k=0;k<K;k++){let u=0;for(let t=0;t<30;t++)u+=m+s*rnd();x[k]=u;}x.sort();ok('loss after 30, simulated',x.filter(u=>u<0).length/K,.2144,.008);ok('worst 1 in 20, simulated',10000*exp(x[K/20]),4958,120);ok('spread of the log amount',M.sd(x),s*sqrt(30),.01);ok('spread of the yearly average',M.sd(x)/30,s/sqrt(30),.0004);}
let bT=0,bv=1e9;for(let T=.1;T<200;T+=.01)if(wq(T)<bv){bv=wq(T);bT=T;}ok('ex 4: worst year by search',bT,32.4,.05);ok('ex 4: lowest value',bv/1e4,.495,.0005);ok('ex 4: exponent',(1.645*s)**2/4/m,.7026,1e-4);ok('ex 4: back at the start',wq(4*bT)/1e4,1,.001);ok('ex 4: 130 years',4*bT,130,.5);ok('ex 4: root',1.645*s/2/m,5.69,.005);
/* order */
const sv=a=>a.reduce((v,x)=>(v+100)*x,0),wd=a=>a.reduce((v,x)=>v*x-100,300);ok('lump sum',.8*1.05*1.3,1.092,1e-12);ok('saving, bad first',sv([.8,1.05,1.3]),375.7,.05);ok('saving, good first',sv([1.3,1.05,.8]),273.2,.05);ok('withdrawing, bad first',wd([.8,1.05,1.3])+100,61.1,.05);ok('withdrawing, good first',wd([1.3,1.05,.8]),63.6,.05);
/* all at once or month by month */
{const mo=[1,2,3,4,5,6,7,8,9,10,11,12],lump=12000*g,part=1000*M.sum(mo.map(k=>q**k));ok('all at once',lump,12402,1);ok('month by month',part,12216,1);ok('cost of waiting',lump-part,185,.5);const mom=(st,d)=>{let e1=st,e2=st*st;for(let t=0;t<12;t++){const x=e1+d,y=e2+2*d*e1+d*d;e1=x*q;e2=y*q*q*exp(s*s/12);}return sqrt(e2-e1*e1);};ok('deviation, at once',mom(12000,0),1871,1);ok('deviation, monthly',mom(0,1000),1131,1);
let win=0;const K=40000,v=s/sqrt(12);for(let k=0;k<K;k++){let L=12000,V=0;for(let t=0;t<12;t++){const e=q*exp(v*rnd()-v*v/2);L*=e;V=(V+1000)*e;}if(L>V)win++;}ok('at once is ahead',win/K,.54,.008);}
/* exercises 2 and 3 */
const f=book(300,r,i,c,360,false);ok('ex 2: statement',f.v,288688,1);ok('ex 2: today',f.today,137630,1);ok('ex 2: page, flat amount',LR.mean({...D.P,rise:'flat'}),f.today,.01);ok('ex 2: last deposit',300/1.025**30,143,.05);
ok('ex 3: monthly, 1%',300*b0.today/b1.today,359,.5);ok('ex 3: monthly, 2%',300*b0.today/b2.today,426,.5);const till=k=>{let t=0,v=0;const z=(R*(1-k))**(1/12);while(v<b0.today){v=v*z+300;t++;}return t;};ok('ex 3: months, 1%',till(.01),402.1,1);ok('ex 3: years, 1%',till(.01)/12,33.5,.09);ok('ex 3: years, 2%',till(.02)/12,38.3,.09);ok('ex 3: q',q,1.002747,5e-7);
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
