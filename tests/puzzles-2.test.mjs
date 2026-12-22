/* node tests/puzzles-2.test.mjs   The twenty puzzles of puzzles-2.js. Every answer twice: an exact route written here from scratch, and brute force or a
   simulation that does not use the code of the page. After that, every number printed in a solution. */
import{load}from'../tools/load.mjs';const{M,Q}=load();
let bad=0,n=0;const ok=(name,a,b,tol=1e-9)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(7)} vs ${(+b).toPrecision(7)} (tol ${tol.toPrecision(2)})`);};
const R=M.rng(2024),ri=k=>Math.floor(R()*k),P=id=>Q.puzzles.find(p=>p.id===id),A=id=>P(id).answer;
const mc=(name,target,N,f)=>{let a=0,b=0;for(let i=0;i<N;i++){const v=f();a+=v;b+=v*v;}a/=N;ok(name+', simulated',a,target,4.2*Math.sqrt(Math.max(b/N-a*a,0)/N)+1e-12);return a;};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=0;for(let i=0;i<k;i++)s+=f(a+(i+.5)*h);return s*h;};
const C=(a,b)=>{let c=1;for(let i=0;i<b;i++)c=c*(a-i)/(i+1);return c;},fact=k=>k<2?1:k*fact(k-1);
const perms=k=>{if(!k)return[[]];const o=[];for(const p of perms(k-1))for(let i=0;i<=p.length;i++)o.push([...p.slice(0,i),k-1,...p.slice(i)]);return o;};
const shuf=k=>{const a=Array.from({length:k},(_,i)=>i);for(let i=k-1;i;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};

/* structure */
const ids='false-alarm hats circle-of-dice hundred-doors up-fifty-down-forty informed-trader winners-curse sealed-bid spaghetti ant-cube late-bus highest-number ninety-percent-up hundred-coins last-number four-red-four-black there-and-back fair-offer fill-the-glass two-envelopes'.split(' ');
ok('all twenty are present',ids.filter(i=>P(i)).length,20);ok('ids are unique',new Set(Q.puzzles.map(p=>p.id)).size,Q.puzzles.length);
ok('levels 5, 9, 6',ids.reduce((s,i)=>s+10**(3-P(i).level),0),5*100+9*10+6);
for(const i of ids){const p=P(i);ok(i+': fields, three hints, and the printed answer is accepted',['title','tease','ask','show','alt','draw','solve','wrong','more','links'].every(k=>p[k])&&p.hints.length===3&&Q.right(p,Q.parse(p.show))?1:0,1);
 if(p.trial){const D=Q.defaults(p);if(p.exact)ok(i+': formula at the default gives the answer',p.exact(D),p.answer,1e-9);
  /* formula against experiment in the middle of every slider and at every choice (core.test does the ends) */
  if(p.exact)for(const c of p.controls)for(const v of c.seg?c.seg.map(x=>x[0]):[c.min+Math.round((c.max-c.min)*.37/c.step)*c.step]){const q={...D,[c.k]:v},st=Q.fresh(p,q,77);let a=0,b=0;const N=3e4;for(let j=0;j<N;j++){const x=p.trial(st.r,q,st);a+=x;b+=x*x;}a/=N;ok(`${i}: page experiment at ${c.k}=${(+v).toFixed?isNaN(+v)?v:+(+v).toFixed(3):v}`,a,p.exact(q),4.2*Math.sqrt(Math.max(b/N-a*a,0)/N)+1e-9);}}}

/* 1 false alarm */
ok('false alarm: count of 1,000 ideas',9/(9+49.5),A('false-alarm'));mc('false alarm',A('false-alarm'),60000,()=>{for(;;){const real=R()<.01;if(R()<(real?.9:.05))return real?1:0;}});
{const o=(1/99)*18;ok('odds 2:11',o,2/11);ok('second pass 76.6%',o*18/(1+o*18),.766,5e-4);ok('even bet at one in 19',(1/19)*.9/((1/19)*.9+(18/19)*.05),.5);}
/* 2 hats */
{for(const k of[3,6]){const a=perms(k);ok(`hats: all orders of ${k}`,a.reduce((s,p)=>s+p.filter((x,i)=>x===i).length,0)/a.length,1);}ok('hats: orders of 3 are 3,1,1,1,0,0',+perms(3).map(p=>p.filter((x,i)=>x===i).length).sort().reverse().join(''),311100);
 let h=[0,0,0,0];mc('hats, ten people',1,2e5,()=>{const c=shuf(10).filter((x,i)=>x===i).length;if(c<4)h[c]++;return c;});const D=k=>{let s=0;for(let i=0;i<=k;i++)s+=(-1)**i/fact(i);return s;};
 [[0,.368],[1,.368],[2,.184],[3,.061]].forEach(([k,v])=>{ok(`hats: exactly ${k}, formula`,D(10-k)/fact(k),v,5.1e-4);ok(`hats: exactly ${k}, simulated`,h[k]/2e5,v,.005);});ok('hats: two or more 26.4%',1-D(10)-D(9),.264,5e-4);ok('10!',fact(10),3628800);}
/* 3 dice */
{const E={A:[4,4,4,4,0,0],B:[3,3,3,3,3,3],C:[6,6,2,2,2,2],D:[5,5,5,1,1,1]},w=(a,b)=>E[a].flatMap(x=>E[b].map(y=>x>y?1:0)).reduce((s,x)=>s+x)/36;
 ['AB','BC','CD','DA'].forEach(q=>ok('dice '+q,w(q[0],q[1]),2/3));ok('A beats C',w('A','C'),4/9);ok('C beats A',w('C','A'),5/9);ok('B and D even',w('B','D'),.5);ok('B and D even, other side',w('D','B'),.5);
 for(const o in E)ok('best reply to '+o,Math.max(...Object.keys(E).filter(k=>k!==o).map(k=>w(k,o))),A('circle-of-dice'));mc('dice A against B',2/3,1e5,()=>E.A[ri(6)]>E.B[ri(6)]?1:0);
 const av=k=>E[k].reduce((a,b)=>a+b)/6;ok('average A',av('A'),2.67,.005);ok('average C',av('C'),3.33,.005);ok('average D',av('D'),3);ok('C gains per roll from B',av('C')-av('B'),.33,.005);}
/* 4 doors */
{const d=new Array(101).fill(0);let t=0;for(let k=1;k<=100;k++)for(let i=k;i<=100;i+=k){d[i]^=1;t++;}ok('doors: brute force',d.reduce((a,b)=>a+b),A('hundred-doors'));let s=0;for(let i=1;i*i<=100;i++)s++;ok('doors: squares',s,A('hundred-doors'));ok('doors: 482 flips',t,482);let c=0;for(let k=1;k<=36;k++)if(36%k===0)c++;ok('36 has nine divisors',c,9);
 let m=0;for(let i=1;i<=1e6;i++)if(Number.isInteger(Math.sqrt(i)))m++;ok('a million doors',m,1000);}
/* 5 up and down */
{let w=0,s=0;const f=[];for(let m=0;m<16;m++){let x=1;for(let i=0;i<4;i++)x*=m>>i&1?1.5:.6;f.push(x);s+=x;if(x>1)w++;}ok('up/down: all 16 sequences',w/16,A('up-fifty-down-forty'));ok('average 121.55',100*s/16,121.55,.005);ok('average is 1.05^4',s/16,1.05**4);
 [506.25,202.5,81,32.4,12.96].forEach((v,i)=>ok('wealth '+v,100*1.5**(4-i)*.6**i,v,1e-9));mc('up/down',5/16,1e5,()=>{let x=1;for(let i=0;i<4;i++)x*=R()<.5?1.5:.6;return x>1?1:0;});
 ok('40 years, mean 704',100*1.05**40,704,.5);ok('40 years, median 12',100*.9**20,12.2,.05);ok('40 years, ahead 21.5%',P('up-fifty-down-forty').exact({n:40}),.215,5e-4);let q=0;for(let k=23;k<=40;k++)q+=C(40,k)/2**40;ok('40 years needs 23 good ones',q,.215,5e-4);
 ok('growth -5.1%',Math.sqrt(.9)-1,-.051,5e-4);ok('quarter bet 0.6%',Math.sqrt(1.125*.9)-1,.006,5e-4);let b=0,bg=-9;for(let x=0;x<=1;x+=.001){const v=Math.log(1+.5*x)+Math.log(1-.4*x);if(v>bg){bg=v;b=x;}}ok('best fraction is a quarter',b,.25,.0011);ok('half bet has no growth',1.25*.8,1);ok('mean log step',(Math.log(1.5)+Math.log(.6))/2,-.053,5e-4);}
/* 6 informed trader */
{ok('informed: counts',(300*100)/500,A('informed-trader'));ok('informed: break-even by bisection',M.bisect(a=>.1*(100-a)-.4*(a-50),0,100),60,1e-6);mc('informed',60,1e5,()=>{for(;;){const v=R()<.5?100:0,i=R()<.2;if(i?v===100:R()<.5)return v;}});ok('second buyer 69.2',100*(9/4)/(1+9/4),69.2,.05);
 mc('company: bid 60 loses 60*15/100',-60*60/400,2e5,()=>{const v=100*R();return v<60?1.5*v-60:0;});mc('second buyer',900/13,6e4,()=>{for(;;){const v=R()<.5?100:0,b=()=>R()<.2?v===100:R()<.5;if(b()&&b())return v;}});}
/* 7 winner's curse */
{const f=k=>-20+40*integ(x=>1-x**k,0,1);ok("winner's curse by integration",f(10),A('winners-curse'),1e-5);mc("winner's curse",180/11,1e5,()=>{let m=-99;for(let i=0;i<10;i++)m=Math.max(m,40*R()-20);return m;});ok('two bidders',f(2),6.67,.005);ok('thirty bidders',f(30),18.71,.005);ok('one bidder',f(1),0,1e-6);}
/* 8 sealed bid */
{const G=b=>(75-b)*Math.min(1,(1.5*b/100)**2);let m=0,k=0;for(let b=0;b<=100;b+=.01)if(G(b)>m){m=G(b);k=b;}ok('sealed bid: search',k,A('sealed-bid'),.011);ok('profit 14.06',m,14.06,.005);ok('bid 40',G(40),12.6);ok('bid 60',G(60),12.15);
 const s=[40,50,60].map(b=>mc(`profit with bid ${b}`,G(b),3e5,()=>b>2/3*100*Math.max(R(),R())?75-b:0));ok('50 beats 40 and 60 in the simulation',s[1]>s[0]&&s[1]>s[2]?1:0,1);
 mc('seller, first price',50,1e5,()=>2/3*100*Math.max(R(),R(),R()));mc('seller, second price',50,1e5,()=>100*[R(),R(),R()].sort((a,b)=>a-b)[1]);let h=0,z=0;for(let b=0;b<=66;b+=.01){const v=(75-b)*1.5*b/100;if(v>z){z=v;h=b;}}ok('one rival: 37.5',h,37.5,.011);
 for(const k of[2,10]){let q=0,y=0;const fr=(k-1)/k;for(let b=0;b<=60;b+=.01){const v=(60-b)*Math.min(1,b/fr/100)**(k-1);if(v>q){q=v;y=b;}}ok(`equilibrium share with ${k} bidders`,y/60,fr,3e-4);}}
/* 9 spaghetti */
{const f=k=>{let s=0;for(let i=1;i<=k;i++)s+=1/(2*i-1);return s;};ok('spaghetti sum',f(100),A('spaghetti'),1e-8);
 const all=k=>{let t=0,c=0;const go=(free,pr)=>{if(!free.length){const p={};pr.forEach(([a,b])=>{p[a]=b;p[b]=a;});const s=new Set();let l=0;for(let i=0;i<2*k;i++)if(!s.has(i)){l++;let j=i;do{s.add(j);s.add(j^1);j=p[j^1];}while(!s.has(j));}t+=l;c++;return;}const[a,...r]=free;r.forEach((b,i)=>go(r.filter((_,q)=>q!==i),[...pr,[a,b]]));};go(Array.from({length:2*k},(_,i)=>i),[]);return t/c;};
 ok('two strands, all pairings',all(2),4/3);ok('five strands, all pairings',all(5),f(5));mc('spaghetti, knot by knot',f(100),4e4,()=>{let s=0;for(let k=100;k;k--)if(ri(2*k-1)===0)s++;return s;});
 ok('asymptotic form',.5*Math.log(100)+Math.LN2+.5772/2,3.284,5e-4);ok('1,000 strands',f(1000),4.44,.005);ok('a million strands',f(1e6),7.89,.005);ok('last ten knots',f(10),2.13,.005);const H=k=>{let s=0;for(let i=1;i<=k;i++)s+=1/i;return s;};ok('records in 100 days',H(100),5.19,.005);ok('records in 1,000 days',H(1000),7.49,.005);mc('records in 100 days',H(100),4e4,()=>{let m=-1,c=0;for(let i=0;i<100;i++){const x=R();if(x>m){m=x;c++;}}return c;});}
/* 10 cube */
{const hit=d=>{const N=1<<d,G=N-1;let e=new Array(N).fill(0);for(let k=0;k<6000;k++)e=e.map((_,v)=>{if(v===G)return 0;let s=1;for(let b=0;b<d;b++)s+=e[v^(1<<b)]/d;return s;});return e;};const c=hit(3);ok('cube: all eight corners solved',c[0],A('ant-cube'),1e-6);ok('two edges away',c[1],9,1e-6);ok('one edge away',c[3],7,1e-6);ok('square',hit(2)[0],4,1e-6);ok('four dimensions',hit(4)[0],64/3,1e-6);ok('levels in four dimensions',1+5/3+11/3+15,64/3);ok('eight dimensions: 312 steps',hit(8)[0],312,.5);
 mc('cube',10,1e5,()=>{let x=0,k=0;while(x!==7){x^=1<<ri(3);k++;}return k;});}
/* 11 bus */
{ok('bus: area formula',(.5*(25+225))/20,A('late-bus'));const g=[];let T=0;for(let i=0;i<4e5;i++){T+=R()<.5?5:15;g.push(T);}let s=0;const K=2e5;for(let i=0;i<K;i++){const x=R()*T;let a=0,b=g.length-1;while(a<b){const m=a+b>>1;g[m]>=x?b=m:a=m+1;}s+=g[a]-x;}ok('bus: random moments on one long line',s/K,6.25,.05);ok('gaps 2 and 18',(4+324)/2/20,8.2);ok('gap seen by a passenger',.75*15+.25*5,12.5);
 mc('exponential gaps: wait 10',10,3e4,()=>{let t=0;const x=300;while(t<x)t+=M.expo(R,.1);return t-x;});}
/* 12 highest number */
{let s=0,q=0;for(let m=5;m<=100;m++)s+=m*C(m-1,4)/C(100,5);ok('highest number: sum over m',s,A('highest-number'),1e-9);const draw=()=>{const z=new Set();while(z.size<5)z.add(1+ri(100));return Math.max(...z);};mc('highest number',505/6,1e5,draw);for(let m=96;m<=100;m++)q+=C(m-1,4)/C(100,5);ok('above 95: 23%',q,.23,.005);mc('estimate m + m/5 - 1 has no bias',100,1e5,()=>{const m=draw();return m+m/5-1;});ok('estimate 71',60+60/5-1,71);ok('new worst day 0.4%',1/251,.004,5e-4);mc('new record in the next 250 days',.5,3e4,()=>{let a=0,b=0;for(let i=0;i<250;i++){a=Math.max(a,R());b=Math.max(b,R());}return b>a?1:0;});}
/* 13 option */
{const h=15/30,c=100*h-90*h;ok('option: replication',c,A('ninety-percent-up'));const q=(100-90)/(120-90);ok('option: risk-neutral',q*15,A('ninety-percent-up'));let w=[];for(let x=0;x<=20;x+=.01){let arb=0;for(let s=-1;s<=1;s+=.05){const a=s*20+x-15,b=-s*10+x;if((a>1e-9&&b>1e-9)||(-a>1e-9&&-b>1e-9))arb=1;}if(!arb)w.push(x);}ok('option: the only price without a free profit',M.mean(w),5,.02);ok('and it is unique',w[w.length-1]-w[0],0,.021);
 ok('sold at 13.5: profit 8.5',45-(50-13.5),8.5);ok('expected share price 117',.9*120+.1*90,117);ok('down to 80: 7.5',(100-80)/40*15,7.5);ok('fall leg check',120*.5-15,90*.5);}
/* 14 coins */
{let s=0,c=1/2**100;const p=[];for(let h=0;h<=100;h++){p.push(c);s+=c*Math.abs(2*h-100);c*=(100-h)/(h+1);}ok('coins: full binomial sum',s,A('hundred-coins'),1e-9);ok('coins: closed form',100*C(100,50)/2**100,A('hundred-coins'),1e-9);mc('coins',s,8e4,()=>{let d=0;for(let i=0;i<100;i++)d+=R()<.5?1:-1;return Math.abs(d);});ok('normal value',10*Math.sqrt(2/Math.PI),7.98,.005);ok('mean size of a normal',integ(z=>2*z*M.pdf(z),0,12),.798,5e-4);ok('exact draw 8%',p[50],.08,.001);ok('factor 1.25',Math.sqrt(Math.PI/2),1.25,.005);
 ok('straddle',M.bs(100,100,.25,0,.2,'call').price+M.bs(100,100,.25,0,.2,'put').price,7.98,.005);const e=P('hundred-coins').exact;ok('200 coins',e({n:200}),11.27,.005);ok('50 coins',e({n:50}),5.61,.005);ok('4 coins',e({n:4}),1.5);}
/* 15 clock */
{/* exact: state = visited arc (l to the left, r to the right) and the end where the token stands */
 const f=t=>{const memo={},go=(l,r,side)=>{const k=[l,r,side].join();if(k in memo)return memo[k];if(l+r===10){const m=r+1;return memo[k]=m===t?1:0;}const L=l+r+1,near=L/(L+1),far=1/(L+1);return memo[k]=side?near*go(l,r+1,1)+far*go(l+1,r,0):near*go(l+1,r,0)+far*go(l,r+1,1);};return go(0,0,1);};
 for(const t of[1,6,9])ok(`clock: ${t} is last, exact`,f(t),A('last-number'),1e-12);const cnt=new Array(12).fill(0);let T=0,tl=0;const K=4e4;for(let i=0;i<K;i++){let x=0,c=1,s=0,l=0;const v=new Array(12).fill(0);v[0]=1;while(c<12){x=(x+(R()<.5?1:11))%12;s++;if(!v[x]){v[x]=1;c++;if(c===11)l=s;}}cnt[x]++;T+=s;tl+=s-l;}for(const t of[1,3,6,11])ok(`clock: ${t} is last, simulated`,cnt[t]/K,1/11,.006);ok('66 minutes',T/K,66,.8);ok('last number takes 11',tl/K,11,.25);}
/* 16 deck */
{const orders=[];for(let m=0;m<256;m++){let c=0;for(let i=0;i<8;i++)c+=m>>i&1;if(c===4)orders.push(Array.from({length:8},(_,i)=>m>>i&1?1:-1));}ok('70 orders',orders.length,70);const play=(rule)=>orders.reduce((s,o)=>{let l=0;for(let i=0;i<8;i++){if(rule(l,8-i))return s+l;l+=o[i];}return s+l;},0)/70;
 ok('deck: stated rule on all 70 orders',play((l,left)=>l>=2||(l>=1&&left<=3)),A('four-red-four-black'));let best=-9;/* search all rules “stop at lead k(t)” */const go=(k,t)=>{if(t===8){best=Math.max(best,play((l,left)=>l>=k[8-left]));return;}for(let v=1;v<=4;v++){k[t]=v;go(k,t+1);}};go([],1<0?0:0);ok('deck: best threshold rule of all 65,536',best,1);
 ok('stop at +1 is 4/5',play(l=>l>=1),.8);const never=orders.filter(o=>{let l=0;return!o.some(x=>(l+=x)>0);}).length;ok('never ahead in 1/5',never/70,.2);
 const V=(r,b)=>!r?0:!b?r:Math.max(0,r/(r+b)*(1+V(r-1,b))+b/(r+b)*(V(r,b-1)-1));[[1,1,.5],[1,2,0],[2,1,4/3],[2,2,2/3],[2,3,.2],[2,4,0],[3,1,9/4],[3,2,1.5],[3,3,17/20],[3,4,12/35],[4,1,16/5],[4,2,12/5],[4,3,58/35],[4,4,1]].forEach(([r,b,v])=>ok(`table ${r} red ${b} black`,V(r,b),v,1e-12));
 const W=Array.from({length:27},()=>new Array(27).fill(0)),stop={};for(let r=0;r<=26;r++)for(let b=0;b<=26;b++){if(!b){W[r][0]=r;continue;}if(!r)continue;const c=r/(r+b)*(1+W[r-1][b])+b/(r+b)*(W[r][b-1]-1);W[r][b]=Math.max(0,c);if(c<=0&&b>r){const d=52-r-b;stop[d]=Math.min(stop[d]||99,b-r);}}ok('52 cards: 2.62',W[26][26],2.62,.005);ok('stop at 6 early',stop[10],6);ok('stop at 4 in the middle',stop[26],4);ok('stop at 1 near the end',stop[49],1);
 mc('deck, best rule',1,1e5,()=>{let r=4,b=4;while(r+b){const l=b-r;if(l>=2||(l>=1&&r+b<=3))break;R()*(r+b)<r?r--:b--;}return b-r;});}
/* 17 there and back */
{ok('coin version 0.136',C(100,60)/C(100,50),.136,5e-4);/* count bridges that touch +10 step by step */let a={0:1},t={};for(let i=0;i<100;i++){const a2={},t2={};for(const k in a)for(const d of[1,-1]){const x=+k+d;if(x===10)t2[x]=(t2[x]||0)+a[k]/2;else a2[x]=(a2[x]||0)+a[k]/2;}for(const k in t)for(const d of[1,-1])t2[+k+d]=(t2[+k+d]||0)+t[k]/2;a=a2;t=t2;}ok('touching bridges, counted path by path',t[0]/(t[0]+a[0]),C(100,60)/C(100,50),1e-9);
 /* fine coin walk: step 1/10 of a dollar, 10,000 steps, exact ratio of binomials tends to exp(-2) */let l=0;for(let i=1;i<=100;i++)l+=Math.log((5000-i+1)/(5000+i));ok('10,000 small steps',Math.exp(l),A('there-and-back'),1e-4);
 const g=M.gauss(9);let c=0;const K=6000,m=4000;for(let i=0;i<K;i++){const w=new Float64Array(m+1);for(let j=1;j<=m;j++)w[j]=w[j-1]+g()*Math.sqrt(100/m);const e=w[m];let h=0;for(let j=1;j<=m;j++)if(w[j]-e*j/m>=10-.5826*Math.sqrt(100/m)){h=1;break;}c+=h;}ok('4,000 steps a path, with the usual barrier shift',c/K,Math.exp(-2),4.2*Math.sqrt(.117/K));
 ok('without the end: 31.7%',2*(1-M.cdf(1)),.317,5e-4);ok('day 50 only: 2.3%',1-M.cdf(2),.023,5e-4);ok('median high 5.89',Math.sqrt(Math.LN2/2)*10,5.89,.005);ok('general formula at the median',Math.exp(-2*5.887**2/100),.5,1e-3);}
/* 18 fair offer */
{const v=(p,q)=>p*(3*q-2*(1-q))+(1-p)*(-2*q+(1-q));let mm=-9,arg=0;for(let q=0;q<=1;q+=1/800){const b=Math.max(v(0,q),v(1,q));if(-b>mm){mm=-b;arg=q;}}ok('offer: best for the stranger by search',-mm,A('fair-offer'),1e-9);ok('at three in eight',arg,.375,1e-9);let s=-9;for(let p=0;p<=1;p+=1/800)s=Math.max(s,Math.min(v(p,0),v(p,1)));ok('what you can guarantee',s,-.125,1e-9);
 for(const p of[0,.5,1])mc(`offer with ${p*100}% heads`,-.125,2e5,()=>{const a=R()<p,b=R()<.375;return a&&b?3:!a&&!b?1:-2;});ok('stranger at one half: +0.50',v(1,.5),.5);ok('prize of 4: fair',4/3-2*2/3,0);ok('prize of 4: other choice',-2/3+2/3,0);}
/* 19 glass */
{let s=0;for(let k=0;k<20;k++)s+=1/fact(k);ok('glass: series',s,A('fill-the-glass'),1e-12);mc('glass',Math.E,3e5,()=>{let x=0,k=0;while(x<=1){x+=R();k++;}return k;});
 const N=2000;const m=[1];let c=0;for(let i=1;i<=N;i++){const h=1/N;m[i]=(1+c+h*m[i-1]/2)/(1-h/2);c+=h*(m[i]+m[i-1])/2;}ok('glass: integral equation',m[N],Math.E,1e-5);ok('half a glass 1.65',m[N/2],1.65,.005);mc('three pours are not enough 1/6',1/6,2e5,()=>R()+R()+R()<=1?1:0);mc('poured in total e/2',1.359,2e5,()=>{let x=0;while(x<=1)x+=R();return x;});ok('first terms 2.5',1+1+.5,2.5);const h=[0,0,0,0,0];for(let i=0;i<2e5;i++){let x=0,k=0;while(x<=1){x+=R();k++;}if(k<5)h[k]++;}[[2,1/2],[3,1/3],[4,1/8]].forEach(([k,p])=>ok(`exactly ${k} pours`,h[k]/2e5,p,.005));}
/* 20 envelopes */
{const f=(a,b)=>integ(t=>(.5*(a<t?1:0))+(.5*(b<t?0:1)),0,100,10000)/100;ok('envelopes: average over the benchmark',f(30,70),A('two-envelopes'),1e-6);ok('envelopes: three cases',.3*.5+.3*.5+.4,A('two-envelopes'));ok('envelopes: 12 and 91',f(12,91),.5+79/200,1e-6);mc('envelopes',.7,2e5,()=>{const x=R()<.5?30:70,t=100*R(),k=x<t?100-x:x;return k===70?1:0;});}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
