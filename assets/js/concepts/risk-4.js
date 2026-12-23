/* Part 7, Portfolios and risk: thirty years of saving. Written chapter in theory/risk-4.js, checks in tests/long-run-investing.test.mjs */
(function(){
'use strict';
const F=Plot.F,add=o=>Q.concepts.push({ch:'risk',...o});

/* ---------------------------------------------------------------- long-run investing */
const LR=Q.longlab={};
/* r average yearly return, i inflation, c yearly cost as a share of the pot. All growth factors multiply */
LR.real=(r,i)=>(1+r)/(1+i)-1;
LR.net=(r,i,c)=>(1+r)*(1-c)/(1+i)-1;
/* C at the end of every month for n months, yearly growth 1+g */
LR.fv=(C,g,n)=>{const q=(1+g)**(1/12);return Math.abs(q-1)<1e-12?C*n:C*(q**n-1)/(q-1);};
/* a deposit at the end of month t, in today's money: it either rises with prices or stays the same number */
LR.dep=(P,t)=>P.rise==='flat'?P.save*(1+P.i)**(-t/12):P.save;
LR.paid=P=>{let s=P.start;for(let t=1;t<=12*P.T;t++)s+=LR.dep(P,t);return s;};
/* average result in today's money. Exact, because months are independent */
LR.mean=(P,c=P.c)=>{const q=(1+LR.net(P.r,P.i,c))**(1/12);let v=P.start;for(let t=1;t<=12*P.T;t++)v=v*q+LR.dep(P,t);return v;};
/* 1,000 shocked savers and their 1,000 mirror images. The shocks are drawn once per sample, the settings only bend them */
const N=1000,MON=480;let zk=null;
LR.shocks=seed=>{if(zk&&zk.seed===seed)return zk.z;const g=M.gauss(M.rng(seed)),z=new Float32Array(N*MON);for(let k=0;k<z.length;k++)z[k]=g();zk={seed,z};return z;};
LR.run=P=>{const z=LR.shocks(P.seed),v=P.s/Math.sqrt(12),mu=(1+LR.net(P.r,P.i,P.c))**(1/12)*Math.exp(-v*v/2),V=new Float64Array(2*N).fill(P.start),Y=[V.slice()];for(let t=1;t<=12*P.T;t++){const d=LR.dep(P,t),o=(t-1)*N;for(let p=0;p<N;p++){const e=Math.exp(v*z[o+p]);V[p]=V[p]*mu*e+d;V[N+p]=V[N+p]*mu/e+d;}if(t%12===0)Y.push(V.slice());}return Y;};
const at=(a,p)=>{const k=p*(a.length-1),j=Math.floor(k);return j+1<a.length?a[j]+(a[j+1]-a[j])*(k-j):a[j];},kk=v=>v>=1e6?(v/1e6).toFixed(2)+'m':v>=1000?Math.round(v/1000)+'k':Math.round(v)+'',th=v=>(Math.round(v/100)*100).toLocaleString('en-US'),QS=[.05,.25,.5,.75,.95];
add({id:'long-run-investing',title:'Thirty years: inflation, costs and chance',tease:'The same amount every month for thirty years. What will be left?',random:true,seed:16,
 lede:'You put 300 aside every month for thirty years. A calculator promises 461,000. In today’s money, after costs, and with ordinary luck, it is closer to 157,000. This page shows where the rest goes, and which part of it is in your hands.',
 controls:[{k:'save',name:'Saved per month',min:0,max:1000,step:25,val:300,fmt:x=>F.int(x)},{k:'T',name:'Years',min:1,max:40,step:1,val:30,fmt:x=>F.int(x)},{k:'c',name:'Yearly cost',min:0,max:.03,step:.001,val:.01,fmt:x=>(x*100).toFixed(1)+'%',tip:'Taken from the whole pot every year, in good years and bad ones.'},
  {group:'Assumptions about the world',open:true,items:[{k:'r',name:'Average yearly return',min:0,max:.12,step:.005,val:.07,fmt:x=>(x*100).toFixed(1)+'%',tip:'Before costs and inflation. An assumption: nobody knows it in advance.'},{k:'s',name:'Volatility $\\sigma$',min:0,max:.4,step:.01,val:.15,pct:true,tip:'@vol'},{k:'i',name:'Inflation',min:0,max:.1,step:.005,val:.025,fmt:x=>(x*100).toFixed(1)+'%'}]},
  {group:'More',open:false,items:[{k:'start',name:'Starting amount',min:0,max:100000,step:5000,val:0,fmt:x=>F.int(x)},{k:'rise',name:'Your monthly amount',val:'rise',seg:[['rise','Rises with prices'],['flat','Never changes']],tip:'Rising with prices keeps every deposit worth the same in today’s money.'}]}],
 compute(P){if(P.save+P.start<=0)return{blocked:true,warn:{msg:'Nothing is saved and nothing is there at the start, so nothing can grow.',fix:[['Save 300 a month',{save:300}],['Start with 10,000',{start:10000}]]}};
  const Y=LR.run(P),raw=Y[P.T].slice(),S=Y.map(y=>Float64Array.from(y).sort()),q=QS.map(p=>S.map(s=>at(s,p))),paid=[P.start];let s=P.start;for(let t=1;t<=12*P.T;t++){s+=LR.dep(P,t);if(t%12===0)paid.push(s);}
  const end=S[P.T],mean=LR.mean(P),free=LR.mean(P,0);let below=0;while(below<end.length&&end[below]<paid[P.T]-1e-6)below++;return{Y,end,raw,q,paid,mean,free,state:free*(1+P.i)**P.T,med:q[2][P.T],less:below/end.length};},
 charts:[{h:430,draw(g,P,S){const xs=S.paid.map((_,k)=>k),top=Math.max(S.q[4][P.T],S.paid[P.T])*1.06;g.axes({x:[0,P.T],y:[0,top],xl:'Years',yl:'Your money, in today’s money',xf:'int',yf:kk});g.band(xs,S.q[0],S.q[4],{c:'grey',a:.16,name:'90 of 100 savers'});g.band(xs,S.q[1],S.q[3],{c:'grey',a:.26,name:'The middle 50'});
    g.clip(()=>g.paths(xs,M.lin(0,13,13).map(k=>S.Y.map(y=>y[Math.floor(k)*71])),{a:.2}));g.line(xs,S.paid,{c:'steel',dash:true,w:2,name:'Paid in'});g.line(xs,S.q[2],{c:'amber',w:3,name:'Middle path'});g.pt(P.T,S.med,{label:kk(S.med),al:'right',dx:-10,dy:-14});}},
  {h:270,draw(g,P,S){const E=S.end,lo=0,hi=Math.max(at(E,.98),S.paid[P.T]*1.15,S.mean*1.15),paid=S.paid[P.T],flat=E[E.length-1]-E[0]<.002*hi,H=M.hist(E,lo,hi,44);if(flat){g.axes({x:[lo,hi],y:[0,1],xl:'Final amount, in today’s money',yl:'Without volatility there is one result',xf:kk,yf:()=>''});}else{g.axes({x:[lo,hi],y:[0,Math.max(...H.d)*1.22],xl:g.W<560?'Final amount, in today’s money':'Final amount, in today’s money (the luckiest 2 in 100 are further right)',yl:'How often it happens',xf:kk,yf:()=>''});g.hist(H,{name:'2,000 savers',col:x=>x<paid?'steel':'grey'});}
    g.vl(paid,{c:'steel',dash:true,label:'paid in',side:'l'});g.vl(S.med,{c:'amber',label:'middle',side:S.med<paid*1.02?'r':'l',row:1});g.vl(S.mean,{c:'white',label:'average',side:'r'});}},
  {h:270,draw(g,P,S){const v=[S.state,S.free,S.mean,S.med,S.paid[P.T]],nm=g.W<560?['promise','today','cost','middle','paid']:['On the statement','In today’s money','After costs','With middling luck','Paid in'],xs=[0,1,2,3,4],cs=['grey','grey','white','amber','steel'];g.axes({x:[-.6,4.6],y:[0,Math.max(...v)*1.16],yl:'What is left of the promise',xt:xs,xf:i=>nm[i]||'',yf:kk});g.bars(xs,v,{w:.62,col:(x,i)=>cs[i],html:(x,y,i)=>`${nm[i]}: ${th(y)}`});xs.forEach(k=>g.txt(k,v[k],kk(v[k]),{c:cs[k],al:'center',dy:-12}));}}],
 stats:(P,S)=>[{l:'Middle result',v:th(S.med),hot:1,tip:'Half of the savers end above it, half below. In today’s money.'},{l:'Average result',v:th(S.mean),tip:'Pulled up by a few lucky savers.'},{l:'Paid in',v:th(S.paid[P.T])},{l:'90 of 100 end between',v:`${kk(S.q[0][P.T])} and ${kk(S.q[4][P.T])}`},{l:'Less than paid in',v:(S.less*100).toFixed(0)+'%',tip:'The share of savers whose final amount buys less than their deposits did.'},{l:'Taken by costs',v:((1-S.mean/S.free)*100).toFixed(1)+'%',tip:'The share of the average final amount that would have been there without costs.'}],
 tries:[['A cost of 2%','One more point a year. The average result falls from 184,000 to 155,000, and one saver in three ends with less than was paid in.',{c:.02}],['High inflation','Prices rise by 6% a year and the return stays at 7%. The statement looks better than before, since your deposits rise with prices, and most savers end below what they paid in.',{i:.06}],['Start ten years later','You skip a third of the deposits. The middle result falls by about two fifths, because the early deposits have the most time to grow.',{T:20}],['No volatility','The fan closes to one line, and the middle meets the average. This is what a savings calculator shows.',{s:0}]],
 see:['The fan opens with every year. Time does not make the final amount more certain.','The average lies above the middle, because a few lucky savers lift it. Expect the middle.','Costs and inflation take their share in every path. Only chance differs between savers.'],
 tex:'E[V]=C\\,\\frac{q^{n}-1}{q-1},\\quad q^{12}=\\frac{(1+r)(1-c)}{1+i}',where:'$C$ is the monthly deposit in today’s money, $n$ the number of months, $q$ the average growth factor of one month, $r$ the average yearly return, $c$ the yearly cost and $i$ inflation.',
 breaks:'The model draws every month from the same bell curve and knows return, volatility and inflation in advance. Real markets have fatter tails, inflation moves, and nobody knows the average return of the next thirty years. Taxes are left out.',
 src:'Geometric Brownian motion in monthly steps. Return, volatility, inflation and cost are assumptions of ours, chosen to be easy to follow. They are neither a forecast nor advice. For play with crises, see the simulator Thirty Years.'});
})();
