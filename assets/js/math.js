/* Pure maths, no DOM. Tested in tests/math.test.mjs */
(function(root){
'use strict';
const M={};
/* seeded uniform generator (mulberry32), so every chart is reproducible */
M.rng=function(seed){let s=(seed*2654435761)|0;return function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
/* standard normal generator, polar method */
M.gauss=function(seed){const r=typeof seed==='function'?seed:M.rng(seed);let c=null;return function(){if(c!==null){const x=c;c=null;return x;}let u,v,q;do{u=2*r()-1;v=2*r()-1;q=u*u+v*v;}while(q>=1||q===0);const f=Math.sqrt(-2*Math.log(q)/q);c=v*f;return u*f;};};
M.expo=(r,rate)=>-Math.log(1-r())/rate;
M.poisson=function(r,l){let k=0,p=Math.exp(-l),s=p;const u=r();while(u>s&&k<1000){k++;p*=l/k;s+=p;}return k;};
M.lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
M.logspace=(a,b,n)=>M.lin(Math.log(a),Math.log(b),n).map(Math.exp);
M.clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
M.sum=a=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i];return s;};
M.mean=a=>M.sum(a)/a.length;
M.variance=a=>{const m=M.mean(a);let s=0;for(let i=0;i<a.length;i++)s+=(a[i]-m)**2;return s/(a.length-1);};
M.sd=a=>Math.sqrt(M.variance(a));
M.quantile=(a,q)=>{const s=Float64Array.from(a).sort(),i=(s.length-1)*q,l=Math.floor(i);return s[l]+(s[Math.min(l+1,s.length-1)]-s[l])*(i-l);};
M.hist=(a,lo,hi,n)=>{const d=new Array(n).fill(0),dx=(hi-lo)/n;for(let i=0;i<a.length;i++){const k=Math.floor((a[i]-lo)/dx);if(k>=0&&k<n)d[k]++;}return{x0:lo,dx,d:d.map(c=>c/a.length/dx)};};
/* normal distribution. cdf: Hart (1968) as given by West (2005), double precision */
M.pdf=x=>Math.exp(-x*x/2)/2.5066282746310002;
M.cdf=function(x){const z=Math.abs(x);let c=0;if(z<=37){const e=Math.exp(-z*z/2);if(z<7.07106781186547){const b=((((((3.52624965998911e-2*z+.700383064443688)*z+6.37396220353165)*z+33.912866078383)*z+112.079291497871)*z+221.213596169931)*z+220.206867912376);const d=(((((((8.83883476483184e-2*z+1.75566716318264)*z+16.064177579207)*z+86.7807322029461)*z+296.564248779674)*z+637.333633378831)*z+793.826512519948)*z+440.413735824752);c=e*b/d;}else{const b=z+1/(z+2/(z+3/(z+4/(z+.65))));c=e/b/2.506628274631;}}return x>0?1-c:c;};
M.bisect=function(f,a,b,n=80){let fa=f(a);for(let i=0;i<n;i++){const m=(a+b)/2,fm=f(m);if((fm>0)===(fa>0)){a=m;fa=fm;}else b=m;}return(a+b)/2;};
M.inv=p=>p<=0?-Infinity:p>=1?Infinity:p>.5?-M.inv(1-p):M.bisect(x=>M.cdf(x)-p,-38,0,70);
/* gamma, beta, Student t */
M.lgamma=function(x){const g=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.1208650973866179e-2,-.5395239384953e-5];let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(let j=0;j<6;j++)s+=g[j]/++y;return-t+Math.log(2.5066282746310005*s/x);};
M.betapdf=(x,a,b)=>x<=0||x>=1?0:Math.exp((a-1)*Math.log(x)+(b-1)*Math.log(1-x)+M.lgamma(a+b)-M.lgamma(a)-M.lgamma(b));
M.ibeta=function(x,a,b){if(x<=0)return 0;if(x>=1)return 1;const f=Math.exp(M.lgamma(a+b)-M.lgamma(a)-M.lgamma(b)+a*Math.log(x)+b*Math.log(1-x));const cf=(x,a,b)=>{let c=1,d=1-(a+b)*x/(a+1);if(Math.abs(d)<1e-300)d=1e-300;d=1/d;let h=d;for(let m=1;m<400;m++){const m2=2*m;let q=m*(b-m)*x/((a-1+m2)*(a+m2));d=1/(1+q*d||1e-300);c=1+q/c||1e-300;h*=d*c;q=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));d=1/(1+q*d||1e-300);c=1+q/c||1e-300;const e=d*c;h*=e;if(Math.abs(e-1)<1e-14)break;}return h;};return x<(a+1)/(a+b+2)?f*cf(x,a,b)/a:1-f*cf(1-x,b,a)/b;};
M.betainv=(p,a,b)=>M.bisect(x=>M.ibeta(x,a,b)-p,0,1,50);
M.tpdf=(x,n)=>Math.exp(M.lgamma((n+1)/2)-M.lgamma(n/2))/Math.sqrt(n*Math.PI)*Math.pow(1+x*x/n,-(n+1)/2);
M.tcdf=(x,n)=>{const p=.5*M.ibeta(n/(n+x*x),n/2,.5);return x>0?1-p:p;};
M.tinv=(p,n)=>M.bisect(x=>M.tcdf(x,n)-p,-2000,2000,90);
M.trand=(g,r,n)=>{/* t = Z / sqrt(chi2/n), chi2 through a gamma draw (Marsaglia and Tsang 2000) */const d=n/2-1/3,c=1/Math.sqrt(9*d);let v,x,u;for(;;){do{x=g();v=1+c*x;}while(v<=0);v=v*v*v;u=r();if(Math.log(u)<.5*x*x+d-d*v+d*Math.log(v))break;}return g()/Math.sqrt(2*d*v/n);};
/* Black-Scholes, no dividends */
M.bs=function(S,K,T,r,s,type='call'){const c=type==='call';if(T<=0||s<=0){const p=Math.max(c?S-K*Math.exp(-r*Math.max(T,0)):K*Math.exp(-r*Math.max(T,0))-S,0);return{price:p,delta:c?(S>K?1:0):(S<K?-1:0),gamma:0,vega:0,theta:0,rho:0};}
 const q=Math.sqrt(T),d1=(Math.log(S/K)+(r+s*s/2)*T)/(s*q),d2=d1-s*q,D=Math.exp(-r*T),n=M.pdf(d1);
 return c?{price:S*M.cdf(d1)-K*D*M.cdf(d2),delta:M.cdf(d1),gamma:n/(S*s*q),vega:S*n*q,theta:-S*n*s/(2*q)-r*K*D*M.cdf(d2),rho:K*T*D*M.cdf(d2)}
         :{price:K*D*M.cdf(-d2)-S*M.cdf(-d1),delta:M.cdf(d1)-1,gamma:n/(S*s*q),vega:S*n*q,theta:-S*n*s/(2*q)+r*K*D*M.cdf(-d2),rho:-K*T*D*M.cdf(-d2)};};
M.iv=function(p,S,K,T,r,type){const f=s=>M.bs(S,K,T,r,s,type).price-p;if(p<1e-8||f(1e-4)>0||f(4)<0)return NaN;return M.bisect(f,1e-4,4,60);};
/* Cox-Ross-Rubinstein tree. Returns NaN when the risk-neutral probability leaves (0,1) */
M.crr=function(S,K,T,r,s,N,type,american,keep){const dt=T/N,u=Math.exp(s*Math.sqrt(dt)),d=1/u,p=(Math.exp(r*dt)-d)/(u-d),D=Math.exp(-r*dt),g=type==='call'?1:-1;if(!(p>0&&p<1))return{price:NaN,p,u,d};
 const v=new Float64Array(N+1);for(let j=0;j<=N;j++)v[j]=Math.max(g*(S*Math.pow(u,2*j-N)-K),0);const nodes=keep?[Array.from(v,(x,j)=>({v:x,s:S*Math.pow(u,2*j-N),ex:false}))]:null;
 for(let i=N-1;i>=0;i--){const row=[];for(let j=0;j<=i;j++){let c=D*(p*v[j+1]+(1-p)*v[j]),ex=false;const st=S*Math.pow(u,2*j-i);if(american){const e=g*(st-K);if(e>c+1e-12){c=e;ex=true;}}v[j]=c;if(keep)row.push({v:c,s:st,ex});}if(keep)nodes.unshift(row);}
 return{price:v[0],p,u,d,nodes};};
/* European option under Merton (1976) jump diffusion: a Poisson mixture of Black-Scholes prices */
M.mertonJump=function(S,K,T,r,s,l,m,del,type){const k=Math.exp(m+del*del/2)-1,L=l*(1+k)*T;let w=Math.exp(-L),p=0;for(let n=0;n<60;n++){if(n)w*=L/n;p+=w*M.bs(S,K,T,r-l*k+n*Math.log(1+k)/T,Math.sqrt(s*s+n*del*del/T),type).price;if(n>L&&w<1e-14)break;}return p;};
M.ols=function(x,y){const mx=M.mean(x),my=M.mean(y);let a=0,b=0,t=0;for(let i=0;i<x.length;i++){a+=(x[i]-mx)*(y[i]-my);b+=(x[i]-mx)**2;t+=(y[i]-my)**2;}const beta=a/b,alpha=my-beta*mx;let e=0;for(let i=0;i<x.length;i++)e+=(y[i]-alpha-beta*x[i])**2;const s2=e/(x.length-2);return{alpha,beta,r2:1-e/t,total:t,residual:e,explained:t-e,seBeta:Math.sqrt(s2/b),seAlpha:Math.sqrt(s2*(1/x.length+mx*mx/b))};};
root.M=M;
})(typeof window!=='undefined'?window:globalThis);
