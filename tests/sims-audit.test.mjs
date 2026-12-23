/* node tests/sims-audit.test.mjs   What the audit of the first eight simulators found wrong or untested */
import{load}from'../tools/load.mjs';const w=load(),{M,Q}=w;let bad=0,n=0;
const ok=(name,a,b,tol=0)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);},yes=(name,v)=>ok(name,v?1:0,1),E=id=>Q.sims.find(s=>s.id===id).engine;
{const cat={'options-desk':'desk','order-book':'desk',execution:'desk','strategy-lab':'model','thirty-years':'risk','kelly-game':'skill','make-a-market':'skill','mental-math':'skill'};yes('category, minutes and goal of the first eight',Object.entries(cat).every(([k,c])=>{const s=Q.sims.find(s=>s.id===k);return s.cat===c&&s.mins>0&&/^After this you can /.test(s.goal);}));}
{/* ---- options desk: the split of one night against full revaluation ---- */
 const d=new Q.Desk(4);d.trade('put|95|42',-20,2,2);d.trade('call|105|42',10,1,1);d.shares(-150);
 const v0=d.value(),g=d.greeks(),a=d.explain(d.S*1.02,d.v);
 ok('direction is the opening delta times the move',a.delta,g.delta*d.S*.02,1e-6);ok('the parts add up to the full revaluation',a.delta+a.gamma+a.theta+a.vega,d.value(d.S*1.02,d.v,1)-v0,3);
 /* small moves up and down: the drift of delta over the night cancels, half the slope of delta times the squared move is left. The slope includes the skew */
 const h=.2,k=(S)=>Object.keys(d.pos).reduce((x,o)=>x+d.pos[o]*100*d.opt(o,S,d.v,.5).delta,0),gs=(d.explain(d.S+h,d.v).gamma+d.explain(d.S-h,d.v).gamma)/2;ok('small move: gamma part is half the slope of delta times the squared move',gs,.5*(k(d.S+h)-k(d.S-h))/(2*h)*h*h,.02*Math.abs(gs));ok('a quiet night pays theta',d.explain(d.S,d.v).theta,d.value(d.S,d.v,1)-v0,.5);
 const up=d.explain(d.S,d.v+.01);ok('one point of volatility pays vega',up.vega,d.value(d.S,d.v+.01,.5)-d.value(d.S,d.v,.5),.5);
 const o=[],s=[];for(let i=1;i<=120;i++){const k=Q.deskPolicy(i*37,1.5,true);o.push(Math.abs(k.at.other));s.push(Math.abs(k.value()-Object.values(k.at).reduce((a,b)=>a+b,0)));}ok('what the split cannot explain in a month, median, dollars',M.quantile(o,.5),0,30);ok('causes add up to the profit',Math.max(...s),0,1e-6);
 let m=0,b=0;for(let e=0;e<=5;e+=.1){const x=e*Math.exp(-.45*e);if(x>b){b=x;m=e;}}ok('best expected margin per client, in points',m,1/.45,.06);}
{/* ---- order book: nobody goes home with an open position, whatever they did ---- */
 const{run,ROBOT,Session,finish,BUY,shortfall}=E('order-book');let open=0,id=0,last=0,miss=0,avg=0;
 for(let s=1;s<=40;s++){const S=run(s,'some',S=>{if(S.t<200)S.order(s%2?'buy':'sell',null,20,'you');});if(S.me.pos)open++;id=Math.max(id,Math.abs(S.pnl-(S.me.earned-S.me.paid+S.me.moves)));last=Math.max(last,Math.abs(S.h.pnl.at(-1)-S.pnl)+Math.abs(S.h.pos.at(-1)-S.me.pos));}
 ok('a huge position is closed at the bell',open,0);ok('profit = earned - paid + moves, also when the book ran dry',id,0,1e-6);ok('the charts end at the final result',last,0,1e-9);
 for(let s=1;s<=120;s++){const S=run(s,'some',ROBOT.idle,BUY),f=S.me.fills;if(S.me.pos!==BUY||S.atBell!==BUY)miss++;avg=Math.max(avg,Math.abs(M.sum(f.map(x=>x.qty*x.price))/M.sum(f.map(x=>x.qty))-S.start-shortfall(S,BUY)));}
 ok('a buyer who did nothing still gets all 40 lots',miss,0);ok('shortfall = average fill - start',avg,0,1e-9);
 const S=run(3,'some',S=>{if(!S.t)S.order('buy',null,55,'you');},BUY);ok('lots above the order are sold at the bell',S.me.pos,BUY);
 const none=M.mean(M.lin(1,60,59).map(s=>run(s,'none',ROBOT.maker).after(10)));yes('waiting orders are picked off a little even without informed traders',none<0);}
{/* ---- strategy lab: in noise no setting may count as real ---- */
 const{truth,RULE}=E('strategy-lab');let m=-9;for(const r in RULE)for(const a of RULE[r].a.set)for(const b of RULE[r].b.set)if(RULE[r].ok(a,b))m=Math.max(m,truth('noise',r,a,b,0));yes(`best true Sharpe ratio in noise, without costs: ${m.toFixed(2)}, below the 0.10 that counts as real`,m<.1);
 let t=9,z=-9,u=9,v=-9;for(const r of['ma','brk'])for(const a of RULE[r].a.set)for(const b of RULE[r].b.set)if(RULE[r].ok(a,b)){t=Math.min(t,truth('trend',r,a,b,3));v=Math.max(v,truth('revert',r,a,b,3));}for(const a of RULE.z.a.set)for(const b of RULE.z.b.set)if(RULE.z.ok(a,b)){z=Math.max(z,truth('trend','z',a,b,3));u=Math.min(u,truth('revert','z',a,b,3));}
 yes('debrief: following works everywhere in a trend and reversal nowhere, and the opposite when prices revert',t>.1&&z<0&&u>.1&&v<0);}
{/* ---- thirty years: a total loss does not poison the years after it ---- */
 const{live,flat,history,MARKET}=E('thirty-years'),h=history(2);h.s.fill(.01);h.s[3]=-.6;const L=live(h,flat(2,0));ok('everything lost in year 1',L.yr[0],-1);const m=1+2*.01-MARKET.borrow/12;ok('year 2 is judged on its own',L.yr[1],m**12-1,1e-9);
 const x=history(3,1.2e6);let s=0,k=0;for(let i=0;i<1.2e6-13;i++)if(x.c[i]===2){let p=1;for(let m=1;m<=12;m++)p*=1+x.s[i+m];s+=p-1;k++;}ok('the year after the first month of a crisis, printed',s/k,.07,.006);}
{/* ---- the 60% coin ---- */
 const r=M.rng(8),fl=Array.from({length:60},()=>r()<.6),B=Q.kellyBayes(fl);let v=25,h=0,d=0,e=0;const N=4000;
 for(let i=0;i<60;i++){/* posterior mean by direct numerical integration over 35% to 65% */let a=0,b=0;for(let j=0;j<=N;j++){const p=.35+.3*j/N,l=p**h*(1-p)**(i-h)*(j%N?1:.5);a+=l*p;b+=l;}const q=a/b;d=Math.max(d,Math.abs(q-B.e[i]));v*=fl[i]?2*q:2*(1-q);e=Math.max(e,Math.abs(v/B.y[i+1]-1));if(fl[i])h++;}
 ok('learning player: belief before each flip',d,0,.002);ok('learning player: money after each flip',e,0,.02);
 const bet=(f,side,h)=>({f,s:f*25,side,h,won:(side==='H')===h}),H=Q.kellyHabits([bet(.1,'H',false),bet(.3,'H',true),bet(1,'T',false),bet(0,'T',true)],.6,true);
 yes('habits: one chase, one stake above double Kelly, one bet on tails, nothing for a stake of zero',H.chase===1&&H.big===1&&H.wrong===1&&H.bet===3);
 yes('habits: a player who never bets has none',(x=>!x.chase&&!x.big&&!x.wrong&&!x.bet)(Q.kellyHabits(fl.map(h=>bet(0,'T',h)),.6,true)));
 yes('mystery coin: betting against the evidence is noticed',Q.kellyHabits(Array.from({length:40},(_,i)=>bet(.05,'T',i%4>0)),.65,false).wrong===30);}
{/* ---- make me a market ---- */
 const{Game,careful,habits,sdOf}=Q.mmGame;let d=0,inf=0,same=0,fair=0;
 for(let s=1;s<=400;s++){const G=new Game(s,.35);while(!G.over){const f=G.fair();fair=Math.max(fair,Math.abs(f-(M.sum(G.dice.slice(0,G.k))+3.5*(5-G.k))));G.open(f-2,f+2);}const C=careful(s,.35),t=G.log.flatMap(L=>L.t),c=C.log.flatMap(L=>L.t);d=Math.max(d,Math.abs(G.pnl()-M.sum(t.filter(x=>x.a).map(x=>x.pl))));if(t.some(x=>x.inf&&x.a&&x.pl>=0))inf++;if(G.dice.join()!==C.dice.join()||t.some((x,i)=>x.inf!==c[i].inf||Math.abs(x.v-c[i].v)>1e-9))same++;}
 ok('profit = sum of the trades at the true total',d,0,1e-9);ok('an informed trade never pays you',inf,0);ok('the careful player meets the same dice and the same traders',same,0);ok('fair value',fair,0);ok('deviation with five dice hidden',sdOf(0),3.819,.001);
 const mean=a=>M.mean(Array.from({length:3000},(_,i)=>careful(i*13+5,a).pnl()));const m0=mean(0),m3=mean(.35),m1=mean(1);yes(`careful player: ${m0.toFixed(1)} without informed traders, ${m3.toFixed(1)} with 35%, ${m1.toFixed(1)} when all know`,m0>m3&&m3>1&&m1<0);
 const G=new Game(1,.35);for(let i=0;i<5;i++)G.open(G.fair()-1,G.fair()+1);ok('a centre at fair value is no fault',habits(G).off,0,1e-9);}
{/* ---- mental maths: reading the answer, and the worked methods ---- */
 const R=Q.drillRead,has=(t,v)=>R(t).some(x=>Math.abs(x-v)<1e-9);yes('1,250 can be 1250 or 1.25',has('1,250',1250)&&has('1,250',1.25));yes('0,125 is a decimal',has('0,125',.125)&&R('0,125').length===1);yes('minus, percent and spaces',has('−3.5',-3.5)&&has('12 %',12)&&has('1 250',1250));yes('nothing and nonsense are not answers',!R('').length&&!R('-').length&&!R('1/2').length&&!R('abc').length);
 const r=M.rng(5);let b=0,c=0,f=0;for(let i=0;i<1500;i++){const q=Q.drill.mul[1](r,i%2>0),m=q.tip.match(/: (\d+) × (\d+) \+ (\d+) × (\d+) = (\d+) \+ (\d+)\./);if(m){c++;if(m[1]*m[2]+m[3]*m[4]!==q.a||+m[5]+ +m[6]!==q.a)b++;}const z=q.tip.match(/^Multiply (\d+) × (\d+) = (\d+) and/);if(z&&z[3]*10!==q.a)b++;const p=Q.drill.add[1](r,i%2>0),y=p.tip.match(/correct: (\d+) \+ (\d+) (.) (\d+)\./);if(y&&(+y[1]+ +y[2]+(y[3]==='+'?1:-1)*y[4])!==p.a)b++;const u=Q.drill.frac[1](r,i%2>0);if(Math.abs(+u.a.toFixed(2)-u.a)>u.tol||Math.abs(+u.a.toFixed(1)-u.a)<=u.tol&&Math.abs(+u.a.toFixed(1)-+u.a.toFixed(2))>1e-9)f++;}
 ok('worked methods give the answer',b,0);yes('and were found',c>500);ok('fractions: two places accepted, one place refused',f,0);}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
