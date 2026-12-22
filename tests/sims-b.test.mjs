/* node tests/sims-b.test.mjs   Order book, execution desk, strategy lab, thirty years, and the numbers printed in the puzzle solutions */
import{load}from'../tools/load.mjs';const w=load(),{M,Q}=w;let bad=0,n=0;
const ok=(name,a,b,tol=0)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);},yes=(name,v)=>ok(name,v?1:0,1),E=id=>Q.sims.find(s=>s.id===id).engine;
{/* ---- order book: the matching engine ---- */
 const{Book,Session,run,ROBOT,shortfall,STEPS}=E('order-book');
 {const b=new Book(),A=b.send('sell',101,5,'a',0).id,B=b.send('sell',101,5,'b',1).id;b.send('sell',100,2,'c',2);const r=b.send('buy',null,8,'x',3);ok('best price first',r.fills[0].price,100);yes('then first come first served',r.fills[1].makerId===A&&r.fills[2].makerId===B&&r.fills[1].qty===5&&r.fills[2].qty===1);ok('4 lots of the second order are left',b.size('sell',101),4);
  const D=b.send('sell',101,3,'d',4).id;ok('queue position',b.ahead(D),4);b.cancel(B);ok('queue position after a cancel ahead',b.ahead(D),0);}
 {const b=new Book();b.send('sell',100,3,'a',0);const r=b.send('buy',100,5,'x',1);ok('a limit order trades, then the rest waits',b.size('buy',100),2);ok('at the resting price',r.fills[0].price,100);const q=b.send('buy',null,4,'y',2);ok('market order with nobody to trade with',q.left,4);}
 {const b=new Book();b.send('sell',100,3,'you',0);b.send('sell',100,2,'a',1);const r=b.send('buy',null,2,'you',2);yes('no trade with yourself',r.fills.length===1&&r.fills[0].maker==='a');}
 {/* random orders: nothing is lost, the book never crosses, the engine agrees with a slow sort-based one */const r=M.rng(5),b=new Book();let crossed=0,lost=0,diff=0,slow=[],id=0;for(let i=0;i<20000;i++){const u=r(),side=r()<.5?'buy':'sell',q=1+Math.floor(r()*9);if(u<.25&&b.orders.size){const k=[...b.orders.keys()],x=k[Math.floor(r()*k.length)];b.cancel(x);slow=slow.filter(o=>o.id!==x);}else{const p=u<.45?null:100+Math.floor(r()*21)-10+(side==='buy'?-3:3),f=b.send(side,p,q,'z',i);let left=q;const got=[];const c=slow.filter(o=>o.side!==side&&(p===null||(side==='buy'?o.price<=p:o.price>=p))).sort((x,y)=>(side==='buy'?x.price-y.price:y.price-x.price)||x.id-y.id);for(const o of c){if(!left)break;const x=Math.min(left,o.qty);o.qty-=x;left-=x;got.push(o.price+'x'+x+'#'+o.id);}slow=slow.filter(o=>o.qty>0);if(left&&p!==null)slow.push({id:f.id,side,price:p,qty:left});if(got.join()!==f.fills.map(z=>z.price+'x'+z.qty+'#'+z.makerId).join())diff++;}
   const B=b.best('buy'),A=b.best('sell');if(B!==null&&A!==null&&B>=A)crossed++;if(b.vol.sent!==2*b.vol.traded+b.vol.cancelled+b.vol.unfilled+b.resting())lost++;}
  ok('volume in = traded twice + cancelled + unfilled + resting',lost,0);ok('book never crossed',crossed,0);ok('same fills as an independent engine, 20,000 orders',diff,0);}
 let id=0,cr=0;for(let s=1;s<=25;s++){const S=run(s,'some',ROBOT.maker);id=Math.max(id,Math.abs(S.pnl-(S.me.earned-S.me.paid+S.me.moves)));S.h.bid.forEach((b,i)=>{if(b>=S.h.ask[i])cr++;});if(S.me.pos)cr++;}
 ok('profit = spread earned - spread paid + price moves',id,0,1e-6);ok('no crossed quotes in live sessions and flat at the bell',cr,0);
 yes('same seed, same day',run(7,'some',ROBOT.idle).h.mid.join()===run(7,'some',ROBOT.idle).h.mid.join());ok('the value path ignores what you do',run(7,'some',ROBOT.maker).h.V[STEPS],run(7,'some',ROBOT.idle).h.V[STEPS]);
 const avg=f=>M.mean(M.lin(1,60,59).map(f)),none=avg(s=>run(s,'none',ROBOT.maker).pnl),many=avg(s=>run(s,'many',ROBOT.maker).pnl);yes(`informed traders cost the market maker money (${none.toFixed(0)} against ${many.toFixed(0)})`,none>many+30);
 yes('patience is cheaper on average',avg(s=>shortfall(run(s,'some',ROBOT.patient(40),40),40))<avg(s=>shortfall(run(s,'some',ROBOT.now(40),40),40)));}
{/* ---- execution ---- */
 const{N,setup,cost,play,twap,now,ac,cheapest}=E('execution'),p=setup(.1,.02),A=ac(p,1e-6),g=M.gauss(3);
 ok('even pace, expected cost printed on the page',cost(twap(p),p).E,136923,1);ok('its deviation',cost(twap(p),p).sd,543928,1);ok('everything at once',cost(now(p),p).E,760000,1e-6);ok('optimal plan sells everything',M.sum(A),p.X,1e-6);ok('first slice of the medium plan',A[0]/p.X,.285,5e-4);
 for(const[k,m]of[['even pace',twap(p)],['optimal plan',A]]){const x=Array.from({length:20000},()=>play(m,p,Array.from({length:N},g)).short),c=cost(m,p);ok(k+': cost by simulation',M.mean(x),c.E,4*c.sd/Math.sqrt(20000));ok(k+': risk by simulation',M.sd(x)/c.sd,1,.02);}
 const obj=m=>{const c=cost(m,p);return c.E+1e-6*c.V;},r=M.rng(4);let better=0;for(let i=0;i<20000;i++){const m=A.slice(),a=Math.floor(r()*N),b=Math.floor(r()*N),d=(r()-.5)*4000;m[a]+=d;m[b]-=d;if(obj(m)<obj(A)-1e-6)better++;}ok('no small change improves the optimal plan',better,0);
 ok('cheapest plan has the risk asked for',cost(cheapest(p,2e5).n,p).sd,2e5,1);}
{/* ---- strategy lab ---- */
 const{market,prices,RULE,test,luck,truth,WARM,YEAR}=E('strategy-lab');
 for(const k of['trend','revert','noise'])ok(k+': volatility',M.sd(market(k,5,2e5))*Math.sqrt(YEAR),.16,.003);
 {const r=market('trend',8,4e5),x=market('revert',8,4e5),ac=(r,l)=>{let s=0;for(let i=l;i<r.length;i++)s+=r[i]*r[i-l];return s/(r.length-l)/M.variance(r);};ok('trend: correlation of neighbouring days',ac(r,1),.145**2*Math.exp(-1/45),.006);const a=.5**.25;ok('reversal: correlation of neighbouring days',ac(x,1),-(1-.72**2)*(1-a)/2,.006);}
 const p=prices(market('noise',3,900)),q=p.slice();for(let i=600;i<q.length;i++)q[i]+=.3*Math.sin(i);
 for(const k in RULE){const R=RULE[k],a=new Int8Array(901),b=new Int8Array(901);R.pos(p,...R.val,a);R.pos(q,...R.val,b);yes(k+': no look into the future',a.slice(0,600).join()===b.slice(0,600).join());
  /* the fast code against a slow version written from the description */
  const[u,v]=R.val,win=(i,m)=>Array.from(p.slice(i-m+1,i+1));let s=0,d=0;for(let i=0;i<=900;i++){let e=0;if(k==='ma')e=i<v-1?0:M.mean(win(i,u))>M.mean(win(i,v))?1:-1;else if(k==='brk'){if(i>=u){if(p[i]>=Math.max(...win(i,u)))s=1;else if(p[i]<=Math.min(...win(i,u)))s=-1;else if(s>0&&p[i]<=Math.min(...win(i,v)))s=0;else if(s<0&&p[i]>=Math.max(...win(i,v)))s=0;e=s;}}else if(i>=u-1){const z=(p[i]-M.mean(win(i,u)))/(M.sd(win(i,u))*Math.sqrt((u-1)/u));if(z>v)s=-1;else if(z<-v)s=1;else if(s*z>=0)s=0;e=s;}if(e!==a[i])d++;}ok(k+': same positions as a slow version',d,0);}
 {const t=test(p,'ma',12,75,3,WARM,890,true);let e=0,l=0;for(let i=0;i<t.pos.length;i++){e+=t.pos[i]*(p[WARM+i+1]-p[WARM+i])-Math.abs(t.pos[i]-l)*3e-4;l=t.pos[i];}ok('profit after costs, recomputed',t.total,e,1e-12);}
 {const g=M.gauss(6),b=[];for(let i=0;i<20000;i++){let m=-9;for(let j=0;j<56;j++)m=Math.max(m,g()/2);b.push(m);}ok('best of 56 useless tries on four years',luck(56,4),M.mean(b),.02);}
 ok('true Sharpe of breakout in a trend, printed',truth('trend','brk',45,15,3),.95,.006);ok('costs kill the fastest reversal rule, printed',truth('revert','z',3,.5,20),-1.61,.006);yes('no rule earns in noise',Object.keys(RULE).every(k=>truth('noise',k,...RULE[k].val,3)<.1));}
{/* ---- thirty years ---- */
 const{history,live,flat,panics,calm,START,SAVE,MARKET}=E('thirty-years'),h=history(12);
 {let W=START;for(let y=0;y<30;y++){if(y)W+=SAVE;W*=(1+.005/12)**12;}ok('cash only',live(h,flat(0,0)).end,W,1e-6);}
 {let W=START;for(let y=0;y<30;y++){if(y)W+=SAVE;for(let m=0;m<12;m++)W*=1+1.5*h.s[12*y+m]-.5*.025/12;}ok('borrowed stocks, by hand',live(h,flat(1.5,0)).end,W,1e-6);}
 {const u=live(h,flat(.6,.4)).unit;let d=0;for(let i=0;i<u.length;i++)for(let j=0;j<i;j++)d=Math.max(d,1-u[i]/u[j]);ok('worst fall by brute force',live(h,flat(.6,.4)).dd,d,1e-12);}
 {const L=history(1,1.2e6),k=L.c.reduce((a,v)=>a+(v>0),0)/1.2e6,e=(1/8)/(1/8+1/84),pi=1-e;ok('share of time in a crisis',k,pi,.003);const f=e/84;ok('average stock return a year',M.mean(L.s)*12,MARKET.stock+12*f*MARKET.shock,.003);}
 {const mix=[[.8,.2],[.2,.2],[.3,.2],[.8,.2],...flat(.8,.2).slice(4)],ps=panics(mix,[-.2,.1,.1,.1],[-.3,.1,.1,.1]);ok('panic found once',ps.length,1);yes('the calm version keeps the old mix until it is restored',calm(mix,ps).slice(0,5).every(m=>m[0]===.8));}
 {const e=Array.from({length:1000},(_,i)=>live(history(5000+i),flat(.6,.4)).end);ok('60/40, middle of 1,000 lives, printed',M.quantile(e,.5),293309,500);ok('60/40, one in ten, printed',M.quantile(e,.1),175534,500);}}
{/* ---- numbers in the puzzle solutions that are not covered by core.test ---- */
 const r=M.rng(21),mc=(k,f)=>{let s=0;for(let i=0;i<k;i++)s+=f();return s/k;},se=(p,k)=>4*Math.sqrt(p*(1-p)/k),K=2e5;
 ok('ants on a tetrahedron',mc(K,()=>{const t=[0,1,2,3].map(i=>{const j=Math.floor(r()*3);return j>=i?j+1:j;});return new Set(t).size===4&&t.every((x,i)=>t[x]!==i)?1:0;}),2/27,se(2/27,K));
 ok('stick: break the longer piece',mc(K,()=>{const u=r(),L=Math.max(u,1-u),v=r()*L;return v<.5&&L-v<.5?1:0;}),2*Math.LN2-1,se(.386,K));
 ok('ruin at 47%, single bets',mc(K,()=>{let x=3;while(x>0&&x<10)x+=r()<.47?1:-1;return x?1:0;}),.1867,se(.187,K));ok('ruin at 47%, big bets',mc(K,()=>{let x=3;while(x>0&&x<10){const b=Math.min(x,10-x);x+=r()<.47?b:-b;}return x?1:0;}),.2631,se(.263,K));
 ok('people in the wrong seat',mc(4000,()=>{const s=new Array(100).fill(-1),f=()=>{const k=[];s.forEach((v,i)=>{if(v<0)k.push(i);});return k[Math.floor(r()*k.length)];};s[f()]=0;for(let p=1;p<100;p++)s[s[p]<0?p:f()]=p;return s.filter((v,i)=>v!==i).length;}),5.177,.25);
 ok('three eggs, nine drops: 129 floors',9+36+84,129);ok('waiting for HTH',mc(K,()=>{let a='',n=0;while(a!=='HTH'){a=(a+(r()<.5?'H':'T')).slice(-3);n++;}return n;}),10,.1);
 ok('secretary: average quality after rejecting 9',mc(5e4,()=>{const v=Array.from({length:100},r),m=Math.max(...v.slice(0,9));for(let i=9;i<100;i++)if(v[i]>m)return v[i];return v[99];}),.905,.005);
 {const f=(W,c)=>{let s=0;for(let k=1;k<60;k++)s+=2**-k*Math.log((W-c+2**Math.min(k,20))/W);return s;};ok('St. Petersburg price with 10,000 dollars',M.bisect(c=>f(1e4,c),0,100),14.23,.01);}}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
