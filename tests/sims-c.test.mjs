/* node tests/sims-c.test.mjs   Path laboratory, free money, loan pool */
import{load}from'../tools/load.mjs';const w=load(),{M,Q}=w;let bad=0,n=0;
const ok=(name,a,b,tol=0)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol.toPrecision(3)})`);},yes=(name,v)=>ok(name,v?1:0,1);
{/* ---- the path laboratory: exact answers by an independent route ---- */
 const L=Q.pathLab,B=L.BASE,q={...B,mu:.03},ju={...q,model:'jump',sig:.15},he={...q,model:'heston'},ou={...B,model:'ou',sig:.3};
 ok('chance above 110, normal law',L.exact(B,{type:'above',K:110}),1-M.cdf((Math.log(1.1)-.04)/.2),2e-5);ok('the number in the theory',L.exact(B,{type:'above',K:110}),.391,5e-4);
 for(const K of[95,105,120])ok(`call ${K}, Black-Scholes`,L.exact(q,{type:'call',K}),M.bs(100,K,1,.03,.2,'call').price,1e-5);
 {/* worst 5% of a lognormal: F N(z - s) / 5% */const z=M.inv(.05);ok('worst 5%, closed formula',L.exact(B,{type:'tail',a:.05}),100*Math.exp(.06)*M.cdf(z-.2)/.05,2e-3);}
 for(const K of[90,110])ok(`call ${K} with jumps, series of Merton`,L.exact(ju,{type:'call',K}),M.mertonJump(100,K,1,.03,.15,B.lam,B.jm,B.jd,'call'),1e-4);
 {const e=Math.exp(-2),m=Math.log(80)+Math.log(100/80)*e,s=.3*Math.sqrt((1-e*e)/4);ok('pulled back, chance above 90',L.exact(ou,{type:'above',K:90}),1-M.cdf((Math.log(90)-m)/s),2e-5);}
 {const l=L.law(he);ok('Heston density has mass 1',l.F[l.F.length-1],1,1e-4);let e=0;l.x.forEach((x,i)=>e+=l.y[i]*Math.exp(x)*l.h);ok('Heston: discounted share is worth 100',e*Math.exp(-.03),100,.02);
  /* second formula: Gil-Pelaez probabilities from the characteristic function */const cf=u=>L.hestonCF(he,u);for(const K of[90,115]){const k=Math.log(K/100),N=4000,h=.05;let P2=0;for(let i=0;i<N;i++){const u=(i+.5)*h,[a,b]=cf(u);P2+=(Math.cos(u*k)*b-Math.sin(u*k)*a)/u*h;}ok(`Heston, chance above ${K} by Gil-Pelaez`,L.exact(he,{type:'above',K},l),.5+P2/Math.PI,2e-4);}
  const flat=L.exact({...he,vv:.001},{type:'call',K:110});ok('Heston without its own noise is Black-Scholes',flat,M.bs(100,110,1,.03,.2,'call').price,3e-3);}
 {/* tripwire: reflection against a fine binomial-free check, the Brownian bridge */const p={...q,sig:.25},g=M.gauss(8),r=M.rng(9),K=100,b=90,N=60000;let s=0,s2=0;for(let i=0;i<N;i++){const x=.03-.03125+.25*g(),S=100*Math.exp(x),a=Math.log(100/b),c=a+x,alive=c>0&&r()>Math.exp(-2*a*c/.0625),y=alive?Math.exp(-.03)*Math.max(S-K,0):0;s+=y;s2+=y*y;}const m=s/N,se=Math.sqrt((s2/N-m*m)/N);ok('tripwire watched all the time, Brownian bridge',L.outCall(p,K,b),m,3*se);}
 /* every mission: the simulation agrees with the exact answer, and the standard error is honest */
 for(let i=0;i<L.MIS.length;i++){const m=L.mission(i,3),x=L.run(m.p,m.q,6000,40+i),t=L.exact(m.p,m.q);ok(`mission ${i+1}, 6,000 paths`,x.est,t,3.2*x.se);}
 {const m={p:q,q:{type:'call',K:105}},t=L.exact(m.p,m.q),x=L.run(m.p,m.q,12000,5),rms=k=>{let s=0,c=0;for(let i=0;i+k<=x.y.length;i+=k){s+=(M.mean(x.y.slice(i,i+k))-t)**2;c++;}return Math.sqrt(s/c);};ok('four times the paths, half the error',rms(25)/rms(100),2,.35);
  const a=L.run(m.p,m.q,12000,5,true);yes('mirror paths help a call',a.se<x.se*.95);ok('mirror paths have the right average',a.est,t,3.2*a.se);}
 {const m={p:{...B,mu:.03},q:{type:'above',K:101}};yes('mirror paths help most near the middle',(L.run(m.p,m.q,6000,5).se/L.run(m.p,m.q,6000,5,true).se)**2>4);}
 {const S=L.sampler(B,1),a=new Float64Array(L.STEPS+1),b=new Float64Array(L.STEPS+1);S.draw();S.build(1,a,0);S.build(-1,b,0);ok('twins: logarithms add up to twice the drift',Math.log(a[252]*b[252]/1e4),2*(.06-.02),1e-9);}
 {const x=Array.from({length:1000},(_,i)=>i+1);ok('5% cut of a sample',L.tailCut(x,.05),50);}}
{/* ---- free money: the linear program against brute force, its own dual, and closed relations ---- */
 const F=Q.freeMoney;{const o=F.simplex([[1,1],[1,3]],[4,6],[3,5]);ok('small linear program by hand',o.v,14,1e-9);}
 let viol=0,dual=0,gap=0,flat=0,labels=0,cnt={real:0,bait:0,none:0},w1=0,brute=0;const r=M.rng(77);
 for(let lev=0;lev<3;lev++)for(let s=1;s<=40;s++){const R=F.deal(lev,s*101+lev),b=F.best(R),N=R.q.length;cnt[R.truth]++;
  if((R.truth==='real')!==(b.v>1e-6))labels++;if(R.truth!=='real'&&F.best(R,'lottery').v>1e-6)labels++;
  /* the dual solution proves that nothing better exists: y >= 0, A'y >= c, b.y = v */
  if(b.y.some(y=>y<-1e-7))dual++;for(let j=0;j<b.c.length;j++){let t=0;b.A.forEach((a,i)=>t+=a[j]*b.y[i]);if(t<b.c[j]-1e-6)dual++;}gap=Math.max(gap,Math.abs(b.b.reduce((t,x,i)=>t+x*b.y[i],0)-b.v));
  if(b.v>1e-6&&F.worst(R,b.n).w<b.v*.8999)w1++;
  /* 1,500 random small trades: none beats it, none is free where the page says there is nothing */
  for(let k=0;k<1500;k++){const m=new Array(N).fill(0);for(let i=0;i<4;i++)m[Math.floor(r()*N)]=Math.floor(r()*7)-3;const z=F.worst(R,m);if(z.w>b.v+1e-6)viol++;if(R.truth!=='real'&&m.some(x=>x)&&F.free(z))brute++;}
  /* the lowest point really is the lowest */if(s<8){const m=R.q.map(()=>Math.floor(r()*5)-2),z=F.worst(R,m);for(let S=0;S<400;S+=1.7)if(F.total(R,m,S)<z.w-1e-6)flat++;}}
 ok('random trades that beat the program, of 180,000',viol,0);ok('free trades on screens without any',brute,0);ok('dual certificate broken',dual,0);ok('duality gap',gap,0,1e-6);ok('wrong labels of rounds',labels,0);ok('whole lots keep the profit',w1,0);ok('no price is worse than the reported worst',flat,0);yes('all three kinds of round occur',cnt.real>30&&cnt.bait>12&&cnt.none>5);
 {/* the example of the theory: sell call, buy put, buy share */const R={T:.5,fee:0,bond:{bid:.98,ask:.98},q:[{t:'share',K:0,bid:100,ask:100},{t:'call',K:100,bid:7.1,ask:7.1},{t:'put',K:100,bid:4.6,ask:4.6}]},z=F.worst(R,[1,-1,1]);ok('parity example, dollars a share',z.w/100,100-97.5/.98,1e-9);ok('and its best size is ten lots',F.best(R).v,1000*(100-97.5/.98),1e-6);yes('a naked call has no floor',F.worst(R,[0,-1,0]).w===-Infinity);}
 {/* one lot, one relation: the program finds exactly gap minus cost */const D=.98,mk=(cb,ca)=>({T:.5,fee:1,bond:{bid:D,ask:D},q:[{t:'share',K:0,bid:99.99,ask:100.01},{t:'call',K:100,bid:cb,ask:ca},{t:'put',K:100,bid:4.55,ask:4.65}]}),R=mk(7.05,7.15),g=F.gaps({...R,q:[...R.q,{t:'fwd',K:0,bid:100/D,ask:100/D}]}).find(x=>x.k==='parity');ok('gap minus cost, times ten lots, carried to expiry',F.best(R).v,(Math.abs(g.gap)-g.cost)*1000/D,1e-6);ok('gap of the example',g.gap,.5,1e-9);ok('cost of the example',g.cost,.14,1e-9);yes('a gap of 0.12 does not survive',F.best(mk(6.67,6.77)).v<1e-9);}}
{/* ---- the loan pool ---- */
 const C=Q.creditPool,p=.06,g=.5,sum=d=>M.sum(Array.from(d)),mean=d=>M.sum(Array.from(d,(v,k)=>v*k));
 {const d=C.dist(p,0);let b=Math.pow(1-p,100),e=0;for(let k=0;k<=100;k++){e=Math.max(e,Math.abs(d[k]-b));b*=(100-k)/(k+1)*p/(1-p);}ok('no correlation: binomial',e,0,1e-12);ok('standard deviation 2.37',C.sdOf(d),Math.sqrt(100*p*(1-p)),1e-9);}
 for(const r of[.05,.2,.45,.8]){const d=C.dist(p,r);ok(`correlation ${r}: chances add up`,sum(d),1,1e-7);ok(`correlation ${r}: always 6 defaults on average`,mean(d),6,2e-5);const F=C.fair(p,r,g);ok(`correlation ${r}: slices carry the whole loss`,M.sum(F.map((f,i)=>f.el*(C.SL[i].b-C.SL[i].a))),p*g,1e-6);}
 {/* Vasicek: 2,000 loans */const r=.2,d=C.dist(p,r,2000);let c=0,e=0;for(let k=0;k<2000;k++){c+=d[k];if(k%20===19&&k>30)e=Math.max(e,Math.abs(c-C.vasicekCDF((k+.5)/2000,p,r)));}ok('large pool: formula of Vasicek',e,0,.004);}
 {const f=[0,.1,.3,.5].map(r=>C.fair(p,r,g));yes('equity gains from correlation',f.every((x,i)=>!i||x[0].el<f[i-1][0].el));yes('senior suffers from it',f.every((x,i)=>!i||x[2].el>f[i-1][2].el));}
 {/* joint default of two loans, by simulation of the hidden numbers */const r=.3,h=M.gauss(4),c=M.inv(p),N=200000;let k=0;for(let i=0;i<N;i++){const m=h();if(Math.sqrt(r)*m+Math.sqrt(1-r)*h()<c&&Math.sqrt(r)*m+Math.sqrt(1-r)*h()<c)k++;}const d=C.dist(p,r),two=M.sum(Array.from(d,(v,j)=>v*j*(j-1)))/9900;ok('two given loans both default',two,k/N,3*Math.sqrt(two/N));}
 {/* histories: default times, slice losses and the fair spread */const r=.3,h=M.gauss(12),N=20000,F=C.fair(p,r,g),spr=F.map(f=>f.spread),S=[[],[],[]];let y2=0,all=0;for(let i=0;i<N;i++){const t=C.times(C.shocks(h),p,r);for(const v of t){if(v<=2)y2++;if(v<=5)all++;}C.returns(t,spr,g).forEach((v,j)=>S[j].push(v));}ok('defaults within five years',all/N/100,p,.0015);ok('defaults within two years',y2/N/100,C.pdAt(p,2),.0008);S.forEach((v,j)=>ok(`${C.SL[j].n} at the fair spread earns nothing on average`,M.mean(v),0,3.2*M.sd(v)/Math.sqrt(N)));}
 {const s=C.shocks(M.gauss(3)),k=r=>C.times(s,p,r).filter(t=>t<=5).length;s.m=-2.2;yes('same shocks in a bad economy: more correlation, more defaults',k(.5)>k(.2)&&k(.2)>k(0));}
 ok('correlation read back from the spread of the counts',C.implied(C.sdOf(C.dist(p,.25)),p),.25,1e-4);
 {const R=C.futures(p,.45,C.fair(p,.1,g).map(f=>f.spread),g,3000,2),b=C.bestBook(R);yes('2007: the careful book buys equity only',b.a[0]>0&&b.a[1]===0&&b.a[2]===0);yes('and respects the limit',b.br<=.05);}}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
