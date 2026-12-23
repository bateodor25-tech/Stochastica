/* node tests/exam-ml.test.mjs   The numbers of the exam on machine learning, by a second route: the site's text gives formulas, here we count, search and simulate. */
import{load}from'../tools/load.mjs';const{M}=load();let bad=0,n=0;
const ok=(name,a,b,tol)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const sum=a=>a.reduce((x,y)=>x+y,0),mean=a=>sum(a)/a.length,vr=a=>{const m=mean(a);return sum(a.map(x=>(x-m)**2));};
const argmax=(f,lo,hi,k=200000)=>{let b=lo,v=-Infinity;for(let i=0;i<=k;i++){const x=lo+(hi-lo)*i/k,y=f(x);if(y>v){v=y;b=x;}}return[b,v];};

/* 1. The lender: a list of 825 single loans */
{const N=[410,210,110,60,35],D=[10,10,10,10,10],L=[];N.forEach((m,k)=>{for(let i=0;i<m;i++)L.push({k,y:i<D[k]?1:0});});
const p=(k,b0=-Math.log(40))=>1/(1+Math.exp(-(b0+k*Math.log(2))));[.024,.048,.091,.167,.286].forEach((v,k)=>ok(`probability at k=${k}`,p(k),v,5e-4));
N.forEach((m,k)=>ok(`expected defaults at k=${k}`,m*p(k),D[k],1e-9));
const gain=(set)=>sum(L.filter(l=>set(l.k)).map(l=>l.y?-45:5));ok('profit, everybody',gain(()=>1),1625,0);ok('profit with the rule',gain(k=>k<3),2150,0);
/* the best of all 32 possible sets of accepted groups */
let best=-1e9,arg;for(let s=0;s<32;s++){const g=gain(k=>s>>k&1);if(g>best){best=g;arg=s;}}ok('best set accepts k=0,1,2',arg,7,0);
ok('break-even probability',argmax(x=>-Math.abs(5*(1-x)-45*x),0,1)[0],.1,1e-5);
const al=L.filter(l=>l.k>2),tp=sum(al.map(l=>l.y));ok('refusals',al.length,95,0);ok('precision',tp/al.length,.211,5e-4);ok('recall',tp/sum(L.map(l=>l.y)),.4,1e-12);ok('false positive rate',(al.length-tp)/L.filter(l=>!l.y).length,.097,5e-4);
ok('accuracy with the rule',mean(L.map(l=>+((l.k>2)===(l.y===1)))),.873,5e-4);ok('accuracy without',mean(L.map(l=>1-l.y)),.939,5e-4);ok('good loans given up',75*5,375,0);ok('defaults avoided',20*45,900,0);
const q=[0,1,2,3,4].map(k=>p(k,-Math.log(20)));q.forEach((v,k)=>ok(`recession doubles the odds, k=${k}`,v/(1-v)/(p(k)/(1-p(k))),2,1e-9));ok('recession: groups still accepted',q.filter(v=>5*(1-v)-45*v>0).length,2,0);}

/* 2. Trees: gains as differences of squared variation, leaf values by search */
{const y=[6,4,8,28,44,54],G=(a)=>a.slice(1).map((_,i)=>vr(a)-vr(a.slice(0,i+1))-vr(a.slice(i+1)));
[388.8,1083,1944,1875,1080].forEach((v,i)=>ok(`gain, cut ${i+1}`,G(y)[i],v,1e-9));ok('mean left',mean(y.slice(0,3)),6,1e-12);ok('mean right',mean(y.slice(3)),42,1e-12);
ok('third leaf, left',Math.max(...G(y.slice(0,3))),6,1e-9);ok('third leaf, 28 alone',G(y.slice(3))[0],294,1e-9);ok('third leaf, 54 alone',G(y.slice(3))[1],216,1e-9);ok('its right leaf',mean([44,54]),49,0);
/* pruning: cheapest of the three trees for each price */
const V=[vr(y),vr(y)-1944,vr(y)-1944-294],size=a=>{const c=V.map((v,i)=>v+a*(i+1));return c.indexOf(Math.min(...c))+1;};[[293,3],[295,2],[1943,2],[1945,1]].forEach(([a,k])=>ok(`leaves at price ${a}`,size(a),k,0));ok('gain per leaf of the whole',(V[0]-V[2])/2,1119,1e-9);
/* boosting: each stump by brute force over cuts and a grid of leaf values */
const stump=e=>{let b=[Infinity];for(let c=1;c<6;c++){const f=a=>argmax(v=>-sum(a.map(x=>(x-v)**2)),-60,60,240),L=f(e.slice(0,c)),R=f(e.slice(c)),s=-L[1]-R[1];if(s<b[0])b=[s,c,L[0],R[0]];}return b;};
let F=y.map(()=>mean(y));ok('start',F[0],24,0);const go=()=>{const e=y.map((v,i)=>v-F[i]),s=stump(e);F=F.map((f,i)=>f+.5*(i<s[1]?s[2]:s[3]));return[e,s];};
let[,s]=go();ok('first stump cuts after',s[1],3,0);ok('leaf',s[2],-18,1e-9);ok('leaf',s[3],18,1e-9);[15,15,15,33,33,33].forEach((v,i)=>ok('round one',F[i],v,1e-9));
let e;[e,s]=go();[-9,-11,-7,-5,11,21].forEach((v,i)=>ok('error',e[i],v,1e-9));[97.2,300,486,768,529.2].forEach((v,i)=>ok('gain in round two',G(e)[i],v,1e-9));ok('second stump cuts after',s[1],4,0);ok('leaf',s[2],-8,1e-9);ok('leaf',s[3],16,1e-9);[11,11,11,29,41,41].forEach((v,i)=>ok('round two',F[i],v,1e-9));
ok('LTV after the fall',.96/(1-.25)*100,128,1e-9);
/* a forest of 3000 fully grown trees at LTV 128: each answers with the loss of the largest LTV it has drawn */
const r=M.rng(4);let t=0,mx=0;for(let b=0;b<3000;b++){let j=0;for(let i=0;i<6;i++)j=Math.max(j,Math.floor(r()*6));t+=y[j]/3000;mx=Math.max(mx,y[j]);}ok('a forest stays at or below 54',Math.max(t,mx),54,0);}

/* 3. Twelve signals: simulate the coefficients and their errors, then measure on new data */
{const g=M.gauss(11),r2=(R2,p,k,S=20000)=>{let s=0;for(let i=0;i<S;i++){let e=1-R2;for(let j=0;j<p;j++){const b=Math.sqrt(R2/p),h=b+Math.sqrt((1-R2)/240)*g();e+=(b-k*h)**2;}s+=1-e;}return s/S;},f=(R2,p,k)=>2*k*R2-k*k*(R2+(1-R2)*p/240);
ok('least squares',r2(.04,12,1),-.008,4e-4);ok('formula at k=0.3',f(.04,12,.3),r2(.04,12,.3),2e-4);ok('formula at k=0.8',f(.04,12,.8),r2(.04,12,.8),3e-4);
const[k,v]=argmax(x=>f(.04,12,x),0,1);ok('best k',k,5/11,1e-5);ok('best value',v,.0182,5e-5);ok('simulated at the best k',r2(.04,12,5/11),.0182,2e-4);
/* ridge multiplier found by minimising (b-1)^2/2+1.2 b^2/2 */
ok('ridge with 1.2',argmax(b=>-((b-1)**2/2+1.2*b*b/2),0,1)[0],5/11,1e-5);
/* gradient descent step by step towards a coefficient of 1 */
let b=0,m=[0];for(let t=1;t<=40;t++){b-=.1*(b-1);m.push(b);}ok('multiplier after 5',m[5],.410,5e-4);ok('after 6',m[6],.469,5e-4);const d=m.map(x=>Math.abs(x-5/11));ok('closest step',d.indexOf(Math.min(...d)),6,0);ok('value after 6 steps',f(.04,12,m[6]),.0182,5e-5);ok('first step below zero',m.findIndex((x,i)=>i>0&&f(.04,12,x)<0),23,0);
ok('24 signals',argmax(x=>f(.05,24,x),0,1)[1],.0172,5e-5);ok('24 signals, simulated',r2(.05,24,.05/.145),.0172,2e-4);
/* two multipliers, one for each dozen: f without the shared noise */
const own=argmax(x=>2*x*.04-x*x*(.04+.95*.05),0,1)[1]+argmax(x=>2*x*.01-x*x*(.01+.95*.05),0,1)[1];ok('separate penalties add about 0.2 points',own-v,.002,3e-4);}

/* 4. Due diligence */
{const g=M.gauss(5);let s=0;for(let i=0;i<4000;i++){let m=-9;for(let j=0;j<400;j++)m=Math.max(m,g());s+=m/4000;}ok('largest of 400',s,2.97,.03);ok('best of 400 over 4 years',s*.5,1.48,.02);
const ans=t=>[t+1,t+2,t+3];let last=0;for(let t=1;t<=180;t++)if(Math.max(...ans(t))<=181)last=t;ok('last training row',last,178,0);
{let xy=0,x2=0,y2=0;for(let i=0;i<200000;i++){const a=g(),b=g(),c=g(),d=g(),x=a+b+c,y=b+c+d;xy+=x*y;x2+=x*x;y2+=y*y;}ok('correlation of rows 180 and 181',xy/Math.sqrt(x2*y2),2/3,.006);}
/* shuffle columns of a simulated market */
const N=200000,mo=Array.from({length:N},()=>g()),va=Array.from({length:N},()=>g()),r=M.rng(8),perm=()=>{const p=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){const j=Math.floor(r()*(i+1));[p[i],p[j]]=[p[j],p[i]];}return p;},P=perm();
let one=0,all=0,val=0,ff=0,fm=0;for(let i=0;i<N;i++){const f=.5*mo[i]+.3*va[i];one+=(f-(.4*mo[i]+.1*mo[P[i]]+.3*va[i]))**2/N;all+=(f-(.5*mo[P[i]]+.3*va[i]))**2/N;val+=(f-(.5*mo[i]+.3*va[P[i]]))**2/N;ff+=f*f/N;fm+=(.5*mo[i])**2/N;}
ok('one copy shuffled',one,.02,3e-4);ok('all five together',all,.5,.006);ok('value shuffled',val,.18,.003);ok('share of momentum',fm/ff,.74,.006);
const net=c=>(8-10*c)/8;ok('ratio before costs',net(0),1,0);ok('after costs',net(.4),.5,1e-12);ok('in standard errors, before',net(0)/Math.sqrt(1/4),2,1e-12);ok('after',net(.4)*2,1,1e-12);ok('break-even in basis points',100*argmax(c=>-Math.abs(net(c)),0,2)[0],80,.01);ok('luck, before costs',1-M.cdf(2),.023,5e-4);ok('luck, after costs',1-M.cdf(1),.16,.002);ok('years to two standard errors',(2/.5)**2,16,0);}

/* 5. The hedge: a long simulated market, and all paths for the two days */
{const r=M.rng(21),T=3e6,s=new Uint8Array(T),x=new Uint8Array(T);let c=0;for(let t=0;t<T;t++){c=r()<(c?.8:.05)?1:0;s[t]=c;x[t]=r()<(c?.6:.1)?1:0;}
ok('share of stormy days',mean(Array.from(s.subarray(0,1e6))),.2,.004);
let a=0,A=0,b=0,B=0,d=0,h=0,H=0,p1=0,st=0;for(let t=0;t<T-1;t++){st+=s[t+1];if(x[t]){A++;a+=s[t];H++;h+=s[t+1];if(!x[t+1]){B++;b+=s[t+1];p1+=s[t];if(t+2<T)d+=s[t+2];}}}
/* a large day drawn at random from the long run is day 1 of the exam */
ok('first evening',a/A,.6,.004);ok('forecast for day 2',h/H,.5,.004);ok('second evening',b/B,4/13,.004);ok('4/13 in percent',400/13,30.8,.05);ok('forecast for day 3',d/B,.281,.004);ok('exactly',100*(4/13*.8+9/13*.05),28.1,.05);ok('day 1 in hindsight',p1/B,6/13,.004);ok('6/13 in percent',600/13,46.2,.05);
let w=[],tot=0;for(const i of[1,0])for(const j of[1,0]){const v=(i?.6:.4)*(i?(j?.8:.2):(j?.05:.95))*(j?.4:.9);w.push(v);tot+=v;}[.192,.108,.008,.342].forEach((v,i)=>ok('path weight',w[i],v,1e-12));ok('sum of the paths',tot,.65,1e-12);ok('break-even',argmax(p=>-Math.abs(p*.7-(1-p)*.3),0,1)[0],.3,1e-5);
ok('share of days hedged',H/T,.2,.002);ok('storms caught',h/st,.5,.005);
/* gains per year of three rules: after a large move, every day, forecast above 30%, and with hindsight */
const f=new Float64Array(T),q=new Float64Array(T);let p=.2;for(let t=0;t<T;t++){q[t]=p;const u=p*(x[t]?.6:.4),v=(1-p)*(x[t]?.1:.9);f[t]=u/(u+v);p=f[t]*.8+(1-f[t])*.05;}
const sm=new Float64Array(T);sm[T-1]=f[T-1];for(let t=T-2;t>=0;t--)sm[t]=f[t]*(.8*sm[t+1]/q[t+1]+.2*(1-sm[t+1])/(1-q[t+1]));
const yr=on=>{let g=0;for(let t=1;t<T;t++)if(on(t))g+=s[t]?.7:-.3;return 250*g/T;};ok('simple rule',yr(t=>x[t-1]),10,.25);ok('every day',yr(()=>1),-25,.4);ok('forecast rule',yr(t=>q[t]>.3),11.5,.3);ok('hindsight',yr(t=>sm[t]>.3),21,.4);}
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
