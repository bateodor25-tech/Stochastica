/* node tests/rates.test.mjs
   Part 5. Every formula of the charts and chapters is checked by a second route: brute force, finite differences, numerical integration or simulation. */
import{load}from'../tools/load.mjs';const w=load();
const{M,Q}=w;let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const C=(id,o={})=>{const c=Q.concepts.find(x=>x.id===id),P={...Q.defaults(c),seed:3,...o};return{P,S:c.compute(P)};};
const integ=(f,a,b,k=4000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
const A=(r,k)=>(1-(1+r)**-k)/r;

/* 5.1 time value */
{const{P,S}=C('time-value');let bank=S.pv;for(let t=1;t<=P.n;t++)bank=bank*(1+P.r)-P.c;ok('present value pays every payment and ends at zero',bank,0,1e-9);ok('annuity formula',12*A(.06,15),S.pv,1e-10);ok('printed value 116.55',S.pv,116.55,.005);
 let lo=0;for(let r=0;r<.4;r+=1e-5)if(S.npv(r)<0){lo=r;break;}ok('internal rate by search',S.roots[0],lo,2e-5);ok('printed internal rate 8.44%',S.roots[0],.0844,5e-5);ok('only one root',S.roots.length,1,0);}
{const{S}=C('time-value',{x:100,c:40,b:-320,n:10});ok('mine: two internal rates',S.roots.length,2,0);ok('mine: first root',S.roots[0],.0248,5e-5);ok('mine: second root',S.roots[1],.3028,5e-5);ok('mine: net value at each root',Math.abs(S.npv(S.roots[0]))+Math.abs(S.npv(S.roots[1])),0,1e-8);}
for(const y of[.01,.05,.13])ok(`par bond is worth 100 at ${y}`,C('time-value',{c:100*y,b:100,n:17,r:y}).S.pv,100,1e-9);
{const{S}=C('time-value',{r:.12,m:'12'});let b=1;for(let i=0;i<12;i++)b+=b*.01;ok('effective rate, monthly',S.eff,b-1,1e-12);ok('effective rate, continuous',C('time-value',{r:.12,m:'c'}).S.eff,(1+.12/1e7)**1e7-1,1e-7);ok('conversion yearly to continuous',Math.exp(Math.log(1.06)),1.06,1e-12);}
{let b=1000;const p=1000/A(.06,3);for(let i=0;i<3;i++)b=b*1.06-p;ok('loan is repaid',b,0,1e-9);ok('loan payment printed',p,374.11,.005);}
{const p=200000/A(.004,300);let b=200000,half=0,total=0;for(let i=1;i<=300;i++){b=b*1.004-p;total+=p;if(i===180-60)ok('mortgage balance after 10 years',b,146844,1);if(!half&&b<1e5)half=i/12;}ok('mortgage payment',p,1145.99,.005);ok('mortgage ends at zero',b,0,1e-5);ok('mortgage total',total,343798,1);ok('mortgage halfway point in years',half,16,.2);}
{let s=0;for(let t=1;t<4000;t++)s+=4*1.03**(t-1)/1.08**t;ok('growing perpetuity',s,80,1e-6);const f=u=>-100*u*u+230*u-132;ok('two-rate deal, 10%',f(1.1),0,1e-9);ok('two-rate deal, 20%',f(1.2),0,1e-9);ok('two-rate deal at 15%',-100+230/1.15-132/1.15**2,.19,.005);}

/* 5.2 duration and convexity */
const bond=(c,T,y,F=100)=>{let s=0;for(let t=1;t<=T;t++)s+=c*F*(1+y)**-t;return s+F*(1+y)**-T;};
{const{P,S}=C('duration-convexity'),h=1e-4;ok('modified duration by finite differences',S.d,-(bond(.04,20,.04+h)-bond(.04,20,.04-h))/2/h/100,1e-4);ok('convexity by finite differences',S.c,(bond(.04,20,.04+h)-200+bond(.04,20,.04-h))/h/h/100,1e-2);ok('par shortcut',S.d,A(.04,20),1e-10);ok('printed new price',S.p1,77.06,.005);ok('printed gain at 2%',bond(.04,20,.02)/100-1,.327,5e-4);
 const W=(y,H)=>bond(.04,20,y)*(1+y)**H;ok('wealth at the duration horizon is flat',(W(.04+h,S.m)-W(.04-h,S.m))/2/h/W(.04,S.m),0,1e-4);ok('holding longer gains from a rise',W(.045,20)>W(.04,20)?1:0,1,0);}
{const p=y=>6/(1+y)+6/(1+y)**2+106/(1+y)**3,h=1e-5;ok('3-year bond price',p(.05),102.7232,1e-4);ok('3-year bond duration',-(p(.05+h)-p(.05-h))/2/h/p(.05),2.7007,1e-4);ok('3-year bond at 5.5%',p(.055),101.349,5e-4);}
{const d20=A(.04,20),d5=A(.04,5),k=d20/d5,g=y=>1e7*(bond(.04,20,y)/100-1)-k*1e7*(bond(.04,5,y)/100-1);ok('hedge size in millions',k*10,30.5,.05);ok('hedged book, +1 point',g(.05),75462,1);ok('hedged book, -1 point',g(.03),89675,1);ok('steepening loss',-k*1e7*(bond(.04,5,.035)/100-1),-689168,1);}
{const a=y=>474.89/(1+y)**3+540.73/(1+y)**12,d=y=>1000/(1+y)**7;ok('immunised at 5%',a(.05)-d(.05),.65,.02);ok('immunised at 3%',a(.03)-d(.03),.76,.02);let worst=1;for(let y=0;y<.12;y+=.001)worst=Math.min(worst,a(y)-d(y));ok('surplus never negative',worst,0,.01);}
{const ts=[2,18],wt=[.5,.5],D=10,h=1e-4,p=y=>.5*Math.exp(-2*y)+.5*Math.exp(-18*y);ok('barbell convexity',(p(h)-2+p(-h))/h/h,164,1e-3);ok('variance identity',D*D+M.sum(ts.map((t,i)=>wt[i]*(t-D)**2)),164,1e-12);ok('barbell loss',p(.01)-1,-.0923,5e-5);ok('bullet loss',Math.exp(-.1)-1,-.0952,5e-5);}

/* 5.3 yield curve */
{const D=[1];[3,3.5,4,4.4].forEach((c,i)=>{D.push((100-c*M.sum(D.slice(1)))/(100+c));});[3,3.5,4,4.4].forEach((c,i)=>{let s=0;for(let t=1;t<=i+1;t++)s+=c*D[t];ok(`bootstrapped curve reprices bond ${i+1}`,s+100*D[i+1],100,1e-10);});ok('zero rate year 3',D[3]**(-1/3)-1,.0403,5e-5);ok('zero rate year 4',D[4]**-.25-1,.0445,5e-5);ok('forward year 4',D[3]/D[4]-1,.0573,5e-5);}
for(const o of[{},{b0:.03,b1:.02,b2:.06,l:3}]){const{P,S}=C('yield-curve',o),h=1e-5;for(const t of[.5,2,9]){ok('zero rate is the average forward',S.y(t),integ(S.f,0,t)/t,1e-8);ok('forward is y + t y\'',S.f(t),S.y(t)+t*(S.y(t+h)-S.y(t-h))/2/h,1e-8);}ok('short end',S.y(1e-9),P.b0+P.b1,1e-9);ok('long end',S.y(1e6),P.b0,1e-6);}
{const g=x=>(1-Math.exp(-x))/x-Math.exp(-x);let m=0,k=0;for(let x=.1;x<6;x+=1e-4)if(g(x)>m){m=g(x);k=x;}ok('hump position',k,1.793,1e-3);ok('hump height',m,.298,5e-4);const{S}=C('yield-curve');ok('printed y(2)',S.y(2),.0302,5e-5);ok('printed f(2)',S.f(2),.0348,5e-5);ok('printed y(10)',S.y(10),.03966,5e-6);
 const pr=c=>{let s=0;for(let t=1;t<=10;t++)s+=100*c*Math.exp(-S.y(t)*t);return s+100*Math.exp(-S.y(10)*10);};for(const[c,p,y]of[[.01,75.47,.0403],[.08,132.97,.0395]]){ok(`price of the ${c*100}% bond`,pr(c),p,.005);ok(`its yield`,M.bisect(q=>bond(c,10,q)-pr(c),.001,.2),y,5e-5);}}

/* 5.4 forward rates and swaps */
{const{P,S}=C('forward-rates');ok('lend long, borrow short',Math.log(Math.exp(3*S.y(3))/Math.exp(2*S.y(2))),S.fw,1e-12);ok('forward is the average of the instantaneous curve',S.fw,integ(S.f,2,3),1e-9);ok('printed par rate',S.par,.03567,5e-6);ok('par rate is a weighted average of forwards',S.par,M.sum(S.F1.map((f,i)=>f*S.D(i+1)))/S.A,1e-12);}
for(const o of[{},{K:.06,n:17},{s:.07,l:.01,K:.02,n:9}]){const{S}=C('forward-rates',o);ok('swap: two bonds against forwards',S.bonds,S.fras,1e-10);}
{const a=C('forward-rates').S,b=C('forward-rates',{s:.035,l:.055}).S,K=a.par;ok('old swap after a rise of one point',100*(1-b.D(5)-K*b.A),100*b.A*(b.par-K),1e-10);ok('printed value 4.55',100*b.A*(b.par-K),4.55,.005);
 const R=t=>a.D(1+t)/a.D(1),left=100*(1-R(4)-K*(R(1)+R(2)+R(3)+R(4)));ok('forwards come true: total profit is zero',left+100*(a.F1[0]-K),0,1e-10);ok('printed first exchange',100*(a.F1[0]-K),-.728,5e-4);}
{/* a payer swap by simulation: Vasicek paths, floating rate known at the start of each year from the bond formula */
 const r0=.02,b=.05,a=.4,s=.015,B=T=>(1-Math.exp(-a*T))/a,lnA=T=>(B(T)-T)*(b-s*s/2/a/a)-s*s*B(T)**2/4/a,D=(r,T)=>Math.exp(lnA(T)-B(T)*r),K=.035,g=M.gauss(11),N=20000,m=50,dt=1/m,e=Math.exp(-a*dt),sd=s*Math.sqrt((1-e*e)/2/a);let t=0,q=0;for(let i=0;i<N;i++){let r=r0,I=0,v=0;for(let y=0;y<3;y++){const L=1/D(r,1)-1;for(let j=0;j<m;j++){const z=b+(r-b)*e+sd*g();I+=(r+z)/2*dt;r=z;}v+=Math.exp(-I)*(L-K);}t+=v;q+=v*v;}t/=N;ok('swap value by simulation, no forwards used',t,1-D(r0,3)-K*(D(r0,1)+D(r0,2)+D(r0,3)),4*Math.sqrt((q/N-t*t)/N));}

/* 5.5 short-rate models */
{const rk=(f,y,T,k=4000)=>{const h=T/k;for(let i=0;i<k;i++){const a=f(y),b=f(y.map((v,j)=>v+h/2*a[j])),c=f(y.map((v,j)=>v+h/2*b[j])),d=f(y.map((v,j)=>v+h*c[j]));y=y.map((v,j)=>v+h/6*(a[j]+2*b[j]+2*c[j]+d[j]));}return y;};
 for(const o of[{},{r0:.07,b:.03,a:.15,s:.02}]){const v=C('short-rate-models',o),c=C('short-rate-models',{...o,md:'c'}),{r0,b,a,s}=v.P,sc=s/Math.sqrt(b);for(const T of[2,10,30]){const x=rk(([B,L])=>[1-a*B,-a*b*B+s*s*B*B/2],[0,0],T);ok(`Vasicek yield against its differential equation, ${T}y`,v.S.Y(T),(x[0]*r0-x[1])/T,1e-9);const y=rk(([B,L])=>[1-a*B-sc*sc*B*B/2,-a*b*B],[0,0],T);ok(`CIR yield against its differential equation, ${T}y`,c.S.Y(T),(y[0]*r0-y[1])/T,1e-9);}
  const far=S=>(S.Y(500)*500-S.Y(400)*400)/100;ok('Vasicek long yield',far(v.S),v.S.inf,1e-9);ok('CIR long yield',far(c.S),c.S.inf,1e-9);for(const z of[v,c])ok(`${z.P.md==='v'?'Vasicek':'CIR'}: simulated 10-year yield`,z.S.mc[9],z.S.Y(10),.0015);}
 const{P,S}=C('short-rate-models');ok('printed 10-year yield',S.Y(10),.03324,5e-6);const B=T=>(1-Math.exp(-.3*T))/.3;ok('variance of the integrated rate',integ(u=>(P.s*B(u))**2,0,10),.008524,1e-6);ok('chance of a negative rate',S.neg,.0059,5e-5);ok('hedge ratio',100*B(10)/B(2),210.6,.05);ok('convexity example',C('short-rate-models',{r0:.04,b:.04,a:.1,s:.02}).S.Y(10),.03664,5e-6);
 const g=M.gauss(5);let z=0,N=60000,k=200,dt=5/k,e=Math.exp(-.3*dt),sd=.012*Math.sqrt((1-e*e)/.6),xs=[];for(let i=0;i<N;i++){let r=.02;for(let j=0;j<k;j++)r=.04+(r-.04)*e+sd*g();xs.push(r);if(r<0)z++;}ok('chance of a negative rate in 5 years',z/N,.0093,.0016);ok('mean in 5 years',M.mean(xs),.03554,2e-4);ok('deviation in 5 years',M.sd(xs),.0151,1.5e-4);}
{ok('two scenarios: yield of the average price',-Math.log(.5*(Math.exp(-.2)+Math.exp(-.6)))/10,.038,5e-5);
 /* Feller: chance of falling to eps before reaching R, by the scale function and by simulation */
 const a=.5,b=.04,R=.06,x0=.02,eps=.004,p=s=>{const f=r=>r**(-2*a*b/s/s)*Math.exp(2*a*r/s/s);return integ(f,x0,R)/integ(f,eps,R,20000);},s=.25,g=M.gauss(8);let hit=0;const N=6000,dt=1/2500;for(let i=0;i<N;i++){let r=x0;while(r>eps&&r<R)r+=a*(b-r)*dt+s*Math.sqrt(r*dt)*g();if(r<=eps)hit++;}ok('gambler\'s ruin for CIR',hit/N,p(s),.03);
 const q=(s,e)=>{const f=u=>Math.exp(u*(1-2*a*b/s/s)+2*a*Math.exp(u)/s/s);return integ(f,Math.log(x0),Math.log(R))/integ(f,Math.log(e),Math.log(R),40000);};ok('Feller holds: chance of reaching zero vanishes',q(.15,1e-9),0,1e-4);ok('Feller fails: chance stays positive',q(.35,1e-12)>.2?1:0,1,0);}
/* numbers added in the review of the chapters */
{let goods=100,money=100;for(let i=0;i<10;i++)money*=1.02;for(let i=0;i<10;i++)goods/=1+(1.06/1.02-1);ok('real and money rates give the same value',money/1.06**10,goods,1e-10);{let b=30878.87,q=18844.47,c=1;for(let i=0;i<20;i++){b*=1.05;q*=1.05;c*=1.025;}ok('savings buy the basket',b/c,50000,.1);ok('the friend, in today\'s goods',q/c,30514,.5);ok('price of the basket',50000*c,81931,.5);}ok('pension in ten years, in money',money,121.90,.005);ok('pension today',goods,68.07,.005);ok('inflation counted twice',100/1.06**10,55.84,.005);
 let a=0,b=0,c=0;for(let t=1;t<4000;t++){const d=1.09**-t;a+=5*d;b+=5*1.03**(t-1)*d;c+=3.75*1.03**(t-1)*d;}ok('share without growth',a,55.6,.05);ok('growth without a bill',b,83.3,.05);ok('growth paid for',c,62.5,1e-6);
 ok('effective duration, one point',(bond(.04,20,.03)-bond(.04,20,.05))/2,13.67,.005);ok('payment in year seven',100*Math.exp(-integ(C('yield-curve').S.f,0,7)),76.83,.005);
 const F=C('forward-rates').S.F1[2];for(const L of[.025,.05])ok(`loan plus agreement at ${L}`,100*L+100*(F-L),3.693,5e-4);
 const p2=.5*Math.exp(-.03)+.5*Math.exp(-.07);ok('two-step price',p2,.95142,5e-6);ok('two-step yield',-Math.log(p2)/2,.0249,5e-5);
 const y=(r0,T)=>{const m=integ(t=>.04+(r0-.04)*Math.exp(-.3*t),0,T),v=integ(u=>(.012*(1-Math.exp(-.3*u))/.3)**2,0,T);return(m-v/2)/T;};for(const[r,T,z]of[[.02,2,.0249],[.05,2,.0475],[.02,10,.0332],[.05,10,.0427]]){ok(`yield for ${T} years at a short rate of ${r}`,y(r,T),z,5e-5);ok('  and the formula agrees',C('short-rate-models',{r0:r}).S.Y(T),y(r,T),1e-8);}}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
