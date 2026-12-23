/* node tests/exam-processes.test.mjs   The numbers of the exam on random processes, each by a second route: walks, integration, simulation, a grid */
import{load}from'../tools/load.mjs';const w=load();const{M}=w;let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
const argmin=(f,a,b,k=4000)=>{let m=Infinity,x=a;for(let i=0;i<=k;i++){const t=a+(b-a)*i/k,v=f(t);if(v<m){m=v;x=t;}}return x;};
const root=(f,a,b)=>{let s=Math.sign(f(a));for(let i=0;i<80;i++){const m=(a+b)/2;if(Math.sign(f(m))===s)a=m;else b=m;}return(a+b)/2;};const E=Math.exp;
/* 1. cash balance: a fine lattice walk with absorbing levels, step d million, variance d*d per move, 4/(d*d) moves a month */
{const d=.1,mv=4/(d*d),walk=(lo,hi,moves)=>{const m=Math.round((hi-lo)/d),s=Math.round((12-lo)/d);let p=new Float64Array(m+1),low=0,high=0;p[s]=1;for(let k=0;k<moves;k++){const q=new Float64Array(m+1);for(let i=1;i<m;i++){q[i-1]+=p[i]/2;q[i+1]+=p[i]/2;}low+=q[0];high+=q[m];q[0]=q[m]=0;p=q;}return{p,low,high};};
 ok('ends below 6',integ(x=>M.pdf(x/6)/6,-60,-6),.159,5e-4);
 const f=walk(6,72,9*mv);ok('touches 6 within nine months',f.low,.317,1.5e-3);
 const i=Math.round((10-6)/d),free=walk(-60,84,9*mv).p[Math.round((10+60)/d)];ok('touched, given 10 million at the end',1-f.p[i]/free,.264,1e-3);
 for(const[lo,p,t]of[[6,.429,12],[0,.6,24]]){const m=Math.round((20-lo)/d);/* solve v''=0 and T''=-1 on the lattice */const solve=(rhs,a,b)=>{const c=new Float64Array(m),e=new Float64Array(m);c[0]=0;e[0]=a;for(let j=1;j<m;j++){const q=1-c[j-1]/2;c[j]=.5/q;e[j]=(rhs+e[j-1]/2)/q;}const x=new Float64Array(m+1);x[m]=b;for(let j=m-1;j>=0;j--)x[j]=e[j]+c[j]*x[j+1];return x[Math.round((12-lo)/d)];};
  const v=solve(0,0,1);ok(`good ending with limit ${lo}`,v,p,5e-4);ok(`months until the decision, limit ${lo}`,solve(1,0,0)/mv,t,1e-6);ok('average balance at the end',v*20+(1-v)*lo,12,1e-6);}}
/* 2. dollars: paths of the exchange rate, revenue added up day by day; hedges by search */
{const g=M.gauss(M.rng(3)),D=250,N=20000,R=[],H=[],T=[];for(let i=0;i<N;i++){let W=0,A=0,h=0;for(let k=0;k<D;k++){const x=g()/Math.sqrt(D);A+=(W+x/2)/D;W+=x;if(k===D/2-1)h=W;}R.push(24*.08*A);H.push(24*.08*(A-.5*W));T.push(24*.08*(A-.75*h-.25*(W-h)));}
 ok('revenue risk without a hedge',M.sd(R),1.109,.02);ok('with half sold forward',M.sd(H),.554,.01);ok('with two settings',M.sd(T),.277,.006);ok('the hedge does not change the average',M.mean(H)-M.mean(R),0,.03);
 const v=(a,b)=>h=>integ(t=>(1-t-h)**2,a,b,400);ok('best single hedge',argmin(v(0,1),0,1),.5,1e-3);ok('best first half',argmin(v(0,.5),0,1),.75,1e-3);ok('best second half',argmin(v(.5,1),0,1),.25,1e-3);
 let m=0;for(let j=0;j<12;j++){const h=argmin(v(j/12,(j+1)/12),0,1,2400);m+=v(j/12,(j+1)/12)(h);}ok('monthly hedge',1.92*Math.sqrt(m),.046,5e-4);ok('general formula, n=12',1.92/12/Math.sqrt(12),1.92*Math.sqrt(m),1e-4);ok('size against the revenue',.277/21.6,.013,3e-4);}
/* 3. fund and index: two correlated normals, integrated and simulated */
{const g=M.gauss(M.rng(5)),N=4e5;let lose=0;const X=[],Y=[],Z=[];for(let i=0;i<N;i++){const a=g(),b=.75*a+Math.sqrt(1-.75**2)*g(),x=E((.09-.045)*16+1.2*a),y=E((.08-.02)*16+.8*b);X.push(100*x);Y.push(100*y);Z.push(x/y);if(x<y)lose++;}
 ok('average of the fund',integ(z=>M.pdf(z)*100*E(.72+1.2*z),-10,12),422,.5);ok('average of the index',integ(z=>M.pdf(z)*100*E(.96+.8*z),-10,12),360,.5);ok('median of the fund',M.quantile(X,.5),205,2);ok('median of the index',M.quantile(Y,.5),261,2);
 ok('average ratio',M.mean(Z),1.083,.006);ok('median ratio',M.quantile(Z,.5),.787,.005);ok('fund behind',lose/N,.618,.003);ok('yearly volatility of the log ratio',M.sd(Z.map(Math.log))/4,.2,.001);ok('yearly growth of the average ratio',Math.log(M.mean(Z))/16,.005,4e-4);
 const est=[];for(let i=0;i<20000;i++){let s=0;for(let k=0;k<16;k++)s+=-.015+.2*g();est.push(s/16);}ok('standard error of the growth rate',M.sd(est),.05,.001);}
/* 4. spread: simulated with jumps */
{const r=M.rng(8),g=M.gauss(r),k=2,dt=1/200,N=16000,run=(x0,T,l)=>{const o=[];for(let i=0;i<N;i++){let x=x0;for(let j=0;j<T/dt;j++){x+=-k*x*dt+30*Math.sqrt(dt)*g();if(r()<l*dt)x+=20*g();}o.push(x);}return o;};
 ok('expected spread in half a year',100+M.mean(run(40,.5,4)),114.7,.6);ok('long-run deviation',M.sd(run(0,2,4)),25,.45);ok('long-run deviation without jumps',M.sd(run(0,2,0)),15,.25);
 ok('half-life in years',root(t=>E(-2*t)-.5,0,2),.347,5e-4);ok('half-life in months',12*root(t=>E(-2*t)-.5,0,2),4.2,.05);let a=0,b=0;const n=2e5,hl=Math.log(2)/2;for(let i=0;i<n;i++){const t=-Math.log(1-r())/4;if(t>.25)a++;if(t<hl)b++;}ok('no news in a quarter',a/n,.368,.004);ok('news within a half-life',b/n,.75,.004);
 ok('second moment equation, long run',(()=>{let m=0;for(let i=0;i<1e5;i++)m+=(-4*m+900+4*400)*1e-4;return m;})(),625,.01);ok('share of news',1-15**2/25**2,.64,1e-9);ok('true size of the signal',45/25,1.8,1e-9);}
/* 5. the square contract: integration over the final price, finite differences, weights */
{const av=(m,s,f)=>integ(z=>M.pdf(z)*f(100*E(m-.5*s*s+s*z),z),-10,11),sq=S=>S*S/100;
 ok('price',E(-.02)*av(.02,.2,sq),106.18,.01);ok('average payment',av(.08,.2,sq),122.14,.01);ok('the weight, written with W',E(-.02)*av(.08,.2,(S,z)=>E(-.3*z-.045)*sq(S)),106.18,.01);
 const V=(t,S)=>S*S/100*E(.06*(1-t)),h=1e-3,t=.3,S=90,Vt=(V(t+h,S)-V(t-h,S))/2/h,Vs=(V(t,S+h)-V(t,S-h))/2/h,Vss=(V(t,S+.1)-2*V(t,S)+V(t,S-.1))/.01;ok('pricing equation',Vt+.02*S*Vs+.02*S*S*Vss,.02*V(t,S),1e-5);
 const dr=(Vt+.08*S*Vs+.02*S*S*Vss)/V(t,S),vo=.2*S*Vs/V(t,S);ok('drift in the real world',dr,.14,1e-6);ok('volatility of the contract',vo,.4,1e-6);ok('reward per unit of risk',(dr-.02)/vo,.3,1e-5);
 ok('shares held at the start',(V(0,100+h)-V(0,100-h))/2/h,2.12,.005);ok('surplus',112.75-E(-.02)*av(.02,.2,sq),6.57,.005);ok('break-even volatility',root(s=>E(-.02)*av(.02,s,sq)-112.75,.1,.6),.316,5e-4);
 /* the hedge itself, rebalanced 2,000 times on paths with the real drift */const g=M.gauss(M.rng(2)),e=[];for(let i=0;i<600;i++){let P=100,c=112.75,D=0;const n=1000,d=1/n;for(let j=0;j<n;j++){const q=2*V(j*d,P)/P;c-=(q-D)*P;D=q;c*=E(.02*d);P*=E((.08-.02)*d+.2*Math.sqrt(d)*g());}e.push((c+D*P-sq(P))*E(-.02));}ok('surplus after hedging, average',M.mean(e),6.57,.08);ok('and almost without risk',M.sd(e),0,1.2);}
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
