/* Order book: a real price-time priority matching engine, random flow around a hidden fair value, and a player.
   Prices are whole ticks. One tick is 1 cent and one lot is 100 shares, so one tick on one lot is 1 dollar. */
(function(){
'use strict';
const YOU='you',sgn=s=>s==='buy'?1:-1,other=s=>s==='buy'?'sell':'buy';

/* ---- the matching engine ---- */
class Book{
  constructor(){this.q={buy:new Map(),sell:new Map()};this.orders=new Map();this.next=1;this.vol={sent:0,traded:0,cancelled:0,unfilled:0};}
  best(side){let b=null;for(const p of this.q[side].keys())if(b===null||(side==='buy'?p>b:p<b))b=p;return b;}
  size(side,p){const q=this.q[side].get(p);return q?q.reduce((a,o)=>a+o.qty,0):0;}
  resting(){let s=0;for(const o of this.orders.values())s+=o.qty;return s;}
  ahead(id){const o=this.orders.get(id);if(!o)return 0;let a=0;for(const x of this.q[o.side].get(o.price)){if(x.id===id)return a;a+=x.qty;}return a;}
  drop(o){const q=this.q[o.side].get(o.price),i=q.indexOf(o);q.splice(i,1);if(!q.length)this.q[o.side].delete(o.price);this.orders.delete(o.id);}
  cancel(id){const o=this.orders.get(id);if(!o)return 0;this.vol.cancelled+=o.qty;this.drop(o);return o.qty;}
  /* price null is a market order. Best price first, then first come first served within a price. */
  send(side,price,qty,owner,t){const opp=other(side),fills=[];let left=qty;this.vol.sent+=qty;
    while(left>0){const p=this.best(opp);if(p===null||(price!==null&&(side==='buy'?p>price:p<price)))break;const m=this.q[opp].get(p)[0];
      if(owner===YOU&&m.owner===YOU){this.cancel(m.id);continue;}/* you cannot trade with yourself: the resting order is cancelled */
      const x=Math.min(left,m.qty);m.qty-=x;left-=x;this.vol.traded+=x;fills.push({price:p,qty:x,maker:m.owner,makerId:m.id,taker:owner,side,t});if(!m.qty)this.drop(m);}
    let id=0;if(left>0){if(price===null)this.vol.unfilled+=left;else{id=this.next++;const o={id,side,price,qty:left,owner,t};if(!this.q[side].has(price))this.q[side].set(price,[]);this.q[side].get(price).push(o);this.orders.set(id,o);}}
    return{fills,left,id};}
}

/* ---- the market around it ---- */
const FLOW={none:{inf:0,name:'None'},some:{inf:.4,name:'Some'},many:{inf:.95,name:'Many'}};
const STEPS=240,BASE=10000;
class Session{
  constructor(seed,flow='some',steps=STEPS){this.seed=seed;this.inf=FLOW[flow].inf;this.steps=steps;this.t=0;this.book=new Book();this.V=BASE;this.M=BASE;this.mid=BASE;
    this.me={pos:0,cash:0,cost:0,earned:0,paid:0,moves:0,maxPos:0,passive:0,active:0,fills:[]};this.tape=[];this.h={mid:[],bid:[],ask:[],V:[],pos:[],pnl:[]};
    const r=this.stream(9);for(let i=0;i<52;i++)this.background(r);this.mark(BASE);this.start=this.mid;this.record();}
  /* every step has its own random numbers, so the same seed gives the same news and the same crowd whatever you do */
  stream(k){return M.rng(this.seed*7919+this.t*104729+k*15485863);}
  midNow(){const b=this.book.best('buy'),a=this.book.best('sell');return b===null||a===null?this.mid:(a+b)/2;}
  mark(m0){this.mid=this.midNow();this.me.moves+=this.me.pos*(this.mid-m0);}
  get pnl(){return this.me.cash+this.me.pos*this.mid;}
  order(side,price,qty,owner){const m0=this.mid,me=this.me,r=this.book.send(side,price,qty,owner,this.t);
    for(const f of r.fills){this.tape.push(f);const taker=f.taker===YOU,maker=f.maker===YOU;if(!taker&&!maker)continue;const s=sgn(taker?side:other(side)),edge=s*f.qty*(m0-f.price);
      if(me.pos*s<0){const c=Math.min(Math.abs(me.pos),f.qty);me.cost*=1-c/Math.abs(me.pos);if(f.qty>c)me.cost=(f.qty-c)*f.price;}else me.cost+=f.qty*f.price;
      me.pos+=s*f.qty;me.cash-=s*f.qty*f.price;me.maxPos=Math.max(me.maxPos,Math.abs(me.pos));
      if(taker){me.paid-=edge;me.active+=f.qty;}else{me.earned+=edge;me.passive+=f.qty;}me.fills.push({t:this.t,s,qty:f.qty,price:f.price,mid:m0,taker});}
    this.mark(m0);return{...r,m0};}
  cancel(id){const m0=this.mid,q=this.book.cancel(id);this.mark(m0);return q;}
  mine(){return[...this.book.orders.values()].filter(o=>o.owner===YOU);}
  size(r){return 1+Math.min(8,Math.floor(M.expo(r,.42)));}
  /* one new resting order from the crowd, a few ticks from its slow estimate of value, never crossing the market */
  background(r){const side=r()<.5?'buy':'sell',d=1.4+M.expo(r,.3),b=this.book.best('buy'),a=this.book.best('sell');let p=side==='buy'?Math.round(this.M-d):Math.round(this.M+d);if(side==='buy'&&a!==null)p=Math.min(p,a-1);if(side==='sell'&&b!==null)p=Math.max(p,b+1);this.order(side,p,this.size(r),'crowd');}
  step(){if(this.t>=this.steps)return false;this.t++;const g=M.gauss(this.stream(1)),rc=this.stream(2),rl=this.stream(3),rm=this.stream(4),ri=this.stream(5);
    this.V+=.5*g();this.M+=.2*(this.V-this.M);
    /* cancels: a slow background rate, faster for quotes that look wrong or are far away */
    for(const o of [...this.book.orders.values()]){if(o.owner===YOU)continue;const d=sgn(o.side)*(this.M-o.price),u=rc();if(u<(d<.5?.35:d>14?.2:.04))this.cancel(o.id);}
    for(let k=M.poisson(rl,2.6);k>0;k--)this.background(rl);
    for(let k=M.poisson(rm,.55);k>0;k--)this.order(rm()<.5?'buy':'sell',null,this.size(rm),'crowd');
    /* informed traders know V and act only when a quote is wrong enough to pay them */
    if(ri()<this.inf){const a=this.book.best('sell'),b=this.book.best('buy');if(a!==null&&this.V>a+.4)this.order('buy',Math.floor(this.V),2+Math.floor(ri()*5),'informed');else if(b!==null&&this.V<b-.4)this.order('sell',Math.ceil(this.V),2+Math.floor(ri()*5),'informed');}
    const need=this.stream(6);for(const s of['buy','sell'])for(let k=0;k<12&&this.book.q[s].size<4;k++)this.order(s,Math.round(this.M)-sgn(s)*(2+k),this.size(need),'crowd');
    this.record();return this.t<this.steps;}
  record(){const h=this.h,b=this.book.best('buy'),a=this.book.best('sell');h.mid.push(this.mid);h.bid.push(b===null?this.mid:b);h.ask.push(a===null?this.mid:a);h.V.push(this.V);h.pos.push(this.me.pos);h.pnl.push(this.pnl);}
  /* trade q lots whatever it takes. When the book runs dry, new orders arrive two cents beyond the last price, so size always finds a price, and a bad one */
  force(side,q){const r=this.stream(8);let left=q,last=this.mid;for(let k=0;left>0&&k<4000;k++){const x=this.order(side,null,left,YOU);if(x.fills.length)last=x.fills[x.fills.length-1].price;left=x.left;if(left>0){last=Math.round(last)+2*sgn(side);this.order(other(side),last,this.size(r)*(1+Math.floor(k/10)),'crowd');}}return left;}
  flatten(){for(const o of this.mine())this.cancel(o.id);const p=this.me.pos;if(p)this.force(p>0?'sell':'buy',Math.abs(p));this.seal();}
  /* the last point of the charts is the state after the bell */
  seal(){const h=this.h,i=h.mid.length-1,b=this.book.best('buy'),a=this.book.best('sell');h.mid[i]=this.mid;h.bid[i]=b===null?this.mid:b;h.ask[i]=a===null?this.mid:a;h.pos[i]=this.me.pos;h.pnl[i]=this.pnl;}
  /* how far the mid moved in your favour k steps after your resting orders were hit, per lot */
  after(k=10){let s=0,q=0;for(const f of this.me.fills){if(f.taker||f.t+k>=this.h.mid.length)continue;s+=f.s*f.qty*(this.h.mid[f.t+k]-f.mid);q+=f.qty;}return q?s/q:NaN;}
}

/* ---- robots, for the comparison after the game ---- */
const peg=(S,side,qty,price)=>{const own=S.mine().filter(o=>o.side===side);let keep=false;for(const o of own){if(price!==null&&o.price===price&&!keep)keep=true;else S.cancel(o.id);}if(price!==null&&qty>0&&!keep)S.order(side,price,qty,YOU);};
const ROBOT={
  /* joins the best bid and the best ask, stops quoting the side that would make a big position bigger, and leans to get rid of one */
  maker(S){const L=8,p=S.me.pos,b=S.book.best('buy'),a=S.book.best('sell'),end=S.t>S.steps-15;if(b===null||a===null)return;
    const B=S.mine().find(o=>o.side==='buy'),A=S.mine().find(o=>o.side==='sell');
    /* its own quotes are not competition: look at the best price of the others */
    const b0=B&&B.price===b&&S.book.size('buy',b)===B.qty?b-1:b,a0=A&&A.price===a&&S.book.size('sell',a)===A.qty?a+1:a,wide=a0-b0>=3,qb=p<=-4||wide?b0+1:p>=4?b0-1:b0,qa=p>=4||wide?a0-1:p<=-4?a0+1:a0;
    peg(S,'buy',Math.min(4,L-p),(end&&p>=0)||p>=L?null:Math.min(a-1,qb));peg(S,'sell',Math.min(4,L+p),(end&&p<=0)||p<=-L?null:Math.max(b+1,qa));},
  /* buys Q lots: rests at the best bid, and takes from the ask only when it falls behind an even pace */
  patient:Q=>S=>{const left=Q-S.me.pos;if(left<=0){peg(S,'buy',0,null);return;}const b=S.book.best('buy'),due=Q*Math.min(1,S.t/(S.steps*.9)),late=due-S.me.pos;if(late>=6)S.order('buy',null,Math.min(left,Math.ceil(late-3)),YOU);const rest=Q-S.me.pos;peg(S,'buy',Math.min(6,rest),rest>0?b:null);},
  now:Q=>S=>{if(!S.t)S.order('buy',null,Q,YOU);},
  idle(){}
};
function run(seed,flow,robot,buy=0,steps=STEPS){const S=new Session(seed,flow,steps);robot(S);while(S.step())robot(S);finish(S,buy);return S;}
/* the bell: a buyer completes the order, everybody else goes home flat */
function finish(S,buy){if(buy){for(const o of S.mine())S.cancel(o.id);const left=buy-S.me.pos;S.atBell=Math.abs(left);if(left)S.force(left>0?'buy':'sell',Math.abs(left));S.seal();}else{S.atBell=Math.abs(S.me.pos);S.flatten();}S.over=true;}
/* average price paid for the position, against the mid when the order arrived */
const shortfall=(S,Q)=>(-S.me.cash/Q)-S.start;

/* ---- the page ---- */
const CSS=`.order-book-lab{margin-bottom:8px}
.order-book-main{display:grid;grid-template-columns:minmax(300px,5fr) minmax(0,6fr);gap:0 clamp(20px,3vw,44px);align-items:start}
.order-book-main .stats{grid-column:1/-1;margin-top:20px}
.order-book-ladder{width:100%;border-collapse:collapse;table-layout:fixed;font-size:14px;line-height:1}
.order-book-ladder th{font-weight:400;color:var(--dim);font-size:13px;padding:0 0 8px;text-align:center;vertical-align:bottom;line-height:1.25}
.order-book-ladder td{padding:0;border-top:1px solid #161616;height:27px;text-align:center}
.order-book-ladder button{width:100%;height:26px;border:0;padding:0 8px;background:none;color:var(--mut);cursor:pointer;font:inherit}
.order-book-ladder .b{text-align:right;background:linear-gradient(to left,#2b2b2b var(--w,0%),transparent var(--w,0%))}
.order-book-ladder .a{text-align:left;background:linear-gradient(to right,#2b2b2b var(--w,0%),transparent var(--w,0%))}
.order-book-ladder button:hover{outline:1px solid var(--dim);outline-offset:-1px;color:var(--ink)}
.order-book-ladder button.me{color:var(--amber);padding:0} .order-book-ladder button.me small{color:var(--dim);font-size:12px}
.order-book-ladder button:focus-visible{outline:2px solid var(--amber);outline-offset:-2px}
.order-book-ladder .p{color:var(--dim)} .order-book-ladder .in .p,.order-book-ladder .top button:not(.me){color:var(--ink)} .order-book-ladder .last .p{color:#000;background:#d9d9d9}
.order-book-time{display:flex;justify-content:space-between;color:var(--mut);font-size:14px;margin-bottom:10px} .order-book-bar{height:2px;margin-bottom:14px;background:linear-gradient(90deg,var(--amber) var(--p,0%),var(--line2) var(--p,0%))}
.order-book-tape{list-style:none;margin:0;padding:0;font-size:14px;color:var(--mut);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px} .order-book-tape li{display:flex;justify-content:space-between;border-top:1px solid #161616;padding:3px 0} .order-book-tape .y{color:var(--amber)}
.order-book-lw [data-r=top]{margin-bottom:16px} .order-book-cap{color:var(--mut);font-size:14px;margin:0 0 6px}
.order-book-say{min-height:72px;font-size:15px;line-height:1.5;color:var(--ink);margin:0 0 14px}
.order-book-rail .row{margin:0 0 12px} .order-book-rail .two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px} .order-book-rail .two .btn{padding:6px 8px}
.order-book-next{border-top:1px solid var(--line);padding-top:16px;margin-top:18px}
.order-book-debrief{border-top:1px solid var(--line);margin-top:36px;padding-top:28px;max-width:76ch;scroll-margin-top:calc(var(--hd,64px) + 12px)}
@media (max-width:980px){.order-book-main{display:contents}.order-book-lw{order:1}.order-book-rail{order:2;margin-top:20px}.order-book-side{min-width:0}.order-book-side{order:3;margin-top:12px}.order-book-lab .stats{order:4}}
@media (pointer:coarse),(max-width:640px){.order-book-ladder{font-size:14px}.order-book-ladder td{height:45px}.order-book-ladder button{height:44px;padding:0 5px}}`;
const px=p=>(p/100).toFixed(Math.abs(p-Math.round(p))>.01?3:2),usd=v=>(Math.round(v)<0?'−$':'$')+Math.abs(Math.round(v)).toLocaleString('en-US'),lots=n=>n+(n===1?' lot':' lots'),ct=(v,d=1)=>(v<0?'−':'')+Math.abs(v).toFixed(d);
const BUY=40,rel=v=>`${Math.abs(v).toFixed(1)} cents ${v>=0?'above':'below'} the start`;

function mount(root,ui){const{el,Chart}=ui;if(!document.getElementById('order-book-css'))document.head.appendChild(el('style',{id:'order-book-css'},CSS));
  const P={job:'make',flow:'some',q:4,sp:400},kit=Q.kit,N=matchMedia('(pointer:coarse),(max-width:640px)').matches?13:19,EDGE=N>13?3:2;kit.dress(root);let bell=-1e9;let S,job,flow,centre=0,timer=0,seen=0,scale=20;
  root.innerHTML=`<div class="lab order-book-lab"><div class="order-book-main">
    <div class="order-book-lw"><div class="order-book-time"><span data-r="time"></span><span data-r="spread"></span></div><div class="order-book-bar" data-r="bar"></div>
     <table class="order-book-ladder" aria-label="The order book. Press a size to place an order at that price."><thead><tr><th>Your buys</th><th>Buy orders</th><th>Price</th><th>Sell orders</th><th>Your sells</th></tr></thead><tbody data-r="body"></tbody></table></div>
    <div class="order-book-side"><div data-r="charts"></div><p class="order-book-cap">Last trades: price, lots, who was in a hurry</p><ol class="order-book-tape" data-r="tape"></ol></div>
    <dl class="stats" data-r="stats"></dl></div>
   <aside class="order-book-rail" aria-label="Your orders"><div data-r="top"><p class="order-book-say" role="status" data-r="say"></p><div class="row"><button class="btn go" type="button" data-r="play">Start</button><button class="btn" type="button" data-r="one">One step</button></div></div><div data-r="c1"></div>
    <div class="two"><button class="btn" type="button" data-r="mb">Buy at market</button><button class="btn" type="button" data-r="ms">Sell at market</button><button class="btn" type="button" data-r="flat">Go flat</button><button class="btn" type="button" data-r="ca">Cancel orders</button></div>
    <div data-r="more"></div></aside></div>
   <div class="order-book-debrief prose" data-r="deb" tabindex="-1" hidden></div>`;
  const R={};root.querySelectorAll('[data-r]').forEach(e=>R[e.dataset.r]=e);{const m=kit.more(R.more,'More: another job, speed, new game');R.c2=m.appendChild(el('div'));const w=m.appendChild(el('div',{className:'row'}));R.skip=w.appendChild(el('button',{type:'button',className:'btn'},'Skip to the bell'));R.new=w.appendChild(el('button',{type:'button',className:'btn'},'New game'));}
  if(matchMedia('(max-width:980px)').matches)root.querySelector('.order-book-lw').prepend(R.top);/* on a phone the message and the start button come first */
  const c1={controls:[{k:'q',name:'Order size, in lots',min:1,max:20,step:1,val:4,tip:'One lot is 100 shares. One cent on one lot is one dollar.'}]},c2={controls:[{k:'job',name:'Your job',val:'make',seg:[['make','Make money'],['buy',`Buy ${BUY} lots`]],tip:'Make money: trade as you like and go home flat. Buy: a client needs '+BUY+' lots by the bell, as cheaply as possible.'},{k:'flow',name:'Traders who know more than you',val:'some',seg:[['none','None'],['some','Some'],['many','Many']],tip:'Informed traders know the fair value. They trade only when a waiting order is wrong, so they are bad news for whoever is waiting.'},{k:'sp',name:'Speed',val:400,seg:[[900,'Slow'],[400,'Normal'],[130,'Fast']]}]};
  const s1=ui.controls(R.c1,c1,P,(k,v)=>{P[k]=ui.constrain(c1,k,v);s1();}),s2=ui.controls(R.c2,c2,P,(k,v)=>{if(P[k]===v)return;P[k]=v;s2();if(k==='sp'){if(timer){stop();play();}}else if(!S.t&&!S.me.fills.length||S.over)fresh();else say('The new setting is used when you press New game.');});
  const say=h=>{R.say.innerHTML=h;};
  /* ladder: the buttons stay in place and only their text changes, so nothing moves under your finger */
  const rows=Array.from({length:N},()=>{const tr=R.body.appendChild(el('tr')),b=k=>{const x=tr.appendChild(el('td')).appendChild(el('button',{type:'button',className:k}));return x;};const o={tr,mb:b('me'),b:b('b')};o.p=tr.appendChild(el('td',{className:'p'}));o.a=b('a');o.ma=b('me');
    o.b.onclick=()=>limit('buy',o.price);o.a.onclick=()=>limit('sell',o.price);o.mb.onclick=()=>pull('buy',o.price);o.ma.onclick=()=>pull('sell',o.price);return o;});
  /* arrow keys walk through the ladder, Tab enters and leaves it */
  const cols=['mb','b','a','ma'],home=()=>rows.forEach(o=>cols.forEach(k=>o[k].tabIndex=-1));let at=null;const focusable=(o,k)=>{home();at=o[k];at.tabIndex=0;};
  R.body.addEventListener('keydown',e=>{const i=rows.findIndex(o=>cols.some(k=>o[k]===e.target));if(i<0)return;let c=cols.findIndex(k=>rows[i][k]===e.target),j=i;if(e.key==='ArrowUp')j=Math.max(0,i-1);else if(e.key==='ArrowDown')j=Math.min(N-1,i+1);else if(e.key==='ArrowLeft')c=Math.max(0,c-1);else if(e.key==='ArrowRight')c=Math.min(3,c+1);else return;e.preventDefault();focusable(rows[j],cols[c]);at.focus();});
  const priceChart=new Chart({h:290,label:'Price during the game with your trades',draw(g){const h=S.h,xs=h.mid.map((_,i)=>i),f=S.me.fills,all=[...h.bid,...h.ask,...(S.over?h.V:[])],lo=Math.min(...all)-2,hi=Math.max(...all)+2;g.axes({x:[0,S.steps],y:[lo,hi],xl:'Step',yl:'Price',yf:v=>(v/100).toFixed(2),xf:'int'});
      g.band(xs,h.bid,h.ask,{a:.2,name:'Best buy to best sell'});g.line(xs,h.mid,{c:'white',w:1.6,name:'Mid price',step:true});if(S.over)g.line(xs,h.V,{c:'white',w:1.6,dash:true,name:'Fair value, hidden until now'});
      const tipf=k=>i=>{const x=k[i];return`You ${x.s>0?'bought':'sold'} ${lots(x.qty)} at ${px(x.price)}<br>${x.taker?'market order':'your order was waiting'}`;};for(const[s,c,n]of[[1,'amber','You bought'],[-1,'steel','You sold']]){const k=f.filter(x=>x.s===s);if(k.length)g.dots(k.map(x=>x.t),k.map(x=>x.price),{c,r:4,a:1,name:n,html:tipf(k)});}
      if(!S.t)g.txt(S.steps/2,(lo+hi)/2,'Press Start',{al:'center',c:'grey',dy:-26});}},()=>P,()=>{}),
    posChart=new Chart({h:140,label:'Your position',draw(g){const h=S.h,m=Math.max(6,...h.pos.map(Math.abs))*1.15,xs=h.pos.map((_,i)=>i);g.axes({x:[0,S.steps],y:[job==='buy'&&Math.min(...h.pos)>=0?-2:-m,m],xl:'Step',yl:'Lots you hold',xf:'int',yf:'int'});g.hl(0,{c:'dim'});g.line(xs,h.pos,{c:'amber',w:2,step:true,name:'Position'});}},()=>P,()=>{});
  R.charts.append(priceChart.box,posChart.box);
  /* the buyer works for a client: never more than the order in total, and nothing is sold that was not bought */
  const waiting=side=>M.sum(S.mine().filter(o=>o.side===side).map(o=>o.qty)),allowed=(side,q,rest)=>job!=='buy'?q:Math.min(q,Math.max(0,side==='buy'?BUY-S.me.pos-(rest?waiting('buy'):0):S.me.pos-(rest?waiting('sell'):0))),
    no=side=>say(side==='buy'?(S.me.pos>=BUY?`You have all ${BUY} lots. The order is complete. Open More to skip to the bell.`:`The client wants ${BUY} lots, and your waiting orders already cover the rest. Cancel one first.`):'You are buying for a client. You can sell only what you have bought.'),
    trim=()=>{if(job!=='buy')return;for(const side of['buy','sell']){const lim=side==='buy'?BUY-S.me.pos:S.me.pos,k=S.mine().filter(o=>o.side===side);while(k.length&&M.sum(k.map(o=>o.qty))>Math.max(0,lim))S.cancel(k.pop().id);}};
  function limit(side,p){if(S.over)return;const q=allowed(side,P.q,true);if(!q)return no(side);const r=S.order(side,p,q,YOU);trim();report(side,r,p);show();}
  function pull(side,p){if(S.over)return;const k=S.mine().filter(o=>o.side===side&&o.price===p);if(!k.length)return;k.forEach(o=>S.cancel(o.id));say(`Cancelled your order to ${side} at ${px(p)}.`);show();}
  function market(side,q){if(S.over||!q)return;q=allowed(side,q,false);if(!q)return no(side);const r=S.order(side,null,q,YOU);trim();report(side,r,null);show();}
  function report(side,r,p){let h='';const q=M.sum(r.fills.map(f=>f.qty));if(q){const by=new Map();r.fills.forEach(f=>by.set(f.price,(by.get(f.price)||0)+f.qty));const avg=M.sum(r.fills.map(f=>f.qty*f.price))/q,d=Math.abs(avg-r.m0);h=`${side==='buy'?'Bought':'Sold'} ${[...by].map(([a,n])=>`${n} at ${px(a)}`).join(', ')}. Average ${(avg/100).toFixed(3)}, which is ${ct(d)} cents worse than the mid price. Cost of not waiting: ${usd(d*q)}. `;}
    if(r.id){const a=S.book.ahead(r.id);h+=`Your order to ${side} ${r.left} at ${px(p)} is waiting. ${a?`${lots(a)} ${a===1?'is':'are'} ahead of it in the queue.`:'It is first in the queue.'}`;}else if(r.left&&p===null)h+=`${lots(r.left)} found nobody to trade with.`;say(h);seen=S.me.fills.length;}
  R.mb.onclick=()=>market('buy',P.q);R.ms.onclick=()=>market('sell',P.q);R.flat.onclick=()=>{if(S.me.pos)market(S.me.pos>0?'sell':'buy',Math.abs(S.me.pos));else say('You hold nothing, so there is nothing to close.');};R.ca.onclick=()=>{if(S.over)return;const n=S.mine().length;S.mine().forEach(o=>S.cancel(o.id));say(n?`Cancelled ${n} order${n>1?'s':''}.`:'You have no waiting orders.');show();};
  R.new.onclick=()=>fresh();R.play.onclick=()=>{if(performance.now()-bell>1000)timer?stop():play();};R.skip.onclick=()=>{if(S.over)return;stop();while(!S.over)tick(true);};R.one.onclick=()=>{stop();tick();};
  function play(){if(S.over)return fresh();clearInterval(timer);timer=setInterval(()=>root.isConnected?tick():stop(),P.sp);R.play.textContent='Pause';}
  function stop(){clearInterval(timer);timer=0;R.play.textContent=S.over?'Play again':S.t?'Go on':'Start';}
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stop();});
  function tick(quiet){if(S.over)return;const more=S.step();trim();const k=S.me.fills.slice(seen).filter(f=>!f.taker);seen=S.me.fills.length;if(k.length)say(k.map(f=>`Your waiting order ${f.s>0?'bought':'sold'} ${lots(f.qty)} at ${px(f.price)}.`).join('<br>'));if(!more){finish(S,job==='buy'?BUY:0);bell=performance.now();stop();say('The bell has rung. The debrief is below.');show();debrief();}else if(!quiet)show();}
  function fresh(same){if(timer)stop();if(same!==true||!S){job=P.job;flow=P.flow;}else{P.job=job;P.flow=flow;s2();}S=new Session(same===true&&S?S.seed:kit.seed(),flow);seen=0;centre=Math.round(S.mid);scale=20;R.deb.hidden=true;R.play.textContent='Start';
    say(job==='buy'?`<b>Buy ${BUY} lots before step ${STEPS}, as cheaply as you can.</b> The mid price is ${px(S.mid)} now. Press Start, then press a price in the column of buy orders to wait there, or buy at market. Whatever is missing at the bell is bought at market.`:'<b>Make money by the bell.</b> Press Start, then press the best price on each side of the ladder to leave a buy order and a sell order. You earn the gap when both are filled.');show();focusable(rows[(N-1)/2+1],'b');}
  function show(){const bk=S.book,b=bk.best('buy'),a=bk.best('sell'),me=S.me,half=(N-1)/2;if((b!==null&&(b<centre-half+EDGE||b>centre+half-EDGE))||(a!==null&&(a>centre+half-EDGE||a<centre-half+EDGE)))centre=Math.round(S.mid);
    const own={};for(const o of S.mine()){const k=o.side+o.price;(own[k]=own[k]||[]).push(o);}const last=S.tape.length?S.tape[S.tape.length-1].price:null;let m=0;
    rows.forEach((o,i)=>{o.price=centre+half-i;o.vb=bk.size('buy',o.price);o.va=bk.size('sell',o.price);m=Math.max(m,o.vb,o.va);});scale=Math.max(m,scale*.97,12);
    rows.forEach(o=>{const p=o.price;o.p.textContent=px(p);o.tr.className=(p===last?'last ':'')+(b!==null&&a!==null&&p>=b&&p<=a?'in ':'')+(p===b||p===a?'top':'');
      for(const[x,v,side]of[[o.b,o.vb,'buy'],[o.a,o.va,'sell']]){const t=v?String(v):'';if(x.textContent!==t)x.textContent=t;x.style.setProperty('--w',v/scale*100+'%');x.setAttribute('aria-label',`${side==='buy'?'Buy':'Sell'} order at ${px(p)}, ${v?lots(v)+' waiting':'nobody waiting'}`);}
      for(const[x,side]of[[o.mb,'buy'],[o.ma,'sell']]){const k=own[side+p],h=k?`${M.sum(k.map(z=>z.qty))} <small>${bk.ahead(k[0].id)} ahead</small>`:'';if(x._h!==h){x.innerHTML=h;x._h=h;x.setAttribute('aria-label',k?`Cancel your order to ${side} at ${px(p)}`:'No order of yours');x.style.pointerEvents=k?'':'none';}}});
    R.time.textContent=S.over?'The bell has rung':`Step ${S.t} of ${S.steps}`;R.spread.textContent=b!==null&&a!==null?`Spread ${a-b} cent${a-b>1?'s':''}`:'';R.bar.style.setProperty('--p',S.t/S.steps*100+'%');
    R.tape.innerHTML=S.tape.slice(-10).reverse().map(f=>`<li class="${f.taker===YOU||f.maker===YOU?'y':''}"><span>${px(f.price)}</span><span>${f.qty}</span><span>${f.taker===YOU?'you':f.side==='buy'?'buyer':'seller'}</span></li>`).join('');
    const avg=me.pos?me.cost/Math.abs(me.pos):NaN,A=isFinite(avg)?(avg/100).toFixed(3):'none';
    ui.stats(R.stats,job==='buy'?[{l:'Bought so far',v:`${me.pos} of ${BUY}`},{l:'Average price',v:A},{l:'Cost against the start, per lot',v:me.pos?usd2(S.over?shortfall(S,BUY):avg-S.start):'$0.00',hot:1,tip:'Average price paid minus the mid price when the game began. One cent on one lot is one dollar.'},{l:'Spread earned',v:usd(me.earned),tip:'What you gained against the mid price when others came to your waiting orders.'},{l:'Spread paid',v:usd(me.paid),tip:'What your market orders cost against the mid price, including the levels you had to climb.'}]
      :[{l:'Position',v:lots(me.pos).replace('-','−')},{l:'Average price',v:A},{l:'Profit, marked to mid',v:usd(S.pnl),hot:1,tip:'Cash plus your position at the mid price. It equals spread earned, minus spread paid, plus price moves.'},{l:'Spread earned',v:usd(me.earned),tip:'What you gained against the mid price when others came to your waiting orders.'},{l:'Spread paid',v:usd(me.paid),tip:'What your market orders cost against the mid price, including the levels you had to climb.'},{l:'From price moves',v:usd(me.moves),tip:'Your position times every change of the mid price.'}]);
    for(const x of[R.mb,R.ms,R.flat,R.ca,R.one,R.skip])x.disabled=!!S.over;priceChart.draw();posChart.draw();}
  /* ---- after the bell ---- */
  function debrief(){const me=S.me,seed=S.seed,rob=job==='buy'?[['A patient robot',run(seed,flow,ROBOT.patient(BUY),BUY)],['Everything at once',run(seed,flow,ROBOT.now(BUY),BUY)]]:[['A simple robot',run(seed,flow,ROBOT.maker)]],all=[['You',S],...rob],tr=(n,f)=>`<tr><td>${n}</td>${all.map(([,s])=>`<td>${f(s)}</td>`).join('')}</tr>`;
    const tot=me.active+me.passive,af=S.after(10),ep=me.passive?me.earned/me.passive:0,pp=me.active?me.paid/me.active:0,rg=Math.max(...S.h.mid)-Math.min(...S.h.mid),o=[];
    const head=job==='buy'?`You bought ${BUY} lots at ${(-me.cash/BUY/100).toFixed(3)} on average, ${ct(Math.abs(shortfall(S,BUY)),1)} cents ${shortfall(S,BUY)>=0?'above':'below'} the starting price`:`You finished with ${usd(S.pnl)}`;
    if(!tot)o.push('<p><b>What you did.</b> Nothing: no order of yours was ever filled. That costs nothing and earns nothing. The spread is paid only to those who leave an order in the book.</p>');
    else{o.push(`<p><b>What you did.</b> You traded ${lots(tot)}: ${me.passive} from orders that waited and ${me.active} at market${S.atBell?`, including ${lots(S.atBell)} ${job==='buy'?'that were missing':'that were closed'} at the bell`:''}. ${me.passive?`Each waiting lot earned ${ct(ep)} cents against the mid price. `:''}${me.active?`Each market lot cost ${ct(pp)} cents. `:''}${me.active>me.passive?'Most of your trading was done in a hurry, and the money you paid for it went to the traders who were waiting.':me.active?'Most of your trading was done by waiting, which is where the spread is earned.':'You never paid the spread.'}</p>`);
      if(isFinite(af))o.push(af<0?`<p><b>Who traded with you?</b> Ten steps after one of your waiting orders was filled, the mid price had moved ${ct(-af)} cents against you on average. You had earned ${ct(ep)}, so what remained was about ${ct(ep+af)} cents per lot. ${ep+af<0?'The spread did not pay for the bad news that came with the fills.':'The spread was larger than the damage, which is the whole business of a market maker.'}</p>`:`<p><b>Who traded with you?</b> Ten steps after one of your waiting orders was filled, the mid price had moved ${ct(af)} cents in your favour on average. That is luck. Over many games this number is negative${flow==='none'?', even without informed traders, because an order that waits is hit most often when the price is on its way through it':', because informed traders pick the orders that are wrong'}.</p>`);
      if(job!=='buy'&&me.maxPos>=12)o.push(`<p><b>Your largest position was ${lots(me.maxPos)}.</b> The mid price covered a range of ${ct(rg,0)} cents in this game, so a position of that size could swing by up to ${usd(rg*me.maxPos)}. Compare that with the ${usd(me.earned)} you earned from the spread. A big position turns a business with many small gains into one bet on the price.</p>`);}
    if(job==='buy'){const n=rob[1][1],p=rob[0][1],sy=shortfall(S,BUY),sp=shortfall(p,BUY),sn=shortfall(n,BUY);o.push(`<p><b>What a careful player does.</b> The patient robot joins the best buy price with six lots at a time and buys at market only when it falls six lots behind an even pace. On the same news it paid ${rel(sp)} per lot. Buying everything in the first second ended ${rel(sn)}, because ${BUY} lots climbed through several prices. You: ${rel(sy)}. ${sy<=sp?'You did better than the robot this time.':sy<sn-.05?'You beat the impatient way and lost to the patient one.':sy<=sn+.05?'That is the same as buying everything at once.':'Waiting without a plan was more expensive than haste.'}</p>`);}
    else{const b=rob[0][1];o.push(`<p><b>What a careful player does.</b> The robot keeps four lots waiting on each side at the best prices, steps inside the spread when it is three cents or wider, and never holds more than eight lots. When it owns four or more it lowers both quotes, so that the next trade is more likely to be a sale. In the last steps it only reduces. On the same news it made ${usd(b.pnl)} from ${lots(b.me.passive+b.me.active)}: ${usd(b.me.earned)} of spread, minus ${usd(b.me.paid)} paid, ${b.me.moves<0?'minus':'plus'} ${usd(Math.abs(b.me.moves))} from price moves. ${S.pnl>b.pnl?'You did better this time.':(()=>{const g=b.me.earned-me.earned,h=me.paid-b.me.paid,k=b.me.moves-me.moves,m=Math.max(g,h,k);return m===g?`Most of the gap to you, ${usd(g)}, is spread that it earned by waiting and you did not.`:m===h?`Most of the gap to you, ${usd(h)}, is spread that you paid at market and it did not.`:`Most of the gap to you, ${usd(k)}, comes from price moves while you held a position.`;})()}</p>`);}
    R.deb.innerHTML=`<h3>${head}</h3><table><tr><th></th>${all.map(x=>`<th>${x[0]}</th>`).join('')}</tr>${job==='buy'?tr('Average price',s=>(-s.me.cash/BUY/100).toFixed(3))+tr('Cost per lot against the start',s=>usd2(shortfall(s,BUY)))+tr('Cost for the whole order',s=>usd(shortfall(s,BUY)*BUY)):tr('<b>Profit</b>',s=>`<b>${usd(s.pnl)}</b>`)}${tr('Spread earned by waiting',s=>usd(s.me.earned))}${tr('Spread paid at market',s=>usd(-s.me.paid))}${job==='buy'?'':tr('From price moves',s=>usd(s.me.moves))}${tr('Lots by waiting, at market',s=>`${s.me.passive}, ${s.me.active}`)}${job==='buy'?'':tr('Largest position',s=>lots(s.me.maxPos))}</table>${o.join('')}<p data-r="luck"><b>Luck or skill?</b> Playing 60 other days with the robot…</p><p class="dim">The dashed line on the price chart is the fair value that informed traders could see and you could not.</p>`;
    R.deb.hidden=false;kit.again(R.deb,()=>{fresh();kit.show(root);},()=>{fresh(true);kit.show(root);},'New game','Same day again');R.deb.focus({preventScroll:true});kit.show(R.deb);
    /* sixty more days, five at a time so that the page never blocks */
    const A=[],B=[],mySeed=seed,line=R.deb.querySelector('[data-r=luck]'),j=job,fl=flow;const more=()=>{if(S.seed!==mySeed||!line.isConnected)return;for(let k=0;k<5;k++){const s=mySeed+1000+A.length;if(j==='buy'){A.push(shortfall(run(s,fl,ROBOT.patient(BUY),BUY),BUY));B.push(shortfall(run(s,fl,ROBOT.now(BUY),BUY),BUY));}else A.push(run(s,fl,ROBOT.maker).pnl);}
      if(A.length<60)return setTimeout(more,0);const m=M.mean(A),d=M.sd(A);line.innerHTML=j==='buy'?`<b>Luck or skill?</b> On 60 other days the patient robot ended ${rel(m)} per lot on average, with a deviation of ${ct(d)} cents. Buying at once ended ${rel(M.mean(B))}, with a deviation of only ${ct(M.sd(B))} cents. Patience is cheaper on average and much less certain: while you wait, the price moves. One game therefore proves little. Your result would beat the patient robot on ${A.filter(x=>x>shortfall(S,BUY)).length||'none'} of those 60 days.`:`<b>Luck or skill?</b> On 60 other days the robot made ${usd(m)} on average, with a deviation of ${usd(d)}, and it lost money on ${A.filter(x=>x<0).length||'none'} of them. Your ${usd(S.pnl)} would beat it on ${A.filter(x=>x<S.pnl).length||'none'} of the 60. Judge a way of trading by its average over many days, never by one.`;};setTimeout(more,60);}
  fresh();let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;show();}});if(document.fonts)document.fonts.ready.then(show);
}
const usd2=v=>(v<-.004?'−$':'$')+Math.abs(v).toFixed(2);

Q.sims.push({id:'order-book',cat:'desk',mins:4,goal:'After this you can split a trading result into spread earned, spread paid and price moves, and say who was on the other side.',title:'Order book',tease:'Trade in a live market. Wait and earn the spread, or hurry and pay it.',
 lede:'This is the inside of a market: a list of people who want to buy and a list of people who want to sell. You can join the queue or jump it. One is slow and the other costs money, and some of the people around you know more than you do.',
 how:['Press Start. The game lasts 240 steps, and you can pause or go one step at a time. The other job, the speed and the number of informed traders are under More.','Press a number in the column of buy orders to leave a buy order at that price, or in the column of sell orders to leave a sell order. Your own orders appear in amber at the edge of the ladder with the number of lots ahead of them. Press them to cancel. With the keyboard, use the arrow keys inside the ladder and Enter.','Market orders trade at once against whoever is waiting. Watch the message: it tells you what the hurry cost.','At the bell your position is closed at market and the hidden fair value is shown. Then compare your day with a robot that saw the same news.'],
 theory:String.raw`
<h3>Two lists and one rule</h3>
<p>An order book holds two lists. A <b>bid</b> is an order to buy a number of lots at a stated price or lower. An <b>ask</b> is an order to sell at a stated price or higher. The highest bid $b$ is always below the lowest ask $a$, because if they met, a trade would have happened already. The difference $a-b$ is the <b>spread</b> and the point halfway, $m=\frac{a+b}2$, is the <b>mid price</b>.</p>
<p>A new order is matched by <b>price-time priority</b>. The best price goes first. Among orders at the same price, the one that arrived first goes first. A larger order gets no advantage, and neither does a better-known trader. That is why your place in the queue has a value: the first in line is filled by small orders that never reach the tenth.</p>
<div class="eg"><p><b>A market order at work.</b> The asks are 6 lots at 100.02, 3 at 100.03 and 20 at 100.05, and the best bid is 100.00, so the mid is 100.01. You buy 12 lots at market. You get 6 at 100.02, 3 at 100.03 and 3 at 100.05. The average is $\frac{6(100.02)+3(100.03)+3(100.05)}{12}=100.03$. You paid 2 cents per lot more than the mid: 1 cent because you crossed half the spread, and 1 cent because your order was larger than the first queue.</p></div>

<h3>Where your profit comes from</h3>
<p>Let $q$ be your position after each trade. Buying one lot at price $p$ costs $p$ in cash and gives you something worth $m$ at the mid price. So every trade has an immediate result, measured against the mid just before it:</p>
<ul><li>your waiting order is hit: you buy below the mid or sell above it, a gain of $|m-p|$ per lot,</li><li>you trade at market: you buy above the mid or sell below it, a loss of $|m-p|$ per lot.</li></ul>
<p>After that, the only thing that changes your wealth is the movement of the mid price while you hold a position. Adding everything up gives an identity that holds to the cent, and the three numbers under the chart show it live:</p>
$$\text{profit}=\underbrace{\sum_{\text{waiting}}|m-p|}_{\text{spread earned}}-\underbrace{\sum_{\text{at market}}|m-p|}_{\text{spread paid}}+\underbrace{\sum_t q_t\,(m_{t+1}-m_t)}_{\text{price moves}}$$

<h3>Why waiting is not free money</h3>
<p>It looks as if everyone should simply wait and earn the spread. The catch is <em>who</em> fills you. A trader in a hurry for private reasons hits your order at a random moment, and on average nothing happens afterwards. An informed trader hits it only when it is wrong: your buy order at 100.00 is filled by someone who knows the value is 99.96. This is <b>adverse selection</b>. Glosten and Milgrom showed that the spread exists even in a market with no costs at all, because those who wait must earn from the uninformed what they lose to the informed.</p>
<p>Write $s$ for the half spread you earn and $\alpha$ for the average move against you after a fill. Your real income per lot is $s-\alpha$. In this simulator, with some informed traders, the robot earns about 180 dollars of spread in a game and gives back about 110 through price moves. With many informed traders it gives back about 160 of 200. The debrief measures $\alpha$ for your own fills, ten steps later.</p>

<h3>How to play well</h3>
<ul>
<li><b>Quote both sides.</b> A buy and a sell at the best prices earn the full spread when both are filled, and the position returns to zero without cost.</li>
<li><b>Keep the position small.</b> The spread earns cents. A position of 20 lots over a move of 10 cents wins or loses 200 dollars, more than a good day of quoting. Size turns a business into a bet.</li>
<li><b>Lean.</b> When you own too much, lower both prices. You become the most attractive seller and the last buyer. {{market-making}} derives how far to lean.</li>
<li><b>Step inside a wide spread.</b> If the spread is 3 cents or more, a price one cent better puts you first in the queue at once. You give up a cent and are filled far more often.</li>
<li><b>Cancel stale orders.</b> When trades keep hitting one side, the value is probably moving that way. An order left behind is a gift to the informed.</li>
<li><b>Use market orders when waiting is dangerous</b>, for example to get out of a position that is too big. Split them, because the second and third price level cost more than the first.</li></ul>
<div class="trap"><p><b>Common mistake.</b> Watching the profit and not its parts. A player who bought 30 lots by accident and saw the price rise has learned nothing. A player who earned 120 of spread and lost 90 on price moves knows exactly what to improve.</p></div>

<h3>What is simplified</h3>
<p>The crowd follows a standard recipe: new waiting orders, market orders and cancellations arrive at random moments, as in the model of Cont, Stoikov and Talreja. We add a fair value that wanders at random, a crowd that follows it with a delay, and informed traders who see it directly. The rates and sizes are our own choices, made so that a careful player can make money. There are no fees and no hidden orders, and nobody studies your behaviour. Real markets have all three.</p>`,
 links:['order-book','market-making','optimal-execution'],
 read:[['harris','The chapters on order-driven markets, bid-ask spreads and informed traders','The best plain-language description of who trades with whom, and why.'],['glosten','','Why the spread must pay for being picked off, derived with Bayes’ rule.'],['cst','','The random order flow used here, with formulas for the chance that the price moves up next.'],['cartea','The chapters on limit order books and market making','For the mathematics of quoting well.']],
 thumb(g){const r=M.rng(21),n=52,L=26,w=Array.from({length:L},()=>r()),mid=[];let m=11,at=11;for(let t=0;t<n;t++){if(r()<.42)at+=r()<.56?1:-1;at=M.clamp(at,6,19);mid.push(at);}m=mid[n-1];g.axes({x:[0,72],y:[0,L],bare:true});for(let k=0;k<L;k++){let q=w[k];for(let t=0;t<n;t++){q=M.clamp(q+(r()-.5)*.22,.04,1);const far=Math.abs(k+.5-mid[t]);if(far<1)continue;const e=q*q*Math.min(1,far/5+.25);g.rect(t,k+.06,1.02,.88,{fill:k+.5>mid[t]?'#e8e8ec':'#9a9aa2',a:.05+.62*e});}const far=Math.abs(k+.5-m);if(far>=1)g.rect(54,k+.12,(2+16*q*Math.min(1,far/6+.3)),.76,{fill:k===m-2?'amber':k+.5>m?'#dcdce0':'#7d7d84'});}const X=[],Y=[];mid.forEach((v,t)=>{X.push(t,t+1);Y.push(v,v);});g.line(X,Y,{c:'amber',w:3});g.seg(53,m,72,m,{c:'dim',dash:true});},
 mount,engine:{Book,Session,ROBOT,run,shortfall,finish,STEPS,BUY}});
})();
