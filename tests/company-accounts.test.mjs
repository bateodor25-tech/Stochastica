/* node tests/company-accounts.test.mjs
   Page 5.8: every formula by a second route, and every number printed in the chapter. */
import{load}from'../tools/load.mjs';const w=load();
const{Q}=w,AC=Q.acclab,{abs}=Math;
let bad=0,n=0;const ok=(name,a,b,tol=1e-9)=>{n++;const g=abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const c=Q.concepts.find(x=>x.id==='company-accounts'),C=(o={})=>{const P={...Q.defaults(c),seed:1,...o};return{P,S:c.compute(P)};};
const B=C(),A=C(c.tries[0][2]),D=C(c.tries[1][2]),SH=C(c.tries[2][2]),LX=C(c.tries[3][2]);
/* a ledger kept payment by payment, day by day: sales grow in one step at the start of the year, bills are paid `days` later. Cash is counted, never derived from profit */
const ledger=(P)=>{const S0=1000/(1+P.g),S1=1000,N=360,s=t=>t<0?S0/N:S1/N;let cash=0;for(let t=0;t<N;t++){cash+=s(t-P.days);cash-=(1-P.m-AC.DEP*P.k)*s(t);}cash-=P.st*(S1-S0);cash-=P.k*(S1-S0)+AC.DEP*P.k*S1;const S=C(P).S;return cash-S.o.debt*.05-Math.max(0,(P.m*1000-S.o.debt*.05)*.25);};
for(const[nm,X]of[['Birch',B],['Alder',A],['Cedar',D],['shop',SH],['brand',LX],['odd',C({m:.17,k:.7,st:.2,days:60,g:.33,d:.35})]]){const{P,S}=X;
 ok(nm+' free cash flow against a daily cash ledger',S.y.fcf,ledger(P),1e-6);
 for(const r of S.r)ok(nm+' balance sheet ties',r.end.A,r.end.debt+r.end.eq,1e-6);
 ok(nm+' ROE from three sources',S.roe,S.y.ni/S.o.eq);const a=S.y.nopat/S.o.A,i=.0375;ok(nm+' ROE from leverage',a+(a-i)*S.o.debt/S.o.eq,S.y.ni/S.o.eq);ok(nm+' ROIC is margin times turnover',S.am*S.tau,S.y.nopat/(S.y.end.mach+S.y.end.stock+S.y.end.rec));}
console.log('\nBirch, the two tables');const y=B.S.y,o=B.S.o,e=y.end;
[['everyday costs',y.run,860],['depreciation',y.dep,40],['operating profit',y.ebit,100],['interest',y.int,20],['tax',y.tax,20],['profit',y.ni,60],['cash start',o.cash,160],['receivables start',o.rec,200],['stock start',o.stock,120],['machines start',o.mach,320],['assets start',o.A,800],['debt',o.debt,400],['equity start',o.eq,400],['cash end',e.cash,60],['receivables end',e.rec,250],['stock end',e.stock,150],['machines end',e.mach,400],['assets end',e.A,860],['equity end',e.eq,460],['operating cash flow',y.ocf,20],['investment',y.capex,120],['FCF',y.fcf,-100],['capital per sale',AC.need(B.P),.8],['needed for growth',y.dRec+y.dSt+y.capex-y.dep,160],['extra profit before interest',200*.1*.75,15]].forEach(([k,a,b])=>ok(k,a,b));
ok('Alder profit',A.S.y.ni,60);ok('Alder FCF',A.S.y.fcf,60);ok('Alder debt',A.S.o.debt,400);ok('almost a third of the debt',120/400,.3);
const z=B.S.r[1];ok('year 2 profit',z.ni,78.75);ok('year 2 FCF',z.fcf,-121.25);ok('year 2 cash',z.end.cash,-61.25);ok('dry in year 2',B.S.dry,2);ok('ten years of profit',B.S.r.reduce((q,r)=>q+r.ni,0),2055,.5);ok('hole after ten years',B.S.bank[10],-3105,.5);
/* ten years again, written from scratch */
{let cash=160,C0=640,S=1000,tot=0;for(let t=0;t<10;t++){const ni=.75*(.1*S-.05*(400+Math.max(0,-cash)));tot+=ni;cash+=ni-(.8*S-C0);C0=.8*S;S*=1.25;}ok('hole, second route',B.S.bank[10],cash,1e-6);ok('profits, second route',B.S.paper[10]-160,tot,1e-6);}
console.log('\nreturns');ok('Birch ROE',B.S.roe,.15);ok('margin',B.S.nm,.06);ok('turnover',B.S.at,1.25);ok('leverage',B.S.lev,2);ok('Cedar ROE',D.S.roe,.15);ok('Cedar margin',D.S.nm,.03);ok('Cedar turnover',D.S.at,1);ok('Cedar leverage',D.S.lev,5);ok('Cedar assets',D.S.o.A,1000);ok('Cedar debt',D.S.o.debt,800);
ok('Birch ROE, half the operating profit',.75*(50-20)/400,.056,3e-4);ok('Cedar, half the operating profit',.75*(40-40),0);ok('Birch a',75/800,.09375);ok('Birch leverage form',.09375+.05625,.15);ok('Cedar leverage form',.06+.0225*4,.15);
ok('Birch ROIC',B.S.roic,.094,5e-4);ok('value of 1 invested',B.S.roic/.08,1.17,5e-3);ok('perpetuity by summing',Array.from({length:4000},(_,t)=>B.S.roic/1.08**(t+1)).reduce((a,b)=>a+b,0),B.S.roic/.08,1e-9);ok('Cedar ROIC',D.S.roic,.075);ok('Cedar value of 1',.075/.08,.94,3e-3);ok('return on new capital',15/160,B.S.roic);ok('shop',SH.S.roic,.15);ok('brand',LX.S.roic,.15);ok('shop margin',SH.S.am,.03);ok('shop turnover',SH.S.tau,5);ok('brand margin',LX.S.am,.225);ok('brand turnover',LX.S.tau,.67,4e-3);
/* growth = kept share times ROE: a company that keeps all its ratios, run for five years */
{const b=.6,mg=.06,to=1.25,lv=2;let E=400,S=E*lv*to;for(let t=0;t<5;t++){const E2=E+b*mg*S,S2=E2*lv*to;ok('growth year '+(t+1),S2/S-1,b*mg*to*lv);E=E2;S=S2;}}
ok('EPS',60/20,3);ok('PE',45/3,15);ok('profit growth',78.75/60-1,.31,3e-3);ok('EPS after dilution',78.75/22,3.58,1e-3);ok('EPS growth',78.75/22/3-1,.19,4e-3);ok('new money',2*45,90);ok('FCF per share',y.fcf/20,-5);ok('one-off gain',60+40*.75,90);ok('days',250/1000*360,90);ok('days last year',200/800*360,90);ok('days at 300',300/1000*360,108);
console.log('\nexercises');ok('1 FCF',40+30-30+10-80,-30);ok('1 cash',50-30+20-10,30);ok('1 ties',(30+130+70+350)-(50+100+80+300),20+30);
{const P={...B.P,days:36},b={...o};const y1=AC.year(P,b,1000),y2=AC.year(P,y1.end,1250);ok('2 this year',y1.fcf,50);ok('2 next year',y2.fcf,-83.75);ok('2 profit',y2.ni,78.75);ok('2 capital per sale',AC.need(P),.65);}
{let asset=0,early=0;const rows=[];for(let t=1;t<=7;t++){rows.push(20*Math.min(t,5));early+=100-rows[t-1];asset+=100-rows[t-1];}ok('3 year 1',100-rows[0],80);ok('3 year 5',rows[4],100);ok('3 asset',asset,200);ok('3 early profit',early,200);ok('3 careful',60/400,.15);ok('3 bold',60/600,.1);}
{let lo=0,hi=1;for(let i=0;i<60;i++){const g=(lo+hi)/2;800-800/(1+g)<60?lo=g:hi=g;}ok('4 growth by search',lo,60/740,1e-9);ok('4 printed',lo,.081,5e-4);let a=0,b=1;for(let i=0;i<60;i++){const m=(a+b)/2,P={...B.P,m};AC.year(P,o,1000).fcf<0?a=m:b=m;}ok('4 margin by search',a,.2333,1e-4);}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
