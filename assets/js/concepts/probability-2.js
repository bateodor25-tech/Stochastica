/* Part 2, Probability: optimal stopping. Written chapter in theory/probability-2.js, checks in tests/optimal-stopping.test.mjs */
(function(){
'use strict';
const F=Plot.F,add=o=>Q.concepts.push({ch:'probability',...o});

/* ---------------------------------------------------------------- optimal stopping */
const OS=Q.stoplab={};
/* a die with n rolls left: what the position is worth before the next roll */
OS.die=n=>{let v=3.5;for(let i=1;i<n;i++){let s=0;for(let k=1;k<=6;k++)s+=Math.max(k,v)/6;v=s;}return v;};
/* offers spread evenly between 0 and 1, every look costs c, accept from a upwards */
OS.net=(a,c)=>(1+a)/2-c/(1-a);
OS.cut=c=>1-Math.sqrt(2*c);
/* normal offers, k = cost of a look in standard deviations: threshold in standard deviations above the mean */
OS.gain=z=>M.pdf(z)-z*(1-M.cdf(z));
OS.zcut=k=>M.bisect(z=>OS.gain(z)-k,-6,8);
/* the best of n: watch r, then take the next record */
OS.prob=(n,r)=>{if(!r)return 1/n;let s=0;for(let k=r+1;k<=n;k++)s+=1/(k-1);return s*r/n;};
OS.bestR=n=>{let b=0;for(let r=1;r<n;r++)if(OS.prob(n,r)>OS.prob(n,b))b=r;return b;};
OS.perm=(n,r)=>{const a=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
OS.pick=(a,r)=>{let m=0;for(let i=0;i<r;i++)m=Math.max(m,a[i]);for(let i=r;i<a.length;i++)if(a[i]>m)return i;return -1;};
const GA=M.lin(0,.95,38),GAMES=150,REP=400;
/* average result of the first 150 games at every threshold, all thresholds on the same stream of offers */
OS.simCost=(seed,c)=>{const r=M.rng(seed),u=Array.from({length:9000},()=>r());return GA.map(a=>{let s=0,i=0;for(let k=0;k<GAMES;k++){while(u[i%9000]<a){s-=c;i++;}s+=u[i%9000]-c;i++;}return s/GAMES;});};
/* with the best at place b, a rule r wins when the best of those before it was among the first r, and r has not passed b */
OS.simBest=(seed,n)=>{const g=M.rng(seed),w=Array(n).fill(0);for(let k=0;k<REP;k++){const p=OS.perm(n,g),b=p.indexOf(n);let m=-1;for(let i=0;i<b;i++)if(m<0||p[i]>p[m])m=i;for(let r=m+1;r<=b;r++)w[r]++;}return w.map(x=>x/REP);};

add({id:'optimal-stopping',title:'When to stop',tease:'Take what is on the table, or go on? Find the point where waiting stops paying.',random:true,seed:34,
 lede:'You see offers one after another and must take or refuse each one at once. Take too early and you miss a better one. Wait too long and you pay for it. Set your threshold, watch how it does, and look for the best one.',
 controls:[{k:'g',name:'The game',val:'cost',seg:[['cost','Every look costs'],['best','Best of $n$']],tip:'Every look costs: offers are spread evenly between 0 and 1, there is no last round, and each look costs you $c$. Best of $n$: you can only rank the candidates seen so far, and only the very best one counts.'},
  {k:'a',name:'Your threshold',min:0,max:.97,step:.01,val:.6,tip:'First game: accept any offer from this value upwards. Second game: the share of the candidates that you only watch. After them you take the next one who beats all before.',fmt:x=>x.toFixed(2)},
  {group:'Every look costs',open:true,items:[{k:'c',name:'Cost of a look $c$',min:.005,max:.3,step:.005,val:.02,fmt:x=>x.toFixed(3)}]},
  {group:'Best of n',open:true,items:[{k:'n',name:'Candidates $n$',set:[5,10,20,50,100,200],val:100,fmt:x=>F.int(x)}]}],
 compute(P){if(P.g==='cost'){const best=OS.cut(P.c),u=M.rng(P.seed+500),x=[];let k=-1;while(k<0||x.length<Math.max(14,k+3)){const v=u();x.push(v);if(k<0&&v>=P.a)k=x.length-1;if(x.length>3000){k=2999;break;}}return{best,top:OS.net(best,P.c),you:OS.net(P.a,P.c),sim:OS.simCost(P.seed,P.c),x,k};}
  const n=P.n,r=Math.min(n-1,Math.round(P.a*n)),br=OS.bestR(n),x=OS.perm(n,M.rng(P.seed+500));return{n,r,br,best:br/n,top:OS.prob(n,br),you:OS.prob(n,r),all:Array.from({length:n},(_,i)=>OS.prob(n,i)),sim:OS.simBest(P.seed,n),x,k:OS.pick(x,r)};},
 charts:[{h:410,drag:{k:'a',f:x=>x,hint:'Drag to move your threshold'},draw(g,P,S){
   if(P.g==='cost'){g.axes({x:[0,1],y:[0,1],xl:g.W<520?'Your threshold':'Accept any offer from this value upwards',yl:'What you keep on average'});
    g.fn(a=>(1+a)/2,{c:'steel',dash:true,name:'The offer you end up with'});g.dots(GA,S.sim,{r:2.8,c:'grey',name:`Average of ${GAMES} simulated games`,html:i=>`Threshold ${GA[i].toFixed(3)}<br>simulated average <b>${S.sim[i].toFixed(3)}</b>`});
    g.line(M.lin(0,.985,300),a=>OS.net(a,P.c),{c:'white',w:2.4,name:'What is left after paying for the looks'});
    g.vl(P.a,{c:'amber',dash:true});g.pt(S.best,S.top,{c:'white',r:5,label:g.W<520||Math.abs(S.best-P.a)<.06?'':`best: ${S.top.toFixed(2)} at ${S.best.toFixed(2)}`,al:S.best>.55?'right':'left',dx:S.best>.55?-8:8,dy:20});if(S.you>0)g.pt(P.a,S.you,{c:'amber',r:6,label:'you: '+S.you.toFixed(2),al:P.a>.8?'right':'left',dx:P.a>.8?-12:12,dy:S.best>P.a?26:-16});return;}
   const n=S.n,xs=S.all.map((_,i)=>i/n);g.axes({x:[0,1],y:[0,.5],xl:g.W<520?'Share you only watch':'Share of the candidates that you only watch',yl:'Chance of ending with the very best',yf:'pct',xf:'pct'});
   g.dots(xs,S.sim,{r:2.6,c:'grey',name:`Share of wins in ${REP} simulated queues`,html:i=>`Watch ${i} of ${n}<br>simulated <b>${(100*S.sim[i]).toFixed(1)}%</b>`});g.line(xs,S.all,{c:'white',w:2.4,name:'Exact chance'});if(n<=20)g.dots(xs,S.all,{r:3.4,c:'white',a:1});
   g.vl(S.r/n,{c:'amber',dash:true});g.pt(S.best,S.top,{c:'white',r:5,label:g.W<520||S.br===S.r?'':`best: watch ${S.br}`,al:'center',dx:0,dy:-20});g.pt(S.r/n,S.you,{c:'amber',r:6,label:`you: ${(100*S.you).toFixed(1)}%`,al:S.r/n>.8?'right':'left',dx:S.r/n>.8?-12:12,dy:S.r===S.br?-20:S.r<S.br?18:-14});}},
  {h:290,draw(g,P,S){const N=S.x.length;
   if(P.g==='cost'){const m=Math.max(14,S.k+3),xs=S.x.slice(0,m).map((_,i)=>i+1);g.axes({x:[.3,m+.7],y:[0,1.12],xl:'Looks, one after another',yl:'Offer',xf:'int'});g.bars(xs,S.x.slice(0,m),{w:.66,col:(x,i)=>i===S.k?'amber':i<S.k?'#a8a8a8':'#333',html:(x,y,i)=>i>S.k?`Never seen: ${y.toFixed(2)}`:`Look ${x}: offer <b>${y.toFixed(2)}</b><br>minus ${(P.c*x).toFixed(3)} paid for looks`});g.hl(P.a,{c:'amber',dash:true});
    g.leg({name:`Taken at look ${S.k+1}: ${S.x[S.k].toFixed(2)}, less ${(P.c*(S.k+1)).toFixed(2)} for looks`,c:'amber'},'box');if(S.k)g.leg({name:'Refused',c:'#a8a8a8'},'box');g.leg({name:'Never seen',c:'#333'},'box');return;}
   let m=0;const rec=S.x.map(v=>m=Math.max(m,v)),xs=S.x.map((_,i)=>i+1),b=S.x.indexOf(N),R=N>60?2.6:4;g.axes({x:[.3,N+.7],y:[0,N*1.09],xl:'Order of arrival',yl:'Quality (top = the best of all)',xf:'int',yf:'int'});if(S.r)g.rect(.3,0,S.r+.2,N*1.09,{fill:'#fff',a:.07});g.leg({name:'Only watched',c:'#555'},'box');
    g.line(xs,rec,{c:'dim',step:true,name:'Best so far',quiet:true});g.dots(xs,S.x,{r:R,c:'grey',col:i=>S.k>=0&&i>S.k?'#444':'grey',name:'A candidate',html:i=>`Candidate ${i+1}<br>rank <b>${N+1-S.x[i]}</b> of ${N}`});if(b!==S.k)g.pt(b+1,N,{c:'white',r:5});if(b!==S.k)g.leg({name:'The best one, missed',c:'white'},'dot');
    if(S.k>=0){g.vl(S.k+1,{c:'amber',dash:true});g.pt(S.k+1,S.x[S.k],{c:'amber',r:6});g.leg({name:S.k===b?'Taken, and the best':`Taken, rank ${N+1-S.x[S.k]}`,c:'amber'},'dot');}else g.leg({name:'Nobody beat the ones you watched',c:'amber'},'dot');}}],
 stats:(P,S)=>P.g==='cost'?[{l:'Kept on average, your threshold',v:S.you.toFixed(3),hot:1,tip:'The average accepted offer minus the average cost of looking.'},{l:'Best threshold',v:S.best.toFixed(3),tip:'$1-\\sqrt{2c}$'},{l:'Kept on average, best threshold',v:S.top.toFixed(3),tip:'Always equal to the best threshold itself.'},{l:'Looks on average',v:(1/(1-P.a)).toFixed(1)},{l:'This run',v:(S.x[S.k]-P.c*(S.k+1)).toFixed(2),tip:'The offer taken in the lower chart, minus the cost of its looks.'}]
  :[{l:'Chance of the very best',v:(100*S.you).toFixed(1)+'%',hot:1},{l:'You watch',v:`${S.r} of ${S.n}`},{l:'Best number to watch',v:String(S.br)},{l:'The best was among those you watched',v:(100*S.r/S.n).toFixed(0)+'%'},{l:'You took somebody too soon',v:(100*Math.max(0,1-S.r/S.n-S.you)).toFixed(1)+'%'}],
 tries:[['The best threshold','At 0.80 one more look costs 0.02 and improves your offer by 0.02 on average. Gain and cost are equal, and the curve is flat at its top.',{g:'cost',c:.02,a:.8}],
  ['Too fussy','You end up with a splendid offer, but it takes 20 looks on average. Being too fussy by 0.15 costs far more than being too easy by 0.15.',{g:'cost',c:.02,a:.95}],
  ['Expensive looks','Each look costs 0.125, so the best threshold falls to 0.50. Every offer above the middle is good enough.',{g:'cost',c:.125,a:.5}],
  ['Best of a hundred','Watch 37, then take the next one who beats them all. You get the very best of a hundred 37.1% of the time.',{g:'best',n:100,a:.37}]],
 see:['The curve rises slowly and falls steeply when looks cost money: waiting for the perfect offer is the expensive mistake.','The best threshold in the first game is also what the game is worth. That is no accident: you should be indifferent exactly there.','In the second game the top of the curve is wide. Watching anything between 30 and 45 of 100 costs less than one percentage point.'],
 tex:'V=\\max\\big(\\text{take},\\;E[V_{\\text{next}}]\\big)',where:'$V$ is the value now and “take” is what lies on the table. $E[V_{\\text{next}}]$ is what waiting is worth. The average runs over everything that may come next, assuming that you decide well from then on.',
 breaks:'Both games assume that you know the rules: how offers are spread, or how many candidates will come. In real life you often learn that while you search, offers may come back, and time itself costs money.',
 src:'The first game follows the search model of McCall (1970), the second is the classical secretary problem, see Ferguson (1989). The cost of 0.02 and all the offers are our own illustration.',
 thumb:{g:'cost',a:.8},tc:0});
})();
